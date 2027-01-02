/* Filmstudio: alles, was mit Ton rechnet. Ein Ton ist hier eine Liste von Zahlen zwischen -1 und 1, 44 100 in der Sekunde.
   Der obere Teil kommt ohne Browser aus (tests/film.js rechnet ihn nach), der untere spielt ab und nimmt auf.

   TONWERK.filter(y, { hoch: 200, tief: 6000 })   lässt nur die Töne dazwischen durch, sehr steil
   TONWERK.durchlass(f, { hoch, tief })           so viel von der Frequenz f kommt durch, 0 bis 1
   TONWERK.pegel(y, von, bis)                     { mittel, spitze } in dB, 0 dB ist das Lauteste, was geht
   TONWERK.spektrum(y, baender)                   wie laut ist welcher Bereich, in dB
   TONWERK.zacken(y, n)                           Umriss der Wellenform für n Spalten: [tief, hoch, …]
   TONWERK.grob(y, rate, bit)                     so klingt es mit weniger Messwerten und weniger Stufen
   TONWERK.wav(kanaele, rate, bit)                fertige WAV-Datei als ArrayBuffer
   TONWERK.hole("ansage")                         lädt medien/film/ansage.mp3: { y: [links, rechts?], dauer }
   TONWERK.spiele(kanaele, { ab, ende })          spielt ab, gibt { stopp, ort() } zurück */
const TONWERK = (() => {
  const RATE = 44100;
  const zuDb = x => 20 * Math.log10(Math.max(1e-7, x));
  const ausDb = d => 10 ** (d / 20);

  /* ---------- Filter: Butterworth 8. Ordnung aus vier kleinen Filtern hintereinander ---------- */
  const GUETE = [1, 3, 5, 7].map(k => 1 / (2 * Math.cos((k * Math.PI) / 16)));
  function stufe(y, f, Q, art) {
    const w = (2 * Math.PI * f) / RATE;
    const [c, a] = [Math.cos(w), Math.sin(w) / (2 * Q)];
    const k = art == "hoch" ? [(1 + c) / 2, -(1 + c), (1 + c) / 2] : [(1 - c) / 2, 1 - c, (1 - c) / 2];
    const [b0, b1, b2, a1, a2] = [k[0], k[1], k[2], -2 * c, 1 - a].map(x => x / (1 + a));
    let [x1, x2, y1, y2] = [0, 0, 0, 0];
    for (let i = 0; i < y.length; i++) {
      const x = y[i];
      const z = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
      [x2, x1, y2, y1] = [x1, x, y1, z];
      y[i] = z;
    }
  }
  function filter(y, { hoch = 0, tief = 0 }) {
    const z = Float32Array.from(y);
    for (const Q of GUETE) {
      if (hoch > 20) stufe(z, hoch, Q, "hoch");
      if (tief && tief < 18000) stufe(z, tief, Q, "tief");
    }
    return z;
  }
  const durchlass = (f, { hoch = 0, tief = 0 }) =>
    (hoch > 20 ? 1 / Math.sqrt(1 + (hoch / f) ** 16) : 1) *
    (tief && tief < 18000 ? 1 / Math.sqrt(1 + (f / tief) ** 16) : 1);

  /* ---------- Messen ---------- */
  function pegel(y, von = 0, bis = y.length) {
    let [s, m] = [0, 0];
    for (let i = von; i < bis; i++) {
      s += y[i] * y[i];
      const a = Math.abs(y[i]);
      if (a > m) m = a;
    }
    return { mittel: zuDb(Math.sqrt(s / Math.max(1, bis - von))), spitze: zuDb(m) };
  }
  function zacken(y, n, von = 0, bis = y.length) {
    const Z = new Float32Array(n * 2);
    const k = (bis - von) / n;
    for (let i = 0; i < n; i++) {
      let [a, b] = [0, 0];
      const ende = Math.min(y.length, Math.floor(von + (i + 1) * k) + 1);
      for (let j = Math.floor(von + i * k); j < ende; j += k > 400 ? 3 : 1) {
        if (y[j] < a) a = y[j];
        if (y[j] > b) b = y[j];
      }
      Z[i * 2] = a;
      Z[i * 2 + 1] = b;
    }
    return Z;
  }
  // Schnelle Fourier-Transformation, re und im werden verändert. Länge: eine Zweierpotenz
  function fft(re, im) {
    const n = re.length;
    for (let i = 1, j = 0; i < n; i++) {
      let b = n >> 1;
      for (; j & b; b >>= 1) j ^= b;
      j ^= b;
      if (i < j) {
        [re[i], re[j]] = [re[j], re[i]];
        [im[i], im[j]] = [im[j], im[i]];
      }
    }
    for (let l = 2; l <= n; l <<= 1) {
      const w = (-2 * Math.PI) / l;
      for (let i = 0; i < n; i += l)
        for (let k = 0; k < l / 2; k++) {
          const [c, s] = [Math.cos(w * k), Math.sin(w * k)];
          const [a, b] = [i + k, i + k + l / 2];
          const [r, m] = [re[b] * c - im[b] * s, re[b] * s + im[b] * c];
          [re[b], im[b]] = [re[a] - r, im[a] - m];
          re[a] += r;
          im[a] += m;
        }
    }
  }
  // Mittlere Lautstärke je Bereich. baender: [[40, 50], [50, 63], …] in Hz
  function spektrum(y, baender) {
    const N = 8192;
    const M = new Float64Array(N / 2);
    let z = 0;
    for (
      let ab = 0;
      ab + N <= y.length && z < 60;
      ab += Math.max(N / 2, Math.floor((y.length - N) / 60)), z++
    ) {
      const re = new Float64Array(N);
      const im = new Float64Array(N);
      for (let i = 0; i < N; i++) re[i] = y[ab + i] * (0.5 - 0.5 * Math.cos((2 * Math.PI * i) / N));
      fft(re, im);
      for (let i = 0; i < N / 2; i++) M[i] += re[i] * re[i] + im[i] * im[i];
    }
    return baender.map(([a, b]) => {
      const [i, j] = [
        Math.floor((a * N) / RATE),
        Math.max(Math.floor((a * N) / RATE) + 1, Math.ceil((b * N) / RATE)),
      ];
      let s = 0;
      for (let k = i; k < j; k++) s += M[k] || 0;
      return 10 * Math.log10((s / Math.max(1, z) / (N * N)) * 8 + 1e-12);
    });
  }

  /* ---------- Weniger Daten ---------- */
  // rate: Messungen je Sekunde, bit: Stufen 2 hoch bit. Ergebnis wieder mit 44 100 Werten, als Treppe
  function grob(y, rate, bit) {
    const z = new Float32Array(y.length);
    const s = 2 ** (bit - 1);
    // Echte Geräte filtern vorher alles weg, was die Abtastung nicht mehr fassen kann
    const x = rate < 40000 ? filter(y, { tief: rate * 0.45 }) : y;
    const k = RATE / rate;
    let n = 0;
    let wert = 0;
    for (let i = 0; i < y.length; i++) {
      if (i >= n * k) {
        wert = Math.max(-1, Math.min(1 - 1 / s, Math.round(x[i] * s) / s));
        n++;
      }
      z[i] = wert;
    }
    return z;
  }
  function wav(K, rate = RATE, bit = 16) {
    const n = K[0].length;
    const b = bit / 8;
    const D = new DataView(new ArrayBuffer(44 + n * K.length * b));
    const text = (o, t) => [...t].forEach((c, i) => D.setUint8(o + i, c.charCodeAt(0)));
    text(0, "RIFF");
    D.setUint32(4, 36 + n * K.length * b, true);
    text(8, "WAVEfmt ");
    D.setUint32(16, 16, true);
    D.setUint16(20, 1, true);
    D.setUint16(22, K.length, true);
    D.setUint32(24, rate, true);
    D.setUint32(28, rate * K.length * b, true);
    D.setUint16(32, K.length * b, true);
    D.setUint16(34, bit, true);
    text(36, "data");
    D.setUint32(40, n * K.length * b, true);
    let o = 44;
    for (let i = 0; i < n; i++)
      for (const k of K) {
        const x = Math.max(-1, Math.min(1, k[i]));
        if (bit == 8) D.setUint8(o, Math.round(x * 127 + 128));
        else D.setInt16(o, Math.round(x * 32767), true);
        o += b;
      }
    return D.buffer;
  }

  /* ---------- Ab hier mit Browser ---------- */
  let ctx = null;
  const buehne = () => {
    ctx = ctx || new (globalThis.AudioContext || globalThis.webkitAudioContext)();
    if (ctx.state == "suspended") ctx.resume();
    return ctx;
  };
  const VERSION =
    typeof document == "undefined" ? "" : (document.currentScript?.src.match(/\?.*$/) || [""])[0];
  const lager = {};
  async function entpacke(daten) {
    const O = globalThis.OfflineAudioContext || globalThis.webkitOfflineAudioContext;
    const o = new O(1, 1, RATE);
    // Ältere Safaris kennen hier nur die Schreibweise mit Rückruf
    const p = await new Promise((ja, nein) => {
      const r = o.decodeAudioData(daten, ja, nein);
      if (r?.then) r.then(ja, nein);
    });
    let y = Array.from({ length: Math.min(2, p.numberOfChannels) }, (_, i) =>
      Float32Array.from(p.getChannelData(i)),
    );
    if (p.sampleRate != RATE) y = y.map(k => umrechnen(k, p.sampleRate));
    return { y, dauer: y[0].length / RATE };
  }
  const umrechnen = (k, rate) => {
    const z = new Float32Array(Math.round((k.length * RATE) / rate));
    for (let i = 0; i < z.length; i++) {
      const x = (i * rate) / RATE;
      const j = Math.floor(x);
      z[i] = k[j] + ((k[j + 1] ?? k[j]) - k[j]) * (x - j);
    }
    return z;
  };
  const hole = name =>
    (lager[name] =
      lager[name] ||
      fetch(`medien/film/${name}.mp3${VERSION}`)
        .then(r => {
          if (!r.ok) throw new Error(name);
          return r.arrayBuffer();
        })
        .then(entpacke)
        .catch(e => {
          delete lager[name];
          throw e;
        }));
  const mono = y => (y.length == 1 ? y[0] : y[0].map((x, i) => (x + y[1][i]) / 2));

  const puffer = K => {
    const c = buehne();
    const p = c.createBuffer(K.length, Math.max(1, K[0].length), RATE);
    K.forEach((k, i) => p.copyToChannel(k, i));
    return p;
  };
  let laeuft = null; // immer nur ein Ton gleichzeitig
  function spiele(K, { ab = 0, ende = () => {}, laut = 1 } = {}) {
    laeuft?.stopp();
    const c = buehne();
    const q = c.createBufferSource();
    const g = c.createGain();
    g.gain.value = laut;
    q.buffer = K.getChannelData ? K : puffer(K);
    q.connect(g).connect(c.destination);
    const t0 = c.currentTime + 0.03;
    q.start(t0, ab);
    let aus = false;
    const P = {
      ort: () => Math.max(ab, ab + c.currentTime - t0),
      laut: x => g.gain.setTargetAtTime(x, c.currentTime, 0.02),
      stopp() {
        if (aus) return;
        aus = true;
        try {
          q.stop();
        } catch (e) {
          // schon zu Ende
        }
        if (laeuft == P) laeuft = null;
        ende();
      },
    };
    q.onended = () => P.stopp();
    laeuft = P;
    return P;
  }
  const stille = () => laeuft?.stopp();

  /* Mikrofon: { knoten (Analyser), pegel() in dB, aus() }. aufnehmen() → { stopp(): Promise mit dem Ton } */
  async function mikrofon() {
    if (!navigator.mediaDevices?.getUserMedia) throw new Error("kein Mikrofon");
    const strom = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
    });
    const c = buehne();
    const q = c.createMediaStreamSource(strom);
    const a = c.createAnalyser();
    a.fftSize = 2048;
    q.connect(a);
    const F = new Float32Array(a.fftSize);
    return {
      strom,
      pegel() {
        a.getFloatTimeDomainData(F);
        return pegel(F);
      },
      aufnehmen() {
        const R = new MediaRecorder(strom);
        const teile = [];
        R.ondataavailable = e => e.data.size && teile.push(e.data);
        R.start(250);
        return {
          stopp: () =>
            new Promise((ja, nein) => {
              R.onstop = async () => {
                try {
                  ja(await entpacke(await new Blob(teile, { type: R.mimeType }).arrayBuffer()));
                } catch (e) {
                  nein(e);
                }
              };
              R.stop();
            }),
        };
      },
      aus: () => strom.getTracks().forEach(t => t.stop()),
    };
  }

  return {
    RATE, zuDb, ausDb, filter, durchlass, pegel, zacken, fft, spektrum, grob, wav, buehne, entpacke, hole, mono, puffer, spiele, stille, mikrofon,
  }; // prettier-ignore
})();
if (typeof module != "undefined") module.exports = TONWERK;

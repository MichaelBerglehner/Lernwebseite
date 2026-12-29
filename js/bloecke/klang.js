/* Kleine Geräusche für die Blockwerkstatt, im Browser erzeugt. KLANG("blubb"), KLANG("hupe", Millisekunden),
   KLANG.aus = true schaltet alles stumm. */
const KLANG = (() => {
  let A = null;
  const ton = (f, von, dauer, laut = 0.16, art = "sine", bis = f) => {
    const t = A.currentTime + von;
    const o = A.createOscillator();
    const g = A.createGain();
    o.type = art;
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, bis), t + dauer);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(laut, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dauer);
    o.connect(g).connect(A.destination);
    o.start(t);
    o.stop(t + dauer + 0.02);
  };
  const rausch = (von, dauer, laut = 0.2, hell = 900) => {
    const n = Math.floor(A.sampleRate * dauer);
    const b = A.createBuffer(1, n, A.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
    const q = A.createBufferSource();
    const f = A.createBiquadFilter();
    const g = A.createGain();
    q.buffer = b;
    f.type = "lowpass";
    f.frequency.value = hell;
    g.gain.value = laut;
    q.connect(f).connect(g).connect(A.destination);
    q.start(A.currentTime + von);
  };
  const KLAENGE = {
    blubb: () => {
      ton(220, 0, 0.14, 0.22, "sine", 520);
      ton(300, 0.13, 0.12, 0.16, "sine", 760);
    },
    pling: () => {
      ton(1320, 0, 0.5, 0.12);
      ton(1980, 0, 0.35, 0.05);
    },
    trommel: () => {
      ton(150, 0, 0.22, 0.4, "sine", 48);
      rausch(0, 0.07, 0.18);
    },
    tusch: () =>
      [523, 659, 784, 1047].forEach((f, i) => ton(f, i * 0.12, i == 3 ? 0.5 : 0.16, 0.1, "square")),
    wuff: () => {
      ton(330, 0, 0.09, 0.2, "sawtooth", 150);
      ton(300, 0.16, 0.12, 0.22, "sawtooth", 130);
    },
    ball: () => ton(420, 0, 0.09, 0.2, "sine", 190),
    hupe: ms => ton(1900, 0, Math.max(0.05, ms / 1000), 0.06, "square"),
  };
  const spiele = (n, ms) => {
    if (spiele.aus || !KLAENGE[n]) return;
    try {
      A = A || new (window.AudioContext || window.webkitAudioContext)();
      A.resume?.();
      KLAENGE[n](ms);
    } catch (e) {
      // Ohne Lautsprecher bleibt es still
    }
  };
  spiele.aus = false;
  return spiele;
})();

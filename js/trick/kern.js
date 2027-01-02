/* Trickstudio, gemeinsame Helfer: Filmdaten, Zeichnen der Bilder, Fotolager, Merken, Projektdatei und Ausgabe als Film oder GIF.
   Der obere Teil kommt ohne Browser aus, tests/trick.js prüft ihn.

   Ein Film F:
     { name, fps: 12, bilder: [X, …], ton: [K, …], glatt: false, vorlage: "" }
   Ein Bild X:
     { f: Nummer im Fotolager oder "", h: so viele Takte steht es (1/fps Sekunden),
       k: { t: Text, c: Farbe der Tafel }      Titeltafel statt Foto
       t: { t: Text, wo: "oben" | "unten" | "links" | "rechts" }   Schrift oder Sprechblase auf dem Bild
       s: [{ c, w, p: [x, y, x, y, …], a: "stift" | "flaeche" | "weg" }] }   Striche auf 960 × 540
   Ein Klang K:
     { id, art: "regal" | "lager", q: Name im Regal oder Nummer im Lager, n: Anzeigename, ab: Beginn in Sekunden,
       von, bis: Ausschnitt in Sekunden, laut: 0 bis 1.5, spur: 0 Stimme, 1 Geräusche, 2 Musik }

   Fotos bleiben im Arbeitsspeicher. Mit Häkchen merkt sie sich der Browser (IndexedDB), verschickt wird nie etwas. */
const TRICK = (() => {
  const [B, H] = [1280, 720]; // so groß wird ein Foto gespeichert
  const [BB, HH] = [960, 540]; // in diesen Maßen stehen Striche
  const S = "#11181b";

  /* ---------- Rechnen mit dem Film ---------- */
  const neu = o => ({ name: "", fps: 12, bilder: [], ton: [], glatt: false, ...o });
  const takte = F => F.bilder.reduce((s, x) => s + x.h, 0);
  const dauer = F => takte(F) / F.fps;
  const beginn = (F, i) => F.bilder.slice(0, i).reduce((s, x) => s + x.h, 0) / F.fps;
  // Nummer des Bilds, das zur Zeit t zu sehen ist
  function bei(F, t) {
    let r = Math.floor(t * F.fps + 1e-6);
    for (let i = 0; i < F.bilder.length; i++) if ((r -= F.bilder[i].h) < 0) return i;
    return Math.max(0, F.bilder.length - 1);
  }
  const kopie = x => JSON.parse(JSON.stringify(x));
  // Alle Änderungen an einem Bereich a bis b (beide dabei). Ergebnis: [neue Liste, neuer Anfang, neues Ende]
  const AENDERN = {
    kopieren: (L, a, b) => [[...L.slice(0, b + 1), ...kopie(L.slice(a, b + 1)), ...L.slice(b + 1)], b + 1, 2 * b - a + 1], // prettier-ignore
    // hin und wieder zurück: das letzte Bild nicht doppelt
    zurueck: (L, a, b) => {
      const Z = kopie(L.slice(a, b)).reverse();
      return [[...L.slice(0, b + 1), ...Z, ...L.slice(b + 1)], a, b + Z.length];
    },
    drehen: (L, a, b) => [[...L.slice(0, a), ...L.slice(a, b + 1).reverse(), ...L.slice(b + 1)], a, b],
    loeschen: (L, a, b) => {
      const R = [...L.slice(0, a), ...L.slice(b + 1)];
      const i = Math.max(0, Math.min(a, R.length - 1));
      return [R, i, i];
    },
    vor: (L, a, b) => (a ? [[...L.slice(0, a - 1), ...L.slice(a, b + 1), L[a - 1], ...L.slice(b + 1)], a - 1, b - 1] : [L, a, b]), // prettier-ignore
    nach: (L, a, b) => (b < L.length - 1 ? [[...L.slice(0, a), L[b + 1], ...L.slice(a, b + 1), ...L.slice(b + 2)], a + 1, b + 1] : [L, a, b]), // prettier-ignore
    laenger: (L, a, b) => [
      L.map((x, i) => (i >= a && i <= b ? { ...x, h: Math.min(99, x.h + 1) } : x)),
      a,
      b,
    ],
    kuerzer: (L, a, b) => [L.map((x, i) => (i >= a && i <= b ? { ...x, h: Math.max(1, x.h - 1) } : x)), a, b],
  };
  // Zeiten in Hundertstelsekunden, ohne dass sich Rundungsfehler aufsummieren
  const hundertstel = (H_, fps) => {
    let [t, war] = [0, 0];
    return H_.map(h => {
      t += h;
      const bis = Math.round((t * 100) / fps);
      const cs = bis - war;
      war = bis;
      return cs;
    });
  };
  // Flackern: Wie stark muss man jedes Bild aufhellen oder abdunkeln, damit es zu seinen Nachbarn passt?
  const glaetten = hell =>
    hell.map((x, i) => {
      if (!x) return 1;
      const N = hell.slice(Math.max(0, i - 4), i + 5).filter(Boolean).sort((a, b) => a - b); // prettier-ignore
      return Math.max(0.7, Math.min(1.4, N[N.length >> 1] / x));
    });
  const kern = { neu, takte, dauer, beginn, bei, AENDERN, hundertstel, glaetten, kopie };
  if (typeof document == "undefined") return kern;

  /* ---------- Ab hier mit Browser ---------- */
  const esc = t => String(t ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
  const leinwand = (b, h) => {
    const c = document.createElement("canvas");
    [c.width, c.height] = [b, h];
    return c;
  };
  const bildAus = adresse =>
    new Promise((ja, nein) => {
      const b = new Image();
      b.onload = () => (b.decode ? b.decode().then(() => ja(b), () => ja(b)) : ja(b)); // prettier-ignore
      b.onerror = () => nein(new Error("kein Bild"));
      b.src = adresse;
    });
  const blobAus = (c, art = "image/jpeg", guete = 0.88) =>
    new Promise((ja, nein) => c.toBlob(b => (b ? ja(b) : nein(new Error("kein Platz"))), art, guete));

  /* ---------- Fotolager: Nummer → { blob (1280 × 720), klein (Vorschau), hell } ---------- */
  const lager = new Map();
  const toene = new Map(); // Nummer → { y: [links, rechts?], dauer, n, blob? }
  let zaehler = Date.now() % 1e9;
  const nummer = () => (zaehler++).toString(36) + Math.floor(Math.random() * 1296).toString(36);
  async function ablegen(blob, id = nummer(), quelle) {
    const k = leinwand(480, 270);
    const b = quelle || (await bildAus(URL.createObjectURL(blob)));
    k.getContext("2d").drawImage(b, 0, 0, 480, 270);
    const m = leinwand(32, 18);
    const g = m.getContext("2d", { willReadFrequently: true });
    g.drawImage(k, 0, 0, 32, 18);
    const d = g.getImageData(0, 0, 32, 18).data;
    let hell = 0;
    for (let i = 0; i < d.length; i += 4) hell += d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11;
    const url = URL.createObjectURL(await blobAus(k, "image/jpeg", 0.8));
    lager.set(id, { blob, klein: await bildAus(url), url, hell: hell / 576 });
    if (!quelle) URL.revokeObjectURL(b.src);
    return id;
  }
  // Ein fertiges Foto aus der Kamera (Leinwand 1280 × 720)
  const nimm = async c => ablegen(await blobAus(c), nummer(), c);
  // Ein Bild aus einer Datei. Querformat füllt das ganze Bild, Hochformat bekommt schwarze Ränder
  async function ausDatei(datei) {
    const url = URL.createObjectURL(datei);
    try {
      const b = await bildAus(url);
      const [w, h] = [b.naturalWidth, b.naturalHeight];
      if (!w) throw new Error("kein Bild");
      const c = leinwand(B, H);
      const g = c.getContext("2d");
      g.fillStyle = "#000";
      g.fillRect(0, 0, B, H);
      const k = w > h ? Math.max(B / w, H / h) : Math.min(B / w, H / h);
      g.drawImage(b, (B - w * k) / 2, (H - h * k) / 2, w * k, h * k);
      return await nimm(c);
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  /* ---------- Ein Bild zeichnen ---------- */
  function striche(g, L) {
    g.lineCap = g.lineJoin = "round";
    for (const s of L) {
      g.globalCompositeOperation = s.a == "weg" ? "destination-out" : "source-over";
      g.strokeStyle = g.fillStyle = s.c;
      g.lineWidth = s.w;
      const P = s.p;
      g.beginPath();
      g.moveTo(P[0], P[1]);
      if (P.length < 4) g.lineTo(P[0] + 0.1, P[1]);
      // Weiche Kurven durch die Mitten zwischen den Punkten
      for (let i = 2; i < P.length - 2; i += 2)
        g.quadraticCurveTo(P[i], P[i + 1], (P[i] + P[i + 2]) / 2, (P[i + 1] + P[i + 3]) / 2);
      if (P.length >= 4) g.lineTo(P[P.length - 2], P[P.length - 1]);
      if (s.a == "flaeche") {
        g.closePath();
        g.fill();
      }
      g.stroke();
    }
    g.globalCompositeOperation = "source-over";
  }
  const schichten = {}; // je Größe eine Leinwand für die Striche, der Radierer soll das Foto nicht löschen
  function maleStriche(g, b, h, L, deck = 1) {
    if (!L?.length) return;
    const c = (schichten[b + "x" + h] ||= leinwand(b, h));
    const x = c.getContext("2d");
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.clearRect(0, 0, b, h);
    x.setTransform(b / BB, 0, 0, h / HH, 0, 0);
    striche(x, L);
    g.globalAlpha = deck;
    g.drawImage(c, 0, 0);
    g.globalAlpha = 1;
  }
  const TAFELN = { nacht: ["#16213f", "#fff"], rot: ["#b3231a", "#fff"], gelb: ["#ffd21f", S], gruen: ["#2c8217", "#fff"], blau: ["#1d7ca1", "#fff"], weiss: ["#fff", S], schwarz: ["#000", "#fff"] }; // prettier-ignore
  const schrift = k => `700 ${k}px Poppins, "Trebuchet MS", sans-serif`;
  // Text in Zeilen brechen und so klein machen, dass er passt
  function zeilen(g, t, breit, hoch, gross) {
    for (let k = gross; ; k *= 0.92) {
      g.font = schrift(k);
      const L = [];
      for (const z of t.split("\n")) {
        let r = "";
        for (const w of z.split(" ")) {
          if (r && g.measureText(r + " " + w).width > breit) {
            L.push(r);
            r = w;
          } else r = r ? r + " " + w : w;
        }
        L.push(r);
      }
      if (k < gross * 0.25 || (L.length * k * 1.25 <= hoch && L.every(z => g.measureText(z).width <= breit)))
        return { L, k };
    }
  }
  function tafel(g, b, h, { t, c }) {
    const [grund, farbe] = TAFELN[c] || TAFELN.nacht;
    g.fillStyle = grund;
    g.fillRect(0, 0, b, h);
    const { L, k } = zeilen(g, t, b * 0.84, h * 0.78, h * 0.15);
    g.fillStyle = farbe;
    g.textAlign = "center";
    g.textBaseline = "middle";
    L.forEach((z, i) => g.fillText(z, b / 2, h / 2 + (i - (L.length - 1) / 2) * k * 1.25));
  }
  function aufschrift(g, b, h, { t, wo }) {
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.lineJoin = "round";
    if (wo == "oben" || wo == "unten") {
      const { L, k } = zeilen(g, t, b * 0.9, h * 0.3, h * 0.095);
      const y0 = wo == "oben" ? h * 0.05 + k * 0.6 : h * 0.95 - k * 0.6 - (L.length - 1) * k * 1.2;
      g.strokeStyle = "#000";
      g.fillStyle = "#fff";
      g.lineWidth = k * 0.28;
      L.forEach((z, i) => {
        g.strokeText(z, b / 2, y0 + i * k * 1.2);
        g.fillText(z, b / 2, y0 + i * k * 1.2);
      });
      return;
    }
    // Sprechblase links oder rechts oben, die Spitze zeigt zur Mitte
    const { L, k } = zeilen(g, t, b * 0.34, h * 0.3, h * 0.07);
    const w = Math.max(...L.map(z => g.measureText(z).width)) + k * 1.6;
    const v = L.length * k * 1.25 + k * 1.1;
    const x = wo == "links" ? b * 0.04 : b * 0.96 - w;
    const y = h * 0.06;
    const s = wo == "links" ? 1 : -1;
    const spitze = wo == "links" ? x + w * 0.72 : x + w * 0.28;
    const r = k * 0.7;
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + v, r);
    g.arcTo(x + w, y + v, x, y + v, r);
    if (s > 0) {
      g.lineTo(spitze + k * 0.5, y + v);
      g.lineTo(spitze + k * 1.3, y + v + k * 1.5);
      g.lineTo(spitze - k * 0.5, y + v);
    } else {
      g.lineTo(spitze + k * 0.5, y + v);
      g.lineTo(spitze - k * 1.3, y + v + k * 1.5);
      g.lineTo(spitze - k * 0.5, y + v);
    }
    g.arcTo(x, y + v, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
    g.fillStyle = "#fff";
    g.strokeStyle = S;
    g.lineWidth = h * 0.009;
    g.fill();
    g.stroke();
    g.fillStyle = S;
    L.forEach((z, i) => g.fillText(z, x + w / 2, y + v / 2 + (i - (L.length - 1) / 2) * k * 1.25));
  }
  const VORLAGEN = {}; // Name → f(g, b, h) zeichnet hinter die Striche, siehe daumenkino.js
  /* o: { gross: fertig geladenes großes Foto, licht: Faktor gegen Flackern, vorlage } */
  function maleBild(g, b, h, X, o = {}) {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalAlpha = 1;
    g.fillStyle = "#fff";
    g.fillRect(0, 0, b, h);
    if (!X) return;
    if (X.k) tafel(g, b, h, X.k);
    else if (X.f) {
      const q = o.gross || lager.get(X.f)?.klein;
      if (q) {
        g.drawImage(q, 0, 0, b, h);
        const l = o.licht || 1;
        if (l < 0.99) {
          g.fillStyle = `rgba(0,0,0,${1 - l})`;
          g.fillRect(0, 0, b, h);
        } else if (l > 1.01) {
          g.globalCompositeOperation = "lighter";
          g.globalAlpha = l - 1;
          g.drawImage(q, 0, 0, b, h);
          g.globalAlpha = 1;
          g.globalCompositeOperation = "source-over";
        }
      }
    } else if (o.vorlage) VORLAGEN[o.vorlage]?.(g, b, h);
    maleStriche(g, b, h, X.s);
    if (X.t?.t) aufschrift(g, b, h, X.t);
  }

  /* ---------- Ton: alle Klänge zu einer Spur mischen ---------- */
  const REGAL = {
    geraeusche: [
      ["t-boing", "Boing"],
      ["t-plopp", "Plopp"],
      ["t-wusch", "Wusch"],
      ["t-schritte", "Schritte"],
      ["t-trommel", "Trommelwirbel"],
      ["t-tusch", "Tusch"],
      ["t-rutsch", "Rutschen"],
      ["t-pfeifen", "Fall"],
      ["t-schnarch", "Schnarchen"],
      ["t-rascheln", "Rascheln"],
      ["g-bling", "Bling"],
      ["g-klopfen", "Klopfen"],
      ["g-knarz", "Knarzen"],
      ["g-knusper", "Kauen"],
      ["g-patsch", "Patsch"],
      ["g-platsch", "Platsch"],
      ["g-applaus", "Applaus"],
    ],
    musik: [
      ["musik-swing", "Swing"],
      ["musik-hopser", "Verfolgung"],
      ["musik-nebel", "Spannung"],
      ["musik-seerose", "Ruhig"],
      ["musik-nachricht", "Nachrichten"],
      ["musik-abspann", "Abspann"],
    ],
  };
  const klang = K => (K.art == "regal" ? TONWERK.hole(K.q) : Promise.resolve(toene.get(K.q)));
  async function mischen(F) {
    const R = TONWERK.RATE;
    const n = Math.ceil(dauer(F) * R);
    if (!F.ton.length || !n) return null;
    const aus = [new Float32Array(n), new Float32Array(n)];
    for (const K of F.ton) {
      const q = await klang(K);
      if (!q) continue;
      const a = Math.round(K.ab * R);
      const v = Math.round(K.von * R);
      const l = Math.min(Math.round((K.bis - K.von) * R), q.y[0].length - v, n - a);
      const weich = Math.min(l / 2, (K.spur == 2 ? 0.6 : 0.008) * R);
      for (let j = 0; j < 2; j++) {
        const y = q.y[j] || q.y[0];
        const z = aus[j];
        for (let i = Math.max(0, -a); i < l; i++)
          z[a + i] += y[v + i] * K.laut * Math.min(1, i / 300, (l - i) / weich);
      }
    }
    // Wird es zusammen zu laut, alles gleichmäßig leiser stellen. Sonst knackt es
    let spitze = 1;
    for (const z of aus) for (let i = 0; i < n; i++) spitze = Math.max(spitze, Math.abs(z[i]));
    if (spitze > 1) for (const z of aus) for (let i = 0; i < n; i++) z[i] *= 0.97 / spitze;
    return aus;
  }

  /* ---------- Ausgabe als Filmdatei: Der Film läuft einmal durch und wird dabei aufgenommen ---------- */
  const filmart = () =>
    [
      "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
      "video/mp4;codecs=avc1.42E01F,mp4a.40.2",
      "video/mp4",
      "video/webm;codecs=vp9,opus",
      "video/webm;codecs=vp8,opus",
      "video/webm",
    ].find(a => globalThis.MediaRecorder?.isTypeSupported?.(a));
  /* male(g, t) zeichnet den Zeitpunkt t. Ergebnis: { blob, endung, b, h, dauer } */
  async function filme({ b = B, h = H, dauer, male, ton, melde = () => {}, da = () => true }) {
    const art = filmart();
    const c = leinwand(b, h);
    if (!art || !c.captureStream) throw new Error("kein Filmformat");
    const g = c.getContext("2d");
    const A = TONWERK.buehne();
    const ziel = A.createMediaStreamDestination();
    await male(g, 0);
    const strom = new MediaStream([
      ...c.captureStream(30).getVideoTracks(),
      ...(ton ? ziel.stream.getAudioTracks() : []),
    ]);
    const R = new MediaRecorder(strom, { mimeType: art, videoBitsPerSecond: h > 800 ? 9e6 : 5e6 });
    const teile = [];
    R.ondataavailable = e => e.data.size && teile.push(e.data);
    const fertig = new Promise(r => (R.onstop = r));
    R.start(500);
    const t0 = A.currentTime + 0.15;
    let q = null;
    if (ton) {
      q = A.createBufferSource();
      q.buffer = TONWERK.puffer(ton);
      q.connect(ziel);
      q.start(t0);
    }
    await new Promise(r => {
      const schritt = async () => {
        const t = A.currentTime - t0;
        if (t >= dauer || !da()) return r();
        await male(g, Math.max(0, t));
        melde(Math.max(0, t) / dauer);
        requestAnimationFrame(schritt);
      };
      schritt();
    });
    R.stop();
    await fertig;
    try {
      q?.stop();
    } catch (e) {
      // schon zu Ende
    }
    strom.getTracks().forEach(t => t.stop());
    return { blob: new Blob(teile, { type: art.split(";")[0] }), endung: art.startsWith("video/mp4") ? "mp4" : "webm", b, h, dauer }; // prettier-ignore
  }
  // Das große Foto erst laden, wenn es gebraucht wird, und nur die letzten behalten
  const grosse = new Map();
  async function gross(f) {
    if (!f || !lager.has(f)) return null;
    if (!grosse.has(f)) {
      const url = URL.createObjectURL(lager.get(f).blob);
      grosse.set(f, bildAus(url).then(b => ((b.zu = () => URL.revokeObjectURL(url)), b))); // prettier-ignore
      if (grosse.size > 12) {
        const [alt, p] = grosse.entries().next().value;
        grosse.delete(alt);
        p.then(b => b.zu?.());
      }
    }
    return grosse.get(f);
  }
  // Zeichner für einen ganzen Film in voller Größe
  function zeichner(F, b, h) {
    const licht = F.glatt ? glaetten(F.bilder.map(x => lager.get(x.f)?.hell || 0)) : [];
    let war = -1;
    return async (g, t) => {
      const i = bei(F, t);
      // Auch ein stehendes Bild neu malen, sonst bekommt die Aufnahme keine Bilder mehr
      const X = F.bilder[i];
      const q = await gross(X.f);
      maleBild(g, b, h, X, { gross: q, licht: licht[i], vorlage: F.vorlage });
      if (i != war && F.bilder[i + 1]) gross(F.bilder[i + 1].f); // das nächste schon holen
      war = i;
    };
  }
  async function gifAus({ b, h, zeiten, male, farben = 256, streuen = true, melde }) {
    const c = leinwand(b, h);
    const g = c.getContext("2d", { willReadFrequently: true });
    const bilder = [];
    for (let i = 0; i < zeiten.length; i++) {
      await male(g, zeiten[i].t, i);
      bilder.push({ d: g.getImageData(0, 0, b, h).data, cs: zeiten[i].cs });
      melde?.((i / zeiten.length) * 0.4);
      if (i % 5 == 4) await new Promise(r => setTimeout(r));
    }
    const { bytes, tafel } = await GIFBAU.bau({ b, h, bilder, farben, streuen, melde: x => melde?.(0.4 + 0.6 * x) }); // prettier-ignore
    return { blob: new Blob([bytes], { type: "image/gif" }), farben: tafel.length };
  }
  const gifFilm = (F, o) => {
    const male = zeichner(F, o.b, o.h);
    const cs = hundertstel(F.bilder.map(x => x.h), F.fps); // prettier-ignore
    return gifAus({ ...o, zeiten: F.bilder.map((_, i) => ({ t: beginn(F, i) + 0.001, cs: cs[i] })), male });
  };

  /* ---------- Projektdatei (.trick): ein ZIP mit projekt.json, Fotos und Tönen ---------- */
  const bytes = async blob => new Uint8Array(await blob.arrayBuffer());
  async function packe(F) {
    const D = [{ name: "projekt.json", daten: new TextEncoder().encode(JSON.stringify({ art: "trickfilm", v: 1, F }, null, 1)) }]; // prettier-ignore
    for (const f of new Set(F.bilder.map(x => x.f).filter(Boolean)))
      if (lager.has(f)) D.push({ name: `bilder/${f}.jpg`, daten: await bytes(lager.get(f).blob) });
    for (const k of new Set(F.ton.filter(x => x.art == "lager").map(x => x.q))) {
      const t = toene.get(k);
      if (!t) continue;
      D.push({ name: `ton/${k}.${t.blob ? "datei" : "wav"}`, daten: t.blob ? await bytes(t.blob) : new Uint8Array(TONWERK.wav(t.y)) }); // prettier-ignore
    }
    return new Blob(ZIPBAU.packe(D), { type: "application/octet-stream" });
  }
  const zahl = (x, a, b, sonst) => (Number.isFinite(+x) ? Math.max(a, Math.min(b, +x)) : sonst);
  const wort = (t, n) => (typeof t == "string" ? t.slice(0, n) : "");
  const kennung = t => (/^[a-z0-9-]{1,40}$/.test(t) ? t : "");
  // Fremde Dateien: nur übernehmen, was zum Film passt
  function sauber(q) {
    const F = neu({
      name: wort(q?.name, 80),
      von: wort(q?.von, 80),
      fps: Math.round(zahl(q?.fps, 1, 30, 12)),
      glatt: !!q?.glatt,
      vorlage: kennung(q?.vorlage || ""),
    });
    const C = c => (/^#[0-9a-f]{3,6}$/i.test(c) ? c : S);
    F.bilder = (Array.isArray(q?.bilder) ? q.bilder : []).slice(0, 2000).map(x => ({
      f: kennung(x?.f || ""),
      h: Math.round(zahl(x?.h, 1, 99, 1)),
      ...(x?.k?.t ? { k: { t: wort(x.k.t, 300), c: kennung(x.k.c || "") } } : {}),
      ...(x?.t?.t ? { t: { t: wort(x.t.t, 200), wo: kennung(x.t.wo || "") } } : {}),
      ...(Array.isArray(x?.s) ? { s: x.s.slice(0, 600).map(s => ({ c: C(s?.c), w: zahl(s?.w, 1, 120, 7), a: kennung(s?.a || ""), p: (Array.isArray(s?.p) ? s.p : [0, 0]).slice(0, 4000).map(v => zahl(v, -999, 1999, 0)) })) } : {}),
    })); // prettier-ignore
    F.ton = (Array.isArray(q?.ton) ? q.ton : []).slice(0, 60).map((k, i) => ({
      id: i + 1,
      art: k?.art == "regal" ? "regal" : "lager",
      q: kennung(k?.q || ""),
      n: wort(k?.n, 40),
      ab: zahl(k?.ab, 0, 3600, 0),
      von: zahl(k?.von, 0, 3600, 0),
      bis: zahl(k?.bis, 0, 3600, 1),
      laut: zahl(k?.laut, 0, 1.5, 1),
      spur: Math.round(zahl(k?.spur, 0, 2, 1)),
    }));
    return F;
  }
  async function entpacke(datei) {
    const Z = ZIPBAU.lies(await bytes(datei));
    if (!Z["projekt.json"]) throw new Error("kein Trickfilm");
    const q = JSON.parse(new TextDecoder().decode(Z["projekt.json"]));
    if (q.art != "trickfilm") throw new Error("kein Trickfilm");
    const F = sauber(q.F);
    for (const [name, daten] of Object.entries(Z)) {
      const [, ort, id] = name.match(/^(bilder|ton)\/([a-z0-9-]+)\.\w+$/) || [];
      if (ort == "bilder") await ablegen(new Blob([daten], { type: "image/jpeg" }), id);
      if (ort == "ton") {
        const blob = new Blob([daten]);
        toene.set(id, { ...(await TONWERK.entpacke(daten.slice().buffer)), blob });
      }
    }
    F.bilder = F.bilder.filter(x => !x.f || lager.has(x.f));
    F.ton = F.ton.filter(k => k.art == "regal" || toene.has(k.q));
    return F;
  }

  /* ---------- Merken auf diesem Gerät: IndexedDB, nur mit Häkchen ---------- */
  const DB = "trickstudio";
  const auf = () =>
    new Promise((ja, nein) => {
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => {
        r.result.createObjectStore("filme");
        r.result.createObjectStore("dateien");
      };
      r.onsuccess = () => ja(r.result);
      r.onerror = () => nein(r.error);
    });
  const warte = r => new Promise((ja, nein) => ((r.onsuccess = () => ja(r.result)), (r.onerror = () => nein(r.error)))); // prettier-ignore
  const geraet = {
    async sichere(name, F) {
      const db = await auf();
      try {
        const da = new Set(await warte(db.transaction("dateien").objectStore("dateien").getAllKeys()));
        const neue = [];
        for (const f of new Set(F.bilder.map(x => x.f).filter(Boolean)))
          if (!da.has("b" + f) && lager.has(f)) neue.push(["b" + f, await lager.get(f).blob.arrayBuffer()]);
        for (const k of new Set(F.ton.filter(x => x.art == "lager").map(x => x.q))) {
          const t = toene.get(k);
          if (!da.has("t" + k) && t)
            neue.push(["t" + k, t.blob ? await t.blob.arrayBuffer() : TONWERK.wav(t.y)]);
        }
        const T = db.transaction(["filme", "dateien"], "readwrite");
        neue.forEach(([k, v]) => T.objectStore("dateien").put(v, k));
        T.objectStore("filme").put({ F, zeit: Date.now() }, name);
        await new Promise((ja, nein) => ((T.oncomplete = ja), (T.onerror = T.onabort = () => nein(T.error)))); // prettier-ignore
      } finally {
        db.close();
      }
    },
    async hole(name) {
      const db = await auf();
      try {
        const e = await warte(db.transaction("filme").objectStore("filme").get(name));
        if (!e) return null;
        const F = sauber(e.F);
        const O = db.transaction("dateien").objectStore("dateien");
        const holen = k => warte(O.get(k));
        const fotos = [...new Set(F.bilder.map(x => x.f).filter(Boolean))].filter(f => !lager.has(f));
        const klaenge = [...new Set(F.ton.filter(x => x.art == "lager").map(x => x.q))].filter(k => !toene.has(k)); // prettier-ignore
        const daten = await Promise.all([
          ...fotos.map(f => holen("b" + f)),
          ...klaenge.map(k => holen("t" + k)),
        ]);
        for (let i = 0; i < fotos.length; i++)
          if (daten[i]) await ablegen(new Blob([daten[i]], { type: "image/jpeg" }), fotos[i]);
        for (let i = 0; i < klaenge.length; i++) {
          const d = daten[fotos.length + i];
          if (d) toene.set(klaenge[i], { ...(await TONWERK.entpacke(d.slice(0))), blob: new Blob([d]) });
        }
        F.bilder = F.bilder.filter(x => !x.f || lager.has(x.f));
        F.ton = F.ton.filter(k => k.art == "regal" || toene.has(k.q));
        return F;
      } finally {
        db.close();
      }
    },
    vergiss: () => new Promise(ja => { const r = indexedDB.deleteDatabase(DB); r.onsuccess = r.onerror = r.onblocked = ja; }), // prettier-ignore
  };

  /* ---------- Groß anzeigen: Das Programm füllt den ganzen Bildschirm, der Auftrag links verschwindet so lange ---------- */
  const gleichgross =
    '<button type="button" class="sm-voll" aria-pressed="false" title="Groß anzeigen" aria-label="Groß anzeigen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3H11V6H6V11H3ZM21 3V11H18V6H13V3ZM3 21V13H6V18H11V21ZM21 21H13V18H18V13H21Z"/></svg></button>';
  const schleife = '<button type="button" class="sm-rund" data-tat="schleife" aria-pressed="true" title="Endlos wiederholen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7H17V10L21 6L17 2V5H5V11H7ZM17 17H7V14L3 18L7 22V19H19V13H17Z"/></svg><span>Schleife</span></button>'; // prettier-ignore
  function voll(raum, W) {
    const el = W.el;
    const an = () => el.classList.contains("sm-ganz");
    const stelle = ja => {
      el.classList.toggle("sm-ganz", ja);
      document.documentElement.classList.toggle("sm-fest", ja);
      const k = el.querySelector(".sm-voll");
      k?.setAttribute("aria-pressed", ja);
      if (k) k.title = ja ? "Zurück zum Auftrag" : "Groß anzeigen";
    };
    raum.querySelector(".sm-voll").onclick = () => stelle(!an());
    stelle(an());
    if (el.sm_voll) return; // alles Weitere genügt einmal je Aufgabe
    el.sm_voll = true;
    FILM.wennWeg(el, () => an() && stelle(false));
    el.addEventListener("keydown", e => {
      if (e.key != "Escape" || !an()) return;
      e.stopPropagation();
      stelle(false);
    });
    // Der Auftrag ist verdeckt: Ist ein Ziel geschafft, steht das nächste in der Meldung
    const ziele = el.querySelector(".ki-ziele");
    const zahl = () => ziele.querySelectorAll(":scope > .ok").length;
    let da = zahl();
    new MutationObserver(() => {
      const n = zahl();
      if (n > da && an()) {
        const neu = ziele.querySelector(":scope > .dran > div > span");
        setTimeout(() => W.melde(neu ? `<b>Geschafft!</b> Als Nächstes: ${neu.innerHTML}` : "<b>Alles erledigt!</b> Mit dem Knopf oben rechts kommst du zurück zum Auftrag.", "ja")); // prettier-ignore
      }
      da = n;
    }).observe(ziele, { subtree: true, attributes: true, attributeFilter: ["class"] });
  }

  return {
    ...kern, gleichgross, voll, schleife, B, H, BB, HH, S, esc, leinwand, bildAus, blobAus, lager, toene, nummer, nimm, ablegen, ausDatei, maleBild, maleStriche, striche,
    TAFELN, VORLAGEN, REGAL, klang, mischen, filme, filmart, zeichner, gifAus, gifFilm, packe, entpacke, sauber, geraet, gross,
  }; // prettier-ignore
})();
if (typeof module != "undefined") module.exports = TRICK;

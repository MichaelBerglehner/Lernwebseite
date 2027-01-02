/* Rechnet das Filmstudio und die Zahlen aus Modul 2.8.3 ohne Browser nach: node tests/film.js */
const fs = require("fs"),
  vm = require("vm"),
  path = require("path");
const ORT = path.join(__dirname, "..");
const ueberall = { console, performance, setTimeout, Float32Array, ArrayBuffer, DataView };
const K = vm.createContext({ ...ueberall, document: { currentScript: null, querySelector: () => null } });
K.globalThis = K;
const hol = f => fs.readFileSync(path.join(ORT, f), "utf8");
const lade = f => vm.runInContext(hol(f), K, { filename: f });
vm.runInContext("const KI = { PROGRAMME: {}, klemme: (x, a, b) => Math.max(a, Math.min(b, x)) };", K);
["studio", "klang", "klangdaten", "raum", "figuren", "klipps", "kamera", "presse"].forEach(f =>
  lade(`js/film/${f}.js`),
);
vm.runInContext("const THEMEN = { i283: {} };", K);
["modul-2-8-3.js", "modul-2-8-3-projekt.js"].forEach(f => lade("inhalte/informatik/" + f));
const [KI, TONWERK, DATEN, KLIPPS, KLIPP, M] = [
  "KI",
  "TONWERK",
  "KLANGDATEN",
  "KLIPPS",
  "KLIPP",
  "THEMEN.i283.kapitel",
].map(x => vm.runInContext(x, K));

let gut = 0,
  fehler = 0;
const ok = (was, x, zusatz = "") => {
  if (x) return gut++;
  fehler++;
  console.log(`FEHLER ${was} ${zusatz}`);
};
const ist = (was, a, b) =>
  ok(
    was,
    JSON.stringify(a) === JSON.stringify(b),
    `\n   ist:  ${JSON.stringify(a)}\n   soll: ${JSON.stringify(b)}`,
  );
const nah = (was, a, b, wie = 0.01) => ok(was, Math.abs(a - b) <= wie, `${a} statt ${b}`);
const schritt = titel => {
  const s = M.flatMap(k => k.schritte).find(x => x.titel == titel);
  if (!s) throw new Error("Schritt fehlt: " + titel);
  return s;
};
const da = f => fs.existsSync(path.join(ORT, f));
const R = 44100;
const sinus = (f, laut = 0.5, sek = 1) =>
  Float32Array.from({ length: R * sek }, (_, i) => laut * Math.sin((2 * Math.PI * f * i) / R));

// ---------- Klipps: Zeiten, Ton, Dateien ----------
{
  const namen = Object.keys(KLIPPS);
  ist("Zehn Klipps", namen.length, 10);
  const material = [...hol("js/film/material.js").matchAll(/\["(\w+)", "([^"]+)", ([\d.]+)\]/g)].map(z =>
    z.slice(1),
  );
  ist(
    "Drehmaterial nennt dieselben Klipps, Namen und Längen",
    material,
    namen.map(n => [n, KLIPPS[n].name, String(KLIPPS[n].dauer)]),
  );
  for (const n of namen) {
    const k = KLIPPS[n];
    nah(n + ": Ton so lang wie das Bild", DATEN.dauer[n], k.dauer, 0.02);
    ok(
      n + ": Dateien da",
      ["mp3", "mp4"].every(e => da(`medien/film/${n}.${e}`)) && da(`bilder/paula/film-${n}.jpg`),
    );
    const [a, b] = k.nutz;
    ok(n + ": der brauchbare Teil liegt im Klipp", a >= 0 && a < b && b <= k.dauer);
    for (const [x, y, was] of k.muell)
      ok(
        `${n}: ${was} liegt außerhalb oder mittendrin, aber ist nicht alles`,
        y <= a || x >= b || (x > a + 1 && y < b - 1),
      );
    for (let t = 0; t <= k.dauer; t += k.dauer / 7) {
      const { K: kam, dinge } = k.bild(t);
      ok(
        `${n}: bei ${t.toFixed(1)} s steht etwas vor der Kamera`,
        dinge.length > 0 && Object.values(kam).every(z => typeof z != "number" || Number.isFinite(z)),
      );
    }
    // Die Randlochung verrät Klipp und Zeit, auch wenn die Hälfte verdeckt ist
    for (let t = 0.05; t < k.dauer; t += 0.37) {
      const L = [...KLIPP.lochbild(n, t)].map(z => (z == "1" ? 230 : 20));
      const [name, zeit] = KLIPP.lies(i => L[i]) || [];
      ok(
        `${n}: Lochung bei ${t.toFixed(2)} s`,
        name == n && t - zeit >= -0.01 && t - zeit < 0.21,
        `${name} ${zeit}`,
      );
      const verdeckt = KLIPP.lies(i => (i > 3 && i < 12 ? 128 : L[i]));
      ok(`${n}: Lochung mit Titel darüber`, verdeckt?.[0] == n);
    }
  }
  for (const [f, L] of Object.entries(KLIPP.FILME)) {
    ok(
      `Film „${f}“: keine Klappe, kein Gerd`,
      L.every(([n, a, b]) => b <= KLIPPS[n].dauer && KLIPPS[n].muell.every(([x, y]) => b <= x || a >= y)),
    );
  }
  for (const [n, W] of Object.entries(DATEN.worte)) {
    ok(
      n + ": Wörter der Reihe nach",
      W.every(
        (w, i) => w.von < w.bis && w.bis <= DATEN.dauer[n] + 0.01 && (!i || w.von >= W[i - 1].bis - 0.02),
      ),
    );
    ok(n + ": Aufnahme da", da(`medien/film/${n}.mp3`));
  }
  ist("Drei Ähs", DATEN.worte.ansage.filter(w => w.art == "aeh").length, 3);
  ist("Gerd stört dreimal", DATEN.worte.stoerung.filter(w => w.art == "stoer").length, 3);
  const t = hol("js/film/material.js");
  for (const [, n] of t
    .split("const MUSIK")[1]
    .split("const LAUTE")[0]
    .matchAll(/\["(\w+)",/g))
    ok(
      "Musik " + n,
      ["mp3", "mp4"].every(e => da(`medien/film/musik-${n}.${e}`)),
    );
  for (const [, n] of t
    .split("const LAUTE")[1]
    .split("];")[0]
    .matchAll(/\["(\w+)",/g))
    ok("Geräusch " + n, da(`medien/film/g-${n}.mp3`));
}

// ---------- Kamera: Jede verlangte Einstellung muss man auch einstellen können ----------
{
  const C = KI.Kamera;
  const geht = {};
  for (let ab = 0.42; ab <= 19; ab *= 1.02)
    for (let hoch = -50; hoch <= 80; hoch++) {
      const k = C.kran({ ab, hoch, rund: 0 });
      const d = C.deute({ ab, hoch: k.hoch });
      const s = d.groesse + " " + d.perspektive;
      geht[s] = (geht[s] || 0) + 1;
    }
  M.forEach((kap, i) =>
    kap.schritte.forEach((s, n) => {
      if (s.daten?.modus != "ansage") return;
      for (const [g, p] of s.daten.ansagen) {
        const treffer = Object.entries(geht).reduce(
          (z, [k, v]) => z + (k.startsWith(g + " ") && (!p || k.endsWith(" " + p)) ? v : 0),
          0,
        );
        ok(`${i + 1}/${n + 1}: ${g} ${p || ""} lässt sich einstellen`, treffer > 20, treffer);
      }
    }),
  );
  ok("Aus der Ferne geht kein Froschblick", !geht["totale frosch"] && !geht["weit frosch"]);
  for (const r of [0, 0.25, 0.5, 0.75, 1])
    nah("Regler und Meter passen zusammen", C.regler(C.meter(r)), r, 1e-6);
  // Zoom oder Fahrt: Nur bei der Fahrt verschiebt sich der Hintergrund
  const winkel = (W, x) => {
    const k = C.wegkamera(W, x);
    return Math.atan2(0 - k.x, 1.2 - k.y) - Math.atan2(0 - k.x, -1.4 - k.y);
  };
  const aendert = n => Math.abs(winkel(C.WEGE[n], 1) - winkel(C.WEGE[n], 0));
  ok("Beim Zoom bleibt der Brunnen hinter Axel", aendert("zoom") < 0.01, aendert("zoom"));
  ok("Bei der Parallelfahrt zieht er vorbei", aendert("parallel") > 0.2, aendert("parallel"));
}

// ---------- Ton ----------
{
  nah(
    "Pegel eines Sinus mit halber Höhe",
    TONWERK.pegel(sinus(1000)).mittel,
    20 * Math.log10(0.5 / Math.SQRT2),
    0.05,
  );
  nah("Spitze", TONWERK.pegel(sinus(1000)).spitze, -6.02, 0.02);
  for (const [f, o, db] of [
    [100, { hoch: 200 }, 48],
    [400, { hoch: 200 }, 0],
    [7600, { tief: 3800 }, 48],
    [1000, { tief: 3800 }, 0],
    [200, { hoch: 200 }, 3],
  ]) {
    const nach = TONWERK.pegel(TONWERK.filter(sinus(f), o), R / 2).mittel;
    // Weit oben nimmt der echte Filter etwas mehr weg als die gezeichnete Kurve
    nah(
      `Filter ${JSON.stringify(o)} bei ${f} Hz: so viel leiser`,
      TONWERK.pegel(sinus(f), R / 2).mittel - nach,
      db,
      f > 5000 ? 6 : 0.6,
    );
    nah(`Kurve ${JSON.stringify(o)} bei ${f} Hz`, -TONWERK.zuDb(TONWERK.durchlass(f, o)), db, 0.6);
  }
  const s = TONWERK.spektrum(sinus(1000), [
    [900, 1100],
    [2000, 2500],
  ]);
  ok("Spektrum findet den Ton", s[0] - s[1] > 40, s);
  const stufen = new Set(TONWERK.grob(sinus(440, 1), R, 2));
  ok("2 Bit sind höchstens vier Stufen", stufen.size <= 4, stufen.size);
  const w = new DataView(TONWERK.wav([sinus(440), sinus(440)], R, 16));
  const t = (o, n) => String.fromCharCode(...Array.from({ length: n }, (_, i) => w.getUint8(o + i)));
  ist(
    "WAV-Kopf",
    [
      t(0, 4),
      t(8, 4),
      w.getUint16(22, true),
      w.getUint32(24, true),
      w.getUint16(34, true),
      w.getUint32(40, true),
    ],
    ["RIFF", "WAVE", 2, R, 16, R * 4],
  );
}

// ---------- Zahlen in den Aufgaben ----------
{
  const wert = (titel, n) => schritt(titel).aufgaben[n][1];
  const zahl = t => +t.replace(/^§≈?/, "").split(/[~|]/)[0].replace(/\s/g, "").replace(",", ".");
  const P = 1920 * 1080;
  ist("Pixel Full HD", zahl(wert("Ein Film ohne Verpackung", 0)), P);
  nah("Megabyte je Bild", zahl(wert("Ein Film ohne Verpackung", 1)), (P * 3) / 1e6, 0.05);
  nah("Megabyte je Sekunde", zahl(wert("Ein Film ohne Verpackung", 2)), (P * 3 * 25) / 1e6, 0.5);
  nah("Gigabyte je Minute", zahl(wert("Ein Film ohne Verpackung", 3)), (P * 3 * 25 * 60) / 1e9, 0.01);
  ist("Zwei Minuten mit 8 Mbit/s", zahl(wert("Wie groß wird mein Film?", 0)), (8 * 120) / 8);
  ist("45 MB in 90 Sekunden", zahl(wert("Wie groß wird mein Film?", 2)), (45 * 8) / 90);
  ok("Zwei Minuten ungepresst sind fast 19 GB", Math.round((P * 3 * 25 * 120) / 1e9) == 19);
  const { dateigroesse, KUNDEN } = KI.Presse;
  ok("720p statt 1080p: rund 40 MB", Math.abs(dateigroesse("mp4", 720, 120) - 40) < 2);
  nah("WAV ist elfmal so groß wie MP3", dateigroesse("wav", 0, 60) / dateigroesse("mp3", 0, 60), 11, 0.1);
  // Passt jede Begründung am Exportschalter zur ausgerechneten Größe?
  const mb = (k, f, h) => dateigroesse(f, h, KUNDEN[k].sek);
  ok(
    "Beamer: 1080p passt auf den Stick, 4K und MOV nicht",
    mb("beamer", "mp4", 1080) < 500 && mb("beamer", "mp4", 2160) > 500 && mb("beamer", "mov", 1080) > 500,
  );
  ok(
    "Mail: nur bis 720p unter 20 MB",
    mb("mail", "mp4", 720) < 20 && mb("mail", "mp4", 1080) > 20 && mb("mail", "mov", 360) > 20,
  );
  ok(
    "Abgabe: nur bis 720p unter 100 MB",
    mb("abgabe", "mp4", 720) < 100 && mb("abgabe", "mp4", 1080) > 100 && mb("abgabe", "mov", 720) > 100,
  );
  const loesbar = { beamer: 1, mail: 1, radio: 1, schnitt: 1, abgabe: 1 };
  for (const [k, W] of Object.entries(KUNDEN)) {
    const gute = ["mp4", "mov", "mp3", "wav", "gif"].flatMap(f =>
      [360, 720, 1080, 2160].filter(h => !W.gut(f, h)).map(h => (["mp3", "wav"].includes(f) ? f : f + h)),
    );
    ist(`${k}: genau eine Lösung`, new Set(gute).size, loesbar[k]);
  }
}

// ---------- Jede Datei, auf die eine Stunde verweist ----------
{
  const t = hol("inhalte/informatik/modul-2-8-3.js") + hol("inhalte/informatik/modul-2-8-3-projekt.js");
  const B = new Set([...t.matchAll(/"((?:arbeitsblaetter|word|excel|medien)\/[^"\\]+)/g)].map(z => z[1]));
  ok("Es gibt Arbeitsblätter", B.size >= 3, B.size);
  for (const f of B) ok("Datei da: " + f, da(f));
  for (const k of M)
    for (const s of k.schritte)
      for (const b of [s.bild, k.bild, k.figur, s.figur]) if (b?.trim()) ok("Bild da: " + b, da(b));
}

console.log(gut, "gut,", fehler, "Fehler");
process.exit(fehler ? 1 : 0);

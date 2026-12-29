/* Prüft alle Aufgaben der Blockwerkstatt in Modul 1.2, ohne Browser:
   - Jede Musterlösung löst ihre Stufe, auf allen Karten, mit den Bausteinen aus der Palette und nicht zu lang.
   - Ein leeres Programm und das Programm vom Anfang (zum Beispiel mit einem Fehler) lösen sie nicht.
   - Die Vorhersagen enden auf einem Feld der Karte, auch wenn die Karte gedreht ist.
   Aufruf: node tests/bloecke.js [Nummer der Stunde]      mit --kurz sucht er auch die kürzeste Lösung */
const fs = require("fs");
const vm = require("vm");
process.chdir(__dirname + "/..");
const umwelt = vm.createContext({
  console,
  performance,
  setTimeout,
  clearTimeout,
  TextDecoder,
  TextEncoder,
  navigator: {},
  document: { currentScript: null, querySelectorAll: () => [] },
  addEventListener() {},
  dispatchEvent() {},
});
const lade = f => vm.runInContext(fs.readFileSync(f, "utf8"), umwelt, { filename: f });
vm.runInContext("const THEMEN = { i12: {} };", umwelt);
[
  "js/pruefungen/python",
  "js/bloecke/aufgabe",
  "js/bloecke/sprache",
  "js/bloecke/lauf",
  "js/bloecke/welt-raster",
  "js/bloecke/welt-spur",
  "js/bloecke/welt-buehne",
  "js/bloecke/welt-arena",
  "js/bloecke/ardubot",
  "inhalte/informatik/modul-1-2",
].forEach(f => lade(f + ".js"));
umwelt.NUR = +process.argv.find(a => /^\d+$/.test(a)) || 0;
umwelt.KURZ = process.argv.includes("--kurz");
vm.runInContext(
  `(() => {
  const { B, ausPython, jeder, zaehle } = SPRACHE;
  let fehler = 0, stufen = 0, aufgaben = 0;
  const sag = (wo, t) => { fehler++; console.log("FEHLER", wo, "–", t); };
  const programm = (c, t) => {
    const o = { liste: t.liste };
    const F = t.welt.figuren ? Object.keys(t.welt.figuren).filter(f => t.welt.figuren[f].programm !== false) : ["ich"];
    if (typeof c == "string") return { [F[0]]: ausPython(c, t.welt.art, o) };
    return Object.fromEntries(Object.entries(c).map(([f, x]) => [f, ausPython(x, t.welt.art, o)]));
  };
  // Eingaben für die Bühne: aus den Zielen abgeleitet, wenn nichts anderes angegeben ist
  const eingaben = t => t.probe || (t.ziele || t.welt.ziele || []).flatMap((z, i) => Array.from({ length: z.mal || 1 }, (_, k) => k).flatMap(k => {
    const zeit = 400 + i * 2600 + k * 300;
    return z.durch == "klick" ? [[zeit, "klick", "", z.figur]] : z.durch == "taste" ? [[zeit, "taste", z.taste || "leer"], [zeit + 60, "los", z.taste || "leer"]] : [];
  })).sort((a, b) => a[0] - b[0]);
  // Zufall, der bei jedem Aufruf gleich ausfällt
  const wuerfel = (z = 7) => () => (z = (z * 16807) % 2147483647) / 2147483647;
  const lauf = (t, prog) => {
    const art = t.welt.art;
    const n = (t.karten || t.varianten || t.welt.varianten || [1]).length;
    for (let nr = 0; nr < n; nr++) {
      const w = WELTEN[art]({ ...t.welt, ...t }, {}, nr);
      if (art == "spur") {
        const m = WELTEN.spur({ ...t.welt, ...t }, {});
        LAUF.sofort({ figuren: programm(t.vorlage || t.loesung, t), welt: m });
        w.vorlage = m.zustand().S;
      }
      let e;
      if (t.bot) e = t.bot(prog, w, LAUF);
      else e = LAUF.sofort({ figuren: prog, welt: w, tasten: eingaben(t), zeit: (t.zeit || 90) * 1000, zufall: wuerfel() });
      if (!e.ok) return { ...e, nr: nr + 1, w };
    }
    return { ok: true };
  };
  // Kürzeste Lösung ohne Wiederholung: Breitensuche über Ort, Richtung und eingesammelte Dinge
  const kuerzeste = t => {
    const K = (t.karte || t.karten[0]).map(z => [...z]);
    const dinge = []; let start;
    K.forEach((z, y) => z.forEach((c, x) => { if (c == "*") dinge.push(x + "," + y); const r = "^>v<".indexOf(c); if (r >= 0) start = [x, y, r]; }));
    const frei = (x, y) => K[y]?.[x] && !"#_I".includes(K[y][x]);
    const ziel = K.some(z => z.includes("F"));
    const R = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    let S = [[...start, 0]]; const da = new Set([S[0].join()]);
    for (let n = 0; S.length && n < 60; n++) {
      const N = [];
      for (const [x, y, r, m] of S) {
        if (m == 2 ** dinge.length - 1 && (!ziel || K[y][x] == "F")) return n;
        const dazu = (...s) => { if (!da.has(s.join())) { da.add(s.join()); N.push(s); } };
        dazu(x, y, (r + 1) % 4, m); dazu(x, y, (r + 3) % 4, m);
        if (frei(x + R[r][0], y + R[r][1])) dazu(x + R[r][0], y + R[r][1], r, m);
        const i = dinge.indexOf(x + "," + y); if (i >= 0) dazu(x, y, r, m | (1 << i));
      }
      S = N;
    }
  };
  THEMEN.i12.kapitel.forEach((k, i) => {
    if (NUR && NUR != i + 1) return;
    const zeit = k.schritte.reduce((n, s) => n + (s.zusatz ? 0 : s.min || 0), 0);
    let sterne = 0;
    k.schritte.forEach((s, j) => {
      if (s.art != "bloecke") return;
      aufgaben++;
      sterne += s.stufen.length;
      s.stufen.forEach((st, q) => {
        stufen++;
        const t = { ...s, liste: BLOCKSTAND.liste, ...st, welt: { ...s.welt, ...st.welt } };
        const wo = (i + 1) + "/" + (j + 1) + " " + s.titel + " " + "*".repeat(q + 1);
        try {
          if (s.modus == "vorhersage") {
            for (const g of [0, 1]) {
              const karte = g ? [...t.karte].reverse().map(z => [...z].reverse().map(c => ({ ">": "<", "<": ">", "^": "v", v: "^" })[c] || c).join("")) : t.karte;
              const w = WELTEN.raster({ ...t.welt, ...t, karte }, {}, 0);
              const e = LAUF.sofort({ figuren: programm(t.programm, t), welt: w });
              if (/Autsch|Halt|Straße|Kreis|nie/.test(e.m || "")) sag(wo, "Vorhersage stößt an: " + e.m);
            }
            return;
          }
          const L = programm(t.loesung, t);
          // Palette: Kommt jeder Baustein der Lösung vor?
          const P = new Set(["start"]);
          const nimm = p => { const a = Array.isArray(p) ? p : [p.split("*")[0]]; P.add(a[0]); a.slice(1).forEach(x => Array.isArray(x) ? nimm(x) : typeof x == "string" && B[x] && B[x].form != "satz" && P.add(x)); };
          t.bloecke.forEach(nimm);
          // Was am Anfang schon da ist, muss nicht noch einmal in der Palette liegen
          if (t.anfang) Object.values(programm(t.anfang, t)).forEach(S => jeder(S, x => P.add(x.b)));
          Object.values(L).forEach(S => jeder(S, x => P.has(x.b) || sag(wo, "Baustein fehlt in der Palette: " + x.b)));
          const n = Object.values(L).reduce((a, S) => a + zaehle(S), 0);
          if (t.max && n > t.max) sag(wo, "Lösung hat " + n + " Bausteine, erlaubt sind " + t.max);
          (t.muss || []).forEach(b => { let da = false; Object.values(L).forEach(S => jeder(S, x => (da = da || [b].flat().includes(x.b)))); if (!da) sag(wo, "Lösung ohne Pflicht-Baustein " + b); });
          const e = lauf(t, L);
          if (!e.ok) sag(wo, "Lösung klappt nicht" + (e.nr > 1 ? " auf Karte " + e.nr : "") + ": " + e.m);
          const leer = lauf(t, programm("", t));
          if (leer.ok) sag(wo, "Ein leeres Programm genügt schon");
          if (t.anfang) {
            const a = programm(t.anfang, t);
            if (lauf(t, a).ok) sag(wo, "Das Programm vom Anfang löst die Aufgabe schon");
          }
          if (t.karten?.length > 1 && q >= 0) {
            // Eine starre Lösung ohne Wiederholung darf nicht auf allen Karten passen
          }
          if (KURZ && t.welt.art == "raster" && !JSON.stringify(t.bloecke).match(/mal|solange|immer/) && !t.ziel && !JSON.stringify(t.karte || "").includes("o")) {
            const m = kuerzeste(t);
            if (m != n) console.log("  kürzer möglich:", wo, "Lösung", n, "kürzeste", m, "erlaubt", t.max || "-");
          }
        } catch (e) {
          sag(wo, e.message + (e.zeile ? " (Zeile " + e.zeile + ")" : ""));
        }
      });
    });
    console.log(String(i + 1).padStart(2), k.titel.padEnd(34), zeit + " min,", k.schritte.length, "Schritte,", sterne, "Sterne");
  });
  console.log(aufgaben + " Aufgaben, " + stufen + " Stufen, " + (fehler ? fehler + " Fehler" : "alles in Ordnung"));
  if (fehler) EXIT();
})()`,
  Object.assign(umwelt, { EXIT: () => (process.exitCode = 1) }),
);

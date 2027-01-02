/* Zeichnet alle Bilder zu Modul 2.8.2 (Filmpalast). Die Faultiere sind dieselben Puppen wie im Keyframe-Studio (js/trick/puppen.js),
   bewegt werden sie mit denselben Schlüsselbildern (js/trick/tween.js).

   Aufruf im Ordner der Webseite, braucht Node, für den QR-Code auch Python mit OpenCV:
     node erzeuger/bilder-2-8-2.js               alles
     node erzeuger/bilder-2-8-2.js figuren       nur einen Teil: figuren, palast, kacheln, schritte, buchstaben
   Ergebnis: bilder/figuren/, bilder/palast/, bilder/informatik/i282….svg und js/trick/buchstaben.js */
const fs = require("fs");
const vm = require("vm");
const T = require("../js/trick/puppen.js");
global.TWEEN = T;
const { flaeche, lies, lage, mal, setze, gruppe, neu, punkt, S } = T;
const nur = process.argv[2] || "";
const will = t => !nur || nur == t;

/* ---------- Buchstaben für das Keyframe-Studio: drei Schriften aus der Vektorwerkstatt ---------- */
function buchstaben() {
  const q = fs.readFileSync("js/werkstatt/schriftformen.js", "utf8");
  const alle = vm.runInNewContext(`${q};SCHRIFTEN`);
  const aus = Object.fromEntries(["poppins", "anton", "bitter"].map(k => [k, alle[k]]));
  fs.writeFileSync(
    "js/trick/buchstaben.js",
    `/* Umrisse von drei Schriften für das Keyframe-Studio, ein Auszug aus js/werkstatt/schriftformen.js (freie Schriften, SIL Open Font License).
   Erzeugt mit: node erzeuger/bilder-2-8-2.js buchstaben. Je Zeichen: Breite und Pfad, 1000 Einheiten sind eine Schriftgröße. */
TWEEN.schriften = ${JSON.stringify(aus)};
`,
  );
}
if (will("buchstaben")) buchstaben();
vm.runInThisContext(fs.readFileSync("js/trick/buchstaben.js", "utf8"));

/* ---------- Kleine Helfer: alles gibt SVG als Text zurück ---------- */
const r1 = x => +(+x).toFixed(1);
const P = (d, f = "none", w = 5, s = S, o) =>
  `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""}${o == null ? "" : ` opacity="${o}"`}/>`;
const L = (d, w = 5, s = S, dazu = "") => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}"${dazu}/>`;
const K = (x, y, r, f = "#fff", w = 5, s = S) =>
  `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`;
const R = (x, y, b, h, f = "#fff", r = 0, w = 5, s = S) =>
  `<rect x="${r1(x)}" y="${r1(y)}" width="${b}" height="${h}" rx="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`;
const G = (inhalt, x = 0, y = 0, s = 1, w = 0, sp = 1, dazu = "") =>
  `<g transform="translate(${r1(x)} ${r1(y)})${w ? ` rotate(${r1(w)})` : ""}${s != 1 || sp != 1 ? ` scale(${+(s * sp).toFixed(3)} ${+s.toFixed(3)})` : ""}"${dazu}>${inhalt}</g>`;
const O = (inhalt, o) => `<g opacity="${o}">${inhalt}</g>`;
// Text als Umriss, Mitte bei x | y. gross: Höhe der Großbuchstaben
function wort(t, x, y, gross, f = S, { schrift = "poppins", w = 0, s = S, dreh = 0, links = false } = {}) {
  const Z = T.schriften[schrift];
  const k = gross / Z.gross;
  let [d, b] = ["", 0];
  for (const c of t) {
    const [breit, p] = Z.z[c] || Z.z[" "];
    if (p) d += T.text(setze(lies(p), [k, 0, 0, k, b, 0]));
    b += breit * k;
  }
  return G(`<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}" paint-order="stroke"` : ""}/>`, x - (links ? 0 : (b / 2) * Math.cos((dreh * Math.PI) / 180) - 0), y + (links ? 0 : gross / 2 - (b / 2) * Math.sin((dreh * Math.PI) / 180)), 1, dreh); // prettier-ignore
}
const svg = (kasten, inhalt, dazu = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${kasten}"${dazu}><g stroke-linecap="round" stroke-linejoin="round">${inhalt}</g></svg>\n`;
let zahl = 0;
const schreib = (pfad, text) => {
  // Das Keyframe-Studio nummeriert seine Ebenen, in fertigen Bildern stört das nur
  fs.writeFileSync(pfad, text.replace(/ data-e="\d+"/g, ""));
  zahl++;
};

/* ---------- Die Leute ---------- */
const LEUTE = {
  stillfried: { n: "Stillfried", c: "#a8865f", look: { dazu: ["kappe"] }, pose: { mund: 0.3, zu: 0.5 } },
  flip: { n: "Flip Buch", c: "#8f9b6a", look: { dazu: ["brille", "fliege"] }, pose: { aR: [150, 0.9, -1], mund: 1 } },
  lou: { n: "Lou Ping", c: "#c98d5b", look: { dazu: ["band"] }, pose: { kopf: 12, aL: [165, 0.9, -1], aR: [165, 0.9, -1], auf: 0.7 } },
  anne: { n: "Anne Halten", c: "#9c8f88", look: { dazu: ["schleife"], wimpern: 1 }, pose: { aL: [90, 0.95, -1], aR: [90, 0.95, -1], zu: 0.1 } },
  cliff: { n: "Cliff Hänger", c: "#7c6450", look: { dazu: ["schal", "haare"] }, pose: { zu: 0.2, mund: -0.4, aR: [140, 0.6, -1] } },
  buehnhild: { n: "Bühnhild", c: "#b98a5a", look: { dazu: ["zopf", "helm"], wimpern: 1 }, pose: { aL: [120, 0.9, -1], aR: [60, 0.6, -1], auf: 0.8 } },
  tim: { n: "Tim Ing", c: "#8a7a6c", look: { dazu: ["uhr", "haare"] }, pose: { bx: 1, kx: 0.6 } },
  tuschnelda: { n: "Tuschnelda", c: "#a97455", look: { dazu: ["hoerer"], wimpern: 1 }, pose: { aR: [130, 0.7, -1], auf: 1 } },
  kay: { n: "Kay Frame", c: "#6f8a8f", look: { dazu: ["schluessel", "haare"] }, pose: { aL: [40, 0.7, 1] } },
  ela: { n: "Ela Stisch", c: "#c77f63", look: { dazu: ["band", "schleife"], wimpern: 1 }, pose: { bL: [30, 0.9, 1], bR: [30, 0.9, 1], aL: [130, 1, -1], aR: [130, 1, -1], auf: 1 } },
  meta: { n: "Meta Morphose", c: "#9a7fa6", look: { dazu: ["tuch"], wimpern: 1 }, pose: { kx: -0.5 } },
  marion: { n: "Marion Ette", c: "#b5946b", look: { dazu: ["locken"], wimpern: 1 }, pose: { rumpf: 10, kopf: -12, aL: [110, 0.8, -1], aR: [70, 0.9, -1], bL: [20, 0.8, 1] } },
  intro: { n: "Intro Vert", c: "#8d8468", look: { dazu: ["weste", "haare"] }, pose: { aL: [150, 0.55, -1], zu: 0.6, mund: 0, by: 1 } },
  theo: { n: "Theo End", c: "#7a6a5a", look: { dazu: ["zylinder", "fliege"] }, pose: { aR: [95, 0.9, -1], mund: 1 } },
  anni: { n: "Anni Mation", c: "#b07f52", look: { dazu: ["baske", "schal"], wimpern: 1 }, pose: { aR: [120, 0.95, -1], auf: 0.6, zu: 0.15 } },
}; // prettier-ignore
const NAMEN = Object.keys(LEUTE).filter(n => n != "anni");
const ebene = (name, keys, o = {}) => ({ id: 1, art: "figur", f: "faultier", look: LEUTE[name].look, ...o, keys: keys.map(k => neu({ c: LEUTE[name].c, ...k, pose: k.pose || {} })) }); // prettier-ignore
// Ein Faultier an einem Ort. pose ergänzt die übliche Haltung
const faul = (name, x, y, s = 1, pose, { look, w = 0, sp = 1, c } = {}) => {
  const Q = LEUTE[name];
  const E = { id: 1, art: "figur", f: "faultier", look: { ...Q.look, ...look }, keys: [neu({ x, y, b: s * sp, h: s, w, c: c || Q.c, pose: { ...Q.pose, ...pose } })] }; // prettier-ignore
  return gruppe(T.eintrag(E, E.keys[0]));
};
// Wo ist die Hand eines Faultiers, und wohin zeigt der Arm? [x, y, Winkel]
const hand = (name, k, pose, x = 0, y = 0, s = 1) => {
  const p = { ...T.puppen.faultier.pose, ...LEUTE[name]?.pose, ...pose };
  const g = T.griffe("faultier", p)[k];
  return [x + g[0] * s, y + g[1] * s, (k[1] == "L" ? 1 : -1) * p[k][0]];
};

// Hek Tick, der Kolibri. Die Flügel sind so schnell, dass man sie nur verschwommen sieht
const kolibri = (x, y, s = 1, { sp = 1, w = 0, matsch = true } = {}) =>
  G(
    `${matsch ? [-38, -14, 10].map((a, i) => G(P("M0 0C-10 -34 -60 -62 -84 -52C-74 -26 -40 2 0 0Z", "#bfe9dc", 3, "#11181b", [0.45, 0.7, 0.45][i]), 2, -6, 1, a + 20)).join("") : G(P("M0 0C-10 -34 -60 -62 -84 -52C-74 -26 -40 2 0 0Z", "#8fd4bd"), 2, -6, 1, 10)}
    ${P("M-26 18L-62 40L-46 42L-58 56L-40 50L-14 30Z", "#17795a")}
    ${P("M30 -24C44 -18 46 0 36 12C22 30 -6 36 -28 22C-40 12 -26 2 -8 0C6 -2 8 -14 12 -22C16 -30 24 -28 30 -24Z", "#2aa877")}
    ${P("M33 8C22 26 0 32 -18 24C-6 20 6 8 16 2C24 -2 32 0 33 8Z", "#f4efe2", 0)}
    ${P("M12 -8C18 2 32 4 41 -4C40 8 30 16 20 12C14 10 11 0 12 -8Z", "#d3261b", 4)}
    ${P("M40 -18L96 -27L41 -9Z", "#3b4348", 4)}
    ${K(29, -15, 6.5, "#fff", 3)}${K(31, -15, 3.2, S, 0)}${L("M21 -25L34 -23", 4)}
    ${L("M8 31L4 41M15 29L15 40", 3.5)}`,
    x, y, s, w, sp,
  ); // prettier-ignore

/* ---------- Sachen ---------- */
const ast = (d, dick, hell = "#9a6a3c") => L(d, dick + 9) + L(d, dick, hell);
const blattform = "M0 0C14 -18 42 -20 58 -4C44 12 16 14 0 0Z";
const blatt = (x, y, s, w, f = "#4f9d3a") => G(P(blattform, f, 4) + L("M4 -1L46 -4", 2.6), x, y, s, w);
const schatten = (x, y, b, h = b * 0.16) => `<ellipse cx="${x}" cy="${y}" rx="${b}" ry="${r1(h)}" fill="#000" opacity=".16"/>`; // prettier-ignore
const zettel = (x, y, s, w, innen, b = 92, h = 62) => G(R(-b / 2, -h / 2, b, h, "#fff", 3, 4) + innen, x, y, s, w);
const streifen = (x, y, s, w, B) => G(`${R(-6, -25, B.length * 58 + 8, 62, "#23292d", 4, 4)}${B.map((b, i) => `${[0, 1, 2, 3].map(j => `${R(i * 58 + j * 14.500 + 1, -21, 7, 6, "#fff", 1.500, 0)}${R(i * 58 + j * 14.500 + 1, 27, 7, 6, "#fff", 1.500, 0)}`).join("")}${G(`${R(0, -11, 52, 34, b.f || "#fff", 2, 0)}${b.i || ""}`, i * 58, 0)}`).join("")}`, x, y, s, w); // prettier-ignore
const kamera = (x, y, s = 1, sp = 1) => G(`${L("M0 0L-34 120M0 0L34 120M0 0V112", 13)}${L("M0 0L-34 120M0 0L34 120M0 0V112", 5, "#9fb0b8")}${R(-46, -62, 92, 62, "#3c4a52", 9)}${K(-8, -31, 21, "#9fd3ea")}${K(-8, -31, 9, "#1d3c4a", 0)}${K(-14, -37, 4, "#fff", 0)}${R(22, -54, 15, 9, "#ffd21f", 2, 3)}${R(-38, -74, 26, 13, "#d3261b", 3, 4)}`, x, y, s, 0, sp); // prettier-ignore
const lampe = (x, y, s = 1, sp = 1) => G(`${P("M-20 -84L-150 20L-60 96Z", "#fff3a8", 0, S, 0.55)}${L("M26 100L8 20L-4 -56", 12)}${L("M26 100L8 20L-4 -56", 4, "#c9d3d8")}${P("M-18 -98L22 -76L-24 -32L-54 -62Z", "#1d7ca1")}${R(-2, 98, 58, 11, "#3c4a52", 4)}`, x, y, s, 0, sp); // prettier-ignore

/* ---------- Bewegte Bilder: f(a) liefert für a von 0 bis 1 eine Zeichenliste mit immer gleich vielen Teilen ----------
   ruck: wie Einzelbilder, sonst fließend. bilder: so viele Bilder hat die Schleife */
const eintrag = (teile, m = lage()) => ({ id: 1, d: 1, m, teile });
const figur = (name, pose, m = lage(), { c, look } = {}) =>
  eintrag(T.puppen.faultier.bau({ ...LEUTE[name].pose, ...pose }, { ...LEUTE[name].look, ...look }, c || LEUTE[name].c), m); // prettier-ignore
const flach = Z => Z.flatMap(E => E.teile.map(q => ({ ...q, d: T.text(setze(q.p, E.m)) })));
const teil = (q, innen = "") =>
  `<path d="${q.d}" fill="${q.f || "none"}"${q.w ? ` stroke="${q.s}" stroke-width="${r1(q.w)}"` : ""}${q.o == null ? "" : ` opacity="${q.o}"`}${innen ? `>${innen}</path>` : "/>"}`;
const stand = f => flach(f(0)).map(q => teil(q)).join("");
function bewegt(f, { dauer = 2, bilder = 12, ruck = true } = {}) {
  const A = Array.from({ length: bilder }, (_, i) => flach(f(i / bilder)));
  if (!ruck) A.push(A[0]); // die Schleife läuft nahtlos weiter
  return A[0]
    .map((q, i) => {
      const was = (n, W) =>
        W.every(w => w == W[0]) ? "" : `<animate attributeName="${n}" dur="${dauer}s" repeatCount="indefinite"${ruck ? ' calcMode="discrete"' : ""} values="${W.join(";")}"/>`; // prettier-ignore
      return teil(q, was("d", A.map(Z => Z[i].d)) + was("fill", A.map(Z => Z[i].f || "none")) + (q.w ? was("stroke", A.map(Z => Z[i].s)) : "") + (A.some(Z => Z[i].o != null) ? was("opacity", A.map(Z => Z[i].o ?? 1)) : "")); // prettier-ignore
    })
    .join("");
}
// Der kleinste Kasten um eine Zeichenliste, dazu etwas Rand
function kasten(Z, rand = 6) {
  let [a, b, c, d] = [1e9, 1e9, -1e9, -1e9];
  for (const E of Z)
    for (const q of E.teile)
      for (const z of T.setze(q.p, E.m))
        for (let i = 1; i < z.length; i += 2) {
          const w = (q.w || 0) / 2 + rand;
          [a, b, c, d] = [Math.min(a, z[i] - w), Math.min(b, z[i + 1] - w), Math.max(c, z[i] + w), Math.max(d, z[i + 1] + w)]; // prettier-ignore
        }
  return [a, b, c - a, d - b].map(Math.round).join(" ");
}

/* ---------- Figuren einzeln: für die linke Spalte und für Karten ---------- */
if (will("figuren")) {
  for (const n in LEUTE) {
    const Z = [figur(n, {})];
    schreib(`bilder/figuren/${n}.svg`, svg(kasten(Z), stand(() => Z)));
    const E = [eintrag(T.puppen.faultier.bau({}, LEUTE[n].look, LEUTE[n].c))];
    const hoch = { theo: 26, meta: 8, marion: 6, anni: 6, buehnhild: 12, stillfried: 10 }[n] || 0;
    schreib(`bilder/palast/kopf-${n}.svg`, svg(`-${62 + hoch / 2} -${146 + hoch} ${124 + hoch} ${124 + hoch}`, stand(() => E))); // prettier-ignore
  }
  schreib("bilder/figuren/hektick.svg", svg("-96 -98 200 162", kolibri(0, 0)));
  schreib("bilder/figuren/anni-ruft.svg", svg("-104 -155 262 266", anniRuft(0, 0)));
}
function anniRuft(x, y, s = 1, sp = 1) {
  const pose = { aR: [88, 0.62, 1], kx: 0.9, auf: 0.9, kopf: -6, zu: 0.1, aL: [40, 0.8, 1] };
  const [hx, hy] = hand("anni", "aR", pose);
  return G(`${faul("anni", 0, 0, 1, pose)}${G(`${P("M-22 -8L34 -30V30L-22 8Z", "#ffd21f")}${P("M34 -30Q44 0 34 30", "#e0a01b", 4)}${L("M-10 9L-4 24", 6)}`, hx + 4, hy - 16, 0.9, -6)}`, x, y, s, 0, sp); // prettier-ignore
}

/* ---------- Die 14 im Filmpalast: Jeder hat seine Bewegung. 1 bis 8 ruckeln wie Einzelbilder, 9 bis 14 laufen weich ----------
   Die Mitte des Rumpfs liegt bei 0 | 0. Wer hängt, hält sich bei y = −118 fest, wer sitzt, sitzt bei y = 50 */
const sin = a => Math.sin(a * 2 * Math.PI);
const cos = a => Math.cos(a * 2 * Math.PI);
const sitz = { bL: [14, 0.86, 1], bR: [14, 0.86, 1], fu: 0.4 };
const hoch = { aL: [172, 0.99, -1], aR: [172, 0.99, -1], fu: 0, bL: [4, 0.99, 1], bR: [4, 0.99, 1] };
const um = (x, y, w) => mal(lage(x, y, w), lage(-x, -y)); // um einen Punkt drehen
const im = (L, a) => L[Math.floor(a * L.length + 1e-6) % L.length]; // das wievielte Bild der Liste?
const ding = (d, f, w = 5, s = S) => flaeche(d, f, w, s);
const linie = (d, w = 5, s = S) => ({ p: lies(d), f: "", s, w });
const farbrad = a => "#" + [0, 1, 2].map(i => Math.round(150 + 68 * cos(a - i / 3)).toString(16).padStart(2, "0")).join(""); // prettier-ignore
const PALAST = {
  stillfried: { dauer: 1.6, bilder: 8, f: a => [figur("stillfried", { ...sitz, aR: [im([128, 150, 168, 150], a), 0.92, -1], mund: 0.9, zu: im([0.4, 0.4, 0.4, 0.9], a) })] }, // prettier-ignore
  flip: {
    dauer: 1.6,
    bilder: 8,
    f(a) {
      const pose = { ...sitz, aR: [30, 0.5, 1], aL: [30, 0.5, 1], by: 1, zu: 0.3, kopf: 4 };
      const i = Math.floor(a * 8 + 1e-6);
      const u = (i % 4) / 3;
      return [
        figur("flip", pose),
        eintrag([ding("M-30 -4H34V40H-30Z", "#fff", 4), ding("M-30 -4H-22V40H-30Z", "#d3261b", 3), ding(`M${-4 + i * 3.4} ${26 - Math.abs(sin(a)) * 18}A6 6 0 1 1 ${8 + i * 3.4} ${26 - Math.abs(sin(a)) * 18}A6 6 0 1 1 ${-4 + i * 3.4} ${26 - Math.abs(sin(a)) * 18}Z`, "#1d7ca1", 2.5), ding(`M-24 -4Q${6 - u * 26} ${-26 + u * 6} ${34 - u * 62} ${-4 - sin(u / 2) * 20}V${40 - sin(u / 2) * 20}Q${6 - u * 26} ${18 + u * 6} -24 40Z`, "#f3eee2", 3.5)], lage(0, 2)),
      ]; // prettier-ignore
    },
  },
  lou: {
    dauer: 2.4,
    bilder: 16,
    f: a => [
      figur("lou", { aL: [128, 0.99, -1], aR: [128, 0.99, -1], bL: [38, 0.99, 1], bR: [38, 0.99, 1], kopf: 0, fu: 0, auf: 0.9, zu: 0.1 }, mal(lage(0, 0, a * 360), lage(0, 4, 0, 0.84))), // prettier-ignore
      eintrag([linie("M-104 0A104 104 0 1 1 104 0A104 104 0 1 1 -104 0", 15), linie("M-104 0A104 104 0 1 1 104 0A104 104 0 1 1 -104 0", 7, "#ffc629"), ...[0, 90, 180, 270].map(w => ({ p: setze(lies("M0 -109V-99"), lage(0, 0, w)), f: "", s: "#d3261b", w: 9 }))], lage(0, 0, a * 360)), // prettier-ignore
    ],
  },
  anne: {
    dauer: 1.6,
    bilder: 8,
    f(a) {
      const pose = { ...sitz, aL: [18, 0.94, 1], aR: [im([92, 92, 138, 138], a), 0.9, -1], zu: im([0.4, 0.4, 0.05, 0.05], a), mund: im([0.8, 0.8, 0.2, 0.2], a), auf: im([0, 0, 0.5, 0.5], a) }; // prettier-ignore
      const [x, y] = hand("anne", "aR", pose);
      return [
        eintrag([linie("M0 30V-26", 10), linie("M0 30V-26", 3.5, "#d9c9a3"), ding("M-12 -78H12L29 -61V-37L12 -20H-12L-29 -37V-61Z", "#d3261b", 4.5), linie("M-13 -49H13", 8, "#fff")], lage(x, y - 2, im([14, 14, -4, -4], a))), // prettier-ignore
        figur("anne", pose),
      ];
    },
  },
  cliff: { dauer: 1, bilder: 6, f: a => [figur("cliff", { aR: [176, 0.99, -1], aL: [im([60, 84, 60], a), 0.86, -1], bL: [im([44, -6, 20], a), 0.9, 1], bR: [im([-6, 44, 20], a), 0.9, 1], fu: 0, mund: -0.5, auf: im([0.5, 0.8, 0.6], a), zu: 0, kopf: im([-4, 4, 0], a) }, um(33, -118, im([-4, 4, 0], a)))] }, // prettier-ignore
  buehnhild: {
    dauer: 1.2,
    bilder: 6,
    f(a) {
      const w = im([150, 158, 150, 84, 62, 66], a);
      const pose = { ...sitz, aL: [24, 0.8, 1], aR: [w, im([0.84, 0.84, 0.84, 0.74, 0.58, 0.6], a), -1], auf: im([0.2, 0.3, 0.2, 0.6, 0.9, 0.5], a), kx: 0.5, by: 0.8 }; // prettier-ignore
      const [x, y] = hand("buehnhild", "aR", pose);
      return [
        eintrag([ding("M66 64H150V80H66Z", "#c98f55", 4.5), linie(`M128 ${im([42, 42, 42, 42, 54, 54], a)}V64`, 5)]),
        figur("buehnhild", pose),
        eintrag([linie("M0 10V-44", 11), linie("M0 10V-44", 4, "#c98f55"), ding("M-22 -62H20V-42H-22Z", "#9fb0b8", 4.5)], lage(x, y, im([4, -2, 4, 66, 96, 90], a))), // prettier-ignore
        eintrag([{ ...linie("M144 48L156 40M110 50L100 42M147 60L160 60", 4, "#e08a00"), o: im([0, 0, 0, 0, 1, 0], a) }]),
      ];
    },
  },
  tim: { dauer: 2, bilder: 12, f: a => [figur("tim", { ...sitz, kopf: im([-15, -8, 8, 15, 8, -8], (a * 2) % 1), bx: im([-1, 0, 1, 1, 0, -1], (a * 2) % 1), kx: 0, aR: [im([118, 128, 142, 152, 142, 128], (a * 2) % 1), 0.72, -1], aL: [22, 0.7, 1] })] }, // prettier-ignore
  tuschnelda: {
    dauer: 1.4,
    bilder: 7,
    f(a) {
      const u = im([0, 0.3, 0.75, 1, 0.55, 0.2, 0], a);
      const arm = [64 - u * 52, 0.66 - u * 0.06, 1];
      const pose = { ...sitz, aL: arm, aR: arm, auf: u > 0.9 ? 1 : 0.35, zu: u > 0.9 ? 0.95 : 0.3 };
      const [x, y] = hand("tuschnelda", "aR", pose);
      const B = s => eintrag([ding("M-7 -30A7 30 0 1 1 -7 30A7 30 0 1 1 -7 -30Z", "#ffc629", 4.5), ding("M-5 -8A4 8 0 1 1 -5 8A4 8 0 1 1 -5 -8Z", "#e0a01b", 3)], lage(s * (x * (1 - u) + 9 * u) + s * 3, y - 6, 0, s)); // prettier-ignore
      return [figur("tuschnelda", pose), B(-1), B(1), eintrag([{ ...linie("M0 -36V-54M-20 -30L-32 -44M20 -30L32 -44", 4.5, "#e08a00"), o: +(u == 1) }], lage(0, y))]; // prettier-ignore
    },
  },
  kay: {
    dauer: 3.2,
    bilder: 26,
    ruck: false,
    f(a) {
      const w = 13 * sin(a);
      const pose = { aR: [176, 0.99, -1], aL: [30 + 16 * sin(a - 0.12), 0.94, 1], bL: [6 + 14 * sin(a - 0.1), 0.98, 1], bR: [6 - 14 * sin(a - 0.1), 0.98, 1], fu: 0, kopf: -w * 0.6, mund: 1, zu: 0.45 }; // prettier-ignore
      return [figur("kay", pose, um(33, -118, w))];
    },
  },
  ela: {
    dauer: 1.5,
    bilder: 18,
    ruck: false,
    f(a) {
      const y = 22 - 26 * cos(a);
      const v = Math.abs(sin(a)); // schnell in der Mitte, dort ist sie gestreckt
      const h = 0.87 + 0.26 * v;
      const pose = { aL: [150, 0.94, -1], aR: [150, 0.94, -1], bL: [30 - 20 * v, 0.86, 1], bR: [30 - 20 * v, 0.86, 1], fu: 0, auf: 1, zu: 0.05 }; // prettier-ignore
      const m = lage(0, y, 0, 1 / h, h);
      const g = T.griffe("faultier", { ...T.puppen.faultier.pose, ...pose });
      const [[lx, ly], [rx, ry]] = [g.aL, g.aR].map(p => punkt(m, ...p));
      const band = `M${r1(lx)} ${r1(ly - 4)}L-46 -122M${r1(rx)} ${r1(ry - 4)}L46 -122`;
      return [eintrag([linie(band, 11), linie(band, 4, "#ef8fb0")]), figur("ela", pose, m)];
    },
  },
  meta: {
    dauer: 6,
    bilder: 36,
    ruck: false,
    f(a) {
      const pose = { ...sitz, aR: [140 + 5 * sin(a * 2), 0.8, -1], aL: [20, 0.94, 1], kx: 0.5, by: -0.8, bx: 1, zu: 0.25, mund: 1 }; // prettier-ignore
      const [x, y] = hand("meta", "aR", pose);
      const F_ = ["stern", "herz", "blatt", "stern"];
      const i = Math.min(2, Math.floor(a * 3));
      const u = Math.max(0, Math.min(1, ((a * 3 - i) * 1.6 - 0.3)));
      const e = u * u * (3 - 2 * u);
      return [
        figur("meta", pose, lage(), { c: farbrad(a) }),
        eintrag([{ ...ding(T.formpfad([F_[i], F_[i + 1], Math.max(0.0001, e)]), farbrad(a + 0.5), 9) }], lage(x + 8, y - 42, 8 * sin(a * 2), 0.52)), // prettier-ignore
      ];
    },
  },
  marion: {
    dauer: 2.4,
    bilder: 26,
    ruck: false,
    f(a) {
      const s = sin(a);
      const pose = { rumpf: 7 * s, kopf: -12 * s, aL: [96 - 26 * s, 0.84, -1], aR: [96 + 26 * s, 0.84, -1], bL: [14 + 26 * Math.max(0, s), 0.9 - 0.24 * Math.max(0, s), 1], bR: [14 + 26 * Math.max(0, -s), 0.9 - 0.24 * Math.max(0, -s), 1], fu: 0.3, mund: 1, zu: 0.5 }; // prettier-ignore
      const m = lage(0, 14 - 5 * Math.abs(s));
      const g = T.griffe("faultier", { ...T.puppen.faultier.pose, ...pose });
      const [l, r] = [g.aL, g.aR].map(p => punkt(m, ...p));
      const w = -9 * s;
      const [kl, kr] = [punkt(um(0, -138, w), -78, -138), punkt(um(0, -138, w), 78, -138)];
      return [
        eintrag([linie(`M${kl.map(r1)}L${r1(l[0])} ${r1(l[1] - 6)}M${kr.map(r1)}L${r1(r[0])} ${r1(r[1] - 6)}`, 2.5)]),
        figur("marion", pose, m),
        eintrag([linie("M-82 -138H82", 15), linie("M-82 -138H82", 7, "#c98f55"), linie("M0 -152V-122", 15), linie("M0 -152V-122", 7, "#c98f55")], um(0, -138, w)), // prettier-ignore
      ];
    },
  },
  intro: {
    dauer: 5,
    bilder: 36,
    ruck: false,
    f(a) {
      // schaut hervor, zählt bis drei und versteckt sich wieder
      const u = a < 0.2 ? a / 0.2 : a < 0.55 ? 1 : a < 0.68 ? 1 - (a - 0.55) / 0.13 : 0;
      const e = u * u * (3 - 2 * u);
      return [
        figur("intro", { ...sitz, aL: [150, 0.5, -1], aR: [150, 0.5, -1], zu: 0.95 - 0.75 * e, bx: e, mund: 0.1 + 0.4 * e }, lage(-8 + 34 * e, 10 - 8 * e, 9 * e)), // prettier-ignore
        eintrag([[-62, 92, -62, "#4f9d3a"], [-96, 40, -30, "#63b148"], [-20, 104, -84, "#3f8a2f"], [-96, -20, -6, "#4f9d3a"], [-78, -66, 14, "#63b148"], [-74, 74, -36, "#3f8a2f"]].flatMap(([x, y, w, f]) => [ding(blattform, f, 2.4), linie("M4 -1L46 -4", 1.5)].map(q => ({ ...q, p: setze(q.p, lage(x, y, w, 1.95)), w: q.w * 1.9 })))), // prettier-ignore
      ];
    },
  },
  theo: {
    dauer: 4,
    bilder: 32,
    ruck: false,
    f(a) {
      const u = Math.max(0, Math.sin(a * 2 * Math.PI));
      const pose = { ...sitz, rumpf: -24 * u, kopf: -12 * u, aR: [110, 0.94, -1], aL: [24 + 50 * u, 0.8, 1], zu: 0.3 + 0.5 * u, mund: 1 }; // prettier-ignore
      const [x, y] = hand("theo", "aR", pose);
      return [
        eintrag([linie("M0 26V-20", 9), linie("M0 26V-20", 3, "#d9c9a3"), ding("M-44 -66H44V-22H-44Z", "#fff", 4.5), ...textteile("ENDE", 0, -44, 20)], lage(x, y, -6 * u)), // prettier-ignore
        figur("theo", pose),
      ];
    },
  },
};
function textteile(t, x, y, gross, f = S, schrift = "poppins") {
  const Z = T.schriften[schrift];
  const k = gross / Z.gross;
  const P_ = [];
  let b = 0;
  for (const c of t) {
    const [breit, p] = Z.z[c] || Z.z[" "];
    if (p) P_.push(...setze(lies(p), [k, 0, 0, k, b, 0]));
    b += breit * k;
  }
  return [{ p: setze(P_, [1, 0, 0, 1, x - b / 2, y + gross / 2]), f, s: "", w: 0 }];
}
const PLATZ = "-165 -175 330 330"; // alle gleich groß, damit sie in der Übersicht gleich weit weg aussehen

/* ---------- Der Baum mit dem Kino ---------- */
const HAENGT = { lou: 118, cliff: 118, kay: 118, ela: 122, marion: 138 }; // so weit über der Mitte ist der Ast, alle anderen sitzen
const birne = (x, y, r = 9) => K(x, y, r, "#fff3b0", 3.5);
// Ein Ast durch mehrere Punkte, zur Spitze hin dünner
function zweig(P_, dick) {
  const f = (i, j) => P_[i]?.[j] ?? P_[Math.max(0, Math.min(P_.length - 1, i))][j];
  const stueck = i => {
    const c = k => [f(i + k, 0) + ((f(i + k + 1, 0) - f(i + k - 1, 0)) / 6) * (k ? -1 : 1), f(i + k, 1) + ((f(i + k + 1, 1) - f(i + k - 1, 1)) / 6) * (k ? -1 : 1)]; // prettier-ignore
    return `M${P_[i].map(r1)}C${c(0).map(r1)} ${c(1).map(r1)} ${P_[i + 1].map(r1)}`;
  };
  const w = i => dick * (1 - (0.62 * i) / Math.max(1, P_.length - 1));
  const I = [...Array(P_.length - 1).keys()];
  return I.map(i => L(stueck(i), r1(w(i) + 10))).join("") + I.map(i => L(stueck(i), r1(w(i)), "#96663a")).join("") + I.map(i => L(stueck(i).replace(/M([-\d.]+),([-\d.]+)/, (_, x, y) => `M${x},${r1(y - w(i) * 0.2)}`), 3, "#b98550", ' stroke-dasharray="26 34"')).join(""); // prettier-ignore
}
const laub = (x, y, s, f = "#5fae48", f2 = "#4a9636") => G(`${P("M-92 18C-118 -12 -84 -46 -56 -36C-46 -70 2 -74 16 -46C44 -66 88 -42 78 -12C104 6 84 42 54 34C36 58 -2 54 -12 36C-38 54 -82 46 -92 18Z", f)}${L("M-50 -6Q-34 -20 -18 -8M4 -24Q20 -34 34 -22M18 12Q34 0 50 12M-38 22Q-24 12 -8 22", 4, f2)}`, x, y, s); // prettier-ignore
function palastbaum(name, { b, h, s, leinwand: [lx, ly, lb, lh], schild: [sx, sy, sk] }, stelle) {
  const breit = b > h;
  const mitte = b / 2;
  const X = [];
  X.push(`<rect width="${b}" height="${h}" fill="#dff1cf"/>`);
  // Dschungel dahinter, nur als Schatten
  const schatz = (x, y, k, f) => G(P("M-92 18C-118 -12 -84 -46 -56 -36C-46 -70 2 -74 16 -46C44 -66 88 -42 78 -12C104 6 84 42 54 34C36 58 -2 54 -12 36C-38 54 -82 46 -92 18Z", f, 0), x, y, k); // prettier-ignore
  for (let i = 0; i < (breit ? 15 : 24); i++) X.push(schatz((i * 383) % b, 60 + ((i * 277) % (h - 120)), 1.5 + (i % 4) * 0.3, i % 2 ? "#cfe9ba" : "#c3e2ab")); // prettier-ignore
  const boden = h - (breit ? 62 : 48);
  X.push(P(`M-10 ${boden}C${b * 0.25} ${boden - 22} ${b * 0.7} ${boden + 16} ${b + 10} ${boden - 8}V${h + 10}H-10Z`, "#8fcf6a")); // prettier-ignore
  // Äste: Jeder führt genau dort entlang, wo jemand hängt oder sitzt
  const hoehe = i => {
    const [x, y] = stelle(i);
    const n = NAMEN[i];
    return [x, y + (HAENGT[n] ? -HAENGT[n] : 54) * s];
  };
  const A = NAMEN.map((_, i) => hoehe(i));
  const [aeste, vorn] = [[], []]; // vorn: vor dem Stamm
  if (breit) {
    aeste.push([[mitte - 250, 300], A[5], A[4], [20, A[4][1] - 16]]);
    aeste.push([[mitte - 30, 590], [mitte - 210, 520], A[3], A[2], [16, A[2][1] - 18]]);
    aeste.push([[mitte - 30, 800], A[1], A[0], [10, A[0][1] - 12]]);
    aeste.push([[mitte + 250, 180], A[8], A[9], [b - 16, A[9][1] - 18]]);
    aeste.push([[mitte + 30, 590], [mitte + 210, 530], A[10], A[11], [b - 14, A[11][1] - 14]]);
    aeste.push([[mitte + 30, 800], A[13], A[12], [b - 10, A[12][1] - 14]]);
    aeste.push([[mitte, 752], [A[6][0] + 50, A[6][1] + 4], A[6], [A[6][0] - 120, A[6][1] - 12]]);
    aeste.push([[mitte, 752], [A[7][0] - 50, A[7][1] + 4], A[7], [A[7][0] + 120, A[7][1] - 12]]);
  } else
    A.forEach(([x, y], i) => {
      const aussen = x < mitte - 50 ? -1 : x > mitte + 50 ? 1 : 0;
      if (aussen) aeste.push([[mitte, y + 44], [mitte + aussen * 150, y + 20], [x, y], [x + aussen * 150, y - 14]]);
      else vorn.push([[mitte - 150, y + 6], [x, y], [mitte + 150, y + 4]]);
    });
  const dick = breit ? 24 : 26;
  X.push(aeste.map(a => zweig(a, dick)).join(""));
  // Stamm
  const t = breit ? 74 : 62;
  X.push(P(`M${mitte - t} ${ly + lh - 40}C${mitte - t + 12} ${h * 0.7} ${mitte - t + 6} ${h * 0.86} ${mitte - t - 74} ${boden + 14}C${mitte - 60} ${boden - 8} ${mitte - 40} ${boden + 22} ${mitte} ${boden + 6}C${mitte + 40} ${boden + 22} ${mitte + 60} ${boden - 8} ${mitte + t + 74} ${boden + 14}C${mitte + t - 6} ${h * 0.86} ${mitte + t - 12} ${h * 0.7} ${mitte + t} ${ly + lh - 40}Z`, "#96663a")); // prettier-ignore
  X.push(L(`M${mitte - 34} ${ly + lh + 60}Q${mitte - 22} ${h * 0.72} ${mitte - 40} ${boden - 30}M${mitte + 30} ${ly + lh + 90}Q${mitte + 18} ${h * 0.76} ${mitte + 34} ${boden - 50}`, 4, "#7a4f2a")); // prettier-ignore
  X.push(vorn.map(a => zweig(a, dick)).join(""));
  // Leinwand: Rahmen, Vorhang, Bühne
  const [u, v] = [lx - 46, ly - 20];
  const vorhang = m => `${P(`M0 0H64C58 ${lh * 0.35} 40 ${lh * 0.62} 12 ${lh * 0.72}C26 ${lh * 0.86} 24 ${lh} 26 ${lh + 34}H0Z`, "#b3231a")}${L(`M22 4C20 ${lh * 0.34} 14 ${lh * 0.5} 8 ${lh * 0.64}M44 4C40 ${lh * 0.3} 30 ${lh * 0.5} 16 ${lh * 0.66}`, 3, "#7f100b")}${L(`M4 ${lh * 0.72}H20`, 11)}${L(`M4 ${lh * 0.72}H20`, 5, "#ffc629")}`; // prettier-ignore
  X.push(R(u, v, lb + 92, lh + 54, "#6d4322", 10, 7));
  X.push(R(lx - 8, ly - 8, lb + 16, lh + 16, "#11181b", 4, 0) + R(lx, ly, lb, lh, "#fff", 0, 0));
  X.push(G(vorhang(), u + 6, v + 6) + G(vorhang(), u + lb + 86, v + 6, 1, 0, -1));
  X.push(P(`M${u - 24} ${v + lh + 40}H${u + lb + 116}V${v + lh + 66}H${u - 24}Z`, "#c98f55"));
  for (let i = 0; i < (breit ? 13 : 19); i++) X.push(birne(u - 8 + (i * (lb + 108)) / (breit ? 12 : 18), v + lh + 53, 6.5));
  // Schild
  const wb = 560;
  X.push(G(`${laub(-wb / 2 - 4, 8, 0.72)}${laub(wb / 2 + 6, 4, 0.72)}${P(`M${-wb / 2} -46H${wb / 2}L${wb / 2 + 22} 0L${wb / 2} 46H${-wb / 2}L${-wb / 2 - 22} 0Z`, "#a5140d", 7)}${Array.from({ length: 15 }, (_, i) => birne(-wb / 2 + 8 + (i * (wb - 16)) / 14, -45, 6.5) + birne(-wb / 2 + 8 + (i * (wb - 16)) / 14, 45, 6.5)).join("")}${filmpalast(0, 0, 50)}`, sx, sy, sk)); // prettier-ignore
  // Laub an den Spitzen
  const spitzen = aeste.map(a => a[a.length - 1]);
  spitzen.forEach(([x, y], i) => breit && X.push(laub(x, y - 6, 0.62 + (i % 3) * 0.1, i % 2 ? "#5fae48" : "#6cbb52")));
  if (!breit) for (const [x, y, k] of [[20, 640, 0.7], [880, 650, 0.7], [8, 1180, 0.6], [892, 1130, 0.6], [14, 1420, 0.55], [890, 1650, 0.6]]) X.push(laub(x, y, k)); // prettier-ignore
  // Publikum am Boden: Popcorn und Kasse
  const px = breit ? 470 : 250;
  X.push(G(`${P("M-22 -34H22L16 20H-16Z", "#fff", 4.5)}${L("M-10 -33L-7 19M4 -33L3 19M15 -33L11 19", 5, "#d3261b")}${[[-14, -40], [0, -46], [13, -40], [-4, -36], [20, -34]].map(([x, y]) => K(x, y, 8, "#fff3c9", 3)).join("")}`, px, boden + 16, 0.9)); // prettier-ignore
  schreib(`bilder/palast/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b} ${h}"><g stroke-linecap="round" stroke-linejoin="round">${X.join("")}</g></svg>\n`); // prettier-ignore
}
// Der Name mit dem Ast darin
function filmpalast(x, y, gross, f = "#fff", f2 = "#ffd21f") {
  const Z = T.schriften.poppins;
  const weit = t => [...t].reduce((s, c) => s + (Z.z[c][0] * gross) / Z.gross, 0);
  const [a, c] = [weit("FILMPAL"), weit("AST")];
  return wort("FILMPAL", x - c / 2, y, gross, f) + wort("AST", x + a / 2, y, gross, f2) + G(P(blattform, "#7ccc5e", 4), x + a / 2 + c / 2 - 4, y - gross / 2 - 2, gross / 62, -28); // prettier-ignore
}

/* ---------- Was auf der Leinwand läuft: 960 × 540 ---------- */
const buehne = (inhalt, f = "#fff") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540"><g stroke-linecap="round" stroke-linejoin="round"><rect width="960" height="540" fill="${f}"/>${inhalt}</g></svg>\n`; // prettier-ignore
const GUMMI = [ding("M-62 -30H62V34H-62Z", "#f4f1e8"), ding("M-18 -30H62V34H-18Z", "#3b6fb5"), linie("M-4 2H46", 7, "#fff"), ding("M-50 -8A7 7 0 1 1 -36 -8A7 7 0 1 1 -50 -8Z", S, 0), linie("M-54 14Q-42 24 -30 14", 4)]; // prettier-ignore
const SPITZER = [ding("M-46 -30H40L52 -16V34H-34L-46 22Z", "#d3261b"), ding("M-34 -18H28L36 -8V14H-26Z", "#c9d3d8", 4), linie("M-26 -4L30 0", 4), ding("M-8 -2A7 7 0 1 1 6 -2A7 7 0 1 1 -8 -2Z", "#fff", 3), ding("M-38 24A7 7 0 1 1 -24 24A7 7 0 1 1 -38 24Z", S, 0), ding("M20 24A7 7 0 1 1 34 24A7 7 0 1 1 20 24Z", S, 0)]; // prettier-ignore
const TISCH = `<rect width="960" height="540" fill="#d9b384"/>${L("M0 96H960M0 214H960M0 332H960M0 450H960", 4, "#c39a67")}`;
const huepf = a => 4 * a * (1 - a); // Wurfparabel, 1 ist ganz oben
const filme = {
  // Der berühmte erste Film: neunzig Minuten, ein Blatt
  0: () => buehne(`<rect width="960" height="540" fill="#d8d8d2"/>${P("M0 420H960V540H0Z", "#b9b9b2", 0)}${G(bewegt(a => [figur("stillfried", { ...sitz, kopf: 5, aR: [150, 0.52, -1], aL: [22, 0.9, 1], zu: 0.72, mund: 0.2, auf: im([0, 0.16], a) }, lage(0, 0, 0, 2.3), { c: "#8b8b86", look: { dazu: ["haare"] } }), eintrag([ding(blattform, "#a7a7a0", 4)], lage(106, -196, 200, 2.3))], { dauer: 8, bilder: 2 }), 480, 330)}${G(wort("DAS BLATT", 0, 0, 34, "#3a3a38"), 210, 60)}${G(R(-120, -26, 240, 52, "#3a3a38", 8, 0) + wort("Minute 47 von 90", 0, 0, 18, "#fff"), 800, 62)}`), // prettier-ignore
  // Daumenkino: ein Ball auf Papier
  1: () => buehne(`${R(70, 30, 820, 480, "#fffdf4", 8, 6)}${P("M70 30H142V510H70Z", "#eadfc6", 5)}${L("M92 60V480M112 60V480", 3, "#b9a98a")}${L("M170 440H860", 7)}${bewegt(a => { const i = Math.round(a * 8); const y = 430 - 300 * huepf(i / 8); const p = i == 0 ? [1.35, 0.66] : i % 7 == 1 ? [0.86, 1.18] : [1, 1]; return [eintrag([ding(T.formpfad("kreis"), "#fff", 9), linie("M-30 -28Q-6 -44 22 -34M-38 4Q-10 -8 10 2M-20 34Q6 24 32 30", 5, "#1d7ca1")], lage(510, y - 42 * p[1], 0, 0.95 * p[0], 0.95 * p[1]))]; }, { dauer: 1, bilder: 8 })}${wort("Blatt für Blatt", 690, 80, 22, "#59656b")}`, "#cfeaf8"), // prettier-ignore
  // Die Schleife
  2: () => buehne(`${[0, 72, 144, 216, 288].map(w => G(P("M-60 -400H60L26 0H-26Z", "#ffd98a", 0), 480, 280, 1, w)).join("")}${G(bewegt(a => PALAST.lou.f(a).map(E => ({ ...E, m: mal(lage(480, 280, 0, 2), E.m) })), { dauer: 1.6, bilder: 16 }))}`, "#ffe7b3"), // prettier-ignore
  // Stop Motion auf dem Schreibtisch
  3: () => buehne(`${TISCH}${P("M70 40L400 14L420 190L92 220Z", "#fffdf6")}${L("M116 78L370 56M120 110L374 90M124 142L330 124", 5, "#b9cbd3")}${K(812, 92, 66, "#1d7ca1")}${K(812, 92, 48, "#5b3a20", 0)}${bewegt(a => { const i = Math.round(a * 20); const x = -90 + i * 58; const h = Math.abs(Math.sin(i * 1.571)) * 26; return [eintrag(GUMMI, lage(x + 190, 372 - h, i % 2 ? 7 : -7, 1.35)), eintrag(SPITZER, lage(x - 60, 384 - Math.abs(Math.cos(i * 1.571)) * 14, i % 2 ? -5 : 4, 1.35))]; }, { dauer: 2.5, bilder: 20 })}`), // prettier-ignore
  // Schlüsselbilder: weich
  4: () => T.film({ dauer: 4, grund: "himmel", ebenen: [
    { id: 1, n: "w1", art: "form", u: false, keys: [neu({ x: 1080, y: 110, b: 2.2, h: 1.3, form: "wolke", c: "#ffffff" }), neu({ t: 4, x: -120, y: 110, b: 2.2, h: 1.3, form: "wolke", c: "#ffffff" })] },
    { id: 2, n: "ball", art: "form", keys: [neu({ x: 120, y: 410, b: 1.3, h: 0.75, form: "kreis", c: "#e2432f", z: "gleich", g: [0, -250] }), neu({ t: 1, x: 480, y: 410, b: 1.3, h: 0.75, form: "kreis", c: "#f0a01c", z: "gleich", g: [0, -250] }), neu({ t: 2, x: 840, y: 410, b: 1.3, h: 0.75, form: "stern", c: "#1d7ca1", z: "gleich", g: [0, -250], w: 0 }), neu({ t: 3, x: 480, y: 410, b: 1.3, h: 0.75, form: "kreis", c: "#3aa01e", z: "gleich", g: [0, -250], w: -360 }), neu({ t: 4, x: 120, y: 410, b: 1.3, h: 0.75, form: "kreis", c: "#e2432f", w: -360 })] },
  ] }) + "\n", // prettier-ignore
  // Wandern vor drei Ebenen
  5: () => buehne(`${P("M0 0H960V540H0Z", "#cfeaf8", 0)}${K(820, 90, 44, "#ffd21f")}${bewegt(a => [...[0, 1, 2].map(j => eintrag([ding("M0 400L150 210L300 400Z", "#a9bccb"), ding("M110 262L150 210L192 264L168 254L148 274L130 252Z", "#fff", 4)], lage(j * 480 - a * 480, 0))), ...[0, 1, 2, 3, 4].map(j => eintrag([ding("M0 400V330H-20C-60 330 -60 270 -24 268C-26 220 50 220 50 268C86 270 84 330 46 330H26V400Z", "#6cbb52")], lage(60 + j * 320 - a * 640, 0))), eintrag([ding("M-10 400H970V550H-10Z", "#8fcf6a")]), ...[0, 1, 2, 3, 4, 5, 6, 7].map(j => eintrag([ding("M0 470H34V400L17 380L0 400ZM-60 420H100V438H-60Z", "#c98f55", 4)], lage(j * 192 - a * 768, 30))), figur("tim", { rumpf: 6, kx: 0.9, bx: 0.8, aL: [20 + 34 * sin(a * 2), 0.9, 1], aR: [20 - 34 * sin(a * 2), 0.9, 1], bL: [26 * sin(a * 2), 0.96 - 0.16 * Math.max(0, cos(a * 2)), 1], bR: [-26 * sin(a * 2), 0.96 - 0.16 * Math.max(0, -cos(a * 2)), 1], mund: 1 }, lage(440, 318 - 8 * Math.abs(cos(a * 2)), 0, 1.35))], { dauer: 2.4, bilder: 30, ruck: false })}`), // prettier-ignore
  // Alle fertig
  6: () => buehne(`${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(w => G(P("M-46 -640H46L14 0H-14Z", "#ffe17a", 0), 480, 300, 1, w)).join("")}${filmpalast(480, 84, 54, "#a5140d", "#2c8217")}${G(pokal(), 480, 330, 1.5)}${bewegt(a => Array.from({ length: 22 }, (_, i) => eintrag([ding("M-9 -5H9V5H-9Z", ["#d3261b", "#1d7ca1", "#3aa01e", "#ffc629", "#ef8fb0"][i % 5], 0)], lage(30 + ((i * 211) % 900), ((i * 97) % 600) + a * 600 > 570 ? ((i * 97) % 600) + a * 600 - 600 : ((i * 97) % 600) + a * 600, i * 40 + a * 360))), { dauer: 3, bilder: 24 })}`, "#ffd21f"), // prettier-ignore
};
// Der Goldene Ast: ein Zweig auf einem Sockel
function pokal() {
  const gold = (d, f = "#ffc629") => P(d, f, 5);
  return `${P("M-58 92H58V120H-58Z", "#5b3a20")}${P("M-40 66H40V92H-40Z", "#7a4f2a")}${L("M0 66C-6 30 6 0 0 -44", 21)}${L("M0 66C-6 30 6 0 0 -44", 11, "#ffc629")}${L("M1 14C-20 4 -34 -8 -44 -30M1 30C22 22 36 10 48 -10", 17)}${L("M1 14C-20 4 -34 -8 -44 -30M1 30C22 22 36 10 48 -10", 8, "#ffc629")}${[[-44, -30, -150, 0.9], [-44, -28, -62, 0.9], [48, -10, -30, 0.9], [46, -8, -100, 0.8], [0, -44, -118, 1], [0, -44, -62, 1], [0, -44, -90, 1.15]].map(([x, y, w, s]) => G(gold(blattform) + L("M5 -1L44 -4", 2.6, "#a06e00"), x, y, s, w)).join("")}${R(-34, 96, 68, 19, "#fff3c4", 3, 3)}${wort("GOLDENER AST", 0, 105.500, 6.200)}`; // prettier-ignore
}
if (will("palast")) {
  for (const n of NAMEN) {
    const { f, ...o } = PALAST[n];
    schreib(`bilder/palast/${n}.svg`, svg(PLATZ, bewegt(f, o)));
    schreib(`bilder/palast/${n}-still.svg`, svg(PLATZ, stand(f)));
  }
  const q = fs.readFileSync("js/geschichten/palast.js", "utf8");
  const PL = vm.runInNewContext(`(${q.match(/const PLAETZE = (\{[\s\S]*?\n {2}\});/)[1]})`);
  palastbaum("baum", PL.breit, i => PL.leute[i].slice(0, 2));
  palastbaum("baum-hoch", PL.hoch, i => PL.leute[i].slice(2));
  for (const n in filme) schreib(`bilder/palast/leinwand-${n}.svg`, filme[n]());
  schreib("bilder/palast/goldener-ast.svg", svg("-100 -124 200 250", pokal()));
}

/* ---------- Titelbilder der 14 Kacheln, 390 × 251 ---------- */
const kachel = (inhalt, f = "#cfeefc") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 251" preserveAspectRatio="xMidYMax slice"><g stroke-linecap="round" stroke-linejoin="round"><rect width="390" height="251" fill="${f}"/>${inhalt}</g></svg>\n`; // prettier-ignore
const WIESE = P("M-6 212C90 200 260 218 396 204V260H-6Z", "#8fcf6a");
const DIELE = P("M-6 206H396V260H-6Z", "#c98f55") + L("M0 228H390", 3, "#8f5f31");
const grau = (name, x, y, s, pose, o) => O(faul(name, x, y, s, pose), o);
const pfeil = (x1, y1, x2, y2, w = 6, f = "#a5140d") => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const e = (d, l) => [x2 - l * Math.cos(a + d), y2 - l * Math.sin(a + d)].map(r1);
  return L(`M${x1} ${y1}L${x2} ${y2}M${e(0.5, w * 3)}L${x2} ${y2}L${e(-0.5, w * 3)}`, w, f);
};
const raute = (x, y, r, f = "#ffd21f") => P(`M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z`, f, 4.5);
const ball = (x, y, r, f = "#e2432f", b = 1, h = 1, o = 1) => O(G(K(0, 0, r, f, 5 / Math.sqrt(b * h)), x, y).replace("translate(" + r1(x) + " " + r1(y) + ")", `translate(${r1(x)} ${r1(y)}) scale(${b} ${h})`), o); // prettier-ignore
// Oben links liegt später der Titel der Kachel. Deshalb ist alles, was man sehen soll, kleiner und steht weiter unten
const vorn = (k, inhalt, x = 195, y = 212) => G(`<g transform="translate(${-x} ${-y})">${inhalt}</g>`, x, y, k);
const kacheln = [
  // 1 Es bewegt sich was: Winken in vielen Bildern
  () => kachel(`${laub(40, 60, 0.9, "#9fd78a", "#7cc05c")}${laub(360, 40, 0.8, "#9fd78a", "#7cc05c")}${ast("M-10 206C90 196 200 212 400 196", 20)}${vorn(0.76, `${[104, 126, 176].map((w, i) => grau("stillfried", 150, 128, 0.95, { ...sitz, aR: [w, 0.94, -1], aL: [20, 0.9, 1] }, 0.28 + i * 0.05)).join("")}${faul("stillfried", 150, 128, 0.95, { ...sitz, aR: [150, 0.94, -1], aL: [20, 0.9, 1], mund: 1, zu: 0.3 })}${G(kolibri(0, 0), 306, 92, 0.62, -8, -1)}`, 195, 206)}`), // prettier-ignore
  // 2 Daumenkino
  () => kachel(`${DIELE}${vorn(0.78, `${faul("flip", 92, 128, 0.85, { aR: [78, 0.8, -1], aL: [20, 0.9, 1], kx: 0.5, bx: 1, zu: 0.25 })}${[0, 1, 2, 3, 4, 5].map(i => G(`${R(0, 0, 150, 92, i == 5 ? "#fffdf4" : "#f0e7d2", 4, 4)}`, 206 - i * 3, 98 + i * 5, 1, -2 + i * 0.5)).join("")}${[0, 1, 2, 3, 4].map(i => ball(214 + i * 30, 192 - huepf(i / 4) * 46, 8, "#e2432f", 1, 1, 0.35 + 0.16 * i)).join("")}${L("M200 202H334", 3.5)}${zettel(238, 46, 1, -10, ball(-22, 12, 8))}${zettel(318, 42, 1, 9, ball(12, -8, 8))}`)}`, "#ffe9a8"), // prettier-ignore
  // 3 Schleife
  () => kachel(`${[0, 45, 90, 135, 180, 225, 270, 315].map(w => G(P("M-30 -300H30L12 0H-12Z", "#ffd98a", 0), 195, 124, 1, w)).join("")}${vorn(0.82, `${G(stand(() => [...PALAST.lou.f(0.11)]), 195, 126, 0.94)}${[0, 180].map(w => G(L("M-112 62A128 128 0 0 1 -112 -62", 10, "#a5140d") + L("M-132 -50L-110 -66L-104 -38", 10, "#a5140d"), 195, 126, 1, w)).join("")}`, 195, 262)}`, "#ffeec2"), // prettier-ignore
  // 4 Stop-Motion-Technik
  () => kachel(`${DIELE}${vorn(0.78, `${kamera(58, 92, 0.94)}${faul("anne", 306, 128, 0.85, { aL: [96, 0.72, -1], aR: [20, 0.9, 1], kx: -0.5, bx: -1, mund: 0.5 })}${G(P("M-16 30L-13 4L-26 -12M16 30L13 4L26 -14M-13 4C-16 -14 16 -14 13 4Z", "none", 11) + L("M-16 30L-13 4L-26 -12M16 30L13 4L26 -14", 5, "#3aa01e") + P("M-15 8C-18 -18 18 -18 15 8C10 16 -10 16 -15 8Z", "#3aa01e") + K(0, -26, 16, "#3aa01e") + K(-5, -28, 2.6, S, 0) + K(6, -28, 2.6, S, 0), 178, 174, 1.1)}${streifen(104, 34, 0.74, -3, [0, 1, 2].map(i => ({ f: "#ffe9a8", i: K(10 + i * 14, 6, 6, "#3aa01e", 2.5) })))}`)}`, "#e3edf0"), // prettier-ignore
  // 5 Cliffhänger und Storyboard
  () => kachel(`${vorn(0.8, `${P("M-60 -90H176L190 30L160 44L172 62H-60Z", "#8b969b")}${L("M20 20L48 30M88 14L112 26M134 34L152 30M40 48L70 44", 4, "#5d686d")}${faul("cliff", 142, 172, 0.92, { aR: [176, 0.99, -1], aL: [66, 0.86, -1], bL: [40, 0.9, 1], bR: [4, 0.9, 1], fu: 0, mund: -0.5, auf: 0.7, zu: 0 })}${[0, 1, 2, 3].map(i => zettel(268 + (i % 2) * 82, 84 + (i >> 1) * 92, 0.86, [-4, 3, 2, -3][i], `${[ball(-20, 10, 7) + L("M-40 20H40", 3.5), ball(4, -6, 7) + L("M-40 20H0", 3.5), wort("?", 0, 0, 34, "#a5140d"), L("M-26 0H20M8 -12L22 0L8 12", 5, "#8b969b")][i]}`)).join("")}`, 195, 290)}`), // prettier-ignore
  // 6 Kulisse und Dreh
  () => kachel(`${DIELE}${vorn(0.78, `${P("M150 54H366V206H150Z", "#c98f55", 6)}${P("M166 70H350V190H166Z", "#1d2b57")}${[[190, 92], [226, 112], [262, 86], [320, 104], [296, 126]].map(([x, y]) => K(x, y, 3, "#fff3c4", 0)).join("")}${K(324, 92, 13, "#fff3c4", 4)}${P("M166 176C210 158 270 186 350 168V190H166Z", "#3f8a2f", 4)}${G(P("M0 0L16 -40L32 0Z", "#4f9d3a", 4) + P("M4 -22L16 -56L28 -22Z", "#63b148", 4), 184, 178, 0.95)}${G(P("M0 0L16 -40L32 0Z", "#4f9d3a", 4), 290, 176, 0.9)}${faul("buehnhild", 80, 138, 0.78, { aR: [150, 0.82, -1], aL: [24, 0.8, 1], auf: 0.5, kx: 0.5 })}${(([x, y]) => G(L("M0 12V-40", 11) + L("M0 12V-40", 4, "#c98f55") + P("M-22 -58H20V-38H-22Z", "#9fb0b8", 4.5), x, y, 0.78, 10))(hand("buehnhild", "aR", { aR: [150, 0.82, -1] }, 80, 138, 0.78))}`)}`, "#f3e6d2"), // prettier-ignore
  // 7 Timing
  () => kachel(`${DIELE}${vorn(0.78, `${K(286, 96, 74, "#fff", 8)}${[...Array(12).keys()].map(i => G(L("M0 -62V-54", i % 3 ? 4 : 7), 286, 96, 1, i * 30)).join("")}${L("M286 96V52", 8)}${L("M286 96L318 112", 7, "#a5140d")}${K(286, 96, 7, S, 0)}${faul("tim", 104, 128, 0.85, { aR: [112, 0.9, -1], aL: [22, 0.9, 1], bx: 1, kx: 0.6, zu: 0.2 })}${[0, 1, 2].map(i => K(174 + i * 15, 26, 5, S, 0)).join("")}`)}`, "#d9ecd0"), // prettier-ignore
  // 8 Ton und Titel
  () => kachel(`${P("M-6 -6H396V206H-6Z", "#7a2b6b", 0)}${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(w => G(P("M-26 -320H26L10 0H-10Z", "#8f3f80", 0), 195, 140, 1, w)).join("")}${DIELE}${vorn(0.78, `${G(stand(() => PALAST.tuschnelda.f(0.45)), 195, 132, 0.9)}${[1, -1].map(s => G(L("M0 -22Q14 0 0 22M18 -36Q42 0 18 36M36 -50Q70 0 36 50", 6, "#ffd21f"), 195 + s * 92, 120, 1, 0, s)).join("")}`)}`), // prettier-ignore
  // 9 Schlüsselbilder
  () => kachel(`${WIESE}${vorn(0.78, `${faul("kay", 62, 132, 0.84, { aR: [84, 0.8, -1], aL: [20, 0.9, 1], kx: 0.5, bx: 1 })}${[0, 1, 2, 3, 4, 5].map(i => { const a = i / 5; return ball(150 + a * 196, 168 - 104 * huepf(a) * 0.9, 17, "#e2432f", 1, 1, i == 0 || i == 5 ? 1 : 0.3); }).join("")}${L("M130 222H372", 7)}${L("M130 222H372", 2.5, "#fff")}${raute(150, 222, 13)}${raute(346, 222, 13)}`)}`), // prettier-ignore
  // 10 Springender Ball
  () => kachel(`${WIESE}${vorn(0.84, `${L("M22 196Q70 -60 128 196Q172 46 214 196", 3.5, "#a5140d", ' stroke-dasharray="3 9"')}${ball(30, 150, 17, "#f0a01c", 0.86, 1.18, 0.5)}${ball(74, 70, 17, "#f0a01c", 1, 1, 0.5)}${ball(117, 142, 17, "#f0a01c", 0.86, 1.18, 0.5)}${ball(130, 194, 17, "#f0a01c", 1.4, 0.64)}${ball(172, 122, 17, "#f0a01c", 1, 1, 0.5)}${faul("ela", 300, 124, 0.8, { aL: [140, 0.98, -1], aR: [140, 0.98, -1], bL: [34, 0.9, 1], bR: [34, 0.9, 1], auf: 1, fu: 0 })}${schatten(300, 222, 50)}`)}`), // prettier-ignore
  // 11 Form, Farbe, Code
  () => kachel(`${DIELE}${vorn(0.78, `${faul("meta", 84, 126, 0.86, { aR: [140, 0.8, -1], aL: [20, 0.9, 1], kx: 0.5, bx: 1, by: -0.6, mund: 1 })}${[0, 1, 2, 3].map(i => G(P(T.text(T.formpfad(["stern", "herz", [0.0001, 0.34, 0.66, 1][i]])), ["#ffd21f", "#f7a04a", "#ef6f6a", "#e2432f"][i], 8), 180 + i * 56, 64 - Math.sin(i) * 8, 0.44)).join("")}${R(166, 112, 208, 78, "#23292d", 9, 5)}${[[16, 20, 74, "#8fd4bd"], [96, 20, 60, "#ffd21f"], [28, 38, 52, "#ef8fb0"], [86, 38, 92, "#9fd3ea"], [16, 56, 88, "#8fd4bd"]].map(([x, y, b, f]) => R(166 + x, 108 + y, b, 9, f, 4, 0)).join("")}`)}`, "#f0e4f6"), // prettier-ignore
  // 12 Figuren mit Gelenken
  () => kachel(`${P("M-6 -6H74C64 90 60 150 44 206H-6ZM396 -6H316C326 90 330 150 346 206H396Z", "#b3231a")}${DIELE}${vorn(0.78, `${G(stand(() => PALAST.marion.f(0.16)), 195, 140, 0.84)}${[["aL", -1], ["aR", 1]].map(([k]) => (([x, y]) => K(x, y, 6, "#ffd21f", 3.5))(hand("marion", k, { rumpf: 7 * sin(0.16), aL: [96 - 26 * sin(0.16), 0.84, -1], aR: [96 + 26 * sin(0.16), 0.84, -1] }, 195, 140 + 0.84 * (14 - 5 * sin(0.16)), 0.84))).join("")}`)}`, "#f6ead2"), // prettier-ignore
  // 13 Eigenes Intro
  () => kachel(`${DIELE}${vorn(0.78, `${R(150, 26, 222, 142, "#3c4a52", 10, 6)}${R(162, 38, 198, 112, "#a5140d", 3, 0)}${[0, 60, 120, 180, 240, 300].map(w => `<clipPath id="k13"><rect x="162" y="38" width="198" height="112"/></clipPath><g clip-path="url(#k13)">${G(P("M-18 -200H18L6 0H-6Z", "#c8432f", 0), 261, 94, 1, w)}</g>`).join("").replace(/(<clipPath.*?<\/clipPath>)(?=[\s\S]*\1)/g, "")}${wort("HALLO!", 261, 88, 34, "#fff", { schrift: "anton" })}${R(196, 118, 130, 8, "#ffd21f", 4, 0)}${P("M236 168H286L296 206H226Z", "#3c4a52")}${G(stand(() => PALAST.intro.f(0.3)), 80, 136, 0.86)}`)}`, "#e0efe4"), // prettier-ignore
  // 14 Formate und Premiere
  () => kachel(`${P("M-6 -6H90C80 90 70 150 52 206H-6ZM396 -6H300C310 90 320 150 338 206H396Z", "#b3231a")}${L("M24 0C22 80 18 140 10 190M56 0C52 80 44 130 30 186M366 0C368 80 372 140 380 190M334 0C338 80 346 130 360 186", 3.5, "#7f100b")}${DIELE}${vorn(0.8, `${faul("theo", 146, 137, 0.77, { aR: [84, 0.86, -1], aL: [22, 0.9, 1], kx: 0.4, bx: 1, zu: 0.2 })}${G(pokal(), 254, 134, 0.8)}`)}`, "#fff3c4"), // prettier-ignore
];
if (will("kacheln")) {
  kacheln.forEach((f, i) => schreib(`bilder/informatik/i282-${i + 1}.svg`, f()));
  // Das Modul auf der Seite der Klasse
  schreib("bilder/informatik/i282.svg", kachel(`${R(96, 12, 198, 118, "#6d4322", 8, 6)}${R(110, 26, 170, 90, "#fff", 2, 4)}${L("M118 102H272", 3.5)}${[0, 1, 2, 3, 4].map(i => ball(136 + i * 29, 90 - huepf(i / 4) * 44, 9, "#e2432f", i % 4 ? 1 : 1.25, i % 4 ? 1 : 0.75, 0.3 + 0.17 * i)).join("")}${laub(20, 66, 0.72)}${laub(372, 58, 0.72)}${ast("M-10 210C90 200 300 216 400 202", 20)}${G(stand(() => PALAST.stillfried.f(0.3)), 68, 142, 0.82)}${faul("anni", 196, 142, 0.82, { ...sitz, aR: [30, 0.6, 1], aL: [30, 0.6, 1], mund: 1 })}${G(stand(() => PALAST.tim.f(0.2)), 322, 142, 0.82)}`)); // prettier-ignore
}

/* ---------- Bilder in den Stunden ---------- */
// Knetmännchen, das in vielen Bildern vorkommt
const knete = (x, y, s = 1, { arme = [-38, -38], beine = [0, 0], f = "#3aa01e", w = 0, mund = 1, blick = 0 } = {}) =>
  G(`${L(`M-12 20L${-15 + beine[0]} 58M12 20L${15 + beine[1]} 58`, 23)}${L(`M-12 20L${-15 + beine[0]} 58M12 20L${15 + beine[1]} 58`, 14, f)}${L(`M-18 -8L-40 ${r1(-8 - arme[0] * 0.5)}M18 -8L40 ${r1(-8 - arme[1] * 0.5)}`, 20)}${L(`M-18 -8L-40 ${r1(-8 - arme[0] * 0.5)}M18 -8L40 ${r1(-8 - arme[1] * 0.5)}`, 11, f)}${P("M-23 14C-28 -32 28 -32 23 14C17 30 -17 30 -23 14Z", f)}${K(0, -44, 25, f)}${K(-9 + blick * 3, -47, 5, "#fff", 2.4)}${K(9 + blick * 3, -47, 5, "#fff", 2.4)}${K(-8 + blick * 5, -46, 2.2, S, 0)}${K(10 + blick * 5, -46, 2.2, S, 0)}${L(mund > 0 ? "M-9 -34Q0 -27 9 -34" : "M-8 -31Q0 -37 8 -31", 3)}`, x, y, s, w); // prettier-ignore
const schere = L("M0 0L44 -30M0 -30L44 0", 6, "#8b969b") + K(-8, 6, 9, "none", 5, "#d3261b") + K(-8, -36, 9, "none", 5, "#d3261b");
const tablet = (x, y, s, innen, w = 0) => G(`${R(-84, -56, 168, 112, "#23292d", 10)}${R(-74, -47, 148, 94, "#fff", 3, 3)}${innen}`, x, y, s, w);
const buecher = (x, y, L_) => L_.map(([b, h, f], i) => R(x - b / 2 + ((i * 7) % 11) - 5, y - L_.slice(0, i + 1).reduce((s, q) => s + q[1], 0), b, h, f, 3, 4)).join(""); // prettier-ignore

const schritte = {
  // Das Set mit sieben Pannen, 800 × 450
  "set-pannen": () => { // prettier-ignore
    const X = [];
    X.push(`<rect width="800" height="450" fill="#e7d8c3"/>`);
    X.push(P("M-5 356H805V455H-5Z", "#c98f55", 6), L("M0 392H800M0 424H800", 3, "#8f5f31"));
    // 1 Fenster mit Sonne
    X.push(P("M560 40L330 356H640L740 40Z", "#fff3a8", 0, S, 0.5), R(590, 26, 178, 142, "#bfe6fa", 4, 7), K(706, 74, 27, "#ffd21f", 4), L("M679 26V168M590 97H768", 7), G(P("M-30 10C-44 10 -44 -10 -26 -10C-22 -26 4 -26 8 -10C24 -12 26 10 10 10Z", "#fff", 3.5), 638, 66));
    // 2 Hintergrund zu schmal: daneben sieht man das Regal
    X.push(R(300, 96, 46, 262, "#8a5a33", 2, 5), ...[110, 176, 242, 306].map((y, i) => `${L(`M300 ${y + 44}H346`, 4)}${R(306, y + 8, 9, 34, ["#d3261b", "#1d7ca1", "#3aa01e", "#ffc629"][i], 1, 3)}${R(317, y + 12, 8, 30, "#f4efe2", 1, 3)}${R(328, y + 6, 10, 36, ["#7a3fa0", "#e0a01b", "#a5140d", "#1d7ca1"][i], 1, 3)}`));
    X.push(P("M348 92H540V330L556 372H330L348 330Z", "#8fd0ee", 5), P("M348 250C400 232 470 262 540 240V330H348Z", "#8fcf6a", 4));
    // Figur
    X.push(knete(446, 306, 1, { arme: [-30, 40], blick: 1 }));
    // 3 Hand im Bild
    X.push(G(P("M150 30C96 8 54 -4 20 -2C2 0 -2 14 12 18L34 22C18 26 4 32 6 42C8 52 22 50 32 46C26 56 28 66 40 64C52 62 58 48 70 44C96 52 122 62 150 70Z", "#e7b48c", 5) + R(140, 20, 60, 60, "#d3261b", 6, 5), 484, 250));
    // 4 wackliges Stativ: Handy lehnt an einer Tasse
    X.push(R(92, 312, 58, 48, "#1d7ca1", 6, 5), P("M92 322C66 320 66 350 92 348", "none", 6), P("M104 312C108 304 102 300 106 292M124 312C128 304 122 300 126 292", "none", 3, "#8b969b"));
    X.push(G(`${R(-62, -36, 124, 72, "#23292d", 9)}${R(-54, -28, 96, 56, "#8fd0ee", 3, 0)}${knete(-8, 6, 0.34)}${K(52, 0, 4, "#55636a", 0)}`, 150, 292, 1, -15));
    X.push(L("M76 236Q84 222 100 222M226 306Q238 318 234 332", 4, "#a5140d"));
    // 5 Akku leer
    X.push(G(`${R(-16, -8, 30, 16, "#fff", 3, 3)}${R(-13, -5, 5, 10, "#d3261b", 1, 0)}${R(15, -4, 4, 8, S, 1, 0)}`, 176, 268, 0.9, -15));
    // 6 Kabel hängt ins Bild
    X.push(L("M420 -6C428 60 398 104 420 150C436 184 472 168 478 196", 9), L("M420 -6C428 60 398 104 420 150C436 184 472 168 478 196", 3.5, "#fff"), R(470, 194, 16, 22, "#fff", 3, 4));
    // 7 Lampe hinter der Figur? Nein: Hek Tick sitzt auf der Tischkante und wackelt
    X.push(G(kolibri(0, 0), 262, 318, 0.56), L("M214 350Q206 360 214 370M300 350Q310 360 302 370", 3.5, "#a5140d"));
    // Lampe, die ist in Ordnung
    X.push(G(`${L("M0 0V-150L-54 -196", 12)}${L("M0 0V-150L-54 -196", 5, "#c9d3d8")}${P("M-46 -222L-22 -190L-78 -166L-98 -206Z", "#ffc629")}${R(-34, -6, 68, 13, "#3c4a52", 4)}`, 716, 360));
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450"><g stroke-linecap="round" stroke-linejoin="round">${X.join("")}</g></svg>\n`;
  },
  // So ist es richtig, mit Beschriftung
  "set-gut": () => { // prettier-ignore
    const X = [`<rect width="800" height="400" fill="#fdf6ec"/>`, P("M-5 306H805V405H-5Z", "#c98f55", 6), L("M0 342H800M0 372H800", 3, "#8f5f31")];
    X.push(P("M382 60H640V280C640 320 620 330 600 334H352C372 318 382 300 382 270Z", "#8fd0ee", 5), P("M382 226C440 208 560 240 640 216V280C640 320 620 330 600 334H352C372 318 382 300 382 270Z", "#8fcf6a", 4));
    X.push(knete(500, 262, 0.95, { arme: [-30, 46], blick: 0 }));
    X.push(buecher(150, 312, [[120, 24, "#d3261b"], [104, 22, "#1d7ca1"], [112, 26, "#3aa01e"]]), G(`${R(-62, -40, 124, 76, "#23292d", 9)}${R(-54, -32, 100, 60, "#8fd0ee", 3, 0)}${knete(-4, 2, 0.36)}`, 150, 200), R(106, 234, 88, 9, "#ffd21f", 2, 3));
    X.push(...[[84, 318], [196, 318], [356, 346], [606, 346]].map(([x, y]) => G(R(-20, -5, 40, 10, "#d94a8c", 1, 3), x, y, 1, x == 84 || x == 356 ? 0 : 90)));
    X.push(G(`${P("M-86 -190L-282 -110L-226 34L-32 -158Z", "#fff3a8", 0, S, 0.6)}${L("M0 0V-150L-44 -186", 12)}${L("M0 0V-150L-44 -186", 5, "#c9d3d8")}${P("M-36 -212L-12 -180L-68 -156L-88 -196Z", "#ffc629")}${R(-34, -6, 68, 13, "#3c4a52", 4)}`, 720, 312));
    const schild = (n, x, y) => K(x, y, 19, "#a5140d", 4) + wort(String(n), x, y, 17, "#fff");
    X.push(schild(1, 150, 132), schild(2, 236, 318), schild(3, 704, 96), schild(4, 412, 92));
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400"><g stroke-linecap="round" stroke-linejoin="round">${X.join("")}</g></svg>\n`;
  },
  // Vier Techniken, je 390 × 220
  "technik-knete": () => bildchen(`${DIELE2}${[0, 1, 2].map(i => O(knete(96 + i * 96, 132, 0.98, { arme: [[-34, 46], [10, 10], [46, -34]][i], beine: [[-6, 0], [0, 0], [0, 6]][i] }), i == 2 ? 1 : 0.42 + i * 0.16)).join("")}${G(P("M-30 0A30 20 0 1 1 30 0A30 20 0 1 1 -30 0Z", "#f0a01c") + P("M-10 -14A18 14 0 1 1 26 -14A18 14 0 1 1 -10 -14Z", "#1d7ca1"), 340, 184, 0.8)}`, "#e3edf0"), // prettier-ignore
  "technik-lege": () => bildchen(`<rect width="390" height="220" fill="#ffe9a8"/>${P("M-5 168C90 130 250 190 395 150V225H-5Z", "#fff", 4)}${G(P("M-70 10C-60 -30 20 -40 44 -14C60 -34 76 -30 74 -10C72 8 56 12 46 10L50 48H38L28 18H-26L-34 48H-46L-44 16C-60 20 -74 24 -84 40C-88 22 -80 14 -70 10Z", "#23292d", 0), 190, 116, 1.15)}${[[134, 124], [226, 124]].map(([x, y]) => K(x, y, 5, "#ffe9a8", 2.5)).join("")}${G(schere, 320, 60, 1.05, 14)}${G(P("M0 0L26 -44L52 0Z", "#23292d", 0), 30, 160)}`, "#ffe9a8"), // prettier-ignore
  "technik-bau": () => bildchen(`${DIELE2}${[[70, 150, "#d3261b"], [118, 150, "#ffc629"], [94, 120, "#1d7ca1"]].map(([x, y, f]) => G(`${R(-24, -15, 48, 30, f, 2, 4)}${R(-16, -23, 12, 8, f, 1, 4)}${R(5, -23, 12, 8, f, 1, 4)}`, x, y)).join("")}${G(`${[[-30, 24, 26, 28, "#a5140d"], [6, 24, 26, 28, "#a5140d"], [-36, -6, 74, 30, "#1d7ca1"], [-28, -32, 58, 26, "#3aa01e"], [-22, -64, 46, 32, "#ef8fb0"]].map(([x, y, b, h, f]) => R(x, y, b, h, f, 2, 4.5)).join("")}${R(-14, -72, 12, 8, "#ef8fb0", 1, 4)}${R(6, -72, 12, 8, "#ef8fb0", 1, 4)}${K(-9, -51, 5, "#fff", 2.5)}${K(11, -51, 5, "#fff", 2.5)}${K(-8, -50, 2.2, S, 0)}${K(12, -50, 2.2, S, 0)}${L("M-7 -40Q1 -35 9 -40", 3)}${R(-62, -2, 26, 14, "#ffc629", 2, 4)}${G(R(0, -14, 30, 14, "#ffc629", 2, 4), 38, 8, 1, -42)}`, 226, 116)}${G(`${R(-38, -20, 76, 30, "#3aa01e", 3, 4.5)}${K(-20, 14, 11, "#23292d", 3)}${K(20, 14, 11, "#23292d", 3)}${R(4, -40, 26, 20, "#bfe6fa", 2, 4)}`, 330, 146)}`, "#f3e6d2"), // prettier-ignore
  "technik-pixi": () => bildchen(`${P("M-5 172H395V225H-5Z", "#8fcf6a", 5)}${G(kamera(0, 0, 0.62), 50, 104)}${[0, 1, 2].map(i => { const E = { id: 1, art: "figur", f: "strich", look: {}, keys: [neu({ x: 138 + i * 82, y: 154, b: 0.84, h: 0.84, c: ["#d3b3b1", "#bb7d78", "#a5140d"][i], pose: { aL: [64, 0.96, 1], aR: [-30, 0.96, 1], bL: [88, 0.99, -1], bR: [91, 0.99, -1], rumpf: -6 } })] }; return gruppe(T.eintrag(E, E.keys[0])); }).join("")}${L("M128 190H300M150 204H270", 4, "#5d8f45", ' stroke-dasharray="26 12"')}`, "#cfeefc"), // prettier-ignore
  // Zwiebelhaut: das vorige Blatt scheint durch
  zwiebelhaut: () => bildchen(`${R(70, 18, 250, 176, "#fff", 6, 6)}${L("M96 168H294", 4)}${ball(140, 148, 20, "#f6b9b1", 1, 1, 0.55)}${ball(190, 92, 20, "#ef8c80", 1, 1, 0.8)}${ball(244, 70, 20, "#e2432f")}${G(`${P("M0 0L14 -34L24 -30L10 4L-2 12Z", "#ffc629", 4)}${P("M14 -34L20 -50L32 -46L24 -30Z", "#1d7ca1", 4)}`, 262, 58, 1.25, 12)}`, "#ffe9a8"), // prettier-ignore
  // Papier-Daumenkino bauen
  "heft-bauen": () => bildchen(`${DIELE2}${[0, 1, 2, 3].map(i => G(R(-50, -32, 100, 64, "#fff", 2, 4) + L("M-50 -32", 0) + P("M-50 -32H-26V32H-50Z", "#eadfc6", 3) + ball(6 + i * 7, 14 - huepf(i / 3) * 24, 7), 74 + (i % 2) * 14, 62 + i * 24, 1, -6 + i * 4)).join("")}${pfeil(150, 104, 190, 104, 7)}${[4, 3, 2, 1, 0].map(i => R(212 + i * 3, 64 + i * 4, 120, 78, i ? "#f0e7d2" : "#fffdf4", 3, 4)).join("")}${P("M212 64H240V142H212Z", "#eadfc6", 3)}${ball(292, 104, 9)}${G(P("M-16 -26H16L10 8H-10Z", "#23292d", 4) + L("M-12 8C-26 30 -12 40 0 26C12 40 26 30 12 8", 4, "#8b969b"), 226, 58, 0.86, -90)}`, "#ffe9a8"), // prettier-ignore
  // Zeitleiste mit Fachwörtern
  zeitleiste: () => { // prettier-ignore
    const X = [`<rect width="800" height="300" fill="#fff"/>`, R(0, 0, 800, 196, "#cfeaf8", 0, 0), P("M0 164C200 150 500 176 800 160V196H0Z", "#a9d98a", 0)];
    for (let i = 0; i <= 6; i++) X.push(ball(190 + i * 88, 142 - 92 * huepf(i / 6), 24, "#e2432f", 1, 1, i % 6 ? 0.34 : 1));
    X.push(R(0, 196, 800, 104, "#fff", 0, 0), L("M0 196H800", 5), R(0, 236, 800, 40, "#fff7d1", 0, 0), L("M126 216H780", 2.5, "#8a7a66"));
    X.push(...[0, 1, 2, 3, 4, 5, 6].map(i => L(`M${190 + i * 88} 208V224`, 3, "#8a7a66")), R(190, 251, 528, 10, "#1d7ca1", 0, 0), raute(190, 256, 15), raute(718, 256, 15), wort("Ball", 82, 256, 17), L("M0 236H800M0 276H800", 2, "#d8cdbf"));
    const schild = (n, x, y) => K(x, y, 18, "#a5140d", 4) + wort(String(n), x, y, 16, "#fff");
    X.push(schild(1, 148, 104), schild(2, 454, 96), schild(3, 760, 216), schild(4, 32, 256));
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 300"><g stroke-linecap="round" stroke-linejoin="round">${X.join("")}</g></svg>\n`;
  },
  // Ein Faultier mit seinen Drehpunkten
  gelenke: () => { // prettier-ignore
    const pose = { aR: [120, 0.8, -1], aL: [34, 0.9, 1], bL: [14, 0.95, 1], bR: [14, 0.95, 1], kopf: 8 };
    const P_ = T.puppen.faultier;
    const punkte = [...Object.values(P_.glieder).map(g => g.an), P_.hals, P_.dreh];
    return bildchen(`${DIELE2}${G(faul("marion", 0, 0, 1, pose) + punkte.map(([x, y]) => K(x, y, 7.5, "#ffd21f", 3.5)).join(""), 122, 112, 0.74)}${G(`${L("M0 0L0 0", 0)}${[70, 100, 130, 150].map((w, i) => O(G(L("M0 0V-84", 21) + L("M0 0V-84", 12, "#b5946b") + K(0, -84, 9, "#f8edd2", 3.5), 0, 0, 1, 180 - w - 20), 0.25 + i * 0.25)).join("")}${K(0, 0, 9, "#ffd21f", 4)}${P("M34 -96A100 100 0 0 1 96 -30", "none", 5, "#a5140d")}${L("M84 -44L97 -28L110 -46", 5, "#a5140d")}`, 268, 138)}`, "#f6ead2");
  },
  "mappe-auf": () => svg("-80 -62 160 124", `${P("M-66 -40H-18L-8 -28H62V46H-66Z", "#c8231b")}${P("M-50 -14H76L62 46H-66Z", "#e2432f")}${G(P(blattform, "#63b148", 4), -18, 20, 0.8, -20)}`), // prettier-ignore
  "mappe-neu": () => svg("-80 -62 160 124", `${P("M-66 -40H-18L-8 -28H62V46H-66Z", "#e2432f")}${G(P(blattform, "#63b148", 4), -44, 16, 0.8, -20)}${K(44, 30, 23, "#ffd21f")}${L("M44 18V42M32 30H56", 7)}`), // prettier-ignore
};
const DIELE2 = P("M-5 168H395V225H-5Z", "#c98f55") + L("M0 192H390", 3, "#8f5f31");
function bildchen(inhalt, f) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 220"><g stroke-linecap="round" stroke-linejoin="round"><rect width="390" height="220" fill="${f}"/>${inhalt}</g></svg>\n`; // prettier-ignore
}
// Das Beispiel-Storyboard „Radierkrimi“, sechs Bilder 320 × 180
const skizze = inhalt => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><g stroke-linecap="round" stroke-linejoin="round"><rect width="320" height="180" fill="#fffdf6"/>${L("M0 140H320", 3)}${inhalt}</g></svg>\n`; // prettier-ignore
const gummi = (x, y, w = 0, s = 1, angst) => G(`${R(-26, -14, 52, 28, "#fff", 3, 3.5)}${R(-8, -14, 34, 28, "#c9dbe6", 3, 3.5)}${K(-17, -4, 2.6, S, 0)}${L(angst ? "M-22 8Q-16 3 -11 8" : "M-22 4Q-16 10 -11 4", 2.6)}${L("M-16 14V24M14 14V24", 3)}`, x, y, s, w); // prettier-ignore
const spitzer = (x, y, w = 0, s = 1) => G(`${P("M-20 -14H16L22 -6V14H-14L-20 8Z", "#f3b9b3", 3.5)}${P("M-13 -7H10L14 -2V6H-9Z", "#fff", 2.5)}${K(-12, 17, 4, "#fff", 3)}${K(12, 17, 4, "#fff", 3)}`, x, y, s, w); // prettier-ignore
const board = [
  () => skizze(`${R(28, 66, 92, 74, "#eadfc6", 10, 3.5)}${L("M28 88H120", 3)}${gummi(140, 116, -6)}${L("M172 96L190 88M174 112H194", 3)}`),
  () => skizze(`${gummi(60, 116)}${P("M224 84H290L280 140H234Z", "#fff", 3.5)}${L("M232 100H284M236 116H280", 2.5)}${L("M96 100C130 60 170 60 206 88M206 88L192 86M206 88L202 74", 3, "#a5140d")}`), // prettier-ignore
  () => skizze(`${gummi(80, 116, 0, 1, true)}${spitzer(204, 120, -12)}${L("M238 112H262M240 126H258M236 98H252", 3)}${wort("!", 80, 70, 26, "#a5140d")}`),
  () => skizze(`${P("M0 0H78V140H0Z", "#eadfc6", 3.5)}${gummi(108, 116, 6, 1, true)}${spitzer(188, 112, 0, 1.5)}${L("M128 60Q132 52 128 44M116 62Q112 54 116 46", 3)}`), // prettier-ignore
  () => skizze(`${gummi(104, 116, -8)}${spitzer(152, 120, -8)}${P("M196 34C196 14 276 14 276 36C276 58 214 58 208 54L196 64L200 50C197 46 196 40 196 34Z", "#fff", 3.5)}${wort("Fang mich!", 236, 36, 8)}`), // prettier-ignore
  () => skizze(`${spitzer(214, 120, -10)}${gummi(140, 110, -10)}${L("M90 104H62M94 120H70M92 90H74", 3)}${G(P(T.text(T.formpfad("herz")), "#e2432f", 9), 180, 58, 0.24)}`),
];
// QR-Code für das Handy. Gerechnet wird er mit Python und OpenCV
const qr = adresse => {
  const q = "import cv2,sys;m=cv2.QRCodeEncoder.create().encode(sys.argv[1]);n=len(m);print(n,''.join(f'M{x} {y}h1v1h-1z' for y in range(n) for x in range(n) if m[y][x]<128),sep='|')";
  const [n, d] = require("child_process").execFileSync("python3", ["-c", q, adresse], { encoding: "utf8" }).trim().split("|");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 ${+n + 4} ${+n + 4}" shape-rendering="crispEdges"><path d="M-2 -2h${+n + 4}v${+n + 4}h-${+n + 4}z" fill="#fff"/><path d="${d}"/></svg>\n`;
}; // prettier-ignore
if (will("schritte")) {
  schreib("bilder/palast/qr-trickstudio.svg", qr("https://www.herrberglehner.de/trickstudio.html#stopmotion"));
  for (const n in schritte) schreib(`bilder/palast/${n}.svg`, schritte[n]());
  board.forEach((f, i) => schreib(`bilder/palast/board-${i + 1}.svg`, f()));
}

module.exports = { faul, hand, kolibri, LEUTE, NAMEN };
console.log(`${zahl} Bilder geschrieben`);

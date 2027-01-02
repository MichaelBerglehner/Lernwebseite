/* Rechnet die Übungen zu Termen, Extremwerten und Gleichungen nach (js/mathe/uebungen-8-terme.js, -extrem.js, -gleichungen.js),
   jede Stufe zweitausend Mal. Geprüft wird mit einem eigenen kleinen Rechner: Er setzt Zahlen für die Variablen ein und
   vergleicht Aufgabe, Lösung, jede Zeile im Lösungsweg und die Lücken. Bei Gleichungen sucht er die Lösung selbst, bei
   Textaufgaben liest er die Zahlen aus dem Text. Dazu der Rechenkern js/mathe/term.js selbst.
   Aufruf im Ordner der Webseite: node tests/mathe-terme.js           alle Übungen
                                  node tests/mathe-terme.js t8-binom  nur diese
                                  node tests/mathe-terme.js liste     nur die Gleichungen aus den Texten, mit Lösung */
const fs = require("fs");
const MZ = require("../js/mathe/zahl.js");
const TERM = require("../js/mathe/term.js");
const PLATTEN = new Function(
  fs.readFileSync(__dirname + "/../js/mathe/platten.js", "utf8") + ";return PLATTEN",
)();
const ORT = __dirname + "/../js/mathe/";
const N = 2000;
const U = {};
const TRAINING = { neu: (id, o) => (U[id] = o), FELDER: {} };
const WERTE = require("../js/mathe/wertetabelle.js");
// Die Felder werden hier nicht gebraucht, nur das Rechnen mit Gleichungen
const TERMFELD = { ein() {}, verbinde() {}, fuehre() {}, tasten() {} };
const GLEICHUNG = new Function(
  "TRAINING",
  "TERM",
  "TERMFELD",
  fs.readFileSync(ORT + "gleichung-felder.js", "utf8") + ";return GLEICHUNG",
)(TRAINING, TERM, TERMFELD);
const UMGEBUNG = { MZ, TERM, PLATTEN, TRAINING, WERTE, GLEICHUNG };
const starte = (datei, dazu = {}) => {
  const O = { ...UMGEBUNG, ...dazu };
  new Function(...Object.keys(O), fs.readFileSync(ORT + datei, "utf8"))(...Object.values(O));
};
for (const d of fs.readdirSync(ORT).filter(d => /^uebungen-8-(terme|gleichungen|extrem)/.test(d))) starte(d);

/* ---------- Ein eigener Rechner: Term als Text, Zahlen für die Variablen ---------- */
const HOCH = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const glatt = h =>
  String(h)
    .replace(/<sup>(\d+)<\/sup>/g, (_, n) => [...n].map(c => HOCH[c]).join(""))
    .replace(/<br>|<span class="mt-weg">/g, " | ")
    .replace(/<\/span>/g, /mt-stein/.test(h) ? " ; " : /mt-glz/.test(h) ? " " : "")
    .replace(/<\/t(?:h|d|ext)>/g, " ; ")
    .replace(/<[^>]*>/g, "")
    .replace(/&lt;/g, "<")
    .replace(/[\u00a0\u202f]/g, " ");
function rechne(text, W) {
  const s = glatt(text).replace(/\s/g, "");
  let i = 0;
  const sum = () => {
    let r = 0;
    let erst = true;
    while (i < s.length && (erst || "+−".includes(s[i]))) {
      let f = 1;
      if ("+−".includes(s[i])) f = s[i++] == "−" ? -1 : 1;
      r += f * prod();
      erst = false;
    }
    return r;
  };
  const prod = () => {
    let r = pot();
    while (i < s.length && !"+−)]".includes(s[i])) {
      const c = s[i];
      if (c == ":") {
        i++;
        r /= pot();
      } else {
        if (c == "·") i++;
        r *= pot();
      }
    }
    return r;
  };
  const pot = () => {
    const c = s[i];
    let b;
    if (c == "(" || c == "[") {
      i++;
      b = sum();
      if (!")]".includes(s[i])) throw new Error("Klammer in " + s);
      i++;
    } else if (/\d/.test(c)) {
      const m = /^\d+(?:,\d+)?/.exec(s.slice(i))[0];
      i += m.length;
      b = Number(m.replace(",", "."));
    } else if (/[a-z]/.test(c)) {
      if (!(c in W)) throw new Error(`Variable ${c} in ${s}`);
      b = W[c];
      i++;
    } else throw new Error(`Zeichen ${c} an Stelle ${i} in ${s}`);
    let e = "";
    while (HOCH.includes(s[i]) && i < s.length) e += HOCH.indexOf(s[i++]);
    return e ? b ** +e : b;
  };
  const r = sum();
  if (i < s.length) throw new Error(`Rest ${s.slice(i)} in ${s}`);
  return r;
}
const BELEGUNG = [0, 1, 2].map(k =>
  Object.fromEntries(
    [..."abcdkmnpqxy"].map((v, i) => [
      v,
      [1.7, -2.3, 3.1, 0.6, 1.3, -1.4, 2.9, 1.1, -0.7, 2.2, -3.3][(i + 3 * k) % 11],
    ]),
  ),
);
const nah = (a, b) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));
const gleich = (a, b) => BELEGUNG.every(W => nah(rechne(a, W), rechne(b, W)));
// Lösung einer Gleichung mit x: eine Zahl, "alle", "keine" oder "nicht linear"
const loese = s => {
  const [l, r] = glatt(s).split("=");
  const f = x => rechne(l, { x }) - rechne(r, { x });
  const [a, b, c] = [f(0), f(1), f(5)];
  if (!nah(c - a, 5 * (b - a))) return "nicht linear";
  if (nah(a, b)) return nah(a, 0) ? "alle" : "keine";
  return Math.round((-a / (b - a)) * 1e6) / 1e6 || 0;
};
const komma = n => Number(String(n).replace(/[−-]/, "-").replace(",", "."));
// Die Zeilen eines Lösungswegs aus GLEICHUNG.html: [linke Seite, rechte Seite]
const zeilen = h =>
  [
    ...String(h).matchAll(/<span class="mt-glz[^"]*"><span>(.*?)<\/span><span>=<\/span><span>(.*?)<\/span>/g),
  ].map(m => `${m[1]} = ${m[2]}`);

/* ---------- Der Rechenkern ---------- */
let fehler = 0;
const soll = (ok, was) => {
  if (ok) return;
  if (++fehler < 25) console.log("  ✗", was);
};
const lies = f => {
  try {
    return f();
  } catch (e) {
    if (!e.m) throw e;
    return "!" + e.m;
  }
};
for (const [s, r] of [
  ["3x + 5y − 2x", "x + 5y"],
  ["(2x+3)^2", "4x² + 12x + 9"],
  ["12x²y : 4x", "3xy"],
  ["2x*(-3y)", "−6xy"],
  ["5x²y³ · 2xy", "10x³y⁴"],
  ["10 − [4 − (x + 1)]", "x + 7"],
  ["0.5x · 4", "2x"],
  ["x − x", "0"],
  ["yx + xy", "2xy"],
  ["-(x-3)(x+3)", "−x² + 9"],
])
  soll(TERM.einfach(s) == r, `${s} wird ${TERM.einfach(s)}, nicht ${r}`);
for (const s of ["", "2x ·", "x3", "3(x", "x)", "2 · −3", "2 − − 3", ",5", "4§", "()", "x²²³+"])
  soll(/^!/.test(lies(() => TERM.einfach(s))), `${s} sollte nicht gehen`);
for (const [s, m] of [
  ["4x² + 12x + 9", null],
  ["9 + 12x + 4x²", null],
  ["−3xy", null],
  ["0", null],
  ["4x² + 6x + 6x + 9", /gleichartig/],
  ["2 · 3x", /Zahlen/],
  ["x · x", /Potenz/],
  ["x · 3", /nach vorne/],
  ["1x + 2", /nur x/],
  ["(x + 1)²", /Klammern/],
  ["6x : 2", /Teile/],
  ["3²x", /Potenz/],
])
  soll(m ? m.test(TERM.fertig(s)) : TERM.fertig(s) === null, `fertig(${s}) sagt ${TERM.fertig(s)}`);
for (const [s, r, m] of [
  ["3x(2x + 3)", "3x(2x + 3)", null],
  ["(2x + 3) · 3x", "3x(2x + 3)", null],
  ["−3x(−2x − 3)", "3x(2x + 3)", null],
  ["3(2x² + 3x)", "3x(2x + 3)", /gemeinsamer/],
  ["6x² + 9x", "3x(2x + 3)", /Summe/],
  ["2(x − 7)(x − 7)", "2(x − 7)²", null],
  ["(2x − 14)(x − 7)", "2(x − 7)²", /gemeinsamer/],
  ["(x + 5)(x − 5)", "(x − 5)(x + 5)", null],
  ["(5 + x)(x − 5)", "(x − 5)(x + 5)", null],
  ["5(x² − 9)", "5(x + 3)(x − 3)", /weiter/],
])
  soll(
    m ? m.test(TERM.zerlegt(s, r)) : TERM.zerlegt(s, r) === null,
    `zerlegt(${s}) sagt ${TERM.zerlegt(s, r)}`,
  );
for (const [s, art, x] of [
  ["2x + 3 = x − 1", "eine", -4],
  ["4x² + 17x = 4x² + 19x − 98", "eine", 49],
  ["(x + 3)(x − 2) = (x + 6)² + 29,5", "eine", -6.5],
  ["x = x + 1", "keine"],
  ["2(x + 1) = 2x + 2", "alle"],
  ["x² = 9", "mehr"],
]) {
  const g = TERM.gl(s);
  soll(g.art == art && (x == null || g.x[0] / g.x[1] == x), `${s}: ${g.art} ${g.x}`);
}
// Zufällige Terme: ausgerechnet, zerlegt und wieder gelesen
for (let n = 0; n < 4000; n++) {
  const k = () => MZ.z(-9, 9);
  const g = () => {
    const a = [k(), k(), k()]
      .map((c, i) => `${i || c < 0 ? (c < 0 ? " − " : " + ") : ""}${Math.abs(c)}${["x", "y", "x²"][i]}`)
      .join("");
    return `(${a.trim()})`;
  };
  const s = MZ.aus([() => `${g()} · ${g()}`, () => `${g()}² − ${g()}`, () => `2x · ${g()} + ${g()} : 5`])();
  soll(gleich(s, TERM.einfach(s)), `${s} wird ${TERM.einfach(s)}`);
}

/* ---------- Eigene Prüfungen für Aufgaben zum Auswählen ---------- */
const form = t => glatt(t.b || t.s || "");
const gewaehlt = t => glatt(t.w[t.a]);
// Variablen mit Hochzahl, in fester Reihenfolge
const art = s => {
  const O = {};
  for (const [, v, h] of glatt(s).matchAll(/([a-z])([⁰¹²³⁴-⁹]*)/g))
    O[v] = (O[v] || 0) + (h ? +[...h].map(c => HOCH.indexOf(c)).join("") : 1);
  return Object.keys(O)
    .sort()
    .map(v => v + O[v])
    .join();
};
const PRUEFE = {
  "t8-wert": t => {
    const f = glatt(t.f);
    if (t.w) {
      const [, d, wie, was] = /x Meter breit und (\d+) Meter (länger|weniger lang).*gibt den (\S+) an/.exec(
        f,
      );
      return BELEGUNG.every(W => {
        const l = W.x + (wie == "länger" ? +d : -d);
        const w = was == "Umfang" ? 2 * W.x + 2 * l : W.x * l;
        return t.w.every((x, i) => nah(rechne(x, W), w) == (i == t.a));
      });
    }
    const [, T, x] = /T\(x\) = (.+)\. Berechne T\((.+)\)/.exec(f);
    return nah(rechne(T, { x: Number(x.replace("−", "-")) }), t.a);
  },
  "t8-gleichartig": t => {
    const f = glatt(t.f);
    let m = /gleichartig zu (.+)\?/.exec(f);
    if (m) return t.w.every((w, i) => (art(w) == art(m[1])) == (i == t.a));
    m = /wie möglich: (.+)$/.exec(f);
    if (m) {
      const geht = art(m[1].split(/ [+−] /)[0]) == art(m[1].split(/ [+−] /)[1]);
      return geht
        ? t.w.every((w, i) => /nicht/.test(w) || gleich(w, m[1]) == (i == t.a))
        : /nicht/.test(gewaehlt(t)) && t.w.every((w, i) => i == t.a || !gleich(w, m[1]));
    }
    const [, l, r] = /schreibt: (.+) = (.+)\. Was/.exec(f);
    return gleich(l, r) == (gewaehlt(t) == "Alles ist richtig.");
  },
  "t8-hoch": t => {
    const s = /Wert wie (.+)\?/.exec(glatt(t.f))[1];
    return t.a.length > 1 && t.w.every((w, i) => gleich(w, s) == t.a.includes(i));
  },
  "t8-binom3": t => {
    const f = glatt(t.f);
    let m = /im Kopf: (\d+) · (\d+)/.exec(f);
    if (m) return m[1] * m[2] == t.a;
    m = /passt zu \((.+)\)\((.+)\)\?/.exec(f);
    const [p, q] = [m[1], m[2]];
    // Glieder mit Zeichen, sortiert
    const G = s =>
      s
        .replace(/ /g, "")
        .replace(/^(?=[^−])/, "+")
        .match(/[+−][^+−]+/g)
        .sort();
    const [P, Q] = [G(p), G(q)];
    const gl = P.filter(x => Q.includes(x)).length;
    const gegen = P.filter(x => Q.includes((x[0] == "+" ? "−" : "+") + x.slice(1))).length;
    const i = gl == 2 ? (P.every(x => x[0] == P[0][0]) ? 0 : 1) : gl == 1 && gegen == 1 ? 2 : 3;
    return t.a == i;
  },
  "t8-rueck": t => {
    const s = /Lässt sich (.+) mit einer/.exec(glatt(t.f))[1];
    return t.w.every(
      (w, i) =>
        (/gar nicht/.test(w) ? t.w.every(x => /gar/.test(x) || !gleich(x, s)) : gleich(w, s)) == (i == t.a),
    );
  },
};

// Zahlenrätsel und Sätze: liest den Text und rechnet ihn für ein x aus
const FACH = {
  Doppelte: 2,
  Dreifache: 3,
  Vierfache: 4,
  Fünffache: 5,
  Sechsfache: 6,
  Siebenfache: 7,
  Achtfache: 8,
};
const TEIL = { "die Hälfte": 2, "der vierte Teil": 4, "der fünfte Teil": 5 };
const um = (n, wie) => (/größer|vermehrt/.test(wie) ? +n : -n);
function satz(s, x) {
  const t = s.trim().replace(/^D(?=as|ie|er)/, "d");
  let m;
  if ((m = /^das (\S+fache|Doppelte) der um (\d+) (\S+) Zahl$/.exec(t)))
    return FACH[m[1]] * (x + um(m[2], m[3]));
  if ((m = /^das (\S+fache|Doppelte) (?:einer|der|der gedachten) Zahl(?:, (\S+) um (\d+))?$/.exec(t)))
    return FACH[m[1]] * x + (m[2] ? um(m[3], m[2]) : 0);
  if ((m = /^die Differenz aus (\d+) und dem (\S+)n einer Zahl$/.exec(t))) return m[1] - FACH[m[2]] * x;
  if ((m = /^das Quadrat der um (\d+) (\S+) Zahl$/.exec(t))) return (x + um(m[1], m[2])) ** 2;
  if ((m = /^das Produkt aus einer Zahl und der um (\d+) (\S+) Zahl$/.exec(t)))
    return x * (x + um(m[1], m[2]));
  if ((m = /^(die Hälfte|der \S+ Teil) einer Zahl, (\S+) um (\d+)$/.exec(t)))
    return x / TEIL[m[1]] + um(m[3], m[2]);
  throw new Error("Satz nicht lesbar: " + t);
}
// Links minus rechts, wenn die gesuchte Zahl x ist
function raetsel(f, x) {
  const t = f
    .replace(/ Wie heißt die Zahl\?$/, "")
    .replace(/^Denk dir eine Zahl\. /, "")
    .replace(/\.$/, "");
  let m;
  if ((m = /^(.*?),? ist genauso groß wie (.*)$/.exec(t))) return satz(m[1], x) - satz(m[2], x);
  if ((m = /^Addierst du (\d+) zum (\S+)n einer Zahl, erhältst du das (\S+) der Zahl$/.exec(t)))
    return FACH[m[2]] * x + +m[1] - FACH[m[3]] * x;
  if ((m = /^(Das Quadrat der um \d+ \S+ Zahl) ist um (\d+) (\S+) als das Quadrat der Zahl$/.exec(t)))
    return satz(m[1], x) - (x * x + um(m[2], m[3]));
  if (
    (m = /^Multiplizierst du eine Zahl mit der um (\d+) größeren, ist das Ergebnis um (\d+) größer als/.exec(
      t,
    ))
  )
    return x * (x + +m[1]) - x * x - m[2];
  if (
    (m =
      /um (\d+) größer als die gesuchte, die zweite um (\d+) kleiner\. Ihr Produkt ist um (\d+) größer/.exec(
        t,
      ))
  )
    return (x + +m[1]) * (x - m[2]) - x * x - m[3];
  throw new Error("Rätsel nicht lesbar: " + t);
}
// Sachaufgaben: null, wenn x passt
function sache(f, x) {
  const Z = [...f.matchAll(/(?<![a-zA-Z\d])\d+(?![a-z\d])/g)].map(m => +m[0]);
  if (/Umfang/.test(f)) {
    const [d, U] = Z;
    if (/Rechteck/.test(f)) return 2 * x + 2 * (x + d) - U;
    return x + 2 * (x + (/kürzer/.test(f) ? -d : d)) - U;
  }
  if (/bleibt die Fläche gleich/.test(f)) return x * (x + Z[0]) - (x + Z[2]) * (x + Z[0] - Z[1]);
  if (/alle Seiten/.test(f)) return (x + Z[0]) ** 2 - x * x - Z[1];
  if (/Quadrat/.test(f)) return (x + Z[0]) * (x - Z[1]) - x * x - Z[2];
  if (/Verleih/.test(f)) {
    const [G, p, g, q] = Z.length == 4 ? Z : [Z[0], Z[1], 0, Z[2]];
    return G + p * x - g - q * x;
  }
  if (/Jahre alt/.test(f)) return Z[1] + x - (/doppelt/.test(f) ? 2 : 3) * (Z[0] + x);
  if (/Fass/.test(f)) return Z[0] - Z[2] * x - Z[1] - Z[3] * x;
  if (/Klassen/.test(f)) return x + (x + Z[1]) + (/doppelt/.test(f) ? 2 : 3) * x - Z[0];
  if (/Lotta läuft/.test(f)) return Z[2] * x - Z[0] * (x + Z[1]);
  throw new Error("Sachaufgabe nicht lesbar: " + f);
}
// Der Extremwert gehört zu dem Term, der in der Aufgabe steht, zu den Pfeilen oder zur Tabelle
function extrem(t) {
  const [wie, T, m] = t.a;
  const passt = f =>
    nah(f(m), T) &&
    [0.3, 1, 2.5].every(h => nah(f(m - h), f(m + h)) && (wie == "max" ? f(m + h) < T : f(m + h) > T));
  const term = s => /[A-Z]\(x\) = (.+?)(?=\.? (?:Wann|Bestimme)|\.$|$)/.exec(glatt(s || ""))?.[1];
  const f = term(t.b) || term(t.f);
  if (f) return passt(x => rechne(f, { x }));
  const P = /aria-label="Wertetabelle als Pfeile: (.*?)"/.exec(t.b || "");
  let X, W;
  if (P)
    [X, W] = [1, 2].map(i =>
      [...P[1].matchAll(/bei (\S+) der Wert (−?\d+(?:,\d+)?)/g)].map(m => komma(m[i])),
    );
  else
    [X, W] = [...t.b.matchAll(/<tr>.*?<\/tr>/g)].map(r =>
      [...r[0].matchAll(/<td.*?>(.*?)<\/td>/g)].map(m => komma(m[1])),
    );
  const i = X.indexOf(m);
  return (
    X.length > 4 &&
    i > 0 &&
    i < X.length - 1 &&
    W[i] == T &&
    nah(W[i - 1], W[i + 1]) &&
    W.every((w, j) => j == i || (wie == "max" ? w < T : w > T))
  );
}
// Fläche aus einem Text: [neuer Term, x]
Object.assign(PRUEFE, {
  "t8-tabelle": t => {
    const [p, q] = /bei x = (\S+) und bei x = (\S+) denselben/.exec(glatt(t.f)).slice(1).map(komma);
    return t.art == "wert" && nah((p + q) / 2, t.a);
  },
  "t8-zaun": t => {
    const f = glatt(t.f);
    const U = +/(\d+) m Zaun/.exec(f)[1];
    const soll = x => (/Schulwand/.test(f) ? x * (U - 2 * x) : x * (U / 2 - x));
    return t.w.every((w, i) => [1.3, 2.7].every(x => nah(rechne(w, { x }), soll(x))) == (i == t.a));
  },
  "t8-aendern": t => {
    const [, l, b, v] =
      /ist (\d+) cm lang und (\d+) cm breit\. Die Länge wird um x cm kürzer, die Breite um (2?)x/.exec(
        glatt(t.f),
      );
    const soll = x => (l - x) * (+b + (v || 1) * x);
    return t.w.every((w, i) => [1.3, 2.7].every(x => nah(rechne(w, { x }), soll(x))) == (i == t.a));
  },
  "t8-einfach": t => loese(t.b) === t.a,
  "t8-menge": t => {
    const s = glatt(t.b);
    if (t.w) return { string: { keine: 1, alle: 2 }[loese(s)], number: 0 }[typeof loese(s)] === t.a;
    const mit = n => loese(s.replace(/([+−] )?▢/, (_, v) => (v || "") + n));
    return /keine Lösung/.test(t.f)
      ? mit(t.a) == "keine" && typeof mit(t.a + 1) == "number"
      : mit(t.a) == "alle" && mit(t.a + 1) == "keine";
  },
  "t8-satz": t => {
    const f = glatt(t.f);
    const X = [1.7, -2.3, 4.1];
    if (/Welche Gleichung/.test(f)) {
      const [, l, r] = /„(.*?),? ist genauso groß wie (.*?)\.“/.exec(f);
      return t.w.every((w, i) => {
        const [p, q] = glatt(w).split(" = ");
        return (
          X.every(x => nah(rechne(p, { x }), satz(l, x)) && nah(rechne(q, { x }), satz(r, x))) == (i == t.a)
        );
      });
    }
    const s = /„(.*?)“/.exec(f)?.[1] || /als Term: (.*)$/.exec(f)[1];
    const gut = w => X.every(x => nah(rechne(w, { x }), satz(s, x)));
    return t.w ? t.w.every((w, i) => gut(w) == (i == t.a)) : gut(t.a) && t.x.every(x => !gut(x[0]));
  },
  "t8-raetsel": t => nah(raetsel(glatt(t.f), t.a), 0) && !nah(raetsel(glatt(t.f), t.a + 1), 0),
  "t8-figur": t => nah(sache(glatt(t.f), t.a), 0) && !nah(sache(glatt(t.f), t.a + 1), 0) && t.a > 0,
});
PRUEFE["t8-alltag"] = PRUEFE["t8-figur"];

/* ---------- Alle Übungen ---------- */
const nur = process.argv.slice(2);
const LUECKE = /\[\[(.+?)\]\]/g;
for (const id of Object.keys(U)) {
  if (nur.length && !nur.includes(id)) continue;
  U[id].stufen.forEach((f, s) => {
    const arten = new Set();
    const muster = new Set();
    let hier = 0;
    for (let i = 0; i < N; i++) {
      const t = f();
      const bad = [];
      arten.add(t.art || (t.w ? "wahl" : "zahl"));
      muster.add(t.f + (t.b || "") + (t.s || "") + (t.m || "") + (t.w || []).join());
      const T = [t.f, t.h, t.l, t.g, ...(t.w || []), ...(t.x || []).map(x => x[1])].filter(Boolean);
      if (!t.f || !t.h || !t.l) bad.push("Text fehlt");
      const A = [...T, t.b, t.s, t.m, t.a].filter(x => typeof x == "string");
      if (
        A.some(x =>
          /undefined|NaN|null|\[object|Infinity/.test(x.replace(/(?<=[a-zäöü] )null(?=[ ?.,])/g, "")),
        )
      )
        bad.push("kaputter Text");
      // Zeilen einer Gleichung stehen in Spalten, sie zählen hier nicht mit
      const prosa = x => glatt(x.replace(/<span class="mt-gl">.*?(?=<span class="mt-menge">|$)/g, ""));
      if (T.some(x => /  | ,|\.\.|\d\.\d/.test(prosa(x)) || /(^|[^\w])-\d/.test(prosa(x))))
        bad.push("unschöner Text");
      if (
        A.some(x =>
          /( :|[+−·]) [+−]|(^|[^\d,])1[a-z]|(^|[^\d,])0[a-z]/.test(glatt(x).replace(/Statt 1. schreibt/, "")),
        )
      )
        bad.push("unschöner Term");
      if (
        A.some(x => /<[^ =\d]/.test(x.replace(/<\/?[a-z][a-z0-9]*(?: [a-zA-Z-]+(?:="[^"]*")?)* ?\/?>/gi, "")))
      )
        bad.push("kaputtes HTML");
      if (t.w && new Set(t.w).size != t.w.length) bad.push("doppelte Auswahl");
      if (t.w && !Array.isArray(t.a) && !(t.a >= 0 && t.a < t.w.length)) bad.push("keine richtige Antwort");
      try {
        if (t.art == "gleichung") {
          const x = loese(t.s);
          if (x == "nicht linear" || (typeof x == "number" && Math.round(x * 10) != x * 10))
            bad.push("unschöne Lösung " + x);
          if (t.leicht && typeof x != "number") bad.push("Knöpfe fehlen");
          const soll =
            { alle: "L = ℚ", keine: "L = ∅" }[x] || `L = {${String(x).replace(".", ",").replace("-", "−")}}`;
          if (GLEICHUNG.menge(t.s) != soll) bad.push(`Lösungsmenge ${GLEICHUNG.menge(t.s)}, nicht ${soll}`);
        } else if (t.art == "extrem") {
          if (!extrem(t)) bad.push("Extremwert stimmt nicht");
        } else if (id == "t8-satz") {
          if (!PRUEFE[id](t)) bad.push("falsch übersetzt");
        } else if (t.art == "term" && /^Finde einen/.test(t.f)) {
          const [, wie, T, m] = /T<sub>(...)<\/sub> = (\S+) für x = (\S+?)\.$/.exec(t.f);
          if (!extrem({ a: [wie, komma(T), komma(m)], b: `T(x) = ${t.a}`, f: "" }))
            bad.push("Beispiel passt nicht");
          if (!t.gut(t.a) || t.gut(t.a + " + 1") || t.gut(`−(${t.a})`)) bad.push("Prüfung eigener Terme");
        } else if (t.art == "term" || t.art == "zeilen") {
          // Aufgabe als Formel oder als Satz mit l
          const q = form(t);
          if (q && !gleich(q, t.a)) bad.push("falsch gerechnet");
          const m = t.form == "produkt" ? TERM.zerlegt(t.a, t.a) : TERM.fertig(t.a);
          if (m) bad.push("Lösung nicht fertig: " + m);
          if (q && t.form != "produkt" && TERM.fertig(q) === null && id != "t8-plus")
            bad.push("nichts zu tun");
          for (const [w, h] of t.x || []) if (gleich(w, t.a)) bad.push(`typischer Fehler ist richtig: ${h}`);
        } else if (t.art == "luecken") {
          const voll = t.m.replace(LUECKE, "$1");
          if (/mt-mauer/.test(t.m)) {
            const R = [...t.m.matchAll(/<span>((?:<span class="mt-stein">.*?<\/span>)+)<\/span>/g)].map(r =>
              [...r[1].matchAll(/mt-stein">(.*?)<\/span>/g)].map(x => x[1].replace(LUECKE, "$1")),
            );
            if (R.length != 3 || R.some((r, i) => r.length != i + 1)) bad.push("Mauer unvollständig");
            R.slice(0, -1).forEach((r, i) =>
              r.forEach(
                (x, j) =>
                  gleich(x, `(${R[i + 1][j]}) + (${R[i + 1][j + 1]})`) || bad.push("Mauer stimmt nicht"),
              ),
            );
          } else if (/mt-kreuz/.test(t.m)) {
            const K = [...voll.matchAll(/<tr>(.*?)<\/tr>/g)].map(r =>
              [...r[1].matchAll(/<t[hd]>(.*?)<\/t[hd]>/g)].map(x => x[1]),
            );
            if (K.length != 3 || K.some(r => r.length != 3)) bad.push("Malkreuz unvollständig");
            K.slice(1).forEach(r =>
              r
                .slice(1)
                .forEach(
                  (x, j) => gleich(x, `(${K[0][j + 1]}) · (${r[0]})`) || bad.push("Malkreuz stimmt nicht"),
                ),
            );
            const [s, e] = glatt(t.l).split(": ")[1].split(" = ");
            if (!gleich(s, e) || !glatt(t.f).includes(s)) bad.push("Ergebnis zum Malkreuz stimmt nicht");
          } else {
            const S = glatt(voll).split("=");
            if (S.length < 2 || S.some(x => !gleich(x, S[0]))) bad.push("Lücken stimmen nicht");
          }
          for (const [, a] of t.m.matchAll(LUECKE)) if (TERM.fertig(a)) bad.push("Lücke nicht fertig: " + a);
        } else if (!PRUEFE[id]) bad.push("keine Prüfung");
        else if (!PRUEFE[id](t)) bad.push("falsch gerechnet");
        // Jede Zeile im Lösungsweg hat denselben Wert
        const w = /<span class="mt-weg">(.*?)<\/span>/
          .exec(t.l)?.[1]
          .split("<br>")
          .map(x => x.replace(/^= /, ""));
        if (w && w.some(x => !gleich(x, w[0])))
          bad.push("Lösungsweg stimmt nicht: " + w.map(glatt).join(" = "));
        if (w && new Set(w).size < w.length) bad.push("Lösungsweg mit doppelter Zeile");
        // Bei Gleichungen hat jede Zeile dieselbe Lösung, und die steht auch am Ende
        const Z = zeilen(t.l);
        const was = t.s || t.gl || (Z.length && t.b);
        if (t.art == "gleichung" || t.gl) {
          if (Z.length < 2) bad.push("Lösungsweg fehlt");
          if (glatt(Z[0]) != glatt(was)) bad.push("Lösungsweg beginnt anders: " + glatt(Z[0]));
        }
        if (Z.length) {
          const x = loese(was);
          if (Z.some(z => loese(z) !== x)) bad.push("Lösungsweg stimmt nicht: " + Z.map(glatt).join(" | "));
          if (new Set(Z).size < Z.length) bad.push("Lösungsweg mit doppelter Zeile");
          if (t.art == "wert" && x !== t.a) bad.push(`Lösung ist ${x}`);
          if (typeof x == "number" && !/^x = −?\d+(,\d+)?$/.test(glatt(Z[Z.length - 1])))
            bad.push("Ende fehlt");
        }
      } catch (e) {
        bad.push("Prüfung: " + e.message);
      }
      if (bad.length && (fehler++, ++hier < 4))
        console.log(
          id,
          "★".repeat(s + 1),
          [...new Set(bad)].join(", "),
          "|",
          glatt(t.f),
          "|",
          form(t) || t.m || "",
          "| a =",
          JSON.stringify(t.a),
          (t.w || []).map(glatt).join(" / "),
        );
    }
    console.log(
      `${id} ${"★".repeat(s + 1)}: ${N} geprüft, ${muster.size} verschiedene, ${[...arten].join("/")}`,
    );
  });
}

/* ---------- Jede Gleichung mit Variablen, die in den Texten der Stunden steht ---------- */
// Hier steht mit Absicht etwas Falsches: Fehler zum Suchen und Aussagen, die erst geprüft werden
const ABSICHT = [
  "8x − 2 · 3x = 6 · 3x = 18x",
  "4a · 3a + 2a² = 12a + 2a² = 14a²",
  "(3y)² − 5y² = 3y² − 5y² = −2y²",
  "x + 2 = 3",
  "x + 6 = 0",
  "x² + 7x + 6 = x² + 9",
];
const texte = x =>
  typeof x == "string" ? [x] : x && typeof x == "object" ? Object.values(x).flatMap(texte) : [];
// Alle Gleichungen mit Variablen aus einem Text, ohne Wörter, Aufgabennummern und x = 5
function gleichungen(t) {
  const klar = glatt(t.replace(/<b>[a-h]\)<\/b>/g, "§").replace(/\[\[([^|\]]*)\|.*?\]\]/g, "$1"))
    .replace(/(?<![a-zA-Z\d])[A-Zh]\((?:x|−?\d+)\) = /g, "§") // T(x) = …
    .replace(/\[\[|\]\]/g, "")
    .replace(/\{[bgp]:|[}"]/g, "")
    .replace(/\d+-mal|\d+ (?=€|m|cm)|, |(?<! ):/g, "§")
    .replace(
      /[A-Za-zÄÖÜäöüß]{3,}|[A-ZÄÖÜ]\w*|(?<![a-z\d])(?:um|an|am|im|in|so|es|er|du|zu|da|wo|ob|je|dm)(?![a-z])|[^\wäöü ()+−·:=,²³⁰-⁹[\]¹]/g,
      "§",
    );
  return klar
    .split("§")
    .filter(x => /=/.test(x) && /[a-z]/.test(x))
    .map(x => x.split("=").map(y => y.trim().replace(/^[,:. ]+|[,:. ]+$/g, "")))
    .filter(S => S.every(Boolean) && !(S.length == 2 && S.some(x => /^[a-z]$/.test(x))));
}
if (!nur.length || nur[0] == "liste") {
  const THEMEN = { ter8b: {} };
  starte("../../inhalte/mathe/klasse-8-terme-gleichungen.js", {
    THEMEN,
    ANKERPLATZ: { verbinde() {} },
    PAUSENHOF() {},
  });
  const K = THEMEN.ter8b.kapitel;
  const werkstatt = d => fs.readFileSync(ORT + d, "utf8").match(/"[^"\n]*"/g);
  // 3.1 bis 3.13: Umformungen, links und rechts steht immer derselbe Wert
  let n = 0;
  for (const S of [
    ...texte(K.slice(0, 13)),
    ...werkstatt("entdecken-8-terme.js"),
    ...werkstatt("entdecken-8-extrem.js"),
  ].flatMap(gleichungen)) {
    const g = S.join(" = ");
    n++;
    try {
      const ok = S.every(x => gleich(x, S[0]));
      soll(ok != ABSICHT.includes(g), `Text: ${g} stimmt ${ok ? "und steht in ABSICHT" : "nicht"}`);
    } catch (e) {
      soll(false, `Text nicht lesbar: ${g} (${e.message})`);
    }
  }
  // Ab 3.14: richtige Gleichungen. Mit „liste“ stehen sie mit ihrer Lösung da
  const L = new Map();
  for (const S of [...texte(K.slice(13)), ...werkstatt("entdecken-8-gleichungen.js")].flatMap(gleichungen)) {
    const g = S.join(" = ");
    try {
      const x = loese(g);
      L.set(g, x);
      soll(S.length == 2, `Text: ${g} hat mehr als ein Gleichheitszeichen`);
      soll(
        typeof x != "number" || Math.round(x * 10) == x * 10 || ABSICHT.includes(g),
        `Text: ${g} hat die Lösung ${x}`,
      );
    } catch (e) {
      soll(false, `Text nicht lesbar: ${g} (${e.message})`);
    }
  }
  if (nur[0] == "liste") for (const [g, x] of L) console.log(" ", g, "→", x);
  console.log(n, "Umformungen und", L.size, "Gleichungen in den Texten");
}
console.log(fehler ? `${fehler} Fehler` : "Alles richtig.");
process.exit(fehler ? 1 : 0);

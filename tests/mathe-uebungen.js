/* Rechnet die Übungen aus js/mathe/uebungen-….js nach: jede Stufe einige tausend Mal, mit eigenen Rechenwegen.
   Aufruf im Ordner der Webseite: node tests/mathe-uebungen.js        alle Übungen
                                  node tests/mathe-uebungen.js runden nur diese */
const fs = require("fs");
const MZ = require("../js/mathe/zahl.js");
const ORT = __dirname + "/../js/mathe/";
const N = 3000;
const U = {};
const TRAINING = { neu: (id, o) => (U[id] = o) };
const lies = d => fs.readFileSync(ORT + d, "utf8");
const STRAHL = new Function("MZ", "innerWidth", lies("strahl.js") + ";return STRAHL")(MZ, 1366);
const RASTER = new Function(lies("raster.js") + ";return RASTER")();
const SAEULEN = new Function("MZ", lies("saeulen.js") + ";return SAEULEN")(MZ);
const SYSTEME = require("../js/mathe/systeme.js");
const RECHNEN = require("../js/mathe/rechnen.js");
const PUNKT = require("../js/mathe/punkt.js");
const POTENZ = require("../js/mathe/potenz.js");
global.innerWidth = 1366;
global.innerHeight = 768;
const BAUM = require("../js/mathe/baum.js");
const TEILER = require("../js/mathe/teiler.js");
const WERKZEUG = { MZ, TRAINING, STRAHL, RASTER, SAEULEN, SYSTEME, RECHNEN, PUNKT, POTENZ, BAUM, TEILER };
fs.readdirSync(ORT)
  .filter(d => /^uebungen-5/.test(d))
  .forEach(d => new Function(...Object.keys(WERKZEUG), lies(d))(...Object.values(WERKZEUG)));

/* ---------- Eigene Helfer, absichtlich anders gerechnet als in den Übungen ---------- */
const glatt = h =>
  String(h)
    .replace(/<sub>2<\/sub>/g, "₂")
    .replace(/<sup>/g, "^") // Hochzahlen: 3^2, und 3^? für ein leeres Kästchen
    .replace(/<[^>]*>/g, "")
    .replace(/&lt;/g, "<")
    .replace(/\u00ad/g, "")
    .replace(/(\d)\u00a0(?=\d{3}(?!\d))/g, "$1\u202f") // Lücken innerhalb einer Zahl bleiben erkennbar
    .replace(/\u00a0/g, " ");
const zahl = s => Number(String(s).replace(/[\s\u202f]/g, ""));
const Z = "(\\d[\\d\\u202f]*)";
const fett = h => [...String(h).matchAll(/<b(?: class="ma-wort")?>(.*?)<\/b>/g)].map(m => glatt(m[1]));
const WERT = {
  Einer: 1,
  Zehner: 10,
  Hunderter: 100,
  Tausender: 1e3,
  Zehntausender: 1e4,
  Hunderttausender: 1e5,
  Millionen: 1e6,
};
const KURZ = { E: 1, Z: 10, H: 100, T: 1e3, ZT: 1e4, HT: 1e5, Mio: 1e6 };
const rund = (n, w) => Math.round(n / w) * w;

// Zahlwort lesen
const EIN = {
  ein: 1,
  eins: 1,
  eine: 1,
  zwei: 2,
  drei: 3,
  vier: 4,
  fünf: 5,
  sechs: 6,
  sieben: 7,
  acht: 8,
  neun: 9,
  zehn: 10,
  elf: 11,
  zwölf: 12,
  dreizehn: 13,
  vierzehn: 14,
  fünfzehn: 15,
  sechzehn: 16,
  siebzehn: 17,
  achtzehn: 18,
  neunzehn: 19,
};
const ZIG = {
  zwanzig: 20,
  dreißig: 30,
  vierzig: 40,
  fünfzig: 50,
  sechzig: 60,
  siebzig: 70,
  achtzig: 80,
  neunzig: 90,
};
function klein(s) {
  if (!s) return 0;
  let n = 0;
  const h = s.split("hundert");
  if (h.length == 2) {
    n = EIN[h[0]] * 100;
    s = h[1];
  }
  if (!s) return n;
  if (EIN[s]) return n + EIN[s];
  const m = /^(?:(.*)und)?(.*zig|dreißig)$/.exec(s);
  return n + (m[1] ? EIN[m[1]] : 0) + ZIG[m[2]];
}
function gelesen(s) {
  let n = 0;
  for (const [name, w] of [
    ["Billion(?:en)?", 1e12],
    ["Milliarden?", 1e9],
    ["Million(?:en)?", 1e6],
  ]) {
    const m = new RegExp(`^(\\S+) ${name}(?: |$)`).exec(s);
    if (m) {
      n += klein(m[1]) * w;
      s = s.slice(m[0].length);
    }
  }
  const t = s.split("tausend");
  return n + (t.length == 2 ? klein(t[0]) * 1000 + klein(t[1]) : klein(s));
}

// Dualzahl und römische Zahl lesen, beide von rechts nach links
const ausZwei = s => {
  let n = 0;
  for (let i = s.length - 1, w = 1; i >= 0; i--, w += w) if (s[i] == "1") n += w;
  return n;
};
const ausRom = s => {
  const W = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let n = 0;
  for (let i = s.length - 1, hoch = 0; i >= 0; i--) {
    const w = W[s[i]];
    n += w < hoch ? -w : w;
    hoch = Math.max(hoch, w);
  }
  return n;
};
// Erlaubt sind nur diese Bausteine, in dieser Reihenfolge
const ROEMISCH = /^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/;
const DUAL = "([01?]+)₂";
// Eine Zahl in irgendeiner der drei Schreibweisen
const jede = s => {
  s = glatt(s);
  return /₂$/.test(s)
    ? ausZwei(s.slice(0, -1))
    : /^\d/.test(s)
      ? zahl(s)
      : ROEMISCH.test(s)
        ? ausRom(s)
        : NaN;
};
const REGEL = [
  w => /([IXCM])\1\1\1/.test(w),
  w => /V[XLCDM]|L[CDM]|DM/.test(w),
  w => /VV|LL|DD/.test(w),
  w => /I[LCDM]|X[DM]/.test(w),
];

// Wo steht das Fähnchen in der Zeichnung? Gerechnet wird mit den Zahlen unter dem Strahl.
function amStrahl(svg) {
  const L = [...svg.matchAll(/<text x="([\d.]+)" y="114">([^<]*)</g)].map(m => [+m[1], zahl(m[2])]);
  const f = +/<path d="M([\d.]+) 72l-9/.exec(svg)[1];
  const [a, b] = [L[0], L[L.length - 1]];
  return a[1] + ((f - a[0]) / (b[0] - a[0])) * (b[1] - a[1]);
}

/* ---------- Addieren und Subtrahieren ---------- */
// Ausdruck ausrechnen, ohne RECHNEN zu benutzen
const rechne = s =>
  Function(
    `return ${s
      .replace(/[\s\u202f]/g, "")
      .replace(/−/g, "-")
      .replace(/·/g, "*")
      .replace(/:/g, "/")
      .replace(/\^/g, "**")
      .replace(/\[/g, "(")
      .replace(/\]/g, ")")}`,
  )();
// Jede Rechnung, die irgendwo im Text steht, muss stimmen: „98 − (17 + 25) = 98 − 42 = 56“
const GLIED = String.raw`[([]*\d[\d\u202f]*(?:\^\d+|[)\]])*`;
const AUSDRUCK = String.raw`${GLIED}(?: [+−·:] ${GLIED})*`;
const rechnungen = text =>
  glatt(text).match(new RegExp(String.raw`(?<!\d|\u202f|[+−·=?] | : )${AUSDRUCK}(?: = ${AUSDRUCK})+`, "g")) ||
  [];
// „29 : 6 = 4 Rest 5“ wird für sich geprüft
const MITREST = new RegExp(`${Z} : ${Z} = ${Z} Rest ${Z}`, "g");
// „ggT(8; 12) = 4“ auch
const MITNAMEN = /((?:ggT|kgV)\([\d; ]+\))(?: = (\d+))?/g;
const stimmen = text =>
  [...glatt(text).matchAll(MITREST)].every(m => {
    const [a, d, q, r] = m.slice(1).map(zahl);
    return q * d + r == a && r < d;
  }) &&
  [...glatt(text).matchAll(MITNAMEN)].every(m => !m[2] || ggtKgv(m[1]) == m[2]) &&
  rechnungen(glatt(text).replace(MITREST, "").replace(MITNAMEN, "")).every(r =>
    r.split(" = ").every((x, _, L) => rechne(x) == rechne(L[0])),
  );
const ausrechnen = (L, op) =>
  op == "+" ? L.reduce((a, b) => a + b) : L.slice(1).reduce((a, b) => a - b, L[0]);
const spalten = (L, f) => {
  const n = Math.max(...L.map(x => String(x).length));
  const Z = L.map(x => [...String(x).padStart(n, "0")].map(Number));
  return +Array.from({ length: n }, (_, i) => f(...Z.map(z => z[i])) % 10).join("");
};
// Schriftlich: Ergebnis, und passt der Tipp zu den beiden häufigsten Fehlern?
const schriftlich = t => {
  if (ausrechnen(t.z, t.op) != t.a || t.a < 1) return false;
  const tipp = n => t.x[0][1](n);
  const ohne = spalten(t.z, (...D) => D.reduce((a, b) => a + b));
  if (t.op == "+") return ohne == t.a || /Übertrag/.test(tipp(ohne));
  const klein = spalten(t.z, (a, b) => Math.abs(a - b));
  const [o, u] = [t.z[0], t.z[1]].map(String);
  const i = [...o].findLastIndex((c, k) => +c < +(u[k - o.length + u.length] || 0));
  const m = /hast du (\d) − (\d) gerechnet/.exec(tipp(klein));
  // Der erste Fehler steht dort, wo oben zum ersten Mal zu wenig steht, außer beides ergibt zufällig dieselbe Ziffer
  const [x, y] = [+o[i], +u[i - o.length + u.length]];
  return (y - x + 10) % 10 == (x + 10 - y) % 10 || (m && +m[1] == y && +m[2] == x);
};
const ZIFF = (n, i) => Math.floor(n / 10 ** i) % 10;
// Gibt es bei den verwischten Ziffern genau eine Lösung?
const loesungen = t => {
  const L = [...t.z, t.a];
  const P = t.offen.map(o => o.split(",")).map(([r, i]) => [r == "e" ? t.z.length : +r, +i]);
  const leer = L.map((n, r) => P.filter(p => p[0] == r).reduce((s, [, i]) => s - ZIFF(n, i) * 10 ** i, n));
  let gut = 0;
  for (let k = 0; k < 10 ** P.length; k++) {
    const M = [...leer];
    P.forEach(([r, i], j) => (M[r] += ZIFF(k, j) * 10 ** i));
    gut += ausrechnen(M.slice(0, -1), t.op) == M.at(-1);
  }
  return gut;
};
// Zahlenmauer: Reichen die bekannten Steine aus? Rang der Gleichungen mit den Binomialkoeffizienten
const mauerEindeutig = t => {
  const n = t.m.length;
  const zeilen = [];
  let K = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => +(i == j)));
  for (let r = n - 1; r >= 0; r--) {
    K.forEach((k, c) => !t.offen.includes(`${r},${c}`) && zeilen.push([...k]));
    K = K.slice(1).map((k, c) => k.map((x, j) => x + K[c][j]));
  }
  let rang = 0;
  for (let j = 0; j < n; j++) {
    const p = zeilen.findIndex((k, i) => i >= rang && Math.abs(k[j]) > 1e-9);
    if (p < 0) continue;
    [zeilen[rang], zeilen[p]] = [zeilen[p], zeilen[rang]];
    zeilen.forEach((k, i) => {
      if (i == rang) return;
      const f = k[j] / zeilen[rang][j];
      zeilen[i] = k.map((x, c) => x - f * zeilen[rang][c]);
    });
    rang++;
  }
  return rang == n && t.m.slice(1).every((R, r) => t.m[r].every((x, c) => x == R[c] + R[c + 1]));
};
const umordnen = D => (D.length < 2 ? [D] : D.flatMap((d, i) => umordnen(D.filter((_, k) => k != i)).map(r => [d, ...r]))); // prettier-ignore
const einzige = (t, gut) => t.w.every((w, i) => gut(glatt(w)) == (i == t.a));
// Satz mit Fachwörtern: „Subtrahiere von der Summe aus 12 und 30 die Zahl 8.“
const TEIL = "(?:Zahl (\\d+)|Summe aus (\\d+) und (\\d+)|Differenz aus (\\d+) und (\\d+))";
const satzwert = s => {
  const m = new RegExp(`(Addiere zur|Subtrahiere von der) ${TEIL} die ${TEIL}\\.`).exec(s);
  const teil = ([n, a, b, c, d]) => (n ? +n : a ? +a + +b : c - d);
  const [x, y] = [teil(m.slice(2, 7)), teil(m.slice(7, 12))];
  return m[1] == "Addiere zur" ? x + y : x - y;
};
const FACH = [
  [/Addiere zur Zahl (\d+) die Zahl (\d+)/, (a, b) => a + b],
  [/den Summenwert aus (\d+) und (\d+)/, (a, b) => a + b],
  [/Subtrahiere von der Zahl (\d+) die Zahl (\d+)/, (a, b) => a - b],
  [/Subtrahiere die Zahl (\d+) von der Zahl (\d+)/, (b, a) => a - b],
  [/Differenz aus (\d+) und (\d+)/, (a, b) => a - b],
  [/Minuend ist (\d+), der Subtrahend ist (\d+)\. Wie groß ist der Differenzwert/, (a, b) => a - b],
  [/Subtrahend ist (\d+), der Differenzwert ist (\d+)\. Wie heißt der Minuend/, (b, d) => b + d],
  [/Minuend ist (\d+), der Differenzwert ist (\d+)\. Wie heißt der Subtrahend/, (a, d) => a - d],
  [/Summenwert 1000\. Der 1\. Summand ist (\d+), der 3\. Summand ist (\d+)/, (a, c) => 1000 - a - c],
  [/1\. Summand ist (\d+)\. Der 2\. Summand ist um (\d+) größer/, (a, d) => 2 * a + d],
  [/1\. Summand ist (\d+)\. Der 2\. Summand ist um (\d+) kleiner/, (a, d) => 2 * a - d],
  [/vom Vorgänger von (\d+) den Nachfolger von (\d+)/, (a, b) => a - 1 - (b + 1)],
  [/um (\d+) kleiner als der Minuend/, d => d],
];
const SACHTEXT = [
  [/Platz für (\d+) Personen\. (\d+) sind/, (p, n) => p - n],
  [/Montag (\d+) km und am Dienstag (\d+) km/, (a, b) => a + b],
  [/Leuchtturm ist (\d+) m hoch, der Berg dahinter (\d+) m/, (t, b) => b - t],
  [/hat (\d+) Kekse gebacken\. Am Abend sind noch (\d+)/, (k, r) => k - r],
  [/stehen (\d+) Bücher\. Heute kommen (\d+)/, (b, n) => b + n],
  [/Fahrrad kostet (\d+) €\. Du hast schon (\d+) €/, (p, g) => p - g],
  [/Bus hat (\d+) Plätze.* steigen (\d+) Leute ein, an der zweiten (\d+)/, (p, a, b) => p - a - b],
  [/Buch hat (\d+) Seiten\. Am Samstag liest du (\d+) Seiten, am Sonntag (\d+)/, (s, a, b) => s - a - b],
  [/Bordkasse sind (\d+) €.* für (\d+) € und bekommt für alte Netze (\d+) €/, (k, s, n) => k - s + n],
  [/Schule hat (\d+) .* gehen (\d+) ab, im September kommen (\d+)/, (s, w, n) => s - w + n],
  [/5a sammelt (\d+) kg Altpapier, die 5b sammelt (\d+) kg weniger/, (a, d) => a + (a - d)],
  [/Parkhaus hat (\d+) Plätze\. Am Morgen stehen (\d+) .* fahren (\d+) hinein und (\d+) heraus/, (p, s, a, b) => p - (s + a - b)], // prettier-ignore
  [/Gemüse für (\d+) € und Fisch für (\d+) €\. Danach sind noch (\d+) €/, (g, f, r) => r + g + f],
  [/Schiff mit (\d+) Fahrgästen.* Hafen (\d+) aus und (\d+) ein/, (n, a, e) => n - a + e],
  [
    /Gipfel liegt (\d+) m hoch\. Der Weg beginnt auf (\d+) m\. Nach (\d+) Höhenmetern/,
    (b, s, p) => b - s - p,
  ],
  [/Freitag kommen (\d+) Besucher.* Samstag (\d+) mehr als am Freitag und am Sonntag (\d+) weniger als am Samstag/, (a, d, e) => a + d - e], // prettier-ignore
];
const nachText = (T, f) => {
  const L = T.filter(([m]) => m.test(f));
  if (L.length != 1) throw Error(`${L.length} Muster passen`);
  return L[0][1](...L[0][0].exec(f).slice(1).map(Number));
};
const aenderung = s => {
  const m = /um (\d+) (größer|kleiner)/.exec(s);
  return m ? m[1] * (m[2] == "größer" ? 1 : -1) : 0;
};

/* ---------- Multiplizieren und Dividieren ---------- */
const teilrest = (a, d) => [Math.floor(a / d), a % d];
const FACHMAL = [
  [/Multipliziere (\d+) mit (\d+)\./, (a, b) => a * b],
  [/den Produktwert aus (\d+) und (\d+)/, (a, b) => a * b],
  [/Dividiere (\d+) durch (\d+)/, (a, b) => a / b],
  [/den Quotienten(?:wert)? aus (\d+) und (\d+)/, (a, b) => a / b],
  [/den Summenwert aus (\d+) und (\d+)/, (a, b) => a + b],
  [/den Differenzwert aus (\d+) und (\d+)/, (a, b) => a - b],
  [/Dividend ist (\d+), der Divisor ist (\d+)\. Wie groß ist der Quotientenwert/, (a, b) => a / b],
  [/Divisor ist (\d+), der Quotientenwert ist (\d+)\. Wie heißt der Dividend/, (d, q) => d * q],
  [/Dividend ist (\d+), der Quotientenwert ist (\d+)\. Wie heißt der Divisor/, (c, q) => c / q],
  [/Multipliziere die Summe aus (\d+) und (\d+) mit (\d+)/, (a, b, c) => (a + b) * c],
  [/Dividiere das Produkt aus (\d+) und (\d+) durch (\d+)/, (a, b, c) => (a * b) / c],
  [/Vorgänger von (\d+) mit dem Nachfolger von (\d+)/, (a, b) => (a - 1) * (b + 1)],
  [/1\. Faktor ist (\d+)\. Der 2\. Faktor ist doppelt so groß/, a => a * 2 * a],
  [/1\. Faktor ist (\d+)\. Der 2\. Faktor ist dreimal so groß/, a => a * 3 * a],
  [/1\. Faktor ist (\d+)\. Der 2\. Faktor ist viermal so groß/, a => a * 4 * a],
];
// Sätze mit allen vier Rechenarten
const SATZ = [
  [/Multipliziere die Summe aus (\d+) und (\d+) mit (\d+)\./, (a, b, c) => (a + b) * c],
  [/Addiere zu (\d+) das Produkt aus (\d+) und (\d+)\./, (a, b, c) => a + b * c],
  [/Multipliziere die Differenz aus (\d+) und (\d+) mit (\d+)\./, (a, b, c) => (a - b) * c],
  [/Dividiere die Summe aus (\d+) und (\d+) durch (\d+)\./, (a, b, c) => (a + b) / c],
  [/Subtrahiere vom Produkt aus (\d+) und (\d+) die Zahl (\d+)\./, (a, b, c) => a * b - c],
  [/Subtrahiere von (\d+) den Quotienten aus (\d+) und (\d+)\./, (a, b, c) => a - b / c],
];
const MAL = { dreimal: 3, viermal: 4, fünfmal: 5, sechsmal: 6 };
const SACHMAL = [
  [/Auf (\d+) Booten sitzen je (\d+) Taucher/, (b, n) => b * n],
  [/^(\d+) Kokosnüsse werden gerecht auf (\d+) Körbe/, (n, k) => n / k],
  [/Schwimmbrille kostet (\d+) €\. Wie viel kosten (\d+)/, (p, n) => p * n],
  [/^(\d+) Freunde zahlen zusammen (\d+) €/, (n, p) => p / n],
  [/Vormittag tauchen (\d+) Gäste, am Nachmittag (\d+) weniger/, (a, d) => a - d],
  [/kauft (\d+) Ananas zu je (\d+) €\. Er zahlt mit (\d+) €/, (n, p, g) => g - n * p],
  [/^(\d+) Kisten mit je (\d+) Flossen .* liegen (\d+) Flossen/, (k, n, l) => k * n + l],
  [/Von (\d+) Kokosnüssen sind (\d+) verdorben\. .* auf (\d+) Boote/, (n, v, b) => (n - v) / b],
  [/es (\d+) Zimmer mit (\d+) Betten und (\d+) Zimmer mit 10 Betten/, (z, b, y) => z * b + y * 10],
  [/kostet (\d+) € für Erwachsene und (\d+) € für Kinder\. .* 2 Erwachsenen und (\d+) Kindern/, (e, k, n) => 2 * e + n * k], // prettier-ignore
  [/Klasse mit (\d+) Kindern .* je Kind (\d+) €, das Essen je Kind (\d+) €/, (n, f, e) => n * f + n * e],
  [/fährt (\d+) km in einer Stunde\. Sie legt um 8 Uhr ab, fährt (\d+) Stunden/, (v, h) => v * h],
  [/hat (\d+) Armbänder mit je (\d+) Muscheln\. .* daraus (\d+) Ketten/, (a, m, k) => (a * m) / k],
  [/jede Woche (\d+) € und gibt jede Woche (\d+) € aus\. Am Anfang hatte er (\d+) €\. Wie viel hat er nach (\d+) Wochen/, (e, a, s, w) => s + w * e - w * a], // prettier-ignore
  [/es (\d+) Reihen mit je (\d+) Sitzen\. (\d+) Sitze sind frei/, (r, s, f) => r * s - f],
];
const TAGE = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
// Kästchen eines Bildes lesen: Zeile → [[Spalte, Zeichen], ...]
const ausKaestchen = b => {
  const M = new Map();
  for (const [, z, s, c] of b.matchAll(/<span style="grid-area:(\d+)\/(\d+)"[^>]*>(.)<\/span>/g)) {
    if (!M.has(+z)) M.set(+z, []);
    M.get(+z).push([+s, c]);
  }
  M.forEach(L => L.sort((a, b) => a[0] - b[0]));
  return M;
};
const ziffernzeile = L => {
  const D = L.filter(([, c]) => /\d/.test(c));
  return { n: +D.map(d => d[1]).join(""), ende: D.at(-1)[0] };
};
// Welcher Fehler steckt in der Rechnung? Jede Zeile wird mit ihrer Ziffer verglichen.
const fehlerart = b => {
  const M = ausKaestchen(b);
  const [a, c] = M.get(1).map(x => x[1]).join("").split("·"); // prettier-ignore
  const mal = M.get(1).find(x => x[1] == "·")[0];
  const Zn = [...M.keys()].filter(z => z > 1).sort((x, y) => x - y).map(z => ziffernzeile(M.get(z))); // prettier-ignore
  const erg = Zn.pop();
  const soll = [...c].map((d, i) => ({ n: a * d, ende: mal + 1 + i })).filter(x => x.n);
  const F = new Set();
  Zn.forEach((x, i) => {
    if (x.n != soll[i].n) F.add("In einer Zeile fehlt ein Übertrag.");
    else if (x.ende != soll[i].ende)
      F.add(c.includes("0") ? "Die 0 wurde vergessen." : "Die Zeilen stehen falsch untereinander.");
  });
  const rechts = erg.ende;
  if (Zn.reduce((s, x) => s + x.n * 10 ** (rechts - x.ende), 0) != erg.n)
    F.add("Beim Zusammenzählen fehlt ein Übertrag.");
  return Zn.length == soll.length && F.size == 1 ? [...F][0] : `${F.size} Fehler: ${[...F]}`;
};
const vonlinks = s => {
  const T = s.split(" ");
  return T.slice(1).reduce((w, x, i) => (i % 2 ? rechne(`${w < 0 ? `(0−${-w})` : w}${T[i]}${x}`) : w), +T[0]);
};
// Mal-Mauer: Stein für Stein ausfüllen, bis nichts mehr geht
const malmauer = t => {
  const W = t.m.map((R, r) => R.map((x, c) => (t.offen.includes(`${r},${c}`) ? null : x)));
  for (let k = 0; k < 9; k++)
    for (let r = 0; r < W.length - 1; r++)
      W[r].forEach((x, c) => {
        const [l, q] = [W[r + 1][c], W[r + 1][c + 1]];
        if (x == null && l && q) W[r][c] = l * q;
        if (x && l && q == null) W[r + 1][c + 1] = x / l;
        if (x && q && l == null) W[r + 1][c] = x / q;
      });
  return W.flat().join() == t.m.flat().join() && t.m.slice(1).every((R, r) => t.m[r].every((x, c) => x == R[c] * R[c + 1])); // prettier-ignore
};
const kaestchen = (s, n) => s.replace(/\?/g, n);
const geteilt = t => {
  const f = glatt(t.f);
  const [q, r] = teilrest(...t.z);
  return f == `Berechne ${t.z.map(n => glatt(MZ.de(n))).join(" : ")}${r ? " mit Rest" : ""}.` && q == t.a;
};

/* ---------- Potenzen, ausgerechnet durch wiederholtes Malnehmen ---------- */
const hoch = (a, n) => {
  let p = 1;
  for (let i = 0; i < n; i++) p *= a;
  return p;
};
const potenz = s => hoch(...s.split("^").map(Number));
const vergleich = (a, b) => (a < b ? "<" : a > b ? ">" : "=");
const OFT = { doppelt: 2, dreimal: 3, viermal: 4, zehnmal: 10 };
// Die untere Zeile einer Wachstumstabelle
const werteZeile = b => [...b.split("<tr>")[2].matchAll(/<td>(.*?)<\/td>/g)].map(m => zahl(glatt(m[1])));
// Passt die Reihe zu immer + d oder immer · k? Bei genau einer von beiden ist sie eindeutig
const artDerReihe = W => {
  const d = W[1] - W[0];
  const k = W[1] / W[0];
  const plus = W.every((w, i) => w == W[0] + i * d);
  const mal = W.every((w, i) => w == W[0] * hoch(k, i));
  return plus == mal ? null : plus ? ["+", d] : ["·", k];
};
/* ---------- Möglichkeiten zählen, immer durch Aufschreiben aller Fälle ---------- */
// Ein Baumdiagramm aus seinem Bild lesen: Kinder hängen dort, wo eine Linie unter dem Elternfeld beginnt
const baumAus = b => {
  const K = [...b.matchAll(/<g( class="[^"]*")?><rect[^>]*\/><text x="([\d.]+)" y="([\d.]+)">([^<]*)</g)].map(
    m => ({
      rot: /rot/.test(m[1] || ""),
      x: +m[2],
      y: +m[3] - 7,
      t: m[4],
      k: [],
    }),
  );
  const bei = (x, y) => K.find(k => Math.abs(k.x - x) < 0.3 && Math.abs(k.y - y) < 0.3);
  const oben = [];
  for (const m of b.matchAll(/<path d="M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)"/g)) {
    const [x1, y1, x2, y2] = m.slice(1).map(Number);
    (bei(x1, y1 - 16)?.k || oben).push(bei(x2, y2 + 16));
  }
  if (oben.length + K.reduce((s, k) => s + k.k.length, 0) != K.length) throw new Error("Baum nicht lesbar");
  const wege = L => L.flatMap(k => (k.k.length ? wege(k.k).map(w => [k, ...w]) : [[k]]));
  return { oben, K, wege: wege(oben) };
};
const kreuzen = L => L.reduce((W, S) => W.flatMap(w => S.map(x => [...w, x])), [[]]);
const folge = (D, n, oft) => kreuzen(Array(n).fill(D)).filter(w => oft || new Set(w).size == n);
const von = n => Array.from({ length: n }, (_, i) => i + 1);
// So viele Möglichkeiten hat eine Geschichte, und so sieht die Rechnung dazu aus
const ERZAEHLT = {};
const erzaehlt = f => (ERZAEHLT[f] ||= erzaehle(f));
const erzaehle = f => {
  let m;
  if ((m = /(\d+) Ringen?[,.] [Aa]uf jedem(?: Ring stehen)? die Ziffern 1 bis (\d+)/.exec(f)))
    return [folge(von(+m[2]), +m[1], true).length, Array(+m[1]).fill(m[2]).join(" · ")];
  if ((m = /besteht aus (\d+) Buchstaben\. Erlaubt sind nur (.*?), jeder Buchstabe auch mehrmals/.exec(f))) {
    const L = m[2].split(/, | und /);
    return [folge(L, +m[1], true).length, Array(+m[1]).fill(L.length).join(" · ")];
  }
  if ((m = /^(\d+) Kinder stellen sich in einer Reihe auf/.exec(f)))
    return [folge(von(+m[1]), +m[1]).length, von(+m[1]).reverse().join(" · ")];
  if ((m = /(\d+) (?:Boote\.|Läufer, gefragt sind).*Plätze 1, 2 und 3/.exec(f)))
    return [folge(von(+m[1]), 3).length, [0, 1, 2].map(i => m[1] - i).join(" · ")];
  if ((m = /(\d+) rote, (\d+) blaue und (\d+) grüne Stifte, du nimmst dir einen/.exec(f)))
    return [+m[1] + +m[2] + +m[3], m.slice(1).join(" + ")];
  const N = f.match(/\d+/g).map(Number);
  if (!/Menüs mit drei Gängen|Hosen und \d+ T-Shirts|über Röm nach|verschiedenen Klingeln/.test(f))
    throw new Error("unbekannt: " + f);
  return [kreuzen(N.map(von)).length, N.join(" · ")];
};

/* ---------- Teilbarkeit, schriftlich geteilt und durch Ausprobieren ---------- */
const restVon = (n, d) => [...String(n)].reduce((r, c) => (r * 10 + +c) % d, 0);
const geht = (n, d) => restVon(zahl(n), zahl(d)) == 0;
const teilerVon = n => von(zahl(n)).filter(d => geht(n, d));
const SIEB = Array(1000).fill(true).fill(false, 0, 2);
for (let i = 2; i < 1000; i++) if (SIEB[i]) for (let k = 2 * i; k < 1000; k += i) SIEB[k] = false;
const groesster = (...N) => Math.max(...von(Math.min(...N)).filter(d => N.every(n => geht(n, d))));
const kleinstes = (...N) => {
  let k = Math.max(...N);
  while (!N.every(n => geht(k, n))) k++;
  return k;
};
const querVon = n => String(n).split("").map(Number).reduce((a, b) => a + b); // prettier-ignore
const jaNein = (t, ok) => t.w.join() == "ja,nein" && t.w[t.a] == (ok ? "ja" : "nein");
const genau = (t, ok) =>
  t.w.every((w, i) => ok(zahl(glatt(w))) == t.a.includes(i)) && t.a.length > 0 && t.a.length < t.w.length;
// Aufgaben zu den Teilbarkeitsregeln sehen in mehreren Übungen gleich aus
const teilbarkeit = t => {
  const f = glatt(t.f);
  let m;
  if ((m = new RegExp(`^Ist ${Z} durch (\\d+) teilbar\\?$`).exec(f))) return jaNein(t, geht(m[1], m[2]));
  if ((m = /^Welche Zahl ist durch (\d+) teilbar\?$/.exec(f))) return einzige(t, w => geht(w, m[1]));
  if ((m = /^Welche Zahl ist durch (\d+) und durch (\d+) teilbar\?$/.exec(f)))
    return einzige(t, w => geht(w, m[1]) && geht(w, m[2]));
  if ((m = new RegExp(`^Durch welche dieser Zahlen ist ${Z} teilbar\\?$`).exec(f)))
    return genau(t, d => geht(m[1], d));
  if ((m = /durch (\d+) teilbar sein\. Welche (?:ist die (kleinste|größte) )?Ziffer/.exec(f))) {
    const passt = [..."0123456789"].filter(c => geht(glatt(t.b).replace("?", c), m[1])).map(Number);
    return m[2]
      ? passt.length > 1 && t.a == (m[2] == "kleinste" ? Math.min(...passt) : Math.max(...passt))
      : passt.length == 1 && t.a == passt[0];
  }
  if ((m = new RegExp(`^Welcher Rest bleibt bei ${Z} : (\\d+)\\?`).exec(f)))
    return t.a == restVon(zahl(m[1]), +m[2]) && t.a > 0;
  if ((m = new RegExp(`^Wie groß ist die Quersumme von ${Z}\\?$`).exec(f))) return t.a == querVon(zahl(m[1]));
  if ((m = /nächste Zahl nach (\d+), die durch (\d+) teilbar ist/.exec(f))) {
    let n = +m[1] + 1;
    while (!geht(n, m[2])) n++;
    return t.a == n;
  }
  throw new Error("unbekannt: " + f);
};
const immer = f => von(60).every(f);
const AUSSAGE = {
  "Jede Zahl ist ein Teiler von sich selbst.": () => immer(n => geht(n, n)),
  "Die 1 ist ein Teiler von jeder Zahl.": () => immer(n => geht(n, 1)),
  "Jede Zahl hat unendlich viele Vielfache.": () => immer(n => geht(n * 1e9, n)),
  "Jede Zahl hat unendlich viele Teiler.": () => immer(n => von(5 * n).slice(n).some(d => geht(n, d))), // prettier-ignore
  "Jede Zahl hat genau zwei Teiler.": () => immer(n => teilerVon(n).length == 2),
  "Die 2 ist ein Teiler von jeder Zahl.": () => immer(n => geht(n, 2)),
  "Ein Vielfaches ist immer kleiner als die Zahl.": () => immer(n => 3 * n < n),
  "Große Zahlen haben immer mehr Teiler als kleine.": () => immer(n => teilerVon(n + 1).length > teilerVon(n).length), // prettier-ignore
};
const BEIDE = f => /^(ggT|kgV)\(([\d; ]+)\)$/.exec(f);
const ggtKgv = s => {
  const m = BEIDE(s);
  return (m[1] == "ggT" ? groesster : kleinstes)(...m[2].split("; ").map(Number));
};
// Geschichten zu ggT und kgV durch Ausprobieren lösen
const treffen = f => {
  const N = f.match(/\d+/g).map(Number);
  if (/Bretter/.test(f) || /Sträuße/.test(f) || /Tüten kann er/.test(f)) {
    let n = 0;
    for (let k = 1; k <= N[0]; k++) if (geht(N[0], k) && geht(N[1], k)) n = k;
    return ["ggT", n, N];
  }
  if (!/Fähren|Würstchen gibt|Frosch/.test(f)) throw new Error("unbekannt: " + f);
  let [x, y] = N;
  while (x != y) x < y ? (x += N[0]) : (y += N[1]);
  return ["kgV", x, N];
};
const PRUEFE = {
  teiler: t => {
    const f = glatt(t.f);
    let m;
    if (t.links) return t.a == (geht(t.rechts, t.links) ? "|" : "∤");
    if ((m = /^Ist (\d+) ein Teiler von (\d+)\?$/.exec(f))) return jaNein(t, geht(m[2], m[1]));
    if ((m = /^Ist (\d+) ein Vielfaches von (\d+)\?$/.exec(f))) return jaNein(t, geht(m[1], m[2]));
    if ((m = /^Welche Zahl ist ein Teiler von (\d+)\?$/.exec(f))) return einzige(t, w => geht(m[1], w));
    if ((m = /^Welche Zahl ist ein Vielfaches von (\d+)\?$/.exec(f))) return einzige(t, w => geht(w, m[1]));
    if ((m = /^Wie heißt das (\S+) Vielfache von (\d+)\?$/.exec(f))) {
      const n = ["erste", "zweite", "dritte", "vierte", "fünfte", "sechste", "siebte", "achte", "neunte"].indexOf(m[1]); // prettier-ignore
      return n > 1 && t.a == von(3000).filter(x => geht(x, m[2]))[n];
    }
    if ((m = /^(\d+) ist ein Teiler von (\d+)\. Welcher Teiler/.exec(f))) return t.a * m[1] == m[2];
    if (/^Welche Aussage stimmt/.test(f)) return einzige(t, w => AUSSAGE[w]());
    if ((m = /größte Vielfache von (\d+), das kleiner als (\d+) ist/.exec(f)))
      return t.a == von(m[2] - 1).filter(x => geht(x, m[1])).pop(); // prettier-ignore
    m = /Vielfache von (\d+) liegen zwischen (\d+) und (\d+)/.exec(f);
    return t.a == von(+m[3]).filter(x => x >= m[2] && geht(x, m[1])).length && !geht(m[2], m[1]) && !geht(m[3], m[1]); // prettier-ignore
  },
  teilermenge: t => {
    const f = glatt(t.f);
    let m;
    if (t.b) {
      const [, n, L] = /^T(\d+) = \{(.*)\}$/.exec(glatt(t.b));
      return L.replace("?", t.a) == teilerVon(n).join("; ") && L.split("?").length == 2;
    }
    if ((m = /^Tippe alle Teiler von (\d+) an/.exec(f)))
      return genau(t, d => geht(m[1], d)) && t.a.length == teilerVon(m[1]).length;
    if ((m = /^Wie viele Teiler hat (\d+)\?$/.exec(f))) return t.a == teilerVon(m[1]).length;
    if (/ungerade Anzahl/.test(f)) return einzige(t, w => teilerVon(w).length % 2 == 1);
    m = /^Ich habe die Teiler (.*) und dazu nur noch mich selbst/.exec(f);
    const passt = von(300).filter(n => teilerVon(n).slice(0, -1).join() == m[1].split(/, | und /).join());
    return passt.length == 1 && t.a == passt[0];
  },
  endziffer: teilbarkeit,
  quersumme: teilbarkeit,
  tor: t => {
    const f = glatt(t.f);
    let m;
    if ((m = /Tor mit der (\d+)\? Tippe alle an, die durch \1 teilbar sind/.exec(f)))
      return t.w.length == 6 && genau(t, n => geht(n, m[1]));
    m = /die durch (\d+) (teilbar sind, aber nicht|und) durch (\d+)( teilbar sind)?\.$/.exec(f);
    return t.w.length == 6 && genau(t, n => geht(n, m[1]) && geht(n, m[3]) == (m[2] == "und"));
  },
  detektiv: t => {
    const f = glatt(t.f);
    if (!/behauptet/.test(f)) return teilbarkeit(t);
    const s = /„(.*)“ Welche Zahl zeigt/.exec(f)[1];
    const m = /^Ist eine Zahl durch (\d+)(?: und durch (\d+))? teilbar, dann auch durch (\d+)\.$/.exec(s);
    const [wenn, dann] = m
      ? [n => geht(n, m[1]) && (!m[2] || geht(n, m[2])), n => geht(n, m[3])]
      : {
          "Ist die Quersumme gerade, dann ist auch die Zahl gerade.": [n => geht(querVon(n), 2), n => geht(n, 2)],
          "Endet eine Zahl auf 3, dann ist sie durch 3 teilbar.": [n => /3$/.test(n), n => geht(n, 3)],
        }[s]; // prettier-ignore
    return einzige(t, w => wenn(w) && !dann(w));
  },
  prim: t => {
    const f = glatt(t.f);
    let m;
    if (/^Welche Zahl ist eine Primzahl/.test(f)) return einzige(t, w => SIEB[w]);
    if (/Welche ist keine/.test(f)) return einzige(t, w => !SIEB[w]);
    if ((m = /^(\d+) ist keine Primzahl.*kleinste Teiler/.exec(f)))
      return !SIEB[m[1]] && t.a == teilerVon(m[1])[1];
    if ((m = /^Ist (\d+) eine Primzahl/.exec(f))) return jaNein(t, SIEB[m[1]]);
    if ((m = /nächste Primzahl nach (\d+)/.exec(f))) return t.a == SIEB.indexOf(true, +m[1] + 1);
    if ((m = /Primzahlen liegen zwischen (\d+) und (\d+)/.exec(f)))
      return t.a == SIEB.slice(+m[1] + 1, +m[2]).filter(Boolean).length;
    m = /ergeben zusammen (\d+)/.exec(f);
    for (let p = 2; ; p++) if (SIEB[p] && SIEB[m[1] - p]) return t.a == m[1] - p && p <= t.a;
  },
  primfaktoren: t => {
    const f = glatt(t.f);
    let m;
    const faktoren = s => s.split(" · ").map(x => potenz(x.includes("^") ? x : x + "^1"));
    const produkt = s => faktoren(s).reduce((a, b) => a * b);
    if (t.art == "primsteine") {
      let [n, k] = [t.a, 0];
      for (const p of t.kette) for (; geht(n, p); n /= p) k++;
      return n == 1 && k < 9 && k > 1 && t.kette.every(p => SIEB[p]) && f == `Zerleg ${t.a} in Primzahlen.`;
    }
    if (t.art == "zahlen") {
      m = /: (\d+) = (.*)$/.exec(f);
      const s = t.felder.reduce((s, [, n]) => s.replace("?", n), m[2]);
      return produkt(s) == m[1] && m[2].match(/\d+(?=\^)/g).every((p, i) => SIEB[p] && t.felder[i][0] == `Exponent bei der ${p}`); // prettier-ignore
    }
    if ((m = /^Alle Rechnungen ergeben (\d+)/.exec(f)))
      return t.w.every(w => produkt(w) == m[1]) && einzige(t, w => faktoren(w).every(p => SIEB[p]));
    return t.a == produkt(/^Welche Zahl ist (.*)\?$/.exec(f)[1]);
  },
  gemeinsam: t => {
    const f = glatt(t.f);
    let m;
    if ((m = /^Welche Zahl ist ein (Teiler|Vielfaches) von (\d+) und von (\d+)\?$/.exec(f)))
      return einzige(t, w => [m[2], m[3]].every(n => (m[1] == "Teiler" ? geht(n, w) : geht(w, n))));
    if ((m = /gemeinsamen Teiler von (\d+) und (\d+) an/.exec(f)))
      return genau(t, d => geht(m[1], d) && geht(m[2], d)) && t.a.length == teilerVon(m[1]).filter(d => geht(m[2], d)).length; // prettier-ignore
    if (
      (m = /^(\d+) und (\d+) haben als gemeinsames Vielfaches zuerst die (\d+)\. Wie heißt das (\S+) /.exec(
        f,
      ))
    ) {
      const V = von(2000).filter(n => geht(n, m[1]) && geht(n, m[2]));
      return V[0] == m[3] && t.a == V[["erste", "zweite", "dritte", "vierte"].indexOf(m[4])];
    }
    let P;
    if ((m = /durch (\d+) und durch (\d+) teilbar und liege zwischen (\d+) und (\d+)/.exec(f)))
      P = von(+m[4] - 1).filter(n => n > m[3] && geht(n, m[1]) && geht(n, m[2]));
    else {
      m = /^Ich teile (\d+) und (\d+) ohne Rest und bin größer als (\d+)/.exec(f);
      P = von(+m[1]).filter(d => d > m[3] && geht(m[1], d) && geht(m[2], d));
    }
    return P.length == 1 && t.a == P[0];
  },
  "ggt-kgv": t => {
    const s = /((?:ggT|kgV)\(.*?\))\?$/.exec(glatt(t.f))[1];
    if (t.b) {
      // Steht die Lösung auch wirklich in beiden Mengen?
      const M = [...glatt(t.b).matchAll(/([TV])(\d+) = \{(.*?)\}/g)];
      const N = BEIDE(s)[2].split("; ");
      if (M.length != 2 || M.some((m, i) => m[2] != N[i] || m[1] != (/^g/.test(s) ? "T" : "V"))) return false;
      if (!M.every(m => m[3].split("; ").includes(String(t.a)))) return false;
      if (M.some(m => m[3].split("; ").some(x => x != "…" && (m[1] == "T" ? !geht(m[2], x) : !geht(x, m[2]))))) return false; // prettier-ignore
    }
    return t.a == ggtKgv(s);
  },
  "ggt-prim": t => {
    const s = /((?:ggT|kgV)\(.*?\))\?$/.exec(glatt(t.f))[1];
    const N = BEIDE(s)[2].split("; ").map(Number);
    if (t.b) {
      const Z = [...t.b.matchAll(/<p[^>]*>(.*?)<\/p>/g)].map(m => m[1]);
      const gut = Z.every((z, i) => {
        const P = /primstein/.test(z) ? [...z.matchAll(/class="ma-primstein p\d+">(\d+)</g)].map(m => +m[1]) : glatt(z).split(" = ")[1].split(" · ").map(x => potenz(x.includes("^") ? x : x + "^1")); // prettier-ignore
        return P.reduce((a, b) => a * b) == N[i] && glatt(z).startsWith(String(N[i]));
      });
      if (!gut || Z.length != 2) return false;
    }
    return t.a == ggtKgv(s);
  },
  "ggt-sach": t => {
    const f = glatt(t.f);
    const N = (f.match(/\d+/g) || []).map(Number);
    if (/dafür aus/.test(f)) {
      const [was, , [a, b]] = treffen(f.replace(/ Was rechnest du dafür aus\?/, ""));
      return t.w.map(glatt)[t.a] == `${was}(${a}; ${b})`;
    }
    if (/Fliesen/.test(f)) {
      // Immer kleinere Fliesen probieren, bis eine in beide Richtungen aufgeht
      let s = Math.min(...N);
      while (!geht(N[0], s) || !geht(N[1], s)) s--;
      return t.a == (N[0] / s) * (N[1] / s);
    }
    if (/Zahnrad/.test(f)) {
      let n = 1;
      while (!geht(n * N[0], N[1])) n++;
      return t.a == n && N[0] < N[1];
    }
    if (/Bus/.test(f)) {
      const [st, mi, a, b] = N;
      let m = 1;
      while (!geht(m, a) || !geht(m, b)) m++;
      const uhr = x => `${Math.floor(x / 60)}:${String(x % 60).padStart(2, "0")} Uhr`;
      return t.w[t.a] == uhr(st * 60 + mi + m);
    }
    return t.a == treffen(f)[1];
  },
  "baum-lesen": t => {
    const f = glatt(t.f);
    let m;
    if (
      (m =
        /beginnt mit (\d+) Ästen\. An jedem hängen (\d+) weitere, und an jedem davon noch einmal (\d+)/.exec(
          f,
        ))
    )
      return t.a == kreuzen(m.slice(1).map(n => von(+n))).length;
    if ((m = /hat (\d+) Enden\. Es beginnt mit (\d+) Ästen/.exec(f))) return t.a * m[2] == m[1];
    const { oben, K, wege } = baumAus(t.b);
    if (/noch nicht fertig/.test(f)) {
      const voll = Math.max(...oben.map(k => k.k.length));
      return t.a == oben.reduce((s, k) => s + voll - k.k.length, 0) && t.a > 0;
    }
    if (new Set(wege.map(w => w.length)).size != 1) return false;
    if (/Fragezeichen/.test(f)) {
      // Jeder Buchstabe genau einmal in jedem Weg, und kein Weg doppelt: Das geht nur mit einem Buchstaben
      const W = wege.map(w => w.map(k => k.t));
      const passt = x => {
        const V = W.map(w => w.map(y => (y == "?" ? x : y)));
        return V.every(w => new Set(w).size == w.length) && new Set(V.map(String)).size == V.length;
      };
      return K.filter(k => k.t == "?").length == 1 && einzige(t, passt);
    }
    if (/roten Weg/.test(f)) {
      const R = wege.filter(w => w.every(k => k.rot));
      if (R.length != 1 || K.filter(k => k.rot).length != R[0].length) return false;
      const L = R[0].map(k => k.t);
      return t.w ? einzige(t, w => w == L.join(" und ")) : t.a == +L.join("");
    }
    if ((m = /gibt es mit (\S+)\?/.exec(f))) return t.a == wege.filter(w => w[0].t == m[1]).length;
    return t.a == wege.length;
  },
  "alle-finden": t => {
    const f = glatt(t.f);
    const da = t.b ? [...t.b.matchAll(/<li>(.*?)<\/li>/g)].map(m => glatt(m[1])) : [];
    if (t.w) {
      const P = da.map(x => x.split(" und "));
      const alle = kreuzen([0, 1].map(i => [...new Set(P.map(p => p[i]))])).map(w => w.join(" und "));
      const fehlt = alle.filter(x => !da.includes(x));
      return fehlt.length == 1 && new Set(da).size == da.length && einzige(t, w => w == fehlt[0]);
    }
    const D = /aus den Ziffern ([\d, und]+?)(?: auf| bilden)/.exec(f)[1].split(/, | und /);
    const n = /zweistellig/.test(f) ? 2 : 3;
    const oft = /auch doppelt|mehrmals/.test(f);
    const alle = [];
    for (let x = 10 ** (n - 1); x < 10 ** n; x++) {
      const Q = [...String(x)];
      if (Q.every(q => D.includes(q)) && (oft || new Set(Q).size == n)) alle.push(x);
    }
    if (t.b) {
      const fehlt = alle.filter(x => !da.includes(String(x)));
      return fehlt.length == 1 && t.a == fehlt[0] && da.length == alle.length - 1;
    }
    const g = /größer als (\d+)/.exec(f);
    return t.a == alle.filter(x => (!/gerade/.test(f) || x % 2 == 0) && (!g || x > g[1])).length;
  },
  zaehlprinzip: t => {
    const f = glatt(t.f);
    let m;
    if (
      (m = /Ein Schloss hat (\d) Ringe mit den Ziffern 0 bis 9\. Ham Ster weiß nur noch: (.*?)\. Wie/.exec(f))
    ) {
      const vorn = /Vorn steht eine (\d)/.exec(m[2])?.[1];
      const hinten = /hinten eine (\d)/.exec(m[2])?.[1];
      const gerade = /Hinten steht eine gerade Ziffer/.test(m[2]);
      if (!vorn && !gerade) return false;
      let n = 0;
      for (let x = 0; x < 10 ** m[1]; x++) {
        const c = String(x).padStart(m[1], "0");
        n += (!vorn || c[0] == vorn) && (!hinten || c.at(-1) == hinten) && (!gerade || x % 2 == 0);
      }
      return t.a == n;
    }
    if ((m = /Wie viele (drei|vier)stellige Zahlen (.*)\?/.exec(f))) {
      const gut = {
        "bestehen nur aus ungeraden Ziffern": s => [...s].every(c => c % 2),
        "bestehen nur aus geraden Ziffern": s => [...s].every(c => c % 2 == 0),
        "haben lauter verschiedene Ziffern": s => new Set(s).size == s.length,
      }[m[2]];
      const u = m[1] == "drei" ? 100 : 1000;
      let n = 0;
      for (let x = u; x < 10 * u; x++) n += gut(String(x));
      return t.a == n;
    }
    if ((m = new RegExp(`Auf jedem Ring stehen (\\d+) Ziffern.*mehr als ${Z} Einstellungen`).exec(f)))
      return hoch(+m[1], t.a) > zahl(m[2]) && hoch(+m[1], t.a - 1) <= zahl(m[2]);
    if ((m = /^(\d) Kinder setzen sich.*Mia sitzt immer ganz links/.exec(f)))
      return t.a == folge(von(+m[1]), +m[1]).filter(w => w[0] == 1).length;
    return t.a == erzaehlt(f)[0];
  },
  "rechnung-finden": t => {
    const f = glatt(t.f);
    const m = /passt die Rechnung (.*)\?$/.exec(f);
    if (m) return einzige(t, w => erzaehlt(w)[1] == m[1]);
    const [n, r] = erzaehlt(f);
    return einzige(t, w => rechne(w) == n) && t.w[t.a] == r;
  },
  potenz: t => {
    const f = glatt(t.f);
    let m;
    if (t.links) return t.a == vergleich(potenz(glatt(t.links)), potenz(glatt(t.rechts)));
    if ((m = /^Schreib als Potenz: (.*)$/.exec(f))) {
      const F = m[1].split(" · ");
      return F.every(x => x == F[0]) && t.a == `${F[0]}^${F.length}`;
    }
    if ((m = /hinter (\d+)\^(\d+)\?/.exec(f)))
      return einzige(t, w => w.split(" · ").length == m[2] && w.split(" · ").every(x => x == m[1]));
    if ((m = new RegExp(`Wie heißt die ${Z} in der Rechnung (\\d+)\\^(\\d+) = ${Z}\\?`).exec(f))) {
      const [n, a, e, p] = m.slice(1).map(zahl);
      const T = { Basis: a, Exponent: e, Potenzwert: p };
      return hoch(a, e) == p && einzige(t, w => T[w] == n);
    }
    return t.a == rechne(/^Berechne (.*)\.$/.exec(f)[1]);
  },
  "potenz-suche": t => {
    const f = glatt(t.f);
    if (t.danach) {
      // Genau eine Zahl passt an die leere Stelle
      const e = zahl(t.danach.replace("= ", ""));
      const passt = [];
      for (let x = 1; x < 60; x++) if ((t.basis ? hoch(t.basis, x) : hoch(x, t.exponent)) == e) passt.push(x);
      return passt.length == 1 && t.a == (t.basis ? `${t.basis}^${passt[0]}` : `${passt[0]}^${t.exponent}`);
    }
    const e = zahl(new RegExp(Z).exec(f)[0]);
    if (t.felder) return t.felder.every(([w, n]) => n > 1 && hoch(zahl(w.replace(" hoch", "")), n) == e);
    return (
      t.gleich &&
      potenz(t.a) == e &&
      t.a.split("^")[1] > 1 &&
      glatt(t.l)
        .split(" oder ")
        .every(x => potenz(x.split(" = ")[0]) == e)
    );
  },
  quadrat: t => {
    const f = glatt(t.f);
    const m = new RegExp(`damit ${Z} herauskommt`).exec(f);
    return m ? t.a * t.a == zahl(m[1]) : t.a == rechne(/^Berechne (.*)\.$/.exec(f)[1]);
  },
  "quadrat-suche": t => {
    const f = glatt(t.f);
    const Q = new Set(Array.from({ length: 40 }, (_, i) => (i + 1) * (i + 1)));
    if (t.art == "mehrfach")
      return t.w.every((w, i) => Q.has(zahl(w)) == t.a.includes(i)) && t.a.length > 1 && t.a.length < 6;
    if (t.felder) {
      const n = zahl(/liegt (\S+)\?/.exec(f)[1]);
      const unten = Math.max(...[...Q].filter(q => q < n));
      const oben = Math.min(...[...Q].filter(q => q > n));
      return !Q.has(n) && t.felder[0][1] == unten && t.felder[1][1] == oben;
    }
    if (/fehlt/.test(f)) {
      const [l, r] = f.replace("Welche Zahl fehlt? ", "").replace("?", t.a).split(" = ");
      return rechne(l) == rechne(r) && t.a > 0;
    }
    return t.a == rechne(/^Berechne (.*)\.$/.exec(f)[1]) && t.a > 0;
  },
  zehnerpotenz: t => {
    const f = glatt(t.f);
    const wort = w => gelesen(w.replace(/^hundert/, "einhundert"));
    let m;
    if ((m = /^Schreib (10\^\d+) ohne/.exec(f))) return t.a == potenz(m[1]);
    if ((m = /^Wie heißt (10\^\d+) in Worten/.exec(f))) return einzige(t, w => wort(w) == potenz(m[1]));
    if ((m = /^Wie oft passt (10\^\d+) in (10\^\d+)\?/.exec(f))) return t.a == potenz(m[2]) / potenz(m[1]);
    if ((m = /^Schreib (.*) als Zehnerpotenz\.$/.exec(f))) return potenz(t.a) == wort(m[1]);
    m = /^Schreib (?:das Ergebnis )?als Zehnerpotenz: (.*)$/.exec(f);
    return t.basis == 10 && potenz(t.a) == rechne(m[1]);
  },
  "kurz-zehn": t => {
    const f = glatt(t.f);
    if (t.links) return t.a == vergleich(rechne(glatt(t.links)), rechne(glatt(t.rechts)));
    if (t.davor) {
      const [l, r] = glatt(t.davor).replace(" ·", "").split(" = ").map(zahl);
      return t.basis == 10 && l == r * potenz(t.a);
    }
    return t.a == rechne(/^(?:Berechne|Schreib ohne Exponent:) (.*?)\.?$/.exec(f)[1]);
  },
  wachstum: t => {
    const f = glatt(t.f);
    let m;
    if (t.b) {
      const W = werteZeile(t.b);
      t.felder.forEach(([w, n]) => (W[+w.replace("Tag ", "")] = n));
      return W.length == 5 && artDerReihe(W)?.[0] == "·";
    }
    if ((m = /Jeder schreibt an (\d+) andere.* in der (\d+)\. Runde an\?/.exec(f)))
      return t.a == `${m[1]}^${m[2]}`;
    const k = OFT[/(doppelt|dreimal|viermal|zehnmal) so viele/.exec(f)[1]];
    let n = +/\d+/.exec(f)[0];
    if ((m = new RegExp(`mehr als ${Z}\\?`).exec(f))) {
      let tage = 0;
      for (; n <= zahl(m[1]); tage++) n *= k;
      return t.a == tage && tage > 2;
    }
    for (let i = 0; i < /nach (\d+) (?:Tagen|Stunden|Minuten)\?/.exec(f)[1]; i++) n *= k;
    return t.a == n;
  },
  "wachsen-art": t => {
    const f = glatt(t.f);
    if (t.b) {
      const W = werteZeile(t.b);
      const [art, d] = artDerReihe(W);
      if (t.w) return einzige(t, w => w == `immer ${art} ${d}`);
      let n = W[0];
      for (let i = 0; i < /Tag (\d+)\?/.exec(f)[1]; i++) n = art == "+" ? n + d : n * d;
      return t.a == n;
    }
    const A = +/Angebot A: jeden Tag (\d+) €/.exec(f)[1];
    const k = OFT[/Angebot B: am 1\. Tag 1 €, danach jeden Tag (\S+) so viel/.exec(f)[1]];
    const B = [0, 1];
    while (B.length < 20) B.push(B.at(-1) * k);
    const m = /Was bringt am (\d+)\. Tag mehr/.exec(f);
    if (m) return A != B[m[1]] && t.w[t.a] == `Angebot ${A > B[m[1]] ? "A" : "B"}`;
    return t.a == B.findIndex(b => b > A);
  },
  "potenz-strich": t => {
    const s = /^Berechne (.*)\.$/.exec(glatt(t.f))[1];
    // Jede Zeile der Lösung: natürliche Zahlen, kein Zwischenergebnis unter null
    return (
      t.a == rechne(s) &&
      /\^/.test(s) &&
      Number.isInteger(t.a) &&
      !/[-.,]/.test(glatt(t.l).replace(/ − /g, ""))
    );
  },
  "fachwort-mal": t => {
    const f = glatt(t.f);
    const m = /Wie heißt die (\d+) in der Rechnung (\d+) ([·:]) (\d+) = (\d+)\?/.exec(f);
    if (!m) return nachText(FACHMAL, f) == t.a && t.a > 0;
    const i = [m[2], m[4], m[5]].indexOf(m[1]);
    const soll = (m[3] == "·" ? ["1. Faktor", "2. Faktor", "Produktwert"] : ["Dividend", "Divisor", "Quotientenwert"])[i]; // prettier-ignore
    return new Set([m[2], m[4], m[5]]).size == 3 && t.w[t.a] == soll && rechne(`${m[2]}${m[3]}${m[4]}`) == m[5]; // prettier-ignore
  },
  "umkehr-mal": t => {
    if (t.art == "mauer") return malmauer(t) && t.offen.length > 1;
    const f = glatt(t.f);
    const m =
      /multipliziere ich sie mit (\d+), danach (addiere|subtrahiere) ich (\d+)\. Jetzt habe ich (\d+)/.exec(
        f,
      );
    if (m) return t.a * m[1] + (m[2] == "addiere" ? 1 : -1) * m[3] == m[4] && t.a > 0;
    const [l, r] = kaestchen(f.split("Kästchen? ")[1], t.a).split(" = ");
    return rechne(l) == rechne(r) && t.a > 0;
  },
  null: t => {
    const f = glatt(t.f);
    let m = /^Wie viel ist (.*)\?$/.exec(f);
    if (m) {
      const e = rechne(m[1]);
      return t.w[t.a] == (Number.isFinite(e) ? String(e) : "geht nicht");
    }
    if (/geht nicht/.test(f)) return einzige(t, w => !Number.isFinite(rechne(w)));
    m = /^Berechne (.*)\.$/.exec(f);
    if (m) return rechne(m[1]) == t.a;
    if (/^Das Produkt/.test(f)) return /^Mindestens eine/.test(t.w[t.a]);
    const s = f.split("Kästchen? ")[1];
    let n = 0;
    for (let i = 0; i <= 500; i++) {
      const [l, r] = kaestchen(s, i).split(" = ").map(rechne);
      if (Number.isFinite(l) && l == r) n++;
    }
    return t.w[t.a] == (n == 0 ? "keine" : n == 1 ? "genau eine" : n == 501 ? "alle" : "?");
  },
  stufen: t => {
    const f = glatt(t.f);
    const m = /^Berechne (.*)\.$/.exec(f);
    if (m) return rechne(m[1]) == t.a && Number.isInteger(t.a);
    const [l, r] = kaestchen(f.split("Kästchen? ")[1], t.a).split(" = ");
    return rechne(l) == rechne(r) && Number.isInteger(t.a);
  },
  "schrift-mal": t => rechne(/^Berechne (.*)\.$/.exec(glatt(t.f))[1]) == t.a && t.z[0] * t.z[1] == t.a,
  "mal-pruefen": t => {
    const f = glatt(t.f);
    let m = /Welches Ergebnis stimmt\? (.*)$/.exec(f);
    if (m) return einzige(t, w => zahl(w) == rechne(m[1]));
    if (/falsch gemacht/.test(f)) return fehlerart(t.b) == t.w[t.a];
    m = /Zeilen heißen (\d+) und (\d+)\./.exec(f);
    if (m) {
      const a = +ausKaestchen(t.b).get(1).map(x => x[1]).join("").split("·")[0]; // prettier-ignore
      let n = 0;
      for (let b = 10; b < 100; b++) n += a * Math.floor(b / 10) == m[1] && a * (b % 10) == m[2];
      return n == 1 && a * Math.floor(t.a / 10) == m[1] && a * (t.a % 10) == m[2];
    }
    const s = /Ziffer fehlt\? (.*)$/.exec(f)[1];
    const L = Array.from({ length: 10 }, (_, i) => kaestchen(s, i).split(" = ").map(rechne));
    return L.every(([l, r], i) => (l == r) == (i == t.a));
  },
  "schrift-geteilt": t => geteilt(t),
  "geteilt-null": t => geteilt(t) && (/0/.test(t.a) || t.z[0] % t.z[1] > 0),
  "teil-pruefen": t => {
    const f = glatt(t.f);
    let m = new RegExp(`Ergebnis von ${Z} : ${Z}\\?`).exec(f);
    if (m)
      return (
        t.w[t.a] == ["", "eine", "zwei", "drei", "vier"][String(teilrest(zahl(m[1]), zahl(m[2]))[0]).length]
      );
    m = /Ergebnis stimmt\? (.*)$/.exec(f);
    if (m) return einzige(t, w => zahl(w) == rechne(m[1]));
    m = /Teilen durch (\d+) kommt (\d+) heraus, und (\d+) bleib/.exec(f);
    if (m) return teilrest(t.a, +m[1]).join() == `${m[2]},${m[3]}`;
    m = /durch (\d+) höchstens/.exec(f);
    if (m) return t.a == m[1] - 1;
    m = new RegExp(`rechnet: ${Z} : ${Z} = ${Z} Rest ${Z}\\.`).exec(f);
    const [a, d, q, r] = m.slice(1).map(zahl);
    return teilrest(a, d)[1] == t.a && q * d + r == a && r >= d;
  },
  rest: t => {
    const f = glatt(t.f);
    const m = /^Heute ist (\S+)\. Welcher Wochentag ist in (\d+) Tagen/.exec(f);
    if (m) return t.w[t.a] == TAGE[(TAGE.indexOf(m[1]) + +m[2]) % 7] && new Set(t.w).size == 4;
    const [x, y] = f.match(/\d+/g).map(Number);
    const [a, d] = [Math.max(x, y), Math.min(x, y)];
    const [q, r] = teilrest(a, d);
    const soll = /brauchen sie|braucht Deka|muss er kaufen/.test(f) ? q + 1 : /ganz voll|reicht das|Stücke bekommt/.test(f) ? q : /übrig\?|letzte, nicht volle/.test(f) ? r : NaN; // prettier-ignore
    return r > 0 && f.match(/\d+/g).length == 2 && soll == t.a;
  },
  "punkt-strich": t => {
    const s = /Berechne (.*)\.$/.exec(glatt(t.f))[1];
    const e = rechne(s);
    return e == t.a && e > 0 && Number.isInteger(e) && (!t.x.length || t.x[0][0] != e) && (/[([]/.test(s) || vonlinks(s) == e || !Number.isInteger(vonlinks(s)) || vonlinks(s) <= 0 || t.x[0][0] == vonlinks(s)); // prettier-ignore
  },
  "klammer-punkt": t => {
    if (t.art != "klammer") {
      const s = /Rechenbaum zu ([^"]*)"/.exec(t.b)[1];
      return s == t.w[t.a] && new Set(t.w.map(rechne)).size == t.w.length;
    }
    const n = (t.d.split(" ").length + 1) / 2;
    const gut = [];
    for (let i = 0; i < n; i++)
      for (let j = i + 1; j < n; j++) {
        if (!i && j == n - 1) continue;
        const T = t.d.split(" ");
        T[2 * i] = "(" + T[2 * i];
        T[2 * j] += ")";
        if (rechne(T.join(" ")) == t.a) gut.push([i, j]);
      }
    return gut.length == 1 && gut[0].join() == t.k.join() && rechne(t.d) != t.a && t.a > 0;
  },
  "freunde-mal": t => {
    const f = glatt(t.f);
    let m = /Du willst (.*) im Kopf/.exec(f);
    if (m) {
      const L = t.w.map(w => w.split(" und ").reduce((s, n) => s * n, 1));
      const rund = n => /^10+$/.test(n);
      return L.every((n, i) => rund(n) == (i == t.a)) && m[1].split(" · ").length == 3;
    }
    m = /^(.*) = (.*?) ?Welches Gesetz/.exec(f);
    if (!m) return rechne(/Kopf: (.*)$/.exec(f)[1]) == t.a;
    const gleich = rechne(m[1]) == rechne(m[2]);
    const folge = s => s.match(/\d+/g).join();
    return gleich == t.a < 2 && (t.a == 2 || (folge(m[1]) == folge(m[2])) == (t.a == 1));
  },
  verteilen: t => {
    const f = glatt(t.f);
    let m = /denselben Wert wie (.*)\?$/.exec(f);
    if (m) return einzige(t, w => rechne(w) == rechne(m[1]));
    m = /Kästchen\? (.*)$/.exec(f);
    if (!m) return rechne(/Kopf: (.*)$/.exec(f)[1]) == t.a && Number.isInteger(t.a);
    const [l, r] = kaestchen(m[1], t.a).split(" = ");
    return rechne(l) == rechne(r);
  },
  malkreuz: t => {
    const m = /^Berechne (\d+) · (\d+) mit/.exec(glatt(t.f));
    const s = L => L.reduce((a, b) => a + b);
    const ok = s(t.kx) * s(t.ky) == t.a && [...t.kx, ...t.ky].every(Boolean) && t.kx[0] % 10 == 0;
    if (m) return ok && m[1] == s(t.kx) && m[2] == s(t.ky) && !t.offen.some(o => /^0|0$/.test(o));
    if (Math.random() > 0.02) return ok;
    // Gibt es genau eine Möglichkeit für die Zahlen am Rand? Alle zweistelligen ausprobieren
    const da = (r, c) => !t.offen.includes(`${r},${c}`);
    const [X, Y] = [t.kx, t.ky];
    const P = (r, c) => (da(r, c) ? [r ? Y[r - 1] : X[c - 1]] : Array.from({ length: 99 }, (_, i) => i + 1));
    let n = 0;
    for (const a of P(0, 1))
      for (const b of P(0, 2))
        for (const c of P(1, 0))
          for (const d of P(2, 0))
            n += [[1, 1, a * c, X[0] * Y[0]], [1, 2, b * c, X[1] * Y[0]], [2, 1, a * d, X[0] * Y[1]], [2, 2, b * d, X[1] * Y[1]]].every(([r, k, u, v]) => !da(r, k) || u == v); // prettier-ignore
    return ok && n == 1;
  },
  "text-punkt": t => {
    const f = glatt(t.f);
    const satz = s => nachText(SATZ, s);
    if (/^Welcher Text/.test(f)) {
      const soll = rechne(/passt zu (.*)\?$/.exec(f)[1]);
      return einzige(t, w => satz(w) == soll);
    }
    const e = satz(f);
    return t.w ? einzige(t, w => rechne(w) == e) : e == t.a && e > 0 && Number.isInteger(e);
  },
  "sach-punkt": t => {
    const f = glatt(t.f);
    const m = /„Plusminus“ ist (\d+) m lang, die große Fähre (\S+) so lang/.exec(f);
    const e = m ? m[1] * MAL[m[2]] : nachText(SACHMAL, f);
    return e == t.a && e > 0 && Number.isInteger(e);
  },
  fachwort: t => {
    const f = glatt(t.f);
    const m = /Wie heißt die (\d+) in der Rechnung (\d+) ([+−]) (\d+) = (\d+)\?/.exec(f);
    if (!m) return nachText(FACH, f) == t.a && t.a > 0;
    const i = [m[2], m[4], m[5]].indexOf(m[1]);
    const soll = (m[3] == "+" ? ["1. Summand", "2. Summand", "Summenwert"] : ["Minuend", "Subtrahend", "Differenzwert"])[i]; // prettier-ignore
    return new Set([m[2], m[4], m[5]]).size == 3 && t.w[t.a] == soll;
  },
  umkehr: t => {
    if (t.art == "mauer") return mauerEindeutig(t) && t.offen.length > 1;
    const f = glatt(t.f);
    const m = /Zuerst addiere ich (\d+), danach subtrahiere ich (\d+)\. Jetzt habe ich (\d+)/.exec(f);
    if (m) return t.a + +m[1] - m[2] == m[3] && t.a > 0;
    const [l, r] = f.split("Kästchen? ")[1].replace("?", t.a).split(" = ");
    return rechne(l) == rechne(r) && t.a > 0;
  },
  "schrift-plus": t =>
    schriftlich(t) && glatt(t.f) == `Berechne ${t.z.map(n => glatt(MZ.de(n))).join(" + ")}.`,
  "schrift-minus": t =>
    schriftlich(t) && glatt(t.f) == `Berechne ${t.z.map(n => glatt(MZ.de(n))).join(" − ")}.`,
  neben: schriftlich,
  ziffern: t => ausrechnen(t.z, t.op) == t.a && new Set(t.offen).size == t.offen.length && (Math.random() > 0.05 || loesungen(t) == 1), // prettier-ignore
  kartenrechnen: t => {
    const D = [...glatt(t.b)].map(Number);
    const f = glatt(t.f);
    const P = umordnen(D);
    if (/zwei zweistellige/.test(f)) {
      const L = P.map(p => [p[0] * 10 + p[1], p[2] * 10 + p[3]]);
      return t.a == (/mindestens/.test(f) ? Math.min(...L.map(([a, b]) => Math.abs(a - b))) : Math.max(...L.map(([a, b]) => a + b))); // prettier-ignore
    }
    const L = P.filter(p => p[0]).map(p => +p.join(""));
    const [g, k] = [Math.max(...L), Math.min(...L)];
    return new Set(D).size == D.length && t.a == (/ihre Summe/.test(f) ? g + k : g - k);
  },
  klammern: t => {
    const s = /Berechne (.*)\.$/.exec(glatt(t.f))[1];
    const flach = rechne(s.replace(/[()[\]]/g, ""));
    return rechne(s) == t.a && t.a > 0 && (flach == t.a ? !t.x.length : t.x[0][0] == flach);
  },
  "klammer-setzen": t => {
    if (t.art != "klammer") {
      const s = /Rechenbaum zu ([^"]*)"/.exec(t.b)[1];
      return s == t.w[t.a] && new Set(t.w.map(rechne)).size == t.w.length;
    }
    const T = t.d.split(" ");
    T[2 * t.k[0]] = "(" + T[2 * t.k[0]];
    T[2 * t.k[1]] += ")";
    return rechne(T.join(" ")) == t.a && rechne(t.d) != t.a && t.a > 0;
  },
  freunde: t => {
    const f = glatt(t.f);
    let m = /Du willst (.*) im Kopf/.exec(f);
    if (m) {
      const L = t.w.map(w => w.split(" und ").reduce((s, n) => s + +n, 0));
      return L[t.a] == 100 && L.every((n, i) => i == t.a || n % 10) && m[1].split(" + ").length == 3;
    }
    m = /^(.*) = (.*?) ?Welches Gesetz/.exec(f);
    if (!m) return rechne(/Kopf: (.*)$/.exec(f)[1]) == t.a;
    const gleich = rechne(m[1]) == rechne(m[2]);
    const folge = s => s.match(/\d+/g).join();
    return gleich == t.a < 2 && (t.a == 2 || (folge(m[1]) == folge(m[2])) == (t.a == 1));
  },
  "fast-rund": t => {
    const f = glatt(t.f);
    const m = /(?:rechnest du|Wert wie) ([\d +−]+?)(?: geschickt|, geht)/.exec(f);
    return m ? einzige(t, w => rechne(w) == rechne(m[1])) : rechne(/Kopf: (.*)$/.exec(f)[1]) == t.a;
  },
  ueberschlag: t => {
    const f = glatt(t.f);
    let m = /am besten zu (\d+) ([+−]) (\d+)\?/.exec(f);
    if (m) return einzige(t, w => w == `${rund(+m[1], 100)} ${m[2]} ${rund(+m[3], 100)}`);
    m = /auf (Hunderter|Tausender) und überschlage: (.*)$/.exec(f);
    if (m) return m[2].split(" + ").reduce((s, n) => s + rund(zahl(n), WERT[m[1]]), 0) == t.a;
    m = /ungefähr (\d+)\?/.exec(f);
    return (
      Math.abs(rechne(t.w[t.a]) - m[1]) < 25 &&
      t.w.every((w, i) => i == t.a || Math.abs(rechne(w) - m[1]) > 150)
    );
  },
  kannsein: t => {
    const m = new RegExp(`Kann ${Z} ([+−]) ${Z} = ${Z} stimmen`).exec(glatt(t.f));
    const [a, b, e] = [m[1], m[3], m[4]].map(zahl);
    const r = ausrechnen([a, b], m[2]);
    const w = 10 ** (String(Math.min(a, b)).length - 1);
    const u = ausrechnen([rund(a, w), rund(b, w)], m[2]);
    const nah = Math.abs(e - u) < 0.25 * u;
    return t.a == (e == r ? 2 : nah ? 0 : 1) && (t.a == 0) == (e % 10 != r % 10) && (t.a == 1) == !nah;
  },
  sach: t => nachText(SACHTEXT, glatt(t.f)) == t.a && t.a > 0,
  "text-term": t => {
    const f = glatt(t.f);
    if (/Welcher Text/.test(f)) {
      const soll = rechne(/passt zu (.*)\?$/.exec(f)[1]);
      return einzige(t, w => satzwert(w) == soll);
    }
    return t.w ? einzige(t, w => rechne(w) == satzwert(f)) : satzwert(f) == t.a && t.a > 0;
  },
  wertaendert: t => {
    const f = glatt(t.f);
    const [p, q] = [/(?:1\. Summand|Minuend) wird (.*?)[,.]/, /(?:2\. Summand|Subtrahend) wird (.*?)\./].map(r => aenderung(r.exec(f)?.[1] || "")); // prettier-ignore
    const soll = /Summenwert\?$/.test(f) ? p + q : p - q;
    return einzige(t, w => aenderung(w) == soll) && (p || q);
  },
  "strahl-lesen": t => {
    const w = amStrahl(t.b);
    const [a, b] = [...t.b.matchAll(/y="114">([^<]*)</g)].map(m => zahl(m[1]));
    return Math.abs(w - t.a) < Math.abs(b - a) / 60;
  },
  "strahl-setzen": t =>
    zahl(fett(t.f)[0]) == t.a && t.a > t.s.von && t.a < t.s.bis && Number.isInteger((t.a - t.s.von) / t.rast),
  vergleichen: t => {
    if (t.art == "reihe")
      return (
        t.a.every((n, i) => !i || n > t.a[i - 1]) &&
        [...t.d].sort().join() == [...t.a].sort().join() &&
        new Set(t.d).size == 4
      );
    const w = s => {
      s = glatt(s);
      if (/^[\d\u202f]+$/.test(s)) return zahl(s);
      if (/ [ZTH]/.test(s))
        return s.split(" + ").reduce((n, p) => n + p.split(" ")[0] * KURZ[p.split(" ")[1]], 0);
      return gelesen(s);
    };
    const [a, b] = [w(t.links), w(t.rechts)];
    return a > 0 && b > 0 && t.a == (a < b ? "<" : a > b ? ">" : "=");
  },
  nachbarn: t => {
    const f = glatt(t.f);
    const B = fett(t.f);
    if (/Nachbarn von/.test(f)) return t.felder[0][1] == zahl(B[0]) - 1 && t.felder[1][1] == zahl(B[0]) + 1;
    if (t.felder) {
      // Die Zahl muss zum gegebenen Nachbarn passen, der zweite Nachbar liegt auf der anderen Seite
      const r = /Der Nachfolger einer/.test(f) ? 1 : -1;
      return t.felder[0][1] + r == zahl(B[0]) && t.felder[1][1] + 2 * r == zahl(B[0]);
    }
    let m;
    if ((m = /der (größten|kleinsten) (drei|vier|fünf|sechs|sieben)stelligen/.exec(f))) {
      const k = EIN[m[2]];
      const n = m[1] == "größten" ? Number("9".repeat(k)) : Number("1" + "0".repeat(k - 1));
      return t.a == (/Nachfolger der/.test(f.replace(/^Wie heißt der /, "")) ? n + 1 : n - 1);
    }
    if (/zusammen\.$/.test(f)) return t.a == zahl(B[0]) - 1 + zahl(B[0]) + 1;
    return t.a == zahl(B[0]) + (/Nachfolger vom Nachfolger/.test(f) ? 2 : -2);
  },
  dazwischen: t => {
    const f = glatt(t.f);
    const B = fett(t.f).map(zahl);
    if (/zwischen/.test(f)) {
      let n = 0;
      for (let i = B[0] + 1; i < B[1]; i++) n++;
      return n == t.a && n > 0;
    }
    if (B.length == 2) {
      let n = 0;
      for (let i = B[0]; i <= B[1]; i++) n++;
      return n == t.a;
    }
    let n = B[0];
    for (let i = 1; i < zahl(new RegExp(`^${Z} `).exec(f)[1]); i++) n++;
    return n == t.a;
  },
  mitte: t => {
    const f = glatt(t.f);
    const B = fett(t.f).map(zahl);
    if (/in der Mitte zwischen .* und \d/.test(f)) return t.a - B[0] == B[1] - t.a && t.a > B[0];
    if (/einer anderen Zahl/.test(f)) return t.a - B[0] == B[0] - B[1];
    const m = /springst (zwei|drei|vier|fünf)mal um (\d+) nach (rechts|links)/.exec(f);
    return t.a == B[0] + EIN[m[1]] * m[2] * (m[3] == "links" ? -1 : 1) && t.a > 0;
  },
  stellen: t => {
    const f = glatt(t.f);
    const B = fett(t.f);
    let m;
    if ((m = /an der (\S+)stelle/.exec(f))) return Math.floor(zahl(B[0]) / WERT[m[1]]) % 10 == t.a;
    if ((m = /Ziffer (\d) in/.exec(f))) {
      const s = String(zahl(B[0]));
      return s.split(m[1]).length == 2 && t.a == m[1] * 10 ** (s.length - 1 - s.indexOf(m[1]));
    }
    return (
      B[B.length - 1].split(" + ").reduce((n, p) => n + p.split(" ")[0] * KURZ[p.split(" ")[1]], 0) == t.a
    );
  },
  worte: t => {
    const B = fett(t.f);
    if (/Nullen/.test(t.f)) return String(gelesen(B[1])).length - 1 == t.a;
    if (t.w)
      return (
        gelesen(glatt(t.w[t.a])) == zahl(B[0]) && t.w.filter(w => gelesen(glatt(w)) == zahl(B[0])).length == 1
      );
    return gelesen(B[0]) == t.a;
  },
  veraendern: t => {
    const f = glatt(t.f);
    let m;
    if ((m = new RegExp(`Mach ${Z} um (einen|\\d) (\\S+) (größer|kleiner)`).exec(f)))
      return (
        t.a == zahl(m[1]) + (m[2] == "einen" ? 1 : +m[2]) * WERT[m[3]] * (m[4] == "größer" ? 1 : -1) &&
        t.a > 0
      );
    m = /von der (\S+)- zur (\S+)stelle/.exec(f);
    const n = +[...t.b.matchAll(/<td>(.*?)<\/td>/g)].map(x => x[1].split("<i>").length - 1).join("");
    return t.a == n - WERT[m[1]] + WERT[m[2]];
  },
  raetsel: t => {
    const f = glatt(t.f);
    let m;
    if (t.b) {
      const K = [...t.b.matchAll(/<span>(\d)</g)].map(x => x[1]);
      const alle = [];
      for (let n = 1000; n < 10000; n++)
        if ([...String(n)].sort().join() == [...K].sort().join()) alle.push(n);
      return t.a == (/kleinste/.test(f) ? Math.min(...alle) : Math.max(...alle));
    }
    const q = n =>
      String(n)
        .split("")
        .reduce((s, c) => s + Number(c), 0);
    if ((m = /Quersumme von ([\d\u202f]+)/.exec(f))) return q(zahl(m[1])) == t.a;
    if ((m = /Quersumme (\d+)\?/.exec(f))) {
      const alle = [];
      for (let n = 100; n < 1000; n++) if (q(n) == m[1]) alle.push(n);
      return t.a == (/kleinste/.test(f) ? alle[0] : alle[alle.length - 1]);
    }
    // Steckbrief: Gibt es wirklich nur eine Zahl?
    const S = f.replace(/^.*vierstellig\. /, "").split(/(?<=\.) /);
    const passt = n => {
      const [a, b, c, d] = [...String(n)].map(Number);
      return S.every(s => {
        let m;
        if ((m = /Quersumme ist (\d+)/.exec(s))) return a + b + c + d == m[1];
        if (/ungerade/.test(s)) return d % 2 == 1;
        if (/gerade/.test(s)) return d % 2 == 0;
        if (/Tausenderziffer ist doppelt/.test(s)) return a == 2 * b;
        if (/Zehnerziffer ist doppelt/.test(s)) return c == 2 * d;
        if (/Vorn und hinten/.test(s)) return a == d;
        if (/zwei gleiche/.test(s)) return b == c;
        if (/keine Hunderter/.test(s)) return b == 0;
        if ((m = /größer als ([\d\u202f]+) und kleiner als ([\d\u202f]+)/.exec(s)))
          return n > zahl(m[1]) && n < zahl(m[2]);
        if ((m = /Einerziffer ist um (\d) (größer|kleiner)/.exec(s)))
          return d - c == (m[2] == "größer" ? 1 : -1) * m[1];
        throw new Error("Hinweis unbekannt: " + s);
      });
    };
    const alle = [];
    for (let n = 1000; n < 10000; n++) if (passt(n)) alle.push(n);
    return alle.length == 1 && alle[0] == t.a;
  },
  runden: t => {
    const n = zahl(fett(t.f)[0]);
    if (t.felder) return t.felder.every(([w, a]) => a == rund(n, WERT[w.replace("auf ", "")]));
    return (
      t.a == rund(n, WERT[/auf (\S+)\.$/.exec(glatt(t.f))[1]]) && (!t.b || Math.abs(amStrahl(t.b) - n) < 1)
    );
  },
  "rund-pruefen": t => {
    const f = glatt(t.f);
    let m;
    if ((m = new RegExp(`rundet auf (\\S+): ${Z} ≈ ${Z}`).exec(f)))
      return (rund(zahl(m[2]), WERT[m[1]]) == zahl(m[3])) == (t.a == 0);
    if ((m = new RegExp(`${Z} ≈ ${Z}`).exec(f)))
      return t.w.filter((w, i) => (rund(zahl(m[1]), WERT[w]) == zahl(m[2])) != (i == t.a)).length == 0;
    m = new RegExp(`soll ${Z} auf (\\S+) runden und schreibt ${Z}\\.`).exec(f);
    const [n, w, s] = [zahl(m[1]), WERT[m[2]], zahl(m[3])];
    const unten = Math.floor(n / w) * w;
    const gilt = [
      s == unten && rund(n, w) != unten,
      s == unten + w && rund(n, w) == unten,
      s != rund(n, w) && Math.floor(s / (w / 10)) * (w / 10) == rund(n, w) && s % 10 == n % 10,
      s == rund(n, w / 10) && s != rund(n, w),
    ];
    return s != rund(n, w) && gilt.filter(Boolean).length == 1 && gilt[t.a];
  },
  "rund-rueckwaerts": t => {
    const f = glatt(t.f);
    const m = new RegExp(`auf (\\S+) gerundet(?: ist es| waren es)? ${Z}`, "i").exec(f);
    const [w, r] = [WERT[m[1]], zahl(m[2])];
    if (t.art == "mehrfach")
      return (
        t.w.every((x, i) => (rund(zahl(x), w) == r) == t.a.includes(i)) &&
        t.a.length > 1 &&
        t.a.length < t.w.length &&
        new Set(t.w).size == t.w.length
      );
    const alle = [];
    for (let n = r - w; n <= r + w; n++) if (rund(n, w) == r) alle.push(n);
    if (t.felder) return t.felder[0][1] == alle[0] && t.felder[1][1] == alle[alle.length - 1];
    if (/Wie viele verschiedene/.test(f)) return t.a == alle.length;
    return t.a == (/kleinste/.test(f) ? alle[0] : alle[alle.length - 1]);
  },
  folgen: t => {
    const f = glatt(t.f);
    const Z = f
      .replace(/^.*?(?=[…\d])/, "")
      .split(",")
      .map(s => zahl((/\d[\d\u202f]*/.exec(s) || ["NaN"])[0]));
    const gleich = L => L.every((x, i) => !i || x == L[0]);
    const diff = L => L.slice(1).map((x, i) => x - L[i]);
    const teil = L => L.slice(1).map((x, i) => x / L[i]);
    // Passt die ganze Folge zu einer Regel, die man in der Schule sucht?
    const passt = L => {
      const d = diff(L);
      const q = teil(L);
      if (gleich(d) || gleich(q) || (L.length > 4 && gleich(diff(d)))) return true;
      const [g, u] = [0, 1].map(r => d.map((x, i) => i).filter(i => i % 2 == r));
      const fest = I => gleich(I.map(i => d[i]));
      const mal = I => gleich(I.map(i => q[i]));
      return (fest(g) || mal(g)) && (fest(u) || mal(u));
    };
    if (/Wie geht es weiter/.test(f))
      return passt([...Z, ...t.felder.map(x => x[1])]) && t.felder.every(x => x[1] > 0);
    if (/stehen davor/.test(f)) return passt([...t.felder.map(x => x[1]), ...Z.filter(n => !isNaN(n))]);
    if (/verrechnet/.test(f)) {
      // Nur an der genannten Stelle lässt sich die Folge mit einer Zahl reparieren
      const gehen = Z.map((_, i) => {
        const a = i ? Z[i - 1] : 2 * Z[1] - Z[2];
        const b = i < Z.length - 1 ? Z[i + 1] : 2 * Z[i - 1] - Z[i - 2];
        const L = [...Z];
        L[i] = i && i < Z.length - 1 ? (a + b) / 2 : i ? b : a;
        return gleich(diff(L)) && L[i] != Z[i];
      });
      return gehen.filter(Boolean).length == 1 && gehen[t.a];
    }
    const n = +/ihre (\d+)\. Zahl/.exec(f)[1];
    const d = diff(Z.slice(0, 4));
    let x = Z[0];
    for (let i = 1; i < n; i++) x += d[0];
    return gleich(d) && x == t.a;
  },
  figuren: t => {
    // Hölzchen in der Zeichnung zählen: Jedes hat einen Kopf
    const B = t.b
      .split(/<text[^>]*>Bild \d<\/text>/)
      .slice(0, 3)
      .map(s => s.split(/<circle|<rect/).length - 1);
    const d = B[1] - B[0];
    const wie = n => B[0] + (n - 1) * d;
    if (B[2] - B[1] != d) return false;
    const f = glatt(t.f);
    let m;
    if ((m = /braucht Bild (\d+)/.exec(f))) return t.a == wie(+m[1]);
    if ((m = /genau (\d+)/.exec(f))) return wie(t.a) == m[1];
    m = /hat (\d+) (?:Hölzchen|Kästchen)/.exec(f);
    return wie(t.a) <= m[1] && wie(t.a + 1) > m[1];
  },
  element: t => {
    const n = zahl(glatt(t.links));
    const M = glatt(t.rechts);
    let ist;
    if (M == "ℕ") ist = n > 0;
    else if (M == "ℕ0") ist = n >= 0;
    else {
      const Z = M.replace(/[{}…]/g, "")
        .split(";")
        .map(s => s.trim())
        .filter(Boolean)
        .map(zahl);
      if (!/…/.test(M)) ist = Z.includes(n);
      else {
        const d = Z[1] - Z[0];
        const art = [
          x => Z.every((y, i) => !i || y - Z[i - 1] == d) && x >= Z[0] && (x - Z[0]) % d == 0,
          x => Z.join() == "1,4,9,16" && Math.round(Math.sqrt(x)) ** 2 == x,
          x => Z.join() == "1,2,4,8" && /^10*$/.test(x.toString(2)),
        ];
        ist = art.some(a => a(n));
      }
    }
    return t.z.length == 2 && (t.a == "∈") == ist;
  },
  mengen: t => {
    const f = glatt(t.f);
    const W = t.w.map(w => zahl(glatt(w)));
    const reihen = [...f.matchAll(/\{([^}]*)\}/g)].map(m =>
      m[1]
        .split(";")
        .map(s => zahl(s.replace("…", "")))
        .filter(Boolean),
    );
    const in_ = (Z, n) => n >= Z[0] && (n - Z[0]) % (Z[1] - Z[0]) == 0;
    let hat;
    let m;
    if (/zu beiden Mengen/.test(f)) hat = n => in_(reihen[0], n) && in_(reihen[1], n);
    else if (/zu A, aber nicht zu B/.test(f)) hat = n => in_(reihen[0], n) && !in_(reihen[1], n);
    else if (reihen.length) hat = n => in_(reihen[0], n);
    else if ((m = /kleiner als (\d+) sind/.exec(f)) && !/größer/.test(f)) hat = n => n >= 1 && n < m[1];
    else if ((m = /größer als (\d+) und kleiner als (\d+)/.exec(f))) hat = n => n > m[1] && n < m[2];
    else if ((m = /Quersumme (\d+)/.exec(f)))
      hat = n => n > 9 && n < 100 && Math.floor(n / 10) + (n % 10) == m[1];
    else {
      const d = {
        Dreier: 3,
        Vierer: 4,
        Fünfer: 5,
        Sechser: 6,
        Siebener: 7,
        Achter: 8,
        Neuner: 9,
        Zehner: 10,
      };
      const k = d[/der (\S+?)reihe/.exec(f)[1]];
      hat = n => n > 0 && n % k == 0;
    }
    return (
      W.every((n, i) => hat(n) == t.a.includes(i)) &&
      t.a.length > 1 &&
      t.a.length < W.length &&
      new Set(W).size == W.length
    );
  },
  raster: t => {
    const P = [...t.b.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)"/g)].map(m => [+m[1], +m[2]]);
    if (P.length != t.n || !(t.von <= t.a && t.a <= t.bis) || t.von < 1) return false;
    const gut = t.a / P.length > 0.75 && t.a / P.length < 1.3;
    if (!t.feld) return gut;
    const m = /<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)" fill="#ffe14d"/
      .exec(t.b)
      .slice(1)
      .map(Number);
    const im = P.filter(([x, y]) => x > m[0] && x < m[0] + m[2] && y > m[1] && y < m[1] + m[3]).length;
    const felder = Math.round((640 * 320) / (m[2] * m[3]));
    return gut && im == t.feld[1] && t.a == im * felder;
  },
  saeulen: t => {
    const f = glatt(t.f);
    const runde = (n, s) => Math.floor((n + s / 2) / s) * s;
    if (t.b) {
      // Höhe jeder Säule an der Skala ablesen
      const S = [...t.b.matchAll(/class="skala"[^>]* y="([\d.]+)">([^<]+)</g)].map(m => [
        +m[1] - 6.5,
        zahl(glatt(m[2])),
      ]);
      const px = (S[0][0] - S.at(-1)[0]) / S.at(-1)[1];
      const klein = S[1][1] / 5; // fünf kleine Schritte zwischen zwei Zahlen
      const H = [...t.b.matchAll(/<rect class="saeule[^"]*"[^>]* height="([\d.]+)"/g)].map(
        m => +m[1] / px / klein,
      );
      if (H.some(h => Math.abs(h - Math.round(h)) > 0.05)) return false;
      const W = H.map(h => Math.round(h) * klein);
      if (new Set(W).size != 4 || Math.max(...W) > S.at(-1)[1]) return false;
      const tag = /am (\S+) ungefähr/.exec(f);
      if (tag) return W[["Montag", "Dienstag", "Mittwoch", "Donnerstag"].indexOf(tag[1])] == t.a;
      const rund = /rund ([\d\u202f\u00a0]+)/.exec(f);
      if (rund) return W.filter(w => w == zahl(rund[1])).length == 1 && W[t.a] == zahl(rund[1]);
      return W[t.a] == runde(...t.probe) && W.filter(w => w == runde(...t.probe)).length == 1;
    }
    if (t.probe.length == 3) return (runde(t.probe[0], t.probe[1]) / t.probe[1]) * t.probe[2] == t.a;
    if (t.probe.length == 2) {
      const W = t.w.map(w => zahl(glatt(w)));
      return W.every((w, i) => (runde(w, t.probe[1]) == t.probe[0]) == (i != t.a));
    }
    let [a, b] = [5 * t.probe[0], 5 * t.probe[0]];
    while (runde(a - 1, t.probe[0]) == 5 * t.probe[0]) a--;
    while (runde(b + 1, t.probe[0]) == 5 * t.probe[0]) b++;
    return b - a == t.a;
  },
  ueberlegen: t => {
    if (t.w.length == 2) {
      const [a, b] = t.probe;
      return Math.max(a / b, b / a) < 1.3 == (t.a == 0);
    }
    const W = t.w.map(w => zahl(glatt(w)));
    if (t.probe.length == 3) return W[t.a] == t.probe[0] && t.probe.slice(1).every(n => n != t.probe[0]);
    const genau = t.probe[0] * t.probe[1];
    const nah = n => Math.abs(Math.log(n / genau));
    return W.every((n, i) => i == t.a || nah(n) > 1.5) && nah(W[t.a]) < 0.3;
  },
  "dual-lesen": t => {
    const f = glatt(t.f);
    const m = new RegExp(DUAL).exec(f);
    if (t.probe) {
      const n = +/Die Zahl ist (\d+)/.exec(f)[1];
      const passt = t.w.filter(w => {
        const L = glatt(w).split(" und ");
        return ausZwei(m[1].replace(/\?/g, () => L.shift())) == n;
      });
      return passt.length == 1 && passt[0] == t.w[t.a];
    }
    const zwei = new RegExp(`Aus ${DUAL} wird ${DUAL}`).exec(f);
    if (zwei) return ausZwei(zwei[2]) - ausZwei(zwei[1]) == t.a;
    return ausZwei(m[1]) == t.a && m[1][0] == "1";
  },
  "dual-schreiben": t => {
    const f = glatt(t.f);
    let m = /die (\d+) (?:als|im) Dual/.exec(f);
    if (m) return t.art == "bits" ? t.a == m[1] && t.a < 32 : ausZwei(t.a) == m[1] && t.gleich("0" + t.a);
    m = /(größte|kleinste) Dualzahl mit (\d) Stellen/.exec(f);
    if (m) return t.a.length == m[2] && ausZwei(t.a) + (m[1] == "größte" ? 1 : 0) == 2 ** (m[1] == "größte" ? m[2] : m[2] - 1); // prettier-ignore
    m = new RegExp(`doppelt so groß wie ${DUAL}`).exec(f);
    return ausZwei(t.a) == 2 * ausZwei(m[1]);
  },
  "dual-vergleich": t => {
    const f = glatt(t.f);
    if (t.art == "zeichen") {
      const [a, b] = [jede(t.links), jede(t.rechts)];
      return t.a == (a < b ? "<" : a == b ? "=" : ">");
    }
    if (t.art == "tasten") {
      const m = new RegExp(`um 1 (größer|kleiner) als ${DUAL}`).exec(f);
      return ausZwei(t.a) - ausZwei(m[2]) == (m[1] == "größer" ? 1 : -1);
    }
    const g = /größer als (\d+)/.exec(f);
    const W = t.w.map(jede);
    const soll = W.map((n, i) => ((g ? n > g[1] : n % 2 == 0) ? i : -1)).filter(i => i >= 0);
    return soll.join() == t.a.join() && soll.length > 1 && soll.length < W.length;
  },
  "roem-lesen": t => {
    const m = /Zahl ist ([IVXLCDM]+)\?/.exec(glatt(t.f));
    return ROEMISCH.test(m[1]) && ausRom(m[1]) == t.a;
  },
  "roem-schreiben": t => {
    const m = /die (\d+) mit römischen/.exec(glatt(t.f));
    return ROEMISCH.test(t.a) && ausRom(t.a) == m[1] && [...t.a].every(c => t.tasten.includes(c));
  },
  "roem-pruefen": t => {
    const f = glatt(t.f);
    const m = /schreibt man die (\d+) richtig/.exec(f);
    if (m) {
      const gut = t.w.map(glatt).filter(w => ROEMISCH.test(w) && ausRom(w) == m[1]);
      return gut.length == 1 && gut[0] == glatt(t.w[t.a]);
    }
    const [, n, s] = /schreibt die (\d+) so: ([IVXLCDM]+)/.exec(f);
    const verstoesse = REGEL.map((r, i) => (r(s) ? i : -1)).filter(i => i >= 0);
    return +n == t.probe[0] && !ROEMISCH.test(s) && verstoesse.join() == String(t.a);
  },
  systeme: t => {
    if (t.art == "zeichen") {
      const [a, b] = [jede(t.links), jede(t.rechts)];
      return t.a == (a < b ? "<" : a == b ? "=" : ">");
    }
    if (t.art == "tasten") {
      const m = /Schreibe (\S+) (als Dualzahl|mit römischen)/.exec(glatt(t.f));
      return (m[2] == "als Dualzahl" ? ausZwei(t.a) : ROEMISCH.test(t.a) && ausRom(t.a)) == jede(m[1]);
    }
    const W = t.w.map(jede);
    return (
      W.length == 4 && W.every((n, i) => (i == t.a ? n != W[(i + 1) % 4] : W.filter(x => x == n).length == 3))
    );
  },
  "rund-sinn": t => {
    const m = new RegExp(`Rund ${Z} Gäste.*auf (\\S+)\\. Gezählt wurden ${Z}`).exec(glatt(t.f));
    return !m || (rund(zahl(m[3]), WERT[m[2]]) == zahl(m[1])) == (t.a == 0);
  },
};

let fehler = 0;
const nur = process.argv.slice(2);
for (const id of Object.keys(U)) {
  if (nur.length && !nur.includes(id)) continue;
  U[id].stufen.forEach((f, s) => {
    const arten = new Set();
    const muster = new Set();
    for (let i = 0; i < N; i++) {
      const t = f();
      const bad = [];
      arten.add(t.art || (t.w ? "wahl" : "zahl"));
      muster.add(
        t.f +
          (t.links || "") +
          (t.rechts || "") +
          (t.b || "") +
          [t.z, t.m, t.d, t.kx, t.ky, t.davor, t.danach, t.art == "mehrfach" && t.w].join(),
      );
      // eine falsche Antwort, damit auch Tipps mit Zahlen darin geprüft werden
      const falsch =
        t.art == "mehrfach" ? [t.w.findIndex((_, i) => !t.a.includes(i))] : t.art == "klammer" ? t.d : 5;
      const texte = [
        t.f,
        t.h,
        t.l,
        t.g,
        t.b && t.b.replace(/<\/p>/g, " | "),
        ...(t.w || []),
        ...(t.x || []).map(x => (typeof x[1] == "function" ? x[1](falsch) : x[1])),
      ];
      if (!t.f || !t.h || !t.l) bad.push("Text fehlt");
      if (texte.some(x => x !== undefined && /undefined|NaN|null|\[object|Infinity/.test(x)))
        bad.push("kaputter Text");
      if (texte.some(x => x && /  |Millionenn| ,|\.\./.test(glatt(x).replace(/ ?…/g, ""))))
        bad.push("unschöner Text");
      if (texte.slice(1).some(x => x && !stimmen(x))) bad.push("Rechnung im Text stimmt nicht");
      if (t.w && new Set(t.w).size != t.w.length) bad.push("doppelte Auswahl");
      if (t.w && !Array.isArray(t.a) && !(t.a >= 0 && t.a < t.w.length)) bad.push("keine richtige Antwort");
      const a = t.felder ? t.felder.map(x => x[1]).join() : t.a;
      if (
        (t.x || []).some(([v]) => typeof v != "function" && v == a) &&
        !/^(stellen|runden|worte|raetsel|veraendern|strahl-lesen|figuren)$/.test(id)
      )
        bad.push("typischer Fehler ist richtig");
      let ok = false;
      try {
        ok = PRUEFE[id](t);
      } catch (e) {
        bad.push("Prüfung: " + e.message);
      }
      if (!ok) bad.push("falsch gerechnet");
      if (bad.length) {
        if (++fehler < 12)
          console.log(
            id,
            "★".repeat(s + 1),
            bad.join(", "),
            "|",
            glatt(t.f),
            "| a =",
            JSON.stringify(a),
            t.w || "",
            t.links || "",
            t.rechts || "",
          );
      }
    }
    console.log(
      `${id} ${"★".repeat(s + 1)}: ${N} geprüft, ${muster.size} verschiedene, ${[...arten].join("/")}`,
    );
  });
}
console.log(fehler ? `${fehler} Fehler` : "Alles richtig.");
process.exit(fehler ? 1 : 0);

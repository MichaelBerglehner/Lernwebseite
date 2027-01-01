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
fs.readdirSync(ORT)
  .filter(d => /^uebungen-/.test(d))
  .forEach(d => new Function("MZ", "TRAINING", "STRAHL", lies(d))(MZ, TRAINING, STRAHL));

/* ---------- Eigene Helfer, absichtlich anders gerechnet als in den Übungen ---------- */
const glatt = h =>
  String(h)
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

// Wo steht das Fähnchen in der Zeichnung? Gerechnet wird mit den Zahlen unter dem Strahl.
function amStrahl(svg) {
  const L = [...svg.matchAll(/<text x="([\d.]+)" y="114">([^<]*)</g)].map(m => [+m[1], zahl(m[2])]);
  const f = +/<path d="M([\d.]+) 72l-9/.exec(svg)[1];
  const [a, b] = [L[0], L[L.length - 1]];
  return a[1] + ((f - a[0]) / (b[0] - a[0])) * (b[1] - a[1]);
}

const PRUEFE = {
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
      muster.add(t.f + (t.links || "") + (t.rechts || "") + (t.b || ""));
      const texte = [
        t.f,
        t.h,
        t.l,
        t.g,
        t.b,
        ...(t.w || []),
        ...(t.x || []).map(x => (typeof x[1] == "function" ? x[1](5) : x[1])),
      ];
      if (!t.f || !t.h || !t.l) bad.push("Text fehlt");
      if (texte.some(x => x !== undefined && /undefined|NaN|null|\[object|Infinity/.test(x)))
        bad.push("kaputter Text");
      if (texte.some(x => x && /  |Millionenn| ,|\.\./.test(glatt(x).replace("…", ""))))
        bad.push("unschöner Text");
      if (t.w && new Set(t.w).size != t.w.length) bad.push("doppelte Auswahl");
      if (t.w && !Array.isArray(t.a) && !(t.a >= 0 && t.a < t.w.length)) bad.push("keine richtige Antwort");
      const a = t.felder ? t.felder.map(x => x[1]).join() : t.a;
      if (
        (t.x || []).some(([v]) => typeof v != "function" && v == a) &&
        !/^(stellen|runden|worte|raetsel|veraendern|strahl-lesen)$/.test(id)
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

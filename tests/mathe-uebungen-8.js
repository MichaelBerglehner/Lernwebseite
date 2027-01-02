/* Rechnet die Übungen zu Dreiecken und Vierecken nach (js/mathe/uebungen-8-dreiecke.js, -vierecke.js): jede Stufe zweitausend Mal,
   mit eigenen Rechenwegen. Zeichnungen werden über ihre Punkte geprüft, nicht über die Zahlen aus der Übung.
   Terme, Extremwerte und Gleichungen prüft tests/mathe-terme.js.
   Aufruf im Ordner der Webseite: node tests/mathe-uebungen-8.js            alle Übungen
                                  node tests/mathe-uebungen-8.js d8-gibts   nur diese */
const fs = require("fs");
const MZ = require("../js/mathe/zahl.js");
const GEO = require("../js/mathe/geo.js");
const ORT = __dirname + "/../js/mathe/";
const N = 2000;
const U = {};
const TRAINING = { neu: (id, o) => (U[id] = o), FELDER: {} };
const ANTWORT = { passt: (w, a) => ({ ok: w == a }) };
for (const d of fs.readdirSync(ORT).filter(d => /^uebungen-8-(dreiecke|vierecke)/.test(d)))
  new Function("MZ", "GEO", "TRAINING", "ANTWORT", fs.readFileSync(ORT + d, "utf8"))(
    MZ,
    GEO,
    TRAINING,
    ANTWORT,
  );

/* ---------- Helfer, absichtlich anders gerechnet als in geo.js ---------- */
const glatt = h =>
  String(h)
    .replace(/<br>/g, " | ")
    .replace(/<[^>]*>/g, "")
    .replace(/&lt;/g, "<")
    .replace(/\u00a0/g, " ");
const wert = s => Number(String(s).replace(",", ".").replace("−", "-").replace(/ /g, ""));
const Z = "(−?\\d+(?:,\\d+)?)";
const alle = (s, muster) => [...glatt(s).matchAll(new RegExp(muster, "g"))].map(m => m.slice(1));
const nah = (a, b, e = 1e-6) => Math.abs(a - b) < e;
const rad = g => (g * Math.PI) / 180;
const grad = x => (x * 180) / Math.PI;
const S = ["a", "b", "c"];
const W = ["α", "β", "γ"];
const GEGEN = { a: "α", b: "β", c: "γ", α: "a", β: "b", γ: "c" };
const ok3 = (a, b, c) => a > 0 && b > 0 && c > 0 && a + b > c && a + c > b && b + c > a;

// Alle Dreiecke zu gegebenen Stücken. Der Winkel oder die Seite, die fehlt, wird in kleinen Schritten gesucht und dann verfeinert.
function dreiecke(o) {
  const s = S.filter(k => o[k] != null);
  const w = W.filter(k => o[k] != null);
  const voll = (a, b, c) => ({
    a,
    b,
    c,
    α: grad(Math.acos((b * b + c * c - a * a) / (2 * b * c))),
    β: grad(Math.acos((a * a + c * c - b * b) / (2 * a * c))),
    γ: grad(Math.acos((a * a + b * b - c * c) / (2 * a * b))),
  });
  let D = [];
  if (s.length == 3) D = ok3(o.a, o.b, o.c) ? [voll(o.a, o.b, o.c)] : [];
  else if (s.length == 2) {
    const [p, q] = s;
    const r = S.find(k => !s.includes(k));
    const k = w[0];
    // Mit der dritten Seite wächst ihr Gegenwinkel. Nullstellen von Winkel minus Sollwert suchen
    const f = x => {
      const d = { [p]: o[p], [q]: o[q], [r]: x };
      return voll(d.a, d.b, d.c);
    };
    const von = Math.abs(o[p] - o[q]) + 1e-9;
    const bis = o[p] + o[q] - 1e-9;
    const n = 4000;
    for (let i = 0; i < n; i++) {
      let x = von + ((bis - von) * i) / n;
      let y = von + ((bis - von) * (i + 1)) / n;
      if ((f(x)[k] - o[k]) * (f(y)[k] - o[k]) > 0) continue;
      for (let j = 0; j < 60; j++) {
        const m = (x + y) / 2;
        if ((f(x)[k] - o[k]) * (f(m)[k] - o[k]) <= 0) y = m;
        else x = m;
      }
      if (ok3(...S.map(t => f(x)[t])) && nah(f(x)[k], o[k], 1e-4)) D.push(f(x));
    }
  } else if (s.length == 1 && w.length == 2) {
    const g = { ...o };
    const t = W.find(k => !w.includes(k));
    g[t] = 180 - o[w[0]] - o[w[1]];
    if (g[t] > 0) {
      const R = o[s[0]] / Math.sin(rad(g[GEGEN[s[0]]]));
      D = [voll(...W.map(k => R * Math.sin(rad(g[k]))))];
    }
  }
  return D;
}
const masse = s =>
  Object.fromEntries(alle(s, `([a-cα-γ]) = ${Z}(?: (?:cm|m)|°)`).map(([k, x]) => [k, wert(x)]));

/* ---------- Zeichnungen lesen ---------- */
// Vielecke: [{ art, P: [[x, y], ...] }]
const vielecke = svg =>
  [...svg.matchAll(/<path d="M([^"]*)Z" class="([^"]*)"/g)].map(m => ({
    art: m[2],
    P: m[1].split(/[LM]/).map(p => p.trim().split(/[ ,]+/).map(Number)),
  }));
const texte = svg =>
  [...svg.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)"[^>]*>(.*?)<\/text>/g)].map(m => ({
    x: +m[1],
    y: +m[2],
    t: glatt(m[3]),
  }));
const weit = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const innen = P =>
  P.map((p, i) => {
    const q = P[(i + 1) % P.length];
    const r = P[(i + P.length - 1) % P.length];
    const w = Math.atan2(q[1] - p[1], q[0] - p[0]) - Math.atan2(r[1] - p[1], r[0] - p[0]);
    return Math.abs(grad(Math.atan2(Math.sin(w), Math.cos(w))));
  });
const naechste = (L, p) => L.reduce((a, b) => (weit([b.x, b.y], p) < weit([a.x, a.y], p) ? b : a));
const strecken = P => P.flatMap((p, i) => P.slice(i + 1).map(q => Math.round(weit(p, q) * 2)));
const sortiert = L => [...L].sort((x, y) => x - y);

const PRUEFE = {
  "d8-gibts": t => {
    const f = glatt(t.f);
    if (t.art == "mehrfach")
      return t.w.every((x, i) => ok3(...alle(x, `${Z} m`).map(([n]) => wert(n))) == t.a.includes(i));
    let m;
    if ((m = new RegExp(`sind ${Z} cm und ${Z} cm lang.*(mindestens|höchstens)`).exec(f))) {
      const L = Array.from({ length: 60 }, (_, i) => i + 1).filter(x => ok3(wert(m[1]), wert(m[2]), x));
      return t.a == (m[3] == "mindestens" ? L[0] : L.at(-1));
    }
    if ((m = new RegExp(`gleichschenkliges.*Seite mit ${Z} cm und eine mit ${Z} cm`).exec(f))) {
      const [p, q] = [wert(m[1]), wert(m[2])];
      const L = [
        [p, p, q],
        [q, q, p],
      ].filter(x => ok3(...x));
      return L.length == 1 && t.a == L[0][0] + L[0][1] + L[0][2];
    }
    if ((m = new RegExp(`Umfang ${Z} cm`).exec(f))) {
      let g = 0;
      const u = wert(m[1]);
      for (let a = 1; a < u; a++)
        for (let b = 1; a + b < u; b++) if (ok3(a, b, u - a - b)) g = Math.max(g, a, b, u - a - b);
      return t.a == g;
    }
    if ((m = new RegExp(`sind ${Z} cm und ${Z} cm lang\\. Wie viele`).exec(f)))
      return (
        t.a == Array.from({ length: 60 }, (_, i) => i + 1).filter(x => ok3(wert(m[1]), wert(m[2]), x)).length
      );
    const o = masse(f);
    return glatt(t.w[t.a]) == `zwischen ${Math.abs(o.a - o.b)} cm und ${o.a + o.b} cm`;
  },
  "d8-seitewinkel": t => {
    const f = glatt(t.f);
    if (t.b) {
      // Jede Zahl liegt neben ihrer Seite oder in ihrer Ecke
      const T = texte(t.b);
      const E = Object.fromEntries(["A", "B", "C"].map(X => [X, T.find(x => x.t == X)]));
      const gross = /größten|längsten/.test(f);
      const winkel = /^Welcher Winkel/.test(f);
      const L = T.filter(x => (winkel ? / cm$/ : /°$/).test(x.t)).map(x => {
        const zu = Object.entries(E).sort(
          (p, q) => weit([p[1].x, p[1].y], [x.x, x.y]) - weit([q[1].x, q[1].y], [x.x, x.y]),
        );
        return { n: parseFloat(x.t), X: winkel ? zu[2][0] : zu[0][0] }; // Ecke gegenüber der Seite oder Ecke des Winkels
      });
      const x = L.sort((p, q) => p.n - q.n)[gross ? 2 : 0];
      return L.length == 3 && t.w[t.a] == (winkel ? W : S)["ABC".indexOf(x.X)];
    }
    let m;
    const o = masse(f);
    if (/Ordne die Seiten/.test(f)) {
      const k = W.find(k => o[k] == null);
      o[k] = 180 - W.reduce((n, x) => n + (o[x] || 0), 0);
      const L = S.sort((p, q) => o[GEGEN[p]] - o[GEGEN[q]]).join(" < ");
      S.sort();
      return glatt(t.w[t.a]) == L && t.w.length == 4;
    }
    if (/Gibt es ein Dreieck mit a =/.test(f)) {
      // Alle sechs Maße: genau ein Grund darf zutreffen
      const seiten = ok3(o.a, o.b, o.c);
      const summe = o.α + o.β + o.γ == 180;
      const d = seiten && dreiecke({ a: o.a, b: o.b, c: o.c })[0];
      const lang = S.reduce((x, y) => (o[y] > o[x] ? y : x));
      const reihe = W.every(k => o[k] <= o[GEGEN[lang]]);
      const genau = d && W.every(k => nah(d[k], o[k], 1.01)); // der letzte Winkel fängt das Runden auf
      const soll = !seiten ? 1 : !summe ? 2 : !reihe ? 3 : genau ? 0 : -1;
      return t.a == soll && (seiten || (summe && reihe)) && new Set([o.a, o.b, o.c]).size == 3;
    }
    if (/Kann ein Dreieck/.test(f)) {
      const [s, r] = S.filter(k => o[k] != null);
      const passt = (o[s] - o[r]) * (o[GEGEN[s]] - o[GEGEN[r]]) > 0;
      return /^Ja/.test(t.w[t.a]) == passt && o[GEGEN[s]] + o[GEGEN[r]] < 180;
    }
    if ((m = /ist ([α-γ]) = (\d+)°\. Welche Seite ist die längste/.exec(f)))
      return +m[2] > 90 && t.w[t.a][0] == GEGEN[m[1]];
    if (
      (m = new RegExp(
        `ist ([a-c]) = ${Z} cm, ([a-c]) = ${Z} cm und ([α-γ]) ist stumpf.*Wie lang kann ([a-c])`,
      ).exec(f))
    ) {
      // Grenzen der dritten Seite: der stumpfe Winkel liegt der zweiten Seite gegenüber
      const [p, q] = [wert(m[2]), wert(m[4])];
      const L = [];
      for (let x = 0.01; x < 40; x += 0.01) if (ok3(p, q, x) && p * p + x * x < q * q) L.push(x);
      const [u, v] = alle(t.w[t.a], Z).map(([n]) => wert(n));
      return GEGEN[m[5]] == m[3] && nah(L[0], u, 0.02) && L.at(-1) < v;
    }
    m = /mit ([a-c]) = ([a-c])\. Der Winkel ([α-γ]) zwischen den beiden ist (\d+)°/.exec(f);
    const seite = Math.sin(rad(+m[4] / 2)) * 2; // bei Schenkeln der Länge 1
    const wort = nah(seite, 1) ? "genauso lang" : seite > 1 ? "länger" : "kürzer";
    return (
      GEGEN[m[3]] == S.find(k => k != m[1] && k != m[2]) &&
      m[1] < m[2] &&
      t.w[t.a].startsWith(`${GEGEN[m[3]]} ist ${wort}`)
    );
  },
  "d8-arten": t => {
    const f = glatt(t.f);
    if (t.b) {
      const P = vielecke(t.b)[0].P;
      if (/Winkel/.test(f)) {
        const g = Math.max(...innen(P));
        return t.w[t.a] == (nah(g, 90, 0.4) ? "rechtwinklig" : g > 90 ? "stumpfwinklig" : "spitzwinklig");
      }
      const L = sortiert([weit(P[0], P[1]), weit(P[1], P[2]), weit(P[2], P[0])]);
      const n = nah(L[0], L[2], 0.6) ? 3 : nah(L[0], L[1], 0.6) || nah(L[1], L[2], 0.6) ? 2 : 1;
      return t.a == { 3: 0, 2: 1, 1: 2 }[n];
    }
    const Zahlen = alle(f, `${Z}°`).map(([n]) => wert(n));
    if (/Zwei Winkel/.test(f)) {
      const w = [...Zahlen, 180 - Zahlen[0] - Zahlen[1]];
      const ist = {
        rechtwinklig: w.includes(90),
        stumpfwinklig: Math.max(...w) > 90,
        gleichschenklig: new Set(w).size < 3,
        gleichseitig: w.every(x => x == 60),
      };
      ist["gleichschenklig und rechtwinklig"] = ist.rechtwinklig && ist.gleichschenklig;
      return w[2] > 0 && t.w.length > 2 && t.w.every((x, i) => ist[x] == (i == t.a));
    }
    const w = Zahlen[0];
    const basis = /ein Basiswinkel \d/.test(f);
    return (
      t.a == (basis ? 180 - 2 * w : (180 - w) / 2) && t.a > 0 && (!/einen Winkel mit/.test(f) || w >= 90)
    );
  },
  "d8-kongruent": t => {
    const V = t.b ? vielecke(t.b) : [];
    if (t.w) {
      const F = V.filter(v => /f-(blau|gelb)/.test(v.art)).map(v => sortiert(strecken(v.P)));
      // Die Punkte sind auf Zehntel gerundet. Gleich heißt fast gleich, und falsche Figuren sind deutlich anders
      const weg = i => Math.max(...F[0].map((x, j) => Math.abs(x - (F[i + 1][j] ?? 999))));
      return F.length == 6 && t.w.every((_, i) => (i == t.a ? weg(i) < 2 : weg(i) > 6));
    }
    if (/rote Seite/.test(t.f)) {
      const [L, R] = V.filter(v => /f-(blau|gelb)/.test(v.art)).map(v => v.P);
      const rot = /<path d="M([-\d. ]+)L([-\d. ]+)" class="mg-l l-rot"/
        .exec(t.b)
        .slice(1)
        .map(p => p.trim().split(" ").map(Number));
      // Maßstab aus der linken Figur: die Länge jeder Seite steht daneben
      const T = texte(t.b).filter(x => / cm$/.test(x.t));
      const M = L.map((p, i) => {
        const q = L[(i + 1) % 3];
        const n = naechste(T, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]);
        return weit(p, q) / parseFloat(n.t);
      });
      return (
        nah(M[0], M[1], 0.3) &&
        nah(M[1], M[2], 0.3) &&
        sortiert(strecken(L)).every((x, i) => nah(x, sortiert(strecken(R))[i], 2)) &&
        nah(weit(...rot) / M[0], t.a, 0.06)
      );
    }
    const E = Object.fromEntries(
      [.../([ABC])\((−?\d+) \| (−?\d+)\)/g[Symbol.matchAll](/aria-label="([^"]*)"/.exec(t.b)[1])].map(m => [
        m[1],
        [wert(m[2]), wert(m[3])],
      ]),
    );
    const X = /Wo liegt ([ABC])′/.exec(t.f)[1];
    const v = alle(t.f.replace(/<i>/g, " <i>"), ` ${Z}`).map(([n]) => wert(n));
    const Q = /y-Achse/.test(t.f)
      ? [-E[X][0], E[X][1]]
      : /x-Achse/.test(t.f)
        ? [E[X][0], -E[X][1]]
        : [E[X][0] + v[0], E[X][1] + v[1]];
    const P = vielecke(t.b)[0].P;
    return (
      t.a == `(${Q[0] + 0}|${Q[1] + 0})`.replace(/-0\b/g, "0") &&
      nah(weit(P[0], P[1]) / weit(P[1], P[2]), weit(E.A, E.B) / weit(E.B, E.C), 0.02)
    );
  },
  "d8-stuecke": t => {
    const name = o => {
      const s = S.filter(k => o[k] != null);
      const w = W.filter(k => o[k] != null);
      if (s.length == 3) return "SSS";
      if (s.length == 1) return w.includes(GEGEN[s[0]]) ? "?" : "WSW";
      if (!s.includes(GEGEN[w[0]])) return "SWS";
      return o[GEGEN[w[0]]] > o[s.find(k => k != GEGEN[w[0]])] ? "SSWg" : "SSWk";
    };
    const f = glatt(t.f);
    if (t.b) {
      const K = /gegeben sind ([^"]*)"/.exec(t.b)[1].split(/, | und /);
      const T = texte(t.b);
      const E = ["A", "B", "C"].map(X => T.find(x => x.t == X));
      const L = [
        [1, 2],
        [2, 0],
        [0, 1],
      ].map(([i, j]) => weit([E[i].x, E[i].y], [E[j].x, E[j].y]));
      const o = Object.fromEntries(K.map(k => [k, S.includes(k) ? L[S.indexOf(k)] : 60]));
      return K.length == 3 && glatt(t.w[t.a]) == name(o) && K.every(k => T.some(x => x.t == k));
    }
    const o = masse(f);
    if (/Welcher Kongruenzsatz/.test(f))
      return Object.keys(o).length == 3 && dreiecke(o).length == 1 && glatt(t.w[t.a]) == name(o);
    if (W.every(k => o[k] != null)) return o.α + o.β + o.γ == 180 && t.a == 3;
    return { 1: 0, 2: 1, 0: 2 }[dreiecke(o).length] == t.a;
  },
  "d8-beschreibung": t => {
    const o = masse(t.f);
    const T = t.s.map(x => glatt(x[0]));
    // Jeder Schritt braucht nur Punkte, die schon da sind
    const da = new Set();
    for (const [i, x] of T.entries()) {
      const m = /^Zeichne ([ABC])([ABC]) mit/.exec(x);
      if (m) {
        if (i) return false;
        da.add(m[1]).add(m[2]);
        const k = S.find(k => GEO.ENDEN[k].includes(m[1]) && GEO.ENDEN[k].includes(m[2]));
        if (masse(x)[k] != o[k]) return false;
      } else if ((m2 = /(?:um|in) ([ABC]) (?:den Kreis|den Winkel)/.exec(x))) {
        if (!da.has(m2[1])) return false;
        const [k, w] = Object.entries(masse(x))[0];
        if (o[k] != w) return false;
        if (W.includes(k) && "ABC"[W.indexOf(k)] != m2[1]) return false;
        if (S.includes(k) && !GEO.ENDEN[k].includes(m2[1])) return false;
      } else {
        const n = /([ABC])\.$/.exec(x) || [];
        if (/Schnittpunkt|schneidet/.test(x)) da.add(n[1]);
        else if (!/^Verbinde/.test(x) || da.size != 3) return false;
      }
    }
    const falsch = (t.falsch || []).every(x => {
      const m = /(?:um|in) ([ABC]) (?:den Kreis|den Winkel|einen)/.exec(glatt(x));
      const [k] = Object.keys(masse(x));
      if (!m) return false;
      if (!k) return true;
      return S.includes(k)
        ? !GEO.ENDEN[k].includes(m[1]) || !t.s.some(y => y[0] == x)
        : "ABC"[W.indexOf(k)] != m[1];
    });
    return da.size == 3 && falsch && dreiecke(o).length == 1 && t.s.every(([, v], i) => v.every(n => n < i));
  },
  "d8-massstab": t => {
    const f = glatt(t.f);
    const n = wert((/1 : (\d+(?: 000)?)/.exec(f) || [])[1]);
    const r = new RegExp(`${Z} (cm|m|km)\\b`, "g");
    const L = [...f.replace(/Maßstab 1 : [\d ]+/, "").matchAll(r)].map(m => [wert(m[1]), m[2]]);
    const cm = { cm: 1, m: 100, km: 100000 };
    if (t.w) {
      const q = (L[0][0] * 100) / L[1][0];
      return L[0][1] == "m" && glatt(t.w[t.a]).replace(/ /g, "") == `1:${q}`;
    }
    const [x, e] = L[0];
    const inCm = x * cm[e];
    const soll = t.e == "cm" ? inCm / n : (inCm * n) / cm[t.e];
    return nah(soll, t.a) && (e == "cm") != (t.e == "cm");
  },
};
// Konstruktionen: genau ein Dreieck, und was berechnet werden muss, passt zu den anderen Maßen
const konstruktion = satz => t => {
  const o = t.brett.stuecke;
  const offen = Object.entries(t.brett.frage || {}).flatMap(([k, q]) => [k, ...(q.alle || [])]);
  const K = Object.keys(o);
  let D;
  if (satz == "WSW" && K.length == 4) {
    const k = offen[0];
    const rest = Object.fromEntries(K.filter(x => x != k).map(x => [x, o[x]]));
    D = dreiecke(rest);
    if (!nah(D[0]?.[k], o[k], 1e-6)) return false;
  } else {
    if (K.length != 3) return false;
    D = dreiecke(o);
  }
  if (D.length != 1 || !W.every(w => D[0][w] > 12 && D[0][w] < 130)) return false;
  const s = K.filter(k => S.includes(k));
  const w = K.filter(k => W.includes(k));
  const art =
    s.length == 3
      ? "SSS"
      : s.length == 1
        ? "WSW"
        : !s.includes(GEGEN[w[0]])
          ? "SWS"
          : o[GEGEN[w[0]]] > o[s.find(k => k != GEGEN[w[0]])]
            ? "SSWg"
            : "SSWk";
  if (art != satz) return false;
  const f = glatt(t.f);
  // Maßstab: Die Längen im Text sind die Längen aus der Zeichnung mal Maßstab
  const m = /Maßstab 1 : (\d+)/.exec(f);
  if (m) {
    const L = alle(f, `${Z} m\\b`).map(([n]) => wert(n));
    if (
      !offen.every(
        k =>
          L.some(x => nah(x, (o[k] * m[1]) / 100)) &&
          alle(t.brett.frage[k].f, `${Z} m\\b`).some(([n]) => nah(wert(n), (o[k] * m[1]) / 100)),
      )
    )
      return false;
    if (!K.filter(k => W.includes(k)).every(k => o[k] == 90 || f.includes(o[k] + "°"))) return false;
    // Die Antwort danach
    const a = wert(new RegExp(`rund ${Z} m`).exec(glatt(t.g))[1]);
    return S.some(k => !K.includes(k) && Math.abs(a - (D[0][k] * m[1]) / 100) <= 0.5001);
  }
  if (/Umfang/.test(f)) {
    const u = wert(new RegExp(`Umfang(?: von)? ${Z} cm`).exec(f)[1]);
    return (
      nah(o.a + o.b + o.c, u) &&
      (/gleichseitig/.test(f)
        ? o.a == o.b && o.b == o.c
        : o.a == o.b && o.c != o.a && f.includes(`c = ${GEO.de(o.c)} cm`))
    );
  }
  // Aufschriften ohne a, b, c
  return Object.entries(t.brett.text || {}).every(([k, x]) => {
    x = glatt(x);
    const y = wert(new RegExp(Z + "(?: cm|°)$").exec(x)[1]);
    const E = /[ABC]{2,3}/.exec(x)[0];
    return (
      y == o[k] &&
      (S.includes(k) ? [...GEO.ENDEN[k]].sort().join("") == E : E.length == 3 && E[1] == "ABC"[W.indexOf(k)])
    );
  });
};
for (const [id, satz] of [
  ["d8-sss", "SSS"],
  ["d8-sws", "SWS"],
  ["d8-wsw", "WSW"],
  ["d8-sswg", "SSWg"],
])
  PRUEFE[id] = konstruktion(satz);

/* ---------- Vierecke ---------- */
const V = ["A", "B", "C", "D"];
const W4 = ["α", "β", "γ", "δ"];
const ORT4 = { a: "AB", b: "BC", c: "CD", d: "DA", e: "AC", f: "BD", α: "DAB", β: "ABC", γ: "BCD", δ: "CDA" };
const punkt = s => s.split("|").map(wert);
// Winkel bei Q zwischen P und R, mit dem Skalarprodukt
const winkelBei = (P, Q, R) => {
  const [u, v] = [
    [P[0] - Q[0], P[1] - Q[1]],
    [R[0] - Q[0], R[1] - Q[1]],
  ];
  return grad(Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))));
};
const stueck = (E, k) => {
  const P = [...ORT4[k]].map(X => E[X]);
  return P.length == 2 ? weit(...P) : winkelBei(...P);
};
// Ecken in einer Zeichnung: der Punkt des Vielecks, der dem Buchstaben am nächsten liegt
const ecken4 = svg => {
  const P = vielecke(svg).find(v => v.P.length == 4).P;
  const T = texte(svg);
  const E = Object.fromEntries(
    V.map(X => {
      const t = T.find(x => x.t == X);
      return [
        X,
        naechste(
          P.map(([x, y]) => ({ x, y, P: [x, y] })),
          [t.x, t.y],
        ).P,
      ];
    }),
  );
  return new Set(Object.values(E).map(String)).size == 4 ? E : null;
};
const par = (E, k, l) => {
  const [P, Q, R, T] = [...(ORT4[k] + ORT4[l])].map(X => E[X]);
  const [u, v] = [
    [Q[0] - P[0], Q[1] - P[1]],
    [T[0] - R[0], T[1] - R[1]],
  ];
  return Math.abs(u[0] * v[1] - u[1] * v[0]) / (Math.hypot(...u) * Math.hypot(...v)) < 0.012;
};
const konvex4 = E => {
  const L = V.map(X => E[X]);
  return L.every((p, i) => {
    const [q, r] = [L[(i + 1) % 4], L[(i + 2) % 4]];
    return (q[0] - p[0]) * (r[1] - q[1]) > (q[1] - p[1]) * (r[0] - q[0]);
  });
};
// Alle Angaben „a = 5 cm“, „α = 70°“ in einem Text
const angaben = s => Object.fromEntries(alle(s, `([a-fα-δ]) = ${Z}(?: cm|°)`).map(([k, x]) => [k, wert(x)]));
const gleichLang = (E, ...K) => K.every(k => nah(stueck(E, k), stueck(E, K[0]), 1e-6));
const spiegelbild = (P, A, B) => {
  const [dx, dy] = [B[0] - A[0], B[1] - A[1]];
  const k = (2 * ((P[0] - A[0]) * dx + (P[1] - A[1]) * dy)) / (dx * dx + dy * dy);
  return [2 * A[0] + k * dx - P[0], 2 * A[1] + k * dy - P[1]];
};
const TEILE = { ABC: "abeβ", BCD: "bcfγ", ACD: "cdeδ", ABD: "adfα" };
const reicht = (K, n) => [...TEILE[n]].filter(k => K.includes(k)).length >= 3;

// Zeichenbrett: Die Lösung E passt zu allen Maßen, Werkzeugen und zum Namen in der Aufgabe
const brett4 = t => {
  const o = t.brett;
  const E = o.E;
  const f = glatt(t.f);
  if (!konvex4(E) || W4.some(w => stueck(E, w) < 40 || stueck(E, w) > 140)) return false;
  if (!Object.entries(o.stuecke).every(([k, x]) => nah(stueck(E, k), x, 1e-6))) return false;
  const gut = {
    parallel: d => par(E, d.zu == "AB" ? "a" : "b", d.zu == "AB" ? "c" : "d"),
    spiegel(d) {
      const [P, Q] = [...(d.achse || d.mitte)].map(X => E[X]);
      const M = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
      const A = d.achse ? [P, Q] : [M, [M[0] - (Q[1] - P[1]), M[1] + (Q[0] - P[0])]];
      return weit(spiegelbild(E[d.neu[0]], ...A), E[d.neu[1]]) < 1e-6;
    },
    lot: d =>
      nah(weit(E[d.von], E[d.neu]) * Math.cos(rad(winkelBei(E[d.zu], E[d.von], E[d.neu]))), d.wert, 1e-6),
    halb: d => nah(winkelBei(E[d.zu], E[d.von], E[d.neu]), d.wert, 1e-6),
    strecke: d => nah(weit(E[d.von], E[d.neu]), d.wert, 1e-6),
    punkt: d =>
      [0, 1].every(i => nah(E.A[i] + E.C[i], 2 * E[d.an][i]) && nah(E.B[i] + E.D[i], 2 * E[d.an][i])),
  };
  if (!(o.dazu || []).every(d => gut[d.art](d))) return false;
  // Jede Frage gehört zu einem Knopf
  const K = [...Object.keys(o.stuecke), ...(o.dazu || []).map(d => d.k)];
  if (!Object.entries(o.frage || {}).every(([k, q]) => [k, ...(q.alle || [])].every(x => K.includes(x))))
    return false;
  // Alle Zahlen im Text passen, im Maßstab umgerechnet
  const m = /1 : (\d+)/.exec(f);
  if (!Object.entries(angaben(f)).every(([k, x]) => nah(stueck(E, k), x, 1e-6))) return false;
  if (m) {
    const L = alle(f, `\\|([A-D]{2})\\| = ${Z} m`);
    if (L.length != 5) return false;
    if (!L.every(([s, x]) => nah((weit(E[s[0]], E[s[1]]) * m[1]) / 100, wert(x), 1e-6))) return false;
    const [von, nach, x] = new RegExp(`Von ([A-D]) nach ([A-D]) sind es rund ${Z} m`)
      .exec(glatt(t.g))
      .slice(1);
    if (Math.abs((weit(E[von], E[nach]) * m[1]) / 100 - wert(x)) > 0.5001) return false;
  }
  if (/AB ∥ CD/.test(f) && !par(E, "a", "c")) return false;
  if (/AD ∥ BC/.test(f) && !par(E, "b", "d")) return false;
  if (/gleichschenklig/.test(f) && !(/AD ∥ BC/.test(f) ? gleichLang(E, "a", "c") : gleichLang(E, "b", "d")))
    return false;
  if (/Achse AC/.test(f) && !(gleichLang(E, "a", "d") && gleichLang(E, "b", "c"))) return false;
  if (/Achse BD/.test(f) && !(gleichLang(E, "a", "b") && gleichLang(E, "c", "d"))) return false;
  if (/Parallelogramm|Raute|Rechteck/.test(f) && !(par(E, "a", "c") && par(E, "b", "d"))) return false;
  if (/Raute/.test(f) && !gleichLang(E, "a", "b", "c", "d")) return false;
  if (/Rechteck/.test(f) && !W4.every(w => nah(stueck(E, w), 90))) return false;
  // Ohne Werkzeug legen die Maße genau ein Viereck fest
  if (!o.dazu && GEO.vierecke(o.stuecke).V.length != 1) return false;
  // In der Planfigur ist nur farbig, was wirklich gegeben ist
  const offen = Object.entries(o.frage || {}).flatMap(([k, q]) => [k, ...(q.alle || [])]);
  const farbig = o.gegeben || Object.keys(o.stuecke).filter(k => !offen.includes(k));
  const imText = { ...angaben(f), ...(o.gegeben && !Object.keys(angaben(f)).length ? o.stuecke : {}) };
  return (
    m ||
    !o.gegeben ||
    o.gegeben.every(k => imText[k] != null || (o.stuecke[k] != null && !offen.includes(k)) || farbig == 0)
  );
};
for (const id of ["v8-bau", "v8-trapezbau", "v8-gleichbau", "v8-drachenbau", "v8-parallelbau"])
  PRUEFE[id] = brett4;

const frageNach = t =>
  /(?:groß|lang) ist (?:die Seite |der Winkel )?([a-fα-δ])\b|ist ([α-δ])\?/.exec(glatt(t.f));
const gefragt = t => {
  const m = [...glatt(t.f).matchAll(/ist (?:die Seite |der ganze Winkel )?([a-fα-δ])(?:\?| bei)/g)].pop();
  return m && m[1];
};

Object.assign(PRUEFE, {
  "v8-winkel": t => {
    const f = glatt(t.f);
    if (t.b) {
      // Die Zeichnung ist maßstäblich: gemessener Winkel an der gefragten Ecke
      const E = ecken4(t.b);
      return !!E && Math.abs(stueck(E, gefragt(t)) - t.a) < 1.5;
    }
    if (t.w) {
      const r = glatt(t.w[t.a]);
      if (/vier spitze/.test(f)) return /weniger als 360/.test(r);
      if (/höchstens/.test(f)) return r == "drei";
      const n = wert(/je (\d+)°/.exec(f)[1]);
      return 360 - 3 * n < 90 && r == "ein spitzer Winkel";
    }
    const [u, v] = Object.values(angaben(f));
    const teile = /gleich groß/.test(f) ? 2 : /doppelt/.test(f) ? 3 : 4;
    const groesster = ((360 - u - v) / teile) * Math.max(1, teile - 1);
    return nah(t.a, (360 - u - v) / teile) && (teile == 2 ? t.a : groesster) < 180;
  },
  "v8-teildreieck": t => {
    const f = glatt(t.f);
    if (t.b) {
      const K = /gegeben sind ([^"]*)"/.exec(t.b)[1].split(/, | und /);
      const T = texte(t.b).map(x => x.t);
      return K.length == 5 && K.every(k => T.includes(k)) && t.w.every((n, i) => reicht(K, n) == (i == t.a));
    }
    const o = angaben(f);
    const K = Object.keys(o);
    if (/Womit/.test(f)) {
      return (
        K.length == 5 &&
        GEO.vierecke(o).V.length == 1 &&
        t.w.every((x, i) => {
          const [, n, satz] = /Dreieck ([A-D]{3}) mit (S.S)/.exec(x);
          const L = [...TEILE[n]].filter(k => K.includes(k));
          const ja = L.length == 3 && (L.some(k => W4.includes(k)) ? "SWS" : "SSS") == satz;
          return ja == (i == t.a);
        })
      );
    }
    const r = GEO.vierecke(o);
    const summe = W4.reduce((n, w) => n + (o[w] || 0), 0);
    const soll =
      summe > 360 || (summe == 360 && W4.some(w => o[w] == null)) ? 2 : r.offen ? 1 : r.V.length ? 0 : 2;
    // „offen“ heißt auch: Das Teildreieck gibt es nicht
    const unmoeglich = Object.values(TEILE).some(T => {
      const [p, q, s] = T;
      const L = [o[p], o[q], o[s]];
      return L.every(x => x != null) && !ok3(...L);
    });
    return t.a == (unmoeglich ? 2 : soll) && (soll != 0 || r.V.length == 1);
  },
  "v8-trapez": t => {
    const f = glatt(t.f);
    if (t.b) {
      const E = ecken4(t.b);
      const quer = /AD ∥ BC/.test(f);
      if (!E || !par(E, quer ? "b" : "a", quer ? "d" : "c") || par(E, quer ? "a" : "b", quer ? "c" : "d"))
        return false;
      if (!Object.entries(angaben(f)).every(([k, x]) => Math.abs(stueck(E, k) - x) < 1.5)) return false;
      if (t.felder) return t.felder.every(([n, x]) => Math.abs(stueck(E, n[0]) - x) < 1.5);
      return Math.abs(stueck(E, gefragt(t)) - t.a) < 1.5;
    }
    if (t.w) {
      const o = angaben(f);
      if (o.α + o.β + o.γ + o.δ != 360) return false;
      return t.a == (o.α + o.δ == 180 ? 0 : o.α + o.β == 180 ? 1 : 2);
    }
    const quer = /AD ∥ BC/.test(f);
    const m = /([α-δ]) ist (?:(\d)-mal so groß|um (\d+)° größer als) ?(?:wie )?([α-δ])/.exec(f);
    const q = t.a;
    const p = m[2] ? q * m[2] : q + wert(m[3]);
    const schenkel = quer ? ["αβ", "βα", "γδ", "δγ"] : ["αδ", "δα", "βγ", "γβ"];
    return p + q == 180 && schenkel.includes(m[1] + m[4]) && gefragt(t) == m[4];
  },
  "v8-gleich": t => {
    const f = glatt(t.f);
    if (t.E) {
      const P = Object.fromEntries(
        alle(f, `([A-D])[(]${Z}[|]${Z}[)]`).map(([X, x, y]) => [X, [wert(x), wert(y)]]),
      );
      const X = V.find(X => !P[X]);
      P[X] = punkt(t.a.slice(1, -1));
      return (
        Object.keys(P).length == 4 &&
        konvex4(P) &&
        gleichLang(P, "b", "d") &&
        par(P, "a", "c") &&
        !par(P, "b", "d") &&
        V.every(X => P[X][0] >= -5 && P[X][0] <= 6 && P[X][1] >= -4 && P[X][1] <= 5)
      );
    }
    if (/ABCD ist/.test(f)) {
      const E = ecken4(t.b);
      const T = texte(t.b);
      const zu = k => {
        const [P, Q] = [...ORT4[k]].map(X => E[X]);
        return wert(
          naechste(
            T.filter(x => / cm$/.test(x.t)),
            [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2],
          ).t.replace(" cm", ""),
        );
      };
      const mass = stueck(E, "a") / zu("a");
      const k = gefragt(t);
      return (
        par(E, "a", "c") &&
        Math.abs(stueck(E, "b") - stueck(E, "d")) < 0.5 &&
        nah(stueck(E, "b") / mass, zu("b"), 0.05) &&
        (W4.includes(k) ? Math.abs(stueck(E, k) - t.a) < 1.5 : nah(stueck(E, k) / mass, t.a, 0.05))
      );
    }
    if (/Umfang/.test(f)) {
      const [u, a, c] = alle(f, `${Z} cm`).map(([x]) => wert(x));
      return nah(a + c + 2 * t.a, u) && t.a > (a - c) / 2;
    }
    const o = angaben(f);
    if (o.c != null) return nah(o.c + 2 * t.a, o.a);
    const [a, u] = alle(f, `${Z} cm`).map(([x]) => wert(x));
    return nah(t.a + 2 * u, a) && t.a > 0;
  },
  "v8-drachen": t => {
    const f = glatt(t.f);
    const o = angaben(f);
    if (t.b) {
      const E = ecken4(t.b);
      const [a, b] = alle(/aria-label="([^"]*)"/.exec(t.b)[1], `[ab] = ${Z} cm`).map(([x]) => wert(x));
      const m = stueck(E, "a") / a;
      if (!nah(stueck(E, "b") / m, b, 0.05)) return false;
      const k = gefragt(t);
      return k
        ? nah(stueck(E, k) / m, t.a, 0.05)
        : nah(["a", "b", "c", "d"].reduce((n, k) => n + stueck(E, k), 0) / m, t.a, 0.12);
    }
    if (/Diagonale f/.test(f)) return nah(wert(/BD ist ([\d,]+) cm/.exec(f)[1]), 2 * t.a);
    if (/Welche Diagonale/.test(f))
      return o.a == o.b && o.c == o.d
        ? /^BD/.test(t.w[t.a])
        : o.a == o.d && o.b == o.c && /^AC/.test(t.w[t.a]);
    if (/Was stimmt immer/.test(f))
      return glatt(t.w[t.a]) == (/BD die/.test(f) ? "α = γ und a = b" : "β = δ und a = d");
    if (/zwischen AC und b/.test(f)) return nah(o.α / 2 + o.β + t.a, 180) && 360 - o.α - 2 * o.β > 20;
    return /ist β/.test(f.slice(-9))
      ? nah(o.α + o.γ + 2 * t.a, 360)
      : nah(o.α + 2 * o.β + t.a, 360) && t.a > 0 && t.a < 180;
  },
  "v8-parallel": t => {
    const f = glatt(t.f);
    if (t.b) {
      const E = ecken4(t.b);
      const k = gefragt(t);
      const [a, b] = alle(/aria-label="([^"]*)"/.exec(t.b)[1], `[ab] = ${Z} cm`).map(([x]) => wert(x));
      const m = stueck(E, "a") / a;
      return (
        par(E, "a", "c") &&
        par(E, "b", "d") &&
        nah(stueck(E, "b") / m, b, 0.06) &&
        (W4.includes(k) ? Math.abs(stueck(E, k) - t.a) < 1.5 : nah(stueck(E, k) / m, t.a, 0.06))
      );
    }
    const L = alle(f, `${Z} cm`).map(([x]) => wert(x));
    if (/schneiden sich/.test(f))
      return /Wie lang ist die Diagonale/.test(f) ? nah(t.a, 2 * L[0]) : nah(2 * t.a, L[0]);
    if (/Raute.*Umfang\?$|Umfang\?$/.test(f)) return t.a == 4 * L[0];
    if (/Raute hat den Umfang/.test(f)) return 4 * t.a == L[0];
    if (/Parallelogramm hat den Umfang/.test(f)) return 2 * (t.a + L[1]) == L[0];
    if (/größer als/.test(f)) {
      const [, p, d, q] = /ist ([α-δ]) um (\d+)° größer als ([α-δ])/.exec(f);
      const g = gefragt(t);
      const x = g == p ? t.a : t.a + wert(d);
      return x + (x - d) == 180 && [p, q].includes(g) && Math.abs(W4.indexOf(p) - W4.indexOf(q)) % 2 == 1;
    }
    if (/-mal so groß/.test(f)) return t.a * (1 + wert(/(\d)-mal/.exec(f)[1])) == 180;
    if (/teilt ihn/.test(f)) return 2 * t.a == wert(/α = (\d+)°/.exec(f)[1]);
    // Raute mit 60°: Diagonale aus Koordinaten
    const D = [L[0] * Math.cos(rad(60)), L[0] * Math.sin(rad(60))];
    return /60°/.test(f) && nah(weit(D, [L[0], 0]), t.a);
  },
  "v8-punkte": t => {
    const f = glatt(t.f);
    if (t.art == "gitter") {
      const E = { ...t.E, ...t.a };
      const X = t.zieh;
      const [[x0, y0], [x1, y1]] = t.um;
      return (
        [0, 1].every(i => E.A[i] + E.C[i] == E.B[i] + E.D[i]) &&
        konvex4(E) &&
        t.E[X].join() != t.a[X].join() &&
        V.every(Y => E[Y][0] > x0 && E[Y][0] < x1 && E[Y][1] > y0 && E[Y][1] < y1) &&
        /Parallelogramm muss/.test(t.tipp({ ...E, [X]: [E[X][0] + 1, E[X][1]] }))
      );
    }
    const P = Object.fromEntries(
      alle(f, `([A-DM])[(]${Z}[|]${Z}[)]`).map(([X, x, y]) => [X, [wert(x), wert(y)]]),
    );
    if (t.w) {
      const ja = [0, 1].every(i => P.A[i] + P.C[i] == P.B[i] + P.D[i]);
      return Object.keys(P).length == 4 && t.w[t.a] == (ja ? "Ja" : "Nein");
    }
    const Q = punkt(t.a.slice(1, -1));
    if (/welchem Punkt M/.test(f))
      return [0, 1].every(i => 2 * Q[i] == P.A[i] + P.C[i] && 2 * Q[i] == P.B[i] + P.D[i]);
    const X = /Berechne ([A-D])/.exec(f)[1];
    if (P.M) {
      const Y = Object.keys(P).find(k => k != "M");
      return ["AC", "CA", "BD", "DB"].includes(X + Y) && [0, 1].every(i => Q[i] + P[Y][i] == 2 * P.M[i]);
    }
    P[X] = Q;
    return Object.keys(P).length == 4 && konvex4(P) && [0, 1].every(i => P.A[i] + P.C[i] == P.B[i] + P.D[i]);
  },
  "v8-haus": t => {
    // Der genaueste Name, aus Steigungen und Längenquadraten
    const genau = E => {
      const L = V.map(X => E[X]);
      if (!konvex4(E)) return "";
      const s = L.map((P, i) => [L[(i + 1) % 4][0] - P[0], L[(i + 1) % 4][1] - P[1]]);
      const q = s.map(([x, y]) => x * x + y * y);
      const kreuz = (u, v) => u[0] * v[1] - u[1] * v[0];
      const ac = kreuz(s[0], s[2]) == 0;
      const bd = kreuz(s[1], s[3]) == 0;
      const recht = s.every((u, i) => u[0] * s[(i + 1) % 4][0] + u[1] * s[(i + 1) % 4][1] == 0);
      const gleich = q.every(x => x == q[0]);
      if (recht) return gleich ? "Quadrat" : "Rechteck";
      if (gleich) return "Raute";
      if (ac && bd) return "Parallelogramm";
      if ((ac && q[1] == q[3]) || (bd && q[0] == q[2])) return "gleichschenkliges Trapez";
      if (ac || bd) return "Trapez";
      if ((q[0] == q[1] && q[2] == q[3]) || (q[1] == q[2] && q[3] == q[0])) return "Drachenviereck";
      return "allgemeines Viereck";
    };
    if (t.b) {
      const E = Object.fromEntries(
        [...t.b.matchAll(/([A-D])\((\d+)\|(\d+)\)/g)].map(m => [m[1], [+m[2], +m[3]]]),
      );
      return genau(E) == t.w[t.a] && !t.w.some((n, i) => i != t.a && n == genau(E));
    }
    if (t.art == "gitter")
      return t.ok(t.a) && !t.ok(t.E) && V.every(X => t.a[X][0] <= 10 && t.a[X][1] <= 6) && genau(t.a) != "";
    return t.w.length >= 3;
  },
});

// Stimmen Rechnungen, die in einem Text stehen? 3 + 4 = 7, 180° − 40° − 60° = 80°, (180° − 40°) : 2 = 70°
function stimmen(text) {
  const s = glatt(text);
  for (const [l, r] of alle(
    s,
    `((?:[(]?${Z.slice(1, -1)}°?[)]?(?: [+−·:] ))+[(]?${Z.slice(1, -1)}°?[)]?) = ${Z}`,
  )) {
    const t = l.replace(/°/g, "").replace(/,/g, ".").replace(/−/g, "-").replace(/·/g, "*").replace(/:/g, "/");
    if ((t.match(/\(/g) || []).length != (t.match(/\)/g) || []).length) continue;
    if (!nah(eval(t), wert(r), 1e-6)) return false;
  }
  return true;
}

let fehler = 0;
let m2;
const nur = process.argv.slice(2);
for (const id of Object.keys(U)) {
  if (nur.length && !nur.includes(id)) continue;
  if (!PRUEFE[id]) {
    console.log(id, "hat noch keine Prüfung");
    fehler++;
    continue;
  }
  U[id].stufen.forEach((f, s) => {
    const arten = new Set();
    const muster = new Set();
    for (let i = 0; i < N; i++) {
      const t = f();
      const bad = [];
      arten.add(t.art || (t.w ? "wahl" : "zahl"));
      muster.add(t.f + (t.b || "") + (t.w || []).join() + JSON.stringify(t.brett?.stuecke || ""));
      const T = [
        t.f,
        t.h,
        t.l,
        t.g,
        ...(t.w || []),
        ...(t.x || []).map(x => x[1]),
        ...(t.s || []).map(x => x[0]),
        ...(t.falsch || []),
      ];
      if (!t.f || !t.h || !t.l) bad.push("Text fehlt");
      if ([...T, t.b].some(x => x && /undefined|NaN|null|\[object|Infinity/.test(x)))
        bad.push("kaputter Text");
      // Nach dem Entfernen aller Tags darf kein Rest von einem übrig bleiben, zum Beispiel <span ohne Leerzeichen danach
      const knopf = [...Object.values(t.brett?.text || {}), ...(t.brett?.dazu || []).map(x => x.text)];
      if (
        [...T, t.b, ...knopf].some(
          x =>
            x &&
            /<[^ =\d]/.test(String(x).replace(/<\/?[a-z][a-z0-9]*(?: [a-zA-Z-]+(?:="[^"]*")?)* ?\/?>/gi, "")),
        )
      )
        bad.push("kaputtes HTML");
      if (T.some(x => x && (/  | ,|\.\.|\d\.\d/.test(glatt(x)) || /(^|[^\w])-\d/.test(glatt(x)))))
        bad.push("unschöner Text");
      if (T.some(x => x && !stimmen(x))) bad.push("Rechnung im Text stimmt nicht");
      if (t.w && new Set(t.w).size != t.w.length) bad.push("doppelte Auswahl");
      if (t.w && !Array.isArray(t.a) && !(t.a >= 0 && t.a < t.w.length)) bad.push("keine richtige Antwort");
      if ((t.x || []).some(([v]) => v == t.a)) bad.push("typischer Fehler ist richtig");
      if (!t.art && !t.w && !Number.isInteger(t.a)) bad.push("Feld nimmt nur ganze Zahlen");
      try {
        if (!PRUEFE[id](t)) bad.push("falsch gerechnet");
      } catch (e) {
        bad.push("Prüfung: " + e.message);
      }
      if (bad.length && ++fehler < 14)
        console.log(
          id,
          "★".repeat(s + 1),
          bad.join(", "),
          "|",
          glatt(t.f),
          "| a =",
          JSON.stringify(t.a),
          (t.w || []).map(glatt).join(" / "),
          t.brett ? JSON.stringify(t.brett.stuecke) : "",
        );
    }
    console.log(
      `${id} ${"★".repeat(s + 1)}: ${N} geprüft, ${muster.size} verschiedene, ${[...arten].join("/")}`,
    );
  });
}
console.log(fehler ? `${fehler} Fehler` : "Alles richtig.");
process.exit(fehler ? 1 : 0);

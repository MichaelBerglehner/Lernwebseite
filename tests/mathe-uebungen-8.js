/* Rechnet die Übungen aus js/mathe/uebungen-8-….js nach: jede Stufe zweitausend Mal, mit eigenen Rechenwegen. Zeichnungen werden
   über ihre Punkte geprüft, nicht über die Zahlen aus der Übung.
   Aufruf im Ordner der Webseite: node tests/mathe-uebungen-8.js            alle Übungen
                                  node tests/mathe-uebungen-8.js d8-gibts   nur diese */
const fs = require("fs");
const MZ = require("../js/mathe/zahl.js");
const GEO = require("../js/mathe/geo.js");
const ORT = __dirname + "/../js/mathe/";
const N = 2000;
const U = {};
const TRAINING = { neu: (id, o) => (U[id] = o), FELDER: {} };
for (const d of fs.readdirSync(ORT).filter(d => /^uebungen-8/.test(d)))
  new Function("MZ", "GEO", "TRAINING", fs.readFileSync(ORT + d, "utf8"))(MZ, GEO, TRAINING);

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

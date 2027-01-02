/* Terme: lesen, vereinfachen, vergleichen und schön schreiben. Kommt beim Rechnen ohne Webseite aus.

   Ein Term steht überall so da, wie man ihn liest: "3x² − 2xy + 5", "(2x + 3)² · y⁴", "12x²y : 4x", "[3 − (x + 1)]".
   Zahlen dürfen Komma haben. Geht beim Lesen etwas schief, wirft TERM.lies einen Fehler mit einem Satz für das Kind (e.m).

   TERM.lies("2x · 3y")            Aufbau des Terms, für alles Weitere darf man aber auch gleich den Text nehmen
   TERM.poly(t)                    ausgerechnet: Map, zum Beispiel "x1y1" -> [6, 1] für 6xy
   TERM.gleich(t, u)               Haben beide immer denselben Wert?
   TERM.einfach(t)                 so weit wie möglich vereinfacht geschrieben: "6xy"
   TERM.fertig(t)                  null, wenn der Term fertig vereinfacht ist, sonst ein Satz, was noch zu tun ist
   TERM.zerlegt(t, soll)           Ist t ein Produkt mit denselben Faktoren wie soll? Ergebnis wie bei fertig
   TERM.wert(t, { x: 2, y: 3 })    Zahl, wenn man einsetzt
   TERM.tipp(soll, ist)            ein Satz dazu, welches Glied nicht stimmt
   TERM.html(text)                 schreibt alle Hochzahlen in einem Text hoch: x⁴ wird zu x<sup>4</sup>
   TERM.zeig(t)                    Term mit Hochzahlen, feste Leerzeichen in kurzen Gliedern
   TERM.reihe([[7, "x²"], [-5, "x"]])     7x² − 5x, in genau dieser Reihenfolge
   TERM.betrag(-5, "x")            5x, also ohne das Vorzeichen
   TERM.gl("2x + 3 = x − 1")       Gleichung: { links, rechts, art: "eine" | "keine" | "alle" | "mehr", x: [2, 1] } */
const TERM = (() => {
  /* ---------- Brüche: [Zähler, Nenner], gekürzt, Nenner positiv ---------- */
  const ggt = (a, b) => (b ? ggt(b, a % b) : Math.abs(a));
  const br = (z, n = 1) => {
    const g = (ggt(z, n) || 1) * (n < 0 ? -1 : 1);
    return [z / g || 0, n / g];
  };
  const bplus = (p, q) => br(p[0] * q[1] + q[0] * p[1], p[1] * q[1]);
  const bmal = (p, q) => br(p[0] * q[0], p[1] * q[1]);
  const bneg = p => [-p[0] || 0, p[1]];
  const zahlwert = p => p[0] / p[1];
  const liesZahl = s => {
    const [g, k = ""] = s.split(",");
    return br(+(g + k), 10 ** k.length);
  };
  // 0,75 oder 3/4. Ein Bruch kommt nur, wenn er sich nicht als kurze Kommazahl schreiben lässt
  const zahl = ([z, n]) => {
    let m = n;
    for (const t of [2, 5]) while (m % t == 0) m /= t;
    const v = Math.abs(z) / n;
    const s = m == 1 ? String(Math.round(v * 1e6) / 1e6).replace(".", ",") : `${Math.abs(z)}/${n}`;
    return (z < 0 ? "−" : "") + s;
  };

  /* ---------- Lesen ---------- */
  const HOCH = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  const hoch = n => [...String(n)].map(c => HOCH[c]).join("");
  const fehler = m => {
    throw Object.assign(new Error(m), { m });
  };
  const normal = s =>
    String(s)
      .replace(/<sup>(\d+)<\/sup>/g, (_, n) => hoch(n))
      .replace(/\^(\d+)/g, (_, n) => hoch(n))
      .replace(/[\s\u00a0\u202f]/g, "")
      .replace(/[*×•⋅]/g, "·")
      .replace(/[-–]/g, "−")
      .replace(/÷/g, ":")
      .replace(/(\d)\.(?=\d)/g, "$1,")
      .replace(/\[/g, "[")
      .toLowerCase();

  function zerlege(s) {
    const T = [];
    const t = normal(s);
    for (let i = 0; i < t.length;) {
      const r = t.slice(i);
      const n = /^\d+(?:,\d+)?/.exec(r)?.[0];
      const h = /^[⁰¹²³⁴⁵⁶⁷⁸⁹]+/.exec(r)?.[0];
      if (n) T.push({ t: "n", v: liesZahl(n), roh: n });
      else if (h) T.push({ t: "h", n: +[...h].map(c => HOCH.indexOf(c)).join("") });
      else if (/^[a-z]/.test(r)) T.push({ t: "v", n: r[0] });
      else if ("+−·:/()[]".includes(r[0])) T.push({ t: r[0] });
      else if (r[0] == "^") fehler("Nach dem Zeichen ^ fehlt die Hochzahl.");
      else if (r[0] == ",") fehler("Vor und nach dem Komma steht immer eine Ziffer, zum Beispiel 0,5.");
      else fehler(`Das Zeichen ${r[0]} gehört nicht in einen Term.`);
      i += (n || h || r[0]).length;
    }
    return T;
  }

  function lies(s) {
    if (typeof s != "string") return s;
    const T = zerlege(s);
    if (!T.length) fehler("Schreib zuerst einen Term hinein.");
    let i = 0;
    const da = (...Z) => i < T.length && Z.includes(T[i].t);
    const ZU = { "(": ")", "[": "]" };

    function summe() {
      const L = [];
      do {
        let neg = false;
        if (da("+", "−")) neg = T[i++].t == "−";
        else if (L.length) break;
        if (da("+", "−"))
          fehler("Zwei Vorzeichen stehen direkt hintereinander. Setz um das zweite eine Klammer.");
        const p = produkt();
        L.push(neg ? { t: "−", a: p } : p);
      } while (da("+", "−"));
      return L.length == 1 ? L[0] : { t: "+", L };
    }
    // Was ohne Zeichen nebeneinandersteht, gehört zusammen: 12x²y : 4x teilt durch 4x
    function block() {
      const F = [{ op: "·", a: potenz() }];
      while (da("n", "v", "(", "[")) {
        if (da("n"))
          fehler(
            T[i - 1].t == "v"
              ? `Die Zahl steht vor der Variablen: ${T[i].roh}${T[i - 1].n}. Oder meinst du eine Hochzahl?`
              : "Hier fehlt ein Rechenzeichen.",
          );
        F.push({ op: "·", a: potenz() });
      }
      return F;
    }
    function produkt() {
      const F = block();
      while (da("·", ":", "/")) {
        const op = T[i++].t == "·" ? "·" : ":";
        if (da("−", "+"))
          fehler(
            "Nach · und : darf kein Vorzeichen direkt stehen. Setz eine Klammer, zum Beispiel 2 · (−3).",
          );
        const G = block();
        if (op == "·") F.push(...G);
        else F.push({ op, a: G.length == 1 ? G[0].a : { t: "·", F: G } });
      }
      return F.length == 1 ? F[0].a : { t: "·", F };
    }
    function potenz() {
      const a = basis();
      if (!da("h")) return a;
      const { n } = T[i++];
      if (da("h")) fehler("Hier stehen zwei Hochzahlen hintereinander.");
      return { t: "^", a, n };
    }
    function basis() {
      if (i >= T.length) fehler("Am Ende fehlt noch etwas.");
      const x = T[i++];
      if (x.t == "n") return { t: "n", v: x.v };
      if (x.t == "v") return { t: "v", n: x.n };
      if (x.t in ZU) {
        if (da(ZU[x.t])) fehler("Die Klammer ist leer.");
        const a = summe();
        if (!da(ZU[x.t])) fehler("Eine Klammer ist noch offen.");
        i++;
        return { t: "(", a, eckig: x.t == "[" };
      }
      if (x.t == "h") fehler("Vor der Hochzahl fehlt etwas.");
      if (x.t == ")" || x.t == "]") fehler("Eine Klammer geht zu, die nicht aufgeht.");
      return fehler("Hier fehlt eine Zahl oder eine Variable.");
    }

    const a = summe();
    if (i < T.length)
      fehler(
        da(")", "]") ? "Eine Klammer geht zu, die nicht aufgeht." : "Dieser Term lässt sich so nicht lesen.",
      );
    return a;
  }

  /* ---------- Ausrechnen: Map Schlüssel -> Bruch. Schlüssel "x2y1" heißt x²y, "" ist die Zahl ohne Variable ---------- */
  const teile = k => [...k.matchAll(/([a-z])(-?\d+)/g)].map(m => [m[1], +m[2]]);
  const schluessel = O =>
    Object.keys(O)
      .filter(v => O[v])
      .sort()
      .map(v => v + O[v])
      .join("");
  const kmal = (k, l, f = 1) => {
    const O = {};
    for (const [v, n] of teile(k)) O[v] = n;
    for (const [v, n] of teile(l)) O[v] = (O[v] || 0) + f * n;
    return schluessel(O);
  };
  const dazu = (M, k, b) => {
    const s = bplus(M.get(k) || [0, 1], b);
    if (s[0]) M.set(k, s);
    else M.delete(k);
    return M;
  };
  const pplus = (p, q, f = [1, 1]) => {
    const M = new Map(p);
    for (const [k, b] of q) dazu(M, k, bmal(b, f));
    return M;
  };
  const pmal = (p, q) => {
    const M = new Map();
    for (const [k, b] of p) for (const [l, c] of q) dazu(M, kmal(k, l), bmal(b, c));
    return M;
  };
  const EINS = () => new Map([["", [1, 1]]]);
  const pdurch = (p, q) => {
    if (q.size != 1) fehler("Durch eine Summe kann man hier nicht teilen.");
    const [[l, c]] = q;
    const M = new Map();
    for (const [k, b] of p) dazu(M, kmal(k, l, -1), bmal(b, br(c[1], c[0])));
    return M;
  };

  function poly(t) {
    if (t instanceof Map) return t;
    const a = lies(t);
    switch (a.t) {
      case "n":
        return a.v[0] ? new Map([["", a.v]]) : new Map();
      case "v":
        return new Map([[a.n + "1", [1, 1]]]);
      case "(":
        return poly(a.a);
      case "−":
        return pplus(new Map(), poly(a.a), [-1, 1]);
      case "+":
        return a.L.reduce((M, x) => pplus(M, poly(x)), new Map());
      case "^": {
        const b = poly(a.a);
        let M = EINS();
        for (let n = 0; n < a.n; n++) M = pmal(M, b);
        return M;
      }
      default:
        return a.F.reduce((M, f) => (f.op == "·" ? pmal(M, poly(f.a)) : pdurch(M, poly(f.a))), EINS());
    }
  }

  const pgleich = (p, q) =>
    p.size == q.size && [...p].every(([k, b]) => q.has(k) && q.get(k)[0] == b[0] && q.get(k)[1] == b[1]);
  const gleich = (t, u) => pgleich(poly(t), poly(u));

  const wert = (t, O) => {
    let s = 0;
    for (const [k, b] of poly(t)) s += teile(k).reduce((n, [v, e]) => n * O[v] ** e, zahlwert(b));
    return Math.round(s * 1e9) / 1e9;
  };

  /* ---------- Schreiben ---------- */
  const grad = k => teile(k).reduce((n, [, e]) => n + e, 0);
  // Höchste Potenz zuerst, dann nach dem Alphabet: x², xy, y², x, y, Zahl
  const reihenfolge = (k, l) => {
    if (grad(k) != grad(l)) return grad(l) - grad(k);
    const [K, L] = [teile(k), teile(l)].map(Object.fromEntries);
    for (const v of [...new Set([...Object.keys(K), ...Object.keys(L)])].sort())
      if ((K[v] || 0) != (L[v] || 0)) return (L[v] || 0) - (K[v] || 0);
    return 0;
  };
  const variablen = k =>
    teile(k)
      .map(([v, e]) => v + (e == 1 ? "" : hoch(e)))
      .join("");
  const glied = (k, b) => {
    const v = variablen(k);
    const n = zahl([Math.abs(b[0]), b[1]]);
    return v && n == "1" ? v : n + v;
  };
  const einfach = t => {
    const M = poly(t);
    if (!M.size) return "0";
    return [...M]
      .sort(([k], [l]) => reihenfolge(k, l))
      .map(([k, b], i) => (b[0] < 0 ? (i ? " − " : "−") : i ? " + " : "") + glied(k, b))
      .join("");
  };

  /* ---------- Ist der Term fertig? ---------- */
  const ohneMinus = a => (a.t == "−" ? a.a : a);
  // Ein einzelnes Glied wie −3x²y. Zurück kommt null oder was daran noch zu tun ist
  function gliedFertig(a) {
    const g = ohneMinus(a);
    const F = g.t == "·" ? g.F : [{ op: "·", a: g }];
    if (F.some(f => f.a.t == "(" || (f.a.t == "^" && f.a.a.t == "("))) return "Löse noch alle Klammern auf.";
    if (F.some(f => f.op == ":")) return "Teile noch.";
    if (F.some(f => f.a.t == "^" && f.a.a.t == "n")) return "Rechne die Potenz noch aus.";
    const Z = F.filter(f => f.a.t == "n");
    const V = F.filter(f => f.a.t != "n").map(f => (f.a.t == "v" ? f.a.n : f.a.a.n));
    if (Z.length > 1) return "Multipliziere noch die Zahlen.";
    if (new Set(V).size < V.length) return "Schreib gleiche Variablen als Potenz, zum Beispiel x · x = x².";
    if (Z.length && F[0].a.t != "n") return "Schreib die Zahl nach vorne.";
    if (Z.length && !Z[0].a.v[0]) return "Ein Glied mit 0 kannst du weglassen.";
    if (V.length && Z[0]?.a.v.join() == "1,1") return `Statt 1${V[0]} schreibt man nur ${V[0]}.`;
    return null;
  }
  function fertig(t) {
    const a = lies(t);
    if (a.t == "(" || (a.t == "−" && a.a.t == "(")) return "Löse noch alle Klammern auf.";
    const L = a.t == "+" ? a.L : [a];
    for (const g of L) {
      const m = gliedFertig(g);
      if (m && !(L.length == 1 && /mit 0/.test(m))) return m;
    }
    const K = L.map(g => [...poly(g).keys()][0]);
    if (new Set(K).size < K.length) return "Fass noch gleichartige Glieder zusammen.";
    return null;
  }

  /* ---------- Produkte: gleiche Faktoren? ---------- */
  // Inhalt einer Summe: größte Zahl und Variablen, die in allen Gliedern stecken
  function inhalt(M) {
    const L = [...M];
    const n = L.reduce((g, [, b]) => (g * b[1]) / ggt(g, b[1]), 1);
    const z = L.reduce((g, [, b]) => ggt(g, (b[0] * n) / b[1]), 0);
    const O = {};
    teile(L[0][0]).forEach(([v, e]) => {
      O[v] = Math.min(e, ...L.map(([k]) => Object.fromEntries(teile(k))[v] || 0));
    });
    return new Map([[schluessel(O), br(z, n)]]);
  }
  // Alle Faktoren: Zahl und Variablen in einem, dazu die Klammern mit einer Summe
  function faktoren(t) {
    let v = EINS();
    const K = [];
    (function sammle(a) {
      if (a.t == "−") {
        v = pmal(v, new Map([["", [-1, 1]]]));
        return sammle(a.a);
      }
      if (a.t == "·") return a.F.forEach(f => sammle(f.a));
      if (a.t == "^") {
        for (let i = 0; i < a.n; i++) sammle(a.a);
        return;
      }
      if (a.t == "(" && a.a.t != "+") return sammle(a.a);
      const M = poly(a);
      if (M.size < 2) {
        v = pmal(v, M);
        return;
      }
      K.push(einfach(M)); // was in der Klammer noch gemeinsam ist, zählt nicht als ausgeklammert
    })(lies(t));
    return { vorne: einfach(v), klammern: K.sort() };
  }
  // Bis auf das Vorzeichen gleich: (3 − x) und (x − 3) zählen als derselbe Faktor
  const ohneVorzeichen = s => {
    const M = poly(s);
    const vorne = [...M].sort(([k], [l]) => reihenfolge(k, l))[0][1];
    return vorne[0] < 0 ? einfach(pplus(new Map(), M, [-1, 1])) : einfach(M);
  };
  function zerlegt(t, soll) {
    const a = lies(t);
    const kern = ohneMinus(a);
    if (kern.t == "+" || (kern.t == "(" && a.t != "−"))
      return "Das ist noch eine Summe. Gesucht ist ein Produkt.";
    const [p, q] = [faktoren(a), faktoren(soll)];
    const k = x => x.klammern.map(ohneVorzeichen).sort().join("|");
    if (k(p) != k(q)) {
      const rest = p.klammern.some(s => {
        const i = [...inhalt(poly(s))][0];
        return i[0] || Math.abs(i[1][0]) != i[1][1];
      });
      return rest ? "In der Klammer steckt noch ein gemeinsamer Faktor." : "Zerlege noch weiter.";
    }
    if (kern.t == "·" && kern.F.some(f => f.a.t == "(" && f.a.a.t != "+"))
      return "Schreib den Faktor vor der Klammer kürzer.";
    return null;
  }

  /* ---------- Was stimmt nicht? ---------- */
  const mit = k => (k ? `mit ${variablen(k)}` : "ohne Variable");
  function tipp(soll, ist) {
    const [S, I] = [poly(soll), poly(ist)];
    const K = [...new Set([...S.keys(), ...I.keys()])].sort(reihenfolge);
    const falsch = K.filter(k => {
      const [b, c] = [S.get(k) || [0, 1], I.get(k) || [0, 1]];
      return b[0] != c[0] || b[1] != c[1];
    });
    if (!falsch.length) return "";
    const gegen = falsch.filter(
      k => S.has(k) && I.has(k) && S.get(k)[0] == -I.get(k)[0] && S.get(k)[1] == I.get(k)[1],
    );
    if (gegen.length == falsch.length)
      return gegen.length == 1
        ? `Fast! Nur beim Glied ${mit(gegen[0])} stimmt das Vorzeichen nicht.`
        : "Die Zahlen stimmen, aber die Vorzeichen noch nicht alle.";
    const fehlt = falsch.filter(k => S.has(k) && !I.has(k));
    const zuviel = falsch.filter(k => !S.has(k) && I.has(k));
    if (fehlt.length == 1 && falsch.length == 1) return `Es fehlt noch das Glied ${mit(fehlt[0])}.`;
    if (zuviel.length == 1 && falsch.length == 1) return `Ein Glied ${mit(zuviel[0])} gibt es hier nicht.`;
    if (falsch.length == 1) return `Rechne beim Glied ${mit(falsch[0])} noch einmal nach. Der Rest stimmt.`;
    return "";
  }

  /* ---------- Gleichungen mit x ---------- */
  function gl(s) {
    const T = normal(s).split("=");
    if (T.length != 2)
      fehler(
        T.length < 2 ? "Hier fehlt das Gleichheitszeichen." : "Da steht mehr als ein Gleichheitszeichen.",
      );
    if (!T[0] || !T[1]) fehler("Auf einer Seite der Gleichung fehlt noch etwas.");
    const [links, rechts] = T.map(lies);
    const D = pplus(poly(links), poly(rechts), [-1, 1]);
    const V = [...new Set([...D.keys()].flatMap(k => teile(k).map(([v]) => v)))];
    if (!D.size) return { links, rechts, art: "alle" };
    if (!V.length) return { links, rechts, art: "keine" };
    if (V.length > 1 || [...D.keys()].some(k => grad(k) > 1)) return { links, rechts, art: "mehr", D };
    const m = D.get(V[0] + "1");
    const n = D.get("") || [0, 1];
    return { links, rechts, art: "eine", v: V[0], x: bmal(bneg(n), br(m[1], m[0])) };
  }

  /* ---------- Anzeigen ---------- */
  // Die Schrift kennt nur ¹, ² und ³. Kommt eine andere Hochzahl vor, werden alle klein hochgestellt, damit sie gleich aussehen
  const html = s =>
    !/[⁰⁴-⁹]/.test(s)
      ? String(s)
      : String(s).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, h => `<sup>${[...h].map(c => HOCH.indexOf(c)).join("")}</sup>`);
  const zeig = t => html((typeof t == "string" ? t : einfach(t)).replace(/ ([·:]) /g, "\u00a0$1\u00a0"));
  const betrag = (n, v = "") => {
    const b = String(Math.round(Math.abs(n) * 1000) / 1000).replace(".", ",");
    return v && b == "1" ? v : b + v;
  };
  const reihe = L =>
    L.filter(([n]) => n)
      .map(([n, v], i) => (n < 0 ? (i ? " − " : "−") : i ? " + " : "") + betrag(n, v))
      .join("") || "0";

  return {
    lies,
    poly,
    gleich,
    einfach,
    fertig,
    zerlegt,
    faktoren,
    wert,
    tipp,
    gl,
    html,
    zeig,
    hoch,
    betrag,
    reihe,
    zahl,
    br,
    glied,
    teile,
    reihenfolge,
    zahlwert,
    normal,
  };
})();
if (typeof module != "undefined") module.exports = TERM;

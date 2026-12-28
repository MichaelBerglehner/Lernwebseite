/* Ein kleines Python für den Browser: führt Übungsprogramme aus, ohne dass etwas installiert oder verschickt
   wird.
   Kann: Variablen, print, input, int, float, str, round, len, range, sum, min, max, abs, sorted,
   if/elif/else, while, for, break, continue, Listen, Tupel, Wörterbücher, Funktionen,
   f-Strings, Textmethoden, random und math. Fehlermeldungen sind auf Deutsch und nennen die Zeile.
   PYTHON.starte(Programm, {aus: Text => …, ein: async Frage => Antwort, halt: () => bool}) führt ein Programm
   aus.
   PYTHON.teste(Programm, [{ein: ["3"], aus: ["9"]}, {fn: "flaeche", mit: [3, 4], gibt: 12}]) prüft es und
   meldet den ersten Fehler. */
const PYTHON = (() => {
  class Fehler extends Error {
    constructor(t, z) {
      super(t);
      this.zeile = z;
    }
  }

  class Kommazahl {
    constructor(v) {
      this.v = v;
    }
  }

  class Tupel {
    constructor(a) {
      this.a = a;
    }
  }

  class Funktion {
    constructor(n, p, k, v) {
      Object.assign(this, { n, p, k, v });
    }
  }

  class Bereich {
    constructor(a, b, s) {
      Object.assign(this, { a, b, s });
    }
    get length() {
      return Math.max(0, Math.ceil((this.b - this.a) / this.s));
    }
  }

  const istK = x => x instanceof Kommazahl;
  const istZahl = x => typeof x == "number" || typeof x == "boolean" || istK(x);
  const N = x => (istK(x) ? x.v : +x);

  /* ---------- Text in Bausteine zerlegen ---------- */
  const WORT = new Set(
    "if elif else while for in def return break continue pass and or not True False None import from is global".split(" "),
  );

  function zerlege(q) {
    const Z = q.replace(/\r/g, "").replace(/\t/g, "    ").split("\n");
    const T = [];
    const E = [0];
    let tiefe = 0;
    Z.forEach((zeile, i) => {
      const z = i + 1;
      let p = 0;
      if (!tiefe) {
        const inh = zeile.replace(/^\s+/, "");
        if (!inh || inh[0] == "#") return;
        const e = zeile.length - inh.length;
        if (e > E.at(-1)) {
          const v = T.filter(t => t.a != "nl").at(-1);
          if (v && v.w != ":") {
            const a = T.find(t => t.z == v.z && t.a != "ein" && t.a != "aus");
            if (["if", "elif", "else", "while", "for", "def"].includes(a?.w)) {
              throw new Fehler(`Am Ende der Zeile mit ${a.w} fehlt ein Doppelpunkt.`, v.z);
            }
          }
          if (v?.w != ":") {
            throw new Fehler(
              T.length
                ? "Diese Zeile ist zu weit eingerückt."
                : "Die erste Zeile darf nicht eingerückt sein.",
              z,
            );
          }
          E.push(e);
          T.push({ a: "ein", z });
        } else {
          while (e < E.at(-1)) {
            E.pop();
            T.push({ a: "aus", z });
          }
          if (e != E.at(-1)) {
            throw new Fehler(
              "Die Einrückung passt nicht zu den Zeilen darüber. Nimm immer vier Leerzeichen.",
              z,
            );
          }
        }
        p = e;
      }
      while (p < zeile.length) {
        const r = zeile.slice(p);
        let m;
        if ((m = /^\s+/.exec(r))) {
          p += m[0].length;
          continue;
        }
        if (r[0] == "#") break;
        if ((m = /^(\d+\.\d*|\.\d+)([eE][+-]?\d+)?|^\d+[eE][+-]?\d+/.exec(r))) {
          T.push({ a: "zahl", w: new Kommazahl(+m[0]), z });
          p += m[0].length;
          continue;
        }
        if ((m = /^\d+/.exec(r))) {
          if (/^,\d/.test(r.slice(m[0].length)) && !tiefe && T.at(-1)?.w == "=" && T.at(-3)?.w != ",") {
            throw new Fehler(
              `Kommazahlen schreibt man in Python mit Punkt: ${m[0]}.${/^,(\d+)/.exec(r.slice(m[0].length))[1]}`,
              z,
            );
          }
          if (/^[a-zA-Z_]/.test(r.slice(m[0].length))) {
            throw new Fehler("Ein Name darf nicht mit einer Ziffer beginnen.", z);
          }
          T.push({ a: "zahl", w: +m[0], z });
          p += m[0].length;
          continue;
        }
        if ((m = /^([fF]?)(["'„“”])/.exec(r))) {
          if (/[„“”]/.test(m[2])) throw new Fehler('Nimm gerade Anführungszeichen: "Text"', z);
          const s = m[1].length + 1;
          let t = "";
          let k = s;
          for (; ; k++) {
            if (k >= r.length) throw new Fehler("Hier fehlt das schließende Anführungszeichen.", z);
            if (r[k] == "\\") {
              t += { n: "\n", t: "\t" }[r[k + 1]] ?? r[k + 1];
              k++;
              continue;
            }
            if (r[k] == m[2]) break;
            t += r[k];
          }
          T.push({ a: "text", w: t, f: !!m[1], z });
          p += k + 1;
          continue;
        }
        if ((m = /^[A-Za-zÄÖÜäöüß_][\wÄÖÜäöüß]*/.exec(r))) {
          T.push({ a: WORT.has(m[0]) ? "wort" : "name", w: m[0], z });
          p += m[0].length;
          continue;
        }
        if ((m = /^(\*\*=|\/\/=|\*\*|\/\/|==|!=|<=|>=|\+=|-=|\*=|\/=|%=|[+\-*\/%<>=()\[\]{},:.])/.exec(r))) {
          if ("([{".includes(m[0])) tiefe++;
          if (")]}".includes(m[0])) tiefe = Math.max(0, tiefe - 1);
          T.push({ a: "op", w: m[0], z });
          p += m[0].length;
          continue;
        }
        throw new Fehler(
          {
            "−": "Das ist ein langer Strich. Nimm das normale Minus von der Tastatur.",
            "·": "Malnehmen schreibt man in Python mit *.",
            "²": "Quadrieren schreibt man in Python so: x**2",
            "≥": "Größer oder gleich schreibt man >=",
            "≤": "Kleiner oder gleich schreibt man <=",
            "!": "Ungleich schreibt man !=, verneinen mit not.",
          }[r[0]] || `Das Zeichen ${r[0]} kennt Python hier nicht.`,
          z,
        );
      }
      if (!tiefe) T.push({ a: "nl", z });
    });
    if (tiefe) throw new Fehler("Eine Klammer ist nicht geschlossen.", Z.length);
    while (E.length > 1) {
      E.pop();
      T.push({ a: "aus", z: Z.length });
    }
    T.push({ a: "ende", z: Z.length });
    return T;
  }

  /* ---------- Aus den Bausteinen einen Baum bauen ---------- */
  function lies(q) {
    const T = zerlege(q);
    let i = 0;
    const t = () => T[i];
    const ist = w => (T[i].a == "op" || T[i].a == "wort") && T[i].w === w;
    const nimm = w => ist(w) && T[i++];
    const F = (s, z) => {
      throw new Fehler(s, z || T[i].z);
    };
    const muss = (w, s) =>
      nimm(w) || F(s || `Hier fehlt ${w}`, T[i].a == "nl" || T[i].a == "ende" ? T[Math.max(0, i - 1)].z : 0);
    const block = wort => {
      if (!nimm(":")) {
        if (ist("=")) F(`Zum Vergleichen brauchst du zwei Gleichheitszeichen: ==`);
        F(`Am Ende der Zeile mit ${wort} fehlt ein Doppelpunkt.`, T[Math.max(0, i - 1)].z);
      }
      if (t().a != "nl") {
        const s = [einfach()];
        if (t().a == "nl") i++;
        return s;
      }
      i++;
      if (t().a != "ein") F(`Nach ${wort} … : muss die nächste Zeile eingerückt sein.`);
      i++;
      const L = [];
      while (t().a != "aus" && t().a != "ende") L.push(satz());
      if (t().a == "aus") i++;
      return L;
    };
    const satz = () => {
      const z = t().z;
      if (t().a == "ein") F("Diese Zeile ist eingerückt, gehört aber zu keinem Block.");
      if (nimm("if")) {
        const o = { n: "if", z, W: [] };
        let b = ausdruck();
        o.W.push([b, block("if")]);
        while (ist("elif")) {
          const zz = t().z;
          i++;
          b = ausdruck();
          o.W.push([b, block("elif"), zz]);
        }
        if (nimm("else")) o.sonst = block("else");
        return o;
      }
      if (ist("elif") || ist("else")) F(`Zu diesem ${t().w} fehlt ein if. Stimmt die Einrückung?`);
      if (nimm("while")) {
        const b = ausdruck();
        return { n: "while", z, b, k: block("while") };
      }
      if (nimm("for")) {
        const v = [name("Nach for steht ein Name, zum Beispiel: for i in range(5):")];
        while (nimm(",")) v.push(name());
        muss("in", "Hier fehlt in. So geht es: for i in range(5):");
        const e = ausdruck();
        return { n: "for", z, v, e, k: block("for") };
      }
      if (nimm("def")) {
        const n = name("Nach def steht der Name der Funktion.");
        muss("(", "Nach dem Namen der Funktion kommt eine Klammer: def " + n + "():");
        const p = [];
        while (!ist(")")) {
          const a = name("Hier wird ein Name für den Parameter erwartet.");
          p.push([a, nimm("=") ? ausdruck() : null]);
          if (!nimm(",")) break;
        }
        muss(")");
        return { n: "def", z, name: n, p, k: block("def") };
      }
      const s = einfach();
      if (t().a != "nl" && t().a != "ende") {
        if (ist(":")) F("Dieser Doppelpunkt gehört hier nicht hin.");
        if (ist("=")) F("Hier ist ein = zu viel.");
        F(
          t().a == "name" || t().a == "text" || t().a == "zahl"
            ? "Hier fehlt etwas zwischen den beiden Teilen, zum Beispiel ein Komma oder ein Rechenzeichen."
            : `Das ${t().w ?? ""} passt hier nicht.`,
        );
      }
      if (t().a == "nl") i++;
      return s;
    };
    const name = s => {
      if (t().a != "name") {
        F(
          s ||
            (t().a == "wort"
              ? `${t().w} ist ein festes Wort in Python und darf kein Name sein.`
              : "Hier wird ein Name erwartet."),
        );
      }
      return T[i++].w;
    };
    const einfach = () => {
      const z = t().z;
      for (const w of ["break", "continue", "pass"]) {
        if (nimm(w)) return { n: w, z };
      }
      if (nimm("return")) return { n: "return", z, e: t().a == "nl" || t().a == "ende" ? null : liste() };
      if (nimm("global")) {
        const v = [name()];
        while (nimm(",")) v.push(name());
        return { n: "global", z, v };
      }
      if (nimm("import")) {
        const m = name();
        return { n: "import", z, m };
      }
      if (nimm("from")) {
        const m = name();
        muss("import");
        const w = [];
        if (nimm("*")) {
          w.push("*");
        } else {
          w.push(name());
          while (nimm(",")) w.push(name());
        }
        return { n: "import", z, m, w };
      }
      const e = liste();
      if (ist("=")) {
        const Z = [e];
        while (nimm("=")) Z.push(liste());
        const w = Z.pop();
        Z.forEach(ziel);
        return { n: "setze", z, Z, w };
      }
      for (const o of ["+=", "-=", "*=", "/=", "//=", "%=", "**="]) {
        if (nimm(o)) {
          ziel(e);
          return { n: "dazu", z, ziel: e, o: o.slice(0, -1), w: liste() };
        }
      }
      return { n: "tu", z, e };
    };
    const ziel = e => {
      if (e.n == "tupel") return e.L.forEach(ziel);
      if (!["name", "stelle"].includes(e.n)) {
        F(
          e.n == "ruf"
            ? "Links vom = darf kein Funktionsaufruf stehen. Schreib zuerst den Namen: name = input()"
            : "Links vom = muss ein Name stehen.",
        );
      }
    };
    const liste = () => {
      const z = t().z;
      const e = ausdruck();
      if (!ist(",")) return e;
      const L = [e];
      while (nimm(",")) {
        if (t().a == "nl" || ist("=") || ist(")")) break;
        L.push(ausdruck());
      }
      return { n: "tupel", z, L };
    };
    const ausdruck = () => {
      const a = oder();
      if (ist("if")) {
        const z = t().z;
        i++;
        const b = oder();
        muss("else", "Hier fehlt else.");
        return { n: "wenn", z, a, b, c: ausdruck() };
      }
      return a;
    };
    const oder = () => {
      let a = und();
      while (ist("or")) {
        const z = T[i++].z;
        a = { n: "or", z, a, b: und() };
      }
      return a;
    };
    const und = () => {
      let a = nicht();
      while (ist("and")) {
        const z = T[i++].z;
        a = { n: "and", z, a, b: nicht() };
      }
      return a;
    };
    const nicht = () => {
      if (ist("not")) {
        const z = T[i++].z;
        return { n: "not", z, a: nicht() };
      }
      return vergleich();
    };
    const VO = ["==", "!=", "<=", ">=", "<", ">", "in", "not", "is"];
    const vergleich = () => {
      let a = summe();
      const R = [];
      while (VO.some(ist)) {
        const z = t().z;
        let o = T[i++].w;
        if (o == "not") {
          muss("in");
          o = "not in";
        }
        if (o == "is" && nimm("not")) o = "is not";
        if (ist("=")) F("Hier ist ein = zu viel.");
        R.push([o, summe(), z]);
      }
      if (!R.length) return a;
      return { n: "vgl", z: R[0][2], a, R };
    };
    const summe = () => {
      let a = mal();
      while (ist("+") || ist("-")) {
        const o = T[i++];
        a = { n: "rechne", z: o.z, o: o.w, a, b: mal() };
      }
      return a;
    };
    const mal = () => {
      let a = vor();
      while (["*", "/", "//", "%"].some(ist)) {
        const o = T[i++];
        a = { n: "rechne", z: o.z, o: o.w, a, b: vor() };
      }
      return a;
    };
    const vor = () => {
      if (ist("-") || ist("+")) {
        const o = T[i++];
        return { n: "vorz", z: o.z, o: o.w, a: vor() };
      }
      return hoch();
    };
    const hoch = () => {
      const a = nach();
      if (ist("**")) {
        const o = T[i++];
        return { n: "rechne", z: o.z, o: "**", a, b: vor() };
      }
      return a;
    };
    const nach = () => {
      let a = atom();
      for (;;) {
        const z = t().z;
        if (nimm("(")) {
          const A = [];
          const K = {};
          while (!ist(")")) {
            if (t().a == "name" && T[i + 1].a == "op" && T[i + 1].w == "=") {
              const n = T[i].w;
              i += 2;
              K[n] = ausdruck();
            } else {
              A.push(ausdruck());
            }
            if (!nimm(",")) break;
          }
          if (!nimm(")")) {
            F(
              t().a == "text" || t().a == "name" || t().a == "zahl"
                ? "In der Klammer fehlt ein Komma oder ein Rechenzeichen."
                : "Hier fehlt eine schließende Klammer.",
            );
          }
          a = { n: "ruf", z, a, A, K };
        } else if (nimm("[")) {
          let x = null;
          let y = null;
          let s = false;
          if (!ist(":")) x = ausdruck();
          if (nimm(":")) {
            s = true;
            if (!ist("]")) y = ausdruck();
          }
          muss("]");
          a = s ? { n: "teil", z, a, x, y } : { n: "stelle", z, a, x };
        } else if (nimm(".")) {
          a = { n: "punkt", z, a, name: name() };
        } else {
          return a;
        }
      }
    };
    const atom = () => {
      const o = t();
      if (o.a == "zahl") {
        i++;
        return { n: "wert", z: o.z, w: o.w };
      }
      if (o.a == "text") {
        i++;
        let s = o.f ? fstr(o) : { n: "wert", z: o.z, w: o.w };
        while (t().a == "text") {
          const b = T[i++];
          s = { n: "rechne", z: b.z, o: "+", a: s, b: b.f ? fstr(b) : { n: "wert", z: b.z, w: b.w } };
        }
        return s;
      }
      if (o.a == "name") {
        i++;
        return { n: "name", z: o.z, w: o.w };
      }
      for (const [w, v] of [
        ["True", true],
        ["False", false],
        ["None", null],
      ]) {
        if (nimm(w)) return { n: "wert", z: o.z, w: v };
      }
      if (nimm("(")) {
        if (nimm(")")) return { n: "tupel", z: o.z, L: [] };
        const e = liste();
        muss(")", "Hier fehlt eine schließende Klammer.");
        return e;
      }
      if (nimm("[")) {
        const L = [];
        if (ist("]")) {
          i++;
          return { n: "liste", z: o.z, L };
        }
        L.push(ausdruck());
        if (nimm("for")) {
          const v = [name()];
          while (nimm(",")) v.push(name());
          muss("in");
          const q = oder();
          const b = nimm("if") ? oder() : null;
          muss("]");
          return { n: "bau", z: o.z, e: L[0], v, q, b };
        }
        while (nimm(",")) {
          if (ist("]")) break;
          L.push(ausdruck());
        }
        muss("]", "Hier fehlt eine eckige Klammer ].");
        return { n: "liste", z: o.z, L };
      }
      if (nimm("{")) {
        const P = [];
        while (!ist("}")) {
          const k = ausdruck();
          muss(":");
          P.push([k, ausdruck()]);
          if (!nimm(",")) break;
        }
        muss("}");
        return { n: "buch", z: o.z, P };
      }
      if (o.a == "nl" || o.a == "ende") F("Diese Zeile ist nicht vollständig.", o.z);
      F(
        o.a == "wort"
          ? `Das Wort ${o.w} passt hier nicht.`
          : `Das ${o.w} passt hier nicht. Fehlt davor etwas?`,
      );
    };
    const fstr = o => {
      const P = [];
      let s = o.w;
      let m;
      while ((m = /\{\{|\}\}|\{([^{}]*)\}/.exec(s))) {
        if (m.index) P.push({ n: "wert", z: o.z, w: s.slice(0, m.index) });
        if (m[1] == null) {
          P.push({ n: "wert", z: o.z, w: m[0][0] });
        } else {
          const [e, f] = m[1].split(/:(?=[^\]]*$)/);
          let b;
          try {
            b = lies("_=" + e).k[0].w;
          } catch (x) {
            throw new Fehler("In den geschweiften Klammern stimmt etwas nicht: " + m[1], o.z);
          }
          setzeZ(b, o.z);
          P.push({ n: "form", z: o.z, e: b, f });
        }
        s = s.slice(m.index + m[0].length);
      }
      if (s) P.push({ n: "wert", z: o.z, w: s });
      return { n: "fstr", z: o.z, P };
    };
    const setzeZ = (b, z) => {
      if (b && typeof b == "object" && !(b instanceof Kommazahl)) {
        if ("z" in b) b.z = z;
        Object.values(b).forEach(x => setzeZ(x, z));
      }
    };
    const k = [];
    while (t().a != "ende") {
      if (t().a == "nl") {
        i++;
        continue;
      }
      k.push(satz());
    }
    return { k };
  }

  /* ---------- Anzeigen und Umwandeln ---------- */
  const kzahl = v => {
    if (!isFinite(v)) return isNaN(v) ? "nan" : v > 0 ? "inf" : "-inf";
    if (Number.isInteger(v) && Math.abs(v) < 1e16) return v.toFixed(1);
    return (Math.abs(v) >= 1e16 ? v.toExponential() : String(v)).replace(/e([+-])(\d)$/, "e$10$2");
  };

  const text = (x, innen) =>
    x === null
      ? "None"
      : x === true
        ? "True"
        : x === false
          ? "False"
          : typeof x == "string"
            ? innen
              ? x.includes("'")
                ? `"${x}"`
                : `'${x}'`
              : x
            : istK(x)
              ? kzahl(x.v)
              : Array.isArray(x)
                ? "[" + x.map(y => text(y, 1)).join(", ") + "]"
                : x instanceof Tupel
                  ? "(" + x.a.map(y => text(y, 1)).join(", ") + (x.a.length == 1 ? "," : "") + ")"
                  : x instanceof Map
                    ? "{" + [...x].map(([k, v]) => text(k, 1) + ": " + text(v, 1)).join(", ") + "}"
                    : x instanceof Bereich
                      ? `range(${x.a}, ${x.b}${x.s == 1 ? "" : ", " + x.s})`
                      : x instanceof Funktion || typeof x == "function"
                        ? "<function>"
                        : String(x);

  const art = x =>
    x === null
      ? "NoneType"
      : typeof x == "boolean"
        ? "bool"
        : typeof x == "number"
          ? "int"
          : istK(x)
            ? "float"
            : typeof x == "string"
              ? "str"
              : Array.isArray(x)
                ? "list"
                : x instanceof Tupel
                  ? "tuple"
                  : x instanceof Map
                    ? "dict"
                    : "function";

  const ART = {
    int: "eine ganze Zahl",
    float: "eine Kommazahl",
    str: "ein Text",
    list: "eine Liste",
    bool: "ein Wahrheitswert",
    NoneType: "nichts (None)",
    tuple: "ein Tupel",
    dict: "ein Wörterbuch",
    function: "eine Funktion",
  };

  const wahr = x =>
    !(
      x === null ||
      x === false ||
      x === 0 ||
      x === "" ||
      (istK(x) && !x.v) ||
      ((Array.isArray(x) || x instanceof Bereich) && !x.length) ||
      (x instanceof Tupel && !x.a.length) ||
      (x instanceof Map && !x.size)
    );

  const gleich = (a, b) =>
    istZahl(a) && istZahl(b)
      ? N(a) === N(b)
      : Array.isArray(a) && Array.isArray(b)
        ? a.length == b.length && a.every((x, i) => gleich(x, b[i]))
        : a instanceof Tupel && b instanceof Tupel
          ? gleich(a.a, b.a)
          : a === b;

  const glieder = (x, z) =>
    Array.isArray(x)
      ? x
      : typeof x == "string"
        ? [...x]
        : x instanceof Tupel
          ? x.a
          : x instanceof Map
            ? [...x.keys()]
            : x instanceof Bereich
              ? Array.from({ length: Math.min(x.length, 1e6) }, (_, i) => x.a + i * x.s)
              : (() => {
                  throw new Fehler(
                    `Das kann man nicht der Reihe nach durchgehen: Es ist ${ART[art(x)]}.${typeof x == "number" ? " Meinst du range(" + x + ")?" : ""}`,
                    z,
                  );
                })();

  function rechne(o, a, b, z) {
    if (istZahl(a) && istZahl(b)) {
      const x = N(a);
      const y = N(b);
      const k = istK(a) || istK(b);
      if ((o == "/" || o == "//" || o == "%") && y === 0) {
        throw new Fehler("Durch 0 kann man nicht teilen.", z);
      }
      const r =
        o == "+"
          ? x + y
          : o == "-"
            ? x - y
            : o == "*"
              ? x * y
              : o == "/"
                ? x / y
                : o == "//"
                  ? Math.floor(x / y)
                  : o == "%"
                    ? x - y * Math.floor(x / y)
                    : x ** y;
      return o == "/" || k || (o == "**" && y < 0) ? new Kommazahl(r) : r;
    }
    if (o == "+") {
      if (typeof a == "string" && typeof b == "string") return a + b;
      if (Array.isArray(a) && Array.isArray(b)) return [...a, ...b];
      if ((typeof a == "string" && istZahl(b)) || (istZahl(a) && typeof b == "string")) {
        throw new Fehler(
          `Text und Zahl kann man nicht mit + verbinden. ${typeof a == "string" ? "Wandle die Zahl mit str(…) um oder trenne in print mit einem Komma." : "Soll gerechnet werden? Dann wandle den Text mit int(…) um."}`,
          z,
        );
      }
    }
    if (o == "*") {
      const [s, n] = typeof a == "string" || Array.isArray(a) ? [a, b] : [b, a];
      if (typeof n == "number" && (typeof s == "string" || Array.isArray(s))) {
        return typeof s == "string"
          ? s.repeat(Math.max(0, n))
          : Array.from({ length: Math.max(0, n) }, () => s).flat();
      }
    }
    const t = [a, b].find(x => typeof x == "string");
    throw new Fehler(
      t != null
        ? `Mit Text kann man nicht rechnen (${o}). input liefert immer Text: Wandle ihn mit int(…) oder float(…) um.`
        : `${o} geht nicht zwischen ${ART[art(a)]} und ${ART[art(b)]}.`,
      z,
    );
  }

  function vergleiche(o, a, b, z) {
    if (o == "==" || o == "is") return gleich(a, b);
    if (o == "!=" || o == "is not") return !gleich(a, b);
    if (o == "in" || o == "not in") {
      const r = typeof b == "string" ? b.includes(a) : glieder(b, z).some(x => gleich(x, a));
      return o == "in" ? r : !r;
    }
    let x, y;
    if (istZahl(a) && istZahl(b)) {
      x = N(a);
      y = N(b);
    } else if (typeof a == "string" && typeof b == "string") {
      x = a;
      y = b;
    } else {
      throw new Fehler(
        typeof a == "string" || typeof b == "string"
          ? "Text und Zahl kann man nicht vergleichen. input liefert immer Text: Wandle ihn mit int(…) um."
          : `${o} geht nicht zwischen ${ART[art(a)]} und ${ART[art(b)]}.`,
        z,
      );
    }
    return o == "<" ? x < y : o == ">" ? x > y : o == "<=" ? x <= y : x >= y;
  }

  const zurZahl = (x, k, z) => {
    if (istZahl(x)) return k ? new Kommazahl(N(x)) : Math.trunc(N(x));
    if (typeof x == "string") {
      const s = x.trim().replace(/_/g, "");
      if (k ? /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s) : /^[+-]?\d+$/.test(s)) {
        return k ? new Kommazahl(+s) : +s;
      }
      throw new Fehler(
        `„${x}“ kann nicht in ${k ? "eine Kommazahl" : "eine ganze Zahl"} umgewandelt werden.${/^[+-]?\d+,\d+$/.test(s) ? " Python will einen Punkt statt eines Kommas." : !k && /^[+-]?\d+\.\d+$/.test(s) ? " Für Kommazahlen nimmst du float(…)." : ""}`,
        z,
      );
    }
    throw new Fehler(
      `Aus ${ART[art(x)].replace(/^ein /, "einem ").replace(/^eine /, "einer ")} kann man keine Zahl machen.`,
      z,
    );
  };

  const rund = (v, n) => {
    if (n < 0) {
      const f = 10 ** -n;
      return Math.round(v / f) * f;
    }
    const s = Math.abs(v).toFixed(Math.min(100, n + 40));
    const k = s.split(".")[1].slice(n);
    return /^50*$/.test(k) ? (2 * Math.round((v * 10 ** n) / 2)) / 10 ** n : +v.toFixed(n);
  }; // wie Python: Bei genau 5 wird zur geraden Ziffer gerundet

  const form = (x, f, z) => {
    if (!f) return text(x);
    const m = /^([<>^]?)(0?)(\d*)(,?)(?:\.(\d+))?([fd%s]?)$/.exec(f.trim());
    if (!m) throw new Fehler("Diese Formatangabe kenne ich nicht: " + f, z);
    let s =
      m[5] != null || m[6] == "f" || m[6] == "%"
        ? (N(x) * (m[6] == "%" ? 100 : 1)).toFixed(m[5] ?? 6) + (m[6] == "%" ? "%" : "")
        : text(x);
    if (m[4]) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    const b = +m[3] || 0;
    return m[2]
      ? s.padStart(b, "0")
      : m[1] == "^"
        ? s.padStart(((b + s.length) / 2) | 0).padEnd(b)
        : m[1] == "<" || (typeof x == "string" && !m[1])
          ? s.padEnd(b)
          : s.padStart(b);
  };

  /* ---------- Ausführen. Als Generator, damit input warten kann und endlose Schleifen auffallen ---------- */
  class Zurueck {
    constructor(w) {
      this.w = w;
    }
  }

  const BREAK = {};
  const WEITER = {};

  function maschine(umg) {
    const G = new Map();
    let schritte = 0;
    const takt = function* (z) {
      if (++schritte % 2000 == 0) yield { t: "takt", schritte, z };
      if (schritte > 4e5) {
        throw new Fehler(
          "Das Programm läuft schon sehr lange. Wahrscheinlich hört eine Schleife nie auf.",
          z,
        );
      }
    };
    const ganz = (x, z, wo) => {
      if (typeof x == "number" || typeof x == "boolean") return +x;
      throw new Fehler(`${wo} braucht eine ganze Zahl, hier ist es ${ART[art(x)]}.`, z);
    };
    const FN = {
      *print(A, K, z) {
        const s = K.sep != null ? text(K.sep) : " ";
        const e = K.end != null ? text(K.end) : "\n";
        umg.aus(A.map(x => text(x)).join(s) + e);
        return null;
      },
      *input(A, K, z) {
        return yield { t: "ein", frage: A.length ? text(A[0]) : "", z };
      },
      *int(A, K, z) {
        return A.length ? zurZahl(A[0], false, z) : 0;
      },
      *float(A, K, z) {
        return zurZahl(A[0], true, z);
      },
      *str(A) {
        return text(A[0] ?? "");
      },
      *bool(A) {
        return wahr(A[0]);
      },
      *len(A, K, z) {
        const x = A[0];
        if (istZahl(x) || x == null) {
          throw new Fehler(`len geht nur bei Texten und Listen, hier ist es ${ART[art(x)]}.`, z);
        }
        return x instanceof Map ? x.size : x instanceof Tupel ? x.a.length : x.length;
      },
      *range(A, K, z) {
        const B = A.map(x => ganz(x, z, "range"));
        if (!B.length) throw new Fehler("range braucht eine Zahl, zum Beispiel range(5).", z);
        return new Bereich(B.length > 1 ? B[0] : 0, B.length > 1 ? B[1] : B[0], B[2] || 1);
      },
      *round(A, K, z) {
        if (!istZahl(A[0])) throw new Fehler("round braucht eine Zahl.", z);
        return A[1] != null ? new Kommazahl(rund(N(A[0]), N(A[1]))) : rund(N(A[0]), 0);
      },
      *abs(A) {
        return istK(A[0]) ? new Kommazahl(Math.abs(A[0].v)) : Math.abs(A[0]);
      },
      *sum(A, K, z) {
        return glieder(A[0], z).reduce((s, x) => rechne("+", s, x, z), 0);
      },
      *min(A, K, z) {
        const L = A.length > 1 ? A : glieder(A[0], z);
        if (!L.length) throw new Fehler("min geht nicht bei einer leeren Liste.", z);
        return L.reduce((a, b) => (vergleiche("<", b, a, z) ? b : a));
      },
      *max(A, K, z) {
        const L = A.length > 1 ? A : glieder(A[0], z);
        if (!L.length) throw new Fehler("max geht nicht bei einer leeren Liste.", z);
        return L.reduce((a, b) => (vergleiche(">", b, a, z) ? b : a));
      },
      *sorted(A, K, z) {
        const L = [...glieder(A[0], z)].sort((a, b) =>
          vergleiche("<", a, b, z) ? -1 : vergleiche("<", b, a, z) ? 1 : 0,
        );
        return wahr(K.reverse ?? null) ? L.reverse() : L;
      },
      *list(A, K, z) {
        return A.length ? [...glieder(A[0], z)] : [];
      },
      *type(A) {
        return `<class '${art(A[0])}'>`;
      },
      *enumerate(A, K, z) {
        return glieder(A[0], z).map((x, i) => new Tupel([i + (A[1] || 0), x]));
      },
    };
    const MODUL = {
      random: {
        *randint(A, K, z) {
          const a = ganz(A[0], z, "randint");
          const b = ganz(A[1] ?? null, z, "randint");
          return a + Math.floor(Math.random() * (b - a + 1));
        },
        *choice(A, K, z) {
          const L = glieder(A[0], z);
          return L[Math.floor(Math.random() * L.length)];
        },
        *random() {
          return new Kommazahl(Math.random());
        },
        *shuffle(A) {
          A[0].sort(() => Math.random() - 0.5);
          return null;
        },
      },
      math: {
        pi: new Kommazahl(Math.PI),
        *sqrt(A, K, z) {
          if (N(A[0]) < 0) throw new Fehler("Aus einer negativen Zahl kann man keine Wurzel ziehen.", z);
          return new Kommazahl(Math.sqrt(N(A[0])));
        },
        *ceil(A) {
          return Math.ceil(N(A[0]));
        },
        *floor(A) {
          return Math.floor(N(A[0]));
        },
      },
      time: {
        *sleep(A) {
          yield { t: "warte", ms: N(A[0]) * 1000 };
          return null;
        },
      },
    };
    const METH = {
      liste: {
        append: (L, [x]) => (L.push(x), null),
        pop: (L, [i = -1], z) => {
          if (!L.length) throw new Fehler("Die Liste ist leer.", z);
          return L.splice(i < 0 ? L.length + i : i, 1)[0];
        },
        insert: (L, [i, x]) => (L.splice(i, 0, x), null),
        remove: (L, [x], z) => {
          const i = L.findIndex(y => gleich(x, y));
          if (i < 0) throw new Fehler(`${text(x, 1)} steht nicht in der Liste.`, z);
          L.splice(i, 1);
          return null;
        },
        sort: (L, A, z, K) => {
          L.sort((a, b) => (vergleiche("<", a, b, z) ? -1 : vergleiche("<", b, a, z) ? 1 : 0));
          if (wahr(K.reverse ?? null)) L.reverse();
          return null;
        },
        reverse: L => (L.reverse(), null),
        count: (L, [x]) => L.filter(y => gleich(x, y)).length,
        index: (L, [x], z) => {
          const i = L.findIndex(y => gleich(x, y));
          if (i < 0) throw new Fehler(`${text(x, 1)} steht nicht in der Liste.`, z);
          return i;
        },
        clear: L => ((L.length = 0), null),
      },
      text: {
        upper: s => s.toUpperCase(),
        lower: s => s.toLowerCase(),
        strip: s => s.trim(),
        split: (s, [t]) => (t == null ? s.trim().split(/\s+/).filter(Boolean) : s.split(t)),
        replace: (s, [a, b]) => s.split(a).join(b),
        count: (s, [t]) => s.split(t).length - 1,
        find: (s, [t]) => s.indexOf(t),
        index: (s, [t]) => s.indexOf(t),
        startswith: (s, [t]) => s.startsWith(t),
        endswith: (s, [t]) => s.endsWith(t),
        isdigit: s => /^\d+$/.test(s),
        isalpha: s => /^\p{L}+$/u.test(s),
        isupper: s => s == s.toUpperCase() && s != s.toLowerCase(),
        capitalize: s => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase(),
        title: s => s.toLowerCase().replace(/\p{L}+/gu, w => w[0].toUpperCase() + w.slice(1)),
        join: (s, [L], z) =>
          glieder(L, z)
            .map(x => {
              if (typeof x != "string") {
                throw new Fehler("join verbindet nur Texte. Wandle Zahlen vorher mit str(…) um.", z);
              }
              return x;
            })
            .join(s),
      },
      buch: {
        keys: m => [...m.keys()],
        values: m => [...m.values()],
        items: m => [...m].map(x => new Tupel(x)),
        get: (m, [k, d = null]) => (m.has(k) ? m.get(k) : d),
      },
    };
    const vorschlag = (n, V) => {
      const L = [...V.keys(), ...G.keys(), ...Object.keys(FN)];
      const k = L.find(x => x.toLowerCase() == n.toLowerCase() && x != n);
      return k ? ` Meinst du ${k}? Groß- und Kleinschreibung zählt.` : "";
    };
    function* W(e, V) {
      yield* takt(e.z);
      switch (e.n) {
        case "wert":
          return e.w;
        case "name": {
          if (V.has(e.w)) return V.get(e.w);
          if (G.has(e.w)) return G.get(e.w);
          if (FN[e.w]) return FN[e.w];
          throw new Fehler(
            `Den Namen ${e.w} gibt es noch nicht.${vorschlag(e.w, V) || " Hast du dich vertippt oder fehlt vorher eine Zuweisung?"}`,
            e.z,
          );
        }
        case "fstr": {
          let s = "";
          for (const p of e.P) s += p.n == "form" ? form(yield* W(p.e, V), p.f, p.z) : p.w;
          return s;
        }
        case "rechne": {
          const a = yield* W(e.a, V);
          const b = yield* W(e.b, V);
          return rechne(e.o, a, b, e.z);
        }
        case "vorz": {
          const a = yield* W(e.a, V);
          if (!istZahl(a)) throw new Fehler("Ein Minus geht nur vor einer Zahl.", e.z);
          return e.o == "-" ? (istK(a) ? new Kommazahl(-a.v) : -a) : a;
        }
        case "and": {
          const a = yield* W(e.a, V);
          return wahr(a) ? yield* W(e.b, V) : a;
        }
        case "or": {
          const a = yield* W(e.a, V);
          return wahr(a) ? a : yield* W(e.b, V);
        }
        case "not":
          return !wahr(yield* W(e.a, V));
        case "wenn":
          return wahr(yield* W(e.b, V)) ? yield* W(e.a, V) : yield* W(e.c, V);
        case "vgl": {
          let a = yield* W(e.a, V);
          for (const [o, b, z] of e.R) {
            const y = yield* W(b, V);
            if (!vergleiche(o, a, y, z)) return false;
            a = y;
          }
          return true;
        }
        case "liste": {
          const L = [];
          for (const x of e.L) L.push(yield* W(x, V));
          return L;
        }
        case "tupel": {
          const L = [];
          for (const x of e.L) L.push(yield* W(x, V));
          return new Tupel(L);
        }
        case "buch": {
          const m = new Map();
          for (const [k, v] of e.P) m.set(yield* W(k, V), yield* W(v, V));
          return m;
        }
        case "bau": {
          const L = [];
          for (const x of glieder(yield* W(e.q, V), e.z)) {
            belege(e.v, x, V, e.z);
            if (!e.b || wahr(yield* W(e.b, V))) L.push(yield* W(e.e, V));
          }
          return L;
        }
        case "stelle": {
          const a = yield* W(e.a, V);
          const i = yield* W(e.x, V);
          if (a instanceof Map) {
            if (!a.has(i)) throw new Fehler(`Den Schlüssel ${text(i, 1)} gibt es nicht.`, e.z);
            return a.get(i);
          }
          if (istZahl(a) || a == null || typeof a == "function" || a instanceof Funktion) {
            throw new Fehler(
              `Eckige Klammern gehen nur bei Listen und Texten, hier ist es ${ART[art(a)]}.`,
              e.z,
            );
          }
          const L = glieder(a, e.z);
          const k = ganz(i, e.z, "Die Stelle");
          const j = k < 0 ? L.length + k : k;
          if (!(j in L)) {
            throw new Fehler(
              `Die Stelle ${k} gibt es nicht. ${L.length ? `Es gibt nur die Stellen 0 bis ${L.length - 1}.` : "Die Liste ist leer."}`,
              e.z,
            );
          }
          return L[j];
        }
        case "teil": {
          const a = yield* W(e.a, V);
          const x = e.x ? yield* W(e.x, V) : 0;
          const y = e.y ? yield* W(e.y, V) : undefined;
          return a instanceof Tupel ? new Tupel(a.a.slice(x, y)) : a.slice(x, y);
        }
        case "punkt": {
          const a = yield* W(e.a, V);
          if (a && a.modul) {
            if (!(e.name in a.modul)) throw new Fehler(`${e.name} gibt es in ${a.name} nicht.`, e.z);
            return a.modul[e.name];
          }
          const M = Array.isArray(a)
            ? METH.liste
            : typeof a == "string"
              ? METH.text
              : a instanceof Map
                ? METH.buch
                : null;
          if (!M || !M[e.name]) {
            throw new Fehler(
              `${e.name} gibt es bei ${ART[art(a)].replace(/^ein /, "einem ").replace(/^eine /, "einer ")} nicht.`,
              e.z,
            );
          }
          const m = M[e.name];
          return function* (A, K, z) {
            return m(a, A, z, K);
          };
        }
        case "ruf": {
          const f = yield* W(e.a, V);
          const A = [];
          const K = {};
          for (const x of e.A) A.push(yield* W(x, V));
          for (const k in e.K) K[k] = yield* W(e.K[k], V);
          return yield* rufe(f, A, K, e.z);
        }
      }
      throw new Fehler("Das verstehe ich nicht.", e.z);
    }
    function* rufe(f, A, K, z) {
      if (typeof f == "function") return yield* f(A, K, z);
      if (!(f instanceof Funktion)) {
        throw new Fehler(`Das kann man nicht mit Klammern aufrufen: Es ist ${ART[art(f)]}.`, z);
      }
      const V = new Map();
      const p = f.p;
      if (A.length > p.length) {
        throw new Fehler(`${f.n} hat ${p.length} Parameter, bekommt hier aber ${A.length} Werte.`, z);
      }
      for (let i = 0; i < p.length; i++) {
        const [n, d] = p[i];
        if (i < A.length) {
          V.set(n, A[i]);
        } else if (n in K) {
          V.set(n, K[n]);
        } else if (d) {
          V.set(n, yield* W(d, G));
        } else {
          throw new Fehler(`Beim Aufruf von ${f.n} fehlt ein Wert für ${n}.`, z);
        }
      }
      if (++tiefe > 200) {
        tiefe = 0;
        throw new Fehler(`${f.n} ruft sich immer wieder selbst auf.`, z);
      }
      const r = yield* block(f.k, V);
      tiefe--;
      return r instanceof Zurueck ? r.w : null;
    }
    let tiefe = 0;
    const GLOBAL = new WeakMap();
    const belege = (v, x, V, z) => {
      if (v.length == 1) return lege(v[0], x, V);
      const L = glieder(x, z);
      if (L.length != v.length) {
        throw new Fehler(`Hier passen ${v.length} Namen nicht zu ${L.length} Werten.`, z);
      }
      v.forEach((n, i) => lege(n, L[i], V));
    };
    const lege = (n, x, V) => {
      (GLOBAL.get(V)?.has(n) ? G : V).set(n, x);
    };
    function* setze(z, x, V) {
      if (z.n == "name") return lege(z.w, x, V);
      if (z.n == "tupel") {
        const L = glieder(x, z.z);
        if (L.length != z.L.length) {
          throw new Fehler(`Links stehen ${z.L.length} Namen, rechts ${L.length} Werte.`, z.z);
        }
        for (let i = 0; i < L.length; i++) yield* setze(z.L[i], L[i], V);
        return;
      }
      const a = yield* W(z.a, V);
      const i = yield* W(z.x, V);
      if (a instanceof Map) return a.set(i, x);
      if (!Array.isArray(a)) throw new Fehler("Einzelne Stellen kann man nur in einer Liste ändern.", z.z);
      const j = i < 0 ? a.length + i : i;
      if (!(j in a)) throw new Fehler(`Die Stelle ${i} gibt es nicht. Zum Anhängen nimmst du append.`, z.z);
      a[j] = x;
    }
    function* block(L, V) {
      for (const s of L) {
        yield* takt(s.z);
        const r = yield* satz(s, V);
        if (r) return r;
      }
    }
    function* satz(s, V) {
      switch (s.n) {
        case "tu": {
          const w = yield* W(s.e, V);
          if (s.e.n == "name" && (typeof w == "function" || w instanceof Funktion)) {
            throw new Fehler(`Zum Aufrufen gehören Klammern: ${s.e.w}()`, s.z);
          }
          return;
        }
        case "setze": {
          const w = yield* W(s.w, V);
          for (const z of s.Z) yield* setze(z, w, V);
          return;
        }
        case "dazu": {
          const a = yield* W(s.ziel, V);
          const w = yield* W(s.w, V);
          yield* setze(s.ziel, rechne(s.o, a, w, s.z), V);
          return;
        }
        case "if":
          for (const [b, k] of s.W) {
            if (wahr(yield* W(b, V))) return yield* block(k, V);
          }
          return s.sonst ? yield* block(s.sonst, V) : undefined;
        case "while":
          while (wahr(yield* W(s.b, V))) {
            const r = yield* block(s.k, V);
            if (r === BREAK) break;
            if (r instanceof Zurueck) return r;
          }
          return;
        case "for":
          for (const x of glieder(yield* W(s.e, V), s.z)) {
            belege(s.v, x, V, s.z);
            const r = yield* block(s.k, V);
            if (r === BREAK) break;
            if (r instanceof Zurueck) return r;
          }
          return;
        case "def": {
          lege(s.name, new Funktion(s.name, s.p, s.k, V), V);
          return;
        }
        case "return":
          if (V === G) throw new Fehler("return geht nur in einer Funktion.", s.z);
          return new Zurueck(s.e ? yield* W(s.e, V) : null);
        case "break":
          return BREAK;
        case "continue":
          return WEITER;
        case "pass":
          return;
        case "global": {
          const g = GLOBAL.get(V) || new Set();
          s.v.forEach(n => g.add(n));
          GLOBAL.set(V, g);
          return;
        }
        case "import": {
          const m = MODUL[s.m];
          if (!m) {
            throw new Fehler(`Das Modul ${s.m} gibt es hier nicht. Du kannst random und math benutzen.`, s.z);
          }
          if (!s.w) {
            lege(s.m, { modul: m, name: s.m }, V);
          } else {
            for (const w of s.w[0] == "*" ? Object.keys(m) : s.w) {
              if (!(w in m)) throw new Fehler(`${w} gibt es in ${s.m} nicht.`, s.z);
              lege(w, m[w], V);
            }
          }
          return;
        }
      }
    }
    return {
      G,
      block,
      rufe,
      *lauf(k) {
        yield* block(k, G);
      },
    };
  }

  async function starte(code, { aus, ein, halt }) {
    const M = maschine({ aus });
    const g = M.lauf(lies(code).k);
    let r = g.next();
    while (!r.done) {
      if (halt?.()) return { gestoppt: true };
      const x = r.value;
      if (x.t == "ein") {
        const w = await ein(x.frage);
        if (w == null || halt?.()) return { gestoppt: true };
        r = g.next(w);
      } else {
        if (x.t == "warte") {
          await new Promise(f => setTimeout(f, Math.min(x.ms, 3000)));
        } else if (x.schritte % 20000 == 0) {
          await new Promise(f => setTimeout(f));
        }
        r = g.next();
      }
    }
    return { ok: true, M };
  }

  // Ohne Bildschirm ausführen: Eingaben kommen aus einer Liste
  function still(code, E = []) {
    let s = "";
    let i = 0;
    const M = maschine({ aus: t => (s += t) });
    const fahre = g => {
      let r = g.next();
      while (!r.done) {
        const x = r.value;
        if (x.t == "ein") {
          if (i >= E.length) {
            throw new Fehler("Das Programm fragt öfter nach einer Eingabe, als es soll.", x.z);
          }
          r = g.next(String(E[i++]));
        } else {
          r = g.next();
        }
      }
      return r.value;
    };
    fahre(M.lauf(lies(code).k));
    return { aus: s, rest: E.length - i, M, fahre };
  }

  const vonJS = x =>
    typeof x == "number" && !Number.isInteger(x) ? new Kommazahl(x) : Array.isArray(x) ? x.map(vonJS) : x;
  const glatt = s => s.toLowerCase().replace(/\s+/g, " ").trim();

  function teste(code, T) {
    for (const t of T) {
      const wie = t.ein?.length ? `Mit der Eingabe ${t.ein.join(", ")}: ` : "";
      let r;
      try {
        r = still(code, t.ein || []);
      } catch (e) {
        if (e instanceof Fehler) return { ok: false, m: wie + e.message, zeile: e.zeile };
        throw e;
      }
      if (r.rest && !t.fn) {
        return {
          ok: false,
          m: `Das Programm soll ${t.ein.length == 1 ? "einmal" : t.ein.length + "-mal"} nach einer Eingabe fragen.`,
        };
      }
      if (t.fn) {
        const f = r.M.G.get(t.fn);
        if (!(f instanceof Funktion)) {
          return { ok: false, m: `Es fehlt noch die Funktion ${t.fn}. Sie beginnt mit def ${t.fn}(…):` };
        }
        const ruf = `${t.fn}(${t.mit.map(x => text(vonJS(x), 1)).join(", ")})`;
        let w;
        try {
          w = r.fahre(r.M.rufe(f, t.mit.map(vonJS), {}, 0));
        } catch (e) {
          if (e instanceof Fehler) {
            return { ok: false, m: `Beim Aufruf ${ruf}: ${e.message}`, zeile: e.zeile };
          }
          throw e;
        }
        const s = vonJS(t.gibt);
        const ok = istZahl(w) && istZahl(s) ? Math.abs(N(w) - N(s)) < 1e-6 : gleich(w, s);
        if (!ok) {
          return {
            ok: false,
            m:
              w === null
                ? `${ruf} gibt nichts zurück. Hast du return vergessen?`
                : `${ruf} soll ${text(s, 1)} zurückgeben, liefert aber ${text(w, 1)}.`,
          };
        }
      }
      const A = glatt(r.aus);
      let p = 0;
      for (const s of t.aus || []) {
        const q = glatt(String(s));
        const re = new RegExp(
          (/^[\d-]/.test(q) ? "(?<![\\d.])" : "") +
            q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") +
            (/\d$/.test(q) ? (q.includes(".") ? "0*(?![\\d])" : "(?:\\.0)?(?![\\d]|\\.\\d)") : ""),
        );
        const m = re.exec(A.slice(p));
        if (!m) {
          return {
            ok: false,
            m:
              wie +
              (A
                ? `Erwartet wird ${JSON.stringify(String(s)).replace(/"/g, "„").replace(/„$/, "“")}, ausgegeben wurde: ${r.aus.trim().replace(/\n+/g, " / ").slice(0, 140)}`
                : "Dein Programm gibt nichts aus."),
          };
        }
        p += m.index + m[0].length;
      }
      for (const s of t.nicht || []) {
        if (A.includes(glatt(s))) return { ok: false, m: wie + `„${s}“ darf hier nicht erscheinen.` };
      }
    }
    return { ok: true };
  }

  return { starte, teste, still, lies, Fehler, text };
})();

if (typeof module != "undefined") module.exports = PYTHON;

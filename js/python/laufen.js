/* Python-Werkstatt, Teil 2: führt ein Programm aus.

   const L = new PY.Lauf(PY.lies(text), { aus: Text => …, wuerfel: Zahl für den Zufall })
   L.gang() ist ein Generator. Er hält an, sobald draußen etwas passieren muss, und gibt ein Ereignis heraus:
     { a: "ein", frage }        input() wartet. Mit weiter(Text) geht es weiter.
     { a: "warte", s }          time.sleep(s) oder eine Bewegung auf der Bühne
     { a: "pause" }             nur Luft holen, damit der Browser nicht einfriert
     { a: "vor", k, r }         gleich kommt die Anweisung k. r ist der Rahmen mit den Variablen
     { a: "nach", k, r, w }     k ist erledigt. w: Wert einer Zuweisung oder Bedingung, bei for der neue Wert.
                                Bei Schleifen steht in runde, die wievielte Runde es ist
     { a: "ruf", k, r }         eine eigene Funktion beginnt, r ist ihr neuer Rahmen
     { a: "zurueck", k, r, w }  sie ist fertig und gibt w zurück
   „vor“ bis „zurueck“ gibt es nur, wenn L.spur an ist oder in der Zeile ein Haltepunkt steht (L.halte).
   Bedient wird der Generator von fahren.js.

   So sehen Werte innen aus: ganze Zahl BigInt, Kommazahl Number, Text String, True und False Boolean, None null,
   alles andere ist eine der Klassen hier oben.

   Wie es funktioniert: Aus jedem Knoten des Baums wird einmal eine kleine Funktion. Wer unterwegs anhalten kann (input,
   eigene Funktionen, Bühne), wird ein Generator. Alles andere ist eine normale Funktion und dadurch schnell (rein: true). */
{
  const { Fehler } = PY;

  /* ---------- Werte ---------- */
  class Liste {
    constructor(a) {
      this.a = a;
    }
  }
  class Tupel {
    constructor(a) {
      this.a = a;
    }
  }
  class Woerterbuch {
    constructor() {
      this.m = new Map(); // Kennung des Schlüssels → [Schlüssel, Wert]
    }
    hol(k) {
      return this.m.get(kennung(k))?.[1];
    }
    setz(k, w) {
      const n = kennung(k);
      const da = this.m.get(n);
      if (da) da[1] = w;
      else this.m.set(n, [k, w]);
    }
  }
  class Menge {
    constructor(a = [], fest = false) {
      this.m = new Map();
      this.fest = fest;
      for (const x of a) this.dazu(x);
    }
    dazu(x) {
      const n = kennung(x);
      if (!this.m.has(n)) this.m.set(n, x);
    }
  }
  class Bereich {
    constructor(von, bis, schritt) {
      Object.assign(this, { von, bis, schritt });
    }
    get lang() {
      const d = this.schritt > 0n ? this.bis - this.von : this.von - this.bis;
      const s = this.schritt > 0n ? this.schritt : -this.schritt;
      return d > 0n ? (d + s - 1n) / s : 0n;
    }
  }
  class Funktion {
    constructor(n, k, auf, standard) {
      Object.assign(this, { n, k, auf, standard });
    }
  }
  // Eingebaute Funktion: f(A, K, L), A sind die Werte, K die Werte mit Namen. gen: f ist ein Generator
  class Eingebaut {
    constructor(n, f, o = {}) {
      Object.assign(this, { n, f, gen: false, ...o });
    }
  }
  // Methode, die an ihrem Ding hängt, zum Beispiel liste.append ohne Klammern
  class Methode {
    constructor(ich, f) {
      Object.assign(this, { ich, f });
    }
  }
  class Modul {
    constructor(n, d) {
      this.n = n;
      this.d = new Map(Object.entries(d));
    }
  }
  // Klassen: eingebaute (int, str, ValueError …) und eigene
  class Klasse {
    constructor(n, mutter = null, d = {}, o = {}) {
      Object.assign(
        this,
        { n, mutter, d: d instanceof Map ? d : new Map(Object.entries(d)), eigen: false },
        o,
      );
    }
    hol(n) {
      for (let k = this; k; k = k.mutter) if (k.d.has(n)) return k.d.get(n);
    }
    ist(k) {
      for (let x = this; x; x = x.mutter) if (x === k) return true;
      return false;
    }
  }
  class Objekt {
    constructor(k) {
      this.k = k;
      this.d = new Map();
    }
  }
  // Etwas, das Werte nacheinander liefert. n() gibt den nächsten Wert oder ENDE
  const ENDE = Symbol("ende");
  class Folge {
    constructor(n, typ = "generator") {
      Object.assign(this, { n, typ });
    }
  }

  // d.keys(), d.values() und d.items(): sehen immer den neuesten Stand
  class Sicht {
    constructor(d, art) {
      Object.assign(this, { d, art });
    }
    werte() {
      const P = [...this.d.m.values()];
      return this.art == "dict_keys"
        ? P.map(p => p[0])
        : this.art == "dict_values"
          ? P.map(p => p[1])
          : P.map(p => new Tupel([...p]));
    }
  }

  /* ---------- Fehler beim Ausführen ---------- */
  const wirf = (art, original, code = "", d = {}) => {
    throw new Fehler(art, original, { code, d });
  };

  /* ---------- Arten von Werten ---------- */
  const TYPEN = {};
  const typ = n => (TYPEN[n] = TYPEN[n] || new Klasse(n));
  function typname(x) {
    switch (typeof x) {
      case "bigint":
        return "int";
      case "number":
        return "float";
      case "string":
        return "str";
      case "boolean":
        return "bool";
    }
    if (x === null) return "NoneType";
    if (x === undefined) return "NoneType";
    if (x instanceof Liste) return "list";
    if (x instanceof Tupel) return "tuple";
    if (x instanceof Woerterbuch) return "dict";
    if (x instanceof Menge) return x.fest ? "frozenset" : "set";
    if (x instanceof Bereich) return "range";
    if (x instanceof Funktion) return "function";
    if (x instanceof Eingebaut) return "builtin_function_or_method";
    if (x instanceof Methode) return x.f instanceof Funktion ? "method" : "builtin_function_or_method";
    if (x instanceof Modul) return "module";
    if (x instanceof Klasse) return "type";
    if (x instanceof Objekt) return x.k.n;
    if (x instanceof Folge) return x.typ;
    if (x instanceof Sicht) return x.art;
    return "object";
  }

  // Kennung für Schlüssel in Wörterbüchern und Mengen: 1, 1.0 und True sind dasselbe
  let nummer = 0;
  const nummern = new WeakMap();
  function kennung(x) {
    switch (typeof x) {
      case "string":
        return "s" + x;
      case "bigint":
        return "z" + x;
      case "boolean":
        return x ? "z1" : "z0";
      case "number":
        return Number.isInteger(x) ? "z" + BigInt(x) : "k" + x;
    }
    if (x === null) return "N";
    if (x instanceof Tupel) return "t(" + x.a.map(kennung).join("\u0001") + ")";
    if (x instanceof Menge && x.fest) return "m(" + [...x.m.keys()].sort().join("\u0001") + ")";
    if (x instanceof Liste || x instanceof Woerterbuch || x instanceof Menge)
      wirf("TypeError", `unhashable type: '${typname(x)}'`, "schluessel-art", { art: typname(x) });
    if (!nummern.has(x)) nummern.set(x, ++nummer);
    return "o" + nummern.get(x);
  }

  /* ---------- Zahlen genau ausschreiben ---------- */
  // Eine Kommazahl ist genau m · 2^e
  function genau(x) {
    if (!x) return [0n, 0];
    const b = new DataView(new ArrayBuffer(8));
    b.setFloat64(0, Math.abs(x));
    const roh = b.getBigUint64(0);
    const e = Number(roh >> 52n);
    const m = roh & 0xfffffffffffffn;
    return e ? [m | 0x10000000000000n, e - 1075] : [m, -1074];
  }
  // |x| · 10^n auf eine ganze Zahl gerundet, genau in der Mitte zur geraden Zahl. So rundet auch das echte Python
  function gerundet(x, n) {
    const [m, e] = genau(x);
    let oben = m;
    let unten = 1n;
    if (n >= 0) oben *= 10n ** BigInt(n);
    else unten *= 10n ** BigInt(-n);
    if (e >= 0) oben <<= BigInt(e);
    else unten <<= BigInt(-e);
    const q = oben / unten;
    const rest = 2n * (oben % unten);
    return rest > unten || (rest == unten && q & 1n) ? q + 1n : q;
  }
  const minus = x => x < 0 || Object.is(x, -0);
  function fest(x, n) {
    if (!Number.isFinite(x)) return Number.isNaN(x) ? "nan" : x < 0 ? "-inf" : "inf";
    const t = String(gerundet(x, n)).padStart(n + 1, "0");
    return (minus(x) ? "-" : "") + (n ? t.slice(0, -n) + "." + t.slice(-n) : t);
  }
  function kommatext(x) {
    if (!Number.isFinite(x)) return Number.isNaN(x) ? "nan" : x < 0 ? "-inf" : "inf";
    if (Object.is(x, -0)) return "-0.0";
    if (!x) return "0.0";
    let [m, e] = Math.abs(x).toExponential().split("e");
    e = +e;
    const z = m.replace(".", "");
    let t;
    if (e < -4 || e >= 16) {
      t = `${z[0]}${z.length > 1 ? "." + z.slice(1) : ""}e${e < 0 ? "-" : "+"}${String(Math.abs(e)).padStart(2, "0")}`;
    } else if (e < 0) {
      t = "0." + "0".repeat(-e - 1) + z;
    } else {
      t = z.length > e + 1 ? z.slice(0, e + 1) + "." + z.slice(e + 1) : z.padEnd(e + 1, "0") + ".0";
    }
    return (x < 0 ? "-" : "") + t;
  }

  /* ---------- str() und repr() ---------- */
  function textrepr(s) {
    const q = s.includes("'") && !s.includes('"') ? '"' : "'";
    let t = q;
    for (const c of s) {
      const n = c.codePointAt(0);
      t +=
        c == q || c == "\\"
          ? "\\" + c
          : c == "\n"
            ? "\\n"
            : c == "\t"
              ? "\\t"
              : c == "\r"
                ? "\\r"
                : n < 32 || n == 127
                  ? "\\x" + n.toString(16).padStart(2, "0")
                  : c;
    }
    return t + q;
  }
  function repr(x, L, drin = []) {
    switch (typeof x) {
      case "string":
        return textrepr(x);
      case "bigint":
        return String(x);
      case "number":
        return kommatext(x);
      case "boolean":
        return x ? "True" : "False";
    }
    if (x === null || x === undefined) return "None";
    if (drin.includes(x)) return x instanceof Liste ? "[...]" : x instanceof Woerterbuch ? "{...}" : "(...)";
    const D = [...drin, x];
    const alle = a => a.map(y => repr(y, L, D)).join(", ");
    if (x instanceof Liste) return `[${alle(x.a)}]`;
    if (x instanceof Tupel) return x.a.length == 1 ? `(${repr(x.a[0], L, D)},)` : `(${alle(x.a)})`;
    if (x instanceof Woerterbuch)
      return `{${[...x.m.values()].map(([k, w]) => `${repr(k, L, D)}: ${repr(w, L, D)}`).join(", ")}}`;
    if (x instanceof Menge) {
      const t = x.m.size ? `{${alle([...x.m.values()])}}` : "";
      return x.fest ? `frozenset(${t})` : t || "set()";
    }
    if (x instanceof Sicht) return `${x.art}([${alle(x.werte())}])`;
    if (x instanceof Bereich) return `range(${x.von}, ${x.bis}${x.schritt == 1n ? "" : ", " + x.schritt})`;
    if (x instanceof Klasse) return `<class '${x.eigen ? "__main__." : ""}${x.n}'>`;
    if (x instanceof Funktion) return `<function ${x.n}>`;
    if (x instanceof Eingebaut) return `<built-in function ${x.n}>`;
    if (x instanceof Methode)
      return x.f instanceof Funktion
        ? `<bound method ${x.f.n}>`
        : `<built-in method ${x.f.n} of ${typname(x.ich)} object>`;
    if (x instanceof Modul) return `<module '${x.n}'>`;
    if (x instanceof Objekt) {
      const f = x.k.hol("__repr__");
      if (f) return L.rufeGleich(f, [x]);
      if (x.args) return `${x.k.n}(${alle(x.args)})`;
      return `<${x.k.eigen ? "__main__." : ""}${x.k.n} object>`;
    }
    return `<${typname(x)} object>`;
  }
  function str(x, L) {
    if (typeof x == "string") return x;
    if (x instanceof Objekt) {
      const f = x.k.hol("__str__");
      if (f) {
        const t = L.rufeGleich(f, [x]);
        if (typeof t != "string") wirf("TypeError", `__str__ returned non-string (type ${typname(t)})`);
        return t;
      }
      if (x.args && !x.k.hol("__repr__")) {
        if (x.k.n == "KeyError" && x.args.length == 1) return repr(x.args[0], L);
        return x.args.length == 1 ? str(x.args[0], L) : x.args.length ? repr(new Tupel(x.args), L) : "";
      }
    }
    return repr(x, L);
  }

  /* ---------- Vergleichen und Rechnen ---------- */
  const zahlig = x => typeof x == "bigint" || typeof x == "number" || typeof x == "boolean";
  const ganz = x => (typeof x == "boolean" ? (x ? 1n : 0n) : x);

  function wahr(x, L) {
    switch (typeof x) {
      case "boolean":
        return x;
      case "bigint":
        return x !== 0n;
      case "number":
        return x !== 0;
      case "string":
        return x !== "";
    }
    if (x === null || x === undefined) return false;
    if (x instanceof Liste || x instanceof Tupel) return x.a.length > 0;
    if (x instanceof Woerterbuch || x instanceof Menge) return x.m.size > 0;
    if (x instanceof Bereich) return x.lang > 0n;
    if (x instanceof Sicht) return x.d.m.size > 0;
    if (x instanceof Objekt) {
      const b = x.k.hol("__bool__");
      if (b) return wahr(L.rufeGleich(b, [x]), L);
      const n = x.k.hol("__len__");
      if (n) return wahr(L.rufeGleich(n, [x]), L);
    }
    return true;
  }

  function gleich(a, b, L) {
    if (a === b) return true;
    if (zahlig(a) && zahlig(b)) return ganz(a) == ganz(b);
    if (typeof a != typeof b)
      return a instanceof Objekt || b instanceof Objekt ? eigenGleich(a, b, L) : false;
    if (typeof a != "object" || !a || !b) return false;
    if ((a instanceof Liste && b instanceof Liste) || (a instanceof Tupel && b instanceof Tupel))
      return a.a.length == b.a.length && a.a.every((x, i) => gleich(x, b.a[i], L));
    if (a instanceof Woerterbuch && b instanceof Woerterbuch)
      return (
        a.m.size == b.m.size && [...a.m].every(([n, [, w]]) => b.m.has(n) && gleich(w, b.m.get(n)[1], L))
      );
    if (a instanceof Menge && b instanceof Menge)
      return a.m.size == b.m.size && [...a.m.keys()].every(n => b.m.has(n));
    if (a instanceof Bereich && b instanceof Bereich)
      return a.lang == b.lang && (!a.lang || (a.von == b.von && (a.lang == 1n || a.schritt == b.schritt)));
    if (a instanceof Methode && b instanceof Methode) return a.ich === b.ich && a.f === b.f;
    return eigenGleich(a, b, L);
  }
  function eigenGleich(a, b, L) {
    if (a?.wert !== undefined && b?.wert !== undefined && a.k && a.k === b.k) return a.wert === b.wert; // Datum
    for (const [x, y] of [
      [a, b],
      [b, a],
    ]) {
      const f = x instanceof Objekt && x.k.hol("__eq__");
      if (f) return wahr(L.rufeGleich(f, [x, y]), L);
    }
    return false;
  }

  const EIGENE = { "<": "__lt__", ">": "__gt__", "<=": "__le__", ">=": "__ge__" };
  const TAUSCH = { "<": ">", ">": "<", "<=": ">=", ">=": "<=" };
  function ordne(op, a, b, L) {
    const nimm = c => (op == "<" ? c < 0 : op == ">" ? c > 0 : op == "<=" ? c <= 0 : c >= 0);
    if (zahlig(a) && zahlig(b)) {
      const [x, y] = [ganz(a), ganz(b)];
      return op == "<" ? x < y : op == ">" ? x > y : op == "<=" ? x <= y : x >= y;
    }
    if (typeof a == "string" && typeof b == "string") return nimm(a < b ? -1 : a > b ? 1 : 0);
    if ((a instanceof Liste && b instanceof Liste) || (a instanceof Tupel && b instanceof Tupel)) {
      for (let i = 0; i < a.a.length && i < b.a.length; i++)
        if (!gleich(a.a[i], b.a[i], L)) return ordne(op, a.a[i], b.a[i], L);
      return nimm(a.a.length - b.a.length);
    }
    if (a instanceof Menge && b instanceof Menge) {
      const drin = (x, y) => [...x.m.keys()].every(n => y.m.has(n));
      const [x, y] = op[0] == "<" ? [a, b] : [b, a];
      return drin(x, y) && (op.length == 2 || x.m.size < y.m.size);
    }
    if (a instanceof Objekt && b instanceof Objekt && a.wert !== undefined && a.k === b.k)
      return nimm(a.wert - b.wert); // Datum
    const f = a instanceof Objekt && a.k.hol(EIGENE[op]);
    if (f) return wahr(L.rufeGleich(f, [a, b]), L);
    const g = b instanceof Objekt && b.k.hol(EIGENE[TAUSCH[op]]);
    if (g) return wahr(L.rufeGleich(g, [b, a]), L);
    wirf(
      "TypeError",
      `'${op}' not supported between instances of '${typname(a)}' and '${typname(b)}'`,
      "vergleich-art",
      { op, a: typname(a), b: typname(b) },
    );
  }

  function enthaelt(x, y, L) {
    if (typeof x == "string") {
      if (typeof y != "string")
        wirf("TypeError", `'in <string>' requires string as left operand, not ${typname(y)}`, "in-text", {
          art: typname(y),
        });
      return x.includes(y);
    }
    if (x instanceof Liste || x instanceof Tupel) return x.a.some(z => gleich(z, y, L));
    if (x instanceof Woerterbuch || x instanceof Menge) return x.m.has(kennung(y));
    if (x instanceof Bereich) {
      if (!zahlig(y) || !Number.isInteger(Number(y))) return false;
      const z = BigInt(ganz(y));
      const d = z - x.von;
      return d % x.schritt == 0n && d / x.schritt >= 0n && d / x.schritt < x.lang;
    }
    if (x instanceof Sicht)
      return x.art == "dict_keys" ? x.d.m.has(kennung(y)) : x.werte().some(z => gleich(z, y, L));
    if (x instanceof Objekt && x.k.hol("__contains__"))
      return wahr(L.rufeGleich(x.k.hol("__contains__"), [x, y]), L);
    if (x instanceof Folge) {
      for (let w; (w = x.n()) !== ENDE;) if (gleich(w, y, L)) return true;
      return false;
    }
    wirf("TypeError", `argument of type '${typname(x)}' is not iterable`, "nicht-durchgehen", {
      art: typname(x),
    });
  }

  const GROSS = 400000n; // so viele Stellen im Zweiersystem darf eine ganze Zahl haben
  const zuGross = () => wirf("OverflowError", "Die Zahl ist zu groß für die Werkstatt.", "zu-gross");
  const RECHENART = {
    __add__: "+",
    __sub__: "-",
    __mul__: "*",
    __truediv__: "/",
    __floordiv__: "//",
    __mod__: "%",
    __pow__: "**",
  };
  const EIGENRECHNEN = Object.fromEntries(Object.entries(RECHENART).map(([n, op]) => [op, n]));

  function rechne(op, a, b, L) {
    // Häufigster Fall zuerst: zwei ganze Zahlen oder zwei Kommazahlen
    if (zahlig(a) && zahlig(b)) {
      const [x, y] = [ganz(a), ganz(b)];
      if (typeof x == "bigint" && typeof y == "bigint") {
        switch (op) {
          case "+":
            return x + y;
          case "-":
            return x - y;
          case "*":
            if ((x > 0xffffffffffffn || x < -0xffffffffffffn) && bits(x) + bits(y) > GROSS) zuGross();
            return x * y;
          case "/":
            if (!y) wirf("ZeroDivisionError", "division by zero", "null");
            return teile(x, y);
          case "//": {
            if (!y) wirf("ZeroDivisionError", "integer division or modulo by zero", "null");
            const q = x / y;
            return x % y !== 0n && x < 0n != y < 0n ? q - 1n : q;
          }
          case "%": {
            if (!y) wirf("ZeroDivisionError", "integer modulo by zero", "null");
            const m = x % y;
            return m !== 0n && m < 0n != y < 0n ? m + y : m;
          }
          case "**":
            if (y < 0n) {
              if (!x) wirf("ZeroDivisionError", "0.0 cannot be raised to a negative power", "null");
              return Number(x) ** Number(y);
            }
            if (bits(x) * y > GROSS && x != 1n && x != -1n && x) zuGross();
            return x ** y;
          case "<<":
            if (y < 0n) wirf("ValueError", "negative shift count");
            if (y > GROSS) zuGross();
            return x << y;
          case ">>":
            if (y < 0n) wirf("ValueError", "negative shift count");
            return x >> y;
          case "&":
          case "|":
          case "^": {
            const w = op == "&" ? x & y : op == "|" ? x | y : x ^ y;
            return typeof a == "boolean" && typeof b == "boolean" ? w == 1n : w;
          }
        }
      } else {
        const [p, q] = [Number(x), Number(y)];
        switch (op) {
          case "+":
            return p + q;
          case "-":
            return p - q;
          case "*":
            return p * q;
          case "/":
            if (!q) wirf("ZeroDivisionError", "float division by zero", "null");
            return p / q;
          case "//":
          case "%": {
            if (!q)
              wirf(
                "ZeroDivisionError",
                op == "%" ? "float modulo by zero" : "float floor division by zero",
                "null",
              );
            let m = p % q;
            let d = (p - m) / q;
            if (m && q < 0 != m < 0) {
              m += q;
              d -= 1;
            } else if (!m) {
              m = q < 0 ? -0 : 0;
            }
            if (op == "%") return m;
            if (!d) return p / q < 0 ? -0 : 0;
            const f = Math.floor(d);
            return d - f > 0.5 ? f + 1 : f;
          }
          case "**":
            if (!p && q < 0) wirf("ZeroDivisionError", "0.0 cannot be raised to a negative power", "null");
            if (p < 0 && !Number.isInteger(q))
              wirf("ValueError", "Aus negativen Zahlen kann die Werkstatt keine Wurzel ziehen.", "wurzel");
            const w = p ** q;
            if (!Number.isFinite(w) && Number.isFinite(p) && Number.isFinite(q))
              wirf("OverflowError", "(34, 'Numerical result out of range')", "zu-gross");
            return w;
        }
      }
    }
    // Texte und Listen
    if (op == "+") {
      if (typeof a == "string" && typeof b == "string") return a + b;
      if (a instanceof Liste && b instanceof Liste) return new Liste([...a.a, ...b.a]);
      if (a instanceof Tupel && b instanceof Tupel) return new Tupel([...a.a, ...b.a]);
    }
    if (op == "*") {
      for (const [x, y] of [
        [a, b],
        [b, a],
      ]) {
        const reihe = typeof x == "string" || x instanceof Liste || x instanceof Tupel;
        if (!reihe) continue;
        if (typeof y == "bigint" || typeof y == "boolean") {
          const n = Math.max(0, Number(y));
          if (n * (typeof x == "string" ? x.length : x.a.length) > 5e6)
            wirf("MemoryError", "Das wird zu lang für die Werkstatt.", "zu-gross");
          if (typeof x == "string") return x.repeat(n);
          return new x.constructor(Array.from({ length: n }, () => x.a).flat());
        }
        const eigen = y instanceof Objekt && y.k.hol("__rmul__");
        if (!eigen)
          wirf("TypeError", `can't multiply sequence by non-int of type '${typname(y)}'`, "text-mal", {
            a: typname(a),
            b: typname(b),
          });
      }
    }
    if (op == "%" && typeof a == "string") return PY.prozent(a, b, L);
    if (a instanceof Menge && b instanceof Menge && "|&-^".includes(op)) {
      const drin = n => b.m.has(n);
      const da = [...a.m].filter(([n]) => (op == "&" ? drin(n) : op == "|" || !drin(n))).map(([, w]) => w);
      const neu = "|^".includes(op) ? [...b.m].filter(([n]) => !a.m.has(n)).map(([, w]) => w) : [];
      return new Menge([...da, ...neu], a.fest);
    }
    if (a instanceof Woerterbuch && b instanceof Woerterbuch && op == "|") {
      const w = new Woerterbuch();
      [...a.m.values(), ...b.m.values()].forEach(([k, x]) => w.setz(k, x));
      return w;
    }
    // Eigene Klassen
    const n = EIGENRECHNEN[op];
    const f = a instanceof Objekt && a.k.hol(n);
    if (f) return L.rufeGleich(f, [a, b]);
    const g = b instanceof Objekt && b.k.hol(n?.replace("__", "__r"));
    if (g) return L.rufeGleich(g, [b, a]);
    if (op == "+") {
      const reihe =
        typeof a == "string" ? "str" : a instanceof Liste ? "list" : a instanceof Tupel ? "tuple" : "";
      if (reihe)
        wirf("TypeError", `can only concatenate ${reihe} (not "${typname(b)}") to ${reihe}`, "plus-art", {
          a: typname(a),
          b: typname(b),
        });
    }
    wirf(
      "TypeError",
      `unsupported operand type(s) for ${op == "**" ? "** or pow()" : op}: '${typname(a)}' and '${typname(b)}'`,
      op == "+" ? "plus-art" : "rechen-art",
      { op, a: typname(a), b: typname(b) },
    );
  }
  const bits = x => BigInt((x < 0n ? -x : x).toString(16).length * 4);
  function teile(x, y) {
    const [p, q] = [Number(x), Number(y)];
    if (Number.isSafeInteger(p) && Number.isSafeInteger(q)) return p / q;
    if (Number.isFinite(p) && Number.isFinite(q)) return p / q;
    // Sehr große Zahlen vorher kürzen
    const n = bits(x) > bits(y) ? bits(x) : bits(y);
    const k = n > 1000n ? n - 1000n : 0n;
    const w = Number(x >> k) / Number(y >> k);
    if (!Number.isFinite(w))
      wirf("OverflowError", "integer division result too large for a float", "zu-gross");
    return w;
  }

  function vorzeichen(op, x, L) {
    const y = ganz(x);
    if (typeof y == "bigint") return op == "-" ? -y : op == "~" ? ~y : y;
    if (typeof y == "number" && op != "~") return op == "-" ? -y : y;
    const f = x instanceof Objekt && x.k.hol({ "-": "__neg__", "+": "__pos__" }[op]);
    if (f) return L.rufeGleich(f, [x]);
    wirf("TypeError", `bad operand type for unary ${op}: '${typname(x)}'`, "vorzeichen-art", {
      op,
      art: typname(x),
    });
  }

  /* ---------- Durchgehen: for, list(), sum() … ---------- */
  // Ein Text mit Emojis hat für JavaScript mehr Zeichen als für Python
  const paare = /[\ud800-\udfff]/;
  const zeichen = s => (paare.test(s) ? [...s] : s);

  function folge(x, L) {
    if (x instanceof Liste) {
      let i = 0;
      return () => (i < x.a.length ? x.a[i++] : ENDE);
    }
    if (x instanceof Tupel) {
      let i = 0;
      return () => (i < x.a.length ? x.a[i++] : ENDE);
    }
    if (typeof x == "string") {
      const z = zeichen(x);
      let i = 0;
      return () => (i < z.length ? z[i++] : ENDE);
    }
    if (x instanceof Bereich) {
      let i = x.von;
      const { bis, schritt } = x;
      return () => {
        if (schritt > 0n ? i >= bis : i <= bis) return ENDE;
        const w = i;
        i += schritt;
        return w;
      };
    }
    if (x instanceof Woerterbuch || x instanceof Menge) {
      const n = x.m.size;
      const it = x.m.values();
      return () => {
        if (x.m.size != n)
          wirf(
            "RuntimeError",
            x instanceof Menge
              ? "Set changed size during iteration"
              : "dictionary changed size during iteration",
            "waehrend",
          );
        const w = it.next();
        return w.done ? ENDE : x instanceof Menge ? w.value : w.value[0];
      };
    }
    if (x instanceof Folge) return x.n;
    if (x instanceof Sicht) {
      const n = folge(x.d, L);
      if (x.art == "dict_keys") return n;
      return () => {
        const k = n();
        if (k === ENDE) return ENDE;
        const w = x.d.hol(k);
        return x.art == "dict_values" ? w : new Tupel([k, w]);
      };
    }
    if (x instanceof Objekt) {
      const f = x.k.hol("__iter__");
      if (f) {
        const y = L.rufeGleich(f, [x]);
        const n = y instanceof Objekt && y.k.hol("__next__");
        if (!n) return folge(y, L);
        return () => {
          try {
            return L.rufeGleich(n, [y]);
          } catch (e) {
            if (e.art == "StopIteration") return ENDE;
            throw e;
          }
        };
      }
    }
    wirf("TypeError", `'${typname(x)}' object is not iterable`, "nicht-durchgehen", { art: typname(x) });
  }
  function alle(x, L) {
    if (x instanceof Liste || x instanceof Tupel) return [...x.a];
    if (typeof x == "string") return [...x];
    const n = folge(x, L);
    const A = [];
    for (let w; (w = n()) !== ENDE;) {
      A.push(w);
      if (A.length > 5e6) wirf("MemoryError", "Das wird zu lang für die Werkstatt.", "zu-gross");
    }
    return A;
  }

  /* ---------- Stellen in Listen und Texten ---------- */
  function stelle(i, was) {
    const n = ganz(i);
    if (typeof n != "bigint")
      wirf(
        "TypeError",
        was == "string"
          ? `string indices must be integers, not '${typname(i)}'`
          : `${was} indices must be integers or slices, not ${typname(i)}`,
        "index-art",
        { was, art: typname(i) },
      );
    return Number(n);
  }
  function hol(x, i, L) {
    if (x instanceof Liste || x instanceof Tupel || typeof x == "string") {
      const was = typeof x == "string" ? "string" : typname(x);
      const a = typeof x == "string" ? zeichen(x) : x.a;
      const n = stelle(i, was);
      const p = n < 0 ? n + a.length : n;
      if (p < 0 || p >= a.length)
        wirf("IndexError", `${was} index out of range`, "index-weit", { i: n, lang: a.length, was });
      return a[p];
    }
    if (x instanceof Woerterbuch) {
      const w = x.hol(i);
      if (w === undefined) {
        const e = new Fehler("KeyError", repr(i, L), {
          code: "schluessel",
          d: { k: repr(i, L), alle: [...x.m.values()].map(([k]) => repr(k, L)) },
        });
        e.args = [i];
        throw e;
      }
      return w;
    }
    if (x instanceof Bereich) {
      const n = BigInt(stelle(i, "range"));
      const p = n < 0n ? n + x.lang : n;
      if (p < 0n || p >= x.lang)
        wirf("IndexError", "range object index out of range", "index-weit", {
          i: Number(n),
          lang: Number(x.lang),
          was: "range",
        });
      return x.von + p * x.schritt;
    }
    const f = x instanceof Objekt && x.k.hol("__getitem__");
    if (f) return L.rufeGleich(f, [x, i]);
    wirf("TypeError", `'${typname(x)}' object is not subscriptable`, "keine-teile", { art: typname(x) });
  }
  function setz(x, i, w, L) {
    if (x instanceof Liste) {
      const n = stelle(i, "list");
      const p = n < 0 ? n + x.a.length : n;
      if (p < 0 || p >= x.a.length)
        wirf("IndexError", "list assignment index out of range", "index-weit", {
          i: n,
          lang: x.a.length,
          was: "list",
          setzen: true,
        });
      x.a[p] = w;
      return;
    }
    if (x instanceof Woerterbuch) return x.setz(i, w);
    const f = x instanceof Objekt && x.k.hol("__setitem__");
    if (f) return L.rufeGleich(f, [x, i, w]);
    wirf("TypeError", `'${typname(x)}' object does not support item assignment`, "fest", { art: typname(x) });
  }
  // [von:bis:schritt] in Zahlen umrechnen
  function grenzen(von, bis, schritt, lang) {
    const z = x => {
      if (x === null || x === undefined) return null;
      const n = ganz(x);
      if (typeof n != "bigint")
        wirf("TypeError", "slice indices must be integers or None or have an __index__ method", "index-art", {
          was: "list",
          art: typname(x),
        });
      return Number(n);
    };
    const s = z(schritt) ?? 1;
    if (!s) wirf("ValueError", "slice step cannot be zero");
    const rand = (n, leer) => {
      if (n === null) return leer;
      if (n < 0) n += lang;
      return s > 0 ? Math.min(Math.max(n, 0), lang) : Math.min(Math.max(n, -1), lang - 1);
    };
    return [rand(z(von), s > 0 ? 0 : lang - 1), rand(z(bis), s > 0 ? lang : -1), s];
  }
  function schnitt(x, von, bis, schritt) {
    if (x instanceof Bereich) x = new Liste(alle(x));
    const text = typeof x == "string";
    if (!text && !(x instanceof Liste || x instanceof Tupel))
      wirf("TypeError", `'${typname(x)}' object is not subscriptable`, "keine-teile", { art: typname(x) });
    const a = text ? zeichen(x) : x.a;
    const [p, q, s] = grenzen(von, bis, schritt, a.length);
    if (s == 1)
      return text
        ? Array.isArray(a)
          ? a.slice(p, q).join("")
          : a.slice(p, q)
        : new x.constructor(a.slice(p, q));
    const R = [];
    for (let i = p; s > 0 ? i < q : i > q; i += s) R.push(a[i]);
    return text ? R.join("") : new x.constructor(R);
  }

  /* ---------- Rahmen: die Variablen eines Programms oder einer Funktion ---------- */
  class Rahmen {
    constructor(n, k, auf) {
      this.n = n; // Name der Funktion, "" beim Hauptprogramm
      this.k = k;
      this.auf = auf; // der Rahmen darum herum
      this.v = new Map();
    }
  }

  /* ---------- Welche Namen gehören zu welcher Funktion? ---------- */
  function sammle(rumpf) {
    const lokal = new Set();
    const global = new Set();
    const fremd = new Set();
    const ziel = x => {
      if (x.t == "name") lokal.add(x.n);
      if (x.t == "tupel" || x.t == "liste") x.x.forEach(ziel);
      if (x.t == "stern") ziel(x.x);
    };
    const geh = S =>
      S?.forEach(k => {
        switch (k.t) {
          case "setze":
            k.ziele.forEach(ziel);
            break;
          case "aendere":
            ziel(k.ziel);
            break;
          case "fuer":
            ziel(k.ziel);
            geh(k.rumpf);
            geh(k.sonst);
            break;
          case "solange":
            geh(k.rumpf);
            geh(k.sonst);
            break;
          case "wenn":
            k.faelle.forEach(f => geh(f.rumpf));
            geh(k.sonst);
            break;
          case "versuche":
            geh(k.rumpf);
            k.faenge.forEach(f => {
              if (f.als) lokal.add(f.als);
              geh(f.rumpf);
            });
            geh(k.sonst);
            geh(k.ende);
            break;
          case "def":
          case "klasse":
            lokal.add(k.n);
            break;
          case "import":
            k.M.forEach(m => lokal.add(m.als || m.n.split(".")[0]));
            break;
          case "aus":
            k.N.forEach(m => lokal.add(m.als || m.n));
            break;
          case "loesche":
            k.X.forEach(x => x.t == "name" && lokal.add(x.n));
            break;
          case "global":
            k.N.forEach(n => global.add(n));
            break;
          case "nonlocal":
            k.N.forEach(n => fremd.add(n));
            break;
        }
      });
    geh(rumpf);
    global.forEach(n => lokal.delete(n));
    fremd.forEach(n => lokal.delete(n));
    return { lokal, global, fremd };
  }

  const RAUS = { raus: true };
  const WEITER = { weiter: true };
  class Zurueck {
    constructor(w) {
      this.w = w;
    }
  }

  /* ---------- Der Lauf ---------- */
  class Lauf {
    constructor(baum, o = {}) {
      this.baum = baum;
      this.o = o;
      this.aus = o.aus || (() => {});
      this.ausFehler = o.ausFehler;
      this.G = new Rahmen("", baum, null);
      this.G.v.set("__name__", "__main__");
      this.stapel = []; // die laufenden Funktionen: { r: Rahmen, k: Aufruf }
      this.k = baum; // der Knoten, der gerade ausgerechnet wird. Hier steht später ein Fehler.
      this.n = 0; // gezählte Schritte
      this.halt = 0; // ab so vielen Schritten auf die Uhr schauen
      this.grenze = o.grenze || Infinity; // höchstens so viele Schritte, nur beim Prüfen
      this.spur = false; // Schritt für Schritt
      this.halte = new Set(); // Zeilen mit Haltepunkt
      this.wach = false;
      this.stoerer = null; // wird von außen gesetzt, um das Programm abzubrechen
      this.lager = {}; // was sich Module merken (Zufall, Bühne)
      this.module = new Map();
      this.B = PY.eingebaut(this);
      // Namen, die das Programm selbst vergibt. Nur wenn ein eingebauter Name nicht dabei ist, geht es schnell.
      this.eigen = new Set();
      this.klassen = false;
      const merk = x => {
        if (!x || typeof x != "object") return;
        if (Array.isArray(x)) return x.forEach(merk);
        if (x.t == "def" || x.t == "klasse") {
          this.eigen.add(x.n);
          if (x.t == "klasse") this.klassen = true;
        }
        if (x.t == "def" || x.t == "klasse" || x.t == "programm") {
          const s = sammle(x.rumpf);
          s.lokal.forEach(n => this.eigen.add(n));
        }
        x.parameter?.forEach(p => this.eigen.add(p.n));
        if (x.t == "abk")
          x.F.forEach(f => sammle([{ t: "setze", ziele: [f.ziel] }]).lokal.forEach(n => this.eigen.add(n)));
        if (x.t == "aus" && x.alle) PY.namenAus(x.modul).forEach(n => this.eigen.add(n));
        for (const n in x) if (n != "t" && typeof x[n] == "object") merk(x[n]);
      };
      merk(baum);
      this.haupt = this.block(baum.rumpf, { art: "modul", lokal: new Set(), global: new Set(), auf: null });
    }

    *gang() {
      try {
        yield* this.haupt(this.G);
      } catch (e) {
        throw this.orten(e);
      }
    }

    // Einem Fehler sagen, wo er passiert ist
    orten(e) {
      if (e instanceof RangeError && /call stack|recursion/i.test(e.message)) {
        e = new Fehler("RecursionError", "maximum recursion depth exceeded", { code: "zu-tief" });
      }
      if (!(e instanceof Fehler)) return e;
      if (!e.zeile && this.k) {
        const k = this.k;
        e.zeile = k.z;
        e.zeile2 = k.z2;
        e.s = k.s;
        e.e = k.e;
        e.k = k;
      }
      if (!e.stapel) {
        e.stapel = this.stapel.map(x => ({ n: x.r.n, zeile: x.k?.z, r: x.r }));
        e.rahmen = this.stapel.at(-1)?.r || this.G;
      }
      return e;
    }

    // Kommt nach vielen Schritten vorbei: Ist Zeit für eine Pause? Hat jemand auf Stopp gedrückt?
    *luft() {
      if (this.n > this.grenze) wirf("TimeoutError", "Das Programm hört nicht auf.", "endlos");
      yield { a: "pause" };
    }

    /* ---------- Anweisungen ---------- */
    block(S, B) {
      const L = this;
      const A = S.map(k => {
        const a = this.anweisung(k, B);
        a.k = k;
        return a;
      });
      const n = A.length;
      return function* (r) {
        for (let i = 0; i < n; i++) {
          const a = A[i];
          if (++L.n >= L.halt) yield* L.luft();
          if (L.wach && !a.selbst) {
            const da = L.spur || L.halte.has(a.k.z);
            if (da) yield { a: "vor", k: a.k, r };
            L.w = undefined;
            const x = a.rein ? a.tu(r) : yield* a.tu(r);
            if (L.spur) yield { a: "nach", k: a.k, r, w: L.w };
            if (x !== undefined) return x;
            continue;
          }
          const x = a.rein ? a.tu(r) : yield* a.tu(r);
          if (x !== undefined) return x;
        }
      };
    }

    anweisung(k, B) {
      const L = this;
      switch (k.t) {
        case "ausdruck": {
          const x = this.x(k.x, B);
          return x.rein
            ? {
                rein: true,
                tu(r) {
                  L.w = x.tu(r);
                },
              }
            : {
                *tu(r) {
                  const w = yield* x.tu(r);
                  L.w = w;
                },
              };
        }
        case "setze": {
          const x = this.x(k.wert, B);
          const Z = k.ziele.map(z => this.ziel(z, B));
          if (x.rein && Z.every(z => z.rein)) {
            if (Z.length == 1) {
              const z = Z[0];
              return {
                rein: true,
                tu(r) {
                  const w = x.tu(r);
                  z.tu(r, w);
                  L.w = w;
                },
              };
            }
            return {
              rein: true,
              tu(r) {
                const w = x.tu(r);
                for (const z of Z) z.tu(r, w);
                L.w = w;
              },
            };
          }
          return {
            *tu(r) {
              const w = x.rein ? x.tu(r) : yield* x.tu(r);
              for (const z of Z) z.rein ? z.tu(r, w) : yield* z.tu(r, w);
              L.w = w;
            },
          };
        }
        case "aendere":
          return this.aendere(k, B);
        case "wenn":
          return this.wenn(k, B);
        case "solange":
          return this.solange(k, B);
        case "fuer":
          return this.fuer(k, B);
        case "def":
          return this.def(k, B);
        case "klasse":
          return this.klasse(k, B);
        case "gib": {
          const x = k.wert && this.x(k.wert, B);
          if (!x || x.rein)
            return {
              rein: true,
              tu(r) {
                L.w = x ? x.tu(r) : null;
                return new Zurueck(L.w);
              },
            };
          return {
            *tu(r) {
              const w = yield* x.tu(r);
              L.w = w;
              return new Zurueck(w);
            },
          };
        }
        case "raus":
          return { rein: true, tu: () => RAUS };
        case "weiter":
          return { rein: true, tu: () => WEITER };
        case "nichts":
        case "global":
        case "nonlocal":
          return { rein: true, tu() {} };
        case "import":
          return {
            rein: true,
            tu(r) {
              for (const m of k.M) {
                L.k = m.z ? { ...m, z: m.z } : k;
                const [erst, ...rest] = m.n.split(".");
                let x = L.modul(erst, m);
                if (m.als) rest.forEach(n => (x = L.merkmal(x, n)));
                L.setzName(m.als || erst, B)(r, x);
              }
            },
          };
        case "aus":
          return {
            rein: true,
            tu(r) {
              L.k = k.wo;
              const M = L.modul(k.modul, k.wo);
              if (k.alle) {
                M.d.forEach((w, n) => n[0] != "_" && L.setzName(n, B)(r, w));
                return;
              }
              for (const m of k.N) {
                L.k = m;
                if (!M.d.has(m.n))
                  wirf("ImportError", `cannot import name '${m.n}' from '${k.modul}'`, "import-name", {
                    name: m.n,
                    modul: k.modul,
                    da: [...M.d.keys()],
                  });
                L.setzName(m.als || m.n, B)(r, M.d.get(m.n));
              }
            },
          };
        case "loesche":
          return this.loesche(k, B);
        case "sicher": {
          const x = this.x(k.x, B);
          const t = k.text && this.x(k.text, B);
          return {
            *tu(r) {
              const w = x.rein ? x.tu(r) : yield* x.tu(r);
              if (wahr(w, L)) return;
              const m = t ? (t.rein ? t.tu(r) : yield* t.tu(r)) : null;
              L.k = k;
              const e = new Fehler("AssertionError", t ? str(m, L) : "", { code: "sicher" });
              e.args = t ? [m] : [];
              throw e;
            },
          };
        }
        case "wirf": {
          const x = k.x && this.x(k.x, B);
          return {
            *tu(r) {
              if (!x) {
                L.k = k;
                if (L.gefangen) throw L.gefangen;
                wirf("RuntimeError", "No active exception to reraise");
              }
              let w = x.rein ? x.tu(r) : yield* x.tu(r);
              L.k = k;
              if (w instanceof Klasse && w.ist(PY.AUSNAHMEN.BaseException)) w = yield* L.rufe(w, [], null, k);
              if (!(w instanceof Objekt) || !w.k.ist(PY.AUSNAHMEN.BaseException))
                wirf("TypeError", "exceptions must derive from BaseException");
              const e = new Fehler(w.k.n, str(w, L), { code: "selbst" });
              e.wert = w;
              throw e;
            },
          };
        }
        case "versuche":
          return this.versuche(k, B);
      }
      throw new Error("Unbekannte Anweisung " + k.t);
    }

    // Bedingung mit den Ereignissen für Schritt für Schritt
    *bedingung(x, k, r, runde) {
      const L = this;
      if (!L.wach) return wahr(x.rein ? x.tu(r) : yield* x.tu(r), L);
      if (L.spur || L.halte.has(k.z)) yield { a: "vor", k, r };
      const w = wahr(x.rein ? x.tu(r) : yield* x.tu(r), L);
      if (L.spur) yield { a: "nach", k, r, w, runde };
      return w;
    }

    wenn(k, B) {
      const L = this;
      const F = k.faelle.map(f => [this.x(f.wenn, B), this.block(f.rumpf, B), f]);
      const sonst = k.sonst && this.block(k.sonst, B);
      return {
        selbst: true,
        *tu(r) {
          for (const [x, rumpf, f] of F) {
            const w = L.wach ? yield* L.bedingung(x, f, r) : wahr(x.rein ? x.tu(r) : yield* x.tu(r), L);
            if (w) return yield* rumpf(r);
          }
          if (sonst) {
            if (L.spur) yield { a: "nach", k: { t: "sonst", ...k.sonstKopf, wenn: k }, r };
            return yield* sonst(r);
          }
        },
      };
    }

    solange(k, B) {
      const L = this;
      const x = this.x(k.wenn, B);
      const rumpf = this.block(k.rumpf, B);
      const sonst = k.sonst && this.block(k.sonst, B);
      return {
        selbst: true,
        *tu(r) {
          for (let runde = 1; ; runde++) {
            if (++L.n >= L.halt) yield* L.luft();
            const w = L.wach
              ? yield* L.bedingung(x, k, r, runde)
              : wahr(x.rein ? x.tu(r) : yield* x.tu(r), L);
            if (!w) return sonst ? yield* sonst(r) : undefined;
            const e = yield* rumpf(r);
            if (e === RAUS) return;
            if (e !== undefined && e !== WEITER) return e;
          }
        },
      };
    }

    fuer(k, B) {
      const L = this;
      const x = this.x(k.womit, B);
      const z = this.ziel(k.ziel, B);
      const rumpf = this.block(k.rumpf, B);
      const sonst = k.sonst && this.block(k.sonst, B);
      return {
        selbst: true,
        *tu(r) {
          if (L.wach && (L.spur || L.halte.has(k.z))) yield { a: "vor", k, r };
          const womit = x.rein ? x.tu(r) : yield* x.tu(r);
          L.k = k.womit;
          const n = folge(womit, L);
          for (let runde = 1; ; runde++) {
            if (++L.n >= L.halt) yield* L.luft();
            L.k = k.womit;
            const w = n();
            if (w === ENDE) {
              if (L.spur) yield { a: "nach", k, r, w: ENDE, runde };
              return sonst ? yield* sonst(r) : undefined;
            }
            if (z.rein) z.tu(r, w);
            else yield* z.tu(r, w);
            if (L.spur) yield { a: "nach", k, r, w, runde, womit };
            const e = yield* rumpf(r);
            if (e === RAUS) return;
            if (e !== undefined && e !== WEITER) return e;
          }
        },
      };
    }

    // Eigener Bereich für die Namen einer Funktion
    bereich(k, B, art = "def") {
      const s = art == "lambda" ? { lokal: new Set(), global: new Set(), fremd: new Set() } : sammle(k.rumpf);
      k.parameter?.forEach(p => {
        s.lokal.add(p.n);
        if (s.global.has(p.n))
          throw new Fehler("SyntaxError", `name '${p.n}' is parameter and global`, {
            zeile: k.z,
            s: k.s,
            e: k.e,
            code: "syntax",
          });
      });
      return { art, auf: B, ...s, k };
    }

    def(k, B) {
      const L = this;
      const C = this.bereich(k, B);
      const rumpf = this.block(k.rumpf, C);
      const S = k.parameter.map(p => p.standard && this.x(p.standard, B));
      const setz = this.setzName(k.n, B);
      k.lauf = rumpf;
      return {
        *tu(r) {
          const W = [];
          for (const s of S) W.push(s ? (s.rein ? s.tu(r) : yield* s.tu(r)) : undefined);
          const f = new Funktion(k.n, k, r, W);
          f.rumpf = rumpf;
          setz(r, f);
          L.w = f;
        },
      };
    }

    klasse(k, B) {
      const L = this;
      const C = { art: "klasse", auf: B, ...sammle(k.rumpf), k };
      const rumpf = this.block(k.rumpf, C);
      const m = k.mutter && this.x(k.mutter, B);
      const setz = this.setzName(k.n, B);
      return {
        *tu(r) {
          const mutter = m ? (m.rein ? m.tu(r) : yield* m.tu(r)) : typ("object");
          L.k = k;
          if (!(mutter instanceof Klasse)) wirf("TypeError", "bases must be types");
          const q = new Rahmen(k.n, k, r);
          q.klasse = true;
          yield* rumpf(q);
          q.v.forEach(f => {
            if (f instanceof Funktion) f.voll = k.n + "." + f.n;
          });
          const neu = new Klasse(k.n, mutter, q.v, { eigen: true });
          setz(r, neu);
          L.w = neu;
        },
      };
    }

    loesche(k, B) {
      const L = this;
      const X = k.X.map(x =>
        x.t == "name"
          ? { n: x.n, wo: this.wo(x.n, B), k: x }
          : {
              x: this.x(x.x, B),
              i: x.t == "index" ? this.x(x.i, B) : null,
              S: x.t == "schnitt" && [x.von, x.bis, x.schritt].map(y => y && this.x(y, B)),
              k: x,
            },
      );
      return {
        *tu(r) {
          for (const { n, wo, x, i, S, k } of X) {
            L.k = k;
            if (n) {
              const q = L.rahmen(wo, r);
              if (!q.v.delete(n)) wirf("NameError", `name '${n}' is not defined`, "name", { name: n });
              continue;
            }
            const y = x.rein ? x.tu(r) : yield* x.tu(r);
            const j = i && (i.rein ? i.tu(r) : yield* i.tu(r));
            L.k = k;
            if (S) {
              if (!(y instanceof Liste))
                wirf("TypeError", `'${typname(y)}' object does not support item deletion`, "fest", {
                  art: typname(y),
                });
              const W = [];
              for (const s of S) W.push(s ? (s.rein ? s.tu(r) : yield* s.tu(r)) : null);
              const [p, q, s] = grenzen(...W, y.a.length);
              const weg = new Set();
              for (let l = p; s > 0 ? l < q : l > q; l += s) weg.add(l);
              y.a.splice(0, y.a.length, ...y.a.filter((_, l) => !weg.has(l)));
            } else if (!i) {
              if (!y?.d?.delete(k.n)) L.keinMerkmal(y, k.n);
            } else if (y instanceof Liste) {
              const p = stelle(j, "list");
              const q = p < 0 ? p + y.a.length : p;
              if (q < 0 || q >= y.a.length)
                wirf("IndexError", "list assignment index out of range", "index-weit", {
                  i: p,
                  lang: y.a.length,
                  was: "list",
                });
              y.a.splice(q, 1);
            } else if (y instanceof Woerterbuch) {
              hol(y, j, L);
              y.m.delete(kennung(j));
            } else {
              wirf("TypeError", `'${typname(y)}' object doesn't support item deletion`, "fest", {
                art: typname(y),
              });
            }
          }
        },
      };
    }

    versuche(k, B) {
      const L = this;
      const rumpf = this.block(k.rumpf, B);
      const F = k.faenge.map(f => ({
        k: f,
        art: f.art && this.x(f.art, B),
        setz: f.als && this.setzName(f.als, B),
        wo: f.als && this.wo(f.als, B),
        rumpf: this.block(f.rumpf, B),
      }));
      const sonst = k.sonst && this.block(k.sonst, B);
      const ende = k.ende && this.block(k.ende, B);
      return {
        selbst: true,
        *tu(r) {
          let aus;
          const tief = L.stapel.length;
          if (L.spur) yield { a: "nach", k: { ...k, t: "versuch" }, r };
          try {
            try {
              aus = yield* rumpf(r);
              if (aus === undefined && sonst) aus = yield* sonst(r);
            } catch (roh) {
              const e = L.orten(roh);
              if (!(e instanceof Fehler) || e.art == "KeyboardInterrupt" || e.code == "endlos") throw e;
              L.stapel.length = tief;
              const x = L.alsObjekt(e);
              let da = false;
              for (const f of F) {
                let passt = !f.art;
                if (f.art) {
                  const A = f.art.rein ? f.art.tu(r) : yield* f.art.tu(r);
                  passt = (A instanceof Tupel ? A.a : [A]).some(a => a instanceof Klasse && x.k.ist(a));
                }
                if (!passt) continue;
                da = true;
                if (f.setz) f.setz(r, x);
                const davor = L.gefangen;
                L.gefangen = e;
                if (L.spur) yield { a: "nach", k: f.k, r, fehler: e };
                aus = yield* f.rumpf(r);
                L.gefangen = davor;
                if (f.wo) L.rahmen(f.wo, r).v.delete(f.k.als);
                break;
              }
              if (!da) throw e;
            }
          } finally {
            if (ende) {
              const x = yield* ende(r);
              if (x !== undefined) return x;
            }
          }
          return aus;
        },
      };
    }

    // Ein Fehler als Python-Objekt, für except … as e
    alsObjekt(e) {
      if (e.wert) return e.wert;
      const x = new Objekt(PY.AUSNAHMEN[e.art] || PY.AUSNAHMEN.Exception);
      x.args = e.args || (e.original ? [e.original] : []);
      e.wert = x;
      return x;
    }

    /* ---------- Namen ---------- */
    // Wo wohnt ein Name? -1: im Hauptprogramm, sonst so viele Rahmen nach außen
    wo(n, B) {
      if (B.art == "modul" || B.global.has(n)) return -1;
      if (B.lokal.has(n)) return 0;
      let t = 1;
      for (let C = B.auf; C; C = C.auf, t++) {
        if (C.art == "modul") return -1;
        if (C.art != "klasse" && C.lokal.has(n)) return t;
        if (C.global.has(n)) return -1;
      }
      return -1;
    }
    rahmen(wo, r) {
      if (wo < 0) return this.G;
      for (; wo > 0; wo--) r = r.auf;
      return r;
    }
    setzName(n, B) {
      const wo = this.wo(n, B);
      const G = this.G;
      if (wo < 0)
        return (r, w) => {
          G.v.set(n, w);
        };
      if (!wo)
        return (r, w) => {
          r.v.set(n, w);
        };
      return (r, w) => {
        this.rahmen(wo, r).v.set(n, w);
      };
    }

    ziel(z, B) {
      const L = this;
      switch (z.t) {
        case "name": {
          const setz = this.setzName(z.n, B);
          return { rein: true, tu: setz };
        }
        case "index": {
          const x = this.x(z.x, B);
          const i = this.x(z.i, B);
          return this.zusammen([x, i], ([y, j], r, w) => {
            L.k = z;
            setz(y, j, w, L);
          });
        }
        case "punkt": {
          const x = this.x(z.x, B);
          return this.zusammen([x], ([y], r, w) => {
            L.k = z;
            if (y instanceof Objekt || (y instanceof Klasse && y.eigen) || y instanceof Funktion) {
              (y.d = y.d || new Map()).set(z.n, w);
            } else if (y instanceof Modul) {
              y.d.set(z.n, w);
            } else {
              L.keinMerkmal(y, z.n);
            }
          });
        }
        case "schnitt": {
          const X = [z.x, z.von, z.bis, z.schritt].map(y =>
            y ? this.x(y, B) : { rein: true, tu: () => null },
          );
          return this.zusammen(X, ([y, von, bis, schritt], r, w) => {
            L.k = z;
            if (!(y instanceof Liste))
              wirf("TypeError", `'${typname(y)}' object does not support item assignment`, "fest", {
                art: typname(y),
              });
            const [p, q, s] = grenzen(von, bis, schritt, y.a.length);
            const neu = alle(w, L);
            if (s == 1) y.a.splice(p, Math.max(0, q - p), ...neu);
            else {
              const I = [];
              for (let i = p; s > 0 ? i < q : i > q; i += s) I.push(i);
              if (I.length != neu.length)
                wirf(
                  "ValueError",
                  `attempt to assign sequence of size ${neu.length} to extended slice of size ${I.length}`,
                );
              I.forEach((i, j) => (y.a[i] = neu[j]));
            }
          });
        }
        case "stern":
          return this.ziel(z.x, B);
        case "tupel":
        case "liste": {
          const Z = z.x.map(y => this.ziel(y, B));
          const stern = z.x.findIndex(y => y.t == "stern");
          const teile = w => {
            L.k = z;
            if (!(w instanceof Liste || w instanceof Tupel || typeof w == "string") && !L.durchgehbar(w))
              wirf("TypeError", `cannot unpack non-iterable ${typname(w)} object`, "auspacken-art", {
                art: typname(w),
                n: Z.length,
              });
            const A = alle(w, L);
            if (stern >= 0) {
              if (A.length < Z.length - 1)
                wirf(
                  "ValueError",
                  `not enough values to unpack (expected at least ${Z.length - 1}, got ${A.length})`,
                  "auspacken",
                  { n: Z.length - 1, da: A.length },
                );
              const hinten = Z.length - stern - 1;
              return [
                ...A.slice(0, stern),
                new Liste(A.slice(stern, A.length - hinten)),
                ...A.slice(A.length - hinten),
              ];
            }
            if (A.length < Z.length)
              wirf(
                "ValueError",
                `not enough values to unpack (expected ${Z.length}, got ${A.length})`,
                "auspacken",
                { n: Z.length, da: A.length },
              );
            if (A.length > Z.length)
              wirf("ValueError", `too many values to unpack (expected ${Z.length})`, "auspacken", {
                n: Z.length,
                da: A.length,
              });
            return A;
          };
          if (Z.every(y => y.rein))
            return {
              rein: true,
              tu(r, w) {
                const A = teile(w);
                Z.forEach((y, i) => y.tu(r, A[i]));
              },
            };
          return {
            *tu(r, w) {
              const A = teile(w);
              for (let i = 0; i < Z.length; i++) Z[i].rein ? Z[i].tu(r, A[i]) : yield* Z[i].tu(r, A[i]);
            },
          };
        }
      }
      throw new Error("Unbekanntes Ziel " + z.t);
    }

    durchgehbar(w) {
      return (
        w instanceof Liste ||
        w instanceof Tupel ||
        w instanceof Bereich ||
        w instanceof Woerterbuch ||
        w instanceof Menge ||
        w instanceof Folge ||
        w instanceof Sicht ||
        (w instanceof Objekt && !!w.k.hol("__iter__"))
      );
    }

    aendere(k, B) {
      const L = this;
      const w = this.x(k.wert, B);
      const z = k.ziel;
      const neu = (a, b) => {
        L.k = k;
        // Eine Liste wächst bei += selbst, statt neu zu entstehen
        if (k.op == "+" && a instanceof Liste) {
          a.a.push(...alle(b, L));
          return a;
        }
        try {
          return rechne(k.op, a, b, L);
        } catch (e) {
          e.original = e.original?.replace(/^(unsupported operand type\(s\) for \S+):/, "$1=:");
          throw e;
        }
      };
      if (z.t == "name") {
        const x = this.x(z, B);
        const setz = this.setzName(z.n, B);
        return this.zusammen([x, w], ([a, b], r) => {
          const c = neu(a, b);
          setz(r, c);
          L.w = c;
        });
      }
      if (z.t == "index") {
        const X = [this.x(z.x, B), this.x(z.i, B)];
        return {
          *tu(r) {
            const y = X[0].rein ? X[0].tu(r) : yield* X[0].tu(r);
            const i = X[1].rein ? X[1].tu(r) : yield* X[1].tu(r);
            L.k = z;
            const a = hol(y, i, L);
            const b = w.rein ? w.tu(r) : yield* w.tu(r);
            const c = neu(a, b);
            setz(y, i, c, L);
            L.w = c;
          },
        };
      }
      if (z.t == "punkt") {
        const x = this.x(z.x, B);
        return this.zusammen([x, w], ([y, b]) => {
          L.k = z;
          const c = neu(L.merkmal(y, z.n), b);
          L.k = z;
          if (!y.d) L.keinMerkmal(y, z.n);
          y.d.set(z.n, c);
          L.w = c;
        });
      }
      throw new Error("Unbekanntes Ziel " + z.t);
    }

    /* ---------- Ausdrücke ---------- */
    // Einen Ausdruck, der nichts verändert, noch einmal ausrechnen. Damit erklärt Pythia, wie sie rechnet
    rechneAus(k, r) {
      const H = { art: "modul", lokal: new Set(), global: new Set(), auf: null };
      const davor = this.k;
      try {
        return this.x(k, r === this.G ? H : { ...H, art: "def", lokal: new Set(r.v.keys()), auf: H }).tu(r);
      } finally {
        this.k = davor;
      }
    }

    // Teile ausrechnen, dann zusammensetzen. Nur wenn ein Teil anhalten kann, wird daraus ein Generator.
    zusammen(X, f) {
      if (X.every(x => x.rein)) {
        const [a, b] = X;
        if (X.length == 1) return { rein: true, tu: (r, w) => f([a.tu(r)], r, w) };
        if (X.length == 2) return { rein: true, tu: (r, w) => f([a.tu(r), b.tu(r)], r, w) };
        return {
          rein: true,
          tu: (r, w) =>
            f(
              X.map(x => x.tu(r)),
              r,
              w,
            ),
        };
      }
      return {
        *tu(r, w) {
          const W = [];
          for (const x of X) W.push(x.rein ? x.tu(r) : yield* x.tu(r));
          return f(W, r, w);
        },
      };
    }

    x(k, B) {
      const L = this;
      switch (k.t) {
        case "zahl":
        case "text":
        case "wahr": {
          const w = k.w;
          return { rein: true, tu: () => w };
        }
        case "name":
          return this.liesName(k, B);
        case "ftext": {
          const T = k.teile.map(t => (typeof t == "string" ? t : this.feld(t, B)));
          const X = T.filter(t => typeof t != "string");
          return this.zusammen(X, W => {
            let i = 0;
            return T.map(t => (typeof t == "string" ? t : W[i++])).join("");
          });
        }
        case "liste":
        case "tupel":
        case "menge": {
          const X = k.x.map(y => this.x(y.t == "stern" ? y.x : y, B));
          const sterne = k.x.some(y => y.t == "stern") && k.x.map(y => y.t == "stern");
          const fertig = W => {
            if (sterne) {
              L.k = k;
              W = W.flatMap((w, i) => (sterne[i] ? alle(w, L) : [w]));
            }
            if (k.t == "liste") return new Liste(W);
            if (k.t == "tupel") return new Tupel(W);
            L.k = k;
            return new Menge(W);
          };
          return this.zusammen(X, W => fertig(k.x.length > 2 ? W : [...W]));
        }
        case "dict": {
          const X = k.p.flatMap(([a, b]) => [this.x(a, B), this.x(b, B)]);
          return this.zusammen(X, W => {
            const d = new Woerterbuch();
            L.k = k;
            for (let i = 0; i < W.length; i += 2) d.setz(W[i], W[i + 1]);
            return d;
          });
        }
        case "zwei": {
          const [a, b, op] = [this.x(k.l, B), this.x(k.r, B), k.op];
          if (a.rein && b.rein)
            return {
              rein: true,
              tu(r) {
                const x = a.tu(r);
                const y = b.tu(r);
                L.k = k;
                return rechne(op, x, y, L);
              },
            };
          return this.zusammen([a, b], ([x, y]) => {
            L.k = k;
            return rechne(op, x, y, L);
          });
        }
        case "eins":
          return this.zusammen([this.x(k.x, B)], ([x]) => {
            L.k = k;
            return vorzeichen(k.op, x, L);
          });
        case "nicht": {
          const x = this.x(k.x, B);
          return this.zusammen([x], ([w]) => !wahr(w, L));
        }
        case "vergleich":
          return this.vergleich(k, B);
        case "und":
        case "oder": {
          const X = k.x.map(y => this.x(y, B));
          const und = k.t == "und";
          if (X.every(x => x.rein))
            return {
              rein: true,
              tu(r) {
                let w;
                for (const x of X) {
                  w = x.tu(r);
                  if (wahr(w, L) != und) return w;
                }
                return w;
              },
            };
          return {
            *tu(r) {
              let w;
              for (const x of X) {
                w = x.rein ? x.tu(r) : yield* x.tu(r);
                if (wahr(w, L) != und) return w;
              }
              return w;
            },
          };
        }
        case "wennaus": {
          const [a, b, c] = [this.x(k.wenn, B), this.x(k.ja, B), this.x(k.nein, B)];
          if (a.rein && b.rein && c.rein)
            return { rein: true, tu: r => (wahr(a.tu(r), L) ? b.tu(r) : c.tu(r)) };
          return {
            *tu(r) {
              const y = wahr(a.rein ? a.tu(r) : yield* a.tu(r), L) ? b : c;
              return y.rein ? y.tu(r) : yield* y.tu(r);
            },
          };
        }
        case "index":
          return this.zusammen([this.x(k.x, B), this.x(k.i, B)], ([x, i]) => {
            L.k = k;
            return hol(x, i, L);
          });
        case "schnitt": {
          const X = [k.x, k.von, k.bis, k.schritt].map(y =>
            y ? this.x(y, B) : { rein: true, tu: () => null },
          );
          return this.zusammen(X, ([x, von, bis, schritt]) => {
            L.k = k;
            return schnitt(x, von, bis, schritt);
          });
        }
        case "punkt":
          return this.zusammen([this.x(k.x, B)], ([x]) => {
            L.k = k;
            return L.merkmal(x, k.n);
          });
        case "ruf":
          return this.ruf(k, B);
        case "lambda": {
          const C = this.bereich(k, B, "lambda");
          const y = this.x(k.x, C);
          const S = k.parameter.map(p => p.standard && this.x(p.standard, B));
          const kopf = { ...k, t: "def", n: "<lambda>" };
          return {
            rein: S.every(s => !s || s.rein),
            tu(r) {
              const f = new Funktion(
                "<lambda>",
                kopf,
                r,
                S.map(s => (s ? s.tu(r) : undefined)),
              );
              f.rumpf = function* (q) {
                return new Zurueck(y.rein ? y.tu(q) : yield* y.tu(q));
              };
              return f;
            },
          };
        }
        case "abk":
          return this.abkuerzung(k, B);
        case "stern":
          throw new Fehler("SyntaxError", "can't use starred expression here", {
            zeile: k.z,
            s: k.s,
            e: k.e,
            code: "syntax",
          });
      }
      throw new Error("Unbekannter Ausdruck " + k.t);
    }

    liesName(k, B) {
      const L = this;
      const n = k.n;
      const wo = this.wo(n, B);
      const G = this.G.v;
      const E = this.B;
      const fehlt = r => {
        L.k = k;
        throw L.keinName(n, k, B, r);
      };
      if (wo < 0) {
        // In einer Klasse zählt zuerst, was dort schon festgelegt ist
        return {
          rein: true,
          tu(r) {
            const w = G.get(n);
            if (w !== undefined) return w;
            const e = E.get(n);
            if (e !== undefined) return e;
            fehlt(r);
          },
        };
      }
      if (!wo)
        return {
          rein: true,
          tu(r) {
            const w = r.v.get(n);
            if (w !== undefined) return w;
            if (B.art == "klasse") {
              const g = G.get(n) ?? E.get(n);
              if (g !== undefined) return g;
            }
            L.k = k;
            wirf(
              "UnboundLocalError",
              `cannot access local variable '${n}' where it is not associated with a value`,
              "name-spaeter",
              { name: n, funktion: r.n, aussen: G.has(n) },
            );
          },
        };
      return {
        rein: true,
        tu(r) {
          const w = L.rahmen(wo, r).v.get(n);
          if (w !== undefined) return w;
          L.k = k;
          wirf(
            "NameError",
            `cannot access free variable '${n}' where it is not associated with a value in enclosing scope`,
            "name",
            { name: n },
          );
        },
      };
    }

    // Diesen Namen gibt es nicht. Welche ähnlichen gibt es?
    keinName(n, k, B, r) {
      const da = new Set([...this.G.v.keys(), ...this.B.keys(), ...PY.WORTE]);
      for (let q = r; q; q = q.auf) q.v.forEach((_, m) => da.add(m));
      da.delete("__name__");
      const aehnlich = PY.aehnlich(n, [...da]);
      const spaeter = this.spaeter(n, k.z);
      const e = new Fehler("NameError", `name '${n}' is not defined`, {
        code: /^_{2,}$/.test(n) ? "luecke" : "name",
        d: { name: n, aehnlich, ...spaeter, modul: PY.modulMit(n) },
      });
      if (e.d.modul && PY.module[n]) e.original += `. Did you forget to import '${n}'?`;
      else if (aehnlich && (!PY.WORTE.has(aehnlich) || /^(True|False|None)$/.test(aehnlich)))
        e.original += `. Did you mean: '${aehnlich}'?`;
      return e;
    }
    // Wird der Name erst weiter unten oder nur in einer Funktion festgelegt?
    spaeter(n, zeile) {
      const o = {};
      const geh = (S, f) => {
        const s = sammle(S);
        S.forEach(function such(k) {
          if (!k || typeof k != "object") return;
          if (Array.isArray(k)) return k.forEach(such);
          if (k.t == "def" || k.t == "klasse") {
            if (k.n == n && !f) o.unten = k.z;
            if (k.t == "def" && (sammle(k.rumpf).lokal.has(n) || k.parameter.some(p => p.n == n)))
              o.nurIn = k.n;
            return;
          }
          if (!s.lokal.has(n)) return;
          const ziele =
            k.t == "setze" ? k.ziele : k.t == "fuer" ? [k.ziel] : k.t == "aendere" ? [k.ziel] : [];
          if (ziele.some(z => z.n == n) && k.z >= zeile && !o.unten) o.unten = k.z;
          for (const m in k) if (typeof k[m] == "object") such(k[m]);
        });
      };
      geh(this.baum.rumpf);
      return o;
    }

    vergleich(k, B) {
      const L = this;
      const X = [this.x(k.l, B), ...k.k.map(([, y]) => this.x(y, B))];
      const O = k.k.map(([op]) => op);
      const eins = (op, a, b) => {
        L.k = k;
        switch (op) {
          case "==":
            return gleich(a, b, L);
          case "!=":
            return !gleich(a, b, L);
          case "in":
            return enthaelt(b, a, L);
          case "not in":
            return !enthaelt(b, a, L);
          case "is":
          case "is not":
            return (a === b || (typeof a == "number" && Object.is(a, b))) == (op == "is");
          default:
            return ordne(op, a, b, L);
        }
      };
      if (O.length == 1) {
        const [a, b] = X;
        const op = O[0];
        if (a.rein && b.rein) return { rein: true, tu: r => eins(op, a.tu(r), b.tu(r)) };
        return this.zusammen(X, ([x, y]) => eins(op, x, y));
      }
      return {
        rein: X.every(x => x.rein),
        ...(X.every(x => x.rein)
          ? {
              tu(r) {
                let a = X[0].tu(r);
                for (let i = 0; i < O.length; i++) {
                  const b = X[i + 1].tu(r);
                  if (!eins(O[i], a, b)) return false;
                  a = b;
                }
                return true;
              },
            }
          : {
              *tu(r) {
                let a = X[0].rein ? X[0].tu(r) : yield* X[0].tu(r);
                for (let i = 0; i < O.length; i++) {
                  const y = X[i + 1];
                  const b = y.rein ? y.tu(r) : yield* y.tu(r);
                  if (!eins(O[i], a, b)) return false;
                  a = b;
                }
                return true;
              },
            }),
      };
    }

    // Ein Feld in einem f-String: Wert, Umwandlung, Form
    feld(t, B) {
      const L = this;
      const x = this.x(t.x, B);
      const F = t.form?.map(y => (typeof y == "string" ? y : this.feld(y, B)));
      const X = [x, ...(F?.filter(y => typeof y != "string") || [])];
      return this.zusammen(X, ([w, ...R]) => {
        L.k = t.x;
        let i = 0;
        const form = F ? F.map(y => (typeof y == "string" ? y : R[i++])).join("") : "";
        const um = t.um || (t.gleich && !F ? "r" : "");
        const v = um == "r" || um == "a" ? repr(w, L) : um == "s" ? str(w, L) : w;
        return t.gleich + PY.forme(v, form, L);
      });
    }

    abkuerzung(k, B) {
      const L = this;
      const namen = new Set();
      k.F.forEach(f => sammle([{ t: "setze", ziele: [f.ziel] }]).lokal.forEach(n => namen.add(n)));
      const C = { art: "abk", auf: B, lokal: namen, global: new Set(), fremd: new Set() };
      // Der erste Bereich gehört noch zur Umgebung
      const F = k.F.map((f, i) => ({
        ziel: this.ziel(f.ziel, C),
        womit: this.x(f.womit, i ? C : B),
        wenn: f.wenn.map(w => this.x(w, C)),
        k: f.womit,
      }));
      const x = this.x(k.x, C);
      const w = k.wert && this.x(k.wert, C);
      const teile = [x, w, ...F.flatMap(f => [f.ziel, f.womit, ...f.wenn])].filter(Boolean);
      const fertig = A => {
        L.k = k;
        if (k.art == "liste") return new Liste(A);
        if (k.art == "menge") return new Menge(A);
        if (k.art == "dict") {
          const d = new Woerterbuch();
          A.forEach(([a, b]) => d.setz(a, b));
          return d;
        }
        const n = folge(new Liste(A), L);
        return new Folge(n, "generator");
      };
      if (teile.every(y => y.rein))
        return {
          rein: true,
          tu(r) {
            const q = new Rahmen(r.n, k, r);
            q.abk = true;
            const A = [];
            const geh = i => {
              if (i == F.length) {
                A.push(w ? [x.tu(q), w.tu(q)] : x.tu(q));
                return;
              }
              const f = F[i];
              const y = f.womit.tu(i ? q : r);
              L.k = f.k;
              const n = folge(y, L);
              for (let v; (v = n()) !== ENDE;) {
                f.ziel.tu(q, v);
                if (f.wenn.every(b => wahr(b.tu(q), L))) geh(i + 1);
                if (A.length > 5e6) wirf("MemoryError", "Das wird zu lang für die Werkstatt.", "zu-gross");
              }
            };
            geh(0);
            return fertig(A);
          },
        };
      const g = function* (y, r) {
        return y.rein ? y.tu(r) : yield* y.tu(r);
      };
      return {
        *tu(r) {
          const q = new Rahmen(r.n, k, r);
          q.abk = true;
          const A = [];
          const geh = function* (i) {
            if (i == F.length) {
              const a = yield* g(x, q);
              A.push(w ? [a, yield* g(w, q)] : a);
              return;
            }
            const f = F[i];
            const y = yield* g(f.womit, i ? q : r);
            L.k = f.k;
            const n = folge(y, L);
            for (let v; (v = n()) !== ENDE;) {
              if (++L.n >= L.halt) yield* L.luft();
              f.ziel.tu(q, v);
              let ok = true;
              for (const b of f.wenn) if (!wahr(yield* g(b, q), L)) ok = false;
              if (ok) yield* geh(i + 1);
            }
          };
          yield* geh(0);
          return fertig(A);
        },
      };
    }

    /* ---------- Merkmale: ding.name ---------- */
    merkmal(x, n) {
      if (x instanceof Objekt) {
        if (x.d.has(n)) return x.d.get(n);
        const f = x.k.hol(n);
        if (f !== undefined)
          return f instanceof Funktion || f instanceof Eingebaut
            ? f.stumm
              ? f.f([x], null, this)
              : new Methode(x, f)
            : f;
        if (n == "args" && x.args) return new Tupel(x.args);
        if (n == "__class__") return x.k;
        if (n == "__dict__") {
          const d = new Woerterbuch();
          x.d.forEach((w, k) => d.setz(k, w));
          return d;
        }
      } else if (x instanceof Modul) {
        if (x.d.has(n)) return x.d.get(n);
      } else if (x instanceof Klasse) {
        const f = x.hol(n) ?? (x.eigen ? undefined : PY.methoden[x.n]?.[n]);
        if (f !== undefined) return f;
        if (n == "__name__") return x.n;
      } else if (x instanceof Funktion || x instanceof Eingebaut) {
        if (n == "__name__") return x.n;
        if (n == "__doc__") return x.k?.hilfe ?? null;
        if (x.d?.has(n)) return x.d.get(n);
      } else {
        const f = PY.methoden[typname(x)]?.[n];
        if (f) return new Methode(x, f);
      }
      this.keinMerkmal(x, n);
    }
    keinMerkmal(x, n) {
      const art = typname(x);
      const da =
        x instanceof Objekt
          ? [
              ...x.d.keys(),
              ...(function* () {
                for (let k = x.k; k; k = k.mutter) yield* k.d.keys();
              })(),
            ]
          : x instanceof Modul
            ? [...x.d.keys()]
            : Object.keys(PY.methoden[art] || {});
      const aehnlich = PY.aehnlich(n, da);
      wirf(
        "AttributeError",
        x instanceof Modul
          ? `module '${x.n}' has no attribute '${n}'${aehnlich ? `. Did you mean: '${aehnlich}'?` : ""}`
          : x instanceof Klasse
            ? `type object '${x.n}' has no attribute '${n}'`
            : `'${art}' object has no attribute '${n}'${aehnlich ? `. Did you mean: '${aehnlich}'?` : ""}`,
        "merkmal",
        { art: x instanceof Modul ? "module" : art, n, aehnlich, modul: x instanceof Modul ? x.n : "" },
      );
    }

    modul(n, k) {
      if (this.module.has(n)) return this.module.get(n);
      const baue = Object.hasOwn(PY.module, n) && PY.module[n];
      if (!baue) {
        this.k = k;
        wirf("ModuleNotFoundError", `No module named '${n}'`, "modul", {
          name: n,
          aehnlich: PY.aehnlich(n, Object.keys(PY.module)),
          in: PY.modulMit(n),
          echt: PY.ECHTE_MODULE.has(n),
        });
      }
      const M = new Modul(n, baue(this));
      this.module.set(n, M);
      return M;
    }

    /* ---------- Aufrufe ---------- */
    ruf(k, B) {
      const L = this;
      const A = k.a.map(y => this.x(y.t == "stern" ? y.x : y, B));
      const sterne = k.a.some(y => y.t == "stern") && k.a.map(y => y.t == "stern");
      const N = k.k.map(([, y]) => this.x(y, B));
      const namen = k.k.map(([n]) => n);
      const na = A.length;
      const werte = W => {
        let a = W.slice(0, na);
        if (sterne) a = a.flatMap((w, i) => (sterne[i] ? alle(w, L) : [w]));
        if (!namen.length) return [a, null];
        const K = new Map();
        namen.forEach((n, i) => {
          const w = W[na + i];
          if (n) K.set(n, w);
          else if (w instanceof Woerterbuch) w.m.forEach(([s, y]) => K.set(String(s), y));
          else wirf("TypeError", "argument after ** must be a mapping, not " + typname(w));
        });
        return [a, K];
      };
      const X = [...A, ...N];
      const rein = X.every(x => x.rein);
      // Methoden: Ding und Name getrennt, damit kein Zwischending entsteht
      if (k.f.t == "punkt") {
        const o = this.x(k.f.x, B);
        const n = k.f.n;
        const schnell = rein && o.rein && !this.klassen && !PY.GEN.has(n) && !this.eigen.has(n);
        const finde = x => {
          L.k = k.f;
          if (x instanceof Modul || x instanceof Objekt || x instanceof Klasse || x === null)
            return [L.merkmal(x, n)];
          const f = PY.methoden[typname(x)]?.[n];
          return f ? [f, x] : [L.merkmal(x, n)];
        };
        if (schnell)
          return {
            rein: true,
            tu(r) {
              const x = o.tu(r);
              const [f, ich] = finde(x);
              const W = [];
              for (let i = 0; i < X.length; i++) W.push(X[i].tu(r));
              const [a, K] = werte(W);
              L.k = k;
              if (ich !== undefined) a.unshift(ich);
              return L.merkRuf(k, r, L.rufeKurz(f, a, K, k));
            },
          };
        return {
          *tu(r) {
            const x = o.rein ? o.tu(r) : yield* o.tu(r);
            const [f, ich] = finde(x);
            const W = [];
            for (const y of X) W.push(y.rein ? y.tu(r) : yield* y.tu(r));
            const [a, K] = werte(W);
            L.k = k;
            if (ich !== undefined) a.unshift(ich);
            return L.merkRuf(k, r, yield* L.rufe(f, a, K, k, r));
          },
        };
      }
      const f = this.x(k.f, B);
      const n = k.f.t == "name" ? k.f.n : "";
      const bekannt = n && !this.eigen.has(n) && this.B.get(n);
      if (rein && bekannt && !PY.GEN.has(n))
        return {
          rein: true,
          tu(r) {
            const W = [];
            for (let i = 0; i < X.length; i++) W.push(X[i].tu(r));
            const [a, K] = werte(W);
            L.k = k;
            return L.merkRuf(k, r, L.rufeKurz(bekannt, a, K, k));
          },
        };
      return {
        *tu(r) {
          const g = f.rein ? f.tu(r) : yield* f.tu(r);
          const W = [];
          for (const y of X) W.push(y.rein ? y.tu(r) : yield* y.tu(r));
          const [a, K] = werte(W);
          L.k = k;
          return L.merkRuf(k, r, yield* L.rufe(g, a, K, k, r));
        },
      };
    }

    // Schritt für Schritt: Was kam bei diesem Aufruf heraus? Pythia setzt es in die Rechnung ein
    merkRuf(k, r, w) {
      if (this.spur) (r.rufe = r.rufe || []).push({ k, w });
      return w;
    }

    // Eingebautes ohne Anhalten
    rufeKurz(f, A, K, k) {
      if (f instanceof Eingebaut && !f.gen) return f.f(A, K, this) ?? null;
      if (f instanceof Klasse && f.baue) return f.baue(A, K, this) ?? null;
      return this.rufeGleich(f, A, K);
    }

    *rufe(f, A, K, k, r) {
      if (f instanceof Funktion) return yield* this.eigene(f, A, K, k, r);
      if (f instanceof Eingebaut) {
        const w = f.gen ? yield* f.f(A, K, this, r) : f.f(A, K, this, r);
        return w ?? null;
      }
      if (f instanceof Methode) return yield* this.rufe(f.f, [f.ich, ...A], K, k, r);
      if (f instanceof Klasse) {
        if (f.baue) return f.baue(A, K, this) ?? null;
        const x = new Objekt(f);
        if (f.ist(PY.AUSNAHMEN.BaseException)) x.args = A;
        for (let q = f; q; q = q.mutter) if (q.neu) q.neu(x, this);
        const init = f.hol("__init__");
        if (init) {
          const w = yield* this.rufe(init, [x, ...A], K, k, r);
          if (w !== null) wirf("TypeError", `__init__() should return None, not '${typname(w)}'`);
        } else if (A.length && !x.args) {
          wirf("TypeError", `${f.n}() takes no arguments`, "keine-werte", { name: f.n });
        }
        return x;
      }
      const g = f instanceof Objekt && f.k.hol("__call__");
      if (g) return yield* this.rufe(g, [f, ...A], K, k, r);
      this.k = k?.f || k || this.k;
      const name = k?.f?.t == "name" ? k.f.n : "";
      wirf("TypeError", `'${typname(f)}' object is not callable`, "nicht-rufbar", {
        art: typname(f),
        name,
        eingebaut: !!name && PY.eingebautNamen().includes(name),
        zahl: k?.f?.t == "zahl" || !!k?.f?.klammer,
      });
    }

    // Eine selbst geschriebene Funktion
    *eigene(f, A, K, k, r) {
      const q = new Rahmen(f.n, f.k, f.auf);
      this.binde(f, A, K, q);
      if (this.stapel.length >= 990)
        wirf("RecursionError", "maximum recursion depth exceeded", "zu-tief", { name: f.n });
      this.stapel.push({ r: q, k });
      if (this.spur) yield { a: "ruf", k, r: q, von: r, f };
      const e = yield* f.rumpf(q);
      const w = e instanceof Zurueck ? e.w : null;
      if (this.spur) yield { a: "zurueck", k, r: q, von: r, w, f, ohne: !(e instanceof Zurueck) };
      this.stapel.pop();
      return w;
    }

    // Sofort bis zum Ende ausführen, zum Beispiel __str__ oder sorted(key=…). input() geht dort nicht.
    rufeGleich(f, A, K = null) {
      const spur = [this.spur, this.wach];
      this.spur = this.wach = false;
      const g = this.rufe(f, A, K, this.k);
      const halt = this.halt;
      const ab = this.n;
      let x = g.next();
      while (!x.done) {
        if (x.value.a == "ein") wirf("RuntimeError", "input() geht an dieser Stelle nicht.");
        if (this.n - ab > 3e6) wirf("TimeoutError", "Das dauert zu lange.", "endlos");
        this.halt = this.n + 5000;
        x = g.next();
      }
      this.halt = halt;
      [this.spur, this.wach] = spur;
      return x.value;
    }

    // Werte auf die Parameter verteilen, mit den Meldungen des echten Python
    binde(f, A, K, q) {
      const P = f.k.parameter;
      const V = q.v;
      const name = f.voll || f.n;
      const norm = P.filter(p => !p.art && !p.nurName);
      const liste = P.find(p => p.art == "*");
      const buch = P.find(p => p.art == "**");
      const d = { name, soll: norm.map(p => p.n), da: A.length, zeile: f.k.z };
      if (A.length > norm.length && !liste) {
        const mit = norm.filter(
          (p, i) =>
            !f.standard[P.indexOf(p)] &&
            f.standard[P.indexOf(p)] !== null &&
            f.standard[P.indexOf(p)] === undefined,
        ).length;
        const von = mit < norm.length ? `from ${mit} to ${norm.length}` : String(norm.length);
        wirf(
          "TypeError",
          `${name}() takes ${von} positional argument${norm.length == 1 && mit == norm.length ? "" : "s"} but ${A.length} ${A.length == 1 ? "was" : "were"} given`,
          "zu-viele-werte",
          d,
        );
      }
      norm.forEach((p, i) => i < A.length && V.set(p.n, A[i]));
      if (liste) V.set(liste.n, new Tupel(A.slice(norm.length)));
      const rest = buch && new Woerterbuch();
      K?.forEach((w, n) => {
        const p = P.find(x => x.n == n && !x.art);
        if (!p) {
          if (!rest)
            wirf("TypeError", `${name}() got an unexpected keyword argument '${n}'`, "wert-name", {
              ...d,
              n,
            });
          rest.setz(n, w);
        } else if (V.has(n)) {
          wirf("TypeError", `${name}() got multiple values for argument '${n}'`, "wert-doppelt", {
            ...d,
            name: n,
          });
        } else {
          V.set(n, w);
        }
      });
      const fehlen = [];
      const nurNamen = [];
      P.forEach((p, i) => {
        if (p.art || V.has(p.n)) return;
        if (f.standard[i] !== undefined) V.set(p.n, f.standard[i]);
        else (p.nurName ? nurNamen : fehlen).push(p.n);
      });
      const F = fehlen.length ? fehlen : nurNamen;
      if (F.length) {
        const L = F.map(n => `'${n}'`);
        const text = L.length < 3 ? L.join(" and ") : L.slice(0, -1).join(", ") + ", and " + L.at(-1);
        wirf(
          "TypeError",
          `${name}() missing ${F.length} required ${fehlen.length ? "positional" : "keyword-only"} argument${F.length == 1 ? "" : "s"}: ${text}`,
          "werte-fehlen",
          { ...d, fehlen: F },
        );
      }
      // In der Reihenfolge der Parameter anzeigen
      const R = P.map(p => [p.n, V.get(p.n)]);
      V.clear();
      R.forEach(([n, w]) => V.set(n, w));
      if (rest) V.set(buch.n, rest);
    }
  }

  Object.assign(PY, {
    Liste,
    Tupel,
    Woerterbuch,
    Menge,
    Bereich,
    Funktion,
    Eingebaut,
    Methode,
    Modul,
    Klasse,
    Objekt,
    Folge,
    Sicht,
    Rahmen,
    Lauf,
    ENDE,
    TYPEN,
    typ,
    typname,
    kennung,
    wirf,
    repr,
    str,
    wahr,
    gleich,
    ordne,
    rechne,
    folge,
    alle,
    hol,
    setz,
    stelle,
    grenzen,
    zahlig,
    ganz,
    gerundet,
    fest,
    kommatext,
    zeichen,
    sammle,
  });
}

/* Python-Werkstatt, Teil 3: der Wortschatz. Hier steht alles, was Python von Haus aus kann:
     eingebaute Funktionen   print, input, len, range, int, str …
     Methoden                von Texten, Listen, Wörterbüchern …, zum Beispiel "abc".upper()
     Module                  random, math, time und datetime. turtle und station stehen in buehne.js.
   Eine Funktion bekommt A (die Werte), K (Werte mit Namen, Map oder null) und L (den Lauf).

   Eine neue Funktion hinzufügen: unten bei „Eingebaute Funktionen“ eine Zeile
     neu("name", 1, 2, (A, K, L) => …)      1 bis 2 Werte
   Die deutschen Erklärungen zu Fehlern stehen in pythia.js. */
{
  const {
    Fehler,
    Liste,
    Tupel,
    Woerterbuch,
    Menge,
    Bereich,
    Eingebaut,
    Funktion,
    Methode,
    Klasse,
    Objekt,
    Folge,
    Sicht,
    ENDE,
    typ,
    typname,
    wirf,
    repr,
    str,
    wahr,
    gleich,
    ordne,
    rechne,
    folge,
    alle,
    stelle,
    grenzen,
    zahlig,
    ganz,
    gerundet,
    fest,
    zeichen,
  } = PY;

  const GEN = new Set(["input", "sleep"]); // Namen, die das Programm anhalten können
  const mz = (n, eins, viele) => `${n} ${n == 1 ? eins : viele}`;

  // Stimmt die Zahl der Werte?
  function zaehle(n, A, K, min, max, namen) {
    const da = A.length + (K ? K.size : 0);
    K?.forEach((_, k) => {
      if (!namen) wirf("TypeError", `${n}() takes no keyword arguments`, "wert-name", { name: n, n: k });
      if (!namen.includes(k))
        wirf("TypeError", `${n}() got an unexpected keyword argument '${k}'`, "wert-name", {
          name: n,
          n: k,
          da: namen,
        });
    });
    if (da >= min && da <= max) return;
    const d = { name: n, min, max, da };
    if (min == max)
      wirf(
        "TypeError",
        min
          ? `${n}() takes exactly ${min == 1 ? "one argument" : min + " arguments"} (${da} given)`
          : `${n}() takes no arguments (${da} given)`,
        "zahl-werte",
        d,
      );
    wirf(
      "TypeError",
      da < min
        ? `${n} expected at least ${mz(min, "argument", "arguments")}, got ${da}`
        : `${n} expected at most ${mz(max, "argument", "arguments")}, got ${da}`,
      "zahl-werte",
      d,
    );
  }

  const funktion = (n, min, max, f, o = {}) =>
    new Eingebaut(
      n,
      (A, K, L, r) => {
        zaehle(n, A, K, min, max, o.namen);
        return f(A, K, L, r);
      },
      o,
    );

  /* ---------- Fehlerarten ---------- */
  const AUSNAHMEN = {};
  const stamm = (n, mutter) => (AUSNAHMEN[n] = new Klasse(n, mutter ? AUSNAHMEN[mutter] : typ("object")));
  stamm("BaseException");
  stamm("Exception", "BaseException");
  ["SystemExit", "KeyboardInterrupt"].forEach(n => stamm(n, "BaseException"));
  (
    "ArithmeticError AssertionError AttributeError EOFError ImportError LookupError MemoryError NameError OSError " +
    "RuntimeError StopIteration SyntaxError TypeError ValueError TimeoutError"
  )
    .split(" ")
    .forEach(n => stamm(n, "Exception"));
  Object.entries({
    ZeroDivisionError: "ArithmeticError",
    OverflowError: "ArithmeticError",
    ModuleNotFoundError: "ImportError",
    IndexError: "LookupError",
    KeyError: "LookupError",
    UnboundLocalError: "NameError",
    FileNotFoundError: "OSError",
    RecursionError: "RuntimeError",
    NotImplementedError: "RuntimeError",
    IndentationError: "SyntaxError",
  }).forEach(([n, m]) => stamm(n, m));
  PY.AUSNAHMEN = AUSNAHMEN;

  /* ---------- Zahlen und Texte schön ausgeben: f"{x:.2f}" ---------- */
  const FORM = /^(?:([^])?([<>=^]))?([-+ ])?(#)?(0)?(\d+)?([_,])?(?:\.(\d+))?([a-zA-Z%])?$/u;
  const tausender = (t, z) => (z ? t.replace(/\B(?=(\d{3})+(?!\d))/g, z) : t);
  // Zahl als [Vorkomma, Rest]
  function wissen(x, p, gross) {
    // 1.23e+04 mit p Stellen nach dem Punkt
    if (!x) return `${p ? "0." + "0".repeat(p) : "0"}${gross}+00`;
    let e = +Math.abs(x).toExponential().split("e")[1];
    let z = String(gerundet(x, p - e));
    if (z.length > p + 1) {
      e++;
      z = String(gerundet(x, p - e));
    }
    return `${z[0]}${p ? "." + z.slice(1) : ""}${gross}${e < 0 ? "-" : "+"}${String(Math.abs(e)).padStart(2, "0")}`;
  }
  function allgemein(x, p, raute, gross) {
    p = p || 1;
    if (!x) return raute ? "0." + "0".repeat(p - 1) : "0";
    const w = wissen(x, p - 1, gross);
    const e = +w.split(gross)[1];
    let t = e >= -4 && e < p ? fest(Math.abs(x), Math.max(0, p - 1 - e)) : w;
    if (!raute) t = t.replace(/(\.\d*?)0+(?=$|[eE])/, "$1").replace(/\.(?=$|[eE])/, "");
    return t;
  }
  function forme(v, form, L) {
    if (!form) return str(v, L);
    if (v instanceof Objekt && v.k.hol("__format__")) return L.rufeGleich(v.k.hol("__format__"), [v, form]);
    const m = FORM.exec(form);
    const art = typname(v);
    const falsch = () =>
      wirf("ValueError", `Invalid format specifier '${form}' for object of type '${art}'`, "form", { form });
    if (!m) falsch();
    let [, voll, lage, vz, raute, null_, breit, tz, genau, was] = m;
    const code = () =>
      wirf("ValueError", `Unknown format code '${was}' for object of type '${art}'`, "form-art", {
        was,
        art,
      });
    const text = typeof v == "string";
    if (!text && !zahlig(v))
      wirf("TypeError", `unsupported format string passed to ${art}.__format__`, "form-was", { art });
    voll = voll ?? (null_ && !lage ? "0" : " ");
    let t;
    let z = "";
    if (text) {
      if (was && was != "s") code();
      if (tz) wirf("ValueError", `Cannot specify '${tz}' with 's'.`, "form-art", { was: tz, art });
      if (vz) wirf("ValueError", "Sign not allowed in string format specifier");
      if (lage == "=") wirf("ValueError", "'=' alignment not allowed in string format specifier");
      const a = [...v];
      t = genau === undefined ? v : a.slice(0, +genau).join("");
      lage = lage || "<";
    } else {
      let x = ganz(v);
      lage = lage || (null_ ? "=" : ">");
      if (typeof x == "bigint" && !"eEfFgG%".includes(was || "d")) {
        if (genau !== undefined)
          wirf("ValueError", "Precision not allowed in integer format specifier", "form", { form });
        const neg = x < 0n;
        if (neg) x = -x;
        const basis = { b: 2, o: 8, x: 16, X: 16 }[was];
        if (was == "c") t = String.fromCodePoint(Number(x));
        else if (basis)
          t = (raute ? "0" + was : "") + (was == "X" ? x.toString(16).toUpperCase() : x.toString(basis));
        else if (!was || was == "d" || was == "n") t = tausender(String(x), tz);
        else code();
        z = neg ? "-" : vz == "+" || vz == " " ? vz : "";
      } else {
        if (was && !"eEfFgGn%".includes(was)) code();
        x = Number(x);
        const neg = x < 0 || Object.is(x, -0);
        const b = Math.abs(x);
        const p = genau === undefined ? 6 : +genau;
        if (!Number.isFinite(b)) t = Number.isNaN(b) ? "nan" : "inf";
        else if (was == "%") t = fest(b * 100, p) + "%";
        else if (was == "e" || was == "E") t = wissen(b, p, was);
        else if (was == "f" || was == "F") t = fest(b, p);
        else if (was) t = allgemein(b, p, raute, was == "G" ? "E" : "e");
        else if (genau === undefined) t = PY.kommatext(b);
        else {
          t = allgemein(b, p, false, "e");
          if (!/[.e]/.test(t)) t += ".0";
        }
        const [vorn, ...rest] = t.split(/(?=[.e%])/);
        t = tausender(vorn, tz) + rest.join("");
        z = neg ? "-" : vz == "+" || vz == " " ? vz : "";
      }
    }
    const luecke = Math.max(0, +(breit || 0) - [...t].length - z.length);
    if (lage == "=") return z + voll.repeat(luecke) + t;
    if (lage == "<") return z + t + voll.repeat(luecke);
    if (lage == "^") return voll.repeat(Math.floor(luecke / 2)) + z + t + voll.repeat(Math.ceil(luecke / 2));
    return voll.repeat(luecke) + z + t;
  }
  PY.forme = forme;

  // Ältere Schreibweise: "%d Euro" % 5
  PY.prozent = (t, w, L) => {
    const W = w instanceof Tupel ? w.a : [w];
    let i = 0;
    const aus = t.replace(
      /%(?:\((\w+)\))?([-+ 0#]*)(\d+)?(?:\.(\d+))?([diufFeEgGxXosrc%])/g,
      (_, n, fl, b, g, a) => {
        if (a == "%") return "%";
        if (!n && i >= W.length) wirf("TypeError", "not enough arguments for format string", "prozent");
        const v = n ? PY.hol(w, n, L) : W[i++];
        let s;
        const vz = fl.includes("+") ? "+" : fl.includes(" ") ? " " : "";
        if ("sr".includes(a)) s = a == "r" ? repr(v, L) : str(v, L);
        else if (a == "c") s = typeof v == "string" ? v : String.fromCodePoint(Number(v));
        else {
          if (!zahlig(v))
            wirf(
              "TypeError",
              "diu".includes(a)
                ? `%${a} format: a real number is required, not ${typname(v)}`
                : `must be real number, not ${typname(v)}`,
              "prozent",
            );
          const x = "diuxXo".includes(a) && typeof v == "number" ? BigInt(Math.trunc(v)) : v;
          s = forme(
            x,
            vz + (g === undefined || "diuxXo".includes(a) ? "" : "." + g) + ("iu".includes(a) ? "d" : a),
            L,
          );
          if (fl.includes("0") && !fl.includes("-") && b) {
            const neg = /^[-+ ]/.exec(s)?.[0] || "";
            s = neg + s.slice(neg.length).padStart(+b - neg.length, "0");
          }
        }
        if ("sr".includes(a) && g !== undefined) s = s.slice(0, +g);
        return b ? (fl.includes("-") ? s.padEnd(+b) : s.padStart(+b)) : s;
      },
    );
    if (
      i < W.length &&
      !(w instanceof Woerterbuch) &&
      i + 0 != W.length &&
      !(W.length == 1 && w instanceof Liste)
    )
      wirf("TypeError", "not all arguments converted during string formatting", "prozent");
    return aus;
  };

  // "{} ist {}".format(a, b)
  function formatiere(t, A, K, L, tief = 0) {
    let auto = 0;
    const lies = (s, i, innen) => {
      let aus = "";
      while (i < s.length) {
        const c = s[i];
        if ((c == "{" || c == "}") && s[i + 1] == c && !innen) {
          aus += c;
          i += 2;
          continue;
        }
        if (c == "}") {
          if (innen) return [aus, i];
          wirf("ValueError", "Single '}' encountered in format string", "format-klammer");
        }
        if (c != "{") {
          aus += c;
          i++;
          continue;
        }
        const m = /^\{([^{}!:]*)(?:!([rsa]))?(:)?/.exec(s.slice(i));
        if (!m) wirf("ValueError", "Single '{' encountered in format string", "format-klammer");
        i += m[0].length;
        let form = "";
        if (m[3]) [form, i] = lies(s, i, true);
        if (s[i] != "}") wirf("ValueError", "expected '}' before end of string", "format-klammer");
        i++;
        const [, kopf, rest] = /^([^.[]*)(.*)$/.exec(m[1]);
        let v;
        if (kopf == "" || /^\d+$/.test(kopf)) {
          const n = kopf == "" ? auto++ : +kopf;
          if (n >= A.length)
            wirf(
              "IndexError",
              `Replacement index ${n} out of range for positional args tuple`,
              "format-werte",
              { n },
            );
          v = A[n];
        } else {
          if (!K?.has(kopf)) {
            const e = new Fehler("KeyError", `'${kopf}'`, { code: "format-name", d: { name: kopf } });
            e.args = [kopf];
            throw e;
          }
          v = K.get(kopf);
        }
        for (const [, p, x] of rest.matchAll(/\.(\w+)|\[([^\]]*)\]/g))
          v = p ? L.merkmal(v, p) : PY.hol(v, /^\d+$/.test(x) ? BigInt(x) : x, L);
        if (m[2]) v = m[2] == "s" ? str(v, L) : repr(v, L);
        aus += forme(v, form, L);
      }
      if (innen) wirf("ValueError", "expected '}' before end of string", "format-klammer");
      return [aus, i];
    };
    return lies(t, 0, false)[0];
  }

  /* ---------- Werte umwandeln ---------- */
  function zuInt(A, K) {
    zaehle("int", A, K, 0, 2, ["base"]);
    if (!A.length) return 0n;
    const x = A[0];
    const b = A[1] ?? K?.get("base");
    if (typeof x == "string") {
      const basis = b === undefined ? 10 : Number(b);
      let t = x.trim().replace(/^[+-]\s*/, y => y.trim());
      const neg = t[0] == "-";
      t = t.replace(/^[+-]/, "").toLowerCase();
      if (basis == 16 || basis == 0) t = t.replace(/^0x/, "");
      if (basis == 2) t = t.replace(/^0b/, "");
      const gut =
        /^[0-9a-z]+(_[0-9a-z]+)*$/.test(t) && [...t.replace(/_/g, "")].every(c => parseInt(c, 36) < basis);
      if (!gut || /^[+-]\s/.test(x.trim()))
        wirf("ValueError", `invalid literal for int() with base ${basis}: ${repr(x)}`, "int-text", {
          x,
          basis,
        });
      t = t.replace(/_/g, "");
      const n =
        basis == 10 ? BigInt(t) : [...t].reduce((s, c) => s * BigInt(basis) + BigInt(parseInt(c, 36)), 0n);
      return neg ? -n : n;
    }
    if (b !== undefined) wirf("TypeError", "int() can't convert non-string with explicit base");
    if (typeof x == "number") {
      if (Number.isNaN(x)) wirf("ValueError", "cannot convert float NaN to integer");
      if (!Number.isFinite(x)) wirf("OverflowError", "cannot convert float infinity to integer");
      return BigInt(Math.trunc(x));
    }
    if (zahlig(x)) return ganz(x);
    wirf(
      "TypeError",
      `int() argument must be a string, a bytes-like object or a real number, not '${typname(x)}'`,
      "wandeln-art",
      { in: "int", art: typname(x) },
    );
  }
  function zuFloat(A, K) {
    zaehle("float", A, K, 0, 1);
    if (!A.length) return 0;
    const x = A[0];
    if (typeof x == "string") {
      const t = x
        .trim()
        .toLowerCase()
        .replace(/(\d)_(?=\d)/g, "$1");
      if (/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/.test(t)) return parseFloat(t);
      const s = /^([+-]?)(inf|infinity|nan)$/.exec(t);
      if (s) return s[2] == "nan" ? NaN : s[1] == "-" ? -Infinity : Infinity;
      wirf("ValueError", `could not convert string to float: ${repr(x)}`, "float-text", { x });
    }
    if (zahlig(x)) {
      const n = Number(ganz(x));
      if (!Number.isFinite(n) && typeof x == "bigint")
        wirf("OverflowError", "int too large to convert to float", "zu-gross");
      return n;
    }
    wirf(
      "TypeError",
      `float() argument must be a string or a real number, not '${typname(x)}'`,
      "wandeln-art",
      {
        in: "float",
        art: typname(x),
      },
    );
  }

  const bauer = (n, f, mutter = "object") => {
    const k = typ(n);
    k.baue = f;
    if (n != "object") k.mutter = typ(mutter);
    return k;
  };
  bauer("object", () => new Objekt(typ("object")));
  bauer("int", zuInt);
  bauer("bool", (A, K, L) => (zaehle("bool", A, K, 0, 1), A.length ? wahr(A[0], L) : false), "int");
  bauer("float", zuFloat);
  bauer("str", (A, K, L) => (zaehle("str", A, K, 0, 1), A.length ? str(A[0], L) : ""));
  bauer("list", (A, K, L) => (zaehle("list", A, K, 0, 1), new Liste(A.length ? alle(A[0], L) : [])));
  bauer("tuple", (A, K, L) => (zaehle("tuple", A, K, 0, 1), new Tupel(A.length ? alle(A[0], L) : [])));
  bauer("set", (A, K, L) => (zaehle("set", A, K, 0, 1), new Menge(A.length ? alle(A[0], L) : [])));
  bauer(
    "frozenset",
    (A, K, L) => (zaehle("frozenset", A, K, 0, 1), new Menge(A.length ? alle(A[0], L) : [], true)),
  );
  bauer("dict", (A, K, L) => {
    const d = new Woerterbuch();
    if (A.length) fuelle(d, A[0], L);
    K?.forEach((w, n) => d.setz(n, w));
    return d;
  });
  function fuelle(d, x, L) {
    if (x instanceof Woerterbuch) return x.m.forEach(([k, w]) => d.setz(k, w));
    alle(x, L).forEach((p, i) => {
      const a = alle(p, L);
      if (a.length != 2)
        wirf("ValueError", `dictionary update sequence element #${i} has length ${a.length}; 2 is required`);
      d.setz(a[0], a[1]);
    });
  }
  bauer("range", (A, K) => {
    zaehle("range", A, K, 1, 3);
    const Z = A.map(x => {
      const y = ganz(x);
      if (typeof y != "bigint")
        wirf("TypeError", `'${typname(x)}' object cannot be interpreted as an integer`, "ganze-zahl", {
          in: "range",
          art: typname(x),
        });
      return y;
    });
    const [von, bis, s] = Z.length == 1 ? [0n, Z[0], 1n] : [Z[0], Z[1], Z[2] ?? 1n];
    if (!s) wirf("ValueError", "range() arg 3 must not be zero", "schritt-null");
    return new Bereich(von, bis, s);
  });
  bauer("type", (A, K) => {
    zaehle("type", A, K, 1, 1);
    const x = A[0];
    return x instanceof Objekt ? x.k : typ(typname(x));
  });
  bauer("enumerate", (A, K, L) => {
    zaehle("enumerate", A, K, 1, 2, ["start"]);
    const n = folge(A[0], L);
    let i = ganz(A[1] ?? K?.get("start") ?? 0n);
    return new Folge(() => {
      const w = n();
      return w === ENDE ? ENDE : new Tupel([i++, w]);
    }, "enumerate");
  });
  bauer("zip", (A, K, L) => {
    const N = A.map(x => folge(x, L));
    return new Folge(() => {
      if (!N.length) return ENDE;
      const W = [];
      for (const n of N) {
        const w = n();
        if (w === ENDE) return ENDE;
        W.push(w);
      }
      return new Tupel(W);
    }, "zip");
  });
  bauer("map", (A, K, L) => {
    zaehle("map", A, K, 2, 9);
    const N = A.slice(1).map(x => folge(x, L));
    return new Folge(() => {
      const W = N.map(n => n());
      return W.includes(ENDE) ? ENDE : L.rufeGleich(A[0], W);
    }, "map");
  });
  bauer("filter", (A, K, L) => {
    zaehle("filter", A, K, 2, 2);
    const n = folge(A[1], L);
    return new Folge(() => {
      for (;;) {
        const w = n();
        if (w === ENDE || wahr(A[0] === null ? w : L.rufeGleich(A[0], [w]), L)) return w;
      }
    }, "filter");
  });
  bauer("reversed", (A, K, L) => {
    zaehle("reversed", A, K, 1, 1);
    if (
      A[0] instanceof Menge ||
      (!(A[0] instanceof Woerterbuch) && !L.durchgehbar(A[0]) && typeof A[0] != "string")
    )
      wirf("TypeError", `'${typname(A[0])}' object is not reversible`, "nicht-durchgehen", {
        art: typname(A[0]),
      });
    const a = alle(A[0], L);
    return new Folge(() => (a.length ? a.pop() : ENDE), "reversed");
  });
  ["NoneType", "function", "builtin_function_or_method", "method", "module", "generator"].forEach(
    n => (typ(n).mutter = typ("object")),
  );

  /* ---------- Sortieren ---------- */
  function sortiere(a, K, L) {
    const key = K?.get("key") ?? null;
    const um = wahr(K?.get("reverse") ?? false, L);
    const P = a.map(w => [key === null ? w : L.rufeGleich(key, [w]), w]);
    // Zuerst der Reihe nach vergleichen: Dann passt die Fehlermeldung zu der vom echten Python
    for (let i = 1; i < P.length; i++) ordne("<", P[i][0], P[i - 1][0], L);
    P.sort(([x], [y]) => {
      if (um) [x, y] = [y, x];
      return ordne("<", x, y, L) ? -1 : ordne("<", y, x, L) ? 1 : 0;
    });
    return P.map(p => p[1]);
  }

  /* ---------- Eingebaute Funktionen ---------- */
  const E = new Map();
  const neu = (n, min, max, f, o) => E.set(n, funktion(n, min, max, f, o));
  [
    "int", "float", "str", "bool", "list", "tuple", "dict", "set", "frozenset", "range", "type", "enumerate", "zip",
    "map", "filter", "reversed", "object",
  ].forEach(n => E.set(n, typ(n))); // prettier-ignore
  Object.entries(AUSNAHMEN).forEach(([n, k]) => E.set(n, k));

  neu(
    "print",
    0,
    1e6,
    (A, K, L) => {
      const nimm = (n, leer) => {
        const w = K?.get(n) ?? null;
        if (w !== null && typeof w != "string")
          wirf("TypeError", `${n} must be None or a string, not ${typname(w)}`);
        return w ?? leer;
      };
      L.aus(A.map(x => str(x, L)).join(nimm("sep", " ")) + nimm("end", "\n"));
      return null;
    },
    { namen: ["sep", "end", "flush", "file"] },
  );
  E.set(
    "input",
    new Eingebaut(
      "input",
      function* (A, K, L) {
        zaehle("input", A, K, 0, 1);
        const frage = A.length ? str(A[0], L) : "";
        if (frage && !L.o.ohneFrage) L.aus(frage); // ohneFrage: Wer zuhört, zeigt die Frage selbst an
        return yield { a: "ein", frage };
      },
      { gen: true },
    ),
  );
  neu("len", 1, 1, ([x], K, L) => {
    if (typeof x == "string") return BigInt(zeichen(x).length);
    if (x instanceof Liste || x instanceof Tupel) return BigInt(x.a.length);
    if (x instanceof Woerterbuch || x instanceof Menge) return BigInt(x.m.size);
    if (x instanceof Sicht) return BigInt(x.d.m.size);
    if (x instanceof Bereich) return x.lang;
    const f = x instanceof Objekt && x.k.hol("__len__");
    if (f) return L.rufeGleich(f, [x]);
    wirf("TypeError", `object of type '${typname(x)}' has no len()`, "len-art", { art: typname(x) });
  });
  neu("abs", 1, 1, ([x], K, L) => {
    const y = ganz(x);
    if (typeof y == "bigint") return y < 0n ? -y : y;
    if (typeof y == "number") return Math.abs(y);
    if (x instanceof Objekt && x.k.hol("__abs__")) return L.rufeGleich(x.k.hol("__abs__"), [x]);
    wirf("TypeError", `bad operand type for abs(): '${typname(x)}'`, "rechen-art", {
      op: "abs",
      a: typname(x),
    });
  });
  neu(
    "round",
    1,
    2,
    ([x, m], K) => {
      const n = m ?? K?.get("ndigits") ?? null;
      const y = ganz(x);
      if (typeof y == "bigint") {
        if (n === null || n >= 0n) return y;
        const p = 10n ** -n;
        const b = y < 0n ? -y : y;
        const q = b / p;
        const r = 2n * (b % p);
        const w = (r > p || (r == p && q & 1n) ? q + 1n : q) * p;
        return y < 0n ? -w : w;
      }
      if (typeof y != "number")
        wirf("TypeError", `type ${typname(x)} doesn't define __round__ method`, "rechen-art", {
          op: "round",
          a: typname(x),
        });
      if (n === null) {
        if (!Number.isFinite(y)) wirf("OverflowError", "cannot convert float infinity to integer");
        const w = gerundet(y, 0);
        return y < 0 ? -w : w;
      }
      if (typeof ganz(n) != "bigint")
        wirf("TypeError", `'${typname(n)}' object cannot be interpreted as an integer`, "ganze-zahl", {
          in: "round",
          art: typname(n),
        });
      if (!Number.isFinite(y)) return y;
      const w = parseFloat(`${gerundet(y, Number(n))}e${-Number(n)}`);
      return y < 0 || Object.is(y, -0) ? -w : w;
    },
    { namen: ["ndigits"] },
  );
  neu(
    "sum",
    1,
    2,
    ([x, s], K, L) => {
      let w = s ?? K?.get("start") ?? 0n;
      if (typeof w == "string") wirf("TypeError", "sum() can't sum strings [use ''.join(seq) instead]");
      // Kommazahlen addiert Python mit einem Trick, bei dem kleine Fehler nicht wachsen
      let rest = 0;
      const n = folge(x, L);
      for (let y; (y = n()) !== ENDE;) {
        const z = ganz(y);
        if (typeof w == "number" && (typeof z == "number" || typeof z == "bigint")) {
          const b = Number(z);
          const t = w + b;
          if (typeof z == "number") rest += Math.abs(w) >= Math.abs(b) ? w - t + b : b - t + w;
          w = t;
        } else {
          w = rechne("+", w, y, L);
        }
      }
      return typeof w == "number" && Number.isFinite(rest) ? w + rest : w;
    },
    { namen: ["start"] },
  );
  ["min", "max"].forEach(n =>
    neu(
      n,
      1,
      1e6,
      (A, K, L) => {
        const a = A.length > 1 ? A : alle(A[0], L);
        if (!a.length) {
          if (K?.has("default")) return K.get("default");
          wirf("ValueError", `${n}() iterable argument is empty`, "leer", { name: n });
        }
        const key = K?.get("key") ?? null;
        const w = x => (key === null ? x : L.rufeGleich(key, [x]));
        let [beste, wert] = [a[0], w(a[0])];
        for (let i = 1; i < a.length; i++) {
          const v = w(a[i]);
          if (ordne(n == "min" ? "<" : ">", v, wert, L)) [beste, wert] = [a[i], v];
        }
        return beste;
      },
      { namen: ["key", "default"] },
    ),
  );
  neu("sorted", 1, 3, ([x], K, L) => new Liste(sortiere(alle(x, L), K, L)), { namen: ["key", "reverse"] });
  neu("any", 1, 1, ([x], K, L) => alle(x, L).some(y => wahr(y, L)));
  neu("all", 1, 1, ([x], K, L) => alle(x, L).every(y => wahr(y, L)));
  neu("divmod", 2, 2, ([a, b], K, L) => new Tupel([rechne("//", a, b, L), rechne("%", a, b, L)]));
  neu("pow", 2, 3, ([a, b, m], K, L) => {
    if (m === undefined) return rechne("**", a, b, L);
    let [x, n, w] = [((ganz(a) % m) + m) % m, ganz(b), 1n];
    for (; n > 0n; n >>= 1n) {
      if (n & 1n) w = (w * x) % m;
      x = (x * x) % m;
    }
    return w % m;
  });
  neu("chr", 1, 1, ([x]) => {
    const n = ganz(x);
    if (typeof n != "bigint")
      wirf("TypeError", `'${typname(x)}' object cannot be interpreted as an integer`, "ganze-zahl", {
        in: "chr",
        art: typname(x),
      });
    if (n < 0n || n > 0x10ffffn) wirf("ValueError", "chr() arg not in range(0x110000)");
    return String.fromCodePoint(Number(n));
  });
  neu("ord", 1, 1, ([x]) => {
    if (typeof x != "string")
      wirf("TypeError", `ord() expected string of length 1, but ${typname(x)} found`, "ord");
    if ([...x].length != 1)
      wirf("TypeError", `ord() expected a character, but string of length ${[...x].length} found`, "ord");
    return BigInt(x.codePointAt(0));
  });
  [
    ["hex", 16, "0x"],
    ["bin", 2, "0b"],
    ["oct", 8, "0o"],
  ].forEach(([n, b, v]) =>
    neu(n, 1, 1, ([x]) => {
      const y = ganz(x);
      if (typeof y != "bigint")
        wirf("TypeError", `'${typname(x)}' object cannot be interpreted as an integer`, "ganze-zahl", {
          in: n,
          art: typname(x),
        });
      return (y < 0n ? "-" : "") + v + (y < 0n ? -y : y).toString(b);
    }),
  );
  neu("repr", 1, 1, ([x], K, L) => repr(x, L));
  neu("format", 1, 2, ([x, f], K, L) => forme(x, f ?? "", L));
  neu("id", 1, 1, ([x]) =>
    BigInt(
      "140" +
        PY.kennung(typeof x == "object" && x ? x : 1n)
          .replace(/\D/g, "")
          .padStart(12, "0"),
    ),
  );
  neu(
    "callable",
    1,
    1,
    ([x]) =>
      x instanceof Funktion ||
      x instanceof Eingebaut ||
      x instanceof Klasse ||
      x instanceof Methode ||
      (x instanceof Objekt && !!x.k.hol("__call__")),
  );
  neu("isinstance", 2, 2, ([x, k]) => {
    const t = x instanceof Objekt ? x.k : typ(typname(x));
    const K = k instanceof Tupel ? k.a : [k];
    if (!K.every(y => y instanceof Klasse))
      wirf("TypeError", "isinstance() arg 2 must be a type, a tuple of types, or a union");
    return K.some(y => t.ist(y));
  });
  neu("iter", 1, 1, ([x], K, L) =>
    x instanceof Folge ? x : new Folge(folge(x, L), typname(x) + "_iterator"),
  );
  neu("next", 1, 2, ([x, leer], K, L) => {
    if (!(x instanceof Folge)) wirf("TypeError", `'${typname(x)}' object is not an iterator`);
    const w = x.n();
    if (w !== ENDE) return w;
    if (leer !== undefined) return leer;
    wirf("StopIteration", "");
  });
  neu("hasattr", 2, 2, ([x, n], K, L) => {
    try {
      L.merkmal(x, n);
      return true;
    } catch (e) {
      return false;
    }
  });
  neu("getattr", 2, 3, ([x, n, leer], K, L) => {
    try {
      return L.merkmal(x, n);
    } catch (e) {
      if (leer !== undefined) return leer;
      throw e;
    }
  });
  neu("setattr", 3, 3, ([x, n, w]) => {
    x.d.set(n, w);
    return null;
  });
  neu("super", 0, 2, (A, K, L, r) => {
    const q = L.stapel.at(-1)?.r;
    const ich = q && [...q.v.values()][0];
    let k = null;
    for (let y = ich?.k; y; y = y.mutter) if ([...y.d.values()].some(f => f.k === q.k)) k = y;
    if (!k) wirf("RuntimeError", "super(): no arguments");
    const x = new Objekt(k.mutter);
    x.d = ich.d;
    x.fuer = ich;
    return x;
  });
  neu("exit", 0, 1, () => wirf("SystemExit", ""));
  neu("quit", 0, 1, () => wirf("SystemExit", ""));
  neu("open", 1, 9, () => wirf("OSError", "Dateien kann die Werkstatt nicht öffnen.", "datei"), {
    namen: ["mode", "encoding"],
  });
  neu("eval", 1, 1, ([t], K, L) => {
    if (typeof t != "string") wirf("TypeError", "eval() arg 1 must be a string, bytes or code object");
    let k;
    try {
      k = PY.lies(t.trim());
    } catch (e) {
      wirf(e.art, e.original, "eval");
    }
    if (k.rumpf.length != 1 || k.rumpf[0].t != "ausdruck") wirf("SyntaxError", "invalid syntax", "eval");
    const M = new PY.Lauf(k, { aus: L.aus });
    M.G.v = L.G.v;
    const x = M.x(k.rumpf[0].x, { art: "modul", lokal: new Set(), global: new Set(), auf: null });
    if (!x.rein) wirf("RuntimeError", "Das kann eval() hier nicht.");
    return x.tu(M.G);
  });
  neu("help", 0, 1, ([f], K, L) => {
    if (f instanceof Funktion) {
      const p = f.k.parameter.map(x => x.n).join(", ");
      const kopf = `${f.n}(${p})`;
      L.aus(
        `Help on function ${f.n} in module __main__:\n\n${kopf}\n${
          f.k.hilfe
            ? f.k.hilfe
                .trim()
                .split("\n")
                .map(z => "    " + z.trim())
                .join("\n") + "\n"
            : ""
        }\n`,
      );
    } else {
      L.aus("Hilfe gibt es hier nur für eigene Funktionen. Alles andere steht im Spickzettel.\n");
    }
    return null;
  });

  PY.eingebaut = () => E;
  PY.eingebautNamen = () => [...E.keys()];
  PY.GEN = GEN;

  /* ---------- Methoden ---------- */
  const methoden = { str: {}, list: {}, dict: {}, set: {}, tuple: {}, int: {}, float: {}, range: {} };
  PY.methoden = methoden;
  const m = (art, n, min, max, f, o) =>
    (methoden[art][n] = methode(n, min, max, f, { voll: `${art}.${n}`, ...o }));
  // Der erste Wert ist das Ding, zu dem die Methode gehört
  const methode = (n, min, max, f, o = {}) =>
    new Eingebaut(
      n,
      (A, K, L) => {
        const rest = A.slice(1);
        zaehle(o.voll || n, rest, K, min, max, o.namen);
        return f(A[0], rest, K, L);
      },
      o,
    );
  const nurText = (x, n) => {
    if (typeof x != "string")
      wirf("TypeError", `${n}${/ /.test(n) ? "" : " arg"} must be str, not ${typname(x)}`, "text-noetig", {
        name: n,
        art: typname(x),
      });
    return x;
  };

  const raum = c => /[\s\x1c-\x1f\x85]/.test(c);
  const buchstabe = c => /\p{L}/u.test(c);
  const einfach = {
    upper: s => s.toUpperCase(),
    lower: s => s.toLowerCase(),
    casefold: s => s.toLowerCase().replace(/ß/g, "ss"),
    capitalize: s => {
      const [a = "", ...r] = [...s];
      const g = a.toUpperCase();
      return (g.length > 1 ? g[0] + g.slice(1).toLowerCase() : g) + r.join("").toLowerCase();
    },
    title: s => {
      let davor = false;
      return [...s]
        .map(c => {
          const w = buchstabe(c) ? (davor ? c.toLowerCase() : c.toUpperCase()) : c;
          davor = buchstabe(c);
          return w;
        })
        .join("");
    },
    swapcase: s => [...s].map(c => (c == c.toLowerCase() ? c.toUpperCase() : c.toLowerCase())).join(""),
    isdigit: s => /^[\p{Nd}²³¹⁰⁴-⁹]+$/u.test(s),
    isdecimal: s => /^\p{Nd}+$/u.test(s),
    isnumeric: s => /^\p{N}+$/u.test(s),
    isalpha: s => /^\p{L}+$/u.test(s),
    isalnum: s => /^[\p{L}\p{N}]+$/u.test(s),
    isspace: s => /^\s+$/.test(s),
    isupper: s => s != s.toLowerCase() && s == s.toUpperCase(),
    islower: s => s != s.toUpperCase() && s == s.toLowerCase(),
    istitle: s => /\p{L}/u.test(s) && s == einfach.title(s),
    isidentifier: s => /^[\p{L}_][\p{L}\p{N}_]*$/u.test(s),
  };
  Object.entries(einfach).forEach(([n, f]) => m("str", n, 0, 0, f));
  // Welche Zeichen schneidet strip ab?
  const rand = (s, x, links, rechts) => {
    const da = x === undefined || x === null ? raum : c => x.includes(c);
    const a = [...s];
    let [i, j] = [0, a.length];
    if (links) while (i < j && da(a[i])) i++;
    if (rechts) while (j > i && da(a[j - 1])) j--;
    return a.slice(i, j).join("");
  };
  m("str", "strip", 0, 1, (s, [x]) => rand(s, x, true, true));
  m("str", "lstrip", 0, 1, (s, [x]) => rand(s, x, true, false));
  m("str", "rstrip", 0, 1, (s, [x]) => rand(s, x, false, true));
  const teileText = (s, [x, wie], K, rueck) => {
    const trenn = x ?? K?.get("sep") ?? null;
    let n = Number(ganz(wie ?? K?.get("maxsplit") ?? -1n));
    if (n < 0) n = Infinity;
    if (trenn === null) {
      const w = s.trim() ? s.trim().split(/\s+/) : [];
      if (w.length - 1 <= n) return new Liste(w);
      if (rueck) {
        const t = s.trim();
        const hinten = w.slice(-n);
        const re = new RegExp(`(?:\\s+\\S+){${n}}$`);
        return new Liste([t.replace(re, ""), ...hinten]);
      }
      const t = s.trimStart();
      const re = new RegExp(`^(?:\\S+\\s+){${n}}`);
      return new Liste([...w.slice(0, n), t.replace(re, "")]);
    }
    if (typeof trenn != "string")
      wirf("TypeError", `must be str or None, not ${typname(trenn)}`, "text-noetig", {
        name: "split",
        art: typname(trenn),
      });
    if (!trenn) wirf("ValueError", "empty separator", "trenner-leer");
    const w = s.split(trenn);
    if (w.length - 1 <= n) return new Liste(w);
    return new Liste(
      rueck
        ? [w.slice(0, w.length - n).join(trenn), ...w.slice(w.length - n)]
        : [...w.slice(0, n), w.slice(n).join(trenn)],
    );
  };
  m("str", "split", 0, 2, (s, A, K) => teileText(s, A, K, false), { namen: ["sep", "maxsplit"] });
  m("str", "rsplit", 0, 2, (s, A, K) => teileText(s, A, K, true), { namen: ["sep", "maxsplit"] });
  m("str", "splitlines", 0, 1, s => new Liste(s ? s.replace(/\r?\n$/, "").split(/\r?\n/) : []));
  m("str", "join", 1, 1, (s, [x], K, L) =>
    alle(x, L)
      .map((y, i) => {
        if (typeof y != "string")
          wirf("TypeError", `sequence item ${i}: expected str instance, ${typname(y)} found`, "join-art", {
            i,
            art: typname(y),
          });
        return y;
      })
      .join(s),
  );
  m("str", "replace", 2, 3, (s, [a, b, n]) => {
    nurText(a, "replace() argument 1");
    nurText(b, "replace() argument 2");
    if (n === undefined || n < 0n) return a ? s.replaceAll(a, () => b) : b + [...s].map(c => c + b).join("");
    let i = Number(n);
    return s.split(a).reduce((t, x, j) => (j ? t + (j <= i ? b : a) + x : x), "");
  });
  // Suchen in einem Teil des Textes
  const suche = (s, [x, von, bis], rueck) => {
    nurText(x, "find() argument 1");
    const [p, q] = grenzen(von ?? null, bis ?? null, null, s.length);
    const i = rueck ? s.slice(0, q).lastIndexOf(x) : s.slice(0, q).indexOf(x, p);
    return i < p ? -1 : i;
  };
  const alsStelle = (s, i) =>
    BigInt(i < 0 ? -1 : typeof zeichen(s) == "string" ? i : [...s.slice(0, i)].length);
  [
    ["find", "index", false],
    ["rfind", "rindex", true],
  ].forEach(([f, i, rueck]) => {
    m("str", f, 1, 3, (s, A) => alsStelle(s, suche(s, A, rueck)));
    m("str", i, 1, 3, (s, A) => {
      const p = suche(s, A, rueck);
      if (p < 0) wirf("ValueError", "substring not found", "nicht-gefunden", { x: repr(A[0]), art: "str" });
      return alsStelle(s, p);
    });
  });
  m("str", "count", 1, 3, (s, [x, von, bis]) => {
    nurText(x, "count() argument 1");
    const [p, q] = grenzen(von ?? null, bis ?? null, null, s.length);
    const t = s.slice(p, q);
    return BigInt(x ? t.split(x).length - 1 : [...t].length + 1);
  });
  [
    ["startswith", (s, x) => s.startsWith(x)],
    ["endswith", (s, x) => s.endsWith(x)],
  ].forEach(([n, f]) =>
    m("str", n, 1, 3, (s, [x, von, bis]) => {
      const [p, q] = grenzen(von ?? null, bis ?? null, null, s.length);
      return (x instanceof Tupel ? x.a : [x]).some(y => f(s.slice(p, q), nurText(y, n + " first arg")));
    }),
  );
  const fuell = (s, n, c, lage) => {
    const breit = stelle(n, "string") - [...s].length;
    const z = c ?? " ";
    if (typeof z != "string" || [...z].length != 1)
      wirf("TypeError", "The fill character must be exactly one character long");
    if (breit <= 0) return s;
    if (lage == "<") return s + z.repeat(breit);
    if (lage == ">") return z.repeat(breit) + s;
    // So verteilt das echte Python den Platz, wenn er nicht aufgeht
    const links = Math.floor(breit / 2) + (breit & (stelle(n, "string") & 1));
    return z.repeat(links) + s + z.repeat(breit - links);
  };
  m("str", "center", 1, 2, (s, [n, c]) => fuell(s, n, c, "^"));
  m("str", "ljust", 1, 2, (s, [n, c]) => fuell(s, n, c, "<"));
  m("str", "rjust", 1, 2, (s, [n, c]) => fuell(s, n, c, ">"));
  m("str", "zfill", 1, 1, (s, [n]) => {
    const v = /^[+-]/.test(s) ? s[0] : "";
    return v + s.slice(v.length).padStart(Number(n) - v.length, "0");
  });
  methoden.str.format = new Eingebaut("format", (A, K, L) => formatiere(A[0], A.slice(1), K, L));
  m("str", "partition", 1, 1, (s, [x]) => {
    const i = s.indexOf(x);
    return new Tupel(i < 0 ? [s, "", ""] : [s.slice(0, i), x, s.slice(i + x.length)]);
  });
  m("str", "removeprefix", 1, 1, (s, [x]) => (x && s.startsWith(x) ? s.slice(x.length) : s));
  m("str", "removesuffix", 1, 1, (s, [x]) => (x && s.endsWith(x) ? s.slice(0, -x.length) : s));

  /* Listen */
  const inListe = (a, x, L) => a.findIndex(y => gleich(y, x, L));
  m("list", "append", 1, 1, (x, [w]) => {
    x.a.push(w);
    return null;
  });
  m("list", "extend", 1, 1, (x, [w], K, L) => {
    x.a.push(...alle(w, L));
    return null;
  });
  m("list", "insert", 2, 2, (x, [i, w]) => {
    const n = stelle(i, "list");
    x.a.splice(n < 0 ? Math.max(0, n + x.a.length) : n, 0, w);
    return null;
  });
  m("list", "remove", 1, 1, (x, [w], K, L) => {
    const i = inListe(x.a, w, L);
    if (i < 0)
      wirf("ValueError", "list.remove(x): x not in list", "nicht-gefunden", {
        x: repr(w, L),
        art: "list",
        weg: true,
      });
    x.a.splice(i, 1);
    return null;
  });
  m("list", "pop", 0, 1, (x, [i]) => {
    if (!x.a.length) wirf("IndexError", "pop from empty list", "pop-leer");
    const n = i === undefined ? -1 : stelle(i, "list");
    const p = n < 0 ? n + x.a.length : n;
    if (p < 0 || p >= x.a.length)
      wirf("IndexError", "pop index out of range", "index-weit", { i: n, lang: x.a.length, was: "list" });
    return x.a.splice(p, 1)[0];
  });
  m("list", "clear", 0, 0, x => {
    x.a.length = 0;
    return null;
  });
  m("list", "copy", 0, 0, x => new Liste([...x.a]));
  m("list", "reverse", 0, 0, x => {
    x.a.reverse();
    return null;
  });
  m(
    "list",
    "sort",
    0,
    2,
    (x, A, K, L) => {
      if (A.length) wirf("TypeError", "sort() takes no positional arguments", "zahl-werte", { name: "sort" });
      x.a.splice(0, x.a.length, ...sortiere(x.a, K, L));
      return null;
    },
    { namen: ["key", "reverse"] },
  );
  ["list", "tuple"].forEach(art => {
    m(art, "count", 1, 1, (x, [w], K, L) => BigInt(x.a.filter(y => gleich(y, w, L)).length));
    m(art, "index", 1, 3, (x, [w, von], K, L) => {
      const ab = von === undefined ? 0 : Number(von);
      const i = x.a.findIndex((y, j) => j >= ab && gleich(y, w, L));
      if (i < 0)
        wirf(
          "ValueError",
          art == "list" ? `${repr(w, L)} is not in list` : "tuple.index(x): x not in tuple",
          "nicht-gefunden",
          { x: repr(w, L), art },
        );
      return BigInt(i);
    });
  });

  /* Wörterbücher */
  const keinSchluessel = (k, d, L) => {
    const e = new Fehler("KeyError", repr(k, L), {
      code: "schluessel",
      d: { k: repr(k, L), alle: [...d.m.values()].map(([x]) => repr(x, L)) },
    });
    e.args = [k];
    throw e;
  };
  m("dict", "keys", 0, 0, d => new Sicht(d, "dict_keys"));
  m("dict", "values", 0, 0, d => new Sicht(d, "dict_values"));
  m("dict", "items", 0, 0, d => new Sicht(d, "dict_items"));
  m("dict", "get", 1, 2, (d, [k, leer]) => d.hol(k) ?? (d.hol(k) === null ? null : (leer ?? null)));
  m("dict", "pop", 1, 2, (d, [k, leer], K, L) => {
    const w = d.hol(k);
    if (w === undefined) return leer === undefined ? keinSchluessel(k, d, L) : leer;
    d.m.delete(PY.kennung(k));
    return w;
  });
  m("dict", "setdefault", 1, 2, (d, [k, leer]) => {
    if (d.hol(k) === undefined) d.setz(k, leer ?? null);
    return d.hol(k);
  });
  methoden.dict.update = new Eingebaut("update", (A, K, L) => {
    if (A.length > 1) fuelle(A[0], A[1], L);
    K?.forEach((w, n) => A[0].setz(n, w));
    return null;
  });
  m("dict", "clear", 0, 0, d => {
    d.m.clear();
    return null;
  });
  m("dict", "copy", 0, 0, d => {
    const n = new Woerterbuch();
    d.m.forEach(([k, w]) => n.setz(k, w));
    return n;
  });
  m("dict", "popitem", 0, 0, d => {
    const p = [...d.m].at(-1);
    if (!p) wirf("KeyError", "'popitem(): dictionary is empty'", "leer", { name: "popitem" });
    d.m.delete(p[0]);
    return new Tupel(p[1]);
  });

  /* Mengen */
  const alsMenge = (x, L) => (x instanceof Menge ? x : new Menge(alle(x, L)));
  m("set", "add", 1, 1, (s, [x]) => {
    s.dazu(x);
    return null;
  });
  m("set", "discard", 1, 1, (s, [x]) => {
    s.m.delete(PY.kennung(x));
    return null;
  });
  m("set", "remove", 1, 1, (s, [x], K, L) => {
    if (!s.m.delete(PY.kennung(x))) {
      const e = new Fehler("KeyError", repr(x, L), {
        code: "schluessel",
        d: { k: repr(x, L), alle: [], menge: true },
      });
      e.args = [x];
      throw e;
    }
    return null;
  });
  m("set", "pop", 0, 0, s => {
    const p = [...s.m][0];
    if (!p) wirf("KeyError", "'pop from an empty set'", "leer", { name: "pop" });
    s.m.delete(p[0]);
    return p[1];
  });
  m("set", "clear", 0, 0, s => {
    s.m.clear();
    return null;
  });
  m("set", "copy", 0, 0, s => new Menge([...s.m.values()]));
  m("set", "update", 0, 9, (s, A, K, L) => {
    A.forEach(x => alle(x, L).forEach(y => s.dazu(y)));
    return null;
  });
  Object.entries({ union: "|", intersection: "&", difference: "-", symmetric_difference: "^" }).forEach(
    ([n, op]) =>
      m("set", n, 0, 9, (s, A, K, L) =>
        A.reduce((x, y) => rechne(op, x, alsMenge(y, L), L), new Menge([...s.m.values()])),
      ),
  );
  m("set", "issubset", 1, 1, (s, [x], K, L) => ordne("<=", s, alsMenge(x, L), L));
  m("set", "issuperset", 1, 1, (s, [x], K, L) => ordne(">=", s, alsMenge(x, L), L));
  m("set", "isdisjoint", 1, 1, (s, [x], K, L) => ![...alsMenge(x, L).m.keys()].some(n => s.m.has(n)));

  m("int", "bit_length", 0, 0, x => BigInt(x ? (x < 0n ? -x : x).toString(2).length : 0));
  m("float", "is_integer", 0, 0, x => Number.isInteger(x));
  m("int", "is_integer", 0, 0, () => true);
  methoden.bool = methoden.int;
  methoden.frozenset = methoden.set;

  /* ---------- Module ---------- */
  const module = {};
  PY.module = module;
  const F = (o, n, min, max, f, x) => (o[n] = funktion(n, min, max, f, x));
  const zahl = (x, wo) => {
    const y = ganz(x);
    if (typeof y != "bigint" && typeof y != "number")
      wirf("TypeError", `must be real number, not ${typname(x)}`, "zahl-noetig", {
        name: wo,
        art: typname(x),
      });
    return Number(y);
  };

  /* random: derselbe Zufallsgenerator wie im echten Python (Mersenne-Twister). random.seed(5) liefert deshalb genau
     dieselben Zahlen. */
  class Wuerfel {
    constructor(saat) {
      this.S = new Uint32Array(624);
      this.saeh(saat ?? BigInt(Date.now()) * 1000003n + BigInt(Math.floor(Math.random() * 1e9)));
    }
    start(s) {
      this.S[0] = s >>> 0;
      for (let i = 1; i < 624; i++) {
        const x = this.S[i - 1] ^ (this.S[i - 1] >>> 30);
        this.S[i] = (Math.imul(1812433253, x) + i) >>> 0;
      }
      this.i = 624;
    }
    saeh(n) {
      n = n < 0n ? -n : n;
      const k = [];
      do {
        k.push(Number(n & 0xffffffffn));
        n >>= 32n;
      } while (n);
      this.start(19650218);
      const S = this.S;
      let [i, j] = [1, 0];
      for (let r = Math.max(624, k.length); r; r--) {
        const x = S[i - 1] ^ (S[i - 1] >>> 30);
        S[i] = ((S[i] ^ Math.imul(x, 1664525)) + k[j] + j) >>> 0;
        if (++i > 623) {
          S[0] = S[623];
          i = 1;
        }
        if (++j >= k.length) j = 0;
      }
      for (let r = 623; r; r--) {
        const x = S[i - 1] ^ (S[i - 1] >>> 30);
        S[i] = ((S[i] ^ Math.imul(x, 1566083941)) - i) >>> 0;
        if (++i > 623) {
          S[0] = S[623];
          i = 1;
        }
      }
      S[0] = 0x80000000;
    }
    wort() {
      const S = this.S;
      if (this.i >= 624) {
        for (let k = 0; k < 624; k++) {
          const y = (S[k] & 0x80000000) | (S[(k + 1) % 624] & 0x7fffffff);
          S[k] = (S[(k + 397) % 624] ^ (y >>> 1) ^ (y & 1 ? 0x9908b0df : 0)) >>> 0;
        }
        this.i = 0;
      }
      let y = S[this.i++];
      y ^= y >>> 11;
      y ^= (y << 7) & 0x9d2c5680;
      y ^= (y << 15) & 0xefc60000;
      y ^= y >>> 18;
      return y >>> 0;
    }
    komma() {
      const [a, b] = [this.wort() >>> 5, this.wort() >>> 6];
      return (a * 67108864 + b) / 9007199254740992;
    }
    bits(k) {
      let w = 0n;
      for (let i = 0n; k > 0; k -= 32, i += 32n)
        w |= BigInt(k < 32 ? this.wort() >>> (32 - k) : this.wort()) << i;
      return w;
    }
    // ganze Zahl von 0 bis n - 1
    unter(n) {
      const k = n.toString(2).length;
      let r = this.bits(k);
      while (r >= n) r = this.bits(k);
      return r;
    }
  }
  const wuerfel = L =>
    (L.lager.wuerfel =
      L.lager.wuerfel || new Wuerfel(L.o.wuerfel === undefined ? undefined : BigInt(L.o.wuerfel)));
  const ganzzahl = (x, wo) => {
    const y = ganz(x);
    if (typeof y == "bigint") return y;
    wirf("TypeError", `'${typname(x)}' object cannot be interpreted as an integer`, "ganze-zahl", {
      in: wo,
      art: typname(x),
    });
  };
  module.random = () => {
    const o = {};
    F(o, "seed", 0, 1, ([x], K, L) => {
      const y = x === undefined || x === null ? undefined : ganz(x);
      if (y !== undefined && typeof y != "bigint")
        wirf("TypeError", "Die Werkstatt braucht bei seed() eine ganze Zahl.", "ganze-zahl", {
          in: "seed",
          art: typname(x),
        });
      L.lager.wuerfel = new Wuerfel(y);
      return null;
    });
    F(o, "random", 0, 0, (A, K, L) => wuerfel(L).komma());
    const zwischen = (a, b, L, was) => {
      if (b < a)
        wirf(
          "ValueError",
          was == "randint"
            ? `empty range in randrange(${a}, ${b + 1n})`
            : `empty range in randrange(${a}, ${b + 1n})`,
          "leerer-bereich",
          { a: String(a), b: String(b) },
        );
      return a + wuerfel(L).unter(b - a + 1n);
    };
    F(o, "randint", 2, 2, ([a, b], K, L) =>
      zwischen(ganzzahl(a, "randint"), ganzzahl(b, "randint"), L, "randint"),
    );
    F(o, "randrange", 1, 3, (A, K, L) => {
      const Z = A.map(x => ganzzahl(x, "randrange"));
      const [a, b, s] = Z.length == 1 ? [0n, Z[0], 1n] : [Z[0], Z[1], Z[2] ?? 1n];
      if (s == 1n) return zwischen(a, b - 1n, L);
      const n = new Bereich(a, b, s).lang;
      if (!n)
        wirf("ValueError", `empty range in randrange(${a}, ${b}, ${s})`, "leerer-bereich", {
          a: String(a),
          b: String(b),
        });
      return a + s * wuerfel(L).unter(n);
    });
    const reihe = x => {
      if (x instanceof Liste || x instanceof Tupel) return x.a;
      if (typeof x == "string") return [...x];
      if (x instanceof Bereich) return alle(x);
      wirf("TypeError", `object of type '${typname(x)}' has no len()`, "len-art", {
        art: typname(x),
        in: "choice",
      });
    };
    F(o, "choice", 1, 1, ([x], K, L) => {
      const a = reihe(x);
      if (!a.length) wirf("IndexError", "Cannot choose from an empty sequence", "leer", { name: "choice" });
      return a[Number(wuerfel(L).unter(BigInt(a.length)))];
    });
    F(
      o,
      "choices",
      1,
      2,
      ([x], K, L) => {
        const a = reihe(x);
        const k = Number(K?.get("k") ?? 1n);
        return new Liste(Array.from({ length: k }, () => a[Math.floor(wuerfel(L).komma() * a.length)]));
      },
      { namen: ["k"] },
    );
    F(o, "shuffle", 1, 1, ([x], K, L) => {
      if (!(x instanceof Liste))
        wirf("TypeError", `'${typname(x)}' object does not support item assignment`, "fest", {
          art: typname(x),
        });
      for (let i = x.a.length - 1; i > 0; i--) {
        const j = Number(wuerfel(L).unter(BigInt(i + 1)));
        [x.a[i], x.a[j]] = [x.a[j], x.a[i]];
      }
      return null;
    });
    F(
      o,
      "sample",
      1,
      2,
      ([x, k], K, L) => {
        const a = reihe(x);
        const n = a.length;
        const z = Number(k ?? K.get("k"));
        if (z < 0 || z > n)
          wirf("ValueError", "Sample larger than population or is negative", "probe", { k: z, n });
        const w = wuerfel(L);
        let groesse = 21;
        if (z > 5) groesse += 4 ** Math.ceil(Math.log(z * 3) / Math.log(4));
        const R = [];
        if (n <= groesse) {
          const pool = [...a];
          for (let i = 0; i < z; i++) {
            const j = Number(w.unter(BigInt(n - i)));
            R.push(pool[j]);
            pool[j] = pool[n - i - 1];
          }
        } else {
          const da = new Set();
          for (let i = 0; i < z; i++) {
            let j = Number(w.unter(BigInt(n)));
            while (da.has(j)) j = Number(w.unter(BigInt(n)));
            da.add(j);
            R.push(a[j]);
          }
        }
        return new Liste(R);
      },
      { namen: ["k"] },
    );
    F(o, "uniform", 2, 2, ([a, b], K, L) => {
      const [x, y] = [zahl(a, "uniform"), zahl(b, "uniform")];
      return x + (y - x) * wuerfel(L).komma();
    });
    return o;
  };

  module.math = () => {
    const o = { pi: Math.PI, e: Math.E, tau: 2 * Math.PI, inf: Infinity, nan: NaN };
    const bereich = (n, f, gut) =>
      F(o, n, 1, 1, ([x]) => {
        const y = zahl(x, n);
        if (gut && !gut(y))
          wirf(
            "ValueError",
            n == "sqrt" ? `expected a nonnegative input, got ${PY.kommatext(y)}` : "math domain error",
            n == "sqrt" ? "wurzel" : "mathe-bereich",
            { name: n },
          );
        return f(y);
      });
    F(o, "sqrt", 1, 1, ([x]) => {
      const y = zahl(x, "sqrt");
      if (y < 0) wirf("ValueError", "math domain error", "wurzel");
      return Math.sqrt(y);
    });
    ["sin", "cos", "tan", "atan", "exp", "sinh", "cosh", "tanh"].forEach(n => bereich(n, Math[n]));
    ["asin", "acos"].forEach(n => bereich(n, Math[n], y => Math.abs(y) <= 1));
    bereich("fabs", Math.abs);
    bereich("degrees", x => (x * 180) / Math.PI);
    bereich("radians", x => (x * Math.PI) / 180);
    F(o, "atan2", 2, 2, ([y, x]) => Math.atan2(zahl(y), zahl(x)));
    F(o, "hypot", 0, 9, A => Math.hypot(...A.map(x => zahl(x, "hypot"))));
    F(o, "pow", 2, 2, ([a, b]) => zahl(a, "pow") ** zahl(b, "pow"));
    F(o, "fmod", 2, 2, ([a, b]) => zahl(a) % zahl(b));
    F(o, "log", 1, 2, ([x, b]) => {
      const y = zahl(x, "log");
      if (y <= 0) wirf("ValueError", "math domain error", "mathe-bereich", { name: "log" });
      return b === undefined ? Math.log(y) : Math.log(y) / Math.log(zahl(b, "log"));
    });
    bereich("log2", Math.log2, y => y > 0);
    bereich("log10", Math.log10, y => y > 0);
    [
      ["floor", Math.floor],
      ["ceil", Math.ceil],
      ["trunc", Math.trunc],
    ].forEach(([n, f]) =>
      F(o, n, 1, 1, ([x]) => {
        const y = ganz(x);
        if (typeof y == "bigint") return y;
        const z = zahl(x, n);
        if (!Number.isFinite(z)) wirf("OverflowError", "cannot convert float infinity to integer");
        return BigInt(f(z));
      }),
    );
    const ggt = (a, b) => {
      while (b) [a, b] = [b, a % b];
      return a < 0n ? -a : a;
    };
    F(o, "gcd", 0, 99, A => A.map(x => ganzzahl(x, "gcd")).reduce(ggt, 0n));
    F(o, "lcm", 0, 99, A =>
      A.map(x => ganzzahl(x, "lcm")).reduce(
        (a, b) => (a && b ? (a / ggt(a, b)) * (b < 0n ? -b : b) : 0n),
        1n,
      ),
    );
    F(o, "factorial", 1, 1, ([x]) => {
      const n = ganzzahl(x, "factorial");
      if (n < 0n)
        wirf("ValueError", "factorial() not defined for negative values", "mathe-bereich", {
          name: "factorial",
        });
      if (n > 5000n) wirf("OverflowError", "Die Zahl ist zu groß für die Werkstatt.", "zu-gross");
      let w = 1n;
      for (let i = 2n; i <= n; i++) w *= i;
      return w;
    });
    F(o, "isqrt", 1, 1, ([x]) => {
      const n = ganzzahl(x, "isqrt");
      if (n < 0n) wirf("ValueError", "isqrt() argument must be nonnegative", "wurzel");
      if (n < 2n) return n;
      let r = 1n << BigInt(Math.ceil(n.toString(2).length / 2));
      for (;;) {
        const s = (r + n / r) >> 1n;
        if (s >= r) return r;
        r = s;
      }
    });
    F(
      o,
      "isclose",
      2,
      4,
      ([a, b]) => Math.abs(zahl(a) - zahl(b)) <= 1e-9 * Math.max(Math.abs(zahl(a)), Math.abs(zahl(b))),
    );
    F(o, "isnan", 1, 1, ([a]) => Number.isNaN(zahl(a)));
    F(o, "prod", 1, 1, ([x], K, L) => alle(x, L).reduce((a, b) => rechne("*", a, b, L), 1n));
    return o;
  };

  /* Zeit. Beim Prüfen gibt L.o.jetzt eine feste Uhrzeit vor, damit das Ergebnis immer gleich ist. */
  const jetzt = L => (L.o.jetzt ? new Date(L.o.jetzt) : new Date());
  const TAGE = "Monday Tuesday Wednesday Thursday Friday Saturday Sunday".split(" ");
  const MONATE =
    "January February March April May June July August September October November December".split(" ");
  const zz = (n, l = 2) => String(n).padStart(l, "0");
  const zeittext = (d, t) =>
    t.replace(/%([aAbBdHIjmMpSyYf%])/g, (_, c) => {
      const tag = (d.getDay() + 6) % 7;
      return {
        a: TAGE[tag].slice(0, 3),
        A: TAGE[tag],
        b: MONATE[d.getMonth()].slice(0, 3),
        B: MONATE[d.getMonth()],
        d: zz(d.getDate()),
        H: zz(d.getHours()),
        I: zz(d.getHours() % 12 || 12),
        j: zz(
          Math.round(
            (new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(d.getFullYear(), 0, 1)) / 864e5,
          ) + 1,
          3,
        ),
        m: zz(d.getMonth() + 1),
        M: zz(d.getMinutes()),
        p: d.getHours() < 12 ? "AM" : "PM",
        S: zz(d.getSeconds()),
        y: zz(d.getFullYear() % 100),
        Y: d.getFullYear(),
        f: zz(d.getMilliseconds(), 3) + "000",
        "%": "%",
      }[c];
    });
  module.time = () => {
    const o = {};
    o.sleep = new Eingebaut(
      "sleep",
      function* (A, K, L) {
        zaehle("sleep", A, K, 1, 1);
        const s = zahl(A[0], "sleep");
        if (s < 0) wirf("ValueError", "sleep length must be non-negative");
        yield { a: "warte", s };
        return null;
      },
      { gen: true },
    );
    F(o, "time", 0, 0, (A, K, L) => jetzt(L).getTime() / 1000);
    F(o, "perf_counter", 0, 0, () => performance.now() / 1000);
    F(o, "strftime", 1, 1, ([t], K, L) => zeittext(jetzt(L), nurText(t, "strftime()")));
    return o;
  };

  // datetime: gerade so viel, wie man für Uhrzeit, Alter und Tage bis zu den Ferien braucht
  const DATUM = {};
  const zahlen = (n, d) => funktion(n, 1, 1, ([x]) => d(x.wert), { stumm: true });
  const klasse = (n, neuF, d) => {
    const k = new Klasse(n, typ("object"), d);
    k.baue = neuF;
    return (DATUM[n] = k);
  };
  const ding = (n, wert) => {
    const x = new Objekt(DATUM[n]);
    x.wert = wert;
    return x;
  };
  const teile = {
    year: zahlen("year", w => BigInt(new Date(w).getFullYear())),
    month: zahlen("month", w => BigInt(new Date(w).getMonth() + 1)),
    day: zahlen("day", w => BigInt(new Date(w).getDate())),
    weekday: funktion("weekday", 1, 1, ([x]) => BigInt((new Date(x.wert).getDay() + 6) % 7)),
    strftime: funktion("strftime", 2, 2, ([x, t]) => zeittext(new Date(x.wert), t)),
    __sub__: funktion("__sub__", 2, 2, ([a, b]) => {
      if (b.k === DATUM.timedelta) return ding(a.k.n, a.wert - b.wert);
      if (b.k !== a.k)
        wirf("TypeError", `unsupported operand type(s) for -: '${a.k.n}' and '${typname(b)}'`, "rechen-art", {
          op: "-",
          a: a.k.n,
          b: typname(b),
        });
      // Zwischen Sommer- und Winterzeit fehlt eine Stunde
      const zone = x => new Date(x).getTimezoneOffset() * 60000;
      return ding("timedelta", a.wert - zone(a.wert) - (b.wert - zone(b.wert)));
    }),
    __add__: funktion("__add__", 2, 2, ([a, b]) => ding(a.k.n, a.wert + b.wert)),
  };
  const baueDatum = n => A => {
    const Z = A.map(x => Number(ganzzahl(x, n)));
    if (Z.length < 3)
      wirf(
        "TypeError",
        `function missing required argument '${["year", "month", "day"][Z.length]}' (pos ${Z.length + 1})`,
        "zahl-werte",
        { name: n, min: 3, max: 7, da: Z.length },
      );
    const [j, m, t, h = 0, mi = 0, s = 0] = Z;
    if (m < 1 || m > 12) wirf("ValueError", "month must be in 1..12", "datum", { was: "Monat" });
    if (t < 1 || t > new Date(j, m, 0).getDate())
      wirf("ValueError", "day is out of range for month", "datum", { was: "Tag" });
    return ding(n, new Date(j, m - 1, t, h, mi, s).getTime());
  };
  klasse("date", baueDatum("date"), {
    ...teile,
    today: funktion("today", 0, 0, (A, K, L) => ding("date", new Date(jetzt(L)).setHours(0, 0, 0, 0))),
    __str__: funktion("__str__", 1, 1, ([x]) => zeittext(new Date(x.wert), "%Y-%m-%d")),
    __repr__: funktion("__repr__", 1, 1, ([x]) => {
      const d = new Date(x.wert);
      return `datetime.date(${d.getFullYear()}, ${d.getMonth() + 1}, ${d.getDate()})`;
    }),
  });
  klasse("datetime", baueDatum("datetime"), {
    ...teile,
    now: funktion("now", 0, 0, (A, K, L) => ding("datetime", jetzt(L).getTime())),
    today: funktion("today", 0, 0, (A, K, L) => ding("datetime", jetzt(L).getTime())),
    hour: zahlen("hour", w => BigInt(new Date(w).getHours())),
    minute: zahlen("minute", w => BigInt(new Date(w).getMinutes())),
    second: zahlen("second", w => BigInt(new Date(w).getSeconds())),
    date: funktion("date", 1, 1, ([x]) => ding("date", new Date(x.wert).setHours(0, 0, 0, 0))),
    __str__: funktion("__str__", 1, 1, ([x]) => {
      const d = new Date(x.wert);
      return (
        zeittext(d, "%Y-%m-%d %H:%M:%S") +
        (d.getMilliseconds() ? "." + zz(d.getMilliseconds(), 3) + "000" : "")
      );
    }),
    __repr__: funktion("__repr__", 1, 1, ([x]) => {
      const d = new Date(x.wert);
      return `datetime.datetime(${d.getFullYear()}, ${d.getMonth() + 1}, ${d.getDate()}, ${d.getHours()}, ${d.getMinutes()}${d.getSeconds() ? ", " + d.getSeconds() : ""})`;
    }),
  });
  klasse(
    "timedelta",
    (A, K) => {
      zaehle("timedelta", A, K, 0, 7, ["days", "seconds", "minutes", "hours", "weeks"]);
      const t = (n, i) => Number(ganz(A[i] ?? K?.get(n) ?? 0n));
      const h = n => Number(ganz(K?.get(n) ?? 0n));
      return ding(
        "timedelta",
        1000 *
          (t("days", 0) * 86400 +
            t("seconds", 1) +
            h("minutes") * 60 +
            h("hours") * 3600 +
            h("weeks") * 604800),
      );
    },
    {
      days: zahlen("days", w => BigInt(Math.floor(w / 864e5))),
      seconds: zahlen("seconds", w => BigInt(Math.floor((((w % 864e5) + 864e5) % 864e5) / 1000))),
      total_seconds: funktion("total_seconds", 1, 1, ([x]) => x.wert / 1000),
      __str__: funktion("__str__", 1, 1, ([x]) => {
        const t = Math.floor(x.wert / 864e5);
        const s = Math.floor((x.wert - t * 864e5) / 1000);
        return `${t ? `${t} day${Math.abs(t) == 1 ? "" : "s"}, ` : ""}${Math.floor(s / 3600)}:${zz(Math.floor(s / 60) % 60)}:${zz(s % 60)}`;
      }),
    },
  );
  module.datetime = () => ({ date: DATUM.date, datetime: DATUM.datetime, timedelta: DATUM.timedelta });

  // Module, die es im echten Python gibt, aber nicht in der Werkstatt
  PY.ECHTE_MODULE = new Set(
    "os sys re json csv tkinter pygame numpy pandas matplotlib string collections itertools functools statistics socket threading sqlite3 requests urllib pathlib copy calendar decimal fractions PIL".split(
      " ",
    ),
  );
  const NAMEN = {};
  PY.namenAus = n => {
    if (!Object.hasOwn(module, n)) return [];
    return (NAMEN[n] = NAMEN[n] || Object.keys(module[n]({ o: {}, lager: {} })).filter(x => x[0] != "_"));
  };
  // In welchem Modul gibt es diesen Namen? randint → random
  PY.modulMit = n =>
    Object.hasOwn(module, n)
      ? n
      : Object.keys(module).find(
          k => (PY.offen?.has(k) || !["happs", "terrarium"].includes(k)) && PY.namenAus(k).includes(n),
        ) || "";

  /* ---------- Welcher bekannte Name ist ähnlich? Nach dem Verfahren des echten Python ---------- */
  function abstand(a, b, grenze) {
    if (a == b) return 0;
    let v = 0;
    while (v < a.length && v < b.length && a[v] == b[v]) v++;
    a = a.slice(v);
    b = b.slice(v);
    let h = 0;
    while (h < a.length && h < b.length && a.at(-1 - h) == b.at(-1 - h)) h++;
    a = a.slice(0, a.length - h);
    b = b.slice(0, b.length - h);
    if (!a || !b) return 2 * (a.length + b.length);
    if (a.length > 40 || b.length > 40) return grenze + 1;
    if (b.length < a.length) [a, b] = [b, a];
    if ((b.length - a.length) * 2 > grenze) return grenze + 1;
    const tausch = (x, y) => (x == y ? 0 : x.toLowerCase() == y.toLowerCase() ? 1 : 2);
    const Z = Array.from({ length: a.length }, (_, i) => 2 * (i + 1));
    let w = 0;
    for (let i = 0; i < b.length; i++) {
      let d = i * 2;
      w = d;
      let min = Infinity;
      for (let j = 0; j < a.length; j++) {
        const s = d + tausch(b[i], a[j]);
        d = Z[j];
        w = Math.min(s, Math.min(w, d) + 2);
        Z[j] = w;
        min = Math.min(min, w);
      }
      if (min > grenze) return grenze + 1;
    }
    return w;
  }
  PY.aehnlich = (n, L) => {
    if (!n || n.length > 40) return "";
    let beste = "";
    let weit = Infinity;
    for (const x of L) {
      if (x == n) continue;
      const max = Math.min(Math.floor(((x.length + n.length + 3) * 2) / 6), weit - 1);
      const d = abstand(n, x, max);
      if (d > max) continue;
      if (!beste || d < weit) [beste, weit] = [x, d];
    }
    return beste;
  };
}

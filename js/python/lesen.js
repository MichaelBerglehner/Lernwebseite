/* Python-Werkstatt, Teil 1: liest ein Programm und macht daraus einen Baum.

   PY.lies(Text) gibt { t: "programm", rumpf: [Anweisungen], kommentare } zurück oder wirft einen PY.Fehler.
   Jeder Knoten im Baum hat t (was er ist), z (Zeile ab 1), s und e (Spalte am Anfang und am Ende ab 0) und z2 (letzte
   Zeile). So kann die Werkstatt später genau die richtige Stelle markieren.

   Ein PY.Fehler hat
     art        Name wie im echten Python, zum Beispiel "SyntaxError"
     original   die englische Meldung, so wie sie das echte Python schreibt
     code, d    unser Kürzel und Angaben dazu. Die deutschen Erklärungen stehen in pythia.js.
     zeile, s, e, zeile2   wo der Fehler steht

   Ganze Zahlen sind im Baum und beim Rechnen BigInt (5n), Kommazahlen sind Number (5.0). So lassen sich 5 und 5.0
   unterscheiden, und ganze Zahlen dürfen wie im echten Python beliebig groß werden. */
const PY = {};
{
  class Fehler extends Error {
    constructor(art, original, o = {}) {
      super(original);
      Object.assign(this, { art, original, code: "", d: {}, zeile: 0, s: 0, e: 0, zeile2: 0 }, o);
      this.zeile2 = this.zeile2 || this.zeile;
    }
  }

  const WORTE = new Set(
    (
      "False None True and as assert async await break class continue def del elif else except finally for from " +
      "global if import in is lambda nonlocal not or pass raise return try while with yield"
    ).split(" "),
  );
  // Diese Wörter leiten einen eingerückten Block ein
  const KOPF = new Set("if elif else for while def class try except finally with".split(" "));

  /* ---------- Text in Bausteine zerlegen ----------
     Ein Baustein: { a: Art, w: Wert, z, s, z2, e }. Arten: name, wort, zahl, text, ftext, op, neu (Zeilenende),
     ein und aus (Einrückung), ende */
  const ZAHL =
    /0[xX](?:_?[0-9a-fA-F])+|0[bB](?:_?[01])+|0[oO](?:_?[0-7])+|(?:\d(?:_?\d)*)?\.\d(?:_?\d)*(?:[eE][+-]?\d+)?|\d(?:_?\d)*\.?(?:[eE][+-]?\d+)?/y;
  const NAME = /[\p{L}_][\p{L}\p{N}_]*/uy;
  const ANFANG = /(?:[rR][fFbB]?|[bB][rR]?|[uU]|[fF][rR]?)?("""|'''|"|')/y;
  const OP =
    /\*\*=|\/\/=|>>=|<<=|\.\.\.|\*\*|\/\/|>>|<<|<=|>=|==|!=|->|:=|\+=|-=|\*=|\/=|%=|&=|\|=|\^=|@=|[-+*/%&|^~<>()[\]{},:.;=@]/y;
  // Zeichen, die aus Word, vom Tablet oder aus dem Matheheft kommen
  const FREMD = {
    "„": "anfuehrung",
    "“": "anfuehrung",
    "”": "anfuehrung",
    "«": "anfuehrung",
    "»": "anfuehrung",
    "‚": "anfuehrung",
    "‘": "anfuehrung",
    "’": "anfuehrung",
    "´": "anfuehrung",
    "`": "anfuehrung",
    "≤": "vergleich",
    "≥": "vergleich",
    "≠": "vergleich",
    "×": "rechen",
    "·": "rechen",
    "÷": "rechen",
    "−": "rechen",
    "–": "rechen",
    "—": "rechen",
    "²": "hoch",
    "³": "hoch",
    "§": "fremd",
    "€": "fremd",
    "°": "fremd",
    "→": "fremd",
    "…": "fremd",
  };
  const FLUCHT = {
    n: "\n",
    t: "\t",
    r: "\r",
    a: "\x07",
    b: "\b",
    f: "\f",
    v: "\v",
    "\\": "\\",
    "'": "'",
    '"': '"',
    "\n": "",
  };

  function zerlege(q, ort = null) {
    const T = [];
    const kommentare = [];
    const Z = q.split("\n");
    const innen = !!ort; // ein Ausdruck in einem f-String
    let i = 0;
    let z = ort?.z ?? 1;
    let zs = -(ort?.s ?? 0); // Anfang der aktuellen Zeile im Text
    const EIN = [0];
    const K = []; // offene Klammern
    let anfang = !innen;
    const spalte = p => p - zs;
    const fehler = (code, original, o = {}, art = "SyntaxError") => {
      throw new Fehler(art, original, { zeile: z, s: spalte(i), e: spalte(i) + 1, code, ...o });
    };
    const dazu = (a, w, von, z1, s1) => {
      const t = { a, w, z: z1 ?? z, s: s1 ?? spalte(von), z2: z, e: spalte(i) };
      T.push(t);
      return t;
    };
    const neueZeile = () => {
      z++;
      zs = i;
    };

    // Text ohne f: Fluchtzeichen auflösen
    function flucht(roh, r) {
      if (r || !roh.includes("\\")) return roh;
      return roh.replace(
        /\\(\n|x[0-9a-fA-F]{2}|u[0-9a-fA-F]{4}|U[0-9a-fA-F]{8}|[0-7]{1,3}|[^])/g,
        (alles, c) =>
          c[0] == "x" || ((c[0] == "u" || c[0] == "U") && c.length > 1)
            ? String.fromCodePoint(parseInt(c.slice(1), 16))
            : /^[0-7]/.test(c)
              ? String.fromCharCode(parseInt(c, 8))
              : (FLUCHT[c] ?? alles),
      );
    }

    // f-String: Teile sind Texte oder { x: Ausdruck, um: "r", form: [Teile], gleich }
    function fteile(ende, r, tief = 0) {
      const teile = [];
      let text = "";
      const raus = () => {
        if (text) teile.push(flucht(text, r));
        text = "";
      };
      for (;;) {
        const c = q[i];
        if (c === undefined || (c == "\n" && ende.length == 1)) return null; // nicht zu Ende
        if (!tief && q.startsWith(ende, i)) {
          raus();
          return teile;
        }
        if (tief && c == "}") {
          raus();
          return teile;
        }
        if (c == "\\" && !r) {
          text += c + (q[i + 1] ?? "");
          i += 2;
          if (q[i - 1] == "\n") neueZeile();
          continue;
        }
        if (c == "\n") {
          text += c;
          i++;
          neueZeile();
          continue;
        }
        if (!tief && (c == "{" || c == "}") && q[i + 1] == c) {
          text += c;
          i += 2;
          continue;
        }
        if (c == "}") fehler("f-klammer", "f-string: single '}' is not allowed");
        if (c != "{") {
          text += c;
          i++;
          continue;
        }
        // Ein Feld in geschweiften Klammern: bis zum passenden : ! = oder }
        raus();
        const auf = { zeile: z, s: spalte(i), e: spalte(i) + 1 };
        i++;
        const von = i;
        const ort2 = { z, s: spalte(i) };
        let k = 0;
        for (; ; i++) {
          const x = q[i];
          if (x === undefined || (x == "\n" && ende.length == 1) || (!k && q.startsWith(ende, i)))
            fehler("f-klammer", "f-string: expecting '}'", auf);
          if (x == "'" || x == '"') {
            const m = q.startsWith(x.repeat(3), i) ? x.repeat(3) : x;
            const bis = q.indexOf(m, i + m.length);
            if (bis < 0) fehler("f-klammer", "f-string: expecting '}'", auf);
            i = bis + m.length - 1;
            continue;
          }
          if (x == "\n") {
            i++;
            neueZeile();
            i--;
          }
          if ("([{".includes(x)) k++;
          if (")]}".includes(x)) {
            if (!k) break;
            k--;
          }
          if (!k && x == ":") break;
          if (!k && x == "!" && q[i + 1] != "=") break;
          if (
            !k &&
            x == "=" &&
            q[i + 1] != "=" &&
            !"=!<>".includes(q[i - 1]) &&
            /^\s*[}!:]/.test(q.slice(i + 1, i + 9))
          )
            break;
        }
        const roh = q.slice(von, i);
        if (!roh.trim())
          fehler("f-leer", `f-string: valid expression required before '${q[i]}'`, {
            ...auf,
            e: spalte(i) + 1,
          });
        const feld = { x: leseAusdruck(roh, ort2), um: "", form: null, gleich: "" };
        if (q[i] == "=") {
          i++;
          while (q[i] == " ") i++;
          feld.gleich = q.slice(von, i);
        }
        if (q[i] == "!") {
          feld.um = q[i + 1] || "";
          if (!"rsa".includes(feld.um) || !feld.um)
            fehler("f-klammer", "f-string: invalid conversion character", auf);
          i += 2;
        }
        if (q[i] == ":") {
          i++;
          feld.form = fteile(ende, r, tief + 1);
          if (!feld.form) fehler("f-klammer", "f-string: expecting '}'", auf);
        }
        if (q[i] != "}") fehler("f-klammer", "f-string: expecting '}'", auf);
        i++;
        teile.push(feld);
      }
    }

    while (i < q.length) {
      // Einrückung am Anfang einer Zeile
      if (anfang) {
        let breit = 0;
        while (q[i] == " " || q[i] == "\t" || q[i] == "\f") {
          breit = q[i] == "\t" ? (Math.floor(breit / 4) + 1) * 4 : breit + 1;
          i++;
        }
        if (q[i] == "\n") {
          i++;
          neueZeile();
          continue;
        }
        if (q[i] == "#") {
          const bis = q.indexOf("\n", i);
          kommentare.push({
            z,
            s: spalte(i),
            text: q.slice(i + 1, bis < 0 ? undefined : bis).trim(),
            allein: true,
          });
          i = bis < 0 ? q.length : bis;
          continue;
        }
        if (i >= q.length) break;
        anfang = false;
        if (breit > EIN.at(-1)) {
          EIN.push(breit);
          dazu("ein", breit, i);
        } else {
          while (breit < EIN.at(-1)) {
            EIN.pop();
            dazu("aus", breit, i);
          }
          if (breit != EIN.at(-1))
            fehler(
              "einrueckung-passt-nicht",
              "unindent does not match any outer indentation level",
              { s: 0, e: spalte(i) || 1 },
              "IndentationError",
            );
        }
      }
      const c = q[i];
      if (c == " " || c == "\t" || c == "\f") {
        i++;
        continue;
      }
      if (c == "\n") {
        const war = K.length || innen;
        if (!war) dazu("neu", "\n", i);
        i++;
        neueZeile();
        if (!war) anfang = true;
        continue;
      }
      if (c == "#") {
        const bis = q.indexOf("\n", i);
        kommentare.push({ z, s: spalte(i), text: q.slice(i + 1, bis < 0 ? undefined : bis).trim() });
        i = bis < 0 ? q.length : bis;
        continue;
      }
      if (c == "\\") {
        if (/^\\[ \t]*\n/.test(q.slice(i, i + 20))) {
          i = q.indexOf("\n", i) + 1;
          neueZeile();
          continue;
        }
        fehler("backslash", "unexpected character after line continuation character");
      }
      const von = i;
      const [z1, s1] = [z, spalte(i)];
      ANFANG.lastIndex = i;
      const m = ANFANG.exec(q);
      if (m) {
        const ende = m[1];
        const vor = m[0].slice(0, -ende.length).toLowerCase();
        i += m[0].length;
        const offen = () => {
          if (ende.length == 3) {
            fehler(
              "text-offen-3",
              `unterminated triple-quoted string literal (detected at line ${Z.length})`,
              {
                zeile: z1,
                s: s1,
                e: s1 + 3,
                d: { ende },
              },
            );
          }
          // Steht am Ende das andere Anführungszeichen?
          const zeile = Z[z1 - (ort?.z ?? 1)] ?? "";
          fehler(
            "text-offen",
            `unterminated ${vor.includes("f") ? "f-string" : "string"} literal (detected at line ${z1})`,
            {
              zeile: z1,
              s: s1,
              e: Math.max(s1 + 1, zeile.length),
              d: {
                ende,
                anders: zeile.trimEnd().endsWith(ende == '"' ? "'" : '"'),
                klammer: /\)\s*$/.test(zeile),
              },
            },
          );
        };
        if (vor.includes("f")) {
          const teile = fteile(ende, vor.includes("r"));
          if (!teile) offen();
          i += ende.length;
          dazu("ftext", teile, von, z1, s1);
          continue;
        }
        let bis = i;
        for (;;) {
          const x = q[bis];
          if (x === undefined || (x == "\n" && ende.length == 1)) offen();
          if (q.startsWith(ende, bis)) break;
          bis += x == "\\" ? 2 : 1;
        }
        const roh = q.slice(i, bis);
        i = bis + ende.length;
        const zeilen = roh.split("\n");
        if (zeilen.length > 1) {
          z += zeilen.length - 1;
          zs = i - ende.length - zeilen.at(-1).length;
        }
        dazu("text", flucht(roh, vor.includes("r")), von, z1, s1).art = vor.includes("b") ? "b" : "";
        continue;
      }
      NAME.lastIndex = i;
      const n = NAME.exec(q);
      if (n) {
        i += n[0].length;
        dazu(WORTE.has(n[0]) ? "wort" : "name", n[0], von);
        continue;
      }
      if (/\d/.test(c) || (c == "." && /\d/.test(q[i + 1] || ""))) {
        ZAHL.lastIndex = i;
        const x = ZAHL.exec(q)[0];
        i += x.length;
        const roh = x.replace(/_/g, "");
        const da = { s: spalte(von), e: spalte(i) };
        const danach = /^[\p{L}_][\p{L}\p{N}_]*/u.exec(q.slice(i, i + 40))?.[0];
        if (danach && !WORTE.has(danach)) {
          if (/^[jJ]$/.test(danach))
            fehler("komplex", "Zahlen mit j kann die Werkstatt nicht.", da, "SyntaxError");
          fehler("ziffer-name", "invalid decimal literal", {
            ...da,
            e: da.e + danach.length,
            d: { zahl: x, name: danach },
          });
        }
        if (/^0\d/.test(roh) && !/[.eE]/.test(roh) && /[1-9]/.test(roh))
          fehler(
            "null-vorne",
            "leading zeros in decimal integer literals are not permitted; use an 0o prefix for octal integers",
            { ...da, d: { zahl: x } },
          );
        const ganz = /^0[xXbBoO]/.test(roh) || !/[.eE]/.test(roh);
        dazu("zahl", ganz ? BigInt(/^0+$/.test(roh) ? "0" : roh) : parseFloat(roh), von);
        continue;
      }
      if (q.startsWith("&&", i) || q.startsWith("||", i))
        fehler(c == "&" ? "und-zeichen" : "oder-zeichen", "invalid syntax", { e: spalte(i) + 2 });
      OP.lastIndex = i;
      const o = OP.exec(q);
      if (!o) {
        // Den Rest eines Zeichens mit mehreren Teilen (Emoji) mitnehmen
        const zeichen = String.fromCodePoint(q.codePointAt(i));
        if (c == "!") fehler("ausruf", "invalid syntax");
        const nr = zeichen.codePointAt(0).toString(16).toUpperCase().padStart(4, "0");
        const sichtbar = !/[\p{C}\p{Z}]/u.test(zeichen);
        fehler(
          FREMD[zeichen] || "fremd",
          "$?`".includes(zeichen)
            ? "invalid syntax"
            : sichtbar
              ? `invalid character '${zeichen}' (U+${nr})`
              : `invalid non-printable character U+${nr}`,
          { e: spalte(i) + zeichen.length, d: { zeichen } },
        );
      }
      const w = o[0];
      i += w.length;
      const t = dazu("op", w, von);
      if ("([{".includes(w)) K.push(t);
      if (")]}".includes(w)) {
        const auf = K.pop();
        const da = { zeile: t.z, s: t.s, e: t.e, d: { zu: w } };
        if (!auf) fehler("klammer-zu-viel", `unmatched '${w}'`, da);
        if ("([{".indexOf(auf.w) != ")]}".indexOf(w))
          fehler(
            "klammer-falsch",
            `closing parenthesis '${w}' does not match opening parenthesis '${auf.w}'${auf.z != t.z ? ` on line ${auf.z}` : ""}`,
            { ...da, d: { zu: w, auf: auf.w, zeile: auf.z } },
          );
      }
    }
    const offen = K.at(-1);
    if (!innen) {
      if (T.length && T.at(-1).a != "neu" && !offen) dazu("neu", "\n", i);
      while (EIN.length > 1) {
        EIN.pop();
        dazu("aus", 0, i);
      }
    }
    const letztes = T.at(-1);
    T.push({
      a: "ende",
      w: "",
      z: letztes?.z2 ?? z,
      s: letztes?.e ?? 0,
      z2: letztes?.z2 ?? z,
      e: (letztes?.e ?? 0) + 1,
    });
    return { T, kommentare, offen };
  }

  // Ein Ausdruck in einem f-String
  function leseAusdruck(q, ort) {
    const { T, offen } = zerlege(q, ort);
    const L = new Leser(T, [], offen);
    const x = L.ausdruecke();
    if (L.t.a != "ende") L.stoerung();
    return x;
  }

  /* ---------- Bausteine zu einem Baum zusammensetzen ---------- */
  const ENGLISCH = {
    if: "'if' statement",
    elif: "'elif' statement",
    else: "'else' statement",
    for: "'for' statement",
    while: "'while' statement",
    def: "function definition",
    class: "class definition",
    try: "'try' statement",
    except: "'except' statement",
    finally: "'finally' statement",
    with: "'with' statement",
  };
  // Wörter aus anderen Sprachen und aus dem Pseudocode
  const DEUTSCH = {
    wenn: "if",
    falls: "if",
    sonst: "else",
    solange: "while",
    während: "while",
    wiederhole: "for",
    für: "for",
    gib: "print",
    ausgabe: "print",
    drucke: "print",
    eingabe: "input",
    und: "and",
    oder: "or",
    nicht: "not",
    wahr: "True",
    falsch: "False",
    funktion: "def",
    function: "def",
    elseif: "elif",
    elsif: "elif",
    then: "then",
  };

  class Leser {
    constructor(T, Z, offen) {
      this.T = T;
      this.p = 0;
      this.Z = Z; // die Zeilen des Programms
      this.offen = offen; // eine Klammer, die nie geschlossen wird
      this.in = []; // "def", "schleife", "klasse": worin wir gerade stecken
    }
    get t() {
      return this.T[this.p];
    }
    ist(...W) {
      const t = this.T[this.p];
      return (t.a == "op" || t.a == "wort") && W.includes(t.w);
    }
    nimm(w) {
      if (!this.ist(w)) return null;
      return this.T[this.p++];
    }
    ort(a, b = a) {
      return { z: a.z, s: a.s, z2: b.z2, e: b.e };
    }
    knoten(t, a, b, o) {
      return { t, z: a.z, s: a.s, z2: b.z2, e: b.e, ...o };
    }
    vorher() {
      return this.T[this.p - 1];
    }
    fehler(code, original, wo, d = {}, art = "SyntaxError") {
      throw new Fehler(art, original, {
        zeile: wo.z,
        s: wo.s,
        e: wo.z2 == wo.z ? wo.e : 999,
        zeile2: wo.z2,
        code,
        d,
      });
    }

    /* Hier passt etwas nicht. Was hat die Person vermutlich gemeint? Der Fehler steht an der Stelle, an der ihn auch
       das echte Python meldet, nur die Erklärung ist genauer. */
    stoerung(code, original = "invalid syntax", d = {}) {
      const t = this.t;
      const v = this.vorher();
      const nach = this.T[this.p + 1];
      if (this.offen && this.p >= this.T.indexOf(this.offen)) {
        // Eine offene Klammer verschluckt den Rest des Programms. Der Fehler taucht deshalb oft erst viel weiter unten auf
        const weiter = t.a == "ende" || t.z > this.offen.z;
        if (weiter)
          this.fehler("klammer-offen", `'${this.offen.w}' was never closed`, this.offen, {
            auf: this.offen.w,
          });
      }
      if (code) this.fehler(code, original, t, d);
      if (v && v.a == "op" && v.w == "=" && t.a == "op" && t.w == "=")
        this.fehler("gleich-abstand", "invalid syntax", this.ort(v, t));
      if (v && v.a == "op" && "=<>".includes(v.w) && t.a == "op" && "=<>".includes(t.w))
        this.fehler(
          "vergleich-verdreht",
          v.w + t.w == "<>" ? "invalid syntax.  Maybe you meant '!=' instead of '<>'?" : "invalid syntax",
          this.ort(v, t),
          { was: v.w + t.w },
        );
      if (
        v &&
        v.a == "op" &&
        "=<>".includes(v.w) == false &&
        t.a == "op" &&
        t.w == "=" &&
        nach?.a == "op" &&
        "<>".includes(nach.w)
      )
        this.fehler("vergleich-verdreht", "invalid syntax", this.ort(t, nach), { was: t.w + nach.w });
      if (
        v &&
        t.a == "op" &&
        v.a == "op" &&
        v.w == t.w &&
        "+-".includes(t.w) &&
        ["neu", "ende"].includes(nach?.a)
      )
        this.fehler("plus-plus", "invalid syntax", this.ort(v, t), { was: t.w });
      if (t.a == "ende" || t.a == "neu") {
        const op = v && v.a == "op" && !")]}".includes(v.w) ? v.w : v?.a == "wort" ? v.w : "";
        if (op == "=") this.fehler("wert-fehlt", "invalid syntax", t.a == "neu" ? t : v);
        if (op) this.fehler("rechts-fehlt", "invalid syntax", t.a == "neu" ? t : v, { was: op });
      }
      if (t.a == "ein")
        this.fehler("zu-weit", "unexpected indent", { ...t, s: 0, e: t.s || 1 }, {}, "IndentationError");
      if (t.a == "wort" && ["else", "elif", "except", "finally"].includes(t.w))
        this.fehler("ohne-kopf", "invalid syntax", t, { was: t.w });
      if (t.a == "wort" && v?.a == "op" && [",", "(", "="].includes(v.w))
        this.fehler("python-wort", "invalid syntax", t, { was: t.w });
      if (this.offen && this.p > this.T.indexOf(this.offen))
        this.fehler("klammer-offen", `'${this.offen.w}' was never closed`, this.offen, { auf: this.offen.w });
      this.fehler("syntax", "invalid syntax", t, { was: t.a == "neu" ? "" : String(t.w) });
    }

    /* Zwei Dinge stehen nebeneinander, zwischen denen etwas fehlt: print("a" x), mein name = 5, 2 x */
    nebeneinander(a) {
      const t = this.t;
      if (!["name", "zahl", "text", "ftext"].includes(t.a)) return;
      const v = this.vorher();
      const zwei = this.ort(v, t);
      const inKlammer = this.klammer > 0;
      if (v.a == "name" && t.a == "name" && !inKlammer) {
        const da = this.T[this.p + 1];
        if (da?.a == "op" && da.w == "=")
          this.fehler("name-leerzeichen", "invalid syntax", t, { name: v.w + "_" + t.w });
      }
      if (v.a == "name" && DEUTSCH[v.w.toLowerCase()] && !inKlammer)
        this.fehler("deutsch", "invalid syntax", v, { was: v.w, statt: DEUTSCH[v.w.toLowerCase()] });
      if (v.a == "name" && /^(print|input)$/i.test(v.w))
        this.fehler(
          "print-klammern",
          v.w == "print"
            ? "Missing parentheses in call to 'print'. Did you mean print(...)?"
            : "invalid syntax",
          v.w == "print" ? v : t,
          { was: v.w.toLowerCase() },
        );
      if (t.a == "name" && t.w == "then") this.fehler("then", "invalid syntax", t);
      if (inKlammer) {
        const art = a.t == "text" || a.t == "ftext" || t.a == "text" || t.a == "ftext";
        this.fehler(
          "komma-fehlt",
          "invalid syntax. Perhaps you forgot a comma?",
          { ...this.ort(a, t) },
          { art },
        );
      }
      if (v.a == "name" && v.w == "range") this.fehler("range-klammern", "invalid syntax", zwei);
      if (v.a == "zahl" && t.a == "name") this.fehler("mal-fehlt", "invalid syntax", zwei);
      this.fehler("syntax", "invalid syntax", t, { was: String(t.w ?? "") });
    }

    /* ---------- Anweisungen ---------- */
    programm(kommentare) {
      const rumpf = [];
      while (this.t.a != "ende") {
        if (this.t.a == "ein") this.stoerung();
        rumpf.push(...this.anweisung());
      }
      return { t: "programm", rumpf, kommentare };
    }

    anweisung() {
      const t = this.t;
      if (t.a == "neu") {
        this.p++;
        return [];
      }
      if (t.a == "op" && t.w == "@")
        this.fehler("kann-nicht", "Decorators kann die Werkstatt nicht.", t, { was: "@" });
      if (t.a == "wort") {
        const f = {
          if: "wenn",
          while: "solange",
          for: "fuer",
          def: "funktion",
          class: "klasse",
          try: "versuche",
          with: "mit",
        }[t.w];
        if (f) return [this[f]()];
        if (t.w == "async" || t.w == "await" || t.w == "yield")
          this.fehler("kann-nicht", t.w + " kann die Werkstatt nicht.", t, { was: t.w });
      }
      return this.zeile();
    }

    // Eine Zeile mit einfachen Anweisungen, getrennt durch Strichpunkte
    zeile() {
      const R = [];
      for (;;) {
        R.push(this.einfach());
        if (this.nimm(";")) {
          if (this.t.a == "neu" || this.t.a == "ende") break;
          continue;
        }
        break;
      }
      if (this.t.a == "neu") {
        this.p++;
      } else if (this.t.a != "ende") {
        const x = R.at(-1);
        // else hinter einer Anweisung in derselben Zeile
        if (this.t.a == "wort" && this.t.w == "else") this.fehler("else-zeile", "invalid syntax", this.t);
        if (x.t == "ausdruck") this.nebeneinander(x.x);
        else if (x.wert) this.nebeneinander(x.wert);
        this.stoerung();
      }
      return R;
    }

    // Der Teil nach dem Doppelpunkt
    rumpf(kopf, was) {
      const t = this.t;
      if (!this.nimm(":")) {
        const nach = this.T[this.p + 1];
        // Nur am Zeilenende sagt das echte Python bei if und while, dass der Doppelpunkt fehlt
        const meldung =
          ["if", "elif", "while"].includes(was) && t.a != "neu" && t.a != "ende"
            ? "invalid syntax"
            : "expected ':'";
        if (t.a == "op" && t.w == "=" && nach?.a == "op" && "=<>".includes(nach.w))
          this.fehler("vergleich-verdreht", "invalid syntax", this.ort(t, nach), { was: t.w + nach.w });
        if (t.a == "op" && t.w == "=" && ["if", "elif", "while"].includes(was))
          this.fehler("gleich-vergleich", "invalid syntax. Maybe you meant '==' or ':=' instead of '='?", {
            ...this.ort(this.kopfAusdruck || t, t),
          });
        if (t.a == "name" && t.w == "then") this.fehler("then", meldung, t);
        if (t.a == "op" && t.w == "{") this.fehler("geschweift", meldung, t, { was });
        if (was == "else" && t.a == "wort" && t.w == "if") this.fehler("else-if", "expected ':'", t);
        if (was == "else" && t.a != "neu") this.fehler("else-bedingung", "expected ':'", t);
        if (t.a != "neu" && t.a != "ende" && this.kopfAusdruck) {
          if (this.offen) this.stoerung();
          if (t.a == "op" && "=<>".includes(t.w)) this.stoerung();
          if (t.a == "zahl" || t.a == "name" || t.a == "text") {
            const v = this.vorher();
            if (v.a == "name" && v.w == "range")
              this.fehler("range-klammern", "invalid syntax", this.ort(v, t));
          }
        }
        if (this.offen) this.stoerung();
        this.fehler("doppelpunkt", meldung, t, { was, ende: t.a == "neu" || t.a == "ende" });
      }
      if (this.t.a != "neu") {
        if (this.t.a == "ende")
          this.fehler(
            "leerer-block",
            `expected an indented block after ${ENGLISCH[was]} on line ${kopf.z}`,
            this.ort(kopf),
            { was, zeile: kopf.z },
            "IndentationError",
          );
        if (this.t.a == "wort" && KOPF.has(this.t.w)) this.stoerung();
        return this.zeile();
      }
      this.p++;
      if (this.t.a != "ein") {
        const n = this.t.a == "ende" ? kopf : this.t;
        this.fehler(
          "leerer-block",
          `expected an indented block after ${ENGLISCH[was]} on line ${kopf.z}`,
          { ...this.ort(n), s: n == kopf ? kopf.s : 0, e: n == kopf ? kopf.e : Math.max(1, n.e) },
          { was, zeile: kopf.z, ende: n == kopf },
          "IndentationError",
        );
      }
      this.p++;
      const R = [];
      while (this.t.a != "aus" && this.t.a != "ende") {
        if (this.t.a == "ein") this.stoerung();
        R.push(...this.anweisung());
      }
      if (this.t.a == "aus") this.p++;
      return R;
    }

    kopfzeile(kopf) {
      // Der Kopf einer Anweisung reicht bis zum Doppelpunkt
      return this.ort(kopf, this.vorher());
    }

    // Hinter if, elif oder while muss etwas stehen
    bedingung(was) {
      if ([":", "neu"].includes(this.t.w) || this.t.a == "neu" || this.t.a == "ende")
        this.fehler("bedingung-fehlt", "invalid syntax", this.t, { was });
      const x = this.test();
      this.kopfAusdruck = x;
      return x;
    }

    wenn() {
      const faelle = [];
      let sonst = null;
      let sonstKopf = null;
      const erst = this.t;
      let kopf = this.T[this.p++];
      for (;;) {
        const wenn = this.bedingung(kopf.w);
        const da = this.kopfzeile(kopf);
        faelle.push({ t: "fall", ...da, wenn, rumpf: this.rumpf(kopf, kopf.w) });
        if (this.ist("elif")) {
          kopf = this.T[this.p++];
          continue;
        }
        if (this.ist("else")) {
          kopf = this.T[this.p++];
          this.kopfAusdruck = null;
          sonstKopf = this.ort(kopf);
          sonst = this.rumpf(kopf, "else");
          if (this.ist("elif", "else")) this.fehler("nach-else", "invalid syntax", this.t, { was: this.t.w });
        }
        break;
      }
      return this.knoten("wenn", erst, faelle[0], { faelle, sonst, sonstKopf });
    }

    solange() {
      const kopf = this.T[this.p++];
      const wenn = this.bedingung("while");
      const da = this.kopfzeile(kopf);
      this.in.push("schleife");
      const rumpf = this.rumpf(kopf, "while");
      this.in.pop();
      return { t: "solange", ...da, wenn, rumpf, sonst: this.danachElse() };
    }

    danachElse() {
      if (!this.ist("else")) return null;
      const kopf = this.T[this.p++];
      this.kopfAusdruck = null;
      return this.rumpf(kopf, "else");
    }

    fuer() {
      const kopf = this.T[this.p++];
      const n = this.t;
      if (n.a != "name" && !this.ist("(", "["))
        this.fehler("for-variable", "invalid syntax", n, { was: String(n.w || "") });
      const ziel = this.zielliste();
      if (!this.nimm("in")) {
        const t = this.t;
        if (this.ist("=")) this.fehler("for-gleich", "invalid syntax", t);
        this.fehler("for-in", "invalid syntax", t, { was: t.a == "neu" ? "" : String(t.w) });
      }
      if (this.t.a == "neu" || this.ist(":")) this.fehler("for-womit", "invalid syntax", this.t);
      const womit = this.ausdruecke();
      this.kopfAusdruck = womit;
      const da = this.kopfzeile(kopf);
      this.in.push("schleife");
      const rumpf = this.rumpf(kopf, "for");
      this.in.pop();
      return { t: "fuer", ...da, ziel, womit, rumpf, sonst: this.danachElse() };
    }

    // Ziele einer for-Schleife: i oder a, b
    zielliste() {
      const a = this.t;
      const X = [this.oderBitweise()];
      let tupel = false;
      while (this.nimm(",")) {
        tupel = true;
        if (this.ist("in")) break;
        X.push(this.oderBitweise());
      }
      const x = tupel ? this.knoten("tupel", a, this.vorher(), { x: X }) : X[0];
      this.zielPruefen(x);
      return x;
    }

    name(wozu) {
      const t = this.t;
      if (t.a == "name") return this.T[this.p++];
      if (t.a == "wort") this.fehler("wort-als-name", "invalid syntax", t, { was: t.w, wozu });
      this.fehler("name-fehlt", "invalid syntax", t, { wozu });
    }

    parameter(ende) {
      const P = [];
      let stern = false;
      while (!this.ist(ende)) {
        const t = this.t;
        const art = this.nimm("**") ? "**" : this.nimm("*") ? "*" : "";
        if (art == "*" && this.ist(",")) {
          stern = true;
          this.p++;
          continue;
        }
        if (this.t.a == "zahl" || this.t.a == "text")
          this.fehler("parameter-wert", "invalid syntax", this.t, { was: String(this.t.w) });
        const n = this.name("parameter");
        const p = { n: n.w, art, ...this.ort(t, n), standard: null, nurName: stern };
        if (art == "*") stern = true;
        if (P.some(x => x.n == p.n))
          this.fehler("parameter-doppelt", `duplicate argument '${p.n}' in function definition`, n, {
            name: p.n,
          });
        if (ende == ")" && this.nimm(":")) this.test(); // Angabe eines Typs, zum Beispiel x: int
        if (this.nimm("=")) p.standard = this.test();
        else if (!art && !stern && P.some(x => x.standard))
          this.fehler("parameter-reihe", "parameter without a default follows parameter with a default", n, {
            name: p.n,
          });
        P.push(p);
        if (!this.nimm(",")) break;
      }
      return P;
    }

    funktion() {
      const kopf = this.T[this.p++];
      if (this.t.a != "name" && this.t.a != "wort") this.fehler("def-name", "invalid syntax", this.t);
      const n = this.name("funktion");
      if (!this.nimm("(")) this.fehler("def-klammern", "expected '('", this.t, { name: n.w });
      const parameter = this.parameter(")");
      if (!this.nimm(")")) {
        if (this.t.a == "name") this.fehler("komma-fehlt", "invalid syntax", this.t, {});
        this.stoerung();
      }
      if (this.nimm("->")) this.test();
      const da = this.kopfzeile(kopf);
      const alt = this.in;
      this.in = ["def"];
      this.kopfAusdruck = null;
      const rumpf = this.rumpf(kopf, "def");
      this.in = alt;
      this.globalPruefen(rumpf);
      const erst = rumpf[0];
      const hilfe = erst?.t == "ausdruck" && erst.x.t == "text" ? erst.x.w : null;
      return { t: "def", ...da, n: n.w, wo: this.ort(n), parameter, rumpf, hilfe };
    }

    // global x muss vor der ersten Benutzung von x stehen
    globalPruefen(rumpf) {
      const da = new Map();
      const geh = (k, gesetzt) => {
        if (!k || typeof k != "object") return;
        if (Array.isArray(k)) return k.forEach(x => geh(x, gesetzt));
        if (k.t == "def" || k.t == "klasse" || k.t == "lambda") return;
        if (k.t == "global") {
          k.N.forEach(n => {
            if (da.has(n))
              this.fehler(
                "global-spaet",
                `name '${n}' is ${da.get(n) ? "assigned to before" : "used prior to"} global declaration`,
                k,
                { name: n },
              );
          });
          return;
        }
        if (k.t == "name" && !da.has(k.n)) da.set(k.n, gesetzt);
        if (k.t == "setze") {
          geh(k.wert);
          return geh(k.ziele, true);
        }
        for (const n in k) if (typeof k[n] == "object") geh(k[n], n == "ziel");
      };
      geh(rumpf);
    }

    klasse() {
      const kopf = this.T[this.p++];
      const n = this.name("klasse");
      let mutter = null;
      if (this.nimm("(")) {
        if (!this.ist(")")) mutter = this.test();
        if (!this.nimm(")")) this.stoerung();
      }
      const da = this.kopfzeile(kopf);
      const alt = this.in;
      this.in = ["klasse"];
      this.kopfAusdruck = null;
      const rumpf = this.rumpf(kopf, "class");
      this.in = alt;
      return { t: "klasse", ...da, n: n.w, mutter, rumpf };
    }

    versuche() {
      const kopf = this.T[this.p++];
      this.kopfAusdruck = null;
      const da = this.kopfzeile(kopf);
      const rumpf = this.rumpf(kopf, "try");
      const F = [];
      let sonst = null;
      let ende = null;
      while (this.ist("except")) {
        const k = this.T[this.p++];
        let art = null;
        let als = null;
        if (!this.ist(":")) {
          art = this.test();
          if (this.nimm("as")) als = this.name("name").w;
        }
        const wo = this.kopfzeile(k);
        F.push({ t: "fang", ...wo, art, als, rumpf: this.rumpf(k, "except") });
      }
      if (F.length && this.ist("else")) sonst = this.danachElse();
      if (this.ist("finally")) {
        const k = this.T[this.p++];
        ende = this.rumpf(k, "finally");
      }
      if (!F.length && !ende)
        this.fehler("try-allein", "expected 'except' or 'finally' block", this.t, { zeile: kopf.z });
      return { t: "versuche", ...da, rumpf, faenge: F, sonst, ende };
    }

    mit() {
      this.fehler("kann-nicht", "with kann die Werkstatt nicht.", this.t, { was: "with" });
    }

    einfach() {
      const t = this.t;
      if (t.a == "wort") {
        switch (t.w) {
          case "pass":
            this.p++;
            return this.knoten("nichts", t, t);
          case "break":
          case "continue":
            this.p++;
            if (this.in.at(-1) != "schleife")
              this.fehler(
                "ohne-schleife",
                t.w == "break" ? "'break' outside loop" : "'continue' not properly in loop",
                t,
                { was: t.w },
              );
            return this.knoten(t.w == "break" ? "raus" : "weiter", t, t);
          case "return": {
            this.p++;
            const wert = this.t.a == "neu" || this.t.a == "ende" || this.ist(";") ? null : this.ausdruecke();
            if (!this.in.includes("def"))
              this.fehler("ohne-def", "'return' outside function", this.ort(t, this.vorher()));
            return this.knoten("gib", t, this.vorher(), { wert });
          }
          case "global":
          case "nonlocal": {
            this.p++;
            const N = [this.name("name").w];
            while (this.nimm(",")) N.push(this.name("name").w);
            if (this.ist("=")) this.fehler("global-wert", "invalid syntax", this.t, { name: N.at(-1) });
            return this.knoten(t.w, t, this.vorher(), { N });
          }
          case "import":
          case "from":
            return this.importiere();
          case "del": {
            this.p++;
            const X = [this.oderBitweise()];
            while (this.nimm(",")) X.push(this.oderBitweise());
            X.forEach(x => {
              if (!["name", "index", "punkt", "schnitt"].includes(x.t))
                this.fehler("del-was", `cannot delete ${this.benenne(x)}`, x);
            });
            return this.knoten("loesche", t, this.vorher(), { X });
          }
          case "assert": {
            this.p++;
            const x = this.test();
            const text = this.nimm(",") ? this.test() : null;
            return this.knoten("sicher", t, this.vorher(), { x, text });
          }
          case "raise": {
            this.p++;
            const x = this.t.a == "neu" || this.t.a == "ende" ? null : this.test();
            if (this.nimm("from")) this.test();
            return this.knoten("wirf", t, this.vorher(), { x });
          }
        }
      }
      return this.zuweisung();
    }

    importiere() {
      const t = this.T[this.p++];
      const leer = () => {
        if (this.t.a == "neu" || this.t.a == "ende")
          this.fehler("import-was", "Expected one or more names after 'import'", this.t);
      };
      const pfad = () => {
        const n = [this.name("modul").w];
        while (this.nimm(".")) n.push(this.name("modul").w);
        return n.join(".");
      };
      if (t.w == "import") {
        leer();
        const M = [];
        do {
          const a = this.t;
          const n = pfad();
          const als = this.nimm("as") ? this.name("name").w : null;
          M.push({ n, als, ...this.ort(a, this.vorher()) });
        } while (this.nimm(","));
        return this.knoten("import", t, this.vorher(), { M });
      }
      const a = this.t;
      const modul = pfad();
      const wo = this.ort(a, this.vorher());
      if (!this.nimm("import")) this.fehler("from-import", "invalid syntax", this.t, { modul });
      if (this.nimm("*")) return this.knoten("aus", t, this.vorher(), { modul, wo, alle: true, N: [] });
      leer();
      const klammer = this.nimm("(");
      const N = [];
      do {
        if (klammer && this.ist(")")) break;
        const b = this.t;
        const n = this.name("name").w;
        const als = this.nimm("as") ? this.name("name").w : null;
        N.push({ n, als, ...this.ort(b, this.vorher()) });
      } while (this.nimm(","));
      if (klammer && !this.nimm(")")) this.stoerung();
      return this.knoten("aus", t, this.vorher(), { modul, wo, N });
    }

    // So nennt das echte Python die Teile eines Programms in seinen Meldungen
    benenne(x) {
      return (
        {
          zahl: "literal",
          text: "literal",
          ftext: "f-string expression",
          wahr: x.w === null ? "None" : x.w ? "True" : "False",
          ruf: "function call",
          vergleich: "comparison",
          wennaus: "conditional expression",
          lambda: "lambda",
          dict: "dict literal",
          menge: "set display",
          tupel: "tuple",
          liste: "list",
          abk: "list comprehension",
        }[x.t] || "expression"
      );
    }

    zielPruefen(x, op) {
      if (["name", "index", "punkt", "schnitt"].includes(x.t)) return;
      if ((x.t == "tupel" || x.t == "liste") && !op) return x.x.forEach(y => this.zielPruefen(y));
      if (x.t == "stern" && !op) return this.zielPruefen(x.x);
      const was = this.benenne(x);
      const wort = ["None", "True", "False"].includes(was);
      if (op)
        this.fehler("ziel-falsch", `'${was}' is an illegal expression for augmented assignment`, x, {
          art: x.t,
          op,
        });
      this.fehler(
        "ziel-falsch",
        `cannot assign to ${was}${this.ist("=") && !wort ? " here. Maybe you meant '==' instead of '='?" : ""}`,
        x,
        { art: x.t },
      );
    }

    zuweisung() {
      const a = this.t;
      const x = this.ausdruecke(true);
      const op = this.t.a == "op" ? this.t.w : "";
      if (op == ":" && x.t == "name" && !this.in.includes("kopf")) {
        // Angabe eines Typs: alter: int = 5
        this.p++;
        const typ = this.test();
        if (this.nimm("=")) {
          const wert = this.ausdruecke();
          return this.knoten("setze", a, this.vorher(), { ziele: [x], wert });
        }
        if (typ.t == "name" && !["neu", "ende"].includes(this.t.a)) this.stoerung();
        return this.knoten("ausdruck", a, this.vorher(), { x: { ...typ, t: "wahr", w: null } });
      }
      if (/^(\+|-|\*|\/|\/\/|%|\*\*|&|\||\^|>>|<<)=$/.test(op)) {
        this.zielPruefen(x, op);
        this.p++;
        const wert = this.ausdruecke();
        return this.knoten("aendere", a, this.vorher(), { ziel: x, op: op.slice(0, -1), wert });
      }
      if (op == "=") {
        const Z = [x];
        let wert;
        for (;;) {
          this.zielPruefen(Z.at(-1));
          this.p++;
          if (this.t.a == "neu" || this.t.a == "ende" || this.ist("=")) this.stoerung();
          wert = this.ausdruecke(true);
          if (!this.ist("=")) break;
          Z.push(wert);
        }
        return this.knoten("setze", a, this.vorher(), { ziele: Z, wert });
      }
      return this.knoten("ausdruck", a, this.vorher(), { x });
    }

    /* ---------- Ausdrücke, von schwach bindend nach stark bindend ---------- */
    // Mit Kommas getrennt ergibt ein Tupel
    ausdruecke(sterne) {
      const a = this.t;
      const x = this.stern(sterne);
      if (!this.ist(",")) return x;
      const X = [x];
      while (this.nimm(",")) {
        if (["neu", "ende"].includes(this.t.a) || this.ist("=", ")", "]", "}", ":", ";")) break;
        X.push(this.stern(sterne));
      }
      return this.knoten("tupel", a, this.vorher(), { x: X, nackt: true });
    }
    stern(erlaubt) {
      const a = this.t;
      if (erlaubt && this.nimm("*")) return this.knoten("stern", a, this.t, { x: this.oderBitweise() });
      return this.test();
    }

    test() {
      const a = this.t;
      if (this.ist("lambda")) {
        this.p++;
        const parameter = this.parameter(":");
        if (!this.nimm(":")) this.stoerung();
        const x = this.test();
        return this.knoten("lambda", a, this.vorher(), { parameter, x });
      }
      const x = this.oder();
      if (this.ist("if") && !this.inFilter) {
        this.p++;
        const wenn = this.oder();
        if (!this.nimm("else")) {
          this.fehler("wennaus-else", "expected 'else' after 'if' expression", this.ort(x, wenn));
        }
        const nein = this.test();
        return this.knoten("wennaus", a, this.vorher(), { ja: x, wenn, nein });
      }
      if (this.ist(":=")) this.fehler("kann-nicht", ":= kann die Werkstatt nicht.", this.t, { was: ":=" });
      return x;
    }

    kette(wort, t, f) {
      const a = this.t;
      const x = this[f]();
      if (!this.ist(wort)) return x;
      const X = [x];
      while (this.nimm(wort)) X.push(this[f]());
      return this.knoten(t, a, this.vorher(), { x: X });
    }
    oder() {
      return this.kette("or", "oder", "und");
    }
    und() {
      return this.kette("and", "und", "nicht");
    }
    nicht() {
      const a = this.t;
      if (!this.nimm("not")) return this.vergleich();
      const x = this.nicht();
      return this.knoten("nicht", a, this.vorher(), { x });
    }

    vergleich() {
      const a = this.t;
      const l = this.oderBitweise();
      const k = [];
      for (;;) {
        const t = this.t;
        let op = null;
        if (t.a == "op" && ["<", ">", "<=", ">=", "==", "!="].includes(t.w)) {
          op = t.w;
          this.p++;
        } else if (this.ist("in") && !this.keinIn) {
          op = "in";
          this.p++;
        } else if (this.ist("not") && this.T[this.p + 1].w == "in" && this.T[this.p + 1].a == "wort") {
          op = "not in";
          this.p += 2;
        } else if (this.ist("is")) {
          this.p++;
          op = this.nimm("not") ? "is not" : "is";
        }
        if (!op) break;
        if (this.t.a == "op" && "=<>".includes(this.t.w)) this.stoerung();
        k.push([op, this.oderBitweise()]);
      }
      if (!k.length) return l;
      return this.knoten("vergleich", a, this.vorher(), { l, k });
    }

    // Rechenzeichen, die von links nach rechts gelten
    links(ops, f) {
      const a = this.t;
      let l = this[f]();
      while (this.t.a == "op" && ops.includes(this.t.w)) {
        const op = this.T[this.p++].w;
        const r = this[f]();
        l = this.knoten("zwei", a, this.vorher(), { op, l, r });
      }
      return l;
    }
    oderBitweise() {
      return this.links(["|"], "hoch1");
    }
    hoch1() {
      return this.links(["^"], "und1");
    }
    und1() {
      return this.links(["&"], "schieben");
    }
    schieben() {
      return this.links(["<<", ">>"], "summe");
    }
    summe() {
      return this.links(["+", "-"], "produkt");
    }
    produkt() {
      return this.links(["*", "/", "//", "%", "@"], "vorzeichen");
    }
    vorzeichen() {
      const a = this.t;
      if (a.a == "op" && ["-", "+", "~"].includes(a.w)) {
        this.p++;
        const x = this.vorzeichen();
        return this.knoten("eins", a, this.vorher(), { op: a.w, x });
      }
      return this.potenz();
    }
    potenz() {
      const a = this.t;
      const x = this.glied();
      if (!this.nimm("**")) return x;
      const r = this.vorzeichen();
      return this.knoten("zwei", a, this.vorher(), { op: "**", l: x, r });
    }

    glied() {
      const a = this.t;
      let x = this.atom();
      for (;;) {
        if (this.nimm("(")) {
          x = this.ruf(a, x);
        } else if (this.nimm("[")) {
          x = this.eckig(a, x);
        } else if (this.nimm(".")) {
          const n = this.t;
          if (n.a != "name") {
            if (n.a == "wort") this.fehler("wort-als-name", "invalid syntax", n, { was: n.w });
            this.stoerung();
          }
          this.p++;
          x = this.knoten("punkt", a, n, { x, n: n.w, wo: this.ort(n) });
        } else break;
      }
      return x;
    }

    innen(f) {
      // Innerhalb von Klammern gilt die normale Bedeutung von in und if wieder
      const alt = [this.keinIn, this.inFilter, this.klammer];
      [this.keinIn, this.inFilter, this.klammer] = [false, false, (this.klammer || 0) + 1];
      const x = f();
      [this.keinIn, this.inFilter, this.klammer] = alt;
      return x;
    }

    schliesse(w, letzter) {
      if (this.nimm(w)) return;
      const t = this.t;
      if (letzter && ["name", "zahl", "text", "ftext"].includes(t.a) && !(this.offen && t.z > this.offen.z))
        this.nebeneinander(letzter);
      this.stoerung();
    }

    ruf(a, f) {
      return this.innen(() => {
        const A = [];
        const N = [];
        let letzter = null;
        while (!this.ist(")")) {
          const t = this.t;
          if (this.nimm("**")) {
            letzter = this.test();
            N.push([null, letzter]);
          } else if (this.nimm("*")) {
            letzter = this.test();
            A.push(this.knoten("stern", t, this.vorher(), { x: letzter }));
          } else {
            const x = this.test();
            letzter = x;
            if (this.ist("for")) {
              A.push(this.abkuerzung(x, "erzeuge", t));
            } else if (this.ist("=")) {
              if (x.t != "name")
                this.fehler(
                  "gleich-im-ruf",
                  'expression cannot contain assignment, perhaps you meant "=="?',
                  this.ort(x, this.t),
                );
              this.p++;
              if (this.ist("="))
                this.fehler("gleich-abstand", "invalid syntax", this.ort(this.vorher(), this.t));
              if (N.some(([n]) => n == x.n))
                this.fehler("wert-doppelt", `keyword argument repeated: ${x.n}`, x, { name: x.n });
              letzter = this.test();
              N.push([x.n, letzter, this.ort(x)]);
            } else {
              if (N.length)
                this.fehler("reihenfolge-werte", "positional argument follows keyword argument", x, {
                  name: N[0][0],
                });
              A.push(x);
            }
          }
          if (!this.nimm(",")) break;
        }
        this.schliesse(")", letzter);
        return this.knoten("ruf", a, this.vorher(), { f, a: A, k: N });
      });
    }

    eckig(a, x) {
      return this.innen(() => {
        const teil = () => {
          const t = this.t;
          let von = null;
          if (!this.ist(":")) {
            von = this.test();
            if (!this.ist(":")) return von;
          }
          this.p++;
          const bis = this.ist("]", ":", ",") ? null : this.test();
          const schritt = this.nimm(":") && !this.ist("]", ",") ? this.test() : null;
          return this.knoten("bereich", t, this.vorher(), { von, bis, schritt });
        };
        if (this.ist("]")) this.fehler("index-leer", "invalid syntax", this.t);
        const t = this.t;
        let i = teil();
        if (this.ist(",")) {
          const X = [i];
          while (this.nimm(",")) if (!this.ist("]")) X.push(teil());
          i = this.knoten("tupel", t, this.vorher(), { x: X });
        }
        this.schliesse("]", i);
        return i.t == "bereich"
          ? this.knoten("schnitt", a, this.vorher(), { x, von: i.von, bis: i.bis, schritt: i.schritt })
          : this.knoten("index", a, this.vorher(), { x, i });
      });
    }

    // [x for x in y if z]
    abkuerzung(x, art, a, wert) {
      const F = [];
      while (this.nimm("for")) {
        const alt = this.keinIn;
        this.keinIn = true;
        const ziel = this.zielliste();
        this.keinIn = alt;
        if (!this.nimm("in")) this.stoerung();
        const f = this.inFilter;
        this.inFilter = true;
        const womit = this.oder();
        const wenn = [];
        while (this.nimm("if")) wenn.push(this.oder());
        this.inFilter = f;
        F.push({ ziel, womit, wenn });
      }
      return this.knoten("abk", a, this.vorher(), { art, x, wert, F });
    }

    atom() {
      const t = this.t;
      if (t.a == "name") {
        this.p++;
        const n = this.t;
        const klein = t.w.toLowerCase();
        // wenn x > 5: oder sonst: als eigene Zeile
        if (
          DEUTSCH[klein] &&
          !this.klammer &&
          (n.a == "name" || (n.a == "op" && n.w == ":" && /^(sonst)$/.test(klein)))
        )
          this.fehler("deutsch", "invalid syntax", t, { was: t.w, statt: DEUTSCH[klein] });
        return this.knoten("name", t, t, { n: t.w });
      }
      if (t.a == "zahl") {
        this.p++;
        return this.knoten("zahl", t, t, { w: t.w });
      }
      if (t.a == "text" || t.a == "ftext") {
        const X = [];
        while (this.t.a == "text" || this.t.a == "ftext") X.push(this.T[this.p++]);
        const b = X.at(-1);
        if (X.some(x => x.art == "b"))
          this.fehler("kann-nicht", "Bytes kann die Werkstatt nicht.", t, { was: 'b"…"' });
        if (X.every(x => x.a == "text")) return this.knoten("text", t, b, { w: X.map(x => x.w).join("") });
        return this.knoten("ftext", t, b, { teile: X.flatMap(x => (x.a == "text" ? [x.w] : x.w)) });
      }
      if (t.a == "wort" && ["True", "False", "None"].includes(t.w)) {
        this.p++;
        return this.knoten("wahr", t, t, { w: t.w == "None" ? null : t.w == "True" });
      }
      if (this.nimm("("))
        return this.innen(() => {
          if (this.nimm(")")) return this.knoten("tupel", t, this.vorher(), { x: [] });
          const x = this.stern(true);
          if (this.ist("for")) {
            const y = this.abkuerzung(x, "erzeuge", t);
            this.schliesse(")", y);
            return { ...y, e: this.vorher().e, z2: this.vorher().z2 };
          }
          if (!this.ist(",")) {
            if (this.ist("="))
              this.fehler(
                "gleich-vergleich",
                "invalid syntax. Maybe you meant '==' or ':=' instead of '='?",
                {
                  ...this.ort(x, this.t),
                },
              );
            this.schliesse(")", x);
            return { ...x, z: t.z, s: t.s, z2: this.vorher().z2, e: this.vorher().e, klammer: true };
          }
          const X = [x];
          while (this.nimm(",")) if (!this.ist(")")) X.push(this.stern(true));
          this.schliesse(")", X.at(-1));
          return this.knoten("tupel", t, this.vorher(), { x: X });
        });
      if (this.nimm("["))
        return this.innen(() => {
          const X = [];
          if (!this.ist("]")) {
            X.push(this.stern(true));
            if (this.ist("for")) {
              const y = this.abkuerzung(X[0], "liste", t);
              this.schliesse("]", y);
              return { ...y, e: this.vorher().e, z2: this.vorher().z2 };
            }
            while (this.nimm(",")) if (!this.ist("]")) X.push(this.stern(true));
          }
          this.schliesse("]", X.at(-1));
          return this.knoten("liste", t, this.vorher(), { x: X });
        });
      if (this.nimm("{"))
        return this.innen(() => {
          if (this.nimm("}")) return this.knoten("dict", t, this.vorher(), { p: [] });
          const x = this.stern(true);
          if (this.nimm(":")) {
            const w = this.test();
            if (this.ist("for")) {
              const y = this.abkuerzung(x, "dict", t, w);
              this.schliesse("}", y);
              return y;
            }
            const p = [[x, w]];
            let letzter = w;
            while (this.nimm(",")) {
              if (this.ist("}")) break;
              const k = this.test();
              if (!this.nimm(":"))
                this.fehler("dict-doppelpunkt", "':' expected after dictionary key", this.t);
              letzter = this.test();
              p.push([k, letzter]);
            }
            this.schliesse("}", letzter);
            return this.knoten("dict", t, this.vorher(), { p });
          }
          if (this.ist("for")) {
            const y = this.abkuerzung(x, "menge", t);
            this.schliesse("}", y);
            return y;
          }
          const X = [x];
          while (this.nimm(",")) if (!this.ist("}")) X.push(this.stern(true));
          this.schliesse("}", X.at(-1));
          return this.knoten("menge", t, this.vorher(), { x: X });
        });
      if (t.a == "op" && t.w == "...") this.fehler("luecke", "invalid syntax", t);
      return this.stoerung();
    }
  }

  PY.Fehler = Fehler;
  PY.WORTE = WORTE;
  PY.zerlege = zerlege;
  PY.lies = text => {
    const q = String(text)
      .replace(/\r\n?/g, "\n")
      .replace(/[\u00a0\u202f\u2007]/g, " ")
      .replace(/[\u200b\ufeff]/g, "");
    const { T, kommentare, offen } = zerlege(q);
    return new Leser(T, q.split("\n"), offen).programm(kommentare);
  };
}

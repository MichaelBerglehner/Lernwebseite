/* Datenwerkstatt, Teil 2: Debbie versteht SQL. Ein eigener kleiner Übersetzer, damit jeder Fehler auf Deutsch erklärt wird.

   DATEN.sql(bank, "SELECT …")      führt einen oder mehrere Befehle aus (mit ; getrennt) und gibt das letzte Ergebnis zurück:
     { art: "auswahl", spalten: [{ name, typ }], zeilen: [[…]], herkunft: [Nummern der Zeilen] oder null, hinweise: [Sätze] }
     { art: "aenderung", anzahl, satz, tabelle, hinweise }
   Ein Fehler ist ein DATEN.Fehler mit satz, tipp und der Stelle a bis e im Text.

   Kann: SELECT mit DISTINCT, AS, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT (auch TOP), mehreren Tabellen, JOIN, Unterabfragen und
   UNION · INSERT, UPDATE, DELETE · CREATE, ALTER und DROP TABLE · = <> < > <= >= LIKE BETWEEN IN IS NULL AND OR NOT ·
   COUNT SUM AVG MIN MAX und die wichtigsten Funktionen für Texte, Zahlen und Tage.
   Groß- und Kleinschreibung ist egal, auch beim Vergleichen von Texten (wie in Access und MySQL). */
(D => {
  const { Fehler, esc, klein, gleichName, aehnlich, istZahl, vergleiche } = D;
  const WORTE = new Set(
    (
      "SELECT DISTINCT ALL TOP FROM WHERE GROUP BY HAVING ORDER ASC DESC LIMIT OFFSET AS AND OR NOT LIKE BETWEEN IN IS NULL " +
      "EXISTS INNER LEFT RIGHT OUTER CROSS JOIN ON UNION INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE ALTER ADD DROP RENAME " +
      "TO COLUMN PRIMARY KEY UNIQUE DEFAULT FOREIGN REFERENCES TRUE FALSE CASE WHEN THEN ELSE END BEFORE AFTER"
    ).split(" "),
  );
  const DEUTSCH = {
    UND: "AND",
    ODER: "OR",
    NICHT: "NOT",
    WIE: "LIKE",
    ZWISCHEN: "BETWEEN",
    VON: "FROM",
    WO: "WHERE",
    WENN: "WHERE",
    ANZAHL: "COUNT",
    SUMME: "SUM",
    MITTELWERT: "AVG",
    WÄHLE: "SELECT",
    ZEIGE: "SELECT",
    SORTIERE: "ORDER BY",
    ABSTEIGEND: "DESC",
    AUFSTEIGEND: "ASC",
  };
  const F = (satz, t, tipp) => new Fehler(satz, { a: t?.a, e: t?.e, tipp });
  const code = t => `<code>${esc(t)}</code>`;

  /* ---------- Text in Stücke zerlegen ---------- */
  const EINFACH = "'‘’‚‛´";
  const DOPPELT = '"“”„«»`';
  const stuecke = text => {
    const T = [];
    let i = 0;
    const neu = (typ, e, m = {}) => {
      const w = text.slice(i, e);
      T.push({ typ, w, G: typ == "wort" ? w.toUpperCase() : "", a: i, e, ...m });
      i = e;
    };
    while (i < text.length) {
      const c = text[i];
      const rest = text.slice(i);
      let m;
      if ((m = rest.match(/^\s+/))) neu("platz", i + m[0].length);
      else if ((m = rest.match(/^--[^\n]*/)) || (m = rest.match(/^\/\*[\s\S]*?(\*\/|$)/)))
        neu("notiz", i + m[0].length);
      else if (EINFACH.includes(c) || DOPPELT.includes(c)) {
        const art = EINFACH.includes(c) ? EINFACH : DOPPELT;
        let j = i + 1,
          wert = "",
          zu = false;
        for (; j < text.length; j++) {
          if (art.includes(text[j])) {
            if (text[j] == c && text[j + 1] == c) {
              wert += c;
              j++;
              continue;
            }
            zu = true;
            break;
          }
          wert += text[j];
        }
        if (!zu) {
          const kurz = wert
            .trim()
            .split(/[\s;)]/)[0]
            .slice(0, 20);
          T.push({ typ: "offen", w: text.slice(i), G: "", a: i, e: text.length, kurz });
          i = text.length;
        } else neu(art == EINFACH ? "text" : "doppelt", j + 1, { wert });
      } else if ((m = rest.match(/^\[([^\]\n]*)\]/))) neu("name", i + m[0].length, { wert: m[1] });
      else if ((m = rest.match(/^#([^#\n]*)#/))) neu("tag", i + m[0].length, { wert: m[1] });
      else if (
        (m = rest.match(/^\d{4}-\d\d?-\d\d?(?!\d)/)) ||
        (m = rest.match(/^\d\d?\.\d\d?\.\d{2,4}/)) ||
        (m = rest.match(/^\d\d?:\d\d(:\d\d)?/))
      )
        neu("nackt", i + m[0].length);
      else if ((m = rest.match(/^(\d+\.?\d*|\.\d+)[\p{L}_]+/u))) neu("nackt", i + m[0].length);
      else if ((m = rest.match(/^(\d+\.?\d*|\.\d+)/))) neu("zahl", i + m[0].length, { wert: +m[0] });
      else if ((m = rest.match(/^[\p{L}_][\p{L}\p{N}_]*/u))) neu("wort", i + m[0].length);
      else if ((m = rest.match(/^(<>|!=|<=|>=|=<|=>|==|\|\||&&)/))) neu("z", i + 2);
      else neu("z", i + 1);
    }
    return T;
  };

  /* ---------- Aus den Stücken einen Plan machen ---------- */
  const VERGLEICHE = ["=", "<>", "!=", "<", ">", "<=", ">=", "=<", "=>", "=="];
  class Leser {
    constructor(text) {
      this.text = text;
      this.T = stuecke(text).filter(t => t.typ != "platz" && t.typ != "notiz");
      const n = text.trimEnd().length;
      this.T.push({ typ: "ende", w: "", G: "", a: Math.max(0, n - 1), e: n });
      this.i = 0;
      const offen = this.T.find(t => t.typ == "offen");
      if (offen)
        throw F(
          `Das Hochkomma vor „${esc(offen.kurz)}“ wird nie geschlossen.`,
          { a: offen.a, e: offen.a + 1 },
          "Jeder Text hat zwei Hochkommas, eins davor und eins dahinter.",
        );
    }
    get t() {
      return this.T[this.i];
    }
    nach(n = 1) {
      return this.T[Math.min(this.i + n, this.T.length - 1)];
    }
    ist(...W) {
      return this.t.typ == "wort" && W.includes(this.t.G);
    }
    z(...Z) {
      return this.t.typ == "z" && Z.includes(this.t.w);
    }
    nimm(w) {
      if (this.ist(w) || this.z(w)) return this.T[this.i++];
      return null;
    }
    // Erwartet ein bestimmtes Wort. Bei einem Tippfehler wird es vorgeschlagen
    muss(w, satz) {
      const da = this.nimm(w);
      if (da) return da;
      const t = this.t;
      if (t.typ == "wort" && t.G != w && !WORTE.has(t.G) && aehnlich(t.w, [w]))
        throw F(`„${esc(t.w)}“ kenne ich nicht. Meintest du ${code(w)}?`, t);
      throw F(satz || `Hier fehlt ${code(w)}.`, t);
    }
    // Name einer Tabelle oder Spalte
    name(was) {
      const t = this.t;
      if (t.typ == "wort" && !WORTE.has(t.G)) {
        this.i++;
        return { ...t, wert: t.w };
      }
      if (t.typ == "name" || t.typ == "doppelt") {
        this.i++;
        return t;
      }
      if (t.typ == "ende") throw F(`Hier fehlt ${was}.`, t);
      if (t.typ == "text") throw F(`Hier gehört ${was} hin. Namen stehen ohne Hochkommas.`, t);
      throw F(`Hier fehlt ${was}, gefunden habe ich „${esc(t.w)}“.`, t);
    }

    alle() {
      const B = [];
      while (this.nimm(";"));
      if (this.t.typ == "ende")
        throw F("Hier steht noch nichts. Eine Frage fängt mit <code>SELECT</code> an.", this.t);
      while (this.t.typ != "ende") {
        B.push(this.befehl());
        if (this.t.typ != "ende" && !this.z(";")) this.zuviel();
        while (this.nimm(";"));
      }
      return B;
    }
    // Nach dem Ende des Befehls steht noch etwas: Was war wohl gemeint?
    zuviel() {
      const t = this.t;
      const davor = this.T[this.i - 1];
      if (t.typ == "wort") {
        if (t.G == "WHERE")
          throw F(
            `${code("WHERE")} steht zu weit hinten.`,
            t,
            "Die Reihenfolge ist immer SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.",
          );
        if (t.G == "FROM") throw F(`${code("FROM")} steht schon weiter vorn. Zweimal geht nicht.`, t);
        if (["GROUP", "HAVING", "ORDER"].includes(t.G))
          throw F(
            `${code(t.G == "HAVING" ? "HAVING" : t.G + " BY")} steht an der falschen Stelle.`,
            t,
            "Die Reihenfolge ist immer SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.",
          );
        if (DEUTSCH[t.G]) throw F(`In SQL heißt „${esc(t.w)}“ auf Englisch ${code(DEUTSCH[t.G])}.`, t);
        const w = aehnlich(t.w, [
          "WHERE",
          "ORDER",
          "GROUP",
          "AND",
          "LIMIT",
          "HAVING",
          "UNION",
          "JOIN",
          "DESC",
          "ASC",
        ]);
        if (w && !WORTE.has(t.G)) throw F(`„${esc(t.w)}“ kenne ich nicht. Meintest du ${code(w)}?`, t);
      }
      if (this.inWhere && ["wort", "name", "text", "zahl", "doppelt"].includes(t.typ)) {
        if (davor?.typ == "wort" && t.typ == "wort" && !WORTE.has(davor.G))
          throw F(
            `Zwischen „${esc(davor.w)}“ und „${esc(t.w)}“ fehlt etwas.`,
            t,
            "Ein Text aus mehreren Wörtern braucht Hochkommas. Zwei Bedingungen verbindet man mit AND oder OR.",
          );
        throw F("Zwischen zwei Bedingungen fehlt <code>AND</code> oder <code>OR</code>.", t);
      }
      if (t.w == ")") throw F("Diese Klammer wird geschlossen, aber nie geöffnet.", t);
      if (t.w == ",") throw F("Dieses Komma ist zu viel.", t);
      throw F(`Mit „${esc(t.w)}“ kann ich an dieser Stelle nichts anfangen.`, t);
    }

    befehl() {
      const t = this.t;
      this.inWhere = false;
      if (t.typ != "wort")
        throw F(
          t.w == "("
            ? "Fang ohne Klammer an, mit <code>SELECT</code>."
            : `Ein Befehl fängt mit einem Wort an, nicht mit „${esc(t.w)}“.`,
          t,
          "Zum Beispiel: SELECT * FROM …",
        );
      switch (t.G) {
        case "SELECT":
          return this.auswahl();
        case "INSERT":
          return this.einfuegen();
        case "UPDATE":
          return this.aendern();
        case "DELETE":
          return this.loeschen();
        case "CREATE":
          return this.anlegen();
        case "ALTER":
          return this.umbauen();
        case "DROP":
          return this.wegwerfen();
      }
      const B = ["SELECT", "INSERT", "UPDATE", "DELETE", "CREATE", "ALTER", "DROP"];
      const w = aehnlich(t.w, B) || DEUTSCH[t.G];
      if (w && B.includes(w)) throw F(`„${esc(t.w)}“ kenne ich nicht. Meintest du ${code(w)}?`, t);
      if (WORTE.has(t.G))
        throw F(`Ein Befehl kann nicht mit ${code(t.G)} anfangen.`, t, "Eine Frage fängt mit SELECT an.");
      throw F(`„${esc(t.w)}“ ist kein Befehl in SQL.`, t, "Eine Frage fängt mit SELECT an.");
    }

    /* SELECT … */
    auswahl() {
      const P = { art: "SELECT", a: this.t.a, felder: [], von: [], ordnung: [], gruppe: [] };
      this.nimm("SELECT");
      if (this.nimm("DISTINCT")) P.ohneDoppelte = true;
      this.nimm("ALL");
      if (this.nimm("TOP")) P.limit = this.ganzeZahl("TOP");
      if (this.ist("FROM") || this.t.typ == "ende" || this.z(";"))
        throw F(
          "Nach <code>SELECT</code> fehlt, was du sehen willst.",
          this.t,
          "Nenn eine Spalte oder schreib *, das heißt: alle Spalten.",
        );
      do {
        const t = this.t;
        if (this.ist("FROM")) throw F("Vor <code>FROM</code> steht ein Komma zu viel.", this.T[this.i - 1]);
        if (t.typ == "ende") throw F("Nach dem Komma fehlt noch eine Spalte.", t);
        if (this.nimm("*")) {
          P.felder.push({ stern: true, t });
          continue;
        }
        if (["wort", "name"].includes(t.typ) && this.nach().w == "." && this.nach(2).w == "*") {
          this.i += 3;
          P.felder.push({ stern: true, tab: t.wert ?? t.w, t });
          continue;
        }
        const x = this.ausdruck();
        const feld = { x, text: this.text.slice(t.a, this.T[this.i - 1].e), t };
        if (this.nimm("AS")) feld.alias = this.aliasName();
        else if (this.t.typ == "wort" && !WORTE.has(this.t.G)) {
          const n = this.nach();
          if (
            ["wort", "name"].includes(n.typ) &&
            !["FROM"].includes(n.G) &&
            (aehnlich(this.t.w, ["FROM"]) || DEUTSCH[this.t.G] == "FROM")
          )
            throw F(
              klein(this.t.w) == "form"
                ? "FORM ist Ulla. Hier brauchst du <code>FROM</code>."
                : `„${esc(this.t.w)}“ kenne ich nicht. Meintest du ${code("FROM")}?`,
              this.t,
            );
          feld.alias = this.t.w;
          feld.blank = this.t;
          this.i++;
        }
        P.felder.push(feld);
      } while (this.nimm(","));
      if (this.nimm("FROM")) this.herkunft(P);
      else if (this.t.typ != "ende" && !this.z(";", ")")) {
        const t = this.t;
        if (this.ist("WHERE", "ORDER", "GROUP"))
          throw F(
            "Es fehlt <code>FROM</code> mit dem Namen der Tabelle.",
            t,
            "Zuerst SELECT, dann FROM, dann WHERE.",
          );
        if (t.typ == "wort" && aehnlich(t.w, ["FROM"]))
          throw F(`„${esc(t.w)}“ kenne ich nicht. Meintest du ${code("FROM")}?`, t);
        if (["wort", "name", "doppelt", "text", "zahl"].includes(t.typ))
          throw F(`Vor „${esc(t.w)}“ fehlt ein Komma oder <code>FROM</code>.`, t);
        this.zuviel();
      }
      if (this.nimm("WHERE")) P.wo = this.bedingung("WHERE");
      if (this.ist("GROUP")) {
        this.i++;
        this.muss("BY", "Nach <code>GROUP</code> kommt <code>BY</code>.");
        do P.gruppe.push(this.ausdruck());
        while (this.nimm(","));
      }
      if (this.nimm("HAVING")) P.having = this.bedingung("HAVING");
      if (this.ist("UNION")) {
        this.i++;
        P.alle = !!this.nimm("ALL");
        if (!this.ist("SELECT"))
          throw F("Nach <code>UNION</code> kommt noch ein <code>SELECT</code>.", this.t);
        P.union = this.auswahl();
        P.ordnung = P.union.ordnung;
        P.limit = P.union.limit;
        P.union.ordnung = [];
        P.union.limit = undefined;
        return P;
      }
      if (this.ist("ORDER")) {
        this.i++;
        this.inWhere = false;
        this.muss("BY", "Nach <code>ORDER</code> kommt <code>BY</code>.");
        do {
          const x = this.ausdruck();
          let ab = false;
          if (this.nimm("DESC")) ab = true;
          else this.nimm("ASC");
          if (this.t.typ == "wort" && !WORTE.has(this.t.G)) {
            const w = DEUTSCH[this.t.G] || aehnlich(this.t.w, ["DESC", "ASC"]);
            throw F(
              w
                ? `„${esc(this.t.w)}“ kenne ich nicht. Meintest du ${code(w)}?`
                : `Vor „${esc(this.t.w)}“ fehlt ein Komma.`,
              this.t,
              "Aufsteigend heißt ASC, absteigend DESC.",
            );
          }
          P.ordnung.push({ x, ab });
        } while (this.nimm(","));
      }
      if (this.nimm("LIMIT")) {
        P.limit = this.ganzeZahl("LIMIT");
        if (this.nimm(",")) [P.ab, P.limit] = [P.limit, this.ganzeZahl("LIMIT")];
        if (this.nimm("OFFSET")) P.ab = this.ganzeZahl("OFFSET");
      }
      return P;
    }
    ganzeZahl(w) {
      const t = this.t;
      if (t.typ != "zahl" || !Number.isInteger(t.wert)) throw F(`Nach ${code(w)} kommt eine ganze Zahl.`, t);
      this.i++;
      return t.wert;
    }
    aliasName() {
      const t = this.t;
      if (t.typ == "text") {
        this.i++;
        return t.wert;
      }
      const n = this.name("ein neuer Name für die Spalte");
      return n.wert;
    }
    herkunft(P) {
      const quelle = verbund => {
        if (this.z("(") && this.nach().G == "SELECT") {
          this.i++;
          const u = this.auswahl();
          this.muss(")", "Hier fehlt die schließende Klammer.");
          this.nimm("AS");
          const n = this.name("ein Name für die Unterabfrage");
          P.von.push({ plan: u, t: n, alias: n.wert, ...verbund });
          return;
        }
        if (this.t.typ == "ende" || this.z(";") || this.ist("WHERE", "ORDER", "GROUP"))
          throw F("Nach <code>FROM</code> fehlt der Name der Tabelle.", this.t);
        const n = this.name("der Name der Tabelle");
        const q = { t: n, name: n.wert, alias: n.wert, ...verbund };
        if (this.nimm("AS")) q.alias = this.name("ein Kurzname").wert;
        else if (this.t.typ == "wort" && !WORTE.has(this.t.G)) {
          const w = aehnlich(this.t.w, ["WHERE", "ORDER", "GROUP", "LIMIT"]);
          const d = DEUTSCH[this.t.G];
          if (this.nach().G == "BY" && w != "GROUP")
            throw F(`„${esc(this.t.w)}“ kenne ich nicht. Meintest du ${code("ORDER")}?`, this.t);
          if (d) throw F(`In SQL heißt „${esc(this.t.w)}“ auf Englisch ${code(d)}.`, this.t);
          if (w && this.t.w.length > 2)
            throw F(`„${esc(this.t.w)}“ kenne ich nicht. Meintest du ${code(w)}?`, this.t);
          q.alias = this.t.w;
          this.i++;
        }
        P.von.push(q);
        if (verbund.join && this.nimm("ON")) q.auf = this.ausdruck();
        else if (verbund.join && verbund.join != "CROSS")
          throw F(
            "Nach <code>JOIN</code> fehlt <code>ON</code> mit der Bedingung, die beide Tabellen verbindet.",
            this.t,
          );
      };
      quelle({});
      for (;;) {
        if (this.nimm(",")) {
          quelle({});
          continue;
        }
        let join = "";
        if (this.ist("INNER", "LEFT", "RIGHT", "CROSS")) {
          join = this.t.G;
          this.i++;
          this.nimm("OUTER");
          this.muss("JOIN");
        } else if (this.nimm("JOIN")) join = "INNER";
        if (!join) return;
        quelle({ join });
      }
    }
    bedingung(w) {
      if (this.t.typ == "ende" || this.z(";") || this.ist("ORDER", "GROUP"))
        throw F(`Nach ${code(w)} fehlt die Bedingung.`, this.t, "Zum Beispiel: Ort = 'Marienplatz'");
      this.inWhere = true;
      const x = this.ausdruck();
      if (this.z(",")) {
        const [v, n] = [this.T[this.i - 1], this.nach()];
        if (v.typ == "zahl" && n.typ == "zahl" && v.e == this.t.a && this.t.e == n.a)
          throw F(`Kommazahlen schreibt man in SQL mit Punkt: ${code(v.w + "." + n.w)}`, { a: v.a, e: n.e });
        throw F(
          "Mehrere Bedingungen verbindet man mit <code>AND</code> oder <code>OR</code>, nicht mit Komma.",
          this.t,
        );
      }
      return x;
    }

    /* Rechenausdrücke und Bedingungen, schwache Bindung zuerst */
    ausdruck() {
      let l = this.und();
      while (this.ist("OR") || (this.ist("ODER") && this.nach().typ != "ende")) {
        const t = this.t;
        if (this.nach().G == "BY") throw F("Meintest du <code>ORDER BY</code>? Da fehlt ein R.", t);
        if (t.G == "ODER") throw F("In SQL heißt „oder“ auf Englisch <code>OR</code>.", t);
        this.i++;
        l = { k: "oder", l, r: this.und(), t };
      }
      return l;
    }
    und() {
      let l = this.nicht();
      while (this.ist("AND", "UND") || this.z("&&")) {
        const t = this.t;
        if (t.G != "AND") throw F("In SQL heißt „und“ auf Englisch <code>AND</code>.", t);
        this.i++;
        l = { k: "und", l, r: this.nicht(), t };
      }
      return l;
    }
    nicht() {
      if (this.ist("NOT")) {
        const t = this.T[this.i++];
        return { k: "nicht", x: this.nicht(), t };
      }
      return this.vergleich();
    }
    vergleich() {
      const l = this.summe();
      const t = this.t;
      if (this.z(...VERGLEICHE)) {
        if (t.w == "=<" || t.w == "=>")
          throw F(`Das Gleichheitszeichen steht hinten: ${code(t.w == "=<" ? "<=" : ">=")}`, t);
        if (t.w == "==") throw F("In SQL genügt ein einziges <code>=</code>.", t);
        this.i++;
        if (this.z(...VERGLEICHE))
          throw F(`${code(t.w)} und ${code(this.t.w)} hintereinander gehen nicht.`, this.t);
        const r = this.summe(t.w);
        if (this.z(...VERGLEICHE))
          throw F(
            "Immer nur ein Vergleich auf einmal.",
            this.t,
            "Zwei Grenzen verbindet man mit AND: Zahl > 2 AND Zahl < 5. Oder mit BETWEEN.",
          );
        return { k: "vergleich", op: t.w == "!=" ? "<>" : t.w, l, r, t };
      }
      if (this.ist("IS")) {
        this.i++;
        const nein = !!this.nimm("NOT");
        this.muss("NULL", "Nach <code>IS</code> kommt <code>NULL</code> oder <code>NOT NULL</code>.");
        return { k: "leer", x: l, nein, t };
      }
      let nein = false;
      if (this.ist("NOT") && ["LIKE", "BETWEEN", "IN"].includes(this.nach().G)) {
        this.i++;
        nein = true;
      }
      if (this.ist("WIE", "ZWISCHEN"))
        throw F(`In SQL heißt „${esc(this.t.w)}“ auf Englisch ${code(DEUTSCH[this.t.G])}.`, this.t);
      if (this.nimm("LIKE")) return { k: "like", x: l, m: this.summe("LIKE"), nein, t };
      if (this.nimm("BETWEEN")) {
        const von = this.summe("BETWEEN");
        this.muss("AND", "Zu <code>BETWEEN</code> gehören zwei Grenzen mit <code>AND</code> dazwischen.");
        return { k: "zwischen", x: l, von, bis: this.summe("AND"), nein, t };
      }
      if (this.nimm("IN")) {
        this.muss("(", "Nach <code>IN</code> kommt eine Liste in Klammern: <code>IN ('A', 'B')</code>");
        if (this.ist("SELECT")) {
          const plan = this.auswahl();
          this.muss(")", "Hier fehlt die schließende Klammer.");
          return { k: "in", x: l, plan, nein, t };
        }
        const L = [];
        do L.push(this.summe("IN"));
        while (this.nimm(","));
        this.muss(")", "Hier fehlt die schließende Klammer.");
        return { k: "in", x: l, L, nein, t };
      }
      return l;
    }
    summe(nach) {
      let l = this.produkt(nach);
      while (this.z("+", "-", "||", "&")) {
        const t = this.T[this.i++];
        l = { k: "rechne", op: t.w == "&" ? "||" : t.w, l, r: this.produkt(t.w), t };
      }
      return l;
    }
    produkt(nach) {
      let l = this.einzeln(nach);
      while (this.z("*", "/", "%")) {
        const t = this.T[this.i++];
        l = { k: "rechne", op: t.w, l, r: this.einzeln(t.w), t };
      }
      return l;
    }
    einzeln(nach) {
      const t = this.t;
      const wert = (w, typ) => {
        this.i++;
        return { k: "wert", w, typ, t };
      };
      if (t.typ == "zahl") return wert(t.wert, Number.isInteger(t.wert) ? "Ganze Zahl" : "Kommazahl");
      if (t.typ == "text") return wert(t.wert, "Text");
      if (t.typ == "tag") {
        const d = D.datum(t.wert);
        if (!d) throw F(`„${esc(t.wert)}“ ist kein Datum.`, t, "Schreib es so: '2026-06-15'");
        return wert(d, "Datum");
      }
      if (t.typ == "nackt") {
        const zahlWort = !/[:.-]/.test(t.w);
        throw F(
          `${zahlWort ? "Texte" : t.w.includes(":") ? "Uhrzeiten" : "Ein Datum"} ${zahlWort || t.w.includes(":") ? "stehen" : "steht"} in Hochkommas: ${code("'" + (D.datum(t.w) || D.uhrzeit(t.w) || t.w) + "'")}`,
          t,
        );
      }
      if (this.nimm("-")) {
        const x = this.einzeln("-");
        return x.k == "wert" && typeof x.w == "number" ? { ...x, w: -x.w } : { k: "minus", x, t };
      }
      if (this.nimm("+")) return this.einzeln("+");
      if (this.nimm("(")) {
        if (this.ist("SELECT")) {
          const plan = this.auswahl();
          this.muss(")", "Hier fehlt die schließende Klammer.");
          return { k: "unter", plan, t };
        }
        const x = this.ausdruck();
        if (!this.nimm(")")) {
          if (this.t.typ == "ende" || this.ist("ORDER", "GROUP") || this.z(";"))
            throw F("Diese Klammer wird nie geschlossen.", t);
          this.zuviel();
        }
        return { ...x, klammer: true };
      }
      if (t.typ == "wort") {
        if (this.nach().w == "(" && !["AND", "OR", "NOT", "IN", "WHERE", "FROM", "SELECT"].includes(t.G))
          return this.funktion();
        if (t.G == "NULL") return wert(null, "");
        if (t.G == "TRUE" || t.G == "FALSE") return wert(t.G == "TRUE", "Ja/Nein");
        if (t.G == "EXISTS") throw F("Nach <code>EXISTS</code> kommt eine Abfrage in Klammern.", t);
        if (t.G == "CASE") return this.fall();
        if (t.G == "CURRENT_DATE") return wert(heute(), "Datum");
        if (t.G == "DATE" && this.nach().typ == "text") {
          this.i++;
          return this.einzeln();
        }
        if (WORTE.has(t.G)) {
          if (nach && ["FROM", "WHERE", "ORDER", "GROUP", "AND", "OR"].includes(t.G))
            throw F(`Nach ${code(nach)} fehlt ein Wert.`, this.T[this.i - 1]);
          if (["AND", "OR"].includes(t.G)) throw F(`Vor ${code(t.G)} fehlt eine Bedingung.`, t);
          throw F(`Hier fehlt etwas. ${code(t.G)} kommt zu früh.`, t);
        }
      }
      if (["wort", "name", "doppelt"].includes(t.typ)) {
        this.i++;
        const n = t.wert ?? t.w;
        if (this.z(".") && ["wort", "name", "doppelt"].includes(this.nach().typ)) {
          const s = this.nach();
          this.i += 2;
          return { k: "spalte", tab: n, name: s.wert ?? s.w, t: { ...s, a: t.a } };
        }
        return { k: "spalte", name: n, t, doppelt: t.typ == "doppelt" };
      }
      if (t.typ == "ende" || t.w == ";") {
        const v = this.T[this.i - 1];
        throw F(nach ? `Nach ${code(nach)} fehlt ein Wert.` : "Hier fehlt noch etwas.", v || t);
      }
      if (VERGLEICHE.includes(t.w))
        throw F(
          `Vor ${code(t.w)} fehlt die Spalte.`,
          t,
          "Jeder Vergleich braucht links eine Spalte, auch nach AND und OR.",
        );
      if (t.w == "*")
        throw F("Der Stern steht nur direkt nach <code>SELECT</code> oder in <code>COUNT(*)</code>.", t);
      if (t.w == ")") throw F("Vor der Klammer fehlt noch etwas.", t);
      if (t.w == ",") throw F("Dieses Komma ist zu viel.", t);
      throw F(`Mit „${esc(t.w)}“ kann ich an dieser Stelle nichts anfangen.`, t);
    }
    funktion() {
      const t = this.t;
      this.i += 2;
      if (t.G == "EXISTS") {
        if (!this.ist("SELECT")) throw F("Nach <code>EXISTS</code> kommt eine Abfrage in Klammern.", t);
        const plan = this.auswahl();
        this.muss(")", "Hier fehlt die schließende Klammer.");
        return { k: "gibt", plan, t };
      }
      const x = { k: "funktion", name: t.G, L: [], t };
      if (t.G == "EXTRACT") {
        x.name = this.t.G;
        this.i++;
        this.muss("FROM");
        x.L.push(this.ausdruck());
      } else if (this.nimm("*")) x.stern = true;
      else if (!this.z(")")) {
        if (this.nimm("DISTINCT")) x.verschieden = true;
        do x.L.push(this.ausdruck());
        while (this.nimm(","));
      }
      this.muss(")", "Hier fehlt die schließende Klammer.");
      return x;
    }
    fall() {
      const t = this.T[this.i++];
      const x = { k: "fall", W: [], t };
      while (this.nimm("WHEN")) {
        const b = this.ausdruck();
        this.muss("THEN");
        x.W.push([b, this.ausdruck()]);
      }
      if (this.nimm("ELSE")) x.sonst = this.ausdruck();
      this.muss("END");
      if (!x.W.length) throw F("Nach <code>CASE</code> kommt <code>WHEN</code>.", t);
      return x;
    }

    /* INSERT, UPDATE, DELETE */
    einfuegen() {
      this.nimm("INSERT");
      this.muss("INTO", "Nach <code>INSERT</code> kommt <code>INTO</code>.");
      const P = { art: "INSERT", t: this.name("der Name der Tabelle"), spalten: null, W: [] };
      if (this.nimm("(")) {
        P.spalten = [];
        do P.spalten.push(this.name("der Name einer Spalte"));
        while (this.nimm(","));
        this.muss(")", "Die Liste der Spalten braucht eine schließende Klammer.");
      }
      if (this.ist("SELECT")) {
        P.plan = this.auswahl();
        return P;
      }
      if (this.ist("VALUE")) throw F("Es heißt <code>VALUES</code>, mit S am Ende.", this.t);
      this.muss("VALUES", "Hier fehlt <code>VALUES</code> mit den Werten in Klammern.");
      do {
        const t = this.t;
        this.muss("(", "Die Werte stehen in Klammern.");
        const L = [];
        do L.push(this.ausdruck());
        while (this.nimm(","));
        if (!this.nimm(")")) {
          if (["text", "zahl", "wort", "doppelt"].includes(this.t.typ) && !WORTE.has(this.t.G))
            throw F(`Vor „${esc(this.t.w)}“ fehlt ein Komma.`, this.t);
          throw F("Die Liste der Werte braucht eine schließende Klammer.", this.t);
        }
        P.W.push({ L, t });
      } while (this.nimm(","));
      return P;
    }
    aendern() {
      this.nimm("UPDATE");
      const P = { art: "UPDATE", t: this.name("der Name der Tabelle"), S: [] };
      this.muss("SET", "Nach dem Namen der Tabelle kommt <code>SET</code>.");
      do {
        const sp = this.name("der Name einer Spalte");
        const t = this.t;
        if (!this.nimm("=")) throw F(`Nach „${esc(sp.wert)}“ fehlt das Gleichheitszeichen.`, t);
        const x = this.ausdruck();
        if (x.k == "und" && !x.klammer)
          throw F("Mehrere Änderungen trennt ein Komma, nicht <code>AND</code>.", x.t);
        P.S.push({ sp, x });
      } while (this.nimm(","));
      if (this.nimm("WHERE")) P.wo = this.bedingung("WHERE");
      return P;
    }
    loeschen() {
      this.nimm("DELETE");
      this.nimm("*");
      this.muss("FROM", "Nach <code>DELETE</code> kommt <code>FROM</code>.");
      const P = { art: "DELETE", t: this.name("der Name der Tabelle") };
      if (this.nimm("WHERE")) P.wo = this.bedingung("WHERE");
      return P;
    }

    /* CREATE, ALTER, DROP */
    feld() {
      const n = this.name("der Name eines Feldes");
      const t = this.t;
      if (t.typ != "wort")
        throw F(
          `Nach „${esc(n.wert)}“ fehlt der Datentyp.`,
          t,
          "Zum Beispiel VARCHAR(30), INTEGER oder DATE.",
        );
      this.i++;
      const f = { name: n.wert, t: n };
      const g = t.G;
      const typ = Object.entries({
        Text: /^(VARCHAR2?|NVARCHAR|CHAR|CHARACTER|TEXT|STRING|LONGTEXT|MEMO|CLOB)$/,
        "Ganze Zahl": /^(INT|INTEGER|SMALLINT|BIGINT|TINYINT|LONG|BYTE|SHORT)$/,
        Kommazahl: /^(DECIMAL|DEC|NUMERIC|FLOAT|REAL|DOUBLE|SINGLE|NUMBER)$/,
        Währung: /^(CURRENCY|MONEY)$/,
        Datum: /^(DATE|DATETIME|TIMESTAMP)$/,
        Uhrzeit: /^(TIME)$/,
        "Ja/Nein": /^(BOOLEAN|BOOL|BIT|YESNO|LOGICAL)$/,
        AutoWert: /^(AUTOINCREMENT|AUTO_INCREMENT|COUNTER|IDENTITY|SERIAL)$/,
      }).find(([, r]) => r.test(g))?.[0];
      if (!typ) {
        const w = aehnlich(t.w, ["VARCHAR", "INTEGER", "DECIMAL", "DATE", "TIME", "BOOLEAN", "CHAR", "TEXT"]);
        const d = { ZAHL: "INTEGER", DATUM: "DATE", UHRZEIT: "TIME", AUTOWERT: "AUTOINCREMENT" }[g];
        throw F(
          `Den Datentyp „${esc(t.w)}“ kenne ich nicht.${w || d ? ` Meintest du ${code(w || d)}?` : ""}`,
          t,
          "Möglich sind VARCHAR(30), INTEGER, DECIMAL(5,2), DATE, TIME und BOOLEAN.",
        );
      }
      f.typ = typ;
      if (g == "DOUBLE") this.nimmWort("PRECISION");
      if (g == "CHARACTER") this.nimmWort("VARYING");
      if (this.nimm("(")) {
        const n = this.ganzeZahl("(");
        if (typ == "Text") f.laenge = n;
        if (this.nimm(",")) this.ganzeZahl(",");
        this.muss(")", "Hier fehlt die schließende Klammer.");
      }
      for (;;) {
        if (this.ist("NOT")) {
          this.i++;
          this.muss("NULL", "Gemeint ist wohl <code>NOT NULL</code>.");
          f.pflicht = true;
        } else if (this.nimm("NULL"));
        else if (this.ist("PRIMARY")) {
          this.i++;
          this.muss("KEY", "Nach <code>PRIMARY</code> kommt <code>KEY</code>.");
          f.schluessel = true;
        } else if (this.nimm("UNIQUE")) f.eindeutig = true;
        else if (
          this.nimmWort("AUTO_INCREMENT") ||
          this.nimmWort("AUTOINCREMENT") ||
          this.nimmWort("IDENTITY")
        )
          f.typ = "AutoWert";
        else if (this.nimmWort("GENERATED")) {
          while (this.t.typ == "wort" && ["BY", "DEFAULT", "ALWAYS", "AS", "IDENTITY"].includes(this.t.G))
            this.i++;
          f.typ = "AutoWert";
        } else if (this.nimm("DEFAULT")) {
          const x = this.einzeln("DEFAULT");
          f.standard = x.w ?? null;
        } else if (this.ist("REFERENCES")) this.verweis();
        else break;
      }
      return f;
    }
    nimmWort(w) {
      if (this.t.typ == "wort" && this.t.G == w) return this.T[this.i++];
      return null;
    }
    verweis() {
      this.nimm("REFERENCES");
      const v = { tab: this.name("der Name der anderen Tabelle").wert };
      if (this.nimm("(")) {
        v.feld = this.name("der Name des Schlüssels").wert;
        this.muss(")");
      }
      return v;
    }
    anlegen() {
      this.nimm("CREATE");
      this.muss("TABLE", "Nach <code>CREATE</code> kommt <code>TABLE</code>.");
      const P = { art: "CREATE", t: this.name("der Name der neuen Tabelle"), felder: [], schluessel: [] };
      this.muss("(", "Die Felder stehen in Klammern: <code>CREATE TABLE NAME ( … )</code>");
      do {
        if (this.z(")")) throw F("Vor der Klammer steht ein Komma zu viel.", this.T[this.i - 1]);
        if (this.ist("PRIMARY")) {
          this.i++;
          this.muss("KEY");
          this.muss("(");
          do P.schluessel.push(this.name("der Name des Schlüssels"));
          while (this.nimm(","));
          this.muss(")");
        } else if (this.ist("FOREIGN")) {
          this.i++;
          this.muss("KEY");
          this.muss("(");
          this.name("der Name des Feldes");
          this.muss(")");
          this.verweis();
        } else P.felder.push(this.feld());
      } while (this.nimm(","));
      if (!this.nimm(")")) {
        if (this.t.typ == "wort") throw F(`Vor „${esc(this.t.w)}“ fehlt ein Komma.`, this.t);
        throw F("Am Ende fehlt die schließende Klammer.", this.t);
      }
      return P;
    }
    umbauen() {
      this.nimm("ALTER");
      this.muss("TABLE", "Nach <code>ALTER</code> kommt <code>TABLE</code>.");
      const P = { art: "ALTER", t: this.name("der Name der Tabelle") };
      const t = this.t;
      if (this.nimm("ADD")) {
        this.nimm("COLUMN");
        P.neu = this.feld();
        if (this.nimm("BEFORE")) P.vor = this.name("der Name eines Feldes");
        else if (this.nimm("AFTER")) P.hinter = this.name("der Name eines Feldes");
      } else if (this.nimm("DROP")) {
        this.nimm("COLUMN");
        P.weg = this.name("der Name des Feldes");
      } else if (this.nimm("RENAME")) {
        if (this.nimm("TO")) P.heisst = this.name("der neue Name");
        else {
          this.nimm("COLUMN");
          P.alt = this.name("der alte Name");
          this.muss("TO", "Nach dem alten Namen kommt <code>TO</code> und der neue.");
          P.zu = this.name("der neue Name");
        }
      } else if (this.nimm("ALTER")) {
        this.nimm("COLUMN");
        P.alt = this.name("der Name des Feldes");
        if (this.nimm("RENAME")) {
          this.muss("TO");
          P.zu = this.name("der neue Name");
        } else {
          this.i--;
          this.nimmWort("TYPE");
          P.typ = this.feld();
        }
      } else
        throw F(
          "Was soll sich ändern? Möglich sind <code>ADD</code>, <code>DROP</code> und <code>RENAME</code>.",
          t,
        );
      return P;
    }
    wegwerfen() {
      this.nimm("DROP");
      this.muss("TABLE", "Nach <code>DROP</code> kommt <code>TABLE</code>.");
      return { art: "DROP", t: this.name("der Name der Tabelle") };
    }
  }

  /* ---------- Den Plan ausführen ---------- */
  const heute = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  const text = w => (w === null ? "" : typeof w == "boolean" ? (w ? "Ja" : "Nein") : String(w));
  const SAMMLER = ["COUNT", "SUM", "AVG", "MIN", "MAX"];
  // name: [Ergebnistyp, Funktion, Anzahl der Angaben]
  const FUNKTIONEN = {
    UPPER: ["Text", a => text(a).toLocaleUpperCase("de-DE"), 1],
    LOWER: ["Text", a => text(a).toLocaleLowerCase("de-DE"), 1],
    LENGTH: ["Ganze Zahl", a => text(a).length, 1],
    TRIM: ["Text", a => text(a).trim(), 1],
    ABS: ["Kommazahl", a => Math.abs(a), 1],
    ROUND: ["Kommazahl", (a, n = 0) => Math.round((a + Number.EPSILON) * 10 ** n) / 10 ** n, 1, 2],
    YEAR: ["Ganze Zahl", a => +text(a).slice(0, 4), 1],
    MONTH: ["Ganze Zahl", a => +text(a).slice(5, 7), 1],
    DAY: ["Ganze Zahl", a => +text(a).slice(8, 10), 1],
    HOUR: ["Ganze Zahl", a => +text(a).slice(0, 2), 1],
    MINUTE: ["Ganze Zahl", a => +text(a).slice(3, 5), 1],
    SUBSTRING: ["Text", (a, v, n) => text(a).substr(v - 1, n), 2, 3],
    LEFT: ["Text", (a, n) => text(a).slice(0, n), 2],
    RIGHT: ["Text", (a, n) => (n ? text(a).slice(-n) : ""), 2],
    REPLACE: ["Text", (a, b, c) => text(a).split(b).join(c), 3],
    CONCAT: ["Text", (...L) => L.map(text).join(""), 1, 99],
    COALESCE: ["", (...L) => L.find(w => w !== null) ?? null, 1, 99],
    NOW: ["Datum", () => heute(), 0],
  };
  const GLEICH = {
    UCASE: "UPPER",
    LCASE: "LOWER",
    LEN: "LENGTH",
    CHAR_LENGTH: "LENGTH",
    SUBSTR: "SUBSTRING",
    MID: "SUBSTRING",
    IFNULL: "COALESCE",
    NZ: "COALESCE",
    CURDATE: "NOW",
    ANZAHL: "COUNT",
    SUMME: "SUM",
    MITTELWERT: "AVG",
  };

  class Lauf {
    constructor(bank) {
      this.bank = bank;
      this.hinweise = [];
    }
    hinweis(t) {
      if (!this.hinweise.includes(t)) this.hinweise.push(t);
    }
    tabelle(n) {
      const t = this.bank.t(n.wert);
      if (t) return t;
      const w = aehnlich(
        n.wert,
        this.bank.tabellen.map(x => x.name),
      );
      throw F(
        `Die Tabelle „${esc(n.wert)}“ gibt es nicht.${w ? ` Meintest du ${code(w)}?` : ""}`,
        n,
        this.bank.tabellen.length ? "Es gibt: " + this.bank.tabellen.map(x => x.name).join(", ") : "",
      );
    }
    feld(t, n) {
      const i = this.bank.feldNr(t, n.wert);
      if (i >= 0) return i;
      const w = aehnlich(
        n.wert,
        t.felder.map(f => f.name),
      );
      throw F(
        `Die Spalte „${esc(n.wert)}“ gibt es in ${esc(t.name)} nicht.${w ? ` Meintest du ${code(w)}?` : ""}`,
        n,
        "Es gibt: " + t.felder.map(f => f.name).join(", "),
      );
    }

    /* Übersetzt einen Ausdruck in eine Funktion. S: wo nach Spalten gesucht wird
       { Q: [{ alias, felder }], aussen, sammeln: Liste für COUNT und Co. oder null, gruppe: Spalten hinter GROUP BY } */
    u(x, S) {
      switch (x.k) {
        case "wert":
          return { f: () => x.w, typ: x.typ, fest: true, w: x.w, t: x.t };
        case "spalte":
          return this.spalte(x, S);
        case "minus": {
          const a = this.zahlen(this.u(x.x, S), "-", x.t);
          return { f: e => (a.f(e) === null ? null : -a.f(e)), typ: a.typ };
        }
        case "rechne":
          return this.rechne(x, S);
        case "und":
        case "oder": {
          const l = this.bedingung(this.u(x.l, S), x.l, x),
            r = this.bedingung(this.u(x.r, S), x.r, x);
          const halt = x.k == "oder";
          return {
            f: e => {
              const a = l.f(e);
              if (a === halt) return halt;
              const b = r.f(e);
              return b === halt ? halt : a === null || b === null ? null : !halt;
            },
            typ: "Ja/Nein",
          };
        }
        case "nicht": {
          const a = this.bedingung(this.u(x.x, S), x.x, x);
          return { f: e => (a.f(e) === null ? null : !a.f(e)), typ: "Ja/Nein" };
        }
        case "vergleich":
          return this.vergleich(x, S);
        case "leer": {
          const a = this.u(x.x, S);
          return { f: e => (a.f(e) === null) != x.nein, typ: "Ja/Nein" };
        }
        case "like":
          return this.muster(x, S);
        case "zwischen": {
          const a = this.u(x.x, S);
          const v = this.passend(a, this.wert(x.von, S, a, x.x), x.x, x.von);
          const b = this.passend(a, this.wert(x.bis, S, a, x.x), x.x, x.bis);
          if (v.fest && b.fest && vergleiche(v.f(), b.f()) > 0)
            this.hinweis(
              "Bei <code>BETWEEN</code> steht die kleinere Grenze zuerst. So herum passt nie etwas.",
            );
          return {
            f: e => {
              const [w, von, bis] = [a.f(e), v.f(e), b.f(e)];
              return w === null || von === null || bis === null
                ? null
                : (vergleiche(w, von) >= 0 && vergleiche(w, bis) <= 0) != x.nein;
            },
            typ: "Ja/Nein",
          };
        }
        case "in": {
          const a = this.u(x.x, S);
          if (x.plan) {
            const P = this.auswahl(x.plan, S);
            if (P.spalten.length != 1) throw F("Die innere Abfrage darf nur eine Spalte liefern.", x.t);
            return {
              f: e => {
                const w = a.f(e);
                return w === null
                  ? null
                  : P.f(e).some(z => vergleiche(z[0], w) == 0 && z[0] !== null) != x.nein;
              },
              typ: "Ja/Nein",
            };
          }
          const L = x.L.map(y => this.passend(a, this.wert(y, S, a, x.x), x.x, y));
          return {
            f: e => {
              const w = a.f(e);
              return w === null ? null : L.some(l => l.f(e) !== null && vergleiche(l.f(e), w) == 0) != x.nein;
            },
            typ: "Ja/Nein",
          };
        }
        case "unter": {
          const P = this.auswahl(x.plan, S);
          if (P.spalten.length != 1) throw F("Die innere Abfrage darf nur eine Spalte liefern.", x.t);
          return {
            f: e => {
              const Z = P.f(e);
              if (Z.length > 1)
                throw F(
                  "Die innere Abfrage liefert mehrere Zeilen, hier passt aber nur ein Wert.",
                  x.t,
                  "Mit IN statt = geht es.",
                );
              return Z.length ? Z[0][0] : null;
            },
            typ: P.spalten[0].typ,
          };
        }
        case "gibt": {
          const P = this.auswahl(x.plan, S);
          return { f: e => P.f(e).length > 0, typ: "Ja/Nein" };
        }
        case "fall": {
          const W = x.W.map(([b, w]) => [this.bedingung(this.u(b, S), b, x), this.u(w, S)]);
          const sonst = x.sonst && this.u(x.sonst, S);
          return { f: e => (W.find(([b]) => b.f(e) === true)?.[1] || sonst)?.f(e) ?? null, typ: W[0][1].typ };
        }
        case "funktion":
          return this.funktion(x, S);
      }
    }
    spalte(x, S) {
      for (let s = S, tief = 0; s; s = s.aussen, tief++) {
        const T = [];
        s.Q.forEach((q, qi) => {
          if (x.tab && !gleichName(q.alias, x.tab)) return;
          const i = q.felder.findIndex(f => gleichName(f.name, x.name));
          if (i >= 0) T.push([qi, i]);
        });
        if (T.length > 1)
          throw F(
            `„${esc(x.name)}“ gibt es in mehreren Tabellen.`,
            x.t,
            `Schreib die Tabelle davor: ${s.Q[T[0][0]].alias}.${x.name}`,
          );
        if (!T.length) continue;
        const [qi, i] = T[0];
        if (!tief && S.gruppe && !S.innen && !S.gruppe.some(g => g.qi == qi && g.i == i))
          throw F(
            `Hier fasst die Datenbank viele Zeilen zu einer zusammen. Welchen Wert von „${esc(x.name)}“ soll sie zeigen?`,
            x.t,
            `Häng GROUP BY ${x.name} an, dann bekommt jeder Wert seine eigene Zeile.`,
          );
        return {
          f: e => {
            for (let n = tief; n--;) e = e.aussen;
            return e.r[qi] ? e.r[qi][i] : null;
          },
          typ: s.Q[qi].felder[i].typ,
          feld: s.Q[qi].felder[i],
          qi,
          i,
          tief,
          t: x.t,
        };
      }
      if (x.doppelt) return { f: () => x.name, typ: "Text", fest: true, w: x.name, t: x.t };
      if (!x.tab && /^(JA|WAHR)$/i.test(x.name))
        return { f: () => true, typ: "Ja/Nein", fest: true, w: true, t: x.t };
      if (!x.tab && /^(NEIN|FALSCH)$/i.test(x.name))
        return { f: () => false, typ: "Ja/Nein", fest: true, w: false, t: x.t };
      if (x.tab && !this.sichtbar(S).some(q => gleichName(q.alias, x.tab)))
        throw F(`Die Tabelle „${esc(x.tab)}“ steht nicht hinter <code>FROM</code>.`, x.t);
      const Q = this.sichtbar(S).filter(q => !x.tab || gleichName(q.alias, x.tab));
      const namen = Q.flatMap(q => q.felder.map(f => f.name));
      const w = aehnlich(x.name, namen);
      throw Object.assign(
        F(
          Q.length
            ? `Die Spalte „${esc(x.name)}“ gibt es ${Q.length == 1 ? `in ${esc(Q[0].alias)} ` : ""}nicht.${w ? ` Meintest du ${code(w)}?` : ""}`
            : `„${esc(x.name)}“ ist unbekannt, weil <code>FROM</code> mit der Tabelle fehlt.`,
          x.t,
          namen.length ? "Es gibt: " + [...new Set(namen)].join(", ") : "",
        ),
        { spalte: x.name, aehnlich: w },
      );
    }
    sichtbar(S) {
      const Q = [];
      for (; S; S = S.aussen) Q.push(...S.Q);
      return Q;
    }
    // Rechte Seite eines Vergleichs: Ein unbekanntes Wort ist hier meistens ein Text ohne Hochkommas
    wert(x, S, links, lx) {
      try {
        return this.u(x, S);
      } catch (f) {
        if (x.k == "spalte" && f.spalte && !x.tab && (links.typ != "Text" ? !f.aehnlich : true))
          throw F(
            links.typ == "Text" || !links.typ
              ? `„${esc(x.name)}“ ist keine Spalte. Ein Text steht in Hochkommas: ${code("'" + x.name + "'")}`
              : `„${esc(x.name)}“ passt nicht zu „${esc(lx.name || "dieser Spalte")}“. Dort steht ${{ Datum: "ein Datum", Uhrzeit: "eine Uhrzeit", "Ja/Nein": "TRUE oder FALSE" }[links.typ] || "eine Zahl"}.`,
            x.t,
          );
        throw f;
      }
    }
    bedingung(a, x, ort) {
      if (a.typ == "Ja/Nein" || a.typ === "") return a;
      const wort = { und: "AND", oder: "OR", nicht: "NOT" }[ort?.k];
      if (
        wort &&
        ort.l &&
        (ort.l.k == "vergleich" || ort.l.k == "like") &&
        x != ort.l &&
        (x.k == "wert" || x.k == "spalte")
      ) {
        const s = ort.l.k == "like" ? ort.l.x : ort.l.l;
        throw F(
          `Nach ${code(wort)} fehlt der ganze Vergleich.`,
          x.t,
          `Schreib die Spalte noch einmal: … ${wort} ${s.name || "Spalte"} ${ort.l.k == "like" ? "LIKE" : ort.l.op} ${x.k == "wert" && typeof x.w == "string" ? "'" + x.w + "'" : (x.name ?? x.w)}`,
        );
      }
      throw F(
        x.k == "spalte"
          ? `„${esc(x.name)}“ allein ist keine Bedingung. Womit soll ich vergleichen?`
          : "Das ist keine Bedingung. Es fehlt ein Vergleich wie = oder >.",
        x.t || ort?.t,
      );
    }
    zahlen(a, op, t) {
      if (istZahl(a.typ) || a.typ === "") return a;
      throw F(
        `Mit ${{ Text: "einem Text", Datum: "einem Datum", Uhrzeit: "einer Uhrzeit", "Ja/Nein": "Ja und Nein" }[a.typ]} kann man nicht rechnen (${code(op)}).`,
        a.t || t,
      );
    }
    rechne(x, S) {
      const l = this.u(x.l, S),
        r = this.u(x.r, S);
      if (x.op == "||")
        return {
          f: e => (l.f(e) === null || r.f(e) === null ? null : D.zeig(l.typ, l.f(e)) + D.zeig(r.typ, r.f(e))),
          typ: "Text",
        };
      if (x.op == "+" && l.typ == "Text" && r.typ == "Text")
        return { f: e => (l.f(e) === null || r.f(e) === null ? null : l.f(e) + r.f(e)), typ: "Text" };
      // Datum plus Tage, Datum minus Datum
      if (l.typ == "Datum" && "+-".includes(x.op)) {
        const tag = w => Date.parse(w + "T00:00:00Z") / 864e5;
        const aus = n => new Date(n * 864e5).toISOString().slice(0, 10);
        if (r.typ == "Datum" && x.op == "-")
          return {
            f: e => (l.f(e) === null || r.f(e) === null ? null : tag(l.f(e)) - tag(r.f(e))),
            typ: "Ganze Zahl",
          };
        this.zahlen(r, x.op, x.t);
        return {
          f: e =>
            l.f(e) === null || r.f(e) === null ? null : aus(tag(l.f(e)) + (x.op == "+" ? 1 : -1) * r.f(e)),
          typ: "Datum",
        };
      }
      this.zahlen(l, x.op, x.t);
      this.zahlen(r, x.op, x.t);
      const typ = [l.typ, r.typ].includes("Währung")
        ? "Währung"
        : x.op == "/" || [l.typ, r.typ].includes("Kommazahl")
          ? "Kommazahl"
          : "Ganze Zahl";
      const op = {
        "+": (a, b) => a + b,
        "-": (a, b) => a - b,
        "*": (a, b) => a * b,
        "/": (a, b) => (b ? a / b : null),
        "%": (a, b) => (b ? a % b : null),
      }[x.op];
      const rund = w => (w === null ? null : Math.round(w * 1e9) / 1e9);
      return { f: e => (l.f(e) === null || r.f(e) === null ? null : rund(op(l.f(e), r.f(e)))), typ };
    }
    // Passt der Wert b zum Typ der Spalte a? Feste Texte werden dabei zu Datum oder Uhrzeit
    passend(a, b, ax, bx) {
      const name = ax.name ? `„${esc(ax.name)}“` : "Die linke Seite";
      if (!b.fest || b.typ === "") return b;
      const w = b.w;
      const fest = (n, typ) => ({ f: () => n, fest: true, w: n, typ, t: b.t });
      if (a.typ == "Datum" && b.typ == "Text") {
        const d = D.datum(w);
        if (d) return fest(d, "Datum");
        throw F(`${name} ist ein Datum, „${esc(w)}“ aber nicht.`, b.t, "Schreib es so: '2026-06-15'");
      }
      if (a.typ == "Uhrzeit" && b.typ == "Text") {
        const u = D.uhrzeit(w);
        if (u) return fest(u, "Uhrzeit");
        throw F(`${name} ist eine Uhrzeit, „${esc(w)}“ aber nicht.`, b.t, "Schreib sie so: '05:10'");
      }
      if (["Datum", "Uhrzeit"].includes(a.typ) && istZahl(b.typ))
        throw F(
          `${name} ist ${a.typ == "Datum" ? "ein Datum" : "eine Uhrzeit"}, keine Zahl.`,
          b.t,
          a.typ == "Datum" ? "Schreib es so: '2026-06-15'" : "Schreib sie so: '05:10'",
        );
      if (istZahl(a.typ) && b.typ == "Text")
        throw F(
          D.zahl(w) !== null
            ? `${name} ist eine Zahl. Zahlen stehen ohne Hochkommas: ${code(String(D.zahl(w)))}`
            : `${name} ist eine Zahl, „${esc(w)}“ aber nicht.`,
          b.t,
        );
      if (a.typ == "Text" && istZahl(b.typ))
        throw F(`${name} ist ein Text-Feld. Der Wert braucht Hochkommas: ${code("'" + bx.t.w + "'")}`, b.t);
      if (a.typ == "Ja/Nein" && b.typ != "Ja/Nein") {
        if (/^(ja|wahr|true|1|-1)$/i.test(String(w))) return fest(true, "Ja/Nein");
        if (/^(nein|falsch|false|0)$/i.test(String(w))) return fest(false, "Ja/Nein");
        throw F(
          `${name} kennt nur Ja und Nein. In SQL heißt das <code>TRUE</code> und <code>FALSE</code>.`,
          b.t,
        );
      }
      if (b.typ == "Ja/Nein" && a.typ != "Ja/Nein" && a.typ !== "")
        throw F(`${name} ist kein Ja/Nein-Feld.`, b.t);
      return b;
    }
    vergleich(x, S) {
      let l, r;
      if (x.l.k == "wert" && x.r.k == "spalte") {
        r = this.u(x.r, S);
        l = this.passend(r, this.u(x.l, S), x.r, x.l);
      } else {
        l = this.u(x.l, S);
        r = this.passend(l, this.wert(x.r, S, l, x.l), x.l, x.r);
      }
      if ((l.fest && l.w === null) || (r.fest && r.w === null))
        throw F(
          "Mit <code>NULL</code> kann man nicht vergleichen.",
          x.t,
          x.op == "<>"
            ? "Ob etwas drinsteht, fragt man so: Spalte IS NOT NULL"
            : "Ob ein Feld leer ist, fragt man so: Spalte IS NULL",
        );
      if (x.op == "=" && r.fest && typeof r.w == "string" && /[%*]/.test(r.w))
        this.hinweis(
          `Mit <code>=</code> wird ${code(r.w.match(/[%*]/)[0])} ganz wörtlich genommen. Platzhalter wirken nur mit <code>LIKE</code>.`,
        );
      // Der gesuchte Text kommt gar nicht vor? Dann war es vielleicht ein Tippfehler
      if (["=", "<>"].includes(x.op) && r.fest && r.typ == "Text" && r.w && l.feld && !l.tief) {
        const W = S.Q[l.qi].zeilen().map(z => z[l.i]);
        if (W.length && !W.some(w => w !== null && vergleiche(w, r.w) == 0)) {
          const w = aehnlich(r.w, [...new Set(W.filter(Boolean))]);
          this.hinweis(
            `„${esc(r.w)}“ kommt in „${esc(l.feld.name)}“ nicht vor.${w ? ` Meintest du „${esc(w)}“?` : ""}`,
          );
        }
      }
      const op = {
        "=": n => n == 0,
        "<>": n => n != 0,
        "<": n => n < 0,
        ">": n => n > 0,
        "<=": n => n <= 0,
        ">=": n => n >= 0,
      }[x.op];
      return {
        f: e => {
          const a = l.f(e),
            b = r.f(e);
          return a === null || b === null ? null : op(vergleiche(a, b));
        },
        typ: "Ja/Nein",
      };
    }
    muster(x, S) {
      const a = this.u(x.x, S),
        m = this.wert(x.m, S, { typ: "Text" }, x.x);
      if (m.fest && typeof m.w != "string")
        throw F(
          "Nach <code>LIKE</code> kommt ein Muster in Hochkommas, zum Beispiel <code>'M%'</code>.",
          x.m.t,
        );
      const bau = t => {
        let p = t;
        if (!/[%_]/.test(p) && /[*?]/.test(p)) {
          this.hinweis(
            "In SQL heißen die Platzhalter <code>%</code> und <code>_</code>. Nur Access nimmt <code>*</code> und <code>?</code>.",
          );
          p = p.replace(/\*/g, "%").replace(/\?/g, "_");
        } else if (!/[%_]/.test(p))
          this.hinweis(
            "Im Muster steht kein Platzhalter. So findet <code>LIKE</code> nur genau diesen Text.",
          );
        return new RegExp(
          "^" +
            p
              .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              .replace(/%/g, "[\\s\\S]*")
              .replace(/_/g, "[\\s\\S]") +
            "$",
          "iu",
        );
      };
      const fest = m.fest && bau(m.w);
      return {
        f: e => {
          const w = a.f(e);
          if (w === null) return null;
          const r = fest || (m.f(e) === null ? null : bau(m.f(e)));
          return r && r.test(text(w)) != x.nein;
        },
        typ: "Ja/Nein",
      };
    }
    funktion(x, S) {
      const n = GLEICH[x.name] || x.name;
      if (SAMMLER.includes(n)) {
        if (!S.sammeln)
          throw F(
            S.innen ? `${code(n)} in ${code(n)} geht nicht.` : `${code(n)} geht hier nicht.`,
            x.t,
            "Bedingungen für zusammengefasste Zeilen stehen hinter HAVING, nicht hinter WHERE.",
          );
        if (x.stern && n != "COUNT") throw F(`Bei ${code(n)} muss in der Klammer eine Spalte stehen.`, x.t);
        if (!x.stern && x.L.length != 1)
          throw F(`In der Klammer von ${code(n)} fehlt eine Spalte${n == "COUNT" ? " oder *" : ""}.`, x.t);
        const a = x.stern ? null : this.u(x.L[0], { ...S, sammeln: null, innen: true });
        if (a && (n == "SUM" || n == "AVG")) this.zahlen(a, n, x.t);
        const nr = S.sammeln.length;
        S.sammeln.push(Z => {
          if (!a) return Z.length;
          let W = Z.map(e => a.f(e)).filter(w => w !== null);
          if (x.verschieden) W = W.filter((w, i) => W.findIndex(v => vergleiche(v, w) == 0) == i);
          if (n == "COUNT") return W.length;
          if (!W.length) return null;
          if (n == "MIN" || n == "MAX")
            return W.reduce((p, w) =>
              vergleiche(w, p) < 0 == (n == "MIN") && vergleiche(w, p) != 0 ? w : p,
            );
          const s = W.reduce((p, w) => p + w, 0);
          return Math.round((n == "SUM" ? s : s / W.length) * 1e9) / 1e9;
        });
        return {
          f: e => e.S[nr],
          typ:
            n == "COUNT"
              ? "Ganze Zahl"
              : n == "AVG"
                ? a.typ == "Währung"
                  ? "Währung"
                  : "Kommazahl"
                : a.typ == "AutoWert"
                  ? "Ganze Zahl"
                  : a.typ,
        };
      }
      const f = FUNKTIONEN[n];
      if (!f) {
        const w = aehnlich(x.name, [...SAMMLER, ...Object.keys(FUNKTIONEN)]);
        throw F(`Die Funktion „${esc(x.t.w)}“ kenne ich nicht.${w ? ` Meintest du ${code(w)}?` : ""}`, x.t);
      }
      const L = x.L.map(y => this.u(y, S));
      if (L.length < f[2] || L.length > (f[3] ?? f[2]))
        throw F(`${code(n)} braucht ${f[2] == 1 ? "eine Angabe" : f[2] + " Angaben"} in der Klammer.`, x.t);
      if (["ABS", "ROUND"].includes(n)) this.zahlen(L[0], n, x.t);
      const tage = { YEAR: "Datum", MONTH: "Datum", DAY: "Datum", HOUR: "Uhrzeit", MINUTE: "Uhrzeit" }[n];
      if (tage && L[0].typ != tage) {
        const d = L[0].fest && tage == "Datum" && D.datum(L[0].w);
        if (!d) throw F(`In ${code(n)} gehört ${tage == "Datum" ? "ein Datum" : "eine Uhrzeit"}.`, x.t);
        L[0] = { f: () => d, typ: "Datum" };
      }
      const leerErlaubt = n == "COALESCE" || n == "CONCAT";
      return {
        f: e => {
          const W = L.map(l => l.f(e));
          return !leerErlaubt && W.some(w => w === null) ? null : f[1](...W);
        },
        typ: f[0] || L[0]?.typ,
      };
    }

    /* Bereitet SELECT vor und gibt { spalten, f: e => Zeilen } zurück */
    auswahl(P, aussen = null) {
      const Q = P.von.map(q => {
        if (q.plan) {
          const u = this.auswahl(q.plan, null);
          return {
            alias: q.alias,
            felder: u.spalten.map(s => ({ name: s.name, typ: s.typ })),
            zeilen: () => u.f({ r: [], aussen: null }),
          };
        }
        const t = this.tabelle(q.t);
        return { alias: q.alias, felder: t.felder, zeilen: () => t.zeilen };
      });
      Q.forEach((q, i) => {
        if (Q.some((p, j) => j < i && gleichName(p.alias, q.alias)))
          throw F(
            `„${esc(q.alias)}“ steht zweimal hinter <code>FROM</code>. Gib einem davon einen Kurznamen.`,
            P.von[i].t,
          );
      });
      // SELECT Ort HINWEISE: Das FROM wurde vergessen
      const ohne = !Q.length && P.felder.find(f => f.blank && this.bank.t(f.alias));
      if (ohne) throw F(`Vor „${esc(ohne.alias)}“ fehlt <code>FROM</code>.`, ohne.blank);
      const S = { Q, aussen };
      const wo = P.wo && this.bedingung(this.u(P.wo, S), P.wo, null);

      // Spalten hinter SELECT: * ausschreiben und fehlende Kommas bemerken
      const felder = P.felder.flatMap(f => {
        if (!f.stern) return [f];
        if (!Q.length) throw F("Es fehlt <code>FROM</code> mit dem Namen der Tabelle.", f.t);
        const T = Q.filter(q => !f.tab || gleichName(q.alias, f.tab));
        if (!T.length) throw F(`Die Tabelle „${esc(f.tab)}“ steht nicht hinter <code>FROM</code>.`, f.t);
        return T.flatMap(q =>
          q.felder.map(s => ({
            x: { k: "spalte", tab: q.alias, name: s.name, t: f.t },
            text: s.name,
            t: f.t,
          })),
        );
      });
      felder.forEach(f => {
        if (f.blank && Q.some(q => q.felder.some(s => gleichName(s.name, f.alias))))
          throw F(`Zwischen „${esc(f.text)}“ und „${esc(f.alias)}“ fehlt ein Komma.`, f.blank);
      });
      const hatSammler = x =>
        !!x &&
        typeof x == "object" &&
        ((x.k == "funktion" && SAMMLER.includes(GLEICH[x.name] || x.name)) ||
          [x.l, x.r, x.x, x.m, x.von, x.bis, x.sonst, ...(x.L || []), ...(x.W || []).flat()].some(
            hatSammler,
          ));
      const gruppiert = P.gruppe.length > 0 || felder.some(f => hatSammler(f.x)) || hatSammler(P.having);
      if (P.having && !gruppiert)
        throw F(
          "<code>HAVING</code> braucht <code>GROUP BY</code>. Für einzelne Zeilen nimmst du <code>WHERE</code>.",
          P.having.t,
        );
      const gruppe = P.gruppe.map(x => this.u(x, S));
      const sammeln = gruppiert ? [] : null;
      const SG = { Q, aussen, sammeln, gruppe: gruppiert ? gruppe : null };
      const aus = felder.map(f => ({
        ...this.u(f.x, SG),
        name: f.alias || (f.x.k == "spalte" ? this.feldName(f.x, Q) : f.text),
      }));
      const having = P.having && this.bedingung(this.u(P.having, SG), P.having, null);
      const ordnung = P.ordnung.map(o => {
        if (P.union || (o.x.k == "wert" && Number.isInteger(o.x.w))) {
          const n = o.x.k == "wert" ? o.x.w - 1 : aus.findIndex(a => gleichName(a.name, o.x.name || ""));
          if (!aus[n])
            throw F(
              "Danach kann ich nicht sortieren: Diese Spalte steht nicht hinter <code>SELECT</code>.",
              o.x.t,
            );
          return { n, ab: o.ab };
        }
        if (o.x.k == "wert")
          throw F("Nach <code>ORDER BY</code> kommt ein Spaltenname, ohne Hochkommas.", o.x.t);
        const n =
          o.x.k == "spalte" && !o.x.tab
            ? felder.findIndex(f => f.alias && gleichName(f.alias, o.x.name))
            : -1;
        return n >= 0 ? { n, ab: o.ab } : { ...this.u(o.x, SG), ab: o.ab };
      });
      const auf = P.von.map(
        (q, i) => q.auf && this.bedingung(this.u(q.auf, { Q: Q.slice(0, i + 1), aussen }), q.auf, null),
      );
      const zweite = P.union && this.auswahl(P.union, aussen);
      if (zweite && zweite.spalten.length != aus.length)
        throw F("Bei <code>UNION</code> müssen beide Teile gleich viele Spalten haben.", P.union);

      const einfach = Q.length == 1 && !gruppiert && !P.ohneDoppelte && !P.union;
      const f = e0 => {
        // Alle Kombinationen der Tabellen. Bei einer Tabelle sind das einfach ihre Zeilen
        let E = [{ r: [], aussen: e0 }];
        Q.forEach((q, i) => {
          const Z = q.zeilen();
          if (E.length * Z.length > 4e6)
            throw F(
              "Das wären Millionen von Kombinationen.",
              P.von[i].t,
              "Es fehlt die Bedingung, die beide Tabellen verbindet, zum Beispiel A.Nr = B.Nr",
            );
          const art = P.von[i].join;
          const treffer = new Set();
          const N = [];
          for (const e of E) {
            let da = false;
            for (let j = 0; j < Z.length; j++) {
              const n = { r: [...e.r, Z[j]], aussen: e0, nr: j };
              if (auf[i] && auf[i].f(n) !== true) continue;
              da = true;
              treffer.add(j);
              N.push(n);
            }
            if (!da && art == "LEFT") N.push({ r: [...e.r, null], aussen: e0 });
          }
          if (art == "RIGHT")
            Z.forEach((z, j) => treffer.has(j) || N.push({ r: [...Array(i).fill(null), z], aussen: e0 }));
          E = N;
        });
        if (wo) E = E.filter(e => wo.f(e) === true);
        if (gruppiert) {
          const G = new Map();
          if (!gruppe.length) G.set("", E);
          else
            for (const e of E) {
              const k = JSON.stringify(gruppe.map(g => (typeof g.f(e) == "string" ? klein(g.f(e)) : g.f(e))));
              G.has(k) ? G.get(k).push(e) : G.set(k, [e]);
            }
          E = [...G.values()].map(Z => ({
            r: Z[0]?.r || Q.map(() => null),
            aussen: e0,
            S: sammeln.map(s => s(Z)),
          }));
          if (having) E = E.filter(e => having.f(e) === true);
        }
        let R = E.map(e => ({ z: aus.map(a => a.f(e)), e }));
        if (zweite) {
          R.push(...zweite.f(e0).map(z => ({ z })));
        }
        if (P.ohneDoppelte || (zweite && !P.alle)) {
          const da = new Set();
          R = R.filter(({ z }) => {
            const k = JSON.stringify(z.map(w => (typeof w == "string" ? klein(w) : w)));
            return !da.has(k) && da.add(k);
          });
        }
        if (ordnung.length) {
          const W = R.map(r => ordnung.map(o => (o.n !== undefined ? r.z[o.n] : o.f(r.e))));
          const I = R.map((_, i) => i).sort((a, b) => {
            for (const [j, o] of ordnung.entries()) {
              const v = vergleiche(W[a][j], W[b][j]);
              if (v) return o.ab ? -v : v;
            }
            return a - b;
          });
          R = I.map(i => R[i]);
        }
        if (P.ab || P.limit !== undefined)
          R = R.slice(P.ab || 0, P.limit === undefined ? undefined : (P.ab || 0) + P.limit);
        f.herkunft = einfach ? R.map(r => r.e.nr) : null;
        return R.map(r => r.z);
      };
      return {
        spalten: aus.map(a => ({ name: a.name, typ: a.typ || "Text", feld: a.feld })),
        f,
        sortiert: ordnung.length > 0,
      };
    }
    feldName(x, Q) {
      for (const q of Q) {
        const f = q.felder.find(f => gleichName(f.name, x.name));
        if (f) return f.name;
      }
      return x.name;
    }

    fuehre(P) {
      const bank = this.bank;
      const fertig = (anzahl, satz, tabelle) => ({ art: "aenderung", anzahl, satz, tabelle });
      const menge = n => (n == 1 ? "1 Datensatz" : n + " Datensätze");
      if (P.art == "SELECT") {
        const A = this.auswahl(P);
        const zeilen = A.f(null);
        return {
          art: "auswahl",
          spalten: A.spalten,
          zeilen,
          herkunft: A.f.herkunft,
          sortiert: A.sortiert,
          tabelle: P.von.length == 1 ? P.von[0].name : "",
        };
      }
      if (P.art == "CREATE") {
        P.schluessel.forEach(s => {
          const f = P.felder.find(f => gleichName(f.name, s.wert));
          if (!f) throw F(`Das Feld „${esc(s.wert)}“ gibt es nicht.`, s);
          f.schluessel = true;
        });
        const E = P.felder.filter(f => f.schluessel);
        if (E.length > 1 && !P.schluessel.length)
          throw F("<code>PRIMARY KEY</code> darf nur bei einem Feld stehen.", E[1].t);
        try {
          bank.neueTabelle(
            P.t.wert,
            P.felder.map(({ t, ...f }) => f),
          );
        } catch (f) {
          throw f.a === undefined ? Object.assign(f, { a: P.t.a, e: P.t.e }) : f;
        }
        return fertig(0, `Die Tabelle ${esc(P.t.wert)} ist angelegt.`, P.t.wert);
      }
      const t = this.tabelle(P.t);
      // Meldet die Datenbank einen Fehler, wird die Stelle im Befehl markiert
      const mit = (ort, tu) => {
        try {
          return tu();
        } catch (f) {
          if (f instanceof Fehler && f.a === undefined) Object.assign(f, { a: ort.a, e: ort.e });
          throw f;
        }
      };
      if (P.art == "DROP") {
        bank.weg(t.name);
        return fertig(0, `Die Tabelle ${esc(t.name)} ist gelöscht.`, "");
      }
      if (P.art == "ALTER") {
        if (P.neu) {
          const { t: ort, ...f } = P.neu;
          const i = P.vor ? this.feld(t, P.vor) : P.hinter ? this.feld(t, P.hinter) + 1 : undefined;
          mit(ort, () => bank.neuesFeld(t, f, i));
          return fertig(0, `Das Feld „${esc(f.name)}“ ist dazugekommen.`, t.name);
        }
        if (P.weg) {
          bank.feldWeg(t, this.feld(t, P.weg));
          return fertig(0, `Das Feld „${esc(P.weg.wert)}“ ist weg.`, t.name);
        }
        if (P.heisst) {
          const alt = t.name;
          mit(P.heisst, () => bank.umbenennen(t, P.heisst.wert));
          return fertig(0, `${esc(alt)} heißt jetzt ${esc(t.name)}.`, t.name);
        }
        const i = this.feld(t, P.alt);
        if (P.zu) {
          mit(P.zu, () => bank.feldAendern(t, i, { name: P.zu.wert }));
          return fertig(0, `„${esc(P.alt.wert)}“ heißt jetzt „${esc(P.zu.wert)}“.`, t.name);
        }
        const { t: ort, name, ...f } = P.typ;
        mit(ort, () => bank.feldAendern(t, i, f));
        return fertig(0, `„${esc(name)}“ ist jetzt vom Typ ${f.typ}.`, t.name);
      }
      if (P.art == "INSERT") {
        const S = P.spalten ? P.spalten.map(s => this.feld(t, s)) : t.felder.map((_, i) => i);
        P.spalten?.forEach((s, i) => {
          if (S.indexOf(S[i]) != i) throw F(`„${esc(s.wert)}“ steht zweimal in der Liste.`, s);
        });
        const probe = bank.kopie();
        const dort = probe.t(t.name);
        let n = 0;
        const nimm = (W, ort, L) => {
          const z = t.felder.map(() => undefined);
          S.forEach((s, j) => (z[s] = W[j]));
          try {
            probe.einfuegen(dort, z);
          } catch (f) {
            const j = L && f.feld !== undefined ? S.indexOf(f.feld) : -1;
            throw Object.assign(f, j >= 0 ? { a: L[j].t.a, e: L[j].t.e } : { a: ort.a, e: ort.e });
          }
          n++;
        };
        if (P.plan) {
          const A = this.auswahl(P.plan);
          if (A.spalten.length != S.length)
            throw F(`Die Abfrage liefert ${A.spalten.length} Spalten, gebraucht werden ${S.length}.`, P.t);
          A.f(null).forEach(z => nimm(z, P.t));
        } else
          P.W.forEach(({ L, t: ort }) => {
            if (L.length != S.length)
              throw F(
                P.spalten
                  ? `Du nennst ${S.length == 1 ? "eine Spalte" : S.length + " Spalten"}, gibst aber ${L.length == 1 ? "einen Wert" : L.length + " Werte"} an.`
                  : `${esc(t.name)} hat ${S.length} Spalten, hier ${L.length == 1 ? "steht aber nur ein Wert" : `stehen aber ${L.length} Werte`}.`,
                ort,
                P.spalten ? "" : "Nenn die Spalten in Klammern vor VALUES, dann musst du nicht alle füllen.",
              );
            const W = L.map((x, j) => {
              const f = t.felder[S[j]];
              const w = this.wert(x, { Q: [] }, { typ: f.typ }, { name: f.name });
              const v = w.f({ r: [] });
              if (v !== null && f.typ == "Text" && typeof v == "number")
                throw F(
                  `„${esc(f.name)}“ ist ein Text-Feld. Der Wert braucht Hochkommas: ${code("'" + x.t.w + "'")}`,
                  x.t,
                );
              return mit(x.t, () => D.lies(f, v));
            });
            nimm(W, ort, L);
          });
        Object.assign(t, { zeilen: dort.zeilen, naechste: dort.naechste });
        return fertig(n, `${menge(n)} eingefügt.`, t.name);
      }
      const S = { Q: [{ alias: P.t.wert, felder: t.felder, zeilen: () => t.zeilen }], aussen: null };
      const wo = P.wo && this.bedingung(this.u(P.wo, S), P.wo, null);
      const betroffen = t.zeilen.map(z => !wo || wo.f({ r: [z] }) === true);
      const n = betroffen.filter(Boolean).length;
      if (!wo && n > 1)
        this.hinweis(
          `Ohne <code>WHERE</code> gilt der Befehl für <b>alle</b> ${n} Datensätze. War das Absicht?`,
        );
      if (P.art == "DELETE") {
        t.zeilen = t.zeilen.filter((_, i) => !betroffen[i]);
        return fertig(
          n,
          n ? `${menge(n)} gelöscht.` : "Kein Datensatz passt zur Bedingung. Nichts gelöscht.",
          t.name,
        );
      }
      const A = P.S.map(({ sp, x }) => {
        const i = this.feld(t, sp);
        if (t.felder[i].typ == "AutoWert")
          throw F(`„${esc(sp.wert)}“ ist ein AutoWert und lässt sich nicht ändern.`, sp);
        const f = t.felder[i];
        const w = this.passend(
          { typ: f.typ },
          this.wert(x, S, { typ: f.typ }, { name: f.name }),
          { name: f.name },
          x,
        );
        return { i, w, x, sp };
      });
      const probe = bank.kopie();
      const dort = probe.t(t.name);
      t.zeilen.forEach((z, j) => {
        if (!betroffen[j]) return;
        const neu = [...z];
        A.forEach(a => (neu[a.i] = mit(a.sp, () => D.lies(t.felder[a.i], a.w.f({ r: [z] })))));
        dort.zeilen[j] = neu;
      });
      dort.zeilen.forEach((z, j) => betroffen[j] && mit(A[0].sp, () => probe.pruefeZeile(dort, z, j)));
      t.zeilen = dort.zeilen;
      return fertig(
        n,
        n ? `${menge(n)} geändert.` : "Kein Datensatz passt zur Bedingung. Nichts geändert.",
        t.name,
      );
    }
  }

  D.stuecke = stuecke;
  D.SQLWORTE = WORTE;
  // Text wird zum Plan. Statt des Textes geht überall auch ein fertiger Plan, das braucht die Korrekturhilfe
  D.plan = t => (typeof t == "string" ? new Leser(t).alle() : D.kopie(t));
  // Führt alle Befehle aus. Geht einer schief, bleibt die Datenbank, wie sie vorher war
  D.sql = (bank, t) => {
    const B = D.plan(t);
    const nurFragen = B.every(b => b.art == "SELECT");
    const alt = nurFragen ? null : bank.json();
    const L = new Lauf(bank);
    try {
      let e;
      const alle = [];
      for (const b of B) alle.push((e = L.fuehre(b)));
      if (!nurFragen) bank.fassung++;
      return { ...e, alle, hinweise: L.hinweise };
    } catch (f) {
      if (alt) bank.setze(alt);
      throw f;
    }
  };
})(typeof module != "undefined" && typeof DATEN == "undefined" ? require("./kern.js") : DATEN);

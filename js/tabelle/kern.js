/* Rechnen wie Excel, Teil 1: Formeln lesen, ausrechnen, kopieren und Zahlen formatieren.
   Wird in den Modulen 2.2.1 und 2.2.2 gebraucht: für den Excel-Check, die Übungstabellen und die Spiele.

   TABELLE.lies("=WENN(B2>5;\"ja\";\"nein\")")          Formel so, wie man sie im deutschen Excel tippt
   TABELLE.lies('IF(B2>5,"ja","nein")', true)         Formel so, wie sie in einer .xlsx-Datei steht
   Beides ergibt denselben Baum. Knoten: { n: "zahl" | "text" | "wahr" | "fehler", w }, { n: "ref", blatt, s, z, sa, za },
   { n: "bereich", blatt, a, b }, { n: "fn", w: "WENN", A: [...] }, { n: "op", o, a, b }, { n: "vz", o, a }, { n: "pz", a },
   { n: "kl", a }, { n: "leer" }, { n: "name", w }. s und z zählen ab 1, sa und za sind true, wenn ein $ davorsteht.

   new TABELLE.Werk({ Blattname: { "B2": 7, "B3": "ja", "B4": "=B2*2" } })   kleine Arbeitsmappe zum Rechnen
     werk.wert(Blatt, "B4")       rechnet die Zelle aus, Fehler kommen als TABELLE.Fehler zurück
     werk.rechne(Baum, Blatt)     rechnet eine Formel aus, die in keiner Zelle steht
     werk.setze(Blatt, "B2", 9)   ändert eine Zelle
     werk.heute                   Datum für HEUTE() und JETZT(), als Excel-Zahl
   TABELLE.schieb(Baum, ds, dz)   Formel kopieren: Alles ohne $ wandert mit
   TABELLE.muster(Baum, s, z)     gleiche Muster = gleiche Formel, nur kopiert
   TABELLE.deutsch(Baum)          Baum als deutscher Formeltext
   TABELLE.zeig(Wert, Code)       Zahlenformat anwenden: zeig(2.5, '0,00 "mg"') → { t: "2,50 mg" }. Mit true als drittem
                                  Wert ist der Code so geschrieben, wie er in der Datei steht (0.00, dd.mm.yyyy).
   TABELLE.eingabe("12,5 %")      was Excel aus einer Eingabe macht: { w, code } */
const TABELLE = (() => {
  class Fehler extends Error {
    constructor(code, t) {
      super(t || code);
      this.code = code;
    }
  }

  /* ---------- Adressen ---------- */
  const spalte = t => [...t.toUpperCase()].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0);
  const buch = n => {
    let s = "";
    while (n > 0) {
      s = String.fromCharCode(65 + ((n - 1) % 26)) + s;
      n = ((n - 1) / 26) | 0;
    }
    return s;
  };
  const ort = a => {
    const m = /^\$?([A-Za-z]{1,3})\$?(\d+)$/.exec(a);
    return m && { s: spalte(m[1]), z: +m[2] };
  };
  const name = (s, z) => buch(s) + z;
  // "B2:C4" oder "B2;D4:D5" wird zur Liste aller Zellen
  const zellen = b =>
    b.split(/[;, ]+/).flatMap(t => {
      const [a, e = a] = t.split(":").map(ort);
      const L = [];
      for (let z = Math.min(a.z, e.z); z <= Math.max(a.z, e.z); z++)
        for (let s = Math.min(a.s, e.s); s <= Math.max(a.s, e.s); s++) L.push(name(s, z));
      return L;
    });

  /* ---------- Namen der Funktionen ---------- */
  // In der Datei stehen die englischen Namen
  // prettier-ignore
  const ENGL = { SUM: "SUMME", AVERAGE: "MITTELWERT", MIN: "MIN", MAX: "MAX", COUNT: "ANZAHL", COUNTA: "ANZAHL2",
    COUNTBLANK: "ANZAHLLEEREZELLEN", COUNTIF: "ZÄHLENWENN", SUMIF: "SUMMEWENN", AVERAGEIF: "MITTELWERTWENN",
    COUNTIFS: "ZÄHLENWENNS", SUMIFS: "SUMMEWENNS", AVERAGEIFS: "MITTELWERTWENNS", ROUND: "RUNDEN", ROUNDUP: "AUFRUNDEN",
    ROUNDDOWN: "ABRUNDEN", CEILING: "OBERGRENZE", FLOOR: "UNTERGRENZE", INT: "GANZZAHL", TRUNC: "KÜRZEN", MOD: "REST", ABS: "ABS", SQRT: "WURZEL", POWER: "POTENZ",
    PI: "PI", PRODUCT: "PRODUKT", QUOTIENT: "QUOTIENT", SIGN: "VORZEICHEN", IF: "WENN", IFS: "WENNS", SWITCH: "ERSTERWERT",
    AND: "UND", OR: "ODER", NOT: "NICHT", XOR: "XODER", IFERROR: "WENNFEHLER", IFNA: "WENNNV", ISNUMBER: "ISTZAHL",
    ISTEXT: "ISTTEXT", ISBLANK: "ISTLEER", ISERROR: "ISTFEHLER", ISNA: "ISTNV", ISEVEN: "ISTGERADE", ISODD: "ISTUNGERADE",
    VLOOKUP: "SVERWEIS", HLOOKUP: "WVERWEIS", XLOOKUP: "XVERWEIS", INDEX: "INDEX", MATCH: "VERGLEICH", CHOOSE: "WAHL",
    TODAY: "HEUTE", NOW: "JETZT", DATE: "DATUM", TIME: "ZEIT", DAY: "TAG", MONTH: "MONAT", YEAR: "JAHR", HOUR: "STUNDE",
    MINUTE: "MINUTE", SECOND: "SEKUNDE", WEEKDAY: "WOCHENTAG", WEEKNUM: "KALENDERWOCHE", ISOWEEKNUM: "ISOKALENDERWOCHE",
    DAYS: "TAGE", DATEDIF: "DATEDIF", EDATE: "EDATUM", EOMONTH: "MONATSENDE", YEARFRAC: "BRTEILJAHRE",
    RANK: "RANG", "RANK.EQ": "RANG.GLEICH", LARGE: "KGRÖSSTE", SMALL: "KKLEINSTE", MEDIAN: "MEDIAN", MODE: "MODALWERT",
    "MODE.SNGL": "MODUS.EINF", SUBTOTAL: "TEILERGEBNIS", CONCATENATE: "VERKETTEN", CONCAT: "TEXTKETTE",
    TEXTJOIN: "TEXTVERKETTEN", LEFT: "LINKS", RIGHT: "RECHTS", MID: "TEIL", LEN: "LÄNGE", UPPER: "GROSS", LOWER: "KLEIN",
    PROPER: "GROSS2", TRIM: "GLÄTTEN", TEXT: "TEXT", VALUE: "WERT", FIND: "FINDEN", SEARCH: "SUCHEN",
    SUBSTITUTE: "WECHSELN", REPLACE: "ERSETZEN", REPT: "WIEDERHOLEN", CHAR: "ZEICHEN", CODE: "CODE", RAND: "ZUFALLSZAHL",
    RANDBETWEEN: "ZUFALLSBEREICH", PMT: "RMZ", FV: "ZW", PV: "BW", NPER: "ZZR", SUMPRODUCT: "SUMMENPRODUKT", ROW: "ZEILE",
    COLUMN: "SPALTE", ROWS: "ZEILEN", COLUMNS: "SPALTEN", N: "N", DEC2BIN: "DEZINBIN", BIN2DEC: "BININDEZ",
    MAXIFS: "MAXWENNS", MINIFS: "MINWENNS", AVERAGEA: "MITTELWERTA" };
  // So tippt man es manchmal ohne Umlaute
  // prettier-ignore
  const AUCH = { ZAEHLENWENN: "ZÄHLENWENN", ZAEHLENWENNS: "ZÄHLENWENNS", LAENGE: "LÄNGE", KGROESSTE: "KGRÖSSTE", "KGRÖßTE": "KGRÖSSTE", KUERZEN: "KÜRZEN", GLAETTEN: "GLÄTTEN" };

  /* ---------- Formel in Stücke zerlegen ---------- */
  const DE = (v, n = 10) => String(+(+v).toFixed(n)).replace(".", ",");
  const WORT = "A-Za-zÄÖÜäöüß_";
  const BLATT = `(?:('(?:[^']|'')+'|[${WORT}][\\w.ÄÖÜäöüß]*)!)?`;
  const ZELLE = "(\\$?)([A-Za-z]{1,3})(\\$?)(\\d{1,7})";
  const REF = new RegExp(`^${BLATT}${ZELLE}(?::${ZELLE})?(?![\\wÄÖÜäöüß(.!])`);
  const SPALTEN = new RegExp(`^${BLATT}(\\$?)([A-Za-z]{1,3}):(\\$?)([A-Za-z]{1,3})(?![\\wÄÖÜäöüß(.!])`);
  const NAME = new RegExp(`^(?:_xlfn\\.)?(?:_xlws\\.)?([${WORT}][\\w.ÄÖÜäöüß]*)`);

  function zerlege(f, datei) {
    const T = [];
    let r = f;
    let m;
    const E = t => {
      throw new Fehler("?", t);
    };
    while ((r = r.replace(/^\s+/, ""))) {
      if ((m = /^"((?:[^"]|"")*)"/.exec(r))) {
        T.push({ a: "text", w: m[1].replace(/""/g, '"') });
      } else if (r[0] == '"') {
        E("Hier fehlt ein Anführungszeichen.");
      } else if ((m = REF.exec(r)) && spalte(m[3]) <= 16384) {
        const p = (d, s, e, z) => ({ s: spalte(s), z: +z, sa: !!d, za: !!e });
        const blatt = m[1]?.replace(/^'|'$/g, "").replace(/''/g, "'");
        const a = p(m[2], m[3], m[4], m[5]);
        T.push(
          m[9] ? { a: "bereich", blatt, von: a, bis: p(m[6], m[7], m[8], m[9]) } : { a: "ref", blatt, ...a },
        );
      } else if ((m = SPALTEN.exec(r))) {
        const blatt = m[1]?.replace(/^'|'$/g, "").replace(/''/g, "'");
        T.push({
          a: "bereich",
          blatt,
          ganz: true,
          von: { s: spalte(m[3]), z: 1, sa: !!m[2], za: true },
          bis: { s: spalte(m[5]), z: 400, sa: !!m[4], za: true },
        });
      } else if ((m = datei ? /^(?:\d+\.?\d*|\.\d+)(?:E[+-]?\d+)?/i.exec(r) : /^\d+(?:,\d+)?/.exec(r))) {
        if (!datei && /^\.\d/.test(r.slice(m[0].length)))
          E("Kommazahlen schreibt man in Excel mit Komma, nicht mit Punkt.");
        T.push({ a: "zahl", w: +m[0].replace(",", ".") });
      } else if ((m = /^#(DIV\/0!|NAME\?|WERT!|VALUE!|BEZUG!|REF!|NV|N\/A|ZAHL!|NUM!|NULL!)/i.exec(r))) {
        const D = { "VALUE!": "WERT!", "REF!": "BEZUG!", "N/A": "NV", "NUM!": "ZAHL!" };
        T.push({ a: "fehler", w: "#" + (D[m[1].toUpperCase()] || m[1].toUpperCase()) });
      } else if (
        (m = (
          datei ? /^(TRUE|FALSE)(?:\(\s*\))?(?![\w(.])/i : /^(WAHR|FALSCH)(?:\(\s*\))?(?![\wÄÖÜäöüß(.])/i
        ).exec(r))
      ) {
        T.push({ a: "wahr", w: /^(wahr|true)$/i.test(m[1]) });
      } else if ((m = NAME.exec(r))) {
        const auf = /^\s*\(/.exec(r.slice(m[0].length));
        if (auf) {
          let w = m[1].toUpperCase();
          if (datei) w = ENGL[w] || w;
          else w = AUCH[w] || w;
          T.push({ a: "fn", w });
          r = r.slice(m[0].length + auf[0].length);
          continue;
        }
        if (datei) T.push({ a: "name", w: m[1] });
        else
          throw new Fehler(
            "#NAME?",
            `„${m[1]}“ kennt Excel nicht. Texte brauchen Anführungszeichen, Funktionen eine Klammer.`,
          );
      } else if (!datei && (m = /^(=>|=<)/.exec(r))) {
        E(`Schreib ${m[0] == "=>" ? "&gt;=" : "&lt;="}, das Gleichheitszeichen kommt hinten.`);
      } else if ((m = /^(<>|<=|>=|[-+*/^&=<>(){}%])/.exec(r))) {
        T.push({ a: "op", w: m[0] });
      } else if (r[0] == (datei ? "," : ";")) {
        m = [r[0]];
        T.push({ a: "op", w: ";" });
      } else if (!datei && r[0] == ",") {
        E("Die Teile einer Funktion trennt man in Excel mit Strichpunkt: ;");
      } else if (!datei && /^[×·]/.test(r)) {
        E("Malnehmen schreibt man in Excel mit dem Stern: *");
      } else if (!datei && r[0] == ":") {
        E("Teilen schreibt man in Excel mit dem Schrägstrich: /");
      } else {
        E(`Das Zeichen ${r[0]} passt hier nicht.`);
      }
      r = r.slice(m[0].length);
    }
    return T;
  }

  /* ---------- Aus den Stücken einen Baum bauen ---------- */
  function lies(f, datei = false) {
    f = String(f).trim();
    if (!datei) {
      f = f.replace(/[„“”]/g, '"').replace(/[−–]/g, "-");
      if (f[0] != "=") throw new Fehler("?", "Eine Formel beginnt immer mit einem Gleichheitszeichen.");
    }
    if (f[0] == "=") f = f.slice(1);
    const T = zerlege(f, datei);
    if (!T.length) throw new Fehler("?", "Nach dem Gleichheitszeichen fehlt noch etwas.");
    let i = 0;
    const op = (...w) => T[i]?.a == "op" && w.includes(T[i].w) && T[i++].w;
    const E = t => {
      throw new Fehler("?", t);
    };
    const bin =
      (tief, ...w) =>
      () => {
        let a = tief();
        let o;
        while ((o = op(...w))) a = { n: "op", o, a, b: tief() };
        return a;
      };
    const atom = () => {
      const t = T[i++];
      if (!t) E("Am Ende fehlt noch etwas.");
      if (t.a == "op") {
        if (t.w == "(") {
          const e = aus();
          if (!op(")")) E("Eine Klammer ist nicht geschlossen.");
          return { n: "kl", a: e };
        }
        if (t.w == "-" || t.w == "+") return { n: "vz", o: t.w, a: hochvz() };
        E(`Vor ${t.w.replace("<", "&lt;")} oder danach fehlt etwas.`);
      }
      if (t.a == "fn") {
        if (!FN[t.w] && !datei)
          throw new Fehler(
            "#NAME?",
            ENGL[t.w]
              ? `Im deutschen Excel heißt die Funktion ${ENGL[t.w]}.`
              : `Die Funktion ${t.w} gibt es nicht. Hast du dich vertippt?`,
          );
        const A = [];
        if (!op(")")) {
          do A.push(T[i]?.a == "op" && (T[i].w == ";" || T[i].w == ")") ? { n: "leer" } : aus());
          while (op(";"));
          if (!op(")")) E(`Die Klammer von ${t.w} ist nicht geschlossen.`);
        }
        return { n: "fn", w: t.w, A };
      }
      if (t.a == "ref") return { n: "ref", blatt: t.blatt, s: t.s, z: t.z, sa: t.sa, za: t.za };
      if (t.a == "bereich")
        return { n: "bereich", blatt: t.blatt, a: t.von, b: t.bis, ...(t.ganz && { ganz: true }) };
      return { n: t.a, w: t.w };
    };
    const nach = () => {
      let a = atom();
      while (op("%")) a = { n: "pz", a };
      return a;
    };
    const hoch = bin(nach, "^");
    const hochvz = nach; // In Excel bindet das Vorzeichen stärker als die Potenz
    const mal = bin(hoch, "*", "/");
    const plus = bin(mal, "+", "-");
    const und = bin(plus, "&");
    const aus = bin(und, "=", "<>", "<", "<=", ">", ">=");
    const e = aus();
    if (i < T.length)
      E(
        T[i].w == ")"
          ? "Hier ist eine schließende Klammer zu viel."
          : T[i].w == ";"
            ? "Der Strichpunkt gehört nur in die Klammer einer Funktion."
            : "Zwischen zwei Teilen fehlt ein Rechenzeichen.",
      );
    return e;
  }

  /* ---------- Mit dem Baum arbeiten ---------- */
  // f bekommt jeden Knoten und gibt einen neuen zurück oder undefined, dann geht es mit den Teilen weiter
  const geh = (e, f) => {
    const neu = f(e);
    if (neu !== undefined) return neu;
    switch (e.n) {
      case "fn":
        return { ...e, A: e.A.map(a => geh(a, f)) };
      case "op":
        return { ...e, a: geh(e.a, f), b: geh(e.b, f) };
      case "vz":
      case "pz":
      case "kl":
        return { ...e, a: geh(e.a, f) };
    }
    return e;
  };
  // Alle Knoten der Reihe nach
  const alle = e => {
    const L = [];
    geh(e, k => void L.push(k));
    return L;
  };
  const schieb = (e, ds, dz) => {
    if (!ds && !dz) return e;
    const p = x => {
      const s = x.sa ? x.s : x.s + ds;
      const z = x.za ? x.z : x.z + dz;
      return { ...x, s, z };
    };
    const raus = x => x.s < 1 || x.z < 1;
    return geh(e, k => {
      if (k.n == "ref") {
        const q = p(k);
        return raus(q) ? { n: "fehler", w: "#BEZUG!" } : q;
      }
      if (k.n == "bereich") {
        const a = p(k.a);
        const b = p(k.b);
        return raus(a) || raus(b) ? { n: "fehler", w: "#BEZUG!" } : { ...k, a, b };
      }
    });
  };
  const muster = (e, s, z) => {
    const p = x => `${x.sa ? "S" + x.s : "s" + (x.s - s)}${x.za ? "Z" + x.z : "z" + (x.z - z)}`;
    return deutsch(e, k =>
      k.n == "ref"
        ? (k.blatt ? k.blatt + "!" : "") + p(k)
        : (k.blatt ? k.blatt + "!" : "") + p(k.a) + ":" + p(k.b),
    );
  };
  const blattname = b =>
    (!b ? "" : /^[A-Za-zÄÖÜäöüß_][\wÄÖÜäöüß]*$/.test(b) && !ort(b) ? b : `'${b.replace(/'/g, "''")}'`) + "!";
  const adresse = x => (x.sa ? "$" : "") + buch(x.s) + (x.za ? "$" : "") + x.z;
  const deutsch = (e, bezug) => {
    const D = x => deutsch(x, bezug);
    switch (e.n) {
      case "zahl":
        return DE(e.w, 12);
      case "text":
        return `"${e.w.replace(/"/g, '""')}"`;
      case "wahr":
        return e.w ? "WAHR" : "FALSCH";
      case "fehler":
      case "name":
        return e.w;
      case "leer":
        return "";
      case "kl":
        return `(${D(e.a)})`;
      case "vz":
        return e.o + D(e.a);
      case "pz":
        return D(e.a) + "%";
      case "op":
        return D(e.a) + e.o + D(e.b);
      case "fn":
        return `${e.w}(${e.A.map(D).join(";")})`;
      case "ref":
        return bezug ? bezug(e) : (e.blatt ? blattname(e.blatt) : "") + adresse(e);
      case "bereich":
        return bezug
          ? bezug(e)
          : (e.blatt ? blattname(e.blatt) : "") +
              (e.ganz
                ? `${e.a.sa ? "$" : ""}${buch(e.a.s)}:${e.b.sa ? "$" : ""}${buch(e.b.s)}`
                : `${adresse(e.a)}:${adresse(e.b)}`);
    }
  };

  /* ---------- Ausrechnen: Werte ---------- */
  const F = (c, t) => {
    throw new Fehler(c, t);
  };
  const rund15 = v => (Number.isFinite(v) && v ? +v.toPrecision(15) : v);
  const textzahl = t => {
    const e = eingabe(String(t));
    return typeof e.w == "number" ? e.w : null;
  };
  const zahl = v => {
    if (v == null) return 0;
    if (typeof v == "boolean") return +v;
    if (typeof v == "number") return v;
    if (Array.isArray(v)) F("#WERT!", "Hier passt kein ganzer Bereich, sondern nur eine einzelne Zelle.");
    const z = textzahl(v);
    if (z == null) F("#WERT!", "Mit Text kann Excel nicht rechnen.");
    return z;
  };
  const text = v =>
    v == null
      ? ""
      : typeof v == "number"
        ? DE(rund15(v), 12)
        : typeof v == "boolean"
          ? v
            ? "WAHR"
            : "FALSCH"
          : String(v);
  const wahr = v => {
    if (v == null) return false;
    if (typeof v == "boolean") return v;
    if (typeof v == "number") return v != 0;
    if (/^wahr$/i.test(v)) return true;
    if (/^falsch$/i.test(v)) return false;
    F("#WERT!", "Hier muss eine Bedingung stehen, zum Beispiel B2&gt;10.");
  };
  const eins = v => {
    if (!Array.isArray(v)) return v;
    if (v.length == 1 && v[0].length == 1) return v[0][0];
    F("#WERT!", "Hier passt kein ganzer Bereich, sondern nur eine einzelne Zelle.");
  };
  const fehlerfrei = v => {
    if (v instanceof Fehler) throw v;
    return v;
  };
  // Alle Werte aus Zahlen, Texten und Bereichen hintereinander
  const flach = A => A.flatMap(a => (Array.isArray(a) ? a.flat() : [a])).map(fehlerfrei);
  // Zahlen in Bereichen zählen, Text und leere Zellen nicht. Direkt angegebene Werte werden umgewandelt
  const zahlen = A =>
    A.flatMap(a =>
      Array.isArray(a)
        ? a
            .flat()
            .map(fehlerfrei)
            .filter(v => typeof v == "number")
        : a == null
          ? []
          : [zahl(a)],
    );
  const KLASSE = v => (typeof v == "number" ? 0 : typeof v == "string" ? 1 : 2);
  const vgl = (a, b) => {
    if (a == null) a = typeof b == "string" ? "" : typeof b == "boolean" ? false : 0;
    if (b == null) b = typeof a == "string" ? "" : typeof a == "boolean" ? false : 0;
    const k = KLASSE(a) - KLASSE(b);
    if (k) return k;
    if (typeof a == "string") return a.localeCompare(b, "de", { sensitivity: "accent" });
    const d = a - b;
    return Math.abs(d) <= 1e-13 * Math.max(Math.abs(a), Math.abs(b)) ? 0 : d;
  };
  const VGL = {
    "=": c => c == 0,
    "<>": c => c != 0,
    "<": c => c < 0,
    ">": c => c > 0,
    "<=": c => c <= 0,
    ">=": c => c >= 0,
  };
  // Suchkriterien wie "ja", ">10", "<>Zelle" oder "S*"
  const platzhalter = t =>
    new RegExp(
      "^" +
        t
          .replace(/[.+^${}()|[\]\\]/g, "\\$&")
          .replace(/~([*?])/g, (_, c) => (c == "*" ? "\\x2a" : "\\x3f"))
          .replace(/\*/g, "[\\s\\S]*")
          .replace(/\?/g, "[\\s\\S]") +
        "$",
      "i",
    );
  const krit = k => {
    k = eins(k);
    if (k == null) return v => v === 0;
    if (typeof k != "string") return v => typeof v == typeof k && vgl(v, k) == 0;
    const m = /^(<>|<=|>=|<|>|=)?([\s\S]*)$/.exec(k);
    const o = m[1] || "=";
    const z = m[2] === "" ? null : textzahl(m[2]);
    if (z != null) return v => (typeof v == "number" ? VGL[o](vgl(v, z)) : o == "<>");
    if (/^(wahr|falsch)$/i.test(m[2])) return v => VGL[o](+(v === /^wahr$/i.test(m[2]))) != (o == "=");
    if (m[2] === "")
      return v => (o == "<>" ? v != null && v !== "" : o == "=" ? v == null || v === "" : false);
    const r = platzhalter(m[2]);
    if (o == "=") return v => typeof v == "string" && r.test(v);
    if (o == "<>") return v => !(typeof v == "string" && r.test(v));
    return v => typeof v == "string" && VGL[o](vgl(v, m[2]));
  };
  const rund = (v, n, f) => {
    const p = 10 ** n;
    return (Math.sign(v) * f(+(Math.abs(v) * p).toPrecision(14))) / p;
  };

  /* ---------- Datum: Excel zählt Tage seit dem 31.12.1899 ---------- */
  const TAG = 864e5;
  const NULL = Date.UTC(1899, 11, 30);
  const datum = (j, m, t) => Math.round((Date.UTC(j, m - 1, t) - NULL) / TAG);
  const teile = v => {
    const s = Math.round((v - Math.floor(v)) * 86400);
    const d = new Date(NULL + (Math.floor(v) + (s == 86400 ? 1 : 0)) * TAG);
    const u = s % 86400;
    return {
      j: d.getUTCFullYear(),
      m: d.getUTCMonth() + 1,
      t: d.getUTCDate(),
      w: d.getUTCDay(),
      h: Math.floor(u / 3600),
      min: Math.floor((u % 3600) / 60),
      s: u % 60,
    };
  };
  const plusmonate = (v, n) => {
    const d = teile(v);
    const ziel = new Date(Date.UTC(d.j, d.m - 1 + n, 1));
    const letzter = new Date(Date.UTC(ziel.getUTCFullYear(), ziel.getUTCMonth() + 1, 0)).getUTCDate();
    return datum(ziel.getUTCFullYear(), ziel.getUTCMonth() + 1, Math.min(d.t, letzter));
  };
  const isowoche = v => {
    const d = teile(v);
    const do_ = Math.floor(v) + 4 - (d.w || 7); // Donnerstag derselben Woche
    return Math.floor((do_ - datum(teile(do_).j, 1, 1)) / 7) + 1;
  };

  /* ---------- Die Funktionen ---------- */
  const viele =
    (w, von, bis = von) =>
    A => {
      if (A.length < von || A.length > bis)
        F(
          "?",
          `${w} braucht ${von == bis ? (von == 1 ? "einen Teil" : von + " Teile") : `${von} bis ${bis} Teile`}${bis > 1 ? ", getrennt mit Strichpunkt" : ""}.`,
        );
    };
  const mitte = Z => {
    if (!Z.length) F("#DIV/0!", "In diesem Bereich stehen keine Zahlen.");
    return Z.reduce((a, b) => a + b, 0) / Z.length;
  };
  const summe = Z => rund15(Z.reduce((a, b) => a + b, 0));
  // Mehrere Bedingungen: [Bereich, Kriterium, Bereich, Kriterium …] → Stellen, an denen alle stimmen
  const treffer = P => {
    const L = [];
    for (let i = 0; i < P.length; i += 2) L.push([P[i].flat(), krit(P[i + 1])]);
    return L[0][0].map((_, i) => L.every(([B, k]) => k(B[i])));
  };
  const bereich = (a, w) =>
    Array.isArray(a) ? a : F("?", `${w} braucht hier einen Bereich, zum Beispiel B2:B9.`);
  const suche = (k, B, zeilen, nr, grob) => {
    const L = zeilen ? B : B[0].map((_, i) => B.map(z => z[i]));
    if (nr < 1) F("#WERT!", "Der Spaltenindex beginnt bei 1.");
    if (nr > L[0].length) F("#BEZUG!", "So viele Spalten hat der Bereich nicht.");
    let r;
    if (grob) {
      for (const z of L) {
        if (z[0] == null || KLASSE(z[0]) != KLASSE(k ?? 0)) continue;
        if (vgl(z[0], k) <= 0) r = z;
        else break;
      }
    } else {
      const p = typeof k == "string" && /[*?]/.test(k) ? platzhalter(k) : null;
      r = L.find(z => (p ? typeof z[0] == "string" && p.test(z[0]) : z[0] != null && vgl(z[0], k) == 0));
    }
    if (!r) F("#NV", "Der gesuchte Wert steht nicht in der ersten Spalte des Bereichs.");
    return r[nr - 1];
  };
  const rate = (z, n, bw, zw = 0, f = 0) =>
    z ? -(zw + bw * (1 + z) ** n) / (((1 + z * f) * ((1 + z) ** n - 1)) / z) : -(bw + zw) / n;
  const endwert = (z, n, r, bw = 0, f = 0) =>
    z ? -(bw * (1 + z) ** n + (r * (1 + z * f) * ((1 + z) ** n - 1)) / z) : -(bw + r * n);

  const FN = {
    SUMME: A => summe(zahlen(A)),
    MITTELWERT: A => mitte(zahlen(A)),
    MIN: A => (zahlen(A).length ? Math.min(...zahlen(A)) : 0),
    MAX: A => (zahlen(A).length ? Math.max(...zahlen(A)) : 0),
    ANZAHL: A => A.flatMap(a => (Array.isArray(a) ? a.flat() : [a])).filter(v => typeof v == "number").length,
    ANZAHL2: A => A.flatMap(a => (Array.isArray(a) ? a.flat() : [a])).filter(v => v != null).length,
    ANZAHLLEEREZELLEN: A =>
      A.flatMap(a => (Array.isArray(a) ? a.flat() : [a])).filter(v => v == null || v === "").length,
    ZÄHLENWENN: A => {
      viele("ZÄHLENWENN", 2)(A);
      return bereich(A[0], "ZÄHLENWENN").flat().filter(krit(A[1])).length;
    },
    SUMMEWENN: A => {
      viele("SUMMEWENN", 2, 3)(A);
      const k = krit(A[1]);
      const S = (A[2] || A[0]).flat();
      return summe(
        bereich(A[0], "SUMMEWENN")
          .flat()
          .map((v, i) => (k(v) && typeof S[i] == "number" ? S[i] : 0)),
      );
    },
    MITTELWERTWENN: A => {
      viele("MITTELWERTWENN", 2, 3)(A);
      const k = krit(A[1]);
      const S = (A[2] || A[0]).flat();
      return mitte(
        bereich(A[0], "MITTELWERTWENN")
          .flat()
          .flatMap((v, i) => (k(v) && typeof S[i] == "number" ? [S[i]] : [])),
      );
    },
    ZÄHLENWENNS: A => treffer(A).filter(Boolean).length,
    SUMMEWENNS: A => {
      const S = bereich(A[0], "SUMMEWENNS").flat();
      return summe(treffer(A.slice(1)).map((j, i) => (j && typeof S[i] == "number" ? S[i] : 0)));
    },
    MITTELWERTWENNS: A => {
      const S = bereich(A[0], "MITTELWERTWENNS").flat();
      return mitte(treffer(A.slice(1)).flatMap((j, i) => (j && typeof S[i] == "number" ? [S[i]] : [])));
    },
    MAXWENNS: A => Math.max(0, ...treffer(A.slice(1)).flatMap((j, i) => (j ? [zahl(A[0].flat()[i])] : []))),
    MINWENNS: A => {
      const L = treffer(A.slice(1)).flatMap((j, i) => (j ? [zahl(A[0].flat()[i])] : []));
      return L.length ? Math.min(...L) : 0;
    },
    RUNDEN: A => (viele("RUNDEN", 2)(A), rund(zahl(eins(A[0])), zahl(eins(A[1])), Math.round)),
    OBERGRENZE: A => (
      viele("OBERGRENZE", 2)(A),
      +(
        Math.ceil(+(zahl(eins(A[0])) / (zahl(eins(A[1])) || 1)).toPrecision(14)) * zahl(eins(A[1]))
      ).toPrecision(14)
    ),
    UNTERGRENZE: A => (
      viele("UNTERGRENZE", 2)(A),
      +(
        Math.floor(+(zahl(eins(A[0])) / (zahl(eins(A[1])) || 1)).toPrecision(14)) * zahl(eins(A[1]))
      ).toPrecision(14)
    ),
    AUFRUNDEN: A => (viele("AUFRUNDEN", 2)(A), rund(zahl(eins(A[0])), zahl(eins(A[1])), Math.ceil)),
    ABRUNDEN: A => (viele("ABRUNDEN", 2)(A), rund(zahl(eins(A[0])), zahl(eins(A[1])), Math.floor)),
    GANZZAHL: A => (viele("GANZZAHL", 1)(A), Math.floor(+zahl(eins(A[0])).toPrecision(14))),
    KÜRZEN: A => rund(zahl(eins(A[0])), zahl(eins(A[1])), Math.floor),
    REST: A => {
      viele("REST", 2)(A);
      const a = zahl(eins(A[0]));
      const b = zahl(eins(A[1]));
      if (!b) F("#DIV/0!", "Durch 0 kann man nicht teilen.");
      return rund15(+(a - b * Math.floor(+(a / b).toPrecision(14))).toPrecision(12));
    },
    ABS: A => Math.abs(zahl(eins(A[0]))),
    WURZEL: A =>
      zahl(eins(A[0])) < 0
        ? F("#ZAHL!", "Aus einer negativen Zahl gibt es keine Wurzel.")
        : Math.sqrt(zahl(eins(A[0]))),
    POTENZ: A => zahl(eins(A[0])) ** zahl(eins(A[1])),
    PI: () => Math.PI,
    PRODUKT: A => zahlen(A).reduce((a, b) => a * b, 1),
    QUOTIENT: A => Math.trunc(zahl(eins(A[0])) / zahl(eins(A[1]))),
    VORZEICHEN: A => Math.sign(zahl(eins(A[0]))),
    UND: A =>
      flach(A)
        .filter(v => v != null && typeof v != "string")
        .every(wahr),
    ODER: A =>
      flach(A)
        .filter(v => v != null && typeof v != "string")
        .some(wahr),
    XODER: A =>
      flach(A)
        .filter(v => v != null)
        .filter(wahr).length %
        2 ==
      1,
    NICHT: A => (viele("NICHT", 1)(A), !wahr(eins(A[0]))),
    ISTZAHL: A => typeof eins(A[0]) == "number",
    ISTTEXT: A => typeof eins(A[0]) == "string",
    ISTLEER: A => eins(A[0]) == null,
    ISTGERADE: A => Math.trunc(zahl(eins(A[0]))) % 2 == 0,
    ISTUNGERADE: A => Math.trunc(zahl(eins(A[0]))) % 2 != 0,
    SVERWEIS: A => {
      viele("SVERWEIS", 3, 4)(A);
      return suche(
        eins(A[0]),
        bereich(A[1], "SVERWEIS"),
        true,
        zahl(eins(A[2])),
        A[3] === undefined || wahr(A[3]),
      );
    },
    WVERWEIS: A =>
      suche(eins(A[0]), bereich(A[1], "WVERWEIS"), false, zahl(eins(A[2])), A[3] === undefined || wahr(A[3])),
    XVERWEIS: A => {
      const K = A[1].flat();
      const i = K.findIndex(v => v != null && vgl(v, eins(A[0])) == 0);
      if (i >= 0) return A[2].flat()[i];
      return A[3] === undefined ? F("#NV", "Der gesuchte Wert kommt nicht vor.") : eins(A[3]);
    },
    VERGLEICH: A => {
      const K = A[1].flat();
      const t = A[2] === undefined ? 1 : zahl(A[2]);
      let i = -1;
      if (!t) i = K.findIndex(v => v != null && vgl(v, eins(A[0])) == 0);
      else
        K.forEach(
          (v, j) => v != null && (t > 0 ? vgl(v, eins(A[0])) <= 0 : vgl(v, eins(A[0])) >= 0) && (i = j),
        );
      return i < 0 ? F("#NV", "Der gesuchte Wert kommt nicht vor.") : i + 1;
    },
    INDEX: A => {
      const B = A[0];
      let z = zahl(eins(A[1]));
      let s = A[2] === undefined ? 1 : zahl(eins(A[2]));
      if (A[2] === undefined && B.length == 1) [z, s] = [1, z];
      return B[z - 1]?.[s - 1] === undefined
        ? F("#BEZUG!", "Diese Stelle liegt nicht im Bereich.")
        : B[z - 1][s - 1];
    },
    DATUM: A => datum(zahl(eins(A[0])), zahl(eins(A[1])), zahl(eins(A[2]))),
    ZEIT: A => ((zahl(eins(A[0])) * 3600 + zahl(eins(A[1])) * 60 + zahl(eins(A[2]))) / 86400) % 1,
    TAG: A => teile(zahl(eins(A[0]))).t,
    MONAT: A => teile(zahl(eins(A[0]))).m,
    JAHR: A => teile(zahl(eins(A[0]))).j,
    STUNDE: A => teile(zahl(eins(A[0]))).h,
    MINUTE: A => teile(zahl(eins(A[0]))).min,
    SEKUNDE: A => teile(zahl(eins(A[0]))).s,
    WOCHENTAG: A => {
      const w = teile(zahl(eins(A[0]))).w; // 0 = Sonntag
      const t = A[1] === undefined ? 1 : zahl(eins(A[1]));
      return t == 2 ? w || 7 : t == 3 ? (w + 6) % 7 : w + 1;
    },
    KALENDERWOCHE: A => {
      const v = zahl(eins(A[0]));
      const t = A[1] === undefined ? 1 : zahl(eins(A[1]));
      if (t == 21) return isowoche(v);
      const n = datum(teile(v).j, 1, 1);
      const w = (teile(n).w + (t == 2 ? 6 : 0)) % 7;
      return Math.floor((Math.floor(v) - n + w) / 7) + 1;
    },
    ISOKALENDERWOCHE: A => isowoche(zahl(eins(A[0]))),
    TAGE: A => Math.floor(zahl(eins(A[0]))) - Math.floor(zahl(eins(A[1]))),
    EDATUM: A => plusmonate(zahl(eins(A[0])), zahl(eins(A[1]))),
    MONATSENDE: A => {
      const d = teile(
        plusmonate(datum(teile(zahl(eins(A[0]))).j, teile(zahl(eins(A[0]))).m, 1), zahl(eins(A[1]))),
      );
      return datum(d.j, d.m + 1, 0);
    },
    DATEDIF: A => {
      const a = Math.floor(zahl(eins(A[0])));
      const b = Math.floor(zahl(eins(A[1])));
      if (b < a) F("#ZAHL!", "Das Startdatum muss vor dem Enddatum liegen.");
      const p = teile(a);
      const q = teile(b);
      const mon = (q.j - p.j) * 12 + q.m - p.m - (q.t < p.t ? 1 : 0);
      const u = text(eins(A[2])).toLowerCase();
      return u == "y" ? Math.floor(mon / 12) : u == "m" ? mon : u == "ym" ? mon % 12 : b - a;
    },
    BRTEILJAHRE: A => {
      const a = Math.floor(zahl(eins(A[0])));
      const b = Math.floor(zahl(eins(A[1])));
      const t = A[2] === undefined ? 0 : zahl(eins(A[2]));
      if (t == 1) {
        const [p, q] = [teile(Math.min(a, b)), teile(Math.max(a, b))];
        let tage = 0;
        for (let j = p.j; j <= q.j; j++) tage += datum(j + 1, 1, 1) - datum(j, 1, 1);
        return Math.abs(b - a) / (tage / (q.j - p.j + 1));
      }
      if (t == 3) return Math.abs(b - a) / 365;
      if (t == 2) return Math.abs(b - a) / 360;
      const [p, q] = [teile(Math.min(a, b)), teile(Math.max(a, b))];
      return ((q.j - p.j) * 360 + (q.m - p.m) * 30 + Math.min(q.t, 30) - Math.min(p.t, 30)) / 360;
    },
    MEDIAN: A => {
      const Z = zahlen(A).sort((a, b) => a - b);
      if (!Z.length) F("#ZAHL!", "In diesem Bereich stehen keine Zahlen.");
      const m = Z.length >> 1;
      return Z.length % 2 ? Z[m] : (Z[m - 1] + Z[m]) / 2;
    },
    MODALWERT: A => {
      const Z = zahlen(A);
      const n = new Map();
      Z.forEach(z => n.set(z, (n.get(z) || 0) + 1));
      const h = Math.max(0, ...n.values());
      return h < 2 ? F("#NV", "Kein Wert kommt mehrmals vor.") : [...n].find(([, c]) => c == h)[0];
    },
    KGRÖSSTE: A => {
      const Z = zahlen([A[0]]).sort((a, b) => b - a);
      const k = zahl(eins(A[1]));
      return Z[k - 1] === undefined ? F("#ZAHL!", "So viele Zahlen gibt es in dem Bereich nicht.") : Z[k - 1];
    },
    KKLEINSTE: A => {
      const Z = zahlen([A[0]]).sort((a, b) => a - b);
      const k = zahl(eins(A[1]));
      return Z[k - 1] === undefined ? F("#ZAHL!", "So viele Zahlen gibt es in dem Bereich nicht.") : Z[k - 1];
    },
    RANG: A => {
      viele("RANG", 2, 3)(A);
      const v = zahl(eins(A[0]));
      const Z = zahlen([bereich(A[1], "RANG")]);
      const auf = A[2] !== undefined && zahl(eins(A[2])) != 0;
      if (!Z.some(z => vgl(z, v) == 0)) F("#NV", "Diese Zahl kommt im Bereich nicht vor.");
      return Z.filter(z => (auf ? vgl(z, v) < 0 : vgl(z, v) > 0)).length + 1;
    },
    SUMMENPRODUKT: A => {
      const L = A.map(a => (Array.isArray(a) ? a.flat() : [a]));
      return summe(
        L[0].map((_, i) =>
          L.reduce((p, B) => p * (typeof B[i] == "number" ? B[i] : typeof B[i] == "boolean" ? +B[i] : 0), 1),
        ),
      );
    },
    VERKETTEN: A => A.map(a => text(eins(fehlerfrei(a)))).join(""),
    TEXTKETTE: A => flach(A).map(text).join(""),
    TEXTVERKETTEN: A =>
      flach(A.slice(2))
        .map(text)
        .filter(t => !wahr(A[1]) || t !== "")
        .join(text(eins(A[0]))),
    LINKS: A => text(eins(A[0])).slice(0, A[1] === undefined ? 1 : zahl(eins(A[1]))),
    RECHTS: A => {
      const n = A[1] === undefined ? 1 : zahl(eins(A[1]));
      return n ? text(eins(A[0])).slice(-n) : "";
    },
    TEIL: A => text(eins(A[0])).substr(zahl(eins(A[1])) - 1, zahl(eins(A[2]))),
    LÄNGE: A => text(eins(A[0])).length,
    GROSS: A => text(eins(A[0])).toUpperCase(),
    KLEIN: A => text(eins(A[0])).toLowerCase(),
    GROSS2: A =>
      text(eins(A[0]))
        .toLowerCase()
        .replace(/(^|[^a-zäöüß])([a-zäöüß])/g, (_, v, b) => v + b.toUpperCase()),
    GLÄTTEN: A => text(eins(A[0])).trim().replace(/ +/g, " "),
    WERT: A => zahl(eins(A[0])),
    TEXT: A => {
      const v = eins(A[0]);
      return typeof v == "string" ? v : zeig(v, text(eins(A[1]))).t;
    },
    FINDEN: A => {
      const i = text(eins(A[1])).indexOf(text(eins(A[0])), A[2] === undefined ? 0 : zahl(eins(A[2])) - 1);
      return i < 0 ? F("#WERT!", "Dieser Text kommt nicht vor.") : i + 1;
    },
    SUCHEN: A => {
      const i = text(eins(A[1]))
        .toLowerCase()
        .indexOf(text(eins(A[0])).toLowerCase(), A[2] === undefined ? 0 : zahl(eins(A[2])) - 1);
      return i < 0 ? F("#WERT!", "Dieser Text kommt nicht vor.") : i + 1;
    },
    WECHSELN: A =>
      text(eins(A[0]))
        .split(text(eins(A[1])))
        .join(text(eins(A[2]))),
    ERSETZEN: A => {
      const t = text(eins(A[0]));
      const i = zahl(eins(A[1])) - 1;
      return t.slice(0, i) + text(eins(A[3])) + t.slice(i + zahl(eins(A[2])));
    },
    WIEDERHOLEN: A => text(eins(A[0])).repeat(Math.max(0, Math.trunc(zahl(eins(A[1]))))),
    ZEICHEN: A => String.fromCharCode(zahl(eins(A[0]))),
    CODE: A => text(eins(A[0])).charCodeAt(0),
    DEZINBIN: A =>
      zahl(eins(A[0]))
        .toString(2)
        .padStart(A[1] === undefined ? 0 : zahl(eins(A[1])), "0"),
    BININDEZ: A => parseInt(text(eins(A[0])), 2),
    RMZ: A => rate(...A.map(a => zahl(eins(a)))),
    ZW: A => endwert(...A.map(a => zahl(eins(a)))),
    BW: A => {
      const [z, n, r, zw = 0, f = 0] = A.map(a => zahl(eins(a)));
      return z ? -(zw + (r * (1 + z * f) * ((1 + z) ** n - 1)) / z) / (1 + z) ** n : -(zw + r * n);
    },
    ZZR: A => {
      const [z, r, bw, zw = 0, f = 0] = A.map(a => zahl(eins(a)));
      const q = r * (1 + z * f);
      return z ? Math.log((q - zw * z) / (q + bw * z)) / Math.log(1 + z) : -(bw + zw) / r;
    },
    N: A => (typeof eins(A[0]) == "string" ? 0 : zahl(eins(A[0]))),
  };
  FN["RANG.GLEICH"] = FN.RANG;
  FN["MODUS.EINF"] = FN.MODALWERT;
  FN.MITTELWERTA = FN.MITTELWERT;
  // Diese brauchen mehr als fertige Werte und stehen unten bei rechne()
  for (const w of [
    "WENN",
    "WENNS",
    "ERSTERWERT",
    "WENNFEHLER",
    "WENNNV",
    "ISTFEHLER",
    "ISTNV",
    "WAHL",
    "HEUTE",
    "JETZT",
    "ZUFALLSZAHL",
    "ZUFALLSBEREICH",
    "ZEILE",
    "SPALTE",
    "ZEILEN",
    "SPALTEN",
    "TEILERGEBNIS",
  ])
    FN[w] = FN[w] || (() => F("#WERT!"));

  /* ---------- Eine kleine Arbeitsmappe ---------- */
  class Werk {
    /* blaetter: { Name: { "A1": Wert oder "=Formel" } } oder { Name: { hol(s, z) } } für eine eigene Quelle. hol liefert
       { w } oder { f: Baum } oder nichts */
    constructor(blaetter, { heute, namen } = {}) {
      this.quellen = {};
      this.namen = namen || {};
      this.heute =
        heute ?? Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4 - NULL) / 1000) / 86400;
      this.zufall = Math.random;
      this.neu();
      for (const [n, b] of Object.entries(blaetter)) this.blatt(n, b);
    }
    blatt(n, b) {
      if (typeof b.hol == "function") this.quellen[n] = b;
      else {
        const Z = new Map();
        for (const [a, v] of Object.entries(b)) Z.set(a, werteAus(v));
        this.quellen[n] = { Z, hol: (s, z) => Z.get(name(s, z)) };
      }
      this.neu();
    }
    setze(b, a, v) {
      (this.anders[this.findeBlatt(b)] ||= new Map()).set(a, werteAus(v));
      this.speicher = new Map();
    }
    neu() {
      this.anders = {};
      this.speicher = new Map();
      this.auf = new Set();
    }
    findeBlatt(b) {
      if (b in this.quellen) return b;
      const n = Object.keys(this.quellen).find(k => k.toLowerCase() == String(b).toLowerCase());
      return n ?? F("#BEZUG!", `Ein Blatt mit dem Namen „${b}“ gibt es nicht.`);
    }
    zelle(b, s, z) {
      const a = this.anders[b]?.get(name(s, z));
      return a !== undefined ? a : this.quellen[b].hol(s, z);
    }
    // Wert einer Zelle, Fehler kommen als Fehler-Objekt zurück
    roh(b, s, z) {
      const k = b + "!" + s + "," + z;
      if (this.speicher.has(k)) return this.speicher.get(k);
      const q = this.zelle(b, s, z);
      let v;
      if (!q) v = null;
      else if (!q.f) v = q.w === undefined ? null : q.w;
      else if (this.auf.has(k)) v = new Fehler("#BEZUG!", "Die Formel bezieht sich auf sich selbst.");
      else {
        this.auf.add(k);
        try {
          v = eins(this.rechne(q.f, b, s, z));
          if (v == null) v = 0; // Ein Bezug auf eine leere Zelle zeigt 0
        } catch (e) {
          if (!(e instanceof Fehler)) throw e;
          // Kennt das Programm eine Funktion nicht, gilt das Ergebnis, das Excel gespeichert hat
          v = e.code == "FREMD" && q.w !== undefined ? q.w : e;
        }
        this.auf.delete(k);
      }
      this.speicher.set(k, v);
      return v;
    }
    wert(b, a) {
      const o = ort(a);
      return this.roh(this.findeBlatt(b), o.s, o.z);
    }
    rechne(e, b, s = 1, z = 1) {
      b = this.findeBlatt(b);
      const W = x => this.rechne(x, b, s, z);
      const E = x => eins(W(x));
      switch (e.n) {
        case "zahl":
        case "text":
        case "wahr":
          return e.w;
        case "leer":
          return undefined;
        case "fehler":
          return F(e.w);
        case "name": {
          const n = Object.keys(this.namen).find(k => k.toLowerCase() == e.w.toLowerCase());
          return n ? W(this.namen[n]) : F("FREMD", e.w);
        }
        case "kl":
          return W(e.a);
        case "vz":
          return e.o == "-" ? -zahl(E(e.a)) : E(e.a);
        case "pz":
          return zahl(E(e.a)) / 100;
        case "ref":
          return fehlerfrei(this.roh(e.blatt ? this.findeBlatt(e.blatt) : b, e.s, e.z));
        case "bereich": {
          const q = e.blatt ? this.findeBlatt(e.blatt) : b;
          const [s1, s2] = [Math.min(e.a.s, e.b.s), Math.max(e.a.s, e.b.s)];
          const [z1, z2] = [Math.min(e.a.z, e.b.z), Math.max(e.a.z, e.b.z)];
          return Array.from({ length: z2 - z1 + 1 }, (_, j) =>
            Array.from({ length: s2 - s1 + 1 }, (_, i) => this.roh(q, s1 + i, z1 + j)),
          );
        }
        case "op": {
          const x = E(e.a);
          const y = E(e.b);
          if (e.o == "&") return text(x) + text(y);
          if (VGL[e.o]) return VGL[e.o](vgl(x, y));
          const p = zahl(x);
          const q = zahl(y);
          if (e.o == "/" && !q) F("#DIV/0!", "Hier wird durch 0 oder durch eine leere Zelle geteilt.");
          const v =
            e.o == "+" ? p + q : e.o == "-" ? p - q : e.o == "*" ? p * q : e.o == "/" ? p / q : p ** q;
          // 0,3 - 0,1 - 0,2 soll 0 sein und nicht 0,00000000000000003
          return (e.o == "+" || e.o == "-") && Math.abs(v) < 1e-15 * Math.max(Math.abs(p), Math.abs(q))
            ? 0
            : v;
        }
        case "fn":
          return this.ruf(e, W, E, b, s, z);
      }
    }
    // SUMMENPRODUKT rechnet auch mit ganzen Bereichen: (D5:D14>=8)*(E5:E14>=8)
    feld(e, b, s, z) {
      if (e.n == "kl") return this.feld(e.a, b, s, z);
      if (!["op", "vz", "pz"].includes(e.n)) return this.rechne(e, b, s, z);
      const x = this.feld(e.a, b, s, z);
      const y = e.b && this.feld(e.b, b, s, z);
      const M = Array.isArray(x) ? x : Array.isArray(y) ? y : [[0]];
      const teil = (v, j, i) => ({
        n: "text",
        w: fehlerfrei(Array.isArray(v) ? v[v.length == 1 ? 0 : j][v[0].length == 1 ? 0 : i] : v),
      });
      return M.map((Z, j) =>
        Z.map((_, i) => this.rechne({ ...e, a: teil(x, j, i), b: teil(y, j, i) }, b, s, z)),
      );
    }
    ruf(e, W, E, b, s, z) {
      const A = e.A;
      const gut = (x, nur) => {
        try {
          return { v: fehlerfrei(E(x)) };
        } catch (f) {
          if (!(f instanceof Fehler) || (nur && f.code != nur) || f.code == "FREMD") throw f;
          return { f };
        }
      };
      switch (e.w) {
        case "WENN": {
          if (A.length < 2 || A.length > 3) F("?", "WENN braucht drei Teile: Bedingung; Dann; Sonst");
          if (wahr(E(A[0]))) return W(A[1]) ?? 0;
          return A[2] ? (W(A[2]) ?? 0) : false;
        }
        case "WENNS":
          for (let i = 0; i < A.length; i += 2) if (wahr(E(A[i]))) return W(A[i + 1]);
          return F("#NV", "Keine der Bedingungen stimmt.");
        case "ERSTERWERT": {
          const v = E(A[0]);
          let i = 1;
          for (; i + 1 < A.length; i += 2) if (vgl(E(A[i]), v) == 0) return W(A[i + 1]);
          return i < A.length ? W(A[i]) : F("#NV", "Kein Fall passt.");
        }
        case "WENNFEHLER": {
          const g = gut(A[0]);
          return g.f ? W(A[1]) : g.v;
        }
        case "WENNNV": {
          const g = gut(A[0], "#NV");
          return g.f ? W(A[1]) : g.v;
        }
        case "ISTFEHLER":
          return !!gut(A[0]).f;
        case "ISTNV":
          return gut(A[0]).f?.code == "#NV";
        case "WAHL":
          return A[zahl(E(A[0]))] ? W(A[zahl(E(A[0]))]) : F("#WERT!", "So viele Werte gibt es nicht.");
        case "HEUTE":
          return Math.floor(this.heute);
        case "JETZT":
          return this.heute;
        case "ZUFALLSZAHL":
          return this.zufall();
        case "ZUFALLSBEREICH": {
          const [u, o] = [Math.ceil(zahl(E(A[0]))), Math.floor(zahl(E(A[1])))];
          if (o < u) F("#ZAHL!", "Die kleinste Zahl kommt zuerst.");
          return u + Math.floor(this.zufall() * (o - u + 1));
        }
        case "SUMMENPRODUKT":
          return FN.SUMMENPRODUKT(A.map(a => this.feld(a, b, s, z)));
        case "ZEILE":
          return A.length ? (A[0].n == "bereich" ? A[0].a.z : A[0].z) : z;
        case "SPALTE":
          return A.length ? (A[0].n == "bereich" ? A[0].a.s : A[0].s) : s;
        case "ZEILEN":
          return W(A[0]).length;
        case "SPALTEN":
          return W(A[0])[0].length;
        case "TEILERGEBNIS": {
          const f = {
            1: "MITTELWERT",
            2: "ANZAHL",
            3: "ANZAHL2",
            4: "MAX",
            5: "MIN",
            6: "PRODUKT",
            9: "SUMME",
          }[zahl(E(A[0])) % 100];
          return f ? FN[f](A.slice(1).map(W)) : F("#WERT!");
        }
      }
      if (!Object.hasOwn(FN, e.w)) F("FREMD", e.w);
      return FN[e.w](A.map(W));
    }
  }
  const werteAus = v =>
    typeof v == "string" && v[0] == "=" ? { f: lies(v) } : v && typeof v == "object" ? v : { w: v };

  /* ---------- Zahlenformate ---------- */
  const TAGE = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
  // prettier-ignore
  const MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
  // prettier-ignore
  const FARBEN = { schwarz: "#000000", black: "#000000", blau: "#0000ff", blue: "#0000ff", zyan: "#00b7c3", cyan: "#00b7c3", grün: "#00a000", gruen: "#00a000", green: "#00a000", magenta: "#d000d0", rot: "#e00000", red: "#e00000", weiß: "#ffffff", white: "#ffffff", gelb: "#c9a000", yellow: "#c9a000" };
  // Eingebaute Formate, von denen in der Datei nur die Nummer steht
  // prettier-ignore
  const EINGEBAUT = { 0: "General", 1: "0", 2: "0.00", 3: "#,##0", 4: "#,##0.00", 9: "0%", 10: "0.00%", 11: "0.00E+00", 12: "# ?/?", 14: "dd.mm.yyyy", 15: "d. mmm yy", 16: "d. mmm", 17: "mmm yy", 18: "h:mm", 19: "h:mm:ss", 20: "hh:mm", 21: "hh:mm:ss", 22: "dd.mm.yyyy hh:mm",
    5: '#,##0 "€"', 6: '#,##0 "€";[Red]-#,##0 "€"', 7: '#,##0.00 "€"', 8: '#,##0.00 "€";[Red]-#,##0.00 "€"', 37: '#,##0 _€', 38: "#,##0 _€;[Red]-#,##0 _€", 39: "#,##0.00 _€", 40: "#,##0.00 _€;[Red]-#,##0.00 _€", 41: '#,##0 _€', 42: '#,##0 "€"', 43: '#,##0.00 _€', 44: '#,##0.00 "€"', 45: "mm:ss", 46: "[h]:mm:ss", 47: "mm:ss.0", 49: "@" };

  // Format in Abschnitte und Zeichen zerlegen. Ergebnis: [{ farbe, wenn, T: [[art, text], …], datum }]
  function zerlegeFormat(code, datei) {
    const AB = [{ T: [] }];
    let r = code;
    let m;
    const komma = datei ? "." : ",";
    const tausend = datei ? "," : ".";
    while (r) {
      const ab = AB[AB.length - 1];
      if (r[0] == ";") {
        AB.push({ T: [] });
        r = r.slice(1);
        continue;
      }
      if ((m = /^"([^"]*)"/.exec(r))) ab.T.push(["text", m[1]]);
      else if (r[0] == '"') return null;
      else if ((m = /^\\([\s\S])/.exec(r))) ab.T.push(["text", m[1]]);
      else if ((m = /^_[\s\S]/.exec(r))) ab.T.push(["text", " "]);
      else if ((m = /^\*[\s\S]/.exec(r))) ab.T.push(["fuell", ""]);
      else if ((m = /^\[\$([^\]-]*)(?:-[^\]]*)?\]/.exec(r))) ab.T.push(["text", m[1]]);
      else if ((m = /^\[(h+|m+|s+)\]/i.exec(r))) ab.T.push(["dauer", m[1].toLowerCase()]);
      else if ((m = /^\[(<>|<=|>=|<|>|=)(-?\d+(?:[.,]\d+)?)\]/.exec(r)))
        ab.wenn = [m[1], +m[2].replace(",", ".")];
      else if ((m = /^\[([^\]]*)\]/.exec(r))) {
        const f = FARBEN[m[1].toLowerCase()];
        if (f) ab.farbe = f;
        else if (!/^(farbe|color)\s*\d+$/i.test(m[1])) return null;
      } else if ((m = /^(Standard|General)/i.exec(r))) ab.T.push(["standard", ""]);
      else if (r[0] == "@") ab.T.push(["inhalt", (m = ["@"])[0]]);
      else if ((m = /^AM\/PM|^A\/P/i.exec(r))) ab.T.push(["ampm", m[0]]);
      else if ((m = /^[0#?]/.exec(r))) ab.T.push(["ziffer", m[0]]);
      else if (r[0] == komma) ab.T.push(["komma", (m = [komma])[0]]);
      else if (r[0] == tausend) ab.T.push(["tausend", (m = [tausend])[0]]);
      else if ((m = /^E[+-]/i.exec(r))) ab.T.push(["hoch", m[0]]);
      else if (r[0] == "%") ab.T.push(["prozent", (m = ["%"])[0]]);
      else if ((m = datei ? /^(y+|m+|d+|h+|s+)/i.exec(r) : /^(J+|j+|M+|m+|T+|t+|h+|H+|s+|S+)/.exec(r))) {
        const c = m[0][0];
        const k = c.toLowerCase();
        ab.T.push([
          "zeit",
          k == "y" || k == "j"
            ? "j"
            : k == "d" || k == "t"
              ? "t"
              : k == "m"
                ? datei
                  ? "?"
                  : c == "M"
                    ? "M"
                    : "m"
                : k,
          m[0].length,
        ]);
        ab.datum = true;
      } else if ((m = /^[\s€$+\-()/:!^&'~{}<>=.,²³°×·–]/.exec(r)))
        ab.T.push(["text", m[0], datei && m[0] == "/"]);
      else return null; // unbekannter Buchstabe ohne Anführungszeichen: Excel lehnt das Format ab
      r = r.slice(m[0].length);
    }
    for (const ab of AB) {
      if (ab.T.some(t => t[0] == "dauer")) ab.datum = true;
      if (!ab.datum) continue;
      // m nach einer Stunde oder vor einer Sekunde sind Minuten, sonst Monate
      const Z = ab.T.filter(t => t[0] == "zeit" || t[0] == "dauer");
      Z.forEach((t, i) => {
        if (t[1] != "?" && t[1] != "m") return;
        const vor = Z[i - 1]?.[1];
        const nach = Z[i + 1]?.[1];
        if (t[1] == "?") t[1] = vor?.[0] == "h" || nach?.[0] == "s" ? "m" : "M";
      });
      // In Datumsformaten sind Komma und Punkt nur Zeichen. In der Datei steht / für den Punkt zwischen Tag und Monat
      ab.T = ab.T.map(t =>
        t[0] == "komma" || t[0] == "tausend" ? ["text", t[1]] : t[2] === true ? ["text", "."] : t,
      );
    }
    return AB;
  }

  const standard = v => {
    if (v == 0) return "0";
    const b = Math.abs(v);
    if (b >= 1e11 || b < 1e-9)
      return v
        .toExponential(5)
        .replace(/\.?0*e/, "E")
        .replace(".", ",")
        .replace(/E([+-])(\d)$/, "E$10$2");
    const vor = Math.max(1, Math.floor(Math.log10(b)) + 1);
    return DE(v, Math.max(0, Math.min(15, 10 - vor)));
  };
  function zeig(v, code = "Standard", datei = false) {
    if (v instanceof Fehler) return { t: v.code == "?" ? "#NAME?" : v.code, fehler: true };
    if (v == null) return { t: "" };
    if (typeof v == "boolean") return { t: v ? "WAHR" : "FALSCH", mitte: true };
    const AB = zerlegeFormat(code, datei);
    if (!AB) return { t: typeof v == "string" ? v : standard(v), falsch: true };
    if (typeof v == "string") {
      const ab = AB.length == 4 ? AB[3] : AB.find(a => a.T.some(t => t[0] == "inhalt"));
      if (!ab) return { t: v };
      return { t: ab.T.map(([a, t]) => (a == "inhalt" ? v : t)).join(""), farbe: ab.farbe };
    }
    // Abschnitt aussuchen: positiv; negativ; null; Text
    let i = 0;
    let betrag = false;
    if (AB.some(a => a.wenn)) {
      i = AB.findIndex(a => !a.wenn || VGL[a.wenn[0]](vgl(v, a.wenn[1])));
      if (i < 0) return { t: "########", eng: true };
      betrag = v < 0 && i > 0;
    } else if (AB.length > 1 && v < 0) {
      i = 1;
      betrag = true;
    } else if (AB.length > 2 && v == 0) i = 2;
    const ab = AB[i];
    const farbe = ab.farbe;
    if (ab.datum) return { t: v < 0 ? "########" : zeit(v, ab.T), farbe, eng: v < 0, datum: true };
    if (!ab.T.length) return { t: "", farbe };
    if (ab.T.some(t => t[0] == "inhalt"))
      return { t: ab.T.map(([a, t]) => (a == "inhalt" ? standard(v) : t)).join(""), farbe };
    if (ab.T.some(t => t[0] == "standard"))
      return {
        t: ab.T.map(([a, t]) => (a == "standard" ? standard(betrag ? Math.abs(v) : v) : t)).join(""),
        farbe,
      };
    let x = betrag ? Math.abs(v) : v;
    x *= 100 ** ab.T.filter(t => t[0] == "prozent").length;
    // Tausenderpunkte hinter den Ziffern teilen durch 1000
    const letzte = ab.T.map(t => t[0]).lastIndexOf("ziffer");
    const K = ab.T.findIndex(t => t[0] == "komma");
    const ganzEnde = K >= 0 ? K : letzte + 1;
    let teiler = 0;
    for (let j = letzte + 1; ab.T[j]?.[0] == "tausend"; j++) teiler++;
    x /= 1000 ** teiler;
    const vorn = ab.T.slice(0, ganzEnde);
    const punkte = vorn.some((t, j) => t[0] == "tausend" && j < vorn.map(q => q[0]).lastIndexOf("ziffer"));
    const nk = K >= 0 ? ab.T.slice(K).filter(t => t[0] == "ziffer") : [];
    const muss = vorn.filter(t => t[0] == "ziffer" && t[1] == "0").length;
    const minus = x < 0;
    let [g, n = ""] = (+Math.abs(x).toPrecision(15)).toFixed(nk.length).split(".");
    if (!letzte && letzte !== 0) g = "";
    g = g.replace(/^0+(?=\d)/, "");
    if (g == "0" && !muss) g = "";
    g = g.padStart(muss, "0");
    if (punkte) g = g.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    while (nk.length && n && nk[n.length - 1]?.[1] == "#" && n.endsWith("0")) n = n.slice(0, -1);
    // Ziffern auf die Plätze verteilen, Text dazwischen bleibt stehen
    let t = "";
    let ersteZiffer = true;
    let nochG = vorn.filter(q => q[0] == "ziffer").length;
    let rest = g;
    let j = 0;
    const zeichen = [];
    ab.T.forEach(([a, w], q) => {
      if (a == "ziffer" && q < ganzEnde) {
        nochG--;
        let st;
        const ohne = rest.replace(/\./g, "").length;
        if (ohne > nochG) {
          // so viele Stellen nehmen, dass für die übrigen Plätze genau eine bleibt
          let nimm = ohne - nochG;
          let k = 0;
          while (nimm) {
            if (rest[k] != ".") nimm--;
            k++;
          }
          if (rest[k] == ".") k++;
          st = rest.slice(0, k);
          rest = rest.slice(k);
        } else st = "";
        if (ersteZiffer && minus && (+g.replace(/\./g, "") || +n)) st = "-" + st;
        ersteZiffer = false;
        zeichen.push(st);
      } else if (a == "ziffer") zeichen.push(n[j++] ?? "");
      else if (a == "komma") zeichen.push(n || nk.some(c => c[1] == "0") || !nk.length ? "," : "");
      else if (a == "prozent") zeichen.push("%");
      else if (a == "text") zeichen.push(w);
      else zeichen.push("");
    });
    t = zeichen.join("");
    return { t, farbe };
  }
  const zwei = n => String(n).padStart(2, "0");
  function zeit(v, T) {
    const d = teile(v);
    const sek = Math.round(v * 86400);
    return T.map(([a, w, n]) => {
      if (a == "dauer") {
        const x = w[0] == "h" ? Math.floor(sek / 3600) : w[0] == "m" ? Math.floor(sek / 60) : sek;
        return String(x).padStart(w.length, "0");
      }
      if (a == "zeit") {
        switch (w) {
          case "j":
            return n > 2 ? String(d.j) : zwei(d.j % 100);
          case "M":
            return n == 1
              ? d.m
              : n == 2
                ? zwei(d.m)
                : n == 3
                  ? MONATE[d.m - 1].slice(0, 3)
                  : n == 5
                    ? MONATE[d.m - 1][0]
                    : MONATE[d.m - 1];
          case "t":
            return n == 1 ? d.t : n == 2 ? zwei(d.t) : n == 3 ? TAGE[d.w].slice(0, 2) : TAGE[d.w];
          case "h":
            return n == 1 ? d.h : zwei(d.h);
          case "m":
            return n == 1 ? d.min : zwei(d.min);
          case "s":
            return n == 1 ? d.s : zwei(d.s);
        }
      }
      return a == "ziffer" ? "0" : w;
    }).join("");
  }

  /* ---------- Was wurde eingetippt? ---------- */
  function eingabe(e, jahr = new Date().getFullYear()) {
    const x = e.trim();
    let m;
    if (!x) return { w: null };
    if (x[0] == "=") return { f: lies(x) };
    if (x[0] == "'") return { w: x.slice(1), code: "@" };
    if (/^(wahr|falsch)$/i.test(x)) return { w: /^w/i.test(x) };
    if ((m = /^([+-]?)(\d{1,3}(?:\.\d{3})+|\d+)?(,\d+)?\s*(€|%)?$/.exec(x)) && (m[2] || m[3])) {
      const v = +(m[1] + (m[2] || "0").replace(/\./g, "") + (m[3] || "").replace(",", "."));
      const nk = m[3] ? "," + "0".repeat(Math.min(2, m[3].length - 1)) : "";
      return m[4] == "%"
        ? { w: +(v / 100).toPrecision(15), code: "0" + nk + "%" }
        : m[4]
          ? { w: v, code: "#.##0,00 €" }
          : { w: v };
    }
    if ((m = /^(\d{1,2})[./-](\d{1,2})[./-]?(\d{4}|\d{2})?$/.exec(x))) {
      const j = m[3] ? (m[3].length == 2 ? (+m[3] < 30 ? 2000 : 1900) + +m[3] : +m[3]) : jahr;
      const v = datum(j, +m[2], +m[1]);
      const d = teile(v);
      if (d.m == +m[2] && d.t == +m[1]) return { w: v, code: m[3] ? "TT.MM.JJJJ" : "TT. MMM" };
    }
    if ((m = /^(\d{1,4}):(\d{1,2})(?::(\d{1,2}))?$/.exec(x)) && m[2] < 60 && !(m[3] >= 60))
      return {
        w: (+m[1] * 3600 + m[2] * 60 + +(m[3] || 0)) / 86400,
        code: m[3] ? "hh:mm:ss" : +m[1] > 23 ? "[h]:mm:ss" : "hh:mm",
      };
    return { w: e };
  }

  return {
    Fehler,
    Werk,
    FN,
    ENGL,
    EINGEBAUT,
    lies,
    alle,
    geh,
    schieb,
    muster,
    deutsch,
    zeig,
    formatOk: (c, d) => !!zerlegeFormat(c, d),
    formatTeile: zerlegeFormat,
    eingabe,
    zellen,
    ort,
    name,
    spalte,
    buch,
    datum,
    teile,
    vgl: (o, a, b) => VGL[o](vgl(a, b)),
    krit,
    text,
    standard,
  };
})();

if (typeof module != "undefined") module.exports = TABELLE;

/* Die Sprache der Blockwerkstatt: alle Bausteine mit Text, Farbe und Python-Befehl.

   Ein Programm ist eine Liste von Skripten. Ein Skript beginnt mit einem Hut ("wenn Start gedrückt wird").
   Jeder Baustein ist ein Objekt { b, w, k, id }:
     b   Kürzel aus der Liste B, zum Beispiel "vor"
     w   Werte in den Feldern: Zahl, Text oder wieder ein Baustein, null ist ein leeres Feld
     k   Bausteine im Inneren: [[…]] bei Wiederholungen, [[dann …], [sonst …]] bei der Auswahl
     id  Nummer, damit man den Baustein auf dem Bildschirm wiederfindet

   In den Inhalten stehen Programme als Python-Text, zum Beispiel
     for i in range(4):
         vorwaerts()
         links()
   SPRACHE.ausPython macht daraus Bausteine, SPRACHE.python macht aus Bausteinen wieder Python-Zeilen.

   Platzhalter im Text eines Bausteins: {z} Zahl, {j} Bedingung, {s} Text, {v} Variable, {w:liste} Auswahl. */
const SPRACHE = (() => {
  // Auswahllisten: [Wert, Text im Baustein, so heißt es in Python]
  const WAHL = {
    taste: [
      ["leer", "Leertaste"],
      ["links", "Pfeil ←"],
      ["rechts", "Pfeil →"],
      ["hoch", "Pfeil ↑"],
      ["runter", "Pfeil ↓"],
    ],
    richtung: [
      ["rechts", "rechts"],
      ["links", "links"],
      ["oben", "oben"],
      ["unten", "unten"],
    ],
    farbe: [
      ["rot", "Rot"],
      ["orange", "Orange"],
      ["gelb", "Gelb"],
      ["gruen", "Grün"],
      ["blau", "Blau"],
      ["lila", "Lila"],
    ],
    ton: [
      ["blubb", "Blubb"],
      ["pling", "Pling"],
      ["trommel", "Trommel"],
      ["tusch", "Tusch"],
    ],
    groesse: [
      ["groesser", "größer"],
      ["kleiner", "kleiner"],
    ],
    schalter: [
      ["an", "an", "True"],
      ["aus", "aus", "False"],
    ],
    led: [
      ["rot", "rote"],
      ["gruen", "grüne"],
    ],
    rechne: [
      ["+", "+", "+"],
      ["-", "−", "-"],
      ["*", "·", "*"],
      ["/", ":", "/"],
    ],
    vergleich: [
      ["<", "<", "<"],
      ["=", "=", "=="],
      [">", ">", ">"],
      ["<=", "≤", "<="],
      [">=", "≥", ">="],
      ["!=", "≠", "!="],
    ],
    und: [
      ["und", "und", "and"],
      ["oder", "oder", "or"],
    ],
    figur: [["rand", "Rand"]],
    ding: [["ding", "Ding"]],
    futter: [["futter", "Futter"]],
  };

  /* form: hut, satz (normaler Baustein), klammer (mit Bausteinen im Inneren), zahl, frage (ja oder nein)
     f: Farbe, t: Text, ruf: Name des Befehls in Python */
  const B = {
    // Ereignisse
    start: { form: "hut", f: "ereignis", t: "wenn Start gedrückt wird" },
    klick: { form: "hut", f: "ereignis", t: "wenn ich angeklickt werde", def: "beim_klick" },
    taste: { form: "hut", f: "ereignis", t: "wenn {w:taste} gedrückt wird", def: "bei_taste" },

    // Ablauf
    mal: { form: "klammer", f: "schleife", t: "wiederhole {z} mal" },
    solange: { form: "klammer", f: "schleife", t: "wiederhole solange {j}" },
    immer: { form: "klammer", f: "schleife", t: "wiederhole fortlaufend" },
    falls: { form: "klammer", f: "auswahl", t: "falls {j} dann" },
    sonst: { form: "klammer", f: "auswahl", t: "falls {j} dann", mitte: "sonst" },
    warte: { f: "schleife", t: "warte {z} Sekunden", ruf: "warte" },

    // Variablen und Operatoren
    setze: { f: "variable", t: "setze {v} auf {s}" },
    aendere: { f: "variable", t: "ändere {v} um {z}" },
    wert: { form: "zahl", f: "variable", t: "{v}" },
    rechne: { form: "zahl", f: "operator", t: "{z} {w:rechne} {z}" },
    zufall: { form: "zahl", f: "operator", t: "Zufallszahl von {z} bis {z}", ruf: "zufall" },
    vergleich: { form: "frage", f: "operator", t: "{z} {w:vergleich} {z}" },
    und: { form: "frage", f: "operator", t: "{j} {w:und} {j}" },
    nicht: { form: "frage", f: "operator", t: "nicht {j}" },

    // Rasterwelt: ein Tier läuft von Feld zu Feld
    vor: { f: "bewegung", t: "gehe vorwärts", ruf: "vorwaerts" },
    links: { f: "bewegung", t: "drehe dich nach links", ruf: "links" },
    rechts: { f: "bewegung", t: "drehe dich nach rechts", ruf: "rechts" },
    nimm: { f: "ausgabe", t: "nimm es", ruf: "nimm" },
    ablegen: { f: "ausgabe", t: "lege es ab", ruf: "ablegen" },
    belle: { f: "ausgabe", t: "belle", ruf: "belle" },
    gib: { f: "ausgabe", t: "gib {w:futter}", ruf: "gib" },
    melde: { f: "ausgabe", t: "melde {s}", ruf: "melde" },
    frei: { form: "frage", f: "sensor", t: "Weg frei", ruf: "frei" },
    linksfrei: { form: "frage", f: "sensor", t: "links frei", ruf: "links_frei" },
    rechtsfrei: { form: "frage", f: "sensor", t: "rechts frei", ruf: "rechts_frei" },
    ziel: { form: "frage", f: "sensor", t: "am Ziel", ruf: "am_ziel" },
    hier: { form: "frage", f: "sensor", t: "hier liegt etwas", ruf: "hier" },
    ist: { form: "frage", f: "sensor", t: "hier ist {w:ding}", ruf: "hier_ist" },
    abstand: { form: "zahl", f: "sensor", t: "Abstand", ruf: "abstand" },
    anzahl: { form: "zahl", f: "sensor", t: "Anzahl hier", ruf: "anzahl" },

    // Zeichenwelt: die Schnecke hinterlässt eine Spur
    gehe: { f: "bewegung", t: "krieche {z} Schritte", ruf: "gehe" },
    lgrad: { f: "bewegung", t: "drehe dich {z}° nach links", ruf: "links" },
    rgrad: { f: "bewegung", t: "drehe dich {z}° nach rechts", ruf: "rechts" },
    farbe: { f: "ausgabe", t: "Spur in {w:farbe}", ruf: "farbe" },
    spur: { f: "ausgabe", t: "Spur {w:schalter}", ruf: "spur" },

    // Bühne: Figuren reagieren auf Klicks und Tasten
    lauf: { f: "bewegung", t: "gehe {z} nach {w:richtung}", ruf: "gehe" },
    platz: { f: "bewegung", t: "gehe zum Startplatz", ruf: "zum_start" },
    prall: { f: "bewegung", t: "pralle vom Rand ab", ruf: "abprallen" },
    flieg: { f: "bewegung", t: "fliege {z} Schritte", ruf: "fliege" },
    hoch: { f: "bewegung", t: "pralle nach oben ab", ruf: "nach_oben" },
    salto: { f: "bewegung", t: "mache einen Salto", ruf: "salto" },
    sage: { f: "ausgabe", t: "sage {s}", ruf: "sage" },
    sagezeit: { f: "ausgabe", t: "sage {s} für {z} Sekunden", ruf: "sage" },
    ton: { f: "ausgabe", t: "spiele {w:ton}", ruf: "ton" },
    bunt: { f: "ausgabe", t: "wechsle die Farbe", ruf: "farbe_wechseln" },
    werde: { f: "ausgabe", t: "werde {w:groesse}", ruf: "werde" },
    licht: { f: "ausgabe", t: "Discolicht {w:schalter}", ruf: "licht" },
    ende: { f: "schleife", t: "beende das Spiel", ruf: "spielende" },
    beruehrt: { form: "frage", f: "sensor", t: "berühre ich {w:figur}", ruf: "beruehrt" },
    gedrueckt: { form: "frage", f: "sensor", t: "{w:taste} ist gedrückt", ruf: "gedrueckt" },

    // Ardubot: Die Motoren laufen weiter, bis ein neuer Befehl kommt
    fvor: { f: "bewegung", t: "fahre vorwärts", ruf: "vorwaerts" },
    fzur: { f: "bewegung", t: "fahre rückwärts", ruf: "rueckwaerts" },
    flinks: { f: "bewegung", t: "drehe dich nach links", ruf: "links" },
    frechts: { f: "bewegung", t: "drehe dich nach rechts", ruf: "rechts" },
    fvorz: { f: "bewegung", t: "fahre {z} Sekunden vorwärts", ruf: "vorwaerts" },
    fzurz: { f: "bewegung", t: "fahre {z} Sekunden rückwärts", ruf: "rueckwaerts" },
    flinksz: { f: "bewegung", t: "drehe dich {z} Sekunden nach links", ruf: "links" },
    frechtsz: { f: "bewegung", t: "drehe dich {z} Sekunden nach rechts", ruf: "rechts" },
    fkl: { f: "bewegung", t: "fahre eine Linkskurve", ruf: "linkskurve" },
    fkr: { f: "bewegung", t: "fahre eine Rechtskurve", ruf: "rechtskurve" },
    stopp: { f: "bewegung", t: "halte an", ruf: "stopp" },
    led: { f: "ausgabe", t: "{w:led} LED {w:schalter}", ruf: "led" },
    hupe: { f: "ausgabe", t: "hupe {z} Sekunden", ruf: "hupe" },
    cm: { form: "zahl", f: "sensor", t: "Abstand", ruf: "abstand" },
    linie: { form: "frage", f: "sensor", t: "schwarze Linie", ruf: "linie" },
    hindernis: { form: "frage", f: "sensor", t: "Hindernis", ruf: "hindernis" },
  };
  Object.entries(B).forEach(([k, d]) => {
    d.b = k;
    d.form = d.form || "satz";
    // Felder in der Reihenfolge, in der sie im Text stehen: [Art, Liste]
    d.felder = [...d.t.matchAll(/\{(\w)(?::(\w+))?\}/g)].map(m => [m[1], m[2]]);
    d.innen = d.mitte ? 2 : d.form == "klammer" || d.form == "hut" ? 1 : 0;
  });

  // Diese Bausteine gibt es überall, die übrigen gehören zu einer Welt
  const ALLE =
    "start mal solange immer falls sonst warte setze aendere wert rechne zufall vergleich und nicht".split(
      " ",
    );
  const WELT = {
    raster:
      "vor links rechts nimm ablegen belle gib melde frei linksfrei rechtsfrei ziel hier ist abstand anzahl",
    spur: "gehe lgrad rgrad farbe spur",
    buehne:
      "klick taste lauf platz prall flieg hoch salto sage sagezeit ton bunt werde licht ende beruehrt gedrueckt",
    arena:
      "fvor fzur flinks frechts fvorz fzurz flinksz frechtsz fkl fkr stopp led hupe cm linie hindernis sage",
  };
  const inWelt = w => [...ALLE, ...(WELT[w] || "").split(" ")];

  let nr = 0;
  const neuId = () => "b" + ++nr;

  /* Einen Baustein herstellen. Angaben für die Felder wie in der Palette: neu("mal", [4]) */
  const START = { z: 1, s: "", j: null };
  function neu(b, w = [], k, liste) {
    const d = B[b];
    return {
      b,
      id: neuId(),
      w: d.felder.map(
        ([a, l], i) => w[i] ?? (a == "w" ? (liste?.[l] || WAHL[l])[0][0] : a == "v" ? "" : START[a]),
      ),
      k: d.innen ? Array.from({ length: d.innen }, (_, i) => k?.[i] || []) : undefined,
    };
  }
  const istBaustein = x => x && typeof x == "object" && !!x.b;

  // Alle Bausteine eines Programms der Reihe nach: f(Baustein, Eltern)
  function jeder(liste, f, oben = null) {
    for (const x of liste) {
      f(x, oben);
      x.w.forEach(v => istBaustein(v) && jeder([v], f, x));
      x.k?.forEach(k => jeder(k, f, x));
    }
  }
  const kopie = x => {
    const c = JSON.parse(JSON.stringify(x));
    jeder(Array.isArray(c) ? c : [c], y => (y.id = neuId()));
    return c;
  };
  // Hüte zählen nicht mit, Werte in Feldern auch nicht
  function zaehle(skripte) {
    let n = 0;
    jeder(skripte, x => (n += B[x.b].form == "satz" || B[x.b].form == "klammer"));
    return n;
  }

  /* ---------- Bausteine -> Python ---------- */
  const komma = z => String(z).replace(".", ",");
  const text = s => `"${String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
  const RANG = { und: 1, nicht: 3, vergleich: 4 };
  const rang = x =>
    !istBaustein(x)
      ? 9
      : x.b == "rechne"
        ? "+-".includes(x.w[1])
          ? 5
          : 6
        : x.b == "und" && x.w[1] == "oder"
          ? 0
          : (RANG[x.b] ?? 9);

  function py(x, liste, mind = -1) {
    let s;
    if (x === null || x === undefined || x === "") return "___";
    if (typeof x == "number") return x < 0 && mind > 4 ? `(${x})` : String(x);
    if (typeof x == "string") return text(x);
    const { b, w } = x;
    const o = (l, i) => (liste?.[l] || WAHL[l]).find(e => e[0] == w[i])?.[2];
    const r = rang(x);
    if (b == "wert") {
      s = w[0] || "___";
    } else if (b == "rechne") {
      s = `${py(w[0], liste, r)} ${w[1]} ${py(w[2], liste, r + ("-/".includes(w[1]) ? 1 : 0))}`;
    } else if (b == "vergleich") {
      s = `${py(w[0], liste, 5)} ${o("vergleich", 1)} ${py(w[2], liste, 5)}`;
    } else if (b == "und") {
      s = `${py(w[0], liste, r)} ${o("und", 1)} ${py(w[2], liste, r + 1)}`;
    } else if (b == "nicht") {
      s = `not ${py(w[0], liste, 3)}`;
    } else {
      s = ruf(x, liste);
    }
    return r < mind ? `(${s})` : s;
  }

  const ruf = (x, liste) =>
    `${B[x.b].ruf}(${B[x.b].felder
      .map(([a, l], i) =>
        a == "w" ? (liste?.[l] || WAHL[l]).find(e => e[0] == x.w[i])?.[2] || text(x.w[i]) : py(x.w[i], liste),
      )
      .join(", ")})`;

  const TEXT_JA = /^[a-zA-ZäöüÄÖÜß_][\wäöüÄÖÜß]*$/;
  // Wörter, die in Python schon etwas bedeuten. i, j und k zählen die Runden in Wiederholungen.
  const VERGEBEN = new Set(
    (
      "False None True and as assert async await break class continue def del elif else except finally for from " +
      "global if import in is lambda nonlocal not or pass raise return try while with yield i j k"
    ).split(" "),
  );

  // Ergebnis: Zeilen { t: Text, id: Baustein, e: Einrückung }
  function python(skripte, liste) {
    const Z = [];
    const zeile = (e, t, id) => Z.push({ e, t, id });
    // m: so viele Wiederholungen mit fester Anzahl stecken schon ineinander. Jede bekommt ihren eigenen Zähler
    const block = (K, e, m = 0) => {
      if (!K.length) return zeile(e, "pass", null);
      K.forEach(x => {
        const { b, w, k, id } = x;
        if (b == "mal") {
          zeile(e, `for ${"ijkmn"[m] || "i"} in range(${py(w[0], liste)}):`, id);
          block(k[0], e + 1, m + 1);
        } else if (b == "solange") {
          zeile(e, `while ${py(w[0], liste)}:`, id);
          block(k[0], e + 1, m);
        } else if (b == "immer") {
          zeile(e, "while True:", id);
          block(k[0], e + 1, m);
        } else if (b == "falls" || b == "sonst") {
          zeile(e, `if ${py(w[0], liste)}:`, id);
          block(k[0], e + 1, m);
          if (b == "sonst") {
            zeile(e, "else:", id + "s");
            block(k[1], e + 1, m);
          }
        } else if (b == "setze") {
          zeile(e, `${w[0] || "___"} = ${py(w[1], liste)}`, id);
        } else if (b == "aendere") {
          const n = w[1];
          const minus = typeof n == "number" && n < 0;
          zeile(
            e,
            `${w[0] || "___"} = ${w[0] || "___"} ${minus ? "-" : "+"} ${minus ? -n : py(n, liste, 5)}`,
            id,
          );
        } else {
          zeile(e, ruf(x, liste), id);
        }
      });
    };
    const S = skripte.filter(s => s.b == "start");
    S.forEach((s, i) => {
      if (i) zeile(0, "", null);
      if (s.k[0].length) block(s.k[0], 0);
    });
    skripte
      .filter(s => s.b != "start")
      .forEach(s => {
        if (Z.length) zeile(0, "", null);
        zeile(0, `def ${B[s.b].def}${s.b == "taste" ? "_" + s.w[0] : ""}():`, s.id);
        const V = new Set();
        jeder(s.k[0], x => ["setze", "aendere"].includes(x.b) && x.w[0] && V.add(x.w[0]));
        if (V.size) zeile(1, "global " + [...V].join(", "), null);
        block(s.k[0], 1);
      });
    return Z;
  }
  const pythonText = (skripte, liste) =>
    python(skripte, liste)
      .map(z => "    ".repeat(z.e) + z.t)
      .join("\n");

  /* ---------- Python -> Bausteine ---------- */
  class Fehler extends Error {
    constructor(m, zeile) {
      super(m);
      this.zeile = zeile;
    }
  }
  /* welt: raster, spur, buehne oder arena
     o.erlaubt: Kürzel, die es in dieser Aufgabe gibt (ohne Angabe: alle), o.liste: eigene Auswahllisten */
  function ausPython(quelle, welt, o = {}) {
    const da = new Set(inWelt(welt));
    const liste = o.liste || {};
    const F = (m, z) => {
      throw new Fehler(m, z);
    };
    let baum;
    try {
      baum = PYTHON.lies(quelle);
    } catch (e) {
      if (e instanceof PYTHON.Fehler) F(e.message, e.zeile);
      throw e;
    }
    const mach = (b, w, k, z) => {
      if (o.erlaubt && !o.erlaubt.has(b)) {
        F(
          B[b].ruf
            ? `Den Befehl ${B[b].ruf}() gibt es in dieser Aufgabe nicht.`
            : `Den Baustein „${B[b].t.replace(/\{.*?\}/g, "…")}“ gibt es in dieser Aufgabe nicht.`,
          z,
        );
      }
      return neu(b, w, k, liste);
    };
    // Befehle: gleicher Name, passende Zahl von Angaben in der Klammer
    const befehl = (n, frage) => {
      if (n.a.n != "name") F("Diesen Befehl kenne ich nicht.", n.z);
      const alle = [...da].filter(b => B[b].ruf == n.a.w);
      if (!alle.length) {
        const nah = [...da].map(b => B[b].ruf).find(r => r && r.toLowerCase() == n.a.w.toLowerCase());
        F(
          nah
            ? `Achte auf Groß- und Kleinschreibung: ${nah}()`
            : `Den Befehl ${n.a.w}() gibt es hier nicht. Schau in die Liste der Bausteine.`,
          n.z,
        );
      }
      const b =
        alle.find(b => B[b].felder.length == n.A.length && (!o.erlaubt || o.erlaubt.has(b))) ||
        alle.find(b => B[b].felder.length == n.A.length);
      if (!b) {
        const soll = B[alle[0]].felder.length;
        F(
          soll
            ? `In der Klammer von ${n.a.w}(…) ${soll == 1 ? "fehlt eine Angabe" : `braucht es ${soll} Angaben`}.`
            : `${n.a.w}() braucht nichts in der Klammer.`,
          n.z,
        );
      }
      const ist = B[b].form;
      if (frage && ist == "satz") F(`${n.a.w}() ist ein Befehl und liefert keinen Wert.`, n.z);
      if (!frage && ist != "satz")
        F(`${n.a.w}() liefert nur einen Wert. Benutze ihn in einer Bedingung.`, n.z);
      return mach(
        b,
        B[b].felder.map(([a, l], i) => {
          const x = n.A[i];
          if (a == "w") {
            const L = liste[l] || WAHL[l];
            const w = x.n == "wert" ? x.w : undefined;
            const e =
              typeof w == "boolean"
                ? L.find(e => e[2] == (w ? "True" : "False"))
                : L.find(e => e[0] == w || e[2] == JSON.stringify(w));
            if (!e) {
              F(
                `In der Klammer von ${n.a.w}(…) steht eine von diesen Angaben: ${L.map(e => e[2] || `"${e[0]}"`).join(", ")}`,
                n.z,
              );
            }
            return e[0];
          }
          return wert(x, a);
        }),
        undefined,
        n.z,
      );
    };
    // art: z Zahl, s Text oder Zahl, j Bedingung
    const wert = (n, art) => {
      if (n.n == "wert") {
        const w = n.w !== null && typeof n.w == "object" ? n.w.v : n.w;
        if (typeof w == "boolean") F(`${w ? "True" : "False"} passt hier nicht.`, n.z);
        if (art == "j") F("Hier gehört eine Bedingung hin, die wahr oder falsch ist.", n.z);
        if (typeof w == "string" && art == "z") F("Hier gehört eine Zahl hin, kein Text.", n.z);
        return w;
      }
      if (n.n == "name") {
        if (art == "j") F(`Hinter ${n.w} fehlt ein Vergleich oder eine Klammer.`, n.z);
        return mach("wert", [n.w], undefined, n.z);
      }
      if (n.n == "vorz" && n.o == "-" && n.a.n == "wert") return -wert(n.a, "z");
      if (n.n == "rechne") {
        if (!"+-*/".includes(n.o)) F(`Das Rechenzeichen ${n.o} gibt es hier nicht.`, n.z);
        return mach("rechne", [wert(n.a, "z"), n.o, wert(n.b, "z")], undefined, n.z);
      }
      if (n.n == "vgl") {
        if (n.R.length > 1) F("Vergleiche immer nur zwei Werte.", n.z);
        const e = WAHL.vergleich.find(e => e[2] == n.R[0][0]);
        if (!e) F(`${n.R[0][0]} gibt es hier nicht.`, n.z);
        return mach("vergleich", [wert(n.a, "s"), e[0], wert(n.R[0][1], "s")], undefined, n.z);
      }
      if (n.n == "and" || n.n == "or") {
        return mach("und", [wert(n.a, "j"), n.n == "and" ? "und" : "oder", wert(n.b, "j")], undefined, n.z);
      }
      if (n.n == "not") return mach("nicht", [wert(n.a, "j")], undefined, n.z);
      if (n.n == "ruf") {
        const x = befehl(n, true);
        if (art == "j" && B[x.b].form != "frage")
          F(`Hinter ${n.a.w}() fehlt ein Vergleich, zum Beispiel > 1.`, n.z);
        if (art != "j" && B[x.b].form == "frage")
          F(`${n.a.w}() ist wahr oder falsch und passt hier nicht.`, n.z);
        return x;
      }
      F("Das gibt es in der Blockwerkstatt nicht.", n.z);
    };
    const folge = K => K.flatMap(satz);
    const satz = n => {
      if (n.n == "pass" || n.n == "global") return [];
      if (n.n == "for") {
        if (n.e.n != "ruf" || n.e.a.w != "range" || n.e.A.length != 1) {
          F("Hier geht nur eine Wiederholung mit fester Anzahl: for i in range(4):", n.z);
        }
        return [mach("mal", [wert(n.e.A[0], "z")], [folge(n.k)], n.z)];
      }
      if (n.n == "while") {
        if (n.b.n == "wert" && n.b.w === true) return [mach("immer", [], [folge(n.k)], n.z)];
        return [mach("solange", [wert(n.b, "j")], [folge(n.k)], n.z)];
      }
      if (n.n == "if") {
        const [[b, k, z], ...rest] = n.W;
        const s = rest.length ? [{ ...n, W: rest, z: rest[0][2] }] : n.sonst;
        return [mach(s ? "sonst" : "falls", [wert(b, "j")], s ? [folge(k), folge(s)] : [folge(k)], z || n.z)];
      }
      if (n.n == "setze") {
        if (n.Z.length > 1 || n.Z[0].n != "name") F("Links vom = steht genau ein Name.", n.z);
        const v = n.Z[0].w;
        const a = n.w;
        const um = o.erlaubt ? o.erlaubt.has("aendere") : true;
        if (um && a.n == "rechne" && "+-".includes(a.o) && a.a.n == "name" && a.a.w == v) {
          const x = wert(a.b, "z");
          if (a.o == "+") return [mach("aendere", [v, x], undefined, n.z)];
          if (typeof x == "number") return [mach("aendere", [v, -x], undefined, n.z)];
        }
        return [mach("setze", [v, wert(a, "s")], undefined, n.z)];
      }
      if (n.n == "dazu") {
        if (n.ziel.n != "name" || !"+-".includes(n.o)) F("Hier gehen nur += und -=.", n.z);
        const x = wert(n.w, "z");
        if (n.o == "-" && typeof x != "number") F("Schreib es ausführlich: punkte = punkte - …", n.z);
        return [mach("aendere", [n.ziel.w, n.o == "-" ? -x : x], undefined, n.z)];
      }
      if (n.n == "tu") {
        if (n.e.n == "ruf") return [befehl(n.e, false)];
        if (n.e.n == "name" && [...da].some(b => B[b].ruf == n.e.w)) {
          F(`Hinter ${n.e.w} fehlen die Klammern: ${n.e.w}()`, n.z);
        }
        F("In dieser Zeile steht kein Befehl.", n.z);
      }
      if (n.n == "def") F("Ereignisse dürfen nicht im Inneren stehen.", n.z);
      F("Das gibt es in der Blockwerkstatt nicht.", n.z);
    };
    const oben = [];
    const skripte = [];
    baum.k.forEach(n => {
      if (n.n != "def") return oben.push(...satz(n));
      const t = /^bei_taste_(\w+)$/.exec(n.name);
      const h = n.name == "beim_klick" ? "klick" : t && WAHL.taste.some(e => e[0] == t[1]) ? "taste" : "";
      if (!h || !da.has(h)) F(`Das Ereignis ${n.name} gibt es hier nicht.`, n.z);
      skripte.push(mach(h, h == "taste" ? [t[1]] : [], [folge(n.k)], n.z));
    });
    if (oben.length || !skripte.length) skripte.unshift(neu("start", [], [oben]));
    return skripte;
  }

  // Kurzform für Paletten und kleine Beispiele: "vor", ["mal", 4], ["solange", "frei"]
  function ausListe(e, liste) {
    const [b, ...w] = Array.isArray(e) ? e : [e];
    if (!B[b]) throw new Error("Unbekannter Baustein: " + b);
    // ["falls", "frei"] und ["mal", "anzahl"]: Ein Name im Feld ist auch ein Baustein, wenn er dort hineinpasst
    const passt = (x, f) =>
      typeof x == "string" &&
      B[x] &&
      (f == "j" ? B[x].form == "frage" : "zs".includes(f) && B[x].form == "zahl");
    return neu(
      b,
      w.map((x, i) => (Array.isArray(x) || passt(x, B[b].felder[i]?.[0]) ? ausListe(x, liste) : x)),
      undefined,
      liste,
    );
  }

  return {
    B,
    WAHL,
    WELT,
    inWelt,
    neu,
    neuId,
    istBaustein,
    jeder,
    kopie,
    zaehle,
    python,
    pythonText,
    ausPython,
    ausListe,
    komma,
    Fehler,
    gueltig: n => TEXT_JA.test(n),
    vergeben: n => VERGEBEN.has(n),
  };
})();

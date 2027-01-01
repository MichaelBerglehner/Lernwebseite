/* Python-Werkstatt, Teil 5: Pythia, die Dolmetscherin. Hier stehen alle deutschen Erklärungen.

   PY.erklaere(Fehler, Text)   { t: Was ist los?, h: Was hilft?, k: Käfer für die Sammlung, stelle: [Zeile, von, bis] }
   PY.sagt(Ereignis, Text, L)  ein Satz zu dem Schritt, der gerade erledigt wurde
   PY.vorher(Ereignis, Text)   bei „vor“ aufrufen: merkt sich, welche Werte in der Rechnung stehen
   PY.hinweise(Baum)           [{ zeile, t }]: erlaubt, aber vermutlich nicht so gemeint
   PY.KAEFER                   die Käfersammlung: { n: Name, art: Fehlerart, t: Was macht er?, h: Was hilft? }

   Einen Satz ändern: Unten in ERKLAERT nach dem Wortlaut suchen. d enthält Angaben zum Fehler, zum Beispiel d.name.
   ERKLAERT hat zu jedem Kürzel eine Funktion, die [Was ist los?, Was hilft?] zurückgibt. */
{
  const {
    repr,
    typname,
    Liste,
    Tupel,
    Woerterbuch,
    Menge,
    Funktion,
    Eingebaut,
    Klasse,
    Modul,
    Methode,
    ENDE,
  } = PY;
  const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const c = t => `<code>${esc(t)}</code>`;
  const kurz = (t, n = 60) => ([...t].length > n ? [...t].slice(0, n - 1).join("") + "…" : t);

  // Wie heißt das auf Deutsch? Für Sätze wie „Links steht ein Text, rechts eine ganze Zahl“
  const ART = {
    int: "eine ganze Zahl",
    float: "eine Kommazahl",
    str: "ein Text",
    bool: "ein Wahrheitswert",
    list: "eine Liste",
    tuple: "ein Tupel",
    dict: "ein Wörterbuch",
    set: "eine Menge",
    range: "ein Zahlenbereich",
    NoneType: "nichts (None)",
    function: "eine Funktion",
    method: "eine Methode",
    builtin_function_or_method: "eine Funktion",
    module: "ein Modul",
    type: "ein Datentyp",
  };
  const art = n => ART[n] || c(n);
  PY.artname = n =>
    ({
      int: "Ganzzahl",
      float: "Kommazahl",
      str: "Text",
      bool: "Wahrheitswert",
      list: "Liste",
      tuple: "Tupel",
      dict: "Wörterbuch",
      set: "Menge",
      range: "Bereich",
      NoneType: "nichts",
      function: "Funktion",
      type: "Datentyp",
      module: "Modul",
    })[n] || n;

  // prettier-ignore
  const NACH = { if: "nach if", elif: "nach elif", else: "nach else", for: "nach for", while: "nach while", def: "nach def", class: "nach class", try: "nach try", except: "nach except", finally: "nach finally" };
  const PAAR = { "(": ")", "[": "]", "{": "}" };
  const zahlwort = n => ["null", "ein", "zwei", "drei", "vier", "fünf", "sechs"][n] ?? n;
  const werte = n => `${n == 1 ? "einen Wert" : zahlwort(n) + " Werte"}`;
  const aufzaehlen = L => (L.length < 2 ? L.join("") : L.slice(0, -1).join(", ") + " und " + L.at(-1));

  const ERKLAERT = {
    /* ---------- Satzbau ---------- */
    doppelpunkt: d => [
      `Hier fehlt ein Doppelpunkt.`,
      `${NACH[d.was] ? NACH[d.was][0].toUpperCase() + NACH[d.was].slice(1) : "Dort"} endet die Zeile immer mit ${c(":")}. Er sagt mir: Gleich kommt etwas Eingerücktes.`,
    ],
    then: () => [
      `Das Wort ${c("then")} kenne ich nicht.`,
      `In Python reicht ein Doppelpunkt: ${c("if x > 5:")}`,
    ],
    geschweift: () => [
      "Geschweifte Klammern gehören zu anderen Programmiersprachen.",
      `Ich brauche einen Doppelpunkt am Ende der Zeile. Was dazugehört, rückst du darunter ein.`,
    ],
    "else-if": () => [
      `${c("else if")} heißt in Python ${c("elif")}.`,
      `Schreib ${c("elif …:")} in diese Zeile.`,
    ],
    "else-bedingung": () => [
      `Hinter ${c("else")} steht keine Bedingung.`,
      `${c("else:")} heißt: in allen anderen Fällen. Für eine weitere Bedingung nimmst du ${c("elif …:")}`,
    ],
    "else-zeile": () => [
      `${c("else")} braucht eine eigene Zeile.`,
      "Schreib es darunter, genauso weit links wie das if.",
    ],
    "nach-else": d => [
      `Nach ${c("else")} kann kein ${c(d.was)} mehr kommen.`,
      `${c("else")} ist immer das Letzte. Tausch die Reihenfolge.`,
    ],
    "gleich-vergleich": () => [
      `Ein einzelnes ${c("=")} speichert einen Wert. Hier willst du aber vergleichen.`,
      `Zum Vergleichen brauchst du zwei: ${c("==")}`,
    ],
    "gleich-abstand": () => [
      "Zwischen den beiden Gleichheitszeichen darf kein Leerzeichen stehen.",
      `Schreib sie direkt nebeneinander: ${c("==")}`,
    ],
    "vergleich-verdreht": d => [
      `Das Zeichen ${c(d.was)} kenne ich nicht.`,
      {
        "=>": `Größer oder gleich schreibt man ${c(">=")}. Man schreibt es so, wie man es spricht.`,
        "=<": `Kleiner oder gleich schreibt man ${c("<=")}. Man schreibt es so, wie man es spricht.`,
        "<>": `Ungleich schreibt man ${c("!=")}`,
        "===": `Zwei Gleichheitszeichen reichen: ${c("==")}`,
      }[d.was] || `Es gibt ${c("==")}, ${c("!=")}, ${c("<")}, ${c(">")}, ${c("<=")} und ${c(">=")}`,
    ],
    "klammer-offen": d => [
      `Diese Klammer ${c(d.auf)} wird nie geschlossen.`,
      `Zähl nach: Zu jeder ${c(d.auf)} gehört eine ${c(PAAR[d.auf])}. Bei ${c("int(input(…))")} sind es zwei am Ende.`,
    ],
    "klammer-zu-viel": d => [
      `Diese Klammer ${c(d.zu)} hat keine Partnerin.`,
      "Lösch sie, oder ergänze weiter vorne die öffnende Klammer.",
    ],
    "klammer-falsch": d => [
      `Die Klammern passen nicht zusammen: ${c(d.auf)} und ${c(d.zu)}`,
      `Wer mit ${c(d.auf)} anfängt, hört mit ${c(PAAR[d.auf])} auf.`,
    ],
    "text-offen": d => [
      "Dieser Text hört nicht auf.",
      d.anders
        ? `Am Anfang steht ${c(d.ende)}, am Ende ein anderes Zeichen. Nimm beide Male dasselbe.`
        : `Am Ende fehlt ein Anführungszeichen ${c(d.ende)}${d.klammer ? ", noch vor der Klammer" : ""}.`,
    ],
    "text-offen-3": d => [
      `Dieser Text beginnt mit ${c(d.ende)} und hört nie auf.`,
      `Setz ans Ende auch ${c(d.ende)}`,
    ],
    anfuehrung: d => [
      `${c(d.zeichen)} ist für mich kein Anführungszeichen.`,
      `Das kommt oft von Word oder vom Tablet. Nimm die geraden: ${c('"')} (Umschalt + 2) oder ${c("'")} (Umschalt + #).`,
    ],
    vergleich: d => [
      `Das Zeichen ${c(d.zeichen)} kenne ich nicht.`,
      `Schreib ${c({ "≤": "<=", "≥": ">=", "≠": "!=" }[d.zeichen])}`,
    ],
    rechen: d => [
      `Das Rechenzeichen ${c(d.zeichen)} kenne ich nicht.`,
      `Schreib ${c({ "×": "*", "·": "*", "÷": "/" }[d.zeichen] || "-")}`,
    ],
    hoch: d => [
      `Hochzahlen wie ${c(d.zeichen)} kenne ich nicht.`,
      `Hoch schreibt man mit zwei Sternen: ${c("x ** 2")}`,
    ],
    fremd: d => [
      `Mit dem Zeichen ${c(d.zeichen)} kann ich hier nichts anfangen.`,
      "Gehört es zu einem Text? Dann muss es zwischen Anführungszeichen stehen.",
    ],
    ausruf: () => [
      `Ein einzelnes ${c("!")} kenne ich nicht.`,
      `Nicht heißt ${c("not")}, ungleich heißt ${c("!=")}`,
    ],
    "und-zeichen": () => [
      `${c("&&")} gehört zu einer anderen Sprache.`,
      `Bei mir heißt es einfach ${c("and")}`,
    ],
    "oder-zeichen": () => [
      `${c("||")} gehört zu einer anderen Sprache.`,
      `Bei mir heißt es einfach ${c("or")}`,
    ],
    backslash: () => [
      "Hinter dem umgekehrten Schrägstrich darf nichts mehr stehen.",
      "Vermutlich brauchst du ihn gar nicht. Lösch ihn.",
    ],
    "ziffer-name": d => [
      `${c(d.zahl + d.name)} kann ich nicht lesen.`,
      `Ein Name darf nicht mit einer Ziffer beginnen. Oder fehlt ein Malzeichen? ${c(d.zahl + " * " + d.name)}`,
    ],
    "mal-fehlt": () => [
      "Zwischen Zahl und Name fehlt etwas.",
      `In Mathe darf man das Malzeichen weglassen, bei mir nicht: ${c("2 * x")}`,
    ],
    "null-vorne": d => [
      `Eine Zahl darf nicht mit 0 anfangen: ${c(d.zahl)}`,
      `Schreib ${c(d.zahl.replace(/^0+/, ""))}, oder mach mit Anführungszeichen einen Text daraus.`,
    ],
    "name-leerzeichen": d => [
      "Ein Name darf kein Leerzeichen enthalten.",
      `Verbinde die Wörter mit einem Unterstrich: ${c(d.name)}`,
    ],
    "print-klammern": d => [`Bei ${c(d.was)} gehört alles in Klammern.`, `So geht es: ${c(d.was + '("…")')}`],
    "range-klammern": () => ["Hinter range fehlen die Klammern.", `So geht es: ${c("range(5)")}`],
    "komma-fehlt": () => [
      "Zwischen diesen beiden Teilen fehlt etwas.",
      `Meistens ist es ein Komma: ${c('print("Alter:", alter)')}. Steht vielleicht mitten im Text ein Anführungszeichen?`,
    ],
    deutsch: d => [
      `${c(d.was)} verstehe ich nicht. Ich kann nur Python.`,
      `Das passende Wort heißt ${c(d.statt)}`,
    ],
    "wort-als-name": d => [
      `${c(d.was)} hat in Python schon eine feste Bedeutung.`,
      "Für eine Variable oder Funktion brauchst du einen anderen Namen.",
    ],
    "python-wort": d => [
      `${c(d.was)} passt an dieser Stelle nicht.`,
      `${c(d.was)} ist ein festes Python-Wort. Als Name darf es nicht vorkommen.`,
    ],
    "name-fehlt": () => [
      "Hier erwarte ich einen Namen.",
      "Namen bestehen aus Buchstaben, Ziffern und Unterstrichen.",
    ],
    "wert-fehlt": () => [`Rechts vom ${c("=")} fehlt der Wert.`, `Zum Beispiel: ${c("alter = 14")}`],
    "rechts-fehlt": d => [
      `Hinter ${c(d.was)} fehlt etwas.`,
      "Die Rechnung oder Bedingung ist noch nicht zu Ende.",
    ],
    "bedingung-fehlt": d => [
      `Hinter ${c(d.was)} fehlt die Bedingung.`,
      `Zum Beispiel: ${c(d.was + " temperatur < 24:")}`,
    ],
    "for-in": () => [
      `In dieser Schleife fehlt das Wort ${c("in")}.`,
      `So sieht sie aus: ${c("for i in range(5):")}`,
    ],
    "for-gleich": () => [
      "So sehen Schleifen in anderen Sprachen aus.",
      `Bei mir geht es so: ${c("for i in range(1, 6):")}`,
    ],
    "for-variable": () => [
      `Hinter ${c("for")} brauche ich zuerst einen Namen zum Zählen.`,
      `So sieht es aus: ${c("for i in range(5):")}`,
    ],
    "for-womit": () => [
      `Hinter ${c("in")} fehlt, was ich durchgehen soll.`,
      `Zum Beispiel ${c("range(5)")} oder eine Liste.`,
    ],
    "plus-plus": d => [`${c(d.was + d.was)} gibt es in Python nicht.`, `Schreib ${c("i " + d.was + "= 1")}`],
    "ziel-falsch": d => [
      d.art == "zwei" || d.art == "eins"
        ? `Links vom ${c("=")} steht eine Rechnung. Dort darf nur ein Name stehen.`
        : d.art == "zahl" || d.art == "text"
          ? `Links vom ${c("=")} steht ein fester Wert. Dem kann ich nichts zuweisen.`
          : d.art == "ruf"
            ? `Links vom ${c("=")} steht ein Aufruf. Dort darf nur ein Name stehen.`
            : `Das kann nicht links vom ${c("=")} stehen.`,
      `Zuerst der Name, dann der Wert: ${c("alter = 14")}. Zum Vergleichen nimmst du ${c("==")}`,
    ],
    "leerer-block": d => [
      d.ende ? `Unter Zeile ${d.zeile} fehlt noch etwas.` : "Diese Zeile muss eingerückt sein.",
      `Was zu ${c(d.was)} in Zeile ${d.zeile} gehört, steht darunter und vier Leerzeichen weiter rechts. Das macht die Tab-Taste.`,
    ],
    "zu-weit": () => [
      "Diese Zeile ist zu weit eingerückt.",
      `Eingerückt wird nur nach einem Doppelpunkt. Umschalt + Tab schiebt die Zeile zurück.`,
    ],
    "einrueckung-passt-nicht": () => [
      "Diese Einrückung passt zu keiner Zeile darüber.",
      "Zeilen, die zusammengehören, beginnen genau untereinander. Nimm immer vier Leerzeichen.",
    ],
    "ohne-kopf": d => [
      `Zu diesem ${c(d.was)} fehlt das ${c({ except: "try", finally: "try" }[d.was] || "if")}.`,
      `Es muss genauso weit links stehen wie das ${c({ except: "try", finally: "try" }[d.was] || "if")} darüber, und dazwischen darf nichts anderes kommen.`,
    ],
    "ohne-def": () => [
      `${c("return")} geht nur in einer Funktion.`,
      `Ist die Zeile richtig eingerückt? Sie muss unter ${c("def …:")} stehen.`,
    ],
    "ohne-schleife": d => [`${c(d.was)} geht nur in einer Schleife.`, "Ist die Zeile weit genug eingerückt?"],
    "def-klammern": d => [
      `Hinter dem Namen ${c(d.name)} fehlen die Klammern.`,
      `Auch wenn nichts hineingehört: ${c(`def ${d.name}():`)}`,
    ],
    "def-name": () => [
      `Hinter ${c("def")} fehlt der Name der Funktion.`,
      `Zum Beispiel: ${c("def begruesse():")}`,
    ],
    "parameter-wert": () => [
      "In der Klammer stehen Namen, keine Werte.",
      `Die Werte kommen erst beim Aufruf: ${c("def quadrat(x):")} und später ${c("quadrat(5)")}`,
    ],
    "parameter-doppelt": d => [
      `Der Name ${c(d.name)} kommt zweimal vor.`,
      "Jeder Parameter braucht einen eigenen Namen.",
    ],
    "parameter-reihe": d => [
      `${c(d.name)} steht hinter einem Parameter mit festem Startwert.`,
      "Parameter mit = kommen immer zuletzt.",
    ],
    "reihenfolge-werte": () => [
      "Werte ohne Namen müssen vor den Werten mit Namen stehen.",
      `Zum Beispiel: ${c('print("a", "b", sep="-")')}`,
    ],
    "gleich-im-ruf": () => [`Hier ist ein ${c("=")} zu viel.`, `Zum Vergleichen nimmst du ${c("==")}`],
    "global-wert": d => [
      `Hinter ${c("global")} steht nur der Name.`,
      `Schreib zwei Zeilen: ${c("global " + d.name)} und darunter ${c(d.name + " = …")}`,
    ],
    "global-spaet": d => [
      `${c("global " + d.name)} kommt zu spät.`,
      "Schreib es ganz an den Anfang der Funktion.",
    ],
    "wennaus-else": () => [
      `Hier fehlt noch ein ${c("else")}.`,
      `In einer Zeile braucht es beide Teile: ${c('"ja" if x > 5 else "nein"')}`,
    ],
    "dict-doppelpunkt": () => [
      "In geschweiften Klammern gehört zu jedem Schlüssel ein Wert.",
      `Zum Beispiel: ${c('{"Kai": 12}')}`,
    ],
    "import-was": () => [`Hinter ${c("import")} fehlt der Name.`, `Zum Beispiel: ${c("import random")}`],
    "from-import": d => [
      `Hier fehlt das Wort ${c("import")}.`,
      `Zum Beispiel: ${c(`from ${d.modul} import …`)}`,
    ],
    "try-allein": () => [
      `Zu ${c("try")} gehört immer ein ${c("except")}.`,
      "Dort steht, was ich bei einem Fehler tun soll.",
    ],
    "f-klammer": () => [
      "In diesem f-Text stimmt etwas mit den geschweiften Klammern nicht.",
      `Jede ${c("{")} braucht eine ${c("}")}: ${c('f"Hallo {name}!"')}`,
    ],
    "f-leer": () => [
      "In den geschweiften Klammern steht nichts.",
      `Schreib den Namen einer Variable hinein: ${c('f"Hallo {name}!"')}`,
    ],
    "index-leer": () => [
      "In den eckigen Klammern fehlt die Nummer.",
      `Das erste Element ist ${c("liste[0]")}`,
    ],
    "del-was": () => [`Hinter ${c("del")} muss ein Name stehen.`, `Zum Beispiel ${c("del liste[0]")}`],
    luecke: () => ["Hier ist noch eine Lücke.", "Klick auf die gelbe Lücke und schreib hinein, was fehlt."],
    "kann-nicht": d => [
      `${c(d.was)} gibt es im echten Python, hier in der Werkstatt aber nicht.`,
      "Für alle Aufgaben hier brauchst du es nicht.",
    ],
    komplex: () => ["Zahlen mit j kann die Werkstatt nicht.", "Lass das j weg."],
    syntax: d => [
      d.was
        ? `An dieser Stelle verstehe ich ${c(kurz(d.was, 20))} nicht.`
        : "Diese Zeile verstehe ich nicht.",
      "Lies sie Zeichen für Zeichen. Fehlt ein Komma, eine Klammer oder ein Anführungszeichen? Manchmal steckt der Fehler schon in der Zeile darüber.",
    ],

    /* ---------- Namen ---------- */
    name: d =>
      d.modul && d.modul != d.name
        ? [
            `${c(d.name)} kenne ich nicht.`,
            `Es gehört zum Modul ${c(d.modul)}. Schreib ganz oben: ${c(`from ${d.modul} import ${d.name}`)}`,
          ]
        : d.modul
          ? [`Das Modul ${c(d.name)} ist noch nicht geladen.`, `Schreib ganz oben: ${c("import " + d.name)}`]
          : d.aehnlich
            ? [
                `${c(d.name)} kenne ich nicht.`,
                `Meinst du ${c(d.aehnlich)}?${d.aehnlich.toLowerCase() == d.name.toLowerCase() ? " Groß- und Kleinschreibung zählt." : " Achte auf jeden Buchstaben."}`,
              ]
            : d.unten
              ? [
                  `${c(d.name)} kenne ich noch nicht.`,
                  `Der Name bekommt erst in Zeile ${d.unten} einen Wert. Ich lese aber von oben nach unten.`,
                ]
              : d.nurIn
                ? [
                    `${c(d.name)} gibt es nur in der Funktion ${c(d.nurIn)}.`,
                    `Draußen kennt das niemand. Gib den Wert mit ${c("return")} heraus.`,
                  ]
                : [
                    `${c(d.name)} kenne ich nicht.`,
                    `Soll es ein Text sein? Dann gehört es zwischen Anführungszeichen: ${c(`"${d.name}"`)}. Soll es eine Variable sein? Dann braucht sie vorher einen Wert.`,
                  ],
    "name-spaeter": d => [
      `${c(d.name)} hat hier noch keinen Wert.`,
      d.aussen
        ? `Weil die Funktion ${c(d.name)} selbst verändert, ist es darin ein eigener, neuer Name. Gib den Wert als Parameter hinein und mit ${c("return")} wieder heraus.`
        : `In der Funktion bekommt ${c(d.name)} erst später oder nur manchmal einen Wert.`,
    ],
    merkmal: d =>
      d.art == "NoneType"
        ? [
            `Vor dem Punkt steht nichts (${c("None")}).`,
            `Hast du vielleicht ${c("liste = liste.sort()")} geschrieben? ${c("sort")}, ${c("append")} und ${c("reverse")} ändern die Liste selbst und geben nichts zurück.`,
          ]
        : d.art == "module"
          ? [
              `Im Modul ${c(d.modul)} gibt es kein ${c(d.n)}.`,
              d.aehnlich ? `Meinst du ${c(d.aehnlich)}?` : "Schau im Spickzettel nach, wie es genau heißt.",
            ]
          : d.art == "list" && ["add", "push", "hinzufügen", "dazu"].includes(d.n)
            ? [
                `Listen kennen kein ${c(d.n)}.`,
                `Etwas hinten anhängen heißt ${c("append")}: ${c("liste.append(5)")}`,
              ]
            : ["size", "length", "lenght", "laenge", "länge"].includes(d.n) && ["list", "str"].includes(d.art)
              ? [
                  `${c("." + d.n)} gibt es nicht.`,
                  `Die Länge bekommst du so: ${c(d.art == "list" ? "len(liste)" : "len(text)")}`,
                ]
              : [
                  `${art(d.art)[0].toUpperCase() + art(d.art).slice(1)} kann kein ${c(d.n)}.`,
                  d.aehnlich
                    ? `Meinst du ${c(d.aehnlich)}?`
                    : "Steht vor dem Punkt wirklich das, was du denkst? Lass es dir mit print zeigen.",
                ],

    /* ---------- Datentypen ---------- */
    "plus-art": d => {
      const [a, b] = [d.a, d.b];
      const zahl = x => x == "int" || x == "float";
      if ((a == "str" && zahl(b)) || (zahl(a) && b == "str"))
        return [
          "Text und Zahl kann ich nicht zusammenzählen.",
          `Willst du rechnen? Dann mach aus dem Text eine Zahl: ${c("int(…)")}. Willst du einen Satz ausgeben? Dann nimm in ${c("print")} ein Komma statt ${c("+")}`,
        ];
      if (a == "NoneType" || b == "NoneType")
        return [
          `Auf einer Seite vom ${c("+")} steht nichts (${c("None")}).`,
          `Kommt der Wert aus einer eigenen Funktion? Dann fehlt dort ein ${c("return")}.`,
        ];
      return [
        `Links vom ${c("+")} steht ${art(a)}, rechts ${art(b)}. Das passt nicht zusammen.`,
        a == "list"
          ? `Ein einzelnes Element hängst du mit ${c("append")} an.`
          : "Beide Seiten müssen zueinander passen.",
      ];
    },
    "rechen-art": d =>
      d.b === undefined
        ? [
            `${c(d.op)} braucht eine Zahl, hier steht aber ${art(d.a)}.`,
            `Mach zuerst mit ${c("int(…)")} oder ${c("float(…)")} eine Zahl daraus.`,
          ]
        : [
            `Mit ${c(d.op)} kann ich nur Zahlen verrechnen. Hier ${d.a == d.b ? `stehen auf beiden Seiten keine Zahlen` : `steht links ${art(d.a)}, rechts ${art(d.b)}`}.`,
            d.a == "NoneType" || d.b == "NoneType"
              ? `${c("None")} heißt: nichts. Fehlt in einer Funktion ein ${c("return")}?`
              : d.a == "str" || d.b == "str"
                ? `Eingaben sind immer Text. Mach mit ${c("int(…)")} oder ${c("float(…)")} eine Zahl daraus.`
                : "Lass dir die Werte vorher mit print zeigen.",
          ],
    "text-mal": () => [
      "So kann ich einen Text nicht malnehmen.",
      `Ein Text mal eine ganze Zahl geht: ${c('"-" * 20')}. Zum Rechnen brauchst du ${c("int(…)")} oder ${c("float(…)")}`,
    ],
    "vergleich-art": d => [
      `Ich soll ${art(d.a)} und ${art(d.b)} vergleichen. Was davon größer ist, kann niemand sagen.`,
      d.a == "str" || d.b == "str"
        ? `Eingaben sind immer Text. Mach mit ${c("int(…)")} eine Zahl daraus, bevor du vergleichst.`
        : "Auf beiden Seiten muss etwas Vergleichbares stehen.",
    ],
    "vorzeichen-art": d => [`Vor ${art(d.art)} kann kein ${c(d.op)} stehen.`, "Das geht nur bei Zahlen."],
    "int-text": d => {
      const t = d.x.trim();
      if (!t)
        return [
          "Aus einer leeren Eingabe kann ich keine Zahl machen.",
          "Gib beim nächsten Mal eine Zahl ein.",
        ];
      if (/^[+-]?\d+[.,]\d+$/.test(t))
        return [
          `${c(kurz(repr(d.x)))} ist keine ganze Zahl.`,
          t.includes(",")
            ? `Für Kommazahlen gibt es ${c("float(…)")}. Und statt des Kommas kommt ein Punkt: ${c(t.replace(",", "."))}`
            : `Für Kommazahlen gibt es ${c("float(…)")}`,
        ];
      return [
        `Aus dem Text ${c(kurz(repr(d.x)))} kann ich keine ganze Zahl machen.`,
        `${c("int(…)")} klappt nur, wenn wirklich nur Ziffern dastehen, ohne Euro, Grad oder Buchstaben.`,
      ];
    },
    "float-text": d => [
      `Aus dem Text ${c(kurz(repr(d.x)))} kann ich keine Kommazahl machen.`,
      /^\s*[+-]?\d+,\d+\s*$/.test(d.x)
        ? `Ich rechne mit Punkt statt Komma: ${c(d.x.trim().replace(",", "."))}`
        : `${c("float(…)")} braucht eine Zahl wie ${c("3.5")}`,
    ],
    "wandeln-art": d => [
      `${art(d.art)[0].toUpperCase() + art(d.art).slice(1)} lässt sich nicht mit ${c(d.in + "(…)")} umwandeln.`,
      d.art == "list"
        ? `Nimm ein einzelnes Element: ${c(d.in + "(liste[0])")}`
        : "Das geht nur mit Texten und Zahlen.",
    ],
    "ganze-zahl": d => [
      `${c(d.in + "(…)")} braucht eine ganze Zahl, hier steht ${art(d.art)}.`,
      d.art == "str"
        ? `Eingaben sind immer Text. Schreib ${c("int(input(…))")}`
        : d.art == "float"
          ? `Mach mit ${c("int(…)")} eine ganze Zahl daraus.`
          : "Lass dir den Wert vorher mit print zeigen.",
    ],
    "zahl-noetig": d => [
      `${c(d.name ? d.name + "(…)" : "Das")} braucht eine Zahl, hier steht ${art(d.art)}.`,
      `Mach mit ${c("float(…)")} eine Zahl daraus.`,
    ],
    "text-noetig": d => [
      `${c(d.name.replace(/\(.*$| .*$/, ""))} braucht einen Text, hier steht ${art(d.art)}.`,
      `Setz Anführungszeichen, oder wandle mit ${c("str(…)")} um.`,
    ],
    "join-art": d => [
      `${c("join")} verbindet nur Texte. An Stelle ${d.i} steht ${art(d.art)}.`,
      `Wandle die Zahlen vorher mit ${c("str(…)")} um.`,
    ],
    "nicht-rufbar": d =>
      d.zahl
        ? ["Zwischen Zahl und Klammer fehlt ein Malzeichen.", `Schreib ${c("2 * (3 + 4)")}`]
        : d.eingebaut
          ? [
              `${c(d.name)} ist in deinem Programm keine Funktion mehr, sondern ${art(d.art)}.`,
              `Weiter oben steht ${c(d.name + " = …")}. Nimm dort einen anderen Namen.`,
            ]
          : [
              `Hinter ${art(d.art)} können keine runden Klammern stehen.`,
              "Runde Klammern rufen eine Funktion auf. Für ein Element einer Liste nimmst du eckige.",
            ],
    "keine-teile": d => [
      `${art(d.art)[0].toUpperCase() + art(d.art).slice(1)} hat keine nummerierten Teile.`,
      d.art == "type"
        ? "So heißt schon ein Datentyp. Hast du deine Variable anders genannt?"
        : "Eckige Klammern gehen bei Listen und Texten.",
    ],
    "index-art": d => [
      d.art == "str"
        ? "In den eckigen Klammern steht ein Text. Ich brauche eine Nummer."
        : `In den eckigen Klammern steht ${art(d.art)}. Ich brauche eine ganze Zahl.`,
      `Das erste Element hat die Nummer 0: ${c("liste[0]")}`,
    ],
    fest: d => [
      `${art(d.art)[0].toUpperCase() + art(d.art).slice(1)} lässt sich nicht verändern.`,
      d.art == "str" ? `Bau einen neuen Text, zum Beispiel mit ${c("replace")}` : "Das geht nur bei Listen.",
    ],
    "nicht-durchgehen": d => [
      `${art(d.art)[0].toUpperCase() + art(d.art).slice(1)} kann ich nicht Stück für Stück durchgehen.`,
      d.art == "int"
        ? `Soll es so oft wiederholt werden? Dann schreib ${c("range(…)")} darum.`
        : "Das geht mit Listen, Texten und range.",
    ],
    "len-art": d => [
      `${art(d.art)[0].toUpperCase() + art(d.art).slice(1)} hat keine Länge.`,
      `${c("len")} zählt Zeichen in einem Text oder Elemente in einer Liste.`,
    ],
    "in-text": () => [
      "In einem Text kann ich nur nach Text suchen.",
      `Setz Anführungszeichen: ${c('"5" in text')}`,
    ],
    "schluessel-art": d => [
      `${art(d.art)[0].toUpperCase() + art(d.art).slice(1)} kann kein Schlüssel sein.`,
      "Nimm einen Text oder eine Zahl.",
    ],
    form: d => [
      `Die Angabe ${c(":" + d.form)} verstehe ich nicht.`,
      `Zwei Nachkommastellen bekommst du mit ${c("{preis:.2f}")}`,
    ],
    "form-art": d => [
      `Die Angabe ${c(d.was)} passt nicht zu ${art(d.art).replace("ein ", "einem ").replace("eine ", "einer ")}.`,
      d.art == "str"
        ? `Mach zuerst mit ${c("float(…)")} eine Zahl daraus.`
        : `Für Kommazahlen gibt es ${c(".2f")}`,
    ],
    "form-was": d => [
      `${art(d.art)[0].toUpperCase() + art(d.art).slice(1)} kann ich so nicht formatieren.`,
      "Lass die Angabe hinter dem Doppelpunkt weg.",
    ],
    prozent: () => [
      "Die Werte passen nicht zu den Platzhaltern mit %.",
      `Einfacher geht es so: ${c('f"Hallo {name}!"')}`,
    ],
    "format-klammer": () => [
      "Mit den geschweiften Klammern stimmt etwas nicht.",
      `Einfacher geht es so: ${c('f"Hallo {name}!"')}`,
    ],
    "format-werte": () => ["Es gibt mehr Platzhalter als Werte.", "Zu jedem {} gehört ein Wert."],
    "format-name": d => [
      `Zu ${c("{" + d.name + "}")} fehlt der Wert.`,
      `Einfacher geht es so: ${c('f"Hallo {name}!"')}`,
    ],
    ord: () => [`${c("ord")} braucht genau ein Zeichen.`, `Zum Beispiel ${c('ord("A")')}`],

    /* ---------- Werte ---------- */
    null: () => [
      "Durch null kann man nicht teilen. Ich auch nicht.",
      `Prüf vorher mit ${c("if")}, ob der Teiler 0 ist.`,
    ],
    "index-weit": d => {
      const was = d.was == "string" ? "Der Text hat" : "Die Liste hat";
      const ding = d.was == "string" ? "Zeichen" : d.lang == 1 ? "Element" : "Elemente";
      if (!d.lang)
        return [
          `${d.was == "string" ? "Der Text" : "Die Liste"} ist leer. Es gibt keine Nummer ${d.i}.`,
          "Füll sie zuerst, oder prüf vorher die Länge.",
        ];
      return [
        `Eine Nummer ${d.i} gibt es nicht.`,
        `${was} ${d.lang} ${ding}. Gezählt wird ab 0, die letzte Nummer ist also ${d.lang - 1}.${d.setzen && d.i == d.lang ? ` Zum Anhängen nimmst du ${c("append")}` : ""}`,
      ];
    },
    schluessel: d => [
      `Den Schlüssel ${c(kurz(d.k))} gibt es nicht.`,
      d.menge
        ? "Er steckt nicht in der Menge."
        : d.alle.length
          ? `Es gibt: ${kurz(d.alle.map(esc).join(", "), 90)}`
          : "Das Wörterbuch ist noch leer.",
    ],
    "nicht-gefunden": d => [
      `${c(kurz(d.x))} kommt ${d.art == "str" ? "in dem Text" : "in der Liste"} nicht vor.`,
      `Prüf vorher mit ${c(`if ${kurz(d.x, 20)} in …:`)}`,
    ],
    "pop-leer": () => [
      "Die Liste ist leer. Da gibt es nichts zu holen.",
      `Prüf vorher mit ${c("if liste:")} oder ${c("len(liste) > 0")}`,
    ],
    leer: d => [`${c(d.name)} hat nichts zum Auswählen. Es ist leer.`, "Füll die Liste zuerst."],
    auspacken: d => [
      `Links stehen ${zahlwort(d.n)} Namen, rechts ${d.da == 1 ? "ist nur ein Wert" : `sind es ${zahlwort(d.da)} Werte`}.`,
      "Auf beiden Seiten müssen es gleich viele sein. Kommazahlen schreibt man übrigens mit Punkt.",
    ],
    "auspacken-art": d => [
      `Rechts steht nur ${art(d.art)}, links warten aber ${zahlwort(d.n)} Namen.`,
      "Trenn die Werte mit Kommas.",
    ],
    "leerer-bereich": d => [
      `Von ${esc(d.a)} bis ${esc(d.b)} gibt es keine Zahl.`,
      "Zuerst kommt die kleinere, dann die größere.",
    ],
    "schritt-null": () => [
      "Mit Schrittweite 0 komme ich nie an.",
      `Nimm eine andere Zahl: ${c("range(0, 10, 2)")}`,
    ],
    wurzel: () => [
      "Aus einer negativen Zahl kann ich keine Wurzel ziehen.",
      `Prüf vorher mit ${c("if")}, ob die Zahl positiv ist.`,
    ],
    "mathe-bereich": d => [
      `${c(d.name)} geht mit dieser Zahl nicht.`,
      "Die Zahl liegt außerhalb des erlaubten Bereichs.",
    ],
    probe: d => [`${d.k} verschiedene kann ich nicht ziehen, es gibt nur ${d.n}.`, "Zieh weniger."],
    datum: d => [
      `Dieses Datum gibt es nicht. Der ${d.was} stimmt nicht.`,
      `Die Reihenfolge ist Jahr, Monat, Tag: ${c("date(2027, 2, 26)")}`,
    ],
    "trenner-leer": () => [
      "Zwischen den Anführungszeichen steht nichts. Woran soll ich trennen?",
      `Zum Beispiel an jedem Komma: ${c('text.split(",")')}`,
    ],
    "zu-gross": () => [
      "Diese Zahl wird riesig. Da steige ich aus.",
      "Wächst da etwas in einer Schleife ungebremst?",
    ],
    waehrend: () => [
      "Du veränderst etwas, während ich es durchgehe.",
      `Geh lieber eine Kopie durch: ${c("for x in list(…):")}`,
    ],
    sicher: () => [
      `Bei ${c("assert")} hast du etwas behauptet, das nicht stimmt.`,
      "Entweder ist die Behauptung falsch oder das Programm.",
    ],
    selbst: () => [
      `Diesen Fehler hast du selbst mit ${c("raise")} ausgelöst.`,
      `Mit ${c("try")} und ${c("except")} kannst du ihn abfangen.`,
    ],
    farbe: d => [
      `Die Farbe ${c(d.n)} kenne ich nicht.`,
      d.statt
        ? `Farben heißen auf Englisch: ${c(`"${d.statt}"`)}`
        : `Farben heißen auf Englisch, zum Beispiel ${c('"red"')}, ${c('"green"')} oder ${c('"gold"')}`,
    ],
    "farbe-art": () => [
      "Eine Farbe ist ein Text.",
      `Schreib sie zwischen Anführungszeichen: ${c('pencolor("red")')}`,
    ],
    "happs-wand": () => [
      "Rums! Happs ist gegen ein Hindernis gefahren.",
      `Zähl die Felder nach. Oder lass Happs vorher schauen: ${c("if frei():")}`,
    ],
    "happs-kein-tier": () => [
      "Happs hält den Napf hin, aber hier ist kein Tier.",
      `Er muss auf demselben Feld stehen. Mit ${c("if hungrig():")} kann er vorher nachsehen.`,
    ],
    "happs-schlaf": () => [
      "Psst! Dieses Tier schläft und will nichts fressen.",
      "Fahr einfach durch das Feld hindurch.",
    ],
    "happs-fest": () => [
      "In dieser Aufgabe steht die Karte schon fest.",
      `Lösch die Zeile mit ${c("karte(…)")}. In der freien Werkstatt darfst du eigene Karten bauen.`,
    ],
    "happs-text": () => [
      `${c("karte")} braucht einen Text.`,
      "Setz die Karte zwischen drei Anführungszeichen.",
    ],
    "happs-start": () => [
      "Auf deiner Karte fehlt Happs.",
      "Setz an die Startstelle eins dieser Zeichen: &gt; &lt; ^ v",
    ],
    "happs-satt": () => ["Dieses Tier ist schon satt.", "Einmal füttern reicht."],
    datei: () => [
      "Dateien kann ich hier nicht öffnen.",
      "Die Werkstatt läuft nur im Browser. Schreib deine Daten in eine Liste.",
    ],
    eval: () => [
      "Das kann ich nicht ausrechnen.",
      `${c("eval")} braucht eine richtige Rechnung wie ${c('"3 + 4"')}`,
    ],

    /* ---------- Funktionen und Module ---------- */
    "werte-fehlen": d => [
      `${c(d.name)} braucht ${werte(d.soll.length)}, bekommt aber ${d.da ? "nur " + werte(d.da).replace("einen Wert", "einen") : "keinen"}.`,
      `Es ${d.fehlen.length == 1 ? "fehlt" : "fehlen"}: ${aufzaehlen(d.fehlen.map(c))}. Die Funktion beginnt in Zeile ${d.zeile}.`,
    ],
    "zu-viele-werte": d => [
      `${c(d.name)} bekommt ${werte(d.da)}, ${d.soll.length ? "will aber nur " + werte(d.soll.length).replace("einen Wert", "einen") : "will aber keinen"}.`,
      `Schau in Zeile ${d.zeile}, was dort in der Klammer steht.`,
    ],
    "zahl-werte": d => [
      `${c(d.name + "()")} bekommt ${d.da ? werte(d.da) : "keinen Wert"}. Das passt nicht.`,
      d.min == d.max
        ? `Es müssen genau ${zahlwort(d.min)} sein.`
        : d.da < d.min
          ? `Mindestens ${zahlwort(d.min)} ${d.min == 1 ? "muss" : "müssen"} es sein.`
          : `Höchstens ${zahlwort(d.max)} ${d.max == 1 ? "darf" : "dürfen"} es sein.`,
    ],
    "keine-werte": d => [
      `${c(d.name)} nimmt keine Werte.`,
      `Dafür bräuchte die Klasse eine Methode ${c("__init__")}`,
    ],
    "wert-name": d => [
      `${c(d.name)} kennt kein ${c(d.n)}.`,
      d.da ? `Es gibt: ${aufzaehlen(d.da.map(c))}` : "Schreib den Wert ohne Namen hinein.",
    ],
    "wert-doppelt": d => [`${c(d.name)} bekommt zweimal einen Wert.`, "Einer davon muss weg."],
    "zu-tief": d => [
      `${d.name ? c(d.name) : "Eine Funktion"} ruft sich immer wieder selbst auf. Nach 1000 Mal höre ich auf.`,
      `Es fehlt ein Ende: ein ${c("if")} mit ${c("return")}, bei dem kein neuer Aufruf kommt.`,
    ],
    modul: d => [
      d.in
        ? `${c(d.name)} ist kein Modul, sondern steckt in einem.`
        : `Ein Modul ${c(d.name)} kenne ich nicht.`,
      d.in
        ? `So geht es: ${c(`from ${d.in} import ${d.name}`)}`
        : d.echt
          ? "Im echten Python gibt es das, hier in der Werkstatt nicht."
          : d.aehnlich
            ? `Meinst du ${c(d.aehnlich)}?`
            : `Hier gibt es ${aufzaehlen(["random", "math", "time", "datetime", "turtle"].map(c))}.`,
    ],
    "import-name": d => {
      const a = PY.aehnlich(d.name, d.da);
      return [
        `Im Modul ${c(d.modul)} gibt es kein ${c(d.name)}.`,
        a ? `Meinst du ${c(a)}?` : "Schau im Spickzettel nach, wie es genau heißt.",
      ];
    },
    endlos: () => [
      "Dieses Programm hört nie auf.",
      `In der Schleife muss sich etwas ändern, damit die Bedingung irgendwann ${c("False")} wird.`,
    ],
    werkstatt: () => [
      "Da ist mir selbst etwas durcheinandergeraten. Das liegt nicht an dir.",
      "Starte noch einmal, oder schreib die Zeile etwas anders.",
    ],
  };

  /* ---------- Die Käfersammlung ----------
     Fehler im Programm heißen auf Englisch bugs, also Käfer. Ecki, der Gecko, sammelt sie. */
  const KAEFER = {
    klammerlaus: {
      n: "Klammerlaus",
      art: "SyntaxError",
      t: "Klaut immer nur eine Klammer, nie das Paar.",
      h: "Zähl nach, ob zu jeder Klammer auf eine Klammer zu gehört.",
    },
    doppelpunktfloh: {
      n: "Doppelpunktfloh",
      art: "SyntaxError",
      t: "Springt am Zeilenende herum und nimmt den Doppelpunkt mit.",
      h: "Nach if, else, for, while und def endet die Zeile mit einem Doppelpunkt.",
    },
    gaensemotte: {
      n: "Gänsefußmotte",
      art: "SyntaxError",
      t: "Frisst Anführungszeichen, am liebsten das zweite.",
      h: "Ein Text beginnt und endet mit demselben geraden Anführungszeichen.",
    },
    einrueckassel: {
      n: "Einrückassel",
      art: "IndentationError",
      t: "Schiebt Zeilen heimlich nach links oder rechts.",
      h: "Was zusammengehört, beginnt genau untereinander. Tab macht vier Leerzeichen.",
    },
    gleichling: {
      n: "Gleichling",
      art: "SyntaxError",
      t: "Tritt mal einzeln, mal als Zwilling auf. Immer falsch.",
      h: "Ein = speichert, zwei == vergleichen.",
    },
    syntaxschabe: {
      n: "Syntaxschabe",
      art: "SyntaxError",
      t: "Wohnt in Zeilen, die niemand versteht.",
      h: "Lies Zeichen für Zeichen. Oft steckt der Fehler in der Zeile darüber.",
    },
    namenswanze: {
      n: "Namenswanze",
      art: "NameError",
      t: "Vertauscht einen Buchstaben, und keiner kennt dich mehr.",
      h: "Schreib Namen überall gleich und gib ihnen zuerst einen Wert.",
    },
    typenfalter: {
      n: "Typenfalter",
      art: "TypeError",
      t: "Setzt sich zwischen Text und Zahl.",
      h: "Eingaben sind Text. Mit int() oder float() wird eine Zahl daraus.",
    },
    wertwurm: {
      n: "Wertwurm",
      art: "ValueError",
      t: "Steckt in Eingaben wie „zwölf“, wo eine 12 stehen sollte.",
      h: "Fang falsche Eingaben mit try und except ab.",
    },
    nullfliege: {
      n: "Nullfliege",
      art: "ZeroDivisionError",
      t: "Winzig, aber beim Teilen bringt sie alles zum Absturz.",
      h: "Prüf vor dem Teilen, ob der Teiler 0 ist.",
    },
    indexhuepfer: {
      n: "Indexhüpfer",
      art: "IndexError",
      t: "Hüpft immer genau einen Platz zu weit.",
      h: "Gezählt wird ab 0. Die letzte Nummer ist Länge minus 1.",
    },
    punktmuecke: {
      n: "Punktmücke",
      art: "AttributeError",
      t: "Sirrt hinter dem Punkt und will etwas, das es nicht gibt.",
      h: "Schau im Spickzettel nach, wie die Methode genau heißt.",
    },
    modulgrille: {
      n: "Modulgrille",
      art: "ImportError",
      t: "Zirpt aus einem Modul, das niemand geladen hat.",
      h: "Erst importieren, dann benutzen.",
    },
    parameterameise: {
      n: "Parameterameise",
      art: "TypeError",
      t: "Trägt zu viele oder zu wenige Werte in die Klammer.",
      h: "Vergleich den Aufruf mit der Zeile, die mit def beginnt.",
    },
    endlosraupe: {
      n: "Endlosraupe",
      art: "Endlosschleife",
      t: "Kriecht im Kreis. Für immer.",
      h: "In der Schleife muss sich etwas ändern, damit die Bedingung irgendwann falsch wird.",
    },
    denkzecke: {
      n: "Denkzecke",
      art: "Logikfehler",
      t: "Die gemeinste: Das Programm läuft, aber das Ergebnis stimmt nicht.",
      h: "Geh Schritt für Schritt durch und schau den Variablen zu.",
    },
  };
  const ZU = {
    klammerlaus:
      "klammer-offen klammer-zu-viel klammer-falsch print-klammern range-klammern def-klammern f-klammer index-leer format-klammer",
    doppelpunktfloh: "doppelpunkt then geschweift else-bedingung else-if dict-doppelpunkt",
    gaensemotte: "text-offen text-offen-3 anfuehrung",
    gleichling: "gleich-vergleich gleich-abstand gleich-im-ruf ziel-falsch vergleich-verdreht",
    parameterameise: "werte-fehlen zu-viele-werte zahl-werte wert-name wert-doppelt keine-werte",
    endlosraupe: "endlos zu-tief",
    modulgrille: "modul import-name",
  };
  const KAEFER_VON = {};
  Object.entries(ZU).forEach(([k, L]) => L.split(" ").forEach(x => (KAEFER_VON[x] = k)));
  const NACH_ART = {
    TurtleGraphicsError: "wertwurm",
    IndentationError: "einrueckassel",
    SyntaxError: "syntaxschabe",
    NameError: "namenswanze",
    UnboundLocalError: "namenswanze",
    TypeError: "typenfalter",
    ValueError: "wertwurm",
    ZeroDivisionError: "nullfliege",
    IndexError: "indexhuepfer",
    KeyError: "indexhuepfer",
    AttributeError: "punktmuecke",
    ImportError: "modulgrille",
    ModuleNotFoundError: "modulgrille",
  };

  PY.erklaere = f => {
    const e = ERKLAERT[f.code]?.(f.d || {}) || [
      f.original && /[äöüß]|Werkstatt/.test(f.original)
        ? esc(f.original)
        : `Hier ging etwas schief: ${c(f.original || f.art)}`,
      "Geh das Programm Schritt für Schritt durch. So siehst du, was davor passiert ist.",
    ];
    // Hinweise, die das Problem genauer treffen als die allgemeine Erklärung
    const aus = {
      t: e[0],
      h: e[1],
      k: f.code == "luecke" ? "" : KAEFER_VON[f.code] || (f.code == "selbst" ? "" : NACH_ART[f.art]) || "",
    };
    aus.stelle = [f.zeile, f.s, f.e, f.zeile2];
    aus.original = `${f.art}${f.original ? ": " + f.original : ""}`;
    if (f.stapel?.length) aus.wo = f.stapel.map(x => x.n);
    return aus;
  };
  PY.KAEFER = KAEFER;
  PY.ERKLAERT = ERKLAERT;

  /* ---------- Erlaubt, aber vermutlich nicht so gemeint ---------- */
  const jeder = (k, f) => {
    if (!k || typeof k != "object") return;
    if (Array.isArray(k)) return k.forEach(x => jeder(x, f));
    if (k.t && f(k) === false) return;
    for (const n in k) if (n != "wo" && typeof k[n] == "object") jeder(k[n], f);
  };
  PY.jeder = jeder;
  PY.hinweise = baum => {
    const H = [];
    const sag = (k, t) => H.push({ zeile: k.z, t });
    const eingaben = new Set(); // Variablen, in denen eine nackte Eingabe steht
    const zahl = k => k.t == "zahl";
    const block = S => {
      if (!S) return;
      S.forEach((k, i) => {
        if (["gib", "raus", "weiter"].includes(k.t) && i < S.length - 1)
          sag(
            S[i + 1],
            `Diese Zeile erreiche ich nie. Davor steht ${c({ gib: "return", raus: "break", weiter: "continue" }[k.t])}.`,
          );
      });
    };
    block(baum.rumpf);
    jeder(baum.rumpf, k => {
      ["rumpf", "sonst"].forEach(n => Array.isArray(k[n]) && block(k[n]));
      if (k.t == "setze") {
        const z = k.ziele[0];
        if (
          k.wert.t == "tupel" &&
          k.wert.nackt &&
          k.wert.x.length == 2 &&
          k.wert.x.every(zahl) &&
          z.t == "name"
        )
          sag(
            k,
            `${c(`${k.wert.x[0].w},${k.wert.x[1].w}`)} sind für mich zwei Zahlen. Kommazahlen schreibt man mit Punkt: ${c(`${k.wert.x[0].w}.${k.wert.x[1].w}`)}`,
          );
        if (z.t == "name") {
          if (k.wert.t == "ruf" && k.wert.f.n == "input") eingaben.add(z.n);
          else eingaben.delete(z.n);
          if (
            ["print", "input", "int", "str", "float", "len", "range", "list", "sum", "max", "min"].includes(
              z.n,
            )
          )
            sag(
              k,
              `${c(z.n)} ist der Name einer Funktion. Ab jetzt ist sie weg. Nimm lieber einen anderen Namen.`,
            );
          if (
            k.wert.t == "ruf" &&
            k.wert.f.t == "punkt" &&
            ["sort", "append", "reverse", "insert", "remove", "extend", "clear"].includes(k.wert.f.n)
          )
            sag(
              k,
              `${c("." + k.wert.f.n + "()")} ändert die Liste selbst und gibt nichts zurück. Lass ${c(z.n + " =")} weg.`,
            );
          if (k.wert.t == "ruf" && k.wert.f.n == "print")
            sag(k, `${c("print")} gibt nur aus und liefert keinen Wert. In ${c(z.n)} landet nichts.`);
          if (k.wert.t == "punkt" && ["upper", "lower", "strip", "split", "pop", "sort"].includes(k.wert.n))
            sag(k, `Hinter ${c("." + k.wert.n)} fehlen die Klammern.`);
        }
      }
      if (k.t == "ausdruck") {
        if (k.x.t == "vergleich" && k.x.k.length == 1 && k.x.k[0][0] == "==")
          sag(k, `${c("==")} vergleicht nur und ändert nichts. Zum Speichern nimmst du ein ${c("=")}`);
        if (k.x.t == "name") sag(k, `Der Name allein tut nichts. Fehlen die Klammern? ${c(k.x.n + "()")}`);
        if (k.x.t == "punkt") sag(k, `Hinter ${c("." + k.x.n)} fehlen die Klammern.`);
        if (["zwei", "zahl"].includes(k.x.t))
          sag(k, `Ich rechne das aus, und dann ist es weg. Zum Anzeigen brauchst du ${c("print(…)")}`);
      }
      if (k.t == "vergleich" && k.k.length == 1) {
        const [op, r] = k.k[0];
        [
          [k.l, r],
          [r, k.l],
        ].forEach(([a, b]) => {
          if (a.t == "name" && eingaben.has(a.n) && b.t == "zahl")
            sag(
              k,
              `In ${c(a.n)} steht ein Text, denn Eingaben sind immer Text. ${op == "==" ? `Mit der Zahl ${b.w} ist er nie gleich.` : "Vergleichen geht so nicht."} Schreib ${c("int(input(…))")}`,
            );
        });
      }
      if (k.t == "zwei" && k.op == "*") {
        [
          [k.l, k.r],
          [k.r, k.l],
        ].forEach(([a, b]) => {
          if (a.t == "name" && eingaben.has(a.n) && b.t == "zahl")
            sag(
              k,
              `In ${c(a.n)} steht ein Text, denn Eingaben sind immer Text. Mal ${b.w} heißt dann: ${b.w}-mal hintereinander. Zum Rechnen brauchst du ${c("int(input(…))")}`,
            );
        });
      }
      if (k.t == "oder" && k.x.slice(1).some(x => x.t == "text" || x.t == "zahl") && k.x[0].t == "vergleich")
        sag(k, `Hinter ${c("or")} muss wieder ein ganzer Vergleich stehen: ${c('x == "a" or x == "b"')}`);
      if (k.t == "solange" && k.wenn.t == "wahr" && k.wenn.w === true) {
        let raus = false;
        jeder(k.rumpf, x => {
          if (["raus", "gib", "wirf"].includes(x.t) || (x.t == "ruf" && ["exit", "quit"].includes(x.f.n)))
            raus = true;
          if (x.t == "solange" || x.t == "fuer") {
            jeder(x.rumpf, y => y.t == "gib" && (raus = true));
            return false;
          }
        });
        if (!raus) sag(k, `Diese Schleife hört nie auf. Irgendwo braucht sie ein ${c("break")}`);
      }
    });
    const da = new Set();
    return H.filter(h => !da.has(h.zeile + h.t) && da.add(h.zeile + h.t)).sort((a, b) => a.zeile - b.zeile);
  };

  /* ---------- Pythia erklärt jeden Schritt ---------- */
  // Das Stück Programmtext, zu dem ein Knoten gehört
  const stueck = (k, Z) => {
    if (!k) return "";
    const z2 = k.z2 || k.z;
    if (z2 == k.z) return (Z[k.z - 1] || "").slice(k.s, k.e);
    return [Z[k.z - 1].slice(k.s), ...Z.slice(k.z, z2 - 1), Z[z2 - 1].slice(0, k.e)]
      .map(t => t.trim())
      .join(" ");
  };
  PY.stueck = stueck;

  // Werte so zeigen, wie man sie im Programm schreibt: Texte mit den Anführungszeichen von der Tastatur
  function zeigwert(w, L, tief = 0) {
    if (typeof w == "string") {
      const t = repr(w);
      return t[0] == '"' ? t : w.includes('"') ? t : `"${t.slice(1, -1)}"`;
    }
    if (tief < 4) {
      const alle = a => a.map(x => zeigwert(x, L, tief + 1)).join(", ");
      if (w instanceof Liste) return `[${alle(w.a)}]`;
      if (w instanceof Tupel) return w.a.length == 1 ? `(${alle(w.a)},)` : `(${alle(w.a)})`;
      if (w instanceof Menge && !w.fest && w.m.size) return `{${alle([...w.m.values()])}}`;
      if (w instanceof Woerterbuch)
        return `{${[...w.m.values()].map(([k, x]) => `${zeigwert(k, L, tief + 1)}: ${zeigwert(x, L, tief + 1)}`).join(", ")}}`;
    }
    return repr(w, L);
  }
  const wert = (w, L, n = 60) => kurz(zeigwert(w, L), n);
  PY.wert = wert;
  PY.zeigwert = zeigwert;

  // Funktionen, Module und Ähnliches setzt man nicht in eine Rechnung ein
  const einsetzbar = w =>
    w !== undefined &&
    !(
      w instanceof Funktion ||
      w instanceof Eingebaut ||
      w instanceof Klasse ||
      w instanceof Modul ||
      w instanceof Methode
    ) &&
    !(w instanceof PY.Objekt);

  const holName = (n, r, L) => {
    for (let q = r; q; q = q.auf) if (q.v.has(n)) return q.v.get(n);
    return L.G.v.get(n);
  };
  // liste[2] und liste[i] werden als Ganzes ersetzt
  const holTeil = (x, r, L) => {
    if (x.x.t != "name") return;
    const b = holName(x.x.n, r, L);
    const i = x.i.t == "name" ? holName(x.i.n, r, L) : x.i.t == "zahl" || x.i.t == "text" ? x.i.w : undefined;
    if (b instanceof Woerterbuch && (typeof i == "bigint" || typeof i == "string")) return b.hol(i);
    if (typeof i != "bigint") return;
    const A = b instanceof Liste || b instanceof Tupel ? b.a : typeof b == "string" ? [...b] : null;
    return A?.at(Number(i));
  };

  /* Aus „summe + zahl“ wird „3 + 5“. Hier entsteht die Liste, was wodurch ersetzt wird: [{ s, e, t }]
     Namen von Funktionen bleiben stehen, bis ihr Ergebnis da ist. */
  function ersetzungen(k, r, L) {
    const N = [];
    const dazu = (x, w) => {
      if (!einsetzbar(w)) return false;
      const t = wert(w, L, 40);
      N.push({
        s: x.s,
        e: x.e,
        t: (typeof w == "number" || typeof w == "bigint") && t[0] == "-" ? `(${t})` : t,
      });
      return true;
    };
    const geh = x => {
      if (!x || typeof x != "object") return;
      if (Array.isArray(x)) return x.forEach(geh);
      if (x.t == "lambda" || x.t == "abk") return;
      if (x.t == "ftext") {
        // Ein f-Text wird als Ganzes fertig eingesetzt
        const F = x.teile.filter(y => typeof y != "string");
        if (F.length && F.every(y => harmlos(y))) dazu(x, L.rechneAus(x, r));
        return;
      }
      if (x.t == "ruf") {
        if (x.f.t == "punkt") geh(x.f.x);
        geh(x.a);
        return x.k.forEach(([, y]) => geh(y));
      }
      if (x.t == "name") return dazu(x, holName(x.n, r, L));
      if (x.t == "index" && dazu(x, holTeil(x, r, L))) return;
      for (const n in x) if (n != "wo" && typeof x[n] == "object") geh(x[n]);
    };
    geh(k);
    return N;
  }
  const setzEin = (k, Z, N) => {
    let t = Z[k.z - 1].slice(0, k.e);
    [...N].sort((a, b) => b.s - a.s).forEach(x => (t = t.slice(0, x.s) + x.t + t.slice(x.e)));
    return t.slice(k.s);
  };

  /* Die Teile einer Bedingung mit and, or und not einzeln ausrechnen: „True and False“. Rechnet nur, was sicher nichts
     verändert. Kann ein Teil nicht berechnet werden, gibt es diesen Schritt nicht. */
  const HARMLOS = new Set([
    "zahl",
    "text",
    "wahr",
    "name",
    "zwei",
    "eins",
    "vergleich",
    "und",
    "oder",
    "nicht",
    "index",
    "liste",
    "tupel",
  ]);
  const harmlos = k => {
    let ok = true;
    PY.jeder(k, x => {
      if (!HARMLOS.has(x.t)) ok = false;
    });
    return ok;
  };
  function teile(k, r, L) {
    if (!["und", "oder", "nicht"].includes(k.t) || !harmlos(k)) return "";
    const b = x => {
      if (x.t == "und" || x.t == "oder")
        return x.x
          .map(y => (y.t == "oder" && x.t == "und" ? `(${b(y)})` : b(y)))
          .join(x.t == "und" ? " and " : " or ");
      if (x.t == "nicht") return "not " + (["und", "oder"].includes(x.x.t) ? `(${b(x.x)})` : b(x.x));
      return zeigwert(L.rechneAus(x, r), L);
    };
    try {
      return b(k);
    } catch (e) {
      return "";
    }
  }

  // Was vor dem Schritt galt, je Rahmen und Anweisung. So kommen Funktionen, die sich selbst aufrufen, nicht durcheinander
  let MERK = new WeakMap();
  const merk = (r, k) => {
    if (!MERK.has(r)) MERK.set(r, new Map());
    const M = MERK.get(r);
    const n = k.t == "versuch" ? k.z : k;
    if (!M.has(n)) M.set(n, { N: [] });
    return M.get(n);
  };
  // Welche Rechnung steckt in der Anweisung?
  const rechnung = k =>
    ({
      setze: k.wert,
      aendere: k.wert,
      fall: k.wenn,
      solange: k.wenn,
      gib: k.wert,
      ausdruck: k.x,
      fuer: k.womit,
    })[k.t];

  PY.vorher = ({ k, r }, Z, L) => {
    const m = merk(r, k);
    m.N = [];
    r.rufe = [];
    m.davor = m.teile = undefined;
    try {
      const x = rechnung(k);
      if (x && (x.z2 || x.z) == x.z) {
        m.N = ersetzungen(x, r, L);
        m.teile = teile(x, r, L);
      }
      if (k.t == "aendere" && k.ziel.t == "name") m.davor = wert(holName(k.ziel.n, r, L), L, 40);
    } catch (e) {
      m.N = [];
    }
  };

  /* Die Kette: Rechnung → mit Werten → mit Ergebnissen der Funktionen → Ergebnis */
  const kette = (k, x, r, w, Z, L, ohne) => {
    const m = merk(r, k);
    const roh = stueck(x, Z);
    const T = [roh];
    const dazu = t => t && t != T.at(-1) && t.length < 100 && T.push(t);
    if ((x.z2 || x.z) == x.z) {
      // Aufrufe, die in dieser Rechnung stecken, aber nicht die ganze Rechnung sind
      const R = (r.rufe || []).filter(
        ({ k: a, w }) =>
          a !== x && w !== null && a.z == x.z && (a.z2 || a.z) == a.z && a.s >= x.s && a.e <= x.e,
      );
      if (m.N.length) dazu(setzEin(x, Z, m.N));
      if (R.length) {
        const aussen = R.filter(a => !R.some(b => b != a && b.k.s <= a.k.s && b.k.e >= a.k.e));
        const E = aussen
          .filter((a, i) => aussen.findIndex(b => b.k === a.k) == i)
          .map(a => ({ s: a.k.s, e: a.k.e, t: wert(a.w, L, 40) }));
        dazu(setzEin(x, Z, [...m.N.filter(n => !E.some(a => a.s <= n.s && a.e >= n.e)), ...E]));
      }
      dazu(m.teile);
    }
    if (!ohne) dazu(wert(w, L));
    return T.map(t => c(kurz(t, 90))).join(" → ");
  };
  // Ist das ein Aufruf von name(…)?
  const ruft = (x, name) => x?.t == "ruf" && x.f.t == "name" && x.f.n == name;
  const typsatz = w => art(typname(w));
  const fest = x =>
    ["zahl", "text", "wahr"].includes(x.t) ||
    (x.t == "eins" && x.x.t == "zahl") ||
    (["liste", "tupel"].includes(x.t) && x.x.every(fest)) ||
    (x.t == "dict" && x.p.every(([a, b]) => a && fest(a) && fest(b)));
  const wieviele = w =>
    w instanceof PY.Bereich
      ? Number(w.lang)
      : w instanceof Liste
        ? w.a.length
        : typeof w == "string"
          ? [...w].length
          : 0;

  PY.sagt = (e, Z, L) => {
    const k = e.k;
    if (e.a == "ruf") {
      const P = [...e.r.v].map(([n, w]) => `${c(n)} ist ${c(wert(w, L, 30))}`);
      return `Ich springe in die Funktion ${c(e.f.n)}.${P.length ? ` ${aufzaehlen(P)}.` : ""}`;
    }
    if (e.a == "zurueck")
      return e.ohne
        ? `${c(e.f.n)} ist fertig. Zurück geht es ohne Wert.`
        : `${c(e.f.n)} ist fertig. Zurück geht es mit ${c(wert(e.w, L))}.`;
    const reihe = (x, w, ohne) => kette(k, x, e.r, w, Z, L, ohne);
    switch (k.t) {
      case "setze": {
        const z = k.ziele[0];
        const w = e.w;
        const wohin = k.ziele.map(x => c(kurz(stueck(x, Z), 40))).join(" und ");
        const x = k.wert;
        if (z.t == "tupel") {
          const V = w instanceof Tupel || w instanceof Liste ? w.a : null;
          return V && V.length == z.x.length
            ? `Rechts rechne ich zuerst alles aus. Dann verteile ich: ${aufzaehlen(z.x.map((y, i) => `${c(stueck(y, Z))} bekommt ${c(wert(V[i], L, 30))}`))}.`
            : `${reihe(x, w)}. Die Werte verteile ich der Reihe nach auf ${wohin}.`;
        }
        if (ruft(x, "input"))
          return `Die Antwort ${c(wert(w, L))} kommt in ${wohin}. Eine Eingabe ist immer ein Text.`;
        if (["int", "float"].some(n => ruft(x, n) && ruft(x.a[0], "input")))
          return `Aus der Antwort mache ich ${typsatz(w)}: ${c(wert(w, L))}. Sie kommt in ${wohin}.`;
        if (fest(x)) return `${c(wert(w, L))} kommt in ${wohin}.`;
        return `${reihe(x, w)}. Das kommt in ${wohin}.`;
      }
      case "aendere": {
        const m = merk(e.r, k);
        return m.davor !== undefined
          ? `${c(stueck(k.ziel, Z))} war ${c(m.davor)}. Jetzt ist es ${c(wert(e.w, L))}.`
          : `${c(kurz(stueck(k.ziel, Z)))} ist jetzt ${c(wert(e.w, L))}.`;
      }
      case "ausdruck": {
        const x = k.x;
        if (ruft(x, "print")) {
          if (!x.a.length) return "Ich gebe eine leere Zeile aus.";
          return x.a.every(fest) ? "Das gebe ich aus." : `${reihe(x, null, true)}. Das gebe ich aus.`;
        }
        if (ruft(x, "input")) return "Du hast die Eingabetaste gedrückt. Weiter geht es.";
        if (x.t == "text") return "Ein Text allein tut nichts. Ich lese ihn und gehe weiter.";
        if (x.t == "ruf" && x.f.t == "punkt" && x.f.x.t == "name") {
          const w = holName(x.f.x.n, e.r, L);
          if (w instanceof Liste || w instanceof Woerterbuch || w instanceof Menge)
            return `${c(x.f.x.n)} ist jetzt ${c(wert(w, L))}.`;
        }
        if (x.t == "ruf") return `${reihe(x, null, true)}. Erledigt.`;
        return `${reihe(x, e.w)}. Gespeichert wird das nirgends.`;
      }
      case "fall":
        return `${reihe(k.wenn, e.w)}. ${e.w ? "Also ist der eingerückte Teil dran." : "Den eingerückten Teil überspringe ich."}`;
      case "sonst":
        return `Keine Bedingung hat gestimmt. Also ist ${c("else")} dran.`;
      case "solange":
        return `${reihe(k.wenn, e.w)}. ${e.w ? (e.runde == 1 ? "Also hinein in die Schleife." : "Also noch eine Runde.") : e.runde == 1 ? "Die Schleife läuft kein einziges Mal." : "Die Schleife ist zu Ende."}`;
      case "fuer": {
        if (e.w === ENDE)
          return e.runde == 1
            ? "Hier gibt es nichts durchzugehen. Die Schleife läuft kein einziges Mal."
            : "Alles durch. Die Schleife ist zu Ende.";
        const n = wieviele(e.womit);
        return `Runde ${e.runde}${n ? " von " + n : ""}: ${c(stueck(k.ziel, Z))} ist jetzt ${c(wert(e.w, L))}.`;
      }
      case "def":
        return `Ich merke mir, was ${c(k.n)} bedeutet. Ausgeführt wird davon noch nichts.`;
      case "klasse":
        return `Ich merke mir den Bauplan ${c(k.n)}.`;
      case "gib":
        return k.wert
          ? fest(k.wert)
            ? `Das Ergebnis ist ${c(wert(e.w, L))}.`
            : `${reihe(k.wert, e.w)}. Das ist das Ergebnis.`
          : "Die Funktion ist hier zu Ende.";
      case "raus":
        return `${c("break")}: Ich springe sofort aus der Schleife.`;
      case "weiter":
        return `${c("continue")}: Der Rest fällt aus. Weiter mit der nächsten Runde.`;
      case "nichts":
        return `${c("pass")}: Ich tue nichts. Das kann ich richtig gut.`;
      case "import":
        return `Ich hole mir ${aufzaehlen(k.M.map(m => c(m.n)))} dazu.`;
      case "aus":
        return `Aus dem Modul ${c(k.modul)} hole ich mir ${k.alle ? "alles" : aufzaehlen(k.N.map(m => c(m.n)))}.`;
      case "versuch":
        return `Ich probiere den eingerückten Teil aus. Geht etwas schief, springe ich zu ${c("except")}.`;
      case "fang":
        return `Das ging schief: ${c(e.fehler.art)}. Dafür gibt es hier ${c("except")}.`;
      case "global":
        return `Mit ${c(k.N.join(", "))} ist ab jetzt die Variable aus dem Hauptprogramm gemeint.`;
      case "loesche":
        return `${c(kurz(stueck(k, Z)))}: weg damit.`;
    }
    return `${c(kurz(stueck(k, Z)))} ist erledigt.`;
  };
  PY.esc = esc;
}

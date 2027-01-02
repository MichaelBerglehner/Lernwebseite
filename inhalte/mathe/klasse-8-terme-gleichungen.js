/* Mathematik, Klasse 8 II/III, Lernbereich 3: Terme und Gleichungen. Die Nummern 3.1, 3.2 … sind dieselben wie im Unterricht.

   Jede Kachel ist ein Kapitel mit Schritten, wie in den Modulen für Informatik (siehe js/lernen/stunde.js). Die Arten warm,
   training, entdecken, kino, heftseite, test und zirkel sind wie in Klasse 5, siehe klasse-5-natuerliche-zahlen.js.
   Terme stehen überall so da, wie man sie liest: 4x² − 12xy + 9y². Hochzahlen ab 4 tippt man als ⁴, ⁵ … ein.
   Bilder aus Platten: js/mathe/platten.js. Felder zum Eintippen: js/mathe/term-felder.js.

   Rahmen: Der Pausenhof wird neu, und du bist im Planungsteam. Wie groß alles wird, steht noch nicht fest, deshalb heißen die
   Maße x und y. Zu jeder Kachel gehört ein Stück vom neuen Hof, zu sehen in der Übersicht (js/mathe/pausenhof.js).

   lehrer: Seiten in Buch und Arbeitsheft Mathematik 8 II/III (Westermann). In Klammern stehen die Übungscodes von Bettermarks.
   Die Reihenfolge der Kacheln bleibt, wie sie ist: Die Nummer steht in der Adresse, zum Beispiel mathe.html#8-ii-ter8b-4 für
   3.4 und mathe.html#8-ii-ter8b-2-2 für die zweite Stunde von 3.2. Kacheln mit leeren Schritten heißen „Kommt bald“.
   Diese Datei wird erst geladen, wenn jemand den Lernbereich öffnet, siehe js/mathe/laden.js. */
{
  const B = "bilder/mathe/pausenhof/";
  // Die Videos der Playlist für Klasse 8 II/III: [Name, Nummer bei YouTube, Länge]
  const V = {
    plus: ["Terme addieren und subtrahieren", "74NEJw2500w", "6:07"],
    mal: ["Terme multiplizieren", "mFIs7DOThGc", "4:35"],
    misch: ["Terme zusammenfassen", "LikaYYAX7BY", "4:42"],
    klammer: ["Plus- und Minusklammer", "XhlLANcFwqE", "5:18"],
    aus: ["Ausmultiplizieren und Ausklammern", "0E96VJIt40U", "6:08"],
    summen: ["Summenterme multiplizieren", "_58pOe_vIv4", "3:56"],
    binom: ["Die binomischen Formeln", "Y60_MhDVxfo", "4:50"],
    rueck: ["Binomische Formeln rückwärts", "n7lS8dzP-0w", "3:46"],
  };

  const LOS = "Jede Aufgabe kommt einmal dran. Nach einem Fehler siehst du gleich, wie es geht.";
  const STERNE =
    "Fünf richtige Antworten füllen die Lampen. Dann bekommst du einen Stern, und die nächste Stufe wartet.";
  const DREI = "Hier genügen drei richtige für einen Stern, weil jede Aufgabe etwas länger dauert.";
  const ZEILE =
    "Schreib Zeile für Zeile wie im Heft. Jede Zeile wird gleich geprüft. Drei richtige ergeben einen Stern.";
  const RATE = "Erst vermuten, dann ausprobieren. Danebenliegen ist erlaubt!";
  const FILM = "Lies zuerst die Fragen. Dann weißt du, worauf du beim Ansehen achten musst.";
  const HEFT = "Tippe an, was in die Lücken gehört. Dann schreib den Eintrag in dein Heft.";
  const ZEUG = "Heft und Stift";
  const schnell = { zusatz: "Für Schnelle" };
  const warm = (info, ...aus) => ({ art: "warm", titel: "Fünf schnelle Aufgaben", min: 5, info, aus });
  const platten = (breit, hoch, o = {}) => PLATTEN.bild({ breit, hoch, breite: 300, hoehe: 190, ...o });

  THEMEN.ter8b = {
    ...THEMEN.ter8b,
    rahmen: "Der neue Pausenhof",
    kapitel: [
      /* ================= Terme ================= */
      {
        titel: "3.1 Addieren und subtrahieren",
        ohne: true,
        bild: B + "te-1.svg",
        start:
          "Der Pausenhof wird neu, und du bist im Planungsteam. Wie lang die Steine und wie groß die Platten werden, steht noch nicht fest. Deshalb rechnet ihr mit x und y.",
        material: ZEUG,
        lehrer: {
          heft: "S. 3 und 4",
          buch: "S. 20 und 21",
          bett: "Gleichartige Terme (WFDP), Zusammenfassen (X4ED)",
        },
        schritte: [
          warm(
            "Terme kennst du schon aus Klasse 7. Was weißt du noch?",
            ["t8-wert", 0],
            ["t8-wert", 0],
            ["t8-wert", 1],
            ["t8-wert", 1],
            ["t8-wert", 2],
          ),
          { art: "entdecken", was: "t8-steine", titel: "Steine für das Beet", min: 10, info: RATE },
          {
            art: "kino",
            titel: "Gleiches zu Gleichem",
            min: 7,
            info: FILM,
            film: V.plus,
            fragen: [
              [
                "Womit rechnest du beim Zusammenfassen?",
                ["*nur mit den Zahlen davor", "mit den Zahlen und den Hochzahlen"],
              ],
              ["Was heißt x ohne eine Zahl davor?", ["*einmal x", "keinmal x"]],
              [
                "Sind 7yx und −12xy gleichartig?",
                ["*Ja, yx und xy ist dasselbe.", "Nein, die Reihenfolge ist anders."],
              ],
            ],
          },
          {
            art: "heftseite",
            titel: "Für dein Heft",
            min: 8,
            info: HEFT,
            ueber: "Terme addieren und subtrahieren",
            zeilen: [
              {
                kasten: [
                  "Glieder heißen {b:gleichartig}, wenn sie [[dieselben Variablen mit denselben Hochzahlen|dieselbe Zahl davor]] haben.",
                  "Nur gleichartige Glieder darfst du zusammenfassen. Gerechnet wird mit den {g:Zahlen davor}, die Variablen [[bleiben gleich|werden mitgezählt]].",
                ],
              },
              {
                neben: [
                  {
                    bild: PLATTEN.haufen(
                      [
                        ["x²", 3],
                        ["x", 2],
                      ],
                      { u: 14, breite: 300 },
                    ),
                  },
                  {
                    bsp: [
                      "3x² + 2x geht [[nicht kürzer|kürzer: 5x³]], das sind verschiedene Platten.",
                      "7x² − 5x − 2x² + 8x = [[5x² + 3x|5x⁴ + 3x²]]",
                      "4yx + 3x − 9xy = −5xy + 3x",
                      "x + x = [[2x|x²]], denn vor x steht eine unsichtbare 1.",
                    ],
                  },
                ],
              },
              {
                text: "Ordnen: Hohe Hochzahlen kommen zuerst, Variablen stehen nach dem Alphabet: 5x² + 3xy − y + 4",
              },
            ],
          },
          { art: "training", was: "t8-gleichartig", titel: "Was ist gleichartig?", min: 5, info: STERNE },
          { art: "training", was: "t8-plus", titel: "Zusammenfassen", min: 8, info: STERNE },
          {
            art: "training",
            was: "t8-mauer",
            titel: "Termmauern",
            ...schnell,
            info: "Jeder Stein ist die Summe der beiden darunter. Drei richtige Mauern ergeben einen Stern.",
          },
          {
            art: "blatt",
            wort: "Rechne im Heft",
            titel: "Steine und Platten",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Unterstreich gleichartige Glieder in derselben Farbe. Das Zeichen davor gehört dazu.",
              "Zu c): Jede Seite kommt beim Umfang zweimal vor.",
            ],
            text: [
              "<b>a)</b> Fasse zusammen: 5x − 3y + 2x + 8y − 9x",
              "<b>b)</b> Fasse zusammen: 4a² − 7a + 2a² + a − 6a²",
              "<b>c)</b> Ein Beet ist 4x − 3 lang und x + 5 breit. Gib den Umfang so kurz wie möglich an.",
            ],
            kontrolle: {
              frage: "Setz bei a) für x die 2 und für y die 3 ein. Was kommt heraus?",
              code: "11",
            },
            loesung:
              "<p><b>a)</b> −2x + 5y &ensp; <b>b)</b> −6a</p><p><b>c)</b> 2 · (4x − 3) + 2 · (x + 5) = 8x − 6 + 2x + 10 = 10x + 4</p>",
          },
        ],
      },
      {
        titel: "3.2 Multiplizieren und dividieren",
        ohne: true,
        bild: B + "te-2.svg",
        stunden: [
          {
            titel: "Platten legen",
            start:
              "Auf der Terrasse liegen Platten nebeneinander und untereinander. Wie viele es sind und wie groß die Fläche ist, rechnest du aus, ohne die genauen Maße zu kennen.",
            material: ZEUG,
            lehrer: {
              buch: "S. 22",
              heft: "S. 5",
              bett: "Zwei Terme (X75Y), mehrere Terme (TCDB)",
            },
            schritte: [
              warm(
                LOS,
                ["t8-gleichartig", 0],
                ["t8-gleichartig", 1],
                ["t8-plus", 0],
                ["t8-plus", 0],
                ["t8-wert", 1],
              ),
              { art: "entdecken", was: "t8-legen", titel: "Die Terrasse", min: 10, info: RATE },
              {
                art: "kino",
                titel: "Zahl mal Zahl",
                min: 5,
                info: FILM,
                film: V.mal,
                bis: 120,
                fragen: [
                  [
                    "In welcher Reihenfolge wird multipliziert?",
                    ["*Zahlen mit Zahlen, dann Variablen mit Variablen", "immer von links nach rechts"],
                  ],
                  ["Was ist x · x?", ["2x", "*x²"]],
                ],
              },
              {
                art: "heftseite",
                titel: "Für dein Heft",
                min: 8,
                info: HEFT,
                ueber: "Terme multiplizieren",
                zeilen: [
                  {
                    kasten: [
                      "Multipliziere {g:Zahl mal Zahl} und dann {b:Variable mal Variable}.",
                      "Gleiche Variablen werden zur Potenz: x · x = [[x²|2x]] und x² · x³ = [[x⁵|x⁶]]",
                    ],
                  },
                  {
                    neben: [
                      { bild: platten({ x: 3 }, { y: 2 }, { text: "3 mal 2 Platten xy" }) },
                      {
                        bsp: [
                          "3x · 2y = 3 · 2 · x · y = [[6xy|5xy]]",
                          "4x · (−5x) = [[−20x²|−20x]]",
                          "2x²y · 3xy² = 6x³y³",
                        ],
                      },
                    ],
                  },
                  {
                    text: "<b>Nicht verwechseln:</b> 2x + 3x = [[5x|6x²]], aber 2x · 3x = [[6x²|5x]]",
                  },
                ],
              },
              { art: "training", was: "t8-mal", titel: "Terme multiplizieren", min: 10, info: STERNE },
              {
                art: "blatt",
                wort: "Vergleiche im Heft",
                titel: "Plus oder mal?",
                min: 5,
                info: "Auf das Rechenzeichen kommt es an.",
                text: [
                  "Schreib jeden Term so kurz wie möglich. Bei zwei Termen geht das nicht.",
                  "<b>a)</b> 4x + 2x &emsp; <b>b)</b> 4x · 2x &emsp; <b>c)</b> 4x + 2y &emsp; <b>d)</b> 4x · 2y",
                  "<b>e)</b> x² + x² &emsp; <b>f)</b> x² · x² &emsp; <b>g)</b> x² + x &emsp; <b>h)</b> x² · x",
                ],
                kontrolle: { frage: "Setz bei h) für x die 2 ein. Was kommt heraus?", code: "8" },
                loesung:
                  "<p><b>a)</b> 6x <b>b)</b> 8x² <b>c)</b> geht nicht <b>d)</b> 8xy</p><p><b>e)</b> 2x² <b>f)</b> x⁴ <b>g)</b> geht nicht <b>h)</b> x³</p>",
              },
              {
                art: "entdecken",
                was: "kette",
                titel: "Der Trick mit der 10",
                ...schnell,
                info: "Ein Zahlentrick, und warum er immer klappt.",
                wer: "plan",
                sagt: "Denk dir eine Zahl. Nimm sie mal 2, dann das Ergebnis mal 5. Jonas weiß sofort, was herauskommt.",
                kette: [
                  {
                    f: "Was kommt bei der 7 heraus?",
                    a: 70,
                    h: "7 · 2 = 14 und 14 · 5",
                    l: "7 · 2 · 5 = 70",
                  },
                  {
                    f: "Schreib den Trick als Term: 2x · 5 =",
                    art: "term",
                    a: "10x",
                    v: ["x"],
                    h: "Zahl mal Zahl, das x bleibt.",
                    l: "2 · 5 = 10, also 10x. Man hängt nur eine Null an.",
                  },
                  {
                    f: "Neuer Trick: Zahl mal 4, mal sich selbst, mal 25. Welcher Term ist das?",
                    art: "term",
                    a: "100x²",
                    v: ["x"],
                    x: [
                      ["100x", "Die Zahl kommt zweimal vor, sie wird ja auch mit sich selbst multipliziert."],
                    ],
                    h: "x · 4 · x · 25",
                    l: "4 · 25 = 100 und x · x = x²",
                  },
                ],
                ende: [
                  "licht",
                  "Mit einem Term siehst du auf einen Blick, warum ein Trick für <b>jede</b> Zahl klappt.",
                ],
              },
              {
                art: "blatt",
                wort: "Rechne im Heft",
                titel: "Flächen für die Terrasse",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Zuerst die Zahlen mit ihren Vorzeichen, dann jede Variable für sich.",
                  "Zu d): Zusammenzählen darfst du nur Gleichartiges, multiplizieren darfst du alles.",
                ],
                text: [
                  "<b>a)</b> 6x · 3y &emsp; <b>b)</b> −4a · 7a &emsp; <b>c)</b> 0,5x²y · 8xy³",
                  "<b>d)</b> Welche Terme lassen sich kürzer schreiben? &ensp; 5x + 3x &ensp; 5x · 3x &ensp; 5x + 3y &ensp; 5x · 3y",
                ],
                kontrolle: {
                  frage: "Setz bei a) für x die 2 und für y die 0,5 ein. Was kommt heraus?",
                  code: "18",
                },
                loesung:
                  "<p><b>a)</b> 18xy &ensp; <b>b)</b> −28a² &ensp; <b>c)</b> 4x³y⁴</p><p><b>d)</b> 5x + 3x = 8x, 5x · 3x = 15x², 5x · 3y = 15xy. Nur 5x + 3y geht nicht kürzer.</p>",
              },
            ],
          },
          {
            titel: "Hochzahlen und Teilen",
            start:
              "Das Sandfeld wird doppelt so lang und doppelt so breit. Doppelt so viel Sand reicht dann aber nicht. Wie viel brauchst du wirklich?",
            material: ZEUG,
            lehrer: {
              buch: "S. 22, Nr. 3, und S. 23, Nr. 3 und 4",
              heft: "S. 5",
              bett: "Potenzen und Klammern (QC37), durch eine Zahl teilen (AF3Y)",
            },
            schritte: [
              warm(LOS, ["t8-mal", 0], ["t8-mal", 0], ["t8-mal", 1], ["t8-gleichartig", 1], ["t8-plus", 0]),
              { art: "entdecken", was: "t8-doppelt", titel: "Doppelt so lang", min: 10, info: RATE },
              {
                art: "kino",
                titel: "Klammer hoch zwei",
                min: 4,
                info: FILM,
                film: V.mal,
                von: 120,
                fragen: [
                  ["Was ist (−5x)²?", ["−25x²", "*25x²", "−5x²"]],
                  [
                    "Wann ist das Ergebnis einer Potenz mit negativer Zahl negativ?",
                    ["*bei ungerader Hochzahl", "bei gerader Hochzahl"],
                  ],
                ],
              },
              {
                art: "heftseite",
                titel: "Für dein Heft",
                min: 8,
                info: HEFT,
                ueber: "Potenzen und Quotienten",
                zeilen: [
                  {
                    neben: [
                      { bild: platten({ x: 3 }, { x: 3 }, { hoehe: 180, text: "9 Platten x²" }) },
                      {
                        kasten: [
                          "Steht ein Produkt in der Klammer, wird [[jeder|nur der letzte]] Faktor potenziert:",
                          "(3x)² = 3x · 3x = [[9x²|3x²]]",
                        ],
                      },
                    ],
                  },
                  {
                    bsp: [
                      "(−2x)³ = (−2x) · (−2x) · (−2x) = [[−8x³|8x³]]",
                      "(−5x)² = [[25x²|−25x²]], aber −(5x)² = −25x²",
                    ],
                  },
                  {
                    text: "<b>Dividieren:</b> Zahl durch Zahl. Bei gleichen Variablen werden die Hochzahlen [[subtrahiert|dividiert]].",
                  },
                  { bsp: ["12x³y : (4xy) = [[3x²|3x³]], denn 12 : 4 = 3 und x³ : x = x²"] },
                ],
              },
              {
                art: "training",
                was: "t8-hoch",
                titel: "Klammer hoch zwei, hoch drei",
                min: 7,
                info: STERNE,
              },
              { art: "training", was: "t8-geteilt", titel: "Terme dividieren", min: 7, info: STERNE },
              {
                art: "entdecken",
                was: "kette",
                titel: "Papier falten, Platten zählen",
                ...schnell,
                info: "Für diese Aufgabe brauchst du nur deinen Kopf.",
                wer: "helm",
                sagt: "Ein Quadrat hat die Seite 3a. Jede Seite wird noch einmal verdoppelt.",
                kette: [
                  {
                    f: "Wie groß ist die neue Fläche?",
                    art: "term",
                    a: "36a²",
                    v: ["a"],
                    x: [
                      ["18a²", "Beide Seiten werden doppelt so lang, nicht nur eine."],
                      ["12a²", "Die neue Seite ist 6a. Quadriere auch die 6."],
                    ],
                    h: "Die neue Seite ist 6a.",
                    l: "(6a)² = 36a²",
                  },
                  {
                    f: "Wie viel mal so groß wie vorher ist sie?",
                    a: 4,
                    h: "Teile: 36a² : (9a²)",
                    l: "36a² : (9a²) = 4",
                  },
                  {
                    f: "Ein Würfel hat die Kante a. Alle Kanten werden dreimal so lang. Wie viel mal so groß ist das Volumen?",
                    a: 27,
                    x: [[9, "Das wäre die Fläche. Ein Würfel hat auch eine Höhe."]],
                    h: "(3a)³ = 3a · 3a · 3a",
                    l: "(3a)³ = 27a³",
                  },
                ],
                ende: ["licht", "Dreimal so lang heißt: 9-mal so viel Fläche und 27-mal so viel Volumen."],
              },
              {
                art: "blatt",
                wort: "Rechne im Heft",
                titel: "Sand und Erde",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Zu a): Schreib die Klammer so oft hintereinander, wie es die Hochzahl sagt.",
                  "Zu c): Nenne die alten Seiten x und y. Wie lang sind die neuen?",
                ],
                text: [
                  "<b>a)</b> (4x)² &emsp; (−3a)³ &emsp; −(2y)²",
                  "<b>b)</b> 24x²y : (6x) &emsp; −15a³ : (3a²)",
                  "<b>c)</b> Ein Beet wird dreimal so lang und dreimal so breit, aber nicht höher. Wie viel mal so viel Erde brauchst du?",
                ],
                kontrolle: { frage: "Wie viel mal so viel ist es bei c)?", code: "9" },
                loesung:
                  "<p><b>a)</b> 16x², −27a³, −4y² &ensp; <b>b)</b> 4xy, −5a</p><p><b>c)</b> 3x · 3y = 9xy, also 9-mal so viel.</p>",
              },
            ],
          },
        ],
      },
      {
        titel: "3.3 Terme zusammenfassen",
        ohne: true,
        bild: B + "te-3.svg",
        start:
          "Auf dem Bestellzettel stehen Flächen und Stückzahlen durcheinander, mit mal und plus. Wer einfach von links nach rechts rechnet, bestellt das Falsche.",
        material: ZEUG,
        lehrer: {
          buch: "S. 23",
          heft: "S. 5, Nr. 4, und S. 4",
          bett: "Punkt- und Strichrechnung (3MGV), Vereinfachen (7F4Q)",
        },
        schritte: [
          warm(LOS, ["t8-mal", 0], ["t8-hoch", 0], ["t8-geteilt", 0], ["t8-plus", 0], ["t8-gleichartig", 2]),
          {
            art: "entdecken",
            was: "kette",
            titel: "Der Bestellzettel",
            min: 8,
            info: "Was kommt zuerst dran: plus oder mal?",
            wer: "plan",
            sagt: "Auf dem Zettel steht: <b>2 Platten x²</b> und dazu <b>3 Reihen mit je 2 Platten x²</b>. Emre schreibt: 2x² + 3 · 2x²",
            kette: [
              {
                f: "Wie viele Platten x² sind das zusammen?",
                b: `<div class="mt-paar">${PLATTEN.haufen([["x²", 2]], { u: 12 })}${PLATTEN.bild({ breit: { x: 2 }, hoch: { x: 3 }, masse: false, hoehe: 150, text: "3 Reihen mit je 2 Platten" })}</div>`,
                a: 8,
                x: [[10, "Erst mal, dann plus: 3 Reihen mit 2 Platten sind 6. Dazu kommen die 2 einzelnen."]],
                h: "Zähle die 3 Reihen zuerst: 3 · 2",
                l: "2 + 3 · 2 = 8, also 8x²",
              },
              {
                sagt: [
                  "plan",
                  "Auf dem nächsten Zettel steht <b>5x + 2 · 3x</b>. Jonas rechnet von links nach rechts: 7 · 3x = 21x",
                ],
                f: "Was ist richtig?",
                w: ["21x stimmt.", "11x", "13x"],
                a: 1,
                h: "Punkt vor Strich: Was ist 2 · 3x?",
                l: "5x + 2 · 3x = 5x + 6x = 11x",
                dann: ["helm", "Punkt vor Strich gilt auch, wenn x im Spiel ist."],
              },
              {
                f: "Jetzt du, Zeile für Zeile:",
                art: "zeilen",
                s: "4x · 2x − 3x² + x · 5",
                a: "5x² + 5x",
                h: "Mach zuerst jedes Produkt fertig: 4x · 2x und x · 5",
                l: "8x² − 3x² + 5x = 5x² + 5x",
                dann: [
                  "plan",
                  "So schreibst du es auch im Heft: In jeder Zeile wird der Term ein Stück einfacher.",
                ],
              },
            ],
            ende: [
              "licht",
              "<b>Punkt vor Strich:</b> Zuerst wird jedes Produkt fertig. Danach fasst du gleichartige Glieder zusammen.",
            ],
          },
          {
            art: "kino",
            titel: "Erst mal, dann plus",
            min: 5,
            info: FILM,
            film: V.misch,
            fragen: [
              ["Was machst du zuerst?", ["*jedes Produkt fertig ausrechnen", "gleichartige Glieder suchen"]],
              ["Was wird aus 5x² · x?", ["5x²", "*5x³", "6x²"]],
            ],
          },
          {
            art: "heftseite",
            titel: "Für dein Heft",
            min: 8,
            info: HEFT,
            ueber: "Terme zusammenfassen",
            zeilen: [
              {
                kasten: [
                  "1. {p:Klammern} und [[Potenzen|Summen]]",
                  "2. {g:mal und geteilt}",
                  "3. {b:plus und minus}, aber nur bei [[gleichartigen|allen]] Gliedern",
                ],
              },
              {
                bsp: [
                  "2x³ + 4x² · x − 6xy · y + 9xy²",
                  "= 2x³ + [[4x³|4x²]] − 6xy² + 9xy²",
                  "= [[6x³ + 3xy²|6x³ − 3xy²]]",
                ],
              },
              { bsp: ["(2x)² − 3x · x = 4x² − 3x² = [[x²|−x²]]"] },
            ],
          },
          { art: "training", was: "t8-misch", titel: "Zeile für Zeile", min: 14, info: ZEILE },
          {
            art: "blatt",
            wort: "Such die Fehler",
            titel: "Fehlerdetektiv",
            ...schnell,
            text: [
              "In jeder Rechnung steckt genau ein Fehler. Finde ihn und schreib die richtige Rechnung auf.",
              "<b>a)</b> 8x − 2 · 3x = 6 · 3x = 18x",
              "<b>b)</b> 4a · 3a + 2a² = 12a + 2a² = 14a²",
              "<b>c)</b> (3y)² − 5y² = 3y² − 5y² = −2y²",
              "Bau danach selbst eine Rechnung mit einem Fehler und lass sie jemanden finden.",
            ],
            loesung:
              "<p><b>a)</b> Punkt vor Strich: 8x − 6x = 2x</p><p><b>b)</b> 4a · 3a = 12a², also 14a². Das Ergebnis stimmt, der Zwischenschritt nicht.</p><p><b>c)</b> (3y)² = 9y², also 9y² − 5y² = 4y²</p>",
          },
          {
            art: "blatt",
            wort: "Rechne im Heft",
            titel: "Alles auf einem Zettel",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Schreib nach jedem Schritt eine neue Zeile. Zuerst nur die Produkte ausrechnen, alles andere abschreiben.",
            ],
            text: [
              "<b>a)</b> 7x + 3 · 4x − 5x &emsp; <b>b)</b> 2a · 5b − 3ab + a · b &emsp; <b>c)</b> (3x)² − 4x · 2x + x²",
              "<b>d)</b> Der Radweg besteht aus 4 Stücken, die je 3x lang sind, und einem Stück mit 2x. Schreib die Länge als Term und fasse zusammen.",
            ],
            kontrolle: { frage: "Setz bei c) für x die 5 ein. Was kommt heraus?", code: "50" },
            loesung:
              "<p><b>a)</b> 7x + 12x − 5x = 14x &ensp; <b>b)</b> 10ab − 3ab + ab = 8ab</p><p><b>c)</b> 9x² − 8x² + x² = 2x² &ensp; <b>d)</b> 4 · 3x + 2x = 14x</p>",
          },
        ],
      },
      {
        titel: "3.4 Klammern auflösen",
        ohne: true,
        bild: B + "te-4.svg",
        start:
          "900 € sind in der Kasse. Eine Sitzbank kostet 400 €, darauf gibt es 50 € Rabatt. In der Rechnung steht ein Minus vor einer Klammer, und genau da passieren die meisten Fehler.",
        material: ZEUG,
        lehrer: {
          buch: "S. 24 und 25",
          heft: "S. 6",
          bett: "Klammern auflösen (MB5V, A172)",
        },
        schritte: [
          warm(LOS, ["t8-plus", 0], ["t8-plus", 1], ["t8-mal", 0], ["t8-geteilt", 0], ["t8-gleichartig", 2]),
          { art: "entdecken", was: "t8-kasse", titel: "Rabatt auf die Bank", min: 10, info: RATE },
          {
            art: "kino",
            titel: "Kiwi kauft ein",
            min: 6,
            info: FILM,
            film: V.klammer,
            fragen: [
              [
                "Welche zwei Wege führen zum selben Ergebnis?",
                [
                  "*alles einzeln abziehen oder zuerst zusammenzählen",
                  "zuerst zusammenzählen oder alles multiplizieren",
                ],
              ],
              ["Was steht unsichtbar vor der ersten Zahl in der Klammer?", ["*ein Plus", "ein Minus"]],
              ["Was machst du bei einer Plusklammer?", ["*die Klammer weglassen", "alle Zeichen umdrehen"]],
            ],
          },
          {
            art: "heftseite",
            titel: "Für dein Heft",
            min: 8,
            info: HEFT,
            ueber: "Plus- und Minusklammer",
            zeilen: [
              {
                kasten: [
                  "{g:Plusklammer:} Klammer weglassen, alle Zeichen bleiben.",
                  "5x + (3x − 2) = 5x + 3x − 2",
                  "{p:Minusklammer:} Klammer und Minus weglassen, [[alle|nur das erste]] Zeichen in der Klammer umdrehen.",
                  "5x − (3x − 2) = 5x − 3x [[+|−]] 2",
                ],
              },
              { text: "Bei mehreren Klammern rechnest du von [[innen nach außen|links nach rechts]]:" },
              {
                bsp: [
                  "8x − [5x − (2x + 4)]",
                  "= 8x − [5x − 2x − 4]",
                  "= 8x − [3x − 4]",
                  "= 8x − 3x [[+|−]] 4 = 5x + 4",
                ],
              },
            ],
          },
          { art: "training", was: "t8-klammer", titel: "Klammern auflösen", min: 13, info: ZEILE },
          {
            art: "entdecken",
            was: "kette",
            titel: "Klammern in Klammern",
            ...schnell,
            info: "Findest du das Muster?",
            wer: "plan",
            sagt: "Sami schachtelt immer mehr Klammern ineinander. Was passiert dabei?",
            kette: [
              { f: "10 − (10 − 1) =", a: 1, h: "Rechne zuerst die Klammer.", l: "10 − 9 = 1" },
              {
                f: "10 − [10 − (10 − 1)] =",
                a: 9,
                h: "Von innen nach außen: 10 − 1, dann 10 − …",
                l: "10 − [10 − 9] = 10 − 1 = 9",
              },
              {
                f: "Und mit x? x − [x − (x − 1)] =",
                art: "term",
                a: "x − 1",
                v: ["x"],
                h: "Innen steht x − (x − 1). Was ergibt das?",
                l: "x − (x − 1) = 1, also x − 1",
              },
              {
                f: "Was kommt heraus, wenn man noch einmal „x − {…}“ davorschreibt?",
                w: ["1", "x − 1", "x + 1"],
                a: 0,
                h: "Du weißt schon: In der geschweiften Klammer steht x − 1.",
                l: "x − (x − 1) = 1. Es kommt immer abwechselnd 1 und x − 1 heraus.",
              },
            ],
            ende: ["licht", "Jede Minusklammer dreht alles um. Zwei davon heben sich wieder auf."],
          },
          {
            art: "blatt",
            wort: "Rechne im Heft",
            titel: "Kassensturz",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Schreib bei einer Minusklammer zuerst nur die Zeile ohne Klammer auf. Fass erst danach zusammen.",
              "Zu c): Die runde Klammer kommt zuerst dran.",
            ],
            text: [
              "<b>a)</b> 12x − (7x − 3) &emsp; <b>b)</b> 4a + (2b − a) − (5b + 3a)",
              "<b>c)</b> 10x − [6x − (x + 5)]",
              "<b>d)</b> In der Kasse sind k Euro. Du kaufst einen Basketballkorb für p Euro und bekommst 20 € Rabatt. Schreib zwei Terme für den Rest auf, einen mit und einen ohne Klammer.",
            ],
            kontrolle: { frage: "Setz bei a) für x die 4 ein. Was kommt heraus?", code: "23" },
            loesung:
              "<p><b>a)</b> 12x − 7x + 3 = 5x + 3 &ensp; <b>b)</b> 4a + 2b − a − 5b − 3a = −3b</p><p><b>c)</b> 10x − [6x − x − 5] = 10x − 5x + 5 = 5x + 5 &ensp; <b>d)</b> k − (p − 20) = k − p + 20</p>",
          },
        ],
      },
      {
        titel: "3.5 Ausmultiplizieren",
        ohne: true,
        bild: B + "te-5.svg",
        start:
          "Links Kräuter, rechts Blumen, beide Beete gleich tief. Du kannst sie einzeln berechnen oder als ein großes Rechteck. Beides muss dasselbe ergeben, und daraus wird eine Rechenregel.",
        material: ZEUG,
        lehrer: {
          buch: "S. 26",
          heft: "S. 7, Nr. 1 und 2, und S. 9",
          bett: "Ausmultiplizieren (B698, PDUM)",
        },
        schritte: [
          warm(LOS, ["t8-mal", 0], ["t8-mal", 1], ["t8-plus", 1], ["t8-hoch", 0], ["t8-gleichartig", 2]),
          { art: "entdecken", was: "t8-beete", titel: "Kräuter und Blumen", min: 10, info: RATE },
          {
            art: "kino",
            titel: "Zwei Rechtecke, eine Regel",
            min: 5,
            info: FILM,
            film: V.aus,
            bis: 240,
            fragen: [
              ["Was ist a · (b + c)?", ["*a · b + a · c", "a · b + c"]],
              ["Was wird aus −2 · (−4)?", ["−8", "*+8"]],
            ],
          },
          {
            art: "heftseite",
            titel: "Für dein Heft",
            min: 8,
            info: HEFT,
            ueber: "Ausmultiplizieren",
            zeilen: [
              {
                kasten: [
                  "Der Faktor vor der Klammer wird mit [[jedem|dem ersten]] Glied in der Klammer multipliziert:",
                  "{b:a · (b + c) = a · b + a · c}",
                ],
              },
              {
                neben: [
                  { bild: platten({ x: 1, 1: 3 }, { x: 2 }, { hoehe: 210, text: "2x mal (x + 3)" }) },
                  {
                    bsp: [
                      "2x · (x + 3) = 2x² + [[6x|3]]",
                      "−3 · (2x − 5) = −6x [[+ 15|− 15]]",
                      "(4 − x) · 2y = 8y − [[2xy|2x]]",
                    ],
                  },
                ],
              },
              {
                text: "Steht ein Minus vor dem Produkt, kommt das Ergebnis zuerst in eine Klammer:",
              },
              { bsp: ["5x² − 2x · (x − 4) = 5x² − (2x² − 8x) = 3x² [[+ 8x|− 8x]]"] },
            ],
          },
          { art: "training", was: "t8-aus", titel: "Ausmultiplizieren", min: 13, info: STERNE },
          {
            art: "entdecken",
            was: "kette",
            titel: "Im Kopf statt mit dem Taschenrechner",
            ...schnell,
            info: "Mit Klammern geht Kopfrechnen leichter.",
            wer: "helm",
            sagt: "Mila rechnet 7 · 98 im Kopf: 7 · (100 − 2). Mach es genauso.",
            kette: [
              { f: "7 · 98 =", a: 686, h: "700 − 14", l: "7 · 100 − 7 · 2 = 686" },
              { f: "12 · 103 =", a: 1236, h: "12 · (100 + 3)", l: "1200 + 36 = 1236" },
              { f: "25 · 39 =", a: 975, h: "25 · (40 − 1)", l: "1000 − 25 = 975" },
            ],
            ende: [
              "licht",
              "Auch beim schriftlichen Multiplizieren steckt diese Regel drin: 7 · 98 = 7 · 90 + 7 · 8.",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne im Heft",
            titel: "Beete berechnen",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Mal den Faktor mit Pfeilen zu jedem Glied in der Klammer.",
              "Zu c): Vor der 3 steht ein Minus. Setz um das Produkt zuerst eine Klammer.",
            ],
            text: [
              "<b>a)</b> 4 · (3x − 2y) &emsp; <b>b)</b> −2a · (5 − 3a) &emsp; <b>c)</b> 7x − 3 · (x − 6)",
              "<b>d)</b> Ein Beet ist x + 4 lang und 3x breit. Zeichne es aus Platten und gib die Fläche ohne Klammer an.",
            ],
            kontrolle: { frage: "Setz bei c) für x die 5 ein. Was kommt heraus?", code: "38" },
            loesung:
              "<p><b>a)</b> 12x − 8y &ensp; <b>b)</b> −10a + 6a² &ensp; <b>c)</b> 7x − (3x − 18) = 4x + 18</p><p><b>d)</b> 3x · (x + 4) = 3x² + 12x, also 3 Platten x² und 12 Streifen x</p>",
          },
        ],
      },
      {
        titel: "3.6 Faktorisieren",
        ohne: true,
        bild: B + "te-6.svg",
        start:
          "Zwei Beete sollen nebeneinanderliegen und gleich hoch sein. Welche Höhe passt zu beiden? Wer sie findet, macht aus einer Summe ein Produkt.",
        material: ZEUG,
        lehrer: {
          buch: "S. 27 und S. 28, Nr. 3 bis 5",
          heft: "S. 7 und 8, Nr. 3 bis 5",
          bett: "Ausklammern (1R34, JALF, 61CX)",
        },
        schritte: [
          warm(LOS, ["t8-aus", 0], ["t8-aus", 0], ["t8-aus", 1], ["t8-geteilt", 0], ["t8-geteilt", 1]),
          { art: "entdecken", was: "t8-schieben", titel: "Beete zusammenschieben", min: 10, info: RATE },
          {
            art: "kino",
            titel: "Rückwärts",
            min: 3,
            info: FILM,
            film: V.aus,
            von: 240,
            fragen: [
              [
                "Ein Glied wird ganz ausgeklammert. Was bleibt in der Klammer übrig?",
                ["*eine 1", "nichts", "eine 0"],
              ],
            ],
          },
          {
            art: "heftseite",
            titel: "Für dein Heft",
            min: 8,
            info: HEFT,
            ueber: "Ausklammern",
            zeilen: [
              {
                kasten: [
                  "Steckt in allen Gliedern derselbe Faktor, darfst du ihn {b:ausklammern}. Aus der Summe wird ein [[Produkt|Quotient]].",
                  "{b:a · b + a · c = a · (b + c)}",
                ],
              },
              {
                bsp: [
                  "6x² + 9x = 3x · 2x + 3x · 3 = [[3x(2x + 3)|3(2x² + 3x)]]",
                  "x² + x = x · x + x · 1 = x(x + [[1|0]])",
                  "10ab − 15b = 5b([[2a − 3|2a − 3b]])",
                ],
              },
              {
                text: "So findest du den größten Faktor: zuerst die größte Zahl, die in allen Gliedern steckt, dann die Variablen, die [[überall|irgendwo]] vorkommen.",
              },
              { text: "Probe: wieder [[ausmultiplizieren|einsetzen]]" },
            ],
          },
          { art: "training", was: "t8-faktor", titel: "Ausklammern", min: 14, info: STERNE },
          {
            art: "entdecken",
            was: "kette",
            titel: "Rechentricks mit Ausklammern",
            ...schnell,
            info: "Suche immer zuerst den gemeinsamen Faktor.",
            wer: "plan",
            sagt: "Lotta rechnet 17 · 13 + 17 · 7 in drei Sekunden im Kopf.",
            kette: [
              { f: "17 · 13 + 17 · 7 =", a: 340, h: "17 · (13 + 7)", l: "17 · 20 = 340" },
              { f: "48 · 26 − 38 · 26 =", a: 260, h: "26 kommt zweimal vor.", l: "(48 − 38) · 26 = 260" },
              {
                f: "Die Summe aus einer Zahl und ihrem Doppelten ist immer durch 3 teilbar. Welcher Term zeigt das?",
                w: ["x + 2x = 3x", "x · 2x = 2x²", "x + 2 = 3"],
                a: 0,
                kurz: true,
                h: "Die Zahl heißt x, ihr Doppeltes 2x.",
                l: "x + 2x = 3x ist das Dreifache von x.",
              },
            ],
            ende: ["licht", "Ausklammern macht Rechnungen kürzer, und man erkennt Teiler auf einen Blick."],
          },
          {
            art: "blatt",
            wort: "Rechne im Heft",
            titel: "Gemeinsame Seite",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Welche Zahl steckt in allen Gliedern? Welche Variable?",
              "Zu c): Ein Glied wird ganz ausgeklammert. Vergiss die 1 nicht.",
            ],
            text: [
              "Klammere so viel wie möglich aus. Mach jedes Mal die Probe.",
              "<b>a)</b> 8x + 12 &emsp; <b>b)</b> 6a² − 9ab &emsp; <b>c)</b> 4x²y + 4xy",
              "<b>d)</b> Zwei Beete sind 10x² und 25x groß. Wie hoch können sie nebeneinander höchstens sein, und wie breit ist dann jedes?",
            ],
            kontrolle: { frage: "Welche Zahl steht bei a) vor der Klammer?", code: "4" },
            loesung:
              "<p><b>a)</b> 4(2x + 3) &ensp; <b>b)</b> 3a(2a − 3b) &ensp; <b>c)</b> 4xy(x + 1)</p><p><b>d)</b> 10x² + 25x = 5x(2x + 5): 5x hoch, 2x und 5 breit</p>",
          },
        ],
      },

      /* ================= Summenterme und binomische Formeln ================= */
      {
        titel: "3.7 Summenterme multiplizieren",
        ohne: true,
        bild: B + "te-7.svg",
        start:
          "Der Hof wächst in zwei Richtungen, nach rechts und nach unten. Dabei entstehen vier Flächen, nicht nur zwei. Wer eine vergisst, bestellt zu wenig Pflaster.",
        material: ZEUG,
        lehrer: {
          buch: "S. 31 und 32",
          heft: "S. 10 und 11",
          bett: "Am Rechteck (Y1UW), Ausmultiplizieren (291G, VC3F)",
        },
        schritte: [
          warm(LOS, ["t8-aus", 0], ["t8-aus", 1], ["t8-faktor", 0], ["t8-plus", 1], ["t8-hoch", 1]),
          { art: "entdecken", was: "t8-hof", titel: "Der Hof wird größer", min: 11, info: RATE },
          {
            art: "kino",
            titel: "Klammer mal Klammer",
            min: 4,
            info: FILM,
            film: V.summen,
            fragen: [
              [
                "Womit wird jedes Glied der ersten Klammer multipliziert?",
                ["*mit jedem Glied der zweiten Klammer", "nur mit dem Glied an derselben Stelle"],
              ],
              ["Wie viele Produkte entstehen bei (a + b)(c + d)?", ["2", "3", "*4"]],
              [
                "Welche Glieder werden im ersten Beispiel am Ende zusammengefasst?",
                ["*die beiden in der Mitte mit ab", "die beiden Quadrate a² und b²"],
              ],
            ],
          },
          {
            art: "heftseite",
            titel: "Für dein Heft",
            min: 8,
            info: HEFT,
            ueber: "Summenterme multiplizieren",
            zeilen: [
              {
                kasten: [
                  "Jedes Glied der ersten Klammer wird mit [[jedem|einem]] Glied der zweiten Klammer multipliziert:",
                  "{b:(a + b)(c + d) = ac + ad + bc + bd}",
                ],
              },
              {
                neben: [
                  {
                    bild: platten(
                      { x: 1, 1: 3 },
                      { x: 1, 1: 2 },
                      { hoehe: 190, text: "(x + 3) mal (x + 2)" },
                    ),
                  },
                  {
                    bsp: ["(x + 3)(x + 2)", "= x² + 2x + 3x + 6", "= [[x² + 5x + 6|x² + 6]]"],
                  },
                ],
              },
              {
                neben: [
                  {
                    bild: PLATTEN.kreuz(
                      ["2x", "−1"],
                      ["x", "4"],
                      [
                        ["2x²", "−x"],
                        ["8x", "−4"],
                      ],
                    ),
                  },
                  { bsp: ["(2x − 1)(x + 4)", "= [[2x² + 7x − 4|2x² + 9x − 4]]"] },
                ],
              },
              {
                text: "Steht ein Minus davor, kommt das Ergebnis zuerst in eine Klammer: x² − (x − 3)(x + 1) = x² − (x² − 2x − 3) = [[2x + 3|−2x − 3]]",
              },
            ],
          },
          { art: "training", was: "t8-summen", titel: "Klammer mal Klammer", min: 15, info: STERNE },
          {
            art: "entdecken",
            was: "kette",
            titel: "Vier Zahlen hintereinander",
            ...schnell,
            info: "Ein Zahlenrätsel, das immer aufgeht. Warum?",
            wer: "plan",
            sagt: "Nimm vier Zahlen hintereinander, zum Beispiel 5, 6, 7, 8. Rechne: die mittleren mal, minus die äußeren mal.",
            kette: [
              { f: "6 · 7 − 5 · 8 =", a: 2, h: "42 − 40", l: "42 − 40 = 2" },
              { f: "Und bei 10, 11, 12, 13?", a: 2, h: "11 · 12 − 10 · 13", l: "132 − 130 = 2" },
              {
                f: "Zeig, dass es immer 2 ist. Die erste Zahl heißt x.",
                art: "zeilen",
                s: "(x + 1)(x + 2) − x(x + 3)",
                a: "2",
                v: ["x"],
                h: "Multipliziere beide Produkte aus. Um das zweite Ergebnis kommt eine Klammer.",
                l: "x² + 3x + 2 − (x² + 3x) = 2",
                dann: [
                  "helm",
                  "Das x ist weg! Also kommt es gar nicht darauf an, mit welcher Zahl du anfängst.",
                ],
              },
            ],
            ende: [
              "licht",
              "Mit einem Term beweist du etwas für <b>alle</b> Zahlen auf einmal. Mit Beispielen geht das nie.",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne im Heft",
            titel: "Pflaster für den Hof",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zeichne vier Pfeile, dann vergisst du kein Produkt.",
              "Zu d): Die Fläche des Platzes minus die Fläche der Bühne. Um die zweite Fläche gehört eine Klammer.",
            ],
            text: [
              "<b>a)</b> (x + 4)(x + 7) &emsp; <b>b)</b> (3a − 2)(a + 5)",
              "<b>c)</b> Ein Platz ist x + 8 lang und x − 3 breit. Gib die Fläche ohne Klammern an.",
              "<b>d)</b> Auf dem Platz aus c) steht eine Bühne, x + 1 lang und x − 5 breit. Wie groß ist der Rest?",
            ],
            kontrolle: { frage: "Setz bei a) für x die 3 ein. Was kommt heraus?", code: "70" },
            loesung:
              "<p><b>a)</b> x² + 11x + 28 &ensp; <b>b)</b> 3a² + 13a − 10 &ensp; <b>c)</b> x² + 5x − 24</p><p><b>d)</b> x² + 5x − 24 − (x² − 4x − 5) = 9x − 19</p>",
          },
        ],
      },
      {
        titel: "3.8 Binomische Formeln",
        ohne: true,
        bild: B + "te-8.svg",
        stunden: [
          {
            titel: "Erste und zweite Formel",
            start:
              "Ein quadratisches Spielfeld bekommt an zwei Seiten 3 m dazu. Viele rechnen die neue Fläche zu klein aus. Findest du heraus, was sie vergessen?",
            material: ZEUG,
            lehrer: {
              buch: "S. 34 und 35",
              heft: "S. 10 und 12",
              bett: "Erste Formel (QGUG), zweite Formel (2FTP)",
            },
            schritte: [
              warm(LOS, ["t8-summen", 0], ["t8-summen", 0], ["t8-hoch", 0], ["t8-hoch", 1], ["t8-aus", 1]),
              { art: "entdecken", was: "t8-quadrat", titel: "Was fehlt im Quadrat?", min: 12, info: RATE },
              {
                art: "kino",
                titel: "Zwei Formeln mit Muster",
                min: 3,
                info: FILM,
                film: V.binom,
                bis: 121,
                fragen: [
                  [
                    "Woher kommt die Mitte 2ab?",
                    ["*ab und ba sind gleich, zusammen 2ab", "a · b wird hoch zwei gerechnet"],
                  ],
                  [
                    "Worin unterscheidet sich die zweite Formel von der ersten?",
                    ["*nur im Zeichen in der Mitte", "im Zeichen vor b²"],
                  ],
                ],
              },
              {
                art: "heftseite",
                titel: "Für dein Heft",
                min: 8,
                info: HEFT,
                ueber: "Erste und zweite binomische Formel",
                zeilen: [
                  {
                    neben: [
                      {
                        bild: platten(
                          { x: 1, y: 1 },
                          { x: 1, y: 1 },
                          { hoehe: 210, namen: { x: "a", y: "b" }, text: "Quadrat mit der Seite a + b" },
                        ),
                      },
                      {
                        kasten: [
                          "{g:1. binomische Formel:}",
                          "(a + b)² = a² [[+ 2ab|+ ab]] + b²",
                          "{p:2. binomische Formel:}",
                          "(a − b)² = a² − 2ab [[+|−]] b²",
                        ],
                      },
                    ],
                  },
                  {
                    bsp: [
                      "(x + 5)² = x² + 2 · x · 5 + 5² = x² + [[10x|5x]] + 25",
                      "(3x − 2y)² = (3x)² − 2 · 3x · 2y + (2y)² = [[9x² − 12xy + 4y²|3x² − 12xy + 2y²]]",
                    ],
                  },
                  {
                    text: "Häufigster Fehler: (x + 5)² ist [[nicht|genau]] x² + 25. Das Doppelte in der Mitte fehlt.",
                  },
                ],
              },
              { art: "training", was: "t8-binom", titel: "Formeln anwenden", min: 14, info: STERNE },
              {
                art: "entdecken",
                was: "kette",
                titel: "Quadratzahlen im Kopf",
                ...schnell,
                info: "Mit der Formel geht es ohne Taschenrechner.",
                wer: "helm",
                sagt: "Toni rechnet 21² im Kopf: (20 + 1)² = 400 + 40 + 1",
                kette: [
                  {
                    f: "32² =",
                    a: 1024,
                    x: [[904, "Das Doppelte fehlt: 2 · 30 · 2 = 120"]],
                    h: "(30 + 2)² = 900 + … + 4",
                    l: "900 + 120 + 4 = 1024",
                  },
                  {
                    f: "49² =",
                    a: 2401,
                    x: [[2499, "2500 − 100 + 1"]],
                    h: "(50 − 1)² = 2500 − 100 + 1",
                    l: "2500 − 100 + 1 = 2401",
                  },
                  {
                    f: "105² =",
                    a: 11025,
                    x: [[10025, "Das Doppelte fehlt: 2 · 100 · 5 = 1000"]],
                    h: "(100 + 5)²",
                    l: "10\u00a0000 + 1000 + 25 = 11\u00a0025",
                  },
                ],
                ende: [
                  "licht",
                  "Zahlen, die auf 5 enden, gehen noch schneller. Bei 35² rechnest du 3 · 4 = 12 und hängst 25 an: 1225. Warum?",
                ],
              },
              {
                art: "blatt",
                wort: "Rechne im Heft",
                titel: "Spielfelder",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Schreib die Formel darüber und markiere a und b in zwei Farben.",
                  "Zu c): 31 = 30 + 1 und 29 = 30 − 1",
                ],
                text: [
                  "<b>a)</b> (x + 6)² &emsp; <b>b)</b> (2a − 5)² &emsp; <b>c)</b> Rechne im Kopf: 31² und 29²",
                  "<b>d)</b> Um ein quadratisches Becken mit der Seite x läuft ein 2 m breiter Weg. Gib die Fläche von Becken und Weg zusammen an, einmal mit und einmal ohne Klammer.",
                ],
                kontrolle: { frage: "Wie viel ist 31² − 29²?", code: "120" },
                loesung:
                  "<p><b>a)</b> x² + 12x + 36 &ensp; <b>b)</b> 4a² − 20a + 25 &ensp; <b>c)</b> 961 und 841</p><p><b>d)</b> Der Weg kommt auf beiden Seiten dazu: (x + 4)² = x² + 8x + 16</p>",
              },
            ],
          },
          {
            titel: "Dritte Formel",
            start:
              "Wegen der neuen Treppe wird das Schulgartenbeet auf einer Seite kürzer und auf der anderen um genauso viel länger. Bleibt es gleich groß?",
            material: ZEUG,
            lehrer: {
              buch: "S. 36 und S. 37, Nr. 1 bis 5",
              heft: "S. 13 und 14",
              bett: "Dritte Formel (CRUV), alle drei (RMVV), Zahlen (GBPF)",
            },
            schritte: [
              warm(LOS, ["t8-binom", 0], ["t8-binom", 0], ["t8-binom", 1], ["t8-summen", 0], ["t8-hoch", 1]),
              { art: "entdecken", was: "t8-tausch", titel: "Länger und kürzer", min: 11, info: RATE },
              {
                art: "kino",
                titel: "Die dritte Formel",
                min: 4,
                info: FILM,
                film: V.binom,
                von: 121,
                fragen: [
                  [
                    "Warum hat die dritte Formel keine Mitte?",
                    ["*−ab und +ab heben sich auf", "man lässt sie weg, weil sie klein ist"],
                  ],
                  [
                    "Was rät dir das Video bei den drei Formeln?",
                    ["*sie auswendig zu lernen", "sie jedes Mal neu auszumultiplizieren"],
                  ],
                ],
              },
              {
                art: "heftseite",
                titel: "Für dein Heft",
                min: 6,
                info: HEFT,
                ueber: "Dritte binomische Formel",
                zeilen: [
                  {
                    kasten: [
                      "{b:3. binomische Formel:} (a + b)(a − b) = a² [[− b²|+ b²]]",
                      "Die mittleren Glieder [[heben sich auf|verdoppeln sich]]: −ab + ab = 0",
                    ],
                  },
                  {
                    bsp: [
                      "(x + 7)(x − 7) = x² − [[49|14]]",
                      "(4x − 3y)(4x + 3y) = (4x)² − (3y)² = [[16x² − 9y²|4x² − 3y²]]",
                      "28 · 32 = (30 − 2)(30 + 2) = 900 − 4 = [[896|904]]",
                    ],
                  },
                  {
                    text: "Welche Formel passt? Gleiche Zeichen in beiden Klammern: erste oder zweite. Verschiedene Zeichen: [[dritte|erste]].",
                  },
                ],
              },
              { art: "training", was: "t8-binom3", titel: "Dritte Formel", min: 9, info: STERNE },
              { art: "training", was: "t8-formel", titel: "Formel mit Lücken", min: 8, info: STERNE },
              {
                art: "blatt",
                wort: "Knobel",
                titel: "Welches Rechteck ist größer?",
                ...schnell,
                text: [
                  "Alle Rechtecke haben den Umfang 40 m. Ihre Seiten sind 10 + b und 10 − b lang.",
                  "<b>a)</b> Berechne die Fläche für b = 0, 1, 2, 3, 4 und 5.",
                  "<b>b)</b> Wie viel fehlt jedes Mal bis 100 m²? Erkläre das mit einer binomischen Formel.",
                  "<b>c)</b> Welches Rechteck mit 40 m Umfang hat also die größte Fläche?",
                ],
                loesung:
                  "<p><b>a)</b> 100, 99, 96, 91, 84, 75 (in m²)</p><p><b>b)</b> Es fehlen 0, 1, 4, 9, 16, 25, also b². (10 + b)(10 − b) = 100 − b²</p><p><b>c)</b> das Quadrat mit b = 0</p>",
              },
              {
                art: "blatt",
                wort: "Rechne im Heft",
                titel: "Drei Formeln",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Sind die Zeichen in beiden Klammern verschieden, ist es die dritte Formel.",
                  "Zu c): Rechne beide Produkte einzeln aus. Um das zweite Ergebnis kommt eine Klammer.",
                ],
                text: [
                  "<b>a)</b> (x − 9)(x + 9) &emsp; <b>b)</b> (5a + 2b)(5a − 2b)",
                  "<b>c)</b> (x + 3)² − (x + 3)(x − 3)",
                  "<b>d)</b> Ein quadratisches Grundstück wird auf einer Seite 4 m kürzer und auf der anderen 4 m länger. Um wie viel Quadratmeter wird es kleiner?",
                ],
                kontrolle: { frage: "Setz bei c) für x die 4 ein. Was kommt heraus?", code: "42" },
                loesung:
                  "<p><b>a)</b> x² − 81 &ensp; <b>b)</b> 25a² − 4b² &ensp; <b>c)</b> x² + 6x + 9 − (x² − 9) = 6x + 18</p><p><b>d)</b> x² − (x + 4)(x − 4) = 16, also immer um 16 m²</p>",
              },
            ],
          },
        ],
      },
      {
        titel: "3.9 Mit Formeln faktorisieren",
        ohne: true,
        bild: B + "te-9.svg",
        start:
          "Ein Stapel Platten, ein Stapel Streifen, ein paar Einer: Kann man daraus ein lückenloses Quadrat legen? Mit den binomischen Formeln weißt du es schon vorher.",
        material: ZEUG,
        lehrer: {
          buch: "S. 34, Nr. 5, S. 35, Nr. 6, S. 36, Nr. 5, und S. 37, Nr. 6 bis 8",
          heft: "S. 12, Nr. 3, S. 13, Nr. 3, und S. 14",
          bett: "Formeln rückwärts (9D4T), Terme ergänzen (3GU6)",
        },
        schritte: [
          warm(LOS, ["t8-binom", 0], ["t8-binom3", 0], ["t8-faktor", 0], ["t8-faktor", 1], ["t8-formel", 0]),
          { art: "entdecken", was: "t8-puzzle", titel: "Ein Quadrat legen", min: 10, info: RATE },
          {
            art: "kino",
            titel: "Formeln rückwärts",
            min: 4,
            info: FILM,
            film: V.rueck,
            fragen: [
              [
                "Was wird hier rückwärts gemacht?",
                ["*Aus einer Summe wird wieder ein Produkt.", "Aus einem Produkt wird eine Summe."],
              ],
              [
                "Womit prüft man, ob es wirklich eine binomische Formel ist?",
                ["*mit dem Glied in der Mitte", "nur mit dem letzten Glied"],
              ],
            ],
          },
          {
            art: "heftseite",
            titel: "Für dein Heft",
            min: 8,
            info: HEFT,
            ueber: "Mit Formeln faktorisieren",
            zeilen: [
              {
                kasten: [
                  "So prüfst du einen Term mit drei Gliedern:",
                  "1. Sind das erste und das letzte Glied {b:Quadrate}?",
                  "2. Ist die Mitte das [[Doppelte|Dreifache]] vom Produkt der beiden?",
                ],
              },
              {
                bsp: [
                  "x² + 12x + 36 = (x + 6)², denn 2 · x · 6 = [[12x|36]]",
                  "9x² − 30x + 25 = ([[3x − 5|9x − 25]])²",
                  "x² − 64 = [[(x + 8)(x − 8)|(x − 8)²]]",
                  "x² + 5x + 9 geht nicht, denn 2 · x · 3 = 6x",
                ],
              },
              {
                text: "Steckt überall derselbe Faktor, klammerst du ihn [[zuerst|zuletzt]] aus:",
              },
              { bsp: ["2x² − 18 = 2(x² − 9) = 2(x + 3)(x − 3)"] },
            ],
          },
          { art: "training", was: "t8-rueck", titel: "Schreib als Produkt", min: 14, info: STERNE },
          {
            art: "entdecken",
            was: "kette",
            titel: "Die fehlenden Einer",
            ...schnell,
            info: "Dieser Trick hilft dir bald bei den Extremwerten.",
            wer: "helm",
            sagt: "Auf dem Hof liegen x² und 10 Streifen. Wie viele Einer brauchst du für ein volles Quadrat?",
            kette: [
              {
                f: "x² + 10x + ? ist ein Quadrat.",
                a: 25,
                h: "Je 5 Streifen rechts und unten. Wie groß ist die Ecke?",
                l: "5 · 5 = 25",
              },
              {
                f: "x² + 14x + ? ist ein Quadrat.",
                a: 49,
                h: "Die Hälfte von 14, mit sich selbst multipliziert",
                l: "7 · 7 = 49",
              },
              {
                f: "Du hast nur x² + 10x + 21. Wie viele Einer fehlen zum Quadrat?",
                a: 4,
                h: "Für das Quadrat brauchst du 25.",
                l: "25 − 21 = 4, also x² + 10x + 21 = (x + 5)² − 4",
              },
            ],
            ende: [
              "licht",
              "Das heißt <b>quadratische Ergänzung</b>. Damit findest du später den kleinsten Wert von Termen.",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne im Heft",
            titel: "Quadrate erkennen",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Was ergibt mit sich selbst multipliziert das erste Glied, was das letzte?",
              "Zu c): Klammere zuerst die 3 aus.",
            ],
            text: [
              "Schreib als Produkt. Mach jedes Mal die Probe.",
              "<b>a)</b> x² − 16x + 64 &emsp; <b>b)</b> 49a² − 4b² &emsp; <b>c)</b> 3x² + 18x + 27",
              "<b>d)</b> Ein quadratischer Platz hat die Fläche 4x² + 20x + 25. Wie lang ist eine Seite?",
            ],
            kontrolle: { frage: "Welche Zahl steht bei a) in der Klammer?", code: "8~-8~−8" },
            loesung:
              "<p><b>a)</b> (x − 8)² &ensp; <b>b)</b> (7a + 2b)(7a − 2b) &ensp; <b>c)</b> 3(x² + 6x + 9) = 3(x + 3)²</p><p><b>d)</b> 4x² + 20x + 25 = (2x + 5)², eine Seite ist 2x + 5 lang.</p>",
          },
        ],
      },
      {
        titel: "3.10 Übungen zu Termen",
        ohne: true,
        bild: B + "te-10.svg",
        start:
          "Der erste Bauabschnitt ist geplant! Jetzt prüfst du, was schon sitzt, und übst genau das, was noch wackelt. Das hilft dir auch vor der Schulaufgabe.",
        material: ZEUG,
        lehrer: {
          buch: "S. 28, 29, 37 und 38 und S. 49, Nr. 1 bis 8",
          heft: "S. 9, 15 und 16",
          bett: "Tests: Ausklammern (T12DB), Summenterme (4A5D4), binomische Formeln (F7RQX)",
        },
        schritte: [
          {
            art: "test",
            titel: "Sitzt alles?",
            min: 15,
            info: "Zehn Aufgaben, jede nur einmal. Danach weißt du, was schon sitzt und was du noch üben kannst.",
            themen: [
              ["Gleichartige Glieder", "t8-gleichartig", 1],
              ["Addieren und subtrahieren", "t8-plus", 1],
              ["Multiplizieren", "t8-mal", 1],
              ["Klammer hoch zwei", "t8-hoch", 1],
              ["Klammern auflösen", "t8-klammer", 0],
              ["Ausmultiplizieren", "t8-aus", 1],
              ["Ausklammern", "t8-faktor", 1],
              ["Klammer mal Klammer", "t8-summen", 0],
              ["Binomische Formeln", "t8-binom", 1],
              ["Dritte Formel", "t8-binom3", 1],
            ],
          },
          {
            art: "zirkel",
            titel: "Übungszirkel",
            min: 25,
            info: "Fang mit dem an, was im Test noch nicht geklappt hat. Jede geschaffte Stufe bringt einen Stern.",
            gruppen: [
              [
                "Plus, minus, mal",
                ["t8-gleichartig", "t8-plus", "t8-mauer", "t8-mal", "t8-hoch", "t8-geteilt", "t8-misch"],
              ],
              ["Klammern", ["t8-klammer", "t8-aus", "t8-faktor", "t8-summen"]],
              ["Formeln", ["t8-binom", "t8-binom3", "t8-formel", "t8-rueck"]],
            ],
          },
          {
            art: "blatt",
            wort: "Rechne im Heft",
            titel: "Der ganze Plan",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu b): Zuerst die Formel, das Ergebnis bleibt in einer Klammer. Danach das Minus.",
              "Zu d): Länge mal Breite vom ganzen Hof, minus die Fläche vom Beet",
            ],
            text: [
              "<b>a)</b> 3x · 4x − 2x(x − 5) &emsp; <b>b)</b> (x + 4)² − (x − 2)² &emsp; <b>c)</b> Klammere aus: 15a²b − 10ab",
              "<b>d)</b> Der Hof ist 3x lang und x + 6 breit. In der Ecke liegt ein quadratisches Beet mit der Seite x. Gib die Fläche ohne Beet so kurz wie möglich an.",
            ],
            kontrolle: { frage: "Setz bei b) für x die 3 ein. Was kommt heraus?", code: "48" },
            loesung:
              "<p><b>a)</b> 12x² − 2x² + 10x = 10x² + 10x &ensp; <b>b)</b> x² + 8x + 16 − (x² − 4x + 4) = 12x + 12</p><p><b>c)</b> 5ab(3a − 2) &ensp; <b>d)</b> 3x(x + 6) − x² = 3x² + 18x − x² = 2x² + 18x</p>",
          },
        ],
      },
      { titel: "3.11 Extremwerte", ohne: true, schritte: [] },
      { titel: "3.12 Quadratische Ergänzung", ohne: true, schritte: [] },
      { titel: "3.13 Extremwertaufgaben", ohne: true, schritte: [] },
      { titel: "3.14 Gleichungen", ohne: true, schritte: [] },
      { titel: "3.15 Gleichungen mit Klammern", ohne: true, schritte: [] },
      { titel: "3.16 Textaufgaben", ohne: true, schritte: [] },
      { titel: "3.17 Vermischte Übungen", ohne: true, schritte: [] },
    ],
  };

  // Hochzahlen ab 4 stehen nicht in der Schrift, sie werden überall klein hochgestellt. Im Heft und in der Hausaufgabe bleiben
  // kurze Terme in einer Zeile
  const hoch = x => {
    if (typeof x == "string") return /[⁰⁴-⁹]/.test(x) ? TERM.html(x) : x;
    if (Array.isArray(x)) return x.map(hoch);
    if (!x || typeof x != "object") return x;
    for (const k of Object.keys(x)) if (!["a", "s", "m", "x", "code"].includes(k)) x[k] = hoch(x[k]);
    return x;
  };
  const fest = x =>
    typeof x == "string"
      ? MZ.fest(x)
      : Array.isArray(x)
        ? x.map(fest)
        : Object.fromEntries(Object.entries(x).map(([k, y]) => [k, k == "bild" ? y : fest(y)]));
  for (const k of THEMEN.ter8b.kapitel) hoch(k);
  for (const s of THEMEN.ter8b.kapitel.flatMap(k => k.stunden || [k]).flatMap(x => x.schritte || []))
    if (s.art == "heftseite") s.zeilen = fest(s.zeilen);
    else if (s.art == "blatt") {
      s.text = s.text.map(t => MZ.fest(t));
      if (s.loesung) s.loesung = MZ.fest(s.loesung);
    }

  ANKERPLATZ.verbinde("8-ii-ter8b", THEMEN.ter8b.kapitel);
  PAUSENHOF();
}

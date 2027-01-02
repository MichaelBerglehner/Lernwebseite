/* Mathematik, Klasse 8 II/III, Lernbereich 3: Terme und Gleichungen. Die Nummern 3.1, 3.2 … sind dieselben wie im Unterricht.

   Jede Kachel ist ein Kapitel mit Schritten, wie in den Modulen für Informatik (siehe js/lernen/stunde.js). Die Arten warm,
   training, entdecken, kino, heftseite, test und zirkel sind wie in Klasse 5, siehe klasse-5-natuerliche-zahlen.js.
   Terme stehen überall so da, wie man sie liest: 4x² − 12xy + 9y². Hochzahlen ab 4 tippt man als ⁴, ⁵ … ein.
   Bilder aus Platten: js/mathe/platten.js, Pfeile und Wertetabellen: js/mathe/wertetabelle.js. Felder zum Eintippen:
   js/mathe/term-felder.js und js/mathe/gleichung-felder.js.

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
    extrem: ["Extremwerte", "hOg17k8VrQ8", "6:56"],
    ergaenz: ["Quadratische Ergänzung", "RYyxvlDLhnY", "6:06"],
    gleich: ["Gleichungen mit Variablen auf beiden Seiten", "NSa6nzg8HyQ", "5:30"],
    glklammer: ["Gleichungen mit Klammern", "Kixtlt-j3Vw", "5:14"],
    figuren: ["Geometrische Probleme mit Gleichungen lösen", "g85W_t_IPfs", "4:10"],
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
  // Zeile einer Gleichung im Hefteintrag, die Gleichheitszeichen stehen untereinander. l: Breite der linken Seite in em
  const zl = (links, rechts, was = "", l = 5) =>
    `<div class="mt-heftzeile" style="--l:${l}em"><span>${links}</span><span>=</span><span>${rechts}</span>${was && `<span class="mt-op">| ${was}</span>`}</div>`;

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
      /* ================= Extremwerte ================= */
      {
        titel: "3.11 Extremwerte",
        ohne: true,
        bild: B + "te-11.svg",
        start:
          "Der Springbrunnen ist da! Das Wasser fliegt in einem Bogen, erst hinauf und dann wieder herunter. Mit einem Term kannst du genau sagen, wo der höchste Punkt liegt.",
        material: ZEUG,
        lehrer: {
          buch: "S. 39 bis 41",
          heft: "S. 17 bis 19",
          bett: "Scheitelpunktform beschreiben (P8U1)",
        },
        schritte: [
          warm(
            "Werte ausrechnen und Formeln erkennen: Beides brauchst du heute.",
            ["t8-wert", 0],
            ["t8-wert", 1],
            ["t8-wert", 1],
            ["t8-binom", 0],
            ["t8-rueck", 0],
          ),
          { art: "entdecken", was: "t8-brunnen", titel: "Der Springbrunnen", min: 12, info: RATE },
          {
            art: "kino",
            titel: "Fußball, Brücke, Parabel",
            min: 8,
            info: FILM,
            film: V.extrem,
            fragen: [
              [
                "Wie heißt der größte oder kleinste Wert eines quadratischen Terms?",
                ["*Extremwert", "Mittelwert"],
              ],
              [
                "Die Zahl vor der Klammer ist negativ. Was hat der Term dann?",
                ["*ein Maximum", "ein Minimum"],
              ],
              [
                "In der Klammer steht x + 3. Für welches x kommt der Extremwert heraus?",
                ["x = 3", "*x = −3"],
              ],
            ],
          },
          {
            art: "heftseite",
            titel: "Für dein Heft",
            min: 8,
            info: HEFT,
            ueber: "Extremwerte quadratischer Terme",
            zeilen: [
              {
                text: "Ein {b:quadratischer Term} hat die höchste Hochzahl [[2|3]]. Sein größter oder kleinster Wert heißt {g:Extremwert}.",
              },
              {
                neben: [
                  {
                    bild: WERTE.pfeile([1, 2, 3, 4, 5], [5, 2, 1, 2, 5], {
                      von: -0.4,
                      bis: 5.6,
                      oben: 5.6,
                      unten: 0,
                      breite: 290,
                      hoehe: 210,
                      mark: 3,
                      kurve: x => (x - 3) ** 2 + 1,
                    }),
                  },
                  {
                    kasten: [
                      "T(x) = a · (x − m)² + n",
                      "{p:a} positiv: [[Minimum|Maximum]]",
                      "{p:a} negativ: [[Maximum|Minimum]]",
                      "{b:m} ist das x zum Extremwert, {g:n} ist der Extremwert.",
                    ],
                  },
                ],
              },
              {
                bsp: [
                  "T(x) = (x − 3)² + 1 hat T<sub>min</sub> = [[1|3]] für x = [[3|1]]",
                  "T(x) = −2(x + 5)² + 8 hat T<sub>max</sub> = 8 für x = [[−5|5]], denn −5 + 5 = 0",
                  "T(x) = 4 − x² hat T<sub>max</sub> = 4 für x = 0",
                ],
              },
            ],
          },
          { art: "training", was: "t8-tabelle", titel: "Aus Bild und Tabelle", min: 5, info: STERNE },
          { art: "training", was: "t8-scheitel", titel: "Aus dem Term", min: 7, info: STERNE },
          {
            art: "entdecken",
            was: "kette",
            titel: "Gut versteckt",
            ...schnell,
            info: "Manchmal muss man den Term erst umschreiben.",
            wer: "plan",
            sagt: "Hier steht keine Klammer: <b>T(x) = x² − 10x + 25</b>. Einen Extremwert gibt es trotzdem.",
            kette: [
              {
                f: "Schreib x² − 10x + 25 als Produkt.",
                art: "term",
                form: "produkt",
                a: "(x − 5)²",
                v: ["x"],
                h: "Das ist eine binomische Formel: 5 · 5 = 25 und 2 · 5 = 10",
                l: "x² − 10x + 25 = (x − 5)²",
              },
              {
                f: "Welchen Extremwert hat x² − 10x + 25?",
                art: "extrem",
                a: ["min", 0, 5],
                h: "Hinter der Klammer steht nichts mehr. Was ist dann n?",
                l: "(x − 5)² + 0 hat das Minimum 0 für x = 5.",
              },
              {
                f: "Und welchen hat x² − 10x + 27?",
                art: "extrem",
                a: ["min", 2, 5],
                h: "27 sind 2 mehr als 25.",
                l: "x² − 10x + 27 = (x − 5)² + 2",
              },
            ],
            ende: [
              "licht",
              "Genau so geht es in der nächsten Stunde weiter: Aus dem Term wird ein Quadrat und ein Rest.",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne im Heft",
            titel: "Oben oder unten?",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu a): Zuerst schaust du, ob vor dem Quadrat ein Minus steht. Dann suchst du das x, für das die Klammer null wird.",
              "Zu c): Nimm die Form a · (x − m)² + n. Für ein Maximum muss a negativ sein.",
            ],
            text: [
              "<b>a)</b> Gib den Extremwert an: &emsp; T(x) = (x − 2)² + 7 &emsp; T(x) = −3(x + 1)² + 4 &emsp; T(x) = 0,5x² − 6",
              "<b>b)</b> Leg für T(x) = (x − 2)² − 1 eine Wertetabelle von x = −1 bis x = 5 an. Zeichne die Werte als Pfeile wie beim Springbrunnen.",
              "<b>c)</b> Erfinde einen Term mit T<sub>max</sub> = 6 für x = −2.",
            ],
            kontrolle: { frage: "Welcher Wert gehört bei b) zu x = −1?", code: "8" },
            loesung:
              "<p><b>a)</b> T<sub>min</sub> = 7 für x = 2, T<sub>max</sub> = 4 für x = −1, T<sub>min</sub> = −6 für x = 0</p><p><b>b)</b> Die Werte sind 8, 3, 0, −1, 0, 3, 8. Am kleinsten ist −1 für x = 2. &ensp; <b>c)</b> zum Beispiel −(x + 2)² + 6</p>",
          },
        ],
      },
      {
        titel: "3.12 Quadratische Ergänzung",
        ohne: true,
        bild: B + "te-12.svg",
        stunden: [
          {
            titel: "Ein Quadrat und ein Rest",
            start:
              "Platten, Streifen und Einer liegen auf dem Hof. Fast wäre es ein volles Quadrat, nur ein paar Einer fehlen. Leih sie dir aus, und du siehst sofort, wo der kleinste Wert liegt.",
            material: ZEUG,
            lehrer: {
              buch: "S. 42",
              heft: "S. 20, Nr. 1",
              bett: "Allgemeine Form umwandeln (EXB1)",
            },
            schritte: [
              warm(
                LOS,
                ["t8-scheitel", 0],
                ["t8-scheitel", 1],
                ["t8-rueck", 0],
                ["t8-rueck", 0],
                ["t8-tabelle", 0],
              ),
              { art: "entdecken", was: "t8-ergaenzen", titel: "Vier Einer leihen", min: 12, info: RATE },
              {
                art: "heftseite",
                titel: "Für dein Heft",
                min: 8,
                info: HEFT,
                ueber: "Quadratische Ergänzung",
                zeilen: [
                  {
                    neben: [
                      {
                        bild: platten(
                          { x: 1, 1: 4 },
                          { x: 1, 1: 4 },
                          { x: 5.2, hoehe: 210, text: "Quadrat aus x², 8 Streifen und 16 Einern" },
                        ),
                      },
                      {
                        bsp: [
                          "T(x) = x² + 8x + 10",
                          "= x² + 8x + [[16|8]] − 16 + 10",
                          "= (x + [[4|8]])² − 6",
                          "T<sub>min</sub> = −6 für x = [[−4|4]]",
                        ],
                      },
                    ],
                  },
                  {
                    kasten: [
                      "1. Die Zahl vor x [[halbieren|verdoppeln]] und {b:quadrieren}.",
                      "2. Das Ergebnis dazuzählen und gleich wieder {p:abziehen}, damit der Wert [[gleich bleibt|kleiner wird]].",
                      "3. Aus den ersten drei Gliedern wird ein {g:Quadrat}, den Rest zusammenfassen.",
                    ],
                  },
                ],
              },
              { art: "training", was: "t8-ergaenz", titel: "Quadratisch ergänzen", min: 16, info: DREI },
              {
                art: "entdecken",
                was: "kette",
                titel: "Wer bietet weniger?",
                ...schnell,
                info: "Ein Zahlenspiel, bei dem man mit Rechnen immer gewinnt.",
                wer: "helm",
                sagt: "Denk dir eine Zahl, quadriere sie und zieh das Achtfache der Zahl ab. Wer das <b>kleinste</b> Ergebnis hat, gewinnt.",
                kette: [
                  {
                    f: "Mila nimmt die 3. Was kommt bei ihr heraus?",
                    art: "wert",
                    a: -15,
                    h: "3 · 3 und davon 8 · 3 abziehen",
                    l: "9 − 24 = −15",
                  },
                  {
                    f: "Schreib das Spiel als Term, die Zahl heißt x.",
                    art: "term",
                    a: "x² − 8x",
                    v: ["x"],
                    h: "Das Quadrat der Zahl minus das Achtfache der Zahl",
                    l: "x² − 8x",
                  },
                  {
                    f: "Mit welcher Zahl gewinnt man, und mit welchem Ergebnis?",
                    art: "extrem",
                    a: ["min", -16, 4],
                    h: "x² − 8x + 16 − 16",
                    l: "x² − 8x = (x − 4)² − 16",
                  },
                ],
                ende: [
                  "licht",
                  "Kleiner als −16 geht es nicht, auch nicht mit Brüchen oder riesigen Zahlen. Das ist jetzt bewiesen.",
                ],
              },
              {
                art: "blatt",
                wort: "Rechne im Heft",
                titel: "Drei Extremwerte",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Halbiere die Zahl vor x und quadriere das Ergebnis. Diese Zahl kommt einmal mit Plus und einmal mit Minus dazu.",
                  "Zu c): Die Hälfte von 3 ist 1,5, und 1,5² = 2,25.",
                ],
                text: [
                  "Bestimme den Extremwert mit der quadratischen Ergänzung. Schreib jeden Schritt in eine neue Zeile.",
                  "<b>a)</b> T(x) = x² + 4x + 9 &emsp; <b>b)</b> T(x) = x² − 12x + 30 &emsp; <b>c)</b> T(x) = x² + 3x",
                ],
                kontrolle: { frage: "Welches x gehört zum Extremwert bei b)?", code: "6" },
                loesung:
                  "<p><b>a)</b> (x + 2)² + 5, also T<sub>min</sub> = 5 für x = −2</p><p><b>b)</b> (x − 6)² − 6, also T<sub>min</sub> = −6 für x = 6</p><p><b>c)</b> (x + 1,5)² − 2,25, also T<sub>min</sub> = −2,25 für x = −1,5</p>",
              },
            ],
          },
          {
            titel: "Zuerst ausklammern",
            start:
              "Steht vor dem x² noch eine Zahl oder ein Minus, kommt ein Schritt dazu: erst ausklammern, dann ergänzen. Mit zwei gleichen Haufen Platten siehst du, warum das klappt.",
            material: ZEUG,
            lehrer: {
              buch: "S. 43, Nr. 3 und 4",
              heft: "S. 20, Nr. 2",
              bett: "Allgemeine Form umwandeln (YUTV)",
            },
            schritte: [
              warm(
                LOS,
                ["t8-ergaenz", 0],
                ["t8-ergaenz", 0],
                ["t8-scheitel", 1],
                ["t8-scheitel", 1],
                ["t8-faktor", 1],
              ),
              {
                art: "entdecken",
                was: "kette",
                titel: "Zwei gleiche Haufen",
                min: 9,
                info: RATE,
                wer: "helm",
                sagt: "Auf dem Wagen liegt Material für <b>2x² + 12x + 10</b>. Emre verteilt alles auf zwei gleiche Haufen.",
                kette: [
                  {
                    f: "Was liegt auf jedem Haufen?",
                    b: PLATTEN.haufen(
                      [
                        ["x²", 2],
                        ["x", 12],
                        ["1", 10],
                      ],
                      { u: 12, breite: 560 },
                    ),
                    art: "term",
                    a: "x² + 6x + 5",
                    v: ["x"],
                    x: [
                      ["2x² + 6x + 5", "Auch die großen Platten werden verteilt."],
                      ["x² + 12x + 10", "Auch die Streifen und die Einer werden halbiert."],
                    ],
                    h: "Teile jedes Glied durch 2.",
                    l: "2x² : 2 = x², 12x : 2 = 6x und 10 : 2 = 5",
                    dann: [
                      "plan",
                      "Als Rechnung: 2x² + 12x + 10 = <b>2[x² + 6x + 5]</b>. Um einen Haufen kommt eine eckige Klammer.",
                    ],
                  },
                  {
                    f: "Mach aus einem Haufen ein Quadrat und einen Rest.",
                    art: "luecken",
                    m: "x² + 6x + 5 = (x + [[3]])² − [[4]]",
                    v: ["x"],
                    h: "Die Hälfte von 6 ist 3. Für das Quadrat brauchst du 9 Einer, du hast 5.",
                    l: "3² = 9, und 5 ist um 4 kleiner.",
                  },
                  {
                    f: "Jetzt beide Haufen zusammen:",
                    art: "luecken",
                    m: "2[(x + 3)² − 4] = 2(x + 3)² − [[8]]",
                    v: ["x"],
                    warum: ([a]) => (a.trim() == "4" ? "In jedem der beiden Haufen fehlen 4." : undefined),
                    h: "Die 2 gilt für alles in der eckigen Klammer.",
                    l: "2 · 4 = 8",
                  },
                  {
                    f: "Gib den Extremwert von 2x² + 12x + 10 an.",
                    art: "extrem",
                    a: ["min", -8, -3],
                    h: "Lies ihn aus 2(x + 3)² − 8 ab.",
                    l: "Die Klammer wird null für x = −3, dann bleibt −8 übrig.",
                  },
                ],
                ende: [
                  "licht",
                  "Steht eine Zahl vor x², klammerst du sie <b>zuerst</b> aus. Am Ende multiplizierst du sie wieder hinein, auch mit dem Rest.",
                ],
              },
              {
                art: "kino",
                titel: "Schritt für Schritt",
                min: 7,
                info: FILM,
                film: V.ergaenz,
                fragen: [
                  [
                    "Was ist der erste Schritt, wenn eine Zahl vor x² steht?",
                    ["*die Zahl ausklammern", "die Zahl vor x halbieren"],
                  ],
                  [
                    "Warum wird die ergänzte Zahl gleich wieder abgezogen?",
                    ["*damit der Term seinen Wert behält", "damit der Term kleiner wird"],
                  ],
                  [
                    "Was ist, wenn ein Term nur aus x² und einer Zahl besteht?",
                    ["*Der Extremwert liegt bei x = 0.", "Es gibt keinen Extremwert."],
                  ],
                ],
              },
              {
                art: "heftseite",
                titel: "Für dein Heft",
                min: 8,
                info: HEFT,
                ueber: "Quadratische Ergänzung mit Faktor",
                zeilen: [
                  {
                    text: "Steht eine Zahl vor x², klammerst du sie [[zuerst|zuletzt]] aus. In der {b:eckigen Klammer} ergänzt du wie gewohnt.",
                  },
                  {
                    bsp: [
                      "T(x) = −3x² + 12x − 9",
                      "= −3[x² − [[4x|12x]] + 3]",
                      "= −3[x² − 4x + [[4|16]] − 4 + 3]",
                      "= −3[(x − 2)² − 1]",
                      "= −3(x − 2)² [[+ 3|− 1]]",
                      "T<sub>max</sub> = 3 für x = 2",
                    ],
                  },
                  {
                    text: "<b>Achtung:</b> Beim Auflösen der eckigen Klammer wird auch der [[Rest|Exponent]] mit {p:−3} multipliziert.",
                  },
                ],
              },
              { art: "training", was: "t8-ergaenz2", titel: "Mit Faktor", min: 15, info: DREI },
              {
                art: "entdecken",
                was: "kette",
                titel: "Der weite Wurf",
                ...schnell,
                info: "Auch ein Ball fliegt auf einer Parabel.",
                wer: "plan",
                sagt: "Mila wirft einen Ball. Nach x Metern ist er <b>h(x) = −0,1x² + 0,8x + 2</b> Meter hoch.",
                kette: [
                  {
                    f: "Wie hoch ist der Ball beim Abwurf?",
                    art: "wert",
                    a: 2,
                    e: "m",
                    h: "Beim Abwurf ist x = 0.",
                    l: "h(0) = 2",
                  },
                  {
                    f: "Klammere −0,1 aus.",
                    art: "luecken",
                    m: "−0,1x² + 0,8x + 2 = −0,1[x² − [[8]]x − [[20]]]",
                    v: ["x"],
                    h: "Teile jedes Glied durch −0,1. Das ist dasselbe wie mal −10.",
                    l: "0,8 : (−0,1) = −8 und 2 : (−0,1) = −20",
                  },
                  {
                    f: "Wo ist der Ball am höchsten?",
                    art: "extrem",
                    name: "h",
                    e: ["m", "m"],
                    a: ["max", 3.6, 4],
                    h: "−0,1[(x − 4)² − 16 − 20]",
                    l: "−0,1[(x − 4)² − 36] = −0,1(x − 4)² + 3,6",
                  },
                  {
                    f: "Wie hoch ist der Ball nach 10 m?",
                    art: "wert",
                    a: 0,
                    e: "m",
                    h: "Setz x = 10 ein.",
                    l: "−0,1 · 100 + 0,8 · 10 + 2 = 0. Dort landet er.",
                  },
                ],
                ende: ["licht", "Genau so rechnen Computerspiele aus, wo ein Ball oder ein Auto landet."],
              },
              {
                art: "blatt",
                wort: "Rechne im Heft",
                titel: "Mit Zahl und Minus",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Klammere zuerst die Zahl vor x² aus. Bei b) ist das die −1, dabei drehen sich alle Zeichen um.",
                  "Zu c): 3 : 0,5 = 6",
                ],
                text: [
                  "Bestimme den Extremwert.",
                  "<b>a)</b> T(x) = 2x² − 8x + 3 &emsp; <b>b)</b> T(x) = −x² + 10x − 21 &emsp; <b>c)</b> T(x) = 0,5x² + 3x",
                ],
                kontrolle: { frage: "Wie groß ist der Extremwert bei b)?", code: "4" },
                loesung:
                  "<p><b>a)</b> 2[x² − 4x + 1,5] = 2(x − 2)² − 5, also T<sub>min</sub> = −5 für x = 2</p><p><b>b)</b> −[x² − 10x + 21] = −(x − 5)² + 4, also T<sub>max</sub> = 4 für x = 5</p><p><b>c)</b> 0,5[x² + 6x] = 0,5(x + 3)² − 4,5, also T<sub>min</sub> = −4,5 für x = −3</p>",
              },
            ],
          },
        ],
      },
      {
        titel: "3.13 Extremwertaufgaben",
        ohne: true,
        bild: B + "te-13.svg",
        stunden: [
          {
            titel: "So viel Platz wie möglich",
            start:
              "Für den Schulgarten gibt es 20 m Zaun, mehr nicht. Ob daraus ein kleiner oder ein großer Garten wird, entscheidet nur die Form.",
            material: "Heft und Stift, für den Zusatz eine Schnur",
            lehrer: {
              buch: "S. 39, Nr. 1, S. 43, Nr. 6, und S. 45, Nr. 1 und 2",
              heft: "S. 21, Nr. 2",
            },
            schritte: [
              warm(
                LOS,
                ["t8-tabelle", 2],
                ["t8-scheitel", 0],
                ["t8-aus", 0],
                ["t8-aus", 0],
                ["t8-ergaenz", 0],
              ),
              { art: "entdecken", was: "t8-gehege", titel: "20 Meter Zaun", min: 16, info: RATE },
              {
                art: "heftseite",
                titel: "Für dein Heft",
                min: 8,
                info: HEFT,
                ueber: "Extremwertaufgaben",
                zeilen: [
                  {
                    kasten: [
                      "1. {b:Skizze} machen und mit x beschriften.",
                      "2. {g:Term} für das Gesuchte aufstellen.",
                      "3. Quadratisch [[ergänzen|teilen]] und den Extremwert ablesen.",
                      "4. {p:Antwort} mit Einheit.",
                    ],
                  },
                  {
                    bsp: [
                      "20 m Zaun für ein Rechteck. Die Seiten sind x und [[10 − x|20 − x]].",
                      "A(x) = x · (10 − x) = −x² + 10x",
                      "= −[x² − 10x + 25 − 25]",
                      "= −(x − 5)² [[+ 25|− 25]]",
                      "A<sub>max</sub> = 25 m² für x = 5 m. Es ist ein [[Quadrat|schmales Rechteck]].",
                    ],
                  },
                ],
              },
              { art: "training", was: "t8-zaun", titel: "Größte Fläche", min: 14, info: DREI },
              {
                art: "blatt",
                wort: "Probiert es aus",
                titel: "Die Schnur",
                zusatz: "Für Schnelle",
                text: [
                  "Ihr braucht zu zweit eine Schnur und Karopapier. Knotet die Schnur so, dass ein Ring von 40 cm Länge entsteht, und spannt ihn mit vier Fingern zu Rechtecken.",
                  "<b>a)</b> Legt vier verschiedene Rechtecke auf das Karopapier. Messt Breite und Länge und schreibt die Flächen auf.",
                  '<b>b)</b> Welches ist das größte? Prüft es mit dem Term <span class="ma-fest">A(x) = x · (20 − x)</span>.',
                  "<b>c)</b> Legt die Schnur als Kreis. Schätzt: Ist er größer oder kleiner als euer bestes Rechteck?",
                ],
                loesung:
                  "<p><b>b)</b> Das Quadrat mit 10 cm Seitenlänge: 100 cm². Der Term bestätigt es: −(x − 10)² + 100</p><p><b>c)</b> Der Kreis ist noch größer, rund 127 cm².</p>",
              },
              {
                art: "blatt",
                wort: "Rechne im Heft",
                titel: "Ein Beet für die Fünften",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Zu a): Länge und Breite sind zusammen halb so lang wie der Zaun.",
                  "Zu b): Nenn die Seite, die von der Hauswand weggeht, x. Sie kommt zweimal vor.",
                ],
                text: [
                  "Die fünften Klassen bekommen ein eigenes Beet. Dafür sind 12 m Zaun übrig.",
                  "<b>a)</b> Das Beet ist ein Rechteck mitten auf der Wiese. Stell den Term für die Fläche auf. Wie groß kann sie höchstens werden?",
                  "<b>b)</b> Das Beet liegt an der Hauswand, dort braucht man keinen Zaun. Wie groß kann es jetzt werden?",
                  "<b>c)</b> Zerlege die Zahl 30 so in zwei Summanden, dass ihr Produkt möglichst groß ist.",
                ],
                kontrolle: { frage: "Wie groß wird das Beet bei b) höchstens, in m²?", code: "18" },
                loesung:
                  "<p><b>a)</b> A(x) = x · (6 − x) = −(x − 3)² + 9, also höchstens 9 m²</p><p><b>b)</b> A(x) = x · (12 − 2x) = −2(x − 3)² + 18, also höchstens 18 m² &ensp; <b>c)</b> 15 und 15, das Produkt ist 225</p>",
              },
            ],
          },
          {
            titel: "Verändern und vergleichen",
            start:
              "Billiger verkaufen und trotzdem mehr einnehmen? Am neuen Kiosk probiert ihr es aus. Irgendwo zwischen zu teuer und zu billig liegt der beste Preis.",
            material: ZEUG,
            lehrer: {
              buch: "S. 45, Nr. 3, und S. 48",
              heft: "S. 21, Nr. 1 und 3, und S. 22",
            },
            schritte: [
              warm(
                LOS,
                ["t8-summen", 0],
                ["t8-scheitel", 1],
                ["t8-ergaenz", 0],
                ["t8-zaun", 0],
                ["t8-zaun", 0],
              ),
              { art: "entdecken", was: "t8-kiosk", titel: "Brezen am Kiosk", min: 13, info: RATE },
              { art: "training", was: "t8-aendern", titel: "Verändern und vergleichen", min: 15, info: DREI },
              {
                art: "blatt",
                wort: "Rechne im Heft",
                titel: "Das neue Spielfeld",
                min: 10,
                info: "Diesmal ohne Hilfe, von der Skizze bis zur Antwort.",
                text: [
                  "Das alte Spielfeld war 14 m lang und 6 m breit. Jetzt wird die Länge um x Meter kürzer und die Breite um x Meter länger.",
                  "<b>a)</b> Mach eine Skizze und schreib an jede neue Seite, wie lang sie ist.",
                  "<b>b)</b> Stell den Term A(x) für die neue Fläche auf und multipliziere ihn aus.",
                  "<b>c)</b> Für welches x ist das Feld am größten? Wie lang und wie breit ist es dann?",
                ],
                kontrolle: { frage: "Wie groß ist das Feld höchstens, in m²?", code: "100" },
                loesung:
                  "<p><b>b)</b> A(x) = (14 − x)(6 + x) = −x² + 8x + 84</p><p><b>c)</b> −(x − 4)² + 100: am größten für x = 4. Dann ist das Feld 10 m lang und 10 m breit.</p>",
              },
              {
                art: "entdecken",
                was: "kette",
                titel: "Das größte Dreieck",
                ...schnell,
                info: "Dieselbe Idee, aber eine andere Figur.",
                wer: "plan",
                sagt: "Das Sonnensegel ist ein Dreieck. Grundseite und Höhe sind zusammen <b>12 m</b> lang, die Grundseite heißt x.",
                kette: [
                  {
                    f: "Wie lang ist die Höhe?",
                    art: "term",
                    a: "12 − x",
                    v: ["x"],
                    h: "Zusammen sind es 12 m.",
                    l: "12 − x",
                  },
                  {
                    f: "A(x) = 0,5 · x · (12 − x). Multipliziere aus.",
                    art: "term",
                    a: "−0,5x² + 6x",
                    v: ["x"],
                    h: "Zuerst 0,5x · 12, dann 0,5x · x",
                    l: "6x − 0,5x²",
                  },
                  {
                    f: "Wann ist das Dreieck am größten?",
                    art: "extrem",
                    name: "A",
                    e: ["m²", "m"],
                    a: ["max", 18, 6],
                    h: "−0,5[x² − 12x]",
                    l: "−0,5(x − 6)² + 18",
                  },
                ],
                ende: [
                  "licht",
                  "Wieder sind beide Strecken gleich lang. Ist eine Summe fest, wird das Produkt genau dann am größten.",
                ],
              },
              {
                art: "blatt",
                wort: "Rechne im Heft",
                titel: "Eis am Kiosk",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Nach x Senkungen kostet eine Kugel 1,8 − 0,1x Euro.",
                  "Zu c): Vergleiche mit x = 0. Der Bogen ist links und rechts vom Extremwert gleich.",
                ],
                text: [
                  "Eine Kugel Eis kostet 1,80 €, am Tag werden 100 Kugeln verkauft. Jedes Mal, wenn der Preis um 10 ct sinkt, werden 10 Kugeln mehr verkauft.",
                  "<b>a)</b> Stell den Term E(x) für die Einnahmen nach x Senkungen auf und multipliziere ihn aus.",
                  "<b>b)</b> Bei welchem Preis nimmt der Kiosk am meisten ein? Wie viel ist das?",
                  "<b>c)</b> Bei wie vielen Senkungen nimmt er genauso viel ein wie ganz am Anfang?",
                ],
                kontrolle: { frage: "Nach wie vielen Senkungen ist es am besten?", code: "4" },
                loesung:
                  "<p><b>a)</b> E(x) = (1,8 − 0,1x)(100 + 10x) = −x² + 8x + 180</p><p><b>b)</b> −(x − 4)² + 196: nach 4 Senkungen, also bei 1,40 €, sind es 196 € &ensp; <b>c)</b> bei 8 Senkungen, wieder 180 €</p>",
              },
            ],
          },
        ],
      },

      /* ================= Gleichungen ================= */
      {
        titel: "3.14 Gleichungen",
        ohne: true,
        bild: B + "te-14.svg",
        start:
          "Die Wippe steht! Links Kisten und Bälle, rechts auch, und alles ist im Gleichgewicht. Solange du auf beiden Seiten dasselbe tust, bleibt es so. Mehr brauchst du nicht, um Gleichungen zu lösen.",
        material: ZEUG,
        lehrer: {
          buch: "S. 81 und 82",
          heft: "S. 39 bis 41",
          bett: "Waagemodell (LE93), Variable auf beiden Seiten (VMR1), Lösungsmenge (5G4T)",
        },
        schritte: [
          warm(
            "Gleichungen kennst du schon aus Klasse 7. Hier zum Aufwärmen:",
            ["t8-einfach", 0],
            ["t8-einfach", 0],
            ["t8-einfach", 1],
            ["t8-einfach", 1],
            ["t8-plus", 0],
          ),
          { art: "entdecken", was: "t8-wippe", titel: "Kisten auf der Wippe", min: 12, info: RATE },
          {
            art: "kino",
            titel: "Die Waage",
            min: 6,
            info: FILM,
            film: V.gleich,
            fragen: [
              [
                "Wohin kommen alle Glieder mit der Variablen?",
                ["*auf dieselbe Seite", "gleich viele auf jede Seite"],
              ],
              ["Am Ende steht 0 = 0. Welche Zahlen sind Lösung?", ["*alle", "nur die 0"]],
              ["Und wenn am Ende 0 = −1 steht?", ["*keine Zahl", "nur die −1"]],
            ],
          },
          {
            art: "heftseite",
            titel: "Für dein Heft",
            min: 8,
            info: HEFT,
            ueber: "Variable auf beiden Seiten",
            zeilen: [
              {
                kasten: [
                  "Rechne auf beiden Seiten [[dasselbe|das Gegenteil]], dann bleibt die Lösung gleich.",
                  "{b:x} auf die eine Seite, {g:Zahlen} auf die andere, zuletzt teilen.",
                ],
              },
              {
                neben: [
                  {
                    bsp: [
                      zl("5x + 3", "2x + 15", "− 2x"),
                      zl("3x + 3", "15", "[[− 3|+ 3]]"),
                      zl("3x", "12", "[[: 3|− 3]]"),
                      zl("x", "4"),
                      "L = {4}",
                    ],
                  },
                  [
                    {
                      text: '<b>Probe:</b> 5 · 4 + 3 = 23 und <span class="ma-fest">2 · 4 + 15 = [[23|15]]</span>',
                    },
                    {
                      kasten: [
                        "Fällt x ganz weg, sagt dir der Rest Bescheid:",
                        '5 = 5 stimmt immer: <span class="ma-fest">L = [[ℚ|∅]]</span>',
                        '3 = 5 stimmt nie: <span class="ma-fest">L = [[∅|ℚ]]</span>',
                      ],
                    },
                  ],
                ],
              },
            ],
          },
          {
            art: "training",
            was: "t8-gleichung",
            titel: "Variable auf beiden Seiten",
            min: 12,
            info: ZEILE,
          },
          {
            art: "training",
            was: "t8-einfach",
            titel: "Gleichungen aus Klasse 7",
            zusatz: "Zum Auffrischen",
            info: STERNE,
          },
          {
            art: "training",
            was: "t8-menge",
            titel: "Eine, keine oder jede Zahl?",
            ...schnell,
            info: STERNE,
          },
          {
            art: "blatt",
            wort: "Rechne im Heft",
            titel: "Im Gleichgewicht",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Schreib rechts neben jede Zeile, was du auf beiden Seiten rechnest.",
              "Zu d): Fang mit der Lösung an. Such zwei Terme, die für x = 3 denselben Wert haben.",
            ],
            text: [
              "Löse die Gleichungen und mach bei a) und b) die Probe.",
              "<b>a)</b> 7x − 4 = 3x + 20 &emsp; <b>b)</b> 12 − 2x = 3x − 8 &emsp; <b>c)</b> 6x + 1 = 6x − 1",
              "<b>d)</b> Erfinde eine Gleichung, in der auf beiden Seiten x vorkommt und deren Lösung 3 ist.",
            ],
            kontrolle: { frage: "Welche Lösung hat a)?", code: "6" },
            loesung:
              "<p><b>a)</b> 4x = 24, L = {6} &ensp; <b>b)</b> 20 = 5x, L = {4} &ensp; <b>c)</b> 1 = −1 ist falsch, L = ∅</p><p><b>d)</b> zum Beispiel 4x + 1 = 2x + 7</p>",
          },
        ],
      },
      {
        titel: "3.15 Gleichungen mit Klammern",
        ohne: true,
        bild: B + "te-15.svg",
        start:
          "Zwei Beete sollen gleich groß werden, und in der Gleichung steht plötzlich x². Keine Angst: Es fällt von selbst wieder weg.",
        material: ZEUG,
        lehrer: {
          buch: "S. 82, Nr. 5 bis 8",
          heft: "S. 42, Nr. 3",
          bett: "Mit Ausmultiplizieren (R7R9)",
        },
        schritte: [
          warm(LOS, ["t8-menge", 0], ["t8-menge", 1], ["t8-aus", 0], ["t8-summen", 0], ["t8-binom", 0]),
          { art: "entdecken", was: "t8-flaechen", titel: "Zwei gleich große Beete", min: 11, info: RATE },
          {
            art: "kino",
            titel: "Erst die Klammern",
            min: 6,
            info: FILM,
            film: V.glklammer,
            fragen: [
              [
                "Was kommt immer zuerst?",
                ["*Klammern auflösen und zusammenfassen", "durch die Zahl vor x teilen"],
              ],
              [
                "x² steht auf beiden Seiten gleich oft. Was passiert damit?",
                ["*Es fällt weg.", "Man muss die Wurzel ziehen."],
              ],
              [
                "Vor einem Produkt steht ein Minus. Was machst du mit dem Ergebnis?",
                ["*zuerst in einer Klammer stehen lassen", "sofort ohne Klammer hinschreiben"],
              ],
            ],
          },
          {
            art: "heftseite",
            titel: "Für dein Heft",
            min: 8,
            info: HEFT,
            ueber: "Gleichungen mit Klammern",
            zeilen: [
              {
                kasten: [
                  "1. {b:Klammern auflösen}, dann [[zusammenfassen|teilen]]",
                  "2. {p:x²} auf beiden Seiten [[wegnehmen|quadrieren]]",
                  "3. Weiter wie immer: {g:x} auf die eine Seite, Zahlen auf die andere, teilen",
                ],
              },
              {
                bsp: [
                  zl("(x + 4)²", "(x + 2)(x + 5) + 12", "", 8),
                  zl("x² + 8x + 16", "x² + [[7x|10x]] + 22", "− x²", 8),
                  zl("8x + 16", "7x + 22", "[[− 7x|+ 7x]]", 8),
                  zl("x + 16", "22", "− 16", 8),
                  zl("x", "6", "", 8),
                  "L = {6}",
                ],
              },
            ],
          },
          {
            art: "training",
            was: "t8-glklammer",
            titel: "Mit Klammern",
            min: 15,
            info: ZEILE,
          },
          {
            art: "blatt",
            wort: "Such die Fehler",
            titel: "Drei falsche Lösungen",
            ...schnell,
            text: [
              "Jonas hat drei Gleichungen gelöst, und jedes Mal ist ihm gleich in der ersten Zeile etwas passiert. Finde den Fehler und rechne richtig.",
              "<b>a)</b> 4(x − 2) = 3x + 1 &ensp;⇒&ensp; 4x − 2 = 3x + 1",
              "<b>b)</b> 6x − (2x − 5) = 17 &ensp;⇒&ensp; 6x − 2x − 5 = 17",
              "<b>c)</b> (x + 3)² = x² + 21 &ensp;⇒&ensp; x² + 9 = x² + 21",
            ],
            loesung:
              "<p><b>a)</b> Auch die 2 wird mit 4 multipliziert: 4x − 8 = 3x + 1, L = {9}</p><p><b>b)</b> Das Minus dreht beide Zeichen um: 6x − 2x + 5 = 17, L = {3}</p><p><b>c)</b> Das Glied in der Mitte fehlt: x² + 6x + 9 = x² + 21, L = {2}</p>",
          },
          {
            art: "blatt",
            wort: "Rechne im Heft",
            titel: "Klammern weg",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Löse in der ersten Zeile nur die Klammern auf. Zusammengefasst wird erst danach.",
              "Zu d): Nimm die binomische Formel. Dann fällt x² weg.",
            ],
            text: [
              "<b>a)</b> 3(x + 4) = 5x − 2 &emsp; <b>b)</b> 8x − (3x − 6) = 2x + 18",
              "<b>c)</b> (x − 3)(x + 5) = x² + 1 &emsp; <b>d)</b> (x + 2)² − x² = 20",
            ],
            kontrolle: { frage: "Welche Lösung hat c)?", code: "8" },
            loesung:
              "<p><b>a)</b> 3x + 12 = 5x − 2, L = {7} &ensp; <b>b)</b> 5x + 6 = 2x + 18, L = {4}</p><p><b>c)</b> x² + 2x − 15 = x² + 1, L = {8} &ensp; <b>d)</b> 4x + 4 = 20, L = {4}</p>",
          },
        ],
      },
      {
        titel: "3.16 Textaufgaben",
        ohne: true,
        bild: B + "te-16.svg",
        stunden: [
          {
            titel: "Zahlenrätsel",
            start:
              "Am Kiosk hängt jeden Tag ein Zahlenrätsel. Wer es zuerst löst, bekommt eine Breze. Mit Raten dauert es ewig, mit einer Gleichung nur eine Minute.",
            material: ZEUG,
            lehrer: {
              buch: "S. 84 und 85",
              heft: "S. 42, Nr. 4",
              bett: "Sachkontext (L55V)",
            },
            schritte: [
              warm(
                LOS,
                ["t8-einfach", 1],
                ["t8-einfach", 2],
                ["t8-menge", 1],
                ["t8-aus", 0],
                ["t8-einfach", 1],
              ),
              {
                art: "entdecken",
                was: "kette",
                titel: "Das Rätsel am Kiosk",
                min: 9,
                info: "Übersetze den Satz Stück für Stück.",
                wer: "helm",
                sagt: "Auf dem Zettel steht: <b>„Das Dreifache meiner Zahl, vermehrt um 4, ist genauso groß wie das Fünffache meiner Zahl, vermindert um 10.“</b> Die gesuchte Zahl heißt x.",
                kette: [
                  {
                    f: "Schreib als Term: das Dreifache der Zahl, vermehrt um 4",
                    art: "term",
                    form: "egal",
                    a: "3x + 4",
                    v: ["x"],
                    x: [["3(x + 4)", "Nur die Zahl wird mal 3 genommen. Die 4 kommt erst danach dazu."]],
                    h: "Zuerst mal 3, dann plus 4",
                    l: "3x + 4",
                  },
                  {
                    f: "Und das Fünffache der Zahl, vermindert um 10?",
                    art: "term",
                    form: "egal",
                    a: "5x − 10",
                    v: ["x"],
                    x: [["5(x − 10)", "Nur die Zahl wird mal 5 genommen. Die 10 geht erst danach weg."]],
                    h: "Zuerst mal 5, dann minus 10",
                    l: "5x − 10",
                    dann: ["plan", "„Ist genauso groß wie“ wird zum Gleichheitszeichen."],
                  },
                  {
                    f: "Löse die Gleichung.",
                    art: "gleichung",
                    s: "3x + 4 = 5x − 10",
                    leicht: true,
                    h: "Rechts steht mehr x. Tausch die Seiten oder nimm auf beiden Seiten 3x weg.",
                    dann: [
                      "helm",
                      "Die Zahl ist 7. Probe am Text: 3 · 7 + 4 = 25 und 5 · 7 − 10 = 25. Breze gewonnen!",
                    ],
                  },
                  {
                    sagt: [
                      "plan",
                      "Am nächsten Tag beginnt das Rätsel mit <b>„Das Doppelte der um 6 größeren Zahl …“</b>",
                    ],
                    f: "Welcher Term ist das?",
                    w: ["2x + 6", "2(x + 6)", "x + 12"],
                    a: 1,
                    h: "Wovon wird das Doppelte genommen, von x oder von der größeren Zahl?",
                    l: "Die um 6 größere Zahl ist x + 6. Davon das Doppelte ist 2(x + 6).",
                  },
                ],
                ende: [
                  "licht",
                  "Übersetze Stück für Stück. Die Probe machst du am <b>Text</b>, nicht an deiner Gleichung. Dann merkst du auch, wenn die Gleichung falsch war.",
                ],
              },
              {
                art: "heftseite",
                titel: "Für dein Heft",
                min: 8,
                info: HEFT,
                ueber: "Vom Text zur Gleichung",
                zeilen: [
                  {
                    kasten: [
                      "{b:+} &ensp; vermehrt um, addieren, größer, [[Summe|Produkt]]",
                      "{p:−} &ensp; vermindert um, subtrahieren, kleiner, Differenz",
                      "{g:·} &ensp; das Dreifache, multiplizieren, [[Produkt|Summe]]",
                      "{b::} &ensp; die Hälfte, der vierte Teil, dividieren, Quotient",
                    ],
                  },
                  {
                    bsp: [
                      "das Doppelte der um 5 größeren Zahl: [[2(x + 5)|2x + 5]]",
                      "das Quadrat der um 1 kleineren Zahl: [[(x − 1)²|x² − 1]]",
                    ],
                  },
                  {
                    text: "<b>So gehst du vor:</b> Was ist x? Terme aufschreiben, Gleichung aufstellen und lösen. Die Probe machst du am [[Text|Ergebnis]].",
                  },
                ],
              },
              { art: "training", was: "t8-satz", titel: "Vom Satz zum Term", min: 8, info: STERNE },
              { art: "training", was: "t8-raetsel", titel: "Zahlenrätsel", min: 12, info: DREI },
              {
                art: "blatt",
                wort: "Erfinde selbst",
                titel: "Dein eigenes Rätsel",
                ...schnell,
                text: [
                  "Erfinde ein Zahlenrätsel und gib es jemandem zum Lösen. So klappt es immer:",
                  "<b>1.</b> Such dir eine Zahl aus, zum Beispiel 6.",
                  "<b>2.</b> Rechne damit etwas aus: 4 · 6 − 3 = 21",
                  "<b>3.</b> Such einen zweiten Weg zum selben Ergebnis: 2 · 6 + 9 = 21",
                  "<b>4.</b> Mach aus beiden Rechnungen einen Satz: „Das Vierfache meiner Zahl, vermindert um 3, ist genauso groß wie …“",
                ],
                loesung:
                  "<p>Hier gibt es viele Lösungen. Mach die Probe: Deine Zahl muss in beiden Hälften dasselbe ergeben.</p>",
              },
              {
                art: "blatt",
                wort: "Rechne im Heft",
                titel: "Drei Rätsel",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Schreib zuerst auf, was x ist. Übersetze dann jede Hälfte des Satzes für sich.",
                  "Zu c): Links steht das größere Quadrat. Rechts kommen zum kleineren 32 dazu, dann ist es gleich.",
                ],
                text: [
                  "Stell eine Gleichung auf und löse sie. Mach die Probe am Text.",
                  "<b>a)</b> Das Vierfache einer Zahl, vermindert um 9, ist genauso groß wie die Zahl, vermehrt um 18.",
                  "<b>b)</b> Das Dreifache der um 5 kleineren Zahl ist genauso groß wie die Zahl, vermehrt um 1.",
                  "<b>c)</b> Das Quadrat der um 2 größeren Zahl ist um 32 größer als das Quadrat der Zahl.",
                ],
                kontrolle: { frage: "Welche Zahl ist es bei c)?", code: "7" },
                loesung:
                  "<p><b>a)</b> 4x − 9 = x + 18, die Zahl ist 9 &ensp; <b>b)</b> 3(x − 5) = x + 1, die Zahl ist 8</p><p><b>c)</b> (x + 2)² = x² + 32, die Zahl ist 7</p>",
              },
            ],
          },
          {
            titel: "Figuren und Alltag",
            start:
              "Der Platz vor der Schaukel wird umgebaut: kürzer, dafür breiter, und die Fläche soll gleich bleiben. Aus dem Satz wird eine Skizze, aus der Skizze eine Gleichung.",
            material: ZEUG,
            lehrer: {
              buch: "S. 86 bis 90",
              heft: "S. 43 und 44",
              bett: "Sachkontext (WA3F)",
            },
            schritte: [
              warm(LOS, ["t8-satz", 0], ["t8-satz", 0], ["t8-einfach", 2], ["t8-menge", 1], ["t8-summen", 0]),
              { art: "entdecken", was: "t8-umbau", titel: "Kürzer und breiter", min: 10, info: RATE },
              {
                art: "kino",
                titel: "Zwei Figuren, eine Fläche",
                min: 5,
                info: FILM,
                film: V.figuren,
                fragen: [
                  [
                    "Was wird im Video zuerst gemacht?",
                    [
                      "*Für x wird eine Zahl eingesetzt, dann werden beide Flächen berechnet.",
                      "Es wird gleich eine Gleichung gelöst.",
                    ],
                  ],
                  [
                    "Wie entsteht danach die Gleichung?",
                    [
                      "*Die Terme für beide Flächen werden gleichgesetzt.",
                      "Die beiden Flächen werden zusammengezählt.",
                    ],
                  ],
                  ["Für welches x sind beide Figuren gleich groß?", ["x = 2", "*x = 5"]],
                ],
              },
              { art: "training", was: "t8-figur", titel: "Umfang und Fläche", min: 10, info: DREI },
              { art: "training", was: "t8-alltag", titel: "Aus dem Alltag", min: 11, info: DREI },
              {
                art: "entdecken",
                was: "kette",
                titel: "Wie alt ist Toni?",
                ...schnell,
                info: "Ein Rätsel über das Alter, bei dem man leicht etwas vergisst.",
                wer: "helm",
                sagt: "Toni sagt: <b>„Meine Oma ist heute fünfmal so alt wie ich. In 15 Jahren ist sie nur noch dreimal so alt.“</b>",
                kette: [
                  {
                    f: "Toni ist heute x Jahre alt. Wie alt ist die Oma heute?",
                    art: "term",
                    a: "5x",
                    v: ["x"],
                    h: "Fünfmal so alt",
                    l: "5 · x",
                  },
                  {
                    f: "In 15 Jahren ist Toni x + 15 Jahre alt. Und die Oma?",
                    art: "term",
                    a: "5x + 15",
                    v: ["x"],
                    x: [["3x", "Das ist noch zu früh. Wie alt wird jemand, der heute 5x ist, in 15 Jahren?"]],
                    h: "Auch sie wird 15 Jahre älter.",
                    l: "5x + 15",
                  },
                  {
                    f: "Dann ist sie dreimal so alt wie Toni. Löse die Gleichung.",
                    art: "gleichung",
                    s: "5x + 15 = 3(x + 15)",
                    leicht: true,
                    h: "Löse zuerst die Klammer auf: 3 · x und 3 · 15",
                  },
                ],
                ende: [
                  "licht",
                  "Toni ist 15, seine Oma 75. Bei solchen Rätseln werden <b>alle</b> gleich viel älter, also kommt die + 15 auf beiden Seiten vor.",
                ],
              },
              {
                art: "blatt",
                wort: "Rechne im Heft",
                titel: "Drei Geschichten",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Zu a): Mach eine Skizze vom alten und vom neuen Rechteck. Schreib an jede Seite einen Term.",
                  "Zu c): In x Jahren sind beide x Jahre älter.",
                ],
                text: [
                  "<b>a)</b> Ein Rechteck ist 6 cm länger als breit. Wird es 4 cm kürzer und dafür 3 cm breiter, bleibt die Fläche gleich. Wie breit ist es am Anfang?",
                  "<b>b)</b> In der Kletterhalle gibt es zwei Tarife: 24 € im Jahr und 3 € je Besuch, oder nur 5 € je Besuch. Nach wie vielen Besuchen kosten beide gleich viel?",
                  "<b>c)</b> Emre ist 13, sein Vater 43. In wie vielen Jahren ist der Vater doppelt so alt wie Emre?",
                ],
                kontrolle: { frage: "Wie viele Besuche sind es bei b)?", code: "12" },
                loesung:
                  "<p><b>a)</b> x(x + 6) = (x + 3)(x + 2), er ist 6 cm breit &ensp; <b>b)</b> 3x + 24 = 5x, nach 12 Besuchen</p><p><b>c)</b> 43 + x = 2(13 + x), in 17 Jahren: 30 und 60</p>",
              },
            ],
          },
        ],
      },
      {
        titel: "3.17 Vermischte Übungen",
        ohne: true,
        bild: B + "te-17.svg",
        start:
          "Der neue Pausenhof ist fertig, morgen ist die Einweihung! Vorher prüfst du, was bei Extremwerten und Gleichungen schon sitzt, und übst, was noch wackelt.",
        material: ZEUG,
        lehrer: {
          buch: "S. 45 bis 49 und S. 89 bis 91",
          heft: "S. 17 bis 22 und S. 39 bis 44",
          bett: "Tests: Gleichungen umformen (QRB1J), allgemeingültig oder nicht lösbar (1L4V)",
        },
        schritte: [
          {
            art: "test",
            titel: "Sitzt alles?",
            min: 18,
            info: "Zehn Aufgaben, jede nur einmal. Danach weißt du, was schon sitzt und was du noch üben kannst.",
            themen: [
              ["Extremwert in der Tabelle", "t8-tabelle", 1],
              ["Extremwert im Term", "t8-scheitel", 1],
              ["Quadratisch ergänzen", "t8-ergaenz", 1],
              ["Zuerst ausklammern", "t8-ergaenz2", 0],
              ["Größte Fläche", "t8-zaun", 0],
              ["Variable auf beiden Seiten", "t8-gleichung", 0],
              ["Eine, keine oder jede Zahl", "t8-menge", 1],
              ["Gleichungen mit Klammern", "t8-glklammer", 0],
              ["Vom Satz zum Term", "t8-satz", 1],
              ["Zahlenrätsel", "t8-raetsel", 0],
            ],
          },
          {
            art: "zirkel",
            titel: "Übungszirkel",
            min: 25,
            info: "Fang mit dem an, was im Test noch nicht geklappt hat. Jede geschaffte Stufe bringt einen Stern.",
            gruppen: [
              [
                "Extremwerte",
                ["t8-tabelle", "t8-scheitel", "t8-ergaenz", "t8-ergaenz2", "t8-zaun", "t8-aendern"],
              ],
              ["Gleichungen", ["t8-einfach", "t8-gleichung", "t8-menge", "t8-glklammer"]],
              ["Textaufgaben", ["t8-satz", "t8-raetsel", "t8-figur", "t8-alltag"]],
            ],
          },
          {
            art: "blatt",
            wort: "Rechne im Heft",
            titel: "Die Einweihung",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu c): Rechne links mit der binomischen Formel, dann fällt x² weg.",
              "Zu d): Nenn die Zahl der Stühle an einer Tafel x. Schreib für beide Möglichkeiten einen Term auf.",
            ],
            text: [
              "<b>a)</b> Bestimme den Extremwert: T(x) = x² − 14x + 50",
              "<b>b)</b> Löse: 5(x − 2) = 3x + 8 &emsp; <b>c)</b> Löse: (x + 1)² = x² − 9",
              "<b>d)</b> Für die Feier stehen 3 Tafeln mit gleich vielen Stühlen und 10 einzelne Stühle bereit. Mit 2 solchen Tafeln und 28 einzelnen Stühlen wären es genauso viele. Wie viele Stühle stehen an einer Tafel?",
            ],
            kontrolle: { frage: "Wie viele Stühle stehen an einer Tafel?", code: "18" },
            loesung:
              "<p><b>a)</b> (x − 7)² + 1, also T<sub>min</sub> = 1 für x = 7 &ensp; <b>b)</b> 5x − 10 = 3x + 8, L = {9}</p><p><b>c)</b> 2x + 1 = −9, L = {−5} &ensp; <b>d)</b> 3x + 10 = 2x + 28, es sind 18 Stühle</p>",
          },
        ],
      },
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

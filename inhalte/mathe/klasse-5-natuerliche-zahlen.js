/* Mathematik, Klasse 5, Lernbereich 1: Natürliche Zahlen. 41 Kacheln auf sieben Inseln, zusammen 50 Stunden.

   Jede Kachel ist ein Kapitel mit Schritten, wie in den Modulen für Informatik (siehe js/lernen/stunde.js). Dazu kommen für
   Mathematik diese Arten, erklärt oben in der genannten Datei:
   warm, training   schnelle Aufgaben und Übungen mit drei Stufen   js/mathe/training.js
   entdecken        Werkstatt zum Ausprobieren                      js/mathe/entdecken.js
   kino             Video mit Fragen                                js/mathe/kino.js
   heftseite        Hefteintrag zum Mitschreiben                    js/mathe/heft.js

   In Klasse 5 bis 7 haben die Kinder kein eigenes Tablet, alles läuft im Hefter. Die Seite ist für ein Kind allein zu Hause
   und für Übungsstunden mit ausgeliehenen Tablets. Darum spricht sie immer eines an: „du“, nicht „ihr“.

   stunden: Hat eine Kachel mehrere Stunden, hat jede ihre eigenen Schritte und einen eigenen Knopf auf der Kachel.
   lehrer: Aufteilung und Aufgaben richten sich nach dem Schulbuch „Mathematik 5“ (Westermann, Ausgabe 2016),
   dazu Arbeitsheft und Thema bei Bettermarks, zu sehen auf der Startseite der Stunde.

   Die Reihenfolge der Kacheln bleibt, wie sie ist: Die Nummer steht in der Adresse, zum Beispiel mathe.html#5-nat-6 für
   1.6 Runden und mathe.html#5-nat-6-2 für die zweite Stunde davon. Kacheln ohne Schritte heißen „Kommt bald“. */
{
  const B = "bilder/mathe/";
  const KANAL = "Lernen - Leicht gemacht";

  // Die Videos der Playlist „Mathematik 5. Klasse (Lehrplan Plus)“: [Name, Nummer bei YouTube, Länge]
  const V = {
    ordnen: ["2.1 Anordnung natürlicher Zahlen", "E4-lXPIXbwA", "3:46"],
    folgen: ["2.2 Teil 1: Zahlenfolgen", "NhcFf9QwLtk", "3:52"],
    mengen: ["2.2 Teil 2: Zahlenmengen", "05zD7Qo7OeU", "4:12"],
    zehner: ["2.3 Das Dezimalsystem", "STR9l1PDrtY", "3:39"],
    roemisch: ["2.4 Römische Zahlen", "245QEO4kMcM", "4:18"],
    runden: ["2.5 Runden", "VcIl43Z6ByE", "2:52"],
    begriffe: ["2.6 Fachbegriffe", "8rj08MoHXhU", "4:38"],
    strich: ["2.7 Schriftliche Addition und Subtraktion", "-ERPNq6SawE", "4:40"],
    strich2: ["2.7 Teil 2: nebeneinander", "xyoF9NSVrMk", "4:27"],
    punkt: ["2.8 Schriftliche Multiplikation und Division", "OQxBFHszoEc", "4:36"],
    potenzen: ["2.9 Potenzen", "IOfJkFpog60", "5:41"],
    klammern: ["2.10 Mit Klammern rechnen", "E9TTbC2Igyw", "3:07"],
    null_: ["2.11 Teil 1: Rechnen mit Null", "ZfbxKCJCSJA", "4:26"],
    stufen: ["2.11 Teil 2: Rechnen mit Stufenzahlen", "ll4I7LKlBYY", "2:59"],
    vorteil: ["2.12 Vorteilhaftes Rechnen", "ekolwMIaPKc", "5:26"],
    poklaps: ["2.13 PoKlaPS", "aquQrLwqvIA", "4:15"],
    verteilen: ["2.14 Distributivgesetz", "iZCunuiQyKY", "6:07"],
    baum: ["3.1 Baumdiagramm", "iO9BrA1K6H4", "4:10"],
    zaehlen: ["3.2 Berechnung", "CTj6lPzPCXQ", "3:47"],
    teiler: ["9.1 Teiler und Vielfache", "jMuNVieirnY", "4:27"],
    teilbar: ["9.2 Teiler 2, 5, 10, 4, 25, 100 und Teilertricks", "G3QC0J_EDB4", "5:13"],
    teilbar3: ["9.3 Teiler 3, 6 und 9", "SYXQCUZH97s", "3:57"],
    prim: ["9.4 Primzahlen", "X6sT2SpCDYI", "6:25"],
    ggt: ["9.5 ggT und kgV", "XoeYU_wdyCQ", "5:09"],
    ggt2: ["9.6 ggT und kgV mit Primfaktorzerlegung", "ml9QEiz0NaI", "3:54"],
  };

  // Kachel, an der noch gebaut wird. Ein Video gibt es oft schon, manchmal auch eine erste Aufgabe.
  const baustelle = (titel, zeichen, std, filme = [], aufgaben) => ({
    titel,
    zeichen,
    ohne: true,
    lehrer: { std },
    start: "An dieser Kachel wird noch gebaut. Das Video dazu kannst du schon ansehen.",
    schritte: filme.length
      ? [
          {
            art: "film",
            titel: filme.length > 1 ? "Die Videos" : "Das Video",
            min: 5 * filme.length,
            filme,
            von: KANAL,
          },
          ...(aufgaben ? [{ art: "aufgaben", titel: "Probier es gleich aus", aufgaben }] : []),
        ]
      : [],
  });

  // Stellenwerttafel mit Dreierpäckchen für den Hefteintrag. z hat zwölf Zeichen, _ bleibt leer.
  const dreier = z =>
    `<table class="ma-tafel dreier"><thead><tr>${["Milliarden", "Millionen", "Tausender", "Einer"].map(n => `<th colspan="3" scope="colgroup">${n}</th>`).join("")}</tr><tr>${[..."HZEHZEHZEHZE"].map(n => `<th scope="col">${n}</th>`).join("")}</tr></thead><tbody><tr>${[...z].map(c => `<td>${c == "_" ? "" : c}</td>`).join("")}</tr></tbody></table>`;

  const ANKER =
    '<svg viewBox="0 0 64 66" aria-hidden="true"><g fill="none" stroke="#11181b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="10" r="6"/><path d="M32 17V60M21 27H43M7 38Q9 60 32 60T57 38M3 45L7 37L16 42M61 45L57 37L48 42"/></g></svg>';

  const LOS = "Jede Aufgabe kommt einmal dran. Nach einem Fehler siehst du gleich, wie es geht.";
  const STERNE =
    "Fünf richtige Antworten füllen die Bojen. Dann bekommst du einen Stern und die nächste Stufe wartet.";
  const RATE = "Erst vermuten, dann ausprobieren. Danebenliegen ist erlaubt!";
  const FILM = "Lies zuerst die Fragen. Dann weißt du, worauf du beim Ansehen achten musst.";
  const HEFTER =
    "Tippe an, was in die Lücken gehört. Vergleiche dann mit deinem Hefter. Fehlt dir der Eintrag? Schreib ihn ab oder druck ihn aus.";

  THEMEN.nat = {
    titel: "Natürliche Zahlen",
    bild: B + "nat.svg",
    info: "Stellenwerte, Grundrechenarten, Rechengesetze",
    zeichen: "1 2 3",
    rahmen: "Kurs Unendlich",
    kapitel: [
      /* ================= 1 Strahlsund: Zahlen ordnen und darstellen ================= */
      baustelle("1.1 Natürliche Zahlen", "1, 2, 3 …", 1, [V.ordnen]),

      {
        titel: "1.2 Zahlenstrahl",
        ohne: true,
        bild: B + "nat-2.svg",
        stunden: [
          {
            titel: "Ablesen",
            start:
              "Im flachen Wasser bei Strahlsund landen jeden Herbst Tausende Kraniche. Deka zählt sie am Abend und will alles auf einen Zahlenstrahl zeichnen. Nur: Wie bekommt man 24 000 Kraniche auf ein Blatt Papier?",
            material: "Karopapier, Bleistift und Lineal",
            lehrer: {
              buch: "S. 20, Nr. 4, und S. 21, Nr. 5",
              heft: "S. 7, Nr. 1a",
              bett: "Zahlenstrahl",
            },
            schritte: [
              {
                art: "warm",
                titel: "Fünf schnelle Aufgaben",
                min: 5,
                info: LOS,
                aus: [["plus"], ["minus"], ["doppelt"], ["mal"], ["geteilt"]],
              },
              { art: "entdecken", was: "heftbreite", titel: "Passt das ins Heft?", min: 12, info: RATE },
              {
                art: "kino",
                titel: "Zahlen auf einem Pfeil",
                min: 5,
                info: FILM,
                film: V.ordnen,
                von: 114,
                fragen: [
                  [
                    "Wo liegt auf dem Zahlenstrahl die kleinere von zwei Zahlen?",
                    ["*weiter links", "weiter rechts"],
                  ],
                  ["Wohin zeigt die Spitze beim Zeichen &lt;?", ["zur größeren Zahl", "*zur kleineren Zahl"]],
                  ["Gehört die 0 zu den natürlichen Zahlen ℕ?", ["ja", "*nein"]],
                ],
              },
              {
                art: "heftseite",
                titel: "Für deinen Hefter",
                min: 9,
                info: HEFTER,
                ueber: "Der Zahlenstrahl",
                zeilen: [
                  {
                    kasten: [
                      "Auf dem {b:Zahlenstrahl} hat jede natürliche Zahl genau einen Platz.",
                      "Je weiter [[links|rechts]] eine Zahl steht, desto kleiner ist sie.",
                      "Die Spitze von &lt; und &gt; zeigt immer zur [[kleineren|größeren]] Zahl.",
                    ],
                  },
                  {
                    bild: STRAHL.bild({
                      von: 0,
                      bis: 25000,
                      klein: 1000,
                      gross: 5000,
                      marken: [
                        [3000, "Mo"],
                        [8000, "Di"],
                        [24000, "Fr"],
                      ],
                    }),
                  },
                  {
                    bsp: [
                      "3000 &lt; 8000, weil 3000 weiter links steht. Man liest: 3000 {g:ist kleiner als} 8000.",
                      "{p:Einteilung:} Die größte Zahl ist 24 000. Mein Blatt hat 30 Kästchen. Also steht 1 Kästchen für [[1000|100]].",
                    ],
                  },
                ],
              },
              { art: "training", was: "strahl-lesen", titel: "Zahlen ablesen", min: 12, info: STERNE },
              {
                art: "entdecken",
                was: "lupe",
                titel: "Mit der Lupe",
                min: 8,
                zusatz: "Für Schnelle",
                info: "Auf diesem Zahlenstrahl steckt zwischen zwei Strichen immer noch ein ganzer Zahlenstrahl.",
              },
              {
                art: "blatt",
                wort: "Rechne auf Papier",
                titel: "Wer läuft am meisten?",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Zu a): Die größte Zahl ist 13 500. Probiere 200, 500, 750 und 1000 Schritte für ein Kästchen aus.",
                  "Zu c): Bei welchem Kästchen steht Alba, bei welchem Deka?",
                ],
                text: [
                  "Deka hat am Sonntag mitgezählt, wie viele Schritte jeder gegangen ist:",
                  '<table class="ma-tabelle"><tbody><tr><th scope="col">Alba</th><th scope="col">Ham Ster</th><th scope="col">Hafenhund</th><th scope="col">Deka</th></tr><tr><td>1500</td><td>6000</td><td>9000</td><td>13 500</td></tr></tbody></table>',
                  "<b>a)</b> Dein Blatt ist 30 Kästchen breit. Jede Zahl soll genau auf einer Linie liegen und der Zahlenstrahl so breit wie möglich werden. Für wie viele Schritte steht dann ein Kästchen?",
                  "<b>b)</b> Zeichne den Zahlenstrahl und trage alle vier ein.",
                  "<b>c)</b> Wie viele Kästchen liegen zwischen Alba und Deka?",
                ],
                kontrolle: { frage: "Zähle deine Zahlen aus a) und c) zusammen:", code: "524" },
                loesung: `<p><b>a)</b> 500 Schritte. <b>c)</b> 24 Kästchen: Alba steht bei Kästchen 3, Deka bei Kästchen 27.</p>${STRAHL.bild(
                  {
                    von: 0,
                    bis: 15000,
                    klein: 500,
                    gross: 5000,
                    marken: [
                      [1500, "A"],
                      [6000, "S"],
                      [9000, "H"],
                      [13500, "D"],
                    ],
                  },
                )}`,
              },
            ],
          },
          {
            titel: "Vergleichen",
            start:
              "Ham Ster hat sich eine Zahl ausgedacht und verrät sie nicht. Nach jedem Versuch sagt er dir nur, ob seine Zahl größer oder kleiner ist. Mit einem Trick findest du sie trotzdem blitzschnell.",
            material: "Papier und Stift",
            lehrer: {
              buch: "S. 20, Nr. 3, und S. 21, Nr. 6 und 7",
              heft: "S. 7, Nr. 1b bis 1d",
              bett: "Zahlenstrahl",
            },
            schritte: [
              {
                art: "warm",
                titel: "Fünf schnelle Aufgaben",
                min: 5,
                info: LOS,
                aus: [
                  ["strahl-lesen", 0],
                  ["strahl-lesen", 0],
                  ["strahl-lesen", 1],
                  ["plus"],
                  ["minus"],
                  ["doppelt"],
                ],
              },
              {
                art: "entdecken",
                was: "versteck",
                titel: "Ham Sters geheime Zahl",
                min: 10,
                info: "Findest du sie? Und wie viele Versuche brauchst du dafür?",
              },
              {
                art: "training",
                was: "strahl-setzen",
                titel: "Zahlen eintragen",
                min: 10,
                info: "Zieh das Fähnchen an die richtige Stelle. Die Pfeile darunter schieben es einen Schritt weiter.",
              },
              {
                art: "training",
                was: "vergleichen",
                titel: "Vergleichen und ordnen",
                min: 10,
                info: "Kleiner, gleich oder größer?",
              },
              {
                art: "training",
                was: "mitte",
                titel: "Sprünge und Mitte",
                min: 10,
                info: "Mach dir eine Skizze, wenn du nicht weiterweißt. Ein Strich mit drei Zahlen genügt.",
              },
              {
                art: "entdecken",
                was: "kette",
                titel: "Kraniche, Möwen und eine Mauer",
                min: 6,
                zusatz: "Für Schnelle",
                info: "Drei Rätsel, und bei allen hilft dasselbe.",
                wer: "alba",
                sagt: "Zwei Kraniche stehen im Wasser, 12 Schritte voneinander entfernt. Genau in der Mitte zwischen ihnen steht Deka, und zwar bei der <b>50</b>.",
                kette: [
                  {
                    f: "Bei welcher Zahl steht der linke Kranich?",
                    a: 44,
                    h: "Von Deka aus ist es zu beiden Kranichen gleich weit. Wie viel ist die Hälfte von 12?",
                    x: [
                      [38, "Das sind 12 Schritte bis zu Deka. 12 ist aber der Abstand der beiden Kraniche."],
                    ],
                    l: "Die Hälfte von 12 ist 6, und 50 − 6 = 44.",
                    dann: [
                      "deka",
                      "Genau, 6 Schritte links von mir. Der andere steht 6 Schritte rechts, bei 56.",
                    ],
                  },
                  {
                    sagt: [
                      "ham",
                      "Meine zwei Möwen sitzen 40 Schritte auseinander. Die rechte ist <b>dreimal so weit</b> von der 0 weg wie die linke.",
                    ],
                    f: "Bei welcher Zahl sitzt die linke Möwe?",
                    a: 20,
                    h: "Mach eine Skizze: Bis zur linken Möwe ist es ein Stück, bis zur rechten sind es drei gleich große. Wie viele Stücke liegen dann zwischen den beiden?",
                    l: "Zwischen den Möwen liegen zwei gleiche Stücke, zusammen 40. Ein Stück ist 20. Die Möwen sitzen bei 20 und 60.",
                    dann: ["ham-jubelt", "Stimmt! 20 und 60, das sind 40 Schritte, und 60 ist dreimal 20."],
                  },
                  {
                    sagt: [
                      "deka-denkt",
                      "Ich will auf die Hafenmauer. Am Tag klettere ich 5 Stufen hoch, in der Nacht rutsche ich 2 Stufen zurück. Oben ist Stufe <b>20</b>.",
                    ],
                    f: "Am wievielten Tag ist Deka oben?",
                    a: 6,
                    h: "Schreib auf, wo Deka an jedem Abend ist: 5, 8, 11 …",
                    x: [
                      [
                        7,
                        "So rechnet man, wenn jeder Tag genau 3 Stufen bringt. Aber wer oben ist, rutscht nicht mehr zurück.",
                      ],
                    ],
                    l: "Am Abend steht Deka auf Stufe 5, 8, 11, 14, 17 und 20. Am 6. Tag ist sie oben.",
                  },
                ],
                ende: [
                  "alba-jubelt",
                  "Bei solchen Rätseln hilft fast immer dasselbe: <b>Zeichne einen Zahlenstrahl</b> und trag ein, was du schon weißt.",
                ],
              },
              {
                art: "blatt",
                wort: "Rechne auf Papier",
                titel: "Der Größe nach",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Zu a): Zähle zuerst die Stellen. Alle Zahlen mit vier Stellen sind kleiner als die mit fünf.",
                  "Zu b): Wie weit ist es von 6000 bis 9000? Geh davon die Hälfte.",
                ],
                text: [
                  "<b>a)</b> Ordne die Zahlen, fang mit der kleinsten an und schreibe überall das Zeichen &lt; dazwischen: 50 500, 5050, 55 000, 5500, 50 050.",
                  "<b>b)</b> Welche Zahl liegt genau in der Mitte zwischen 6000 und 9000?",
                  "<b>c)</b> Du stehst auf dem Zahlenstrahl bei 480 und springst viermal um 35 nach rechts. Wo landest du?",
                ],
                kontrolle: { frage: "Zähle deine Ergebnisse aus b) und c) zusammen:", code: "8120" },
                loesung:
                  "<p><b>a)</b> 5050 &lt; 5500 &lt; 50 050 &lt; 50 500 &lt; 55 000</p><p><b>b)</b> 7500, denn 6000 + 1500 = 7500 und 9000 − 1500 = 7500.</p><p><b>c)</b> 620, denn 4 · 35 = 140 und 480 + 140 = 620.</p>",
              },
            ],
          },
        ],
      },

      baustelle("1.3 Zahlenfolgen", "3, 6, 9 …", 1, [V.folgen]),
      baustelle("1.4 Zahlenmengen", "7 ∈ ℕ", 1, [V.mengen]),

      {
        titel: "1.5 Große Zahlen",
        ohne: true,
        bild: B + "nat-5.svg",
        stunden: [
          {
            titel: "Stellenwerte",
            start:
              "Ham Ster hat den ganzen Strand nach Muscheln abgesucht. Jetzt liegt ein Haufen an Deck, und Alba will wissen, wie viele es sind. Einzeln zählen? Da kommt jedes Mal etwas anderes heraus.",
            material: "Papier, Stift und Lineal",
            lehrer: {
              buch: "S. 25, Nr. 1 und 2, und S. 26, Nr. 3",
              heft: "S. 6",
              bett: "Natürliche Zahlen - große Zahlen",
            },
            schritte: [
              {
                art: "warm",
                titel: "Fünf schnelle Aufgaben",
                min: 5,
                info: LOS,
                aus: [["zehner"], ["zehner"], ["mal"], ["mitte", 0], ["strahl-lesen", 0], ["vergleichen", 0]],
              },
              { art: "entdecken", was: "packen", titel: "Wie viele Muscheln?", min: 12, info: RATE },
              {
                art: "kino",
                titel: "So eine lange Zahl!",
                min: 6,
                info: FILM,
                film: V.zehner,
                fragen: [
                  [
                    "Warum bündeln wir immer zehn?",
                    ["*weil wir zehn Finger haben", "weil 10 die größte Ziffer ist"],
                  ],
                  ["Was ist eine Stelle weiter links wert?", ["10 mehr", "*zehnmal so viel"]],
                  ["Wie heißen 1, 10, 100, 1000 …?", ["*Stufenzahlen", "Zehnerzahlen"]],
                ],
              },
              {
                art: "heftseite",
                titel: "Für deinen Hefter",
                min: 9,
                info: HEFTER,
                ueber: "Große Zahlen",
                zeilen: [
                  {
                    kasten: [
                      "{b:Zehnersystem:} Zehn Einheiten ergeben eine Einheit der nächsten Stelle.",
                      "{g:Stellenwertsystem:} Wie viel eine Ziffer wert ist, hängt von ihrem [[Platz|Aussehen]] ab.",
                      "{p:Stufenzahlen} sind 1, 10, 100, 1000 und so weiter.",
                    ],
                  },
                  { bild: dreier("__4205030000") },
                  {
                    bsp: [
                      "4 205 030 000 heißt vier Milliarden zweihundertfünf Millionen dreißigtausend.",
                      "Von [[rechts|links]] aus gehören immer [[drei|zwei]] Ziffern zusammen.",
                    ],
                  },
                ],
              },
              { art: "training", was: "stellen", titel: "Stellenwerttafel", min: 12, info: STERNE },
              {
                art: "entdecken",
                was: "kette",
                titel: "Bis eine Million zählen",
                min: 6,
                zusatz: "Für Schnelle",
                info: "Zuerst schätzen, dann rechnen",
                wer: "deka",
                sagt: "Ich zähle laut: eins, zwei, drei … Für jede Zahl brauche ich <b>eine Sekunde</b>. Pausen mache ich keine.",
                kette: [
                  {
                    f: "Wie lange dauert es bis 1000?",
                    w: ["ungefähr eine Viertelstunde", "ungefähr eine Stunde", "ungefähr einen ganzen Tag"],
                    a: 0,
                    h: "Eine Minute hat 60 Sekunden. Wie viele Minuten stecken in 1000 Sekunden?",
                    dann: [
                      "deka",
                      "1000 Sekunden sind 16 Minuten und 40 Sekunden. Das schaffe ich vor dem Mittagessen.",
                    ],
                  },
                  {
                    f: "Und bis zu einer Million?",
                    w: ["ungefähr 12 Stunden", "ungefähr 12 Tage", "ungefähr 12 Monate"],
                    a: 1,
                    h: "Eine Million ist tausendmal so viel wie 1000. Also dauert es auch tausendmal eine Viertelstunde.",
                    dann: [
                      "deka-denkt",
                      "Eine Million Sekunden sind elfeinhalb Tage, Tag und Nacht. Da bekomme ich Halsweh.",
                    ],
                  },
                  {
                    f: "Und bis zu einer Milliarde?",
                    w: ["ungefähr 4 Monate", "ungefähr 3 Jahre", "ungefähr 32 Jahre"],
                    a: 2,
                    h: "Eine Milliarde ist tausendmal eine Million. Nimm also tausendmal 12 Tage und rechne in Jahre um.",
                    dann: ["ham-ups", "So lange? Dann wäre ich ja schon Opa!"],
                  },
                ],
                ende: [
                  "alba",
                  "Million und Milliarde klingen fast gleich. Aber die eine Zahl ist in <b>12 Tagen</b> gezählt, die andere erst in <b>32 Jahren</b>. Eine Stelle weiter links heißt jedes Mal zehnmal so viel.",
                ],
                schluss:
                  '<p class="ma-ef">Zum Weiterdenken: Wie viele Sekunden bist du schon auf der Welt?</p>',
              },
              {
                art: "blatt",
                wort: "Rechne auf Papier",
                titel: "Ham Sters Lager",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Zu a): Ein Container hat 1000 Muscheln, eine Kiste 100, ein Beutel 10.",
                  "Zu c): Zeichne die Spalten ZT, T, H, Z, E. In jede leere Spalte gehört eine 0.",
                ],
                text: [
                  "Ham Ster packt immer zehn zusammen: 10 Muscheln in einen Beutel, 10 Beutel in eine Kiste, 10 Kisten in einen Container.",
                  "<b>a)</b> Wie viele Muscheln sind das: 4 Container, 7 Beutel und 2 einzelne Muscheln?",
                  "<b>b)</b> Ham Ster findet noch 30 volle Beutel. Wie viele Muscheln hat er jetzt?",
                  "<b>c)</b> Zeichne eine Stellenwerttafel und trage ein: 5 ZT + 3 H + 8 E. Wie heißt die Zahl?",
                  "<b>d)</b> Wie viel ist in dieser Zahl die 3 wert, wie viel die 5?",
                ],
                kontrolle: { frage: "Zähle deine Ergebnisse aus b) und c) zusammen:", code: "54680" },
                loesung:
                  "<p><b>a)</b> 4000 + 70 + 2 = 4072</p><p><b>b)</b> 30 Beutel sind 300 Muscheln: 4072 + 300 = 4372</p><p><b>c)</b> 50 308</p><p><b>d)</b> Die 3 ist 300 wert, die 5 ist 50 000 wert.</p>",
              },
            ],
          },
          {
            titel: "Lesen und bauen",
            start:
              "Fünf Ziffernkarten liegen auf dem Tisch. „Fünf Karten, eine Zahl“, sagt Ham Ster, „was soll daran spannend sein?“ Deka grinst. Aus denselben Karten baut sie eine riesige Zahl, eine kleine und eine, die fast genau 40 000 ist.",
            material: "fünf Zettel mit den Ziffern 7, 0, 3, 9 und 4",
            lehrer: {
              buch: "S. 26, Nr. 4 bis 8, und S. 32, Nr. 1 bis 3",
              heft: "S. 8, Nr. 4 und 5",
              bett: "Natürliche Zahlen - große Zahlen",
            },
            schritte: [
              {
                art: "warm",
                titel: "Fünf schnelle Aufgaben",
                min: 5,
                info: LOS,
                aus: [
                  ["stellen", 0],
                  ["stellen", 0],
                  ["stellen", 1],
                  ["mitte", 1],
                  ["vergleichen", 1],
                  ["zehner"],
                ],
              },
              {
                art: "entdecken",
                was: "karten",
                titel: "Fünf Karten, drei Zahlen",
                min: 9,
                info: "Leg zuerst mit deinen Zetteln, dann hier.",
              },
              {
                art: "training",
                was: "worte",
                titel: "Zahlen in Worten",
                min: 11,
                info: "Lies dir das Zahlwort halblaut vor und schreib dann die Ziffern.",
              },
              {
                art: "training",
                was: "veraendern",
                titel: "Größer und kleiner machen",
                min: 10,
                info: "Was passiert, wenn sich nur eine Stelle ändert?",
              },
              {
                art: "training",
                was: "raetsel",
                titel: "Zahlenrätsel",
                min: 10,
                info: "Ziffernkarten, Quersummen und Steckbriefe",
              },
              {
                art: "entdecken",
                was: "kette",
                titel: "Zählen, ohne zu zählen",
                min: 6,
                zusatz: "Für Schnelle",
                info: "Alle aufschreiben dauert zu lange. Es geht schlauer.",
                wer: "ham",
                sagt: "Wie viele <b>dreistellige</b> Zahlen gibt es eigentlich? Ich schreibe sie mal alle auf: 100, 101, 102 … Oje, das dauert ja bis zum Abendessen!",
                kette: [
                  {
                    f: "Wie viele dreistellige Zahlen gibt es?",
                    a: 900,
                    h: "Die kleinste ist 100, die größte 999. Wie viele Zahlen sind es von 1 bis 999, und wie viele davon sind noch nicht dreistellig?",
                    x: [
                      [899, "Fast! Die 100 selbst gehört auch dazu."],
                      [999, "Da hast du 1 bis 99 mitgezählt. Die sind noch nicht dreistellig."],
                    ],
                    l: "Von 1 bis 999 sind es 999 Zahlen. 99 davon haben nur eine oder zwei Stellen: 999 − 99 = 900.",
                  },
                  {
                    f: "Wie viele davon enden mit einer 0?",
                    a: 90,
                    h: "100, 110, 120 … In jedem Hunderter sind es gleich viele. Und wie viele Hunderter gibt es?",
                    l: "In jedem Hunderter sind es 10, und es gibt 9 Hunderter: 9 · 10 = 90.",
                  },
                  {
                    f: "Wie viele bestehen aus drei gleichen Ziffern?",
                    a: 9,
                    h: "111, 222 … Mit welchen Ziffern geht das?",
                    x: [[10, "Mit der 0 geht es nicht: 000 ist keine dreistellige Zahl."]],
                    l: "111, 222, 333 und so weiter bis 999: Das sind 9.",
                  },
                  {
                    f: "Wie viele bestehen nur aus geraden Ziffern, so wie 246 oder 800?",
                    a: 100,
                    h: "Gerade Ziffern sind 0, 2, 4, 6 und 8. Wie viele davon dürfen vorn stehen? Und wie viele in der Mitte und hinten?",
                    x: [[125, "Vorn darf keine 0 stehen. Dort bleiben nur vier Ziffern."]],
                    l: "Vorn gibt es 4 Möglichkeiten, in der Mitte 5 und hinten 5: 4 · 5 · 5 = 100.",
                  },
                ],
                ende: [
                  "deka-jubelt",
                  "Wer sich <b>jede Stelle einzeln</b> ansieht, muss nicht alles aufschreiben. Auf der Insel Kombinesien geht es damit weiter.",
                ],
              },
              {
                art: "blatt",
                wort: "Rechne auf Papier",
                titel: "Zahlen schreiben",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Zu a): Schreib zuerst die Millionen auf. Danach kommen zwei Päckchen mit genau drei Ziffern.",
                  "Zu c): Bei der größten Zahl steht die größte Ziffer vorn. Bei der kleinsten darf vorn keine 0 stehen.",
                ],
                text: [
                  "<b>a)</b> Schreibe mit Ziffern: drei Millionen vierzigtausendsieben.",
                  "<b>b)</b> Schreibe in Worten: 250 600.",
                  "<b>c)</b> Du hast die Karten 5, 0, 8 und 2. Welche ist die größte vierstellige Zahl, die du legen kannst? Welche ist die kleinste?",
                  "<b>d)</b> Wie groß ist der Unterschied zwischen deinen beiden Zahlen aus c)?",
                ],
                kontrolle: { frage: "Dein Ergebnis aus d):", code: "6462" },
                loesung:
                  "<p><b>a)</b> 3 040 007</p><p><b>b)</b> zweihundertfünfzigtausendsechshundert</p><p><b>c)</b> größte Zahl 8520, kleinste Zahl 2058</p><p><b>d)</b> 8520 − 2058 = 6462</p>",
              },
            ],
          },
        ],
      },

      {
        titel: "1.6 Runden",
        ohne: true,
        bild: B + "nat-6.svg",
        stunden: [
          {
            titel: "Die Regel",
            start:
              "Am Hafen hängt eine Tafel: „Heute rund 4000 Kraniche“. Dabei hat Deka 4200 gezählt. Stimmt die Tafel trotzdem? Und ab wann muss jemand hinaufklettern und eine 5 anschreiben?",
            material: "Papier und Stift",
            lehrer: {
              buch: "S. 29, Nr. 1 und 3",
              heft: "S. 9",
              bett: "Runden natürlicher Zahlen",
            },
            schritte: [
              {
                art: "warm",
                titel: "Fünf schnelle Aufgaben",
                min: 5,
                info: LOS,
                aus: [
                  ["mitte", 1],
                  ["mitte", 1],
                  ["stellen", 0],
                  ["strahl-lesen", 1],
                  ["veraendern", 0],
                  ["minus"],
                ],
              },
              { art: "entdecken", was: "kipp", titel: "Wo kippt es?", min: 12, info: RATE },
              {
                art: "kino",
                titel: "Auf oder ab?",
                min: 5,
                info: FILM,
                film: V.runden,
                fragen: [
                  ["Bei welchen Ziffern wird abgerundet?", ["*0, 1, 2, 3, 4", "1, 2, 3, 4, 5"]],
                  ["Was wird aus den Ziffern rechts davon?", ["Sie fallen weg.", "*Sie werden zu Nullen."]],
                ],
              },
              {
                art: "heftseite",
                titel: "Für deinen Hefter",
                min: 9,
                info: HEFTER,
                ueber: "Runden",
                zeilen: [
                  {
                    kasten: [
                      "Entscheidend ist die Ziffer direkt [[rechts|links]] neben der Stelle, auf die ich runde.",
                      "0, 1, 2, 3, 4: [[abrunden|aufrunden]]. Die Stelle bleibt gleich.",
                      "5, 6, 7, 8, 9: [[aufrunden|abrunden]]. Die Stelle wird um 1 größer.",
                      "Alle Stellen rechts davon werden zu [[Nullen|Einsen]].",
                    ],
                  },
                  {
                    bsp: [
                      'auf Hunderter: 4<b class="fb">7</b><u>3</u>8 ≈ 4700, denn rechts daneben steht eine 3',
                      'auf Tausender: <b class="fb">4</b><u>7</u>38 ≈ 5000, denn rechts daneben steht eine 7',
                    ],
                  },
                  { text: "Das Zeichen {p:≈} liest man „ist ungefähr gleich“ oder „gerundet“." },
                ],
              },
              { art: "training", was: "runden", titel: "Runden", min: 12, info: STERNE },
              {
                art: "entdecken",
                was: "kette",
                titel: "Erst runden, dann rechnen?",
                min: 6,
                zusatz: "Für Schnelle",
                info: "Finde heraus, was besser ist.",
                wer: "ham",
                sagt: "An drei Schlafplätzen sind <b>1400</b>, <b>1300</b> und <b>1450</b> Kraniche. Ich runde alle auf Tausender und zähle dann zusammen. Das geht schneller!",
                kette: [
                  {
                    f: "Was bekommt Ham Ster heraus?",
                    a: 3000,
                    h: "Runde jede der drei Zahlen auf Tausender. Was kommt dreimal heraus?",
                    l: "1400 ≈ 1000, 1300 ≈ 1000, 1450 ≈ 1000. Zusammen 3000.",
                  },
                  {
                    f: "Wie viele Kraniche sind es genau?",
                    a: 4150,
                    h: "1400 + 1300 = 2700. Dann kommen noch 1450 dazu.",
                    l: "1400 + 1300 + 1450 = 4150",
                  },
                  {
                    f: "Und dieses genaue Ergebnis auf Tausender gerundet?",
                    a: 4000,
                    h: "Schau bei 4150 auf die Hunderter.",
                    l: "4150 ≈ 4000",
                    dann: [
                      "ham-ups",
                      "Ich habe dreimal abgerundet. Da sind mir mehr als 1000 Kraniche verloren gegangen!",
                    ],
                  },
                  {
                    f: "Was merkst du dir?",
                    w: ["erst genau rechnen, dann runden", "erst runden, dann rechnen", "nie runden"],
                    a: 0,
                    h: "Auf welchem Weg lag das Ergebnis näher an 4150?",
                  },
                ],
                ende: [
                  "alba-jubelt",
                  "Für einen schnellen Überschlag darf man vorher runden. Wer es <b>genau</b> wissen will, rechnet erst und rundet ganz am Schluss.",
                ],
              },
              {
                art: "blatt",
                wort: "Rechne auf Papier",
                titel: "Drei Abende, drei Zahlen",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Unterstreiche zuerst die Stelle, auf die du rundest. Dann schau nur auf die Ziffer rechts daneben.",
                  "Zu c): Was wird beim Runden auf Hunderter aus einer 9, wenn du aufrunden musst?",
                ],
                text: [
                  "Deka hat an drei Abenden Kraniche gezählt: 3862, dann 12 549 und zuletzt 70 951.",
                  "<b>a)</b> Runde alle drei Zahlen auf Hunderter.",
                  "<b>b)</b> Runde alle drei Zahlen auf Tausender. Nimm dafür wieder die genauen Zahlen.",
                  "<b>c)</b> Bei einem Abend kommt zweimal dasselbe heraus. Warum?",
                ],
                kontrolle: { frage: "Zähle deine drei Ergebnisse aus b) zusammen:", code: "88000" },
                loesung:
                  "<p><b>a)</b> 3900, 12 500 und 71 000</p><p><b>b)</b> 4000, 13 000 und 71 000</p><p><b>c)</b> Bei 70 951 wird aus 9 Hundertern beim Aufrunden ein ganzer Tausender. So kommt schon beim Runden auf Hunderter 71 000 heraus.</p>",
              },
            ],
          },
          {
            titel: "Mit Köpfchen",
            start:
              "Deka hat 4447 Kraniche gezählt. Am Abend steht auf der Tafel am Hafen: „rund 5000“. Dabei hat jeder unterwegs richtig gerundet. Wie kann das sein?",
            material: "Papier und Stift",
            lehrer: {
              buch: "S. 29, Nr. 2, 4 und 5, und S. 30",
              heft: "S. 9",
              bett: "Runden natürlicher Zahlen",
            },
            schritte: [
              {
                art: "warm",
                titel: "Fünf schnelle Aufgaben",
                min: 5,
                info: LOS,
                aus: [["runden", 0], ["runden", 0], ["runden", 1], ["mitte", 1], ["stellen", 0], ["plus"]],
              },
              {
                art: "entdecken",
                was: "kette",
                titel: "Stille Post",
                min: 8,
                info: "Alle runden richtig, und trotzdem geht etwas schief. Was?",
                wer: "deka-schreibt",
                sagt: "Heute waren es genau <b>4447</b> Kraniche. Ham Ster, sag bitte Alba Bescheid, auf Zehner gerundet reicht.",
                kette: [
                  {
                    f: "Was sagt Ham Ster zu Alba?",
                    a: 4450,
                    h: "Auf Zehner gerundet: Schau auf die Einer.",
                    l: "Die Einer sind 7, also aufrunden: 4447 ≈ 4450.",
                    dann: [
                      "alba",
                      "Rund 4450, danke! Für die Zeitung genügen Hunderter. Ich runde also weiter.",
                    ],
                  },
                  {
                    f: "Alba rundet 4450 auf Hunderter. Was liest man in der Zeitung?",
                    a: 4500,
                    h: "Auf Hunderter gerundet: Schau auf die Zehner.",
                    l: "Die Zehner sind 5, also aufrunden: 4450 ≈ 4500.",
                    dann: [
                      "ham",
                      "In der Zeitung steht: rund 4500! Ich schreibe das auf die Tafel am Hafen, da stehen immer nur Tausender.",
                    ],
                  },
                  {
                    f: "Ham Ster rundet 4500 auf Tausender. Was steht auf der Tafel?",
                    a: 5000,
                    h: "Auf Tausender gerundet: Schau auf die Hunderter.",
                    l: "Die Hunderter sind 5, also aufrunden: 4500 ≈ 5000.",
                    dann: ["deka-denkt", "Rund 5000? Moment mal. Ich habe doch nur 4447 gezählt!"],
                  },
                  {
                    f: "Runde 4447 direkt auf Tausender. Was müsste auf der Tafel stehen?",
                    a: 4000,
                    h: "Nimm die echte Zahl 4447 und schau nur auf die Hunderter.",
                    x: [
                      [
                        5000,
                        "Das kam heraus, weil alle nacheinander gerundet haben. Fang noch einmal bei 4447 an.",
                      ],
                    ],
                    l: "Die Hunderter sind 4, also abrunden: 4447 ≈ 4000.",
                  },
                ],
                ende: [
                  "alba",
                  "Jeder hat ein kleines bisschen aufgerundet, und zusammen war es viel zu viel. Darum: <b>Immer die genaue Zahl runden</b>, nie eine, die schon gerundet ist.",
                ],
                schluss:
                  '<p class="ma-ef">Findest du eine andere Zahl, bei der die Stille Post schiefgeht?</p>',
              },
              {
                art: "training",
                was: "rund-pruefen",
                titel: "Stimmt das?",
                min: 10,
                info: "Ham Ster hat gerundet. Prüf lieber nach!",
              },
              {
                art: "training",
                was: "rund-rueckwaerts",
                titel: "Rückwärts denken",
                min: 12,
                info: "Das gerundete Ergebnis ist schon da. Welche Zahl kann es gewesen sein?",
              },
              {
                art: "training",
                was: "rund-sinn",
                titel: "Runden oder nicht?",
                min: 8,
                info: "Nicht jede Zahl darf man runden.",
              },
              {
                art: "entdecken",
                was: "kette",
                titel: "Rund ist nicht genau",
                min: 6,
                zusatz: "Für Schnelle",
                info: "Wie viel Spielraum steckt in einer gerundeten Zahl?",
                wer: "deka",
                sagt: "Am Montag waren es rund <b>300</b> Kraniche, am Dienstag rund <b>500</b>. Beide Zahlen sind auf Hunderter gerundet.",
                kette: [
                  {
                    f: "Wie viele waren es am Montag mindestens?",
                    a: 250,
                    h: "Gesucht ist die kleinste Zahl, die auf Hunderter gerundet 300 ergibt.",
                    l: "Ab 250 wird auf 300 aufgerundet.",
                  },
                  {
                    f: "Wie viele waren es am Dienstag höchstens?",
                    a: 549,
                    h: "Gesucht ist die größte Zahl, die noch auf 500 abgerundet wird.",
                    x: [[550, "550 wird schon aufgerundet, auf 600."]],
                    l: "549 wird noch abgerundet, 550 nicht mehr.",
                  },
                  {
                    f: "Wie viele Kraniche sind von Montag auf Dienstag höchstens dazugekommen?",
                    a: 299,
                    h: "Am Montag so wenige wie möglich, am Dienstag so viele wie möglich.",
                    l: "549 − 250 = 299",
                  },
                  {
                    f: "Und wie viele sind mindestens dazugekommen?",
                    a: 101,
                    h: "Jetzt umgekehrt: am Montag so viele wie möglich, am Dienstag so wenige wie möglich.",
                    l: "Am Montag höchstens 349, am Dienstag mindestens 450: 450 − 349 = 101",
                  },
                ],
                ende: [
                  "ham-ups",
                  "„Genau 200 mehr“, hätte ich gesagt. Dabei können es <b>101</b> sein oder <b>299</b>! Wer mit gerundeten Zahlen rechnet, bekommt nur ein ungefähres Ergebnis.",
                ],
              },
              {
                art: "blatt",
                wort: "Rechne auf Papier",
                titel: "Zahlen in der Zeitung",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Zu a): Unterstreiche zuerst die Stelle, auf die du rundest. Dann schau nur auf die Ziffer rechts daneben.",
                  "Zu b): Wird 849 auf- oder abgerundet? Und 850?",
                ],
                text: [
                  "<b>a)</b> Runde 27 496 auf Tausender, auf Hunderter und auf Zehner.",
                  "<b>b)</b> Welche ist die größte Zahl, die auf Hunderter gerundet 800 ergibt?",
                  "<b>c)</b> Suche in einer Zeitung, auf einer Packung oder im Internet drei große Zahlen. Welche davon sind gerundet? Woran merkst du das?",
                ],
                kontrolle: { frage: "Zähle deine drei Ergebnisse aus a) zusammen:", code: "82000" },
                loesung:
                  "<p><b>a)</b> auf Tausender 27 000, auf Hunderter 27 500, auf Zehner 27 500</p><p><b>b)</b> 849. Ab 850 wird aufgerundet.</p><p><b>c)</b> Gerundete Zahlen enden meistens auf Nullen, oder es steht „rund“, „etwa“ oder „fast“ davor.</p>",
              },
            ],
          },
        ],
      },

      baustelle("1.7 Schätzen", "≈ ?", 1),
      baustelle("1.8 Ankerplatz", ANKER, 1),

      /* ================= 2 Röm: andere Zahlensysteme ================= */
      baustelle("2.1 Dualsystem", "1 0 1 1", 2),
      baustelle("2.2 Römische Zahlen", "MMXXVI", 1, [V.roemisch]),
      baustelle("2.3 Ankerplatz: Systeme im Vergleich", ANKER, 1),

      /* ================= 3 Summatra: addieren und subtrahieren ================= */
      baustelle("3.1 Summe und Differenz", "a + b", 1, [V.begriffe]),
      baustelle("3.2 Schriftlich addieren und subtrahieren", "+ −", 2, [V.strich, V.strich2]),
      baustelle("3.3 Mit Klammern rechnen", "(   )", 1, [V.klammern]),
      baustelle("3.4 Vorteilhaft rechnen", "47 + 53", 1, [V.vorteil]),
      baustelle("3.5 Überschlag und Sachaufgaben", "≈ €", 2),
      baustelle("3.6 Ankerplatz", ANKER, 1),

      /* ================= 4 Malediven: multiplizieren und dividieren ================= */
      baustelle("4.1 Produkt und Quotient", "a · b", 1, [V.begriffe]),
      baustelle("4.2 Null und Stufenzahlen", "3 · 0", 1, [V.null_, V.stufen]),
      baustelle("4.3 Schriftlich multiplizieren", "24 · 13", 2, [V.punkt]),
      baustelle("4.4 Schriftlich dividieren", "3720 : 12", 2, [V.punkt]),
      baustelle(
        "4.5 Punkt vor Strich",
        "5 + 3 · 2",
        1,
        [V.poklaps],
        [["Berechne 48 + 12 · 5", "108", "Punkt vor Strich: 12 · 5 = 60, dann 48 + 60 = 108."]],
      ),
      baustelle(
        "4.6 Vorteilhaft multiplizieren",
        "4 · 25",
        1,
        [V.vorteil],
        [["Berechne geschickt 25 · 13 · 4", "1300", "25 · 4 = 100 und 100 · 13 = 1300."]],
      ),
      baustelle("4.7 Distributivgesetz", "a · (b + c)", 2, [V.verteilen]),
      baustelle("4.8 Sachaufgaben", "? €", 1),
      baustelle("4.9 Ankerplatz", ANKER, 1),

      /* ================= 5 Kap Hoch: Potenzen ================= */
      baustelle("5.1 Potenzen", "2⁴", 1, [V.potenzen]),
      baustelle("5.2 Quadratzahlen", "7²", 1),
      baustelle("5.3 Zehnerpotenzen", "10⁶", 1),
      baustelle("5.4 Wachstum", "3, 9, 27", 1, [V.potenzen]),
      baustelle("5.5 Ankerplatz: Rechnen mit Potenzen", ANKER, 1, [V.poklaps]),

      /* ================= 6 Kombinesien: Kombinatorik ================= */
      baustelle("6.1 Baumdiagramm", "3 · 2 · 1", 1, [V.baum]),
      baustelle(
        "6.2 Zählprinzip",
        "10 · 10 · 10",
        1,
        [V.zaehlen],
        [
          [
            "Wie viele zweistellige Zahlen kannst du aus den Ziffern 1, 2 und 3 bilden, wenn keine Ziffer doppelt vorkommt?",
            "6",
            "3 Möglichkeiten für den Zehner, dann noch 2 für den Einer: 3 · 2 = 6.",
          ],
        ],
      ),
      baustelle("6.3 Ankerplatz", ANKER, 1),

      /* ================= 7 Teilland: Teilbarkeit ================= */
      baustelle("7.1 Teiler und Vielfache", "24 : 6", 1, [V.teiler]),
      baustelle("7.2 Teilbar durch 2, 5, 10, 4 und 25", "… 0", 1, [V.teilbar]),
      baustelle("7.3 Teilbar durch 3, 9 und 6", "1 + 2 + 3", 1, [V.teilbar3]),
      baustelle("7.4 Primzahlen", "2, 3, 5, 7", 1, [V.prim]),
      baustelle("7.5 ggT und kgV", "ggT, kgV", 1, [V.ggt]),
      baustelle("7.6 ggT und kgV mit Primfaktoren", "2 · 2 · 3", 1, [V.ggt2]),
      baustelle("7.7 Ankerplatz: die Schatzkarte", ANKER, 1),
    ],
  };

  // Zurück von einer Übung zum Hefteintrag: Adresse der Seite, auf der er steht
  THEMEN.nat.kapitel.forEach((k, i) => {
    const S = k.stunden || [k];
    const j = S.findIndex(st => st.schritte.some(s => s.art == "heftseite"));
    if (j < 0) return;
    const heft = `#5-nat-${i + 1}${j ? "-" + (j + 1) : ""}/${S[j].schritte.findIndex(s => s.art == "heftseite") + 1}`;
    S.forEach(st => st.schritte.forEach(s => s.art == "training" && (s.heft = heft)));
  });

  REISE({
    thema: "nat",
    klasse: 5,
    ort: "mathe5nat",
    nr: "Lernbereich 1",
    name: "Kurs Unendlich",
    text: "Der Forschungskutter „Plusminus“ legt ab. Er sucht die größte Zahl der Welt. Ob es die überhaupt gibt? Tippe auf eine Insel und such dir eine Kachel aus.",
    karte: B + "karte.svg",
    inseln: [
      {
        name: "Strahlsund",
        was: "Zahlen ordnen",
        info: "Zahlenstrahl, große Zahlen, Runden und Schätzen",
        buch: "S. 20 bis 33",
        ab: 1,
        x: 10.5,
        y: 90,
        sx: 5,
        sy: 60,
      },
      {
        name: "Röm",
        was: "Zahlensysteme",
        info: "Mit 0 und 1 zählen und römische Zahlen lesen",
        buch: "S. 27, 28",
        ab: 9,
        x: 26,
        y: 46,
        sx: 16,
        sy: 41,
      },
      {
        name: "Summatra",
        was: "Plus und Minus",
        info: "Addieren, Subtrahieren und mit Klammern rechnen",
        buch: "S. 37 bis 48",
        ab: 12,
        x: 41.3,
        y: 91,
        sx: 32.5,
        sy: 62,
      },
      {
        name: "Malediven",
        was: "Mal und Geteilt",
        info: "Multiplizieren, Dividieren und die Rechengesetze",
        buch: "S. 49 bis 62",
        ab: 18,
        x: 56.5,
        y: 49,
        sx: 50,
        sy: 33,
      },
      {
        name: "Kap Hoch",
        was: "Potenzen",
        info: "Potenzen, Quadratzahlen und schnelles Wachstum",
        buch: "S. 63 bis 65",
        ab: 27,
        x: 69,
        y: 92,
        sx: 61,
        sy: 68,
      },
      {
        name: "Kombinesien",
        was: "Möglichkeiten",
        info: "Baumdiagramm und Zählprinzip",
        buch: "S. 69 bis 72",
        ab: 32,
        x: 79.5,
        y: 58.5,
        sx: 73,
        sy: 17,
      },
      {
        name: "Teilland",
        was: "Teiler und Primzahlen",
        info: "Teilbarkeit, Primzahlen, ggT und kgV",
        buch: "S. 168 bis 177",
        ab: 35,
        x: 89,
        y: 93,
        sx: 95.5,
        sy: 62,
      },
    ],
    crew: [
      [
        "alba",
        "Alba Tross",
        "ist die Kapitänin. Sie fliegt über alles hinweg und sieht, was ungefähr stimmt.",
      ],
      ["deka", "Deka", "hat zehn Beine und bündelt alles in Zehnern. Sie schreibt den Hefteintrag."],
      ["ham", "Ham Ster", "kocht für alle. Er rechnet schneller, als er denkt, und verrechnet sich gern."],
    ],
  });
}

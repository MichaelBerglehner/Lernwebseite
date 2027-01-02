/* Mathematik, Klasse 5, Lernbereich 1: Natürliche Zahlen. 41 Kacheln auf sieben Inseln, zusammen 50 Stunden.

   Jede Kachel ist ein Kapitel mit Schritten, wie in den Modulen für Informatik (siehe js/lernen/stunde.js). Dazu kommen für
   Mathematik diese Arten, erklärt oben in der genannten Datei:
   warm, training   schnelle Aufgaben und Übungen mit drei Stufen   js/mathe/training.js
   entdecken        Werkstatt zum Ausprobieren                      js/mathe/entdecken.js
   kino             Video mit Fragen                                js/mathe/kino.js
   heftseite        Hefteintrag zum Mitschreiben                    js/mathe/heft.js
   test, zirkel     Selbsttest und Übungszirkel am Ankerplatz       js/mathe/ankerplatz.js

   In Klasse 5 bis 7 haben die Kinder kein eigenes Tablet, alles läuft im Hefter. Die Seite ist für ein Kind allein zu Hause
   und für Übungsstunden mit ausgeliehenen Tablets. Darum spricht sie immer eines an: „du“, nicht „ihr“.

   Nicht jede Stunde ist gleich aufgebaut: Einen Hefteintrag gibt es dort, wo im Schulbuch ein Merkkasten steht, ein Video
   dort, wo etwas Neues dazukommt, das man nicht selbst herausfinden kann. In den anderen Stunden ist mehr Zeit zum Üben.

   stunden: Hat eine Kachel mehrere Stunden, hat jede ihre eigenen Schritte und einen eigenen Knopf auf der Kachel.
   eintrag: Nummer der Kachel, in der der Hefteintrag dazu steht, wenn es nicht die eigene ist. Geht auch bei einer Übung.
   lehrer: Aufteilung und Aufgaben richten sich nach dem Schulbuch „Mathematik 5“ (Westermann, Ausgabe 2016),
   dazu Arbeitsheft und Thema bei Bettermarks, zu sehen auf der Startseite der Stunde.

   Die Reihenfolge der Kacheln bleibt, wie sie ist: Die Nummer steht in der Adresse, zum Beispiel mathe.html#5-nat-6 für
   1.6 Runden und mathe.html#5-nat-6-2 für die zweite Stunde davon. Kacheln ohne Schritte heißen „Kommt bald“. */
{
  const B = "bilder/mathe/";
  const { zwei, R, hoelzer } = SYSTEME;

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

  // Stellenwerttafel mit Dreierpäckchen für den Hefteintrag. z hat zwölf Zeichen, _ bleibt leer.
  const dreier = z =>
    `<table class="ma-tafel dreier"><thead><tr>${["Milliarden", "Millionen", "Tausender", "Einer"].map(n => `<th colspan="3" scope="colgroup">${n}</th>`).join("")}</tr><tr>${[..."HZEHZEHZEHZE"].map(n => `<th scope="col">${n}</th>`).join("")}</tr></thead><tbody><tr>${[...z].map(c => `<td>${c == "_" ? "" : c}</td>`).join("")}</tr></tbody></table>`;

  // Stellenwerttafel für eine Dualzahl und die sieben römischen Zeichen, beide für den Hefteintrag
  const tafel2 = z =>
    `<table class="ma-tafel"><thead><tr>${SYSTEME.werte(z)
      .map(n => `<th scope="col">${n}</th>`)
      .join("")}</tr></thead><tbody><tr>${[...z].map(c => `<td>${c}</td>`).join("")}</tr></tbody></table>`;
  const ZEICHEN = `<table class="ma-tafel ma-zeichen"><thead><tr>${[..."IVXLCDM"].map((c, i) => `<th scope="col"><b class="${i % 2 ? "fg" : "fb"}">${c}</b></th>`).join("")}</tr></thead><tbody><tr>${[..."IVXLCDM"].map(c => `<td>${SYSTEME.WERT[c]}</td>`).join("")}</tr></tbody></table>`;

  // Material zum Anfassen: [Name, Seite]
  const ZAEHLWERK = ["Zählwerk aus dem 3D-Drucker", "zaehlwerk.html"];

  const LOS = "Jede Aufgabe kommt einmal dran. Nach einem Fehler siehst du gleich, wie es geht.";
  const STERNE =
    "Fünf richtige Antworten füllen die Bojen. Dann bekommst du einen Stern und die nächste Stufe wartet.";
  const RATE = "Erst vermuten, dann ausprobieren. Danebenliegen ist erlaubt!";
  const FILM = "Lies zuerst die Fragen. Dann weißt du, worauf du beim Ansehen achten musst.";
  const NOCHMAL = "Noch einmal erklärt";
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
      {
        titel: "1.1 Natürliche Zahlen",
        ohne: true,
        eintrag: 2, // Der Hefteintrag dazu steht in der zweiten Kachel, wie im Buch in einem Kasten
        bild: B + "nat-1.svg",
        start:
          "„Wer die größere Zahl sagt, gewinnt!“ Ham Ster ist sicher, dass ihn keiner schlägt. Er kennt nämlich die größte Zahl der Welt. Behauptet er jedenfalls. Trittst du gegen ihn an?",
        material: "Papier und Stift",
        lehrer: { buch: "S. 20, Nr. 1 und 2, und S. 21, Nr. 8 und 9", heft: "S. 6", anfassen: ZAEHLWERK },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [["plus"], ["minus"], ["doppelt"], ["mal"], ["zehner"]],
          },
          {
            art: "entdecken",
            was: "groesste",
            titel: "Wer hat die größte Zahl?",
            min: 8,
            info: "Ein Spiel gegen Ham Ster. Und danach eine Frage, über die schon viele kluge Leute gestaunt haben.",
          },
          {
            art: "entdecken",
            was: "zaehlwerk",
            titel: "Dekas Zählwerk",
            min: 10,
            info: "Vier Räder mit den Ziffern 0 bis 9. Achte darauf, wann sich mehr als eines dreht.",
          },
          { art: "training", was: "nachbarn", titel: "Vorgänger und Nachfolger", min: 10, info: STERNE },
          {
            art: "training",
            was: "dazwischen",
            titel: "Wie viele sind es?",
            min: 11,
            info: "Überleg jedes Mal: Zählen Anfang und Ende mit oder nicht?",
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Hotel Unendlich",
            min: 6,
            zusatz: "Für Schnelle",
            info: "Das Hotel ist voll, und trotzdem passt immer noch jemand hinein. Wie geht das?",
            wer: "alba",
            sagt: "Stell dir ein Hotel mit <b>unendlich vielen</b> Zimmern vor: 1, 2, 3 und immer so weiter. Jedes Zimmer ist belegt. Da kommt noch ein Gast.",
            kette: [
              {
                f: "Ham Ster ruft: „Alle bitte ein Zimmer weiter!“ Wohin zieht der Gast aus Zimmer 8?",
                a: 9,
                h: "Ein Zimmer weiter heißt: Die Nummer wird um 1 größer.",
                l: "Ein Zimmer weiter ist Zimmer 9.",
                dann: [
                  "ham-jubelt",
                  "Ein letztes Zimmer gibt es nicht, also findet jeder eines. Und Zimmer 1 ist frei!",
                ],
              },
              {
                sagt: [
                  "alba",
                  "Am nächsten Tag ist wieder alles voll, und es kommen <b>zehn</b> Gäste auf einmal.",
                ],
                f: "Die Zimmer 1 bis 10 sollen frei werden. Wohin muss der Gast aus Zimmer 25?",
                a: 35,
                h: "Um wie viele Zimmer müssen alle weiterziehen, damit die ersten zehn leer sind?",
                x: [[26, "Dann wird nur ein Zimmer frei. Du brauchst aber zehn."]],
                l: "Alle ziehen zehn Zimmer weiter: 25 + 10 = 35.",
              },
              {
                sagt: [
                  "ham-ups",
                  "Vor der Tür hält ein Bus mit <b>unendlich vielen</b> Gästen! Die bekommen wir nie unter.",
                ],
                f: "Deka hat eine Idee: „Jeder zieht in das Zimmer mit der <b>doppelten</b> Nummer.“ Wohin zieht der Gast aus Zimmer 50?",
                a: 100,
                h: "Nimm die 50 mal 2.",
                x: [[52, "Das sind zwei Zimmer weiter. Doppelt heißt: mal 2."]],
                l: "2 · 50 = 100",
              },
              {
                f: "Welche Zimmer sind danach frei?",
                w: ["alle mit geraden Nummern", "alle mit ungeraden Nummern", "kein einziges"],
                a: 1,
                h: "Doppelte Nummern sind 2, 4, 6, 8 … Welche Nummern kommen dort nie vor?",
                l: "In 2, 4, 6, 8 und so weiter wohnt jetzt jemand. 1, 3, 5, 7 und so weiter sind frei.",
              },
            ],
            ende: [
              "alba-jubelt",
              "Ungerade Nummern gibt es auch <b>unendlich viele</b>, also passt der ganze Bus hinein! Dieses Hotel hat sich der Mathematiker David Hilbert vor ungefähr hundert Jahren ausgedacht.",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Nummern am Fischstand",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu a): Probier es mit kleinen Nummern aus. Wer ist zwischen Nummer 3 und Nummer 6 dran?",
              "Zu b): Hier zählen der erste und der letzte Gast beide mit. Von Nummer 3 bis Nummer 6 sind es vier Gäste.",
            ],
            text: [
              "Am Fischstand zieht jeder eine Nummer und kommt der Reihe nach dran. Alba hat die 187, Deka die 203 und Ham Ster die 240.",
              "<b>a)</b> Wie viele Gäste kommen nach Alba, aber noch vor Deka dran?",
              "<b>b)</b> Der erste Gast heute hatte die Nummer 96, der letzte ist Ham Ster. Wie viele Gäste waren es insgesamt?",
              "<b>c)</b> Schreibe von jeder Zahl den Vorgänger und den Nachfolger auf: 89 999, 100 000 und 700 100.",
            ],
            kontrolle: { frage: "Zähle deine Ergebnisse aus a) und b) zusammen:", code: "160" },
            loesung:
              "<p><b>a)</b> 203 − 187 = 16, und Deka selbst zählt nicht mit: 15 Gäste</p><p><b>b)</b> 240 − 96 = 144, und der erste Gast zählt auch mit: 145 Gäste</p><p><b>c)</b> 89 998 und 90 000, 99 999 und 100 001, 700 099 und 700 101</p>",
          },
        ],
      },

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
                aus: [["nachbarn", 0], ["nachbarn", 0], ["minus"], ["doppelt"], ["mal"], ["geteilt"]],
              },
              { art: "entdecken", was: "heftbreite", titel: "Passt das ins Heft?", min: 12, info: RATE },
              {
                art: "kino",
                titel: "Zahlen auf einem Pfeil",
                min: 5,
                info: FILM,
                film: V.ordnen,
                fragen: [
                  ["Wie heißt die Zahl, die beim Zählen direkt danach kommt?", ["*Nachfolger", "Vorgänger"]],
                  [
                    "Wo liegt auf dem Zahlenstrahl die kleinere von zwei Zahlen?",
                    ["*weiter links", "weiter rechts"],
                  ],
                  ["Wohin zeigt die Spitze beim Zeichen &lt;?", ["zur größeren Zahl", "*zur kleineren Zahl"]],
                ],
              },
              {
                art: "heftseite",
                titel: "Für deinen Hefter",
                min: 10,
                info: HEFTER,
                ueber: "Natürliche Zahlen und Zahlenstrahl",
                zeilen: [
                  {
                    kasten: [
                      "{b:Natürliche Zahlen:} 1, 2, 3, 4 … Es gibt [[unendlich|ziemlich]] viele.",
                      "Der {g:Nachfolger} ist um 1 [[größer|kleiner]], der {p:Vorgänger} um 1 kleiner.",
                      "{b:Zahlenstrahl:} Je weiter [[links|rechts]] eine Zahl steht, desto kleiner ist sie.",
                      "Die Spitze zeigt immer zur [[kleineren|größeren]] Zahl: 3000 &lt; 8000.",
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
                      "{p:Einteilung:} Die größte Zahl ist 24 000, mein Blatt hat 30 Kästchen. 1 Kästchen steht für [[1000|100]].",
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

      {
        titel: "1.3 Zahlenfolgen",
        ohne: true,
        bild: B + "nat-3.svg",
        start:
          "Deka legt am Strand Bilder aus Muscheln. Jedes ist ein Stück größer als das davor. Ham Ster will wissen, wie viele Muscheln sie für das zehnte Bild braucht. „Dafür muss ich gar nicht weiterlegen“, sagt Deka. „Das weiß ich jetzt schon.“",
        material: "Papier und Stift",
        lehrer: { buch: "S. 22, Nr. 1 und 3, S. 23, Nr. 4 bis 9, und S. 24", heft: "S. 7, Nr. 2 und 3" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [["mal"], ["mal"], ["doppelt"], ["geteilt"], ["mitte", 0], ["nachbarn", 1]],
          },
          {
            art: "entdecken",
            was: "muster",
            titel: "Bilder aus Muscheln",
            min: 10,
            info: "Leg das nächste Bild. Danach kommst du ohne Legen aus.",
          },
          {
            art: "kino",
            titel: "Von Zahl zu Zahl",
            min: 5,
            info: FILM,
            film: V.folgen,
            fragen: [
              ["Wie geht es bei 2, 4, 8, 16, 32 von Zahl zu Zahl?", ["immer + 2", "*immer · 2"]],
              [
                "Und bei 4, 10, 17, 25, 34?",
                ["*Es kommt jedes Mal eins mehr dazu.", "Es kommen immer 6 dazu."],
              ],
              [
                "Was macht Zahlen zu einer Zahlenfolge?",
                ["*Sie folgen einer Regel.", "Sie werden immer größer."],
              ],
            ],
          },
          {
            art: "training",
            was: "folgen",
            titel: "Wie geht es weiter?",
            min: 13,
            info: "Zeichne Bögen von Zahl zu Zahl. Schreib darüber, was gerechnet wird.",
          },
          {
            art: "training",
            was: "figuren",
            titel: "Bilder, die wachsen",
            min: 12,
            info: "Zeichnen hilft. Rechnen geht schneller.",
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Die Strickleiter",
            min: 6,
            zusatz: "Für Schnelle",
            info: "Eine Leiter, eine Tabelle und eine berühmte Zahlenfolge",
            wer: "ham",
            sagt: "Ich klettere zum Ausguck. Mit jedem Schritt nehme ich entweder <b>eine</b> Sprosse oder <b>zwei</b> auf einmal. Da gibt es ganz schön viele Wege nach oben!",
            kette: [
              {
                f: "Wie viele verschiedene Wege gibt es bei einer Leiter mit <b>3 Sprossen</b>?",
                a: 3,
                h: "Schreib alle auf. Einer heißt 1 + 1 + 1. Dann kommen die mit einem Doppelschritt.",
                x: [
                  [
                    2,
                    "1 + 2 und 2 + 1 sind zwei verschiedene Wege. Und es geht auch ganz ohne Doppelschritt.",
                  ],
                ],
                l: "1 + 1 + 1, 1 + 2 und 2 + 1: Das sind drei Wege.",
              },
              {
                f: "Und bei <b>4 Sprossen</b>?",
                a: 5,
                h: "Der Doppelschritt kann am Anfang, in der Mitte oder am Ende stehen. Gehen auch zwei Doppelschritte?",
                x: [[4, "Einer fehlt noch: Es geht auch nur mit Doppelschritten."]],
                l: "1 + 1 + 1 + 1, 2 + 1 + 1, 1 + 2 + 1, 1 + 1 + 2 und 2 + 2: Das sind fünf Wege.",
                dann: [
                  "deka-schreibt",
                  "Ich schreibe mit. Bei 1 Sprosse ist es 1 Weg, bei 2 Sprossen sind es 2, dann 3, dann 5. Das ist ja eine Zahlenfolge!",
                ],
              },
              {
                f: "So geht sie weiter: 1, 2, 3, 5, 8. Welche Zahl kommt als Nächstes?",
                a: 13,
                h: "Zähle immer zwei Nachbarn zusammen: 1 + 2 = 3, 2 + 3 = 5 …",
                x: [
                  [
                    11,
                    "Der letzte Abstand war 3, aber die Abstände wachsen. Zähle lieber zwei Nachbarn zusammen.",
                  ],
                  [
                    12,
                    "Die Abstände sind 1, 1, 2, 3. Der nächste ist nicht 4. Zähle lieber zwei Nachbarn zusammen.",
                  ],
                ],
                l: "Jede Zahl ist die Summe der beiden davor: 5 + 8 = 13.",
              },
              {
                f: "Wie viele Wege gibt es dann bei <b>8 Sprossen</b>?",
                a: 34,
                h: "13 Wege sind es bei 6 Sprossen. Rechne noch zwei Schritte weiter.",
                x: [[21, "So viele sind es bei 7 Sprossen. Noch ein Schritt!"]],
                l: "7 Sprossen: 8 + 13 = 21. 8 Sprossen: 13 + 21 = 34.",
              },
            ],
            ende: [
              "alba",
              "Das sind die <b>Fibonacci-Zahlen</b>: 1, 2, 3, 5, 8, 13, 21, 34 … Zähl einmal die Spiralen auf einem Tannenzapfen. Meistens kommst du auf 5, 8 oder 13.",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Immer weiter",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu b): Hier wechseln sich zwei Regeln ab. Vergleiche den Schritt von 5 auf 10 mit dem von 10 auf 9.",
              "Zu c): Mit jedem neuen Quadrat kommen drei Hölzchen dazu. Wie oft passiert das bis zum zehnten?",
            ],
            text: [
              "<b>a)</b> Schreibe die nächsten zwei Zahlen auf: 6, 13, 20, 27 …",
              "<b>b)</b> Schreibe die nächsten zwei Zahlen auf: 5, 10, 9, 18, 17 …",
              "<b>c)</b> Du legst Quadrate aus Hölzchen in eine Reihe. Nachbarn teilen sich ein Hölzchen: Für ein Quadrat brauchst du 4, für zwei 7 und für drei 10. Wie viele brauchst du für zehn Quadrate?",
              "<b>d)</b> Erfinde selbst eine Zahlenfolge. Findet jemand aus deiner Familie die Regel?",
            ],
            kontrolle: {
              frage: "Zähle die letzte Zahl aus a), die letzte aus b) und dein Ergebnis aus c) zusammen:",
              code: "105",
            },
            loesung:
              "<p><b>a)</b> Die Regel ist + 7: 34 und 41</p><p><b>b)</b> Die Regeln sind · 2 und − 1 im Wechsel: 34 und 33</p><p><b>c)</b> 4 + 9 · 3 = 31 Hölzchen</p>",
          },
        ],
      },

      {
        titel: "1.4 Zahlenmengen",
        ohne: true,
        bild: B + "nat-4.svg",
        start:
          "Am Steg schwimmen Rettungsringe mit Nummern. Die 7, die 21 und die 33 dürfen mit an Bord. Die 8 und die 20 müssen warten. „Ich habe eine Regel“, sagt Deka, „aber ich verrate sie nicht.“ Kommst du dahinter?",
        material: "Papier und Stift",
        lehrer: { buch: "S. 22, Merkkasten und Nr. 2", heft: "S. 6 und S. 7, Nr. 1d" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [["folgen", 0], ["folgen", 0], ["nachbarn", 0], ["mal"], ["mal"], ["mitte", 1]],
          },
          {
            art: "entdecken",
            was: "tuersteher",
            titel: "Wer darf an Bord?",
            min: 10,
            info: "Frag Deka nach verschiedenen Zahlen, bis du ihre Regel kennst.",
          },
          {
            art: "kino",
            titel: "Alles in eine Klammer",
            min: 5,
            info: FILM,
            film: V.mengen,
            fragen: [
              ["Was steht in einer Menge zwischen zwei Zahlen?", ["*ein Strichpunkt", "ein Komma"]],
              ["Wie heißt eine Zahl, die zur Menge gehört?", ["*Element", "Mitglied"]],
              ["In welcher Menge ist auch die 0?", ["in ℕ", "*in ℕ<sub>0</sub>"]],
            ],
          },
          {
            art: "heftseite",
            titel: "Für deinen Hefter",
            min: 9,
            info: HEFTER,
            ueber: "Zahlenmengen",
            zeilen: [
              {
                kasten: [
                  "Zahlen, die zusammengehören, bilden eine {b:Menge}. Man schreibt sie in geschweifte Klammern.",
                  "Jede Zahl in der Menge ist ein {g:Element}. Zwischen zwei Elementen steht ein [[Strichpunkt|Komma]].",
                  "∈ heißt „ist Element von“, ∉ heißt „ist [[kein|auch]] Element von“.",
                ],
              },
              {
                bsp: [
                  "Gerade Zahlen: G = {2; 4; 6; 8; …}. Es gilt 8 ∈ G und 5 [[∉|∈]] G.",
                  "{p:Natürliche Zahlen:} ℕ = {1; 2; 3; 4; …}",
                  "Mit der 0 sind es ℕ<sub>0</sub> = {[[0|1]]; 1; 2; 3; …}.",
                  "Die drei Punkte bedeuten: Es geht [[immer so weiter|hier zu Ende]].",
                ],
              },
            ],
          },
          { art: "training", was: "element", titel: "Gehört sie dazu?", min: 8, info: STERNE },
          {
            art: "training",
            was: "mengen",
            titel: "Elemente suchen",
            min: 8,
            info: "Tippe alle an, die dazugehören. Keine zu viel und keine zu wenig!",
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "In beiden Mengen",
            min: 5,
            zusatz: "Für Schnelle",
            info: "Manche Zahlen gehören zu zwei Mengen gleichzeitig.",
            wer: "deka",
            sagt: "Heute stehen zwei Boote am Steg. Mit Boot A fahren die Zahlen <b>{3; 6; 9; 12; …}</b>, mit Boot B die Zahlen <b>{4; 8; 12; 16; …}</b>. Manche dürfen sich ihr Boot aussuchen!",
            kette: [
              {
                f: "Welche ist die kleinste Zahl, die mit beiden Booten fahren darf?",
                a: 12,
                h: "Sag die Dreierreihe auf. Welche Zahl kommt auch in der Viererreihe vor?",
                l: "12 = 4 · 3 und 12 = 3 · 4.",
              },
              {
                f: "Und welche ist die nächste?",
                a: 24,
                h: "Sag beide Reihen weiter auf: 15, 18, 21 … und 16, 20 …",
                x: [
                  [15, "Die 15 steht nur in der Dreierreihe."],
                  [16, "Die 16 steht nur in der Viererreihe."],
                ],
                l: "24 = 8 · 3 und 24 = 6 · 4.",
              },
              {
                f: "Welche Zahlen dürfen mit beiden Booten fahren?",
                w: ["die Siebenerreihe", "die Zwölferreihe", "alle geraden Zahlen von Boot A"],
                a: 1,
                h: "12, 24 … Wie geht diese Folge weiter?",
                x: [
                  [0, "Prüf es an der 7: Mit welchem Boot fährt sie?"],
                  [2, "Prüf es an der 6: Fährt sie auch mit Boot B?"],
                ],
                l: "12, 24, 36, 48 und so weiter: Das ist die Zwölferreihe.",
              },
              {
                f: "Und die 300? Mit welchem Boot darf sie fahren?",
                w: ["mit beiden", "nur mit Boot A", "nur mit Boot B"],
                a: 0,
                h: "Denk an 3 · 100 und an 4 · 25 = 100.",
                l: "300 = 100 · 3 und 300 = 75 · 4.",
              },
            ],
            ende: [
              "deka-jubelt",
              "Was zu beiden Mengen gehört, nennt man ihre <b>Schnittmenge</b>. Auf der Insel Teilland werden wir genau solche Zahlen wieder brauchen.",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Mengen aufschreiben",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu a): Geschweifte Klammern außen, Strichpunkte dazwischen. Drei Punkte brauchst du hier nicht, denn nach sechs Zahlen ist Schluss.",
              "Zu c): Schreib die Zahlen auf und zähle sie. Fang bei 12 an.",
            ],
            text: [
              "<b>a)</b> S ist die Menge der ersten sechs Zahlen aus der Siebenerreihe. Schreibe sie mit geschweiften Klammern auf.",
              "<b>b)</b> Schreibe ab und setze ∈ oder ∉ ein:",
              '<ul class="ma-zeilen"><li>0 … ℕ</li><li>0 … ℕ<sub>0</sub></li><li>35 … S</li><li>24 … S</li><li>19 … {1; 3; 5; 7; …}</li></ul>',
              "<b>c)</b> Z ist die Menge aller geraden Zahlen, die größer als 11 und kleiner als 31 sind. Wie viele Elemente hat Z?",
            ],
            kontrolle: {
              frage: "Wie oft steht in b) das Zeichen ∈? Zähle dein Ergebnis aus c) dazu:",
              code: "13",
            },
            loesung:
              "<p><b>a)</b> S = {7; 14; 21; 28; 35; 42}</p><p><b>b)</b> 0 ∉ ℕ, 0 ∈ ℕ<sub>0</sub>, 35 ∈ S, 24 ∉ S, 19 ∈ {1; 3; 5; 7; …}. Das Zeichen ∈ steht dreimal da.</p><p><b>c)</b> Z = {12; 14; 16; 18; 20; 22; 24; 26; 28; 30}, das sind 10 Elemente.</p>",
          },
        ],
      },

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
              anfassen: ZAEHLWERK,
            },
            schritte: [
              {
                art: "warm",
                titel: "Fünf schnelle Aufgaben",
                min: 5,
                info: LOS,
                aus: [
                  ["zehner"],
                  ["zehner"],
                  ["folgen", 0],
                  ["element", 0],
                  ["mitte", 0],
                  ["vergleichen", 0],
                ],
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
                  ["nachbarn", 1],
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
                aus: [
                  ["runden", 0],
                  ["runden", 0],
                  ["runden", 1],
                  ["folgen", 0],
                  ["element", 1],
                  ["stellen", 0],
                ],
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
                was: "rund-rueckwaerts",
                titel: "Rückwärts denken",
                min: 12,
                info: "Das gerundete Ergebnis ist schon da. Welche Zahl kann es gewesen sein?",
              },
              {
                art: "training",
                was: "saeulen",
                titel: "Säulendiagramm",
                min: 11,
                info: "Eine Säule für 4447 Kraniche kann niemand ganz genau zeichnen. Darum wird vorher gerundet.",
              },
              {
                art: "training",
                was: "rund-sinn",
                titel: "Runden oder nicht?",
                min: 8,
                info: "Nicht jede Zahl darf man runden.",
              },
              {
                art: "training",
                was: "rund-pruefen",
                titel: "Fehler finden",
                min: 6,
                zusatz: "Für Schnelle",
                info: "Ham Ster hat gerundet. Prüf lieber nach!",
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

      {
        titel: "1.7 Schätzen",
        ohne: true,
        bild: B + "nat-7.svg",
        start:
          "Am Abend fliegen die Vögel zu ihren Schlafplätzen, ein ganzer Schwarm auf einmal. Fünf Sekunden, dann ist er weg. „Wie viele waren das?“, fragt Alba. Ham Ster sagt tausend. Deka sagt fünfzig. Und du?",
        material: "Papier und Stift",
        lehrer: { buch: "S. 31, Nr. 1 und 2", heft: "S. 6 und 10" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [["runden", 0], ["runden", 0], ["runden", 1], ["mal"], ["mal"], ["zehner"]],
          },
          {
            art: "entdecken",
            was: "schwarm",
            titel: "Fünf Sekunden Schwarm",
            min: 12,
            info: "Schau genau hin. Der Schwarm kommt nur einmal vorbei.",
          },
          { art: "training", was: "raster", titel: "Mit dem Zählgitter", min: 14, info: STERNE },
          {
            art: "training",
            was: "ueberlegen",
            titel: "Kann das sein?",
            min: 12,
            info: "Hier hilft kein Gitter. Hier hilft nur nachdenken.",
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Wie viele Wörter hat ein Buch?",
            min: 5,
            zusatz: "Für Schnelle",
            info: "Niemand zählt das nach. Ausrechnen kannst du es trotzdem, jedenfalls ungefähr.",
            wer: "alba",
            sagt: "Mein Lieblingsbuch hat <b>300 Seiten</b>. Auf jeder stehen ungefähr 30 Zeilen, und in jeder Zeile ungefähr 10 Wörter.",
            kette: [
              {
                f: "Wie viele Wörter stehen ungefähr auf einer Seite?",
                a: 300,
                h: "30 Zeilen mit je 10 Wörtern: Was musst du rechnen?",
                x: [[40, "Nicht dazuzählen: In jeder der 30 Zeilen stehen 10 Wörter."]],
                l: "30 · 10 = 300",
              },
              {
                f: "Und wie viele im ganzen Buch?",
                a: 90000,
                h: "300 Seiten mit je 300 Wörtern: Rechne 3 · 3 und häng die Nullen an.",
                x: [
                  [9000, "Da fehlt eine Null. In 300 · 300 stecken vier Nullen."],
                  [900, "300 · 3 ist 900. Es sind aber 300 Seiten."],
                ],
                l: "300 · 300 = 90 000",
              },
              {
                sagt: ["deka", "Ich lese in einer Minute ungefähr 150 Wörter."],
                f: "Wie viele Stunden braucht Deka für das Buch?",
                a: 10,
                h: "Für eine Seite mit 300 Wörtern braucht sie 2 Minuten. Wie viele Minuten sind das bei 300 Seiten? Und wie viele Stunden?",
                x: [[600, "600 Minuten stimmt. Gefragt ist aber nach Stunden."]],
                l: "Eine Seite dauert 2 Minuten, 300 Seiten dauern 600 Minuten. Das sind 10 Stunden.",
              },
            ],
            ende: [
              "alba-jubelt",
              "So hat auch der Physiker <b>Enrico Fermi</b> gern gerechnet: erst ein kleines Stück schätzen, dann malnehmen. Probier es aus: Wie viele Wörter stehen in deinem eigenen Lieblingsbuch?",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Schätzen in der Küche",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu a): Falte das Blatt zuerst in vier Spalten und dann in drei Reihen.",
              "Zu b): Eine der fünf Zahlen passt nicht zu den anderen. Welche Zahl kommt zweimal vor?",
            ],
            text: [
              "<b>a)</b> Falte ein Blatt Papier so, dass 12 gleich große Felder entstehen, und streu eine kleine Handvoll Reis darauf. Zähle ein mittleres Feld. Wie viele Körner sind es ungefähr zusammen? Den Reis könnt ihr danach noch kochen.",
              "<b>b)</b> Auf einem Foto vom Hafenfest liegt ein Gitter mit 20 Feldern. In fünf davon hat Deka die Leute gezählt: 15, 16, 3, 14 und 15. Mit welcher Zahl rechnest du weiter? Wie viele Leute sind ungefähr auf dem Foto?",
              "<b>c)</b> Alle wollen mit Bussen heimfahren. In einen passen 50 Leute. Wie viele Busse braucht man?",
            ],
            kontrolle: { frage: "Zähle deine Ergebnisse aus b) und c) zusammen:", code: "306" },
            loesung:
              "<p><b>a)</b> Körner in einem mittleren Feld mal 12</p><p><b>b)</b> Die 3 passt nicht zu den anderen. Ein mittleres Feld hat 15 Leute: 15 · 20 = 300</p><p><b>c)</b> 300 : 50 = 6 Busse</p>",
          },
        ],
      },

      {
        titel: "1.8 Ankerplatz",
        ohne: true,
        bild: B + "nat-8.svg",
        start:
          "Die „Plusminus“ liegt vor Anker, und am Horizont wartet schon die nächste Insel. Bevor es weitergeht, prüft Alba alles durch: Motor, Anker, Rettungswesten. Und die Köpfe! Was sitzt schon, und was übst du lieber noch einmal?",
        material: "Papier und Stift",
        lehrer: { buch: "S. 32 und 33", heft: "S. 6 bis 10" },
        schritte: [
          {
            art: "test",
            titel: "Bist du startklar?",
            min: 15,
            info: "Zehn Aufgaben, jede nur einmal. Danach weißt du, was schon sitzt und was du noch üben kannst.",
            themen: [
              ["Vorgänger und Nachfolger", "nachbarn", 1],
              ["Zahlenstrahl", "strahl-lesen", 1],
              ["Vergleichen und ordnen", "vergleichen", 1],
              ["Zahlenfolgen", "folgen", 0],
              ["Zahlenmengen", "element", 1],
              ["Stellenwerte", "stellen", 1],
              ["Zahlen in Worten", "worte", 1],
              ["Runden", "runden", 1],
              ["Rückwärts runden", "rund-rueckwaerts", 0],
              ["Schätzen", "raster", 0],
            ],
          },
          {
            art: "zirkel",
            titel: "Übungszirkel",
            min: 25,
            info: "Fang mit dem an, was im Test noch nicht geklappt hat. Jede geschaffte Stufe bringt einen Stern.",
            gruppen: [
              [
                "Zahlen ordnen",
                ["nachbarn", "dazwischen", "strahl-lesen", "strahl-setzen", "vergleichen", "mitte"],
              ],
              [
                "Runden und Schätzen",
                [
                  "runden",
                  "rund-pruefen",
                  "rund-rueckwaerts",
                  "rund-sinn",
                  "saeulen",
                  "raster",
                  "ueberlegen",
                ],
              ],
              ["Folgen und Mengen", ["folgen", "figuren", "element", "mengen"]],
              ["Große Zahlen", ["stellen", "worte", "veraendern", "raetsel"]],
            ],
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Die Kiste mit den vier Schlössern",
            min: 8,
            zusatz: "Für Schnelle",
            info: "Jede Zahl, die du findest, brauchst du gleich für das nächste Schloss.",
            wer: "ham",
            sagt: "Im Hafenbecken lag eine alte Kiste mit <b>vier Schlössern</b>! An jedem hängt ein Zettel. Hilfst du mir beim Öffnen?",
            kette: [
              {
                f: "1. Schloss: die größte Zahl, die auf Tausender gerundet 8000 ergibt",
                a: 8499,
                h: "Ab welcher Zahl wird auf 9000 aufgerundet? Gesucht ist ihr Vorgänger.",
                x: [[8500, "8500 wird schon aufgerundet, auf 9000."]],
                l: "8499 wird noch abgerundet, 8500 nicht mehr.",
              },
              {
                f: "2. Schloss: Nimm den Nachfolger von 8499. Wie viel fehlt ihm bis 10 000?",
                a: 1500,
                h: "Der Nachfolger von 8499 ist 8500. Ergänze zuerst bis 9000.",
                x: [[1501, "So viel fehlt der 8499. Nimm zuerst ihren Nachfolger."]],
                l: "10 000 − 8500 = 1500",
              },
              {
                f: "3. Schloss: die erste Zahl in der Folge 3, 6, 12, 24 …, die größer als 1500 ist",
                a: 1536,
                h: "Hier wird immer verdoppelt: 48, 96, 192 … Mach weiter, bis du über 1500 bist.",
                x: [[768, "768 ist noch zu klein. Verdopple noch einmal."]],
                l: "48, 96, 192, 384, 768, 1536",
              },
              {
                f: "4. Schloss: Bilde aus den Ziffern von 1536 die größte und die kleinste vierstellige Zahl. Wie groß ist der Unterschied?",
                a: 5175,
                h: "Die größte Zahl fängt mit der 6 an, die kleinste mit der 1. Dann ziehst du ab.",
                l: "6531 − 1356 = 5175",
              },
            ],
            ende: [
              "ham-jubelt",
              "Sie ist offen! Da ist ja mein Kochlöffel, den suche ich seit Wochen. Und ein Zettel: <b>1 0 1 1 0</b>. Lauter Einsen und Nullen? Das muss eine Nachricht von der nächsten Insel sein!",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Die Probe ohne Tablet",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu jeder Aufgabe gehört ein Eintrag in deinem Hefter. Such ihn heraus, bevor du anfängst.",
              "Zu e): Unterstreiche zuerst die Stelle, auf die du rundest. Dann schau nur auf die Ziffer rechts daneben.",
            ],
            text: [
              "<b>a)</b> Schreibe Vorgänger und Nachfolger von 60 000 auf.",
              "<b>b)</b> Ordne mit dem Zeichen &lt;: 7070, 70 700, 7700, 7007.",
              "<b>c)</b> Schreibe die nächsten zwei Zahlen auf: 8, 15, 22, 29 …",
              "<b>d)</b> ∈ oder ∉? Setze ein: 0 … ℕ und 24 … {3; 6; 9; 12; …}",
              "<b>e)</b> Runde 36 482 auf Tausender und auf Hunderter.",
              "<b>f)</b> Welche Zahl liegt genau in der Mitte zwischen 300 und 900?",
            ],
            kontrolle: { frage: "Zähle die letzte Zahl aus c) und deine Zahl aus f) zusammen:", code: "643" },
            loesung:
              "<p><b>a)</b> 59 999 und 60 001 <b>b)</b> 7007 &lt; 7070 &lt; 7700 &lt; 70 700</p><p><b>c)</b> 36 und 43 <b>d)</b> 0 ∉ ℕ und 24 ∈ {3; 6; 9; 12; …}</p><p><b>e)</b> 36 000 und 36 500 <b>f)</b> 600</p>",
          },
        ],
      },

      /* ================= 2 Röm: andere Zahlensysteme ================= */
      {
        titel: "2.1 Dualsystem",
        ohne: true,
        bild: B + "nat-9.svg",
        stunden: [
          {
            titel: "An und aus",
            start:
              "Nebel über der Insel Röm. Vom Leuchtturm sind nur fünf Lampen zu sehen, manche an, manche aus. „1 0 1 1 0“, murmelt Ham Ster. Das stand doch auf dem Zettel aus der Kiste! „Das ist kein Geflacker“, sagt Deka, „das ist eine Zahl.“",
            material: "Papier und Stift",
            lehrer: { buch: "S. 27, Nr. 1, 2a und 3", heft: "S. 11, Nr. 1" },
            schritte: [
              {
                art: "warm",
                titel: "Fünf schnelle Aufgaben",
                min: 5,
                info: LOS,
                aus: [["doppelt"], ["doppelt"], ["folgen", 1], ["stellen", 0], ["runden", 1], ["worte", 0]],
              },
              {
                art: "entdecken",
                was: "lampen",
                titel: "Der Leuchtturm von Röm",
                min: 13,
                info: "Tippe auf die Lampen und beobachte, was passiert.",
              },
              {
                art: "heftseite",
                titel: "Für deinen Hefter",
                min: 10,
                info: HEFTER,
                ueber: "Das Dualsystem",
                zeilen: [
                  {
                    kasten: [
                      "Das {b:Dualsystem} kommt mit zwei Ziffern aus: [[0 und 1|1 und 2]].",
                      "Seine {g:Stufenzahlen} sind 1, 2, 4, 8, 16, 32 … Jede ist [[doppelt|zehnmal]] so groß wie die rechts daneben.",
                    ],
                  },
                  { bild: tafel2("10011") },
                  {
                    bsp: [
                      `${zwei("10011")} = 1 · 16 + 0 · 8 + 0 · 4 + 1 · 2 + 1 · 1 = [[19|25]]`,
                      "Die kleine 2 bedeutet: Das ist eine {p:Dualzahl}.",
                      "Lies: eins, null, null, eins, eins.",
                    ],
                  },
                ],
              },
              { art: "training", was: "dual-lesen", titel: "Dualzahlen lesen", min: 14, info: STERNE },
              {
                art: "entdecken",
                was: "kette",
                titel: "Die letzte Ziffer",
                min: 6,
                zusatz: "Für Schnelle",
                info: "Manchmal reicht ein Blick ganz nach rechts.",
                wer: "deka",
                sagt: "Ob eine Dualzahl gerade ist, sehe ich, ohne zu rechnen. Ich schaue nur auf <b>eine einzige Ziffer</b>.",
                kette: [
                  {
                    f: "Eine einzige Stufenzahl im Dualsystem ist ungerade. Welche?",
                    a: 1,
                    h: "1, 2, 4, 8, 16: Welche davon kannst du nicht halbieren?",
                    l: "Nur die 1 ist ungerade, alle anderen entstehen durch Verdoppeln.",
                  },
                  {
                    f: `Ist ${zwei("101110")} gerade oder ungerade?`,
                    w: ["gerade", "ungerade"],
                    a: 0,
                    h: "Steht an der Stelle für die 1 eine 0 oder eine 1?",
                    l: "Ganz rechts steht eine 0. Die 1 ist also nicht dabei.",
                  },
                  {
                    sagt: [
                      "ham",
                      `Ich hänge an ${zwei("101")} hinten eine 0 an. Wird sie dann zehnmal so groß?`,
                    ],
                    f: `Die ${zwei("101")} ist 5. Welche Zahl ist ${zwei("1010")}?`,
                    a: 10,
                    h: "Jetzt stehen die Einsen an den Stellen 8 und 2.",
                    x: [
                      [
                        50,
                        "So wäre es im Zehnersystem. Zähle hier zusammen, was die beiden Einsen wert sind.",
                      ],
                    ],
                    l: "8 + 2 = 10",
                  },
                  {
                    f: "Was macht eine 0 am Ende also mit einer Dualzahl?",
                    w: ["Sie verdoppelt sie.", "Sie macht sie zehnmal so groß.", "Sie ändert nichts."],
                    a: 0,
                    h: `Aus der 5 wurde eine 10. Probier es auch mit ${zwei("11")} und ${zwei("110")}.`,
                    l: "Alle Einsen rutschen eine Stelle nach links. Dort sind sie doppelt so viel wert.",
                  },
                ],
                ende: [
                  "deka-jubelt",
                  "Im Zehnersystem macht eine 0 am Ende alles <b>zehnmal</b> so groß, im Dualsystem <b>doppelt</b> so groß. Beide Systeme funktionieren nach demselben Plan!",
                ],
              },
              {
                art: "blatt",
                wort: "Bastle und rechne",
                titel: "Fünf Karten voller Punkte",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Zu a): Fang mit der größten Karte an, die in dein Alter passt. Überlege dann, wie viele Punkte noch fehlen.",
                  "Zu b): Bei jeder 1 zeigt die Karte ihre Punkte, bei jeder 0 liegt sie umgedreht da.",
                ],
                text: [
                  "Schneide fünf Kärtchen aus und male 16, 8, 4, 2 und 1 Punkte darauf, immer nur auf eine Seite. Leg sie nebeneinander, die 16 ganz links.",
                  "<b>a)</b> Dreh Karten um, bis du so viele Punkte siehst, wie du Jahre alt bist. Schreibe dein Alter als Dualzahl auf.",
                  `<b>b)</b> Leg diese Dualzahlen. Wie viele Punkte siehst du? ${zwei("1101")}, ${zwei("10101")}, ${zwei("11110")}`,
                  "<b>c)</b> Leg der Reihe nach 1, 2, 3, 4, 5 und 6. Welche Karte musst du jedes Mal umdrehen?",
                  "<b>d)</b> Wie viele Punkte hätte die nächste Karte ganz links?",
                ],
                kontrolle: { frage: "Zähle deine drei Ergebnisse aus b) zusammen:", code: "64" },
                loesung: `<p><b>a)</b> Zum Beispiel 10 = 8 + 2, also ${zwei("1010")}</p><p><b>b)</b> 13, 21 und 30</p><p><b>c)</b> Die Karte mit einem Punkt. <b>d)</b> 32 Punkte</p>`,
              },
            ],
          },
          {
            titel: "Umrechnen",
            start:
              "45 Kekse hat Ham Ster gebacken, und er hat sechs Dosen: für 32, 16, 8, 4, 2 und 1 Keks. „Entweder ganz voll oder ganz leer“, brummt er. „Halb volle Dosen klappern.“ Ob das aufgeht?",
            material: "Papier und Stift",
            lehrer: { buch: "S. 27, Nr. 2b und 4", heft: "S. 11, Nr. 2 und 3" },
            schritte: [
              {
                art: "warm",
                titel: "Fünf schnelle Aufgaben",
                min: 5,
                info: LOS,
                aus: [
                  ["dual-lesen", 0],
                  ["dual-lesen", 0],
                  ["dual-lesen", 1],
                  ["doppelt"],
                  ["minus"],
                  ["plus"],
                ],
              },
              {
                art: "entdecken",
                was: "dosen",
                titel: "Ham Sters Keksdosen",
                min: 11,
                info: "Such dir aus, mit welcher Dose du anfängst. Geht es auf?",
              },
              {
                art: "training",
                was: "dual-schreiben",
                titel: "Dualzahlen schreiben",
                min: 14,
                info: STERNE,
              },
              {
                art: "training",
                was: "dual-vergleich",
                titel: "Dualzahlen vergleichen",
                min: 12,
                info: "Oft siehst du es schon an der Länge oder an der letzten Ziffer.",
              },
              {
                art: "entdecken",
                was: "kette",
                titel: "So zählt ein Computer",
                min: 7,
                zusatz: "Für Schnelle",
                info: "Und warum kommt dort so oft die Zahl 256 vor?",
                wer: "deka",
                sagt: "Stell dir mein Zählwerk vor, aber auf jedem Rad stehen nur <b>0</b> und <b>1</b>. So zählt ein Computer.",
                kette: [
                  {
                    f: `${zwei("1")}, ${zwei("10")}, ${zwei("11")} … Was kommt danach?`,
                    art: "tasten",
                    tasten: ["0", "1"],
                    a: "100",
                    h: "Steht ein Rad auf 1, springt es auf 0, und das Rad links daneben geht weiter.",
                    x: [["12", "Die Ziffer 2 gibt es hier nicht."]],
                    l: `Beide Räder springen auf 0, und ein drittes kommt dazu: ${zwei("100")} = 4.`,
                  },
                  {
                    f: "Ein Rad zeigt 2 verschiedene Zahlen, zwei Räder zeigen 4. Wie viele sind es bei fünf Rädern?",
                    a: 32,
                    h: "Mit jedem Rad mehr verdoppelt sich die Anzahl: 2, 4, 8 …",
                    x: [
                      [31, "31 ist die größte Zahl. Die 0 zählt aber auch mit."],
                      [10, "Nicht 5 · 2: Mit jedem Rad mehr verdoppelt sich die Anzahl."],
                    ],
                    l: "2, 4, 8, 16, 32",
                  },
                  {
                    f: "Acht Stellen nebeneinander heißen beim Computer ein <b>Byte</b>. Wie viele verschiedene Zahlen passen hinein?",
                    a: 256,
                    h: "Bei fünf Stellen sind es 32. Verdopple noch dreimal.",
                    x: [
                      [255, "255 ist die größte Zahl. Mit der 0 sind es eine mehr."],
                      [16, "Nicht 8 · 2: Mit jeder Stelle mehr verdoppelt sich die Anzahl."],
                    ],
                    l: "32, 64, 128, 256",
                  },
                ],
                ende: [
                  "ham-jubelt",
                  "In ein Byte passt zum Beispiel ein Buchstabe. Oder wie stark ein Punkt auf dem Bildschirm rot leuchtet: von <b>0 bis 255</b>.",
                ],
              },
              {
                art: "blatt",
                wort: "Rechne auf Papier",
                titel: "Lauter Nullen und Einsen",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Zu a): Welche ist die größte Stufenzahl, die hineinpasst? Dort steht die erste 1. Mach mit dem Rest weiter.",
                  "Zu b): Leg die Zahlen mit deinen Punktekarten, dann vergisst du keine.",
                ],
                text: [
                  "<b>a)</b> Schreibe als Dualzahl: 14, 27 und 40.",
                  `<b>b)</b> Schreibe alle Dualzahlen von ${zwei("1")} bis ${zwei("1000")} der Reihe nach auf.`,
                  `<b>c)</b> Ordne mit dem Zeichen &lt;: ${zwei("10010")}, 17, ${zwei("10000")}, 19`,
                  `<b>d)</b> Ist ${zwei("1100101")} gerade oder ungerade? Woran erkennst du das?`,
                ],
                kontrolle: {
                  frage:
                    "Wie viele Einsen stehen in deinen drei Dualzahlen aus a)? Zähle dazu, wie viele Zahlen du in b) aufgeschrieben hast:",
                  code: "17",
                },
                loesung: `<p><b>a)</b> ${zwei("1110")}, ${zwei("11011")} und ${zwei("101000")}, zusammen 9 Einsen</p><p><b>b)</b> 1, 10, 11, 100, 101, 110, 111, 1000: Das sind 8 Zahlen.</p><p><b>c)</b> ${zwei("10000")} &lt; 17 &lt; ${zwei("10010")} &lt; 19</p><p><b>d)</b> ungerade, denn ganz rechts steht eine 1</p>`,
              },
            ],
          },
        ],
      },

      {
        titel: "2.2 Römische Zahlen",
        ohne: true,
        bild: B + "nat-10.svg",
        start:
          "In den Stein über dem alten Hafentor ist etwas eingemeißelt: MDCCLXIV. „Lauter Buchstaben“, sagt Ham Ster, „das kann ja kein Mensch aussprechen!“ Gleich daneben hängt eine Uhr. Kannst du mit ihr die Inschrift entziffern?",
        material: "Papier und Stift, für Schnelle 15 Zahnstocher",
        lehrer: { buch: "S. 28", heft: "S. 12" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [["dual-lesen", 0], ["dual-schreiben", 0], ["stellen", 1], ["zehner"], ["plus"], ["minus"]],
          },
          {
            art: "entdecken",
            was: "hafentor",
            titel: "Die Inschrift am Hafentor",
            min: 11,
            info: "Die Uhr verrät dir fast alles, was du brauchst.",
          },
          {
            art: "kino",
            titel: "Der Kiwi in Rom",
            min: 5,
            info: FILM,
            film: V.roemisch,
            fragen: [
              ["Welche Jahreszahl hat der Kiwi in Rom gesehen?", ["2106", "*1906"]],
              ["Wie viele gleiche Grundzahlen dürfen höchstens nebeneinanderstehen?", ["*drei", "vier"]],
              ["Wie schreibt man 40?", [`*${R("XL")}`, R("XXXX")]],
            ],
          },
          {
            art: "heftseite",
            titel: "Für deinen Hefter",
            min: 10,
            info: HEFTER,
            ueber: "Römische Zahlen",
            zeilen: [
              { bild: ZEICHEN },
              {
                kasten: [
                  "{b:Grundzahlen:} I, X, C, M. Höchstens [[drei|vier]] gleiche nebeneinander.",
                  "{g:Zwischenzahlen:} V, L, D. Jede kommt nur [[einmal|dreimal]] vor.",
                  "Kleineres Zeichen rechts: [[dazuzählen|abziehen]], links: [[abziehen|dazuzählen]].",
                  "Abgezogen wird nur in IV, IX, XL, XC, CD und CM.",
                ],
              },
              {
                bsp: ["XXVIII = 10 + 10 + 5 + 3 = [[28|32]]", "MCMXLIX = 1000 + 900 + 40 + 9 = 1949"],
              },
            ],
          },
          {
            art: "training",
            was: "roem-lesen",
            titel: "Römische Zahlen lesen",
            min: 7,
            info: "Such zuerst die Paare, bei denen abgezogen wird. Der Rest ist leicht.",
          },
          {
            art: "training",
            was: "roem-schreiben",
            titel: "Römische Zahlen schreiben",
            min: 7,
            info: "Zerlege die Zahl in Tausender, Hunderter, Zehner und Einer. Dann schreibst du Stück für Stück.",
          },
          {
            art: "training",
            was: "roem-pruefen",
            titel: "Richtig geschrieben?",
            min: 8,
            zusatz: "Für Schnelle",
            info: "Hier sind Fehler versteckt. Findest du sie, und kennst du auch die Regel dazu?",
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Ein Hölzchen umlegen",
            min: 8,
            zusatz: "Für Schnelle",
            info: "Leg jede Rechnung mit Zahnstochern nach. Dann knobelt es sich viel leichter.",
            wer: "ham",
            sagt: "Diese Rechnungen sind alle falsch! Aber wenn du <b>genau ein Hölzchen</b> woanders hinlegst, stimmen sie.",
            kette: [
              {
                b: hoelzer("IV + III = IX"),
                f: "Welche Rechnung liegt danach da?",
                w: [R("VI + III = IX"), R("IV + V = IX"), R("IV + III = VII")],
                a: 0,
                h: `4 + 3 ist nicht 9. Was passiert, wenn das ${R("I")} auf die andere Seite vom ${R("V")} rutscht?`,
                x: [
                  [1, "Die stimmt zwar, aber dafür musst du mehr als ein Hölzchen bewegen."],
                  [2, "Die stimmt zwar, aber dafür musst du mehr als ein Hölzchen bewegen."],
                ],
                l: `Das ${R("I")} wandert von links nach rechts: Aus 4 wird 6, und 6 + 3 = 9.`,
              },
              {
                b: hoelzer("V + II = IV"),
                f: "Welche Rechnung liegt danach da?",
                w: [R("V − II = III"), R("VI − II = IV"), R("V + I = VI")],
                a: 1,
                h: "Das Pluszeichen besteht auch aus zwei Hölzchen. Was wird daraus, wenn eines fehlt?",
                x: [
                  [0, "Die stimmt zwar, aber dafür musst du mehr als ein Hölzchen bewegen."],
                  [2, "Die stimmt zwar, aber dafür musst du mehr als ein Hölzchen bewegen."],
                ],
                l: `Das senkrechte Hölzchen vom Plus kommt hinter das ${R("V")}: 6 − 2 = 4.`,
              },
              {
                b: hoelzer("XI + I = X"),
                f: "Hier gibt es sogar zwei Lösungen. Tippe beide an.",
                art: "mehrfach",
                w: [R("IX + I = X"), R("X + II = XII"), R("X + I = XI"), R("XI − I = X")],
                a: [0, 2],
                h: `Nimm das ${R("I")} aus ${R("XI")} weg. Wo kannst du es wieder hinlegen? Es gibt zwei gute Plätze.`,
                x: [
                  [
                    W => W.includes(3),
                    `Für ${R("XI − I = X")} musst du ein Hölzchen wegwerfen. Es soll aber liegen bleiben, nur woanders.`,
                  ],
                  [W => W.length == 1, "Eine hast du. Such noch die zweite."],
                ],
                l: `Das ${R("I")} aus ${R("XI")} kommt vor das ${R("X")} oder auf die andere Seite zum Ergebnis.`,
              },
            ],
            ende: [
              "ham-jubelt",
              "So etwas geht nur mit römischen Zahlen! Erfinde selbst ein Rätsel und leg es jemandem aus deiner Familie hin.",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Auf Spurensuche",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu a): Steht irgendwo ein kleineres Zeichen links von einem größeren? Dort wird abgezogen.",
              "Zu b): 45 ist 40 + 5, und 93 ist 90 + 3.",
            ],
            text: [
              `<b>a)</b> Übertrage ins Zehnersystem: ${R("XXIX")}, ${R("LXXIV")}, ${R("CCXL")} und ${R("MDCCC")}.`,
              "<b>b)</b> Schreibe mit römischen Zeichen: 18, 45, 93 und 600.",
              `<b>c)</b> Ham Ster schreibt die 99 so: ${R("IC")}. Wie ist es richtig, und was hat er übersehen?`,
              "<b>d)</b> Such zu Hause oder auf dem Schulweg eine römische Zahl, zum Beispiel an einer Uhr, an einer Kirche oder in einem Buch. Schreib auf, wo sie steht und welche Zahl es ist.",
            ],
            kontrolle: { frage: "Zähle deine vier Ergebnisse aus a) zusammen:", code: "2143" },
            loesung: `<p><b>a)</b> 29, 74, 240 und 1800</p><p><b>b)</b> ${R("XVIII")}, ${R("XLV")}, ${R("XCIII")} und ${R("DC")}</p><p><b>c)</b> ${R("XCIX")}, also 90 + 9. Ein ${R("I")} darf man nur von ${R("V")} und ${R("X")} abziehen.</p>`,
          },
        ],
      },

      {
        titel: "2.3 Ankerplatz: Systeme im Vergleich",
        ohne: true,
        bild: B + "nat-11.svg",
        start:
          "Auf dem Markt von Röm stehen drei Händler und rechnen dieselbe Bestellung aus. Der eine schreibt römisch, der andere nur mit 0 und 1, die dritte so wie du. Wer hat es am leichtesten? Und warum rechnet heute eigentlich niemand mehr römisch?",
        material: "Papier und Stift",
        lehrer: { buch: "S. 27, Nr. 4, und S. 28, Nr. 6", heft: "S. 11 und 12" },
        schritte: [
          {
            art: "entdecken",
            was: "haendler",
            titel: "Dreimal dieselbe Rechnung",
            min: 11,
            info: "Rechne zuerst so, wie du es kennst. Dann schau den anderen über die Schulter.",
          },
          {
            art: "ordnen",
            titel: "Was passt zu welchem System?",
            min: 4,
            info: "Jeder Satz ist ein Vorteil oder ein Nachteil. Von welchem System ist die Rede?",
            gruppen: ["Zehner", "Dual", "Römisch"],
            dinge: [
              ["Zwei Ziffern reichen, das ist ideal für Computer.", 1],
              ["Es gibt kein Zeichen für die Null.", 2],
              ["Auch große Zahlen bleiben kurz und leicht zu lesen.", 0],
              ["Schon kleine Zahlen werden sehr lang.", 1],
              ["Schriftlich untereinander rechnen klappt nicht.", 2],
              ["Man muss zehn verschiedene Ziffern lernen.", 0],
            ],
            hilfe: [
              "Schreib die 105 in allen drei Systemen auf: 105, 1101001 und CV. Was fällt dir auf?",
              "Die Null braucht man für leere Stellen. Welches System hat gar keine Stellen?",
            ],
          },
          {
            art: "training",
            was: "systeme",
            titel: "Drei Schreibweisen",
            min: 8,
            info: "Mit dem Zehnersystem als Zwischenstation kommst du überallhin.",
          },
          {
            art: "test",
            titel: "Bist du startklar?",
            min: 9,
            info: "Acht Aufgaben, jede nur einmal. Danach weißt du, was schon sitzt und was du noch üben kannst.",
            themen: [
              ["Dualzahlen lesen", "dual-lesen", 1],
              ["Dualzahlen schreiben", "dual-schreiben", 1],
              ["Dualzahlen vergleichen", "dual-vergleich", 1],
              ["Dual für Profis", "dual-vergleich", 2],
              ["Römische Zahlen lesen", "roem-lesen", 1],
              ["Römische Zahlen schreiben", "roem-schreiben", 1],
              ["Richtig geschrieben?", "roem-pruefen", 1],
              ["Drei Schreibweisen", "systeme", 1],
            ],
          },
          {
            art: "zirkel",
            titel: "Übungszirkel",
            min: 12,
            info: "Fang mit dem an, was im Test noch nicht geklappt hat. Jede geschaffte Stufe bringt einen Stern.",
            gruppen: [
              ["Dualsystem", ["dual-lesen", "dual-schreiben", "dual-vergleich"]],
              ["Römische Zahlen", ["roem-lesen", "roem-schreiben", "roem-pruefen"]],
              ["Im Vergleich", ["systeme"]],
            ],
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "So zählt ein Seestern",
            min: 8,
            zusatz: "Für Schnelle",
            info: "Zehn Ziffern, zwei Ziffern: Geht es auch mit fünf?",
            wer: "deka",
            sagt: "Ich bündle immer zehn, weil ich zehn Beine habe. Ein Seestern hat nur <b>fünf Arme</b>. Also bündelt er immer fünf.",
            kette: [
              {
                f: "Seine Stufenzahlen sind 1, 5, 25 … Welche kommt danach?",
                a: 125,
                h: "Jede Stufenzahl ist fünfmal so groß wie die davor.",
                x: [
                  [50, "Nicht verdoppeln: Er bündelt immer fünf."],
                  [30, "Nicht 5 dazuzählen, sondern mal 5 nehmen."],
                ],
                l: "25 · 5 = 125",
              },
              {
                f: "Er schreibt <b>32<sub>5</sub></b>, das sind 3 Fünfer und 2 Einer. Welche Zahl ist das?",
                a: 17,
                h: "3 Fünfer sind 15.",
                x: [[32, "Das wären 3 Zehner. Der Seestern hat aber Fünfer."]],
                l: "3 · 5 + 2 = 17",
              },
              {
                f: "Und wie schreibt er die 13?",
                art: "tasten",
                tasten: ["0", "1", "2", "3", "4"],
                a: "23",
                h: "Wie viele ganze Fünfer stecken in der 13, und wie viele Einer bleiben übrig?",
                x: [["13", "So schreibst du sie. Bündle jetzt immer fünf."]],
                l: "13 = 2 · 5 + 3, also 23<sub>5</sub>.",
              },
              {
                f: "Wie viele verschiedene Ziffern braucht ein Seestern?",
                a: 5,
                h: "Sobald fünf beisammen sind, wird gebündelt. Welche ist dann seine größte Ziffer?",
                x: [[4, "4 ist seine größte Ziffer. Die 0 kommt noch dazu."]],
                l: "0, 1, 2, 3 und 4",
              },
            ],
            ende: [
              "deka-jubelt",
              "Zehn, zwei oder fünf: Bündeln kann man <b>mit jeder Zahl ab 2</b>. Ihr Menschen nehmt die Zehn, weil ihr zehn Finger habt.",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Dreimal geschrieben",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu a): Trag in jede Zeile zuerst die Zahl im Zehnersystem ein.",
              "Zu b): Übertrage beide Zahlen ins Zehnersystem und rechne dort.",
            ],
            text: [
              "<b>a)</b> Zeichne die Tabelle ab und fülle sie aus.",
              `<table class="ma-tabelle"><thead><tr><th scope="col">Zehnersystem</th><th scope="col">Dualsystem</th><th scope="col">römisch</th></tr></thead><tbody><tr><td>26</td><td></td><td></td></tr><tr><td></td><td>${zwei("1111")}</td><td></td></tr><tr><td></td><td></td><td>${R("XLI")}</td></tr></tbody></table>`,
              `<b>b)</b> Rechne ${R("XXXVI")} + ${R("XIX")} und schreibe das Ergebnis in allen drei Systemen auf.`,
              "<b>c)</b> Schreibe einen Vorteil und einen Nachteil der römischen Zahlen auf.",
            ],
            kontrolle: {
              frage: "Zähle die drei Zahlen aus a) und dein Ergebnis aus b) im Zehnersystem zusammen:",
              code: "137",
            },
            loesung: `<p><b>a)</b> 26 = ${zwei("11010")} = ${R("XXVI")}, 15 = ${zwei("1111")} = ${R("XV")}, 41 = ${zwei("101001")} = ${R("XLI")}</p><p><b>b)</b> 36 + 19 = 55 = ${zwei("110111")} = ${R("LV")}</p><p><b>c)</b> Zum Beispiel: Sieben Zeichen reichen, aber schriftlich rechnen geht kaum.</p>`,
          },
        ],
      },

      /* ================= 3 Summatra: addieren und subtrahieren ================= */
      {
        titel: "3.1 Summe und Differenz",
        ohne: true,
        bild: B + "nat-12.svg",
        start:
          "Auf Summatra ist jede Mauer beschriftet. Auf jedem Stein steht eine Zahl, vom Boden bis ganz nach oben. „Da hatte jemand viel Zeit“, staunt Ham Ster. „Oder einen Plan“, sagt Alba. Welcher Plan steckt dahinter?",
        material: "Papier und Stift",
        lehrer: {
          buch: "S. 37, S. 38, Nr. 2 bis 7, und S. 39, Nr. 8 bis 13",
          heft: "S. 13 und S. 15, Nr. 8",
        },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [
              ["plus"],
              ["plus"],
              ["minus"],
              ["minus"],
              ["doppelt"],
              ["roem-lesen", 0],
              ["dual-lesen", 0],
            ],
          },
          {
            art: "entdecken",
            was: "mauer",
            titel: "Die Mauer von Summatra",
            min: 12,
            info: RATE,
          },
          {
            art: "kino",
            titel: "Alles hat einen Namen",
            min: 5,
            info: "Lies zuerst die Fragen. Die Wörter für Mal und Geteilt kommen später dran, in 4.1.",
            film: V.begriffe,
            bis: 118,
            fragen: [
              ["Wie heißt das Ergebnis einer Addition?", ["Summand", "*Summenwert"]],
              [
                "Womit merkst du dir, ob Minuend oder Subtrahend vorn steht?",
                ["*M kommt im Alphabet vor S.", "Die kleinere Zahl steht vorn."],
              ],
              [
                "„Addiere zur Zahl 12 die Summe aus 20 und 38.“ Was rechnest du zuerst?",
                ["12 + 20", "*20 + 38"],
              ],
            ],
          },
          {
            art: "heftseite",
            titel: "Für deinen Hefter",
            min: 9,
            info: HEFTER,
            ueber: "Summe und Differenz",
            zeilen: [
              {
                kasten: [
                  "{b:1. Summand} + {b:2. Summand} = {g:Summenwert}. Die Rechnung heißt [[Summe|Differenz]].",
                  "{p:Minuend} − {p:Subtrahend} = {g:Differenzwert}. Die Rechnung heißt [[Differenz|Summe]].",
                  "Addieren und Subtrahieren sind {b:Umkehrungen}: Das eine macht das andere [[rückgängig|schwieriger]].",
                ],
              },
              { bild: RECHNEN.pfeile(36, 45) },
              { bsp: ["Subtrahiere von der Zahl 90 die Zahl 35: [[90 − 35|35 − 90]] = 55"] },
            ],
          },
          { art: "training", was: "fachwort", titel: "Fachbegriffe", min: 7, info: STERNE },
          {
            art: "training",
            was: "umkehr",
            titel: "Rückwärts rechnen",
            min: 7,
            info: "Nach oben plus, nach unten minus. Das hilft auch bei Aufgaben ohne Mauer.",
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Vier Steine unten",
            min: 6,
            zusatz: "Für Schnelle",
            info: "Je breiter die Mauer, desto spannender wird die Mitte.",
            wer: "ham",
            sagt: "Jetzt baue ich breiter! Unten liegen <b>vier Steine</b>: 1, 2, 3 und 4. Zeichne die Mauer auf und rechne mit.",
            kette: [
              {
                f: "Welche Zahl steht ganz oben?",
                b: RECHNEN.mauer({
                  m: RECHNEN.ganzeMauer([1, 2, 3, 4]),
                  offen: ["0,0", "1,0", "1,1", "2,0", "2,1", "2,2"],
                }),
                a: 20,
                h: "Rechne Reihe für Reihe: In der zweiten Reihe von unten stehen 3, 5 und 7.",
                x: [[10, "Das ist die Summe der vier Steine unten. Die mittleren zählen aber mehrmals."]],
                l: "Über 1, 2, 3, 4 stehen 3, 5, 7, darüber 8 und 12, und ganz oben 20.",
              },
              {
                f: "Du darfst die vier Steine vertauschen. Welche ist die größte Zahl, die oben stehen kann?",
                a: 24,
                h: "Bei drei Steinen hat der mittlere am meisten gezählt. Hier gibt es zwei Plätze in der Mitte.",
                x: [
                  [20, "Mit 1, 2, 3, 4 kommt 20 heraus. Es geht noch höher!"],
                  [22, "Das ist schon mehr. Liegen die beiden größten Steine in der Mitte?"],
                ],
                l: "Die 3 und die 4 gehören in die Mitte, zum Beispiel 1, 3, 4, 2. Dann steht oben 24.",
              },
              {
                f: "Wie oft steckt ein Stein aus der Mitte ganz oben drin?",
                a: 3,
                h: "Ein Trick: Leg unten 0, 1, 0, 0 hin. Was kommt ganz oben heraus?",
                x: [[2, "Bei drei Steinen war es zweimal. Hier ist die Mauer eine Reihe höher."]],
                l: "Aus 0, 1, 0, 0 wird 1, 1, 0, dann 2, 1 und oben 3. Er zählt also dreimal.",
              },
            ],
            ende: [
              "deka-jubelt",
              "Außen zählt jeder Stein <b>einmal</b>, in der Mitte <b>dreimal</b>. Ich habe das auch für andere Mauern aufgeschrieben. Siehst du, wie jede Zeile aus der darüber entsteht?",
            ],
            schluss: `<div class="ma-dreieck">${["1 1", "1 2 1", "1 3 3 1", "1 4 6 4 1"]
              .map(
                z =>
                  `<p>${z
                    .split(" ")
                    .map(n => `<span>${n}</span>`)
                    .join("")}</p>`,
              )
              .join("")}</div>`,
          },
          {
            art: "blatt",
            wort: "Baue auf Papier",
            titel: "Deine eigene Mauer",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu b): Such ein Dreieck, in dem du schon zwei Zahlen kennst. Fehlt unten etwas, rechnest du minus.",
              "Zu d): Fang oben mit der 50 an und zerlege sie in zwei Zahlen. Dann machst du nach unten weiter.",
            ],
            text: [
              "<b>a)</b> Zeichne eine Mauer mit 16, 27 und 35 in der untersten Reihe. Fülle sie aus.",
              "<b>b)</b> Ganz oben steht 100, darunter links 58. Ganz unten rechts steht 19. Finde die drei fehlenden Zahlen.",
              "<b>c)</b> Subtrahiere von der Zahl 402 die Zahl 187. Schreibe über jede Zahl ihren Namen.",
              "<b>d)</b> Erfinde eine Mauer, bei der ganz oben 50 steht. Wie viele verschiedene findest du?",
            ],
            kontrolle: {
              frage: "Zähle die Zahl ganz oben aus a) und die Zahl ganz unten links aus b) zusammen:",
              code: "140",
            },
            loesung:
              "<p><b>a)</b> 43 und 62, ganz oben 105</p><p><b>b)</b> rechts neben der 58 steht 42, ganz unten 35 und 23</p><p><b>c)</b> 402 − 187 = 215: Minuend 402, Subtrahend 187, Differenzwert 215</p><p><b>d)</b> zum Beispiel unten 10, 15, 10</p>",
          },
        ],
      },

      {
        titel: "3.2 Schriftlich addieren und subtrahieren",
        ohne: true,
        bild: B + "nat-13.svg",
        stunden: [
          {
            titel: "Untereinander",
            start:
              "„Alles schriftlich gerechnet!“, ruft Ham Ster und wedelt mit drei Zetteln. Alba wirft einen Blick darauf und legt den Kopf schief. Kann 62 − 48 wirklich 26 sein?",
            material: "Papier und Stift, am besten kariert",
            lehrer: { buch: "S. 40, Nr. 1 bis 4", heft: "S. 14" },
            schritte: [
              {
                art: "warm",
                titel: "Fünf schnelle Aufgaben",
                min: 5,
                info: LOS,
                aus: [["plus"], ["minus"], ["fachwort", 0], ["fachwort", 0], ["umkehr", 0], ["stellen", 0]],
              },
              {
                art: "entdecken",
                was: "entbuendeln",
                titel: "Ham Sters Rechenzettel",
                min: 13,
                info: "Finde den Fehler. Danach zeigt dir Deka im Lager, was dahintersteckt.",
              },
              {
                art: "heftseite",
                titel: "Für deinen Hefter",
                min: 10,
                info: HEFTER,
                ueber: "Schriftlich addieren und subtrahieren",
                zeilen: [
                  {
                    kasten: [
                      "{b:Einer unter Einer}, Zehner unter Zehner. Fang immer [[rechts|links]] an.",
                      "Ab 10 merkst du dir einen {g:Übertrag} für die Stelle [[links|rechts]] daneben.",
                      "Reicht es oben nicht, wird {p:entbündelt}: 1 Zehner = [[10 Einer|100 Einer]].",
                    ],
                  },
                  {
                    bild: `<div class="ma-zweigitter">${RECHNEN.schrift({ z: [1468, 357], op: "+" })}${RECHNEN.schrift({ z: [5234, 1718], op: "−" })}</div>`,
                  },
                  { bsp: ["Probe: 3516 + 1718 = [[5234|1798]]"] },
                ],
              },
              {
                art: "training",
                was: "schrift-plus",
                titel: "Schriftlich addieren",
                min: 7,
                info: "Die kleinen Kästchen sind für den Übertrag. Tippe sie an, wenn du dir etwas merken willst.",
              },
              {
                art: "training",
                was: "schrift-minus",
                titel: "Schriftlich subtrahieren",
                min: 10,
                info: "Tippe oben auf die Ziffer, von der du einen holst.",
              },
              {
                art: "entdecken",
                was: "kette",
                titel: "Spiegelzahlen",
                min: 6,
                zusatz: "Für Schnelle",
                info: "Nach zwei Rechnungen kannst du die dritte vorhersagen.",
                wer: "deka",
                sagt: "<b>7337</b> liest sich von vorn und von hinten gleich. Tausche ich die beiden Ziffern, wird daraus <b>3773</b>. Zieh die kleinere von der größeren ab!",
                kette: [
                  {
                    f: "7337 − 3773",
                    art: "schrift",
                    z: [7337, 3773],
                    op: "−",
                    a: 3564,
                    h: "Bei den Zehnern geht 3 − 7 nicht. Hol dir einen Hunderter.",
                    x: [[() => true, n => RECHNEN.fehler([7337, 3773], "−", n)]],
                    l: "7337 − 3773 = 3564",
                  },
                  {
                    f: "5225 − 2552",
                    art: "schrift",
                    z: [5225, 2552],
                    op: "−",
                    a: 2673,
                    h: "Auch hier klappt es bei den Zehnern erst, wenn du einen Hunderter holst.",
                    x: [[() => true, n => RECHNEN.fehler([5225, 2552], "−", n)]],
                    l: "5225 − 2552 = 2673",
                  },
                  {
                    sagt: [
                      "deka-denkt",
                      "Bei 5225 sind die Ziffern 5 und 2, ihr Abstand ist 3. Bei <b>8558</b> sind es 8 und 5, der Abstand ist wieder 3.",
                    ],
                    f: "Was kommt wohl bei 8558 − 5885 heraus? Vermute zuerst!",
                    a: 2673,
                    h: "Derselbe Abstand wie bei 5225 − 2552. Rechne nach, wenn du unsicher bist.",
                    l: "8558 − 5885 = 2673, genau wie bei 5225 − 2552.",
                  },
                ],
                ende: [
                  "deka-jubelt",
                  "Es kommt nur auf den Abstand der beiden Ziffern an! Beim Abstand 1 ist es immer <b>891</b>, beim Abstand 2 das Doppelte, beim Abstand 3 das Dreifache.",
                ],
              },
              {
                art: "blatt",
                wort: "Rechne auf Papier",
                titel: "Sauber untereinander",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Nimm kariertes Papier, jede Ziffer bekommt ein eigenes Kästchen. Lass eine Zeile frei für Übertrag und Striche.",
                  "Zu d): Bei den Zehnern, Hundertern und Tausendern liegt nichts. Fang bei den Zehntausendern an zu holen.",
                ],
                text: [
                  "<b>a)</b> 2684 + 759",
                  "<b>b)</b> 45 307 + 8964 + 12 580",
                  "<b>c)</b> 7412 − 3856",
                  "<b>d)</b> 30 002 − 4715",
                  "<b>e)</b> Ham Ster schreibt: 524 − 187 = 463. Erkläre ihm seinen Fehler und rechne richtig.",
                ],
                kontrolle: { frage: "Zähle deine Ergebnisse aus a) und c) zusammen:", code: "6999" },
                loesung:
                  "<p><b>a)</b> 3443 <b>b)</b> 66 851 <b>c)</b> 3556 <b>d)</b> 25 287</p><p><b>e)</b> Er zieht immer die kleinere Ziffer von der größeren ab, zum Beispiel 7 − 4 statt 14 − 7. Richtig ist 337.</p>",
              },
            ],
          },
          {
            titel: "Nebeneinander",
            start:
              "Der Hafenmeister von Summatra schreibt seine Rechnungen auf lange, schmale Zettel. „Papier sparen“, brummt er. Untereinander passt da nichts. Aber wer sagt denn, dass es untereinander sein muss?",
            material: "Papier und Stift",
            lehrer: { buch: "S. 40, Nr. 5, und S. 41, Nr. 7 bis 9", heft: "S. 15, Nr. 5 bis 7" },
            schritte: [
              {
                art: "warm",
                titel: "Fünf schnelle Aufgaben",
                min: 5,
                info: LOS,
                aus: [["plus"], ["plus"], ["minus"], ["minus"], ["fachwort", 1], ["runden", 1]],
              },
              {
                art: "entdecken",
                was: "streifen",
                titel: "Der schmale Zettel",
                min: 10,
                info: "Welche Ziffern gehören zusammen, wenn nichts mehr untereinandersteht?",
              },
              {
                art: "kino",
                titel: "Eine Zeile reicht",
                min: 5,
                info: "Der Kiwi zählt den Strich unten dazu. Du kannst ihn auch oben abziehen, beides stimmt.",
                film: V.strich2,
                fragen: [
                  [
                    "Auf welcher Seite fängt der Kiwi an?",
                    ["*rechts, bei den Einern", "links, bei der größten Stelle"],
                  ],
                  [
                    "Wohin schreibt er den Übertrag?",
                    ["hinter das Ergebnis", "*über die nächste Ziffer links"],
                  ],
                  [
                    "Was bedeutet der Strich beim Subtrahieren?",
                    ["*Von hier hat er einen geholt.", "Diese Ziffer ist falsch."],
                  ],
                ],
              },
              { art: "training", was: "neben", titel: "Nebeneinander rechnen", min: 9, info: STERNE },
              {
                art: "training",
                was: "ziffern",
                titel: "Verwischte Ziffern",
                min: 9,
                info: "Regen auf dem Rechenzettel! Fang rechts an und finde eine Ziffer nach der anderen.",
              },
              {
                art: "training",
                was: "kartenrechnen",
                titel: "Ziffernkarten",
                min: 7,
                info: "Leg die Karten in Gedanken und rechne schriftlich auf Papier.",
              },
              {
                art: "entdecken",
                was: "kette",
                titel: "Die Zahl, bei der alles endet",
                min: 7,
                zusatz: "Für Schnelle",
                info: "Rechne schriftlich auf Papier. Was passiert nach ein paar Runden?",
                wer: "deka",
                sagt: "Nimm die Ziffern <b>8, 3 und 1</b>. Bilde daraus die größte und die kleinste dreistellige Zahl und subtrahiere.",
                kette: [
                  {
                    f: "Größte minus kleinste Zahl aus 8, 3 und 1:",
                    a: 693,
                    h: "Die größte ist 831, die kleinste 138.",
                    l: "831 − 138 = 693",
                  },
                  {
                    f: "Jetzt dasselbe mit den Ziffern von 693:",
                    a: 594,
                    h: "Die größte Zahl aus 6, 9 und 3 ist 963.",
                    l: "963 − 369 = 594",
                  },
                  {
                    f: "Und noch einmal mit den Ziffern von 594:",
                    a: 495,
                    h: "Die größte Zahl aus 5, 9 und 4 ist 954.",
                    l: "954 − 459 = 495",
                  },
                  {
                    f: "Was kommt in der nächsten Runde heraus?",
                    a: 495,
                    h: "Die Ziffern 4, 9 und 5 hattest du gerade eben schon.",
                    l: "Es sind dieselben Ziffern, also wieder 954 − 459 = 495.",
                  },
                ],
                ende: [
                  "deka-jubelt",
                  "Bei <b>495</b> bleibt es für immer stehen! Mit vier verschiedenen Ziffern landest du immer bei <b>6174</b>, nach höchstens sieben Runden. Das hat Kaprekar entdeckt, ein Lehrer aus Indien.",
                ],
              },
              {
                art: "blatt",
                wort: "Rechne auf Papier",
                titel: "Zettel für den Hafenmeister",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Mach unter jede Ziffer, die du gerade benutzt, einen kleinen Punkt. Dann verrutschst du nicht.",
                  "Zu c): Fang bei den Einern an. 7 und wie viel ergibt etwas mit einer 2 am Ende?",
                ],
                text: [
                  "<b>a)</b> Rechne nebeneinander: 3476 + 815 und 6230 − 1548",
                  "<b>b)</b> Rechne nebeneinander: 18 + 467 + 2905",
                  "<b>c)</b> Welche Ziffern fehlen? 5 ▢ 7 + 2 8 ▢ = ▢ 3 2",
                  "<b>d)</b> Lege aus 2, 5, 7 und 8 zwei zweistellige Zahlen. Ihr Unterschied soll möglichst klein sein.",
                ],
                kontrolle: { frage: "Zähle deine beiden Ergebnisse aus a) zusammen:", code: "8973" },
                loesung:
                  "<p><b>a)</b> 4291 und 4682 <b>b)</b> 3390</p><p><b>c)</b> 547 + 285 = 832</p><p><b>d)</b> 82 − 75 = 7</p>",
              },
            ],
          },
        ],
      },

      {
        titel: "3.3 Mit Klammern rechnen",
        ohne: true,
        bild: B + "nat-14.svg",
        start:
          "Nudeln im Angebot! Ham Ster tippt seinen Einkauf in den Taschenrechner und schimpft: „Der verrechnet sich!“ Alba schaut ihm über die Schulter. „Nein, du hast ihm nur nicht gesagt, was zusammengehört.“",
        material: "Papier und Stift",
        lehrer: { buch: "S. 42", heft: "S. 16, Nr. 2, und S. 17, Nr. 3" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [["plus"], ["minus"], ["minus"], ["fachwort", 1], ["umkehr", 0], ["doppelt"]],
          },
          {
            art: "entdecken",
            was: "klammern",
            titel: "Vier Ergebnisse, eine Rechnung",
            min: 11,
            info: RATE,
          },
          {
            art: "kino",
            titel: "Kiwi gegen Kiwi",
            min: 4,
            info: FILM,
            film: V.klammern,
            fragen: [
              [
                "Warum bekommen die beiden Kiwis verschiedene Ergebnisse?",
                ["Einer hat sich verrechnet.", "*Nur einer hat eine Klammer."],
              ],
              [
                "Eine Klammer steckt in einer anderen. Welche kommt zuerst dran?",
                ["*die innere", "die äußere"],
              ],
              [
                "Und wenn keine Klammer mehr da ist?",
                ["*von links nach rechts rechnen", "mit der größten Zahl anfangen"],
              ],
            ],
          },
          {
            art: "heftseite",
            titel: "Für deinen Hefter",
            min: 9,
            info: HEFTER,
            ueber: "Mit Klammern rechnen",
            zeilen: [
              {
                kasten: [
                  "Ohne Klammer rechnest du von [[links nach rechts|rechts nach links]].",
                  "Was in der {b:Klammer} steht, rechnest du [[zuerst|zuletzt]].",
                  "Steckt eine Klammer in einer anderen, kommt zuerst die {g:innere} dran.",
                ],
              },
              {
                bsp: [
                  "75 − (28 − 9) = 75 − 19 = [[56|38]]",
                  "60 − [30 − (12 + 8)]<br>= 60 − [30 − 20]<br>= 60 − 10 = [[50|10]]",
                ],
              },
            ],
          },
          { art: "training", was: "klammern", titel: "Zuerst die Klammer", min: 8, info: STERNE },
          {
            art: "training",
            was: "klammer-setzen",
            titel: "Klammern setzen",
            min: 8,
            info: "Manchmal musst du ein bisschen probieren. Rechne auf Papier mit.",
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Klammern sparen",
            min: 6,
            zusatz: "Für Schnelle",
            info: "Wann darf man eine Klammer einfach weglassen?",
            wer: "ham",
            sagt: "Klammern machen nur Arbeit. Ich lasse ab jetzt alle weg, bei denen es <b>egal</b> ist. Aber welche sind das?",
            kette: [
              {
                f: "Bei welchen Rechnungen ändert sich nichts, wenn die Klammer wegfällt? Tippe alle an.",
                art: "mehrfach",
                w: ["34 + (7 + 5)", "34 − (7 + 5)", "34 + (7 − 5)", "34 − (7 − 5)"],
                a: [0, 2],
                h: "Rechne jede einmal mit und einmal ohne Klammer. Achte auf das Zeichen vor der Klammer.",
                l: "Steht vor der Klammer ein Plus, darf sie weg.",
              },
              {
                f: "Welche Rechnung ohne Klammer hat denselben Wert wie <b class='ma-term'>34 − (7 + 5)</b>?",
                w: ["34 − 7 − 5", "34 − 7 + 5", "34 + 7 − 5"],
                a: 0,
                h: "34 − (7 + 5) = 22. Beide Zahlen werden abgezogen.",
                l: "Du nimmst 7 weg und 5 auch noch: 34 − 7 − 5 = 22.",
              },
              {
                f: "Und welche hat denselben Wert wie <b class='ma-term'>34 − (7 − 5)</b>?",
                w: ["34 − 7 + 5", "34 − 7 − 5", "34 + 7 − 5"],
                a: 0,
                h: "34 − (7 − 5) = 32. Nimmst du 7 weg, ist das zu viel. Um wie viel?",
                l: "Mit der 7 nimmst du 5 zu viel weg, also gibst du sie zurück: 34 − 7 + 5 = 32.",
              },
            ],
            ende: [
              "deka",
              "Nach einem <b>Plus</b> darf die Klammer weg. Nach einem <b>Minus</b> dreht sich in der Klammer jedes Rechenzeichen um. Das triffst du in Klasse 7 wieder!",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Klammer auf, Klammer zu",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Schreib jede neue Zeile unter die alte und fang sie mit = an. Was nicht dran ist, schreibst du einfach ab.",
              "Zu d): Ohne Klammer kommt 35 heraus. Die Klammer muss gleich nach einem Minus beginnen.",
            ],
            text: [
              "<b>a)</b> 84 − (36 − 19)",
              "<b>b)</b> (120 − 45) − (18 + 27)",
              "<b>c)</b> 200 − [80 − (25 + 15)]",
              "<b>d)</b> Setze eine Klammer, damit es stimmt: 64 − 24 − 10 + 5 = 45",
              "<b>e)</b> Erfinde eine kleine Geschichte, zu der 50 − (12 + 8) passt.",
            ],
            kontrolle: { frage: "Zähle deine Ergebnisse aus a), b) und c) zusammen:", code: "257" },
            loesung:
              "<p><b>a)</b> 84 − 17 = 67 <b>b)</b> 75 − 45 = 30 <b>c)</b> 200 − 40 = 160</p><p><b>d)</b> 64 − (24 − 10 + 5) = 64 − 19 = 45</p><p><b>e)</b> zum Beispiel: Du hast 50 € und kaufst ein Buch für 12 € und einen Ball für 8 €.</p>",
          },
        ],
      },

      {
        titel: "3.4 Vorteilhaft rechnen",
        ohne: true,
        bild: B + "nat-15.svg",
        start:
          "„47 + 86 + 53 + 14? Zweihundert“, sagt Alba, bevor Ham Ster die zweite Zahl eingetippt hat. Kann sie zaubern? „Nein“, sagt sie, „ich bin nur faul.“ Wie meint sie das?",
        material: "Papier und Stift, kein Taschenrechner",
        lehrer: { buch: "S. 43 und S. 44, Nr. 2", heft: "S. 16, Nr. 1" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [["klammern", 0], ["klammern", 0], ["plus"], ["minus"], ["doppelt"], ["fachwort", 1]],
          },
          {
            art: "entdecken",
            was: "blitz",
            titel: "Alba gegen den Taschenrechner",
            min: 10,
            info: "Starte die Uhr erst, wenn du bereit bist.",
          },
          {
            art: "kino",
            titel: "Zwei Gesetze",
            min: 3,
            info: FILM,
            film: V.vorteil,
            bis: 123,
            fragen: [
              [
                "Warum tauscht der Piraten-Kiwi zwei Zahlen?",
                ["*14 + 86 ergibt glatt 100.", "Die größte Zahl muss vorn stehen."],
              ],
              ["Was bedeutet kommutativ?", ["verbinden", "*vertauschen"]],
              ["Was bedeutet assoziativ?", ["*verbinden", "vertauschen"]],
            ],
          },
          {
            art: "heftseite",
            titel: "Für deinen Hefter",
            min: 9,
            info: HEFTER,
            ueber: "Vorteilhaft rechnen",
            zeilen: [
              {
                kasten: [
                  "{b:Kommutativgesetz}: Beim Addieren darfst du die Summanden [[vertauschen|weglassen]].",
                  "{g:Assoziativgesetz}: Beim Addieren darfst du Klammern [[setzen, wo du willst|nur ganz vorn setzen]].",
                  "Beim Subtrahieren gelten beide Gesetze [[nicht|auch]].",
                ],
              },
              {
                bsp: ["37 + 58 + 63 + 42", "= (37 + 63) + (58 + 42)", "= 100 + 100 = [[200|190]]"],
              },
            ],
          },
          { art: "training", was: "freunde", titel: "Passende Paare", min: 9, info: STERNE },
          {
            art: "training",
            was: "fast-rund",
            titel: "Fast rund",
            min: 9,
            info: "99, 198, 297: Solche Zahlen sind fast rund. Das kannst du ausnutzen.",
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Von 1 bis 100",
            min: 6,
            zusatz: "Für Schnelle",
            info: "Hundert Zahlen zusammenzählen, ohne hundertmal zu rechnen",
            wer: "alba",
            sagt: "<b>1 + 2 + 3 + … + 10.</b> Nicht gleich losrechnen! Nimm immer die erste und die letzte Zahl zusammen: 1 + 10, 2 + 9, 3 + 8 …",
            kette: [
              {
                f: "Jedes Paar ergibt 11. Wie viele Paare sind es von 1 bis 10?",
                a: 5,
                h: "1 und 10, 2 und 9, 3 und 8 … Zähle weiter, bis alle verbraucht sind.",
                x: [[10, "Zehn Zahlen sind es, aber immer zwei bilden ein Paar."]],
                l: "1 + 10, 2 + 9, 3 + 8, 4 + 7, 5 + 6: Das sind fünf Paare.",
              },
              {
                f: "Wie viel ist also 1 + 2 + 3 + … + 10?",
                a: 55,
                h: "Fünf Paare, und jedes ergibt 11.",
                l: "5 · 11 = 55",
              },
              {
                sagt: ["alba", "Und jetzt richtig: <b>1 + 2 + 3 + … + 100</b>."],
                f: "Wie viel ergeben hier die erste und die letzte Zahl zusammen?",
                a: 101,
                h: "Die erste ist 1, die letzte 100.",
                l: "1 + 100 = 101, und 2 + 99 ergibt dasselbe.",
              },
              {
                f: "Wie viel ist 1 + 2 + 3 + … + 100?",
                a: 5050,
                h: "Es sind 50 Paare, und jedes ergibt 101. Rechne 50 · 100 und dann noch 50 · 1.",
                x: [
                  [10100, "Das wären hundert Paare. Es sind aber nur halb so viele."],
                  [5000, "50 · 100 stimmt schon. Jedes Paar ergibt aber 101."],
                ],
                l: "50 · 101 = 5050",
              },
            ],
            ende: [
              "alba-jubelt",
              "5050! Der Mathematiker <b>Carl Friedrich Gauß</b> soll das schon als Schulkind so gerechnet haben. Sein Lehrer hatte auf eine ruhige Stunde gehofft.",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne im Kopf",
            titel: "Faul rechnen",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu a): Unterstreiche Zahlen, die gut zusammenpassen, in derselben Farbe.",
              "Zu b): Rechne mit 100 statt 99. Musst du danach 1 dazuzählen oder abziehen?",
            ],
            text: [
              "Schreibe nur die Ergebnisse auf, gerechnet wird im Kopf.",
              "<b>a)</b> 38 + 75 + 62 und 29 + 84 + 71 + 16",
              "<b>b)</b> 456 + 99 und 456 − 99 und 734 − 298",
              "<b>c)</b> 382 + 457 − 82",
              "<b>d)</b> Ham Ster rechnet: 80 − 50 − 30 = 80 − 20 = 60. Was hat er falsch gemacht?",
            ],
            kontrolle: {
              frage: "Zähle deine beiden Ergebnisse aus a) und das aus c) zusammen:",
              code: "1132",
            },
            loesung:
              "<p><b>a)</b> 175 und 200 <b>b)</b> 555, 357 und 436 <b>c)</b> 757</p><p><b>d)</b> Er hat zuerst 50 − 30 gerechnet. Beim Subtrahieren darf man nicht einfach zusammenfassen. Richtig: 80 − 50 = 30 und 30 − 30 = 0.</p>",
          },
        ],
      },

      {
        titel: "3.5 Überschlag und Sachaufgaben",
        ohne: true,
        bild: B + "nat-16.svg",
        eintrag: 12, // Die Fachbegriffe für die Texte stehen im Hefteintrag zu 3.1
        stunden: [
          {
            titel: "Reicht das Geld?",
            start:
              "Markttag auf Summatra! Ham Ster hat eine lange Einkaufsliste und eine kleine Kasse. „Reicht das?“, fragt er. Alba schaut nur kurz auf den Zettel. „Ungefähr weiß ich es schon.“",
            material: "Papier und Stift",
            lehrer: { buch: "S. 39, Nr. 10, S. 44, Nr. 3, und S. 48, Nr. 6", heft: "S. 13" },
            schritte: [
              {
                art: "warm",
                titel: "Fünf schnelle Aufgaben",
                min: 5,
                info: LOS,
                aus: [["runden", 0], ["runden", 1], ["rund-sinn", 0], ["freunde", 0], ["plus"], ["minus"]],
              },
              {
                art: "entdecken",
                was: "bordkasse",
                titel: "Ein Blick auf den Zettel",
                min: 12,
                info: "Entscheide erst aus dem Bauch. Wann lohnt es sich, genau zu rechnen?",
              },
              {
                art: "training",
                was: "ueberschlag",
                titel: "Überschlagen",
                min: 8,
                info: STERNE,
                eintrag: 6, // Runden
              },
              {
                art: "training",
                was: "kannsein",
                titel: "Kann das stimmen?",
                min: 8,
                info: "Zwei schnelle Proben reichen: ungefähr rechnen und auf die letzte Ziffer schauen.",
                eintrag: 6,
              },
              {
                art: "training",
                was: "sach",
                titel: "Sachaufgaben",
                min: 12,
                info: "Lies den Text zweimal. Was ist gegeben, und was ist gefragt?",
                eintrag: 13, // schriftlich rechnen
              },
              {
                art: "entdecken",
                was: "kette",
                titel: "Die letzte Ziffer verrät alles",
                min: 6,
                zusatz: "Für Schnelle",
                info: "Ganz lange Rechnungen prüfen, ohne sie zu rechnen",
                wer: "ham",
                sagt: "Auf dem Kassenzettel steht: 18 € + 23 € + 39 € = 71 €. Ich bin mir <b>ganz sicher</b>, dass das falsch ist. Dabei habe ich nur auf die letzten Ziffern geschaut!",
                kette: [
                  {
                    f: "Mit welcher Ziffer muss 18 + 23 + 39 enden?",
                    a: 0,
                    h: "Rechne nur 8 + 3 + 9.",
                    x: [[20, "8 + 3 + 9 = 20, das stimmt. Gefragt ist nur die letzte Ziffer davon."]],
                    l: "8 + 3 + 9 = 20, das Ergebnis endet also mit 0 und nicht mit 1.",
                  },
                  {
                    f: "Mit welcher Ziffer endet 4386 + 2759 + 1204?",
                    a: 9,
                    h: "Rechne nur 6 + 9 + 4.",
                    x: [[19, "Das ist die Summe der Einer. Mit welcher Ziffer hört sie auf?"]],
                    l: "6 + 9 + 4 = 19",
                  },
                  {
                    f: "Und 7 + 17 + 117 + 1117 + 11 117?",
                    a: 5,
                    h: "Hier stehen fünf Siebener an der letzten Stelle.",
                    x: [[35, "So viel sind die fünf Siebener zusammen. Gefragt ist nur die letzte Ziffer."]],
                    l: "7 + 7 + 7 + 7 + 7 = 35",
                  },
                  {
                    f: "Welche dieser Rechnungen könnte stimmen?",
                    w: ["3648 + 2977 = 6625", "3648 + 2977 = 6624", "3648 + 2977 = 5626"],
                    a: 0,
                    h: "8 + 7 = 15. Und wie groß ist das Ergebnis ungefähr?",
                    l: "8 + 7 = 15, also endet das Ergebnis mit 5.",
                  },
                ],
                ende: [
                  "ham-jubelt",
                  "So finde ich viele Fehler in zwei Sekunden. Aber Vorsicht: Passt die letzte Ziffer, kann trotzdem weiter vorn etwas falsch sein!",
                ],
              },
              {
                art: "blatt",
                wort: "Sieh zu Hause nach",
                titel: "Der Kassenzettel",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Zu a): 2,79 € sind rund 3 €. Schreib alle gerundeten Preise untereinander.",
                  "Zu c): Rechne zuerst aus, wie viele Karten insgesamt verkauft wurden.",
                ],
                text: [
                  "<b>a)</b> Such zu Hause einen Kassenzettel mit mindestens fünf Preisen. Runde jeden auf ganze Euro und überschlage. Wie nah kommst du an den echten Betrag?",
                  "<b>b)</b> In der Klassenkasse sind 185 €. Der Bus kostet 96 €, der Eintritt 64 €. Reicht das? Wie viel Geld bleibt übrig?",
                  "<b>c)</b> Ein Stadion hat 12 500 Plätze. 8740 Karten sind schon verkauft, heute kommen noch 1895 dazu. Wie viele Plätze bleiben leer?",
                ],
                kontrolle: { frage: "Zähle deine Ergebnisse aus b) und c) zusammen:", code: "1890" },
                loesung:
                  "<p><b>b)</b> 96 + 64 = 160, und 185 − 160 = 25. Es reicht, 25 € bleiben übrig.</p><p><b>c)</b> 8740 + 1895 = 10 635, und 12 500 − 10 635 = 1865. So viele Plätze bleiben leer.</p>",
              },
            ],
          },
          {
            titel: "Texte knacken",
            start:
              "Post von der Hafenbehörde: „Subtrahiere von der Summe der Zahlen 145 und 55 die Differenz …“ Ham Ster dreht das Blatt um. „Hinten steht auch nichts Leichteres.“ Deka spitzt schon den Stift.",
            material: "Papier und Stift",
            lehrer: { buch: "S. 45, Nr. 7, und S. 46, Nr. 9 und 12", heft: "S. 13 und S. 17, Nr. 4 und 5" },
            schritte: [
              {
                art: "warm",
                titel: "Fünf schnelle Aufgaben",
                min: 5,
                info: LOS,
                aus: [
                  ["klammern", 1],
                  ["fachwort", 1],
                  ["fachwort", 1],
                  ["ueberschlag", 0],
                  ["freunde", 1],
                  ["minus"],
                ],
              },
              {
                art: "entdecken",
                was: "textknacker",
                titel: "Ein Brief voller Fachwörter",
                min: 12,
                info: "Schritt für Schritt wird aus dem Satz eine ganz normale Rechnung.",
              },
              { art: "training", was: "text-term", titel: "Vom Text zur Rechnung", min: 12, info: STERNE },
              {
                art: "training",
                was: "wertaendert",
                titel: "Was passiert mit dem Wert?",
                min: 8,
                info: "Such dir einfache Zahlen aus und probiere es damit. Das klappt fast immer.",
              },
              {
                art: "training",
                was: "sach",
                titel: "Noch mehr Sachaufgaben",
                min: 8,
                info: "Mach dort weiter, wo du in der letzten Stunde aufgehört hast.",
                eintrag: 13,
              },
              {
                art: "entdecken",
                was: "kette",
                titel: "In die Zukunft schauen",
                min: 6,
                zusatz: "Für Schnelle",
                info: "Ein Zaubertrick mit Plus",
                wer: "ham",
                sagt: "Ich beginne mit <b>437</b> und lege einen Zettel verdeckt hin. Jetzt darfst du eine dreistellige Zahl sagen. Du nimmst <b>285</b>? Dann schreibe ich <b>714</b> darunter.",
                kette: [
                  {
                    f: "Rechne zuerst deine und meine Zahl zusammen: 285 + 714",
                    a: 999,
                    h: "5 + 4, 8 + 1 und 2 + 7: Es gibt keinen einzigen Übertrag.",
                    l: "285 + 714 = 999",
                  },
                  {
                    f: "Wie viel ergeben alle drei Zahlen? 437 + 285 + 714",
                    a: 1436,
                    h: "437 + 999: Rechne mit 1000 und gleiche dann aus.",
                    x: [[1437, "Das ist 437 + 1000. Es kamen aber nur 999 dazu."]],
                    l: "437 + 1000 − 1 = 1436. Genau das steht auf dem verdeckten Zettel!",
                  },
                  {
                    sagt: [
                      "ham",
                      "Noch eine Runde! Ich beginne wieder mit 437, und du sagst diesmal <b>608</b>.",
                    ],
                    f: "Welche Zahl muss ich darunterschreiben, damit wieder 1436 herauskommt?",
                    a: 391,
                    h: "Deine Zahl und meine Zahl müssen zusammen wieder 999 ergeben.",
                    x: [[392, "608 + 392 = 1000. Das ist eins zu viel."]],
                    l: "999 − 608 = 391",
                  },
                ],
                ende: [
                  "ham-jubelt",
                  "Ich ergänze deine Zahl immer auf 999. Dann steht das Ergebnis von Anfang an fest. Probier den Trick heute noch an jemandem aus!",
                ],
              },
              {
                art: "blatt",
                wort: "Schreibe auf Papier",
                titel: "Briefe an die Hafenbehörde",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Streich zuerst die Fachwörter an. Lies den Satz dann ohne Zahlen: Was steht vorn?",
                  "Zu d): Such dir zwei einfache Zahlen aus, zum Beispiel 80 und 30, und probiere es damit.",
                ],
                text: [
                  "<b>a)</b> Addiere zur Summe aus 48 und 27 die Differenz aus 90 und 35. Schreibe den Rechenausdruck auf und berechne ihn.",
                  "<b>b)</b> Subtrahiere von der Zahl 500 die Summe aus 135 und 215.",
                  "<b>c)</b> Schreibe einen passenden Satz zu (70 − 25) + 15.",
                  "<b>d)</b> Der Minuend wird um 20 kleiner, der Subtrahend um 5 größer. Wie ändert sich der Differenzwert?",
                ],
                kontrolle: { frage: "Zähle deine Ergebnisse aus a) und b) zusammen:", code: "280" },
                loesung:
                  "<p><b>a)</b> (48 + 27) + (90 − 35) = 75 + 55 = 130</p><p><b>b)</b> 500 − (135 + 215) = 500 − 350 = 150</p><p><b>c)</b> Addiere zur Differenz aus 70 und 25 die Zahl 15.</p><p><b>d)</b> Er wird um 25 kleiner. Zum Beispiel 80 − 30 = 50, danach 60 − 35 = 25.</p>",
              },
            ],
          },
        ],
      },

      {
        titel: "3.6 Ankerplatz",
        ohne: true,
        bild: B + "nat-17.svg",
        start:
          "Anker werfen vor Summatra! Alba geht mit der Liste durchs Schiff: Was ist gut verstaut, was wackelt noch? In den Kisten und auch in den Köpfen. Danach nimmt die „Plusminus“ Kurs auf die Malediven.",
        material: "Papier und Stift",
        lehrer: { buch: "S. 44 bis 48", heft: "S. 13 bis 17" },
        schritte: [
          {
            art: "test",
            titel: "Bist du startklar?",
            min: 16,
            info: "Zehn Aufgaben, jede nur einmal. Nimm Papier und Stift dazu.",
            themen: [
              ["Fachbegriffe", "fachwort", 1],
              ["Rückwärts rechnen", "umkehr", 1],
              ["Schriftlich addieren", "schrift-plus", 1],
              ["Schriftlich subtrahieren", "schrift-minus", 1],
              ["Nebeneinander rechnen", "neben", 1],
              ["Klammern", "klammern", 1],
              ["Geschickt rechnen", "freunde", 1],
              ["Überschlag", "ueberschlag", 1],
              ["Vom Text zur Rechnung", "text-term", 1],
              ["Sachaufgaben", "sach", 1],
            ],
          },
          {
            art: "zirkel",
            titel: "Übungszirkel",
            min: 25,
            info: "Fang mit dem an, was im Test noch nicht geklappt hat. Jede geschaffte Stufe bringt einen Stern.",
            gruppen: [
              ["Fachwörter und Texte", ["fachwort", "umkehr", "text-term", "wertaendert"]],
              ["Schriftlich rechnen", ["schrift-plus", "schrift-minus", "neben", "ziffern", "kartenrechnen"]],
              ["Klammern und Tricks", ["klammern", "klammer-setzen", "freunde", "fast-rund"]],
              ["Überschlag und Sachaufgaben", ["ueberschlag", "kannsein", "sach"]],
            ],
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Das magische Quadrat",
            min: 8,
            zusatz: "Für Schnelle",
            info: "Jede Zeile, jede Spalte und beide Diagonalen ergeben dieselbe Zahl.",
            wer: "alba-denkt",
            sagt: "Auf dem Anker ist ein Quadrat eingeritzt. Zähle eine Zeile zusammen, dann eine Spalte, dann schräg: Immer kommt <b>24</b> heraus! Nur vier Zahlen sind abgerostet.",
            kette: [
              {
                f: "Welche Zahlen fehlen?",
                art: "mauer",
                quadrat: true,
                m: [
                  [5, 10, 9],
                  [12, 8, 4],
                  [7, 6, 11],
                ],
                offen: ["0,2", "1,0", "2,1", "2,2"],
                h: "Fang dort an, wo in einer Zeile oder Spalte nur noch eine Zahl fehlt: 5 + 10 + ? = 24.",
                l: "5 + 10 + 9 = 24, 5 + 12 + 7 = 24, 10 + 8 + 6 = 24 und 5 + 8 + 11 = 24.",
              },
              {
                sagt: [
                  "ham-ups",
                  "Ich habe es abgeschrieben, aber zwei Zahlen <b>vertauscht</b>. Findest du sie?",
                ],
                f: "Die magische Zahl ist 15. Welche zwei Zahlen stehen falsch?",
                b: RECHNEN.mauer({
                  quadrat: true,
                  m: [
                    [4, 9, 2],
                    [3, 5, 1],
                    [8, 7, 6],
                  ],
                }),
                art: "mehrfach",
                w: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
                a: [0, 6],
                h: "Rechne alle Zeilen und Spalten aus. Wo sich eine falsche Zeile und eine falsche Spalte treffen, steht eine falsche Zahl.",
                l: "Die 1 und die 7: In der Mitte muss 3 + 5 + 7 stehen, unten 8 + 1 + 6.",
              },
              {
                sagt: [
                  "deka-denkt",
                  "Was passiert, wenn ich im ersten Quadrat zu <b>jeder</b> Zahl 10 addiere?",
                ],
                f: "Welche magische Zahl hat das neue Quadrat?",
                a: 54,
                h: "In jeder Zeile stehen drei Zahlen, und jede wird um 10 größer.",
                x: [[34, "So wäre es, wenn nur eine Zahl in der Zeile größer wird. Es sind aber drei."]],
                l: "24 + 10 + 10 + 10 = 54. Magisch bleibt es trotzdem.",
              },
            ],
            ende: [
              "alba-jubelt",
              "Das magische Quadrat mit den Zahlen von <b>1 bis 9</b> kommt aus China und ist uralt. Zeichne es richtig ab: Oben steht 4, 9, 2, in der Mitte 3, 5, 7 und unten 8, 1, 6.",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Die Probe ohne Tablet",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu jeder Aufgabe gehört ein Eintrag in deinem Hefter. Such ihn heraus, bevor du anfängst.",
              "Zu e): Streich die Fachwörter an. Was steht in der Rechnung vorn?",
            ],
            text: [
              "<b>a)</b> 246 310 + 7485 + 91 068",
              "<b>b)</b> 70 040 − 6857",
              "<b>c)</b> Geschickt im Kopf: 78 + 145 + 22 + 55",
              "<b>d)</b> 640 − (285 − 96)",
              "<b>e)</b> Subtrahiere von der Summe aus 235 und 165 die Differenz aus 120 und 45.",
              "<b>f)</b> Auf einer Insel leben 4380 Menschen. In einem Jahr ziehen 265 weg und 418 neu dazu. Wie viele leben danach dort?",
            ],
            kontrolle: { frage: "Zähle deine Ergebnisse aus c), d) und e) zusammen:", code: "1076" },
            loesung:
              "<p><b>a)</b> 344 863 <b>b)</b> 63 183 <b>c)</b> 300</p><p><b>d)</b> 640 − 189 = 451</p><p><b>e)</b> (235 + 165) − (120 − 45) = 400 − 75 = 325</p><p><b>f)</b> 4380 − 265 + 418 = 4533</p>",
          },
        ],
      },

      /* ================= 4 Malediven: multiplizieren und dividieren ================= */
      {
        titel: "4.1 Produkt und Quotient",
        ohne: true,
        bild: B + "nat-18.svg",
        start:
          "Auf den Malediven fallen die Kokosnüsse von selbst vom Baum. Ham Ster hat schon 24 Stück gesammelt und will sie ordentlich hinlegen. „In Reihen“, sagt er, „und alle gleich lang.“ Wie viele Möglichkeiten hat er?",
        material: "Papier und Stift",
        lehrer: { buch: "S. 49", heft: "S. 18 und S. 20, Nr. 5" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [["mal"], ["mal"], ["geteilt"], ["geteilt"], ["fachwort", 0], ["doppelt"]],
          },
          { art: "entdecken", was: "reihen", titel: "24 Kokosnüsse", min: 11, info: RATE },
          {
            art: "kino",
            titel: "Namen für Mal und Geteilt",
            min: 4,
            info: "Hier geht das Video aus 3.1 weiter. Lies zuerst die Fragen, dann weißt du, worauf es ankommt.",
            film: V.begriffe,
            von: 119,
            fragen: [
              [
                "Wie heißen die beiden Zahlen bei einer Malaufgabe?",
                ["*1. Faktor und 2. Faktor", "Dividend und Divisor"],
              ],
              ["Wie heißt die Zahl, die geteilt wird?", ["Divisor", "*Dividend"]],
              [
                "Was hilft dir, wenn in einem Text viele Fachwörter stehen?",
                ["*Ich markiere sie im Text.", "Ich lasse sie weg."],
              ],
            ],
          },
          {
            art: "heftseite",
            titel: "Für deinen Hefter",
            min: 8,
            info: HEFTER,
            ueber: "Produkt und Quotient",
            zeilen: [
              {
                kasten: [
                  "{b:1. Faktor} · {b:2. Faktor} = {g:Produktwert}. Die Rechnung heißt [[Produkt|Quotient]].",
                  "{p:Dividend} : {p:Divisor} = {g:Quotientenwert}. Die Rechnung heißt [[Quotient|Produkt]].",
                  "Multiplizieren und Dividieren sind {b:Umkehrungen}: Das eine macht das andere [[rückgängig|schwieriger]].",
                ],
              },
              { bild: RECHNEN.pfeile(17, 8, true) },
              { bsp: ["Dividiere 136 durch 8: [[136 : 8|8 : 136]] = 17"] },
            ],
          },
          { art: "training", was: "fachwort-mal", titel: "Fachbegriffe", min: 7, info: STERNE },
          {
            art: "training",
            was: "umkehr-mal",
            titel: "Rückwärts rechnen",
            min: 8,
            info: "Nach oben mal, nach unten geteilt. Das hilft auch bei Aufgaben ohne Mauer.",
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Störrische Zahlen",
            min: 6,
            zusatz: "Für Schnelle",
            info: "Manche Zahlen lassen sich einfach nicht ordentlich hinlegen.",
            wer: "ham-ups",
            sagt: "Mit <b>23</b> Kokosnüssen klappt es nicht! Immer bleibt etwas übrig, außer ich lege eine einzige lange Reihe.",
            kette: [
              {
                f: "Welche Zahlen sind genauso störrisch? Tippe sie an.",
                art: "mehrfach",
                w: ["16", "17", "18", "19", "20", "21"],
                a: [1, 3],
                h: "Probier bei jeder Zahl 2, 3 und 4 Reihen aus. Geht es einmal ohne Rest auf, ist sie nicht störrisch.",
                l: "17 und 19. Die anderen gehen auf: 16 = 2 · 8, 18 = 2 · 9, 20 = 2 · 10 und 21 = 3 · 7.",
              },
              {
                f: "Und hier?",
                art: "mehrfach",
                w: ["27", "29", "31", "33", "35", "39"],
                a: [1, 2],
                h: "Gerade Zahlen sind keine dabei. Versuch es also mit 3, 5 und 7 Reihen.",
                l: "29 und 31. Die anderen gehen auf: 27 = 3 · 9, 33 = 3 · 11, 35 = 5 · 7 und 39 = 3 · 13.",
              },
              {
                f: "Bei welcher Zahl gibt es die meisten Möglichkeiten?",
                w: ["30", "32", "36", "40"],
                a: 2,
                h: "Schreib zu jeder Zahl alle Malaufgaben auf. Bei 30 sind es 1 · 30, 2 · 15, 3 · 10 und 5 · 6.",
                l: "36 hat fünf: 1 · 36, 2 · 18, 3 · 12, 4 · 9 und 6 · 6. Die anderen haben höchstens vier.",
              },
            ],
            ende: [
              "alba",
              "Störrische Zahlen wie 17, 19 und 23 haben einen eigenen Namen: <b>Primzahlen</b>. Auf Teilland treffen wir sie wieder.",
            ],
          },
          {
            art: "blatt",
            wort: "Zeichne und rechne",
            titel: "Ordnung im Nusslager",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu b): Denk an das Bild mit den 24 Kokosnüssen. Darin steckten vier Aufgaben.",
              "Zu c): Schreib auf: ? : 9 = 14. Die Umkehrung von geteilt ist mal.",
            ],
            text: [
              "<b>a)</b> Zeichne alle Rechtecke, die aus genau 18 Kästchen bestehen. Schreibe zu jedem eine Malaufgabe.",
              "<b>b)</b> 15 · 7 = 105. Schreibe die drei anderen Aufgaben auf, die im selben Bild stecken.",
              "<b>c)</b> Der Divisor ist 9, der Quotientenwert ist 14. Berechne den Dividenden.",
              "<b>d)</b> Baue eine Mauer, auf der malgenommen wird. Unten stehen 3, 5 und 4. Was steht ganz oben?",
            ],
            kontrolle: { frage: "Zähle deine Ergebnisse aus c) und d) zusammen:", code: "426" },
            loesung:
              "<p><b>a)</b> 1 · 18, 2 · 9 und 3 · 6</p><p><b>b)</b> 7 · 15 = 105, 105 : 7 = 15 und 105 : 15 = 7</p><p><b>c)</b> 14 · 9 = 126</p><p><b>d)</b> In der Mitte 15 und 20, ganz oben 300</p>",
          },
        ],
      },

      {
        titel: "4.2 Null und Stufenzahlen",
        ohne: true,
        bild: B + "nat-19.svg",
        start:
          "Ham Ster tippt 12 : 0 in seinen Taschenrechner. Der zeigt nur ein großes E. „Kaputt“, murmelt Ham Ster und schüttelt ihn. Deka schaut ihm über die Schulter und grinst. Ist der Taschenrechner wirklich kaputt?",
        material: "Papier und Stift",
        lehrer: { heft: "S. 19, Nr. 1" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [["mal"], ["mal"], ["geteilt"], ["fachwort-mal", 0], ["umkehr-mal", 0], ["stellen", 0]],
          },
          { art: "entdecken", was: "nichts", titel: "Die Sache mit der 0", min: 8, info: RATE },
          {
            art: "training",
            was: "null",
            titel: "Rechnen mit 0 und 1",
            min: 7,
            info: "Kurze Aufgaben, aber gemein. Denk an Kekse und Kinder, wenn du unsicher bist.",
          },
          {
            art: "entdecken",
            was: "schieben",
            titel: "Ziffern auf Wanderschaft",
            min: 9,
            info: "Was passiert, wenn man eine Zahl zehnmal so groß macht? Und noch einmal?",
          },
          { art: "training", was: "stufen", titel: "Stufenzahlen", min: 12, info: STERNE },
          {
            art: "kino",
            titel: "Rechnen mit Null",
            min: 5,
            zusatz: NOCHMAL,
            info: "Achte darauf: Was ist beim Multiplizieren mit 0 anders als beim Dividieren?",
            film: V.null_,
          },
          {
            art: "kino",
            titel: "Rechnen mit Stufenzahlen",
            min: 4,
            zusatz: NOCHMAL,
            info: "Zehner, Hunderter und Tausender: Wo kommen die Nullen hin?",
            film: V.stufen,
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Ham Sters Beweis",
            min: 6,
            zusatz: "Für Schnelle",
            info: "Irgendwo steckt ein Fehler. Findest du ihn?",
            wer: "ham-jubelt",
            sagt: "Ich kann beweisen, dass <b>1 = 2</b> ist! 1 · 0 = 0 und 2 · 0 = 0, also ist 1 · 0 = 2 · 0. Jetzt teile ich auf beiden Seiten durch 0, und schon steht da: 1 = 2!",
            kette: [
              {
                f: "Wo steckt der Fehler?",
                w: [
                  "Er teilt durch 0, und das geht nicht.",
                  "1 · 0 ist gar nicht 0.",
                  "1 · 0 und 2 · 0 sind verschieden.",
                ],
                a: 0,
                h: "Prüfe Satz für Satz. Welcher Schritt ist gar nicht erlaubt?",
                l: "Bis zu 1 · 0 = 2 · 0 stimmt alles. Aber durch 0 darf man nicht dividieren.",
              },
              {
                sagt: ["ham", "Na gut. Dann multipliziere ich eben alle zehn Ziffern miteinander!"],
                f: "0 · 1 · 2 · 3 · 4 · 5 · 6 · 7 · 8 · 9 = ?",
                a: 0,
                h: "Musst du wirklich rechnen? Schau dir den ersten Faktor an.",
                x: [[362880, "So viel wäre es ohne die 0. Aber die ist auch dabei!"]],
                l: "Ein Faktor ist 0, also ist das ganze Produkt 0.",
              },
              {
                f: "Und wenn er sie alle addiert? 0 + 1 + 2 + … + 9 = ?",
                a: 45,
                h: "Bilde Paare wie in 3.4: 1 + 9, 2 + 8 und so weiter.",
                x: [[55, "Die 10 ist nicht dabei, nur die Ziffern bis 9."]],
                l: "Viermal 10 und die 5 in der Mitte: 45.",
              },
            ],
            ende: [
              "ham-ups",
              "Ein einziger verbotener Schritt, und schon kommt Unsinn heraus. Gut, dass der Taschenrechner aufpasst!",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne im Kopf",
            titel: "Nichts und ganz viel",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu b): Rechne zuerst ohne die Nullen am Ende. Beim Dividieren streichst du bei beiden Zahlen gleich viele.",
              "Zu c): Schreib die Probe auf: Welche Zahl mal 0 ergibt 5?",
            ],
            text: [
              "<b>a)</b> 0 · 385, 385 : 385, 0 : 385 und 385 · 1",
              "<b>b)</b> 700 · 60, 45 · 1000, 4200 : 70 und 96 000 : 800",
              "<b>c)</b> Erkläre in einem Satz, warum man 5 : 0 nicht ausrechnen kann.",
              "<b>d)</b> Wie viele Sekunden hat eine Stunde?",
            ],
            kontrolle: {
              frage: "Zähle die Ergebnisse von 4200 : 70 und 96 000 : 800 zusammen:",
              code: "180",
            },
            loesung:
              "<p><b>a)</b> 0, 1, 0 und 385</p><p><b>b)</b> 42 000, 45 000, 60 und 120</p><p><b>c)</b> Zum Beispiel: Keine Zahl mal 0 ergibt 5.</p><p><b>d)</b> 60 · 60 = 3600 Sekunden</p>",
          },
        ],
      },

      {
        titel: "4.3 Schriftlich multiplizieren",
        ohne: true,
        bild: B + "nat-20.svg",
        stunden: [
          {
            titel: "Vier Felder",
            start:
              "Hinter dem Strand wachsen Palmen in schnurgeraden Reihen: 13 Reihen, in jeder 24 Stück. Ham Ster zählt los. Eins, zwei, drei. Bei 57 landet ein Kranich auf seiner Mütze, und er muss von vorn anfangen. Geht das nicht schneller?",
            material: "Papier und Stift, am besten kariert",
            lehrer: { heft: "S. 19, Nr. 2" },
            schritte: [
              {
                art: "warm",
                titel: "Fünf schnelle Aufgaben",
                min: 5,
                info: LOS,
                aus: [["mal"], ["geteilt"], ["stufen", 0], ["stufen", 1], ["null", 0], ["ueberschlag", 0]],
              },
              {
                art: "entdecken",
                was: "vierfelder",
                titel: "Das Palmenfeld",
                min: 12,
                info: "Zwei Schnitte genügen, und die Aufgabe wird kinderleicht. Wo schneidest du?",
              },
              {
                art: "heftseite",
                titel: "Für deinen Hefter",
                min: 10,
                info: HEFTER,
                ueber: "Schriftlich multiplizieren",
                zeilen: [
                  {
                    kasten: [
                      "Jede Ziffer des {b:2. Faktors} bekommt eine eigene Zeile. Fang mit der [[vordersten|letzten]] an.",
                      "Jede Zeile endet [[genau unter ihrer Ziffer|immer ganz rechts]].",
                      "Eine {p:0} bekommt keine Zeile. Du hängst sie [[an die Zeile davor|ganz am Ende]] an.",
                    ],
                  },
                  {
                    bild: `<div class="ma-zweigitter">${PUNKT.malbild(326, 47)}${PUNKT.malbild(143, 205)}</div>`,
                  },
                  { bsp: ["Überschlag: 326 · 47 ≈ 300 · 50 = [[15 000|1500]]"] },
                ],
              },
              {
                art: "training",
                was: "schrift-mal",
                titel: "Schriftlich multiplizieren",
                min: 14,
                info: "Tippe Ziffer für Ziffer, immer von rechts nach links. Jede Zeile wird gleich geprüft.",
              },
              {
                art: "kino",
                titel: "Schriftlich rechnen",
                min: 5,
                zusatz: NOCHMAL,
                info: "Ein Video für zwei Kacheln: Multiplizieren und Dividieren. Hier brauchst du das Multiplizieren.",
                film: V.punkt,
              },
              {
                art: "entdecken",
                was: "kette",
                titel: "Halbieren und verdoppeln",
                min: 7,
                zusatz: "Für Schnelle",
                info: "So haben die Leute früher malgenommen, ganz ohne großes Einmaleins.",
                wer: "deka",
                sagt: "Links <b>halbieren</b> und Reste vergessen, rechts <b>verdoppeln</b>. So habe ich 13 · 24 angefangen, bis links eine 1 steht.",
                kette: [
                  {
                    f: "Welche Zahl gehört rechts unten hin?",
                    b: `<table class="ma-tabelle ma-bauern"><thead><tr><th scope="col">halbieren</th><th scope="col">verdoppeln</th></tr></thead><tbody><tr><td>13</td><td>24</td></tr><tr><td>6</td><td>48</td></tr><tr><td>3</td><td>96</td></tr><tr><td>1</td><td>?</td></tr></tbody></table>`,
                    a: 192,
                    h: "Rechts wird von Zeile zu Zeile verdoppelt.",
                    l: "2 · 96 = 192",
                  },
                  {
                    sagt: [
                      "deka",
                      "Jetzt streiche ich jede Zeile, in der <b>links eine gerade Zahl</b> steht.",
                    ],
                    f: "Welche Zeile fliegt raus?",
                    w: ["13 und 24", "6 und 48", "3 und 96", "1 und 192"],
                    a: 1,
                    h: "Gerade Zahlen kann man ohne Rest halbieren.",
                    l: "Nur die 6 ist gerade.",
                  },
                  {
                    f: "Zähle rechts zusammen, was übrig ist: 24 + 96 + 192",
                    a: 312,
                    h: "24 + 96 passen gut zusammen.",
                    l: "24 + 96 = 120, und 120 + 192 = 312.",
                  },
                ],
                ende: [
                  "deka-jubelt",
                  "312, genau wie bei 13 · 24! Warum das klappt? 13 = 8 + 4 + 1, das kennst du aus dem <b>Dualsystem</b>. Und 24, 96 und 192 sind 1 · 24, 4 · 24 und 8 · 24.",
                ],
              },
              {
                art: "blatt",
                wort: "Rechne auf Papier",
                titel: "Zeile für Zeile",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Zu b): Die 0 steckt im 1. Faktor. Rechne 5 · 0 und zähle dazu, was du dir gemerkt hast.",
                  "Zu c): Die 0 in 607 bekommt keine eigene Zeile. Häng sie an die erste an.",
                  "Zu d): Wo hört jede von Ham Sters Zeilen auf?",
                ],
                text: [
                  "<b>a)</b> 37 · 24",
                  "<b>b)</b> 408 · 56",
                  "<b>c)</b> 235 · 607",
                  "<b>d)</b> Ham Ster rechnet 45 · 12 und bekommt 135 heraus. Erkläre ihm seinen Fehler und rechne richtig.",
                ],
                kontrolle: {
                  frage: "Zähle das Ergebnis aus a) und das richtige Ergebnis aus d) zusammen:",
                  code: "1428",
                },
                loesung:
                  "<p><b>a)</b> 888 <b>b)</b> 22 848 <b>c)</b> 142 645</p><p><b>d)</b> Er hat 45 + 90 gerechnet. Die 45 sind aber Zehner, also 450 + 90 = 540.</p>",
              },
            ],
          },
          {
            titel: "Fehler finden",
            start:
              "„96 Palmen!“, verkündet Ham Ster und wedelt mit seinem Rechenzettel. Alba dreht eine Runde über dem Feld und landet kopfschüttelnd. So wenige sind das nie im Leben. Aber auf dem Zettel sieht alles ganz ordentlich aus.",
            material: "Papier und Stift, am besten kariert",
            lehrer: { heft: "S. 20, Nr. 4 bis 6" },
            schritte: [
              {
                art: "warm",
                titel: "Fünf schnelle Aufgaben",
                min: 5,
                info: LOS,
                aus: [
                  ["mal"],
                  ["stufen", 1],
                  ["null", 1],
                  ["geteilt"],
                  ["ueberschlag", 1],
                  ["fachwort-mal", 1],
                ],
              },
              {
                art: "entdecken",
                was: "kette",
                titel: "Ham Sters Palmenzettel",
                min: 9,
                info: "Ob ein Ergebnis stimmen kann, siehst du oft auf einen Blick.",
                wer: "ham",
                sagt: "24 · 13? Hab ich schon, sauber in Kästchen. <b>96 Palmen</b> sind es!",
                kette: [
                  {
                    f: "Überschlage mit 20 · 10. Kann 96 stimmen?",
                    b: PUNKT.malbild(24, 13, {
                      falsch: [
                        [24, 4],
                        [72, 4],
                      ],
                      erg: 96,
                    }),
                    w: [
                      "Nein, es müssen mehr als 200 sein.",
                      "Ja, das passt ungefähr.",
                      "Nein, es müssen weniger als 50 sein.",
                    ],
                    a: 0,
                    h: "Wie viel ist 20 · 10? Und sind 24 · 13 mehr oder weniger?",
                    l: "20 · 10 = 200, und beide Zahlen sind in Wirklichkeit noch größer.",
                  },
                  {
                    sagt: ["ham-ups", "Über 200? Aber ich habe doch alles richtig malgenommen!"],
                    f: "Was ist passiert?",
                    b: PUNKT.malbild(24, 13, {
                      falsch: [
                        [24, 4],
                        [72, 4],
                      ],
                      erg: 96,
                    }),
                    w: [
                      "Die 24 steht eine Stelle zu weit rechts.",
                      "24 · 3 ist gar nicht 72.",
                      "24 + 72 ist gar nicht 96.",
                    ],
                    a: 0,
                    h: "Die 24 gehört zur 1 in der 13. Ist das ein Einer oder ein Zehner?",
                    l: "Die 1 in der 13 ist ein Zehner. Die 24 gehört also genau unter die 1.",
                    dann: ["ham", "Ach so, das sind 24 <b>Zehner</b>! Ich rücke die Zeile nach links."],
                  },
                  {
                    sagt: [
                      "alba",
                      "Und wenn es 103 Reihen sind? In der <b>103</b> steckt eine 0. Pass gut auf!",
                    ],
                    f: "24 · 103",
                    art: "mal",
                    z: [24, 103],
                    a: 2472,
                    h: "Die 0 bekommt keine eigene Zeile. Häng sie an die erste Zeile an.",
                    l: "24 · 100 = 2400 und 24 · 3 = 72, zusammen 2472.",
                  },
                ],
                ende: [
                  "deka",
                  "Die 0 ist nichts wert, aber sie <b>hält den Platz frei</b>. Und ein kurzer Überschlag verrät dir, ob alles an der richtigen Stelle steht.",
                ],
              },
              {
                art: "training",
                was: "mal-pruefen",
                titel: "Fehler finden",
                min: 11,
                info: "Erst überschlagen, dann genau hinschauen. So findest du jeden Fehler.",
              },
              {
                art: "training",
                was: "schrift-mal",
                titel: "Schriftlich multiplizieren",
                min: 15,
                info: "Mach dort weiter, wo du in der letzten Stunde aufgehört hast.",
              },
              {
                art: "entdecken",
                was: "kette",
                titel: "Das größte Produkt",
                min: 7,
                zusatz: "Für Schnelle",
                info: "Vier Ziffernkarten, zwei Zahlen. Wie legst du sie?",
                wer: "ham",
                sagt: "Aus <b>2, 3, 4 und 5</b> lege ich zwei zweistellige Zahlen und nehme sie mal. Das Ergebnis soll so groß wie möglich werden!",
                kette: [
                  {
                    f: "Welche zwei Ziffern gehören an die Zehnerstellen?",
                    w: ["5 und 2", "5 und 4", "4 und 3"],
                    a: 1,
                    h: "Was bringt mehr: eine große Ziffer vorn oder hinten?",
                    l: "Die beiden größten gehören nach vorn, zu den Zehnern.",
                  },
                  {
                    f: "52 · 43 oder 53 · 42? Rechne beide aus. Wie heißt das größere Ergebnis?",
                    a: 2236,
                    h: "Rechne schriftlich auf Papier. Die beiden liegen ganz nah beieinander.",
                    x: [[2226, "Das ist 53 · 42. Und 52 · 43?"]],
                    l: "52 · 43 = 2236 und 53 · 42 = 2226.",
                  },
                  {
                    f: "Was ist bei 52 und 43 anders als bei 53 und 42?",
                    w: [
                      "Die beiden Zahlen liegen näher beieinander.",
                      "Ihre Summe ist größer.",
                      "Beide Zahlen sind gerade.",
                    ],
                    a: 0,
                    h: "Berechne beide Male die Summe und die Differenz.",
                    l: "Die Summe ist beide Male 95. Aber 52 − 43 = 9 und 53 − 42 = 11.",
                  },
                ],
                ende: [
                  "alba-jubelt",
                  "Gleiche Summe, aber das Paar, das <b>näher zusammenliegt</b>, gewinnt. Probier es mit 1 · 9, 2 · 8, 3 · 7, 4 · 6 und 5 · 5!",
                ],
              },
              {
                art: "blatt",
                wort: "Rechne auf Papier",
                titel: "Detektivarbeit",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Zu a): Die Umkehrung hilft: 252 : 6.",
                  "Zu b): Jede Zeile gehört zu einer Ziffer. 84 mal wie viel ergibt 336?",
                  "Zu c): Überschlage zuerst: 300 · 24.",
                ],
                text: [
                  "<b>a)</b> Welche zweistellige Zahl fehlt? ▢▢ · 6 = 252",
                  "<b>b)</b> In der Rechnung 84 · ▢▢ heißen die beiden Zeilen 336 und 588. Wie heißt der 2. Faktor?",
                  "<b>c)</b> Ham Ster rechnet 306 · 24 und bekommt 864 heraus. Was hat er vergessen? Rechne richtig.",
                  "<b>d)</b> Ein Jahr hat 365 Tage, jeder Tag 24 Stunden. Wie viele Stunden hat ein Jahr?",
                ],
                kontrolle: { frage: "Zähle die fehlenden Zahlen aus a) und b) zusammen:", code: "89" },
                loesung:
                  "<p><b>a)</b> 42 <b>b)</b> 47, denn 84 · 4 = 336 und 84 · 7 = 588</p><p><b>c)</b> Er hat die 0 in der 306 vergessen und 36 · 24 gerechnet. Richtig ist 7344.</p><p><b>d)</b> 365 · 24 = 8760 Stunden</p>",
              },
            ],
          },
        ],
      },

      {
        titel: "4.4 Schriftlich dividieren",
        ohne: true,
        bild: B + "nat-21.svg",
        stunden: [
          {
            titel: "In großen Paketen",
            start:
              "Erntezeit! 3720 Kokosnüsse liegen am Strand, und zwölf Boote warten. „Eine für dich, eine für dich, eine für dich“, beginnt Ham Ster und läuft von Boot zu Boot. Alba überschlägt kurz, wie lange das dauern wird, und hält sich den Flügel vors Gesicht.",
            material: "Papier und Stift, am besten kariert",
            lehrer: { heft: "S. 19, Nr. 3" },
            schritte: [
              {
                art: "warm",
                titel: "Fünf schnelle Aufgaben",
                min: 5,
                info: LOS,
                aus: [["geteilt"], ["geteilt"], ["mal"], ["stufen", 1], ["umkehr-mal", 0], ["umkehr-mal", 1]],
              },
              {
                art: "entdecken",
                was: "pakete",
                titel: "Zwölf Boote warten",
                min: 12,
                info: "Verteile gerecht und mit möglichst wenigen Schritten.",
              },
              {
                art: "heftseite",
                titel: "Für deinen Hefter",
                min: 10,
                info: HEFTER,
                ueber: "Schriftlich dividieren",
                zeilen: [
                  {
                    kasten: [
                      "Fang [[vorn|hinten]] an: Wie oft passt der {p:Divisor} in die ersten Ziffern?",
                      "Dann immer wieder: {b:malnehmen}, {b:abziehen}, die nächste Ziffer [[herunterholen|streichen]].",
                      "Passt der Divisor einmal gar nicht hinein, kommt eine [[0|1]] ins Ergebnis.",
                    ],
                  },
                  { bild: PUNKT.teilbild(4368, 42) },
                  { bsp: ["Probe: 104 · 42 = [[4368|4638]]"] },
                ],
              },
              {
                art: "training",
                was: "schrift-geteilt",
                titel: "Schriftlich dividieren",
                min: 14,
                info: "Der Satz über den Kästchen sagt dir, was als Nächstes kommt.",
              },
              {
                art: "kino",
                titel: "Schriftlich rechnen",
                min: 5,
                zusatz: NOCHMAL,
                info: "Dasselbe Video wie in 4.3. Diesmal brauchst du das Dividieren.",
                film: V.punkt,
              },
              {
                art: "entdecken",
                was: "kette",
                titel: "Eine Million Sekunden",
                min: 7,
                zusatz: "Für Schnelle",
                info: "Schätze zuerst: Sind das ein paar Stunden, ein paar Tage oder ein paar Jahre?",
                wer: "ham-denkt",
                sagt: "In <b>einer Million Sekunden</b> gibt es wieder Geburtstagskuchen. Wie lange muss ich denn noch warten?",
                kette: [
                  {
                    f: "Wie viele Sekunden hat eine Stunde?",
                    a: 3600,
                    h: "Eine Stunde hat 60 Minuten, und jede Minute hat 60 Sekunden.",
                    x: [[60, "Das sind die Minuten. Jede davon hat 60 Sekunden."]],
                    l: "60 · 60 = 3600",
                  },
                  {
                    f: "Und wie viele Sekunden hat ein ganzer Tag?",
                    a: 86400,
                    h: "Ein Tag hat 24 Stunden. Rechne 3600 · 24 schriftlich.",
                    l: "3600 · 24 = 86 400",
                  },
                  {
                    f: "Wie viele ganze Tage stecken in 1 000 000 Sekunden?",
                    a: 11,
                    h: "Probier es mit der Probe: Wie viel ist 10 · 86 400, wie viel 11 · 86 400, wie viel 12 · 86 400?",
                    x: [[12, "12 · 86 400 = 1 036 800. Das ist schon ein bisschen zu viel."]],
                    l: "11 · 86 400 = 950 400 passt noch, 12 · 86 400 = 1 036 800 ist zu viel.",
                  },
                ],
                ende: [
                  "alba",
                  "Knapp zwölf Tage, das hältst du aus! Auf eine <b>Milliarde</b> Sekunden müsstest du fast 32 Jahre warten.",
                ],
              },
              {
                art: "blatt",
                wort: "Rechne auf Papier",
                titel: "Gerecht verteilt",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Fang vorn an: Wie viele Ziffern brauchst du, damit der Divisor hineinpasst?",
                  "Zu c): Überschlage mit 40 statt 36.",
                ],
                text: [
                  "<b>a)</b> 952 : 7",
                  "<b>b)</b> 3444 : 12",
                  "<b>c)</b> 8892 : 36",
                  "<b>d)</b> Mach zu jeder Aufgabe die Probe.",
                  "<b>e)</b> 1260 Flaschen Saft kommen in Kisten. In jede passen 15 Flaschen. Wie viele Kisten sind das?",
                ],
                kontrolle: { frage: "Zähle deine Ergebnisse aus a) und e) zusammen:", code: "220" },
                loesung:
                  "<p><b>a)</b> 136 <b>b)</b> 287 <b>c)</b> 247</p><p><b>d)</b> 136 · 7 = 952, 287 · 12 = 3444, 247 · 36 = 8892</p><p><b>e)</b> 1260 : 15 = 84 Kisten</p>",
              },
            ],
          },
          {
            titel: "Nullen und Reste",
            start:
              "„2412 durch 12? Das sind 21!“, ruft Ham Ster. Deka tippt mit der Schere auf seinen Zettel. „Dann hätte jedes der zwölf Boote nur 21 Kokosnüsse bekommen. Und wo sind die vielen anderen geblieben?“",
            material: "Papier und Stift, am besten kariert",
            lehrer: { heft: "S. 19, Nr. 3, und S. 20, Nr. 6" },
            schritte: [
              {
                art: "warm",
                titel: "Fünf schnelle Aufgaben",
                min: 5,
                info: LOS,
                aus: [
                  ["geteilt"],
                  ["stufen", 1],
                  ["null", 1],
                  ["mal"],
                  ["umkehr-mal", 1],
                  ["mal-pruefen", 0],
                ],
              },
              {
                art: "entdecken",
                was: "kette",
                titel: "Die verschwundene 0",
                min: 9,
                info: "Mit der Probe merkst du sofort, ob etwas fehlt.",
                wer: "ham",
                sagt: "<b>2412 : 12</b>: Die 12 passt 2-mal in die 24 und dann noch 1-mal in die 12. Macht 21!",
                kette: [
                  {
                    f: "Mach die Probe: Wie viel ist 21 · 12?",
                    a: 252,
                    h: "20 · 12 = 240, und dann noch einmal 12.",
                    l: "21 · 12 = 252. Das ist viel weniger als 2412.",
                    dann: ["alba", "252 statt 2412! Da muss unterwegs etwas verloren gegangen sein."],
                  },
                  {
                    sagt: [
                      "deka",
                      "Rechne ganz langsam mit. Was machst du, wenn du nur die <b>1</b> heruntergeholt hast?",
                    ],
                    f: "2412 : 12",
                    art: "geteilt",
                    z: [2412, 12],
                    a: 201,
                    h: "Passt die 12 in die 1? Nein, also 0-mal. Diese 0 gehört ins Ergebnis.",
                    l: "24 : 12 = 2, dann passt die 12 nicht in die 1, also 0, und zuletzt 12 : 12 = 1. Es sind 201.",
                  },
                  {
                    sagt: [
                      "ham-denkt",
                      "Und wenn es gar nicht aufgeht? Zum Beispiel <b>1000</b> Nüsse für 12 Boote?",
                    ],
                    f: "1000 : 12 mit Rest",
                    art: "geteilt",
                    z: [1000, 12],
                    a: 83,
                    h: "Die 12 passt 8-mal in die 100. Was bleibt, wenn du die letzte 0 geholt hast?",
                    l: "100 : 12 = 8 Rest 4, und 40 : 12 = 3 Rest 4.",
                  },
                ],
                ende: [
                  "deka-jubelt",
                  "83 Rest 4. Auch dafür gibt es eine Probe: 83 · 12 = 996, und 996 + 4 = <b>1000</b>. Der Rest ist immer kleiner als der Divisor.",
                ],
              },
              {
                art: "training",
                was: "geteilt-null",
                titel: "Nullen und Reste",
                min: 12,
                info: "Passt es nicht hinein? Dann gehört eine 0 ins Ergebnis.",
              },
              {
                art: "training",
                was: "teil-pruefen",
                titel: "Kann das stimmen?",
                min: 7,
                info: "Wie viele Stellen muss das Ergebnis haben? Das siehst du schon vor dem Rechnen.",
              },
              {
                art: "training",
                was: "rest",
                titel: "Und was ist mit dem Rest?",
                min: 8,
                info: "Manchmal zählt der Rest mit, manchmal nicht. Lies genau!",
              },
              {
                art: "entdecken",
                was: "kette",
                titel: "Die Zauberzahl 1001",
                min: 8,
                zusatz: "Für Schnelle",
                info: "Ein Trick, mit dem du zu Hause alle verblüffst.",
                wer: "alba",
                sagt: "Denk dir eine dreistellige Zahl und schreib sie zweimal hintereinander, zum Beispiel <b>350 350</b>. Die teile ich dreimal, und nie bleibt ein Rest!",
                kette: [
                  {
                    f: "350 350 : 7",
                    art: "geteilt",
                    z: [350350, 7],
                    a: 50050,
                    h: "Fang mit der 35 an. Und vergiss die Nullen im Ergebnis nicht.",
                    l: "350 350 : 7 = 50 050",
                  },
                  {
                    f: "50 050 : 11",
                    art: "geteilt",
                    z: [50050, 11],
                    a: 4550,
                    h: "Die 11 passt 4-mal in die 50.",
                    l: "50 050 : 11 = 4550",
                  },
                  {
                    f: "4550 : 13",
                    art: "geteilt",
                    z: [4550, 13],
                    a: 350,
                    h: "Die 13 passt 3-mal in die 45.",
                    l: "4550 : 13 = 350",
                  },
                ],
                ende: [
                  "alba-jubelt",
                  "Die 350 ist wieder da! Das Geheimnis: 7 · 11 · 13 = <b>1001</b>, und 350 · 1001 = 350 350. Probier es mit deiner eigenen Zahl.",
                ],
              },
              {
                art: "blatt",
                wort: "Rechne auf Papier",
                titel: "Ganz oder mit Rest",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Zu a) und b): In beiden Ergebnissen steckt eine 0.",
                  "Zu d): Rechne rückwärts: erst malnehmen, dann kommt der Rest dazu.",
                  "Zu e): Nach 7 Tagen ist wieder derselbe Wochentag.",
                ],
                text: [
                  "<b>a)</b> 4816 : 16",
                  "<b>b)</b> 9180 : 45",
                  "<b>c)</b> 5000 : 23 mit Rest",
                  "<b>d)</b> Beim Teilen durch 14 kommt 25 Rest 6 heraus. Welche Zahl wurde geteilt?",
                  "<b>e)</b> Welcher Wochentag ist heute in 1000 Tagen?",
                ],
                kontrolle: { frage: "Zähle deine Ergebnisse aus a) und b) zusammen:", code: "505" },
                loesung:
                  "<p><b>a)</b> 301 <b>b)</b> 204 <b>c)</b> 217 Rest 9</p><p><b>d)</b> 25 · 14 + 6 = 356</p><p><b>e)</b> 1000 : 7 = 142 Rest 6. Es ist der Wochentag, der heute in 6 Tagen ist, also der von gestern.</p>",
              },
            ],
          },
        ],
      },

      {
        titel: "4.5 Punkt vor Strich",
        ohne: true,
        bild: B + "nat-22.svg",
        start:
          "Ein Schein und drei Münzen: Ham Ster zählt sein Geld mit dem Rechenausdruck 5 + 3 · 2. „Sechzehn Euro!“, jubelt er und plant schon ein Festessen. Deka schaut in den Geldbeutel und ist sich da gar nicht so sicher.",
        material: "Papier und Stift",
        lehrer: { heft: "S. 21, Nr. 1, 2 und 4, und S. 22, Nr. 7" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [["mal"], ["plus"], ["geteilt"], ["minus"], ["klammern", 0], ["fachwort-mal", 1]],
          },
          { art: "entdecken", was: "schein", titel: "Ein Schein und drei Münzen", min: 10, info: RATE },
          {
            art: "heftseite",
            titel: "Für deinen Hefter",
            min: 9,
            info: HEFTER,
            ueber: "Punkt vor Strich",
            zeilen: [
              {
                kasten: [
                  "Zuerst kommt, was in der {b:Klammer} steht, die innere vor der äußeren.",
                  "Dann kommt {p:Punkt}, also [[· und :|+ und −]].",
                  "Zuletzt kommt {g:Strich}, also [[+ und −|· und :]].",
                  "Sonst rechnest du [[von links nach rechts|von rechts nach links]].",
                ],
              },
              { bsp: ["40 − (8 + 4) · 3", "= 40 − [[12|4]] · 3", "= 40 − 36 = [[4|84]]"] },
            ],
          },
          {
            art: "training",
            was: "punkt-strich",
            titel: "Punkt vor Strich",
            min: 10,
            info: "Schreib Zeile für Zeile auf Papier mit. Was noch nicht dran ist, schreibst du ab.",
          },
          { art: "training", was: "klammer-punkt", titel: "Klammer oder nicht?", min: 9, info: STERNE },
          {
            art: "kino",
            titel: "PoKlaPS",
            min: 5,
            zusatz: NOCHMAL,
            info: "Eine Eselsbrücke für die Reihenfolge. Potenzen kennst du noch nicht, die kommen auf Kap Hoch dran.",
            film: V.poklaps,
          },
          {
            art: "entdecken",
            was: "vierer",
            titel: "Vier Vieren",
            min: 8,
            zusatz: "Für Schnelle",
            info: "Vier gleiche Ziffern, und trotzdem kommt jedes Mal etwas anderes heraus.",
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Immer der Reihe nach",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Unterstreiche in jeder Zeile, was als Nächstes dran ist.",
              "Zu d): Ohne Klammer kommt 43 heraus. Welcher Strich soll vor einem Punkt dran sein?",
            ],
            text: [
              "<b>a)</b> 72 − 8 · 6",
              "<b>b)</b> (72 − 8) : 4 + 9",
              "<b>c)</b> 5 · [60 − (13 + 17)]",
              "<b>d)</b> Setze eine Klammer, damit es stimmt: 6 + 4 · 10 − 3 = 97",
              "<b>e)</b> Erfinde eine kleine Einkaufsgeschichte, zu der 4 · 3 + 2 passt.",
            ],
            kontrolle: { frage: "Zähle deine Ergebnisse aus a), b) und c) zusammen:", code: "199" },
            loesung:
              "<p><b>a)</b> 72 − 48 = 24</p><p><b>b)</b> 64 : 4 + 9 = 16 + 9 = 25</p><p><b>c)</b> 5 · [60 − 30] = 5 · 30 = 150</p><p><b>d)</b> (6 + 4) · 10 − 3 = 97</p><p><b>e)</b> Zum Beispiel: Vier Hefte zu je 3 € und ein Stift für 2 €.</p>",
          },
        ],
      },

      {
        titel: "4.6 Vorteilhaft multiplizieren",
        ohne: true,
        bild: B + "nat-23.svg",
        start:
          "Im Laderaum hängen vier Netze, in jedem stecken 17 Beutel, und in jedem Beutel sind 25 Nüsse. Ham Ster holt Papier und Stift. „1700“, sagt Alba, ohne auch nur hinzuschauen. Wie macht sie das bloß?",
        material: "Papier und Stift",
        lehrer: { heft: "S. 18" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [["mal"], ["geteilt"], ["freunde", 0], ["stufen", 0], ["punkt-strich", 0], ["fast-rund", 0]],
          },
          { art: "entdecken", was: "wege", titel: "Drei Wege", min: 11, info: RATE },
          {
            art: "kino",
            titel: "Dieselben Gesetze beim Malnehmen",
            min: 4,
            info: "Den Anfang kennst du aus 3.4. Jetzt kommt der Teil zum Multiplizieren. Lies zuerst die Fragen.",
            film: V.vorteil,
            von: 123,
            fragen: [
              ["Welche beiden Zahlen nimmst du bei 25 · 13 · 4 · 2 zuerst?", ["*25 und 4", "25 und 13"]],
              ["Welche Zahl ist der passende Partner zu 125?", ["4", "*8"]],
              [
                "Darf man auch beim Dividieren die Zahlen tauschen?",
                ["Ja, das geht immer.", "*Nein, da kommt etwas anderes heraus."],
              ],
            ],
          },
          {
            art: "heftseite",
            titel: "Für deinen Hefter",
            min: 9,
            info: HEFTER,
            ueber: "Vorteilhaft multiplizieren",
            zeilen: [
              {
                kasten: [
                  "{b:Kommutativgesetz}: Beim Multiplizieren darfst du die Faktoren [[vertauschen|weglassen]].",
                  "{g:Assoziativgesetz}: Beim Multiplizieren darfst du Klammern [[setzen, wo du willst|nur vorn setzen]].",
                  "Beim {p:Dividieren} gelten beide Gesetze [[nicht|auch]].",
                ],
              },
              {
                bsp: [
                  "4 · 17 · 25 = (4 · 25) · 17",
                  "= 100 · 17 = [[1700|170]]",
                  "{b:Partner}: 2 · 5 = 10, 4 · 25 = 100, 8 · 125 = [[1000|100]]",
                ],
              },
            ],
          },
          {
            art: "training",
            was: "freunde-mal",
            titel: "Passende Partner",
            min: 15,
            info: "Bei ★★★ versteckt sich der Partner. Dann musst du eine Zahl zerlegen.",
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Nullen zählen",
            min: 6,
            zusatz: "Für Schnelle",
            info: "Ganz ohne Ausrechnen, nur mit Nachdenken.",
            wer: "alba",
            sagt: "1 · 2 · 3 · 4 · 5 ergibt 120. Hinten steht <b>eine Null</b>. Und wie viele Nullen stehen hinten bei 1 · 2 · 3 · … · 10?",
            kette: [
              {
                f: "Wie viele Nullen hat 1 · 2 · 3 · … · 10 am Ende?",
                a: 2,
                h: "Jede Null braucht ein Paar 2 · 5. In welchen Zahlen von 1 bis 10 steckt eine 5?",
                x: [[1, "Denk auch an die 10 selbst."]],
                l: "Eine 5 steckt in der 5 und in der 10, das gibt zwei Nullen. Ausgerechnet sind es 3 628 800.",
              },
              {
                f: "Und 1 · 2 · 3 · … · 20?",
                a: 4,
                h: "Zähle die Zahlen, in denen eine 5 steckt: 5, 10 und so weiter.",
                l: "5, 10, 15 und 20: Das sind vier Fünfer, also vier Nullen.",
              },
              {
                f: "Und 1 · 2 · 3 · … · 25?",
                a: 6,
                h: "Vorsicht bei der 25: 25 = 5 · 5.",
                x: [[5, "Fast! In der 25 stecken gleich zwei Fünfer."]],
                l: "5, 10, 15, 20 und in der 25 gleich zwei: Das sind sechs Nullen.",
              },
            ],
            ende: [
              "alba-jubelt",
              "Keine einzige Malaufgabe gerechnet und trotzdem gewusst! Zweier gibt es übrigens immer genug, es kommt nur auf die <b>Fünfer</b> an.",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne im Kopf",
            titel: "Partner gesucht",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Unterstreiche Partner in derselben Farbe: 2 und 5, 4 und 25, 8 und 125.",
              "Zu d): 36 = 9 · 4",
            ],
            text: [
              "<b>a)</b> 5 · 37 · 20",
              "<b>b)</b> 125 · 9 · 8",
              "<b>c)</b> 2 · 13 · 2 · 25",
              "<b>d)</b> 36 · 25",
              "<b>e)</b> Ist 48 : 8 : 2 dasselbe wie 48 : (8 : 2)? Rechne beides aus.",
            ],
            kontrolle: { frage: "Zähle deine Ergebnisse aus a) und d) zusammen:", code: "4600" },
            loesung:
              "<p><b>a)</b> 100 · 37 = 3700 <b>b)</b> 1000 · 9 = 9000 <b>c)</b> 100 · 13 = 1300 <b>d)</b> 9 · 100 = 900</p><p><b>e)</b> Nein: 48 : 8 : 2 = 3, aber 48 : (8 : 2) = 12.</p>",
          },
        ],
      },

      {
        titel: "4.7 Distributivgesetz",
        ohne: true,
        bild: B + "nat-24.svg",
        stunden: [
          {
            titel: "Zwei Wege",
            start:
              "Deka fliest den Boden der Kombüse: sechs Reihen, links rote Kacheln, rechts weiße. Ham Ster zählt zuerst die roten, dann die weißen. Alba sagt sofort: „60.“ Die Farben haben sie überhaupt nicht interessiert.",
            material: "Papier und Stift",
            lehrer: { heft: "S. 18 und S. 21, Nr. 1 und 3" },
            schritte: [
              {
                art: "warm",
                titel: "Fünf schnelle Aufgaben",
                min: 5,
                info: LOS,
                aus: [
                  ["mal"],
                  ["geteilt"],
                  ["punkt-strich", 0],
                  ["freunde-mal", 0],
                  ["stufen", 0],
                  ["fast-rund", 0],
                ],
              },
              { art: "entdecken", was: "kacheln", titel: "Rot und weiß", min: 11, info: RATE },
              {
                art: "heftseite",
                titel: "Für deinen Hefter",
                min: 9,
                info: HEFTER,
                ueber: "Distributivgesetz",
                zeilen: [
                  {
                    kasten: [
                      "Ein Faktor vor der {b:Klammer} gehört zu [[jeder Zahl|der ersten Zahl]] in der Klammer:",
                      "6 · (7 + 3) = 6 · 7 + 6 · [[3|7]]",
                      "Das geht auch bei {p:Minus} und beim {g:Dividieren}:",
                      "(60 − 12) : 6 = 60 : 6 − [[12 : 6|12]]",
                    ],
                  },
                  {
                    bsp: [
                      "Ohne Klammer leichter: 7 · 98 = 7 · 100 − 7 · 2 = [[686|698]]",
                      "Mit Klammer leichter: 17 · 6 + 17 · 4 = 17 · 10 = [[170|340]]",
                    ],
                  },
                ],
              },
              {
                art: "training",
                was: "verteilen",
                titel: "Mit und ohne Klammer",
                min: 15,
                info: "Such dir immer den Weg aus, der im Kopf leichter geht.",
              },
              {
                art: "kino",
                titel: "Distributivgesetz",
                min: 7,
                zusatz: NOCHMAL,
                info: "Das Gesetz hinter den zwei Wegen, noch einmal in Ruhe.",
                film: V.verteilen,
              },
              {
                art: "entdecken",
                was: "kette",
                titel: "Fast zwanzig mal zwanzig",
                min: 6,
                zusatz: "Für Schnelle",
                info: "Ein Muster, mit dem du auch große Aufgaben im Kopf schaffst.",
                wer: "deka",
                sagt: "20 · 20 = 400, das ist leicht. Jetzt geht die eine Zahl einen Schritt zurück und die andere einen vor: <b>19 · 21</b>.",
                kette: [
                  {
                    f: "Wie viel ist 19 · 21?",
                    a: 399,
                    h: "19 · 21 sind 19 · 20 und noch einmal 19.",
                    x: [[400, "Fast! Es ist nicht ganz so viel wie 20 · 20."]],
                    l: "19 · 20 = 380, und 380 + 19 = 399.",
                  },
                  {
                    f: "Und 18 · 22?",
                    a: 396,
                    h: "18 · 20 = 360, dazu kommt 18 · 2.",
                    l: "360 + 36 = 396",
                  },
                  {
                    sagt: [
                      "deka-denkt",
                      "Zu 400 fehlte zuerst 1, dann fehlten 4. Siehst du, wie es weitergeht?",
                    ],
                    f: "Wie viel ist wohl 17 · 23? Vermute zuerst!",
                    a: 391,
                    h: "1 = 1 · 1 und 4 = 2 · 2. Wie viel fehlt dann bei drei Schritten?",
                    x: [
                      [393, "Es fehlen nicht 7, sondern 3 · 3."],
                      [392, "Es fehlen nicht 8. Schau: 1 = 1 · 1, 4 = 2 · 2 und dann?"],
                    ],
                    l: "Es fehlen 3 · 3 = 9, also 400 − 9 = 391.",
                  },
                ],
                ende: [
                  "deka-jubelt",
                  "1, 4, 9: Das sind <b>Quadratzahlen</b>. Mit dem Trick schaffst du auch 29 · 31 oder 48 · 52. Auf Kap Hoch geht es damit weiter.",
                ],
              },
              {
                art: "blatt",
                wort: "Rechne im Kopf",
                titel: "Bequeme Wege",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Zu a) und b): Rechne mit der nächsten Hunderterzahl und gleiche dann aus.",
                  "Zu d): Zerlege 546 in 540 + 6.",
                ],
                text: [
                  "<b>a)</b> 8 · 99",
                  "<b>b)</b> 6 · 205",
                  "<b>c)</b> 23 · 7 + 23 · 3",
                  "<b>d)</b> 546 : 6",
                  "<b>e)</b> Zeichne ein Rechteck aus Kästchen, das zu 4 · (5 + 3) passt. Male die beiden Teile verschieden an und schreibe beide Rechnungen dazu.",
                ],
                kontrolle: { frage: "Zähle deine Ergebnisse aus a) und c) zusammen:", code: "1022" },
                loesung:
                  "<p><b>a)</b> 800 − 8 = 792 <b>b)</b> 1200 + 30 = 1230 <b>c)</b> 23 · 10 = 230 <b>d)</b> 90 + 1 = 91</p><p><b>e)</b> 4 Reihen mit je 8 Kästchen: 4 · 8 = 32 und 4 · 5 + 4 · 3 = 20 + 12 = 32</p>",
              },
            ],
          },
          {
            titel: "Das Malkreuz",
            start:
              "„11 · 23? Das sind 253“, sagt Alba, noch bevor Ham Ster seinen Stift gefunden hat. „Und 11 · 34 sind 374.“ Ham Ster ist sich sicher: Da steckt ein Trick dahinter. Und den will er haben!",
            material: "Papier und Stift",
            lehrer: { heft: "S. 22, Nr. 6 und 8" },
            schritte: [
              {
                art: "warm",
                titel: "Fünf schnelle Aufgaben",
                min: 5,
                info: LOS,
                aus: [
                  ["mal"],
                  ["verteilen", 0],
                  ["verteilen", 1],
                  ["stufen", 1],
                  ["freunde-mal", 0],
                  ["punkt-strich", 0],
                ],
              },
              {
                art: "entdecken",
                was: "kette",
                titel: "Mal 11 im Kopf",
                min: 9,
                info: "Schau dir die Ergebnisse genau an. Der Trick steckt in der Mitte.",
                wer: "alba",
                sagt: "11 · 23 = <b>253</b>. Die 2 und die 3 stehen außen. Und in der Mitte? Probier es mit der nächsten Aufgabe!",
                kette: [
                  {
                    f: "11 · 34 = ?",
                    a: 374,
                    h: "11 · 34 sind zehn 34er und noch einer: 340 + 34.",
                    l: "340 + 34 = 374",
                    dann: ["alba", "11 · 23 = <b>253</b> und 11 · 34 = <b>374</b>. Siehst du es schon?"],
                  },
                  {
                    f: "Woher kommt die Ziffer in der Mitte?",
                    w: [
                      "Sie ist die Summe der beiden Ziffern außen.",
                      "Sie ist immer um 1 kleiner als die letzte Ziffer.",
                      "Sie ist immer ungerade.",
                    ],
                    a: 0,
                    h: "Schreib 340 und 34 untereinander. Welche Ziffern treffen sich bei den Zehnern?",
                    l: "Bei den Zehnern stehen die 4 aus 340 und die 3 aus 34 übereinander: 4 + 3 = 7.",
                  },
                  {
                    sagt: [
                      "ham",
                      "Das kann ich auch! 11 · 58: Außen 5 und 8, in der Mitte 13. Also <b>5138</b>!",
                    ],
                    f: "Wie viel ist 11 · 58 wirklich?",
                    a: 638,
                    h: "In eine Stelle passt keine 13. Was machst du beim Addieren, wenn mehr als 9 herauskommt?",
                    x: [[5138, "Überschlage: 10 · 58 sind 580. Die 13 braucht einen Übertrag."]],
                    l: "580 + 58 = 638. Von der 13 bleibt die 3, und die 1 wandert als Übertrag zur 5.",
                  },
                  {
                    sagt: [
                      "alba-denkt",
                      "Mal 99 geht genauso flott. Ich rechne einfach mit 100 und nehme etwas weg.",
                    ],
                    f: "99 · 34 = ?",
                    a: 3366,
                    h: "Hundert 34er sind 3400. Wie viele 34er sind das zu viel?",
                    x: [[3399, "Du hast nur 1 abgezogen. Es ist aber ein ganzer 34er zu viel."]],
                    l: "3400 − 34 = 3366",
                  },
                ],
                ende: [
                  "deka",
                  "11 = 10 + 1 und 99 = 100 − 1. Hinter beiden Tricks steckt das <b>Distributivgesetz</b>. Im Malkreuz zerlegst du gleich beide Zahlen.",
                ],
              },
              {
                art: "training",
                was: "malkreuz",
                titel: "Malkreuz",
                min: 12,
                info: "Zerlegen, vier kleine Aufgaben, zusammenzählen. Die Felder kennst du vom Palmenfeld.",
              },
              {
                art: "training",
                was: "verteilen",
                titel: "Mit und ohne Klammer",
                min: 8,
                info: "Mach dort weiter, wo du in der letzten Stunde aufgehört hast.",
              },
              {
                art: "training",
                was: "punkt-strich",
                eintrag: 22, // Punkt vor Strich
                titel: "Punkt vor Strich",
                min: 7,
                info: "Zur Wiederholung: Klammer, dann Punkt, dann Strich.",
              },
              {
                art: "entdecken",
                was: "kette",
                titel: "Zahlen mit einer 5 am Ende",
                min: 6,
                zusatz: "Für Schnelle",
                info: "Diesen Trick kennt kaum jemand.",
                wer: "alba",
                sagt: "<b>25 · 25 = 625</b>. Vorn 2 · 3 = 6, hinten immer 25. So rechne ich jede Zahl mal sich selbst, wenn sie mit 5 aufhört!",
                kette: [
                  {
                    f: "35 · 35 = ?",
                    a: 1225,
                    h: "Vorn steht die 3. Nimm sie mal ihren Nachfolger, und häng 25 an.",
                    x: [[925, "3 · 3 wären 9. Nimm die 3 mal ihren Nachfolger."]],
                    l: "3 · 4 = 12, dahinter 25: 1225.",
                  },
                  {
                    f: "65 · 65 = ?",
                    a: 4225,
                    h: "6 mal der Nachfolger von 6.",
                    l: "6 · 7 = 42, dahinter 25: 4225.",
                  },
                  {
                    f: "Im Malkreuz zu 35 · 35 stehen zwei gleiche Felder. Wie viel steht in jedem?",
                    b: PUNKT.kreuz({
                      x: [30, 5],
                      y: [30, 5],
                      offen: ["1,2", "2,1", "1,3", "2,3", "3,1", "3,2", "3,3"],
                    }),
                    a: 150,
                    h: "Oben rechts und unten links: 30 · 5.",
                    l: "30 · 5 = 150, zweimal sind das 300. Zusammen 900 + 300 + 25 = 1225.",
                  },
                ],
                ende: [
                  "alba-jubelt",
                  "Die beiden Felder ergeben zusammen noch einmal 300, also <b>30 · 10</b>. Deshalb wird aus 30 · 30 auf einmal 30 · 40, und 25 kommen dazu.",
                ],
              },
              {
                art: "blatt",
                wort: "Rechne auf Papier",
                titel: "Zerlegt und zusammengesetzt",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Zu a): Zerlege in 40 + 6 und 20 + 3.",
                  "Zu d): Das größte Feld ist Zehner mal Zehner, das kleinste Einer mal Einer.",
                ],
                text: [
                  "<b>a)</b> Zeichne das Malkreuz zu 46 · 23 und rechne aus.",
                  "<b>b)</b> 11 · 72 im Kopf",
                  "<b>c)</b> 99 · 25 im Kopf",
                  "<b>d)</b> In einem Malkreuz stehen in den vier Feldern 600, 90, 80 und 12. Oben steht 20 und 3. Welche Malaufgabe ist das?",
                ],
                kontrolle: { frage: "Zähle deine Ergebnisse aus a) und b) zusammen:", code: "1850" },
                loesung:
                  "<p><b>a)</b> 800 + 120 + 120 + 18 = 1058</p><p><b>b)</b> 792 <b>c)</b> 2500 − 25 = 2475</p><p><b>d)</b> 23 · 34 = 782, denn 20 · 30 = 600, 3 · 30 = 90, 20 · 4 = 80 und 3 · 4 = 12.</p>",
              },
            ],
          },
        ],
      },

      {
        titel: "4.8 Sachaufgaben",
        ohne: true,
        bild: B + "nat-25.svg",
        eintrag: 22, // Punkt vor Strich
        start:
          "Ein Windstoß fegt über die Mole und reißt Dekas Rechengeschichte in vier Streifen. Ham Ster springt hinterher und fängt sie alle. Jetzt sind sie aber durcheinander. Womit fängt die Geschichte an?",
        material: "Papier und Stift",
        lehrer: { heft: "S. 21, Nr. 2" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [
              ["mal"],
              ["geteilt"],
              ["punkt-strich", 1],
              ["stufen", 0],
              ["verteilen", 1],
              ["fachwort-mal", 1],
            ],
          },
          {
            art: "entdecken",
            was: "geschichte",
            titel: "Die zerrissene Geschichte",
            min: 9,
            info: "Was ist zuerst passiert, was danach? So rechnest du es auch.",
          },
          {
            art: "training",
            was: "text-punkt",
            eintrag: 18, // Produkt und Quotient
            titel: "Vom Text zur Rechnung",
            min: 10,
            info: "Das erste Wort sagt, was ganz am Ende gerechnet wird.",
          },
          {
            art: "training",
            was: "sach-punkt",
            titel: "Sachaufgaben",
            min: 16,
            info: "Lies zweimal. Was passiert nacheinander? Nicht jede Zahl im Text brauchst du.",
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Dein Herz schlägt mit",
            min: 7,
            zusatz: "Für Schnelle",
            info: "Leg zwei Finger ans Handgelenk und zähle mit. Spürst du den Puls?",
            wer: "deka",
            sagt: "Mein Herz klopft vor jeder Rechnung. Deines schlägt ungefähr <b>80-mal in der Minute</b>, wenn du ruhig dasitzt.",
            kette: [
              {
                f: "Wie oft schlägt es dann in einer Stunde?",
                a: 4800,
                h: "Eine Stunde hat 60 Minuten.",
                l: "80 · 60 = 4800",
              },
              {
                f: "Und an einem ganzen Tag?",
                a: 115200,
                h: "Ein Tag hat 24 Stunden. Rechne 4800 · 24 schriftlich.",
                l: "4800 · 24 = 115 200",
              },
              {
                f: "An welchem Tag schlägt es zum millionsten Mal?",
                w: ["am 5. Tag", "am 9. Tag", "am 20. Tag", "am 100. Tag"],
                a: 1,
                h: "Überschlage: Wie oft passen 115 200 in 1 000 000?",
                l: "Nach 8 Tagen sind es 921 600 Schläge, nach 9 Tagen schon 1 036 800.",
              },
            ],
            ende: [
              "deka-jubelt",
              "Eine Million Schläge in gerade einmal <b>neun Tagen</b>, ganz ohne dass du daran denken musst. Ein fleißiger Muskel!",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Rechengeschichten",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Schreib zu jeder Aufgabe auf, was nacheinander passiert.",
              "Zu c): Wie viele Gruppen werden es? Danach kommen die Bälle.",
            ],
            text: [
              "<b>a)</b> Eine Fähre fährt 6-mal am Tag. Jedes Mal können 145 Leute mitfahren. Wie viele sind das an einem Tag höchstens?",
              "<b>b)</b> Ham Ster kauft 12 Ananas zu je 3 € und 5 Melonen zu je 4 €. Er zahlt mit 100 €. Wie viel bekommt er zurück?",
              "<b>c)</b> 252 Kinder bilden Gruppen zu je 12. Jede Gruppe bekommt 2 Bälle. Wie viele Bälle braucht man?",
              "<b>d)</b> Erfinde eine Geschichte, zu der (30 − 6) : 4 passt.",
            ],
            kontrolle: { frage: "Zähle deine Ergebnisse aus b) und c) zusammen:", code: "86" },
            loesung:
              "<p><b>a)</b> 145 · 6 = 870 Leute</p><p><b>b)</b> 12 · 3 + 5 · 4 = 56, und 100 − 56 = 44 €</p><p><b>c)</b> 252 : 12 = 21 Gruppen, und 21 · 2 = 42 Bälle</p><p><b>d)</b> Zum Beispiel: Von 30 Keksen sind 6 zerbrochen. Den Rest teilen sich 4 Kinder.</p>",
          },
        ],
      },

      {
        titel: "4.9 Ankerplatz",
        ohne: true,
        bild: B + "nat-26.svg",
        start:
          "Der Anker rauscht ins türkisblaue Wasser. Ein Stück vor, ein Stück zurück, und die „Plusminus“ liegt ruhig in der Lagune. Zeit für den großen Bordcheck: Sitzen Mal und Geteilt? Am Horizont wartet schon Kap Hoch.",
        material: "Papier und Stift",
        lehrer: { buch: "S. 49 bis 62", heft: "S. 18 bis 22" },
        schritte: [
          {
            art: "test",
            titel: "Bist du startklar?",
            min: 17,
            info: "Zehn Aufgaben, jede nur einmal. Nimm Papier und Stift dazu.",
            themen: [
              ["Fachbegriffe", "fachwort-mal", 1],
              ["Null und Eins", "null", 1],
              ["Stufenzahlen", "stufen", 1],
              ["Schriftlich multiplizieren", "schrift-mal", 1],
              ["Schriftlich dividieren", "schrift-geteilt", 1],
              ["Reste", "rest", 1],
              ["Punkt vor Strich", "punkt-strich", 1],
              ["Partner finden", "freunde-mal", 1],
              ["Distributivgesetz", "verteilen", 1],
              ["Sachaufgaben", "sach-punkt", 1],
            ],
          },
          {
            art: "zirkel",
            titel: "Übungszirkel",
            min: 24,
            info: "Fang mit dem an, was im Test noch nicht geklappt hat. Jede geschaffte Stufe bringt einen Stern.",
            gruppen: [
              ["Grundlagen", ["fachwort-mal", "umkehr-mal", "null", "stufen"]],
              ["Texte und Sachaufgaben", ["text-punkt", "sach-punkt"]],
              [
                "Schriftlich rechnen",
                ["schrift-mal", "mal-pruefen", "schrift-geteilt", "geteilt-null", "teil-pruefen", "rest"],
              ],
              [
                "Regeln und Tricks",
                ["punkt-strich", "klammer-punkt", "freunde-mal", "verteilen", "malkreuz"],
              ],
            ],
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Das Mal-Quadrat",
            min: 7,
            zusatz: "Für Schnelle",
            info: "Ein magisches Quadrat, in dem malgenommen wird.",
            wer: "alba-denkt",
            sagt: "Noch ein Quadrat auf einem Ankerstein! Hier wird <b>malgenommen</b>: In jeder Zeile, jeder Spalte und beiden Diagonalen ist das Produkt <b>216</b>.",
            kette: [
              {
                f: "Welche Zahlen fehlen?",
                art: "mauer",
                quadrat: true,
                m: [
                  [2, 9, 12],
                  [36, 6, 1],
                  [3, 4, 18],
                ],
                offen: ["0,2", "1,0", "2,1", "2,2"],
                h: "Oben fehlt nur eine Zahl: 2 · 9 = 18. Womit musst du 18 malnehmen, damit 216 herauskommt?",
                l: "2 · 9 · 12 = 216, 2 · 36 · 3 = 216, 9 · 6 · 4 = 216 und 2 · 6 · 18 = 216.",
              },
              {
                sagt: ["deka-denkt", "Die 6 in der Mitte ist etwas Besonderes. 6 · 6 = 36, und dann?"],
                f: "Wie viele Sechsen musst du miteinander malnehmen, damit 216 herauskommt?",
                a: 3,
                h: "Rechne 6 · 6 und dann noch einmal mal 6.",
                x: [[36, "Nicht 36 · 6, nur Sechsen! Wie viele brauchst du?"]],
                l: "6 · 6 · 6 = 216, das sind drei Sechsen.",
              },
              {
                sagt: [
                  "ham",
                  "Ich nehme <b>jede</b> Zahl im Quadrat mal 2. Dann wird doch aus 216 einfach 432!",
                ],
                f: "Wie groß ist das Produkt in jeder Zeile wirklich?",
                a: 1728,
                h: "In jeder Zeile stehen drei Zahlen. Jede davon wird verdoppelt.",
                x: [[432, "So wäre es, wenn nur eine der drei Zahlen doppelt so groß wird."]],
                l: "216 · 2 · 2 · 2 = 216 · 8 = 1728",
              },
            ],
            ende: [
              "alba-jubelt",
              "6 · 6 · 6 kann man auch kürzer schreiben. Wie, das erfährst du auf <b>Kap Hoch</b>. Leinen los!",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Die Probe ohne Tablet",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu jeder Aufgabe gehört ein Eintrag in deinem Hefter. Such ihn heraus, bevor du anfängst.",
              "Zu e): Streich die Fachwörter an. Das erste sagt, was du am Ende rechnest.",
            ],
            text: [
              "<b>a)</b> 418 · 307",
              "<b>b)</b> 7344 : 24",
              "<b>c)</b> 90 − 4 · (12 + 6) : 3",
              "<b>d)</b> Geschickt im Kopf: 25 · 19 · 4 und 7 · 96 + 7 · 4",
              "<b>e)</b> Dividiere die Differenz aus 200 und 56 durch 12.",
              "<b>f)</b> Für ein Konzert werden 28 Reihen mit je 35 Stühlen aufgestellt. 967 Karten sind verkauft. Wie viele Stühle bleiben leer?",
            ],
            kontrolle: { frage: "Zähle deine Ergebnisse aus b), c) und e) zusammen:", code: "384" },
            loesung:
              "<p><b>a)</b> 128 326 <b>b)</b> 306</p><p><b>c)</b> 90 − 4 · 18 : 3 = 90 − 24 = 66</p><p><b>d)</b> 100 · 19 = 1900 und 7 · 100 = 700 <b>e)</b> (200 − 56) : 12 = 12</p><p><b>f)</b> 28 · 35 = 980, und 980 − 967 = 13 Stühle</p>",
          },
        ],
      },

      /* ================= 5 Kap Hoch: Potenzen ================= */
      {
        titel: "5.1 Potenzen",
        ohne: true,
        bild: B + "nat-27.svg",
        start:
          "Steil ragt Kap Hoch aus dem Meer. Ham Ster faltet seine Speisekarte in der Mitte, dann noch einmal und noch einmal. „Das mache ich zwanzigmal“, verkündet er. Deka hält dagegen. Wie oft schaffst du es mit einem echten Blatt?",
        material: "Stift, Papier und ein Blatt zum Falten",
        lehrer: { heft: "S. 18 und S. 23, Nr. 1 und 2" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [["mal"], ["mal"], ["geteilt"], ["doppelt"], ["stufen", 0], ["punkt-strich", 0]],
          },
          {
            art: "entdecken",
            was: "falten",
            titel: "Papier falten",
            min: 11,
            info: "Falte mit deinem Blatt wirklich mit. Dann siehst du, was bei jedem Mal passiert.",
          },
          {
            art: "heftseite",
            titel: "Für deinen Hefter",
            min: 8,
            info: HEFTER,
            ueber: "Potenzen",
            zeilen: [
              {
                kasten: [
                  "Ein Produkt aus lauter [[gleichen|verschiedenen]] Faktoren schreibst du kurz als Potenz.",
                  "Die {b:Basis} steht unten. Sie wird [[malgenommen|dazugezählt]].",
                  "Der {p:Exponent} (Hochzahl) steht oben. Er sagt, [[wie oft|mit welcher Zahl]].",
                  "Das Ergebnis heißt {g:Potenzwert}.",
                ],
              },
              { bild: POTENZ.namen(3, 4) },
              {
                bsp: [
                  "2<sup>5</sup> = 2 · 2 · 2 · 2 · 2 = [[32|10]]",
                  "7<sup>1</sup> = [[7|1]], denn die 7 steht nur einmal da.",
                ],
              },
            ],
          },
          { art: "training", was: "potenz", titel: "Potenzen", min: 12, info: STERNE },
          {
            art: "training",
            was: "potenz-suche",
            titel: "Was fehlt?",
            min: 7,
            info: "Mal fehlt die Zahl oben, mal die Zahl unten. Probier aus und rechne nach.",
          },
          {
            art: "kino",
            titel: "Potenzen",
            min: 6,
            zusatz: NOCHMAL,
            info: "Was steht unten, was steht oben? Vergleiche beim Ansehen mit deinem Hefteintrag.",
            film: V.potenzen,
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Bis zum Mond",
            min: 6,
            zusatz: "Für Schnelle",
            info: "Stell dir vor, du könntest ein Blatt so oft falten, wie du willst.",
            wer: "ham",
            sagt: "Und wenn ich <b>zehnmal</b> falte? Oder zwanzigmal? So dick kann Papier doch gar nicht werden!",
            kette: [
              {
                f: "Wie viele Lagen sind es nach zehnmal Falten?",
                a: 1024,
                h: "Nach fünfmal sind es 32 Lagen. Verdopple noch fünfmal.",
                x: [
                  [20, "Das ist 10 · 2. Aber bei jedem Falten verdoppelt sich der ganze Stapel."],
                  [512, "So viele sind es nach neunmal. Einmal musst du noch falten."],
                ],
                l: "2<sup>10</sup> = 1024",
              },
              {
                sagt: [
                  "deka",
                  "Zehn Blätter aufeinander sind ungefähr <b>1 mm</b> dick. Ich habe nachgemessen.",
                ],
                f: "Wie dick sind dann 1000 Lagen?",
                w: ["1 cm", "10 cm", "1 m", "10 m"],
                kurz: true,
                a: 1,
                h: "In 1000 Lagen stecken 100 Zehnerpäckchen, und jedes ist 1 mm dick.",
                l: "100 mm = 10 cm",
              },
              {
                sagt: [
                  "ham",
                  "Jetzt noch zehnmal! Dann wird der Stapel wieder rund <b>1000-mal</b> so dick.",
                ],
                f: "Wie hoch ist der Stapel nach zwanzigmal Falten?",
                w: ["20 cm", "1 m", "100 m", "10 km"],
                kurz: true,
                a: 2,
                h: "Rechne 10 cm · 1000. Wie viele Meter sind das?",
                l: "10 000 cm = 100 m. So hoch sind ungefähr die Türme der Frauenkirche in München.",
              },
            ],
            ende: [
              "alba-jubelt",
              "Nach 42-mal Falten würde der Stapel <b>bis zum Mond</b> reichen! In echt ist meist nach sieben Mal Schluss. Eine Schülerin aus Kalifornien hat es zwölfmal geschafft, mit einer über einen Kilometer langen Papierrolle.",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Kurz und lang",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Schreib zu jeder Potenz zuerst die lange Malaufgabe auf.",
              "Zu e): Jede Lage wird beim Aufklappen zu einem Feld.",
            ],
            text: [
              "<b>a)</b> Schreibe als Potenz: 4 · 4 · 4 · 4 · 4 und 9 · 9 · 9",
              "<b>b)</b> Berechne 2<sup>7</sup> und 6<sup>3</sup>.",
              "<b>c)</b> Was ist größer, 3<sup>5</sup> oder 5<sup>3</sup>?",
              `<b>d)</b> Welcher Exponent fehlt? ${POTENZ.html("3^? = 81")} und ${POTENZ.html("10^? = 100 000")}`,
              "<b>e)</b> Falte ein Blatt viermal und klappe es wieder auf. Wie viele Felder siehst du? Schreibe die Zahl auch als Potenz.",
            ],
            kontrolle: { frage: "Zähle deine beiden Ergebnisse aus b) zusammen:", code: "344" },
            loesung:
              "<p><b>a)</b> 4<sup>5</sup> und 9<sup>3</sup></p><p><b>b)</b> 2<sup>7</sup> = 128 und 6<sup>3</sup> = 216</p><p><b>c)</b> 3<sup>5</sup> = 243 ist größer als 5<sup>3</sup> = 125.</p><p><b>d)</b> 4 und 5</p><p><b>e)</b> 16 Felder, das sind 2<sup>4</sup>.</p>",
          },
        ],
      },

      {
        titel: "5.2 Quadratzahlen",
        ohne: true,
        bild: B + "nat-28.svg",
        eintrag: 27, // Potenzen
        start:
          "Oben auf Kap Hoch soll ein Aussichtsplatz entstehen. Deka hat die Steine schon heraufgeschleppt und legt den ersten hin. „Immer schön quadratisch“, murmelt sie und legt außen herum die nächsten dazu. Wie viele braucht sie jedes Mal?",
        material: "Papier und Stift",
        lehrer: { heft: "S. 23, Nr. 2 und 4" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [["mal"], ["mal"], ["potenz", 0], ["potenz", 1], ["potenz-suche", 0], ["folgen", 0]],
          },
          { art: "entdecken", was: "quadrate", titel: "Der Aussichtsplatz", min: 11, info: RATE },
          {
            art: "training",
            was: "quadrat",
            titel: "Quadratzahlen",
            min: 13,
            info: "Merk dir, was herauskommt. Die Quadratzahlen bis 400 brauchst du noch oft. Bei ★★★ geht es rückwärts.",
          },
          { art: "training", was: "quadrat-suche", titel: "Auf Quadratfang", min: 12, info: STERNE },
          {
            art: "entdecken",
            was: "kette",
            titel: "Der Nachbartrick",
            min: 6,
            zusatz: "Für Schnelle",
            info: "Denk an die roten Steine, die außen dazukommen.",
            wer: "alba",
            sagt: "<b>21 · 21</b> rechne ich im Kopf aus. Ich stelle mir einfach den Platz mit 20 · 20 Steinen vor und lege außen noch einen Winkel dazu.",
            kette: [
              {
                f: "Wie viele Steine kommen von 20 · 20 zu 21 · 21 dazu?",
                a: 41,
                h: "An zwei Seiten kommen je 20 Steine dazu, und dann fehlt noch der Stein in der Ecke.",
                x: [
                  [40, "Fast! In der Ecke fehlt noch ein Stein."],
                  [42, "Zweimal 21? Dann zählst du den Eckstein doppelt."],
                ],
                l: "20 + 20 + 1 = 41. Also ist 21<sup>2</sup> = 400 + 41 = 441.",
              },
              {
                f: "Rechne genauso: 31<sup>2</sup> = ?",
                a: 961,
                h: "Fang mit 30 · 30 = 900 an. Wie viele Steine kommen dazu?",
                x: [[960, "Der Stein in der Ecke fehlt noch."]],
                l: "900 + 30 + 30 + 1 = 961",
              },
              {
                sagt: [
                  "deka-denkt",
                  "Klappt das auch rückwärts? Von <b>100 · 100</b> nehme ich außen einen Winkel weg.",
                ],
                f: "99<sup>2</sup> = ?",
                a: 9801,
                h: "Im äußersten Winkel liegen an beiden Seiten 100 Steine, aber der Eckstein gehört zu beiden.",
                x: [
                  [9800, "Zweimal 100 weg? Dann hast du den Eckstein doppelt weggenommen."],
                  [9799, "Rechne noch einmal: 10 000 − 199"],
                ],
                l: "100 + 99 = 199 Steine weniger, also 10 000 − 199 = 9801.",
              },
            ],
            ende: [
              "alba-jubelt",
              "Von einer Quadratzahl zur nächsten, ganz ohne schriftliches Malnehmen! Jetzt weißt du bestimmt auch, was <b>51<sup>2</sup></b> ist.",
            ],
          },
          {
            art: "blatt",
            wort: "Schreib in deinen Hefter",
            titel: "Deine Quadratzahlen",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu c): Geh deine Liste durch. Wie viel fehlt jeweils bis 100?",
              "Zu d): Welche Zahl mal sich selbst endet auf 6?",
            ],
            text: [
              "<b>a)</b> Schreibe die Quadratzahlen von 1<sup>2</sup> bis 20<sup>2</sup> auf und lerne sie in den nächsten Tagen auswendig.",
              "<b>b)</b> Berechne 13<sup>2</sup> + 4<sup>2</sup> und 17<sup>2</sup> − 8<sup>2</sup>.",
              "<b>c)</b> Welche zwei Zahlen aus deiner Liste ergeben zusammen 100?",
              "<b>d)</b> Ein quadratischer Platz ist mit 196 Platten belegt. Wie viele liegen in einer Reihe?",
              "<b>e)</b> Baue eine Mauer, auf der malgenommen wird. Unten stehen 4, 9 und 4. Was fällt dir auf?",
            ],
            kontrolle: { frage: "Zähle deine beiden Ergebnisse aus b) zusammen:", code: "410" },
            loesung:
              "<p><b>a)</b> 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225, 256, 289, 324, 361, 400</p><p><b>b)</b> 169 + 16 = 185 und 289 − 64 = 225 <b>c)</b> 36 und 64 <b>d)</b> 14, denn 14 · 14 = 196</p><p><b>e)</b> In der Mitte 36 und 36, oben 1296 = 36<sup>2</sup>: lauter Quadratzahlen!</p>",
          },
        ],
      },

      {
        titel: "5.3 Zehnerpotenzen",
        ohne: true,
        bild: B + "nat-29.svg",
        start:
          "Nacht über Kap Hoch. Kein Licht weit und breit, dafür ein Himmel voller Sterne. „Vielleicht 300 Milliarden hat allein unsere Milchstraße“, sagt Alba. Ham Ster will die Zahl ins Logbuch schreiben und verzählt sich schon zum dritten Mal bei den Nullen.",
        material: "Papier und Stift",
        lehrer: { heft: "S. 18 und S. 23, Nr. 1" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [["stufen", 0], ["potenz", 0], ["quadrat", 0], ["quadrat", 1], ["stellen", 0], ["mal"]],
          },
          {
            art: "entdecken",
            was: "kurzschrift",
            titel: "So viele Nullen!",
            min: 10,
            info: "Schreib die Zahl einmal selbst ab. Merkst du, wie leicht man sich verzählt?",
          },
          {
            art: "heftseite",
            titel: "Für deinen Hefter",
            min: 7,
            info: HEFTER,
            ueber: "Besondere Potenzen",
            zeilen: [
              {
                kasten: [
                  "{b:Quadratzahlen} haben den Exponenten [[2|10]].",
                  "{g:Zehnerpotenzen} haben die Basis [[10|2]].",
                  "Bei Zehnerpotenzen sagt der Exponent, wie viele [[Nullen|Ziffern]] hinter der 1 stehen.",
                ],
              },
              {
                bsp: [
                  "5<sup>2</sup> = 5 · 5 = [[25|10]]",
                  "10<sup>4</sup> = 10 · 10 · 10 · 10 = [[10 000|1000]]",
                  "7 000 000 = 7 · [[10<sup>6</sup>|10<sup>7</sup>]]",
                ],
              },
            ],
          },
          { art: "training", was: "zehnerpotenz", titel: "Zehnerpotenzen", min: 11, info: STERNE },
          {
            art: "training",
            was: "kurz-zehn",
            titel: "Kurz und lang",
            min: 10,
            info: "Im Zweifel hilft immer: alle Nullen aufschreiben und in Dreiergruppen einteilen.",
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Ein Googol",
            min: 6,
            zusatz: "Für Schnelle",
            info: "Diese Zahl hat einen lustigen Namen und sehr viele Nullen.",
            wer: "alba",
            sagt: "Die Zahl <b>10<sup>100</sup></b> heißt <b>Googol</b>. Den Namen hat sich ein neunjähriger Junge ausgedacht. Kommt er dir bekannt vor?",
            kette: [
              {
                f: "Wie viele Ziffern hat ein Googol?",
                a: 101,
                h: "Wie viele Nullen sind es? Und was steht davor?",
                x: [[100, "So viele Nullen sind es. Vorn steht aber noch die 1."]],
                l: "Eine 1 und dahinter 100 Nullen, das sind 101 Ziffern.",
              },
              {
                f: "Ein Googol mal ein Googol ist wieder eine Zehnerpotenz. Welcher Exponent steht oben?",
                a: 200,
                h: "Denk an 100 · 100 = 10 000. Was passiert mit den Nullen?",
                x: [[10000, "Die Nullen werden nicht malgenommen. Häng sie aneinander."]],
                l: "100 Nullen und noch einmal 100 Nullen: 10<sup>200</sup>",
              },
              {
                sagt: ["ham-jubelt", "Dann habe ich sie gefunden, die <b>größte Zahl der Welt</b>!"],
                f: "Was sagst du dazu?",
                w: [
                  "Ja, mehr als 200 Nullen gibt es nicht.",
                  "Nein, du kannst immer noch 1 addieren.",
                  "Ja, aber nur, wenn man sie ausschreibt.",
                ],
                a: 1,
                h: "Erinnere dich an die allererste Kachel: Hast du dort eine größte Zahl gefunden?",
                l: "Zu jeder Zahl gibt es eine größere. Auch zu 10<sup>200</sup>.",
              },
            ],
            ende: [
              "alba",
              "Eine bekannte Suchmaschine wollte sich nach dem Googol nennen und hat sich dabei <b>verschrieben</b>. Du weißt bestimmt, welche.",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Weit, weiter, am weitesten",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Schreib die Zahlen mit allen Nullen auf, immer in Dreiergruppen.",
              "Zu c): Eine Minute hat 60 Sekunden.",
            ],
            text: [
              "<b>a)</b> Schreibe ohne Exponent: 10<sup>5</sup>, 6 · 10<sup>4</sup> und 25 · 10<sup>6</sup>",
              "<b>b)</b> Schreibe als Zehnerpotenz: 10 000, 100 000 000 und eine Milliarde",
              "<b>c)</b> Licht schafft in einer Sekunde 3 · 10<sup>5</sup> km. Wie weit kommt es in einer Minute?",
              "<b>d)</b> Ordne der Größe nach: 8 · 10<sup>4</sup>, 2 · 10<sup>6</sup>, 95 · 10<sup>3</sup> und 10<sup>5</sup>",
              "<b>e)</b> Suche in einem Buch oder in der Zeitung eine sehr große Zahl und schreibe sie mit einer Zehnerpotenz auf.",
            ],
            kontrolle: { frage: "Zähle die drei Exponenten aus b) zusammen:", code: "21" },
            loesung:
              "<p><b>a)</b> 100 000, 60 000 und 25 000 000</p><p><b>b)</b> 10<sup>4</sup>, 10<sup>8</sup> und 10<sup>9</sup></p><p><b>c)</b> 300 000 · 60 = 18 000 000, also 18 Millionen Kilometer</p><p><b>d)</b> 8 · 10<sup>4</sup> &lt; 95 · 10<sup>3</sup> &lt; 10<sup>5</sup> &lt; 2 · 10<sup>6</sup></p><p><b>e)</b> Zum Beispiel: 84 Millionen Menschen sind 84 · 10<sup>6</sup>.</p>",
          },
        ],
      },

      {
        titel: "5.4 Wachstum",
        ohne: true,
        bild: B + "nat-30.svg",
        eintrag: 27, // Potenzen
        start:
          "Pling! Auf Ham Sters Handy landet eine Nachricht: „Schick das an drei Freunde weiter, sonst brennt dir die Suppe an!“ Drei sind ja nicht viel, denkt er und tippt schon los. Wie lange dauert es wohl, bis ganz Bayern die Nachricht hat?",
        material: "Papier und Stift",
        lehrer: { heft: "S. 23, Nr. 3" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [
              ["potenz", 1],
              ["potenz-suche", 0],
              ["zehnerpotenz", 0],
              ["quadrat", 0],
              ["folgen", 0],
              ["doppelt"],
            ],
          },
          { art: "entdecken", was: "kettenbrief", titel: "Der Kettenbrief", min: 12, info: RATE },
          {
            art: "training",
            was: "wachstum",
            titel: "Immer mal so viel",
            min: 13,
            info: "Eine kleine Tabelle hilft: Schreib auf, wie viele es nach 1, 2, 3 Schritten sind.",
          },
          {
            art: "training",
            was: "wachsen-art",
            titel: "Plus oder mal?",
            min: 11,
            info: "Am Anfang sehen beide gleich harmlos aus. Schau dir deshalb immer mehrere Schritte an.",
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Der Seerosenteich",
            min: 6,
            zusatz: "Für Schnelle",
            info: "Ein berühmtes Rätsel. Fast alle tippen zuerst falsch.",
            wer: "ham-denkt",
            sagt: "Auf meinem Teich wachsen Seerosen. Jeden Tag bedecken sie <b>doppelt so viel</b> Wasser wie am Tag davor. Am 30. Tag ist der ganze Teich zu!",
            kette: [
              {
                f: "Am wievielten Tag war der Teich halb voll?",
                a: 29,
                h: "Geh vom 30. Tag einen Tag zurück. Was ist das Gegenteil von Verdoppeln?",
                x: [
                  [
                    15,
                    "Das wäre richtig, wenn jeden Tag gleich viel dazukäme. Hier verdoppelt es sich aber!",
                  ],
                ],
                l: "Am 29. Tag ist er halb voll. Einmal verdoppeln, und er ist ganz voll.",
              },
              {
                f: "Und am wievielten Tag war erst ein Viertel bedeckt?",
                a: 28,
                h: "Die Hälfte von der Hälfte ist ein Viertel.",
                l: "Noch ein Tag davor: am 28. Tag",
              },
              {
                sagt: [
                  "ham-jubelt",
                  "Nächstes Jahr fange ich mit <b>zwei</b> Seerosen an statt mit einer. Dann ist der Teich doch in der halben Zeit voll!",
                ],
                f: "Am wievielten Tag ist er dann wirklich voll?",
                a: 29,
                h: "Dieses Jahr war es am 1. Tag eine Seerose. Wann waren es zwei?",
                x: [[15, "Das denkt Ham Ster auch. Wann waren es denn dieses Jahr zwei Seerosen?"]],
                l: "Zwei waren es dieses Jahr am 2. Tag. Er spart sich also nur einen einzigen Tag.",
              },
            ],
            ende: [
              "alba",
              "Das ist das Tückische am exponentiellen Wachstum: Lange sieht man fast nichts. Und am <b>letzten Tag</b> kommt noch einmal genauso viel dazu wie in allen Tagen davor.",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Ein Cent am ersten Tag",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu a): Zeichne eine Tabelle mit zwölf Spalten. Verdopple von Spalte zu Spalte.",
              "Zu c): 50 € sind 5000 Cent. Setz deine Tabelle einfach fort.",
            ],
            text: [
              "<b>a)</b> Am 1. Tag bekommst du 1 Cent, am 2. Tag 2 Cent, am 3. Tag 4 Cent, immer doppelt so viel. Schreibe die Beträge für zwölf Tage auf.",
              "<b>b)</b> Wie viel Cent sind es am 12. Tag? Schreibe die Zahl auch als Potenz.",
              "<b>c)</b> An welchem Tag bekommst du zum ersten Mal mehr als 50 €?",
              "<b>d)</b> In einem Glas sind 5 Algen. Jeden Tag sind es dreimal so viele wie am Tag davor. Wie viele sind es nach 4 Tagen?",
              "<b>e)</b> Frag jemanden zu Hause: lieber einen Monat lang jeden Tag 10 € oder das Angebot mit dem Cent?",
            ],
            kontrolle: { frage: "Zähle deine Ergebnisse aus b) und d) zusammen:", code: "2453" },
            loesung:
              "<p><b>a)</b> 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048</p><p><b>b)</b> 2048 = 2<sup>11</sup> <b>c)</b> am 14. Tag (8192 Cent) <b>d)</b> 5 · 3<sup>4</sup> = 5 · 81 = 405</p><p><b>e)</b> Jeden Tag 10 € sind in 30 Tagen 300 €. Mit dem Cent sind es zusammen über 10 Millionen Euro!</p>",
          },
        ],
      },

      {
        titel: "5.5 Ankerplatz: Rechnen mit Potenzen",
        ohne: true,
        bild: B + "nat-31.svg",
        start:
          "Unter den Klippen von Kap Hoch ist das Wasser ruhig, ein guter Platz für den Anker. Nur Ham Ster rechnet noch laut vor sich hin: „4 + 3² · 2, das sind 98 Steine!“ Deka schaut auf das Häufchen am Strand. 98? So viele liegen da doch nie im Leben.",
        material: "Papier und Stift",
        lehrer: { buch: "S. 63 bis 65", heft: "S. 22, Nr. 5, und S. 23" },
        schritte: [
          { art: "entdecken", was: "rangfolge", titel: "Was ist zuerst dran?", min: 8, info: RATE },
          {
            art: "heftseite",
            titel: "Für deinen Hefter",
            min: 7,
            info: HEFTER,
            ueber: "Die ganze Reihenfolge",
            zeilen: [
              {
                kasten: [
                  "1. {b:Klammer}, und zwar die [[innere|äußere]] zuerst",
                  "2. {p:Potenz}",
                  "3. {g:Punkt}, also [[· und :|+ und −]]",
                  "4. Strich, also + und −",
                  "Sonst rechnest du [[von links nach rechts|von rechts nach links]].",
                ],
              },
              {
                bsp: [
                  "60 − 2 · (1 + 4)<sup>2</sup>",
                  "= 60 − 2 · 5<sup>2</sup>",
                  "= 60 − 2 · [[25|10]]",
                  "= 60 − 50 = [[10|1450]]",
                ],
              },
            ],
          },
          {
            art: "training",
            was: "potenz-strich",
            titel: "Potenz, Punkt, Strich",
            min: 10,
            info: "Schreib Zeile für Zeile auf Papier mit, so wie in deinem Hefteintrag.",
          },
          {
            art: "test",
            titel: "Bist du startklar?",
            min: 10,
            info: "Sieben Aufgaben, jede nur einmal. Nimm Papier und Stift dazu.",
            themen: [
              ["Potenzen berechnen", "potenz", 1],
              ["Exponent finden", "potenz-suche", 0],
              ["Quadratzahlen", "quadrat", 1],
              ["Zehner\u00adpotenzen", "zehnerpotenz", 1],
              ["Kurz und lang", "kurz-zehn", 0],
              ["Wachstum", "wachstum", 1],
              ["Reihenfolge", "potenz-strich", 1],
            ],
          },
          {
            art: "zirkel",
            titel: "Übungszirkel",
            min: 10,
            info: "Fang mit dem an, was im Test noch nicht geklappt hat. Jede geschaffte Stufe bringt einen Stern.",
            gruppen: [
              ["Potenzen", ["potenz", "potenz-suche", "potenz-strich"]],
              ["Quadratzahlen", ["quadrat", "quadrat-suche"]],
              ["Zehnerpotenzen", ["zehnerpotenz", "kurz-zehn"]],
              ["Wachstum", ["wachstum", "wachsen-art"]],
            ],
          },
          {
            art: "kino",
            titel: "PoKlaPS",
            min: 5,
            zusatz: NOCHMAL,
            info: "Im Video heißt das Merkwort PoKlaPS. Steht die Hochzahl an einer Klammer, rechnest du trotzdem zuerst aus, was in der Klammer steht.",
            film: V.poklaps,
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Reis auf dem Schachbrett",
            min: 7,
            zusatz: "Für Schnelle",
            info: "Eine uralte Geschichte über einen König, der sich gründlich verschätzt hat.",
            wer: "alba",
            sagt: "Der Erfinder des Schachspiels hatte einen Wunsch frei: <b>1 Reiskorn</b> auf dem ersten Feld, 2 auf dem zweiten, 4 auf dem dritten, immer doppelt so viele. „Wie bescheiden!“, lachte der König.",
            kette: [
              {
                f: "Wie viele Körner liegen auf dem 11. Feld?",
                a: 1024,
                h: "Auf dem 2. Feld sind es 2<sup>1</sup>, auf dem 3. Feld 2<sup>2</sup>. Und auf dem 11. Feld?",
                x: [
                  [2048, "Das liegt erst auf dem 12. Feld. Auf dem 1. Feld wurde noch nicht verdoppelt."],
                  [22, "Das ist 11 · 2. Hier wird aber immer wieder verdoppelt."],
                ],
                l: "Zehnmal verdoppelt: 2<sup>10</sup> = 1024",
              },
              {
                f: "Wie viele Körner liegen auf den ersten fünf Feldern zusammen?",
                a: 31,
                h: "Addiere 1, 2, 4, 8 und 16.",
                x: [
                  [16, "So viele liegen auf dem 5. Feld allein. Gefragt sind alle fünf zusammen."],
                  [32, "So viele liegen auf dem 6. Feld."],
                ],
                l: "1 + 2 + 4 + 8 + 16 = 31",
              },
              {
                sagt: [
                  "deka-denkt",
                  "Auf den ersten fünf Feldern liegen 31 Körner, auf dem 6. Feld allein <b>32</b>. Ist das Zufall?",
                ],
                f: "Wie viele Körner liegen auf den ersten zehn Feldern zusammen?",
                a: 1023,
                h: "Prüf erst nach: Die ersten drei Felder haben zusammen 7 Körner, das 4. Feld hat 8.",
                x: [
                  [1024, "Fast! So viele liegen auf dem 11. Feld allein."],
                  [512, "So viele liegen auf dem 10. Feld allein."],
                ],
                l: "Immer ein Korn weniger als auf dem nächsten Feld: 1024 − 1 = 1023",
              },
            ],
            ende: [
              "ham-ups",
              "Auf allen <b>64 Feldern</b> wären es mehr als 18 Trillionen Körner. Dafür müsste die ganze Welt Hunderte von Jahren Reis ernten! Schnell weiter nach Kombinesien, bevor der König das merkt.",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Die Probe ohne Tablet",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu d) und e): Die Reihenfolge ist Klammer, Potenz, Punkt, Strich.",
              "Zu f): In der 1. Runde kommen 4 Nachrichten an, in der 2. Runde schon 4 · 4.",
            ],
            text: [
              "<b>a)</b> Schreibe als Potenz und berechne: 5 · 5 · 5 · 5",
              "<b>b)</b> Berechne im Kopf 18<sup>2</sup> und 40<sup>2</sup>.",
              "<b>c)</b> Schreibe ohne Exponent: 9 · 10<sup>6</sup>",
              "<b>d)</b> 100 − 3 · (2 + 3)<sup>2</sup>",
              "<b>e)</b> [2<sup>5</sup> − 4 · 6] · 10<sup>2</sup>",
              "<b>f)</b> Vier Freunde bekommen eine Nachricht. Jeder schickt sie an vier andere, und die machen es genauso. Wie viele Nachrichten kommen in der 5. Runde an?",
            ],
            kontrolle: { frage: "Zähle deine Ergebnisse aus a), d) und e) zusammen:", code: "1450" },
            loesung:
              "<p><b>a)</b> 5<sup>4</sup> = 625 <b>b)</b> 324 und 1600 <b>c)</b> 9 000 000</p><p><b>d)</b> 100 − 3 · 25 = 100 − 75 = 25</p><p><b>e)</b> [32 − 24] · 100 = 8 · 100 = 800 <b>f)</b> 4<sup>5</sup> = 1024</p>",
          },
        ],
      },

      /* ================= 6 Kombinesien: Kombinatorik ================= */
      {
        titel: "6.1 Baumdiagramm",
        ohne: true,
        bild: B + "nat-32.svg",
        start:
          "Kombinesien besteht aus lauter kleinen Inseln, und auf jeder weht eine andere Flagge. Wer hier anlegen will, meldet sich mit drei Flaggen am Mast an. Ham Ster wühlt schon in der Flaggenkiste. Wie viele verschiedene Signale kann er hissen?",
        material: "Papier und Stift",
        lehrer: { heft: "S. 24, Nr. 1 und 3" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [
              ["mal"],
              ["geteilt"],
              ["potenz", 1],
              ["quadrat", 1],
              ["punkt-strich", 0],
              ["zehnerpotenz", 0],
            ],
          },
          {
            art: "entdecken",
            was: "flaggen",
            titel: "Drei Flaggen am Mast",
            min: 12,
            info: "Finde alle Signale. Und dann kommt die schwierigere Frage: Sind das wirklich alle?",
          },
          {
            art: "heftseite",
            titel: "Für deinen Hefter",
            min: 9,
            info: HEFTER,
            ueber: "Baumdiagramm",
            zeilen: [
              {
                kasten: [
                  "Ein {b:Baumdiagramm} zeigt dir [[alle Möglichkeiten|nur die beste Möglichkeit]].",
                  "Für jede {g:Entscheidung} kommt eine neue [[Reihe|Farbe]] dazu.",
                  "Jeder Weg bis zum Ende ist [[eine Möglichkeit|eine Entscheidung]].",
                ],
              },
              {
                bild: BAUM.svg(
                  BAUM.aus([
                    ["Jeans", "Shorts"],
                    ["rot", "gelb", "grün"],
                  ]),
                ),
              },
              { bsp: ["2 Hosen und 3 T-Shirts: Das sind [[6|5]] Möglichkeiten."] },
            ],
          },
          { art: "training", was: "baum-lesen", titel: "Bäume lesen", min: 9, info: STERNE },
          {
            art: "training",
            was: "alle-finden",
            titel: "Fehlt da was?",
            min: 9,
            info: "Wer der Reihe nach vorgeht, findet die Lücke sofort.",
          },
          {
            art: "kino",
            titel: "Baumdiagramm",
            min: 5,
            zusatz: NOCHMAL,
            info: "Wo beginnt der Baum, und wo liest du ab, wie viele Möglichkeiten es gibt?",
            film: V.baum,
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Zwillingsflaggen",
            min: 6,
            zusatz: "Für Schnelle",
            info: "Was ändert sich, wenn zwei Flaggen genau gleich aussehen?",
            wer: "deka-denkt",
            sagt: "Der Wind hat uns eine Flagge geklaut! Jetzt haben wir nur noch <b>zwei rote und eine blaue</b>.",
            kette: [
              {
                f: "Wie viele verschiedene Signale gibt es mit diesen drei Flaggen?",
                a: 3,
                h: "Die beiden roten sehen gleich aus. Überlege, wo die blaue hängen kann.",
                x: [
                  [
                    6,
                    "So viele waren es mit drei verschiedenen Flaggen. Tauschst du die roten, sieht es aber gleich aus.",
                  ],
                ],
                l: "Die blaue hängt oben, in der Mitte oder unten.",
              },
              {
                f: "Und mit drei roten und einer blauen Flagge, alle vier untereinander?",
                a: 4,
                h: "Jetzt hat der Mast vier Plätze. Wo kann die blaue hängen?",
                l: "Für die blaue gibt es vier Plätze, also vier Signale.",
              },
              {
                sagt: ["ham", "Dann sind es mit <b>zwei roten und zwei blauen</b> bestimmt auch vier!"],
                f: "Wie viele Signale sind es wirklich?",
                a: 6,
                h: "Fang mit Rot oben an: Wo kann die zweite rote hängen? Dann machst du dasselbe mit Blau oben.",
                x: [[24, "So viele wären es mit vier verschiedenen Flaggen."]],
                l: "Mit Rot oben gibt es drei Plätze für die zweite rote, mit Blau oben noch einmal drei.",
              },
            ],
            ende: [
              "alba",
              "Sobald etwas <b>gleich aussieht</b>, werden es weniger Möglichkeiten. Dann hilft nur eins: ordentlich der Reihe nach aufschreiben.",
            ],
          },
          {
            art: "blatt",
            wort: "Zeichne und schreibe",
            titel: "Alles der Reihe nach",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu b): Fang mit der kleinsten Ziffer vorn an.",
              "Zu d): Bei jedem Wurf teilt sich jeder Ast in Kopf und Zahl.",
            ],
            text: [
              "<b>a)</b> Zum Frühstück gibt es Semmeln oder Brot, dazu Käse, Wurst oder Honig. Zeichne ein Baumdiagramm. Wie viele Möglichkeiten sind es?",
              "<b>b)</b> Schreibe alle dreistelligen Zahlen auf, die du aus den Ziffern 4, 6 und 9 legen kannst. Jede Ziffer kommt genau einmal vor.",
              "<b>c)</b> Wie viele Zahlen aus b) sind gerade?",
              "<b>d)</b> Du wirfst eine Münze dreimal. Zeichne ein Baumdiagramm mit Kopf und Zahl. Wie viele Enden hat es?",
            ],
            kontrolle: { frage: "Zähle die kleinste und die größte Zahl aus b) zusammen:", code: "1433" },
            loesung:
              "<p><b>a)</b> 6 Möglichkeiten: Semmel mit Käse, Wurst oder Honig und Brot mit Käse, Wurst oder Honig</p><p><b>b)</b> 469, 496, 649, 694, 946 und 964 <b>c)</b> 4, nämlich 496, 694, 946 und 964</p><p><b>d)</b> 8 Enden, denn mit jedem Wurf werden es doppelt so viele.</p>",
          },
        ],
      },

      {
        titel: "6.2 Zählprinzip",
        ohne: true,
        bild: B + "nat-33.svg",
        start:
          "Ham Ster hat seine Kekse vor Deka versteckt, in einer Dose mit Zahlenschloss. Jetzt sind sie leider auch vor ihm sicher: Die richtige Zahl ist ihm entfallen. „Dann probiere ich eben alle durch“, sagt er. Wie viele das wohl sind?",
        material: "Papier und Stift",
        lehrer: { heft: "S. 24, Nr. 1 und 2" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [["baum-lesen", 0], ["baum-lesen", 1], ["mal"], ["potenz", 1], ["stufen", 0], ["geteilt"]],
          },
          { art: "entdecken", was: "schloss", titel: "Das Keksschloss", min: 12, info: RATE },
          {
            art: "heftseite",
            titel: "Für deinen Hefter",
            min: 8,
            info: HEFTER,
            ueber: "Zählprinzip",
            zeilen: [
              {
                kasten: [
                  "Schreibe für jede {b:Entscheidung} auf, wie viele {g:Möglichkeiten} es gibt.",
                  "Dann [[multiplizierst|addierst]] du diese Zahlen.",
                ],
              },
              {
                bsp: [
                  "Schloss mit 3 Ringen, auf jedem 5 Ziffern: 5 · 5 · 5 = [[125|15]]",
                  "4 Kinder in einer Reihe: 4 · 3 · 2 · 1 = [[24|10]]",
                  "Wer schon in der Reihe steht, ist [[nicht mehr frei|wieder frei]].",
                ],
              },
            ],
          },
          { art: "training", was: "zaehlprinzip", titel: "Zählprinzip", min: 11, info: STERNE },
          {
            art: "training",
            was: "rechnung-finden",
            titel: "Welche Rechnung passt?",
            min: 8,
            info: "Hier musst du nichts ausrechnen, nur genau lesen.",
          },
          {
            art: "kino",
            titel: "Möglichkeiten berechnen",
            min: 4,
            zusatz: NOCHMAL,
            info: "Rechne jedes Mal selbst mit, bevor du weiterschaust.",
            film: V.zaehlen,
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Wie sicher ist ein Passwort?",
            min: 7,
            zusatz: "Für Schnelle",
            info: "Ein Passwort ist auch nur ein Zahlenschloss, aber mit Buchstaben.",
            wer: "alba",
            sagt: "Stell dir ein Schloss vor, auf dessen Ringen die <b>26 Buchstaben</b> von a bis z stehen. Genau das ist ein Passwort.",
            kette: [
              {
                f: "Wie viele Passwörter aus zwei kleinen Buchstaben gibt es?",
                a: 676,
                h: "Für den ersten Buchstaben gibt es 26 Möglichkeiten, für den zweiten wieder 26.",
                x: [
                  [52, "Nicht zusammenzählen! Zu jedem ersten Buchstaben passen alle 26 zweiten."],
                  [650, "Beide Buchstaben dürfen auch gleich sein, zum Beispiel aa."],
                ],
                l: "26 · 26 = 676",
              },
              {
                f: "Und aus drei kleinen Buchstaben?",
                a: 17576,
                h: "Jeder neue Buchstabe nimmt die Zahl mal 26.",
                l: "676 · 26 = 17 576",
              },
              {
                sagt: [
                  "deka-denkt",
                  "Bei sechs Buchstaben sind es schon rund <b>309 Millionen</b>. Ein Computer kann aber in jeder Sekunde eine Million davon ausprobieren.",
                ],
                f: "Wie lange braucht er höchstens?",
                w: ["etwa 5 Minuten", "etwa 5 Stunden", "etwa 5 Jahre"],
                kurz: true,
                a: 0,
                h: "309 Sekunden: Wie viele Minuten sind das ungefähr?",
                l: "309 Sekunden sind gut 5 Minuten.",
              },
            ],
            ende: [
              "alba",
              "Nimm lieber <b>zehn Zeichen</b> und misch große Buchstaben und Ziffern dazu. Dann ist derselbe Computer mehr als 26 000 Jahre beschäftigt.",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Wie viele gibt es?",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Frag dich bei jeder Aufgabe: Darf dasselbe noch einmal drankommen?",
              "Zu d): Wer schon Erster ist, kann nicht auch noch Zweiter werden.",
            ],
            text: [
              "<b>a)</b> Es gibt 4 Pizzen, 3 Säfte und 2 Kuchen. Wie viele Menüs aus Pizza, Saft und Kuchen sind möglich?",
              "<b>b)</b> Ein Fahrradschloss hat 4 Ringe, auf jedem stehen die Ziffern 1 bis 6. Wie viele Einstellungen gibt es?",
              "<b>c)</b> Fünf Bücher stehen nebeneinander im Regal. In wie vielen Reihenfolgen geht das?",
              "<b>d)</b> 8 Kinder laufen um die Wette. Wie viele Möglichkeiten gibt es für die Plätze 1, 2 und 3?",
              "<b>e)</b> Erfinde eine Geschichte, zu der die Rechnung 3 · 2 · 4 passt.",
            ],
            kontrolle: { frage: "Zähle deine Ergebnisse aus a), c) und d) zusammen:", code: "480" },
            loesung:
              "<p><b>a)</b> 4 · 3 · 2 = 24 <b>b)</b> 6 · 6 · 6 · 6 = 1296</p><p><b>c)</b> 5 · 4 · 3 · 2 · 1 = 120 <b>d)</b> 8 · 7 · 6 = 336</p><p><b>e)</b> Zum Beispiel: Anna hat 3 Mützen, 2 Jacken und 4 Hosen.</p>",
          },
        ],
      },

      {
        titel: "6.3 Ankerplatz",
        ohne: true,
        bild: B + "nat-34.svg",
        start:
          "Auf Kombinesien steigt heute das große Hafenfest. Am Steg drängeln sich die Gäste, und jeder will jeden begrüßen. „Das gibt Muskelkater in der Schere“, stöhnt Deka. Wie viele Hände werden da eigentlich geschüttelt?",
        material: "Papier und Stift",
        lehrer: { buch: "S. 69 bis 72", heft: "S. 24" },
        schritte: [
          { art: "entdecken", was: "haende", titel: "Jeder mit jedem", min: 10, info: RATE },
          {
            art: "test",
            titel: "Bist du startklar?",
            min: 12,
            info: "Sechs Aufgaben, jede nur einmal. Nimm Papier und Stift dazu.",
            themen: [
              ["Bäume lesen", "baum-lesen", 0],
              ["Wege im Baum", "baum-lesen", 1],
              ["Alle finden", "alle-finden", 1],
              ["Zählprinzip", "zaehlprinzip", 0],
              ["Schlösser und Reihen", "zaehlprinzip", 1],
              ["Passende Rechnung", "rechnung-finden", 1],
            ],
          },
          {
            art: "zirkel",
            titel: "Übungszirkel",
            min: 20,
            info: "Fang mit dem an, was im Test noch nicht geklappt hat. Die zweite Gruppe hilft dir später auf Teilland.",
            gruppen: [
              ["Möglichkeiten zählen", ["baum-lesen", "alle-finden", "zaehlprinzip", "rechnung-finden"]],
              ["Das brauchst du für Teilland", ["umkehr-mal", "schrift-geteilt", "rest", "quadrat-suche"]],
            ],
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Wege durch die Stadt",
            min: 7,
            zusatz: "Für Schnelle",
            info: "Zeichne den Plan auf Kästchenpapier ab und fahr die Wege mit dem Stift nach.",
            wer: "ham",
            sagt: "Vom Schiff zum Fest gehe ich nur <b>nach rechts</b> und <b>nach oben</b>. Alles andere wäre ein Umweg, und ich habe Hunger!",
            kette: [
              {
                f: "Wie viele solche Wege gibt es?",
                b: MOEGLICH.wegenetz(2, 1),
                a: 3,
                h: "Ham Ster muss genau einmal nach oben. An welchen Stellen geht das?",
                x: [[2, "Er kann auch gleich am Anfang nach oben gehen oder erst ganz am Ende."]],
                l: "Nach oben geht es am Anfang, in der Mitte oder am Ende.",
              },
              {
                f: "Und in dieser Stadt?",
                b: MOEGLICH.wegenetz(2, 2),
                a: 6,
                h: "Schreib an jede Kreuzung, auf wie vielen Wegen Ham Ster dort ankommt. Er kommt immer von links oder von unten.",
                x: [
                  [
                    4,
                    "Da fehlen noch welche. Ordne sie: erst alle, die nach rechts losgehen, dann alle, die nach oben losgehen.",
                  ],
                ],
                l: "Drei Wege gehen zuerst nach rechts, drei zuerst nach oben.",
              },
              {
                sagt: [
                  "deka",
                  "Mein Trick: Ich zähle an jeder Kreuzung die Zahl von <b>links</b> und die Zahl von <b>unten</b> zusammen.",
                ],
                f: "Wie viele Wege sind es hier?",
                b: MOEGLICH.wegenetz(3, 2),
                a: 10,
                h: "An den Rändern steht überall 1. Dann geht es nach innen: 1 + 1 = 2, 2 + 1 = 3 und so weiter.",
                l: "Oben rechts treffen sich 4 und 6, das macht 10.",
              },
            ],
            ende: [
              "alba-jubelt",
              "Mit Dekas Trick klappt das sogar in einer <b>riesigen Stadt</b>. So, genug gefeiert: Leinen los, auf nach Teilland!",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Die Probe ohne Tablet",
            zusatz: "Hausaufgabe",
            hilfe: ["Zu b): Vorn darf keine 0 stehen.", "Zu e): Jedes Spiel gehört zu zwei Mannschaften."],
            text: [
              "<b>a)</b> Deka hat drei Hüte, zwei Schals und vier Brillen. Wie viele Verkleidungen aus Hut, Schal und Brille sind möglich?",
              "<b>b)</b> Schreibe alle zweistelligen Zahlen auf, die du aus den Ziffern 0, 3 und 5 bilden kannst. Eine Ziffer darf auch doppelt vorkommen.",
              "<b>c)</b> Eine Handy-PIN hat vier Ziffern. Wie viele PINs gibt es?",
              "<b>d)</b> Sechs Kinder stehen an der Rutsche an. Wie viele Reihenfolgen gibt es?",
              "<b>e)</b> Bei einem Turnier spielt jede der 8 Mannschaften einmal gegen jede andere. Wie viele Spiele sind das?",
            ],
            kontrolle: { frage: "Zähle deine Ergebnisse aus a), d) und e) zusammen:", code: "772" },
            loesung:
              "<p><b>a)</b> 3 · 2 · 4 = 24 <b>b)</b> 30, 33, 35, 50, 53 und 55</p><p><b>c)</b> 10 · 10 · 10 · 10 = 10 000</p><p><b>d)</b> 6 · 5 · 4 · 3 · 2 · 1 = 720</p><p><b>e)</b> 8 · 7 : 2 = 28</p>",
          },
        ],
      },

      /* ================= 7 Teilland: Teilbarkeit ================= */
      {
        titel: "7.1 Teiler und Vielfache",
        ohne: true,
        bild: B + "nat-35.svg",
        start:
          "Teilland besteht aus drei Stücken, die genau zusammenpassen. Hier wird alles geteilt, aber bitte gerecht! Am Strand liegt schon der Proviant: 24 reife Mangos. Ham Ster will sie in Kisten packen, und in jeder Kiste sollen gleich viele sein.",
        material: "Papier und Stift",
        lehrer: { heft: "S. 60 und 61, Nr. 1, 3 und 4" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [["geteilt"], ["geteilt"], ["mal"], ["rest", 0], ["umkehr-mal", 0], ["quadrat-suche", 0]],
          },
          { art: "entdecken", was: "mangos", titel: "Mangos für die Reise", min: 13, info: RATE },
          {
            art: "heftseite",
            titel: "Für deinen Hefter",
            min: 7,
            info: HEFTER,
            ueber: "Teiler und Vielfache",
            zeilen: [
              {
                kasten: [
                  "24 : 6 = 4 geht [[ohne Rest|mit Rest]] auf. Deshalb gilt:",
                  "6 ist ein {b:Teiler} von 24. Kurz: 6 | 24",
                  "24 ist ein {g:Vielfaches} von [[6|48]].",
                ],
              },
              {
                bsp: [
                  "Teiler von 12: T<sub>12</sub> = {1; 2; 3; 4; [[6|8]]; 12}",
                  "Vielfache von 12: V<sub>12</sub> = {12; 24; [[36|32]]; 48; …}",
                  "5 ist kein Teiler von 12: 5 ∤ 12",
                ],
              },
            ],
          },
          { art: "training", was: "teiler", titel: "Teiler oder Vielfaches?", min: 9, info: STERNE },
          {
            art: "training",
            was: "teilermenge",
            titel: "Alle Teiler finden",
            min: 10,
            info: "Denk an Dekas Trick: Jeder Teiler bringt einen Partner mit.",
          },
          {
            art: "kino",
            titel: "Teiler und Vielfache",
            min: 5,
            zusatz: NOCHMAL,
            info: "Was ist der Unterschied zwischen einem Teiler und einem Vielfachen?",
            film: V.teiler,
          },
          {
            art: "entdecken",
            was: "nachtwache",
            titel: "Die Nachtwache",
            min: 7,
            zusatz: "Für Schnelle",
            info: "Rate zuerst: Welche Lampen brennen am Ende noch?",
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Gerecht geteilt",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu a): Fang mit 1 und 30 an und schreib immer beide Partner auf.",
              "Zu e): Beide Zahlen sind durch 6 teilbar.",
            ],
            text: [
              "<b>a)</b> Schreibe alle Teiler von 30 auf.",
              "<b>b)</b> Schreibe alle Teiler von 25 auf. Warum sind es ungerade viele?",
              "<b>c)</b> Schreibe die ersten fünf Vielfachen von 12 auf.",
              "<b>d)</b> In der 5b sind 28 Kinder. Wie viele Kinder können in einer Gruppe sein, damit alle Gruppen gleich groß sind?",
              "<b>e)</b> Welche beiden Zahlen unter 20 haben die meisten Teiler?",
            ],
            kontrolle: { frage: "Zähle alle Teiler aus a) zusammen:", code: "72" },
            loesung:
              "<p><b>a)</b> 1, 2, 3, 5, 6, 10, 15 und 30</p><p><b>b)</b> 1, 5 und 25. Die 5 ist ihr eigener Partner.</p><p><b>c)</b> 12, 24, 36, 48 und 60 <b>d)</b> 2, 4, 7 oder 14 Kinder</p><p><b>e)</b> 12 und 18, beide haben sechs Teiler.</p>",
          },
        ],
      },

      {
        titel: "7.2 Teilbar durch 2, 5, 10, 4 und 25",
        ohne: true,
        eintrag: 37, // Alle Teilbarkeitsregeln stehen in einem Hefteintrag bei 7.3
        bild: B + "nat-36.svg",
        start:
          "Jedes Hafentor auf Teilland hat eine Nummer, und die Regel ist streng: Durch darf nur, wer sich durch diese Nummer teilen lässt. Vor dem ersten Tor steht schon eine lange Schlange aus Zahlen. Alba soll die Wache übernehmen.",
        material: "Papier und Stift",
        lehrer: { heft: "S. 62, Nr. 7" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [["teiler", 0], ["teiler", 1], ["teilermenge", 0], ["geteilt"], ["mal"], ["rest", 0]],
          },
          {
            art: "entdecken",
            was: "tore",
            titel: "Wache am Hafentor",
            min: 14,
            info: "Finde zu jedem Tor einen Trick, mit dem du nicht mehr rechnen musst.",
          },
          { art: "training", was: "endziffer", titel: "Die letzten Ziffern", min: 10, info: STERNE },
          {
            art: "training",
            was: "tor",
            titel: "Wer darf durchs Tor?",
            min: 11,
            info: "Hier können mehrere Zahlen passen. Tippe alle an, bevor du prüfst.",
          },
          {
            art: "kino",
            titel: "Teilbar durch 2, 5, 10, 4 und 25",
            min: 6,
            zusatz: NOCHMAL,
            info: "Bei welchen Zahlen reicht die letzte Ziffer, bei welchen brauchst du die letzten beiden?",
            film: V.teilbar,
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Ist das ein Schaltjahr?",
            min: 7,
            zusatz: "Für Schnelle",
            info: "Ob es einen 29. Februar gibt, verraten dir die letzten beiden Ziffern der Jahreszahl.",
            wer: "alba",
            sagt: "Ist die Jahreszahl <b>durch 4 teilbar</b>, dann hat das Jahr 366 Tage statt 365. Der Extratag ist der 29. Februar.",
            kette: [
              {
                f: "Welches Jahr ist ein Schaltjahr?",
                w: [2030, 2032, 2034, 2038],
                kurz: true,
                a: 1,
                h: "Teile nur die letzten beiden Ziffern durch 4.",
                l: "32 : 4 = 8, also ist auch 2032 durch 4 teilbar.",
              },
              {
                sagt: [
                  "deka",
                  "Es gibt aber eine Ausnahme: Endet das Jahr auf <b>00</b>, dann muss es sogar <b>durch 400</b> teilbar sein.",
                ],
                f: "In welchem dieser Jahre gab es trotzdem einen 29. Februar?",
                w: [1700, 1800, 1900, 2000],
                kurz: true,
                a: 3,
                h: "Zähl in 400er-Schritten: 400, 800, 1200 …",
                l: "2000 : 400 = 5, das geht auf. Bei den anderen bleibt ein Rest.",
              },
              {
                f: "Wie viele Schaltjahre gibt es von 2001 bis 2100?",
                a: 24,
                h: "Das erste ist 2004. Wie oft passt die 4 in die 100? Und was ist mit dem Jahr 2100?",
                x: [[25, "Fast! Schau dir das Jahr 2100 noch einmal an. Ist es durch 400 teilbar?"]],
                l: "Durch 4 teilbar sind 25 Jahre. 2100 zählt aber nicht mit, also sind es 24.",
              },
            ],
            ende: [
              "alba",
              "Die Erde braucht für ihre Runde um die Sonne ungefähr <b>365 Tage und 6 Stunden</b>. In vier Jahren kommt so fast genau ein ganzer Tag zusammen.",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Auf die letzten Ziffern kommt es an",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu a) und b): Decke alles bis auf die letzten beiden Ziffern zu.",
              "Zu c): Was haben 4 und 25 mit der 100 zu tun?",
            ],
            text: [
              "<b>a)</b> Schreib die Zahlen ab und kreise alle ein, die durch 4 teilbar sind: 316, 522, 1740, 2086, 7154, 9000",
              "<b>b)</b> Setze die kleinste passende Ziffer ein, sodass die Zahl durch 25 teilbar ist: 4▢5 und 83▢0",
              "<b>c)</b> Finde eine fünfstellige Zahl, die durch 4 und durch 25 teilbar ist.",
              "<b>d)</b> Bist du in einem Schaltjahr geboren? Und wer aus deiner Familie? Schreib die Jahreszahlen auf und prüfe sie.",
            ],
            kontrolle: { frage: "Zähle die eingekreisten Zahlen aus a) zusammen:", code: "11056" },
            loesung:
              "<p><b>a)</b> 316, 1740 und 9000, denn 16, 40 und 00 sind durch 4 teilbar.</p><p><b>b)</b> 425 und 8300</p><p><b>c)</b> Jede Zahl, die auf 00 endet, zum Beispiel 12 300.</p><p><b>d)</b> Teile die letzten beiden Ziffern der Jahreszahl durch 4.</p>",
          },
        ],
      },

      {
        titel: "7.3 Teilbar durch 3, 9 und 6",
        ohne: true,
        bild: B + "nat-37.svg",
        start:
          "Am nächsten Tor steht eine 3. „Ganz leicht“, sagt Ham Ster, „ich schaue einfach auf die letzte Ziffer.“ Aber 13 passt nicht, 23 auch nicht, und 12 kommt durch. Jetzt ist er verwirrt. Zum Glück hat er noch ein paar Ziffernkarten in der Schürze.",
        material: "Papier und Stift",
        lehrer: { heft: "S. 60 und 62, Nr. 7, 8 und 10" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [["endziffer", 0], ["endziffer", 1], ["teiler", 0], ["teiler", 1], ["mal"], ["geteilt"]],
          },
          { art: "entdecken", was: "vertauschen", titel: "Ziffern vertauschen", min: 13, info: RATE },
          {
            art: "heftseite",
            titel: "Für deinen Hefter",
            min: 8,
            info: HEFTER,
            ueber: "Teilbarkeitsregeln",
            zeilen: [
              {
                kasten: [
                  "durch {b:2}: Die letzte Ziffer ist 0, 2, 4, 6 oder 8.",
                  "durch {b:5}: Die letzte Ziffer ist [[0 oder 5|nur 5]]. Durch {b:10}: Sie ist 0.",
                  "durch {g:4} oder {g:25}: Prüfe nur die [[letzten beiden|ersten beiden]] Ziffern.",
                  "durch {p:3} oder {p:9}: Prüfe nur die [[Quersumme|letzte Ziffer]].",
                  "durch {p:6}: Die Zahl ist durch 2 [[und|oder]] durch 3 teilbar.",
                ],
              },
              {
                bsp: [
                  "5436 ist durch 4 teilbar, denn 36 : 4 = 9.",
                  "5436 ist durch 9 teilbar, denn 5 + 4 + 3 + 6 = [[18|19]].",
                ],
              },
            ],
          },
          { art: "training", was: "quersumme", titel: "Die Quersumme entscheidet", min: 9, info: STERNE },
          {
            art: "training",
            was: "detektiv",
            titel: "Teilerdetektive",
            min: 9,
            info: "Jetzt brauchst du alle Regeln auf einmal.",
          },
          {
            art: "kino",
            titel: "Teilbar durch 3, 6 und 9",
            min: 4,
            zusatz: NOCHMAL,
            info: "Warum reicht es bei der 6 nicht, nur die Quersumme anzuschauen?",
            film: V.teilbar3,
          },
          {
            art: "entdecken",
            was: "gedanken",
            titel: "Alba liest Gedanken",
            min: 7,
            zusatz: "Für Schnelle",
            info: "Ein Zaubertrick, den du heute Abend selbst vorführen kannst.",
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Quersummen überall",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu b): Wie viel fehlt bis zur nächsten Zahl aus der Neunerreihe?",
              "Zu c): Ändert sich die Quersumme, wenn du die Karten vertauschst? Worauf musst du also noch achten?",
            ],
            text: [
              "<b>a)</b> Welche Zahlen sind durch 3 teilbar, welche sogar durch 9? 417, 738, 1005, 2232, 5081",
              "<b>b)</b> Setze eine Ziffer ein, sodass die Zahl durch 9 teilbar ist: 62▢, 4▢7 und ▢35",
              "<b>c)</b> Lege aus den Ziffern 1, 2, 4 und 5 die größte vierstellige Zahl, die durch 6 teilbar ist.",
              "<b>d)</b> Such zu Hause drei große Zahlen, zum Beispiel auf Verpackungen. Sind sie durch 3 teilbar?",
            ],
            kontrolle: {
              frage: "Zähle die drei Ziffern aus b) und deine Zahl aus c) zusammen:",
              code: "5421",
            },
            loesung:
              "<p><b>a)</b> durch 3: 417, 738, 1005 und 2232, davon durch 9: 738 und 2232</p><p><b>b)</b> 621, 477 und 135</p><p><b>c)</b> 5412. Die Quersumme 12 passt immer, und am Ende muss eine gerade Ziffer stehen.</p><p><b>d)</b> Rechne jedes Mal die Quersumme aus.</p>",
          },
        ],
      },

      {
        titel: "7.4 Primzahlen",
        ohne: true,
        bild: B + "nat-38.svg",
        start:
          "Ham Ster legt die Mangos zum Trocknen aus, immer schön ordentlich in gleich langen Reihen. Bei 12 Mangos hat er viele Möglichkeiten. Bei 13 klappt es einfach nicht, da bleibt nur eine einzige lange Schlange. Was ist denn mit der 13 los?",
        material: "Papier und Stift",
        lehrer: { heft: "S. 60 und 63, Nr. 1" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 4,
            info: LOS,
            aus: [["quersumme", 0], ["endziffer", 0], ["endziffer", 1], ["teilermenge", 0], ["mal"]],
          },
          { art: "entdecken", was: "sieb", titel: "Primzahlen fischen", min: 14, info: RATE },
          {
            art: "heftseite",
            titel: "Für deinen Hefter",
            min: 8,
            info: HEFTER,
            ueber: "Primzahlen",
            zeilen: [
              {
                kasten: [
                  "Eine {b:Primzahl} hat genau [[zwei|drei]] Teiler: die 1 und sich selbst.",
                  "Die 1 ist [[keine|eine]] Primzahl. Die 2 ist die einzige gerade Primzahl.",
                  "Jede andere Zahl kannst du in {g:Primfaktoren} zerlegen.",
                ],
              },
              {
                bsp: [
                  "Primzahlen bis 30: 2, 3, 5, 7, 11, 13, 17, [[19|21]], 23, 29",
                  "60 = 6 · 10 = 2 · 3 · [[2 · 5|10]] = 2² · 3 · 5",
                ],
              },
            ],
          },
          { art: "training", was: "prim", titel: "Primzahl oder nicht?", min: 9, info: STERNE },
          {
            art: "training",
            was: "primfaktoren",
            titel: "In Primzahlen zerlegen",
            min: 10,
            info: "Fang mit zwei Faktoren an, die du gleich siehst. Dann zerlegst du weiter.",
          },
          {
            art: "kino",
            titel: "Primzahlen",
            min: 7,
            zusatz: NOCHMAL,
            info: "Welche Zahlen bis 20 sind Primzahlen? Schreib sie beim Ansehen mit.",
            film: V.prim,
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Gibt es eine größte Primzahl?",
            min: 8,
            zusatz: "Für Schnelle",
            info: "Diese Frage hat schon vor mehr als 2000 Jahren jemand beantwortet.",
            wer: "ham",
            sagt: "Ich kenne nur zwei Primzahlen, die <b>2 und die 3</b>. Mehr gibt es bestimmt nicht!",
            kette: [
              {
                f: "Nimm Ham Sters Primzahlen mal und zähl 1 dazu: Was ist 2 · 3 + 1?",
                a: 7,
                h: "Punkt vor Strich!",
                l: "2 · 3 + 1 = 7",
                dann: ["deka", "Die 7 ist auch eine Primzahl, und sie stand nicht auf seiner Liste!"],
              },
              {
                sagt: [
                  "ham",
                  "Na gut, dann kenne ich jetzt <b>2, 3, 5 und 7</b>. Aber das sind nun wirklich alle!",
                ],
                f: "Mach es noch einmal: Was ist 2 · 3 · 5 · 7 + 1?",
                a: 211,
                h: "2 · 3 · 5 = 30, und das mal 7.",
                l: "210 + 1 = 211",
              },
              {
                f: "Welcher Rest bleibt, wenn du 211 durch 2, durch 3, durch 5 oder durch 7 teilst?",
                w: ["immer 1", "immer 0", "jedes Mal ein anderer"],
                kurz: true,
                a: 0,
                h: "210 ist durch alle vier teilbar. 211 ist um 1 größer.",
                l: "210 geht jedes Mal auf, also bleibt von 211 immer 1 übrig.",
                dann: [
                  "deka-denkt",
                  "Dann steckt in 211 keine von Ham Sters Primzahlen. Es muss also noch <b>eine andere</b> geben!",
                ],
              },
            ],
            ende: [
              "alba",
              "Das klappt bei <b>jeder</b> Liste, egal wie lang sie ist. Es gibt also unendlich viele Primzahlen. Die größte, die man bis 2026 gefunden hat, hat mehr als <b>41 Millionen Ziffern</b>!",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Zwillinge gesucht",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu a): Streich die 1 und alle Vielfachen von 2, 3, 5 und 7. Diese vier Zahlen selbst streichst du aber nicht.",
              "Zu c): Es sind sechs Paare.",
            ],
            text: [
              "<b>a)</b> Schreibe alle Primzahlen bis 50 auf.",
              "<b>b)</b> Zerlege in Primfaktoren: 42, 80 und 99",
              "<b>c)</b> 11 und 13 sind Primzahlzwillinge: Sie unterscheiden sich nur um 2. Finde alle Zwillinge bis 50.",
              "<b>d)</b> Warum gibt es außer der 2 keine gerade Primzahl?",
            ],
            kontrolle: { frage: "Zähle alle Primzahlen zwischen 30 und 50 zusammen:", code: "199" },
            loesung:
              "<p><b>a)</b> 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43 und 47</p><p><b>b)</b> 42 = 2 · 3 · 7, 80 = 2 · 2 · 2 · 2 · 5 und 99 = 3 · 3 · 11</p><p><b>c)</b> 3 und 5, 5 und 7, 11 und 13, 17 und 19, 29 und 31, 41 und 43</p><p><b>d)</b> Jede andere gerade Zahl ist auch durch 2 teilbar und hat also mehr als zwei Teiler.</p>",
          },
        ],
      },

      {
        titel: "7.5 ggT und kgV",
        ohne: true,
        eintrag: 40, // Beide Wege zu ggT und kgV stehen zusammen in einem Hefteintrag bei 7.6
        bild: B + "nat-39.svg",
        start:
          "Es ist Nacht geworden. An der Küste von Teilland stehen zwei Leuchttürme, ein roter und ein blauer. Jeder blinkt in seinem eigenen Takt. Nur ganz selten leuchten beide im selben Augenblick auf. Alba zählt mit: Gerade war es so weit!",
        material: "Papier und Stift",
        lehrer: { heft: "S. 61, Nr. 2, und S. 62, Nr. 6" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [
              ["teilermenge", 0],
              ["teiler", 1],
              ["prim", 0],
              ["primfaktoren", 0],
              ["quersumme", 1],
              ["geteilt"],
            ],
          },
          { art: "entdecken", was: "tuerme", titel: "Zwei Türme, zwei Seile", min: 14, info: RATE },
          {
            art: "training",
            was: "gemeinsam",
            titel: "Was passt zu beiden?",
            min: 10,
            info: STERNE,
          },
          {
            art: "training",
            was: "ggt-kgv",
            titel: "ggT und kgV",
            min: 12,
            info: "Lies genau: Ist ein Teiler gesucht oder ein Vielfaches?",
          },
          {
            art: "kino",
            titel: "ggT und kgV",
            min: 6,
            zusatz: NOCHMAL,
            info: "Schreib dir beim Ansehen auf, was die drei Buchstaben jeweils bedeuten.",
            film: V.ggt,
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Immer das größte Quadrat",
            min: 8,
            zusatz: "Für Schnelle",
            info: "Ein uralter Trick, mit dem du den ggT sogar mit der Schere findest.",
            wer: "ham",
            sagt: "Von einem Blatt mit 15 mal 6 Kästchen schneide ich immer das <b>größte Quadrat</b> ab, bis nichts mehr übrig ist.",
            kette: [
              {
                f: "Wie viele Kästchen ist das kleinste Quadrat lang?",
                b: TEILER.quadrate(15, 6),
                a: 3,
                h: "Zähle die Kästchen an einer Seite der kleinsten Quadrate.",
                l: "Zuerst kommen zwei Quadrate mit 6 Kästchen, dann zwei mit 3.",
              },
              {
                f: "Probier es auf Kästchenpapier mit 20 mal 12 Kästchen. Wie lang ist hier das kleinste Quadrat?",
                a: 4,
                h: "Das erste Quadrat ist 12 lang. Übrig bleibt ein Stück mit 8 mal 12 Kästchen.",
                l: "Die Quadrate sind 12, 8, 4 und 4 Kästchen lang.",
              },
              {
                f: "Aus 15 und 6 wird 3, aus 20 und 12 wird 4. Was ist das für eine Zahl?",
                w: [
                  "der ggT der beiden Seiten",
                  "das kgV der beiden Seiten",
                  "die Hälfte der kürzeren Seite",
                ],
                a: 0,
                h: "Ist 3 ein Teiler von 15 und 6 oder ein Vielfaches? Und die 4?",
                x: [[2, "Bei 15 und 6 passt das. Aber die Hälfte von 12 ist 6, nicht 4."]],
                l: "ggT(15; 6) = 3 und ggT(20; 12) = 4",
              },
              {
                f: "Jetzt ohne Zeichnen: Wie lang ist das kleinste Quadrat bei 84 mal 36 Kästchen?",
                a: 12,
                h: "Zweimal passt ein Quadrat mit 36 hinein. Dann bleibt ein Stück mit 12 mal 36.",
                l: "84 − 36 − 36 = 12, und 12 passt genau dreimal in die 36.",
              },
            ],
            ende: [
              "alba",
              "Diesen Trick kannte schon <b>Euklid</b>, ein Mathematiker aus dem alten Griechenland. Computer rechnen den ggT bis heute ganz ähnlich aus.",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Groß und klein",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu c): Schreib auf, nach wie vielen Sekunden jede Ampel grün wird.",
              "Zu d): Die Anzahl der Gruppen muss ein Teiler von 42 und von 30 sein.",
            ],
            text: [
              "<b>a)</b> Schreibe alle Teiler von 24 und alle Teiler von 40 auf. Wie groß ist der ggT?",
              "<b>b)</b> Schreibe die ersten Vielfachen von 9 und von 12 auf. Wie groß ist das kgV?",
              "<b>c)</b> Zwei Ampeln werden gleichzeitig grün, die eine alle 40 Sekunden, die andere alle 60 Sekunden. Nach wie vielen Sekunden ist es wieder so weit?",
              "<b>d)</b> 42 Mädchen und 30 Jungen bilden Gruppen. In jeder sind gleich viele Mädchen und gleich viele Jungen. Wie viele Gruppen sind es höchstens?",
            ],
            kontrolle: { frage: "Zähle deine vier Ergebnisse zusammen:", code: "170" },
            loesung:
              "<p><b>a)</b> T<sub>24</sub> = {1; 2; 3; 4; 6; 8; 12; 24}, T<sub>40</sub> = {1; 2; 4; 5; 8; 10; 20; 40}, ggT(24; 40) = 8</p><p><b>b)</b> 9, 18, 27, 36 und 12, 24, 36, also kgV(9; 12) = 36</p><p><b>c)</b> kgV(40; 60) = 120, also nach 120 Sekunden</p><p><b>d)</b> ggT(42; 30) = 6, also 6 Gruppen mit je 7 Mädchen und 5 Jungen</p>",
          },
        ],
      },

      {
        titel: "7.6 ggT und kgV mit Primfaktoren",
        ohne: true,
        bild: B + "nat-40.svg",
        start:
          "In der Werft von Teilland liegen bunte Steine, auf jedem steht eine Primzahl. Deka hat daraus die Zahlen 36 und 60 gebaut. „Lauter kleine Teile“, brummt Ham Ster, „wozu soll das gut sein?“ Deka grinst: Aus den Steinen kann sie den ggT und das kgV einfach ablesen.",
        material: "Papier und Stift",
        lehrer: { heft: "S. 60 und 63, Nr. 2 bis 4" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [
              ["primfaktoren", 0],
              ["primfaktoren", 1],
              ["ggt-kgv", 0],
              ["gemeinsam", 0],
              ["prim", 1],
              ["endziffer", 1],
            ],
          },
          { art: "entdecken", was: "bausteine", titel: "Steine vergleichen", min: 11, info: RATE },
          {
            art: "heftseite",
            titel: "Für deinen Hefter",
            min: 9,
            info: HEFTER,
            ueber: "ggT und kgV",
            zeilen: [
              {
                kasten: [
                  "{b:ggT}: der größte gemeinsame [[Teiler|Vielfache]]",
                  "{g:kgV}: das kleinste gemeinsame [[Vielfache|Teiler]]",
                ],
              },
              {
                bsp: [
                  "<b>Kleine Zahlen:</b> T<sub>18</sub> = {1; 2; 3; 6; 9; 18} und T<sub>24</sub> = {1; 2; 3; 4; 6; 8; 12; 24}, also ggT(18; 24) = [[6|3]]",
                  "<b>Große Zahlen zerlegen:</b> 36 = 2 · 2 · 3 · 3 und 60 = 2 · 2 · 3 · 5",
                  "ggT(36; 60): nur was [[in beiden|in einer]] steckt, 2 · 2 · 3 = 12",
                  "kgV(36; 60): alles, was eine davon braucht, 2 · 2 · 3 · 3 · 5 = [[180|360]]",
                ],
              },
            ],
          },
          { art: "training", was: "ggt-prim", titel: "Mit Primfaktoren", min: 9, info: STERNE },
          {
            art: "training",
            was: "ggt-sach",
            titel: "Fliesen, Fähren, Frösche",
            min: 11,
            info: "Überlege zuerst: Wird etwas aufgeteilt, oder treffen sich zwei wieder?",
          },
          {
            art: "kino",
            titel: "ggT und kgV mit Primfaktoren",
            min: 4,
            zusatz: NOCHMAL,
            info: "Halte das Video an, bevor das Ergebnis kommt, und rechne selbst.",
            film: V.ggt2,
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Das Geheimnis der Zikaden",
            min: 7,
            zusatz: "Für Schnelle",
            info: "In Nordamerika gibt es Zikaden, die offenbar Primzahlen mögen.",
            wer: "deka",
            sagt: "Manche Zikaden leben <b>13 Jahre</b> unter der Erde, andere <b>17 Jahre</b>. Dann kommen sie alle auf einmal heraus. Warum nicht nach 12 Jahren?",
            kette: [
              {
                f: "Stell dir einen Feind vor, der alle 4 Jahre kommt. Nach wie vielen Jahren trifft er Zikaden, die alle 12 Jahre schlüpfen, wieder?",
                a: 12,
                h: "Gesucht ist das kgV(4; 12).",
                l: "12 ist durch 4 teilbar. Der Feind ist also jedes Mal da.",
              },
              {
                f: "Und wenn die Zikaden nur alle 13 Jahre schlüpfen?",
                a: 52,
                h: "4 und 13 haben nur die 1 gemeinsam. Was heißt das für das kgV?",
                l: "kgV(4; 13) = 52",
                dann: [
                  "deka-denkt",
                  "Erst nach 52 Jahren! Da haben die Zikaden dreimal hintereinander ihre Ruhe.",
                ],
              },
              {
                f: "Im Jahr 2024 kamen Zikaden mit 13 und mit 17 Jahren gleichzeitig heraus. In welchem Jahr passiert das wieder?",
                a: 2245,
                h: "13 und 17 sind Primzahlen. Nimm sie mal und zähl das Ergebnis zu 2024 dazu.",
                x: [[221, "So viele Jahre dauert es. Gefragt ist die Jahreszahl."]],
                l: "13 · 17 = 221 und 2024 + 221 = 2245",
              },
            ],
            ende: [
              "alba",
              "Viele Forscher vermuten: Mit einer <b>Primzahl</b> gehen die Zikaden ihren Feinden besonders gut aus dem Weg. Ganz sicher ist das aber noch nicht.",
            ],
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Steine auf Papier",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Schreib die Primfaktoren genau untereinander. Dann siehst du gleich, was beide gemeinsam haben.",
            ],
            text: [
              "<b>a)</b> Zerlege 45 und 75 in Primfaktoren. Wie groß ist der ggT?",
              "<b>b)</b> Wie groß ist das kgV von 45 und 75?",
              "<b>c)</b> Ein Zimmer ist 420 cm lang und 300 cm breit. Der Boden bekommt quadratische Fliesen, so groß wie möglich, und keine wird zerschnitten. Wie viele Fliesen sind es?",
              "<b>d)</b> Denk dir selbst eine Aufgabe aus, bei der man das kgV braucht.",
            ],
            kontrolle: { frage: "Zähle deine Ergebnisse aus a), b) und c) zusammen:", code: "275" },
            loesung:
              "<p><b>a)</b> 45 = 3 · 3 · 5 und 75 = 3 · 5 · 5, also ggT(45; 75) = 3 · 5 = 15</p><p><b>b)</b> kgV(45; 75) = 3 · 3 · 5 · 5 = 225</p><p><b>c)</b> ggT(420; 300) = 60, eine Fliese ist also 60 cm lang. Es sind 7 · 5 = 35 Fliesen.</p><p><b>d)</b> Zum Beispiel: Zwei Läufer brauchen 6 und 8 Minuten für eine Runde. Wann sind beide wieder am Start?</p>",
          },
        ],
      },

      {
        titel: "7.7 Ankerplatz: die Schatzkarte",
        ohne: true,
        bild: B + "nat-41.svg",
        start:
          "Die letzte Insel, die letzte Bucht! In einer Flaschenpost steckt eine alte Karte. Darauf sind hundert Felder, vier Hinweise und ein Satz: „Wer hier gräbt, findet die größte Zahl der Welt.“ Genau danach sucht die Plusminus seit Strahlsund. Ob sie wirklich in der Truhe liegt?",
        material: "Papier und Stift",
        lehrer: { buch: "S. 168 bis 177", heft: "S. 60 bis 63" },
        schritte: [
          {
            art: "entdecken",
            was: "schatz",
            titel: "Die Schatzkarte",
            min: 12,
            info: "Alles, was du auf sieben Inseln gelernt hast, hilft dir jetzt weiter.",
          },
          {
            art: "test",
            titel: "Bist du startklar?",
            min: 15,
            info: "Acht Aufgaben, von jeder Insel mindestens eine. Nimm Papier und Stift dazu.",
            themen: [
              ["Runden", "runden", 1],
              ["Römische Zahlen", "roem-lesen", 1],
              ["Klammern", "klammern", 1],
              ["Punkt vor Strich", "punkt-strich", 1],
              ["Potenzen", "potenz", 1],
              ["Zählprinzip", "zaehlprinzip", 1],
              ["Teilbarkeit", "detektiv", 0],
              ["ggT und kgV", "ggt-kgv", 1],
            ],
          },
          {
            art: "zirkel",
            titel: "Übungszirkel",
            min: 18,
            info: "Fang mit dem an, was im Test noch nicht geklappt hat.",
            gruppen: [
              ["Teiler und Regeln", ["teiler", "teilermenge", "endziffer", "tor", "quersumme", "detektiv"]],
              [
                "Primzahlen, ggT und kgV",
                ["prim", "primfaktoren", "gemeinsam", "ggt-kgv", "ggt-prim", "ggt-sach"],
              ],
              ["Von den anderen Inseln", ["runden", "klammern", "punkt-strich", "potenz"]],
            ],
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Einer bleibt immer übrig",
            min: 7,
            zusatz: "Für Schnelle",
            info: "Ein altes Rätsel, das mit dem kgV plötzlich ganz leicht wird.",
            wer: "ham-denkt",
            sagt: "Ich lege meine Kekse in Reihen. In <b>Zweierreihen</b> bleibt einer übrig. In Dreier-, Vierer- und Fünferreihen auch, <b>immer genau einer</b>!",
            kette: [
              {
                f: "Zuerst ohne Rest: Wie heißt die kleinste Zahl, die durch 2, 3, 4 und 5 teilbar ist?",
                a: 60,
                h: "Such das kgV von 3, 4 und 5. Ist es auch durch 2 teilbar?",
                x: [[120, "Die passt auch, aber es gibt eine kleinere."]],
                l: "3 · 4 · 5 = 60, und 60 ist auch durch 2 teilbar.",
              },
              {
                f: "Ham Ster hat weniger als 100 Kekse. Wie viele sind es?",
                a: 61,
                h: "Bei 60 Keksen bliebe keiner übrig. Es soll aber immer einer übrig bleiben.",
                x: [[60, "Bei 60 geht alles auf. Es soll aber immer einer übrig bleiben."]],
                l: "60 + 1 = 61",
              },
              {
                sagt: [
                  "deka",
                  "Bei mir bleibt auch immer einer übrig. Nur in <b>Siebenerreihen</b> geht es genau auf. Ich habe weniger als 400 Kekse.",
                ],
                f: "Wie viele Kekse hat Deka?",
                a: 301,
                h: "Infrage kommen 61, 121, 181, 241 … Welche davon ist durch 7 teilbar?",
                l: "301 : 7 = 43, und 301 ist um 1 größer als 300.",
              },
            ],
            ende: ["ham-jubelt", "301 Kekse! Die teilst du doch <b>gerecht</b> mit mir, oder? Oder, Deka?"],
          },
          {
            art: "blatt",
            wort: "Rechne auf Papier",
            titel: "Die Probe ohne Tablet",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Blättere in deinem Hefter: Zu jeder Aufgabe gibt es einen Eintrag.",
              "Zu b) und c): Zuerst kommen die Potenzen, dann Punkt vor Strich.",
            ],
            text: [
              "<b>a)</b> Runde 47 863 auf Tausender und schreibe 2026 mit römischen Zahlen.",
              "<b>b)</b> Berechne 6 · 17 − 24 : 8.",
              "<b>c)</b> Berechne 5³ − 5².",
              "<b>d)</b> In wie vielen Reihenfolgen können vier Bücher im Regal stehen?",
              "<b>e)</b> Zerlege 126 in Primfaktoren.",
              "<b>f)</b> Wie groß ist ggT(36; 54)?",
            ],
            kontrolle: { frage: "Zähle deine Ergebnisse aus b), c), d) und f) zusammen:", code: "241" },
            loesung:
              "<p><b>a)</b> 48 000 und MMXXVI <b>b)</b> 102 − 3 = 99</p><p><b>c)</b> 125 − 25 = 100 <b>d)</b> 4 · 3 · 2 · 1 = 24</p><p><b>e)</b> 126 = 2 · 3 · 3 · 7 <b>f)</b> ggT(36; 54) = 18</p>",
          },
        ],
      },
    ],
  };

  // Von jeder Übung führt ein Weg zum Hefteintrag, falls es zu ihr einen gibt. Selbsttest und Übungszirkel (ankerplatz.js)
  // brauchen dazu noch die Seite, auf der die Übung steht.
  {
    const K = THEMEN.nat.kapitel.map(k => k.stunden || [k]);
    const ort = (i, j, s) => `#5-nat-${i + 1}${j ? "-" + (j + 1) : ""}/${K[i][j].schritte.indexOf(s) + 1}`;
    const heft = K.map((S, i) => {
      const j = S.findIndex(st => st.schritte.some(s => s.art == "heftseite"));
      if (j < 0) return;
      const seite = S[j].schritte.find(s => s.art == "heftseite");
      return ort(i, j, seite);
    });
    K.forEach((S, i) =>
      S.forEach((st, j) =>
        st.schritte
          .filter(s => s.art == "training")
          .forEach(s => {
            s.heft = heft[(s.eintrag || THEMEN.nat.kapitel[i].eintrag || i + 1) - 1];
            ANKERPLATZ.wo[s.was] = { heft: s.heft, uebe: ort(i, j, s) };
          }),
      ),
    );
  }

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

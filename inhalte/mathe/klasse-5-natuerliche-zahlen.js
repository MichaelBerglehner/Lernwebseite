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
   eintrag: Nummer der Kachel, in der der Hefteintrag dazu steht, wenn es nicht die eigene ist.
   lehrer: Aufteilung und Aufgaben richten sich nach dem Schulbuch „Mathematik 5“ (Westermann, Ausgabe 2016),
   dazu Arbeitsheft und Thema bei Bettermarks, zu sehen auf der Startseite der Stunde.

   Die Reihenfolge der Kacheln bleibt, wie sie ist: Die Nummer steht in der Adresse, zum Beispiel mathe.html#5-nat-6 für
   1.6 Runden und mathe.html#5-nat-6-2 für die zweite Stunde davon. Kacheln ohne Schritte heißen „Kommt bald“. */
{
  const B = "bilder/mathe/";
  const { zwei, R, hoelzer } = SYSTEME;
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

  // Stellenwerttafel für eine Dualzahl und die sieben römischen Zeichen, beide für den Hefteintrag
  const tafel2 = z =>
    `<table class="ma-tafel"><thead><tr>${SYSTEME.werte(z)
      .map(n => `<th scope="col">${n}</th>`)
      .join("")}</tr></thead><tbody><tr>${[...z].map(c => `<td>${c}</td>`).join("")}</tr></tbody></table>`;
  const ZEICHEN = `<table class="ma-tafel ma-zeichen"><thead><tr>${[..."IVXLCDM"].map((c, i) => `<th scope="col"><b class="${i % 2 ? "fg" : "fb"}">${c}</b></th>`).join("")}</tr></thead><tbody><tr>${[..."IVXLCDM"].map(c => `<td>${SYSTEME.WERT[c]}</td>`).join("")}</tr></tbody></table>`;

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
      {
        titel: "1.1 Natürliche Zahlen",
        ohne: true,
        eintrag: 2, // Der Hefteintrag dazu steht in der zweiten Kachel, wie im Buch in einem Kasten
        bild: B + "nat-1.svg",
        start:
          "„Wer die größere Zahl sagt, gewinnt!“ Ham Ster ist sicher, dass ihn keiner schlägt. Er kennt nämlich die größte Zahl der Welt. Behauptet er jedenfalls. Trittst du gegen ihn an?",
        material: "Papier und Stift",
        lehrer: { buch: "S. 20, Nr. 1 und 2, und S. 21, Nr. 8 und 9", heft: "S. 6" },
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
            info: "Zeichne Bögen von Zahl zu Zahl und schreib darüber, was gerechnet wird. Dann siehst du die Regel.",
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
            s.heft = heft[(THEMEN.nat.kapitel[i].eintrag || i + 1) - 1];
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

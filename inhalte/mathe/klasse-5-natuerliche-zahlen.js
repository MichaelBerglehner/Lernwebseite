/* Mathematik, Klasse 5, Lernbereich 1: Natürliche Zahlen. 41 Kacheln auf sieben Inseln, zusammen 50 Stunden.

   Jede Kachel ist ein Kapitel mit Schritten, wie in den Modulen für Informatik (siehe js/lernen/stunde.js). Dazu kommen für
   Mathematik diese Arten, erklärt oben in der genannten Datei:
   warm, training   schnelle Aufgaben und Übungen mit drei Stufen   js/mathe/training.js
   entdecken        Werkstatt zum Ausprobieren                      js/mathe/entdecken.js
   kino             Video mit Fragen                                js/mathe/kino.js
   heftseite        Hefteintrag zum Mitschreiben                    js/mathe/heft.js

   Die Reihenfolge der Kacheln bleibt, wie sie ist: Die Nummer steht in der Adresse, zum Beispiel mathe.html#5-nat-6 für
   1.6 Runden. Kacheln ohne Schritte heißen „Kommt bald“.
   lehrer: Stunden, Seiten im Arbeitsheft (Westermann) und Thema bei Bettermarks, zu sehen auf der Startseite der Kachel. */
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
  const ZWEI = "Arbeitet zu zweit. Zuerst vermuten, dann ausprobieren!";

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
        start:
          "Im flachen Wasser bei Strahlsund landen jeden Herbst Kraniche, so weit das Auge reicht. Deka zählt sie am Abend und will alles auf einen Zahlenstrahl zeichnen. Nur: Wie bekommt man 24 000 Kraniche ins Heft?",
        material: "dein Heft, Bleistift und Lineal",
        lehrer: { std: 2, heft: "S. 7, Aufgabe 1", bett: "Zahlenstrahl" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [["plus"], ["minus"], ["doppelt"], ["mal"], ["geteilt"]],
          },
          { art: "entdecken", was: "heftbreite", titel: "Passt das ins Heft?", min: 12, info: ZWEI },
          {
            art: "kino",
            titel: "Zahlen auf einem Pfeil",
            min: 5,
            info: "Lest zuerst die Fragen. Dann wisst ihr, worauf ihr beim Ansehen achten müsst.",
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
            titel: "Ab ins Heft!",
            min: 9,
            info: "Tippt zuerst an, was in die Lücken gehört. Schreibt dann alles ab und zeichnet den Zahlenstrahl mit dem Lineal.",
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
                  "{p:Einteilung:} Die größte Zahl ist 24 000. Mein Heft hat 30 Kästchen. Also steht 1 Kästchen für [[1000|100]].",
                ],
              },
            ],
          },
          {
            art: "training",
            was: "strahl-lesen",
            titel: "Zahlen ablesen",
            min: 12,
            info: STERNE,
            stopp: "Hier endet die erste Stunde.",
          },
          {
            art: "warm",
            titel: "Wieder warm werden",
            min: 5,
            info: LOS,
            aus: [["strahl-lesen", 0], ["strahl-lesen", 0], ["nachbarn", 0], ["plus"], ["mal"]],
          },
          {
            art: "training",
            was: "strahl-setzen",
            titel: "Zahlen eintragen",
            min: 12,
            info: "Zieh das Fähnchen an die richtige Stelle. Die Pfeile darunter schieben es einen Schritt weiter.",
          },
          {
            art: "training",
            was: "vergleichen",
            titel: "Vergleichen und ordnen",
            min: 12,
            info: "Kleiner, gleich oder größer?",
          },
          {
            art: "training",
            was: "nachbarn",
            titel: "Nachbarn und Mitte",
            min: 10,
            info: "Vorgänger, Nachfolger und die Zahl genau dazwischen",
          },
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
            wort: "Rechne im Heft",
            titel: "Wer läuft am meisten?",
            zusatz: "Hausaufgabe",
            info: "Oder im Arbeitsheft: Seite 7, Aufgabe 1",
            hilfe: [
              "Zu a): Die größte Zahl ist 13 500. Probiere 100, 200, 500 und 1000 Schritte für ein Kästchen aus.",
              "Zu c): Wie weit ist es von 6000 bis 9000? Geh davon die Hälfte.",
            ],
            text: [
              "Deka hat am Sonntag mitgezählt, wie viele Schritte jeder gegangen ist:",
              '<table class="ma-tabelle"><tbody><tr><th scope="col">Alba</th><th scope="col">Ham Ster</th><th scope="col">Hafenhund</th><th scope="col">Deka</th></tr><tr><td>1500</td><td>6000</td><td>9000</td><td>13 500</td></tr></tbody></table>',
              "<b>a)</b> Dein Heft ist 30 Kästchen breit. Für wie viele Schritte steht ein Kästchen, wenn alles passen und jede Zahl genau auf einer Linie liegen soll?",
              "<b>b)</b> Zeichne den Zahlenstrahl und trage alle vier ein.",
              "<b>c)</b> Welche Zahl liegt genau in der Mitte zwischen Ham Ster und Hafenhund?",
            ],
            kontrolle: { frage: "Zähle deine Zahlen aus a) und c) zusammen:", code: "8000" },
            loesung: `<p><b>a)</b> 500 Schritte. Dann braucht Deka 27 Kästchen.</p>${STRAHL.bild({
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
            })}<p><b>c)</b> 7500, denn 6000 + 1500 = 7500 und 9000 − 1500 = 7500.</p>`,
          },
        ],
      },

      baustelle("1.3 Zahlenfolgen", "3, 6, 9 …", 1, [V.folgen]),
      baustelle("1.4 Zahlenmengen", "7 ∈ ℕ", 1, [V.mengen]),

      {
        titel: "1.5 Große Zahlen",
        ohne: true,
        bild: B + "nat-5.svg",
        start:
          "Ham Ster hat den ganzen Strand nach Muscheln abgesucht. Jetzt liegt ein Haufen an Deck, und Alba will wissen, wie viele es sind. Einzeln zählen? Da kommt jedes Mal etwas anderes heraus.",
        material: "dein Heft und fünf kleine Zettel mit den Ziffern 7, 0, 3, 9 und 4",
        lehrer: { std: 2, heft: "S. 8", bett: "Natürliche Zahlen - große Zahlen" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [["zehner"], ["zehner"], ["mal"], ["nachbarn", 0], ["strahl-lesen", 0], ["vergleichen", 0]],
          },
          { art: "entdecken", was: "packen", titel: "Wie viele Muscheln?", min: 12, info: ZWEI },
          {
            art: "kino",
            titel: "So eine lange Zahl!",
            min: 6,
            info: "Lest zuerst die Fragen. Dann wisst ihr, worauf ihr beim Ansehen achten müsst.",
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
            titel: "Ab ins Heft!",
            min: 9,
            info: "Tippt zuerst an, was in die Lücken gehört. Schreibt dann alles ab. Für jede Stelle braucht ihr ein Kästchen.",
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
          {
            art: "training",
            was: "stellen",
            titel: "Stellenwerttafel",
            min: 12,
            info: STERNE,
            stopp: "Hier endet die erste Stunde.",
          },
          {
            art: "entdecken",
            was: "karten",
            titel: "Fünf Karten, drei Zahlen",
            min: 9,
            info: "Legt zuerst mit euren Zetteln, dann hier.",
          },
          {
            art: "training",
            was: "worte",
            titel: "Zahlen in Worten",
            min: 12,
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
            schluss: '<p class="ma-ef">Zum Weiterdenken: Wie viele Sekunden bist du schon auf der Welt?</p>',
          },
          {
            art: "blatt",
            wort: "Rechne im Heft",
            titel: "Zahlen schreiben",
            zusatz: "Hausaufgabe",
            info: "Oder im Arbeitsheft: Seite 8",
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

      {
        titel: "1.6 Runden",
        ohne: true,
        bild: B + "nat-6.svg",
        start:
          "Am Hafen hängt eine Tafel: „Heute rund 4000 Kraniche“. Dabei hat Deka 4200 gezählt. Stimmt die Tafel trotzdem? Und ab wann muss jemand hinaufklettern und eine 5 anschreiben?",
        material: "dein Heft",
        lehrer: { std: 2, heft: "S. 9", bett: "Runden natürlicher Zahlen" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [
              ["nachbarn", 1],
              ["nachbarn", 1],
              ["stellen", 0],
              ["strahl-lesen", 1],
              ["veraendern", 0],
              ["minus"],
            ],
          },
          { art: "entdecken", was: "kipp", titel: "Wo kippt es?", min: 12, info: ZWEI },
          {
            art: "kino",
            titel: "Auf oder ab?",
            min: 5,
            info: "Lest zuerst die Fragen. Dann wisst ihr, worauf ihr beim Ansehen achten müsst.",
            film: V.runden,
            fragen: [
              ["Bei welchen Ziffern wird abgerundet?", ["*0, 1, 2, 3, 4", "1, 2, 3, 4, 5"]],
              ["Was wird aus den Ziffern rechts davon?", ["Sie fallen weg.", "*Sie werden zu Nullen."]],
            ],
          },
          {
            art: "heftseite",
            titel: "Ab ins Heft!",
            min: 9,
            info: "Tippt zuerst an, was in die Lücken gehört. Schreibt dann alles ab.",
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
          {
            art: "training",
            was: "runden",
            titel: "Runden",
            min: 12,
            info: STERNE,
            stopp: "Hier endet die erste Stunde.",
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Stille Post",
            min: 8,
            info: "Was geht hier schief? Besprecht es zu zweit.",
            wer: "deka-schreibt",
            sagt: "Heute waren es genau <b>4447</b> Kraniche. Ham Ster, sag bitte Alba Bescheid, auf Zehner gerundet reicht.",
            kette: [
              {
                f: "Was sagt Ham Ster zu Alba?",
                a: 4450,
                h: "Auf Zehner gerundet: Schau auf die Einer.",
                l: "Die Einer sind 7, also aufrunden: 4447 ≈ 4450.",
                dann: ["alba", "Rund 4450, danke! Für die Zeitung genügen Hunderter. Ich runde also weiter."],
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
            schluss: '<p class="ma-ef">Erfindet selbst eine Zahl, bei der die Stille Post schiefgeht.</p>',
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
            titel: "Erst runden, dann rechnen?",
            min: 6,
            zusatz: "Für Schnelle",
            info: "Findet heraus, was besser ist.",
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
                f: "Was merkt ihr euch?",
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
            wort: "Rechne im Heft",
            titel: "Zahlen in der Zeitung",
            zusatz: "Hausaufgabe",
            info: "Oder im Arbeitsheft: Seite 9",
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

  // Zurück vom Übungsschritt zum Hefteintrag: Nummer der Seite, auf der er steht
  THEMEN.nat.kapitel.forEach(k => {
    const heft = k.schritte.findIndex(s => s.art == "heftseite");
    if (heft >= 0) k.schritte.forEach(s => s.art == "training" && (s.heft = heft + 1));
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

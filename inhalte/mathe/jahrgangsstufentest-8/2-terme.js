/* Jahrgangsstufentest Mathematik 8 II/III, Kachel 2: Terme

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Terme",
  bild: "bilder/mathe/ter7.svg",
  info: "Zusammenfassen, einsetzen, aufstellen",
  material: "Papier und Stift. Kein Taschenrechner!",
  start: "Terme zusammenfassen bringt im Test schnelle Punkte. Übe auch, Terme zu einer Tabelle oder einem Text zu finden.",
  videos: [
    ["Terme: Wiederholung", "Q0JpwJObtWA", "4:55"],
    ["Terme aufstellen", "vjOhmk8EYT0", "6:25"],
    ["Terme addieren und subtrahieren", "j7yC_zaCmLs", "4:52"],
    ["Terme multiplizieren", "OMsYpNfbvB4", "3:57"],
  ],

  wissen: {
    text: [
      "<b>Plus und Minus:</b> Nur Gleichartiges darfst du zusammenfassen. 7x + 2x = 9x, aber 7x + 2 bleibt stehen.",
      "<b>Achtung:</b> x ist dasselbe wie 1x. Also 6x − x = 5x.",
      "<b>Mal und Geteilt:</b> Rechne mit den Zahlen und mit den Variablen getrennt. 2x · 5x = 10x<sup>2</sup> und 12x<sup>3</sup> : (4x) = 3x<sup>2</sup>",
      "<b>Punkt vor Strich</b> gilt auch bei Termen. 10x − x · 3 = 10x − 3x = 7x",
      "<b>Klammer auflösen:</b> Jedes Glied in der Klammer wird multipliziert. 2 · (x + 6) = 2x + 12",
      "<b>Gleichwertig</b> sind zwei Terme, wenn sie für jede Zahl denselben Wert haben. Mit einer einzigen Zahl kannst du zeigen, dass sie es nicht sind.",
    ],
  },

  reihen: [
    // ---------- 1: Zusammenfassen (leicht) ----------
    {
      titel: "Zusammenfassen", min: 7,
      schritte: [
        {
          art: "ordnen", titel: "Was ist gleichartig?",
          info: "Nur gleichartige Glieder darfst du zusammenfassen. Sortiere zuerst.",
          gruppen: ["x", "x<sup>2</sup>", "Zahl"],
          dinge: [
            ["5x", 0],
            ["0,5x<sup>2</sup>", 1],
            ["−x", 0],
            ["7", 2],
            ["2 · 3x", 0],
            ["x · x", 1],
          ],
          hilfe: [
            "Rechne aus, wenn zwei Dinge malgenommen werden: 2 · 3x = 6x",
          ],
        },
        {
          info: "Fasse so weit wie möglich zusammen.",
          aufgaben: [
            ["<span class=\"j-rechnung\">7x + 4 + 2x</span>", "§term:9x+4", "7x + 2x = 9x. Die 4 bleibt stehen: 9x + 4", ["Welche Glieder haben ein x?"]],
            ["<span class=\"j-rechnung\">8x − 3 − 3x + 7</span>", "§term:5x+4", "8x − 3x = 5x und −3 + 7 = 4, also 5x + 4", ["Das Zeichen vor dem Glied gehört dazu.", "8x − 3x und −3 + 7"]],
            ["<span class=\"j-rechnung\">5x<sup>2</sup> + 8x + 3x<sup>2</sup></span>", "§term:8x²+8x", "5x<sup>2</sup> + 3x<sup>2</sup> = 8x<sup>2</sup>. Mit 8x geht es nicht weiter: 8x<sup>2</sup> + 8x", ["x und x<sup>2</sup> sind nicht gleichartig."]],
            ["<span class=\"j-rechnung\">6x − x − 2x</span>", "§term:3x", "6x − 1x − 2x = 3x", ["x ist dasselbe wie 1x."]],
            ["<span class=\"j-rechnung\">3x + 10 − 7x</span>", "§term:-4x+10", "3x − 7x = −4x, also −4x + 10", ["3 − 7 ist negativ."]],
          ],
        },
      ],
    },

    // ---------- 2: Malnehmen und teilen (leicht) ----------
    {
      titel: "Malnehmen und teilen", min: 6,
      info: "Rechne mit den Zahlen und mit den Variablen getrennt.",
      aufgaben: [
        ["Vereinfache:<span class=\"j-rechnung\">4 · 3x</span>", "§term:12x", "4 · 3 = 12, also 12x", ["Multipliziere nur die Zahlen."]],
        ["Vereinfache:<span class=\"j-rechnung\">2x · 5x</span>", "§term:10x²", "2 · 5 = 10 und x · x = x<sup>2</sup>, also 10x<sup>2</sup>", ["Was ist x · x?"]],
        ["Vereinfache:<span class=\"j-rechnung\">18x : 6</span>", "§term:3x", "18 : 6 = 3, also 3x", ["Teile nur die Zahl vor dem x."]],
        ["Welcher Exponent fehlt?<span class=\"j-rechnung\">x<sup>2</sup> · x<sup>3</sup> = x<sup>☐</sup></span>", "§5", "Gleiche Basis: 2 + 3 = 5, also x<sup>5</sup>", ["x · x mal x · x · x"]],
        ["Vereinfache:<span class=\"j-rechnung\">12x<sup>3</sup> : (4x)</span>", "§term:3x²", "12 : 4 = 3 und x<sup>3</sup> : x = x<sup>2</sup>, also 3x<sup>2</sup>", ["12 : 4 und x<sup>3</sup> : x"]],
      ],
    },

    // ---------- 3: Zahlen einsetzen (leicht) ----------
    {
      titel: "Zahlen einsetzen", min: 7,
      info: "Schreib die Zahl an die Stelle von x. Negative Zahlen bekommen eine Klammer.",
      aufgaben: [
        ["Berechne den Wert für x = 5:<span class=\"j-rechnung\">4x − 3</span>", "§17", "4 · 5 − 3 = 20 − 3 = 17", ["4x heißt 4 · x."]],
        ["Berechne den Wert für x = −4:<span class=\"j-rechnung\">2x + 9</span>", "§1", "2 · (−4) + 9 = −8 + 9 = 1", ["2 · (−4) = −8"]],
        ["Berechne den Wert für x = 3:<span class=\"j-rechnung\">x<sup>2</sup> + x</span>", "§12", "3<sup>2</sup> + 3 = 9 + 3 = 12", ["Setz für beide x die 3 ein."]],
        ["Berechne den Wert für x = −6:<span class=\"j-rechnung\">7x − 2x</span>", "§-30", "Zuerst zusammenfassen: 7x − 2x = 5x. Dann 5 · (−6) = −30", ["Fasse den Term zuerst zusammen, dann rechnest du nur einmal."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-2d.svg\" alt=\"Quader mit den Kantenlängen 2x, x und 5\">Alle Längen sind in cm angegeben. Wie groß ist das Volumen für x = 3?", "§90|cm³", "Die Kanten sind 6 cm, 3 cm und 5 cm lang: 6 · 3 · 5 = 90", ["Rechne zuerst die Länge 2x aus.", "Volumen = Länge mal Breite mal Höhe"]],
      ],
    },

    // ---------- 4: Umfang und Flächeninhalt (mittel) ----------
    {
      titel: "Umfang und Flächeninhalt", min: 8,
      info: "Stell den Term auf und fasse ihn so weit wie möglich zusammen.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-2a.svg\" alt=\"Gleichschenkliges Dreieck: zwei Seiten sind 2x lang, die dritte x + 4\">Gib einen Term für den Umfang an.", "§term:5x+4", "2x + 2x + x + 4 = 5x + 4", ["Umfang: alle Seiten zusammenzählen"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-2a.svg\" alt=\"Gleichschenkliges Dreieck: zwei Seiten sind 2x lang, die dritte x + 4\">Wie lang ist der Umfang für x = 6 cm?", "§34|cm", "5 · 6 + 4 = 34", ["Setz 6 in deinen Term 5x + 4 ein."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-2b.svg\" alt=\"Rechteck mit den Seitenlängen 3x und 4\">Gib einen Term für den Flächeninhalt an.", "§term:12x", "Länge mal Breite: 3x · 4 = 12x", ["Flächeninhalt vom Rechteck: Länge mal Breite"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-2b.svg\" alt=\"Rechteck mit den Seitenlängen 3x und 4\">Gib einen Term für den Umfang an.", "§term:6x+8", "2 · 3x + 2 · 4 = 6x + 8", ["Jede Seite kommt zweimal vor."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-2c.svg\" alt=\"Quadrat mit der Seitenlänge x + 2\">Gib einen Term für den Umfang an. Löse die Klammer auf.", "§term:4x+8", "4 · (x + 2) = 4x + 8", ["Alle vier Seiten sind gleich lang: 4 · (x + 2)"]],
      ],
    },

    // ---------- 5: Terme und Tabellen (mittel) ----------
    {
      titel: "Terme und Tabellen", min: 9,
      schritte: [
        {
          info: "Welcher Term passt zur Wertetabelle? Setz zur Probe zwei Zahlen ein.",
          aufgaben: [
            ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-2e.svg\" alt=\"Wertetabelle: Für x gleich 0, 1, 2, 3 hat der Term die Werte 5, 7, 9, 11\">Gib den Term an.", "§term:2x+5", "Für x = 0 ist der Wert 5. Wird x um 1 größer, wird der Wert um 2 größer: 2x + 5", ["Der Wert für x = 0 ist die Zahl ohne x.", "Um wie viel wächst der Wert von Spalte zu Spalte?"]],
            ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-2f.svg\" alt=\"Wertetabelle: Für x gleich −1, 0, 1, 2 hat der Term die Werte −4, −1, 2, 5\">Gib den Term an.", "§term:3x-1", "Für x = 0 ist der Wert −1. Von Spalte zu Spalte kommen 3 dazu: 3x − 1", ["Such zuerst die Spalte mit x = 0."]],
            ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-2g.svg\" alt=\"Wertetabelle: Für x gleich −2, −1, 0, 1, 2 hat der Term die Werte 4, 1, 0, 1, 4\">Welcher Term passt?", ["2x", "*x^2", "x + 2", "−2x"], "(−2)<sup>2</sup> = 4, (−1)<sup>2</sup> = 1, 0<sup>2</sup> = 0, 1<sup>2</sup> = 1, 2<sup>2</sup> = 4", ["−2 und 2 haben denselben Wert. Bei welchem Term fällt das Minus weg?"]],
            ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-2h.svg\" alt=\"Wertetabelle: Für x gleich 1, 2, 3, 4 hat der Term die Werte 9, 8, 7, 6\">Gib den Term an.", "§term:10-x", "x und der Wert ergeben zusammen immer 10, also 10 − x", ["Zähle x und den Wert darunter zusammen."]],
          ],
        },
        {
          art: "tabelle", titel: "Tabelle ausfüllen",
          info: "Setz die Zahlen für x ein und rechne aus.",
          kopf: ["x", "−1", "0", "1", "4"],
          zeilen: [
            ["x<sup>2</sup> − 2x", "[[3]]", "[[0]]", "[[−1]]", "[[8]]"],
          ],
          hilfe: [
            "x = −1: (−1)<sup>2</sup> − 2 · (−1) = 1 + 2",
          ],
        },
      ],
    },

    // ---------- 6: Klammern auflösen (mittel) ----------
    {
      titel: "Klammern auflösen", min: 7,
      info: "Die Zahl vor der Klammer gehört zu jedem Glied in der Klammer.",
      aufgaben: [
        ["Löse die Klammer auf:<span class=\"j-rechnung\">3 · (x + 5)</span>", "§term:3x+15", "3 · x + 3 · 5 = 3x + 15", ["3 · x und 3 · 5"]],
        ["Vereinfache:<span class=\"j-rechnung\">3 · (2 − x) + 5x</span>", "§term:2x+6", "6 − 3x + 5x = 2x + 6", ["Zuerst die Klammer: 3 · 2 − 3 · x", "Dann zusammenfassen: −3x + 5x"]],
        ["Vereinfache:<span class=\"j-rechnung\">4 · (x − 2) + x</span>", "§term:5x-8", "4x − 8 + x = 5x − 8", ["4 · x und 4 · 2"]],
        ["Löse die Klammer auf:<span class=\"j-rechnung\">5 · (2a + 3b)</span>", "§term:10a+15b", "5 · 2a + 5 · 3b = 10a + 15b", ["a und b sind nicht gleichartig. Beide bleiben stehen."]],
        ["Löse die Klammer auf:<span class=\"j-rechnung\">6 · <span class=\"j-kl\">(</span><span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span>x + 1<span class=\"j-kl\">)</span></span>", "§term:3x+6", "6 · <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span>x = 3x und 6 · 1 = 6, also 3x + 6", ["Die Hälfte von 6x ist 3x."]],
      ],
    },

    // ---------- 7: Terme mit Potenzen (mittel) ----------
    {
      titel: "Terme mit Potenzen", min: 7,
      info: "Zuerst Mal und Geteilt, dann Plus und Minus. Auf der Tastatur schreibst du x<sup>2</sup> als x&#94;2 und x<sup>3</sup> als x&#94;3.",
      aufgaben: [
        ["Vereinfache:<span class=\"j-rechnung\">10x<sup>2</sup> − 3x<sup>2</sup></span>", "§term:7x²", "10 − 3 = 7, also 7x<sup>2</sup>", ["Beide Glieder haben x<sup>2</sup>. Sie sind gleichartig."]],
        ["Vereinfache:<span class=\"j-rechnung\">x<sup>2</sup> · x + 4x<sup>3</sup></span>", "§term:5x³", "x<sup>2</sup> · x = x<sup>3</sup>, dann 1x<sup>3</sup> + 4x<sup>3</sup> = 5x<sup>3</sup>", ["Punkt vor Strich: Was ist x<sup>2</sup> · x?"]],
        ["Vereinfache:<span class=\"j-rechnung\">3x · 2x + x<sup>2</sup></span>", "§term:7x²", "3x · 2x = 6x<sup>2</sup>, dann 6x<sup>2</sup> + 1x<sup>2</sup> = 7x<sup>2</sup>", ["3x · 2x = 6x<sup>2</sup>"]],
        ["Vereinfache:<span class=\"j-rechnung\">5x<sup>2</sup> · 2x : x</span>", "§term:10x²", "5x<sup>2</sup> · 2x = 10x<sup>3</sup> und 10x<sup>3</sup> : x = 10x<sup>2</sup>", ["Rechne von links nach rechts.", "x<sup>2</sup> · x : x = x<sup>2</sup>"]],
        ["Vereinfache:<span class=\"j-rechnung\">x · x<sup>2</sup> + 2</span>", "§term:x³+2", "x · x<sup>2</sup> = x<sup>3</sup>. Die 2 bleibt stehen: x<sup>3</sup> + 2", ["x<sup>3</sup> und 2 sind nicht gleichartig."]],
      ],
    },

    // ---------- 8: Fehler finden (schwer) ----------
    {
      titel: "Fehler finden", min: 8,
      info: "Hier hat jeder einen Fehler gemacht.",
      aufgaben: [
        ["So rechnet Paul. Was hat er übersehen?<span class=\"j-rechnung\">10x − x · 3 = 9x · 3 = 27x</span>", ["x · 3 ist dasselbe wie x^3.", "10x − x ist 10 und nicht 9x.", "*Punkt vor Strich: Zuerst kommt x · 3."], "Zuerst x · 3 = 3x, dann erst die Subtraktion.", ["Was kommt zuerst: Minus oder Mal?"]],
        ["Wie heißt das richtige Ergebnis?<span class=\"j-rechnung\">10x − x · 3</span>", "§term:7x", "10x − 3x = 7x", ["x · 3 = 3x"]],
        ["Ella behauptet: 4x + 3 ist dasselbe wie 7x. Prüfe mit x = 2. Welchen Wert hat 4x + 3?", "§11", "4 · 2 + 3 = 11. Aber 7 · 2 = 14. Die Terme sind also nicht gleichwertig.", ["Setz 2 ein: 4 · 2 + 3"]],
        ["So rechnet Can. Wie heißt das richtige Ergebnis?<span class=\"j-rechnung\">2 · (x + 6) = 2x + 6</span>", "§term:2x+12", "Auch die 6 wird verdoppelt: 2x + 12", ["Was passiert mit der 6?"]],
        ["So rechnet Ida. Wie heißt das richtige Ergebnis?<span class=\"j-rechnung\">3x · 2x = 6x</span>", "§term:6x²", "x · x = x<sup>2</sup>, also 6x<sup>2</sup>", ["Wie oft steht x in der Rechnung?"]],
      ],
    },

    // ---------- 9: Was gilt immer? (schwer) ----------
    {
      titel: "Was gilt immer?", min: 9,
      info: "Hier geht es nicht um eine bestimmte Zahl. Überlege, was für alle Zahlen gilt.",
      aufgaben: [
        ["Welcher Term hat nie einen negativen Wert?", ["*(x − 5)^2", "x^2 − 5", "x − 5", "−x^2"], "Ein Quadrat ist nie negativ. Es ist 0 oder größer.", ["Setz 0 und 1 ein. Welche Terme fallen weg?"]],
        ["Welchen kleinsten Wert kann der Term haben?<span class=\"j-rechnung\">(x − 3)<sup>2</sup> + 2</span>", "§2", "Das Quadrat ist mindestens 0, nämlich für x = 3. Dann ist der Wert 0 + 2 = 2", ["Welchen kleinsten Wert hat ein Quadrat?"]],
        ["Für welche Zahl x hat der Term den Wert 0?<span class=\"j-rechnung\">(x + 4)<sup>2</sup></span>", "§-4", "Die Klammer muss 0 sein: −4 + 4 = 0, also x = −4", ["Wann ist x + 4 = 0?"]],
        ["Welcher Term ist gleichwertig zu 6x?", ["x · 2 · 3x", "x + 6", "*x + 2x + 3x", "x^6"], "x + 2x + 3x = 6x. Dagegen ist x · 2 · 3x = 6x<sup>2</sup>.", ["Fasse jeden Term zusammen."]],
        ["Warum sind diese Terme gleichwertig?<span class=\"j-rechnung\">2 · (x + 3)</span><span class=\"j-rechnung\">2x + 6</span>", ["*Sie haben für jede Zahl denselben Wert.", "Sie haben für x = 0 denselben Wert.", "In beiden kommen x und 2 vor."], "Löst du die Klammer auf, steht beide Male 2x + 6 da. Deshalb stimmt der Wert für jede Zahl überein. Eine einzige Zahl reicht als Begründung nicht.", ["x + 6 und 6 haben für x = 0 auch denselben Wert. Sind sie gleichwertig?"]],
      ],
    },

    // ---------- 10: Terme aufstellen (schwer) ----------
    {
      titel: "Terme aufstellen", min: 9,
      info: "Überlege zuerst: Was kommt nur einmal vor? Was kommt x-mal vor?",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-2i.svg\" alt=\"Preistafel der Trampolinhalle: Eintritt 9 Euro, jede Stunde 4 Euro\">Gib einen Term an: Wie viel Euro kosten x Stunden mit Eintritt?", "§term:4x+9", "x-mal 4 € und einmal 9 €: 4x + 9", ["Was kosten 2 Stunden? 2 · 4 + 9"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-2j.svg\" alt=\"Brennende Kerze, 12 cm hoch\">Jede Stunde brennt die Kerze 2 cm ab. Gib einen Term an: Wie viele Zentimeter hoch ist sie nach x Stunden?", "§term:12-2x", "Nach x Stunden fehlen 2x cm: 12 − 2x", ["Wie hoch ist sie nach 1 Stunde? Und nach 2 Stunden?"]],
        ["Schreib als Term: Multipliziere eine Zahl x mit 5 und subtrahiere dann 4.", "§term:5x-4", "Das Fünffache von x ist 5x. Dann 4 abziehen: 5x − 4", ["Geh der Reihe nach: zuerst mal 5, dann minus 4."]],
        ["Ein Handyvertrag kostet einmalig 25 € und dann 10 € im Monat. Gib einen Term an: Wie viel Euro sind das nach x Monaten?", "§term:10x+25", "x-mal 10 € und einmal 25 €: 10x + 25", ["Was zahlst du nur einmal?"]],
        ["Ein Handyvertrag kostet einmalig 25 € und dann 10 € im Monat. Wie viel Euro sind das nach einem Jahr?", "§145|€", "10 · 12 + 25 = 120 + 25 = 145", ["Ein Jahr hat 12 Monate. Setz 12 in 10x + 25 ein."]],
      ],
    },
  ],
});

/* Grundwissentest Mathematik 9, Kachel 3: Gleichungen

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Gleichungen",
  bild: "bilder/mathe/bru8.svg",
  info: "Klammern, Brüche, Definitionsmenge",
  material: "Papier und Stift. Kein Taschenrechner!",
  start: "In jedem Test löst du zwei Gleichungen, eine davon mit x im Nenner. Mit der Probe merkst du sofort, ob dein Ergebnis stimmt.",
  videos: [
    ["Gleichungen lösen", "NSa6nzg8HyQ", "5:30"],
    ["Gleichungen mit Klammern", "Kixtlt-j3Vw", "5:14"],
    ["Definitionsmenge", "VwwlK5zH1WY", "5:45"],
    ["Bruchgleichungen", "NfVgXs5mdTc", "6:22"],
  ],

  wissen: {
    text: [
      "<b>Mit Klammern:</b> 1. Klammern auflösen. 2. Jede Seite zusammenfassen. 3. Glieder mit x nach links, Zahlen nach rechts. 4. Durch die Zahl vor dem x teilen.",
      "<b>x<sup>2</sup> auf beiden Seiten:</b> Meist fällt es weg. Zieh es auf beiden Seiten ab.",
      "<b>Definitionsmenge:</b> Durch 0 darfst du nicht teilen. Alle Zahlen, für die ein Nenner 0 wird, sind verboten: D = ℚ \\ {0; 3}",
      "<b>Bruchgleichung:</b> Steht auf beiden Seiten nur ein Bruch, multiplizierst du über Kreuz: Aus <span class=\"br\" role=\"img\" aria-label=\"2 durch x\"><i>2</i><i>x</i></span> = <span class=\"br\" role=\"img\" aria-label=\"3 durch (x + 1)\"><i>3</i><i>(x + 1)</i></span> wird 2 · (x + 1) = 3 · x",
      "<b>Am Ende prüfen:</b> Gehört die Lösung zur Definitionsmenge? Stimmt die Probe?",
    ],
  },

  reihen: [
    // ---------- 1: Aufwärmen (leicht) ----------
    {
      titel: "Aufwärmen", min: 6,
      info: "Wie heißt x? Setz dein Ergebnis zur Probe ein.",
      aufgaben: [
        ["<span class=\"j-rechnung\">4x − 9 = 15</span>", "§6", "4x = 24, also x = 6. Probe: 4 · 6 − 9 = 15", ["Addiere zuerst 9 auf beiden Seiten."]],
        ["<span class=\"j-rechnung\">7x + 2 = 3x + 14</span>", "§3", "4x = 12, also x = 3", ["Zieh 3x und 2 auf beiden Seiten ab."]],
        ["<span class=\"j-rechnung\">5 − 2x = 11</span>", "§-3", "−2x = 6, also x = −3", ["Zieh zuerst 5 ab.", "6 : (−2)"]],
        ["<span class=\"j-rechnung\">x − 8 = 4x + 1</span>", "§-3", "−9 = 3x, also x = −3", ["Bring x nach rechts und die 1 nach links."]],
        ["<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span>x = 9</span>", "§12", "x = 9 : <span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span> = 9 · <span class=\"br\" role=\"img\" aria-label=\"4 durch 3\"><i>4</i><i>3</i></span> = 12", ["Multipliziere mit 4 und teile dann durch 3."]],
      ],
    },

    // ---------- 2: Mit Klammern (leicht) ----------
    {
      titel: "Mit Klammern", min: 7,
      info: "Löse zuerst die Klammern auf. Achte auf ein Minus davor.",
      aufgaben: [
        ["<span class=\"j-rechnung\">4x − 3 = 2 · (x + 5)</span>", "§6,5", "4x − 3 = 2x + 10, also 2x = 13 und x = 6,5", ["2 · (x + 5) = 2x + 10"]],
        ["<span class=\"j-rechnung\">3 · (x − 4) = −(x − 8)</span>", "§5", "3x − 12 = −x + 8, also 4x = 20 und x = 5", ["Das Minus dreht beide Zeichen um: −x + 8"]],
        ["<span class=\"j-rechnung\">5x − (2x + 7) = 8</span>", "§5", "5x − 2x − 7 = 8, also 3x = 15 und x = 5", ["−(2x + 7) = −2x − 7"]],
        ["<span class=\"j-rechnung\">−2 · (3 − x) = 4x + 2</span>", "§-4", "−6 + 2x = 4x + 2, also −8 = 2x und x = −4", ["−2 · (−x) = 2x"]],
        ["<span class=\"j-rechnung\">0,5 · (4x − 6) = x + 1</span>", "§4", "2x − 3 = x + 1, also x = 4", ["Die Hälfte von 4x ist 2x, die Hälfte von 6 ist 3."]],
      ],
    },

    // ---------- 3: Wenn x² wegfällt (leicht) ----------
    {
      titel: "Wenn x² wegfällt", min: 8,
      info: "Auf beiden Seiten steht gleich viel x<sup>2</sup>. Zieh es ab, dann bleibt eine einfache Gleichung.",
      aufgaben: [
        ["<span class=\"j-rechnung\">x<sup>2</sup> + 3x = x<sup>2</sup> + 12</span>", "§4", "x<sup>2</sup> fällt weg: 3x = 12, also x = 4", ["Zieh x<sup>2</sup> auf beiden Seiten ab."]],
        ["<span class=\"j-rechnung\">x · (x + 5) = x<sup>2</sup> − 10</span>", "§-2", "x<sup>2</sup> + 5x = x<sup>2</sup> − 10, also 5x = −10 und x = −2", ["x · (x + 5) = x<sup>2</sup> + 5x"]],
        ["<span class=\"j-rechnung\">(x + 2) · (x + 3) = x<sup>2</sup> + 1</span>", "§-1", "x<sup>2</sup> + 5x + 6 = x<sup>2</sup> + 1, also 5x = −5 und x = −1", ["Jedes mal jedes: x<sup>2</sup> + 3x + 2x + 6"]],
        ["<span class=\"j-rechnung\">(4 − x) · (4 + x) = x · (8 − x)</span>", "§2", "16 − x<sup>2</sup> = 8x − x<sup>2</sup>, also 16 = 8x und x = 2", ["Links hilft die dritte binomische Formel: 16 − x<sup>2</sup>"]],
        ["<span class=\"j-rechnung\">3 · (x<sup>2</sup> − x) − 3x<sup>2</sup> = 2x + 20</span>", "§-4", "3x<sup>2</sup> − 3x − 3x<sup>2</sup> = −3x. Aus −3x = 2x + 20 folgt −5x = 20, also x = −4", ["Löse die Klammer auf. Was passiert mit 3x<sup>2</sup>?"]],
      ],
    },

    // ---------- 4: Definitionsmenge (mittel) ----------
    {
      titel: "Definitionsmenge", min: 8,
      info: "Welche Zahlen machen den Nenner zu 0? Diese Zahlen sind verboten.",
      aufgaben: [
        ["Welche Zahl darfst du nicht einsetzen?<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"5 durch (x − 7)\"><i>5</i><i>(x − 7)</i></span></span>", "§7", "x − 7 = 0 für x = 7", ["Wann ist der Nenner 0?"]],
        ["Welche Zahl darfst du nicht einsetzen?<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"x + 1 durch (2x + 8)\"><i>x + 1</i><i>(2x + 8)</i></span></span>", "§-4", "2x + 8 = 0, also 2x = −8 und x = −4. Der Zähler ist egal.", ["Löse 2x + 8 = 0."]],
        ["Welche beiden Zahlen darfst du nicht einsetzen?<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"3 durch (x · (x + 5))\"><i>3</i><i>(x · (x + 5))</i></span></span>", "§-5;0", "Ein Produkt ist 0, wenn ein Faktor 0 ist: x = 0 oder x = −5", ["Der Nenner besteht aus zwei Faktoren: x und x + 5"]],
        ["Welche Definitionsmenge passt zu dieser Gleichung?<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"2 durch (x − 1)\"><i>2</i><i>(x − 1)</i></span> = <span class=\"br\" role=\"img\" aria-label=\"7 durch (3x)\"><i>7</i><i>(3x)</i></span></span>", ["D = ℚ \\ {1; 3}", "*D = ℚ \\ {0; 1}", "D = ℚ \\ {−1; 0}", "D = ℚ \\ {1}"], "x − 1 = 0 für x = 1, und 3x = 0 für x = 0", ["Schau dir beide Nenner an."]],
        ["Zu welchem Nenner passt D = ℚ \\ {−2; 0}?", ["x · (x − 2)", "x + 2", "*3x · (x + 2)", "2x"], "3x · (x + 2) ist 0 für x = 0 und für x = −2.", ["Setz −2 und 0 in die Nenner ein. Beide Male muss 0 herauskommen."]],
      ],
    },

    // ---------- 5: Erste Bruchgleichungen (mittel) ----------
    {
      titel: "Erste Bruchgleichungen", min: 8,
      info: "Multipliziere über Kreuz. Danach ist es eine ganz normale Gleichung.",
      aufgaben: [
        ["<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"12 durch x\"><i>12</i><i>x</i></span> = 3</span>", "§4", "12 = 3x, also x = 4", ["Multipliziere beide Seiten mit x."]],
        ["<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span> = <span class=\"br\" role=\"img\" aria-label=\"5 durch (x + 4)\"><i>5</i><i>(x + 4)</i></span></span>", "§11", "x + 4 = 15, also x = 11", ["Über Kreuz: 1 · (x + 4) = 3 · 5"]],
        ["<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"3 durch x\"><i>3</i><i>x</i></span> = <span class=\"br\" role=\"img\" aria-label=\"5 durch (x + 2)\"><i>5</i><i>(x + 2)</i></span></span>", "§3", "3 · (x + 2) = 5x, also 3x + 6 = 5x und x = 3", ["Über Kreuz: 3 · (x + 2) = 5 · x"]],
        ["<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"1 durch x\"><i>1</i><i>x</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch (8 − x)\"><i>1</i><i>(8 − x)</i></span></span>", "§4", "8 − x = x, also 2x = 8 und x = 4", ["Gleiche Zähler: Dann müssen auch die Nenner gleich sein."]],
        ["<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"x durch (x + 6)\"><i>x</i><i>(x + 6)</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span></span>", "§2", "4x = x + 6, also 3x = 6 und x = 2", ["Über Kreuz: 4 · x = 1 · (x + 6)"]],
      ],
    },

    // ---------- 6: Lösung und Probe (mittel) ----------
    {
      titel: "Lösung und Probe", min: 7,
      schritte: [
        {
          art: "ordnen", titel: "Ist 2 eine Lösung?",
          info: "Setz 2 für x ein und rechne beide Seiten aus.",
          gruppen: ["2 ist Lösung", "2 ist keine Lösung"],
          dinge: [
            ["3x + 1 = 7", 0],
            ["x<sup>2</sup> = 8 − x", 1],
            ["<span class=\"br\" role=\"img\" aria-label=\"6 durch x\"><i>6</i><i>x</i></span> = x + 1", 0],
            ["5 − x = x + 2", 1],
            ["(x − 2) · (x + 4) = 0", 0],
            ["<span class=\"br\" role=\"img\" aria-label=\"x durch (x − 2)\"><i>x</i><i>(x − 2)</i></span> = 0", 1],
          ],
          hilfe: [
            "Kommt links und rechts dasselbe heraus, ist 2 eine Lösung.",
          ],
        },
        {
          info: "Mit der Probe prüfst du dein Ergebnis und auch das von anderen.",
          aufgaben: [
            ["Sina hat L = {−1} heraus. Stimmt das?<span class=\"j-rechnung\">2 · (x + 3) = −5x − 1</span>", ["*ja", "nein"], "Links 2 · 2 = 4, rechts 5 − 1 = 4", ["Setz −1 auf beiden Seiten ein."]],
            ["Emil hat L = {3} heraus. Warum kann das nicht stimmen?<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"4 durch (x − 3)\"><i>4</i><i>(x − 3)</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch x\"><i>1</i><i>x</i></span></span>", ["3 ist keine rationale Zahl.", "Der Zähler 4 ist größer als 1.", "*Für x = 3 wird ein Nenner 0."], "3 gehört nicht zur Definitionsmenge D = ℚ \\ {0; 3}.", ["Setz 3 in die Nenner ein."]],
            ["Wie heißt die Lösung wirklich?<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"4 durch (x − 3)\"><i>4</i><i>(x − 3)</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch x\"><i>1</i><i>x</i></span></span>", "§-1", "4x = x − 3, also 3x = −3 und x = −1", ["Über Kreuz: 4 · x = 1 · (x − 3)"]],
            ["Welche Gleichung hat die Lösung −2?", ["x^2 − x = 2", "3x = 6", "*x^2 + x = 2", "8 : x = 4"], "(−2)<sup>2</sup> + (−2) = 4 − 2 = 2", ["Setz −2 überall ein. (−2)<sup>2</sup> = 4"]],
          ],
        },
      ],
    },

    // ---------- 7: Schwierige Bruchgleichungen (mittel) ----------
    {
      titel: "Schwierige Bruchgleichungen", min: 9,
      info: "Setz beim Multiplizieren über Kreuz immer Klammern.",
      aufgaben: [
        ["<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"3 durch (x + 5)\"><i>3</i><i>(x + 5)</i></span> = <span class=\"br\" role=\"img\" aria-label=\"2 durch (x + 2)\"><i>2</i><i>(x + 2)</i></span></span>", "§4", "3 · (x + 2) = 2 · (x + 5), also 3x + 6 = 2x + 10 und x = 4", ["Über Kreuz: 3 · (x + 2) = 2 · (x + 5)"]],
        ["<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"4 durch (3x + 6)\"><i>4</i><i>(3x + 6)</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch (2x)\"><i>1</i><i>(2x)</i></span></span>", "§1,2", "8x = 3x + 6, also 5x = 6 und x = 1,2", ["Über Kreuz: 4 · 2x = 1 · (3x + 6)"]],
        ["<span class=\"j-rechnung\">3 = <span class=\"br\" role=\"img\" aria-label=\"x durch (x + 4)\"><i>x</i><i>(x + 4)</i></span></span>", "§-6", "3 · (x + 4) = x, also 3x + 12 = x und x = −6", ["Multipliziere beide Seiten mit x + 4."]],
        ["<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"5 durch (2x)\"><i>5</i><i>(2x)</i></span> = <span class=\"br\" role=\"img\" aria-label=\"2 durch (x − 1)\"><i>2</i><i>(x − 1)</i></span></span>", "§5", "5 · (x − 1) = 4x, also 5x − 5 = 4x und x = 5", ["Über Kreuz: 5 · (x − 1) = 2 · 2x"]],
        ["<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"2x durch (3x − 1)\"><i>2x</i><i>(3x − 1)</i></span> = <span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span></span>", "§3", "8x = 9x − 3, also x = 3", ["Über Kreuz: 4 · 2x = 3 · (3x − 1)"]],
      ],
    },

    // ---------- 8: Gleichungen im Alltag (schwer) ----------
    {
      titel: "Gleichungen im Alltag", min: 9,
      info: "Überlege zuerst, wofür x steht. Stell dann die Gleichung auf.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-3b.svg\" alt=\"Schild: Fahrrad auf Raten. Anzahlung 150 Euro, jeden Monat 45 Euro\">Ein Fahrrad kostet 690 €. x ist die Zahl der Monate. Welche Gleichung passt?", ["690 = 45 + 150x", "690 = 195x", "*690 = 150 + 45x", "690 = 45x − 150"], "Die Anzahlung kommt einmal dazu, die 45 € kommen x-mal.", ["Wie viel ist nach 2 Monaten bezahlt?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-3b.svg\" alt=\"Schild: Fahrrad auf Raten. Anzahlung 150 Euro, jeden Monat 45 Euro\">Ein Fahrrad kostet 690 €. Nach wie vielen Monaten ist es bezahlt?", "§12", "45x = 540, also x = 12", ["Zieh zuerst die Anzahlung ab."]],
        ["Zwei Busse bringen 92 Kinder ins Schullandheim. Im großen Bus sitzen 18 Kinder mehr als im kleinen. Wie viele sitzen im kleinen?", "§37", "x + x + 18 = 92, also 2x = 74 und x = 37", ["Im kleinen Bus sitzen x Kinder, im großen x + 18."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-3a.svg\" alt=\"Rechteck mit den Seitenlängen x + 6 und x\">Der Umfang ist 40 m. Wie groß ist x?", "§7|m", "2 · (x + 6) + 2 · x = 40, also 4x + 12 = 40 und x = 7", ["Umfang: beide Seiten doppelt"]],
        ["Lisa ist heute x Jahre alt, ihre Mutter viermal so alt. In 6 Jahren ist die Mutter dreimal so alt wie Lisa. Wie alt ist Lisa heute?", "§12", "4x + 6 = 3 · (x + 6), also 4x + 6 = 3x + 18 und x = 12", ["In 6 Jahren sind beide 6 Jahre älter: x + 6 und 4x + 6"]],
      ],
    },

    // ---------- 9: Zahlen und Brüche gesucht (schwer) ----------
    {
      titel: "Zahlen und Brüche gesucht", min: 9,
      info: "Nenn die gesuchte Zahl x und schreib die Geschichte als Gleichung.",
      aufgaben: [
        ["Addierst du zum Zähler und zum Nenner von <span class=\"br\" role=\"img\" aria-label=\"1 durch 5\"><i>1</i><i>5</i></span> dieselbe Zahl, bekommst du <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span>. Welche Zahl ist es?", "§3", "<span class=\"br\" role=\"img\" aria-label=\"1 + x durch 5 + x\"><i>1 + x</i><i>5 + x</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span>, also 2 + 2x = 5 + x und x = 3. Probe: <span class=\"br\" role=\"img\" aria-label=\"4 durch 8\"><i>4</i><i>8</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span>", ["Aus 1 und 5 wird 1 + x und 5 + x."]],
        ["Das Dreifache einer Zahl ist so groß wie die Summe aus der Zahl und 9. Wie heißt sie?", "§4,5", "3x = x + 9, also 2x = 9 und x = 4,5", ["Schreib: 3x = x + 9"]],
        ["Teilst du 60 durch eine Zahl, kommt dasselbe heraus, wie wenn du 84 durch die um 2 größere Zahl teilst. Wie heißt die kleinere Zahl?", "§5", "<span class=\"br\" role=\"img\" aria-label=\"60 durch x\"><i>60</i><i>x</i></span> = <span class=\"br\" role=\"img\" aria-label=\"84 durch (x + 2)\"><i>84</i><i>(x + 2)</i></span>, also 60x + 120 = 84x und x = 5", ["Schreib beide Seiten als Bruch."]],
        ["Das Produkt zweier aufeinanderfolgender ganzer Zahlen ist um 7 größer als das Quadrat der kleineren. Wie heißt die kleinere?", "§7", "x · (x + 1) = x<sup>2</sup> + 7, also x = 7. Probe: 7 · 8 = 56 und 49 + 7 = 56", ["Die Zahlen heißen x und x + 1.", "x<sup>2</sup> fällt weg."]],
        ["Verlängerst du die Seiten eines Quadrats um 3 cm, wächst die Fläche um 51 cm². Wie lang war eine Seite?", "§7|cm", "(x + 3)<sup>2</sup> = x<sup>2</sup> + 51, also 6x + 9 = 51 und x = 7", ["Neue Fläche: (x + 3)<sup>2</sup>, alte Fläche: x<sup>2</sup>"]],
      ],
    },

    // ---------- 10: Fehler finden (schwer) ----------
    {
      titel: "Fehler finden", min: 8,
      info: "Im Test sollst du Fehler nicht nur finden, sondern auch beschreiben.",
      aufgaben: [
        ["Paul rechnet: 3 · (x − 2) = 9, also 3x − 2 = 9. Was ist falsch?", ["Er hat das Vorzeichen vertauscht.", "Er hätte zuerst 9 abziehen müssen.", "*Er hat die 2 nicht mit 3 malgenommen."], "3 · (x − 2) = 3x − 6", ["Löse die Klammer selbst auf."]],
        ["Zoe rechnet: 7 − 2x = 1, also 2x = −6. Was ist falsch?", ["Sie hat falsch geteilt.", "*Ein Vorzeichen stimmt nicht.", "Sie hätte durch 7 teilen müssen."], "−2x = 1 − 7 = −6, also 2x = 6 und x = 3", ["Zieh auf beiden Seiten 7 ab. Was steht dann links?"]],
        ["Warum muss bei <span class=\"br\" role=\"img\" aria-label=\"x durch (x − 5)\"><i>x</i><i>(x − 5)</i></span> eine Definitionsmenge dabeistehen?", ["*Für x = 5 würdest du durch 0 teilen.", "Für x = 0 wird der Zähler 0.", "x steht zweimal im Bruch."], "Der Nenner x − 5 ist für x = 5 null. Durch 0 kann man nicht teilen.", ["Was darf bei einem Bruch nie unten stehen?"]],
        ["Ida löst <span class=\"br\" role=\"img\" aria-label=\"2 durch x\"><i>2</i><i>x</i></span> = <span class=\"br\" role=\"img\" aria-label=\"3 durch (x + 4)\"><i>3</i><i>(x + 4)</i></span> und schreibt 2x + 4 = 3x. Was hat sie vergessen?", ["die Definitionsmenge", "*die Klammer um x + 4", "das x im Nenner"], "2 · (x + 4) = 2x + 8 = 3x, also x = 8", ["Was wird mit 2 malgenommen?"]],
        ["Was kommt heraus?<span class=\"j-rechnung\">5 · (x + 1) = 5x + 2</span>", ["x = 1", "x = 0", "*Es gibt keine Lösung.", "Jede Zahl ist Lösung."], "5x + 5 = 5x + 2, also 5 = 2. Das ist nie wahr.", ["Löse die Klammer auf und zieh 5x ab."]],
      ],
    },
  ],
});

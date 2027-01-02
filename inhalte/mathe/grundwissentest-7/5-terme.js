/* Grundwissentest Mathematik 7, Kachel 5: Terme und Gleichungen

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Terme und Gleichungen",
  bild: "bilder/mathe/jst-gleichungen.svg",
  info: "Einsetzen, Lösen, Muster",
  material: "Papier und Stift. Kein Taschenrechner!",
  start: "Mach nach jeder Gleichung die Probe: Setz deine Zahl ein und schau, ob links und rechts dasselbe herauskommt.",
  videos: [
    ["Was ist ein Term?", "rdktq4yjTZ4", "5:06"],
    ["Terme zusammenfassen", "oOD9JnBbHDE", "5:56"],
    ["Was ist eine Gleichung?", "00mfrzXdQm0", "3:52"],
    ["Gleichungen lösen", "_pJnBA2UFcU", "5:57"],
    ["Gibt es eine Lösung?", "-OJdbIzmLQs", "2:58"],
  ],

  wissen: {
    text: [
      "<b>Einsetzen:</b> Schreib statt x die Zahl hin. Bei Minuszahlen gehört eine Klammer dazu: T(−2) = (−2)<sup>2</sup> + 1 = 5",
      "<b>Zusammenfassen:</b> Nur Gleiches gehört zusammen: 3x + 5 + 2x = 5x + 5",
      "<b>Gleichung lösen:</b> Mach auf beiden Seiten dasselbe, bis x allein steht. Plus wird mit minus rückgängig gemacht, mal mit geteilt.",
      "<b>Zuerst aufräumen:</b> x − (−2) ist x + 2, und 3 − 9 ist −6.",
      "<b>Lösungsmenge:</b> x = 4 schreibst du als L = {4}. Gibt es keine Lösung, bleibt sie leer: L = { }",
      "<b>Grundmenge:</b> Sie sagt dir, welche Zahlen du einsetzen darfst. ℕ: 1, 2, 3, … · ℤ: auch 0 und −1, −2, … · ℚ: auch Brüche",
    ],
  },

  reihen: [
    // ---------- 1: Zahlen einsetzen (leicht) ----------
    {
      titel: "Zahlen einsetzen", min: 6,
      info: "Schreib den Term zuerst mit der eingesetzten Zahl auf.",
      aufgaben: [
        ["Berechne T(5).<span class=\"j-rechnung\">T(x) = 3x − 4</span>", "§11", "3 · 5 − 4 = 15 − 4 = 11", ["3x heißt 3 · x."]],
        ["Berechne T(6).<span class=\"j-rechnung\">T(x) = 10 − x : 2</span>", "§7", "10 − 6 : 2 = 10 − 3 = 7", ["Punkt vor Strich"]],
        ["Berechne T(3).<span class=\"j-rechnung\">T(x) = x<sup>2</sup> − x</span>", "§6", "3 · 3 − 3 = 9 − 3 = 6", ["x<sup>2</sup> heißt x · x."]],
        ["Berechne T(−1).<span class=\"j-rechnung\">T(x) = 2 · (x + 3)</span>", "§4", "2 · (−1 + 3) = 2 · 2 = 4", ["In der Klammer steht −1 + 3."]],
        ["Berechne T(−2).<span class=\"j-rechnung\">T(x) = x<sup>2</sup> + 1</span>", "§5", "(−2)<sup>2</sup> + 1 = 4 + 1 = 5", ["Setz die Zahl mit Klammer ein: (−2)<sup>2</sup>"]],
      ],
    },

    // ---------- 2: Gleichungen mit plus und minus (leicht) ----------
    {
      titel: "Gleichungen mit plus und minus", min: 6,
      info: "Was steht bei x? Mach auf beiden Seiten das Gegenteil davon.",
      aufgaben: [
        ["Löse die Gleichung:<span class=\"j-rechnung\">x + 7 = 12</span>", "§5", "Auf beiden Seiten − 7: x = 5", ["Das Gegenteil von + 7 ist − 7."]],
        ["Löse die Gleichung:<span class=\"j-rechnung\">x − 4 = −9</span>", "§-5", "Auf beiden Seiten + 4: x = −9 + 4 = −5", ["Das Gegenteil von − 4 ist + 4."]],
        ["Löse die Gleichung:<span class=\"j-rechnung\">8 + x = 3</span>", "§-5", "Auf beiden Seiten − 8: x = 3 − 8 = −5", ["Zieh auf beiden Seiten 8 ab."]],
        ["Löse die Gleichung:<span class=\"j-rechnung\">x − 2,5 = 4</span>", "§6,5", "Auf beiden Seiten + 2,5: x = 6,5", ["Das Gegenteil von − 2,5 ist + 2,5."]],
        ["Was machst du hier auf beiden Seiten?<span class=\"j-rechnung\">x + 6 = 2</span>", ["*− 6", "+ 6", "− 2", ": 6"], "Das + 6 soll weg, also − 6. Dann steht x = −4 da.", ["Was muss links verschwinden?"]],
      ],
    },

    // ---------- 3: Gleichungen mit mal und geteilt (leicht) ----------
    {
      titel: "Gleichungen mit mal und geteilt", min: 6,
      info: "Das Gegenteil von mal ist geteilt, und umgekehrt.",
      aufgaben: [
        ["Löse die Gleichung:<span class=\"j-rechnung\">6x = 42</span>", "§7", "Auf beiden Seiten durch 6: x = 7", ["6x heißt 6 · x."]],
        ["Löse die Gleichung:<span class=\"j-rechnung\">−4x = 20</span>", "§-5", "Auf beiden Seiten durch −4: x = −5", ["Du teilst durch −4. Achte auf das Vorzeichen."]],
        ["Löse die Gleichung:<span class=\"j-rechnung\">x : 3 = −5</span>", "§-15", "Auf beiden Seiten mal 3: x = −15", ["Das Gegenteil von : 3 ist · 3."]],
        ["Löse die Gleichung:<span class=\"j-rechnung\">0,5x = 8</span>", "§16", "Auf beiden Seiten durch 0,5: x = 16", ["Die Hälfte von x ist 8."]],
        ["Löse die Gleichung:<span class=\"j-rechnung\">5x = 2</span>", "§0,4", "Auf beiden Seiten durch 5: x = <span class=\"br\" role=\"img\" aria-label=\"2 durch 5\"><i>2</i><i>5</i></span> = 0,4", ["Die Lösung muss keine ganze Zahl sein."]],
      ],
    },

    // ---------- 4: Wertetabellen (mittel) ----------
    {
      titel: "Wertetabellen", min: 8,
      schritte: [
        {
          art: "tabelle", titel: "Tabelle ausfüllen",
          info: "Setz jede Zahl in den Term ein: T(x) = 2x − 3",
          kopf: ["x", "T(x)"],
          zeilen: [
            ["−1", "[[-5]]"],
            ["0", "[[-3]]"],
            ["4", "[[5]]"],
          ],
          hilfe: [
            "Für x = 4 rechnest du 2 · 4 − 3.",
          ],
        },
        {
          info: "Die Tabelle gehört zum Term T(x) = x<sup>2</sup> − 2. Ein Wert darin stimmt nicht.",
          aufgaben: [
            ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-5a.svg\" alt=\"Wertetabelle. x: −2, −1, 0, 3. T(x): 2, −1, −2, 6\">Bei welcher Zahl für x ist der Fehler?", ["−2", "−1", "0", "*3"], "3 · 3 − 2 = 7, in der Tabelle steht aber 6. Die anderen drei stimmen.", ["Setz alle vier Zahlen ein.", "(−2)<sup>2</sup> = 4"]],
            ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-5a.svg\" alt=\"Wertetabelle. x: −2, −1, 0, 3. T(x): 2, −1, −2, 6\">Welcher Wert gehört an diese Stelle?", "§7", "3<sup>2</sup> − 2 = 9 − 2 = 7", ["Setz x = 3 ein."]],
            ["Für welche zwei Zahlen hat T(x) = x<sup>2</sup> − 2 den Wert 23?", "§5;-5", "x<sup>2</sup> = 25, also x = 5 oder x = −5", ["Welche Zahlen ergeben mit sich selbst malgenommen 25?"]],
          ],
        },
      ],
    },

    // ---------- 5: Zuerst aufräumen (mittel) ----------
    {
      titel: "Zuerst aufräumen", min: 8,
      info: "Rechne auf jeder Seite aus, was geht. Dann löst du die Gleichung.",
      aufgaben: [
        ["Löse die Gleichung:<span class=\"j-rechnung\">x − (−3) = 1,5</span>", "§-1,5", "x + 3 = 1,5, also x = 1,5 − 3 = −1,5", ["Aus − (−3) wird + 3."]],
        ["Löse die Gleichung:<span class=\"j-rechnung\">−2x = 10 − 4</span>", "§-3", "−2x = 6, also x = 6 : (−2) = −3", ["Rechne zuerst 10 − 4."]],
        ["Löse die Gleichung:<span class=\"j-rechnung\">x : 2 = 3 − 8</span>", "§-10", "x : 2 = −5, also x = −5 · 2 = −10", ["Rechts steht −5."]],
        ["Löse die Gleichung:<span class=\"j-rechnung\">7 = x + (−5)</span>", "§12", "7 = x − 5, also x = 7 + 5 = 12", ["+ (−5) ist dasselbe wie − 5. Und x darf auch rechts stehen."]],
        ["Löse die Gleichung:<span class=\"j-rechnung\">3<sup>3</sup> = x + 20</span>", "§7", "27 = x + 20, also x = 7", ["3<sup>3</sup> = 3 · 3 · 3"]],
        ["Löse die Gleichung:<span class=\"j-rechnung\">−x = 8</span>", "§-8", "−x ist die Gegenzahl von x. Wenn sie 8 ist, dann ist x = −8.", ["−x ist dasselbe wie −1 · x."]],
      ],
    },

    // ---------- 6: Terme zusammenfassen (mittel) ----------
    {
      titel: "Terme zusammenfassen", min: 7,
      info: "Schreib ohne Leerzeichen, zum Beispiel 4x+7.",
      aufgaben: [
        ["Fasse zusammen:<span class=\"j-rechnung\">3x + 5 + 2x</span>", "§term:5x+5", "3x + 2x = 5x, die 5 bleibt stehen: 5x + 5", ["Was hat ein x und was nicht?"]],
        ["Fasse zusammen:<span class=\"j-rechnung\">7x − 10x</span>", "§term:-3x", "7 − 10 = −3, also −3x", ["Rechne nur mit den Zahlen vor dem x."]],
        ["Fasse zusammen:<span class=\"j-rechnung\">2 · x · 6</span>", "§term:12x", "2 · 6 = 12, also 12x", ["Bei mal darfst du vertauschen."]],
        ["Fasse zusammen:<span class=\"j-rechnung\">−8 + 4x + 3<sup>2</sup></span>", "§term:4x+1", "3<sup>2</sup> = 9 und −8 + 9 = 1, also 4x + 1", ["Rechne zuerst die Potenz aus."]],
        ["Fasse zusammen:<span class=\"j-rechnung\">9 − x + 3 − 2x</span>", "§term:12-3x", "9 + 3 = 12 und −x − 2x = −3x, also 12 − 3x", ["−x ist dasselbe wie −1x."]],
        ["Welcher Term ist dasselbe wie x + x + x + 4?", ["*3x + 4", "x^3 + 4", "7x", "3x · 4"], "Dreimal x ist 3x. Die 4 hat kein x und bleibt stehen.", ["Setz zum Vergleich x = 2 ein."]],
      ],
    },

    // ---------- 7: Muster fortsetzen (mittel) ----------
    {
      titel: "Muster fortsetzen", min: 8,
      info: "Überlege, was bei jeder neuen Figur dazukommt.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-5c.svg\" alt=\"Drei Figuren aus Hölzchen: ein Quadrat, zwei Quadrate nebeneinander und drei Quadrate nebeneinander. Benachbarte Quadrate teilen sich ein Hölzchen.\">Wie viele Hölzchen brauchst du für die 4. Figur?", "§13", "4, 7, 10: Es kommen immer 3 dazu, also 13", ["Zähle die Hölzchen der ersten drei Figuren."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-5c.svg\" alt=\"Drei Figuren aus Hölzchen: ein Quadrat, zwei Quadrate nebeneinander und drei Quadrate nebeneinander. Benachbarte Quadrate teilen sich ein Hölzchen.\">Welcher Term sagt dir, wie viele Hölzchen du für x Quadrate brauchst?", ["4x", "x + 3", "*3x + 1", "4x + 3"], "Jedes Quadrat braucht 3 Hölzchen, dazu kommt ganz am Anfang noch eines.", ["Prüfe mit x = 1 und mit x = 3."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-5c.svg\" alt=\"Drei Figuren aus Hölzchen: ein Quadrat, zwei Quadrate nebeneinander und drei Quadrate nebeneinander. Benachbarte Quadrate teilen sich ein Hölzchen.\">Wie viele Hölzchen brauchst du für 20 Quadrate?", "§61", "3 · 20 + 1 = 61", ["Setz x = 20 in den Term 3x + 1 ein."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-5c.svg\" alt=\"Drei Figuren aus Hölzchen: ein Quadrat, zwei Quadrate nebeneinander und drei Quadrate nebeneinander. Benachbarte Quadrate teilen sich ein Hölzchen.\">Du hast 40 Hölzchen. Wie viele Quadrate kannst du damit in einer Reihe legen?", "§13", "40 − 1 = 39 und 39 : 3 = 13", ["Leg das erste Hölzchen beiseite. Wie oft reichen die übrigen für je 3?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-5d.svg\" alt=\"Von oben gesehen: Um einen quadratischen Tisch sitzen 4 Personen. Um drei Tische in einer Reihe sitzen 8 Personen, oben und unten je drei und an den Enden je eine.\">So sitzen Gäste an Tischen, die in einer Reihe stehen. Wie viele haben an 6 Tischen Platz?", "§14", "An jedem Tisch sitzen oben und unten zwei, dazu zwei an den Enden: 6 · 2 + 2 = 14", ["Wie viele kommen mit jedem neuen Tisch dazu?"]],
      ],
    },

    // ---------- 8: Welcher Term passt? (schwer) ----------
    {
      titel: "Welcher Term passt?", min: 9,
      info: "Bei Tabellen und Punkten hilft oft x = 0 am schnellsten.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-5b.svg\" alt=\"Wertetabelle. x: 0, 1, 2, 5. T(x): −4, −1, 2, 11\">Welcher Term gehört zu dieser Tabelle?", ["x − 4", "2x − 4", "−4x", "*3x − 4"], "Bei x = 0 kommt −4 heraus. Und bei jedem Schritt werden es 3 mehr.", ["Alle vier Terme prüfst du mit x = 1."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-5e.svg\" alt=\"Koordinatensystem mit vier roten Punkten bei (−1 | −3), (0 | −1), (1 | 1) und (2 | 3)\">Welcher Term gehört zu den roten Punkten? Die Werte von T(x) stehen an der y-Achse.", ["x − 1", "−2x − 1", "*2x − 1", "2x + 1"], "Bei x = 0 ist der Wert −1, bei x = 1 ist er 1 und bei x = 2 ist er 3.", ["Lies den Wert bei x = 0 und bei x = 1 ab."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-5e.svg\" alt=\"Koordinatensystem mit vier roten Punkten bei (−1 | −3), (0 | −1), (1 | 1) und (2 | 3)\">Der Punkt für x = 6 liegt nicht mehr im Bild. Welchen Wert hat T(6)?", "§11", "2 · 6 − 1 = 11", ["Setz x = 6 in den Term 2x − 1 ein."]],
        ["Eine Fahrt mit dem Taxi kostet 4 € und dazu 2 € für jeden Kilometer. Welcher Term passt für x Kilometer?", ["4x + 2", "6x", "*2x + 4", "2 · (x + 4)"], "Die 4 € zahlt man nur einmal, die 2 € für jeden Kilometer.", ["Wie viel kosten 3 Kilometer? Prüfe damit alle vier Terme."]],
        ["Welcher Term passt zu „das Dreifache der Differenz aus x und 5“?", ["3x − 5", "*3 · (x − 5)", "3 · x + 5", "x − 5 · 3"], "Zuerst wird die Differenz gerechnet, deshalb braucht sie eine Klammer.", ["Was wird verdreifacht: x oder die ganze Differenz?"]],
      ],
    },

    // ---------- 9: Gibt es eine Lösung? (schwer) ----------
    {
      titel: "Gibt es eine Lösung?", min: 8,
      info: "Löse die Gleichung und schau dann nach: Gehört deine Zahl zur Grundmenge?",
      aufgaben: [
        ["Welche Lösungsmenge ist richtig? G = ℕ<span class=\"j-rechnung\">x + 9 = 4</span>", ["*L = { }", "L = {−5}", "L = {5}", "L = {13}"], "x wäre −5. Das ist keine natürliche Zahl, also gibt es hier keine Lösung.", ["Löse die Gleichung. Ist deine Zahl eine natürliche Zahl?"]],
        ["Welche Lösungsmenge ist richtig? G = ℤ<span class=\"j-rechnung\">2x = −16</span>", ["*L = {−8}", "L = { }", "L = {8}", "L = {−14}"], "−16 : 2 = −8, und −8 ist eine ganze Zahl.", ["Zu den ganzen Zahlen gehören auch negative."]],
        ["In welcher Grundmenge hat diese Gleichung eine Lösung?<span class=\"j-rechnung\">4x = 6</span>", ["ℕ", "ℤ", "*ℚ"], "x = 6 : 4 = 1,5. Brüche und Kommazahlen gibt es nur in ℚ.", ["Löse die Gleichung. Was für eine Zahl kommt heraus?"]],
        ["Wie viele Lösungen hat diese Gleichung?<span class=\"j-rechnung\">x + 5 = x</span>", ["eine", "unendlich viele", "*keine"], "Wenn du zu einer Zahl 5 dazuzählst, kommt nie dieselbe Zahl heraus.", ["Probiere ein paar Zahlen aus."]],
        ["Wie viele Lösungen hat diese Gleichung? G = ℚ<span class=\"j-rechnung\">2 · x = x + x</span>", ["keine", "eine", "*unendlich viele"], "Links und rechts steht dasselbe. Jede Zahl ist eine Lösung.", ["Probiere es mit 1, mit 10 und mit −3."]],
      ],
    },

    // ---------- 10: Gleichungen aus Texten (schwer) ----------
    {
      titel: "Gleichungen aus Texten", min: 9,
      info: "Schreib zuerst auf, wofür x steht.",
      aufgaben: [
        ["Fünf gleiche Hefte kosten zusammen 6,50 €. Wie viel kostet eines?", "§1,3|€", "5x = 6,5, also x = 6,5 : 5 = 1,3", ["5 · x = 6,50"]],
        ["Drei Freunde teilen sich einen Gewinn gleichmäßig. Jeder bekommt 12,40 €. Wie hoch war der Gewinn?", "§37,2|€", "x : 3 = 12,4, also x = 12,4 · 3 = 37,2", ["x : 3 = 12,40"]],
        ["Ich denke mir eine Zahl und ziehe −8 davon ab. Dann habe ich 3. Wie heißt meine Zahl?", "§-5", "x − (−8) = 3, also x + 8 = 3 und x = −5", ["Schreib die Gleichung auf: x − (−8) = 3"]],
        ["Zwei Zahlen haben die Summe 21. Die eine ist doppelt so groß wie die andere. Wie heißt die kleinere?", "§7", "x + 2x = 3x = 21, also x = 7", ["Nenn die kleinere x. Dann ist die andere 2x."]],
        ["Zwei Zahlen haben die Summe 30. Die eine ist um 4 größer als die andere. Wie heißen beide?", "§13;17", "Ohne die 4 sind es 26, also zweimal 13. Die größere ist 13 + 4 = 17.", ["Zieh die 4 zuerst ab. Dann sind beide gleich groß."]],
        ["Ein Rechteck ist 30 cm² groß und 4 cm breit. Wie lang ist es?", "§7,5|cm", "4x = 30, also x = 30 : 4 = 7,5", ["Länge mal Breite ist der Flächeninhalt: 4 · x = 30"]],
      ],
    },
  ],
});

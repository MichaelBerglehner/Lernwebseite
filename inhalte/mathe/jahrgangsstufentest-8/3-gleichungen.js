/* Jahrgangsstufentest Mathematik 8 II/III, Kachel 3: Gleichungen

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Gleichungen",
  bild: "bilder/mathe/jst-gleichungen.svg",
  info: "Gleichungen und Ungleichungen",
  material: "Papier und Stift. Kein Taschenrechner!",
  start: "Gleichungen und Ungleichungen bringen im Test besonders viele Punkte. Mach am Schluss immer die Probe.",
  videos: [
    ["Gleichungen lösen", "CJfGugMY1WQ", "5:30"],
    ["Gleichungstypen", "jjzv3NTTnA0", "4:39"],
    ["Besondere Lösungsmengen", "N69wW8Q1H8w", "4:31"],
    ["Einfache Ungleichungen", "se7l3IDJx7s", "3:24"],
    ["Ungleichungen: Zeichen umdrehen", "GUmcyMHyOkQ", "3:29"],
    ["Ungleichungen: Lösungsmengen", "58luddcNuRo", "4:16"],
  ],

  wissen: {
    text: [
      "<b>So gehst du vor:</b> 1. Zusammenfassen. 2. Zahlen ohne x auf die andere Seite. 3. Durch die Zahl vor dem x teilen.",
      "<b>Waage:</b> Was du links machst, machst du auch rechts. 2x + 6 = 16, also 2x = 10, also x = 5.",
      "<b>Ungleichung:</b> Alles geht genauso. Nur wenn du mit einer negativen Zahl malnimmst oder durch sie teilst, drehst du das Zeichen um: −3x < 12, also x > −4.",
      "<b>Intervall:</b> [−2; ∞[ heißt: ab −2, und −2 gehört dazu. ]−2; ∞[ heißt: −2 gehört nicht dazu.",
      "<b>Grundmenge G:</b> Nur Zahlen daraus dürfen Lösung sein. ℕ = {1; 2; 3; …}, ℤ sind alle ganzen Zahlen, ℚ sind alle rationalen Zahlen.",
      "<b>x fällt weg:</b> Bleibt etwas Wahres stehen (3 < 8), sind alle Zahlen Lösung. Bleibt etwas Falsches stehen (7 = 4), ist die Lösungsmenge leer: L = { }",
    ],
  },

  reihen: [
    // ---------- 1: Gleichungen lösen (leicht) ----------
    {
      titel: "Gleichungen lösen", min: 6,
      info: "Wie heißt x? Setz dein Ergebnis zur Probe ein.",
      aufgaben: [
        ["<span class=\"j-rechnung\">x + 8 = 14</span>", "§6", "x = 14 − 8 = 6. Probe: 6 + 8 = 14", ["Ziehe auf beiden Seiten 8 ab."]],
        ["<span class=\"j-rechnung\">5x = 20</span>", "§4", "x = 20 : 5 = 4. Probe: 5 · 4 = 20", ["Teile beide Seiten durch 5."]],
        ["<span class=\"j-rechnung\">3x − 1 = 20</span>", "§7", "3x = 21, also x = 7. Probe: 3 · 7 − 1 = 20", ["Addiere zuerst 1 auf beiden Seiten."]],
        ["<span class=\"j-rechnung\">10 − x = 12</span>", "§-2", "Von 10 muss man −2 abziehen, damit 12 herauskommt: x = −2. Probe: 10 − (−2) = 12", ["Das Ergebnis ist größer als 10. Welches Vorzeichen hat x also?"]],
        ["<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span>x = 3</span>", "§12", "x = 3 · 4 = 12. Probe: Ein Viertel von 12 ist 3.", ["Multipliziere beide Seiten mit 4."]],
      ],
    },

    // ---------- 2: Erst zusammenfassen (leicht) ----------
    {
      titel: "Erst zusammenfassen", min: 8,
      info: "Fasse zuerst jede Seite zusammen. Danach löst du die Gleichung wie gewohnt.",
      aufgaben: [
        ["<span class=\"j-rechnung\">2x + 6 + 3x = 31</span>", "§5", "5x + 6 = 31, also 5x = 25 und x = 5", ["2x + 3x = 5x"]],
        ["<span class=\"j-rechnung\">8x − 5 − 2x = 13</span>", "§3", "6x − 5 = 13, also 6x = 18 und x = 3", ["8x − 2x = 6x", "Addiere dann 5 auf beiden Seiten."]],
        ["<span class=\"j-rechnung\">7x − 4 − 7 + x = 5</span>", "§2", "8x − 11 = 5, also 8x = 16 und x = 2", ["7x + x = 8x und −4 − 7 = −11"]],
        ["<span class=\"j-rechnung\">12 = 5x − 3 − 2x</span>", "§5", "12 = 3x − 3, also 3x = 15 und x = 5", ["x darf auch rechts stehen. Fasse dort zusammen."]],
        ["<span class=\"j-rechnung\">4,5x + 3 − 6,5x = 15</span>", "§-6", "−2x + 3 = 15, also −2x = 12 und x = −6", ["4,5 − 6,5 = −2"]],
      ],
    },

    // ---------- 3: Ungleichungen verstehen (leicht) ----------
    {
      titel: "Ungleichungen verstehen", min: 7,
      schritte: [
        {
          art: "paare", titel: "Was bedeutet das Zeichen?",
          info: "Wähle zu jeder Ungleichung die passenden Wörter.",
          paare: [
            ["x < 5", "kleiner als 5"],
            ["x ≤ 5", "höchstens 5"],
            ["x > 5", "größer als 5"],
            ["x ≥ 5", "mindestens 5"],
          ],
          hilfe: [
            "Ein Strich unter dem Zeichen heißt: Die Zahl selbst gehört dazu.",
          ],
        },
        {
          info: "Ein voller Punkt heißt: Die Zahl gehört dazu. Ein leerer Kreis heißt: Sie gehört nicht dazu.",
          aufgaben: [
            ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-3a.svg\" alt=\"Zahlenstrahl: Die Zahlen ab −2 nach rechts sind rot. Der Punkt bei −2 ist ausgefüllt.\">Welche Ungleichung passt?", ["x > −2", "x ≤ −2", "x < −2", "*x ≥ −2"], "Die Zahlen rechts von −2 sind rot, und der Punkt ist voll: x ≥ −2", ["Sind die roten Zahlen größer oder kleiner als −2?"]],
            ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-3b.svg\" alt=\"Zahlenstrahl: Die Zahlen links von 3 sind rot. Der Kreis bei 3 ist leer.\">Welche Ungleichung passt?", ["*x < 3", "x ≤ 3", "x > 3", "x ≥ 3"], "Die Zahlen links von 3 sind rot, und der Kreis ist leer: x < 3", ["Gehört die 3 dazu?"]],
            ["Welche Zahl ist keine Lösung von x > 3?", ["3,1", "7", "*3", "100"], "3 ist nicht größer als 3.", ["Setz jede Zahl für x ein."]],
            ["Ein Aufzug trägt höchstens 600 kg. Welche Ungleichung passt zum Gewicht x?", ["x < 600", "x ≥ 600", "x > 600", "*x ≤ 600"], "Höchstens 600 heißt: 600 oder weniger.", ["Dürfen es genau 600 kg sein?"]],
          ],
        },
      ],
    },

    // ---------- 4: Ungleichungen lösen (mittel) ----------
    {
      titel: "Ungleichungen lösen", min: 9,
      info: "Rechne wie bei einer Gleichung. Nur beim Teilen durch eine negative Zahl drehst du das Zeichen um.",
      aufgaben: [
        ["Welche Zahl gehört in das Kästchen?<span class=\"j-rechnung\">6x − 2x + 5 > 17</span><span class=\"j-rechnung\">x > ☐</span>", "§3", "4x + 5 > 17, also 4x > 12 und x > 3", ["Fasse zuerst zusammen: 6x − 2x"]],
        ["Wie heißt die Lösung?<span class=\"j-rechnung\">−3x < 12</span>", ["x < −4", "x > 4", "x < 4", "*x > −4"], "Beim Teilen durch −3 dreht sich das Zeichen um: x > −4. Probe mit 0: −3 · 0 = 0 < 12", ["12 : (−3) = −4", "Mach die Probe mit x = 0. Muss 0 eine Lösung sein?"]],
        ["Wie heißt die Lösung?<span class=\"j-rechnung\">8 − 2x ≥ 2</span>", ["x ≥ 3", "x ≤ 5", "*x ≤ 3", "x ≥ −3"], "−2x ≥ −6. Beim Teilen durch −2 dreht sich das Zeichen um: x ≤ 3", ["Ziehe zuerst 8 ab: −2x ≥ −6"]],
        ["Wie heißt die kleinste ganze Zahl, die Lösung ist?<span class=\"j-rechnung\">5x + 4 > 20</span>", "§4", "5x > 16, also x > 3,2. Die nächste ganze Zahl ist 4.", ["Löse zuerst nach x auf.", "x > 3,2. Welche ganze Zahl kommt danach?"]],
        ["Wie viele natürliche Zahlen sind Lösung? ℕ = {1; 2; 3; …}<span class=\"j-rechnung\">2x + 1 < 9</span>", "§3", "2x < 8, also x < 4. Das sind 1, 2 und 3, also 3 Zahlen.", ["Löse zuerst nach x auf. Zähle dann ab."]],
      ],
    },

    // ---------- 5: Lösungsmengen (mittel) ----------
    {
      titel: "Lösungsmengen", min: 8,
      schritte: [
        {
          art: "paare", titel: "Ungleichung und Intervall",
          info: "Zeigt die Klammer zur Zahl, gehört die Zahl dazu: [3; ∞[. Zeigt sie weg, gehört sie nicht dazu: ]3; ∞[.",
          paare: [
            ["x > 3", "]3; ∞["],
            ["x ≥ 3", "[3; ∞["],
            ["x < 3", "]−∞; 3["],
            ["x ≤ 3", "]−∞; 3]"],
          ],
          hilfe: [
            "∞ bedeutet unendlich. Die Klammer bei ∞ zeigt immer nach außen.",
          ],
        },
        {
          info: "Achte auf die Grundmenge G. Nur Zahlen aus G dürfen Lösung sein.",
          aufgaben: [
            ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-3c.svg\" alt=\"Zahlenstrahl: Die Zahlen rechts von −1 sind rot. Der Kreis bei −1 ist leer.\">Welches Intervall ist rot?", ["*]−1; ∞[", "[−1; ∞[", "]−∞; −1[", "]−∞; −1]"], "Rechts von −1, der Kreis ist leer. −1 gehört nicht dazu, die Klammer zeigt weg: ]−1; ∞[", ["Ist der Kreis bei −1 voll oder leer?"]],
            ["Welche Lösungsmenge ist richtig? G = ℕ<span class=\"j-rechnung\">x < 4</span>", ["L = {1; 2; 3; 4}", "L = ]−∞; 4[", "L = {3}", "*L = {1; 2; 3}"], "Natürliche Zahlen kleiner als 4: 1, 2 und 3", ["Zähle alle natürlichen Zahlen auf, die kleiner als 4 sind."]],
            ["Welche Lösungsmenge ist richtig? G = ℤ<span class=\"j-rechnung\">4x + 6 = 16</span>", ["L = {2,5}", "L = {2}", "L = ℤ", "*L = { }"], "4x = 10, also x = 2,5. Das ist keine ganze Zahl, deshalb ist die Lösungsmenge leer.", ["Löse die Gleichung. Ist das Ergebnis eine ganze Zahl?"]],
            ["Warum ist die Lösungsmenge leer? G = ℕ<span class=\"j-rechnung\">2x = −6</span>", ["*−3 ist keine natürliche Zahl.", "−6 kann man nicht durch 2 teilen.", "Links steht kein Minus."], "Die Gleichung ergibt x = −3. Diese Zahl gehört nicht zur Grundmenge.", ["Löse die Gleichung und schau dann auf G."]],
          ],
        },
      ],
    },

    // ---------- 6: Gleichungen zu Texten (mittel) ----------
    {
      titel: "Gleichungen zu Texten", min: 9,
      info: "Überlege zuerst, wofür x steht. Stell dann die Gleichung auf.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-3f.svg\" alt=\"Minigolfbahn mit Preistafel: Eintritt 6 Euro, jede Runde 4 Euro\">Lena zahlt 22 €. Welche Gleichung passt, wenn sie x Runden spielt?", ["4 + 6x = 22", "10x = 22", "*6 + 4x = 22", "4x − 6 = 22"], "Der Eintritt kommt einmal dazu, die 4 € kommen x-mal.", ["Was zahlt sie für 2 Runden?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-3f.svg\" alt=\"Minigolfbahn mit Preistafel: Eintritt 6 Euro, jede Runde 4 Euro\">Wie viele Runden spielt Lena?", "§4", "6 + 4x = 22, also 4x = 16 und x = 4", ["Ziehe zuerst den Eintritt ab."]],
        ["Subtrahierst du vom Dreifachen einer Zahl 5, erhältst du die Summe aus 4 und 6. Wie heißt die Zahl?", "§5", "3x − 5 = 4 + 6, also 3x = 15 und x = 5", ["Das Dreifache einer Zahl ist 3x.", "3x − 5 = 10"]],
        ["Strom kostet 12 € im Monat und 0,30 € für jede Kilowattstunde. Familie Kaya will unter 60 € bleiben. Welche Ungleichung passt?", ["12 + 0,30x > 60", "12x + 0,30 < 60", "12,30x < 60", "*12 + 0,30x < 60"], "12 € einmal und x-mal 0,30 €. Zusammen muss es kleiner als 60 sein.", ["Was kommt einmal vor, was x-mal?"]],
        ["Strom kostet 12 € im Monat und 0,30 € für jede Kilowattstunde. Bei welchem Verbrauch sind es genau 60 €?", "§160|kWh", "12 + 0,30x = 60, also 0,30x = 48 und x = 160", ["0,30x = 48", "48 : 0,3 ist dasselbe wie 480 : 3."]],
      ],
    },

    // ---------- 7: Gleichungen zu Figuren (mittel) ----------
    {
      titel: "Gleichungen zu Figuren", min: 8,
      info: "Alle Längen sind in Metern angegeben.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-3d.svg\" alt=\"Viereckiger Garten mit den Seiten x + 5, 15, x und 20, alle Angaben in Meter\">Um den Garten kommt ein 80 m langer Zaun. Welche Gleichung passt?", ["2x + 35 = 80", "*2x + 40 = 80", "x + 40 = 80", "4x + 40 = 80"], "x + 5 + 15 + x + 20 = 2x + 40", ["Zähle alle vier Seiten zusammen und fasse zusammen."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-3d.svg\" alt=\"Viereckiger Garten mit den Seiten x + 5, 15, x und 20, alle Angaben in Meter\">Der Zaun ist 80 m lang. Wie groß ist x?", "§20|m", "2x + 40 = 80, also 2x = 40 und x = 20", ["Ziehe 40 auf beiden Seiten ab."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-3d.svg\" alt=\"Viereckiger Garten mit den Seiten x + 5, 15, x und 20, alle Angaben in Meter\">Der Zaun ist 80 m lang. Wie lang ist die längste Seite?", "§25|m", "x + 5 = 20 + 5 = 25", ["Setz x = 20 in alle Seiten ein und vergleiche."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-3e.svg\" alt=\"Rechteck mit den Seitenlängen 2x und 6\">Der Flächeninhalt beträgt 84 m². Wie groß ist x?", "§7|m", "2x · 6 = 84, also 12x = 84 und x = 7", ["Länge mal Breite: 2x · 6 = 12x"]],
        ["Ein Rechteck ist 12 m lang und x m breit. Sein Flächeninhalt ist kleiner als 60 m². Was gilt für x?", ["x < 48", "x > 5", "*x < 5", "x < 18"], "12 · x < 60, also x < 5", ["Länge mal Breite ist kleiner als 60."]],
      ],
    },

    // ---------- 8: Lücken füllen (schwer) ----------
    {
      titel: "Lücken füllen", min: 8,
      info: "Hier kennst du die Lösung schon. Setz sie ein und rechne das Kästchen aus.",
      aufgaben: [
        ["Die Lösung ist 4. Welche Zahl fehlt?<span class=\"j-rechnung\">x + ☐ = 14</span>", "§10", "4 + 10 = 14", ["Setz 4 für x ein."]],
        ["Die Lösung ist 5. Welche Zahl fehlt?<span class=\"j-rechnung\">2x + ☐ = −3</span>", "§-13", "2 · 5 = 10 und 10 + (−13) = −3", ["2 · 5 = 10. Wie kommst du von 10 zu −3?"]],
        ["Die Lösung ist 2,5. Welche Zahl fehlt?<span class=\"j-rechnung\">4x − 1 = ☐</span>", "§9", "4 · 2,5 − 1 = 10 − 1 = 9", ["Rechne nur die linke Seite aus."]],
        ["Die Lösung ist −3. Welche Zahl fehlt?<span class=\"j-rechnung\">☐ · x = −24</span>", "§8", "8 · (−3) = −24", ["Wie oft steckt −3 in −24?"]],
        ["Die Lösung ist x > 16. Welche Zahl fehlt?<span class=\"j-rechnung\">x − 10 > ☐</span>", "§6", "x − 10 > 6 ergibt x > 16", ["Addierst du 10 zu der Zahl im Kästchen, kommt 16 heraus."]],
      ],
    },

    // ---------- 9: Alle Zahlen oder keine? (schwer) ----------
    {
      titel: "Alle Zahlen oder keine?", min: 9,
      info: "Manchmal fällt x beim Zusammenfassen weg. Dann zählt nur, ob der Rest stimmt.",
      aufgaben: [
        ["Welche Zahlen sind Lösung? G = ℚ<span class=\"j-rechnung\">5x − 5x + 3 < 8</span>", ["keine Zahl", "nur x = 0", "*alle Zahlen", "nur x < 1"], "x fällt weg, es bleibt 3 < 8. Das ist immer wahr.", ["5x − 5x = 0. Was bleibt übrig?"]],
        ["Welche Zahlen sind Lösung? G = ℚ<span class=\"j-rechnung\">2x + 7 − 2x = 4</span>", ["alle Zahlen", "nur x = −3", "nur x = 0", "*keine Zahl"], "x fällt weg, es bleibt 7 = 4. Das ist immer falsch.", ["2x − 2x = 0. Stimmt das, was übrig bleibt?"]],
        ["Welche Zahl ist eine Lösung?<span class=\"j-rechnung\">−6x > 18</span>", ["*−5", "−3", "0", "5"], "x < −3, und −5 ist kleiner als −3. Probe: −6 · (−5) = 30 > 18", ["Setz jede Zahl ein und rechne aus."]],
        ["So löst Finn eine Ungleichung. Was ist falsch?<span class=\"j-rechnung\">−2x < 8</span><span class=\"j-rechnung\">x < −4</span>", ["Er hätte 8 · (−2) rechnen müssen.", "Er hätte auf beiden Seiten 2 addieren müssen.", "*Er hätte das Zeichen umdrehen müssen."], "Er teilt durch −2, also durch eine negative Zahl. Richtig ist x > −4.", ["Mach die Probe mit x = 0: Stimmt −2 · 0 < 8?"]],
        ["Warum ist die Lösungsmenge leer? G = ℕ<span class=\"j-rechnung\">10 − 4x > 14</span>", ["10 − 4x kann man nicht ausrechnen.", "Die Lösung x = −1 ist eine Dezimalzahl.", "*Zahlen kleiner als −1 gibt es in ℕ nicht."], "−4x > 4, also x < −1. So kleine Zahlen gibt es in ℕ nicht.", ["Löse die Ungleichung. Denk an das Umdrehen."]],
      ],
    },

    // ---------- 10: Rätsel (schwer) ----------
    {
      titel: "Rätsel", min: 10,
      info: "Stell eine Gleichung auf. Schreib zuerst hin, was x bedeutet.",
      aufgaben: [
        ["Ich multipliziere meine Zahl mit 3, addiere 4 und erhalte 34. Wie heißt meine Zahl?", "§10", "3x + 4 = 34, also 3x = 30 und x = 10", ["Oder rückwärts: 34 − 4, dann durch 3."]],
        ["Mias Onkel ist doppelt so alt wie Mia. Zusammen sind sie 54 Jahre alt. Wie alt ist Mia?", "§18", "x + 2x = 54, also 3x = 54 und x = 18", ["Mia ist x Jahre alt, ihr Onkel 2x."]],
        ["Drei ganze Zahlen folgen direkt aufeinander. Ihre Summe ist 72. Wie heißt die kleinste?", "§23", "x + (x + 1) + (x + 2) = 3x + 3 = 72, also 3x = 69 und x = 23", ["Die Zahlen sind x, x + 1 und x + 2.", "Die mittlere Zahl ist ein Drittel von 72."]],
        ["Eine 50 cm lange Schnur wird zerschnitten. Ein Stück ist 26 cm länger als das andere. Wie lang ist das kürzere Stück?", "§12|cm", "x + x + 26 = 50, also 2x = 24 und x = 12", ["Das kürzere Stück ist x cm lang, das andere x + 26."]],
        ["In einem Tank sind 72 Liter. Jede Minute laufen 4 Liter heraus. Nach wie vielen Minuten sind noch 40 Liter im Tank?", "§8|min", "72 − 4x = 40, also 4x = 32 und x = 8", ["Wie viele Liter müssen herauslaufen?"]],
      ],
    },
  ],
});

/* Grundwissentest Mathematik 9, Kachel 2: Terme und Extremwerte

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Terme und Extremwerte",
  bild: "bilder/mathe/ter8.svg",
  info: "Klammern, Binome, größter Wert",
  material: "Papier und Stift. Kein Taschenrechner!",
  start: "Aus diesem Thema kommen in jedem Test vier bis fünf Punkte. Mit den binomischen Formeln bist du besonders schnell.",
  videos: [
    ["Terme: Wiederholung", "LikaYYAX7BY", "4:42"],
    ["Terme mit Klammern", "XhlLANcFwqE", "5:18"],
    ["Ausmultiplizieren und Ausklammern", "0E96VJIt40U", "6:08"],
    ["Summe mal Summe", "_58pOe_vIv4", "3:56"],
    ["Binomische Formeln", "Y60_MhDVxfo", "4:50"],
    ["Binomische Formeln rückwärts", "n7lS8dzP-0w", "3:46"],
    ["Extremwerte", "hOg17k8VrQ8", "6:56"],
  ],

  wissen: {
    text: [
      "<b>Ausmultiplizieren:</b> Jedes Glied in der Klammer wird multipliziert. Steht ein Minus davor, drehen sich alle Zeichen um: −2 · (x − 3) = −2x + 6",
      "<b>Ausklammern:</b> Such, was in jedem Glied steckt: 6x<sup>2</sup> + 9x = 3x · (2x + 3). Mach die Probe durch Ausmultiplizieren.",
      "<b>Summe mal Summe:</b> jedes mit jedem. (x + 2) · (x + 5) = x<sup>2</sup> + 5x + 2x + 10 = x<sup>2</sup> + 7x + 10",
      "<b>Binomische Formeln:</b> (a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup>, (a − b)<sup>2</sup> = a<sup>2</sup> − 2ab + b<sup>2</sup> und (a + b) · (a − b) = a<sup>2</sup> − b<sup>2</sup>",
      "<b>Extremwert ablesen:</b> T(x) = 3(x − 4)<sup>2</sup> + 7. Die Klammer wird 0 für x = 4. Dort ist der Extremwert 7.",
      "<b>Kleinster oder größter Wert?</b> Steht Plus vor der Klammer, ist es ein Minimum. Steht Minus davor, ist es ein Maximum.",
    ],
  },

  reihen: [
    // ---------- 1: Klammern auflösen (leicht) ----------
    {
      titel: "Klammern auflösen", min: 6,
      info: "Multipliziere jedes Glied in der Klammer. Achte auf ein Minus davor.",
      aufgaben: [
        ["Löse die Klammer auf.<span class=\"j-rechnung\">4 · (x + 3)</span>", "§term:4x+12", "4 · x + 4 · 3 = 4x + 12", ["Nimm beide Glieder in der Klammer mit 4 mal."]],
        ["Löse die Klammer auf.<span class=\"j-rechnung\">−2 · (x − 7)</span>", "§term:-2x+14", "−2 · x − 2 · (−7) = −2x + 14", ["Minus mal Minus ergibt Plus."]],
        ["Löse die Klammer auf.<span class=\"j-rechnung\">3x · (x − 2)</span>", "§term:3x²-6x", "3x · x − 3x · 2 = 3x<sup>2</sup> − 6x", ["x · x = x<sup>2</sup>"]],
        ["Löse auf und fasse zusammen.<span class=\"j-rechnung\">9x − (4x − 5)</span>", "§term:5x+5", "9x − 4x + 5 = 5x + 5", ["Das Minus dreht beide Zeichen in der Klammer um."]],
        ["Löse auf und fasse zusammen.<span class=\"j-rechnung\">2x · (x + 3) − 6x</span>", "§term:2x²", "2x<sup>2</sup> + 6x − 6x = 2x<sup>2</sup>", ["Löse zuerst die Klammer auf: 2x · x und 2x · 3"]],
      ],
    },

    // ---------- 2: Ausklammern (leicht) ----------
    {
      titel: "Ausklammern", min: 7,
      info: "Such die größte Zahl und die Variablen, die in jedem Glied stecken.",
      aufgaben: [
        ["Was gehört in das Kästchen?<span class=\"j-rechnung\">8x + 12 = 4 · (2x + ☐)</span>", "§3", "12 : 4 = 3", ["Womit musst du 4 malnehmen, damit 12 herauskommt?"]],
        ["Was gehört in die Klammer?<span class=\"j-rechnung\">5x<sup>2</sup> − 15x = 5x · (☐)</span>", "§term:x-3", "5x<sup>2</sup> : 5x = x und 15x : 5x = 3, also x − 3", ["Teile jedes Glied durch 5x."]],
        ["Klammere so viel wie möglich aus.<span class=\"j-rechnung\">6a<sup>2</sup>b − 9ab<sup>2</sup></span>", ["*3ab · (2a − 3b)", "3a · (2ab − 3b^2)", "ab · (6a − 9b)", "3ab · (2a − 9b)"], "3ab · 2a = 6a<sup>2</sup>b und 3ab · 3b = 9ab<sup>2</sup>. In der Klammer steckt nichts Gemeinsames mehr.", ["6 und 9 haben den Teiler 3. Welche Variablen stecken in beiden Gliedern?"]],
        ["Was gehört in die Klammer?<span class=\"j-rechnung\">4x<sup>3</sup> − 2x<sup>2</sup> + 2x = 2x · (☐)</span>", "§term:2x²-x+1", "4x<sup>3</sup> : 2x = 2x<sup>2</sup>, 2x<sup>2</sup> : 2x = x und 2x : 2x = 1", ["Auch das letzte Glied lässt etwas zurück: 2x : 2x = 1"]],
        ["Klammere −3 aus.<span class=\"j-rechnung\">−3x<sup>2</sup> + 6x − 12</span>", ["−3 · (x^2 + 2x − 4)", "−3 · (x^2 − 2x − 4)", "−3 · (x^2 + 2x + 4)", "*−3 · (x^2 − 2x + 4)"], "−3 · x<sup>2</sup> = −3x<sup>2</sup>, −3 · (−2x) = 6x und −3 · 4 = −12", ["Beim Ausklammern von −3 dreht sich jedes Vorzeichen um."]],
      ],
    },

    // ---------- 3: Summe mal Summe (leicht) ----------
    {
      titel: "Summe mal Summe", min: 7,
      info: "Jedes Glied der ersten Klammer mal jedes Glied der zweiten.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-2a.svg\" alt=\"Großes Rechteck aus vier Feldern. Oben stehen die Längen x und 5, links x und 3. Feld A: x mal x, Feld B: 5 mal x, Feld C: x mal 3, Feld D: 5 mal 3.\">Welches Feld hat den Flächeninhalt 15?", ["A", "B", "C", "*D"], "Feld D ist 5 lang und 3 breit: 5 · 3 = 15", ["Welches Feld hat nur Zahlen an beiden Seiten?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-2a.svg\" alt=\"Großes Rechteck aus vier Feldern. Oben stehen die Längen x und 5, links x und 3. Feld A: x mal x, Feld B: 5 mal x, Feld C: x mal 3, Feld D: 5 mal 3.\">Wie groß ist die ganze Fläche? Fasse zusammen.", "§term:x²+8x+15", "x<sup>2</sup> + 5x + 3x + 15 = x<sup>2</sup> + 8x + 15", ["Zähle die vier Felder zusammen: x · x, 5 · x, x · 3 und 5 · 3"]],
        ["Multipliziere aus.<span class=\"j-rechnung\">(x + 4) · (x − 2)</span>", "§term:x²+2x-8", "x<sup>2</sup> − 2x + 4x − 8 = x<sup>2</sup> + 2x − 8", ["Vier Produkte: x · x, x · (−2), 4 · x und 4 · (−2)"]],
        ["Multipliziere aus.<span class=\"j-rechnung\">(2x − 1) · (x + 6)</span>", "§term:2x²+11x-6", "2x<sup>2</sup> + 12x − x − 6 = 2x<sup>2</sup> + 11x − 6", ["2x · x, 2x · 6, −1 · x und −1 · 6"]],
        ["Multipliziere aus.<span class=\"j-rechnung\">(3 − x) · (x − 5)</span>", "§term:-x²+8x-15", "3x − 15 − x<sup>2</sup> + 5x = −x<sup>2</sup> + 8x − 15", ["−x · (−5) = 5x"]],
      ],
    },

    // ---------- 4: Binomische Formeln (mittel) ----------
    {
      titel: "Binomische Formeln", min: 7,
      schritte: [
        {
          art: "paare", titel: "Welche Terme sind gleich?",
          info: "Wähle zu jeder Klammer den passenden Term.",
          paare: [
            ["(x + 6)<sup>2</sup>", "x² + 12x + 36"],
            ["(x − 6)<sup>2</sup>", "x² − 12x + 36"],
            ["(x + 6) · (x − 6)", "x² − 36"],
          ],
          hilfe: [
            "Plus in der Mitte: 1. Formel. Minus in der Mitte: 2. Formel. Kein Glied in der Mitte: 3. Formel.",
          ],
        },
        {
          info: "Rechne mit den binomischen Formeln.",
          aufgaben: [
            ["Multipliziere aus.<span class=\"j-rechnung\">(x + 9)<sup>2</sup></span>", "§term:x²+18x+81", "x<sup>2</sup> + 2 · 9 · x + 81 = x<sup>2</sup> + 18x + 81", ["Vergiss das mittlere Glied nicht: 2 · x · 9"]],
            ["Multipliziere aus.<span class=\"j-rechnung\">(2x − 5)<sup>2</sup></span>", "§term:4x²-20x+25", "4x<sup>2</sup> − 2 · 2x · 5 + 25 = 4x<sup>2</sup> − 20x + 25", ["(2x)<sup>2</sup> = 4x<sup>2</sup>", "Mitte: 2 · 2x · 5 = 20x"]],
            ["Multipliziere aus.<span class=\"j-rechnung\">(3x + 4) · (3x − 4)</span>", "§term:9x²-16", "(3x)<sup>2</sup> − 4<sup>2</sup> = 9x<sup>2</sup> − 16", ["3. Formel: Das mittlere Glied fällt weg."]],
            ["Was fehlt?<span class=\"j-rechnung\">(x − ☐)<sup>2</sup> = x<sup>2</sup> − 14x + 49</span>", "§7", "7 · 7 = 49 und 2 · 7 = 14", ["Welche Zahl ergibt mit sich selbst malgenommen 49?"]],
          ],
        },
      ],
    },

    // ---------- 5: Binome in langen Termen (mittel) ----------
    {
      titel: "Binome in langen Termen", min: 9,
      info: "Löse zuerst die Binome auf und setze sie in Klammern. Fasse dann zusammen.",
      aufgaben: [
        ["Fasse zusammen.<span class=\"j-rechnung\">(x + 4)<sup>2</sup> − 8x</span>", "§term:x²+16", "x<sup>2</sup> + 8x + 16 − 8x = x<sup>2</sup> + 16", ["(x + 4)<sup>2</sup> = x<sup>2</sup> + 8x + 16"]],
        ["Fasse zusammen.<span class=\"j-rechnung\">(3x − 1)<sup>2</sup> + 10x</span>", "§term:9x²+4x+1", "9x<sup>2</sup> − 6x + 1 + 10x = 9x<sup>2</sup> + 4x + 1", ["(3x − 1)<sup>2</sup> = 9x<sup>2</sup> − 6x + 1"]],
        ["Fasse zusammen.<span class=\"j-rechnung\">(x + 5)<sup>2</sup> + (x − 5) · (x + 5)</span>", "§term:2x²+10x", "x<sup>2</sup> + 10x + 25 + x<sup>2</sup> − 25 = 2x<sup>2</sup> + 10x", ["Zweimal binomisch: 1. Formel und 3. Formel"]],
        ["Fasse zusammen.<span class=\"j-rechnung\">(2y + x) · (2y − x) + 3x<sup>2</sup></span>", ["*4y^2 + 2x^2", "4y^2 + 4x^2", "2y^2 + 2x^2", "4y^2 − 4x^2"], "4y<sup>2</sup> − x<sup>2</sup> + 3x<sup>2</sup> = 4y<sup>2</sup> + 2x<sup>2</sup>", ["(2y)<sup>2</sup> = 4y<sup>2</sup>"]],
        ["Fasse zusammen.<span class=\"j-rechnung\">20 − (x − 4)<sup>2</sup></span>", "§term:-x²+8x+4", "20 − (x<sup>2</sup> − 8x + 16) = 20 − x<sup>2</sup> + 8x − 16 = −x<sup>2</sup> + 8x + 4", ["Setz das Binom zuerst in eine Klammer.", "Das Minus dreht alle drei Zeichen um."]],
      ],
    },

    // ---------- 6: Extremwerte ablesen (mittel) ----------
    {
      titel: "Extremwerte ablesen", min: 7,
      info: "Für welches x wird die Klammer 0? Dort ist der Extremwert.",
      aufgaben: [
        ["Wie groß ist der kleinste Wert dieses Terms?<span class=\"j-rechnung\">T(x) = 2(x − 3)<sup>2</sup> + 5</span>", "§5", "Das Quadrat ist mindestens 0. Dann bleibt 5 übrig.", ["Wie groß ist (x − 3)<sup>2</sup> mindestens?"]],
        ["Für welches x hat dieser Term den kleinsten Wert?<span class=\"j-rechnung\">T(x) = 2(x − 3)<sup>2</sup> + 5</span>", "§3", "x − 3 = 0, also x = 3", ["Wann ist die Klammer 0?"]],
        ["Für welches x hat dieser Term den größten Wert?<span class=\"j-rechnung\">T(x) = −(x + 4)<sup>2</sup> + 9</span>", "§-4", "x + 4 = 0, also x = −4", ["Achte auf das Plus in der Klammer."]],
        ["Welcher Extremwert gehört dazu?<span class=\"j-rechnung\">T(x) = −0,5(x − 8)<sup>2</sup> − 3</span>", ["Minimum −3 für x = 8", "Maximum 8 für x = −3", "Maximum −3 für x = −8", "*Maximum −3 für x = 8"], "Vor der Klammer steht Minus, also ein Maximum. Der Wert ist −3, und zwar bei x = 8.", ["Welches Zeichen steht vor der Klammer?"]],
        ["Wie groß ist der kleinste Wert dieses Terms?<span class=\"j-rechnung\">T(x) = x<sup>2</sup> − 12</span>", "§-12", "x<sup>2</sup> ist mindestens 0, und zwar für x = 0. Dann ist T = −12.", ["Setz x = 0 ein."]],
      ],
    },

    // ---------- 7: Term und Extremwert (mittel) ----------
    {
      titel: "Term und Extremwert", min: 8,
      schritte: [
        {
          art: "ordnen", titel: "Minimum oder Maximum?",
          info: "Schau auf das Zeichen vor dem Quadrat.",
          gruppen: ["Minimum", "Maximum"],
          dinge: [
            ["3(x − 1)<sup>2</sup> + 4", 0],
            ["−2(x + 5)<sup>2</sup> + 1", 1],
            ["8 − (x − 2)<sup>2</sup>", 1],
            ["x<sup>2</sup> + 7", 0],
            ["−x<sup>2</sup>", 1],
            ["(x + 9)<sup>2</sup> − 6", 0],
          ],
          hilfe: [
            "Ein Quadrat ist nie negativ. Steht Minus davor, kann der Term nur kleiner werden.",
          ],
        },
        {
          info: "Jetzt geht es rückwärts: vom Extremwert zum Term.",
          aufgaben: [
            ["Welcher Term hat das Minimum 2 für x = −1?", ["5(x − 1)^2 + 2", "−5(x + 1)^2 + 2", "*5(x + 1)^2 + 2", "5(x + 2)^2 − 1"], "Klammer 0 bei x = −1: (x + 1). Plus davor heißt Minimum, und die 2 steht hinten.", ["Welche Klammer wird für x = −1 null?"]],
            ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-2e.svg\" alt=\"Wertetabelle: Für x gleich 1, 2, 3, 4, 5 hat der Term die Werte 13, 7, 5, 7, 13\">Der Term hat die Form T(x) = 2(x − a)<sup>2</sup> + b. Wie groß ist a?", "§3", "Der kleinste Wert steht bei x = 3, also a = 3.", ["Wo steht in der Tabelle der kleinste Wert?"]],
            ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-2e.svg\" alt=\"Wertetabelle: Für x gleich 1, 2, 3, 4, 5 hat der Term die Werte 13, 7, 5, 7, 13\">Der Term hat die Form T(x) = 2(x − a)<sup>2</sup> + b. Wie groß ist b?", "§5", "Der kleinste Wert ist 5, also b = 5.", ["b ist der kleinste Wert selbst."]],
            ["Welche Aussage ist falsch?<span class=\"j-rechnung\">T(x) = (x − 6)<sup>2</sup> + 1</span>", ["T(6) = 1", "T(x) ist immer positiv.", "*T hat bei x = 1 den Wert 6.", "T(5) = T(7)"], "T(1) = (−5)<sup>2</sup> + 1 = 26", ["Setz in jede Aussage ein."]],
          ],
        },
      ],
    },

    // ---------- 8: Terme zu Flächen (schwer) ----------
    {
      titel: "Terme zu Flächen", min: 9,
      info: "Zerlege die Figur oder ergänze sie. Beides führt zum Ziel.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-2b.svg\" alt=\"Fläche in L-Form. Unten ist sie 3x lang, links 2x hoch, rechts 4 hoch, oben x breit.\">Wie lang ist die waagrechte Kante innen, die nicht beschriftet ist?", "§term:2x", "3x − x = 2x", ["Unten sind es 3x, oben x."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-2b.svg\" alt=\"Fläche in L-Form. Unten ist sie 3x lang, links 2x hoch, rechts 4 hoch, oben x breit.\">Welcher Term gibt den Flächeninhalt nicht richtig an?", ["x · 2x + 2x · 4", "3x · 4 + x · (2x − 4)", "3x · 2x − 2x · (2x − 4)", "*3x · 2x − 4 · x"], "Oben rechts fehlt ein Rechteck mit den Seiten 2x und 2x − 4. Im letzten Term wird 4 · x abgezogen, das ist etwas anderes.", ["Rechne mit x = 5 nach: Die Fläche ist dann 90 groß."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-2b.svg\" alt=\"Fläche in L-Form. Unten ist sie 3x lang, links 2x hoch, rechts 4 hoch, oben x breit.\">Wie groß ist der Flächeninhalt? Fasse so weit wie möglich zusammen.", "§term:2x²+8x", "Links x · 2x = 2x<sup>2</sup>, rechts 2x · 4 = 8x", ["Zerlege in zwei Rechtecke: links x breit und 2x hoch, rechts 2x breit und 4 hoch."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-2c.svg\" alt=\"Quadratische Wiese, rundherum ein Weg. Der Weg gehört zum großen Quadrat mit der Seitenlänge x. Er ist überall 1 m breit.\">Welcher Term gibt die Fläche des Weges an?", ["x^2 − (x − 1)^2", "(x + 2)^2 − x^2", "*x^2 − (x − 2)^2", "4 · x"], "Die Wiese ist auf jeder Seite 1 m kürzer, also x − 2 lang.", ["Der Weg liegt links und rechts. Wie lang ist dann die Wiese?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-2c.svg\" alt=\"Quadratische Wiese, rundherum ein Weg. Der Weg gehört zum großen Quadrat mit der Seitenlänge x. Er ist überall 1 m breit.\">Fasse zusammen: x<sup>2</sup> − (x − 2)<sup>2</sup>", "§term:4x-4", "x<sup>2</sup> − (x<sup>2</sup> − 4x + 4) = 4x − 4", ["Löse (x − 2)<sup>2</sup> zuerst in einer Klammer auf."]],
      ],
    },

    // ---------- 9: Größter Auslauf (schwer) ----------
    {
      titel: "Größter Auslauf", min: 10,
      info: "20 m Zaun sind da, die Hauswand ist die vierte Seite.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-2d.svg\" alt=\"Auslauf an einer Hauswand, von oben gesehen. Zwei Seiten sind x lang, die Seite gegenüber der Wand ist 20 − 2x lang. An der Wand steht kein Zaun.\">Welcher Term gibt die Fläche in m² an?", ["x · (20 − x)", "2x · (20 − 2x)", "*x · (20 − 2x)", "20 · x"], "Breite mal Länge: x · (20 − 2x)", ["Das Rechteck ist x breit und 20 − 2x lang."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-2d.svg\" alt=\"Auslauf an einer Hauswand, von oben gesehen. Zwei Seiten sind x lang, die Seite gegenüber der Wand ist 20 − 2x lang. An der Wand steht kein Zaun.\">Wie groß ist die Fläche für x = 3?", "§42|m²", "3 · (20 − 6) = 3 · 14 = 42", ["Rechne zuerst die lange Seite aus."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-2d.svg\" alt=\"Auslauf an einer Hauswand, von oben gesehen. Zwei Seiten sind x lang, die Seite gegenüber der Wand ist 20 − 2x lang. An der Wand steht kein Zaun.\">Umgeformt heißt der Term −2(x − 5)<sup>2</sup> + 50. Wie groß ist die größte Fläche?", "§50|m²", "Die Klammer ist 0 für x = 5, dann sind es 50 m².", ["Wann wird am wenigsten von 50 abgezogen?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-2d.svg\" alt=\"Auslauf an einer Hauswand, von oben gesehen. Zwei Seiten sind x lang, die Seite gegenüber der Wand ist 20 − 2x lang. An der Wand steht kein Zaun.\">Wie lang ist bei der größten Fläche die Seite gegenüber der Wand?", "§10|m", "x = 5, also 20 − 2 · 5 = 10", ["Setz x = 5 in 20 − 2x ein."]],
        ["Der Term gibt an, wie hoch ein Ball in x Metern Entfernung fliegt. Wie hoch fliegt er höchstens?<span class=\"j-rechnung\">−0,1(x − 6)<sup>2</sup> + 4,5</span>", "§4,5|m", "Das Maximum ist 4,5, und zwar bei x = 6.", ["Was wird von 4,5 abgezogen, wenn x = 6 ist?"]],
      ],
    },

    // ---------- 10: Fehler und Tricks (schwer) ----------
    {
      titel: "Fehler und Tricks", min: 9,
      schritte: [
        {
          art: "ordnen", titel: "Stimmt das für jede Zahl?",
          info: "Mach die Probe mit einer Zahl, zum Beispiel x = 2.",
          gruppen: ["immer wahr", "falsch"],
          dinge: [
            ["(x + 3)<sup>2</sup> = x<sup>2</sup> + 9", 1],
            ["5x − x = 4x", 0],
            ["x<sup>2</sup> · x<sup>3</sup> = x<sup>6</sup>", 1],
            ["(−x)<sup>2</sup> = x<sup>2</sup>", 0],
            ["2 · (3x)<sup>2</sup> = 18x<sup>2</sup>", 0],
            ["−(x − 4) = −x − 4", 1],
          ],
          hilfe: [
            "Ein einziges Gegenbeispiel genügt für „falsch“.",
          ],
        },
        {
          info: "Im Test sollst du Fehler nicht nur finden, sondern auch beschreiben.",
          aufgaben: [
            ["Mia rechnet: (x + 5)<sup>2</sup> = x<sup>2</sup> + 25. Was hat sie vergessen?", ["das Minus vor der 25", "*das Glied 10x in der Mitte", "die 5 mit 2 malzunehmen"], "(x + 5)<sup>2</sup> = x<sup>2</sup> + 10x + 25", ["Schreib (x + 5) · (x + 5) hin und rechne jedes mal jedes."]],
            ["Noah rechnet: 7x − (2x − 3) = 5x − 3. Was ist falsch?", ["7x − 2x ist nicht 5x.", "*Das Minus gilt auch für die −3.", "Er hätte ausklammern müssen."], "7x − 2x + 3 = 5x + 3", ["Was macht ein Minus vor der Klammer?"]],
            ["Mit den binomischen Formeln rechnest du 99 · 101 im Kopf. Was kommt heraus?", "§9999", "(100 − 1) · (100 + 1) = 10000 − 1 = 9999", ["Schreib 99 als 100 − 1 und 101 als 100 + 1."]],
            ["Klammere aus und rechne im Kopf: 17 · 8 + 17 · 2", "§170", "17 · (8 + 2) = 17 · 10 = 170", ["17 steckt in beiden Gliedern."]],
          ],
        },
      ],
    },
  ],
});

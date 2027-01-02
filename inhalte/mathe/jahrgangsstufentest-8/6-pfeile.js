/* Jahrgangsstufentest Mathematik 8 II/III, Kachel 6: Pfeile und Flächen

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Pfeile und Flächen",
  bild: "bilder/mathe/ver7.svg",
  info: "Vektoren, Verschiebung, Determinante",
  material: "Papier, Bleistift und Geodreieck. Kein Taschenrechner!",
  start: "Pfeile oder Determinanten kommen in jedem Test dran. Mit „Spitze minus Fuß“ und „über Kreuz“ schaffst du das meiste.",
  videos: [
    ["Parallelverschiebung", "PBMk22WGl9c", "4:36"],
    ["Vektoren", "PFGL6eZ8l-4", "2:14"],
    ["Vektoren im Koordinatensystem", "kAQtNeEhICg", "3:35"],
    ["Vektorkoordinaten berechnen", "SNz6HEsY2nY", "4:41"],
    ["Vektor und Gegenvektor", "1KaOJMZ48Ew", "3:00"],
    ["Mittelpunkt einer Strecke", "OICpoCB1B3A", "2:31"],
    ["Flächen im Koordinatensystem", "y7vrOG1QeQI", "8:48"],
  ],

  wissen: {
    bild: "j8-6z.svg",
    alt: "Determinante mit 4 und 3 oben, 2 und 5 unten. Blau verbunden sind 4 und 5, rot 3 und 2. Darunter steht 4 · 5 − 3 · 2 = 14.",
    text: [
      "<b>Pfeil:</b> Spitze minus Fuß. Aus A(1 | 1) und B(6 | 4) wird <span class=\"vpf\">AB</span> = <span class=\"vek\"><i>5</i><i>3</i></span>, also 5 nach rechts und 3 nach oben.",
      "<b>Derselbe Vektor:</b> Die Pfeile sind gleich lang, parallel und zeigen in dieselbe Richtung.",
      "<b>Gegenvektor:</b> Beide Vorzeichen ändern sich.",
      "<b>Mittelpunkt:</b> Zähle die x-Koordinaten zusammen und halbiere, dann dasselbe mit y.",
      "<b>Determinante:</b> über Kreuz malnehmen und abziehen",
      "<b>Fläche:</b> Nimm zwei Pfeile von einer Ecke aus, der erste steht links, der zweite rechts. Die Determinante ist die Fläche des Parallelogramms in FE. Das Dreieck ist halb so groß.",
    ],
  },

  reihen: [
    // ---------- 1: Pfeile berechnen (leicht) ----------
    {
      titel: "Pfeile berechnen", min: 7,
      info: "Spitze minus Fuß: erst x, dann y. Gib die Koordinaten so ein: (5 | 3)",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-6a.svg\" alt=\"Koordinatensystem mit dem Pfeil von A(1 | 1) nach B(6 | 4). Gestrichelt: 5 nach rechts und 3 nach oben\">Lies die Koordinaten von <span class=\"vpf\">AB</span> ab.", "§(5|3)", "5 nach rechts und 3 nach oben: <span class=\"vpf\">AB</span> = <span class=\"vek\"><i>5</i><i>3</i></span>", ["Wie viele Kästchen nach rechts? Wie viele nach oben?"]],
        ["Berechne <span class=\"vpf\">PQ</span> für P(2 | 7) und Q(3 | 1).", "§(1|-6)", "<span class=\"vek\"><i>3 − 2</i><i>1 − 7</i></span> = <span class=\"vek\"><i>1</i><i>−6</i></span>", ["Spitze ist Q, Fuß ist P. Rechne Q minus P."]],
        ["Berechne <span class=\"vpf\">AB</span> für A(−2 | 3) und B(3 | −2).", "§(5|-5)", "<span class=\"vek\"><i>3 − (−2)</i><i>−2 − 3</i></span> = <span class=\"vek\"><i>5</i><i>−5</i></span>", ["3 − (−2) ist 3 + 2."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-6b.svg\" alt=\"Vier Pfeile auf Kästchenpapier. A: 3 nach rechts, 2 nach oben. B: 3 nach links, 2 nach unten. C: 3 nach links, 2 nach oben. D: 3 nach rechts, 2 nach unten.\">Welcher Pfeil gehört zu <span class=\"vek\"><i>−3</i><i>2</i></span>?", ["A", "B", "*C", "D"], "−3 heißt 3 nach links, 2 heißt 2 nach oben. Das ist Pfeil C.", ["Die erste Zahl ist negativ. In welche Richtung geht es?"]],
        ["Ein Pfeil hat die Koordinaten <span class=\"vek\"><i>0</i><i>−4</i></span>. Wohin zeigt er?", ["genau nach oben", "genau nach links", "genau nach rechts", "*genau nach unten"], "x ändert sich nicht, y wird um 4 kleiner.", ["0 nach rechts und −4 nach oben"]],
      ],
    },

    // ---------- 2: Determinanten (leicht) ----------
    {
      titel: "Determinanten", min: 7,
      info: "Über Kreuz: links oben mal rechts unten, minus rechts oben mal links unten.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\"><span class=\"det\"><i>4</i><i>3</i><i>2</i><i>5</i></span></span>", "§14", "4 · 5 − 3 · 2 = 20 − 6 = 14", ["Zuerst 4 · 5. Was ziehst du ab?"]],
        ["Berechne:<span class=\"j-rechnung\"><span class=\"det\"><i>6</i><i>2</i><i>1</i><i>3</i></span></span>", "§16", "6 · 3 − 2 · 1 = 18 − 2 = 16", ["6 · 3 minus 2 · 1"]],
        ["Berechne:<span class=\"j-rechnung\"><span class=\"det\"><i>5</i><i>−2</i><i>4</i><i>3</i></span></span>", "§23", "5 · 3 − (−2) · 4 = 15 + 8 = 23", ["(−2) · 4 = −8. Minus −8 heißt plus 8."]],
        ["Berechne:<span class=\"j-rechnung\"><span class=\"det\"><i>0,5</i><i>4</i><i>3</i><i>8</i></span></span>", "§-8", "0,5 · 8 − 4 · 3 = 4 − 12 = −8", ["0,5 · 8 ist die Hälfte von 8."]],
        ["Berechne:<span class=\"j-rechnung\"><span class=\"det\"><i>−1</i><i>6</i><i>2</i><i>−7</i></span></span>", "§-5", "(−1) · (−7) − 6 · 2 = 7 − 12 = −5", ["Minus mal Minus gibt Plus."]],
      ],
    },

    // ---------- 3: Mittelpunkt einer Strecke (leicht) ----------
    {
      titel: "Mittelpunkt einer Strecke", min: 7,
      info: "Der Mittelpunkt liegt genau zwischen den beiden Punkten: zusammenzählen, dann halbieren.",
      aufgaben: [
        ["Berechne den Mittelpunkt von [AB] für A(2 | 5) und B(8 | 9).", "§(5|7)", "(2 + 8) : 2 = 5 und (5 + 9) : 2 = 7, also M(5 | 7)", ["Rechne x und y getrennt."]],
        ["Berechne den Mittelpunkt von [AB] für A(1 | 7) und B(8 | 3).", "§(4,5|5)", "(1 + 8) : 2 = 4,5 und (7 + 3) : 2 = 5, also M(4,5 | 5)", ["Auch Kommazahlen sind erlaubt."]],
        ["Berechne den Mittelpunkt von [AB] für A(−3 | 6) und B(5 | −2).", "§(1|2)", "(−3 + 5) : 2 = 1 und (6 + (−2)) : 2 = 2, also M(1 | 2)", ["−3 + 5 = 2"]],
        ["So rechnet Jan den Mittelpunkt von A(1 | 1) und B(7 | 5) aus. Was ist falsch?<span class=\"j-rechnung\">(7 − 1) : 2 = 3</span><span class=\"j-rechnung\">(5 − 1) : 2 = 2</span>", ["Er hätte nicht halbieren dürfen.", "*Er hätte addieren müssen.", "Er hat x und y vertauscht."], "Richtig ist (1 + 7) : 2 = 4 und (1 + 5) : 2 = 3, also M(4 | 3).", ["Zeichne A und B. Kann (3 | 2) in der Mitte liegen?"]],
      ],
    },

    // ---------- 4: Verschieben (mittel) ----------
    {
      titel: "Verschieben", min: 8,
      info: "Bei einer Parallelverschiebung wandern alle Punkte gleich weit in dieselbe Richtung.",
      aufgaben: [
        ["Verschiebe A(2 | 1) mit dem Vektor <span class=\"vek\"><i>3</i><i>2</i></span>. Wo liegt A′?", "§(5|3)", "2 + 3 = 5 und 1 + 2 = 3, also A′(5 | 3)", ["Geh von A aus 3 nach rechts und 2 nach oben."]],
        ["A(4 | 1) landet bei A′(1 | 3). Welcher Vektor verschiebt A?", "§(-3|2)", "Spitze minus Fuß: <span class=\"vek\"><i>1 − 4</i><i>3 − 1</i></span> = <span class=\"vek\"><i>−3</i><i>2</i></span>", ["Der Pfeil beginnt bei A und endet bei A′."]],
        ["Nach der Verschiebung mit <span class=\"vek\"><i>2</i><i>−5</i></span> liegt der Punkt bei A′(5 | 3). Wo lag A?", "§(3|8)", "Rückwärts: 5 − 2 = 3 und 3 − (−5) = 8, also A(3 | 8)", ["Zieh den Vektor wieder ab.", "3 − (−5) = 3 + 5"]],
        ["Du verschiebst eine Figur mit <span class=\"vek\"><i>4</i><i>−7</i></span>. Welcher Vektor bringt sie wieder zurück?", "§(-4|7)", "Der Gegenvektor hat die anderen Vorzeichen: <span class=\"vek\"><i>−4</i><i>7</i></span>", ["4 nach rechts macht man rückgängig mit 4 nach …"]],
        ["Was ändert sich bei einer Parallelverschiebung?", ["die Größe der Figur", "die Winkel der Figur", "die Reihenfolge der Ecken", "*nur die Lage der Figur"], "Die Figur wird nur verschoben. Längen und Winkel bleiben gleich.", ["Schieb dein Geodreieck über den Tisch. Was ist danach anders?"]],
      ],
    },

    // ---------- 5: Derselbe Vektor? (mittel) ----------
    {
      titel: "Derselbe Vektor?", min: 8,
      info: "Alle Pfeile mit gleicher Länge und gleicher Richtung gehören zu einem Vektor.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-6c.svg\" alt=\"Koordinatensystem mit dem Pfeil von A(1 | 4) nach B(4 | 6) und vier weiteren: a von (1 | 1) nach (4 | 3), b von (8 | 6) nach (5 | 4), c von (5 | 1) nach (7 | 4), d von (7 | 1) nach (9 | 3)\">Welcher Pfeil gehört zum selben Vektor wie <span class=\"vpf\">AB</span>?", ["*a", "b", "c", "d"], "<span class=\"vpf\">AB</span> = <span class=\"vek\"><i>3</i><i>2</i></span>. Auch a geht 3 nach rechts und 2 nach oben.", ["Zähle bei jedem Pfeil die Kästchen nach rechts und nach oben."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-6c.svg\" alt=\"Koordinatensystem mit dem Pfeil von A(1 | 4) nach B(4 | 6) und vier weiteren: a von (1 | 1) nach (4 | 3), b von (8 | 6) nach (5 | 4), c von (5 | 1) nach (7 | 4), d von (7 | 1) nach (9 | 3)\">Der Pfeil b gehört nicht zum selben Vektor wie <span class=\"vpf\">AB</span>. Warum?", ["Er ist kürzer.", "Er ist nicht parallel.", "*Er zeigt in die entgegengesetzte Richtung."], "b = <span class=\"vek\"><i>−3</i><i>−2</i></span>. Er ist gleich lang und parallel, zeigt aber in die andere Richtung.", ["Wo ist die Spitze von b?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-6c.svg\" alt=\"Koordinatensystem mit dem Pfeil von A(1 | 4) nach B(4 | 6) und vier weiteren: a von (1 | 1) nach (4 | 3), b von (8 | 6) nach (5 | 4), c von (5 | 1) nach (7 | 4), d von (7 | 1) nach (9 | 3)\">Der Pfeil d gehört nicht zum selben Vektor wie <span class=\"vpf\">AB</span>. Warum?", ["Nur der Anfangspunkt ist anders.", "Er zeigt genau in die Gegenrichtung.", "*Länge und Richtung sind anders."], "d = <span class=\"vek\"><i>2</i><i>2</i></span>, aber <span class=\"vpf\">AB</span> = <span class=\"vek\"><i>3</i><i>2</i></span>.", ["Zähle die Kästchen: Wie weit geht d nach rechts?"]],
        ["Gegeben sind A(1 | 2), B(4 | 6) und C(0 | −1). <span class=\"vpf\">CD</span> gehört zum selben Vektor wie <span class=\"vpf\">AB</span>. Wo liegt D?", "§(3|3)", "<span class=\"vpf\">AB</span> = <span class=\"vek\"><i>3</i><i>4</i></span>. Von C aus: 0 + 3 = 3 und −1 + 4 = 3, also D(3 | 3)", ["Berechne zuerst <span class=\"vpf\">AB</span>.", "Geh dann von C aus genauso weit."]],
      ],
    },

    // ---------- 6: Parallelo­gramm (mittel) ----------
    {
      titel: "Parallelo­gramm", min: 8,
      info: "Gegenüberliegende Seiten sind parallel und gleich lang.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-6d.svg\" alt=\"Parallelogramm ABCD mit A(3 | 0), B(6 | 2), C(5 | 6), D(2 | 4). Die Seite von A nach B ist als Pfeil gezeichnet.\"><span class=\"vpf\">AB</span> = <span class=\"vek\"><i>3</i><i>2</i></span>. Welche Koordinaten hat <span class=\"vpf\">DC</span>?", "§(3|2)", "<span class=\"vpf\">DC</span> gehört zum selben Vektor wie <span class=\"vpf\">AB</span>: <span class=\"vek\"><i>3</i><i>2</i></span>", ["Die Seiten liegen sich gegenüber. Zeigen beide Pfeile in dieselbe Richtung?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-6d.svg\" alt=\"Parallelogramm ABCD mit A(3 | 0), B(6 | 2), C(5 | 6), D(2 | 4). Die Seite von A nach B ist als Pfeil gezeichnet.\"><span class=\"vpf\">AB</span> = <span class=\"vek\"><i>3</i><i>2</i></span>. Welche Koordinaten hat <span class=\"vpf\">CD</span>?", "§(-3|-2)", "<span class=\"vpf\">CD</span> zeigt genau andersherum: <span class=\"vek\"><i>−3</i><i>−2</i></span>", ["Der Pfeil beginnt bei C und endet bei D."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-6d.svg\" alt=\"Parallelogramm ABCD mit A(3 | 0), B(6 | 2), C(5 | 6), D(2 | 4). Die Seite von A nach B ist als Pfeil gezeichnet.\"><span class=\"vpf\">BC</span> = <span class=\"vek\"><i>−1</i><i>4</i></span>. Welche Koordinaten hat <span class=\"vpf\">DA</span>?", "§(1|-4)", "<span class=\"vpf\">DA</span> ist der Gegenvektor zu <span class=\"vpf\">BC</span>: <span class=\"vek\"><i>1</i><i>−4</i></span>", ["<span class=\"vpf\">AD</span> ist genauso wie <span class=\"vpf\">BC</span>. Und <span class=\"vpf\">DA</span>?"]],
        ["Ein Parallelogramm ABCD hat die Ecken A(0 | 0), B(4 | 1) und C(6 | 4). Wo liegt D?", "§(2|3)", "<span class=\"vpf\">BC</span> = <span class=\"vek\"><i>2</i><i>3</i></span>. Von A aus: D(0 + 2 | 0 + 3) = D(2 | 3)", ["Von A nach D geht es genauso weit wie von B nach C.", "Mach dir eine Zeichnung."]],
      ],
    },

    // ---------- 7: Flächen berechnen (mittel) ----------
    {
      titel: "Flächen berechnen", min: 9,
      info: "Die beiden Pfeile beginnen an derselben Ecke. Der erste steht links, der zweite rechts.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-6e.svg\" alt=\"Parallelogramm ABCD mit den Pfeilen von A(1 | 1) nach B(5 | 2) und von A nach D(2 | 4)\">Welche Rechnung gehört zur Fläche des Parallelogramms?", ["*4 · 3 − 1 · 1", "4 · 1 − 1 · 3", "4 · 3 + 1 · 1", "5 · 4 − 2 · 2"], "<span class=\"vpf\">AB</span> = <span class=\"vek\"><i>4</i><i>1</i></span> und <span class=\"vpf\">AD</span> = <span class=\"vek\"><i>1</i><i>3</i></span>, also <span class=\"det\"><i>4</i><i>1</i><i>1</i><i>3</i></span> = 4 · 3 − 1 · 1", ["Lies zuerst <span class=\"vpf\">AB</span> und <span class=\"vpf\">AD</span> ab."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-6e.svg\" alt=\"Parallelogramm ABCD mit den Pfeilen von A(1 | 1) nach B(5 | 2) und von A nach D(2 | 4)\">Wie groß ist die Fläche des Parallelogramms?", "§11|FE", "<span class=\"det\"><i>4</i><i>1</i><i>1</i><i>3</i></span> = 12 − 1 = 11", ["<span class=\"vpf\">AB</span> = <span class=\"vek\"><i>4</i><i>1</i></span> und <span class=\"vpf\">AD</span> = <span class=\"vek\"><i>1</i><i>3</i></span>"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-6e.svg\" alt=\"Parallelogramm ABCD mit den Pfeilen von A(1 | 1) nach B(5 | 2) und von A nach D(2 | 4)\">Wie groß ist die Fläche des Dreiecks ABD?", "§5,5|FE", "Die Hälfte des Parallelogramms: 11 : 2 = 5,5", ["Die Strecke [BD] teilt das Parallelogramm in zwei gleiche Dreiecke."]],
        ["Wie groß ist die Fläche des Parallelogramms mit <span class=\"vpf\">AB</span> = <span class=\"vek\"><i>5</i><i>0</i></span> und <span class=\"vpf\">AD</span> = <span class=\"vek\"><i>2</i><i>3</i></span>?", "§15|FE", "<span class=\"det\"><i>5</i><i>2</i><i>0</i><i>3</i></span> = 5 · 3 − 2 · 0 = 15", ["Schreib die Pfeile nebeneinander: <span class=\"det\"><i>5</i><i>2</i><i>0</i><i>3</i></span>"]],
        ["Ole berechnet eine Fläche und erhält −8 FE. Woran liegt das?", ["Die Fläche liegt unter der x-Achse.", "*Er hat die beiden Pfeile vertauscht.", "Er hat das Halbieren vergessen."], "Vertauschst du die Pfeile, ändert sich das Vorzeichen. Die Fläche ist 8 FE groß.", ["Eine Fläche ist nie negativ. Was passiert beim Vertauschen der Spalten?"]],
      ],
    },

    // ---------- 8: Knobeln (schwer) ----------
    {
      titel: "Knobeln", min: 9,
      info: "Hier fehlt etwas oder du darfst selbst einsetzen.",
      aufgaben: [
        ["Setz 7, 5, 2 und −3 so ein, dass der Wert möglichst groß wird. Wie groß ist er dann?<span class=\"j-rechnung\"><span class=\"det\"><i>☐</i><i>☐</i><i>☐</i><i>☐</i></span></span>", "§41", "7 · 5 − 2 · (−3) = 35 + 6 = 41", ["Das erste Produkt soll groß sein.", "Das zweite wird abgezogen. Es soll also möglichst klein sein, am besten negativ."]],
        ["Welche Zahl ist x?<span class=\"j-rechnung\"><span class=\"det\"><i>3</i><i>x</i><i>2</i><i>4</i></span> = 2</span>", "§5", "12 − 2x = 2, also 2x = 10 und x = 5", ["Schreib die Determinante aus: 3 · 4 − x · 2"]],
        ["Welche Zahl ist x?<span class=\"j-rechnung\"><span class=\"det\"><i>x</i><i>2</i><i>3</i><i>4</i></span> = 10</span>", "§4", "4x − 6 = 10, also 4x = 16 und x = 4", ["x · 4 − 2 · 3 = 10"]],
        ["Du vertauschst die beiden Spalten einer Determinante. Was passiert mit dem Wert?", ["Er bleibt gleich.", "Er wird doppelt so groß.", "Er wird 0.", "*Nur das Vorzeichen ändert sich."], "<span class=\"det\"><i>4</i><i>3</i><i>2</i><i>5</i></span> = 14, aber <span class=\"det\"><i>3</i><i>4</i><i>5</i><i>2</i></span> = 6 − 20 = −14", ["Probier es mit <span class=\"det\"><i>4</i><i>3</i><i>2</i><i>5</i></span> aus."]],
        ["Zwei Pfeile haben die Determinante 0. Was heißt das?<span class=\"j-rechnung\"><span class=\"det\"><i>6</i><i>3</i><i>4</i><i>2</i></span> = 0</span>", ["*Die Pfeile sind parallel.", "Die Pfeile sind gleich lang.", "Die Pfeile stehen senkrecht aufeinander."], "Sie spannen keine Fläche auf. <span class=\"vek\"><i>6</i><i>4</i></span> und <span class=\"vek\"><i>3</i><i>2</i></span> zeigen in dieselbe Richtung.", ["Die Fläche ist 0. Wie müssen die Pfeile dann liegen?"]],
      ],
    },

    // ---------- 9: Rückwärts rechnen (schwer) ----------
    {
      titel: "Rückwärts rechnen", min: 9,
      info: "Jetzt fehlt ein Punkt. Mach zur Probe eine kleine Zeichnung.",
      aufgaben: [
        ["<span class=\"vpf\">AB</span> = <span class=\"vek\"><i>4</i><i>−1</i></span> und A(−1 | 2). Wo liegt B?", "§(3|1)", "−1 + 4 = 3 und 2 + (−1) = 1, also B(3 | 1)", ["Geh von A aus 4 nach rechts und 1 nach unten."]],
        ["<span class=\"vpf\">AB</span> = <span class=\"vek\"><i>5</i><i>−2</i></span> und B(3 | 1). Wo liegt A?", "§(-2|3)", "3 − 5 = −2 und 1 − (−2) = 3, also A(−2 | 3)", ["Geh von B aus rückwärts: 5 nach links und 2 nach oben."]],
        ["M(3 | 4) ist der Mittelpunkt von [AB], und A liegt bei (1 | 1). Wo liegt B?", "§(5|7)", "Von A nach M sind es 2 nach rechts und 3 nach oben. Noch einmal so weit: B(5 | 7)", ["Von A nach M ist es genauso weit wie von M nach B."]],
        ["Das Dreieck A(0 | 0), B(6 | 2), C(2 | 6) wird verschoben. A′ liegt bei (−2 | 1). Wo liegt C′?", "§(0|7)", "Der Vektor ist <span class=\"vek\"><i>−2</i><i>1</i></span>. 2 + (−2) = 0 und 6 + 1 = 7, also C′(0 | 7)", ["Mit welchem Vektor wurde A verschoben? C wandert genauso weit."]],
      ],
    },

    // ---------- 10: Dreiecke berechnen (schwer) ----------
    {
      titel: "Dreiecke berechnen", min: 10,
      info: "Zwei Pfeile von einer Ecke aus, Determinante, dann halbieren.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-6f.svg\" alt=\"Dreieck mit A(1 | 1), B(6 | 2), C(3 | 5). Von A aus gehen Pfeile nach B und nach C.\">Gib <span class=\"vpf\">AB</span> an.", "§(5|1)", "<span class=\"vek\"><i>6 − 1</i><i>2 − 1</i></span> = <span class=\"vek\"><i>5</i><i>1</i></span>", ["Spitze minus Fuß"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-6f.svg\" alt=\"Dreieck mit A(1 | 1), B(6 | 2), C(3 | 5). Von A aus gehen Pfeile nach B und nach C.\">Gib <span class=\"vpf\">AC</span> an.", "§(2|4)", "<span class=\"vek\"><i>3 − 1</i><i>5 − 1</i></span> = <span class=\"vek\"><i>2</i><i>4</i></span>", ["Spitze minus Fuß"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-6f.svg\" alt=\"Dreieck mit A(1 | 1), B(6 | 2), C(3 | 5). Von A aus gehen Pfeile nach B und nach C.\">Wie groß ist die Fläche des Dreiecks?", "§9|FE", "<span class=\"det\"><i>5</i><i>2</i><i>1</i><i>4</i></span> = 20 − 2 = 18, die Hälfte davon ist 9", ["<span class=\"vpf\">AB</span> = <span class=\"vek\"><i>5</i><i>1</i></span> und <span class=\"vpf\">AC</span> = <span class=\"vek\"><i>2</i><i>4</i></span>", "Vergiss das Halbieren nicht."]],
        ["Wie groß ist die Fläche des Dreiecks A(0 | 0), B(4 | 0), C(1 | 6)?", "§12|FE", "<span class=\"det\"><i>4</i><i>1</i><i>0</i><i>6</i></span> = 24, die Hälfte davon ist 12", ["Von A aus: <span class=\"vpf\">AB</span> = <span class=\"vek\"><i>4</i><i>0</i></span> und <span class=\"vpf\">AC</span> = <span class=\"vek\"><i>1</i><i>6</i></span>"]],
        ["Ein Dreieck mit <span class=\"vpf\">AB</span> = <span class=\"vek\"><i>6</i><i>0</i></span> und <span class=\"vpf\">AC</span> = <span class=\"vek\"><i>3</i><i>x</i></span> hat die Fläche 15 FE. Welche positive Zahl ist x?", "§5", "<span class=\"det\"><i>6</i><i>3</i><i>0</i><i>x</i></span> = 6x und 6x : 2 = 15, also 3x = 15 und x = 5", ["Die Determinante ist 6x. Was kommt nach dem Halbieren heraus?"]],
      ],
    },
  ],
});

/* Grundwissentest Mathematik 9, Kachel 6: Pfeile und Flächen

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Pfeile und Flächen",
  bild: "bilder/mathe/ver7.svg",
  info: "Vektor, Mittelpunkt, Determinante",
  material: "Papier, Bleistift und Geodreieck. Kein Taschenrechner!",
  start: "Mit „Spitze minus Fuß“ und „über Kreuz“ schaffst du in jedem Test zwei Punkte. Eine kleine Zeichnung hilft immer.",
  videos: [
    ["Vektorkoordinaten berechnen", "SNz6HEsY2nY", "4:41"],
    ["Vektor und Gegenvektor", "1KaOJMZ48Ew", "3:00"],
    ["Mittelpunkt einer Strecke", "OICpoCB1B3A", "2:31"],
    ["Parallelverschiebung", "PBMk22WGl9c", "4:36"],
    ["Flächen im Koordinatensystem", "y7vrOG1QeQI", "8:48"],
  ],

  wissen: {
    text: [
      "<b>Pfeil:</b> Spitze minus Fuß. Aus A(−2 | 1) und B(2 | 4) wird <span class=\"vpf\">AB</span> = <span class=\"vek\"><i>4</i><i>3</i></span>.",
      "<b>Mittelpunkt:</b> Zähle die x-Koordinaten zusammen und halbiere, dann dasselbe mit y.",
      "<b>Verschiebung:</b> Jeder Punkt wandert mit demselben Vektor: erst nach rechts oder links, dann nach oben oder unten.",
      "<b>Fläche:</b> Nimm zwei Pfeile von einer Ecke aus und schreib sie nebeneinander. <span class=\"det\"><i>4</i><i>2</i><i>1</i><i>3</i></span> = 4 · 3 − 2 · 1 = 10. So groß ist das Parallelogramm in FE, das Dreieck ist halb so groß.",
      "<b>Trapez:</b> Zähle die beiden parallelen Seiten zusammen, halbiere und nimm mal Höhe.",
    ],
  },

  reihen: [
    // ---------- 1: Pfeile berechnen (leicht) ----------
    {
      titel: "Pfeile berechnen", min: 6,
      info: "Spitze minus Fuß: erst x, dann y. Gib die Koordinaten so ein: (4 | 3)",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-6a.svg\" alt=\"Koordinatensystem mit zwei Pfeilen: von A(−2 | 1) nach B(2 | 4) und von C(5 | 3) nach D(3 | −1)\">Lies die Koordinaten von <span class=\"vpf\">AB</span> ab.", "§(4|3)", "4 nach rechts und 3 nach oben: <span class=\"vpf\">AB</span> = <span class=\"vek\"><i>4</i><i>3</i></span>", ["Wie viele Kästchen nach rechts? Wie viele nach oben?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-6a.svg\" alt=\"Koordinatensystem mit zwei Pfeilen: von A(−2 | 1) nach B(2 | 4) und von C(5 | 3) nach D(3 | −1)\">Lies die Koordinaten von <span class=\"vpf\">CD</span> ab.", "§(-2|-4)", "2 nach links und 4 nach unten: <span class=\"vpf\">CD</span> = <span class=\"vek\"><i>−2</i><i>−4</i></span>", ["Nach links und nach unten zählst du negativ."]],
        ["Berechne <span class=\"vpf\">PQ</span> für P(−3 | 5) und Q(1 | −2).", "§(4|-7)", "<span class=\"vek\"><i>1 − (−3)</i><i>−2 − 5</i></span> = <span class=\"vek\"><i>4</i><i>−7</i></span>", ["Spitze ist Q, Fuß ist P. Rechne Q minus P."]],
        ["<span class=\"vpf\">AB</span> = <span class=\"vek\"><i>−3</i><i>6</i></span> und A(2 | −1). Wo liegt B?", "§(-1|5)", "2 + (−3) = −1 und −1 + 6 = 5, also B(−1 | 5)", ["Geh von A aus 3 nach links und 6 nach oben."]],
        ["<span class=\"vpf\">AB</span> = <span class=\"vek\"><i>4</i><i>−2</i></span> und B(1 | 3). Wo liegt A?", "§(-3|5)", "1 − 4 = −3 und 3 − (−2) = 5, also A(−3 | 5)", ["Geh von B aus rückwärts: 4 nach links und 2 nach oben."]],
      ],
    },

    // ---------- 2: Mittelpunkt einer Strecke (leicht) ----------
    {
      titel: "Mittelpunkt einer Strecke", min: 6,
      info: "Zusammenzählen, dann halbieren. Erst x, dann y.",
      aufgaben: [
        ["Berechne den Mittelpunkt von [AB] für A(−4 | 7) und B(2 | 3).", "§(-1|5)", "(−4 + 2) : 2 = −1 und (7 + 3) : 2 = 5, also M(−1 | 5)", ["−4 + 2 = −2"]],
        ["Berechne den Mittelpunkt von [AB] für A(3 | −8) und B(10 | 2).", "§(6,5|-3)", "(3 + 10) : 2 = 6,5 und (−8 + 2) : 2 = −3, also M(6,5 | −3)", ["Auch Kommazahlen sind erlaubt."]],
        ["Ist M(4 | 6) der Mittelpunkt von [AB] für A(−3 | 2) und B(11 | 9)?", ["ja", "*nein"], "x passt: (−3 + 11) : 2 = 4. Aber (2 + 9) : 2 = 5,5 und nicht 6.", ["Rechne beide Koordinaten nach."]],
        ["M(2 | 5) ist der Mittelpunkt von [AB], und A liegt bei (−1 | 8). Wo liegt B?", "§(5|2)", "Von A nach M geht es 3 nach rechts und 3 nach unten. Noch einmal so weit: B(5 | 2)", ["Von M nach B ist es genauso weit wie von A nach M."]],
        ["Eine Raute ABCD hat die Ecken A(−2 | 1) und C(6 | 7). In welchem Punkt schneiden sich die Diagonalen?", "§(2|4)", "(−2 + 6) : 2 = 2 und (1 + 7) : 2 = 4, also (2 | 4)", ["Die Diagonalen halbieren sich."]],
      ],
    },

    // ---------- 3: Verschieben (leicht) ----------
    {
      titel: "Verschieben", min: 7,
      info: "Alle Punkte wandern gleich weit in dieselbe Richtung.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-6c.svg\" alt=\"Koordinatensystem mit dem Dreieck P(−3 | 2), Q(−1 | 3), R(−2 | 5) und dem verschobenen Dreieck P′(2 | −1), Q′(4 | 0), R′(3 | 2)\">Das graue Dreieck wurde verschoben. Wie heißt der Vektor?", "§(5|-3)", "Von P(−3 | 2) nach P′(2 | −1): <span class=\"vek\"><i>5</i><i>−3</i></span>", ["Nimm einen Punkt und sein Bild: Spitze P′, Fuß P"]],
        ["Verschiebe P(−4 | 2) mit dem Vektor <span class=\"vek\"><i>6</i><i>−5</i></span>. Wo liegt P′?", "§(2|-3)", "−4 + 6 = 2 und 2 − 5 = −3, also P′(2 | −3)", ["6 nach rechts und 5 nach unten"]],
        ["Tim verschiebt A(1 | 4) mit <span class=\"vek\"><i>3</i><i>−2</i></span> und landet bei (−1 | 7). Was hat er falsch gemacht?", ["*Er hat die beiden Zahlen im Vektor vertauscht.", "Er hat in die falsche Richtung verschoben.", "Er hat den Mittelpunkt berechnet."], "Er ist 2 nach links und 3 nach oben gegangen. Richtig ist A′(4 | 2).", ["Wie weit ist Tim nach links und nach oben gegangen?"]],
        ["Nach der Verschiebung mit <span class=\"vek\"><i>−4</i><i>3</i></span> liegt Q′ im Ursprung (0 | 0). Wo lag Q?", "§(4|-3)", "Rückwärts mit <span class=\"vek\"><i>4</i><i>−3</i></span>: Q(4 | −3)", ["Der Gegenvektor bringt den Punkt zurück."]],
        ["Eine Figur wird zuerst mit <span class=\"vek\"><i>2</i><i>5</i></span> und dann mit <span class=\"vek\"><i>−6</i><i>1</i></span> verschoben. Welcher einzige Vektor macht dasselbe?", "§(-4|6)", "2 + (−6) = −4 und 5 + 1 = 6, also <span class=\"vek\"><i>−4</i><i>6</i></span>", ["Zähle die oberen Zahlen zusammen, dann die unteren."]],
      ],
    },

    // ---------- 4: Fläche mit der Determinante (mittel) ----------
    {
      titel: "Fläche mit der Determinante", min: 7,
      info: "Über Kreuz: links oben mal rechts unten, minus rechts oben mal links unten.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\"><span class=\"det\"><i>5</i><i>2</i><i>3</i><i>4</i></span></span>", "§14", "5 · 4 − 2 · 3 = 20 − 6 = 14", ["Zuerst 5 · 4. Was ziehst du ab?"]],
        ["Berechne:<span class=\"j-rechnung\"><span class=\"det\"><i>3</i><i>−2</i><i>2</i><i>5</i></span></span>", "§19", "3 · 5 − (−2) · 2 = 15 + 4 = 19", ["(−2) · 2 = −4. Minus −4 heißt plus 4."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-6b.svg\" alt=\"Parallelogramm ABCD mit den Pfeilen von A(−1 | 0) nach B(3 | 1) und von A nach D(1 | 3)\">Gib <span class=\"vpf\">AD</span> an.", "§(2|3)", "<span class=\"vek\"><i>1 − (−1)</i><i>3 − 0</i></span> = <span class=\"vek\"><i>2</i><i>3</i></span>", ["Von A nach D: nach rechts und nach oben zählen"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-6b.svg\" alt=\"Parallelogramm ABCD mit den Pfeilen von A(−1 | 0) nach B(3 | 1) und von A nach D(1 | 3)\"><span class=\"vpf\">AB</span> = <span class=\"vek\"><i>4</i><i>1</i></span>. Wie groß ist die Fläche des Parallelogramms?", "§10|FE", "<span class=\"det\"><i>4</i><i>2</i><i>1</i><i>3</i></span> = 12 − 2 = 10", ["Schreib <span class=\"vpf\">AB</span> und <span class=\"vpf\">AD</span> nebeneinander: <span class=\"det\"><i>4</i><i>2</i><i>1</i><i>3</i></span>"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-6b.svg\" alt=\"Parallelogramm ABCD mit den Pfeilen von A(−1 | 0) nach B(3 | 1) und von A nach D(1 | 3)\">Wie groß ist die Fläche des Dreiecks ABD?", "§5|FE", "Die Hälfte des Parallelogramms: 10 : 2 = 5", ["Die Strecke [BD] teilt das Parallelogramm in zwei gleiche Dreiecke."]],
      ],
    },

    // ---------- 5: Parallelo­gramm ergänzen (mittel) ----------
    {
      titel: "Parallelo­gramm ergänzen", min: 8,
      info: "Zeichne die Punkte auf Karopapier. Dann siehst du sofort, ob es stimmt.",
      aufgaben: [
        ["Ein Parallelogramm ABCD hat die Ecken A(0 | 0), B(5 | 1) und D(2 | 4). Wo liegt C?", "§(7|5)", "<span class=\"vpf\">AD</span> = <span class=\"vek\"><i>2</i><i>4</i></span>. Von B aus: 5 + 2 = 7 und 1 + 4 = 5, also C(7 | 5)", ["Von B nach C geht es genauso wie von A nach D."]],
        ["Die Fläche eines Parallelogramms ABCD ist <span class=\"det\"><i>4</i><i>1</i><i>2</i><i>3</i></span>. A liegt bei (1 | 1), in der ersten Spalte steht <span class=\"vpf\">AB</span>. Wo liegt B?", "§(5|3)", "<span class=\"vpf\">AB</span> = <span class=\"vek\"><i>4</i><i>2</i></span>, also B(1 + 4 | 1 + 2) = B(5 | 3)", ["Die erste Spalte ist links: 4 oben und 2 unten."]],
        ["Die Fläche eines Parallelogramms ABCD ist <span class=\"det\"><i>4</i><i>1</i><i>2</i><i>3</i></span>. A liegt bei (1 | 1), in der zweiten Spalte steht <span class=\"vpf\">AD</span>. Wo liegt D?", "§(2|4)", "<span class=\"vpf\">AD</span> = <span class=\"vek\"><i>1</i><i>3</i></span>, also D(1 + 1 | 1 + 3) = D(2 | 4)", ["Die zweite Spalte ist rechts: 1 oben und 3 unten."]],
        ["Wo liegt dann die Ecke C? A liegt bei (1 | 1), <span class=\"vpf\">AB</span> = <span class=\"vek\"><i>4</i><i>2</i></span> und <span class=\"vpf\">AD</span> = <span class=\"vek\"><i>1</i><i>3</i></span>.", "§(6|6)", "Beide Pfeile hintereinander: 1 + 4 + 1 = 6 und 1 + 2 + 3 = 6, also C(6 | 6)", ["Geh von A nach B und dann weiter mit <span class=\"vpf\">AD</span>."]],
        ["In einem Parallelogramm ABCD ist <span class=\"vpf\">AB</span> = <span class=\"vek\"><i>3</i><i>−1</i></span>. Welcher Pfeil hat auch diese Koordinaten?", ["der Pfeil von C nach D", "der Pfeil von B nach A", "der Pfeil von A nach C", "*der Pfeil von D nach C"], "Gegenüberliegende Seiten sind parallel und gleich lang. <span class=\"vpf\">DC</span> zeigt in dieselbe Richtung wie <span class=\"vpf\">AB</span>.", ["Welche Seite liegt [AB] gegenüber? Achte auf die Richtung."]],
      ],
    },

    // ---------- 6: Umfang und Fläche mit x (mittel) ----------
    {
      titel: "Umfang und Fläche mit x", min: 7,
      info: "Rechne mit x wie mit einer Zahl.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-6e.svg\" alt=\"Fenster aus einem Rechteck, 2x breit und 3x hoch, mit einem Halbkreis darüber. Der Halbkreis ist so breit wie das Rechteck.\">Wie groß ist der Radius des Halbkreises?", "§term:x", "Der Durchmesser ist so lang wie die Breite: 2x. Die Hälfte davon ist x.", ["Wie lang ist der Durchmesser?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-6e.svg\" alt=\"Fenster aus einem Rechteck, 2x breit und 3x hoch, mit einem Halbkreis darüber. Der Halbkreis ist so breit wie das Rechteck.\">Wie groß ist die Fläche des Rechtecks?", "§term:6x²", "2x · 3x = 6x<sup>2</sup>", ["Zahlen mal Zahlen, x mal x"]],
        ["Ein Rechteck ist dreimal so lang wie breit. Die Breite ist x. Welcher Term gibt nicht den Umfang an?", ["x + 3x + x + 3x", "2 · (x + 3x)", "8x", "*x · 3x"], "x · 3x ist die Fläche. Die anderen drei ergeben 8x.", ["Umfang heißt: einmal außen herum. Setz x = 2 ein."]],
        ["Ein Trapez hat die parallelen Seiten 9 m und 5 m und die Höhe 6 m. Wie groß ist seine Fläche?", "§42|m²", "(9 + 5) : 2 · 6 = 7 · 6 = 42", ["Mittlere Länge mal Höhe"]],
        ["Ein Quadrat hat die Seitenlänge x. Du verlängerst zwei gegenüberliegende Seiten um 4. Um wie viel wächst die Fläche?", "§term:4x", "x · (x + 4) − x<sup>2</sup> = 4x", ["Es kommt ein Streifen dazu. Wie lang und wie breit ist er?"]],
      ],
    },

    // ---------- 7: Dreiecke im Koordinatensystem (mittel) ----------
    {
      titel: "Dreiecke im Koordinatensystem", min: 8,
      info: "Zwei Pfeile von einer Ecke aus, Determinante, dann halbieren.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-6d.svg\" alt=\"Dreieck mit A(−2 | −1), B(4 | 1), C(0 | 4). Von A aus gehen Pfeile nach B und nach C.\">Gib <span class=\"vpf\">AB</span> an.", "§(6|2)", "<span class=\"vek\"><i>4 − (−2)</i><i>1 − (−1)</i></span> = <span class=\"vek\"><i>6</i><i>2</i></span>", ["Spitze minus Fuß"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-6d.svg\" alt=\"Dreieck mit A(−2 | −1), B(4 | 1), C(0 | 4). Von A aus gehen Pfeile nach B und nach C.\">Gib <span class=\"vpf\">AC</span> an.", "§(2|5)", "<span class=\"vek\"><i>0 − (−2)</i><i>4 − (−1)</i></span> = <span class=\"vek\"><i>2</i><i>5</i></span>", ["Spitze minus Fuß"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-6d.svg\" alt=\"Dreieck mit A(−2 | −1), B(4 | 1), C(0 | 4). Von A aus gehen Pfeile nach B und nach C.\">Wie groß ist die Fläche des Dreiecks?", "§13|FE", "<span class=\"det\"><i>6</i><i>2</i><i>2</i><i>5</i></span> = 30 − 4 = 26, die Hälfte davon ist 13", ["<span class=\"vpf\">AB</span> = <span class=\"vek\"><i>6</i><i>2</i></span> und <span class=\"vpf\">AC</span> = <span class=\"vek\"><i>2</i><i>5</i></span>", "Vergiss das Halbieren nicht."]],
        ["Wie groß ist die Fläche des Dreiecks A(1 | 2), B(9 | 2), C(4 | 7)?", "§20|FE", "<span class=\"det\"><i>8</i><i>3</i><i>0</i><i>5</i></span> = 40, die Hälfte davon ist 20", ["<span class=\"vpf\">AB</span> = <span class=\"vek\"><i>8</i><i>0</i></span> und <span class=\"vpf\">AC</span> = <span class=\"vek\"><i>3</i><i>5</i></span>"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-6d.svg\" alt=\"Dreieck mit A(−2 | −1), B(4 | 1), C(0 | 4). Von A aus gehen Pfeile nach B und nach C.\">In welcher Reihenfolge schreibst du die Pfeile in die Determinante, damit eine positive Zahl herauskommt?", ["*zuerst AB, dann AC", "zuerst AC, dann AB", "Das ist egal, es kommt immer dasselbe heraus."], "Gehst du vom ersten zum zweiten Pfeil gegen den Uhrzeigersinn, ist die Determinante positiv.", ["Probiere es mit <span class=\"det\"><i>6</i><i>2</i><i>2</i><i>5</i></span> und <span class=\"det\"><i>2</i><i>6</i><i>5</i><i>2</i></span> aus."]],
      ],
    },

    // ---------- 8: Figuren zerlegen (schwer) ----------
    {
      titel: "Figuren zerlegen", min: 9,
      info: "Schau zuerst, aus welchen Teilen die Figur besteht.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-6f.svg\" alt=\"Großes Quadrat mit 10 cm Seitenlänge, genau in der Mitte ein kleines Quadrat mit 4 cm. Die Ecken sind verbunden, so entstehen vier gleiche Trapeze.\">Die vier Trapeze sind gleich groß. Wie groß ist das blaue?", "§21|cm²", "(10 · 10 − 4 · 4) : 4 = 84 : 4 = 21", ["Zieh das kleine Quadrat vom großen ab. Der Rest verteilt sich auf vier Trapeze."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-6f.svg\" alt=\"Großes Quadrat mit 10 cm Seitenlänge, genau in der Mitte ein kleines Quadrat mit 4 cm. Die Ecken sind verbunden, so entstehen vier gleiche Trapeze.\">Wie hoch ist das blaue Trapez?", "§3|cm", "(10 − 4) : 2 = 3. Probe: (10 + 4) : 2 · 3 = 21", ["Oben und unten bleibt gleich viel übrig."]],
        ["Ein Rechteck besteht aus 12 gleichen Quadraten, 3 übereinander und 4 nebeneinander. Sein Umfang ist 56 cm. Wie lang ist eine Seite eines Quadrats?", "§4|cm", "Außen herum sind es 3 + 4 + 3 + 4 = 14 Quadratseiten: 56 : 14 = 4", ["Wie viele Quadratseiten liegen außen herum?"]],
        ["Ein Quadrat hat die Fläche 64 cm². Wie groß ist sein Umfang?", "§32|cm", "8 · 8 = 64, also 4 · 8 = 32", ["Welche Zahl ergibt mit sich selbst malgenommen 64?"]],
        ["Ein Foto wird doppelt so breit und dreimal so hoch. Wievielmal so groß ist seine Fläche dann?", "§6", "2 · 3 = 6", ["Nimm ein Foto mit 1 cm Breite und 1 cm Höhe."]],
      ],
    },

    // ---------- 9: Fehler finden (schwer) ----------
    {
      titel: "Fehler finden", min: 8,
      info: "Im Test sollst du Fehler nicht nur finden, sondern auch beschreiben.",
      aufgaben: [
        ["Lea berechnet <span class=\"vpf\">AB</span> für A(2 | 5) und B(6 | 3) und erhält <span class=\"vek\"><i>−4</i><i>2</i></span>. Was ist falsch?", ["*Sie hat Fuß minus Spitze gerechnet.", "Sie hat x und y vertauscht.", "Sie hat zusammengezählt."], "Richtig ist <span class=\"vek\"><i>6 − 2</i><i>3 − 5</i></span> = <span class=\"vek\"><i>4</i><i>−2</i></span>. Leas Pfeil zeigt genau in die Gegenrichtung.", ["Welcher Punkt ist die Spitze?"]],
        ["Ben rechnet: <span class=\"det\"><i>3</i><i>4</i><i>1</i><i>2</i></span> = 3 · 2 + 4 · 1 = 10. Was ist falsch?", ["Er hat falsch über Kreuz multipliziert.", "Er hätte halbieren müssen.", "*Er hat addiert statt subtrahiert."], "<span class=\"det\"><i>3</i><i>4</i><i>1</i><i>2</i></span> = 3 · 2 − 4 · 1 = 2", ["Welches Zeichen steht zwischen den beiden Produkten?"]],
        ["Für ein Dreieck berechnet Mia die Determinante 18 und schreibt: „Die Fläche ist 18 FE groß.“ Was hat sie vergessen?", ["*das Halbieren", "das Minuszeichen", "das Verdoppeln"], "18 FE hat das Parallelogramm. Das Dreieck hat 9 FE.", ["Zu welcher Figur gehört die Determinante?"]],
        ["Jan berechnet den Mittelpunkt von A(2 | 3) und B(8 | 7) und erhält (3 | 2). Was ist falsch?", ["Er hat x und y vertauscht.", "*Er hat subtrahiert statt addiert.", "Er hat das Halbieren vergessen."], "(8 − 2) : 2 = 3 ist falsch. Richtig ist (2 + 8) : 2 = 5 und (3 + 7) : 2 = 5, also M(5 | 5).", ["Liegt (3 | 2) überhaupt zwischen A und B?"]],
        ["Ida sagt: „Haben zwei Rechtecke denselben Umfang, sind sie auch gleich groß.“ Stimmt das?", ["ja", "*nein"], "Gegenbeispiel: 4 cm mal 4 cm und 2 cm mal 6 cm haben beide 16 cm Umfang, aber 16 cm² und 12 cm² Fläche.", ["Such zwei Rechtecke mit dem Umfang 16 cm."]],
      ],
    },

    // ---------- 10: Knobeln (schwer) ----------
    {
      titel: "Knobeln", min: 9,
      info: "Mach dir zu jeder Aufgabe eine Zeichnung.",
      aufgaben: [
        ["Welche Zahl ist x?<span class=\"j-rechnung\"><span class=\"det\"><i>4</i><i>x</i><i>1</i><i>3</i></span> = 7</span>", "§5", "12 − x = 7, also x = 5", ["Schreib die Determinante aus: 4 · 3 − x · 1"]],
        ["Ein Parallelogramm mit <span class=\"vpf\">AB</span> = <span class=\"vek\"><i>6</i><i>0</i></span> und <span class=\"vpf\">AD</span> = <span class=\"vek\"><i>2</i><i>y</i></span> hat die Fläche 24 FE. Welche positive Zahl ist y?", "§4", "<span class=\"det\"><i>6</i><i>2</i><i>0</i><i>y</i></span> = 6y = 24, also y = 4", ["Die Determinante ist 6 · y − 2 · 0."]],
        ["Ein Viereck hat die Ecken A(0 | 0), B(4 | 0), C(6 | 3) und D(0 | 5). Wie groß ist seine Fläche?", "§21|FE", "Dreieck ABC: <span class=\"det\"><i>4</i><i>6</i><i>0</i><i>3</i></span> : 2 = 6. Dreieck ACD: <span class=\"det\"><i>6</i><i>0</i><i>3</i><i>5</i></span> : 2 = 15. Zusammen 21", ["Zerlege das Viereck mit der Strecke [AC] in zwei Dreiecke."]],
        ["Liegen A(1 | 1), B(4 | 2) und C(10 | 4) auf einer Geraden?", ["*ja", "nein"], "<span class=\"vpf\">AB</span> = <span class=\"vek\"><i>3</i><i>1</i></span> und <span class=\"vpf\">AC</span> = <span class=\"vek\"><i>9</i><i>3</i></span>. Der zweite Pfeil ist dreimal der erste. Die Determinante ist 0.", ["Vergleiche die Pfeile <span class=\"vpf\">AB</span> und <span class=\"vpf\">AC</span>."]],
        ["M ist der Mittelpunkt von [AB] mit A(0 | 0) und B(8 | 6). N ist der Mittelpunkt von [AM]. Wo liegt N?", "§(2|1,5)", "M(4 | 3), also N(2 | 1,5)", ["Rechne zuerst M aus."]],
      ],
    },
  ],
});

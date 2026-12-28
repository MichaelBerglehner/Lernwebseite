/* Prüfungstraining Mathematik I, Kachel 4: Skalarprodukt

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner darüber. */

PRUEFUNG_M1.push({
  titel: "Skalarprodukt",
  bild: "bilder/pruefung/k-m1-4.svg",
  info: "Winkel, kürzester Abstand, besondere Vierecke",
  material: "Formelsammlung, Taschenrechner, Geodreieck, Papier und Stift",
  start: "Mit dem Skalarprodukt findest du rechte Winkel, ohne zu messen. Damit bestimmst du den kürzesten Abstand, rechtwinklige Dreiecke und Rauten.",

  wissen: {
    bild: "m1-4a.svg",
    alt: "Zwei Vektoren a = (4 | 2) und b = (−1 | 3) beginnen im Ursprung und schließen den Winkel φ ein.",
    text: [
      "<b>Skalarprodukt:</b> <span class=\"vek\"><i>a</i><i>b</i></span> ∘ <span class=\"vek\"><i>c</i><i>d</i></span> = a · c + b · d",
      "<b>Länge:</b> Der Vektor <span class=\"vek\"><i>a</i><i>b</i></span> ist √(a² + b²) lang.",
      "<b>Winkel:</b> cos φ = Skalarprodukt : (Länge · Länge)",
      "<b>Rechter Winkel:</b> Das Skalarprodukt ist genau dann 0, wenn die Vektoren senkrecht aufeinander stehen.",
      "<b>Winkel im Dreieck:</b> Beide Vektoren müssen an derselben Ecke beginnen.",
    ],
  },

  reihen: [
    // ---------- 1: Rechnen mit Vektoren (leicht) ----------
    {
      titel: "Rechnen mit Vektoren", min: 8,
      info: "Achte auf die Vorzeichen: x mal x plus y mal y.",
      aufgaben: [
        ["Berechne <span class=\"vek\"><i>3</i><i>4</i></span> ∘ <span class=\"vek\"><i>−4</i><i>3</i></span>.", "§0", "3 · (−4) + 4 · 3 = 0. Die Vektoren stehen senkrecht aufeinander.", ["3 · (−4) + 4 · 3"]],
        ["Wie lang ist der Vektor <span class=\"vek\"><i>3</i><i>4</i></span>?", "§5|LE", "√(3² + 4²) = √25 = 5", ["Satz des Pythagoras"]],
        ["Welchen Winkel schließen <span class=\"vek\"><i>2</i><i>1</i></span> und <span class=\"vek\"><i>1</i><i>3</i></span> ein?", "§45|°", "cos φ = 5 : (√5 · √10) = 0,7071…, also φ = 45°", ["Skalarprodukt: 2 · 1 + 1 · 3 = 5", "Längen: √5 und √10"]],
        ["Welchen Winkel schließen <span class=\"vek\"><i>4</i><i>2</i></span> und <span class=\"vek\"><i>−1</i><i>3</i></span> ein?", "§≈81,87|°", "cos φ = 2 : (√20 · √10) = 0,1414, also φ = 81,87°", ["Skalarprodukt: 4 · (−1) + 2 · 3 = 2", "Längen: √20 und √10"]],
        ["Für welche Zahl k steht <span class=\"vek\"><i>k</i><i>2</i></span> senkrecht auf <span class=\"vek\"><i>3</i><i>−6</i></span>?", "§4", "3k − 12 = 0, also k = 4", ["Das Skalarprodukt muss 0 sein: k · 3 + 2 · (−6) = 0"]],
      ],
    },

    // ---------- 2: Wo ist der rechte Winkel? (leicht) ----------
    {
      titel: "Wo ist der rechte Winkel?", min: 9,
      bild: "m1-4e.svg",
      alt: "Dreieck ABC mit A(−3 | −2), B(5 | 2) und C(3 | 4). Ein Kreis um den Mittelpunkt M von AB geht durch alle drei Ecken.",
      info: "<b>Angabe:</b> Dreieck ABC mit A(−3 | −2), B(5 | 2) und C(3 | 4)",
      aufgaben: [
        ["Welche Koordinaten hat der Vektor <span class=\"vpf\">CA</span>?", "§(-6|-6)", "−3 − 3 = −6 und −2 − 4 = −6, also (−6 | −6)", ["Spitze minus Fuß: A minus C"]],
        ["<span class=\"vpf\">CB</span> ist (2 | −2). Berechne das Skalarprodukt von <span class=\"vpf\">CA</span> und <span class=\"vpf\">CB</span>.", "§0", "−6 · 2 + (−6) · (−2) = −12 + 12 = 0. Bei C ist ein rechter Winkel.", ["x mal x plus y mal y"]],
        ["Wie groß ist der Flächeninhalt des Dreiecks?", "§12|FE", "Die Katheten sind √72 und √8 lang: ½ · √72 · √8 = ½ · √576 = 12", ["½ · Kathete · Kathete", "√72 · √8 = √576"]],
        ["Wie lang ist die Seite [AB]?", "§≈8,94|LE", "<span class=\"vpf\">AB</span> = (8 | 4), also √(64 + 16) = √80 = 8,94", ["Berechne zuerst den Vektor von A nach B."]],
        ["Welchen Radius hat der Kreis, der durch alle drei Ecken geht?", "§≈4,47|LE", "Der rechte Winkel liegt bei C, also ist [AB] der Durchmesser (Satz des Thales): 8,94 : 2 = 4,47", ["Denk an den Satz des Thales. Welche Seite ist der Durchmesser?"]],
      ],
    },

    // ---------- 3: Alle Winkel im Dreieck (leicht) ----------
    {
      titel: "Alle Winkel im Dreieck", min: 9,
      bild: "m1-4f.svg",
      alt: "Dreieck ABC mit A(−2 | −1), B(5 | 0) und C(1 | 4) und den Winkeln α, β und γ",
      info: "<b>Angabe:</b> Dreieck ABC mit A(−2 | −1), B(5 | 0) und C(1 | 4)",
      aufgaben: [
        ["Welche Koordinaten hat der Vektor <span class=\"vpf\">AB</span>?", "§(7|1)", "5 − (−2) = 7 und 0 − (−1) = 1, also (7 | 1)", ["B minus A"]],
        ["<span class=\"vpf\">AC</span> ist (3 | 5). Berechne das Skalarprodukt von <span class=\"vpf\">AB</span> und <span class=\"vpf\">AC</span>.", "§26", "7 · 3 + 1 · 5 = 26", ["x mal x plus y mal y"]],
        ["Wie groß ist der Winkel α?", "§≈50,91|°", "cos α = 26 : (√50 · √34) = 0,6306, also α = 50,91°", ["cos α = Skalarprodukt : (Länge · Länge)", "Die Längen sind √50 und √34."]],
        ["Wie groß ist der Winkel β?", "§≈53,13|°", "<span class=\"vpf\">BA</span> = (−7 | −1) und <span class=\"vpf\">BC</span> = (−4 | 4): cos β = 24 : (√50 · √32) = 0,6, also β = 53,13°", ["Beide Vektoren müssen bei B beginnen.", "Skalarprodukt: −7 · (−4) + (−1) · 4"]],
        ["Wie groß ist der Winkel γ?", "§≈75,96|°", "180° − 50,91° − 53,13° = 75,96°", ["Die Winkel im Dreieck ergeben zusammen 180°."]],
        ["Wie groß ist der Flächeninhalt des Dreiecks?", "§16|FE", "½ · (7 · 5 − 3 · 1) = ½ · 32 = 16", ["½ · (a · d − c · b) mit (7 | 1) und (3 | 5)"]],
      ],
    },

    // ---------- 4: Der kürzeste Abstand (mittel) ----------
    {
      titel: "Der kürzeste Abstand", min: 10,
      bild: "m1-4b.svg",
      alt: "Punkt A(1 | 6) und die Gerade g mit y = 0,5x − 1. Von A gehen drei Strecken zu Punkten auf g, die kürzeste ist blau.",
      info: "<b>Angabe:</b> A(1 | 6) ist fest, P<sub>n</sub>(x | 0,5x − 1) wandert auf der Geraden g. Gesucht ist der Punkt P₀, der am nächsten bei A liegt.",
      aufgaben: [
        ["Welche Koordinaten hat der Vektor <span class=\"vpf\">AP<sub>n</sub></span>?", ["(x + 1 | 0,5x + 5)", "(1 − x | 7 − 0,5x)", "(x − 1 | 0,5x + 5)", "*(x − 1 | 0,5x − 7)"], "x − 1 und 0,5x − 1 − 6 = 0,5x − 7", ["Spitze minus Fuß: P<sub>n</sub> minus A"]],
        ["Welcher Vektor zeigt in die Richtung von g?", ["(1 | 2)", "(−1 | 2)", "*(2 | 1)", "(0,5 | −1)"], "g hat die Steigung 0,5: 2 nach rechts und 1 nach oben", ["Steigung 0,5 heißt: 1 nach rechts, 0,5 nach oben."]],
        ["Berechne das Skalarprodukt von <span class=\"vpf\">AP<sub>n</sub></span> und <span class=\"vek\"><i>2</i><i>1</i></span>. Fasse zusammen.", "§term:2,5x-9", "2(x − 1) + (0,5x − 7) = 2,5x − 9", ["(x − 1) · 2 + (0,5x − 7) · 1"]],
        ["Für welches x steht [AP<sub>n</sub>] senkrecht auf g?", "§3,6", "2,5x − 9 = 0, also x = 3,6", ["Setz das Skalarprodukt gleich 0."]],
        ["Wie weit ist A von der Geraden g entfernt?", "§≈5,81|LE", "P₀(3,6 | 0,8) und AP₀ = (2,6 | −5,2). Die Länge ist √(2,6² + 5,2²) = 5,81", ["Berechne zuerst P₀ und dann die Länge des Vektors von A nach P₀."]],
      ],
    },

    // ---------- 5: Rechtwinklige Dreiecke (mittel) ----------
    {
      titel: "Rechtwinklige Dreiecke", min: 11,
      bild: "m1-4c.svg",
      alt: "Punkte A(−3 | 1) und B(7 | 1) und die fallende Gerade g mit y = −0,5x + 7. Auf g liegen die Punkte C1 und C2.",
      info: "<b>Angabe:</b> A(−3 | 1) und B(7 | 1) sind fest, C<sub>n</sub>(x | −0,5x + 7) wandert auf g.",
      aufgaben: [
        ["Welche Koordinaten hat der Vektor <span class=\"vpf\">C<sub>n</sub>B</span>?", ["(x − 7 | −0,5x + 6)", "(7 − x | −0,5x + 6)", "*(7 − x | 0,5x − 6)", "(7 + x | 0,5x + 8)"], "7 − x und 1 − (−0,5x + 7) = 0,5x − 6", ["B minus C<sub>n</sub>, mit Klammer um den y-Wert von C<sub>n</sub>"]],
        ["<span class=\"vpf\">C<sub>n</sub>A</span> ist (−3 − x | 0,5x − 6). Berechne das Skalarprodukt mit <span class=\"vpf\">C<sub>n</sub>B</span> und fasse zusammen.", "§term:1,25x²-10x+15", "(−3 − x)(7 − x) + (0,5x − 6)² = x² − 4x − 21 + 0,25x² − 6x + 36 = 1,25x² − 10x + 15", ["(−3 − x)(7 − x) = x² − 4x − 21", "(0,5x − 6)² = 0,25x² − 6x + 36"]],
        ["Für welche x hat das Dreieck bei C<sub>n</sub> einen rechten Winkel?", "§2;6", "1,25x² − 10x + 15 = 0, also x² − 8x + 12 = 0 und x = 2 oder x = 6", ["Teile die Gleichung durch 1,25."]],
        ["Für welche x ist der Winkel bei C<sub>n</sub> größer als 90°?", ["x < 2", "*2 < x < 6", "x > 6", "x < 2 oder x > 6"], "Zwischen C₁ und C₂ liegt C<sub>n</sub> näher an [AB], dort ist der Winkel stumpf. Das Skalarprodukt ist dann negativ.", ["Setz zum Beispiel x = 4 ein: Ist das Skalarprodukt positiv oder negativ?"]],
        ["Wie groß ist die Fläche des Dreiecks ABC₁?", "§25|FE", "C₁(2 | 6): Grundseite 10, Höhe 5, also ½ · 10 · 5 = 25", ["[AB] ist waagrecht. Wie hoch liegt C₁ darüber?"]],
      ],
    },

    // ---------- 6: Die Höhe im Dreieck (mittel) ----------
    {
      titel: "Die Höhe im Dreieck", min: 11,
      bild: "m1-4g.svg",
      alt: "Dreieck ABC mit A(−3 | 1), B(5 | −1) und C(1 | 7). Die Höhe von A trifft die Seite BC in F.",
      info: "<b>Angabe:</b> Dreieck ABC mit A(−3 | 1), B(5 | −1) und C(1 | 7). Die Höhe von A trifft [BC] im Punkt F.",
      aufgaben: [
        ["<span class=\"vpf\">BC</span> ist (−4 | 8). Welcher kürzere Vektor zeigt in dieselbe Richtung?", ["*(−1 | 2)", "(1 | 2)", "(−2 | 1)", "(2 | −4)"], "(−4 | 8) = 4 · (−1 | 2)", ["Teile beide Koordinaten durch dieselbe positive Zahl."]],
        ["Die Punkte auf BC sind P<sub>n</sub>(5 − t | −1 + 2t). Welche Koordinaten hat der Vektor <span class=\"vpf\">AP<sub>n</sub></span>?", ["(2 − t | 2t)", "(8 − t | 2t)", "*(8 − t | 2t − 2)", "(t − 8 | 2 − 2t)"], "5 − t − (−3) = 8 − t und −1 + 2t − 1 = 2t − 2", ["Spitze minus Fuß. A hat die Koordinaten (−3 | 1)."]],
        ["Für welches t steht [AP<sub>n</sub>] senkrecht auf BC?", "§2,4", "(8 − t) · (−1) + (2t − 2) · 2 = −8 + t + 4t − 4 = 5t − 12 = 0, also t = 2,4", ["Skalarprodukt mit (−1 | 2) gleich 0 setzen"]],
        ["Welche Koordinaten hat der Punkt F?", "§(2,6|3,8)", "t = 2,4 einsetzen: (5 − 2,4 | −1 + 4,8) = (2,6 | 3,8)", ["Setz t in (5 − t | −1 + 2t) ein."]],
        ["Wie lang ist die Höhe [AF]?", "§≈6,26|LE", "<span class=\"vpf\">AF</span> = (5,6 | 2,8), also √(5,6² + 2,8²) = 6,26", ["F minus A, dann Pythagoras"]],
        ["Wie groß ist der Flächeninhalt des Dreiecks?", "§28|FE", "½ · <span class=\"ueber\">BC</span> · <span class=\"ueber\">AF</span> = ½ · √80 · √39,2 = 28", ["½ · Grundseite · Höhe. [BC] ist √80 lang."]],
      ],
    },

    // ---------- 7: Parallelogramm und Raute (mittel) ----------
    {
      titel: "Parallelogramm und Raute", min: 11,
      bild: "m1-4d.svg",
      alt: "Parallelogramm mit den festen Ecken A(−1 | 2) und C(5 | 4). Die Ecke B n liegt auf der Geraden g mit y = −0,5x − 1. M ist der Schnittpunkt der Diagonalen.",
      info: "<b>Angabe:</b> In den Parallelogrammen AB<sub>n</sub>CD<sub>n</sub> sind A(−1 | 2) und C(5 | 4) fest. B<sub>n</sub>(x | −0,5x − 1) wandert auf g.",
      aufgaben: [
        ["Welche Koordinaten hat der Schnittpunkt M der Diagonalen?", "§(2|3)", "M ist die Mitte von [AC]: ((−1 + 5) : 2 | (2 + 4) : 2) = (2 | 3)", ["Die Diagonalen halbieren sich."]],
        ["Für x = 0: Welche Koordinaten hat D?", "§(4|7)", "B(0 | −1). M ist auch die Mitte von [BD], also D = (2 · 2 − 0 | 2 · 3 − (−1)) = (4 | 7)", ["Von B nach M ist es genauso weit wie von M nach D."]],
        ["Welche Koordinaten hat der Vektor <span class=\"vpf\">MB<sub>n</sub></span>?", ["(x − 2 | −0,5x + 2)", "(x + 2 | −0,5x − 4)", "*(x − 2 | −0,5x − 4)", "(2 − x | −0,5x − 4)"], "x − 2 und −0,5x − 1 − 3 = −0,5x − 4", ["B<sub>n</sub> minus M"]],
        ["Für welches x ist das Parallelogramm eine Raute?", "§4", "<span class=\"vpf\">AC</span> = (6 | 2). 6(x − 2) + 2(−0,5x − 4) = 5x − 20 = 0, also x = 4", ["Bei einer Raute stehen die Diagonalen senkrecht aufeinander.", "<span class=\"vpf\">AC</span> ∘ <span class=\"vpf\">MB<sub>n</sub></span> = 0"]],
        ["Welchen Flächeninhalt hat diese Raute?", "§40|FE", "<span class=\"ueber\">AC</span> = √40 und <span class=\"ueber\">BD</span> = 2 · √(2² + 6²) = 2 · √40, also ½ · √40 · 2 · √40 = 40", ["A = ½ · e · f", "B(4 | −3): Wie lang ist [MB]?"]],
      ],
    },

    // ---------- 8: Punkte mit Winkel φ (schwer) ----------
    {
      titel: "Punkte mit Winkel φ", min: 14,
      bild: "m1-4h.svg",
      alt: "Dreieck mit A(0 | 0), B(6 | 0) und der Ecke C1(2 | 2,5). Die Punkte Cn wandern auf einem gestrichelten Bogen.",
      info: "<b>Angabe:</b> A(0 | 0) und B(6 | 0) sind fest. C<sub>n</sub>(4 · cos φ | 2 · sin² φ + 1) wandert, φ liegt zwischen 0° und 180°.",
      aufgaben: [
        ["Welche Koordinaten hat C<sub>1</sub> für φ = 60°?", "§(2|2,5)", "4 · 0,5 = 2 und 2 · 0,75 + 1 = 2,5, also (2 | 2,5)", ["cos 60° = 0,5 und sin² 60° = 0,75"]],
        ["Wie groß ist der Winkel BAC<sub>1</sub> für φ = 60°?", "§≈51,34|°", "[AB] liegt auf der x-Achse: tan = 2,5 : 2, also 51,34°", ["C<sub>1</sub>(2 | 2,5) und A(0 | 0): y durch x"]],
        ["Berechne das Skalarprodukt von <span class=\"vpf\">AB</span> und <span class=\"vpf\">AC<sub>n</sub></span>.", ["24 · cos φ + 2 · sin² φ + 1", "*24 · cos φ", "10 · cos φ", "24 · sin² φ"], "6 · 4 · cos φ + 0 · (2 · sin² φ + 1) = 24 · cos φ", ["<span class=\"vpf\">AB</span> = (6 | 0)"]],
        ["Für welchen Winkel φ hat das Dreieck bei A einen rechten Winkel?", "§90|°", "24 · cos φ = 0, also cos φ = 0 und φ = 90°", ["Setz das Skalarprodukt gleich 0."]],
        ["Wie groß ist die Fläche der Dreiecke in Abhängigkeit von φ?", ["*6 · sin² φ + 3", "12 · sin² φ + 6", "6 · sin² φ + 1", "12 · cos φ"], "½ · 6 · (2 · sin² φ + 1) = 6 · sin² φ + 3", ["[AB] ist die Grundseite, die y-Koordinate von C<sub>n</sub> die Höhe."]],
        ["Für welche φ ist die Fläche 4,5 FE groß? Gib beide an.", "§30;150|°", "6 · sin² φ = 1,5, also sin² φ = 0,25 und sin φ = 0,5. Damit φ = 30° oder φ = 150°", ["Löse nach sin² φ auf und zieh die Wurzel.", "Zu sin φ = 0,5 gehören zwei Winkel."]],
        ["Auf welcher Kurve liegen alle Punkte C<sub>n</sub>?", "§y=-0,125x²+3", "x = 4 · cos φ, also cos² φ = x² : 16 und sin² φ = 1 − x² : 16. Damit y = 2 · (1 − x² : 16) + 1 = −0,125x² + 3", ["cos φ = x : 4. Und sin² φ = 1 − cos² φ", "y = 2 · (1 − x² : 16) + 1"]],
      ],
    },

    // ---------- 9: Ein Drachenviereck (schwer) ----------
    {
      titel: "Ein Drachenviereck", min: 13,
      bild: "m1-4i.svg",
      alt: "Drachenviereck ABCD mit A(−1 | −2), B(5 | −4) und C(9 | 3). AC ist die Symmetrieachse, die Diagonalen schneiden sich in M.",
      info: "<b>Angabe:</b> [AC] ist die Symmetrieachse des Drachenvierecks ABCD mit A(−1 | −2), B(5 | −4) und C(9 | 3). M ist der Schnittpunkt der Diagonalen.",
      aufgaben: [
        ["<span class=\"vpf\">AC</span> ist (10 | 5). Auf AC liegen die Punkte (−1 + 2t | −2 + t). Für welches t liegt der Punkt genau in M?", "§2", "<span class=\"vpf\">BM</span> = (−6 + 2t | 2 + t) muss senkrecht auf (2 | 1) stehen: −12 + 4t + 2 + t = 5t − 10 = 0, also t = 2", ["Die Diagonalen stehen senkrecht aufeinander.", "(−6 + 2t) · 2 + (2 + t) · 1 = 0"]],
        ["Welche Koordinaten hat M?", "§(3|0)", "t = 2 einsetzen: (−1 + 4 | −2 + 2) = (3 | 0)", ["Setz t in (−1 + 2t | −2 + t) ein."]],
        ["Welche Koordinaten hat die Ecke D?", "§(1|4)", "M ist die Mitte von [BD]: D = (2 · 3 − 5 | 2 · 0 − (−4)) = (1 | 4)", ["Die Achse [AC] halbiert [BD]. Von B nach M ist es so weit wie von M nach D."]],
        ["Wie groß ist der Flächeninhalt des Drachenvierecks?", "§50|FE", "<span class=\"ueber\">AC</span> = √125 und <span class=\"ueber\">BD</span> = √80. ½ · √125 · √80 = ½ · √10 000 = 50", ["A = ½ · e · f. Berechne beide Diagonalen."]],
        ["Wie groß ist der Winkel BAD?", "§90|°", "<span class=\"vpf\">AB</span> = (6 | −2) und <span class=\"vpf\">AD</span> = (2 | 6): 12 − 12 = 0, also 90°", ["Beide Vektoren beginnen bei A. Berechne zuerst das Skalarprodukt."]],
        ["Wie groß ist der Winkel DCB?", "§≈67,38|°", "<span class=\"vpf\">CB</span> = (−4 | −7) und <span class=\"vpf\">CD</span> = (−8 | 1): cos = 25 : (√65 · √65) = 0,3846, also 67,38°", ["Beide Vektoren beginnen bei C.", "Skalarprodukt: −4 · (−8) + (−7) · 1"]],
      ],
    },

    // ---------- 10: Gibt es ein Rechteck? (schwer) ----------
    {
      titel: "Gibt es ein Rechteck?", min: 13,
      bild: "m1-4d.svg",
      alt: "Parallelogramm mit den festen Ecken A(−1 | 2) und C(5 | 4). Die Ecke B n liegt auf der Geraden g mit y = −0,5x − 1. M ist der Schnittpunkt der Diagonalen.",
      info: "<b>Angabe:</b> Wieder die Parallelogramme AB<sub>n</sub>CD<sub>n</sub> mit A(−1 | 2), C(5 | 4), M(2 | 3) und B<sub>n</sub>(x | −0,5x − 1).",
      aufgaben: [
        ["Berechne <span class=\"ueber\">MA</span>².", "§10", "(−3)² + (−1)² = 10", ["M minus A oder A minus M"]],
        ["Berechne <span class=\"ueber\">MB<sub>n</sub></span>² in Abhängigkeit von x und fasse zusammen.", "§term:1,25x²+20", "(x − 2)² + (0,5x + 4)² = x² − 4x + 4 + 0,25x² + 4x + 16 = 1,25x² + 20", ["(x − 2)² + (−0,5x − 4)²"]],
        ["Kann eines der Parallelogramme ein Rechteck sein?", ["ja, eines", "ja, zwei", "*nein, keines"], "Beim Rechteck sind beide Diagonalen gleich lang. 1,25x² + 20 ist mindestens 20, für ein Rechteck müsste es 10 sein.", ["Bei einem Rechteck sind beide Diagonalen gleich lang.", "Wie klein kann 1,25x² + 20 werden?"]],
        ["Für welches x ist die Diagonale [B<sub>n</sub>D<sub>n</sub>] am kürzesten?", "§0", "1,25x² + 20 ist am kleinsten, wenn x = 0 ist.", ["Ein Quadrat wird nie negativ."]],
        ["Wie lang ist [B<sub>n</sub>D<sub>n</sub>] dann?", "§≈8,94|LE", "<span class=\"ueber\">MB</span> = √20, also <span class=\"ueber\">BD</span> = 2 · √20 = 8,94", ["<span class=\"ueber\">MB</span>² = 20. Die ganze Diagonale ist doppelt so lang wie [MB]."]],
        ["Für x = 4 ist das Parallelogramm eine Raute mit B(4 | −3). Wie groß ist der Winkel CBA?", "§≈53,13|°", "<span class=\"vpf\">BA</span> = (−5 | 5) und <span class=\"vpf\">BC</span> = (1 | 7): cos = 30 : (√50 · √50) = 0,6, also 53,13°", ["Beide Vektoren beginnen bei B(4 | −3)."]],
      ],
    },
  ],
});

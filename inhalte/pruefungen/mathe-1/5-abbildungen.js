/* Prüfungstraining Mathematik I, Kachel 5: Abbildungen und Trägergraphen

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner darüber. */

PRUEFUNG_M1.push({
  titel: "Abbildungen und Trägergraphen",
  bild: "bilder/pruefung/k-m1-5.svg",
  info: "Drehen, spiegeln, verschieben, Parameter eliminieren",
  material: "Formelsammlung, Taschenrechner, Geodreieck, Papier und Stift",
  start: "Wenn ein Punkt auf einem Graphen wandert, wandern seine Bildpunkte mit. Du drehst und verschiebst Punkte und findest heraus, auf welcher Linie sie sich bewegen.",

  wissen: {
    bild: "m1-5a.svg",
    alt: "Der Punkt P(5 | 3) wird um Z(1 | 2) um 90° gedreht. Der Bildpunkt ist (0 | 6).",
    text: [
      "<b>Drehen um 90°</b> (gegen den Uhrzeigersinn): Aus <span class=\"vek\"><i>x</i><i>y</i></span> wird <span class=\"vek\"><i>−y</i><i>x</i></span>.",
      "<b>Drehen um φ:</b> Aus <span class=\"vek\"><i>x</i><i>y</i></span> wird <span class=\"vek\"><i>x · cos φ − y · sin φ</i><i>x · sin φ + y · cos φ</i></span>.",
      "<b>Drehen oder strecken mit Zentrum Z:</b> Bilde den Vektor <span class=\"vpf\">ZP</span> ab und addiere ihn danach zu Z.",
      "<b>Spiegeln an y = m · x</b> mit tan α = m: Aus <span class=\"vek\"><i>x</i><i>y</i></span> wird <span class=\"vek\"><i>x · cos 2α + y · sin 2α</i><i>x · sin 2α − y · cos 2α</i></span>.",
      "<b>Trägergraph:</b> Lös die x-Koordinate nach dem Parameter auf und setz ihn in die y-Koordinate ein.",
    ],
  },

  reihen: [
    // ---------- 1: Punkte abbilden (leicht) ----------
    {
      titel: "Punkte abbilden", min: 8,
      info: "Gedreht wird gegen den Uhrzeigersinn, wenn der Winkel positiv ist.",
      aufgaben: [
        ["Der Vektor <span class=\"vek\"><i>4</i><i>1</i></span> wird um 90° gedreht. Welcher Vektor entsteht?", "§(-1|4)", "Aus (x | y) wird (−y | x), also (−1 | 4)", ["Koordinaten tauschen, dann bekommt die neue x-Koordinate das andere Vorzeichen."]],
        ["Der Vektor <span class=\"vek\"><i>4</i><i>1</i></span> wird um −90° gedreht. Welcher Vektor entsteht?", "§(1|-4)", "Im Uhrzeigersinn wird aus (x | y) der Vektor (y | −x), also (1 | −4)", ["Mach dir eine Skizze. −90° heißt im Uhrzeigersinn."]],
        ["P(5 | 3) wird um Z(1 | 2) um 90° gedreht. Welche Koordinaten hat der Bildpunkt?", "§(0|6)", "<span class=\"vpf\">ZP</span> = (4 | 1) wird zu (−1 | 4). Mit Z: (1 − 1 | 2 + 4) = (0 | 6)", ["Zuerst der Vektor <span class=\"vpf\">ZP</span>, dann drehen, dann zu Z addieren."]],
        ["P(5 | 2) wird an der Geraden y = x gespiegelt. Welche Koordinaten hat der Bildpunkt?", "§(2|5)", "Beim Spiegeln an y = x tauschen x und y die Plätze: (2 | 5)", ["Denk an die Umkehrfunktion."]],
        ["Der Vektor <span class=\"vek\"><i>6</i><i>2</i></span> wird um 60° gedreht. Welcher Vektor entsteht? Runde auf zwei Stellen.", "§(≈1,27|≈6,20)", "x: 6 · cos 60° − 2 · sin 60° = 1,27 und y: 6 · sin 60° + 2 · cos 60° = 6,20", ["x · cos φ − y · sin φ", "x · sin φ + y · cos φ"]],
      ],
    },

    // ---------- 2: Den Parameter eliminieren (leicht) ----------
    {
      titel: "Den Parameter eliminieren", min: 9,
      info: "Zuerst die x-Koordinate: Löse x′ = … nach x auf. Dann setz das in die y-Koordinate ein.",
      aufgaben: [
        ["Auf welcher Linie liegen alle Punkte C<sub>n</sub>(x + 3 | 2x)?", "§y=2x-6", "x′ = x + 3, also x = x′ − 3. Eingesetzt: y = 2(x′ − 3) = 2x′ − 6", ["x = x′ − 3. Setz das in 2x ein."]],
        ["Auf welcher Linie liegen alle Punkte C<sub>n</sub>(2x + 1 | x − 3)?", "§y=0,5x-3,5", "x′ = 2x + 1, also x = 0,5x′ − 0,5. Eingesetzt: y = 0,5x′ − 0,5 − 3 = 0,5x′ − 3,5", ["x = (x′ − 1) : 2", "Setz das in x − 3 ein."]],
        ["Auf welcher Linie liegen alle Punkte C<sub>n</sub>(x − 2 | x² − 4x + 1)?", "§y=x²-3", "x = x′ + 2. Eingesetzt: (x′ + 2)² − 4(x′ + 2) + 1 = x′² + 4x′ + 4 − 4x′ − 8 + 1 = x′² − 3", ["x = x′ + 2", "(x′ + 2)² = x′² + 4x′ + 4"]],
        ["Auf welcher Linie liegen alle Punkte C<sub>n</sub>(4 − x | 2<sup>x</sup> − 1)?", "§y=2^(4-x)-1", "x = 4 − x′, also y = 2<sup>4 − x′</sup> − 1", ["x = 4 − x′"]],
        ["Auf welcher Linie liegen alle Punkte C<sub>n</sub>(2x | log₂ x + 3)?", "§y=log2(x)+2", "x = x′ : 2, also y = log₂ (x′ : 2) + 3 = log₂ x′ − 1 + 3 = log₂ x′ + 2", ["x = x′ : 2", "log₂ (x′ : 2) = log₂ x′ − log₂ 2"]],
      ],
    },

    // ---------- 3: Ganze Graphen abbilden (leicht) ----------
    {
      titel: "Ganze Graphen abbilden", min: 9,
      info: "Welche Gleichung hat der Bildgraph?",
      aufgaben: [
        ["Die Gerade y = 2x + 1 wird mit dem Vektor <span class=\"vek\"><i>3</i><i>−2</i></span> verschoben.", "§y=2x-7", "x durch x − 3 ersetzen, dann − 2: y = 2(x − 3) + 1 − 2 = 2x − 7", ["Um 3 nach rechts heißt: x wird durch x − 3 ersetzt."]],
        ["Die Parabel y = x² wird mit dem Vektor <span class=\"vek\"><i>−1</i><i>4</i></span> verschoben.", "§y=(x+1)²+4", "Der Scheitel wandert nach (−1 | 4): y = (x + 1)² + 4", ["Wo liegt der Scheitel nach dem Verschieben?"]],
        ["Der Graph zu y = (x − 2)² + 1 wird an der x-Achse gespiegelt.", "§y=-(x-2)²-1", "Alle y-Werte wechseln das Vorzeichen: y = −((x − 2)² + 1) = −(x − 2)² − 1", ["Setz ein Minus vor den ganzen Term. Klammer nicht vergessen."]],
        ["Der Graph zu y = 2<sup>x</sup> wird an der y-Achse gespiegelt.", "§y=2^(-x)", "Alle x-Werte wechseln das Vorzeichen: y = 2<sup>−x</sup>. Das ist dasselbe wie y = 0,5<sup>x</sup>.", ["Ersetze x durch −x."]],
        ["Die Gerade y = 3x − 6 wird an der Geraden y = x gespiegelt.", ["*y = 1/3 · x + 2", "y = −3x + 6", "y = 1/3 · x − 6", "y = 1/3 · x + 6"], "x und y vertauschen: x = 3y − 6, also 3y = x + 6 und y = 1/3 · x + 2", ["Spiegeln an y = x heißt: Umkehrfunktion bilden."]],
      ],
    },

    // ---------- 4: Spiegeln an einer Ursprungsgeraden (mittel) ----------
    {
      titel: "Spiegeln an einer Ursprungsgeraden", min: 11,
      bild: "m1-5c.svg",
      alt: "Der Punkt P(2 | 6) wird an der steigenden Ursprungsgeraden a mit y = 0,5x gespiegelt. Der Bildpunkt P' liegt rechts unten.",
      info: "<b>Angabe:</b> Die Spiegelachse a hat die Gleichung y = 0,5x. Sie schließt mit der x-Achse den Winkel α ein. Aus <span class=\"vek\"><i>x</i><i>y</i></span> wird <span class=\"vek\"><i>x · cos 2α + y · sin 2α</i><i>x · sin 2α − y · cos 2α</i></span>.",
      aufgaben: [
        ["Wie groß ist der Winkel α?", "§≈26,57|°", "tan α = 0,5, also α = 26,57°", ["Die Steigung ist der Tangens des Winkels."]],
        ["Wie groß ist cos 2α? Runde auf eine Stelle nach dem Komma.", "§0,6", "cos 53,13° = 0,6. Und sin 2α = 0,8.", ["Verdopple den Winkel und nimm den Kosinus. Rechne mit allen Stellen weiter."]],
        ["Der Punkt (5 | 0) wird an a gespiegelt. Welche Koordinaten hat der Bildpunkt?", "§(3|4)", "x: 5 · 0,6 + 0 · 0,8 = 3 und y: 5 · 0,8 − 0 · 0,6 = 4, also (3 | 4)", ["cos 2α = 0,6 und sin 2α = 0,8"]],
        ["Der Punkt P(2 | 6) wird an a gespiegelt. Welche Koordinaten hat P'?", "§(6|-2)", "x: 2 · 0,6 + 6 · 0,8 = 6 und y: 2 · 0,8 − 6 · 0,6 = −2, also (6 | −2)", ["x · 0,6 + y · 0,8", "x · 0,8 − y · 0,6"]],
        ["Probe: Wo liegt der Mittelpunkt der Strecke [PP']?", "§(4|2)", "((2 + 6) : 2 | (6 − 2) : 2) = (4 | 2). Er liegt auf der Achse, denn 0,5 · 4 = 2.", ["Der Mittelpunkt muss auf der Spiegelachse liegen."]],
      ],
    },

    // ---------- 5: Zentrische Streckung (mittel) ----------
    {
      titel: "Zentrische Streckung", min: 11,
      schritte: [
        {
          bild: "m1-5d.svg",
          alt: "Zentrische Streckung mit dem Zentrum Z(1 | 1): Das kleine blaue Dreieck mit der Ecke P(3 | 2) wird auf das doppelt so große rote Dreieck mit der Ecke P' abgebildet.",
          info: "<b>Angabe:</b> Gestreckt wird mit dem Zentrum Z(1 | 1). Der Streckungsfaktor heißt k.",
          aufgaben: [
            ["P(3 | 2) wird mit k = 2 gestreckt. Welche Koordinaten hat P'?", "§(5|3)", "<span class=\"vpf\">ZP</span> = (2 | 1), mal 2: (4 | 2). Mit Z: (1 + 4 | 1 + 2) = (5 | 3)", ["Zuerst der Vektor <span class=\"vpf\">ZP</span>, dann mal k, dann zu Z addieren."]],
            ["P(3 | 2) wird mit k = −0,5 gestreckt. Welche Koordinaten hat der Bildpunkt jetzt?", "§(0|0,5)", "(2 | 1) mal −0,5 ist (−1 | −0,5). Mit Z: (1 − 1 | 1 − 0,5) = (0 | 0,5)", ["Ein negatives k dreht den Vektor um. Der Bildpunkt liegt auf der anderen Seite von Z."]],
            ["Q' = (5 | −1) ist durch Strecken mit k = 2 entstanden. Welche Koordinaten hatte Q?", "§(3|0)", "<span class=\"vpf\">ZQ′</span> = (4 | −2), geteilt durch 2: (2 | −1). Mit Z: (3 | 0)", ["Geh rückwärts: Teile den Vektor von Z nach Q' durch 2."]],
            ["Ein Dreieck mit 6 FE wird mit k = 3 gestreckt. Welchen Flächeninhalt hat das Bilddreieck?", "§54|FE", "Die Fläche wächst mit k²: 6 · 3² = 54", ["Alle Längen werden dreimal so lang. Und die Fläche?"]],
          ],
        },
        {
          info: "<b>Angabe:</b> Jetzt ist der Ursprung O(0 | 0) das Zentrum und k = 2.",
          aufgaben: [
            ["Welche Gleichung hat das Bild der Geraden y = x + 2?", "§y=x+4", "Die Steigung bleibt. Der Punkt (0 | 2) wandert nach (0 | 4): y = x + 4", ["Parallele Geraden bleiben parallel. Wohin wandert der Schnittpunkt mit der y-Achse?"]],
            ["Welche Gleichung hat das Bild der Parabel y = x²?", "§y=0,5x²", "x = x′ : 2 und y′ = 2y = 2 · (x′ : 2)² = 0,5x′²", ["Aus (x | x²) wird (2x | 2x²). Eliminiere x.", "Probe: (2 | 4) wandert nach (4 | 8)."]],
          ],
        },
      ],
    },

    // ---------- 6: Erst verschieben, dann spiegeln (mittel) ----------
    {
      titel: "Erst verschieben, dann spiegeln", min: 11,
      info: "<b>Angabe:</b> A<sub>n</sub>(x | 2<sup>x</sup> − 1) wandert auf dem Graphen zu f: y = 2<sup>x</sup> − 1. Jeder Punkt wird mit dem Vektor (3 | −2) verschoben und dann an der x-Achse gespiegelt. So entsteht P<sub>n</sub>.",
      aufgaben: [
        ["Welche Koordinaten hat der Punkt nach dem Verschieben?", ["(x − 3 | 2^x + 1)", "(x + 3 | 2^x + 1)", "(x + 3 | 2^(x − 2) − 1)", "*(x + 3 | 2^x − 3)"], "x + 3 und 2<sup>x</sup> − 1 − 2 = 2<sup>x</sup> − 3", ["Addiere den Vektor."]],
        ["Welche Koordinaten hat P<sub>n</sub> nach dem Spiegeln?", ["(−x − 3 | 2^x − 3)", "(x + 3 | −2^x − 3)", "*(x + 3 | −2^x + 3)", "(x + 3 | 2^(−x) + 3)"], "Beim Spiegeln an der x-Achse wechselt nur die y-Koordinate das Vorzeichen: −(2<sup>x</sup> − 3)", ["x bleibt gleich, y bekommt das andere Vorzeichen."]],
        ["Welche Koordinaten hat P für x = 3?", "§(6|-5)", "x + 3 = 6 und −2³ + 3 = −5, also (6 | −5)", ["Setz x = 3 ein."]],
        ["Welche Gleichung hat der Trägergraph der Punkte P<sub>n</sub>?", "§y=-2^(x-3)+3", "x = x′ − 3, also y = −2<sup>x′ − 3</sup> + 3", ["x′ = x + 3. Löse nach x auf."]],
        ["Welche Wertemenge hat dieser Trägergraph?", ["y > 3", "*y < 3", "y > −3", "y ≤ 3"], "−2<sup>x − 3</sup> ist immer negativ, also ist y immer kleiner als 3.", ["2 hoch irgendwas ist immer positiv."]],
      ],
    },

    // ---------- 7: Gleichseitige Dreiecke (mittel) ----------
    {
      titel: "Gleichseitige Dreiecke", min: 13,
      schritte: [
        {
          info: "<b>Angabe:</b> In einem gleichseitigen Dreieck ABC sind A(1 | 0) und B(5 | 2). Die Ecken laufen gegen den Uhrzeigersinn.",
          aufgaben: [
            ["Um welchen Winkel musst du [AB] drehen, damit [AC] entsteht?", "§60|°", "Im gleichseitigen Dreieck sind alle Winkel 60° groß.", ["Wie groß ist der Winkel bei A?"]],
            ["Welche Koordinaten hat C? Runde auf zwei Stellen.", "§(≈1,27|≈4,46)", "<span class=\"vpf\">AB</span> = (4 | 2) um 60° gedreht: (0,27 | 4,46). Mit A: (1,27 | 4,46)", ["Vektor (4 | 2) um 60° drehen, dann A addieren", "4 · cos 60° − 2 · sin 60° und 4 · sin 60° + 2 · cos 60°"]],
          ],
        },
        {
          bild: "m1-5e.svg",
          alt: "Gleichseitiges Dreieck ABnCn mit A im Ursprung. Bn liegt auf der waagrechten Geraden b mit y = 4, Cn auf der steilen Geraden t.",
          info: "<b>Angabe:</b> Jetzt ist A(0 | 0), und B<sub>n</sub>(x | 4) wandert auf der Geraden b mit y = 4. Die Dreiecke AB<sub>n</sub>C<sub>n</sub> sind gleichseitig.",
          aufgaben: [
            ["Welche Koordinaten hat C<sub>n</sub> in Abhängigkeit von x? Gerundet auf zwei Stellen.", ["(0,5x + 3,46 | 0,87x − 2)", "*(0,5x − 3,46 | 0,87x + 2)", "(0,87x − 2 | 0,5x + 3,46)", "(0,5x − 2 | 0,87x + 3,46)"], "x · cos 60° − 4 · sin 60° = 0,5x − 3,46 und x · sin 60° + 4 · cos 60° = 0,87x + 2", ["Dreh den Vektor (x | 4) um 60°.", "sin 60° = 0,87 (gerundet) und 4 · sin 60° = 3,46"]],
            ["Welche Gleichung hat der Trägergraph t der Punkte C<sub>n</sub>? Runde auf zwei Stellen.", ["y = 0,58x + 4", "*y = 1,73x + 8", "y = 1,73x + 4", "y = −1,73x + 8"], "x = 2x′ + 6,93. Eingesetzt: y = 0,87 · (2x′ + 6,93) + 2 = 1,73x′ + 8 (mit genauen Werten gerechnet)", ["x′ = 0,5x − 3,46, also x = 2x′ + 6,93", "Setz das in 0,87x + 2 ein."]],
            ["Welchen Winkel schließen die Geraden b und t ein?", "§60|°", "tan φ = 1,73 = √3, also 60°. Dreht man B auf b, dreht sich die ganze Gerade um 60° mit.", ["b ist waagrecht. Welcher Winkel gehört zur Steigung 1,73?"]],
          ],
        },
      ],
    },

    // ---------- 8: Quadrate an einer Geraden (schwer) ----------
    {
      titel: "Quadrate an einer Geraden", min: 14,
      bild: "m1-5b.svg",
      alt: "Quadrat A B n C n D n. A(1 | −1) ist fest, B n liegt auf der steigenden Geraden g mit y = 0,5x + 2.",
      info: "<b>Angabe:</b> A(1 | −1) ist fest, B<sub>n</sub>(x | 0,5x + 2) wandert auf g. Die Quadrate heißen AB<sub>n</sub>C<sub>n</sub>D<sub>n</sub>, gegen den Uhrzeigersinn.",
      aufgaben: [
        ["Für x = 4: Welche Koordinaten hat der Vektor <span class=\"vpf\">AB</span>?", "§(3|5)", "B(4 | 4), also (4 − 1 | 4 + 1) = (3 | 5)", ["Berechne zuerst B."]],
        ["Für x = 4: Welche Koordinaten hat die Ecke D?", "§(-4|2)", "<span class=\"vpf\">AB</span> = (3 | 5) um 90° gedreht: (−5 | 3). D = (1 − 5 | −1 + 3) = (−4 | 2)", ["<span class=\"vpf\">AD</span> entsteht aus <span class=\"vpf\">AB</span> durch eine Drehung um 90°."]],
        ["Für x = 4: Welche Koordinaten hat die Ecke C?", "§(-1|7)", "C = B + (−5 | 3) = (4 − 5 | 4 + 3) = (−1 | 7)", ["<span class=\"vpf\">BC</span> = <span class=\"vpf\">AD</span>"]],
        ["Welche Koordinaten hat D<sub>n</sub> in Abhängigkeit von x?", ["*(−0,5x − 2 | x − 2)", "(0,5x + 4 | x)", "(−0,5x − 3 | x − 1)", "(−0,5x + 4 | −x)"], "<span class=\"vpf\">AB<sub>n</sub></span> = (x − 1 | 0,5x + 3) wird zu (−0,5x − 3 | x − 1). Mit A: (−0,5x − 2 | x − 2)", ["<span class=\"vpf\">AB<sub>n</sub></span> = (x − 1 | 0,5x + 3)", "Drehen und dann A(1 | −1) addieren."]],
        ["Welche Gleichung hat der Trägergraph der Punkte D<sub>n</sub>?", "§y=-2x-6", "x′ = −0,5x − 2, also x = −2x′ − 4 und y = −2x′ − 4 − 2 = −2x′ − 6", ["x = −2x′ − 4", "Zur Probe: D(−4 | 2) muss darauf liegen."]],
        ["Für welches x ist das Quadrat am kleinsten?", "§-0,4", "[AB<sub>n</sub>] muss senkrecht auf g stehen: 2(x − 1) + (0,5x + 3) = 2,5x + 1 = 0, also x = −0,4", ["Das Quadrat ist am kleinsten, wenn die Seite am kürzesten ist.", "Skalarprodukt mit (2 | 1) gleich 0 setzen."]],
        ["Welchen Flächeninhalt hat dieses kleinste Quadrat?", "§9,8|FE", "<span class=\"vpf\">AB</span> = (−1,4 | 2,8), also A = 1,4² + 2,8² = 9,8", ["Seitenlänge zum Quadrat: Du brauchst keine Wurzel."]],
      ],
    },

    // ---------- 9: Rechtecke an einer Geraden (schwer) ----------
    {
      titel: "Rechtecke an einer Geraden", min: 15,
      bild: "m1-5f.svg",
      alt: "Rechteck AB1C1D1 mit A(1 | 1). B1 liegt auf der steigenden Geraden g, D1 auf einer gestrichelten fallenden Geraden.",
      info: "<b>Angabe:</b> A(1 | 1) ist fest, B<sub>n</sub>(x | 0,5x − 3) wandert auf g. In den Rechtecken AB<sub>n</sub>C<sub>n</sub>D<sub>n</sub> ist [AB<sub>n</sub>] doppelt so lang wie [AD<sub>n</sub>]. Die Ecken laufen gegen den Uhrzeigersinn.",
      aufgaben: [
        ["Für x = 4: Welche Koordinaten hat die Ecke D<sub>1</sub>?", "§(2|2,5)", "<span class=\"vpf\">AB</span> = (3 | −2), gedreht (2 | 3), halbiert (1 | 1,5). D₁ = (1 + 1 | 1 + 1,5) = (2 | 2,5)", ["Zuerst um 90° drehen, dann mal 0,5.", "Danach A addieren."]],
        ["Für x = 4: Welche Koordinaten hat die Ecke C<sub>1</sub>?", "§(5|0,5)", "C₁ = B₁ + (1 | 1,5) = (4 + 1 | −1 + 1,5) = (5 | 0,5)", ["<span class=\"vpf\">BC</span> = <span class=\"vpf\">AD</span>"]],
        ["Für x = 4: Welchen Flächeninhalt hat das Rechteck?", "§6,5|FE", "<span class=\"ueber\">AB</span>² = 3² + 2² = 13. A = <span class=\"ueber\">AB</span> · ½ · <span class=\"ueber\">AB</span> = 13 : 2 = 6,5", ["[AD] ist halb so lang wie [AB]. Dann brauchst du keine Wurzel."]],
        ["Welche Koordinaten hat D<sub>n</sub> in Abhängigkeit von x?", ["*(−0,25x + 3 | 0,5x + 0,5)", "(−0,25x + 2 | 0,5x − 0,5)", "(−0,5x + 5 | x)", "(0,25x − 1 | −0,5x + 1,5)"], "<span class=\"vpf\">AB<sub>n</sub></span> = (x − 1 | 0,5x − 4) wird gedreht zu (−0,5x + 4 | x − 1), halbiert (−0,25x + 2 | 0,5x − 0,5). Mit A: (−0,25x + 3 | 0,5x + 0,5)", ["<span class=\"vpf\">AB<sub>n</sub></span> = (x − 1 | 0,5x − 4)", "Drehen, halbieren, dann A addieren."]],
        ["Welche Gleichung hat der Trägergraph der Punkte D<sub>n</sub>?", "§y=-2x+6,5", "x′ = −0,25x + 3, also x = −4x′ + 12 und y = 0,5(−4x′ + 12) + 0,5 = −2x′ + 6,5", ["x = −4x′ + 12", "Zur Probe: D(2 | 2,5) muss darauf liegen."]],
        ["Welchen Flächeninhalt hat das kleinste Rechteck?", "§4,9|FE", "[AB<sub>n</sub>] senkrecht auf g: 2(x − 1) + (0,5x − 4) = 2,5x − 6 = 0, also x = 2,4. <span class=\"vpf\">AB</span> = (1,4 | −2,8) und A = ½ · (1,96 + 7,84) = 4,9", ["Wann ist [AB] am kürzesten? Skalarprodukt mit (2 | 1)", "x = 2,4. Berechne damit den Vektor von A nach B."]],
      ],
    },

    // ---------- 10: Schwerpunkt auf Wanderschaft (schwer) ----------
    {
      titel: "Schwerpunkt auf Wanderschaft", min: 14,
      bild: "m1-5g.svg",
      alt: "Dreieck ABCn mit A(0 | 0) und B(6 | 0). Cn liegt auf der steigenden Geraden c. Der Schwerpunkt Sn liegt auf der Strecke von M nach Cn.",
      info: "<b>Angabe:</b> In den Dreiecken ABC<sub>n</sub> sind A(0 | 0) und B(6 | 0) fest. C<sub>n</sub>(x | 0,5x + 3) wandert auf der Geraden c.",
      aufgaben: [
        ["Welche Koordinaten hat der Schwerpunkt für x = 3?", "§(3|1,5)", "C(3 | 4,5): x: (0 + 6 + 3) : 3 = 3 und y: 4,5 : 3 = 1,5, also (3 | 1,5)", ["Addiere die drei Koordinaten und teile durch 3."]],
        ["Für welches x ist das Dreieck gleichschenklig mit der Basis [AB]?", "§3", "C muss über der Mitte von [AB] liegen, also x = 3", ["Wo liegt die Symmetrieachse des Dreiecks?"]],
        ["Der Schwerpunkt ist S(4 | 2). Welche Koordinaten hat dann C?", "§(6|6)", "x: 3 · 4 − 0 − 6 = 6 und y: 3 · 2 − 0 − 0 = 6, also (6 | 6)", ["Rechne rückwärts: mal 3, dann die Koordinaten von A und B abziehen."]],
        ["Welche Gleichung hat der Trägergraph der Schwerpunkte S<sub>n</sub>?", "§y=0,5x", "x′ = (6 + x) : 3, also x = 3x′ − 6. y = (0,5(3x′ − 6) + 3) : 3 = 0,5x′", ["S<sub>n</sub>((6 + x) : 3 | (0,5x + 3) : 3)", "x = 3x′ − 6"]],
        ["M ist die Mitte von [AB]. Mit welchem Faktor k wird die Gerade c von M aus gestreckt, damit die Gerade der Schwerpunkte entsteht?", "§1/3", "Der Schwerpunkt liegt von M aus bei einem Drittel des Weges nach C. Es ist eine zentrische Streckung mit k = <span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span>.", ["Der Schwerpunkt teilt die Seitenhalbierende im Verhältnis 2 : 1."]],
        ["Welchen Flächeninhalt hat das Dreieck ABS, wenn das Dreieck ABC 12 FE groß ist?", "§4|FE", "Beide Dreiecke haben die Grundseite [AB]. S liegt nur ein Drittel so hoch wie C, also 12 : 3 = 4", ["Vergleiche die Höhen der beiden Dreiecke über [AB]."]],
      ],
    },
  ],
});

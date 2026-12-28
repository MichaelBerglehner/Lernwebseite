/* Prüfungstraining Mathematik I, Kachel 3: Figuren zwischen Graphen

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner darüber. */

PRUEFUNG_M1.push({
  titel: "Figuren zwischen Graphen",
  bild: "bilder/pruefung/k-m1-3.svg",
  info: "Längen, Flächen und Extremwerte in Abhängigkeit von x",
  material: "Formelsammlung, Taschenrechner, Geodreieck, Papier und Stift",
  start: "Auf zwei Graphen wandern Punkte. Dazwischen entstehen Dreiecke und Rauten, die sich mit x verändern. Du findest die kleinste Fläche und besondere Figuren.",

  wissen: {
    bild: "m1-3a.svg",
    alt: "Parabel p und Gerade g mit dem Dreieck A1B1C1, das eine senkrechte Seite hat",
    text: [
      "<b>Zwei Punkte übereinander:</b> Der Abstand ist der obere y-Wert minus der untere y-Wert. Setz um den unteren Term eine Klammer.",
      "<b>Dreieck mit senkrechter Seite:</b> A = ½ · senkrechte Seite · waagrechter Abstand der dritten Ecke",
      "<b>Raute und Drachenviereck:</b> A = ½ · e · f mit den Diagonalen e und f",
      "<b>Fläche mit Vektoren:</b> Mit <span class=\"vek\"><i>a</i><i>b</i></span> und <span class=\"vek\"><i>c</i><i>d</i></span> gilt A = ½ · (a · d − c · b).",
      "<b>Kleinster oder größter Wert:</b> Den quadratischen Term in die Scheitelform bringen. Zum Beispiel ist 0,5(x − 2)² + 7 am kleinsten für x = 2, der kleinste Wert ist 7.",
    ],
  },

  reihen: [
    // ---------- 1: Senkrechte Strecken (leicht) ----------
    {
      titel: "Senkrechte Strecken", min: 9,
      bild: "m1-3d.svg",
      alt: "Oben der Graph f, der immer steiler steigt, unten die Gerade g. Dazwischen zwei senkrechte Strecken bei x = 1 und x = 3.",
      info: "<b>Angabe:</b> P<sub>n</sub> liegt auf f: y = 2<sup>x − 1</sup> + 2, Q<sub>n</sub> senkrecht darunter auf g: y = 0,5x − 1.",
      aufgaben: [
        ["Für x = 1: Wie lang ist [P<sub>1</sub>Q<sub>1</sub>]?", "§3,5|LE", "f: 2⁰ + 2 = 3. g: 0,5 − 1 = −0,5. Länge: 3 − (−0,5) = 3,5", ["Setz x = 1 in beide Gleichungen ein.", "Oberer y-Wert minus unterer y-Wert"]],
        ["Für x = 3: Wie lang ist [P<sub>2</sub>Q<sub>2</sub>]?", "§5,5|LE", "f: 2² + 2 = 6. g: 1,5 − 1 = 0,5. Länge: 6 − 0,5 = 5,5", ["Setz x = 3 in beide Gleichungen ein."]],
        ["Für x = −1: Wie lang ist die Strecke?", "§3,75|LE", "f: 2⁻² + 2 = 2,25. g: −0,5 − 1 = −1,5. Länge: 2,25 − (−1,5) = 3,75", ["2⁻² = 1/4"]],
        ["Wie lang ist [P<sub>n</sub>Q<sub>n</sub>] in Abhängigkeit von x?", ["2^(x − 1) − 0,5x + 1", "*2^(x − 1) − 0,5x + 3", "2^(x − 1) + 0,5x + 1", "0,5x − 3 − 2^(x − 1)"], "2<sup>x − 1</sup> + 2 − (0,5x − 1) = 2<sup>x − 1</sup> − 0,5x + 3", ["Oben minus unten. Beim Auflösen der Klammer wird aus −(… − 1) ein + 1."]],
        ["Welche Gerade ist die Asymptote des Graphen zu f?", ["y = −1", "x = 1", "*y = 2", "y = 0"], "2<sup>x − 1</sup> wird für kleine x fast 0. Dann bleibt y = 2 übrig.", ["Was passiert mit 2<sup>x − 1</sup>, wenn x sehr klein wird?"]],
      ],
    },

    // ---------- 2: Dreiecke mit fester Höhe (leicht) ----------
    {
      titel: "Dreiecke mit fester Höhe", min: 10,
      bild: "m1-3e.svg",
      alt: "Parabel p über der fallenden Geraden g, dazwischen das Dreieck A1B1C1 mit einer senkrechten Seite bei x = 2 und der Ecke B1, die 4 Einheiten weiter rechts liegt",
      info: "<b>Angabe:</b> C<sub>n</sub> liegt auf p: y = 0,5x² − 2x + 6, A<sub>n</sub> senkrecht darunter auf g: y = −x + 1. B<sub>n</sub> liegt immer 4 LE rechts von der Strecke [A<sub>n</sub>C<sub>n</sub>].",
      aufgaben: [
        ["Für x = 2: Wie lang ist [A<sub>1</sub>C<sub>1</sub>]?", "§5|LE", "p: 2 − 4 + 6 = 4. g: −2 + 1 = −1. Länge: 4 − (−1) = 5", ["Setz x = 2 in beide Gleichungen ein."]],
        ["Wie lang ist [A<sub>n</sub>C<sub>n</sub>] in Abhängigkeit von x?", "§term:0,5x²-x+5", "0,5x² − 2x + 6 − (−x + 1) = 0,5x² − x + 5", ["Oben minus unten, mit Klammer um den unteren Term"]],
        ["Für welches x ist die Strecke am kürzesten?", "§1", "0,5(x² − 2x) + 5 = 0,5(x − 1)² + 4,5, also x = 1", ["Bring den Term in die Scheitelform."]],
        ["Wie groß ist die Fläche der Dreiecke in Abhängigkeit von x?", "§term:x²-2x+10", "½ · (0,5x² − x + 5) · 4 = x² − 2x + 10", ["½ · Grundseite · 4 heißt: mal 2"]],
        ["Für welche x ist die Fläche 13 FE groß? Gib beide Werte an.", "§-1;3", "x² − 2x + 10 = 13, also x² − 2x − 3 = 0 und x = −1 oder x = 3", ["Bring alles auf eine Seite und löse die quadratische Gleichung."]],
      ],
    },

    // ---------- 3: Rauten zwischen zwei Kurven (leicht) ----------
    {
      titel: "Rauten zwischen zwei Kurven", min: 10,
      bild: "m1-3b.svg",
      alt: "Oben der Graph h, unten der Graph f. Dazwischen liegt die Raute A1 B1 C1 D1. Die Ecke A1 liegt auf f, C1 liegt senkrecht darüber auf h.",
      info: "<b>Angabe:</b> A<sub>n</sub> liegt auf f: y = log₂ (x + 4) − 2, C<sub>n</sub> senkrecht darüber auf h: y = 2<sup>x − 2</sup> + 3. In den Rauten A<sub>n</sub>B<sub>n</sub>C<sub>n</sub>D<sub>n</sub> ist <span class=\"ueber\">B<sub>n</sub>D<sub>n</sub></span> = 4 LE.",
      aufgaben: [
        ["Für x = 4: Wie lang ist die senkrechte Diagonale?", "§6|LE", "C(4 | 7) und A(4 | 1), also 7 − 1 = 6", ["h: 2² + 3 und f: log₂ 8 − 2"]],
        ["Wie groß ist die Fläche dieser Raute?", "§12|FE", "½ · 6 · 4 = 12", ["A = ½ · e · f"]],
        ["Welche Koordinaten hat die rechte Ecke B₁?", "§(6|4)", "Der Mittelpunkt ist (4 | 4). Von dort geht es 2 nach rechts: (6 | 4)", ["Die Diagonalen halbieren sich. Wo ist die Mitte zwischen A₁ und C₁?"]],
        ["Wie lang ist [A<sub>n</sub>C<sub>n</sub>] in Abhängigkeit von x?", ["2^(x − 2) − log₂ (x + 4) + 1", "*2^(x − 2) − log₂ (x + 4) + 5", "2^(x − 2) + log₂ (x + 4) + 1", "log₂ (x + 4) − 2^(x − 2) − 5"], "2<sup>x − 2</sup> + 3 − (log₂ (x + 4) − 2) = 2<sup>x − 2</sup> − log₂ (x + 4) + 5", ["Oben minus unten. Achte auf das Minus vor der Klammer."]],
        ["Für x = 0: Wie groß ist der Winkel bei A?", "§≈101,81|°", "A(0 | 0) und C(0 | 3,25). Die halben Diagonalen sind 1,625 und 2 lang: tan (½α) = 2 : 1,625, also α = 101,81°", ["Die Diagonale halbiert den Winkel und steht senkrecht auf der anderen.", "tan (½α) = halbe waagrechte Diagonale : halbe senkrechte Diagonale"]],
      ],
    },

    // ---------- 4: Dreiecke unter der Parabel (mittel) ----------
    {
      titel: "Dreiecke unter der Parabel", min: 13,
      bild: "m1-3a.svg",
      alt: "Nach oben geöffnete Parabel p, darunter die steigende Gerade g. Das Dreieck A1 B1 C1 hat eine senkrechte Seite von g nach p, die Ecke B1 liegt rechts davon.",
      info: "<b>Angabe:</b> A<sub>n</sub> liegt auf g: y = 0,5x − 1. C<sub>n</sub> liegt senkrecht darüber auf p: y = 0,25x² − x + 5. Außerdem gilt immer <span class=\"vpf\">A<sub>n</sub>B<sub>n</sub></span> = <span class=\"vek\"><i>3</i><i>2</i></span>.",
      aufgaben: [
        ["Für x = 0: Wie lang ist die Strecke [A<sub>n</sub>C<sub>n</sub>]?", "§6|LE", "A(0 | −1) und C(0 | 5), also 5 − (−1) = 6", ["Setz x = 0 in beide Gleichungen ein."]],
        ["Wie lang ist [A<sub>n</sub>C<sub>n</sub>] in Abhängigkeit von x? Fasse zusammen.", "§term:0,25x²-1,5x+6", "0,25x² − x + 5 − (0,5x − 1) = 0,25x² − 1,5x + 6", ["Oben minus unten: 0,25x² − x + 5 − (0,5x − 1)", "Beim Auflösen der Klammer wird aus −(… − 1) ein + 1."]],
        ["Für x = 2: Welche Koordinaten hat die Ecke B?", "§(5|2)", "A(2 | 0) und B = (2 + 3 | 0 + 2) = (5 | 2)", ["Zuerst A ausrechnen, dann den Vektor addieren."]],
        ["Wie groß ist die Fläche der Dreiecke in Abhängigkeit von x?", "§term:0,375x²-2,25x+9", "½ · (0,25x² − 1,5x + 6) · 3 = 0,375x² − 2,25x + 9", ["Die senkrechte Seite ist die Grundseite. B<sub>n</sub> liegt immer 3 weiter rechts.", "½ · 3 = 1,5. Multipliziere jeden Teil damit."]],
        ["Für welches x ist die Fläche am kleinsten?", "§3", "0,25x² − 1,5x + 6 = 0,25(x − 3)² + 3,75, also x = 3", ["Klammere 0,25 aus: 0,25(x² − 6x) + 6", "Ergänze in der Klammer 9."]],
        ["Wie groß ist die kleinste Fläche?", "§≈5,63|FE", "½ · 3,75 · 3 = 5,625, gerundet 5,63", ["Die kleinste senkrechte Seite ist 3,75 lang."]],
        ["Für welche x sind die Dreiecke gleichschenklig mit der Basis [A<sub>n</sub>C<sub>n</sub>]? Es gibt zwei Lösungen.", "§2;4", "B<sub>n</sub> muss auf halber Höhe liegen: 2 = ½ · (0,25x² − 1,5x + 6), also 0,25(x − 3)² + 3,75 = 4. Damit (x − 3)² = 1 und x = 2 oder x = 4.", ["B<sub>n</sub> liegt immer 2 höher als A<sub>n</sub>. Bei einem gleichschenkligen Dreieck ist das genau die Hälfte der Basis.", "Die Basis muss 4 lang sein."]],
      ],
    },

    // ---------- 5: Parallelogramme (mittel) ----------
    {
      titel: "Parallelogramme", min: 13,
      bild: "m1-3f.svg",
      alt: "Oben der Graph f, unten die Gerade g. Dazwischen das Parallelogramm A1B1C1D1 mit den Ecken A1 auf g und D1 auf f.",
      info: "<b>Angabe:</b> A<sub>n</sub> liegt auf g: y = 0,5x − 3, D<sub>n</sub> senkrecht darüber auf f: y = 2<sup>x</sup> + 1. In den Parallelogrammen A<sub>n</sub>B<sub>n</sub>C<sub>n</sub>D<sub>n</sub> gilt immer <span class=\"vpf\">A<sub>n</sub>B<sub>n</sub></span> = <span class=\"vek\"><i>4</i><i>1</i></span>.",
      aufgaben: [
        ["Für x = 1: Wie lang ist [A<sub>1</sub>D<sub>1</sub>]?", "§5,5|LE", "f: 2 + 1 = 3. g: 0,5 − 3 = −2,5. Länge: 3 − (−2,5) = 5,5", ["Setz x = 1 in beide Gleichungen ein."]],
        ["Welche Koordinaten hat die Ecke C<sub>1</sub>?", "§(5|4)", "D₁(1 | 3), dazu der Vektor (4 | 1): C₁(5 | 4)", ["<span class=\"vpf\">DC</span> ist derselbe Vektor wie <span class=\"vpf\">AB</span>."]],
        ["Wie groß ist die Fläche des Parallelogramms für x = 1?", "§22|FE", "Grundseite 5,5, Höhe 4 (waagrechter Abstand): 5,5 · 4 = 22", ["Nimm die senkrechte Seite als Grundseite. Wie weit rechts liegt die Gegenseite?"]],
        ["Wie groß ist die Fläche in Abhängigkeit von x?", ["4 · 2^x + 2x − 8", "*4 · 2^x − 2x + 16", "2^x − 0,5x + 4", "4 · 2^x − 0,5x + 4"], "Länge: 2<sup>x</sup> + 1 − (0,5x − 3) = 2<sup>x</sup> − 0,5x + 4. Mal 4: 4 · 2<sup>x</sup> − 2x + 16", ["Zuerst die Länge der senkrechten Seite, dann mal 4"]],
        ["Wie groß ist der Winkel B<sub>n</sub>A<sub>n</sub>D<sub>n</sub>?", "§≈75,96|°", "[A<sub>n</sub>D<sub>n</sub>] ist senkrecht, <span class=\"vpf\">AB</span> = (4 | 1): tan = 4 : 1, also 75,96°. Er ist bei allen Parallelogrammen gleich.", ["Der Winkel liegt zwischen der senkrechten Seite und dem Vektor (4 | 1).", "tan = waagrecht : senkrecht"]],
        ["Auf welcher Kurve liegen alle Punkte C<sub>n</sub>?", "§y=2^(x-4)+2", "C<sub>n</sub>(x + 4 | 2<sup>x</sup> + 2). x′ = x + 4, also x = x′ − 4 und y = 2<sup>x′ − 4</sup> + 2", ["C<sub>n</sub> hat die Koordinaten (x + 4 | 2<sup>x</sup> + 1 + 1).", "Der Graph zu f wird um 4 nach rechts und 1 nach oben verschoben."]],
      ],
    },

    // ---------- 6: Fläche mit Vektoren (mittel) ----------
    {
      titel: "Fläche mit Vektoren", min: 11,
      bild: "m1-3g.svg",
      alt: "Dreieck mit der festen Ecke A(1 | 0) und den wandernden Ecken Bn und Cn. Cn liegt auf einer gestrichelten Parabel.",
      info: "<b>Angabe:</b> A(1 | 0) ist fest. B<sub>n</sub>(x + 2 | 1) und C<sub>n</sub>(x | 0,5x² + 1) wandern.",
      aufgaben: [
        ["Welche Koordinaten hat der Vektor <span class=\"vpf\">AB<sub>n</sub></span>?", ["(x + 3 | 1)", "(x + 1 | −1)", "*(x + 1 | 1)", "(x − 1 | 1)"], "x + 2 − 1 = x + 1 und 1 − 0 = 1", ["Spitze minus Fuß"]],
        ["Wie groß ist die Fläche der Dreiecke AB<sub>n</sub>C<sub>n</sub>? Fasse so weit wie möglich zusammen.", "§term:0,25x³+0,25x²+1", "½ · ((x + 1)(0,5x² + 1) − (x − 1) · 1) = ½ · (0,5x³ + 0,5x² + x + 1 − x + 1) = 0,25x³ + 0,25x² + 1", ["<span class=\"vpf\">AC<sub>n</sub></span> = (x − 1 | 0,5x² + 1)", "A = ½ · (a · d − c · b)"]],
        ["Wie groß ist die Fläche für x = 2?", "§4|FE", "0,25 · 8 + 0,25 · 4 + 1 = 4", ["Setz x = 2 ein."]],
        ["Welche Koordinaten hat der Mittelpunkt M<sub>n</sub> der Strecke [B<sub>n</sub>C<sub>n</sub>]?", ["(x + 1 | 0,5x² + 2)", "(2x + 2 | 0,5x² + 2)", "(x + 2 | 0,25x² + 1)", "*(x + 1 | 0,25x² + 1)"], "x: (x + 2 + x) : 2 = x + 1. y: (1 + 0,5x² + 1) : 2 = 0,25x² + 1", ["Addiere die Koordinaten und teile durch 2."]],
        ["Auf welcher Kurve liegen alle Mittelpunkte M<sub>n</sub>?", "§y=0,25(x-1)²+1", "x′ = x + 1, also x = x′ − 1. Eingesetzt: y = 0,25(x′ − 1)² + 1", ["Löse x′ = x + 1 nach x auf und setz das in die y-Koordinate ein."]],
      ],
    },

    // ---------- 7: Drachenvierecke (mittel) ----------
    {
      titel: "Drachenvierecke", min: 13,
      bild: "m1-3h.svg",
      alt: "Parabel p über der Geraden g. Dazwischen das Drachenviereck A1B1C1D1 für x = 0: C1 liegt auf p, A1 auf g, B1 und D1 liegen 2 Einheiten rechts und links.",
      info: "<b>Angabe:</b> C<sub>n</sub> liegt auf p: y = 0,25x² + 2, A<sub>n</sub> senkrecht darunter auf g: y = x − 3. [A<sub>n</sub>C<sub>n</sub>] ist die Symmetrieachse der Drachenvierecke A<sub>n</sub>B<sub>n</sub>C<sub>n</sub>D<sub>n</sub>. Der Schnittpunkt M<sub>n</sub> der Diagonalen liegt 2 LE unter C<sub>n</sub>, und <span class=\"ueber\">B<sub>n</sub>D<sub>n</sub></span> = 4 LE.",
      aufgaben: [
        ["Wie lang ist [A<sub>n</sub>C<sub>n</sub>] in Abhängigkeit von x?", "§term:0,25x²-x+5", "0,25x² + 2 − (x − 3) = 0,25x² − x + 5", ["Oben minus unten, mit Klammer um den unteren Term"]],
        ["Wie lang ist [A<sub>n</sub>C<sub>n</sub>] mindestens?", "§4|LE", "0,25(x − 2)² + 4: Der kleinste Wert ist 4, für x = 2.", ["Bring den Term in die Scheitelform."]],
        ["Wie groß ist die Fläche der Drachenvierecke in Abhängigkeit von x?", "§term:0,5x²-2x+10", "½ · (0,25x² − x + 5) · 4 = 0,5x² − 2x + 10", ["A = ½ · e · f"]],
        ["Für welche x ist die Fläche 10 FE groß? Gib beide Werte an.", "§0;4", "0,5x² − 2x = 0, also 0,5x(x − 4) = 0. Damit x = 0 oder x = 4", ["Setz den Term gleich 10 und klammere x aus."]],
        ["Wie groß ist der Winkel bei C<sub>n</sub>?", "§90|°", "Von M<sub>n</sub> sind es 2 LE bis C<sub>n</sub> und 2 LE bis B<sub>n</sub>: halber Winkel 45°, ganzer Winkel 90°. Er ist immer gleich.", ["Schau auf das rechtwinklige Dreieck M<sub>n</sub>B<sub>n</sub>C<sub>n</sub>. Beide Katheten sind bekannt."]],
        ["Für welches x ist das Drachenviereck ein Quadrat?", "§2", "Dann muss M<sub>n</sub> die Strecke [A<sub>n</sub>C<sub>n</sub>] halbieren, sie ist also 4 LE lang. Das ist nur für x = 2 so.", ["Beim Quadrat sind beide Diagonalen gleich lang und halbieren sich."]],
      ],
    },

    // ---------- 8: Unter der Hyperbel (schwer) ----------
    {
      titel: "Unter der Hyperbel", min: 13,
      bild: "m1-3c.svg",
      alt: "Oben der Graph r, eine Hyperbel mit zwei gestrichelten Asymptoten. Unten die fallende Gerade t. Die Strecke P1 Q1 verläuft senkrecht dazwischen.",
      info: "<b>Angabe:</b> P<sub>n</sub> liegt auf r: y = <span class=\"br\" role=\"img\" aria-label=\"6 durch x + 1\"><i>6</i><i>x + 1</i></span> + 1 (für x > −1). Q<sub>n</sub> liegt senkrecht darunter auf t: y = −0,5x − 2.",
      aufgaben: [
        ["Welche Asymptoten hat der Graph zu r?", ["x = 1 und y = −1", "x = 1 und y = 1", "x = −1 und y = 6", "*x = −1 und y = 1"], "Der Nenner wird bei x = −1 null. Für große x bleibt y = 1.", ["Für welches x wird der Nenner 0?"]],
        ["Für x = 2: Wie lang ist [P<sub>n</sub>Q<sub>n</sub>]?", "§6|LE", "P(2 | 3) und Q(2 | −3), also 6", ["Setz x = 2 in beide Gleichungen ein."]],
        ["Für x = 5: Wie lang ist die Strecke dann?", "§6,5|LE", "P(5 | 2) und Q(5 | −4,5), also 6,5", ["6 : 6 + 1 und −2,5 − 2"]],
        ["Wie lang ist [P<sub>n</sub>Q<sub>n</sub>] in Abhängigkeit von x?", ["6 : (x + 1) − 0,5x − 1", "*6 : (x + 1) + 0,5x + 3", "6 : (x + 1) + 0,5x − 1", "6 : (x + 1) − 0,5x + 3"], "6 : (x + 1) + 1 − (−0,5x − 2) = 6 : (x + 1) + 0,5x + 3", ["Oben minus unten, mit Klammer um den unteren Term"]],
        ["Für zwei Werte von x ist [P<sub>n</sub>Q<sub>n</sub>] genau 6 LE lang. Welche?", "§2;3", "6 : (x + 1) + 0,5x + 3 = 6. Mit (x + 1) malnehmen: 6 + 0,5x(x + 1) = 3(x + 1), also x² − 5x + 6 = 0 und x = 2 oder x = 3.", ["Bring die 3 auf die andere Seite und multipliziere mit (x + 1).", "x² − 5x + 6 = 0"]],
        ["R<sub>n</sub> liegt immer 4 LE rechts von der Strecke [P<sub>n</sub>Q<sub>n</sub>]. Wie groß ist die Fläche des Dreiecks P<sub>n</sub>Q<sub>n</sub>R<sub>n</sub> für x = 5?", "§13|FE", "½ · 6,5 · 4 = 13", ["Die Strecke ist die Grundseite, 4 ist die Höhe."]],
      ],
    },

    // ---------- 9: Zwei Logarithmen (schwer) ----------
    {
      titel: "Zwei Logarithmen", min: 13,
      bild: "m1-3i.svg",
      alt: "Der steigende Graph f und der fallende Graph g mit derselben Asymptote x = −2. Dazwischen das Dreieck P1Q1R1 für x = 2.",
      info: "<b>Angabe:</b> P<sub>n</sub> liegt auf f: y = log₂ (x + 2) + 3, Q<sub>n</sub> senkrecht darunter auf g: y = −log₂ (x + 2) − 1. R<sub>n</sub> liegt 3 LE rechts von [P<sub>n</sub>Q<sub>n</sub>] auf halber Höhe.",
      aufgaben: [
        ["Für x = 2: Wie lang ist [P<sub>1</sub>Q<sub>1</sub>]?", "§8|LE", "f: log₂ 4 + 3 = 5. g: −log₂ 4 − 1 = −3. Länge: 5 − (−3) = 8", ["log₂ 4 = 2"]],
        ["Wie lang ist [P<sub>n</sub>Q<sub>n</sub>] in Abhängigkeit von x?", ["2 · log₂ (x + 2) + 2", "*2 · log₂ (x + 2) + 4", "4", "log₂ (2x + 4) + 4"], "log₂ (x + 2) + 3 − (−log₂ (x + 2) − 1) = 2 · log₂ (x + 2) + 4", ["Oben minus unten. Minus mal minus wird plus."]],
        ["Für welches x ist die Strecke 10 LE lang?", "§6", "2 · log₂ (x + 2) = 6, also log₂ (x + 2) = 3 und x + 2 = 8. Damit x = 6", ["Zuerst − 4, dann durch 2."]],
        ["Für welches x fallen P und Q zusammen?", "§-1,75", "2 · log₂ (x + 2) = −4, also log₂ (x + 2) = −2 und x + 2 = ¼. Damit x = −1,75", ["Dann ist die Strecke 0 lang.", "log₂ (x + 2) = −2 heißt x + 2 = 2⁻²"]],
        ["Welchen Flächeninhalt hat das Dreieck P<sub>1</sub>Q<sub>1</sub>R<sub>1</sub> für x = 2?", "§12|FE", "½ · 8 · 3 = 12", ["½ · Grundseite · Höhe. Die Höhe ist 3."]],
        ["Für welches x hat das Dreieck bei R<sub>n</sub> einen rechten Winkel?", "§0", "Dann ist die halbe Grundseite so lang wie die Höhe, also 3. Die Grundseite ist 6: 2 · log₂ (x + 2) + 4 = 6, also log₂ (x + 2) = 1 und x = 0", ["R<sub>n</sub> liegt auf halber Höhe, das Dreieck ist gleichschenklig. Wie lang ist die Grundseite, wenn der Winkel an der Spitze 90° ist?", "Die Grundseite muss 6 LE lang sein."]],
      ],
    },

    // ---------- 10: Ein freies Dreieck (schwer) ----------
    {
      titel: "Ein freies Dreieck", min: 15,
      bild: "m1-3j.svg",
      alt: "Dreieck AB1C1 mit A(−2 | 1). B1 liegt auf der steigenden Geraden g, C1 auf der fallenden Geraden h.",
      info: "<b>Angabe:</b> A(−2 | 1) ist fest. B<sub>n</sub>(x | 0,5x − 2) und C<sub>n</sub>(x + 1 | −0,5x + 5) wandern. Keine Seite ist senkrecht.",
      aufgaben: [
        ["Welche Koordinaten hat der Vektor <span class=\"vpf\">AB<sub>n</sub></span>?", ["(x − 2 | 0,5x − 1)", "(x + 2 | 0,5x − 1)", "*(x + 2 | 0,5x − 3)", "(x − 2 | 0,5x − 3)"], "x − (−2) = x + 2 und 0,5x − 2 − 1 = 0,5x − 3", ["Spitze minus Fuß. A hat die x-Koordinate −2."]],
        ["<span class=\"vpf\">AC<sub>n</sub></span> ist (x + 3 | −0,5x + 4). Wie groß ist die Fläche der Dreiecke in Abhängigkeit von x?", "§term:-0,5x²+2,25x+8,5", "½ · ((x + 2)(−0,5x + 4) − (x + 3)(0,5x − 3)) = ½ · (−x² + 4,5x + 17) = −0,5x² + 2,25x + 8,5", ["A = ½ · (a · d − c · b)", "(x + 2)(−0,5x + 4) = −0,5x² + 3x + 8 und (x + 3)(0,5x − 3) = 0,5x² − 1,5x − 9"]],
        ["Wie groß ist die Fläche für x = 2?", "§11|FE", "−2 + 4,5 + 8,5 = 11", ["Setz x = 2 ein."]],
        ["Wie groß ist die Fläche höchstens?", "§≈11,03|FE", "Scheitel bei x = −2,25 : (−1) = 2,25. A = −0,5 · 2,25² + 2,25 · 2,25 + 8,5 = 11,03125, gerundet 11,03", ["Wo liegt der Scheitel? x = −b : (2a)"]],
        ["Auf welcher Geraden liegen alle Punkte C<sub>n</sub>?", "§y=-0,5x+5,5", "x′ = x + 1, also x = x′ − 1. y = −0,5(x′ − 1) + 5 = −0,5x′ + 5,5", ["Löse x′ = x + 1 nach x auf und setz das ein."]],
        ["Für x = 2: Welche Koordinaten hat der Schwerpunkt des Dreiecks?", ["(1 | 2)", "(1,5 | 2)", "*(1 | 4/3)", "(4/3 | 1)"], "B(2 | −1) und C(3 | 4). x: (−2 + 2 + 3) : 3 = 1 und y: (1 − 1 + 4) : 3 = 4/3", ["Addiere die Koordinaten der drei Ecken und teile durch 3."]],
      ],
    },
  ],
});

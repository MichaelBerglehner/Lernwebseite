/* Prüfungstraining Mathematik I, Kachel 1: Teil A: ohne Taschenrechner

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner darüber. */

PRUEFUNG_M1.push({
  titel: "Teil A: ohne Taschenrechner",
  bild: "bilder/pruefung/k-m1-1.svg",
  info: "Dreiecke, genaue Werte, Zufall, Winkel",
  material: "Formelsammlung, Papier und Stift. Kein Taschenrechner!",
  start: "In Teil A geht es um schnelles, sicheres Rechnen: Flächen, besondere Winkel, Logarithmen und Wahrscheinlichkeiten. Alles ohne Taschenrechner.",

  wissen: {
    bild: "m1-1a.svg",
    alt: "Links ein halbes gleichseitiges Dreieck mit den Seiten 1, Wurzel 3 und 2 und den Winkeln 60° und 30°. Rechts ein halbes Quadrat mit den Seiten 1, 1 und Wurzel 2 und zwei Winkeln von 45°.",
    text: [
      "Aus diesen Dreiecken liest du ab: <b>sin 30° = ½</b>, <b>cos 30° = ½√3</b>, <b>sin 45° = ½√2</b>, <b>tan 45° = 1</b>, <b>tan 60° = √3</b>",
      "<b>sin (180° − φ) = sin φ</b> und <b>cos (180° − φ) = −cos φ</b>",
      "<b>Fläche aus zwei Vektoren:</b> Ist <span class=\"vpf\">AB</span> = <span class=\"vek\"><i>a</i><i>b</i></span> und <span class=\"vpf\">AC</span> = <span class=\"vek\"><i>c</i><i>d</i></span>, dann gilt A = ½ · (a · d − c · b).",
      "<b>Logarithmus:</b> log₂ 8 = 3, weil 2³ = 8 ist.",
    ],
  },

  reihen: [
    // ---------- 1: Dreieck mit Vektoren (leicht) ----------
    {
      titel: "Dreieck mit Vektoren", min: 9,
      bild: "m1-1b.svg",
      alt: "Dreieck ABC im Koordinatensystem mit A(−2 | −1), B(4 | 1) und C(1 | 6)",
      info: "Lies die Punkte ab und rechne. Ein Vektor ist immer Spitze minus Fuß.",
      aufgaben: [
        ["Welche Koordinaten hat der Vektor <span class=\"vpf\">AB</span>?", "§(6|2)", "4 − (−2) = 6 und 1 − (−1) = 2, also (6 | 2)", ["Spitze minus Fuß: Koordinaten von B minus Koordinaten von A"]],
        ["Welche Koordinaten hat der Vektor <span class=\"vpf\">AC</span>?", "§(3|7)", "1 − (−2) = 3 und 6 − (−1) = 7, also (3 | 7)", ["C minus A"]],
        ["Wie groß ist der Flächeninhalt des Dreiecks ABC?", "§18|FE", "A = ½ · (6 · 7 − 3 · 2) = ½ · 36 = 18", ["½ · (a · d − c · b) mit den Vektoren (6 | 2) und (3 | 7)"]],
        ["Welche Koordinaten hat der Schwerpunkt S?", "§(1|2)", "x: (−2 + 4 + 1) : 3 = 1 und y: (−1 + 1 + 6) : 3 = 2, also S(1 | 2)", ["Addiere die drei x-Koordinaten und teile durch 3. Bei y genauso."]],
        ["M ist der Mittelpunkt von [AB]. In welchem Verhältnis teilt S die Strecke [CM]?", ["1 : 1", "*2 : 1", "3 : 1", "3 : 2"], "Der Schwerpunkt teilt jede Seitenhalbierende von der Ecke aus im Verhältnis 2 : 1.", ["Der Schwerpunkt liegt näher an der Seite als an der Ecke."]],
        ["Berechne das Skalarprodukt von <span class=\"vpf\">AB</span> und <span class=\"vpf\">AC</span>.", "§32", "6 · 3 + 2 · 7 = 32. Das ist nicht 0, also ist bei A kein rechter Winkel.", ["x mal x plus y mal y"]],
      ],
    },

    // ---------- 2: Genaue Werte (leicht) ----------
    {
      titel: "Genaue Werte", min: 9,
      info: "Denk an das halbe gleichseitige Dreieck und an das halbe Quadrat. Du findest beide unter „Das hilft dir“.",
      aufgaben: [
        ["Ein rechtwinkliges Dreieck hat eine 10 cm lange Hypotenuse und einen Winkel von 30°. Wie lang ist die Seite gegenüber von diesem Winkel?", "§5|cm", "10 cm · sin 30° = 10 cm · ½ = 5 cm", ["Gegenkathete = Hypotenuse · sin 30°"]],
        ["Wie hoch ist ein gleichseitiges Dreieck mit 6 cm Seitenlänge?", ["6√3 cm", "3√2 cm", "3 cm", "*3√3 cm"], "h = 6 cm · sin 60° = 6 cm · ½√3 = 3√3 cm", ["Die Höhe teilt das Dreieck in zwei Hälften mit den Winkeln 30° und 60°."]],
        ["Zwei Seiten eines Dreiecks sind 10 cm und 8 cm lang. Dazwischen liegt ein Winkel von 150°. Wie groß ist der Flächeninhalt?", "§20|cm²", "A = ½ · 10 · 8 · sin 150° = 40 · ½ = 20 cm²", ["A = ½ · b · c · sin α", "sin 150° = sin 30°"]],
        ["Für welche Winkel φ zwischen 0° und 180° gilt sin φ = ½? Gib beide an.", "§30;150|°", "sin 30° = ½ und sin (180° − 30°) = sin 150° = ½", ["Einen Winkel kennst du. Der andere ist 180° minus dieser Winkel."]],
        ["Für welchen Winkel φ zwischen 0° und 180° gilt cos φ = −½?", "§120|°", "cos 60° = ½, also cos (180° − 60°) = cos 120° = −½", ["Für welchen Winkel ist der Kosinus +½?"]],
        ["Berechne log₃ 81.", "§4", "3⁴ = 81, also log₃ 81 = 4", ["Drei hoch wie viel ist 81?"]],
        ["Löse die Gleichung 2<sup>x − 1</sup> = 32.", "§6", "32 = 2⁵, also x − 1 = 5 und x = 6", ["Schreib 32 als Potenz von 2."]],
      ],
    },

    // ---------- 3: Schloss und Glücksrad (leicht) ----------
    {
      titel: "Schloss und Glücksrad", min: 8,
      schritte: [
        {
          info: "<b>Angabe:</b> Ein Zahlenschloss hat vier Ringe mit den Ziffern 0 bis 9.",
          aufgaben: [
            ["Wie viele Einstellungen hat das Zahlenschloss?", "§10000", "10 · 10 · 10 · 10 = 10 000", ["Für jeden Ring gibt es 10 Möglichkeiten."]],
            ["Wie viele Einstellungen haben vier verschiedene Ziffern?", "§5040", "10 · 9 · 8 · 7 = 5040", ["Für den zweiten Ring bleiben nur noch 9 Ziffern übrig."]],
          ],
        },
        {
          bild: "m1-1c.svg",
          alt: "Baumdiagramm: Zweimal drehen, jedes Mal rot mit der Wahrscheinlichkeit ein Viertel und blau mit drei Vierteln",
          info: "<b>Angabe:</b> Ein Glücksrad zeigt mit der Wahrscheinlichkeit ¼ rot (r), sonst blau (b). Es wird zweimal gedreht.",
          aufgaben: [
            ["Wie wahrscheinlich ist zweimal rot?", "§1/16", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span> · <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 16\"><i>1</i><i>16</i></span>", ["Entlang eines Pfades wird malgenommen."]],
            ["Wie wahrscheinlich ist genau einmal rot?", "§3/8", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span> · <span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span> + <span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span> · <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span> = <span class=\"br\" role=\"img\" aria-label=\"6 durch 16\"><i>6</i><i>16</i></span> = <span class=\"br\" role=\"img\" aria-label=\"3 durch 8\"><i>3</i><i>8</i></span>", ["Es gibt zwei Pfade: rot blau und blau rot."]],
            ["Wie wahrscheinlich ist mindestens einmal rot?", "§7/16", "1 − <span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span> · <span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span> = 1 − <span class=\"br\" role=\"img\" aria-label=\"9 durch 16\"><i>9</i><i>16</i></span> = <span class=\"br\" role=\"img\" aria-label=\"7 durch 16\"><i>7</i><i>16</i></span>", ["Das Gegenteil ist: zweimal blau."]],
          ],
        },
      ],
    },

    // ---------- 4: Potenzen und Logarithmen (mittel) ----------
    {
      titel: "Potenzen und Logarithmen", min: 9,
      info: "Alles im Kopf. Schreib die Zahlen als Potenzen von 2, 3 oder 5.",
      aufgaben: [
        ["Berechne 8<sup>⅔</sup>.", "§4", "Zuerst die dritte Wurzel aus 8, das ist 2. Dann hoch 2: 2² = 4", ["Der Nenner 3 heißt: dritte Wurzel. Der Zähler 2 heißt: hoch 2."]],
        ["Berechne 16<sup>−½</sup>.", "§1/4", "16<sup>½</sup> = 4. Das Minus im Exponenten heißt Kehrbruch: <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span>", ["Hoch ½ heißt Wurzel. Ein Minus im Exponenten heißt Kehrbruch."]],
        ["Berechne log₂ 48 − log₂ 3.", "§4", "log₂ (48 : 3) = log₂ 16 = 4", ["Beim Abziehen werden die Zahlen im Logarithmus geteilt."]],
        ["Berechne log₅ 0,04.", "§-2", "0,04 = <span class=\"br\" role=\"img\" aria-label=\"1 durch 25\"><i>1</i><i>25</i></span> = 5⁻², also −2", ["0,04 = 4/100. Kürze und schreib den Bruch als Potenz von 5."]],
        ["Löse die Gleichung 9<sup>x</sup> = 27.", "§1,5", "3<sup>2x</sup> = 3³, also 2x = 3 und x = 1,5", ["9 und 27 sind beide Potenzen von 3."]],
        ["Vereinfache (a³)² : a⁻². Welcher Exponent steht dann bei a?", "§8", "a⁶ : a⁻² = a<sup>6 + 2</sup> = a⁸, der Exponent ist 8", ["Potenz hoch Potenz: Exponenten malnehmen. Geteilt: Exponenten abziehen.", "6 − (−2) = ?"]],
      ],
    },

    // ---------- 5: Die Raute (mittel) ----------
    {
      titel: "Die Raute", min: 9,
      bild: "m1-1f.svg",
      alt: "Raute ABCD im Koordinatensystem mit A(−2 | −2), B(4 | 0), C(6 | 6) und D(0 | 4), dazu die Diagonalen mit dem Schnittpunkt M",
      info: "<b>Angabe:</b> A(−2 | −2), B(4 | 0), C(6 | 6) und D(0 | 4) sind die Ecken eines Vierecks.",
      aufgaben: [
        ["<span class=\"vpf\">AB</span> ist (6 | 2). Welche Koordinaten hat der Vektor <span class=\"vpf\">DC</span>?", "§(6|2)", "6 − 0 = 6 und 6 − 4 = 2, also auch (6 | 2). Das Viereck ist mindestens ein Parallelogramm.", ["C minus D"]],
        ["Welche Koordinaten hat der Schnittpunkt M der Diagonalen?", "§(2|2)", "Mitte von [AC]: ((−2 + 6) : 2 | (−2 + 6) : 2) = (2 | 2)", ["Im Parallelogramm halbieren sich die Diagonalen."]],
        ["Berechne das Skalarprodukt von <span class=\"vpf\">AC</span> = (8 | 8) und <span class=\"vpf\">BD</span> = (−4 | 4).", "§0", "8 · (−4) + 8 · 4 = 0", ["x mal x plus y mal y"]],
        ["Welches Viereck ist ABCD?", ["ein Rechteck", "*eine Raute", "ein Quadrat", "ein Drachenviereck, aber keine Raute"], "Die Diagonalen halbieren sich und stehen senkrecht aufeinander, sind aber verschieden lang. Also ist es eine Raute und kein Quadrat.", ["Das Skalarprodukt ist 0. Was heißt das für die Diagonalen?"]],
        ["Wie groß ist der Flächeninhalt?", "§32|FE", "e = 8√2 und f = 4√2. A = ½ · 8√2 · 4√2 = ½ · 32 · 2 = 32", ["A = ½ · e · f. Die Diagonalen sind 8√2 und 4√2 lang.", "√2 · √2 = 2"]],
        ["Wie lang ist eine Seite?", ["√8 LE", "*2√10 LE", "8 LE", "4√10 LE"], "√(6² + 2²) = √40 = √(4 · 10) = 2√10", ["Wie lang ist der Vektor <span class=\"vpf\">AB</span>?"]],
      ],
    },

    // ---------- 6: Ein Winkel, der sich ändert (mittel) ----------
    {
      titel: "Ein Winkel, der sich ändert", min: 9,
      bild: "m1-1d.svg",
      alt: "Dreieck mit den Ecken A, C und B n. AC ist 8 cm lang, der Winkel bei C misst 30°, der Winkel bei A heißt α.",
      info: "<b>Angabe:</b> In den Dreiecken AB<sub>n</sub>C ist <span class=\"ueber\">AC</span> = 8 cm. Der Winkel bei C misst 30°, der Winkel bei A heißt α.",
      aufgaben: [
        ["Wie groß ist der Winkel bei B<sub>n</sub>?", ["180° − α", "30° + α", "60° − α", "*150° − α"], "Winkelsumme: 180° − 30° − α = 150° − α", ["Alle drei Winkel ergeben zusammen 180°."]],
        ["sin (150° − α) ist dasselbe wie …", ["cos (30° + α)", "−sin (30° + α)", "*sin (30° + α)", "sin (60° + α)"], "sin (180° − x) = sin x mit x = 30° + α", ["180° − (150° − α) = ?"]],
        ["Wie lang ist [B<sub>n</sub>C] in Abhängigkeit von α?", ["8 · sin 30° : sin α", "*8 · sin α : sin (30° + α)", "8 · sin (30° + α) : sin α", "8 · sin α : sin 30°"], "Sinussatz: <span class=\"ueber\">B<sub>n</sub>C</span> : sin α = 8 cm : sin (150° − α)", ["[B<sub>n</sub>C] liegt gegenüber von α. Welche Seite liegt gegenüber von B<sub>n</sub>?"]],
        ["Wie lang ist [AB<sub>n</sub>] in Abhängigkeit von α?", ["8 : sin (30° + α)", "4 · sin (30° + α)", "*4 : sin (30° + α)", "4 : sin α"], "8 · sin 30° : sin (30° + α) = 8 · ½ : sin (30° + α) = 4 : sin (30° + α)", ["[AB<sub>n</sub>] liegt gegenüber von 30° und sin 30° = ½."]],
        ["Für welchen Winkel α ist [AB<sub>n</sub>] am kürzesten?", "§60|°", "4 : sin (30° + α) ist am kleinsten, wenn sin (30° + α) = 1 ist, also bei 30° + α = 90° und α = 60°. Dann ist <span class=\"ueber\">AB<sub>n</sub></span> = 4 cm.", ["Der Bruch wird klein, wenn der Nenner groß ist. Wie groß kann ein Sinus höchstens werden?"]],
      ],
    },

    // ---------- 7: Drehkörper mit Winkel α (mittel) ----------
    {
      titel: "Drehkörper mit Winkel α", min: 8,
      bild: "m1-1e.svg",
      alt: "Achsenschnitt: ein Rechteck, 4 cm hoch, darauf ein gleichschenkliges Dreieck. Der Radius ist 3 cm, der Winkel zwischen Mantellinie und Kreisfläche heißt α.",
      info: "<b>Angabe:</b> Auf einem Zylinder sitzt ein Kegel. Beide haben den Radius 3 cm, der Zylinder ist 4 cm hoch. Der Winkel zwischen Mantellinie und Kreisfläche heißt α.",
      aufgaben: [
        ["Welches Volumen hat der Zylinder?", ["12π cm³", "24π cm³", "36 cm³", "*36π cm³"], "V = r² · π · h = 9 · π · 4 = 36π cm³", ["V = r² · π · h"]],
        ["Wie hoch ist der Kegel in Abhängigkeit von α?", ["3 · sin α cm", "*3 · tan α cm", "6 · tan α cm", "3 : tan α cm"], "tan α = h : 3 cm, also h = 3 · tan α cm", ["Such das rechtwinklige Dreieck mit der Kathete 3 cm."]],
        ["Welches Volumen hat der ganze Körper?", ["36π · tan α cm³", "9π · (4 + 3 · tan α) cm³", "*9π · (4 + tan α) cm³", "3π · (12 + tan α) cm³"], "36π + ⅓ · 9π · 3 · tan α = 36π + 9π · tan α = 9π · (4 + tan α)", ["Kegel: ⅓ · r² · π · h. Zähl beide Volumen zusammen und klammere 9π aus."]],
        ["Für α = 45° ist das Volumen ein Vielfaches von π. Welche Zahl steht vor π?", "§45", "9π · (4 + tan 45°) = 9π · 5 = 45π", ["tan 45° = 1"]],
        ["Für welchen Winkel α ist das Volumen 9π · (4 + √3) cm³?", "§60|°", "tan α = √3, also α = 60°", ["Vergleiche mit 9π · (4 + tan α)."]],
      ],
    },

    // ---------- 8: Kegel aus dem Zylinder (schwer) ----------
    {
      titel: "Kegel aus dem Zylinder", min: 10,
      bild: "m1-1g.svg",
      alt: "Achsenschnitt: ein Zylinder, 6 cm Radius und 6 cm hoch. Von oben ist ein Kegel herausgebohrt, der mit seiner Spitze den Boden berührt.",
      info: "<b>Angabe:</b> Ein Zylinder ist 6 cm hoch und hat 6 cm Radius. Von oben wird ein Kegel mit demselben Radius herausgebohrt, bis die Spitze den Boden erreicht.",
      aufgaben: [
        ["Das Volumen des Zylinders ist ein Vielfaches von π. Welche Zahl steht vor π?", "§216", "V = 6² · π · 6 = 216π cm³", ["V = r² · π · h"]],
        ["Welche Zahl steht beim herausgebohrten Kegel vor π?", "§72", "V = ⅓ · 216π = 72π cm³", ["Der Kegel hat dieselbe Grundfläche und dieselbe Höhe wie der Zylinder."]],
        ["Es bleiben 144π cm³ übrig. Welcher Körper hat dasselbe Volumen?", ["eine Kugel mit r = 6 cm", "*eine Halbkugel mit r = 6 cm", "ein Kegel mit r = 6 cm und h = 6 cm", "eine Halbkugel mit r = 3 cm"], "Halbkugel: ⅔ · 6³ · π = 144π cm³. Das hat schon Archimedes entdeckt.", ["Halbkugel: V = ⅔ · r³ · π"]],
        ["Wie lang ist die Mantellinie s des Kegels?", ["12 cm", "6√3 cm", "3√2 cm", "*6√2 cm"], "s² = 6² + 6² = 72, also s = √(36 · 2) = 6√2 cm", ["Radius und Höhe sind beide 6 cm lang. Das ist ein halbes Quadrat."]],
        ["Welche Oberfläche hat der Restkörper?", ["36π · (2 + √2) cm²", "*36π · (3 + √2) cm²", "108π cm²", "36√2 · π cm²"], "Boden 36π, Zylindermantel 72π, Kegelmantel 6 · π · 6√2 = 36√2 · π. Zusammen 36π · (3 + √2) cm²", ["Boden, Zylindermantel und innen der Kegelmantel", "2 · 6 · π · 6 = 72π und 6 · π · 6√2"]],
      ],
    },

    // ---------- 9: Wie viele blaue Kugeln? (schwer) ----------
    {
      titel: "Wie viele blaue Kugeln?", min: 11,
      bild: "m1-1h.svg",
      alt: "Leeres Baumdiagramm für zweimal Ziehen, r für rot und b für blau",
      info: "<b>Angabe:</b> In einer Urne liegen 4 rote (r) und n blaue (b) Kugeln. Zwei Kugeln werden ohne Zurücklegen gezogen.",
      aufgaben: [
        ["Wie wahrscheinlich ist es, dass die erste Kugel rot ist?", ["4 : n", "*4 : (n + 4)", "n : (n + 4)", "4 : (n + 3)"], "Es sind n + 4 Kugeln, 4 davon sind rot.", ["Wie viele Kugeln liegen insgesamt in der Urne?"]],
        ["Wie wahrscheinlich sind zwei rote Kugeln?", ["16 : (n + 4)²", "12 : (n + 4)", "7 : (2n + 7)", "*12 : ((n + 4)(n + 3))"], "4 : (n + 4) · 3 : (n + 3) = 12 : ((n + 4)(n + 3))", ["Beim zweiten Zug fehlt eine rote Kugel. Wie viele sind noch da?"]],
        ["Zwei rote Kugeln kommen mit der Wahrscheinlichkeit <span class=\"br\" role=\"img\" aria-label=\"2 durch 15\"><i>2</i><i>15</i></span>. Wie groß muss (n + 4)(n + 3) dann sein?", "§90", "12 : 90 = <span class=\"br\" role=\"img\" aria-label=\"2 durch 15\"><i>2</i><i>15</i></span>, also muss (n + 4)(n + 3) = 90 sein.", ["Erweitere <span class=\"br\" role=\"img\" aria-label=\"2 durch 15\"><i>2</i><i>15</i></span> so, dass im Zähler 12 steht."]],
        ["Wie viele blaue Kugeln sind in der Urne?", "§6", "(n + 4)(n + 3) = 90 = 10 · 9, also n = 6. Die zweite Lösung n = −13 passt nicht.", ["Welche zwei Zahlen, die nebeneinander liegen, ergeben mal genommen 90?"]],
        ["Wie wahrscheinlich sind jetzt zwei verschiedene Farben?", "§8/15", "<span class=\"br\" role=\"img\" aria-label=\"4 durch 10\"><i>4</i><i>10</i></span> · <span class=\"br\" role=\"img\" aria-label=\"6 durch 9\"><i>6</i><i>9</i></span> + <span class=\"br\" role=\"img\" aria-label=\"6 durch 10\"><i>6</i><i>10</i></span> · <span class=\"br\" role=\"img\" aria-label=\"4 durch 9\"><i>4</i><i>9</i></span> = <span class=\"br\" role=\"img\" aria-label=\"48 durch 90\"><i>48</i><i>90</i></span> = <span class=\"br\" role=\"img\" aria-label=\"8 durch 15\"><i>8</i><i>15</i></span>", ["Es gibt zwei Pfade: rot blau und blau rot."]],
        ["Wie wahrscheinlich ist mindestens eine rote Kugel?", "§2/3", "Gegenteil: zweimal blau, <span class=\"br\" role=\"img\" aria-label=\"6 durch 10\"><i>6</i><i>10</i></span> · <span class=\"br\" role=\"img\" aria-label=\"5 durch 9\"><i>5</i><i>9</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span>. Also 1 − <span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span> = <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span>", ["Rechne mit dem Gegenteil: zweimal blau"]],
      ],
    },

    // ---------- 10: Ohne Taschenrechner knobeln (schwer) ----------
    {
      titel: "Ohne Taschenrechner knobeln", min: 13,
      info: "Hier brauchst du mehr als einen Schritt.",
      aufgaben: [
        ["φ ist ein stumpfer Winkel mit sin φ = 0,6. Wie groß ist cos φ?", "§-0,8", "cos² φ = 1 − 0,36 = 0,64. Im stumpfen Bereich ist der Kosinus negativ: −0,8", ["sin² φ + cos² φ = 1", "Welches Vorzeichen hat der Kosinus zwischen 90° und 180°?"]],
        ["Es gilt cos 2φ = 1 − 2 · sin² φ. Wie groß ist cos 2φ, wenn sin φ = 0,6 ist?", "§0,28", "1 − 2 · 0,36 = 1 − 0,72 = 0,28", ["Setz sin φ = 0,6 ein. Quadriere zuerst."]],
        ["Vereinfache (sin φ + cos φ)² − 2 · sin φ · cos φ.", "§1", "sin² φ + 2 · sin φ · cos φ + cos² φ − 2 · sin φ · cos φ = sin² φ + cos² φ = 1", ["Binomische Formel: (a + b)² = a² + 2ab + b²"]],
        ["75° = 45° + 30°. Welcher Wert ist sin 75°?", ["¼ · (√6 − √2)", "*¼ · (√6 + √2)", "½ · (√2 + 1)", "½√3 + ½"], "sin 45° · cos 30° + cos 45° · sin 30° = ½√2 · ½√3 + ½√2 · ½ = ¼ · (√6 + √2)", ["sin (α + β) = sin α · cos β + cos α · sin β", "Setz die genauen Werte für 45° und 30° ein."]],
        ["Für welche Zahl x gilt log₂ (x − 1) = 3?", "§9", "x − 1 = 2³ = 8, also x = 9", ["Schreib die Gleichung als Potenz."]],
        ["Ein gleichseitiges Dreieck hat den Flächeninhalt 9√3 cm². Wie lang ist eine Seite?", "§6|cm", "A = ½ · a · a · sin 60° = ¼√3 · a², also a² = 36 und a = 6 cm", ["A = ½ · a · a · sin 60°"]],
      ],
    },
  ],
});

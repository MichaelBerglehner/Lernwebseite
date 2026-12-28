/* Prüfungstraining Mathematik I, Kachel 7: Körper mit Winkel φ

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner darüber. */

PRUEFUNG_M1.push({
  titel: "Körper mit Winkel φ",
  bild: "bilder/pruefung/k-m1-7.svg",
  info: "Pyramiden, Rotationskörper, Volumen in Abhängigkeit von φ",
  material: "Formelsammlung, Taschenrechner, Geodreieck, Papier und Stift",
  start: "Auch in Körpern wandern Punkte und Winkel. Der Trick ist immer derselbe: Such das ebene Dreieck, in dem der Winkel liegt.",

  wissen: {
    text: [
      "<b>Such das Dreieck:</b> Zeichne die Ebene, in der φ liegt, noch einmal in wahrer Größe daneben. Dort gelten Sinussatz und Kosinussatz.",
      "<b>Pyramide und Kegel:</b> V = ⅓ · G · h. <b>Prisma und Zylinder:</b> V = G · h",
      "<b>Mantelflächen:</b> Kegel M = π · r · s mit der Mantellinie s, Zylinder M = 2 · π · r · h",
      "<b>Höhe eines wandernden Punkts:</b> Liegt P<sub>n</sub> unter dem Winkel φ über der Grundfläche, ist seine Höhe h = Strecke · sin φ.",
      "<b>Zwei Lösungen:</b> Zu sin φ gehören zwei Winkel, zu cos φ und tan φ nur einer. Prüfe, welcher davon möglich ist.",
    ],
  },

  reihen: [
    // ---------- 1: Quer durch den Quader (leicht) ----------
    {
      titel: "Quer durch den Quader", min: 10,
      bild: "m1-7d.svg",
      alt: "Schrägbild eines Quaders, 8 cm lang, 6 cm breit und 5 cm hoch. Auf der Kante CG liegt Pn. Der Winkel zwischen AC und APn heißt φ.",
      info: "<b>Angabe:</b> Ein Quader ist 8 cm lang, 6 cm breit und 5 cm hoch. P<sub>n</sub> wandert auf der Kante [CG]. Der Winkel P<sub>n</sub>AC heißt φ.",
      aufgaben: [
        ["Wie lang ist die Diagonale [AC] der Grundfläche?", "§10|cm", "√(8² + 6²) = √100 = 10", ["Satz des Pythagoras im Rechteck ABCD"]],
        ["Wie lang ist die Raumdiagonale [AG]?", "§≈11,18|cm", "√(10² + 5²) = √125 = 11,18", ["Das Dreieck ACG hat bei C einen rechten Winkel."]],
        ["Bis zu welchem Winkel kann φ wachsen?", "§≈26,57|°", "Bei G ist Schluss: tan φ = 5 : 10, also φ = 26,57°", ["Der letzte Punkt P<sub>n</sub> ist G. Welcher Winkel gehört dazu?"]],
        ["Wie lang ist [CP<sub>n</sub>] in Abhängigkeit von φ?", ["*10 · tan φ cm", "10 · sin φ cm", "10 : tan φ cm", "5 · tan φ cm"], "Im Dreieck ACP<sub>n</sub>: tan φ = <span class=\"ueber\">CP<sub>n</sub></span> : 10", ["Gegenkathete durch Ankathete"]],
        ["Das Volumen der Pyramide ABCDP<sub>n</sub> ist ☐ · tan φ cm³. Welche Zahl gehört in das Kästchen?", "§160", "V = ⅓ · 48 · 10 · tan φ = 160 · tan φ", ["Grundfläche 8 · 6 = 48 cm², Höhe <span class=\"ueber\">CP<sub>n</sub></span> = 10 · tan φ"]],
        ["Für welchen Winkel φ ist das Volumen 50 cm³?", "§≈17,35|°", "tan φ = 50 : 160 = 0,3125, also φ = 17,35°", ["160 · tan φ = 50. Löse nach tan φ auf."]],
      ],
    },

    // ---------- 2: Kegel durch Drehung (leicht) ----------
    {
      titel: "Kegel durch Drehung", min: 10,
      bild: "m1-7b.svg",
      alt: "Gleichschenkliges Dreieck ABC n mit der Basis AB. M ist die Mitte, MB ist 4 cm lang. Der Winkel bei A heißt α. Die rote Achse geht durch M und C n.",
      info: "<b>Angabe:</b> Gleichschenklige Dreiecke ABC<sub>n</sub> haben die Basis <span class=\"ueber\">AB</span> = 8 cm und den Basiswinkel α. Sie drehen sich um die Achse MC<sub>n</sub>.",
      aufgaben: [
        ["Wie hoch ist der Kegel in Abhängigkeit von α?", ["8 · tan α cm", "*4 · tan α cm", "4 · sin α cm", "4 : tan α cm"], "Im Dreieck AMC<sub>n</sub>: tan α = h : 4 cm", ["Das rechtwinklige Dreieck hat die Kathete 4 cm."]],
        ["Welches Volumen hat der Kegel in Abhängigkeit von α?", ["201,06 · tan α cm³", "*67,02 · tan α cm³", "67,02 : tan α cm³", "21,33 · tan α cm³"], "⅓ · 4² · π · 4 · tan α = 67,02 · tan α", ["V = ⅓ · r² · π · h"]],
        ["Welches Volumen hat der Kegel für α = 50°?", "§≈79,87|cm³", "67,02 · tan 50° = 79,87 cm³", ["Setz α = 50° ein."]],
        ["Für welchen Winkel α ist das Volumen 100 cm³?", "§≈56,17|°", "tan α = 100 : 67,02, also α = 56,17°", ["Löse nach tan α auf."]],
        ["Wie lang ist eine Mantellinie in Abhängigkeit von α?", ["4 · cos α cm", "4 : sin α cm", "4 · tan α cm", "*4 : cos α cm"], "cos α = 4 cm : s, also s = 4 : cos α", ["s ist die Hypotenuse."]],
        ["Für welchen Winkel α ist die Mantelfläche doppelt so groß wie die Grundfläche?", "§60|°", "π · 4 · 4 : cos α = 2 · π · 4², also 1 : cos α = 2 und cos α = 0,5. Damit α = 60°", ["M = π · r · s und G = π · r²", "Es bleibt 1 : cos α = 2 übrig."]],
      ],
    },

    // ---------- 3: Pyramide auf dem Rechteck (leicht) ----------
    {
      titel: "Pyramide auf dem Rechteck", min: 10,
      bild: "m1-7e.svg",
      alt: "Schrägbild einer Pyramide ABCDS mit rechteckiger Grundfläche, 8 cm lang und 6 cm breit. S liegt über dem Schnittpunkt M der Diagonalen.",
      info: "<b>Angabe:</b> Die Pyramide ABCDS hat eine rechteckige Grundfläche mit <span class=\"ueber\">AB</span> = 8 cm und <span class=\"ueber\">BC</span> = 6 cm. Die Spitze S liegt 12 cm senkrecht über dem Schnittpunkt M der Diagonalen.",
      aufgaben: [
        ["Wie lang ist [AM]?", "§5|cm", "Diagonale: √(8² + 6²) = 10. Die Hälfte davon ist 5.", ["M halbiert die Diagonale [AC]."]],
        ["Wie lang ist die Kante [AS]?", "§13|cm", "√(5² + 12²) = √169 = 13", ["Das Dreieck AMS hat bei M einen rechten Winkel."]],
        ["Welchen Winkel schließt [AS] mit der Grundfläche ein?", "§≈67,38|°", "tan = 12 : 5, also 67,38°", ["Der Winkel liegt bei A im Dreieck AMS."]],
        ["Wie groß ist das Volumen?", "§192|cm³", "⅓ · 8 · 6 · 12 = 192", ["V = ⅓ · G · h"]],
        ["Wie groß ist der Winkel ASC?", "§≈45,24|°", "Halber Winkel: tan = 5 : 12, also 22,62°. Verdoppelt: 45,24°", ["Das Dreieck ACS ist gleichschenklig. [MS] halbiert den Winkel."]],
        ["Welchen Winkel schließt die Seitenfläche BCS mit der Grundfläche ein?", "§≈71,57|°", "Von M bis zur Mitte von [BC] sind es 4 cm: tan = 12 : 4 = 3, also 71,57°", ["Geh von M senkrecht auf [BC] zu. Wie weit ist das?"]],
      ],
    },

    // ---------- 4: Ein Punkt auf der Kante (mittel) ----------
    {
      titel: "Ein Punkt auf der Kante", min: 15,
      bild: "m1-7a.svg",
      alt: "Pyramide ABCDS mit einer Raute als Grundfläche. Die Spitze S liegt senkrecht über dem Schnittpunkt M der Diagonalen. Auf der Kante CS liegt P n. Der Winkel zwischen MC und MP n heißt φ.",
      info: "<b>Angabe:</b> Pyramide ABCDS mit einer Raute als Grundfläche: <span class=\"ueber\">AC</span> = 12 cm, <span class=\"ueber\">BD</span> = 8 cm, <span class=\"ueber\">MS</span> = 8 cm. P<sub>n</sub> wandert auf [CS]. Der Winkel CMP<sub>n</sub> heißt φ.",
      aufgaben: [
        ["Wie lang ist die Kante [CS]?", "§10|cm", "√(6² + 8²) = 10 cm", ["Das Dreieck MCS hat bei M einen rechten Winkel."]],
        ["Wie groß ist der Winkel SCM?", "§≈53,13|°", "tan ∢SCM = 8 : 6, also 53,13°", ["Gegenkathete 8 cm, Ankathete 6 cm"]],
        ["Welches Volumen hat die Pyramide?", "§128|cm³", "⅓ · ½ · 12 · 8 · 8 = 128 cm³", ["Grundfläche der Raute: ½ · e · f"]],
        ["Wie lang ist [MP<sub>n</sub>] in Abhängigkeit von φ?", ["4,80 · sin (126,87° − φ)", "6 : sin (126,87° − φ)", "4,80 : sin (53,13° − φ)", "*4,80 : sin (126,87° − φ)"], "Im Dreieck MCP<sub>n</sub>: 6 · sin 53,13° : sin (180° − 53,13° − φ) = 4,80 : sin (126,87° − φ)", ["Sinussatz im Dreieck MCP<sub>n</sub>. Du kennst <span class=\"ueber\">MC</span> = 6 cm."]],
        ["Wie lang ist [MP<sub>n</sub>] für φ = 45°?", "§≈4,85|cm", "4,80 : sin 81,87° = 4,85 cm", ["Setz φ = 45° ein: 126,87° − 45°"]],
        ["Für welchen Winkel φ ist [MP<sub>n</sub>] am kürzesten?", "§≈36,87|°", "126,87° − φ = 90°, also φ = 36,87°. Die Strecke ist dann 4,80 cm lang.", ["Dann steht die Strecke senkrecht auf [CS]."]],
        ["Wie groß ist die Fläche des Dreiecks BDP<sub>n</sub> für φ = 45°?", "§≈19,39|cm²", "[MP<sub>n</sub>] steht senkrecht auf [BD]: ½ · 8 · 4,85 ≈ 19,39 cm²", ["[BD] ist die Grundseite, [MP<sub>n</sub>] die Höhe."]],
        ["Welches Volumen hat die Pyramide BCDP<sub>n</sub> für φ = 45°?", "§≈27,43|cm³", "Grundfläche BCD: ½ · 8 · 6 = 24 cm². Höhe: 4,85 · sin 45° = 3,43 cm. V = ⅓ · 24 · 3,43 ≈ 27,43 cm³", ["Die Grundfläche ist die halbe Raute BCD.", "Die Höhe von P<sub>n</sub> über der Grundfläche ist <span class=\"ueber\">MP<sub>n</sub></span> · sin φ."]],
      ],
    },

    // ---------- 5: Prismen mit Winkel φ (mittel) ----------
    {
      titel: "Prismen mit Winkel φ", min: 12,
      bild: "m1-7f.svg",
      alt: "Schrägbild eines Prismas mit dreieckiger Grundfläche ABCn. AB ist 10 cm lang, die Höhe ist 12 cm. Der Winkel bei A heißt φ, bei Cn ist ein rechter Winkel.",
      info: "<b>Angabe:</b> Die Grundflächen der Prismen sind Dreiecke ABC<sub>n</sub> mit einem rechten Winkel bei C<sub>n</sub> und <span class=\"ueber\">AB</span> = 10 cm. Der Winkel bei A heißt φ. Alle Prismen sind 12 cm hoch.",
      aufgaben: [
        ["Wie groß ist die Grundfläche für φ = 30°?", "§≈21,65|cm²", "½ · 10 · cos 30° · 10 · sin 30° = 21,65 cm²", ["Die Katheten sind 10 · cos φ und 10 · sin φ lang."]],
        ["Welches Volumen haben die Prismen in Abhängigkeit von φ?", ["1200 · sin φ · cos φ cm³", "200 · sin φ · cos φ cm³", "*600 · sin φ · cos φ cm³", "600 · sin φ cm³"], "½ · 10 · cos φ · 10 · sin φ · 12 = 600 · sin φ · cos φ", ["V = Grundfläche · Höhe"]],
        ["Es gilt 2 · sin φ · cos φ = sin 2φ. Also ist V = ☐ · sin 2φ. Welche Zahl gehört in das Kästchen?", "§300", "600 · sin φ · cos φ = 300 · 2 · sin φ · cos φ = 300 · sin 2φ", ["Teile die 600 auf: 300 · 2"]],
        ["Für welchen Winkel φ ist das Volumen am größten?", "§45|°", "sin 2φ ist höchstens 1, und zwar für 2φ = 90°. Also φ = 45°", ["Wie groß kann ein Sinus höchstens werden?"]],
        ["Für welche zwei Winkel φ ist das Volumen 200 cm³?", "§≈20,91;69,09|°", "sin 2φ = 200 : 300, also 2φ = 41,81° oder 2φ = 138,19°. Damit φ = 20,91° oder φ = 69,09°", ["Löse nach sin 2φ auf. Dazu gehören zwei Winkel.", "Vergiss am Ende nicht zu halbieren."]],
        ["Wie groß ist die Mantelfläche für φ = 30°?", "§≈283,92|cm²", "(10 + 10 · cos 30° + 10 · sin 30°) · 12 = 23,66 · 12 = 283,92 cm²", ["Umfang der Grundfläche mal Höhe"]],
      ],
    },

    // ---------- 6: Ein Trapez dreht sich (mittel) ----------
    {
      titel: "Ein Trapez dreht sich", min: 13,
      bild: "m1-7g.svg",
      alt: "Trapez ABnCD mit rechten Winkeln bei A und D, AD = 3 cm und CD = 5 cm. Es dreht sich um die Achse ABn. Der Winkel bei Bn heißt φ. Das Spiegelbild ist gestrichelt.",
      info: "<b>Angabe:</b> Die Trapeze AB<sub>n</sub>CD haben rechte Winkel bei A und D, <span class=\"ueber\">AD</span> = 3 cm und <span class=\"ueber\">CD</span> = 5 cm. Der Winkel CB<sub>n</sub>A heißt φ. Sie drehen sich um die Achse AB<sub>n</sub>.",
      aufgaben: [
        ["Welcher Körper entsteht?", ["*ein Zylinder mit aufgesetztem Kegel", "ein Kegelstumpf", "zwei Kegel", "ein Zylinder mit kegelförmiger Bohrung"], "Das Rechteck wird zum Zylinder, das Dreieck daneben zum Kegel.", ["Zerlege das Trapez in ein Rechteck und ein Dreieck."]],
        ["Wie hoch ist der Kegel in Abhängigkeit von φ?", ["3 · tan φ cm", "3 : sin φ cm", "*3 : tan φ cm", "5 : tan φ cm"], "tan φ = 3 : h, also h = 3 : tan φ", ["Der Radius liegt gegenüber von φ, die Höhe liegt an."]],
        ["Welches Volumen hat der Körper in Abhängigkeit von φ?", ["45π + 27π : tan φ cm³", "45π + 9π · tan φ cm³", "15π + 9π : tan φ cm³", "*45π + 9π : tan φ cm³"], "Zylinder: 3² · π · 5 = 45π. Kegel: ⅓ · 3² · π · 3 : tan φ = 9π : tan φ", ["Zylinder plus Kegel, beide mit r = 3 cm"]],
        ["Wie groß ist das Volumen für φ = 40°?", "§≈175,07|cm³", "45π + 9π : tan 40° = 141,37 + 33,70 = 175,07 cm³", ["Setz φ = 40° ein."]],
        ["Für welchen Winkel φ ist das Volumen 160 cm³?", "§≈56,62|°", "9π : tan φ = 160 − 45π = 18,63, also tan φ = 28,27 : 18,63 und φ = 56,62°. Rechne mit den genauen Werten.", ["Zieh zuerst 45π ab.", "tan φ = 9π : (160 − 45π)"]],
        ["Wie groß ist die Oberfläche für φ = 40°?", "§≈166,51|cm²", "Boden 9π, Zylindermantel 2 · 3 · π · 5 = 30π, Kegelmantel 3 · π · 3 : sin 40° = 43,99. Zusammen 166,51 cm²", ["Boden, Zylindermantel und Kegelmantel", "Die Mantellinie ist 3 : sin φ lang."]],
      ],
    },

    // ---------- 7: Gedreht um einen Schenkel (mittel) ----------
    {
      titel: "Gedreht um einen Schenkel", min: 13,
      bild: "m1-7h.svg",
      alt: "Gleichschenkliges Dreieck ABCn mit AB = AC = 6 cm und dem Winkel φ bei A. Es dreht sich um die Achse AB, das Spiegelbild ist gestrichelt.",
      info: "<b>Angabe:</b> In den gleichschenkligen Dreiecken ABC<sub>n</sub> sind [AB] und [AC<sub>n</sub>] 6 cm lang. Der Winkel bei A heißt φ. Die Dreiecke drehen sich um AB.",
      aufgaben: [
        ["Wie weit ist C<sub>n</sub> von der Achse entfernt? Gib den Radius r in Abhängigkeit von φ an.", ["6 · cos φ cm", "6 · tan φ cm", "*6 · sin φ cm", "3 · sin φ cm"], "sin φ = r : 6, also r = 6 · sin φ", ["Fäll von C<sub>n</sub> das Lot auf AB. [AC<sub>n</sub>] ist die Hypotenuse."]],
        ["Welches Volumen haben die Drehkörper in Abhängigkeit von φ?", ["72π · sin φ cm³", "216π · sin² φ cm³", "12π · sin² φ cm³", "*72π · sin² φ cm³"], "Zwei Kegel mit zusammen 6 cm Höhe: ⅓ · (6 · sin φ)² · π · 6 = 72π · sin² φ", ["Die Höhen der beiden Kegel ergeben zusammen [AB].", "V = ⅓ · r² · π · 6"]],
        ["Wie groß ist das Volumen für φ = 60°?", "§≈169,65|cm³", "sin² 60° = 0,75. V = 72π · 0,75 = 54π = 169,65 cm³", ["sin² φ heißt: zuerst den Sinus, dann quadrieren."]],
        ["Für welchen Winkel φ ist das Volumen am größten?", "§90|°", "sin² φ ist höchstens 1, und zwar für φ = 90°. Das Volumen ist dann 72π = 226,19 cm³.", ["Wie groß kann ein Sinus höchstens werden?"]],
        ["Für welche zwei Winkel φ ist das Volumen 100 cm³?", "§≈41,67;138,33|°", "sin² φ = 100 : (72π) = 0,4421, also sin φ = 0,6649. Damit φ = 41,67° oder φ = 138,33°", ["Löse nach sin² φ auf und zieh die Wurzel.", "Zu diesem Sinus gehören zwei Winkel."]],
        ["Wie groß ist die Oberfläche für φ = 60°?", "§≈195,89|cm²", "Das Dreieck ist gleichseitig, r = 6 · sin 60° = 5,20. Zwei Kegelmäntel: 2 · 5,20 · π · 6 ≈ 195,89 cm²", ["Für φ = 60° sind alle drei Seiten 6 cm lang.", "Kegelmantel: r · π · s"]],
      ],
    },

    // ---------- 8: Die Spitze über einer Ecke (schwer) ----------
    {
      titel: "Die Spitze über einer Ecke", min: 13,
      bild: "m1-7c.svg",
      alt: "Pyramide ABCS. Bei A ist ein rechter Winkel, S liegt senkrecht über A. M ist die Mitte von BC. Auf der Strecke MS liegt P n. Der Winkel zwischen AM und AP n heißt φ.",
      info: "<b>Angabe:</b> Pyramide ABCS: <span class=\"ueber\">AB</span> = <span class=\"ueber\">AC</span> = 6 cm, bei A ein rechter Winkel, S liegt 8 cm senkrecht über A. M ist die Mitte von [BC]. P<sub>n</sub> wandert auf [MS]. Der Winkel MAP<sub>n</sub> heißt φ.",
      aufgaben: [
        ["Wie lang ist [AM]?", "§≈4,24|cm", "<span class=\"ueber\">BC</span> = √72 cm, [AM] ist halb so lang: 4,24 cm", ["Das Dreieck ABC ist rechtwinklig und gleichschenklig.", "Im rechtwinkligen Dreieck ist die Mitte der Hypotenuse von allen Ecken gleich weit entfernt."]],
        ["Wie groß ist der Winkel SMA?", "§≈62,06|°", "tan ∢SMA = 8 : 4,24, also 62,06°", ["Das Dreieck AMS hat bei A einen rechten Winkel."]],
        ["Wie lang ist [AP<sub>n</sub>] in Abhängigkeit von φ?", ["3,75 · sin (117,94° − φ)", "4,24 : sin (117,94° − φ)", "3,75 : sin (62,06° − φ)", "*3,75 : sin (117,94° − φ)"], "Im Dreieck AMP<sub>n</sub>: 4,24 · sin 62,06° : sin (117,94° − φ)", ["Sinussatz im Dreieck AMP<sub>n</sub>"]],
        ["Wie lang ist [AP<sub>n</sub>] für φ = 40°?", "§≈3,83|cm", "3,75 : sin 77,94° = 3,83 cm", ["Setz φ = 40° ein."]],
        ["Welches Volumen hat die Pyramide ABCP<sub>n</sub> für φ = 40°?", "§≈14,78|cm³", "Höhe: 3,83 · sin 40° = 2,46 cm. V = ⅓ · 18 · 2,46 ≈ 14,78 cm³", ["Grundfläche: ½ · 6 · 6 = 18 cm²", "Höhe: <span class=\"ueber\">AP<sub>n</sub></span> · sin φ"]],
        ["Für welchen Winkel φ ist [AP<sub>n</sub>] am kürzesten?", "§≈27,94|°", "117,94° − φ = 90°, also φ = 27,94°", ["Dann steht die Strecke senkrecht auf [MS]."]],
      ],
    },

    // ---------- 9: Ein Zylinder im Kegel (schwer) ----------
    {
      titel: "Ein Zylinder im Kegel", min: 13,
      bild: "m1-7i.svg",
      alt: "Achsenschnitt eines Kegels mit 6 cm Radius und 12 cm Höhe. Darin steht ein Zylinder mit dem Radius x und der Höhe h, der oben den Mantel berührt.",
      info: "<b>Angabe:</b> Ein Kegel hat den Radius 6 cm und die Höhe 12 cm. In ihm stehen Zylinder mit dem Radius x cm, die oben den Kegelmantel berühren.",
      aufgaben: [
        ["Wie hoch ist der Zylinder in Abhängigkeit von x?", "§term:12-2x", "Strahlensatz: (12 − h) : 12 = x : 6, also 12 − h = 2x und h = 12 − 2x", ["Über dem Zylinder sitzt ein kleiner Kegel mit dem Radius x. Er hat dieselbe Form wie der große."]],
        ["Wie groß ist die Mantelfläche des Zylinders? Welche Zahl gehört in das Kästchen: M(x) = 4π · (☐ · x − x²)", "§6", "M = 2 · π · x · (12 − 2x) = 4π · (6x − x²)", ["M = 2 · π · r · h"]],
        ["Für welches x ist die Mantelfläche am größten?", "§3", "6x − x² = −(x − 3)² + 9, also x = 3", ["Bring 6x − x² in die Scheitelform."]],
        ["Wie groß ist die größte Mantelfläche?", "§≈113,10|cm²", "4π · 9 = 36π = 113,10 cm²", ["Setz x = 3 in M(x) = 4π · (6x − x²) ein."]],
        ["Welcher dieser Zylinder hat das größte Volumen?", ["x = 3", "*x = 4", "x = 5"], "V = x² · π · (12 − 2x): Für x = 3 sind es 54π, für x = 4 sind es 64π, für x = 5 nur 50π cm³.", ["Rechne das Volumen für alle drei Radien aus. π kannst du stehen lassen."]],
        ["Wie viel Prozent des Kegels füllt der Zylinder mit x = 4?", "§≈44,44|%", "Kegel: ⅓ · 6² · π · 12 = 144π. 64 : 144 = 0,4444 = 44,44 %", ["Der Zylinder hat 64π cm³. Wie viel hat der ganze Kegel?"]],
      ],
    },

    // ---------- 10: Die größte Pyramide der Schar (schwer) ----------
    {
      titel: "Die größte Pyramide der Schar", min: 15,
      bild: "m1-7j.svg",
      alt: "Schrägbild der Pyramide ABCDS in Schwarz. In Blau eine veränderte Pyramide: Die Grundfläche ist nach links und rechts länger, die Spitze Sn liegt tiefer.",
      info: "<b>Angabe:</b> Die Grundfläche der Pyramide ABCDS ist eine Raute: <span class=\"ueber\">AC</span> = 8 cm, <span class=\"ueber\">BD</span> = 6 cm, <span class=\"ueber\">MS</span> = 9 cm. Jetzt wird [AC] auf beiden Seiten um x cm länger und die Höhe um x cm kürzer.",
      aufgaben: [
        ["Welches Volumen hat die Pyramide für x = 1?", "§80|cm³", "G = ½ · 10 · 6 = 30, h = 8. V = ⅓ · 30 · 8 = 80", ["Die Diagonale wächst auf beiden Seiten. Wie lang ist sie dann?"]],
        ["Stell das Volumen in Abhängigkeit von x auf und fasse zusammen.", "§term:-2x²+10x+72", "V(x) = ⅓ · ½ · (8 + 2x) · 6 · (9 − x) = (8 + 2x)(9 − x) = −2x² + 10x + 72", ["V = ⅓ · ½ · (8 + 2x) · 6 · (9 − x)", "⅓ · ½ · 6 = 1. Jetzt nur noch die Klammern ausmultiplizieren."]],
        ["Wie groß kann das Volumen höchstens werden?", "§84,5|cm³", "Scheitel bei x = 10 : 4 = 2,5. V = −12,5 + 25 + 72 = 84,5", ["Wo liegt der Scheitel? Setz den x-Wert dann ein."]],
        ["Für welche zwei Werte von x ist das Volumen 80 cm³?", "§1;4", "−2x² + 10x − 8 = 0, also x² − 5x + 4 = 0 und x = 1 oder x = 4", ["Setz den Term gleich 80 und teile durch −2."]],
        ["Wie groß ist der Winkel S<sub>n</sub>A<sub>n</sub>M für x = 1?", "§≈57,99|°", "<span class=\"ueber\">A<sub>n</sub>M</span> = 5 cm, <span class=\"ueber\">MS<sub>n</sub></span> = 8 cm: tan = 8 : 5, also 57,99°", ["Im rechtwinkligen Dreieck A<sub>n</sub>MS<sub>n</sub> kennst du beide Katheten."]],
        ["Für welches x ist dieser Winkel genau 60° groß?", "§≈0,76", "(9 − x) : (4 + x) = √3, also 9 − x = 4√3 + √3 · x und x = (9 − 4√3) : (1 + √3) = 0,76", ["tan 60° = √3 = (9 − x) : (4 + x)", "Multipliziere mit (4 + x) und bring alle x auf eine Seite."]],
      ],
    },
  ],
});

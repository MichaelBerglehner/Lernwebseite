/* Grundwissentest Mathematik 7, Kachel 6: Winkel und Spiegeln

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Winkel und Spiegeln",
  bild: "bilder/mathe/achs.svg",
  info: "Messen, Geraden, Symmetrie",
  material: "Papier, Bleistift und Geodreieck. Kein Taschenrechner!",
  start: "Miss zuerst, dann überlege: Kann das stimmen? Ein spitzer Winkel hat nie 120°.",
  videos: [
    ["Winkel messen und zeichnen", "EQ0Qmpy_bpk", "4:49"],
    ["Nebenwinkel und Scheitelwinkel", "C4FoZM2zRyQ", "4:15"],
    ["Achsenspiegelung", "IfsKF9Z-lJE", "4:23"],
    ["Was beim Spiegeln gleich bleibt", "6z8W-5PCkYM", "3:42"],
    ["Spiegelachse finden", "ONFANJnpmro", "2:34"],
    ["Lot und Senkrechte", "_NCuxr9nzKo", "3:45"],
  ],

  wissen: {
    text: [
      "<b>Nebenwinkel</b> sind zusammen 180° groß. <b>Scheitelwinkel</b> liegen sich gegenüber und sind gleich groß.",
      "<b>Auf einer Seite einer Geraden</b> sind alle Winkel zusammen 180°, einmal ganz herum 360°.",
      "<b>Überstumpfer Winkel:</b> Miss den kleinen Winkel daneben und zieh ihn von 360° ab.",
      "<b>Bezeichnung:</b> Bei ∢PSR steht der Scheitel S in der Mitte. Du drehst von [SP gegen den Uhrzeigersinn nach [SR.",
      "<b>Spiegeln:</b> Geh von jedem Punkt senkrecht zur Achse und auf der anderen Seite genauso weit weiter.",
      "<b>Auf der Achse:</b> Punkte auf der Achse bleiben, wo sie sind. Sie heißen Fixpunkte.",
    ],
  },

  reihen: [
    // ---------- 1: Winkel erkennen (leicht) ----------
    {
      titel: "Winkel erkennen", min: 6,
      info: "Hier brauchst du noch kein Geodreieck. Vergleiche mit 90° und 180°.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6h.svg\" alt=\"Drei Winkel. A ist spitz, B ist stumpf, C ist überstumpf.\">Welcher Winkel hat 112°?", ["A", "*B", "C"], "112° liegt zwischen 90° und 180°. Nur B ist stumpf.", ["Ist 112° spitz, stumpf oder überstumpf?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6h.svg\" alt=\"Drei Winkel. A ist spitz, B ist stumpf, C ist überstumpf.\">Wie heißt die Art von Winkel C?", ["spitz", "stumpf", "gestreckt", "*überstumpf"], "C ist größer als 180°.", ["Ist C größer als eine gerade Linie?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6h.svg\" alt=\"Drei Winkel. A ist spitz, B ist stumpf, C ist überstumpf.\">Der Winkel C hat 228°. Wie groß ist der Winkel auf der anderen Seite?", "§132|°", "360° − 228° = 132°", ["Beide zusammen ergeben 360°."]],
        ["Der Winkel zwischen zwei Schenkeln hat 90°. Wie liegen die Schenkel zueinander?", ["parallel", "*senkrecht", "auf einer Geraden"], "Ein Winkel mit 90° heißt rechter Winkel, die Schenkel stehen senkrecht aufeinander.", ["Denk an die Ecke von einem Blatt."]],
      ],
    },

    // ---------- 2: Winkel messen (leicht) ----------
    {
      titel: "Winkel messen", min: 7,
      info: "Die Skala, die am festen Schenkel mit 0 beginnt, ist die richtige.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6a.svg\" alt=\"Geodreieck am Winkel α. Der zweite Schenkel geht durch die schwarze Skala in der Mitte zwischen 60 und 70, auf der roten Skala durch 115.\">Wie groß ist α?", "§65|°", "α ist spitz: 65°", ["Ist α kleiner oder größer als 90°?", "Der Schenkel geht genau zwischen 60 und 70 hindurch."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6b.svg\" alt=\"Geodreieck am Winkel α. Der zweite Schenkel geht durch die schwarze Skala in der Mitte zwischen 120 und 130, auf der roten Skala durch 55.\">Wie groß ist α?", "§125|°", "α ist stumpf: 125°. Die 55 auf der roten Skala kann nicht stimmen.", ["Ist α kleiner oder größer als 90°?", "Jeder lange Strich ist ein Zehner. Der Schenkel geht genau zwischen 120 und 130 hindurch."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6c.svg\" alt=\"Geodreieck am Winkel α. Der zweite Schenkel geht durch die schwarze Skala in der Mitte zwischen 40 und 50, auf der roten Skala durch 135.\">Wie groß ist der überstumpfe Winkel, der zu α gehört?", "§315|°", "α = 45°, also 360° − 45° = 315°", ["Lies zuerst α ab.", "Der überstumpfe Winkel ist der Rest bis 360°."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6b.svg\" alt=\"Geodreieck am Winkel α. Der zweite Schenkel geht durch die schwarze Skala in der Mitte zwischen 120 und 130, auf der roten Skala durch 55.\">Wie groß ist der überstumpfe Winkel hier?", "§235|°", "360° − 125° = 235°", ["α hat 125°."]],
      ],
    },

    // ---------- 3: Zwei Geraden (leicht) ----------
    {
      titel: "Zwei Geraden", min: 6,
      info: "Nebenwinkel sind zusammen 180° groß, Scheitelwinkel sind gleich.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6d.svg\" alt=\"Zwei Geraden schneiden sich. Ein Winkel hat 52°, β liegt daneben, γ liegt gegenüber.\">Wie groß ist β?", "§128|°", "180° − 52° = 128°", ["β und 52° bilden zusammen eine gerade Linie."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6d.svg\" alt=\"Zwei Geraden schneiden sich. Ein Winkel hat 52°, β liegt daneben, γ liegt gegenüber.\">Wie groß ist γ?", "§52|°", "γ liegt den 52° gegenüber: 52°", ["γ ist der Scheitelwinkel zu 52°."]],
        ["Ein Winkel ist viermal so groß wie sein Nebenwinkel. Wie groß ist der kleinere?", "§36|°", "Zusammen sind es fünf gleiche Teile: 180° : 5 = 36°", ["Der große Winkel besteht aus vier Teilen, der kleine aus einem."]],
        ["Ein Winkel ist um 40° größer als sein Nebenwinkel. Wie groß ist der kleinere?", "§70|°", "180° − 40° = 140°, die Hälfte davon sind 70°", ["Zieh die 40° ab. Dann sind beide gleich groß."]],
        ["Zwei Scheitelwinkel sind zusammen 150° groß. Wie groß ist jeder?", "§75|°", "Beide sind gleich groß: 150° : 2 = 75°", ["Was weißt du über Scheitelwinkel?"]],
      ],
    },

    // ---------- 4: Drei Geraden (mittel) ----------
    {
      titel: "Drei Geraden", min: 7,
      info: "Such dir eine Gerade und zähle alle Winkel auf einer Seite zusammen.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6e.svg\" alt=\"Drei Geraden gehen durch einen Punkt. Über der waagrechten Geraden liegen nebeneinander 42°, ein rechter Winkel und α.\">Wie groß ist α?", "§48|°", "180° − 42° − 90° = 48°", ["Der Winkel mit dem Punkt ist ein rechter Winkel."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6f.svg\" alt=\"Drei Geraden gehen durch einen Punkt. Rechts oben liegen 58°. Links unten, gegenüber vom oberen mittleren Feld, liegen 66°. Links oben liegt β.\">Wie groß ist β?", "§56|°", "Oben in der Mitte liegt der Scheitelwinkel zu 66°. 180° − 58° − 66° = 56°", ["Welcher Winkel liegt den 66° gegenüber?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6g.svg\" alt=\"Drei Geraden gehen durch einen Punkt. Rechts oben liegt ein Winkel mit 50°, links oben einer mit 55°. γ liegt unten, gegenüber vom oberen mittleren Feld.\">Wie groß ist γ?", "§75|°", "Oben in der Mitte bleiben 180° − 50° − 55° = 75°. γ liegt gegenüber und ist gleich groß.", ["Wie groß ist das Feld zwischen 50° und 55°?", "γ ist der Scheitelwinkel dazu."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6g.svg\" alt=\"Drei Geraden gehen durch einen Punkt. Rechts oben liegt ein Winkel mit 50°, links oben einer mit 55°. γ liegt unten, gegenüber vom oberen mittleren Feld.\">Alle sechs Winkel zusammen sind wie groß?", "§360|°", "Einmal ganz herum sind 360°.", ["Denk an einen ganzen Kreis."]],
      ],
    },

    // ---------- 5: Symmetrieachsen (mittel) ----------
    {
      titel: "Symmetrieachsen", min: 7,
      info: "Stell dir vor, du faltest die Figur. Wann liegen beide Hälften genau aufeinander?",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6i.svg\" alt=\"Vier Figuren. A: Rechteck. B: gleichschenkliges Dreieck. C: Parallelogramm mit schrägen Seiten. D: Quadrat, das auf einer Ecke steht.\">Welche Figur ist nicht achsensymmetrisch?", ["A", "B", "*C", "D"], "Beim Parallelogramm passen die Hälften beim Falten nie aufeinander.", ["Probier es mit einem Blatt Papier aus."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6i.svg\" alt=\"Vier Figuren. A: Rechteck. B: gleichschenkliges Dreieck. C: Parallelogramm mit schrägen Seiten. D: Quadrat, das auf einer Ecke steht.\">Welche Figur hat genau eine Symmetrieachse?", ["A", "*B", "C", "D"], "Beim gleichschenkligen Dreieck geht die Achse durch die Spitze und die Mitte der Basis.", ["Wie kannst du das Dreieck falten?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6i.svg\" alt=\"Vier Figuren. A: Rechteck. B: gleichschenkliges Dreieck. C: Parallelogramm mit schrägen Seiten. D: Quadrat, das auf einer Ecke steht.\">Wie viele Symmetrieachsen hat Figur A?", "§2", "Eine senkrechte und eine waagrechte durch die Mitte: 2. Die Diagonalen sind keine.", ["Falte ein Blatt Papier an einer Diagonalen. Passt es?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6i.svg\" alt=\"Vier Figuren. A: Rechteck. B: gleichschenkliges Dreieck. C: Parallelogramm mit schrägen Seiten. D: Quadrat, das auf einer Ecke steht.\">Wie viele Symmetrieachsen hat das Quadrat D?", "§4", "Zwei Diagonalen und zwei durch die Mitten der Seiten: 4", ["Auch an den Diagonalen kannst du es falten."]],
        ["Wie viele Symmetrieachsen hat ein gleichseitiges Dreieck?", "§3", "Durch jede Ecke geht eine: 3", ["Alle drei Seiten sind gleich lang."]],
        ["Wie viele Symmetrieachsen hat ein Kreis?", ["eine", "vier", "*unendlich viele"], "Jede Gerade durch den Mittelpunkt ist eine Symmetrieachse.", ["Kannst du einen Kreis auch schräg falten?"]],
      ],
    },

    // ---------- 6: Punkte spiegeln (mittel) ----------
    {
      titel: "Punkte spiegeln", min: 7,
      info: "Schreib die Koordinaten zum Beispiel so: (3 | −1)",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6k.svg\" alt=\"Koordinatensystem mit drei Punkten: A drei nach rechts und zwei nach oben, B eins nach rechts und zwei nach unten, C zwei nach links und drei nach oben\">A wird an der y-Achse gespiegelt. Wo liegt A′?", "§(-3|2)", "3 nach rechts wird zu 3 nach links, die Höhe bleibt: A′(−3 | 2)", ["Die y-Achse geht senkrecht nach oben. Was ändert sich: rechts und links oder oben und unten?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6k.svg\" alt=\"Koordinatensystem mit drei Punkten: A drei nach rechts und zwei nach oben, B eins nach rechts und zwei nach unten, C zwei nach links und drei nach oben\">B wird an der x-Achse gespiegelt. Wo liegt B′?", "§(1|2)", "2 nach unten wird zu 2 nach oben: B′(1 | 2)", ["Die x-Achse liegt waagrecht. Was ändert sich?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6k.svg\" alt=\"Koordinatensystem mit drei Punkten: A drei nach rechts und zwei nach oben, B eins nach rechts und zwei nach unten, C zwei nach links und drei nach oben\">C wird zuerst an der y-Achse und dann an der x-Achse gespiegelt. Wo landet der Punkt?", "§(2|-3)", "Zuerst (2 | 3), dann (2 | −3)", ["Mach es Schritt für Schritt."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6l.svg\" alt=\"Koordinatensystem mit der senkrechten Achse a durch x = 2. P liegt bei 5 nach rechts und 1 nach oben, Q bei 4 nach rechts und 4 nach oben, R bei 2 nach rechts und 3 nach oben auf der Achse.\">P wird an der Achse a gespiegelt. Wo liegt P′?", "§(-1|1)", "P ist 3 Kästchen rechts von a, also liegt P′ 3 Kästchen links davon: (−1 | 1)", ["Wie weit ist P von a weg?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6l.svg\" alt=\"Koordinatensystem mit der senkrechten Achse a durch x = 2. P liegt bei 5 nach rechts und 1 nach oben, Q bei 4 nach rechts und 4 nach oben, R bei 2 nach rechts und 3 nach oben auf der Achse.\">Q wird an der Achse a gespiegelt. Wo liegt Q′?", "§(0|4)", "Q ist 2 Kästchen rechts von a. 2 Kästchen links davon liegt (0 | 4).", ["Wie weit ist Q von a weg?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6l.svg\" alt=\"Koordinatensystem mit der senkrechten Achse a durch x = 2. P liegt bei 5 nach rechts und 1 nach oben, Q bei 4 nach rechts und 4 nach oben, R bei 2 nach rechts und 3 nach oben auf der Achse.\">Welcher Punkt bleibt beim Spiegeln, wo er ist?", ["P", "Q", "*R"], "R liegt auf der Achse. Solche Punkte heißen Fixpunkte.", ["Welcher Punkt liegt auf der Achse?"]],
      ],
    },

    // ---------- 7: Abstand und Achse (mittel) ----------
    {
      titel: "Abstand und Achse", min: 7,
      info: "Mach dir zu jeder Frage eine kleine Skizze.",
      aufgaben: [
        ["Ein Punkt A hat von der Spiegelachse den Abstand 3,5 cm. Wie weit sind A und der Bildpunkt A′ voneinander entfernt?", "§7|cm", "2 · 3,5 = 7", ["A′ ist auf der anderen Seite genauso weit weg."]],
        ["A hat von der Geraden g den Abstand 5 cm. B liegt auf derselben Seite und ist halb so weit von g weg. Welchen Abstand hat B?", "§2,5|cm", "5 : 2 = 2,5", ["Der Abstand wird immer senkrecht zur Geraden gemessen."]],
        ["Du kennst A und den Bildpunkt A′. Wie findest du die Spiegelachse?", ["Gerade durch A und A′ zeichnen", "Parallele zu [AA′] durch A zeichnen", "*Senkrechte durch die Mitte von [AA′] zeichnen"], "Die Achse ist die Mittelsenkrechte von [AA′].", ["Die Achse ist von A und A′ gleich weit entfernt."]],
        ["Ein Dreieck wird gespiegelt. Was ändert sich?", ["*der Drehsinn: Die Ecken laufen andersherum", "die Länge der Seiten", "die Größe der Winkel", "der Flächeninhalt"], "Seiten, Winkel und Fläche bleiben gleich. Nur der Umlaufsinn dreht sich um.", ["Lies die Ecken A, B, C beim Spiegelbild im Kreis herum."]],
        ["Ein Kreis wird gespiegelt und liegt danach genau wieder auf sich selbst. Was weißt du über die Achse?", ["Sie berührt den Kreis nur.", "Sie liegt neben dem Kreis.", "*Sie geht durch den Mittelpunkt."], "Der Mittelpunkt muss bleiben, wo er ist. Also liegt er auf der Achse.", ["Wo muss der Mittelpunkt nach dem Spiegeln sein?"]],
      ],
    },

    // ---------- 8: Winkel zeichnen (schwer) ----------
    {
      titel: "Winkel zeichnen", min: 8,
      info: "Lies genau, welcher Punkt der Scheitel ist.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6j.svg\" alt=\"Vier Skizzen von Winkeln. A: Scheitel S, P rechts, R links oben, 120 Grad. B: Scheitel S, P rechts, R rechts oben, 60 Grad. C: Scheitel P, S rechts, R links oben, 120 Grad. D: Scheitel S, R rechts, P links oben, 120 Grad.\">Welche Skizze zeigt ∢PSR = 120°?", ["*A", "B", "C", "D"], "S ist der Scheitel, und von P aus gegen den Uhrzeigersinn kommst du nach 120° zu R.", ["Der Buchstabe in der Mitte ist der Scheitel.", "Von P nach R musst du gegen den Uhrzeigersinn drehen."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6j.svg\" alt=\"Vier Skizzen von Winkeln. A: Scheitel S, P rechts, R links oben, 120 Grad. B: Scheitel S, P rechts, R rechts oben, 60 Grad. C: Scheitel P, S rechts, R links oben, 120 Grad. D: Scheitel S, R rechts, P links oben, 120 Grad.\">In welcher Skizze ist der falsche Punkt der Scheitel?", ["A", "B", "*C", "D"], "Dort ist P der Scheitel. Bei ∢PSR muss es S sein.", ["Welcher Punkt steht dort, wo sich die Schenkel treffen?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6j.svg\" alt=\"Vier Skizzen von Winkeln. A: Scheitel S, P rechts, R links oben, 120 Grad. B: Scheitel S, P rechts, R rechts oben, 60 Grad. C: Scheitel P, S rechts, R links oben, 120 Grad. D: Scheitel S, R rechts, P links oben, 120 Grad.\">Wie groß ist ∢PSR in der Skizze D? Dreh von P aus gegen den Uhrzeigersinn.", "§240|°", "Der Bogen in D geht von R nach P und hat 120°. Von P nach R ist es der Rest: 360° − 120° = 240°", ["Der eingezeichnete Bogen geht von R nach P."]],
        ["Du sollst einen Winkel mit 205° zeichnen. Wie groß ist der Winkel, den du dafür auf der anderen Seite anträgst?", "§155|°", "360° − 205° = 155°", ["Dein Geodreieck geht nur bis 180°."]],
        ["Eine Leiter lehnt an einer senkrechten Mauer. Zwischen Leiter und Mauer sind es 20°. Welchen Winkel hat die Leiter mit dem waagrechten Boden?", "§70|°", "Im Bild unten: Eine Senkrechte zum Boden durch den Fuß der Leiter ist parallel zur Mauer. Von 90° fehlen 20°, es bleiben 70°.", ["Die Mauer steht senkrecht auf dem Boden.", "Denk dir die Mauer an den Fuß der Leiter verschoben."]],
      ],
    },

    // ---------- 9: Schräge Achse (schwer) ----------
    {
      titel: "Schräge Achse", min: 9,
      info: "Auch hier gehst du senkrecht zur Achse. Auf Kästchenpapier kannst du die Kästchen zählen.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6m.svg\" alt=\"Kästchenpapier mit der schrägen Achse a, die 2 Kästchen nach rechts und 1 nach oben geht. Der Punkt P liegt über der Achse. Darunter liegen vier Punkte A, B, C und D. Von P zu B geht es 2 nach rechts und 4 nach unten.\">P wird an der Achse a gespiegelt. Welcher Punkt ist der Bildpunkt?", ["A", "*B", "C", "D"], "Die Achse geht 2 nach rechts und 1 nach oben. Senkrecht dazu geht es 1 nach rechts und 2 nach unten. Nach einmal bist du auf der Achse, nach zweimal bei B.", ["Gerade nach unten ist falsch, weil die Achse schräg liegt.", "Der Weg muss senkrecht zur Achse sein und auf beiden Seiten gleich lang."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6m.svg\" alt=\"Kästchenpapier mit der schrägen Achse a, die 2 Kästchen nach rechts und 1 nach oben geht. Der Punkt P liegt über der Achse. Darunter liegen vier Punkte A, B, C und D. Von P zu B geht es 2 nach rechts und 4 nach unten.\">Welcher Punkt liegt gerade unter P, ist aber nicht der Bildpunkt?", ["*A", "B", "C", "D"], "A liegt genau unter P. Der Weg dorthin steht aber nicht senkrecht auf der Achse.", ["Welcher Punkt hat denselben x-Wert wie P?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6n.svg\" alt=\"Koordinatensystem mit der schrägen Achse a durch (0 | 0), (1 | 1) und (2 | 2). A liegt bei (4 | 1), B bei (5 | 3) und C bei (2 | 2) auf der Achse.\">A wird an der schrägen Achse gespiegelt. Wo liegt A′?", "§(1|4)", "Bei dieser Achse vertauschen sich x und y: A′(1 | 4)", ["Dreh dein Heft so, dass die Achse senkrecht steht.", "Aus 4 nach rechts und 1 nach oben wird 1 nach rechts und 4 nach oben."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6n.svg\" alt=\"Koordinatensystem mit der schrägen Achse a durch (0 | 0), (1 | 1) und (2 | 2). A liegt bei (4 | 1), B bei (5 | 3) und C bei (2 | 2) auf der Achse.\">B wird an der schrägen Achse gespiegelt. Wo liegt B′?", "§(3|5)", "x und y vertauschen sich: B′(3 | 5)", ["Was passiert bei dieser Achse mit x und y?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-6n.svg\" alt=\"Koordinatensystem mit der schrägen Achse a durch (0 | 0), (1 | 1) und (2 | 2). A liegt bei (4 | 1), B bei (5 | 3) und C bei (2 | 2) auf der Achse.\">Wo liegt der Bildpunkt von C?", "§(2|2)", "C liegt auf der Achse und bleibt, wo er ist: (2 | 2)", ["Liegt C auf der Achse?"]],
      ],
    },

    // ---------- 10: Winkel-Rätsel (schwer) ----------
    {
      titel: "Winkel-Rätsel", min: 9,
      info: "Zeichne jede Aufgabe auf und trag ein, was du weißt.",
      aufgaben: [
        ["Ein Papierstreifen wird gefaltet. An der Kante liegen dann dreimal nebeneinander: α, noch einmal α und ein Winkel mit 64°. Zusammen sind es 180°. Wie groß ist α?", "§58|°", "180° − 64° = 116° und 116° : 2 = 58°", ["Zieh zuerst die 64° ab."]],
        ["Die Winkelhalbierende teilt einen Winkel mit 76° in zwei gleiche Teile. Wie groß ist ein Teil?", "§38|°", "76° : 2 = 38°", ["Winkelhalbierende heißt: Der Winkel wird halbiert."]],
        ["Drei Geraden gehen durch einen Punkt. Zwei Winkel, die nebeneinander liegen, haben 35° und 85°. Wie groß ist der dritte daneben?", "§60|°", "180° − 35° − 85° = 60°", ["Drei nebeneinander liegende Winkel bilden eine gerade Linie."]],
        ["Um einen Punkt liegen fünf Winkel. Vier davon haben 70°, 90°, 65° und 50°. Wie groß ist der fünfte?", "§85|°", "70° + 90° + 65° + 50° = 275° und 360° − 275° = 85°", ["Einmal ganz herum sind es 360°."]],
        ["Um wie viel Grad dreht sich der große Zeiger einer Uhr in 25 Minuten?", "§150|°", "In 5 Minuten sind es 30°. 5 · 30° = 150°", ["In 60 Minuten sind es 360°. Wie viele sind es in 5 Minuten?"]],
      ],
    },
  ],
});

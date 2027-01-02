/* Grundwissentest Mathematik 9, Kachel 4: Dreiecke und Vierecke

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Dreiecke und Vierecke",
  bild: "bilder/mathe/vie8.svg",
  info: "Konstruieren, Eigenschaften, Ortslinien",
  material: "Papier, Bleistift, Geodreieck und Zirkel. Kein Taschenrechner!",
  start: "In jedem Test zeichnest du ein Dreieck oder ein Viereck. Mach dir zuerst eine Skizze und trag ein, was du kennst.",
  videos: [
    ["Seiten und Winkel im Dreieck", "qEE-EIEwQos", "7:49"],
    ["Dreieck aus drei Seiten", "uo52W9ft2ew", "4:56"],
    ["Dreieck aus zwei Seiten und Winkel", "EF8msYX3hac", "4:37"],
    ["Dreieck aus Seite und zwei Winkeln", "r7kbTR4-g48", "3:46"],
    ["Trapeze", "es5nEvEnpGs", "5:53"],
    ["Drachenvierecke", "nSU59qKALr8", "5:41"],
    ["Parallelogramme", "SZZO4A9LY48", "4:43"],
    ["Mittelsenkrechte", "5ZyYCBrcbMs", "3:55"],
    ["Satz des Thales", "Fdx6cQaCVbE", "4:26"],
  ],

  wissen: {
    bild: "g9-4z.svg",
    alt: "Sechs Vierecke mit roten Symmetrieachsen: Quadrat mit vier Achsen, Rechteck mit zwei, Raute mit zwei, Parallelogramm ohne Achse, Drachenviereck mit einer, gleichschenkliges Trapez mit einer",
    text: [
      "<b>Seiten und Winkel:</b> Der längsten Seite liegt der größte Winkel gegenüber, der kürzesten Seite der kleinste.",
      "<b>Dreiecksungleichung:</b> Zwei Seiten sind zusammen immer länger als die dritte.",
      "<b>Raute und Parallelogramm:</b> Die Diagonalen halbieren sich. Bei der Raute stehen sie auch senkrecht aufeinander.",
      "<b>Drachenviereck:</b> Eine Diagonale ist Symmetrieachse. Trapez: Zwei Seiten sind parallel.",
      "<b>Mittelsenkrechte:</b> alle Punkte, die von A und B gleich weit entfernt sind. <b>Winkelhalbierende:</b> alle Punkte, die von beiden Schenkeln gleich weit entfernt sind.",
      "<b>Thaleskreis:</b> Liegt C auf dem Kreis über [AB], ist der Winkel bei C 90° groß.",
    ],
  },

  reihen: [
    // ---------- 1: Vierecke erkennen (leicht) ----------
    {
      titel: "Vierecke erkennen", min: 6,
      info: "Gleich viele Striche auf zwei Seiten heißt: Die Seiten sind gleich lang.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-4a.svg\" alt=\"Vier Vierecke. A: oben zwei kurze, unten zwei lange gleiche Seiten. B: vier gleich lange Seiten, schiefe Winkel. C: unten und oben parallel, links und rechts gleich lang. D: gegenüberliegende Seiten gleich lang und parallel.\">Welches Viereck ist eine Raute?", ["A", "*B", "C", "D"], "Bei B sind alle vier Seiten gleich lang.", ["Bei einer Raute sind alle vier Seiten gleich lang."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-4a.svg\" alt=\"Vier Vierecke. A: oben zwei kurze, unten zwei lange gleiche Seiten. B: vier gleich lange Seiten, schiefe Winkel. C: unten und oben parallel, links und rechts gleich lang. D: gegenüberliegende Seiten gleich lang und parallel.\">Bei welchem Viereck sind nur zwei Seiten parallel?", ["A", "B", "*C", "D"], "C ist ein Trapez. Nur oben und unten sind parallel.", ["Bei einem sind es zwei Paare, bei einem gar keines. Welches bleibt?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-4a.svg\" alt=\"Vier Vierecke. A: oben zwei kurze, unten zwei lange gleiche Seiten. B: vier gleich lange Seiten, schiefe Winkel. C: unten und oben parallel, links und rechts gleich lang. D: gegenüberliegende Seiten gleich lang und parallel.\">Welches Viereck hat keine Symmetrieachse?", ["A", "B", "C", "*D"], "Ein Parallelogramm kannst du nicht so falten, dass beide Hälften aufeinanderliegen.", ["Falte in Gedanken."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-4a.svg\" alt=\"Vier Vierecke. A: oben zwei kurze, unten zwei lange gleiche Seiten. B: vier gleich lange Seiten, schiefe Winkel. C: unten und oben parallel, links und rechts gleich lang. D: gegenüberliegende Seiten gleich lang und parallel.\">Bei welchem Viereck geht die einzige Symmetrieachse durch zwei Ecken?", ["*A", "B", "C", "D"], "Beim Drachenviereck A ist eine Diagonale die Achse. Bei C liegt die Achse zwischen den Ecken.", ["Zwei Vierecke haben genau eine Achse: A und C."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-4a.svg\" alt=\"Vier Vierecke. A: oben zwei kurze, unten zwei lange gleiche Seiten. B: vier gleich lange Seiten, schiefe Winkel. C: unten und oben parallel, links und rechts gleich lang. D: gegenüberliegende Seiten gleich lang und parallel.\">Wie viele Symmetrieachsen hat Viereck B?", "§2", "Bei der Raute sind beide Diagonalen Symmetrieachsen: 2", ["Falte an den Diagonalen."]],
      ],
    },

    // ---------- 2: Seiten und Winkel (leicht) ----------
    {
      titel: "Seiten und Winkel", min: 6,
      info: "Der größte Winkel liegt der längsten Seite gegenüber.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-4b.svg\" alt=\"Dreieck mit den Winkeln 75° bei A, 45° bei B und 60° bei C. Die Seite a liegt A gegenüber, b liegt B gegenüber, c liegt C gegenüber.\">Welche Seite ist am längsten?", ["*a", "b", "c"], "a liegt dem größten Winkel gegenüber, 75°.", ["Such den größten Winkel und geh auf die andere Seite des Dreiecks."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-4b.svg\" alt=\"Dreieck mit den Winkeln 75° bei A, 45° bei B und 60° bei C. Die Seite a liegt A gegenüber, b liegt B gegenüber, c liegt C gegenüber.\">Ordne die Seiten. Welche Reihenfolge stimmt?", ["*b < c < a", "a < c < b", "b < a < c", "c < b < a"], "45° < 60° < 75°, also b < c < a", ["Ordne zuerst die Winkel der Größe nach."]],
        ["In einem Dreieck ist α = 62° und β = 15°. Welche Seite ist am längsten?", ["a", "b", "*c"], "γ = 180° − 62° − 15° = 103° ist der größte Winkel, also ist c am längsten.", ["Rechne zuerst γ aus."]],
        ["Ein Dreieck hat die Seiten a = 6 cm, b = 8 cm und c = 5 cm. Welcher Winkel ist am größten?", ["α", "*β", "γ"], "b ist die längste Seite, und β liegt b gegenüber.", ["Welcher Winkel liegt der Seite mit 8 cm gegenüber?"]],
        ["Gibt es ein Dreieck mit a = 7 cm, b = 5 cm, α = 40° und β = 85°?", ["ja", "*nein"], "a ist länger als b. Dann müsste α größer als β sein.", ["Vergleiche die Seiten und die Winkel, die ihnen gegenüberliegen."]],
      ],
    },

    // ---------- 3: Gibt es dieses Dreieck? (leicht) ----------
    {
      titel: "Gibt es dieses Dreieck?", min: 6,
      info: "Zwei Seiten müssen zusammen länger sein als die dritte.",
      aufgaben: [
        ["Kann man aus drei Stäben mit 3 cm, 4 cm und 8 cm ein Dreieck legen?", ["ja", "*nein"], "3 + 4 = 7, das ist kürzer als 8.", ["Leg die beiden kurzen Stäbe in Gedanken an den langen."]],
        ["Welche drei Längen ergeben ein Dreieck?", ["2 cm, 5 cm, 7 cm", "4 cm, 4 cm, 9 cm", "1 cm, 3 cm, 6 cm", "*5 cm, 6 cm, 10 cm"], "5 + 6 = 11, das ist länger als 10.", ["Zähle immer die beiden kürzeren Seiten zusammen."]],
        ["Zwei Seiten sind 4 cm und 9 cm lang. Die dritte hat eine ganze Zahl an Zentimetern. Wie lang ist sie mindestens?", "§6|cm", "4 + 5 = 9 reicht gerade nicht. Mit 6 cm klappt es: 4 + 6 = 10 > 9", ["Die 9 cm lange Seite muss kürzer sein als die beiden anderen zusammen."]],
        ["Zwei Seiten sind 4 cm und 9 cm lang. Die dritte hat eine ganze Zahl an Zentimetern. Wie lang ist sie höchstens?", "§12|cm", "Sie muss kürzer als 4 + 9 = 13 sein, also höchstens 12 cm.", ["Die dritte Seite ist kürzer als die beiden anderen zusammen."]],
        ["Ein gleichschenkliges Dreieck hat die Seiten 4 cm und 9 cm. Wie groß ist sein Umfang?", "§22|cm", "4 cm, 4 cm und 9 cm geht nicht. Also 9 + 9 + 4 = 22", ["Welche Seite kommt zweimal vor? Probiere beide Möglichkeiten."]],
      ],
    },

    // ---------- 4: Dreiecke konstruieren (mittel) ----------
    {
      titel: "Dreiecke konstruieren", min: 8,
      schritte: [
        {
          art: "paare", titel: "Was ist gegeben?",
          info: "S steht für eine Seite, W für einen Winkel. Die Reihenfolge ist die im Dreieck.",
          paare: [
            ["a = 4 cm, b = 5 cm, c = 6 cm", "SSS"],
            ["b = 5 cm, c = 7 cm, α = 40°", "SWS"],
            ["c = 6 cm, α = 50°, β = 60°", "WSW"],
          ],
          hilfe: [
            "SWS heißt: zwei Seiten und der Winkel dazwischen.",
            "Der Winkel α liegt bei A, zwischen den Seiten b und c.",
          ],
        },
        {
          info: "Mach dir zu jeder Frage eine kleine Skizze mit A, B und C.",
          aufgaben: [
            ["Gegeben sind a = b = 4 cm und γ = 80°. Was zeichnest du zuerst?", ["die Strecke [AB] mit 4 cm", "*in C den Winkel 80° und auf beiden Schenkeln 4 cm", "einen Kreis um A mit 4 cm"], "a und b treffen sich in C. Mit dem Winkel dort hast du sofort A und B.", ["Bei welcher Ecke liegt γ?"]],
            ["Gegeben sind b = 5 cm, α = 30° und γ = 95°. Wie groß ist der dritte Winkel?", "§55|°", "180° − 30° − 95° = 55°", ["Alle drei Winkel sind zusammen 180° groß."]],
            ["Gegeben sind c = 6 cm, α = 50° und γ = 70°. Was hilft dir beim Zeichnen?", ["zuerst a ausrechnen", "*zuerst β ausrechnen", "einen Kreis um C zeichnen"], "An der Seite c liegen α und β. Mit β = 60° zeichnest du wie bei WSW.", ["Welche Winkel liegen an der Seite [AB]?"]],
            ["Von einem Dreieck kennst du nur α = 60°, β = 70° und γ = 50°. Kannst du genau ein Dreieck zeichnen?", ["ja", "*nein"], "Die Winkel legen nur die Form fest. Es gibt große und kleine Dreiecke mit diesen Winkeln.", ["Fehlt etwas, das die Größe festlegt?"]],
          ],
        },
      ],
    },

    // ---------- 5: Raute und Drachenviereck (mittel) ----------
    {
      titel: "Raute und Drachenviereck", min: 7,
      info: "Nutze, welche Seiten gleich lang sind.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-4c.svg\" alt=\"Strecke AC mit 6 cm. Um A und um C ist je ein Kreisbogen mit 4 cm gezeichnet. Die Bögen schneiden sich unten in B und oben in D. Gestrichelt: die Raute ABCD.\">Von der Raute ABCD kennst du A, C und die Seitenlänge 4 cm. Warum helfen die beiden Kreisbögen?", ["B und D sind 4 cm voneinander entfernt.", "Die Bögen sind gleich lang wie [AC].", "*B und D sind von A und von C 4 cm entfernt."], "Jeder Punkt auf dem Bogen um A ist 4 cm von A entfernt. Im Schnittpunkt passt auch der Abstand zu C.", ["Wie weit ist jeder Punkt auf dem blauen Bogen von A entfernt?"]],
        ["Eine Raute hat den Umfang 26 cm. Wie lang ist eine Seite?", "§6,5|cm", "26 : 4 = 6,5", ["Alle vier Seiten sind gleich lang."]],
        ["Ein Drachenviereck hat den Umfang 26 cm. Zwei Seiten sind je 5 cm lang. Wie lang ist jede der beiden anderen?", "§8|cm", "26 − 2 · 5 = 16 und 16 : 2 = 8", ["Immer zwei Seiten sind gleich lang."]],
        ["Im Drachenviereck ABCD ist AC die Symmetrieachse. Welche Seiten sind gleich lang?", ["[AB] und [BC]", "[AB] und [CD]", "*[AB] und [AD]", "[AC] und [BD]"], "Beim Falten an AC kommt B auf D. Also liegt [AB] auf [AD].", ["Auf welchen Punkt kommt B beim Falten an AC?"]],
        ["Im Drachenviereck ABCD ist AC die Symmetrieachse, α = 70° und γ = 50°. Wie groß ist β?", "§120|°", "β und δ sind gleich groß: (360° − 70° − 50°) : 2 = 120°", ["Alle vier Winkel sind zusammen 360° groß. β = δ"]],
      ],
    },

    // ---------- 6: Trapez und Parallelo­gramm (mittel) ----------
    {
      titel: "Trapez und Parallelo­gramm", min: 7,
      info: "Skizziere die Figur und trag ein, was du kennst.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-4d.svg\" alt=\"Gleichschenkliges Trapez ABCD mit senkrechter Symmetrieachse. Die Seite AB unten ist 8 cm lang, die Seite CD oben 4 cm.\">Wie lang ist das Stück von A bis genau unter D?", "§2|cm", "Links und rechts bleibt gleich viel übrig: (8 − 4) : 2 = 2", ["Zieh die obere Seite von der unteren ab. Der Rest verteilt sich auf beide Seiten."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-4d.svg\" alt=\"Gleichschenkliges Trapez ABCD mit senkrechter Symmetrieachse. Die Seite AB unten ist 8 cm lang, die Seite CD oben 4 cm.\">Der Winkel bei A hat 65°. Wie groß ist der Winkel bei B?", "§65|°", "An der Achse gespiegelt liegt B auf A, also auch 65°", ["Falte an der roten Achse."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-4d.svg\" alt=\"Gleichschenkliges Trapez ABCD mit senkrechter Symmetrieachse. Die Seite AB unten ist 8 cm lang, die Seite CD oben 4 cm.\">Der Winkel bei A hat 65°. Wie groß ist der Winkel bei D?", "§115|°", "AB und CD sind parallel: 180° − 65° = 115°", ["Die Winkel bei A und D ergeben zusammen 180°."]],
        ["Ein Parallelogramm ABCD hat den Umfang 24 cm, [AB] ist 7 cm lang. Wie lang ist [BC]?", "§5|cm", "24 : 2 = 12 und 12 − 7 = 5", ["Zwei benachbarte Seiten sind zusammen der halbe Umfang."]],
        ["Von einem Parallelogramm ABCD sind A, B und D gezeichnet, [AB] hat 5 cm und [AD] 3 cm. Wie findest du C?", ["*Kreis um B mit 3 cm, Kreis um D mit 5 cm", "Kreis um B mit 5 cm, Kreis um D mit 3 cm", "Kreis um A mit 8 cm"], "[BC] ist so lang wie [AD], also 3 cm. [DC] ist so lang wie [AB], also 5 cm.", ["Gegenüberliegende Seiten sind gleich lang."]],
      ],
    },

    // ---------- 7: Alle Punkte, die … (mittel) ----------
    {
      titel: "Alle Punkte, die …", min: 7,
      info: "Die blauen Linien zeigen alle Punkte mit einer bestimmten Eigenschaft.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-4e.svg\" alt=\"Vier Zeichnungen mit blauen Linien. A: ein Winkel, blau ist die Linie genau in der Mitte zwischen den Schenkeln. B: ein Kreis um M. C: eine Gerade genau in der Mitte zwischen A und B, senkrecht zur Strecke. D: zwei Parallelen zur Geraden g, eine auf jeder Seite.\">Welche Zeichnung zeigt alle Punkte, die von A und B gleich weit entfernt sind?", ["A", "B", "*C", "D"], "Das ist die Mittelsenkrechte zur Strecke [AB].", ["In welcher Zeichnung gibt es A und B?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-4e.svg\" alt=\"Vier Zeichnungen mit blauen Linien. A: ein Winkel, blau ist die Linie genau in der Mitte zwischen den Schenkeln. B: ein Kreis um M. C: eine Gerade genau in der Mitte zwischen A und B, senkrecht zur Strecke. D: zwei Parallelen zur Geraden g, eine auf jeder Seite.\">Welche Zeichnung zeigt alle Punkte, die von zwei Schenkeln gleich weit entfernt sind?", ["*A", "B", "C", "D"], "Das ist die Winkelhalbierende.", ["Ein Schenkel ist eine der Linien, die einen Winkel einschließen."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-4e.svg\" alt=\"Vier Zeichnungen mit blauen Linien. A: ein Winkel, blau ist die Linie genau in der Mitte zwischen den Schenkeln. B: ein Kreis um M. C: eine Gerade genau in der Mitte zwischen A und B, senkrecht zur Strecke. D: zwei Parallelen zur Geraden g, eine auf jeder Seite.\">Ein Weg soll überall genau 2 m von einer geraden Mauer g entfernt sein. Welche Zeichnung zeigt, wo er liegen kann?", ["A", "B", "C", "*D"], "Das Parallelenpaar: eine Linie auf jeder Seite der Mauer.", ["Der Weg kann auf beiden Seiten liegen."]],
        ["Ein Brunnen soll von drei Häusern gleich weit entfernt sein. Die Häuser stehen nicht in einer Reihe. Wo baust du ihn?", ["am Schnittpunkt der Winkelhalbierenden", "*am Schnittpunkt der Mittelsenkrechten", "in der Mitte zwischen zwei Häusern"], "Auf jeder Mittelsenkrechten sind zwei Häuser gleich weit weg. Im Schnittpunkt gilt das für alle drei.", ["Wo sind zwei der Häuser gleich weit entfernt?"]],
        ["Ein Schatz liegt genau 3 m von einer Eiche und gleich weit von zwei Felsen entfernt. An wie vielen Stellen kann er höchstens liegen?", "§2", "Ein Kreis und eine Gerade schneiden sich in höchstens 2 Punkten.", ["Kreis um die Eiche und Mittelsenkrechte zwischen den Felsen"]],
      ],
    },

    // ---------- 8: Thaleskreis (schwer) ----------
    {
      titel: "Thaleskreis", min: 8,
      info: "C liegt auf dem Halbkreis über [AB].",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-4f.svg\" alt=\"Halbkreis über der Strecke AB mit 10 cm. C liegt auf dem Halbkreis, die Höhe von C auf AB ist 4 cm lang.\">Wie groß ist der Winkel bei C?", "§90|°", "Nach dem Satz des Thales ist der Winkel bei C immer 90° groß.", ["Was gilt für alle Punkte auf diesem Kreis?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-4f.svg\" alt=\"Halbkreis über der Strecke AB mit 10 cm. C liegt auf dem Halbkreis, die Höhe von C auf AB ist 4 cm lang.\">Wie groß ist der Flächeninhalt des Dreiecks?", "§20|cm²", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 10 · 4 = 20", ["Grundseite mal Höhe, geteilt durch 2"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-4f.svg\" alt=\"Halbkreis über der Strecke AB mit 10 cm. C liegt auf dem Halbkreis, die Höhe von C auf AB ist 4 cm lang.\">C darf auf dem Halbkreis wandern. Wie hoch kann das Dreieck höchstens werden?", "§5|cm", "In der Mitte ist die Höhe so lang wie der Radius: 10 : 2 = 5", ["Am höchsten ist es genau über der Mitte von [AB]."]],
        ["C liegt auf dem Thaleskreis über [AB], und α ist 28° groß. Wie groß ist β?", "§62|°", "γ = 90°, also β = 90° − 28° = 62°", ["α und β sind zusammen 90° groß."]],
        ["C liegt außerhalb des Kreises über [AB]. Was gilt dann für den Winkel bei C?", ["Er ist genau 90°.", "*Er ist kleiner als 90°.", "Er ist größer als 90°."], "Je weiter C weg ist, desto spitzer wird der Winkel.", ["Stell dir vor, C rückt ganz weit weg."]],
      ],
    },

    // ---------- 9: Stimmt das? (schwer) ----------
    {
      titel: "Stimmt das?", min: 9,
      schritte: [
        {
          art: "ordnen", titel: "Wahr oder falsch?",
          info: "Ein einziges Gegenbeispiel genügt für „falsch“.",
          gruppen: ["wahr", "falsch"],
          dinge: [
            ["Jedes Quadrat ist eine Raute.", 0],
            ["Jedes Trapez hat eine Symmetrieachse.", 1],
            ["Jedes Rechteck ist ein Parallelogramm.", 0],
            ["Jede Raute ist ein Quadrat.", 1],
            ["Die Diagonalen einer Raute stehen senkrecht aufeinander.", 0],
            ["Jedes Drachenviereck hat parallele Seiten.", 1],
          ],
          hilfe: [
            "Zeichne zu jeder Aussage ein besonders schiefes Viereck.",
          ],
        },
        {
          info: "Welche Figur ist gemeint?",
          aufgaben: [
            ["Sie ist punktsymmetrisch, hat aber keine Symmetrieachse.", ["Raute", "*Parallelogramm", "Drachenviereck", "gleichseitiges Dreieck"], "Dreht man ein Parallelogramm um 180°, liegt es wieder auf sich selbst. Falten klappt nicht.", ["Bei welcher Figur helfen nur Drehungen?"]],
            ["Sie hat genau eine Symmetrieachse, und die geht durch keine Ecke.", ["Drachenviereck", "Rechteck", "gleichschenkliges Dreieck", "*gleichschenkliges Trapez"], "Die Achse geht durch die Mitten der beiden parallelen Seiten.", ["Beim Drachenviereck geht die Achse durch zwei Ecken."]],
            ["Die Diagonalen sind gleich lang und halbieren sich. Was ist das Viereck auf jeden Fall?", ["ein Quadrat", "*ein Rechteck", "eine Raute", "ein Drachenviereck"], "Ein Quadrat ist es nur, wenn die Diagonalen auch senkrecht aufeinander stehen.", ["Zeichne zwei gleich lange Diagonalen, die sich schräg in der Mitte schneiden."]],
            ["Wie viele Symmetrieachsen hat ein gleichseitiges Dreieck?", "§3", "Durch jede Ecke geht eine Achse: 3", ["Falte durch jede Ecke."]],
          ],
        },
      ],
    },

    // ---------- 10: Knobeln mit Umfang und Fläche (schwer) ----------
    {
      titel: "Knobeln mit Umfang und Fläche", min: 9,
      info: "Nenn eine Länge x oder probiere geschickt.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-4g.svg\" alt=\"Quadrat, mit zwei senkrechten Linien in drei gleich große Rechtecke geteilt\">Jedes der drei Rechtecke hat den Umfang 24 cm. Wie lang ist eine Seite des Quadrats?", "§9|cm", "Jedes Rechteck ist x breit und 3x hoch: 8x = 24, also x = 3. Die Seite ist 3 · 3 = 9 cm lang.", ["Die lange Seite ist dreimal so lang wie die kurze.", "Umfang eines Rechtecks: x + 3x + x + 3x"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-4g.svg\" alt=\"Quadrat, mit zwei senkrechten Linien in drei gleich große Rechtecke geteilt\">Jedes der drei Rechtecke hat den Umfang 24 cm. Wie groß ist die Fläche des Quadrats?", "§81|cm²", "Die Seite ist 9 cm lang: 9 · 9 = 81", ["Rechne zuerst die Seitenlänge aus."]],
        ["Ein Rechteck ist viermal so lang wie breit und hat den Umfang 40 cm. Wie groß ist seine Fläche?", "§64|cm²", "10x = 40, also x = 4. 4 · 16 = 64", ["Die Breite ist x, die Länge 4x."]],
        ["Ein Quadrat und ein gleichseitiges Dreieck haben denselben Umfang. Eine Seite des Dreiecks ist 8 cm lang. Wie lang ist eine Seite des Quadrats?", "§6|cm", "3 · 8 = 24 und 24 : 4 = 6", ["Rechne den Umfang des Dreiecks aus."]],
        ["Ein gleichschenkliges Trapez hat den Umfang 30 cm. Die parallelen Seiten sind 11 cm und 5 cm lang. Wie lang ist ein Schenkel?", "§7|cm", "30 − 11 − 5 = 14 und 14 : 2 = 7", ["Beide Schenkel sind gleich lang."]],
      ],
    },
  ],
});

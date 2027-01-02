/* Jahrgangsstufentest Mathematik 8 II/III, Kachel 4: Winkel

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Winkel",
  bild: "bilder/mathe/jst-winkel.svg",
  info: "Dreiecke, Vierecke, Parallelen",
  material: "Papier und Stift. Kein Taschenrechner!",
  start: "Miss hier nichts nach, rechne! Zeichnungen im Test sind oft nicht maßstabsgetreu, und Messen bringt keinen Punkt.",
  videos: [
    ["Parallele Geraden", "fTHZTnOJvRI", "2:12"],
    ["Winkel an parallelen Geraden", "rXfkDDOHoFQ", "5:37"],
    ["Innenwinkel im Dreieck", "3YwxV4rPDyg", "3:30"],
    ["Außenwinkel", "RIm6exw6ARA", "1:49"],
    ["Innenwinkel im Viereck", "IvFUfmGiVok", "1:27"],
  ],

  wissen: {
    bild: "j8-4z.svg",
    alt: "Drei Zeichnungen mit parallelen Geraden. F-Form: zwei Stufenwinkel, beide heißen α. Z-Form: zwei Wechselwinkel, beide heißen α. U-Form: α und β ergeben zusammen 180°.",
    text: [
      "<b>Dreieck:</b> Alle drei Innenwinkel ergeben zusammen 180°. <b>Viereck:</b> Alle vier ergeben 360°.",
      "<b>Gleichschenkliges Dreieck:</b> Die beiden Basiswinkel sind gleich groß.",
      "<b>Nebenwinkel</b> ergeben zusammen 180°. <b>Scheitelwinkel</b> liegen sich gegenüber und sind gleich groß.",
      "<b>An parallelen Geraden</b> sind Stufenwinkel gleich groß (F-Form) und Wechselwinkel gleich groß (Z-Form). Zwei Winkel in der U-Form ergeben zusammen 180°.",
      "<b>Umgekehrt:</b> Sind zwei Stufenwinkel verschieden groß, dann sind die Geraden nicht parallel.",
      "<b>Außenwinkel:</b> Er ist so groß wie die beiden Innenwinkel zusammen, die nicht neben ihm liegen.",
    ],
  },

  reihen: [
    // ---------- 1: Winkelsummen (leicht) ----------
    {
      titel: "Winkelsummen", min: 6,
      info: "Dreieck: 180°, Viereck: 360°. Rechne die fehlenden Winkel aus.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4a.svg\" alt=\"Dreieck mit den Winkeln 50°, 70° und γ\">Wie groß ist γ?", "§60|°", "180° − 50° − 70° = 60°", ["Zähle die beiden bekannten Winkel zusammen.", "180 − 120"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4b.svg\" alt=\"Gleichschenkliges Dreieck: Der Winkel an der Spitze hat 70°, gesucht ist der Basiswinkel α\">Das Dreieck ist gleichschenklig. Wie groß ist α?", "§55|°", "180° − 70° = 110° für beide Basiswinkel zusammen, also 110° : 2 = 55°", ["Die beiden unteren Winkel sind gleich groß."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4c.svg\" alt=\"Rechtwinkliges Dreieck mit einem Winkel von 20° und dem gesuchten Winkel γ\">Wie groß ist γ?", "§70|°", "180° − 90° − 20° = 70°", ["Das Zeichen mit dem Punkt bedeutet 90°."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4d.svg\" alt=\"Viereck mit den Winkeln 75°, 70°, 95° und γ\">Wie groß ist γ?", "§120|°", "360° − 75° − 70° − 95° = 360° − 240° = 120°", ["Im Viereck sind es zusammen 360°."]],
        ["In einem Dreieck ist α = 10°. Die Winkel β und γ sind gleich groß. Wie groß ist β?", "§85|°", "180° − 10° = 170° und 170° : 2 = 85°", ["β und γ sind zusammen 170° groß."]],
      ],
    },

    // ---------- 2: Winkel an Geraden (leicht) ----------
    {
      titel: "Winkel an Geraden", min: 6,
      info: "Nebenwinkel liegen nebeneinander, Scheitelwinkel liegen sich gegenüber.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4e.svg\" alt=\"Zwei Geraden schneiden sich. Ein Winkel hat 115°, der Winkel β liegt direkt daneben.\">Wie groß ist β?", "§65|°", "Nebenwinkel: 180° − 115° = 65°", ["Beide Winkel zusammen bilden eine gerade Linie."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4e.svg\" alt=\"Zwei Geraden schneiden sich. Ein Winkel hat 115°, der Winkel β liegt direkt daneben.\">Wie nennt man β und den Winkel mit 115°?", ["Scheitelwinkel", "Stufenwinkel", "Wechselwinkel", "*Nebenwinkel"], "Sie liegen direkt nebeneinander an einer Geraden.", ["Liegen sie nebeneinander oder gegenüber?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4f.svg\" alt=\"Zwei Geraden schneiden sich. Ein Winkel hat 115°, der Winkel γ liegt ihm gegenüber.\">Wie groß ist γ?", "§115|°", "Scheitelwinkel sind gleich groß: 115°", ["Die beiden Winkel liegen sich gegenüber."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4f.svg\" alt=\"Zwei Geraden schneiden sich. Ein Winkel hat 115°, der Winkel γ liegt ihm gegenüber.\">Wie nennt man γ und den Winkel mit 115°?", ["Nebenwinkel", "*Scheitelwinkel", "Stufenwinkel", "Wechselwinkel"], "Sie liegen sich am Schnittpunkt gegenüber.", ["Haben sie einen gemeinsamen Schenkel?"]],
        ["Zwei Nebenwinkel sind gleich groß. Wie groß ist jeder?", "§90|°", "180° : 2 = 90°", ["Zusammen sind es 180°."]],
      ],
    },

    // ---------- 3: Winkel an Parallelen (leicht) ----------
    {
      titel: "Winkel an Parallelen", min: 7,
      info: "Die Geraden g und h sind parallel. Such die Form eines F, eines Z oder eines U.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4g.svg\" alt=\"Parallele Geraden g und h mit einer dritten Geraden. Der Winkel rechts oben an h hat 72°, der Winkel α liegt rechts oben an g.\">Wie groß ist α?", "§72|°", "Stufenwinkel an Parallelen sind gleich groß: 72°", ["Fahre die Form eines F nach."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4h.svg\" alt=\"Parallele Geraden g und h mit einer dritten Geraden. Der Winkel links oben an h hat 128°, der Winkel β liegt rechts unten an g.\">Wie groß ist β?", "§128|°", "Wechselwinkel an Parallelen sind gleich groß: 128°", ["Fahre die Form eines Z nach."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4i.svg\" alt=\"Parallele Geraden g und h mit einer dritten Geraden. Der Winkel rechts oben an h hat 65°, der Winkel δ liegt rechts unten an g.\">Wie groß ist δ?", "§115|°", "U-Form: Beide Winkel ergeben zusammen 180°. 180° − 65° = 115°", ["Ist δ größer oder kleiner als 90°?", "Über δ liegt der Stufenwinkel zu 65°."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4j.svg\" alt=\"Parallele Geraden g und h. Der Winkel α liegt links oben an h. An g heißen die Winkel A rechts oben, B links oben, C links unten und D rechts unten.\">Welcher Winkel ist der Stufenwinkel zu α?", ["A", "*B", "C", "D"], "B liegt an g genau an derselben Stelle wie α an h: links oben.", ["α liegt links oben am Schnittpunkt."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4j.svg\" alt=\"Parallele Geraden g und h. Der Winkel α liegt links oben an h. An g heißen die Winkel A rechts oben, B links oben, C links unten und D rechts unten.\">Welcher Winkel ist der Wechselwinkel zu α?", ["A", "B", "C", "*D"], "D liegt auf der anderen Seite der dritten Geraden und wie α zwischen den Parallelen.", ["Der Scheitelwinkel von B ist der Wechselwinkel zu α."]],
      ],
    },

    // ---------- 4: Außenwinkel (mittel) ----------
    {
      titel: "Außenwinkel", min: 7,
      info: "Ein Außenwinkel entsteht, wenn du eine Seite verlängerst.",
      aufgaben: [
        ["Ein Außenwinkel ist 110° groß. Wie groß ist der Innenwinkel daneben?", "§70|°", "Nebenwinkel: 180° − 110° = 70°", ["Außenwinkel und Innenwinkel bilden eine gerade Linie."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4o.svg\" alt=\"Dreieck mit verlängerter Grundseite: links innen 45°, oben 80°, außen rechts der gesuchte Winkel δ\">Wie groß ist δ?", "§125|°", "Außenwinkel = Summe der beiden anderen Innenwinkel: 45° + 80° = 125°", ["Rechne zuerst den dritten Innenwinkel aus oder zähle gleich 45° und 80° zusammen."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4m.svg\" alt=\"Dreieck mit verlängerter Grundseite: links innen 60°, außen rechts 125°, oben der gesuchte Winkel γ\">Wie groß ist γ?", "§65|°", "60° + γ = 125°, also γ = 65°", ["Der Außenwinkel ist so groß wie 60° und γ zusammen."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4n.svg\" alt=\"Dreieck mit verlängerter Grundseite: oben 85°, außen rechts 140°, links innen der gesuchte Winkel α\">Wie groß ist α?", "§55|°", "α + 85° = 140°, also α = 55°", ["140° − 85°"]],
        ["Warum ist ein Außenwinkel so groß wie die beiden anderen Innenwinkel zusammen?", ["*Beide ergeben mit dem Innenwinkel daneben 180°.", "Außen ist immer doppelt so viel Platz.", "Alle Außenwinkel sind gleich groß."], "Nebenwinkel: Außenwinkel + β = 180°. Dreieck: α + γ + β = 180°. Also ist der Außenwinkel so groß wie α + γ.", ["Was ergeben Außenwinkel und β zusammen? Was ergeben α, β und γ zusammen?"]],
      ],
    },

    // ---------- 5: Dreieck und Parallelen (mittel) ----------
    {
      titel: "Dreieck und Parallelen", min: 8,
      info: "Die Geraden g und h sind parallel.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4p.svg\" alt=\"Dreieck zwischen den Parallelen g und h. Auf h liegt der Winkel 65°, an der Spitze auf g 80°. Links daneben an g liegt ε.\">Wie groß ist der dritte Winkel im Dreieck, der ohne Namen?", "§35|°", "180° − 65° − 80° = 35°", ["Nimm die Innenwinkelsumme im Dreieck."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4p.svg\" alt=\"Dreieck zwischen den Parallelen g und h. Auf h liegt der Winkel 65°, an der Spitze auf g 80°. Links daneben an g liegt ε.\">Wie groß ist ε?", "§35|°", "ε ist Wechselwinkel zum Dreieckswinkel links unten: 35°", ["Such das Z: Welcher Winkel an h ist Wechselwinkel zu ε?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4q.svg\" alt=\"Dreieck zwischen den Parallelen g und h. An der Spitze auf g liegen links 50° und rechts 60°. Gesucht sind die Winkel α und β an h.\">Wie groß ist α?", "§50|°", "α und 50° sind Wechselwinkel an Parallelen: α = 50°", ["Such das Z zwischen g und h."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4q.svg\" alt=\"Dreieck zwischen den Parallelen g und h. An der Spitze auf g liegen links 50° und rechts 60°. Gesucht sind die Winkel α und β an h.\">Wie groß ist β?", "§60|°", "β und 60° sind Wechselwinkel an Parallelen: β = 60°", ["Auch rechts gibt es ein Z, nur gespiegelt."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4q.svg\" alt=\"Dreieck zwischen den Parallelen g und h. An der Spitze auf g liegen links 50° und rechts 60°. Gesucht sind die Winkel α und β an h.\">Wie groß ist der Winkel im Dreieck oben an der Spitze?", "§70|°", "An der Geraden g: 180° − 50° − 60° = 70°", ["Die drei Winkel an g bilden zusammen eine gerade Linie."]],
      ],
    },

    // ---------- 6: Parallel oder nicht? (mittel) ----------
    {
      titel: "Parallel oder nicht?", min: 8,
      info: "Verlass dich nicht auf dein Auge. Begründe mit den Winkeln.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4k.svg\" alt=\"Die Geraden g und h werden von einer dritten Geraden geschnitten. Der Winkel rechts oben an h hat 62°, der Winkel rechts oben an g hat 58°.\">Sind g und h parallel?", ["ja", "*nein"], "Die Stufenwinkel 62° und 58° sind verschieden groß.", ["Was müsste für Stufenwinkel an Parallelen gelten?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4k.svg\" alt=\"Die Geraden g und h werden von einer dritten Geraden geschnitten. Der Winkel rechts oben an h hat 62°, der Winkel rechts oben an g hat 58°.\">Welche Begründung bekommt den Punkt?", ["Man sieht, dass g schräg ist.", "62° + 58° ist nicht 180°.", "*Die Stufenwinkel sind verschieden groß."], "Wären die Geraden parallel, müssten die Stufenwinkel gleich groß sein.", ["Wie heißen die beiden Winkel zueinander?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4l.svg\" alt=\"Die Geraden g und h werden von einer dritten Geraden geschnitten. Der Winkel rechts oben an h hat 68°, der Winkel rechts unten an g hat 112°.\">Sind g und h parallel?", ["*ja", "nein"], "112° + 68° = 180°. Der Nebenwinkel zu 112° ist 68° und damit genauso groß wie der Stufenwinkel an h.", ["Rechne den Nebenwinkel zu 112° aus."]],
        ["Zwei Geraden werden von einer dritten geschnitten. Zwei Wechselwinkel sind 47° und 74° groß. Was folgt daraus?", ["Die Geraden sind parallel.", "*Die Geraden sind nicht parallel.", "Die Geraden stehen senkrecht aufeinander."], "An Parallelen wären die Wechselwinkel gleich groß.", ["Was gilt für Wechselwinkel an Parallelen?"]],
        ["Zwei Stufenwinkel heißen 3x und 75°. Für welches x sind die Geraden parallel?", "§25|°", "3x = 75°, also x = 25°", ["Stufenwinkel müssen gleich groß sein."]],
      ],
    },

    // ---------- 7: Schritt für Schritt (mittel) ----------
    {
      titel: "Schritt für Schritt", min: 9,
      info: "Trag in Gedanken jeden Winkel ein, den du kennst. Dann findest du den nächsten.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4r.svg\" alt=\"Dreieck mit den Winkeln 40° links und 60° rechts. Eine Strecke teilt es von der Spitze aus. An der Grundseite liegen 75° und daneben δ, an der Spitze links ε und rechts φ.\">Wie groß ist δ?", "§105|°", "Nebenwinkel: 180° − 75° = 105°", ["δ liegt neben dem Winkel mit 75°."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4r.svg\" alt=\"Dreieck mit den Winkeln 40° links und 60° rechts. Eine Strecke teilt es von der Spitze aus. An der Grundseite liegen 75° und daneben δ, an der Spitze links ε und rechts φ.\">Wie groß ist ε?", "§35|°", "Im linken Dreieck: 180° − 40° − 105° = 35°", ["Schau nur das linke Dreieck an. δ hat 105°."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4r.svg\" alt=\"Dreieck mit den Winkeln 40° links und 60° rechts. Eine Strecke teilt es von der Spitze aus. An der Grundseite liegen 75° und daneben δ, an der Spitze links ε und rechts φ.\">Wie groß ist φ?", "§45|°", "Im rechten Dreieck: 180° − 75° − 60° = 45°", ["Schau nur das rechte Dreieck an."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4s.svg\" alt=\"Zwischen den Parallelen g und h liegt ein geknickter Streckenzug. An g hat der Winkel 35°, an h 40°, am Knick liegt φ.\">g und h sind parallel. Wie groß ist φ?", "§75|°", "Eine dritte Parallele durch den Knick teilt φ in zwei Wechselwinkel: 35° + 40° = 75°", ["Zeichne durch den Knick eine Parallele zu g.", "Jetzt gibt es oben und unten ein Z."]],
      ],
    },

    // ---------- 8: Winkel mit x (schwer) ----------
    {
      titel: "Winkel mit x", min: 9,
      info: "Stell eine Gleichung auf. Die Summe der Winkel kennst du.",
      aufgaben: [
        ["Die Winkel eines Dreiecks heißen x, 2x und 3x. Wie groß ist x?", "§30|°", "x + 2x + 3x = 6x = 180°, also x = 30°", ["Zusammen sind es 180°."]],
        ["Was für ein Dreieck ist das? Die Winkel heißen x, 2x und 3x.", ["*rechtwinklig", "gleichschenklig", "gleichseitig", "stumpfwinklig"], "x = 30°, also sind die Winkel 30°, 60° und 90° groß.", ["Rechne alle drei Winkel aus."]],
        ["Die Winkel eines Vierecks heißen x, 2x, 3x und 4x. Wie groß ist x?", "§36|°", "10x = 360°, also x = 36°", ["Im Viereck sind es zusammen 360°."]],
        ["In einem gleichschenkligen Dreieck ist jeder Basiswinkel viermal so groß wie der Winkel an der Spitze. Wie groß ist der Winkel an der Spitze?", "§20|°", "x + 4x + 4x = 9x = 180°, also x = 20°", ["Die Spitze hat x, jeder Basiswinkel 4x."]],
        ["In einem gleichschenkligen Dreieck ist ein Winkel 40° groß. Wie groß kann der größte Winkel sein? Gib beide Möglichkeiten an.", "§70;100", "Liegt 40° an der Spitze, sind die Basiswinkel (180° − 40°) : 2 = 70° groß. Ist 40° ein Basiswinkel, hat die Spitze 180° − 80° = 100°.", ["Die 40° können an der Spitze liegen oder an der Basis.", "Rechne beide Fälle aus."]],
      ],
    },

    // ---------- 9: Stimmt das? (schwer) ----------
    {
      titel: "Stimmt das?", min: 9,
      schritte: [
        {
          art: "ordnen", titel: "Wahr oder falsch?",
          info: "Mach dir eine Skizze, wenn du unsicher bist.",
          gruppen: ["wahr", "falsch"],
          dinge: [
            ["Scheitelwinkel sind immer gleich groß.", 0],
            ["Ein Dreieck kann zwei stumpfe Winkel haben.", 1],
            ["Nebenwinkel sind immer gleich groß.", 1],
            ["Ein Dreieck kann gleichschenklig und rechtwinklig sein.", 0],
          ],
          hilfe: [
            "Ein stumpfer Winkel ist größer als 90°.",
          ],
        },
        {
          info: "Im Test sollst du manchmal eine falsche Aussage verbessern.",
          aufgaben: [
            ["„Wechselwinkel an parallelen Geraden ergeben zusammen 180°.“ Wie heißt es richtig?", ["*Sie sind gleich groß.", "Sie ergeben zusammen 90°.", "Sie ergeben zusammen 360°."], "Wechselwinkel an parallelen Geraden sind gleich groß.", ["Zeichne ein Z mit parallelen Strichen."]],
            ["Welche drei Winkel gibt es in keinem Dreieck?", ["90°, 45°, 45°", "*60°, 70°, 60°", "120°, 30°, 30°", "20°, 80°, 80°"], "60° + 70° + 60° = 190°. Das ist zu viel.", ["Zähle immer alle drei zusammen."]],
            ["Warum kann ein Viereck nicht vier Winkel mit 100° haben?", ["Ein Viereck hat immer vier rechte Winkel.", "100° ist größer als 90°.", "*Sie wären zusammen 400° groß, es müssen aber 360° sein."], "4 · 100° = 400°. Die Innenwinkelsumme im Viereck ist 360°.", ["Rechne 4 · 100°."]],
            ["In einem Dreieck sind alle Winkel gleich groß. Welche Aussage stimmt?", ["Jeder Winkel hat 90°.", "*Jeder Winkel hat 60°.", "So ein Dreieck gibt es nicht."], "180° : 3 = 60°. Das Dreieck ist gleichseitig.", ["Teile 180° durch 3."]],
          ],
        },
      ],
    },

    // ---------- 10: Vierecke (schwer) ----------
    {
      titel: "Vierecke", min: 9,
      info: "Gegenüberliegende Seiten sind oft parallel. Dann helfen dir F, Z und U.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4t.svg\" alt=\"Parallelogramm mit dem Winkel 70° links unten, β rechts unten und δ links oben\">Das Viereck ist ein Parallelogramm. Wie groß ist β?", "§110|°", "U-Form an den parallelen Seiten: 180° − 70° = 110°", ["Die linke und die rechte Seite sind parallel. Such das U."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4u.svg\" alt=\"Trapez: unten links 65°, unten rechts 50°, oben rechts γ, oben links δ. Die obere und die untere Seite sind parallel.\">Die obere und die untere Seite sind parallel. Wie groß ist δ?", "§115|°", "U-Form links: 180° − 65° = 115°", ["65° und δ liegen an derselben Seite des Trapezes."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4u.svg\" alt=\"Trapez: unten links 65°, unten rechts 50°, oben rechts γ, oben links δ. Die obere und die untere Seite sind parallel.\">Die obere und die untere Seite sind parallel. Wie groß ist γ?", "§130|°", "U-Form rechts: 180° − 50° = 130°. Probe: 65° + 50° + 130° + 115° = 360°", ["50° und γ liegen an derselben Seite des Trapezes."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4v.svg\" alt=\"Raute mit eingezeichneter Diagonale. Zwischen Diagonale und Seite liegen 35°, oben ist der Winkel β.\">Das Viereck ist eine Raute. Wie groß ist β?", "§110|°", "Die Diagonale teilt den Winkel links in zweimal 35°, er ist also 70° groß. Dann ist β = 180° − 70° = 110°", ["Das obere Dreieck ist gleichschenklig. Beide Basiswinkel haben 35°.", "180° − 2 · 35°"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-4w.svg\" alt=\"Drachenviereck: links 100°, rechts 60°, oben δ\">Das Viereck ist ein Drachenviereck. Der Winkel unten ist genauso groß wie δ. Wie groß ist δ?", "§100|°", "360° − 100° − 60° = 200° für beide Winkel, also 200° : 2 = 100°", ["Zieh die beiden bekannten Winkel von 360° ab."]],
      ],
    },
  ],
});

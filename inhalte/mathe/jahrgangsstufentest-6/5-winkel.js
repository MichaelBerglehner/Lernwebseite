/* Jahrgangsstufentest Mathematik 6, Kachel 5: Winkel und Geraden

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Winkel und Geraden",
  bild: "bilder/mathe/jst-winkel.svg",
  info: "Messen, zeichnen, Koordinaten",
  material: "Papier, Bleistift und Geodreieck. Kein Taschenrechner!",
  start: "Ohne Geodreieck geht hier nichts. Im Test musst du genau zeichnen: 1° oder 1 mm daneben ist noch in Ordnung, mehr nicht.",
  videos: [
    ["Winkel messen und zeichnen", "EQ0Qmpy_bpk", "4:49"],
    ["Winkelarten", "qEjGnDm6pTE", "3:20"],
    ["Nebenwinkel und Scheitelwinkel", "C4FoZM2zRyQ", "4:15"],
    ["Senkrechte Geraden", "ZESPPExuhgc", "4:05"],
    ["Parallele Geraden", "nbVVmynRAvQ", "3:48"],
    ["Abstand", "Nf2I-VFWsFo", "3:04"],
    ["Koordinatensystem", "t36eJ6679UQ", "3:31"],
  ],

  wissen: {
    text: [
      "<b>Winkelarten:</b> spitz (kleiner als 90°), recht (90°), stumpf (zwischen 90° und 180°), gestreckt (180°), überstumpf (größer als 180°)",
      "<b>Messen:</b> Die 0 vom Geodreieck liegt am Scheitel, die lange Kante auf einem Schenkel. Überlege vorher: spitz oder stumpf? Dann weißt du, welche Skala gilt.",
      "<b>Nebenwinkel</b> sind zusammen 180° groß. <b>Scheitelwinkel</b> liegen sich gegenüber und sind gleich groß.",
      "<b>Zeichen:</b> g ⊥ h heißt senkrecht, g ∥ h heißt parallel. [AB] ist eine Strecke, AB eine Gerade, [AB eine Halbgerade ab A.",
      "<b>Abstand:</b> Der kürzeste Weg von einem Punkt zu einer Geraden steht senkrecht auf ihr.",
      "<b>Koordinaten:</b> A(3 | −2): zuerst 3 nach rechts, dann 2 nach unten.",
    ],
  },

  reihen: [
    // ---------- 1: Winkelarten (leicht) ----------
    {
      titel: "Winkelarten", min: 6,
      schritte: [
        {
          art: "ordnen", titel: "Wie heißt der Winkel?",
          info: "Vergleiche mit 90° und mit 180°.",
          gruppen: ["spitz", "stumpf", "überstumpf"],
          dinge: [
            ["35°", 0],
            ["127°", 1],
            ["250°", 2],
            ["89°", 0],
            ["91°", 1],
            ["181°", 2],
          ],
          hilfe: [
            "Ein rechter Winkel hat genau 90°.",
          ],
        },
        {
          info: "Diese Winkel solltest du auswendig kennen.",
          aufgaben: [
            ["Wie groß ist ein rechter Winkel?", "§90|°", "Ein rechter Winkel hat 90°.", ["Jede Ecke von deinem Heft ist ein rechter Winkel."]],
            ["Wie groß ist ein gestreckter Winkel?", "§180|°", "Die beiden Schenkel bilden eine gerade Linie: 180°", ["Er ist doppelt so groß wie ein rechter Winkel."]],
            ["Wie groß ist ein Vollwinkel, also einmal ganz herum?", "§360|°", "Vier rechte Winkel: 4 · 90° = 360°", ["Wie viele rechte Winkel passen in einen Kreis?"]],
          ],
        },
      ],
    },

    // ---------- 2: Winkel ablesen (leicht) ----------
    {
      titel: "Winkel ablesen", min: 7,
      info: "Überlege zuerst: Ist der Winkel spitz oder stumpf? Dann weißt du, welche Zahl stimmt.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-5a.svg\" alt=\"Geodreieck am Winkel α. Der zweite Schenkel geht durch die schwarze Skala in der Mitte zwischen 30 und 40, auf der roten Skala durch 145.\">Wie groß ist α?", "§35|°", "α ist spitz, also gilt die schwarze Skala: 35°", ["Ist α kleiner oder größer als 90°?", "Jeder lange Strich ist ein Zehner. Der Schenkel geht genau zwischen 30 und 40 hindurch."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-5b.svg\" alt=\"Geodreieck am Winkel α. Der zweite Schenkel geht durch die schwarze Skala in der Mitte zwischen 110 und 120, auf der roten Skala durch 65.\">Wie groß ist α?", "§115|°", "α ist stumpf: 115°. Die 65 auf der roten Skala kann nicht stimmen.", ["Ist α kleiner oder größer als 90°?", "Jeder lange Strich ist ein Zehner. Der Schenkel geht genau zwischen 110 und 120 hindurch."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-5c.svg\" alt=\"Geodreieck am Winkel α. Der zweite Schenkel geht durch die schwarze Skala in der Mitte zwischen 140 und 150, auf der roten Skala durch 35.\">Wie groß ist α?", "§145|°", "α ist stumpf: 145°", ["Zähle bei der Skala mit, die am festen Schenkel mit 0 beginnt."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-5c.svg\" alt=\"Geodreieck am Winkel α. Der zweite Schenkel geht durch die schwarze Skala in der Mitte zwischen 140 und 150, auf der roten Skala durch 35.\">Lena liest hier 35° ab. Was hat sie falsch gemacht?", ["*Sie hat die falsche Skala genommen.", "Sie hat die 0 nicht an den Scheitel gelegt.", "Sie hat den Winkel zu kurz gezeichnet."], "Auf der roten Skala steht 35. Der Winkel ist aber größer als 90°.", ["Woran sieht man sofort, dass 35° nicht stimmen kann?"]],
      ],
    },

    // ---------- 3: Nebenwinkel und Scheitelwinkel (leicht) ----------
    {
      titel: "Nebenwinkel und Scheitelwinkel", min: 6,
      info: "Nebenwinkel liegen nebeneinander, Scheitelwinkel gegenüber.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-5d.svg\" alt=\"Zwei Geraden schneiden sich. Ein Winkel hat 68°, β liegt daneben, γ liegt gegenüber.\">Wie groß ist β?", "§112|°", "Nebenwinkel: 180° − 68° = 112°", ["β und 68° bilden zusammen eine gerade Linie."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-5d.svg\" alt=\"Zwei Geraden schneiden sich. Ein Winkel hat 68°, β liegt daneben, γ liegt gegenüber.\">Wie groß ist γ?", "§68|°", "Scheitelwinkel sind gleich groß: 68°", ["γ liegt dem Winkel mit 68° gegenüber."]],
        ["Ein Winkel ist 143° groß. Wie groß ist sein Nebenwinkel?", "§37|°", "180° − 143° = 37°", ["Zusammen sind es 180°."]],
        ["Ein Winkel ist genauso groß wie sein Nebenwinkel. Wie groß ist er?", "§90|°", "180° : 2 = 90°", ["Teile 180° gerecht auf beide auf."]],
        ["Ein Winkel ist doppelt so groß wie sein Nebenwinkel. Wie groß ist der kleinere?", "§60|°", "Zusammen sind es drei gleiche Teile: 180° : 3 = 60°", ["Der große Winkel besteht aus zwei Teilen, der kleine aus einem."]],
      ],
    },

    // ---------- 4: Drei Geraden (mittel) ----------
    {
      titel: "Drei Geraden", min: 7,
      info: "Auf einer Seite einer Geraden sind alle Winkel zusammen 180° groß.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-5e.svg\" alt=\"Drei Geraden gehen durch einen Punkt. Über der waagrechten Geraden liegen nebeneinander 50°, 60° und α.\">Wie groß ist α?", "§70|°", "180° − 50° − 60° = 70°", ["Die drei Winkel liegen auf einer Seite der waagrechten Geraden."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-5f.svg\" alt=\"Drei Geraden gehen durch einen Punkt. Rechts oben liegen 35°. Der Winkel 80° liegt unterhalb, gegenüber vom oberen mittleren Feld. Links oben liegt β.\">Welcher Winkel liegt zwischen dem Winkel mit 35° und β?", ["*ein Winkel mit 80°", "ein Winkel mit 35°", "ein Winkel mit 100°"], "Er liegt den 80° genau gegenüber, ist also Scheitelwinkel dazu.", ["Schau auf die andere Seite vom Schnittpunkt."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-5f.svg\" alt=\"Drei Geraden gehen durch einen Punkt. Rechts oben liegen 35°. Der Winkel 80° liegt unterhalb, gegenüber vom oberen mittleren Feld. Links oben liegt β.\">Wie groß ist β?", "§65|°", "180° − 35° − 80° = 65°", ["Über der waagrechten Geraden liegen 35°, 80° und β."]],
        ["Drei Geraden schneiden sich in einem Punkt. Alle sechs Winkel sind gleich groß. Wie groß ist jeder?", "§60|°", "360° : 6 = 60°", ["Einmal ganz herum sind es 360°."]],
      ],
    },

    // ---------- 5: Senkrecht und parallel (mittel) ----------
    {
      titel: "Senkrecht und parallel", min: 7,
      info: "Zähle die Kästchen: Wie weit geht jede Gerade nach rechts und nach oben?",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-5g.svg\" alt=\"Kästchenpapier mit vier Geraden. a und b gehen beide 3 Kästchen nach rechts und 1 nach oben. c geht 1 Kästchen nach links und 3 nach oben. d geht 1 nach links und 2 nach oben.\">Welche beiden Geraden sind parallel?", ["a und c", "c und d", "*a und b", "b und d"], "a und b gehen beide 3 Kästchen nach rechts und 1 nach oben.", ["Parallele Geraden sind überall gleich weit voneinander entfernt."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-5g.svg\" alt=\"Kästchenpapier mit vier Geraden. a und b gehen beide 3 Kästchen nach rechts und 1 nach oben. c geht 1 Kästchen nach links und 3 nach oben. d geht 1 nach links und 2 nach oben.\">Welche Gerade steht senkrecht auf a?", ["b", "*c", "d"], "a geht 3 nach rechts und 1 nach oben, c geht 1 nach links und 3 nach oben. Das ist genau ein rechter Winkel.", ["Dreh das Dreieck mit 3 und 1 Kästchen in Gedanken um 90°."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-5g.svg\" alt=\"Kästchenpapier mit vier Geraden. a und b gehen beide 3 Kästchen nach rechts und 1 nach oben. c geht 1 Kästchen nach links und 3 nach oben. d geht 1 nach links und 2 nach oben.\">Was stimmt außerdem?", ["d ⊥ b", "c ∥ d", "a ⊥ d", "*c ⊥ b"], "a und b sind parallel. Was auf a senkrecht steht, steht auch auf b senkrecht.", ["⊥ heißt senkrecht, ∥ heißt parallel."]],
        ["g ist parallel zu h, und h steht senkrecht auf k. Wie liegen g und k zueinander?", ["parallel", "Das kann man nicht sagen.", "*senkrecht"], "g hat dieselbe Richtung wie h, also steht auch g senkrecht auf k.", ["Zeichne es dir auf."]],
      ],
    },

    // ---------- 6: Abstand (mittel) ----------
    {
      titel: "Abstand", min: 7,
      info: "Der Abstand ist immer der kürzeste Weg.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-5h.svg\" alt=\"Kästchenpapier mit der Geraden g, die 3 Kästchen nach rechts und 1 nach oben geht, und dem Punkt P. Von P führen vier Strecken A, B, C und D zu g. Die Strecke C geht 2 nach rechts und 6 nach unten.\">Welche Strecke zeigt den Abstand von P zu g?", ["A", "B", "*C", "D"], "Nur C steht senkrecht auf g: g geht 3 nach rechts und 1 nach oben, C geht 1 nach rechts und 3 nach unten.", ["Welche Strecke steht senkrecht auf g?", "B geht zwar gerade nach unten, aber g liegt schief."]],
        ["Wie zeichnest du den Abstand von einem Punkt P zu einer Geraden g?", ["*Mittellinie vom Geodreieck auf g legen, lange Kante durch P", "Lineal gerade nach unten halten und messen", "Von P zu einem Ende der Geraden messen"], "So steht die lange Kante senkrecht auf g.", ["Die Mittellinie vom Geodreieck steht senkrecht auf der langen Kante."]],
        ["Zwei parallele Geraden sind 4 cm voneinander entfernt. Ein Punkt liegt genau in der Mitte dazwischen. Wie weit ist er von jeder Geraden weg?", "§2|cm", "4 cm : 2 = 2 cm", ["Die Mitte teilt den Abstand in zwei gleiche Teile."]],
        ["Ein Punkt P ist 3 cm von der Geraden g entfernt. Eine Strecke von P zu g ist 2,5 cm lang. Geht das?", ["ja", "*nein"], "Der Abstand ist schon der kürzeste Weg. Kürzer als 3 cm geht es nicht.", ["Was bedeutet „Abstand“?"]],
      ],
    },

    // ---------- 7: Koordinatensystem (mittel) ----------
    {
      titel: "Koordinatensystem", min: 7,
      info: "Zuerst nach rechts oder links, dann nach oben oder unten.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-5i.svg\" alt=\"Koordinatensystem mit vier Punkten: A drei nach rechts und zwei nach oben, B zwei nach links und drei nach oben, C drei nach links und eins nach unten, D eins nach rechts und zwei nach unten\">Welche Koordinaten hat A? Schreib zum Beispiel (1 | 4).", "§(3|2)", "3 nach rechts und 2 nach oben: A(3 | 2)", ["Wie weit geht es vom Ursprung nach rechts?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-5i.svg\" alt=\"Koordinatensystem mit vier Punkten: A drei nach rechts und zwei nach oben, B zwei nach links und drei nach oben, C drei nach links und eins nach unten, D eins nach rechts und zwei nach unten\">Welche Koordinaten hat B?", "§(-2|3)", "2 nach links und 3 nach oben: B(−2 | 3)", ["Nach links heißt Minus."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-5i.svg\" alt=\"Koordinatensystem mit vier Punkten: A drei nach rechts und zwei nach oben, B zwei nach links und drei nach oben, C drei nach links und eins nach unten, D eins nach rechts und zwei nach unten\">Welche Koordinaten hat C?", "§(-3|-1)", "3 nach links und 1 nach unten: C(−3 | −1)", ["Beide Zahlen sind negativ."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-5i.svg\" alt=\"Koordinatensystem mit vier Punkten: A drei nach rechts und zwei nach oben, B zwei nach links und drei nach oben, C drei nach links und eins nach unten, D eins nach rechts und zwei nach unten\">Max schreibt für D die Koordinaten (−2 | 1). Was hat er falsch gemacht?", ["Er hat das Minus an der falschen Stelle gezählt.", "*Er hat x und y vertauscht.", "Er hat bei 1 angefangen zu zählen."], "D liegt 1 nach rechts und 2 nach unten: D(1 | −2). Zuerst kommt immer x.", ["Wie heißen die richtigen Koordinaten?"]],
        ["Ein Punkt liegt auf der y-Achse. Welche Zahl steht dann an der ersten Stelle?", "§0", "Auf der y-Achse geht es weder nach rechts noch nach links: 0", ["Wie weit geht es nach rechts?"]],
      ],
    },

    // ---------- 8: Strecke, Gerade, Halbgerade (schwer) ----------
    {
      titel: "Strecke, Gerade, Halbgerade", min: 7,
      info: "Eine eckige Klammer heißt: Hier ist Schluss.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-5j.svg\" alt=\"Drei Linien mit den Punkten A und B. Oben: Die Linie beginnt bei A und endet bei B. Mitte: Sie geht auf beiden Seiten weiter. Unten: Sie beginnt bei A und geht hinter B weiter.\">Wie schreibt man die Linie oben?", ["*[AB]", "AB", "[AB", "AB]"], "Sie hat zwei Enden, also zwei Klammern: [AB] ist eine Strecke.", ["Hört die Linie bei A auf? Und bei B?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-5j.svg\" alt=\"Drei Linien mit den Punkten A und B. Oben: Die Linie beginnt bei A und endet bei B. Mitte: Sie geht auf beiden Seiten weiter. Unten: Sie beginnt bei A und geht hinter B weiter.\">Wie schreibt man die Linie in der Mitte?", ["[AB]", "*AB", "[AB", "AB]"], "Sie hat kein Ende, also keine Klammer: AB ist eine Gerade.", ["Hat die Linie ein Ende?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-5j.svg\" alt=\"Drei Linien mit den Punkten A und B. Oben: Die Linie beginnt bei A und endet bei B. Mitte: Sie geht auf beiden Seiten weiter. Unten: Sie beginnt bei A und geht hinter B weiter.\">Wie schreibt man die Linie unten?", ["[AB]", "AB", "*[AB", "AB]"], "Sie beginnt bei A und hört hinter B nicht auf: [AB ist eine Halbgerade.", ["An welchem Punkt ist Schluss?"]],
        ["Was bedeutet das?<span class=\"j-rechnung\">C ∈ [AB]</span>", ["C liegt auf der Geraden durch A und B.", "C liegt nicht auf der Strecke von A nach B.", "*C liegt auf der Strecke von A nach B."], "∈ heißt „ist Element von“, hier also: liegt auf.", ["Zwei Klammern bedeuten Strecke."]],
        ["Wie viele verschiedene Geraden kannst du durch vier Punkte zeichnen, wenn nie drei auf einer Geraden liegen?", "§6", "A mit B, C, D (3), B mit C, D (2), C mit D (1): zusammen 6", ["Nenn die Punkte A, B, C und D. Schreib alle Paare auf."]],
      ],
    },

    // ---------- 9: Vierecke ergänzen (schwer) ----------
    {
      titel: "Vierecke ergänzen", min: 9,
      info: "Zeichne die Punkte in dein Heft. Dann fehlt immer nur eine Ecke.",
      aufgaben: [
        ["A(−2 | −1), B(3 | −1) und C(3 | 2) sind Ecken eines Rechtecks. Wie heißt die vierte Ecke D?", "§(-2|2)", "D liegt genau über A und auf der Höhe von C: D(−2 | 2)", ["D liegt senkrecht über A."]],
        ["A(1 | 1) und C(5 | 5) sind gegenüberliegende Ecken eines Quadrats. Die Seiten sind parallel zu den Achsen. Wie lang ist eine Seite?", "§4", "Von 1 bis 5 sind es 4 Einheiten.", ["Wie weit geht es von A nach rechts, bis du unter C bist?"]],
        ["Jetzt liegt das Rechteck schräg: A(0 | 0), B(4 | 2) und C(3 | 4). Wie heißt die vierte Ecke D?", "§(-1|2)", "Von B nach C geht es 1 nach links und 2 nach oben. Genauso kommst du von A nach D: D(−1 | 2)", ["Wie kommst du von B nach C?", "Geh von A aus genauso weit."]],
        ["Ein Quadrat hat die Ecken (0 | 0), (3 | 1), (2 | 4) und eine vierte. Wie heißt sie?", "§(-1|3)", "Von (3 | 1) nach (2 | 4) geht es 1 nach links und 3 nach oben. Vom Ursprung aus genauso: (−1 | 3)", ["Zeichne die drei Punkte ein. Wie geht es von der zweiten zur dritten Ecke?"]],
      ],
    },

    // ---------- 10: Uhr und Torte (schwer) ----------
    {
      titel: "Uhr und Torte", min: 8,
      info: "Einmal ganz herum sind 360°.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-5k.svg\" alt=\"Uhr, der große Zeiger steht auf der 12, der kleine auf der 4. Der Winkel dazwischen ist blau.\">Wie groß ist der Winkel zwischen den Zeigern um 4 Uhr?", "§120|°", "Von einer Zahl zur nächsten sind es 360° : 12 = 30°. 4 · 30° = 120°", ["Wie viel Grad sind es von der 12 bis zur 1?"]],
        ["Um wie viel Grad dreht sich der große Zeiger in 20 Minuten?", "§120|°", "20 Minuten sind ein Drittel der Stunde: 360° : 3 = 120°", ["In 60 Minuten sind es 360°."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-5l.svg\" alt=\"Uhr, der große Zeiger steht auf der 6, der kleine genau zwischen 2 und 3. Der Winkel dazwischen ist blau.\">Wie groß ist der Winkel um halb drei? Achte darauf, wo der kleine Zeiger steht.", "§105|°", "Von der 3 bis zur 6 sind es 90°, dazu kommt die Hälfte von 30°: 90° + 15° = 105°", ["Der kleine Zeiger steht genau in der Mitte zwischen 2 und 3.", "Von der 3 bis zur 6 sind es 3 · 30°."]],
        ["Eine Torte wird in 8 gleiche Stücke geschnitten. Wie groß ist der Winkel an der Spitze von einem Stück?", "§45|°", "360° : 8 = 45°", ["Alle 8 Winkel zusammen sind 360° groß."]],
        ["Von einer Pizza fehlen zwei Stücke mit je 40°. Der Rest wird in 7 gleiche Stücke geschnitten. Wie groß ist der Winkel bei jedem davon?", "§40|°", "360° − 2 · 40° = 280° und 280° : 7 = 40°", ["Wie viel Grad sind noch da?"]],
      ],
    },
  ],
});

/* Grundwissentest Mathematik 9, Kachel 5: Winkel

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Winkel",
  bild: "bilder/mathe/jst-winkel.svg",
  info: "Parallelen, Dreiecke, Tangente",
  material: "Papier und Stift. Kein Taschenrechner!",
  start: "In fast jedem Test gibt es eine Figur, in der du zwei Winkel berechnest. Trag jeden Winkel ein, den du schon kennst.",
  videos: [
    ["Winkel: Wiederholung", "C4FoZM2zRyQ", "4:15"],
    ["Winkel an Parallelen", "rXfkDDOHoFQ", "5:37"],
    ["Innenwinkelsumme", "3YwxV4rPDyg", "3:30"],
    ["Außenwinkel", "RIm6exw6ARA", "1:49"],
    ["Winkel im Viereck", "IvFUfmGiVok", "1:27"],
    ["Kreis und Tangente", "7c09_zl1Yd0", "3:26"],
  ],

  wissen: {
    bild: "j8-4z.svg",
    alt: "Drei Zeichnungen mit parallelen Geraden. F: Stufenwinkel sind gleich groß. Z: Wechselwinkel sind gleich groß. U: Beide Winkel ergeben zusammen 180°.",
    text: [
      "<b>Nebenwinkel</b> ergeben zusammen 180°. <b>Scheitelwinkel</b> sind gleich groß.",
      "<b>An Parallelen:</b> Such ein F, ein Z oder ein U. Bei F und Z sind die Winkel gleich groß, beim U ergeben sie zusammen 180°.",
      "<b>Winkelsumme:</b> im Dreieck 180°, im Viereck 360°",
      "<b>Außenwinkel:</b> so groß wie die beiden Innenwinkel, die nicht daneben liegen, zusammen",
      "<b>Gleichschenkliges Dreieck:</b> Die Basiswinkel sind gleich groß.",
      "<b>Tangente:</b> Sie steht senkrecht auf dem Radius zum Berührpunkt. <b>Thales:</b> Der Winkel im Halbkreis hat 90°.",
    ],
  },

  reihen: [
    // ---------- 1: Dreieck und Viereck (leicht) ----------
    {
      titel: "Dreieck und Viereck", min: 6,
      info: "Dreieck: 180°, Viereck: 360°. Rechne die fehlenden Winkel aus.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5a.svg\" alt=\"Dreieck mit den Winkeln 40°, 85° und γ\">Wie groß ist γ?", "§55|°", "180° − 40° − 85° = 55°", ["Zähle die beiden bekannten Winkel zusammen."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5b.svg\" alt=\"Gleichschenkliges Dreieck: Ein Basiswinkel hat 64°, gesucht ist der Winkel γ an der Spitze\">Das Dreieck ist gleichschenklig. Wie groß ist γ?", "§52|°", "Beide Basiswinkel haben 64°: 180° − 2 · 64° = 52°", ["Der zweite Winkel unten ist auch 64° groß."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5c.svg\" alt=\"Viereck: links unten 80°, rechts unten ein rechter Winkel, links oben 110°, rechts oben der gesuchte Winkel δ\">Wie groß ist δ?", "§80|°", "360° − 80° − 90° − 110° = 80°", ["Das Zeichen mit dem Punkt bedeutet 90°."]],
        ["Ein Dreieck ist rechtwinklig, und ein Winkel hat 37°. Wie groß ist der dritte?", "§53|°", "180° − 90° − 37° = 53°", ["Die beiden spitzen Winkel sind zusammen 90° groß."]],
        ["In einem Viereck sind drei Winkel je 95° groß. Wie groß ist der vierte?", "§75|°", "360° − 3 · 95° = 360° − 285° = 75°", ["Rechne 3 · 95."]],
      ],
    },

    // ---------- 2: Winkel an Parallelen (leicht) ----------
    {
      titel: "Winkel an Parallelen", min: 6,
      info: "Die Geraden g und h sind parallel. Such die Form eines F, eines Z oder eines U.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5d.svg\" alt=\"Parallele Geraden g und h mit einer dritten Geraden. Der Winkel rechts oben an h hat 58°, der Winkel α liegt links unten an g.\">Wie groß ist α?", "§58|°", "Wechselwinkel an Parallelen sind gleich groß: 58°", ["Fahre die Form eines Z nach."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5e.svg\" alt=\"Parallele Geraden g und h mit einer dritten Geraden. Der Winkel links oben an h hat 105°, der Winkel β liegt links unten an g.\">Wie groß ist β?", "§75|°", "U-Form: 180° − 105° = 75°", ["Beide Winkel liegen links und zwischen den Parallelen."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5f.svg\" alt=\"Parallele Geraden g und h mit einer dritten Geraden. Der Winkel rechts oben an h hat 64°, der Winkel φ liegt links oben an g.\">Wie groß ist φ?", "§116|°", "Der Stufenwinkel zu 64° liegt an g rechts oben. φ ist sein Nebenwinkel: 180° − 64° = 116°", ["Übertrage die 64° zuerst als Stufenwinkel an die Gerade g."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5d.svg\" alt=\"Parallele Geraden g und h mit einer dritten Geraden. Der Winkel rechts oben an h hat 58°, der Winkel α liegt links unten an g.\">Wie nennt man α und den Winkel mit 58°?", ["Stufenwinkel", "Scheitelwinkel", "*Wechselwinkel", "Nebenwinkel"], "Sie liegen auf verschiedenen Seiten der dritten Geraden, beide zwischen g und h.", ["F, Z oder U?"]],
      ],
    },

    // ---------- 3: Außenwinkel (leicht) ----------
    {
      titel: "Außenwinkel", min: 6,
      info: "Ein Außenwinkel entsteht, wenn du eine Seite verlängerst.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5h.svg\" alt=\"Dreieck mit verlängerter Grundseite: links innen 50°, oben 65°, außen rechts der gesuchte Winkel δ\">Wie groß ist δ?", "§115|°", "50° + 65° = 115°", ["Der Außenwinkel ist so groß wie die beiden anderen Innenwinkel zusammen."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5i.svg\" alt=\"Dreieck mit verlängerter Grundseite: oben 62°, außen rechts 132°, links innen der gesuchte Winkel α\">Wie groß ist α?", "§70|°", "α + 62° = 132°, also α = 70°", ["132° − 62°"]],
        ["Ein gleichschenkliges Dreieck hat an der Spitze 44°. Wie groß ist der Außenwinkel an einer Ecke der Basis?", "§112|°", "Basiswinkel: (180° − 44°) : 2 = 68°. Außenwinkel: 180° − 68° = 112°", ["Rechne zuerst einen Basiswinkel aus."]],
        ["Ein Dreieck hat die Außenwinkel 120° und 130°. Wie groß ist der dritte Innenwinkel?", "§70|°", "Innen sind es 60° und 50°, also 180° − 60° − 50° = 70°", ["Rechne zu jedem Außenwinkel den Innenwinkel daneben aus."]],
      ],
    },

    // ---------- 4: Gleichschenklige Dreiecke (mittel) ----------
    {
      titel: "Gleichschenklige Dreiecke", min: 7,
      info: "Zwei gleich lange Seiten, zwei gleich große Basiswinkel.",
      aufgaben: [
        ["Die Spitze hat 100°. Wie groß ist ein Basiswinkel?", "§40|°", "(180° − 100°) : 2 = 40°", ["Für beide Basiswinkel zusammen bleiben 80°."]],
        ["Der Winkel an der Spitze ist dreimal so groß wie ein Basiswinkel. Wie groß ist ein Basiswinkel?", "§36|°", "x + x + 3x = 5x = 180°, also x = 36°", ["Nenn den Basiswinkel x."]],
        ["Gibt es ein gleichschenkliges Dreieck mit den Winkeln 50° und 70°?", ["ja", "*nein"], "Der dritte Winkel hätte 60°. Dann wären keine zwei Winkel gleich groß.", ["Rechne den dritten Winkel aus."]],
        ["Gibt es ein gleichschenkliges Dreieck mit den Winkeln 30° und 120°?", ["*ja", "nein"], "Der dritte Winkel hat 30°. Zwei Winkel sind also gleich groß.", ["Rechne den dritten Winkel aus."]],
        ["Ein gleichschenkliges Dreieck ist auch noch rechtwinklig. Wie groß sind die beiden spitzen Winkel?", "§45|°", "90° : 2 = 45°", ["Der rechte Winkel muss an der Spitze liegen."]],
      ],
    },

    // ---------- 5: Dreieck zwischen Parallelen (mittel) ----------
    {
      titel: "Dreieck zwischen Parallelen", min: 8,
      info: "Die Geraden g und h sind parallel.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5j.svg\" alt=\"Dreieck zwischen den Parallelen g und h. An der Spitze auf g liegen 85° und rechts daneben 40°. Gesucht ist α links an h.\">Wie groß ist α?", "§55|°", "An g: 180° − 85° − 40° = 55°. α ist dazu Wechselwinkel, also auch 55°", ["Welcher Winkel fehlt an der Geraden g links?", "Such dann das Z."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5j.svg\" alt=\"Dreieck zwischen den Parallelen g und h. An der Spitze auf g liegen 85° und rechts daneben 40°. Gesucht ist α links an h.\">Wie groß ist der dritte Winkel im Dreieck, rechts unten?", "§40|°", "Er ist Wechselwinkel zu 40° an g. Probe: 55° + 40° + 85° = 180°", ["Auch rechts gibt es ein Z."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5k.svg\" alt=\"Dreieck zwischen den Parallelen g und h. An h liegt rechts 50°, an der Spitze auf g links 70°. Dazwischen liegt γ.\">Wie groß ist γ?", "§60|°", "Rechts an g liegt der Wechselwinkel zu 50°. Also 180° − 70° − 50° = 60°", ["Übertrage die 50° als Wechselwinkel nach oben."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5k.svg\" alt=\"Dreieck zwischen den Parallelen g und h. An h liegt rechts 50°, an der Spitze auf g links 70°. Dazwischen liegt γ.\">Wie groß ist der Winkel im Dreieck links unten an h?", "§70|°", "Er ist Wechselwinkel zu den 70° an g.", ["Such das Z auf der linken Seite."]],
      ],
    },

    // ---------- 6: Im Parallelogramm (mittel) ----------
    {
      titel: "Im Parallelogramm", min: 8,
      info: "[AD] und [AE] sind gleich lang.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5l.svg\" alt=\"Parallelogramm ABCD mit dem Winkel 72° bei A. E liegt auf AB. Die Strecken AD und AE sind gleich lang. Gesucht sind der Winkel ε bei E im Dreieck AED, der Winkel δ bei D zwischen DE und DC und der Winkel β bei B.\">Wie groß ist β?", "§108|°", "U-Form an den parallelen Seiten AD und BC: 180° − 72° = 108°", ["72° und β liegen an derselben Seite."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5l.svg\" alt=\"Parallelogramm ABCD mit dem Winkel 72° bei A. E liegt auf AB. Die Strecken AD und AE sind gleich lang. Gesucht sind der Winkel ε bei E im Dreieck AED, der Winkel δ bei D zwischen DE und DC und der Winkel β bei B.\">Was für ein Dreieck ist AED?", ["*gleichschenklig", "gleichseitig", "rechtwinklig"], "[AD] und [AE] sind gleich lang. Gleichseitig ist es nicht, denn bei A sind es 72°.", ["Was bedeuten die kleinen Striche?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5l.svg\" alt=\"Parallelogramm ABCD mit dem Winkel 72° bei A. E liegt auf AB. Die Strecken AD und AE sind gleich lang. Gesucht sind der Winkel ε bei E im Dreieck AED, der Winkel δ bei D zwischen DE und DC und der Winkel β bei B.\">Wie groß ist ε?", "§54|°", "Gleichschenklig mit 72° an der Spitze: (180° − 72°) : 2 = 54°", ["Die Spitze dieses Dreiecks ist A."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5l.svg\" alt=\"Parallelogramm ABCD mit dem Winkel 72° bei A. E liegt auf AB. Die Strecken AD und AE sind gleich lang. Gesucht sind der Winkel ε bei E im Dreieck AED, der Winkel δ bei D zwischen DE und DC und der Winkel β bei B.\">Wie groß ist δ?", "§54|°", "AB und DC sind parallel. δ und ε sind Wechselwinkel: 54°", ["Such das Z: D, C, E und A"]],
        ["In einer Raute ist ein Winkel 110° groß. Wie groß sind die beiden Winkel, in die eine Diagonale den Winkel daneben teilt?", "§35|°", "Daneben liegen 180° − 110° = 70°. Die Diagonale halbiert: 70° : 2 = 35°", ["Die Diagonalen halbieren in der Raute die Winkel."]],
      ],
    },

    // ---------- 7: Kreis, Tangente und Thales (mittel) ----------
    {
      titel: "Kreis, Tangente und Thales", min: 8,
      info: "Zwischen Tangente und Radius liegt immer ein rechter Winkel.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5m.svg\" alt=\"Kreis um M. Die Gerade PA berührt den Kreis in A, dort ist ein rechter Winkel zum Radius. Bei M liegt der Winkel 55°, bei P der gesuchte Winkel α.\">Wie groß ist α?", "§35|°", "180° − 90° − 55° = 35°", ["Im Dreieck MAP liegt bei A ein rechter Winkel."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5n.svg\" alt=\"Kreis um M. Von P aus berühren zwei Geraden den Kreis in A und in B. Der Winkel bei P hat 50°, der Winkel φ liegt bei M zwischen den Radien MA und MB.\">Wie groß ist φ?", "§130|°", "Im Viereck: 360° − 90° − 90° − 50° = 130°", ["M, A, P und B bilden ein Viereck mit zwei rechten Winkeln."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5o.svg\" alt=\"Halbkreis über der Strecke AB mit dem Mittelpunkt M. C liegt auf dem Halbkreis. Im Dreieck ABC hat der Winkel bei A 30°. Gesucht sind β bei B und der Winkel μ bei M zwischen MB und MC.\">Wie groß ist β?", "§60|°", "Bei C liegen 90°, also β = 90° − 30° = 60°", ["C liegt auf dem Thaleskreis."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5o.svg\" alt=\"Halbkreis über der Strecke AB mit dem Mittelpunkt M. C liegt auf dem Halbkreis. Im Dreieck ABC hat der Winkel bei A 30°. Gesucht sind β bei B und der Winkel μ bei M zwischen MB und MC.\">Wie groß ist μ?", "§60|°", "[MB] und [MC] sind Radien. Das Dreieck MBC hat also gleiche Basiswinkel: 180° − 60° − 60° = 60°", ["Welche zwei Seiten im Dreieck MBC sind gleich lang?"]],
      ],
    },

    // ---------- 8: Begründen (schwer) ----------
    {
      titel: "Begründen", min: 8,
      schritte: [
        {
          art: "ordnen", titel: "Gleich groß oder zusammen 180°?",
          info: "Die Geraden g und h sind dabei immer parallel.",
          gruppen: ["gleich groß", "zusammen 180°"],
          dinge: [
            ["Wechselwinkel an g und h", 0],
            ["Nebenwinkel", 1],
            ["Scheitelwinkel", 0],
            ["Winkel im U zwischen g und h", 1],
            ["Stufenwinkel an g und h", 0],
            ["benachbarte Winkel im Parallelogramm", 1],
          ],
          hilfe: [
            "F und Z: gleich groß. U und Nebenwinkel: zusammen 180°.",
          ],
        },
        {
          info: "Verlass dich nicht auf dein Auge. Begründe mit den Winkeln.",
          aufgaben: [
            ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5g.svg\" alt=\"Die Geraden g und h werden von einer dritten Geraden geschnitten. Der Winkel rechts oben an h hat 66°, der Winkel rechts unten an g hat 118°.\">Sind g und h parallel?", ["ja", "*nein"], "66° + 118° = 184°. An Parallelen wären es genau 180°.", ["Was gilt für zwei Winkel in einem U?"]],
            ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5g.svg\" alt=\"Die Geraden g und h werden von einer dritten Geraden geschnitten. Der Winkel rechts oben an h hat 66°, der Winkel rechts unten an g hat 118°.\">Wie groß müsste der Winkel an g sein, damit g und h parallel sind? Der Winkel an h bleibt 66°.", "§114|°", "180° − 66° = 114°", ["U-Form: zusammen 180°"]],
            ["Zwei Wechselwinkel heißen 2x und 84°. Für welches x sind die Geraden parallel?", "§42|°", "2x = 84°, also x = 42°", ["Wechselwinkel müssen gleich groß sein."]],
            ["Warum kann ein Dreieck nicht zwei rechte Winkel haben?", ["*Für den dritten Winkel bliebe nichts übrig.", "Rechte Winkel gibt es nur im Viereck.", "Dann wären alle Seiten gleich lang."], "90° + 90° = 180°. Der dritte Winkel hätte 0°.", ["Rechne die Winkelsumme aus."]],
          ],
        },
      ],
    },

    // ---------- 9: Schritt für Schritt (schwer) ----------
    {
      titel: "Schritt für Schritt", min: 9,
      info: "Trag in Gedanken jeden Winkel ein, den du kennst. Dann findest du den nächsten.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5p.svg\" alt=\"Dreieck ABC mit der Winkelhalbierenden bei A. Sie teilt den Winkel in zweimal 28° und trifft BC in D. Der Winkel bei B hat 72°. Gesucht ist ψ bei D im Dreieck ABD.\">Die rote Linie halbiert den Winkel bei A. Wie groß ist ψ?", "§80|°", "Im Dreieck ABD: 180° − 28° − 72° = 80°", ["Schau nur das untere Dreieck ABD an."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-5p.svg\" alt=\"Dreieck ABC mit der Winkelhalbierenden bei A. Sie teilt den Winkel in zweimal 28° und trifft BC in D. Der Winkel bei B hat 72°. Gesucht ist ψ bei D im Dreieck ABD.\">Wie groß ist der Winkel bei C im ganzen Dreieck?", "§52|°", "Bei A sind es 2 · 28° = 56°. Also 180° − 56° − 72° = 52°", ["Wie groß ist der ganze Winkel bei A?"]],
        ["In einem Trapez sind [AB] und [CD] parallel. Bei A sind es 58°, bei B 71°. Wie groß ist der Winkel bei C?", "§109|°", "B und C liegen am selben Schenkel: 180° − 71° = 109°", ["Mach eine Skizze. Welcher Winkel bildet mit dem bei C ein U?"]],
        ["In einem Dreieck ist α = 40°, und β ist um 20° größer als γ. Wie groß ist β?", "§80|°", "β + γ = 140° und β = γ + 20°. Also γ = 60° und β = 80°", ["Zieh die 20° zuerst ab: 140° − 20° = 120° für zweimal γ"]],
        ["Die vier Winkel eines Vierecks heißen x, x, 2x und 2x. Wie groß ist x?", "§60|°", "6x = 360°, also x = 60°", ["Im Viereck sind es zusammen 360°."]],
      ],
    },

    // ---------- 10: Uhr und Vieleck (schwer) ----------
    {
      titel: "Uhr und Vieleck", min: 9,
      info: "Zerlege schwierige Figuren in Dreiecke.",
      aufgaben: [
        ["Wie groß ist die Summe der Innenwinkel in einem Fünfeck?", "§540|°", "Von einer Ecke aus entstehen 3 Dreiecke: 3 · 180° = 540°", ["Zeichne alle Diagonalen von einer Ecke aus. Wie viele Dreiecke entstehen?"]],
        ["Wie groß ist ein Innenwinkel in einem regelmäßigen Sechseck?", "§120|°", "4 Dreiecke: 4 · 180° = 720° und 720° : 6 = 120°", ["Rechne zuerst die Winkelsumme aus."]],
        ["Es ist genau 4 Uhr. Wie groß ist der kleinere Winkel zwischen den Zeigern?", "§120|°", "360° : 12 = 30° für eine Stunde, also 4 · 30° = 120°", ["Wie groß ist der Winkel zwischen zwei Zahlen auf der Uhr?"]],
        ["Es ist genau 3:30 Uhr. Wie groß ist der kleinere Winkel zwischen den Zeigern?", "§75|°", "Der große Zeiger steht auf 6, der kleine genau zwischen 3 und 4. Das sind 2,5 · 30° = 75°", ["Der kleine Zeiger steht nicht mehr auf der 3."]],
        ["Drei Winkel liegen nebeneinander an einer geraden Linie: α, 50° und noch einmal α. Wie groß ist α?", "§65|°", "2 · α = 180° − 50° = 130°, also α = 65°", ["An einer geraden Linie sind es zusammen 180°."]],
      ],
    },
  ],
});

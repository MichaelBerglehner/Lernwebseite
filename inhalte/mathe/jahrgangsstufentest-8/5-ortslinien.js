/* Jahrgangsstufentest Mathematik 8 II/III, Kachel 5: Kreise und Ortslinien

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Kreise und Ortslinien",
  bild: "bilder/mathe/ort7.svg",
  info: "Mittelsenkrechte, Thaleskreis, Umkreis, Inkreis",
  material: "Papier, Bleistift, Geodreieck und Zirkel. Kein Taschenrechner!",
  start: "Im Test sollst du Punkte mit bestimmten Abständen einzeichnen oder beschreiben, wie du sie findest.",
  videos: [
    ["Ortslinien: Überblick", "So3E0ROX1uA", "5:33"],
    ["Kreis", "0wC602PJk5o", "4:56"],
    ["Mittelsenkrechte", "5ZyYCBrcbMs", "3:55"],
    ["Parallelenpaar", "iZai3XE6Hng", "4:02"],
    ["Winkelhalbierende", "SJTVVQnLFnM", "2:31"],
    ["Zwei Bedingungen zugleich", "e_iA-GgO5mo", "4:12"],
    ["Umkreis", "OtB4hKVHYtM", "3:52"],
    ["Inkreis", "mTv_UJyqRF0", "3:54"],
    ["Satz des Thales", "Fdx6cQaCVbE", "4:26"],
    ["Kreis und Gerade", "7c09_zl1Yd0", "3:26"],
  ],

  wissen: {
    bild: "j8-5z.svg",
    alt: "Vier Zeichnungen: die Mittelsenkrechte zwischen A und B, die Winkelhalbierende, zwei Parallelen zu g und der Thaleskreis über der Strecke AB mit dem Punkt C",
    text: [
      "<b>Kreis:</b> alle Punkte mit demselben Abstand vom Mittelpunkt M. Innen ist der Abstand kleiner, außen größer.",
      "<b>Mittelsenkrechte:</b> alle Punkte, die von A und B gleich weit entfernt sind.",
      "<b>Winkelhalbierende:</b> alle Punkte, die von beiden Schenkeln gleich weit entfernt sind.",
      "<b>Parallelenpaar:</b> alle Punkte mit demselben Abstand von einer Geraden, auf beiden Seiten.",
      "<b>Thaleskreis:</b> Liegt C auf dem Kreis über [AB], ist der Winkel bei C 90° groß. Liegt C innen, ist er größer, liegt C außen, ist er kleiner.",
      "<b>Umkreis:</b> Der Mittelpunkt ist der Schnittpunkt der Mittelsenkrechten. <b>Inkreis:</b> Der Mittelpunkt ist der Schnittpunkt der Winkelhalbierenden.",
    ],
  },

  reihen: [
    // ---------- 1: Welche Linie ist es? (leicht) ----------
    {
      titel: "Welche Linie ist es?", min: 7,
      schritte: [
        {
          art: "paare", titel: "Alle Punkte, die …",
          info: "Wähle zu jeder Beschreibung die passende Linie.",
          paare: [
            ["von M genau 3 cm entfernt sind", "Kreis"],
            ["von A und B gleich weit entfernt sind", "Mittelsenkrechte"],
            ["von zwei Schenkeln gleich weit entfernt sind", "Winkelhalbierende"],
            ["von einer Geraden genau 2 cm entfernt sind", "zwei Parallelen"],
          ],
          hilfe: [
            "Gleich weit von zwei Punkten oder gleich weit von zwei Geraden? Das ist der Unterschied.",
          ],
        },
        {
          info: "Überlege: Geht es um Punkte oder um Geraden?",
          aufgaben: [
            ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-5a.svg\" alt=\"Vier Zeichnungen mit den Punkten A und B. A: ein Kreis um A. B: eine Gerade über A und B. C: eine senkrechte Gerade genau in der Mitte zwischen A und B. D: eine schräge Gerade.\">Wo sind alle Punkte blau, die von A und B gleich weit entfernt sind?", ["A", "B", "*C", "D"], "Das ist die Mittelsenkrechte. Sie geht senkrecht durch die Mitte von [AB].", ["Die Mitte zwischen A und B muss dabei sein."]],
            ["Ein Hund ist mit einer 5 m langen Leine an einem Pfosten angebunden. Welche Form hat der Rand der Fläche, die er erreicht?", ["Mittelsenkrechte", "Winkelhalbierende", "Quadrat", "*Kreis"], "Am Rand ist er immer genau 5 m vom Pfosten entfernt.", ["Wie weit ist jeder Punkt am Rand vom Pfosten weg?"]],
            ["Zwei gerade Straßen kreuzen sich. Ein Brunnen soll von beiden Straßen gleich weit entfernt sein. Wo muss er stehen?", ["*auf einer Winkelhalbierenden", "auf einer Mittelsenkrechten", "auf einem Kreis", "auf einer der Straßen"], "Gleicher Abstand von zwei Geraden heißt: Winkelhalbierende.", ["Die Straßen bilden einen Winkel."]],
          ],
        },
      ],
    },

    // ---------- 2: Innen oder außen? (leicht) ----------
    {
      titel: "Innen oder außen?", min: 6,
      info: "Der Radius ist der Abstand vom Mittelpunkt M bis zur Kreislinie.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-5b.svg\" alt=\"Kreis um M mit dem Radius 3 cm. P liegt im Kreis, Q auf der Kreislinie, R außerhalb.\">Welcher Punkt ist weniger als 3 cm von M entfernt?", ["*P", "Q", "R"], "P liegt im Kreis. Alle Punkte innen sind näher als 3 cm bei M.", ["Alle Punkte auf der Kreislinie sind genau 3 cm entfernt."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-5b.svg\" alt=\"Kreis um M mit dem Radius 3 cm. P liegt im Kreis, Q auf der Kreislinie, R außerhalb.\">Welcher Punkt ist genau 3 cm von M entfernt?", ["P", "*Q", "R"], "Q liegt auf der Kreislinie.", ["Der Radius ist 3 cm lang."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-5b.svg\" alt=\"Kreis um M mit dem Radius 3 cm. P liegt im Kreis, Q auf der Kreislinie, R außerhalb.\">Was gilt für R?", ["R ist weniger als 3 cm von M entfernt.", "*R ist mehr als 3 cm von M entfernt.", "R ist genau 3 cm von M entfernt."], "R liegt außerhalb des Kreises.", ["Liegt R innen oder außen?"]],
        ["Ein Kreis hat den Radius 3 cm. Wie weit können zwei Punkte auf dem Kreis höchstens voneinander entfernt sein?", "§6|cm", "So weit wie der Durchmesser: 2 · 3 = 6", ["Die beiden Punkte liegen sich dann genau gegenüber."]],
        ["Ein Rasensprenger spritzt 8 m weit in alle Richtungen. Welche Blume wird nass?", ["die Tulpe, 8,5 m entfernt", "*die Rose, 7,5 m entfernt", "die Nelke, 16 m entfernt"], "Nass wird alles, was höchstens 8 m entfernt ist.", ["8 m ist der Radius."]],
      ],
    },

    // ---------- 3: Thaleskreis (leicht) ----------
    {
      titel: "Thaleskreis", min: 7,
      info: "Der Kreis über einer Strecke [AB] hilft dir immer, wenn es um rechte Winkel geht.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-5c.svg\" alt=\"Halbkreis über der Strecke AB mit dem Mittelpunkt M. C liegt auf dem Halbkreis. Im Dreieck ABC sind 35° bei A gegeben, gesucht sind β bei B und γ bei C.\">Wie groß ist γ?", "§90|°", "C liegt auf dem Thaleskreis über [AB]. Also ist γ = 90°", ["Wie heißt der Kreis über [AB]?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-5c.svg\" alt=\"Halbkreis über der Strecke AB mit dem Mittelpunkt M. C liegt auf dem Halbkreis. Im Dreieck ABC sind 35° bei A gegeben, gesucht sind β bei B und γ bei C.\">Wie groß ist β?", "§55|°", "180° − 90° − 35° = 55°", ["γ ist 90° groß."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-5d.svg\" alt=\"Halbkreis über der Strecke AB. C1 liegt innerhalb, C2 auf dem Halbkreis und C3 außerhalb. Alle drei sind mit A und B verbunden.\">Bei welchem Punkt ist der Winkel größer als 90°?", ["*C₁", "C₂", "C₃"], "C₁ liegt innerhalb des Kreises. Dort ist der Winkel stumpf.", ["Auf dem Kreis sind es genau 90°. Was passiert, wenn der Punkt näher zu [AB] rückt?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-5d.svg\" alt=\"Halbkreis über der Strecke AB. C1 liegt innerhalb, C2 auf dem Halbkreis und C3 außerhalb. Alle drei sind mit A und B verbunden.\">Bei welchem Punkt ist der Winkel genau 90° groß?", ["C₁", "*C₂", "C₃"], "C₂ liegt auf dem Thaleskreis.", ["Welcher Punkt liegt genau auf dem Halbkreis?"]],
        ["Die Strecke [AB] ist 8 cm lang. Wie groß ist der Radius des Thaleskreises über [AB]?", "§4|cm", "[AB] ist der Durchmesser: 8 : 2 = 4", ["Der Mittelpunkt liegt in der Mitte von [AB]."]],
      ],
    },

    // ---------- 4: Mittelsenkrechte (mittel) ----------
    {
      titel: "Mittelsenkrechte", min: 8,
      info: "Zeichne auf Papier mit, dann siehst du die Lösung.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-5e.svg\" alt=\"Koordinatensystem mit den Punkten A(1 | 1) und B(7 | 1)\">Die Mittelsenkrechte zu [AB] ist eine senkrechte Gerade. Welche x-Koordinate haben alle ihre Punkte?", "§4", "Die Mitte zwischen 1 und 7 ist 4.", ["Zähle die Kästchen zwischen A und B und nimm die Hälfte."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-5e.svg\" alt=\"Koordinatensystem mit den Punkten A(1 | 1) und B(7 | 1)\">Ist P(4 | 6) von A und B gleich weit entfernt?", ["*ja", "nein"], "P hat die x-Koordinate 4 und liegt deshalb auf der Mittelsenkrechten.", ["Welche x-Koordinate haben die Punkte der Mittelsenkrechten?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-5f.svg\" alt=\"Koordinatensystem mit A(1 | 0), B(5 | 4) und der Mittelsenkrechten m. Sie fällt von links oben nach rechts unten.\">Die Gerade m ist die Mittelsenkrechte zu [AB]. Welcher Punkt auf der y-Achse ist von A und B gleich weit entfernt?", "§(0|5)", "m schneidet die y-Achse bei (0 | 5).", ["Der gesuchte Punkt liegt auf m und auf der y-Achse."]],
        ["Gegeben sind A(3 | 2) und B(3 | 6). Welcher Punkt auf der y-Achse ist von A und B gleich weit entfernt?", "§(0|4)", "Die Mittelsenkrechte ist waagrecht und geht durch (3 | 4). Sie trifft die y-Achse bei (0 | 4).", ["Zeichne A und B. Wie verläuft die Mittelsenkrechte?"]],
        ["Wie konstruierst du die Mittelsenkrechte zu [AB] mit dem Zirkel?", ["Einen Kreis um die Mitte von [AB] zeichnen", "Von A aus eine Senkrechte zeichnen", "*Gleich große Kreise um A und B, dann die Schnittpunkte verbinden"], "Beide Schnittpunkte sind von A und B gleich weit entfernt, weil die Kreise gleich groß sind.", ["Jeder Schnittpunkt muss von A und B gleich weit entfernt sein."]],
      ],
    },

    // ---------- 5: Umkreis (mittel) ----------
    {
      titel: "Umkreis", min: 8,
      info: "Der Umkreis geht durch alle drei Ecken.",
      aufgaben: [
        ["Wie findest du den Mittelpunkt des Umkreises?", ["*Schnittpunkt der Mittelsenkrechten", "Schnittpunkt der Winkelhalbierenden", "Schnittpunkt der Höhen", "Mitte der längsten Seite"], "Der Mittelpunkt ist von allen drei Ecken gleich weit entfernt. Gleich weit von zwei Punkten: Das ist die Mittelsenkrechte.", ["Der Mittelpunkt ist von A, B und C gleich weit entfernt."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-5g.svg\" alt=\"Koordinatensystem mit dem Dreieck A(1 | 0), B(7 | 0), C(8 | 7) und seinem Umkreis. Der Mittelpunkt M liegt auf einem Gitterpunkt.\">Lies den Mittelpunkt M des Umkreises ab.", "§(4|4)", "M liegt 4 nach rechts und 4 nach oben: M(4 | 4)", ["Zuerst die x-Achse, dann die y-Achse."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-5g.svg\" alt=\"Koordinatensystem mit dem Dreieck A(1 | 0), B(7 | 0), C(8 | 7) und seinem Umkreis. Der Mittelpunkt M liegt auf einem Gitterpunkt.\">Wie groß ist der Radius in Kästchenlängen?", "§5", "Von M(4 | 4) waagrecht nach rechts bis zum Kreis: von 4 bis 9 sind es 5.", ["Geh von M waagrecht nach rechts bis zum Kreis und zähle."]],
        ["Drei Dörfer bauen ein gemeinsames Schwimmbad. Es soll von allen drei Dörfern gleich weit entfernt sein. Wo muss es stehen?", ["im Mittelpunkt des Inkreises", "genau in der Mitte zwischen zwei Dörfern", "*im Mittelpunkt des Umkreises"], "Die Dörfer sind die Ecken eines Dreiecks. Gleich weit von drei Punkten: Mittelpunkt des Umkreises.", ["Sind Punkte oder Geraden gegeben?"]],
        ["Ein Dreieck hat die Ecken A(0 | 0), B(6 | 0) und C(0 | 8). Zeichne es. Wo liegt der Mittelpunkt des Umkreises?", "§(3|4)", "Die Mittelsenkrechte zu [AB] hat x = 3, die zu [AC] hat y = 4. Sie schneiden sich in (3 | 4).", ["Die Mittelsenkrechte zu [AB] ist senkrecht, die zu [AC] waagrecht."]],
      ],
    },

    // ---------- 6: Inkreis (mittel) ----------
    {
      titel: "Inkreis", min: 8,
      schritte: [
        {
          art: "ordnen", titel: "Umkreis oder Inkreis?",
          info: "Der eine liegt außen herum, der andere innen drin.",
          gruppen: ["Umkreis", "Inkreis"],
          dinge: [
            ["geht durch alle drei Ecken", 0],
            ["berührt alle drei Seiten", 1],
            ["Mittelsenkrechten", 0],
            ["Winkelhalbierende", 1],
          ],
          hilfe: [
            "Der Umkreis geht durch die Ecken. Der Inkreis berührt die Seiten.",
          ],
        },
        {
          info: "Der Inkreis berührt alle drei Seiten.",
          aufgaben: [
            ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-5h.svg\" alt=\"Koordinatensystem mit dem Dreieck A(0 | 0), B(8 | 0), C(0 | 6) und seinem Inkreis. Der Mittelpunkt M liegt auf einem Gitterpunkt.\">Lies den Mittelpunkt M des Inkreises ab.", "§(2|2)", "M liegt 2 nach rechts und 2 nach oben: M(2 | 2)", ["Zuerst die x-Achse, dann die y-Achse."]],
            ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-5h.svg\" alt=\"Koordinatensystem mit dem Dreieck A(0 | 0), B(8 | 0), C(0 | 6) und seinem Inkreis. Der Mittelpunkt M liegt auf einem Gitterpunkt.\">Wie groß ist der Radius in Kästchenlängen?", "§2", "Der Kreis berührt die x-Achse genau unter M. Bis dorthin sind es 2.", ["Geh von M senkrecht nach unten bis zum Kreis."]],
            ["Drei Wege bilden ein Dreieck. Ein Brunnen soll von allen drei Wegen gleich weit entfernt sein. Wo muss er stehen?", ["im Mittelpunkt des Umkreises", "an einer Ecke", "*im Mittelpunkt des Inkreises"], "Gleich weit von drei Geraden: Mittelpunkt des Inkreises.", ["Sind Punkte oder Geraden gegeben?"]],
            ["Wie viele Winkelhalbierende musst du mindestens zeichnen, um den Mittelpunkt des Inkreises zu finden?", "§2", "Zwei genügen, denn die 3. geht durch denselben Punkt. Also 2.", ["Wie viele Geraden brauchst du für einen Schnittpunkt?"]],
          ],
        },
      ],
    },

    // ---------- 7: Kreis und Gerade (mittel) ----------
    {
      titel: "Kreis und Gerade", min: 8,
      info: "Vergleiche den Abstand vom Mittelpunkt mit dem Radius.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-5i.svg\" alt=\"Kreis um M mit dem Radius 4 cm und drei Geraden: a schneidet den Kreis unten, b berührt ihn oben, c verläuft oberhalb vorbei.\">Welche Gerade ist eine Tangente?", ["a", "*b", "c"], "b berührt den Kreis in genau einem Punkt.", ["Eine Tangente berührt den Kreis nur."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-5i.svg\" alt=\"Kreis um M mit dem Radius 4 cm und drei Geraden: a schneidet den Kreis unten, b berührt ihn oben, c verläuft oberhalb vorbei.\">Wie weit ist die Gerade b von M entfernt?", "§4|cm", "So weit wie der Radius: 4", ["b berührt den Kreis. Wie lang ist die Strecke von M zum Berührpunkt?"]],
        ["Ein Kreis hat den Radius 4 cm. Eine Gerade ist 3 cm vom Mittelpunkt entfernt. Wie viele Punkte haben beide gemeinsam?", "§2", "3 cm ist weniger als 4 cm. Die Gerade schneidet den Kreis in 2 Punkten.", ["Mach dir eine Skizze. Geht die Gerade durch den Kreis?"]],
        ["Wie groß ist der Winkel zwischen einer Tangente und dem Radius zum Berührpunkt?", "§90|°", "Die Tangente steht senkrecht auf dem Radius: 90°", ["Denk an ein Rad auf der Straße. Wie steht die Speiche, die genau nach unten zeigt?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-5j.svg\" alt=\"Vier Zeichnungen mit einer Geraden g. A: eine Parallele darüber. B: je eine Parallele darüber und darunter. C: ein Kreis auf g. D: eine Senkrechte zu g.\">Wo sind alle Punkte blau, die von g denselben festen Abstand haben?", ["A", "*B", "C", "D"], "Solche Punkte gibt es auf beiden Seiten von g: zwei Parallelen.", ["Der Abstand gilt nach oben und nach unten."]],
      ],
    },

    // ---------- 8: Beides zugleich (schwer) ----------
    {
      titel: "Beides zugleich", min: 9,
      info: "Erfülle zuerst die eine Bedingung, dann die andere. Übrig bleibt, was zu beiden passt.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-5k.svg\" alt=\"Vier Zeichnungen mit zwei Kreisen um A und B, die sich überschneiden. Blau ist bei A: alles in beiden Kreisen. B: nur die gemeinsame Fläche. C: nur der Kreis um A ohne den um B. D: alles außerhalb der Kreise.\">Sender A reicht 30 km weit, Sender B 20 km. Wo empfängt man beide?", ["A", "*B", "C", "D"], "Man muss in beiden Kreisen zugleich sein. Das ist nur die gemeinsame Fläche.", ["Der Ort muss im Kreis um A liegen und im Kreis um B."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-5k.svg\" alt=\"Vier Zeichnungen mit zwei Kreisen um A und B, die sich überschneiden. Blau ist bei A: alles in beiden Kreisen. B: nur die gemeinsame Fläche. C: nur der Kreis um A ohne den um B. D: alles außerhalb der Kreise.\">Wo empfängt man Sender A, aber nicht Sender B?", ["A", "B", "*C", "D"], "Im Kreis um A, aber außerhalb vom Kreis um B.", ["Nimm den ganzen Kreis um A. Was musst du wegnehmen?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-5l.svg\" alt=\"Vier Zeichnungen mit einem Kreis um A und der Mittelsenkrechten von A und B. Blau ist bei A: der ganze Kreis. B: alles links von der Mittelsenkrechten. C: das Stück vom Kreis rechts davon. D: das Stück vom Kreis links davon.\">Welche Fläche liegt im Kreis um A und zugleich näher bei A als bei B?", ["A", "B", "C", "*D"], "Die rote Mittelsenkrechte trennt: Links davon ist man näher bei A. Davon zählt nur, was im Kreis liegt.", ["Auf welcher Seite der roten Linie ist man näher bei A?"]],
        ["A und B sind 4 cm voneinander entfernt. Wie viele Punkte sind von A und von B genau 3 cm entfernt?", "§2", "Die Kreise um A und B mit dem Radius 3 cm schneiden sich in 2 Punkten.", ["Zeichne um A und um B einen Kreis mit dem Radius 3 cm."]],
        ["A und B sind 6 cm voneinander entfernt. Wie viele Punkte sind von A und von B genau 3 cm entfernt?", "§1", "Die beiden Kreise berühren sich nur: Es ist 1 Punkt, die Mitte von [AB].", ["3 cm + 3 cm = 6 cm. Wo treffen sich die Kreise?"]],
      ],
    },

    // ---------- 9: Zeichnen und ablesen (schwer) ----------
    {
      titel: "Zeichnen und ablesen", min: 10,
      info: "Hier brauchst du ein Koordinatensystem auf Papier, 1 cm für jede Einheit. Lies den gesuchten Punkt ab.",
      aufgaben: [
        ["A(0 | 0) und B(6 | 0) sind von S jeweils 5 cm entfernt. S liegt oberhalb der x-Achse. Gib S an.", "§(3|4)", "Kreise um A und B mit dem Radius 5 cm schneiden sich oben in S(3 | 4).", ["Stell den Zirkel auf 5 cm ein. Stich in A und in B ein."]],
        ["Gegeben sind A(0 | 0) und B(10 | 0). Das Dreieck ABC hat bei C einen rechten Winkel. C liegt oberhalb von [AB] und hat die x-Koordinate 2. Welche y-Koordinate hat C?", "§4", "C liegt auf dem Thaleskreis um (5 | 0) mit dem Radius 5 cm. Bei x = 2 liest du y = 4 ab.", ["Rechter Winkel bei C: Zeichne den Thaleskreis über [AB].", "Der Mittelpunkt ist (5 | 0)."]],
        ["Gegeben sind A(−1 | 0) und B(4 | 0). C liegt auf der y-Achse oberhalb der x-Achse, und der Winkel bei C ist 90° groß. Gib C an.", "§(0|2)", "Der Thaleskreis hat den Mittelpunkt (1,5 | 0) und den Radius 2,5 cm. Er schneidet die y-Achse in (0 | 2).", ["Zeichne den Thaleskreis über [AB].", "Der Mittelpunkt ist (1,5 | 0)."]],
        ["Welcher Punkt liegt auf dem Kreis um M(0 | 0) mit dem Radius 5 cm?", ["(4 | 4)", "*(3 | 4)", "(2 | 4)", "(5 | 1)"], "Nur (3 | 4) ist genau 5 cm von M entfernt.", ["Zeichne den Kreis und trag die vier Punkte ein."]],
      ],
    },

    // ---------- 10: Richtig beschreiben (schwer) ----------
    {
      titel: "Richtig beschreiben", min: 9,
      info: "Im Test gibt es nur dann einen Punkt, wenn die Beschreibung vollständig ist.",
      aufgaben: [
        ["„Wie findest du den Mittelpunkt des Umkreises?“ Welche Antwort bekommt den Punkt?", ["*Ich zeichne zwei Mittelsenkrechten. Ihr Schnittpunkt ist der Mittelpunkt.", "Ich zeichne die Mittelsenkrechte.", "Ich suche die Mitte vom Dreieck."], "Eine Mittelsenkrechte allein reicht nicht. Erst der Schnittpunkt von zweien legt den Mittelpunkt fest.", ["Kann ein anderer mit dieser Beschreibung den Punkt genau finden?"]],
        ["Wo liegt der Mittelpunkt des Umkreises bei einem rechtwinkligen Dreieck?", ["*in der Mitte der längsten Seite", "an der Ecke mit dem rechten Winkel", "immer außerhalb des Dreiecks"], "Der Umkreis ist dann der Thaleskreis über der längsten Seite.", ["Denk an den Thaleskreis."]],
        ["Ein Dreieck ABC hat bei C einen rechten Winkel, und [AB] ist 9 cm lang. Wie groß ist der Radius des Umkreises?", "§4,5|cm", "[AB] ist der Durchmesser: 9 : 2 = 4,5", ["Der Umkreis ist der Thaleskreis über [AB]."]],
        ["Liegt der Mittelpunkt des Umkreises immer im Dreieck?", ["Ja, das ist bei jedem Dreieck so.", "Nein, er liegt nie im Dreieck.", "*Nein, bei einem stumpfen Winkel liegt er außerhalb."], "Bei einem spitzwinkligen Dreieck liegt er innen, bei einem rechtwinkligen auf einer Seite, bei einem stumpfwinkligen außen.", ["Zeichne ein Dreieck mit einem Winkel von 130°."]],
        ["Alle Punkte P, die von A höchstens 4 cm entfernt sind. Welche Beschreibung stimmt?", ["Kreis um A mit Radius 4 cm, nur der Rand", "alles außerhalb vom Kreis um A mit Radius 4 cm", "*Kreis um A mit Radius 4 cm, innen und mit Rand"], "Höchstens 4 cm heißt: 4 cm oder weniger. Der Rand gehört dazu.", ["Darf P auch nur 1 cm von A entfernt sein?"]],
      ],
    },
  ],
});

/* Grundwissentest Mathematik 9, Kachel 1: Geraden

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Geraden",
  bild: "bilder/mathe/fun8.svg",
  info: "Steigung, Punkte, senkrecht",
  material: "Papier, Bleistift und Geodreieck. Kein Taschenrechner!",
  start: "Mit Geraden beginnt jeder Test. Wenn du die Steigung sicher ablesen und zeichnen kannst, hast du die ersten Punkte schon.",
  videos: [
    ["Lineare Funktion", "QUjYOBD2z_k", "4:46"],
    ["Steigung", "orBOmBFHd-w", "6:20"],
    ["Senkrechte Ursprungsgeraden", "ro-UF-Hsyhw", "4:31"],
    ["Nullstelle", "tk9lcM7lPgk", "3:43"],
  ],

  wissen: {
    text: [
      "<b>Ursprungsgerade:</b> y = m · x. Sie geht immer durch (0 | 0).",
      "<b>Steigung m:</b> Geh von einem Punkt der Geraden nach rechts und dann nach oben oder unten. m ist „hoch“ geteilt durch „rechts“. Nach unten heißt Minus.",
      "<b>Aus einem Punkt:</b> Liegt P(4 | 6) auf der Geraden, dann ist m = <span class=\"br\" role=\"img\" aria-label=\"6 durch 4\"><i>6</i><i>4</i></span> = 1,5.",
      "<b>Liegt P auf g?</b> Setz x ein. Kommt der y-Wert von P heraus, liegt P auf der Geraden.",
      "<b>Parallel:</b> gleiche Steigung. <b>Senkrecht:</b> Beide Steigungen ergeben malgenommen −1, zum Beispiel <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span> und −<span class=\"br\" role=\"img\" aria-label=\"3 durch 2\"><i>3</i><i>2</i></span>.",
      "<b>Nullstelle:</b> Setz y = 0 und löse nach x auf.",
    ],
  },

  reihen: [
    // ---------- 1: Steigung ablesen (leicht) ----------
    {
      titel: "Steigung ablesen", min: 6,
      info: "Such einen Punkt, an dem die Gerade genau durch eine Gitterkreuzung geht.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-1a.svg\" alt=\"Koordinatensystem mit zwei Geraden durch den Ursprung. g geht durch (1 | 3). h geht durch (2 | −1) und (−2 | 1).\">Wie groß ist die Steigung von g?", "§3", "Vom Ursprung geht es 1 nach rechts und 3 nach oben: m = <span class=\"br\" role=\"img\" aria-label=\"3 durch 1\"><i>3</i><i>1</i></span> = 3", ["Wie weit geht es von (0 | 0) bis (1 | 3) nach oben?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-1a.svg\" alt=\"Koordinatensystem mit zwei Geraden durch den Ursprung. g geht durch (1 | 3). h geht durch (2 | −1) und (−2 | 1).\">Wie groß ist die Steigung von h?", "§-0,5", "Vom Ursprung geht es 2 nach rechts und 1 nach unten: m = −<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> = −0,5", ["h fällt. Welches Vorzeichen hat die Steigung dann?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-1b.svg\" alt=\"Koordinatensystem mit einer Geraden g durch den Ursprung und die Punkte (3 | 2) und (−3 | −2)\">Wie groß ist die Steigung von g? Schreib sie als Bruch.", "§2/3", "Vom Ursprung geht es 3 nach rechts und 2 nach oben: m = <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span>", ["Geh 3 nach rechts. Wie weit geht es dann nach oben?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-1b.svg\" alt=\"Koordinatensystem mit einer Geraden g durch den Ursprung und die Punkte (3 | 2) und (−3 | −2)\">Welche Gleichung hat g?", ["y = 3/2 x", "y = −2/3 x", "*y = 2/3 x", "y = 2x + 3"], "m = <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span>, und die Gerade geht durch den Ursprung: y = <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span>x", ["Setz die Steigung für m ein: y = m · x"]],
        ["Eine Ursprungsgerade fällt ganz steil. Welche Gleichung passt?", ["y = 5x", "*y = −5x", "y = −0,2x", "y = 0,2x"], "Fällt heißt: m ist negativ. Steil heißt: Der Betrag von m ist groß.", ["Fällt oder steigt sie? Das sagt dir das Vorzeichen."]],
      ],
    },

    // ---------- 2: Punkte einsetzen (leicht) ----------
    {
      titel: "Punkte einsetzen", min: 6,
      info: "Setz ein, was du kennst. Dann bleibt nur eine Zahl übrig.",
      aufgaben: [
        ["Die Gerade g hat die Gleichung y = 3x. Welchen y-Wert hat sie bei x = 4?", "§12", "3 · 4 = 12", ["Setz x = 4 ein."]],
        ["Die Gerade g hat die Gleichung y = −0,5x. Welchen y-Wert hat sie bei x = −6?", "§3", "−0,5 · (−6) = 3", ["Minus mal Minus ergibt Plus."]],
        ["P(x | 7) liegt auf der Geraden y = 2x. Wie groß ist x?", "§3,5", "7 = 2x, also x = 3,5", ["Setz y = 7 ein."]],
        ["Liegt P(−2 | 8) auf der Geraden y = −4x?", ["*ja", "nein"], "−4 · (−2) = 8. Das ist der y-Wert von P.", ["Setz x = −2 ein."]],
        ["Liegt P(6 | −9) auf der Geraden y = −<span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span>x?", ["ja", "*nein"], "−<span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span> · 6 = −4, der Punkt P hat aber y = −9.", ["Setz x = 6 ein und vergleiche mit −9."]],
      ],
    },

    // ---------- 3: Gleichung finden (leicht) ----------
    {
      titel: "Gleichung finden", min: 7,
      info: "Die Steigung ist y geteilt durch x.",
      aufgaben: [
        ["Eine Ursprungsgerade geht durch P(2 | 6). Wie groß ist m?", "§3", "6 : 2 = 3", ["m = y : x"]],
        ["Eine Ursprungsgerade geht durch P(4 | −2). Wie groß ist m?", "§-0,5", "−2 : 4 = −0,5", ["Der Punkt liegt rechts unten. Also fällt die Gerade."]],
        ["Eine Ursprungsgerade geht durch P(−3 | 2). Wie groß ist m? Schreib m als Bruch.", "§-2/3", "2 : (−3) = −<span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span>", ["Plus geteilt durch Minus ist Minus."]],
        ["Eine Ursprungsgerade geht durch P(−5 | −4). Welche Gleichung hat sie?", ["*y = 0,8x", "y = −0,8x", "y = 1,25x", "y = −1,25x"], "−4 : (−5) = 0,8", ["Minus geteilt durch Minus ist Plus."]],
        ["Zwei Punkte liegen auf derselben Ursprungsgeraden: A(3 | 4,5) und B(8 | y). Wie groß ist y?", "§12", "m = 4,5 : 3 = 1,5 und 1,5 · 8 = 12", ["Rechne mit A zuerst die Steigung aus."]],
      ],
    },

    // ---------- 4: Welcher Graph passt? (mittel) ----------
    {
      titel: "Welcher Graph passt?", min: 7,
      info: "Lies aus der Gleichung: Wie weit nach rechts, und wie weit nach oben oder unten?",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-1c.svg\" alt=\"Vier Koordinatensysteme mit je einer Geraden durch den Ursprung. A: steigt, geht durch (2 | 3). B: steigt, geht durch (3 | 2). C: fällt, geht durch (2 | −3). D: fällt, geht durch (3 | −2).\">Welcher Graph gehört zu y = 1,5x?", ["*A", "B", "C", "D"], "1,5 = <span class=\"br\" role=\"img\" aria-label=\"3 durch 2\"><i>3</i><i>2</i></span>: 2 nach rechts, 3 nach oben. Das ist A.", ["Schreib 1,5 als Bruch: <span class=\"br\" role=\"img\" aria-label=\"3 durch 2\"><i>3</i><i>2</i></span>"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-1c.svg\" alt=\"Vier Koordinatensysteme mit je einer Geraden durch den Ursprung. A: steigt, geht durch (2 | 3). B: steigt, geht durch (3 | 2). C: fällt, geht durch (2 | −3). D: fällt, geht durch (3 | −2).\">Welcher Graph gehört zu y = −<span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span>x?", ["A", "B", "C", "*D"], "3 nach rechts und 2 nach unten. Das ist D.", ["Das Minus sagt dir: nach unten. Der Nenner sagt dir: nach rechts."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-1c.svg\" alt=\"Vier Koordinatensysteme mit je einer Geraden durch den Ursprung. A: steigt, geht durch (2 | 3). B: steigt, geht durch (3 | 2). C: fällt, geht durch (2 | −3). D: fällt, geht durch (3 | −2).\">Welche zwei Geraden stehen senkrecht aufeinander?", ["*A und D", "A und B", "A und C", "B und D"], "<span class=\"br\" role=\"img\" aria-label=\"3 durch 2\"><i>3</i><i>2</i></span> · <span class=\"j-kl\">(</span>−<span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span><span class=\"j-kl\">)</span> = −1", ["Die Steigungen müssen malgenommen −1 ergeben."]],
        ["Du willst y = −1,25x zeichnen und gehst 4 nach rechts. Wie viele Kästchen gehst du nach unten? 1 Kästchen ist 1 Einheit.", "§5", "−1,25 = −<span class=\"br\" role=\"img\" aria-label=\"5 durch 4\"><i>5</i><i>4</i></span>: 4 nach rechts, 5 nach unten", ["Rechne 1,25 · 4."]],
      ],
    },

    // ---------- 5: Parallel und senkrecht (mittel) ----------
    {
      titel: "Parallel und senkrecht", min: 8,
      info: "Senkrecht: Kehrbruch bilden und das Vorzeichen ändern.",
      aufgaben: [
        ["g hat die Steigung 4. h steht senkrecht auf g. Welche Steigung hat h?", "§-1/4", "Kehrbruch von 4 ist <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span>, mit dem anderen Vorzeichen −<span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span>", ["Die Steigungen ergeben malgenommen −1."]],
        ["g hat die Gleichung y = −<span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span>x. h steht senkrecht auf g. Welche Steigung hat h?", "§3/2", "Kehrbruch von <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span> ist <span class=\"br\" role=\"img\" aria-label=\"3 durch 2\"><i>3</i><i>2</i></span>, mit dem anderen Vorzeichen <span class=\"br\" role=\"img\" aria-label=\"3 durch 2\"><i>3</i><i>2</i></span>", ["Dreh den Bruch um. Aus Minus wird Plus."]],
        ["Welche zwei Geraden stehen senkrecht aufeinander?", ["y = 2x und y = −2x", "*y = 0,2x und y = −5x", "y = 3x und y = 1/3 x", "y = 0,5x und y = 2x"], "0,2 · (−5) = −1. Bei den anderen kommt −4, 1 und 1 heraus.", ["Nimm bei jedem Paar die Steigungen mal."]],
        ["Was weißt du über zwei verschiedene parallele Geraden?", ["*Sie haben dieselbe Steigung.", "Ihre Steigungen ergeben malgenommen −1.", "Beide gehen durch den Ursprung."], "Parallele Geraden sind gleich steil. Zwei verschiedene können nicht beide durch den Ursprung gehen.", ["Was bedeutet parallel für die Steilheit?"]],
        ["g geht durch den Ursprung und A(3 | 6). h geht auch durch den Ursprung und steht senkrecht auf g. Welcher Punkt liegt auf h?", ["B(4 | 2)", "B(2 | −4)", "B(−2 | 4)", "*B(4 | −2)"], "g hat m = 2, also hat h m = −<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span>. Und −<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 4 = −2", ["Rechne zuerst die Steigung von g aus."]],
      ],
    },

    // ---------- 6: Nullstelle (mittel) ----------
    {
      titel: "Nullstelle", min: 7,
      info: "Bei der Nullstelle schneidet der Graph die x-Achse. Dort ist y = 0.",
      aufgaben: [
        ["Wie groß ist die Nullstelle von y = x − 7?", "§7", "0 = x − 7, also x = 7", ["Setz y = 0."]],
        ["Wie groß ist die Nullstelle von y = 2x − 10?", "§5", "2x = 10, also x = 5", ["0 = 2x − 10"]],
        ["Wie groß ist die Nullstelle von y = −3x + 12?", "§4", "3x = 12, also x = 4", ["0 = −3x + 12. Bring 3x auf die andere Seite."]],
        ["Wie groß ist die Nullstelle von y = 0,5x + 3?", "§-6", "0,5x = −3, also x = −6", ["0 = 0,5x + 3"]],
        ["Wo schneidet jede Ursprungsgerade y = mx (mit m ≠ 0) die x-Achse?", ["bei x = m", "bei x = 1", "*bei x = 0", "nirgends"], "Sie geht durch (0 | 0), also ist die Nullstelle 0.", ["Durch welchen Punkt geht jede Ursprungsgerade?"]],
      ],
    },

    // ---------- 7: Tabelle und Gleichung (mittel) ----------
    {
      titel: "Tabelle und Gleichung", min: 7,
      schritte: [
        {
          art: "tabelle", titel: "Tabelle ausfüllen",
          info: "Die Gerade hat die Gleichung y = −1,5x.",
          kopf: ["x", "y"],
          zeilen: [
            ["−2", "[[3]]"],
            ["0", "[[0]]"],
            ["4", "[[-6]]"],
          ],
          hilfe: [
            "Für x = −2 rechnest du −1,5 · (−2).",
          ],
        },
        {
          info: "Teile y durch x. Bei einer Ursprungsgeraden kommt immer dasselbe heraus.",
          aufgaben: [
            ["Die Punkte (2 | 5), (4 | 10) und (−6 | −15) liegen auf einer Ursprungsgeraden. Wie groß ist m?", "§2,5", "5 : 2 = 2,5 und 10 : 4 = 2,5", ["Rechne y : x für einen der Punkte."]],
            ["Ein Punkt passt nicht zu den anderen. Welcher?", ["(1 | 0,6)", "(5 | 3)", "*(3 | 2)", "(10 | 6)"], "Bei den anderen ist y : x = 0,6. Bei (3 | 2) ist es <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span>.", ["Rechne bei allen vier Punkten y : x."]],
            ["Welcher Punkt liegt auf y = −<span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span>x?", ["(8 | 6)", "(−6 | 8)", "(6 | −8)", "*(8 | −6)"], "−<span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span> · 8 = −6", ["Setz die x-Werte ein."]],
          ],
        },
      ],
    },

    // ---------- 8: Fehler finden (schwer) ----------
    {
      titel: "Fehler finden", min: 8,
      info: "Im Test sollst du Fehler nicht nur finden, sondern auch beschreiben.",
      aufgaben: [
        ["Tom soll y = <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span>x zeichnen. Er geht vom Ursprung 2 nach rechts und 3 nach oben. Was hat er falsch gemacht?", ["Er hat das Vorzeichen vergessen.", "*Er hat Zähler und Nenner vertauscht.", "Er hätte nicht im Ursprung beginnen dürfen."], "Der Nenner sagt, wie weit es nach rechts geht: 3 nach rechts, 2 nach oben. Gezeichnet hat er y = 1,5x.", ["Welche Steigung hat die Gerade, die er gezeichnet hat?"]],
        ["Lea soll y = −2x zeichnen. Ihre Gerade geht durch (1 | 2). Was ist falsch?", ["Die Gerade geht nicht durch den Ursprung.", "*Das Vorzeichen der Steigung stimmt nicht.", "Sie hat x und y vertauscht."], "Bei x = 1 muss y = −2 sein. Ihre Gerade steigt, sie müsste aber fallen.", ["Setz x = 1 in die Gleichung ein."]],
        ["Jan sagt: „Zu y = 3x ist y = −3x senkrecht.“ Was hat er vergessen?", ["*den Kehrbruch", "das Minus", "den Achsenabschnitt"], "Senkrecht ist y = −<span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span>x, denn 3 · <span class=\"j-kl\">(</span>−<span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span><span class=\"j-kl\">)</span> = −1. Bei Jan kommt −9 heraus.", ["Nimm beide Steigungen mal. Kommt −1 heraus?"]],
        ["Mila rechnet für P(6 | 3): „m = 6 : 3 = 2.“ Was ist falsch?", ["*Sie hat x durch y geteilt.", "Sie hat falsch geteilt.", "Der Punkt liegt auf keiner Ursprungsgeraden."], "m = y : x = 3 : 6 = 0,5", ["Wie weit geht es nach oben, wie weit nach rechts?"]],
      ],
    },

    // ---------- 9: Geraden im Alltag (schwer) ----------
    {
      titel: "Geraden im Alltag", min: 9,
      info: "Jede direkte Proportionalität hat als Graph ein Stück einer Ursprungsgeraden.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-1d.svg\" alt=\"Diagramm: Waagrecht die Zeit in Minuten bis 6, senkrecht das Wasser in Litern bis 30. Die Gerade beginnt im Ursprung und geht durch (2 | 10) und (6 | 30).\">Aus einem Hahn läuft Wasser. Wie viele Liter sind es in jeder Minute?", "§5|l", "In 2 Minuten sind es 10 Liter, in einer Minute also 5.", ["Lies bei 2 Minuten ab."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-1d.svg\" alt=\"Diagramm: Waagrecht die Zeit in Minuten bis 6, senkrecht das Wasser in Litern bis 30. Die Gerade beginnt im Ursprung und geht durch (2 | 10) und (6 | 30).\">Welche Gleichung passt? x sind die Minuten, y die Liter.", ["y = x + 5", "*y = 5x", "y = 0,2x", "y = 5"], "In jeder Minute kommen 5 Liter dazu: y = 5x", ["Die Steigung sagt, wie viel in einer Minute dazukommt."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-1d.svg\" alt=\"Diagramm: Waagrecht die Zeit in Minuten bis 6, senkrecht das Wasser in Litern bis 30. Die Gerade beginnt im Ursprung und geht durch (2 | 10) und (6 | 30).\">Nach wie vielen Minuten ist eine Wanne mit 140 Litern voll?", "§28|min", "140 = 5x, also x = 28", ["Setz y = 140 in y = 5x ein."]],
        ["Ein zweiter Hahn ist weniger weit offen. Wie verläuft seine Gerade?", ["steiler, aber auch durch den Ursprung", "*flacher, aber auch durch den Ursprung", "parallel zur ersten Geraden"], "Es kommt weniger Wasser in der gleichen Zeit, also ist die Steigung kleiner. Nach 0 Minuten sind es immer 0 Liter.", ["Wie viel Wasser ist nach 0 Minuten da?"]],
        ["Für 1 Euro bekommst du 1,1 US-Dollar. Wie viel Dollar bekommst du für 250 Euro?", "§275", "y = 1,1x, also 1,1 · 250 = 275", ["Die Steigung ist 1,1."]],
      ],
    },

    // ---------- 10: Knobeln mit Geraden (schwer) ----------
    {
      titel: "Knobeln mit Geraden", min: 9,
      info: "Schreib zuerst die Gleichung auf. Eine Skizze hilft dir.",
      aufgaben: [
        ["P(x | −3) liegt auf der Geraden y = 0,75x. Wie groß ist x?", "§-4", "−3 = <span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span>x, also x = −3 · <span class=\"br\" role=\"img\" aria-label=\"4 durch 3\"><i>4</i><i>3</i></span> = −4", ["Setz y = −3 ein. 0,75 ist <span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span>."]],
        ["Die Gerade x = 3 geht senkrecht nach oben. Wo schneidet sie y = −2x? Gib den Punkt an.", "§(3|-6)", "Bei x = 3 ist y = −2 · 3 = −6, also (3 | −6)", ["Der Schnittpunkt hat x = 3. Setz das ein."]],
        ["Die Gerade y = 1,5x, die x-Achse und die Gerade x = 4 schließen ein Dreieck ein. Wie groß ist es in Flächeneinheiten?", "§12", "Bei x = 4 ist y = 6. Das Dreieck ist rechtwinklig: <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 4 · 6 = 12", ["Wie hoch ist die Gerade bei x = 4?", "Das Dreieck hat bei (4 | 0) einen rechten Winkel."]],
        ["g geht durch den Ursprung und P(a | 2a). Wie groß ist die Steigung von g?", "§2", "2a : a = 2", ["Setz zum Beispiel a = 3 ein."]],
        ["Auf der Geraden y = <span class=\"br\" role=\"img\" aria-label=\"3 durch 5\"><i>3</i><i>5</i></span>x liegt ein Punkt, bei dem y um 4 kleiner ist als x. Wie heißt er?", "§(10|6)", "x − <span class=\"br\" role=\"img\" aria-label=\"3 durch 5\"><i>3</i><i>5</i></span>x = <span class=\"br\" role=\"img\" aria-label=\"2 durch 5\"><i>2</i><i>5</i></span>x = 4, also x = 10 und y = 6", ["Der Unterschied zwischen x und y ist <span class=\"br\" role=\"img\" aria-label=\"2 durch 5\"><i>2</i><i>5</i></span> von x.", "<span class=\"br\" role=\"img\" aria-label=\"2 durch 5\"><i>2</i><i>5</i></span>x = 4"]],
      ],
    },
  ],
});

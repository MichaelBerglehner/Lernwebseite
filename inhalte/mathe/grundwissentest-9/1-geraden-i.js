/* Grundwissentest Mathematik 9, Kachel 1: Geraden

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Geraden",
  bild: "bilder/mathe/fun8.svg",
  info: "y = mx + t, parallel, senkrecht",
  material: "Papier, Bleistift und Geodreieck. Kein Taschenrechner!",
  start: "Mit Geraden beginnt jeder Test, oft sind es gleich drei Punkte. Lies immer zuerst t an der y-Achse ab, dann m.",
  videos: [
    ["Geraden mit y = mx + t", "rt92mhZvDzw", "7:24"],
    ["Punkte auf Geraden", "EfcdVCU7di0", "6:42"],
    ["Gleichung einer Geraden", "tnQ4qMwWKyI", "7:13"],
    ["Parallele Geraden", "KR4GKlh7TCA", "4:32"],
    ["Senkrechte Geraden", "sKB65B0qoyo", "4:39"],
    ["Besondere Geraden", "xXOsjzxPAiE", "4:38"],
  ],

  wissen: {
    text: [
      "<b>Gleichung:</b> y = mx + t. m ist die Steigung, t der y-Achsenabschnitt: Dort schneidet die Gerade die y-Achse.",
      "<b>Ablesen und zeichnen:</b> Beginne bei t auf der y-Achse. Geh dann so weit nach rechts, wie der Nenner von m sagt, und so weit hoch oder runter wie der Zähler.",
      "<b>t ausrechnen:</b> Setz m und einen Punkt in y = mx + t ein und löse nach t auf.",
      "<b>m aus zwei Punkten:</b> Unterschied der y-Werte geteilt durch Unterschied der x-Werte",
      "<b>Parallel:</b> gleiche Steigung. <b>Senkrecht:</b> m · m′ = −1, also Kehrbruch mit anderem Vorzeichen",
      "<b>Besonders:</b> y = 2 ist waagrecht, x = 3 ist senkrecht, y = x halbiert den I. und III. Quadranten.",
    ],
  },

  reihen: [
    // ---------- 1: Steigung und Achsenabschnitt (leicht) ----------
    {
      titel: "Steigung und Achsenabschnitt", min: 6,
      info: "Zuerst t an der y-Achse, dann m mit dem Steigungsdreieck.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-1e.svg\" alt=\"Koordinatensystem mit zwei Geraden. g schneidet die y-Achse bei 2 und geht durch (2 | 3). h schneidet die y-Achse bei 3 und geht durch (1 | 1) und (2 | −1).\">Wo schneidet g die y-Achse?", "§2", "g schneidet die y-Achse bei 2, also t = 2", ["Such den Punkt auf der y-Achse."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-1e.svg\" alt=\"Koordinatensystem mit zwei Geraden. g schneidet die y-Achse bei 2 und geht durch (2 | 3). h schneidet die y-Achse bei 3 und geht durch (1 | 1) und (2 | −1).\">Wie groß ist die Steigung von g?", "§0,5", "Von (0 | 2) geht es 2 nach rechts und 1 nach oben: m = <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> = 0,5", ["Geh von (0 | 2) nach rechts bis zur nächsten Gitterkreuzung."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-1e.svg\" alt=\"Koordinatensystem mit zwei Geraden. g schneidet die y-Achse bei 2 und geht durch (2 | 3). h schneidet die y-Achse bei 3 und geht durch (1 | 1) und (2 | −1).\">Welche Gleichung hat h?", ["*y = −2x + 3", "y = 2x + 3", "y = 3x − 2", "y = −0,5x + 3"], "h schneidet die y-Achse bei 3. Von dort geht es 1 nach rechts und 2 nach unten.", ["Lies t ab und dann m. Steigt oder fällt h?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-1f.svg\" alt=\"Koordinatensystem mit der Geraden g. Sie schneidet die y-Achse bei −1 und geht durch (4 | −4) und (−4 | 2).\">Welche Gleichung hat g?", ["*y = −0,75x − 1", "y = −0,75x + 1", "y = 0,75x − 1", "y = −4/3 x − 1"], "t = −1, und von dort geht es 4 nach rechts und 3 nach unten: m = −<span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span>", ["Von (0 | −1) bis (4 | −4): Wie weit nach unten?"]],
        ["Eine Gerade hat die Gleichung y = 7 − 2x. Wie groß ist ihre Steigung?", "§-2", "y = −2x + 7, also m = −2", ["Die Steigung ist die Zahl vor dem x."]],
      ],
    },

    // ---------- 2: Punkte einsetzen (leicht) ----------
    {
      titel: "Punkte einsetzen", min: 6,
      info: "Setz ein, was du kennst. Dann bleibt nur eine Zahl übrig.",
      aufgaben: [
        ["Die Gerade g hat die Gleichung y = 2x − 5. Welchen y-Wert hat sie bei x = 4?", "§3", "2 · 4 − 5 = 3", ["Setz x = 4 ein."]],
        ["P(x | 1) liegt auf der Geraden y = 3x − 8. Wie groß ist x?", "§3", "1 = 3x − 8, also 3x = 9 und x = 3", ["Setz y = 1 ein."]],
        ["Liegt P(−4 | 4) auf der Geraden y = −0,5x + 2?", ["*ja", "nein"], "−0,5 · (−4) + 2 = 2 + 2 = 4", ["Setz x = −4 ein."]],
        ["Liegt P(6 | 9) auf der Geraden y = <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span>x + 4?", ["ja", "*nein"], "<span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span> · 6 + 4 = 8, P hat aber y = 9.", ["Setz x = 6 ein und vergleiche mit 9."]],
        ["Q(−2 | y) liegt auf der Geraden y = −4x − 3. Wie groß ist y?", "§5", "−4 · (−2) − 3 = 8 − 3 = 5", ["Minus mal Minus ergibt Plus."]],
      ],
    },

    // ---------- 3: Welcher Graph passt? (leicht) ----------
    {
      titel: "Welcher Graph passt?", min: 6,
      info: "Schau zuerst auf die y-Achse, dann auf die Steigung.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-1g.svg\" alt=\"Vier Koordinatensysteme mit je einer Geraden. A: y-Achse bei 1, steigt flach. B: y-Achse bei 1, fällt flach. C: y-Achse bei −1, steigt steil. D: y-Achse bei −1, steigt flach.\">Welcher Graph gehört zu y = −0,5x + 1?", ["A", "*B", "C", "D"], "Die Gerade beginnt bei 1 und fällt. Das ist B.", ["Zwei Graphen schneiden die y-Achse bei 1. Welcher davon fällt?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-1g.svg\" alt=\"Vier Koordinatensysteme mit je einer Geraden. A: y-Achse bei 1, steigt flach. B: y-Achse bei 1, fällt flach. C: y-Achse bei −1, steigt steil. D: y-Achse bei −1, steigt flach.\">Welcher Graph gehört zu y = 2x − 1?", ["A", "B", "*C", "D"], "Die Gerade beginnt bei −1 und steigt steil. Das ist C.", ["Zwei Graphen schneiden die y-Achse bei −1. Welcher ist steiler?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-1g.svg\" alt=\"Vier Koordinatensysteme mit je einer Geraden. A: y-Achse bei 1, steigt flach. B: y-Achse bei 1, fällt flach. C: y-Achse bei −1, steigt steil. D: y-Achse bei −1, steigt flach.\">Welche zwei Geraden sind parallel?", ["A und B", "*A und D", "C und D", "B und D"], "A und D haben beide die Steigung <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span>.", ["Welche zwei sind gleich steil und steigen beide?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-1g.svg\" alt=\"Vier Koordinatensysteme mit je einer Geraden. A: y-Achse bei 1, steigt flach. B: y-Achse bei 1, fällt flach. C: y-Achse bei −1, steigt steil. D: y-Achse bei −1, steigt flach.\">Welche zwei Geraden stehen senkrecht aufeinander?", ["A und B", "A und C", "A und D", "*B und C"], "−<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 2 = −1", ["Die Steigungen ergeben malgenommen −1."]],
        ["Du zeichnest y = −<span class=\"br\" role=\"img\" aria-label=\"2 durch 5\"><i>2</i><i>5</i></span>x + 3. Welcher Punkt liegt auf deiner Geraden?", ["*(5 | 1)", "(2 | −2)", "(5 | 5)", "(0 | −3)"], "Von (0 | 3) geht es 5 nach rechts und 2 nach unten: (5 | 1)", ["Beginne bei (0 | 3)."]],
      ],
    },

    // ---------- 4: Schnitt mit den Achsen (mittel) ----------
    {
      titel: "Schnitt mit den Achsen", min: 7,
      info: "Auf der x-Achse ist y = 0. Auf der y-Achse ist x = 0.",
      aufgaben: [
        ["Wie groß ist die Nullstelle von y = 2x − 6?", "§3", "0 = 2x − 6, also x = 3", ["Setz y = 0."]],
        ["Wie groß ist die Nullstelle von y = −<span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span>x + 2?", "§6", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span>x = 2, also x = 6", ["0 = −<span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span>x + 2. Bring <span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span>x auf die andere Seite."]],
        ["Wo schneidet die Gerade y = 4x − 7 die y-Achse? Gib den Punkt an.", "§(0|-7)", "Auf der y-Achse ist x = 0, also y = −7: (0 | −7)", ["Welcher x-Wert gilt auf der ganzen y-Achse?"]],
        ["Eine Gerade schneidet die x-Achse bei 4 und die y-Achse bei −2. Wie groß ist ihre Steigung?", "§0,5", "Von (0 | −2) nach (4 | 0) geht es 4 nach rechts und 2 nach oben: m = 0,5", ["Zeichne beide Punkte ein."]],
        ["Die Gerade y = −1,5x + t hat die Nullstelle 2. Wie groß ist t?", "§3", "0 = −1,5 · 2 + t, also t = 3", ["Setz x = 2 und y = 0 ein."]],
      ],
    },

    // ---------- 5: Parallel und senkrecht (mittel) ----------
    {
      titel: "Parallel und senkrecht", min: 8,
      info: "Parallel: m bleibt. Senkrecht: Kehrbruch und anderes Vorzeichen.",
      aufgaben: [
        ["h ist parallel zu y = 3x − 2 und schneidet die y-Achse bei 5. Welche Gleichung hat h?", ["y = −3x + 5", "y = 5x − 2", "*y = 3x + 5", "y = −1/3 x + 5"], "Die Steigung bleibt 3, und t ist 5.", ["Was haben parallele Geraden gemeinsam?"]],
        ["h steht senkrecht auf y = −<span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span>x + 1. Welche Steigung hat h?", "§4/3", "Kehrbruch von <span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span> ist <span class=\"br\" role=\"img\" aria-label=\"4 durch 3\"><i>4</i><i>3</i></span>, mit dem anderen Vorzeichen <span class=\"br\" role=\"img\" aria-label=\"4 durch 3\"><i>4</i><i>3</i></span>", ["Dreh den Bruch um. Aus Minus wird Plus."]],
        ["h steht senkrecht auf y = 2x + 6 und geht durch P(0 | −1). Welche Gleichung hat h?", ["y = 0,5x − 1", "y = −2x − 1", "*y = −0,5x − 1", "y = −0,5x + 6"], "Senkrecht zu 2 ist −<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span>. P liegt auf der y-Achse, also t = −1.", ["Rechne zuerst die neue Steigung aus."]],
        ["h ist parallel zu y = −2x + 3 und geht durch P(1 | 4). Wie groß ist t bei h?", "§6", "4 = −2 · 1 + t, also t = 6", ["Die Steigung ist auch −2. Setz P ein."]],
        ["h steht senkrecht auf y = <span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span>x und geht durch P(2 | 1). Wie groß ist t bei h?", "§7", "m = −3 und 1 = −3 · 2 + t, also t = 7", ["Welche Steigung ist zu <span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span> senkrecht?", "Setz dann P ein."]],
      ],
    },

    // ---------- 6: Gleichung aus zwei Punkten (mittel) ----------
    {
      titel: "Gleichung aus zwei Punkten", min: 8,
      info: "Zuerst m aus beiden Punkten, dann t mit einem davon.",
      aufgaben: [
        ["Eine Gerade geht durch R(0 | 3) und S(2 | 7). Wie groß ist ihre Steigung?", "§2", "(7 − 3) : (2 − 0) = 4 : 2 = 2", ["Von 3 bis 7 und von 0 bis 2"]],
        ["Eine Gerade geht durch R(0 | 3) und S(2 | 7). Welche Gleichung hat sie?", ["y = 3x + 2", "y = 2x + 7", "*y = 2x + 3", "y = 0,5x + 3"], "m = 2, und R liegt auf der y-Achse, also t = 3.", ["Welcher Punkt verrät dir t?"]],
        ["Eine Gerade geht durch A(1 | 5) und B(4 | −1). Wie groß ist ihre Steigung?", "§-2", "(−1 − 5) : (4 − 1) = −6 : 3 = −2", ["Der y-Wert sinkt von 5 auf −1."]],
        ["Eine Gerade geht durch A(1 | 5) und B(4 | −1). Wie groß ist t?", "§7", "m = −2. Mit A: 5 = −2 · 1 + t, also t = 7", ["Setz m = −2 und A ein."]],
        ["Eine Gerade geht durch A(−3 | 2) und B(3 | 4). Wo schneidet sie die y-Achse?", "§3", "m = 2 : 6 = <span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span>. Mit B: 4 = <span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span> · 3 + t, also t = 3", ["Rechne zuerst m aus. Oder: Die y-Achse liegt genau in der Mitte zwischen A und B."]],
      ],
    },

    // ---------- 7: Besondere Geraden (mittel) ----------
    {
      titel: "Besondere Geraden", min: 7,
      info: "Nicht jede Gerade hat die Form y = mx + t.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-1h.svg\" alt=\"Koordinatensystem mit drei besonderen Geraden. a: waagrecht durch (0 | 2). b: senkrecht durch (−3 | 0). c: durch den Ursprung, (1 | 1) und (2 | 2).\">Welche Gleichung hat a?", ["*y = 2", "x = 2", "y = 2x", "y = x + 2"], "Alle Punkte auf a haben den y-Wert 2.", ["Welche Koordinate ist bei allen Punkten auf a gleich?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-1h.svg\" alt=\"Koordinatensystem mit drei besonderen Geraden. a: waagrecht durch (0 | 2). b: senkrecht durch (−3 | 0). c: durch den Ursprung, (1 | 1) und (2 | 2).\">Welche Gleichung hat b?", ["y = −3", "y = −3x", "y = x − 3", "*x = −3"], "Alle Punkte auf b haben den x-Wert −3.", ["Welche Koordinate ist bei allen Punkten auf b gleich?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-1h.svg\" alt=\"Koordinatensystem mit drei besonderen Geraden. a: waagrecht durch (0 | 2). b: senkrecht durch (−3 | 0). c: durch den Ursprung, (1 | 1) und (2 | 2).\">c halbiert den I. und den III. Quadranten. Welche Gleichung hat c?", ["y = −x", "y = 1", "x = 1", "*y = x"], "Bei jedem Punkt auf c sind x und y gleich, also m = 1 und t = 0.", ["Lies zwei Punkte ab."]],
        ["Welche Gerade hat keinen gemeinsamen Punkt mit der x-Achse?", ["x = −5", "y = −5x", "y = x − 5", "*y = −5"], "y = −5 liegt waagrecht unter der x-Achse, also parallel dazu.", ["Welche Gerade ist parallel zur x-Achse?"]],
        ["Welche Gerade verläuft nicht durch den II. Quadranten? Dort ist x negativ und y positiv.", ["y = −x + 1", "y = 4", "x = −2", "*y = 2x − 3"], "y = 2x − 3 ist für negative x immer negativ. Die anderen drei laufen oben links durch.", ["Zeichne jede Gerade kurz auf."]],
      ],
    },

    // ---------- 8: Fehler finden (schwer) ----------
    {
      titel: "Fehler finden", min: 8,
      info: "Im Test sollst du Fehler nicht nur finden, sondern auch beschreiben.",
      aufgaben: [
        ["Tom soll y = −<span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span>x + 2 zeichnen. Er geht von (0 | 2) aus 3 nach rechts und 4 nach unten. Was ist falsch?", ["*Er hat Zähler und Nenner vertauscht.", "Er hat t und m vertauscht.", "Er hätte nach oben gehen müssen."], "Der Nenner sagt, wie weit es nach rechts geht: 4 nach rechts, 3 nach unten.", ["Welche Steigung hat seine Gerade?"]],
        ["Lea soll y = 2x − 1 zeichnen. Ihre Gerade schneidet die x-Achse bei −1 und hat die Steigung 2. Was ist falsch?", ["*Sie hat t an der x-Achse eingetragen.", "Sie hat das Vorzeichen von m nicht beachtet.", "Sie hat m und t vertauscht."], "t = −1 gehört an die y-Achse: Die Gerade muss durch (0 | −1) gehen.", ["Auf welcher Achse liest man t ab?"]],
        ["Jan sagt: „Die Gerade 2y = 6x + 8 hat die Steigung 6.“ Was hat er vergessen?", ["das Minus", "*durch 2 zu teilen", "8 abzuziehen"], "Geteilt durch 2 wird daraus y = 3x + 4. Die Steigung ist 3.", ["Links muss y allein stehen."]],
        ["Mila rechnet m aus A(2 | 1) und B(5 | 7): „m = (5 − 2) : (7 − 1) = 0,5.“ Was ist falsch?", ["*Sie hat x durch y geteilt.", "Sie hat falsch abgezogen.", "Sie hat A und B vertauscht."], "m = (7 − 1) : (5 − 2) = 6 : 3 = 2", ["Hoch geteilt durch rechts"]],
        ["Die Gerade g hat die Gleichung y = −4x + 1. Ben sagt: „y = <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span>x + 1 ist senkrecht dazu.“ Stimmt das?", ["*ja", "nein"], "−4 · <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span> = −1. Dass t gleich ist, stört nicht.", ["Nimm beide Steigungen mal."]],
      ],
    },

    // ---------- 9: Geraden im Alltag (schwer) ----------
    {
      titel: "Geraden im Alltag", min: 9,
      info: "t ist der Wert am Anfang, m die Änderung bei jedem Schritt.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-1i.svg\" alt=\"Diagramm: Waagrecht die Strecke in 100 km bis 8, senkrecht das Benzin im Tank in Litern bis 60. Die Gerade beginnt bei 50 Litern, fällt gleichmäßig und geht durch (5 | 20).\">Ein Auto fährt mit vollem Tank los. Wie viel Liter sind am Anfang im Tank?", "§50|l", "Die Gerade beginnt bei 50.", ["Lies an der y-Achse ab."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-1i.svg\" alt=\"Diagramm: Waagrecht die Strecke in 100 km bis 8, senkrecht das Benzin im Tank in Litern bis 60. Die Gerade beginnt bei 50 Litern, fällt gleichmäßig und geht durch (5 | 20).\">Wie viel Liter braucht das Auto auf 100 km?", "§6|l", "Bei 500 km sind noch 20 l da. 30 l für 500 km, also 6 l für 100 km", ["Lies bei 5 ab, das sind 500 km.", "Wie viel ist bis dahin verbraucht?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-1i.svg\" alt=\"Diagramm: Waagrecht die Strecke in 100 km bis 8, senkrecht das Benzin im Tank in Litern bis 60. Die Gerade beginnt bei 50 Litern, fällt gleichmäßig und geht durch (5 | 20).\">Welche Gleichung passt? x ist die Strecke in 100 km, y das Benzin in Litern.", ["*y = −6x + 50", "y = 6x + 50", "y = 50x − 6", "y = −50x + 6"], "Am Anfang 50, je 100 km 6 weniger", ["Wird es mehr oder weniger?"]],
        ["Lina hat 45 € und spart jede Woche 7,50 €. Nach wie vielen Wochen hat sie 120 €?", "§10", "120 = 7,5x + 45, also 7,5x = 75 und x = 10", ["Stell die Gleichung auf: y = 7,5x + 45"]],
        ["Eine Kerze ist 24 cm hoch und wird jede Stunde 3 cm kürzer. Nach wie vielen Stunden ist sie abgebrannt?", "§8|h", "y = −3x + 24. Die Nullstelle ist 24 : 3 = 8", ["Abgebrannt heißt: y = 0"]],
      ],
    },

    // ---------- 10: Umformen und knobeln (schwer) ----------
    {
      titel: "Umformen und knobeln", min: 9,
      info: "Bring jede Gleichung zuerst auf die Form y = mx + t.",
      aufgaben: [
        ["Wie groß ist die Steigung?<span class=\"j-rechnung\">−6x + 2y + 8 = 0</span>", "§3", "2y = 6x − 8, also y = 3x − 4 und m = 3", ["Bring −6x und 8 auf die andere Seite. Dann teilst du durch 2."]],
        ["Wo schneidet diese Gerade die y-Achse?<span class=\"j-rechnung\">4x + 5y − 15 = 0</span>", "§3", "x = 0: 5y = 15, also y = 3", ["Setz x = 0."]],
        ["Die Geraden y = 2x − 1 und x = 4 schneiden sich. In welchem Punkt?", "§(4|7)", "2 · 4 − 1 = 7, also (4 | 7)", ["Der Schnittpunkt hat x = 4."]],
        ["Die Gerade y = −<span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span>x + 4 und die beiden Achsen schließen ein Dreieck ein. Wie groß ist es in Flächeneinheiten?", "§12", "Nullstelle 6 und t = 4. Das Dreieck ist rechtwinklig: <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 6 · 4 = 12", ["Wo schneidet die Gerade beide Achsen?"]],
        ["Für welches a sind die Geraden y = 3x + 1 und 2y = ax − 5 parallel?", "§6", "y = <span class=\"br\" role=\"img\" aria-label=\"a durch 2\"><i>a</i><i>2</i></span>x − 2,5. Aus <span class=\"br\" role=\"img\" aria-label=\"a durch 2\"><i>a</i><i>2</i></span> = 3 folgt a = 6", ["Teile die zweite Gleichung durch 2."]],
      ],
    },
  ],
});

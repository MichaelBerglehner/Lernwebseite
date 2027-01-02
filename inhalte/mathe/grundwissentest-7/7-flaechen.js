/* Grundwissentest Mathematik 7, Kachel 7: Flächen

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Flächen",
  bild: "bilder/mathe/fla6.svg",
  info: "Dreieck, Trapez, Drachenviereck",
  material: "Papier, Bleistift und Geodreieck. Kein Taschenrechner!",
  start: "Eine Formelsammlung gibt es im Test nicht. Die Formeln unten solltest du also auswendig können.",
  videos: [
    ["Höhe von Figuren", "0-rg1csH7Wk", "4:11"],
    ["Parallelogramm", "qrwqZEf4PWM", "3:39"],
    ["Dreieck", "UKS0Z_bAtHU", "3:12"],
    ["Trapez", "4HwNjdQ41xQ", "3:41"],
    ["Drachenviereck", "1gR1xlDji7I", "2:49"],
    ["Zusammengesetzte Figuren", "PqYwZdpCZEI", "3:03"],
  ],

  wissen: {
    text: [
      "<b>Parallelogramm:</b> A = g · h. Die Höhe h steht senkrecht auf der Grundseite g, sie ist nicht die schräge Seite.",
      "<b>Dreieck:</b> A = <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · g · h, also ein halbes Parallelogramm",
      "<b>Trapez:</b> A = <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · (a + c) · h. Die Seiten a und c sind parallel.",
      "<b>Drachenviereck, Raute und Quadrat:</b> A = <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · e · f mit den beiden Diagonalen",
      "<b>Umfang:</b> Zähle alle Seiten außen herum zusammen.",
      "<b>Zerlegen:</b> Teile schwierige Figuren in Rechtecke und Dreiecke, oder zieh ein Stück ab.",
    ],
  },

  reihen: [
    // ---------- 1: Parallelo­gramm und Dreieck (leicht) ----------
    {
      titel: "Parallelo­gramm und Dreieck", min: 6,
      info: "Grundseite und Höhe stehen immer senkrecht aufeinander.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-7a.svg\" alt=\"Parallelogramm mit einer 6 cm langen Grundseite, 4 cm langen schrägen Seiten und der Höhe 3,5 cm\">Wie groß ist der Flächeninhalt?", "§21|cm²", "6 · 3,5 = 21", ["Grundseite mal Höhe"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-7a.svg\" alt=\"Parallelogramm mit einer 6 cm langen Grundseite, 4 cm langen schrägen Seiten und der Höhe 3,5 cm\">Welche Angabe brauchst du für den Flächeninhalt nicht?", ["6 cm", "3,5 cm", "*4 cm"], "Die schräge Seite mit 4 cm steht nicht senkrecht auf der Grundseite.", ["Welche Länge ist nicht die Höhe und nicht die Grundseite dazu?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-7b.svg\" alt=\"Dreieck mit einer 8 cm langen Grundseite und der Höhe 5 cm\">Wie groß ist der Flächeninhalt?", "§20|cm²", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 8 · 5 = 20", ["Halbe Grundseite mal Höhe"]],
        ["Bei einem Dreieck stehen zwei Seiten senkrecht aufeinander. Sie sind 6 cm und 9 cm lang. Wie groß ist der Flächeninhalt?", "§27|cm²", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 6 · 9 = 27", ["Nimm die eine Seite als Grundseite. Dann ist die andere die Höhe."]],
        ["Ein Parallelogramm hat den Flächeninhalt 34 cm². Eine Diagonale teilt es in zwei gleiche Dreiecke. Wie groß ist eines davon?", "§17|cm²", "34 : 2 = 17", ["Beide Dreiecke sind gleich groß."]],
      ],
    },

    // ---------- 2: Drachenviereck und Raute (leicht) ----------
    {
      titel: "Drachenviereck und Raute", min: 6,
      info: "Du brauchst nur die beiden Diagonalen, die Seiten nicht.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-7c.svg\" alt=\"Drachenviereck mit der senkrechten Diagonalen e und der waagrechten Diagonalen f, die sich im rechten Winkel schneiden\">Es ist e = 10 cm und f = 7 cm. Wie groß ist der Flächeninhalt?", "§35|cm²", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 10 · 7 = 35", ["Diagonale mal Diagonale, davon die Hälfte"]],
        ["Bei einer Raute sind die Diagonalen 12 cm und 5 cm lang. Wie groß ist der Flächeninhalt?", "§30|cm²", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 12 · 5 = 30", ["Für die Raute gilt dieselbe Formel wie für das Drachenviereck."]],
        ["Bei einem Quadrat ist jede Diagonale 6 cm lang. Wie groß ist der Flächeninhalt?", "§18|cm²", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 6 · 6 = 18", ["Auch ein Quadrat ist ein Drachenviereck. Beide Diagonalen sind gleich lang."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-7c.svg\" alt=\"Drachenviereck mit der senkrechten Diagonalen e und der waagrechten Diagonalen f, die sich im rechten Winkel schneiden\">Um das Drachenviereck liegt ein Rechteck, das oben, unten, links und rechts genau anstößt. Wie groß ist das Rechteck im Vergleich?", ["viermal so groß", "gleich groß", "*doppelt so groß", "um 2 cm² größer"], "Das Rechteck hat die Seiten e und f, also e · f. Das Drachenviereck ist die Hälfte davon.", ["Wie lang sind die Seiten von diesem Rechteck?"]],
      ],
    },

    // ---------- 3: Umfang (leicht) ----------
    {
      titel: "Umfang", min: 6,
      info: "Mach dir eine Skizze und schreib an jede Seite ihre Länge.",
      aufgaben: [
        ["Ein gleichseitiges Dreieck hat 7 cm lange Seiten. Wie groß ist der Umfang?", "§21|cm", "3 · 7 = 21", ["Alle drei Seiten sind gleich lang."]],
        ["Bei einem gleichschenkligen Dreieck sind die Schenkel je 9 cm lang. Der Umfang ist 26 cm. Wie lang ist die Basis?", "§8|cm", "26 − 2 · 9 = 26 − 18 = 8", ["Zieh beide Schenkel vom Umfang ab."]],
        ["Eine Raute hat den Umfang 26 cm. Wie lang ist eine Seite?", "§6,5|cm", "26 : 4 = 6,5", ["Bei einer Raute sind alle vier Seiten gleich lang."]],
        ["Ein Drachenviereck hat zwei Seiten mit 4 cm und zwei mit 7 cm. Wie groß ist der Umfang?", "§22|cm", "2 · 4 + 2 · 7 = 8 + 14 = 22", ["Jede Länge kommt zweimal vor."]],
        ["Ein gleichseitiges Dreieck und ein Quadrat haben beide den Umfang 36 cm. Um wie viel ist eine Seite vom Dreieck länger als eine vom Quadrat?", "§3|cm", "Dreieck: 36 : 3 = 12. Quadrat: 36 : 4 = 9. Unterschied: 12 − 9 = 3", ["Rechne beide Seiten einzeln aus."]],
      ],
    },

    // ---------- 4: Trapez (mittel) ----------
    {
      titel: "Trapez", min: 7,
      info: "Zähle zuerst die beiden parallelen Seiten zusammen.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-7d.svg\" alt=\"Trapez mit den parallelen Seiten a = 9 cm unten und c = 5 cm oben, den schrägen Seiten b und d und der Höhe h = 4 cm\">Wie groß ist der Flächeninhalt?", "§28|cm²", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · (9 + 5) · 4 = <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 14 · 4 = 28", ["Wie lang sind a und c zusammen?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-7d.svg\" alt=\"Trapez mit den parallelen Seiten a = 9 cm unten und c = 5 cm oben, den schrägen Seiten b und d und der Höhe h = 4 cm\">Welche Seiten brauchst du für den Flächeninhalt nicht?", ["a und c", "*b und d", "a und b"], "In der Formel stehen nur die parallelen Seiten a und c und die Höhe.", ["Welche Seiten sind nicht parallel?"]],
        ["Ein Trapez hat die parallelen Seiten 7 cm und 4 cm und die Höhe 6 cm. Wie groß ist der Flächeninhalt?", "§33|cm²", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 11 · 6 = 33", ["7 + 4 = 11. Dann mal 6 und die Hälfte davon."]],
        ["Ein Trapez ist 30 cm² groß. Die parallelen Seiten sind zusammen 12 cm lang. Wie hoch ist es?", "§5|cm", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 12 = 6 und 30 : 6 = 5", ["Setz in die Formel ein: 30 = <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 12 · h"]],
        ["Ein Trapez ist 24 cm² groß und 4 cm hoch. Eine der parallelen Seiten ist 8 cm lang. Wie lang ist die andere?", "§4|cm", "24 = <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · (8 + c) · 4 = 2 · (8 + c). Also 8 + c = 12 und c = 4", ["<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 4 = 2. Wie groß muss die Klammer sein?"]],
      ],
    },

    // ---------- 5: Auf Kästchenpapier (mittel) ----------
    {
      titel: "Auf Kästchenpapier", min: 7,
      info: "Zähle Grundseite und Höhe in Kästchen. 4 Kästchen sind im Heft 1 cm² groß.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-7e.svg\" alt=\"Kästchenpapier mit drei Figuren. A: Dreieck, 6 Kästchen breit und 4 hoch. B: Parallelogramm, 4 breit und 3 hoch. C: Trapez, unten 8 und oben 3 Kästchen breit, 3 hoch.\">Wie viele Kästchen ist das Dreieck A groß?", "§12", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 6 · 4 = 12", ["Unten sind es 6 Kästchen. Wie hoch ist die Spitze?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-7e.svg\" alt=\"Kästchenpapier mit drei Figuren. A: Dreieck, 6 Kästchen breit und 4 hoch. B: Parallelogramm, 4 breit und 3 hoch. C: Trapez, unten 8 und oben 3 Kästchen breit, 3 hoch.\">Wie viele Kästchen ist das Parallelogramm B groß?", "§12", "4 · 3 = 12", ["Zähle die untere Seite und die Höhe, nicht die schräge Seite."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-7e.svg\" alt=\"Kästchenpapier mit drei Figuren. A: Dreieck, 6 Kästchen breit und 4 hoch. B: Parallelogramm, 4 breit und 3 hoch. C: Trapez, unten 8 und oben 3 Kästchen breit, 3 hoch.\">Wie viele Kästchen ist das Trapez C groß?", "§16,5", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · (8 + 3) · 3 = 16,5", ["Unten sind es 8 Kästchen, oben 3. Wie hoch ist es?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-7e.svg\" alt=\"Kästchenpapier mit drei Figuren. A: Dreieck, 6 Kästchen breit und 4 hoch. B: Parallelogramm, 4 breit und 3 hoch. C: Trapez, unten 8 und oben 3 Kästchen breit, 3 hoch.\">Wie viele cm² sind das beim Dreieck A im Heft?", "§3|cm²", "12 : 4 = 3", ["4 Kästchen sind 1 cm²."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-7e.svg\" alt=\"Kästchenpapier mit drei Figuren. A: Dreieck, 6 Kästchen breit und 4 hoch. B: Parallelogramm, 4 breit und 3 hoch. C: Trapez, unten 8 und oben 3 Kästchen breit, 3 hoch.\">Ein anderes Dreieck soll genauso groß sein wie A, aber nur 3 Kästchen hoch. Wie breit muss es unten sein?", "§8", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · g · 3 = 12, also g · 3 = 24 und g = 8", ["Grundseite mal Höhe muss doppelt so groß sein wie 12."]],
      ],
    },

    // ---------- 6: Rückwärts rechnen (mittel) ----------
    {
      titel: "Rückwärts rechnen", min: 8,
      info: "Schreib die Formel hin und setz ein, was du kennst.",
      aufgaben: [
        ["Ein Parallelogramm ist 42 cm² groß. Die Höhe ist 6 cm. Wie lang ist die Grundseite?", "§7|cm", "g · 6 = 42, also g = 7", ["6 mal wie viel ist 42?"]],
        ["Ein Dreieck ist 18 cm² groß. Die Grundseite ist 9 cm lang. Wie hoch ist es?", "§4|cm", "Das Doppelte ist 36. 36 : 9 = 4", ["Verdopple zuerst die Fläche. Dann hast du Grundseite mal Höhe."]],
        ["Ein Drachenviereck ist 20 cm² groß. Eine Diagonale ist 8 cm lang. Wie lang ist die andere?", "§5|cm", "Das Doppelte ist 40. 40 : 8 = 5", ["e · f ist doppelt so groß wie die Fläche."]],
        ["Ein Quadrat ist 49 cm² groß. Wie groß ist sein Umfang?", "§28|cm", "Eine Seite ist 7 cm lang, also 4 · 7 = 28", ["Welche Zahl ergibt mit sich selbst malgenommen 49?"]],
        ["Ein Quadrat ist 32 cm² groß. Wie lang ist eine Diagonale?", "§8|cm", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · e · e = 32, also e · e = 64 und e = 8", ["Beim Quadrat sind beide Diagonalen gleich lang.", "Welche Zahl ergibt mit sich selbst malgenommen 64?"]],
      ],
    },

    // ---------- 7: Gleich groß oder größer? (mittel) ----------
    {
      titel: "Gleich groß oder größer?", min: 8,
      info: "Probiere es mit einfachen Zahlen aus, wenn keine gegeben sind.",
      aufgaben: [
        ["Ein Dreieck soll so groß sein wie ein Rechteck mit 5 cm und 3 cm. Es ist 6 cm hoch. Wie lang ist seine Grundseite?", "§5|cm", "Das Rechteck hat 15 cm². <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · g · 6 = 15, also 3 · g = 15 und g = 5", ["Wie groß ist das Rechteck?"]],
        ["Ein Quadrat ist 25 cm² groß. Die Seiten werden doppelt so lang. Wie groß ist es jetzt?", "§100|cm²", "Aus 5 cm werden 10 cm: 10 · 10 = 100", ["Wie lang ist eine Seite am Anfang?"]],
        ["Ein Dreieck und ein Parallelogramm haben dieselbe Grundseite und dieselbe Höhe. Was stimmt?", ["Beide sind gleich groß.", "Das Dreieck ist doppelt so groß.", "*Das Parallelogramm ist doppelt so groß."], "Beim Dreieck nimmt man nur die Hälfte von g · h.", ["Vergleiche die beiden Formeln."]],
        ["Bei einem Dreieck wird die Grundseite verdoppelt und die Höhe halbiert. Was passiert mit dem Flächeninhalt?", ["Er wird doppelt so groß.", "Er wird halb so groß.", "*Er bleibt gleich."], "Zum Beispiel g = 4, h = 6: Fläche 12. Danach g = 8, h = 3: auch 12", ["Probiere es mit g = 4 cm und h = 6 cm aus."]],
        ["Ein Rechteck mit 6 cm und 4 cm und ein Quadrat haben den gleichen Umfang. Um wie viel ist das Quadrat größer?", "§1|cm²", "Der Umfang ist 20 cm, also ist eine Quadratseite 5 cm lang. 25 − 24 = 1", ["Wie groß ist der Umfang? Wie lang ist dann eine Seite vom Quadrat?"]],
      ],
    },

    // ---------- 8: Zerlegen und ergänzen (schwer) ----------
    {
      titel: "Zerlegen und ergänzen", min: 9,
      info: "Zeichne Hilfslinien ein. Suche Rechtecke und Dreiecke.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-7f.svg\" alt=\"Giebelwand eines Hauses: unten ein Rechteck, 6 m breit und 4 m hoch, darüber ein Dreieck, das 3 m hoch ist\">Wie groß ist die ganze Giebelwand?", "§33|m²", "Rechteck 6 · 4 = 24, Dreieck <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 6 · 3 = 9, zusammen 33", ["Unten ist ein Rechteck, oben ein Dreieck.", "Das Dreieck ist 6 m breit und 3 m hoch."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-7g.svg\" alt=\"Sechseck auf Kästchenpapier: In der Mitte ein Rechteck, 5 Kästchen breit und 4 hoch, links und rechts je ein Dreieck, 2 Kästchen breit und 4 hoch\">Wie viele Kästchen ist das Sechseck groß?", "§28", "Rechteck 5 · 4 = 20, zwei Dreiecke mit je <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 4 · 2 = 4, zusammen 28", ["In der Mitte liegt ein Rechteck. Was bleibt links und rechts?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-7h.svg\" alt=\"Rechteck, 8 cm breit und 5 cm hoch. Oben ist ein Dreieck ausgeschnitten, das so breit wie das Rechteck und 3 cm hoch ist.\">Wie groß ist die blaue Fläche?", "§28|cm²", "Rechteck 8 · 5 = 40, das fehlende Dreieck <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 8 · 3 = 12. 40 − 12 = 28", ["Rechne das ganze Rechteck aus und zieh das Dreieck ab."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-7f.svg\" alt=\"Giebelwand eines Hauses: unten ein Rechteck, 6 m breit und 4 m hoch, darüber ein Dreieck, das 3 m hoch ist\">Ein Liter Farbe reicht für 8 m². In der Wand ist ein Fenster mit 1 m². Wie viele Liter brauchst du für einen Anstrich?", "§4|l", "33 − 1 = 32 und 32 : 8 = 4", ["Zieh das Fenster von der Wand ab."]],
        ["Ein Rechteck ist 8 cm lang und 6 cm breit. Die Mitten der vier Seiten werden zu einer Raute verbunden. Wie groß ist die Raute?", "§24|cm²", "Die Diagonalen sind 8 cm und 6 cm lang: <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 8 · 6 = 24", ["Zeichne es auf. Wie lang sind die Diagonalen der Raute?"]],
      ],
    },

    // ---------- 9: Umfang und Fläche zugleich (schwer) ----------
    {
      titel: "Umfang und Fläche zugleich", min: 9,
      info: "Schreib beide Formeln auf und überlege, was du schon weißt.",
      aufgaben: [
        ["Ein Rechteck hat den Umfang 22 cm und den Flächeninhalt 30 cm². Wie lang und wie breit ist es?", "§6;5", "6 + 5 = 11 ist der halbe Umfang, und 6 · 5 = 30", ["Länge und Breite ergeben zusammen 11. Und malgenommen?"]],
        ["Ein gleichseitiges Dreieck mit 10 cm langen Seiten und ein Rechteck haben den gleichen Umfang. Das Rechteck ist 9 cm lang. Wie breit ist es?", "§6|cm", "Umfang 30 cm. Länge und Breite sind zusammen 15 cm, also 15 − 9 = 6", ["Wie groß ist der Umfang vom Dreieck?", "Länge und Breite sind zusammen halb so lang wie der Umfang."]],
        ["Eine Raute hat den Umfang 20 cm. Die Diagonalen sind 8 cm und 6 cm lang. Wie groß ist der Flächeninhalt?", "§24|cm²", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 8 · 6 = 24. Den Umfang brauchst du nicht.", ["Welche Angaben stehen in der Formel?"]],
        ["Ein Parallelogramm hat die Seiten a = 8 cm und b = 5 cm. Die Höhe auf a ist 4 cm. Wie lang ist die Höhe auf b?", "§6,4|cm", "A = 8 · 4 = 32 cm². 5 · h = 32, also h = 32 : 5 = 6,4", ["Rechne zuerst den Flächeninhalt mit a aus.", "Mit b muss dieselbe Fläche herauskommen."]],
        ["Ein Rechteck ist dreimal so lang wie breit. Sein Umfang ist 32 cm. Wie groß ist sein Flächeninhalt?", "§48|cm²", "Länge und Breite sind zusammen 16 cm: 12 und 4. 12 · 4 = 48", ["Länge und Breite sind zusammen vier gleiche Teile."]],
      ],
    },

    // ---------- 10: Beet, Zaun und Drachen (schwer) ----------
    {
      titel: "Beet, Zaun und Drachen", min: 9,
      info: "Entscheide zuerst: Umfang oder Flächeninhalt?",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-7i.svg\" alt=\"Rechteckiges Beet an einer Hauswand. Drei Seiten haben einen Zaun, die vierte ist die Hauswand. Die Seite an der Wand ist 7 m lang.\">Für das Beet sind 17 m Zaun da. An der Hauswand braucht man keinen. Wie breit wird das Beet, von der Wand aus gemessen?", "§5|m", "17 − 7 = 10 m bleiben für die beiden gleichen Seiten: 10 : 2 = 5", ["Die lange Seite gegenüber der Wand braucht 7 m Zaun.", "Der Rest verteilt sich auf zwei gleich lange Seiten."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-7i.svg\" alt=\"Rechteckiges Beet an einer Hauswand. Drei Seiten haben einen Zaun, die vierte ist die Hauswand. Die Seite an der Wand ist 7 m lang.\">Wie groß ist das Beet, wenn es 7 m lang und 5 m breit ist?", "§35|m²", "7 · 5 = 35", ["Länge mal Breite"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-7i.svg\" alt=\"Rechteckiges Beet an einer Hauswand. Drei Seiten haben einen Zaun, die vierte ist die Hauswand. Die Seite an der Wand ist 7 m lang.\">Herr Huber will mit denselben 17 m Zaun ein Beet, das an der Wand 9 m lang ist. Wie viel Quadratmeter hat es dann?", "§36|m²", "17 − 9 = 8, also zwei Seiten mit 4 m. 9 · 4 = 36", ["Wie viel Zaun bleibt für die zwei anderen Seiten?"]],
        ["Ein Papierdrachen hat zwei Leisten, die sich im rechten Winkel kreuzen. Sie sind 80 cm und 60 cm lang. Wie viel Papier braucht man ohne den Rand?", "§2400|cm²", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 80 · 60 = 2400", ["Die Leisten sind die Diagonalen von einem Drachenviereck."]],
        ["Ein dreieckiges Segel ist unten 3 m breit und 5 m hoch. 1 m² Stoff kostet 24 €. Was kostet der Stoff für das Segel?", "§180|€", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 3 · 5 = 7,5 m² und 7,5 · 24 = 180", ["Wie groß ist das Segel?"]],
      ],
    },
  ],
});

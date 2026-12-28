/* Prüfungstraining Mathematik II/III, Kachel 5: Teil B: Parabel und Gerade

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner darüber. */

PRUEFUNG_M2.push({
  titel: "Teil B: Parabel und Gerade",
  bild: "bilder/pruefung/k-m2-5.svg",
  info: "Dreiecke zwischen zwei Graphen, Länge und Fläche mit x",
  material: "Formelsammlung, Taschenrechner, Geodreieck, Papier und Stift",
  start: "Zwischen einer Parabel und einer Geraden wandern Dreiecke hin und her. Diese Aufgabe kommt fast jedes Jahr und bringt viele Punkte. Der Ablauf ist immer gleich, und genau den lernst du hier.",

  wissen: {
    bild: "m2-5a.svg",
    alt: "Parabel p und Gerade g, dazu das Dreieck A1B1C1 für x = −1",
    text: [
      "<b>Länge einer senkrechten Strecke:</b> oberer y-Wert minus unterer y-Wert. Mit x geht es genauso: Term oben − (Term unten). Vergiss die Klammer nicht.",
      "<b>Flächen:</b> Dreieck ½ · Grundlinie · Höhe, Parallelogramm Grundlinie · Höhe, Trapez ½ · (a + c) · h",
      "<b>Größter oder kleinster Wert:</b> Bring den Term in die Scheitelform. Oder rechne x = −b : (2a).",
      "<b>Gleichung lösen:</b> Alles auf eine Seite, dann die Lösungsformel: x = (−b ± √(b² − 4ac)) : (2a)",
      "<b>Wo ist Schluss?</b> Wo sich die Graphen schneiden, ist die Strecke 0 lang.",
    ],
  },

  reihen: [
    // ---------- 1: Zuerst die Gleichung (leicht) ----------
    {
      titel: "Zuerst die Gleichung", min: 8,
      info: "<b>Angabe:</b> Die Parabel p hat die Gleichung y = −0,25x² + bx + c. Sie geht durch P(−2 | 1) und Q(4 | 4).",
      aufgaben: [
        ["Setz P(−2 | 1) ein. Welche Gleichung entsteht?", ["2b + c = 2", "−2b + c = 0", "−2b + c = 1", "*−2b + c = 2"], "1 = −0,25 · 4 − 2b + c, also 1 = −1 − 2b + c und −2b + c = 2", ["(−2)² = 4 und −0,25 · 4 = −1", "Bring die −1 auf die andere Seite."]],
        ["Setz Q(4 | 4) ein. Welche Gleichung entsteht?", ["4b + c = 0", "16b + c = 8", "4b + c = 4", "*4b + c = 8"], "4 = −0,25 · 16 + 4b + c, also 4 = −4 + 4b + c und 4b + c = 8", ["4² = 16 und −0,25 · 16 = −4"]],
        ["Löse das Gleichungssystem. Wie groß ist b?", "§1", "Zweite minus erste Gleichung: 6b = 6, also b = 1", ["Zieh die erste Gleichung von der zweiten ab. Dann fällt c weg."]],
        ["Und wie groß ist c?", "§4", "4 · 1 + c = 8, also c = 4. Die Parabel hat die Gleichung y = −0,25x² + x + 4.", ["Setz b = 1 in 4b + c = 8 ein."]],
        ["Welche Koordinaten hat der Scheitel von y = −0,25x² + x + 4?", "§(2|5)", "x = −b : (2a) = −1 : (−0,5) = 2. Dann y = −0,25 · 4 + 2 + 4 = 5, also S(2 | 5)", ["Die x-Koordinate ist −b : (2a). Setz sie danach in die Gleichung ein."]],
      ],
    },

    // ---------- 2: Zieh das Dreieck über die Graphen (leicht) ----------
    {
      titel: "Zieh das Dreieck über die Graphen", min: 9,
      schritte: [
        {
          art: "werkzeug", name: "dreieckschar", titel: "Zieh das Dreieck über die Graphen",
          info: "A und C haben immer dieselbe x-Koordinate. B liegt 4 Einheiten weiter rechts. Wo ist die Strecke AC am längsten? Wo hört es auf?",
          daten: {"p": [-0.25, 1, 4], "g": [0.5, -3], "x": [-4.3, 6.3, -1], "b": 4, "fenster": [-5, 11, -6, 6]},
          hilfe: [
            "Beweg den Regler langsam nach rechts und schau auf die Länge.",
            "Wenn A und C zusammenfallen, gibt es kein Dreieck mehr. Dort schneiden sich p und g.",
          ],
        },
        {
          bild: "m2-5b.svg",
          alt: "Parabel p und Gerade g mit zwei Dreiecken der Schar",
          info: "<b>Angabe:</b> p: y = −0,25x² + x + 4 und g: y = 0,5x − 3. Punkte A<sub>n</sub> auf p und C<sub>n</sub> auf g haben dieselbe x-Koordinate x. Die Punkte B<sub>n</sub> liegen 4 Einheiten rechts von der Strecke [A<sub>n</sub>C<sub>n</sub>].",
          aufgaben: [
            ["Für welchen x-Wert ist die Strecke [AC] am längsten?", "§1", "Beim Ziehen siehst du: Bei x = 1 ist die Strecke am längsten.", ["Geh noch einmal einen Schritt zurück und zieh den Regler."]],
            ["Wie lang ist sie dort? Rechne mit x = 1.", "§7,25|LE", "p: −0,25 + 1 + 4 = 4,75. g: 0,5 − 3 = −2,5. Länge: 4,75 − (−2,5) = 7,25", ["Setz x = 1 in beide Gleichungen ein.", "Oberer y-Wert minus unterer y-Wert. Achte auf das Minus."]],
            ["Welchen Flächeninhalt hat das Dreieck dann?", "§14,5|FE", "A = ½ · 7,25 · 4 = 14,5", ["Die Grundlinie ist [AC], die Höhe ist 4."]],
            ["Warum ist die Höhe bei allen Dreiecken gleich?", ["weil [AC] immer gleich lang ist", "*weil B immer 4 Einheiten rechts von [AC] liegt", "weil B immer auf der Geraden g liegt"], "Die Höhe ist der waagrechte Abstand von B zur senkrechten Strecke [AC]. Er ist immer 4.", ["Die Strecke [AC] ist senkrecht. I<sub>n</sub> welche Richtung misst du dann die Höhe?"]],
            ["Welchen Flächeninhalt hat das Dreieck A<sub>2</sub>B<sub>2</sub>C<sub>2</sub> für x = 3?", "§12,5|FE", "p: −2,25 + 3 + 4 = 4,75. g: 1,5 − 3 = −1,5. Länge 6,25. A = ½ · 6,25 · 4 = 12,5", ["Berechne zuerst wieder die Länge von [AC] für x = 3."]],
          ],
        },
      ],
    },

    // ---------- 3: Strecken zwischen zwei Graphen (leicht) ----------
    {
      titel: "Strecken zwischen zwei Graphen", min: 9,
      bild: "m2-5d.svg",
      alt: "Parabel p über der Geraden g, dazwischen zwei senkrechte Strecken: P1Q1 bei x = 1 und P2Q2 bei x = 4",
      info: "<b>Angabe:</b> p: y = x² − 4x + 5 und g: y = x − 4. Die Punkte P<sub>n</sub> auf p und Q<sub>n</sub> auf g haben dieselbe x-Koordinate x.",
      aufgaben: [
        ["Für x = 1 entsteht die Strecke [P<sub>1</sub>Q<sub>1</sub>]. Welche Koordinaten hat P<sub>1</sub>?", "§(1|2)", "y = 1 − 4 + 5 = 2, also P<sub>1</sub>(1 | 2)", ["Setz x = 1 in die Gleichung von p ein."]],
        ["Welche Koordinaten hat Q<sub>1</sub>?", "§(1|-3)", "y = 1 − 4 = −3, also Q<sub>1</sub>(1 | −3)", ["Setz x = 1 in die Gleichung von g ein."]],
        ["Wie lang ist [P<sub>1</sub>Q<sub>1</sub>]?", "§5|LE", "2 − (−3) = 5", ["Oberer y-Wert minus unterer y-Wert"]],
        ["Stell die Länge <span class=\"ueber\">P<sub>n</sub>Q<sub>n</sub></span> in Abhängigkeit von x auf.", "§term:x²-5x+9", "x² − 4x + 5 − (x − 4) = x² − 4x + 5 − x + 4 = x² − 5x + 9", ["Term von p minus Term von g. Setz den Term von g in Klammern."]],
        ["Für welches x ist die Strecke am kürzesten?", "§2,5", "x = −b : (2a) = 5 : 2 = 2,5", ["Der Term x² − 5x + 9 ist selbst eine Parabel. Wo liegt ihr Scheitel?"]],
        ["Wie lang ist die kürzeste Strecke?", "§2,75|LE", "2,5² − 5 · 2,5 + 9 = 6,25 − 12,5 + 9 = 2,75", ["Setz x = 2,5 in den Term ein."]],
      ],
    },

    // ---------- 4: Die Länge der Strecke (mittel) ----------
    {
      titel: "Die Länge der Strecke", min: 11,
      bild: "m2-5b.svg",
      alt: "Parabel p und Gerade g mit zwei Dreiecken der Schar",
      info: "<b>Angabe:</b> p: y = −0,25x² + x + 4 und g: y = 0,5x − 3. Punkte A<sub>n</sub> auf p und C<sub>n</sub> auf g haben dieselbe x-Koordinate x. Die Punkte B<sub>n</sub> liegen 4 Einheiten rechts von der Strecke [A<sub>n</sub>C<sub>n</sub>].",
      aufgaben: [
        ["Berechne die y-Koordinate von A<sub>1</sub> für x = −1.", "§2,75", "y = −0,25 · 1 − 1 + 4 = 2,75", ["Setz x = −1 in die Gleichung von p ein."]],
        ["Berechne die y-Koordinate von C<sub>1</sub> für x = −1.", "§-3,5", "y = 0,5 · (−1) − 3 = −3,5", ["Setz x = −1 in die Gleichung von g ein."]],
        ["Wie lang ist die Strecke [A<sub>1</sub>C<sub>1</sub>]?", "§6,25|LE", "2,75 − (−3,5) = 6,25", ["Oberer y-Wert minus unterer y-Wert"]],
        ["Stell die Länge <span class=\"ueber\">A<sub>n</sub>C<sub>n</sub></span> in Abhängigkeit von x auf und fasse zusammen.", "§term:-0,25x²+0,5x+7", "−0,25x² + x + 4 − (0,5x − 3) = −0,25x² + 0,5x + 7", ["Oben minus unten, genau wie bei x = −1: Term von p minus Term von g", "−0,25x² + x + 4 − (0,5x − 3). Achte auf die Klammer."]],
        ["Für welchen Wert von x ist die Strecke [A<sub>n</sub>C<sub>n</sub>] am längsten?", "§1", "−0,25(x² − 2x) + 7 = −0,25(x − 1)² + 7,25. Der größte Wert liegt bei x = 1.", ["Bring den Term in die Scheitelform.", "Klammere −0,25 aus: −0,25(x² − 2x) + 7"]],
        ["Wie lang ist sie dann?", "§7,25|LE", "−0,25 + 0,5 + 7 = 7,25", ["Setz x = 1 in den Term ein."]],
      ],
    },

    // ---------- 5: Der Flächeninhalt (mittel) ----------
    {
      titel: "Der Flächeninhalt", min: 11,
      bild: "m2-5b.svg",
      alt: "Parabel p und Gerade g mit zwei Dreiecken der Schar",
      info: "<b>Angabe:</b> Bei den Dreiecken A<sub>n</sub>B<sub>n</sub>C<sub>n</sub> ist die Grundlinie <span class=\"ueber\">A<sub>n</sub>C<sub>n</sub></span> = (−0,25x² + 0,5x + 7) LE. Die Höhe ist immer 4 LE.",
      aufgaben: [
        ["Stell den Flächeninhalt A der Dreiecke in Abhängigkeit von x auf.", "§term:-0,5x²+x+14", "A(x) = ½ · (−0,25x² + 0,5x + 7) · 4 = 2 · (−0,25x² + 0,5x + 7) = −0,5x² + x + 14", ["A = ½ · Grundlinie · Höhe", "½ · 4 = 2. Multipliziere jedes Glied mit 2."]],
        ["Für welche Werte von x ist der Flächeninhalt 10 FE groß? Gib beide an.", "§-2;4", "−0,5x² + x + 14 = 10, also x² − 2x − 8 = 0 und x = 1 ± √9, damit x = 4 oder x = −2", ["Setz −0,5x² + x + 14 = 10 und bring alles auf eine Seite.", "Mal −2: x² − 2x − 8 = 0. Dann die Lösungsformel."]],
        ["Gibt es in der Schar ein Dreieck mit 15 FE?", ["ja, eines", "ja, zwei", "*nein"], "Der größte Flächeninhalt liegt bei x = 1: −0,5 + 1 + 14 = 14,5 FE. 15 FE werden nie erreicht.", ["Wie groß ist der Flächeninhalt höchstens? Der Scheitel liegt bei x = 1."]],
        ["Es gibt nur Dreiecke, solange A über C liegt. Bis zu welchem größten x-Wert geht das?", "§≈6,39", "−0,25x² + 0,5x + 7 = 0, also x² − 2x − 28 = 0 und x = 1 + √29 = 6,39", ["Am Rand ist die Strecke 0 lang.", "x² − 2x − 28 = 0. Du brauchst die größere Lösung."]],
        ["Für x = 1 ist das Dreieck gleichschenklig, B liegt auf halber Höhe. Wie groß ist der Winkel bei B?", "§≈84,37|°", "Halbe Grundlinie: 7,25 : 2 = 3,625. tan = 3,625 : 4, also 42,18°. Verdoppelt: 84,37°", ["Halbiere das Dreieck. Dann entsteht ein rechtwinkliges Dreieck mit den Katheten 3,625 und 4.", "Berechne den halben Winkel mit tan und verdopple ihn."]],
      ],
    },

    // ---------- 6: Rechtecke (mittel) ----------
    {
      titel: "Rechtecke", min: 11,
      bild: "m2-5c.svg",
      alt: "Parabel p, Gerade g und das Rechteck P1Q1R1S1 für x = 1",
      info: "<b>Angabe:</b> p: y = 0,5x² − 2x − 1 und g: y = −0,5x + 6. Punkte P<sub>n</sub> auf p und S<sub>n</sub> auf g haben dieselbe x-Koordinate x. Zusammen mit Q<sub>n</sub> und R<sub>n</sub> sind sie Eckpunkte von Rechtecken, die 3 LE breit sind.",
      aufgaben: [
        ["Welchen y-Wert hat der Scheitel von p?", "§-3", "0,5(x² − 4x) − 1 = 0,5(x − 2)² − 3, also S(2 | −3)", ["Bring p in die Scheitelform."]],
        ["Stell die Länge <span class=\"ueber\">P<sub>n</sub>S<sub>n</sub></span> in Abhängigkeit von x auf.", "§term:-0,5x²+1,5x+7", "−0,5x + 6 − (0,5x² − 2x − 1) = −0,5x² + 1,5x + 7", ["Hier liegt die Gerade oben: Term von g minus Term von p"]],
        ["Stell den Flächeninhalt der Rechtecke in Abhängigkeit von x auf.", "§term:-1,5x²+4,5x+21", "3 · (−0,5x² + 1,5x + 7) = −1,5x² + 4,5x + 21", ["Länge mal Breite, die Breite ist 3"]],
        ["Für welchen Wert von x ist der Flächeninhalt am größten?", "§1,5", "−1,5(x² − 3x) + 21 = −1,5(x − 1,5)² + 24,375. Der größte Wert liegt bei x = 1,5.", ["Scheitelform: Halbiere die Zahl vor dem x in der Klammer."]],
        ["Für welche Werte von x ist das Rechteck ein Quadrat? Gib beide auf zwei Stellen gerundet an.", "§≈-1,70;4,70", "Quadrat: Länge = 3. −0,5x² + 1,5x + 7 = 3, also x² − 3x − 8 = 0 und x = 1,5 ± √10,25. Damit x = −1,70 oder x = 4,70", ["Beim Quadrat ist die Länge genauso groß wie die Breite, also 3.", "x² − 3x − 8 = 0"]],
      ],
    },

    // ---------- 7: Parallelogramme (mittel) ----------
    {
      titel: "Parallelogramme", min: 13,
      bild: "m2-5e.svg",
      alt: "Parabel p, Gerade g und das Parallelogramm A1B1C1D1 für x = 1. A1 und B1 liegen auf g, D1 liegt auf p.",
      info: "<b>Angabe:</b> p: y = −0,5x² + 2x + 4 und g: y = 0,5x − 2. Punkte D<sub>n</sub> auf p und A<sub>n</sub> auf g haben dieselbe x-Koordinate x. Von A<sub>n</sub> geht es 4 nach rechts und 2 nach oben zu B<sub>n</sub>, von D<sub>n</sub> genauso zu C<sub>n</sub>.",
      aufgaben: [
        ["Wie lang ist die Seite [A<sub>1</sub>D<sub>1</sub>] für x = 1?", "§7|LE", "p: −0,5 + 2 + 4 = 5,5. g: 0,5 − 2 = −1,5. Länge: 5,5 − (−1,5) = 7", ["Setz x = 1 in beide Gleichungen ein."]],
        ["Welchen Flächeninhalt hat das Parallelogramm für x = 1?", "§28|FE", "Grundlinie mal Höhe: 7 · 4 = 28. Die Höhe ist der waagrechte Abstand 4.", ["Grundlinie ist die senkrechte Seite [A<sub>1</sub>D<sub>1</sub>]. Wie weit ist [B<sub>1</sub>C<sub>1</sub>] davon entfernt?"]],
        ["Stell den Flächeninhalt der Parallelogramme in Abhängigkeit von x auf.", "§term:-2x²+6x+24", "Länge: −0,5x² + 2x + 4 − (0,5x − 2) = −0,5x² + 1,5x + 6. Mal 4: −2x² + 6x + 24", ["Zuerst die Länge: Term von p minus Term von g", "Dann mal 4"]],
        ["Welcher Flächeninhalt ist der größte?", "§28,5|FE", "x = −6 : (−4) = 1,5. A = −2 · 2,25 + 9 + 24 = 28,5", ["Wo liegt der Scheitel? Setz diesen x-Wert in den Term ein."]],
        ["Für welche Werte von x ist der Flächeninhalt 20 FE groß?", "§≈-0,56;3,56", "−2x² + 6x + 24 = 20, also x² − 3x − 2 = 0 und x = 1,5 ± √4,25. Damit x = −0,56 oder x = 3,56", ["Setz gleich 20 und teile durch −2: x² − 3x − 2 = 0"]],
        ["Für welche Werte von x ist das Parallelogramm eine Raute?", "§≈-0,80;3,80", "<span class=\"ueber\">A<sub>n</sub>B<sub>n</sub></span> = √(4² + 2²) = √20. Also −0,5x² + 1,5x + 6 = √20 und damit x = −0,80 oder x = 3,80", ["Bei einer Raute sind alle Seiten gleich lang. Wie lang ist [A<sub>n</sub>B<sub>n</sub>]? Geh 4 nach rechts und 2 nach oben.", "−0,5x² + 1,5x + 6 = √20. Bring alles auf eine Seite."]],
      ],
    },

    // ---------- 8: Besondere Dreiecke (schwer) ----------
    {
      titel: "Besondere Dreiecke", min: 13,
      bild: "m2-5b.svg",
      alt: "Parabel p und Gerade g mit zwei Dreiecken der Schar",
      info: "<b>Angabe:</b> Bei den Dreiecken A<sub>n</sub>B<sub>n</sub>C<sub>n</sub> ist die Grundlinie <span class=\"ueber\">A<sub>n</sub>C<sub>n</sub></span> = (−0,25x² + 0,5x + 7) LE, höchstens aber 7,25 LE. Die Höhe ist 4 LE. B<sub>n</sub> liegt auf halber Höhe zwischen A<sub>n</sub> und C<sub>n</sub>.",
      aufgaben: [
        ["Für welche Werte von x ist die Grundlinie 6 LE lang?", "§≈-1,24;3,24", "−0,25x² + 0,5x + 7 = 6, also x² − 2x − 4 = 0 und x = 1 ± √5. Damit x = −1,24 oder x = 3,24", ["Setz den Term gleich 6 und bring alles auf eine Seite."]],
        ["Wie lang sind dann die beiden Schenkel [A<sub>n</sub>B<sub>n</sub>] und [C<sub>n</sub>B<sub>n</sub>]?", "§5|LE", "Halbe Grundlinie 3, Höhe 4: √(3² + 4²) = 5", ["Die Höhe halbiert die Grundlinie. Nimm den Satz des Pythagoras."]],
        ["Wie lang müsste die Grundlinie sein, damit der Winkel bei B<sub>n</sub> genau 90° groß ist?", "§8|LE", "Dann ist das halbe Dreieck gleichschenklig-rechtwinklig: halbe Grundlinie = Höhe = 4, also 8.", ["Halber Winkel: 45°. Wie lang ist dann die halbe Grundlinie?"]],
        ["Gibt es in der Schar ein solches Dreieck?", ["ja, eines", "ja, zwei", "*nein"], "Die Grundlinie ist höchstens 7,25 lang, gebraucht werden 8.", ["Wie lang ist die Grundlinie höchstens?"]],
        ["Wie lang muss die Grundlinie sein, damit das Dreieck gleichseitig ist?", "§≈4,62|LE", "Im gleichseitigen Dreieck gilt h = ½ · a · √3. Aus 4 = ½ · a · √3 wird a = 8 : √3 = 4,62", ["Höhe im gleichseitigen Dreieck: h = ½ · a · √3", "Oder: Der halbe Winkel bei B<sub>n</sub> ist 30° groß. tan 30° = halbe Grundlinie : 4"]],
        ["Für welche Werte von x gibt es gleichseitige Dreiecke?", "§≈-2,24;4,24", "−0,25x² + 0,5x + 7 = 8 : √3 führt zu x = −2,24 oder x = 4,24. Rechne mit dem genauen Wert weiter.", ["Setz den Term gleich 8 : √3.", "Mal −4: x² − 2x − 28 + 32 : √3 = 0"]],
      ],
    },

    // ---------- 9: Trapeze (schwer) ----------
    {
      titel: "Trapeze", min: 14,
      bild: "m2-5f.svg",
      alt: "Parabel p und fallende Gerade g, dazwischen ein Trapez mit zwei senkrechten Seiten im Abstand 2",
      info: "<b>Angabe:</b> p: y = −0,25x² + x + 5 und g: y = −0,5x − 1. A<sub>n</sub> und B<sub>n</sub> liegen auf g, D<sub>n</sub> und C<sub>n</sub> auf p. A<sub>n</sub> und D<sub>n</sub> haben die x-Koordinate x, B<sub>n</sub> und C<sub>n</sub> die x-Koordinate x + 2.",
      aufgaben: [
        ["Wie lang ist [AD] für x = 0?", "§6|LE", "p: 5. g: −1. Länge: 5 − (−1) = 6", ["Setz x = 0 in beide Gleichungen ein."]],
        ["Wie lang ist dann [BC]? Beachte: Diese Seite liegt bei x = 2.", "§8|LE", "p: −1 + 2 + 5 = 6. g: −1 − 1 = −2. Länge: 6 − (−2) = 8", ["Setz x = 2 in beide Gleichungen ein."]],
        ["Welchen Flächeninhalt hat dieses Trapez?", "§14|FE", "A = ½ · (6 + 8) · 2 = 14", ["Trapez: ½ · (a + c) · h. Die Höhe ist der waagrechte Abstand."]],
        ["Stell die Länge <span class=\"ueber\">A<sub>n</sub>D<sub>n</sub></span> in Abhängigkeit von x auf.", "§term:-0,25x²+1,5x+6", "−0,25x² + x + 5 − (−0,5x − 1) = −0,25x² + 1,5x + 6", ["Term von p minus Term von g. Minus mal minus wird plus."]],
        ["Setz jetzt x + 2 statt x ein: Welcher Term gehört zu <span class=\"ueber\">B<sub>n</sub>C<sub>n</sub></span>?", "§term:-0,25x²+0,5x+8", "−0,25(x + 2)² + 1,5(x + 2) + 6 = −0,25x² − x − 1 + 1,5x + 3 + 6 = −0,25x² + 0,5x + 8", ["−0,25(x + 2)² + 1,5(x + 2) + 6", "(x + 2)² = x² + 4x + 4"]],
        ["Der Flächeninhalt ist dann A(x) = −0,5x² + 2x + 14. Wie groß ist er höchstens?", "§16|FE", "x = −2 : (−1) = 2. A = −2 + 4 + 14 = 16", ["Wo liegt der Scheitel?"]],
        ["Für welches x wird aus dem Trapez ein Parallelogramm?", "§2", "Beide Seiten müssen gleich lang sein: −0,25x² + 1,5x + 6 = −0,25x² + 0,5x + 8, also x = 2", ["Bei einem Parallelogramm sind [A<sub>n</sub>D<sub>n</sub>] und [B<sub>n</sub>C<sub>n</sub>] gleich lang. Setz die Terme gleich."]],
      ],
    },

    // ---------- 10: Zwischen zwei Parabeln (schwer) ----------
    {
      titel: "Zwischen zwei Parabeln", min: 14,
      bild: "m2-5g.svg",
      alt: "Nach unten geöffnete Parabel p und nach oben geöffnete Parabel q, dazwischen das Dreieck P1Q1R1 für x = 1",
      info: "<b>Angabe:</b> p: y = −0,5x² + 2x + 5 und q: y = 0,5x² − x − 1. P<sub>n</sub> auf p und Q<sub>n</sub> auf q haben dieselbe x-Koordinate x. Die Punkte R<sub>n</sub> liegen 3 Einheiten rechts von [P<sub>n</sub>Q<sub>n</sub>].",
      aufgaben: [
        ["Wie lang ist [P<sub>1</sub>Q<sub>1</sub>] für x = 1?", "§8|LE", "p: −0,5 + 2 + 5 = 6,5. q: 0,5 − 1 − 1 = −1,5. Länge: 6,5 − (−1,5) = 8", ["Setz x = 1 in beide Gleichungen ein."]],
        ["Stell die Länge <span class=\"ueber\">P<sub>n</sub>Q<sub>n</sub></span> in Abhängigkeit von x auf.", "§term:-x²+3x+6", "−0,5x² + 2x + 5 − (0,5x² − x − 1) = −x² + 3x + 6", ["Oben minus unten. Setz den ganzen Term von q in Klammern."]],
        ["Welchen größten Flächeninhalt können die Dreiecke P<sub>n</sub>Q<sub>n</sub>R<sub>n</sub> haben?", "§≈12,38|FE", "Längste Strecke bei x = 1,5: −2,25 + 4,5 + 6 = 8,25. Fläche: ½ · 8,25 · 3 = 12,375 ≈ 12,38", ["Such zuerst die größte Länge.", "Dann ½ · Länge · 3"]],
        ["Für welche Werte von x ist [P<sub>n</sub>Q<sub>n</sub>] genau 6 LE lang?", "§0;3", "−x² + 3x + 6 = 6, also −x² + 3x = 0 und x(3 − x) = 0. Damit x = 0 oder x = 3", ["Setz den Term gleich 6. Dann kannst du x ausklammern."]],
        ["Zwischen welchen x-Werten gibt es Dreiecke? Gib die beiden Grenzen an.", "§≈-1,37;4,37", "Dort schneiden sich p und q: x² − 3x − 6 = 0, also x = 1,5 ± √8,25. Damit x = −1,37 und x = 4,37", ["A<sub>n</sub> den Grenzen ist die Strecke 0 lang.", "x² − 3x − 6 = 0"]],
        ["R<sub>n</sub> liegt auf halber Höhe zwischen P<sub>n</sub> und Q<sub>n</sub>. Wie groß ist der Winkel bei R für x = 0?", "§90|°", "Für x = 0 ist [PQ] 6 LE lang, die Hälfte davon ist 3. Der Abstand von R ist auch 3. Also tan = 3 : 3 = 1, der halbe Winkel ist 45° und der ganze 90° groß.", ["Halbiere das Dreieck. Wie lang sind die beiden Katheten?", "Der halbe Winkel hat tan = 3 : 3."]],
      ],
    },
  ],
});

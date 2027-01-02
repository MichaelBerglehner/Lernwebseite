/* Jahrgangsstufentest Mathematik 6, Kachel 7: Umfang und Fläche

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Umfang und Fläche",
  bild: "bilder/mathe/umf.svg",
  info: "Rechteck, Quadrat, Einheiten",
  material: "Papier, Bleistift und Geodreieck. Kein Taschenrechner!",
  start: "Der Umfang ist der Weg außen herum, der Flächeninhalt sagt, wie viel hineinpasst. Verwechsle die beiden nicht, und achte auf die Einheit.",
  videos: [
    ["Umfang von Rechteck und Quadrat", "KXW-LFcpS_8", "3:39"],
    ["Flächeninhalt von Rechteck und Quadrat", "OZTlGvXjSeI", "4:50"],
    ["Flächeneinheiten umwandeln", "cX-dUE3IHVs", "5:47"],
    ["Rechteck und Quadrat", "DkbCBW8lMT0", "4:51"],
  ],

  wissen: {
    text: [
      "<b>Rechteck:</b> Umfang u = 2 · (l + b), Flächeninhalt A = l · b",
      "<b>Quadrat:</b> u = 4 · a und A = a · a",
      "<b>Rückwärts:</b> Länge und Breite sind zusammen halb so lang wie der Umfang. Aus A und b bekommst du l = A : b",
      "<b>Einheiten:</b> Von mm² zu cm² zu dm² zu m² zu a zu ha zu km² ist es immer der Faktor 100.",
      "<b>Im Heft:</b> 4 Kästchen sind 1 cm² groß.",
      "<b>Zerlegen:</b> Teile schwierige Figuren in Rechtecke, die sich nicht überlappen.",
    ],
  },

  reihen: [
    // ---------- 1: Rechteck und Quadrat (leicht) ----------
    {
      titel: "Rechteck und Quadrat", min: 6,
      info: "Schreib immer zuerst auf, was du suchst: u oder A.",
      aufgaben: [
        ["Ein Rechteck ist 8 cm lang und 5 cm breit. Wie groß ist sein Umfang?", "§26|cm", "2 · (8 + 5) = 2 · 13 = 26", ["Geh in Gedanken einmal außen herum: 8 + 5 + 8 + 5"]],
        ["Ein Rechteck ist 8 cm lang und 5 cm breit. Wie groß ist sein Flächeninhalt?", "§40|cm²", "8 · 5 = 40", ["Länge mal Breite"]],
        ["Ein Quadrat hat 7 cm lange Seiten. Wie groß ist sein Umfang?", "§28|cm", "4 · 7 = 28", ["Alle vier Seiten sind gleich lang."]],
        ["Ein Quadrat hat 7 cm lange Seiten. Wie groß ist sein Flächeninhalt?", "§49|cm²", "7 · 7 = 49", ["Seite mal Seite"]],
        ["Ein Fußballfeld ist 100 m lang und 60 m breit. Wie weit läufst du, wenn du zweimal ganz außen herum läufst?", "§640|m", "Einmal sind es 2 · 160 = 320 m, zweimal 640", ["Rechne zuerst den Umfang aus."]],
      ],
    },

    // ---------- 2: Kästchen zählen (leicht) ----------
    {
      titel: "Kästchen zählen", min: 7,
      info: "Ein Kästchen im Heft ist 5 mm breit. 4 Kästchen sind zusammen 1 cm² groß.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-7a.svg\" alt=\"Figur auf Kästchenpapier: unten 6 Kästchen breit und 2 hoch, darüber links ein Teil mit 3 Kästchen Breite und 2 Höhe\">Aus wie vielen Kästchen besteht die Figur?", "§18", "Unten 6 · 2 = 12, oben 3 · 2 = 6, zusammen 18", ["Teile die Figur in zwei Rechtecke."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-7a.svg\" alt=\"Figur auf Kästchenpapier: unten 6 Kästchen breit und 2 hoch, darüber links ein Teil mit 3 Kästchen Breite und 2 Höhe\">Wie groß ist die Figur im Heft?", "§4,5|cm²", "18 : 4 = 4,5", ["4 Kästchen sind 1 cm²."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-7b.svg\" alt=\"Figur auf Kästchenpapier in U-Form: unten 8 Kästchen breit und 2 hoch, links und rechts je ein Teil mit 2 mal 2 Kästchen\">Aus wie vielen Kästchen besteht diese Figur?", "§24", "Unten 8 · 2 = 16, dazu zweimal 2 · 2 = 4, zusammen 24", ["Unten liegt ein großes Rechteck. Was steht darauf?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-7b.svg\" alt=\"Figur auf Kästchenpapier in U-Form: unten 8 Kästchen breit und 2 hoch, links und rechts je ein Teil mit 2 mal 2 Kästchen\">Ein Rechteck hat genauso viele Kästchen und ist 8 Kästchen lang. Wie breit ist es?", "§3", "24 : 8 = 3", ["8 mal wie viel ist 24?"]],
      ],
    },

    // ---------- 3: Einheiten (leicht) ----------
    {
      titel: "Einheiten", min: 7,
      info: "Zur nächsten Flächeneinheit ist es immer der Faktor 100.",
      aufgaben: [
        ["Wandle um:<span class=\"j-rechnung\">3 m² = ☐ dm²</span>", "§300", "3 · 100 = 300", ["1 m² = 100 dm²"]],
        ["Wandle um:<span class=\"j-rechnung\">700 mm² = ☐ cm²</span>", "§7", "700 : 100 = 7", ["1 cm² = 100 mm²"]],
        ["Wandle um:<span class=\"j-rechnung\">5 m² = ☐ cm²</span>", "§50000", "1 m² = 100 · 100 cm² = 10 000 cm². Also 5 · 10 000 = 50 000", ["Von m² zu dm² mal 100, von dm² zu cm² noch einmal mal 100."]],
        ["Wandle um:<span class=\"j-rechnung\">2 ha = ☐ m²</span>", "§20000", "1 ha = 100 m · 100 m = 10 000 m², also 20 000", ["1 Hektar ist ein Quadrat mit 100 m langen Seiten."]],
        ["Was ist ungefähr 1 Ar groß?", ["*ein kleiner Garten, 10 m mal 10 m", "ein Blatt Papier", "ein Dorf", "ein Daumennagel"], "1 a = 10 m · 10 m = 100 m²", ["1 a = 100 m²"]],
      ],
    },

    // ---------- 4: Rückwärts rechnen (mittel) ----------
    {
      titel: "Rückwärts rechnen", min: 8,
      info: "Mach dir eine Skizze und schreib hin, was du kennst.",
      aufgaben: [
        ["Ein Rechteck hat den Umfang 30 cm und ist 6 cm breit. Wie lang ist es?", "§9|cm", "30 : 2 = 15 und 15 − 6 = 9", ["Länge und Breite sind zusammen halb so lang wie der Umfang."]],
        ["Ein Rechteck hat den Flächeninhalt 48 cm² und ist 6 cm breit. Wie lang ist es?", "§8|cm", "48 : 6 = 8", ["6 mal wie viel ist 48?"]],
        ["Ein Quadrat hat den Umfang 44 cm. Wie groß ist sein Flächeninhalt?", "§121|cm²", "Eine Seite ist 44 : 4 = 11 cm lang. 11 · 11 = 121", ["Wie lang ist eine Seite?"]],
        ["Ein Quadrat hat den Flächeninhalt 81 cm². Wie groß ist sein Umfang?", "§36|cm", "9 · 9 = 81, also ist eine Seite 9 cm lang. 4 · 9 = 36", ["Welche Zahl ergibt mit sich selbst malgenommen 81?"]],
        ["Aus einem 50 cm langen Draht wird ein Rechteck gebogen, das 17 cm lang ist. Wie breit ist es?", "§8|cm", "50 : 2 = 25 und 25 − 17 = 8", ["Der Draht ist der Umfang."]],
      ],
    },

    // ---------- 5: Verschiedene Einheiten (mittel) ----------
    {
      titel: "Verschiedene Einheiten", min: 7,
      info: "Länge und Breite brauchen dieselbe Einheit, bevor du rechnest.",
      aufgaben: [
        ["Ein Rechteck ist 4 cm lang und 30 mm breit. Wie groß ist sein Flächeninhalt?", "§12|cm²", "30 mm = 3 cm, also 4 · 3 = 12", ["Wandle 30 mm in cm um."]],
        ["Ein Rechteck ist 7 cm lang und 20 mm breit. Wie viele Quadratmillimeter sind das?", "§1400|mm²", "7 cm = 70 mm, also 70 · 20 = 1400", ["Wandle diesmal alles in mm um."]],
        ["Ein Tisch ist 1 m 20 cm lang und 80 cm breit. Wie groß ist die Platte?", "§9600|cm²", "1 m 20 cm = 120 cm, also 120 · 80 = 9600", ["Wandle 1 m 20 cm in cm um."]],
        ["Jana rechnet so. Was hat sie falsch gemacht?<span class=\"j-rechnung\">6 cm · 20 mm = 120 cm²</span>", ["Sie hat den Umfang ausgerechnet.", "Sie hat falsch malgenommen.", "*Sie hat die Einheiten nicht angeglichen."], "20 mm = 2 cm. Richtig sind 6 · 2 = 12 cm².", ["Passen cm und mm zusammen?"]],
      ],
    },

    // ---------- 6: Zusammengesetzte Figuren (mittel) ----------
    {
      titel: "Zusammengesetzte Figuren", min: 8,
      info: "Zeichne die Figur ab und trag die fehlenden Längen ein.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-7c.svg\" alt=\"L-förmige Figur mit rechten Winkeln: unten 9 cm, rechts 3 cm, oben 4 cm, links 7 cm\">Wie lang ist die waagrechte Seite ohne Angabe?", "§5|cm", "9 − 4 = 5", ["Unten sind es 9 cm, oben 4 cm."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-7c.svg\" alt=\"L-förmige Figur mit rechten Winkeln: unten 9 cm, rechts 3 cm, oben 4 cm, links 7 cm\">Wie lang ist die senkrechte Seite ohne Angabe?", "§4|cm", "7 − 3 = 4", ["Links sind es 7 cm, rechts 3 cm."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-7c.svg\" alt=\"L-förmige Figur mit rechten Winkeln: unten 9 cm, rechts 3 cm, oben 4 cm, links 7 cm\">Wie groß ist der Flächeninhalt?", "§43|cm²", "Unten 9 · 3 = 27, oben links 4 · 4 = 16, zusammen 43", ["Teile die Figur mit einer waagrechten Linie in zwei Rechtecke."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-7c.svg\" alt=\"L-förmige Figur mit rechten Winkeln: unten 9 cm, rechts 3 cm, oben 4 cm, links 7 cm\">Wie groß ist der Umfang?", "§32|cm", "9 + 3 + 5 + 4 + 4 + 7 = 32", ["Geh einmal außen herum und zähle alle sechs Seiten zusammen."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-7c.svg\" alt=\"L-förmige Figur mit rechten Winkeln: unten 9 cm, rechts 3 cm, oben 4 cm, links 7 cm\">Ben rechnet 9 · 3 + 7 · 4 = 55. Was ist falsch?", ["*Ein Stück ist doppelt gezählt.", "Ein Stück fehlt.", "Er hat den Umfang ausgerechnet."], "Die Ecke links unten mit 4 · 3 = 12 cm² steckt in beiden Rechtecken: 55 − 12 = 43.", ["Zeichne seine beiden Rechtecke ein. Wo liegen sie übereinander?"]],
      ],
    },

    // ---------- 7: Gleicher Umfang? (mittel) ----------
    {
      titel: "Gleicher Umfang?", min: 8,
      info: "Aus einem Quadrat wird etwas ausgeschnitten. Was passiert mit Umfang und Fläche?",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-7d.svg\" alt=\"Drei Figuren. A: ein Quadrat. B: dasselbe Quadrat, oben rechts ist ein Quadrat ausgeschnitten. C: dasselbe Quadrat, oben in der Mitte ist ein Rechteck ausgeschnitten.\">Vergleiche A und B. Was stimmt?", ["*Beide haben den gleichen Umfang.", "B hat den kleineren Umfang.", "B hat den größeren Umfang."], "Schieb die beiden eingerückten Seiten nach außen. Dann hast du wieder das Quadrat.", ["Wie lang sind die beiden neuen Seiten zusammen? Was ist dafür weggefallen?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-7d.svg\" alt=\"Drei Figuren. A: ein Quadrat. B: dasselbe Quadrat, oben rechts ist ein Quadrat ausgeschnitten. C: dasselbe Quadrat, oben in der Mitte ist ein Rechteck ausgeschnitten.\">Vergleiche A und C. Was stimmt?", ["Beide haben den gleichen Umfang.", "C hat den kleineren Umfang.", "*C hat den größeren Umfang."], "Oben fällt nichts weg, was nicht unten im Ausschnitt wiederkommt. Dazu kommen aber noch die zwei senkrechten Seiten.", ["Welche Seiten sind neu dazugekommen?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-7d.svg\" alt=\"Drei Figuren. A: ein Quadrat. B: dasselbe Quadrat, oben rechts ist ein Quadrat ausgeschnitten. C: dasselbe Quadrat, oben in der Mitte ist ein Rechteck ausgeschnitten.\">Welche Figur hat den größten Flächeninhalt?", ["*A", "B", "C"], "Bei B und C fehlt ein Stück.", ["Wo fehlt etwas?"]],
        ["Aus einem Quadrat mit 10 cm langen Seiten wird an einer Ecke ein kleines Quadrat mit 2 cm langen Seiten abgeschnitten. Wie groß ist der Umfang danach?", "§40|cm", "Der Umfang ändert sich nicht: 4 · 10 = 40", ["Zwei Stücke mit 2 cm fallen weg. Was kommt dazu?"]],
        ["Aus einem Quadrat mit 10 cm langen Seiten wird an einer Ecke ein kleines Quadrat mit 2 cm langen Seiten abgeschnitten. Wie groß ist der Flächeninhalt danach?", "§96|cm²", "100 − 4 = 96", ["Zieh das kleine Quadrat vom großen ab."]],
      ],
    },

    // ---------- 8: Zaun, Weg und Fliesen (schwer) ----------
    {
      titel: "Zaun, Weg und Fliesen", min: 9,
      info: "Überlege zuerst: Brauchst du den Umfang oder den Flächeninhalt?",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-7e.svg\" alt=\"Rechteckiges Beet, 6 m lang und 3 m breit. Rundherum führt ein Weg, der überall gleich breit ist.\">Der Weg ist überall 1 m breit. Um den Weg herum kommt ein Zaun. Wie lang wird der Zaun?", "§26|m", "Außen sind es 6 + 2 = 8 m und 3 + 2 = 5 m. 2 · (8 + 5) = 26", ["Der Weg kommt auf beiden Seiten dazu.", "Außen ist das Rechteck 8 m lang."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-7e.svg\" alt=\"Rechteckiges Beet, 6 m lang und 3 m breit. Rundherum führt ein Weg, der überall gleich breit ist.\">Der Weg ist überall 1 m breit. Wie groß ist die Fläche vom Weg allein?", "§22|m²", "Alles zusammen 8 · 5 = 40, das Beet 6 · 3 = 18. 40 − 18 = 22", ["Zieh das Beet von der ganzen Fläche ab."]],
        ["Eine Wand ist 2 m hoch und 3 m lang. Sie wird mit quadratischen Fliesen beklebt, die 20 cm lang sind. Wie viele Fliesen sind das?", "§150", "3 m : 20 cm = 15 und 2 m : 20 cm = 10, also 15 · 10 = 150", ["Wie viele Fliesen passen nebeneinander? Und übereinander?"]],
        ["Ein Zimmer ist 5 m lang und 4 m breit. Rundherum kommt eine Leiste an den Boden, nur die 1 m breite Tür bleibt frei. Wie viele Meter Leiste brauchst du?", "§17|m", "2 · (5 + 4) = 18 und 18 − 1 = 17", ["Die Leiste läuft außen herum. Was ziehst du ab?"]],
      ],
    },

    // ---------- 9: Umfang und Fläche zugleich (schwer) ----------
    {
      titel: "Umfang und Fläche zugleich", min: 9,
      info: "Probiere mit ganzen Zahlen und schreib eine kleine Tabelle.",
      aufgaben: [
        ["Ein Rechteck hat den Umfang 20 cm und den Flächeninhalt 24 cm². Wie lang und wie breit ist es?", "§6;4", "6 + 4 = 10 ist der halbe Umfang, und 6 · 4 = 24", ["Länge und Breite ergeben zusammen 10."]],
        ["Ein Rechteck hat den Umfang 26 cm und den Flächeninhalt 40 cm². Wie lang und wie breit ist es?", "§8;5", "8 + 5 = 13 ist der halbe Umfang, und 8 · 5 = 40", ["Länge und Breite ergeben zusammen 13."]],
        ["Ein Rechteck hat den Umfang 18 cm. Länge und Breite sind ganze Zentimeter. Wie groß kann der Flächeninhalt höchstens sein?", "§20|cm²", "Möglich sind 8 · 1, 7 · 2, 6 · 3 und 5 · 4. Am größten ist 5 · 4 = 20", ["Länge und Breite ergeben zusammen 9. Probiere alle Möglichkeiten."]],
        ["Ein Rechteck hat den Flächeninhalt 36 cm². Länge und Breite sind ganze Zentimeter. Wie groß ist der kleinste Umfang, den es haben kann?", "§24|cm", "36 · 1, 18 · 2, 12 · 3, 9 · 4 und 6 · 6. Beim Quadrat sind es 4 · 6 = 24", ["Schreib alle Paare mit dem Produkt 36 auf.", "Auch ein Quadrat ist ein Rechteck."]],
      ],
    },

    // ---------- 10: Knobeln (schwer) ----------
    {
      titel: "Knobeln", min: 9,
      info: "Zeichne dir jede Figur auf.",
      aufgaben: [
        ["Bei einem Rechteck werden Länge und Breite verdoppelt. Was passiert mit dem Flächeninhalt?", ["*Er wird viermal so groß.", "Er wird doppelt so groß.", "Er wird achtmal so groß.", "Er bleibt gleich."], "Zum Beispiel 3 · 2 = 6 und 6 · 4 = 24. Doppelt so lang und doppelt so breit ist zweimal verdoppelt.", ["Probiere es mit 3 cm und 2 cm aus."]],
        ["Ein Quadrat mit 12 cm langen Seiten wird in zwei Rechtecke geschnitten. Das größere hat den Umfang 40 cm. Wie groß ist der Umfang des kleineren?", "§32|cm", "Beide sind 12 cm lang. Beim größeren bleiben 40 − 24 = 16 cm, also ist es 8 cm breit. Das kleinere ist 4 cm breit: 2 · (12 + 4) = 32", ["Beide Rechtecke haben eine 12 cm lange Seite.", "Wie breit ist das größere Rechteck?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-7f.svg\" alt=\"Zwei gleich große Quadrate mit 6 cm langen Seiten liegen teilweise übereinander. Das zweite ist um 4 cm nach rechts und um 2 cm nach unten verschoben.\">Zwei gleiche Quadrate liegen übereinander. Wie groß ist das Stück, das beide gemeinsam haben?", "§8|cm²", "Es ist 6 − 4 = 2 cm breit und 6 − 2 = 4 cm hoch: 2 · 4 = 8", ["Wie breit ist das gemeinsame Stück? Und wie hoch?"]],
        ["Ein Rechteck ist 10 cm länger als breit. Sein Umfang ist 60 cm. Wie breit ist es?", "§10|cm", "Länge und Breite sind zusammen 30 cm. Ohne die 10 cm bleiben 20 cm für zwei Breiten: 20 : 2 = 10", ["Länge und Breite sind zusammen 30 cm."]],
      ],
    },
  ],
});

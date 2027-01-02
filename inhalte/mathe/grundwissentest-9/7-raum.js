/* Grundwissentest Mathematik 9, Kachel 7: Raum

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Raum",
  bild: "bilder/mathe/rau7.svg",
  info: "Schrägbild, wahre Größe, Volumen",
  material: "Papier, Bleistift und Geodreieck. Kein Taschenrechner!",
  start: "Ein Schrägbild zeigt nicht alles in wahrer Größe. Überlege immer zuerst, was nach hinten geht.",
  videos: [
    ["Schrägbilder", "dV6wGUgoqT0", "7:28"],
    ["Wahre Größe", "BhUI23PbKK4", "4:51"],
    ["Volumen: Wiederholung", "CPM1GWOrX8o", "4:42"],
    ["Volumen berechnen", "R9d0BW1FgVY", "4:13"],
  ],

  wissen: {
    text: [
      "<b>Schrägbild:</b> Alles, was parallel zur Vorderseite liegt, zeichnest du in wahrer Länge. Was nach hinten geht, zeichnest du mit q = <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> halb so lang und unter ω = 45°.",
      "<b>Wahre Größe:</b> Rechne mit den echten Längen, nicht mit den gezeichneten. Ein rechter Winkel sieht im Schrägbild oft schief aus.",
      "<b>Quader:</b> V = Länge · Breite · Höhe. <b>Prisma:</b> V = Grundfläche · Höhe",
      "<b>Umrechnen:</b> 1 Liter = 1 dm³, 1 m³ = 1000 Liter",
      "<b>Zusammengesetzte Körper:</b> Zerlege sie in Quader oder rechne mit der Vorderfläche mal der Tiefe.",
    ],
  },

  reihen: [
    // ---------- 1: Schrägbild lesen (leicht) ----------
    {
      titel: "Schrägbild lesen", min: 6,
      info: "Im Bild stehen die gezeichneten Längen. Kanten nach hinten sind halb so lang gezeichnet (q = 0,5).",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7a.svg\" alt=\"Schrägbild eines Quaders. Vorne sind im Bild 6 cm und 3 cm gezeichnet, die Kante nach hinten ist im Bild 2 cm lang. Sie geht im Winkel von 45° nach hinten.\">Wie tief ist der Quader in Wirklichkeit?", "§4|cm", "Gezeichnet sind 2 cm, in Wirklichkeit ist es doppelt so viel: 4 cm", ["Nach hinten ist alles nur halb so lang gezeichnet."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7a.svg\" alt=\"Schrägbild eines Quaders. Vorne sind im Bild 6 cm und 3 cm gezeichnet, die Kante nach hinten ist im Bild 2 cm lang. Sie geht im Winkel von 45° nach hinten.\">Wie groß ist die Vorderseite?", "§18|cm²", "Vorne stimmen die Längen: 6 · 3 = 18", ["Die Vorderseite ist in wahrer Größe gezeichnet."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7a.svg\" alt=\"Schrägbild eines Quaders. Vorne sind im Bild 6 cm und 3 cm gezeichnet, die Kante nach hinten ist im Bild 2 cm lang. Sie geht im Winkel von 45° nach hinten.\">Wie groß ist die Grundfläche?", "§24|cm²", "6 · 4 = 24", ["Die Grundfläche ist 6 cm breit. Wie tief ist sie in Wirklichkeit?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7a.svg\" alt=\"Schrägbild eines Quaders. Vorne sind im Bild 6 cm und 3 cm gezeichnet, die Kante nach hinten ist im Bild 2 cm lang. Sie geht im Winkel von 45° nach hinten.\">Wie groß ist das Volumen?", "§72|cm³", "6 · 4 · 3 = 72", ["Grundfläche mal Höhe"]],
      ],
    },

    // ---------- 2: Schrägbild zeichnen (leicht) ----------
    {
      titel: "Schrägbild zeichnen", min: 6,
      info: "Ein Quader ist 4 cm breit, 4 cm tief und 2 cm hoch. Gezeichnet wird mit q = 0,5 und ω = 45°, ein Kästchen ist 1 cm.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7b.svg\" alt=\"Vier Schrägbilder auf Karopapier. A: vorne 4 breit und 2 hoch, nach hinten 2 lang unter 45°. B: vorne 4 breit und 2 hoch, nach hinten 4 lang unter 45°. C: vorne 2 breit und 4 hoch, nach hinten 2 lang unter 45°. D: vorne 4 breit und 2 hoch, nach hinten 2 lang, aber viel flacher.\">Welches Schrägbild ist richtig?", ["*A", "B", "C", "D"], "Vorne 4 cm und 2 cm, nach hinten 4 cm · 0,5 = 2 cm unter 45°", ["Wie lang ist die Kante nach hinten im Bild?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7b.svg\" alt=\"Vier Schrägbilder auf Karopapier. A: vorne 4 breit und 2 hoch, nach hinten 2 lang unter 45°. B: vorne 4 breit und 2 hoch, nach hinten 4 lang unter 45°. C: vorne 2 breit und 4 hoch, nach hinten 2 lang unter 45°. D: vorne 4 breit und 2 hoch, nach hinten 2 lang, aber viel flacher.\">Was ist bei B falsch?", ["*Die Kanten nach hinten sind nicht halbiert.", "Der Winkel nach hinten stimmt nicht.", "Breite und Höhe sind vertauscht."], "Nach hinten sind 4 cm gezeichnet statt 2 cm.", ["Miss in Gedanken die Kante nach hinten."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7b.svg\" alt=\"Vier Schrägbilder auf Karopapier. A: vorne 4 breit und 2 hoch, nach hinten 2 lang unter 45°. B: vorne 4 breit und 2 hoch, nach hinten 4 lang unter 45°. C: vorne 2 breit und 4 hoch, nach hinten 2 lang unter 45°. D: vorne 4 breit und 2 hoch, nach hinten 2 lang, aber viel flacher.\">Was ist bei D falsch?", ["Die Kanten nach hinten sind nicht halbiert.", "*Der Winkel nach hinten stimmt nicht.", "Breite und Höhe sind vertauscht."], "Die Kanten gehen viel flacher nach hinten als 45°.", ["Bei 45° geht es gleich weit nach rechts und nach oben."]],
        ["Eine Kante geht nach hinten und ist 7 cm lang. Wie lang zeichnest du sie mit q = 0,5?", "§3,5|cm", "7 · 0,5 = 3,5", ["q = 0,5 heißt: halb so lang"]],
        ["Welche Kanten zeichnest du immer in wahrer Länge?", ["alle, die man sehen kann", "*alle, die parallel zur Vorderseite liegen", "nur die senkrechten", "nur die ganz vorne"], "Auch die Kanten der Rückseite sind in wahrer Länge gezeichnet.", ["Vergleiche Vorderseite und Rückseite eines Quaders."]],
      ],
    },

    // ---------- 3: Volumen (leicht) ----------
    {
      titel: "Volumen", min: 6,
      info: "Bring zuerst alles auf dieselbe Einheit.",
      aufgaben: [
        ["Ein Quader ist 5 cm lang, 4 cm breit und 6 cm hoch. Wie groß ist sein Volumen?", "§120|cm³", "5 · 4 · 6 = 120", ["Länge mal Breite mal Höhe"]],
        ["Ein Würfel hat das Volumen 27 cm³. Wie lang ist eine Kante?", "§3|cm", "3 · 3 · 3 = 27", ["Welche Zahl ergibt dreimal mit sich malgenommen 27?"]],
        ["Ein Quader hat das Volumen 60 cm³ und die Grundfläche 12 cm². Wie hoch ist er?", "§5|cm", "60 : 12 = 5", ["Grundfläche mal Höhe ergibt das Volumen."]],
        ["Wie viele Liter passen in einen Kubikmeter?", "§1000|l", "1 m³ = 1000 dm³ = 1000 l", ["1 Liter ist ein Würfel mit 10 cm Kantenlänge."]],
        ["Ein Würfel hat 3 cm lange Kanten. Wie groß ist seine Oberfläche?", "§54|cm²", "6 · 3 · 3 = 54", ["Ein Würfel hat 6 gleiche Flächen."]],
      ],
    },

    // ---------- 4: Becken und Räume (mittel) ----------
    {
      titel: "Becken und Räume", min: 7,
      info: "Rechne in Kubikmetern.",
      aufgaben: [
        ["Ein Becken ist 12 m lang, 5 m breit und 2 m tief. Wie viel Wasser passt hinein?", "§120|m³", "12 · 5 · 2 = 120", ["Länge mal Breite mal Tiefe"]],
        ["In das leere Becken mit 120 m³ laufen in jeder Stunde 5 m³ Wasser. Nach wie vielen Stunden ist es voll?", "§24|h", "120 : 5 = 24", ["Wie oft passen 5 m³ hinein?"]],
        ["Wie viel Prozent des Beckens sind nach 6 Stunden gefüllt? Es fasst 120 m³, in jeder Stunde kommen 5 m³ dazu.", "§25|%", "6 · 5 = 30 m³ und <span class=\"br\" role=\"img\" aria-label=\"30 durch 120\"><i>30</i><i>120</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span> = 25 %", ["Wie viel Wasser ist nach 6 Stunden da?"]],
        ["Ein Becken ist 10 m lang und 6 m breit. Es sind 90 m³ Wasser darin. Wie hoch steht das Wasser?", "§1,5|m", "Grundfläche 60 m², also 90 : 60 = 1,5", ["Teile das Volumen durch die Grundfläche."]],
        ["Ein Zimmer ist 6 m lang, 5 m breit und 2,5 m hoch. 1 m³ Luft wiegt etwa 1,2 kg. Wie schwer ist die Luft im Zimmer ungefähr?", "§90|kg", "6 · 5 · 2,5 = 75 m³ und 75 · 1,2 = 90", ["Rechne zuerst das Volumen aus: 30 · 2,5"]],
      ],
    },

    // ---------- 5: Wahre Größe (mittel) ----------
    {
      titel: "Wahre Größe", min: 8,
      info: "Die Grundfläche ist eine Raute. [AC] ist 10 cm lang, [BD] 8 cm. [AC] liegt auf der Schrägbildachse, q = 0,5.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7c.svg\" alt=\"Schrägbild einer Pyramide. Die Grundfläche ist die Raute ABCD mit den Diagonalen AC, 10 cm lang und waagrecht, und BD, 8 cm lang. Die Diagonalen schneiden sich in M. Die Spitze S liegt 8 cm über M.\">Wie lang ist [BD] im Schrägbild gezeichnet?", "§4|cm", "[BD] geht nach hinten: 8 · 0,5 = 4", ["Was nach hinten geht, ist nur halb so lang gezeichnet."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7c.svg\" alt=\"Schrägbild einer Pyramide. Die Grundfläche ist die Raute ABCD mit den Diagonalen AC, 10 cm lang und waagrecht, und BD, 8 cm lang. Die Diagonalen schneiden sich in M. Die Spitze S liegt 8 cm über M.\">Wie groß ist der Winkel bei M zwischen [MB] und [MC] in Wirklichkeit?", "§90|°", "In der Raute stehen die Diagonalen senkrecht aufeinander: 90°. Im Bild sieht es nur schief aus.", ["Was weißt du über die Diagonalen einer Raute?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7c.svg\" alt=\"Schrägbild einer Pyramide. Die Grundfläche ist die Raute ABCD mit den Diagonalen AC, 10 cm lang und waagrecht, und BD, 8 cm lang. Die Diagonalen schneiden sich in M. Die Spitze S liegt 8 cm über M.\">Wie groß ist das Dreieck ACS?", "§40|cm²", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 10 · 8 = 40", ["Grundseite [AC], Höhe [MS]"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7c.svg\" alt=\"Schrägbild einer Pyramide. Die Grundfläche ist die Raute ABCD mit den Diagonalen AC, 10 cm lang und waagrecht, und BD, 8 cm lang. Die Diagonalen schneiden sich in M. Die Spitze S liegt 8 cm über M.\">Wie groß ist das Dreieck BDS in Wirklichkeit?", "§32|cm²", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · 8 · 8 = 32", ["Nimm die echte Länge von [BD]."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7c.svg\" alt=\"Schrägbild einer Pyramide. Die Grundfläche ist die Raute ABCD mit den Diagonalen AC, 10 cm lang und waagrecht, und BD, 8 cm lang. Die Diagonalen schneiden sich in M. Die Spitze S liegt 8 cm über M.\">Welche Strecke ist im Schrägbild nicht in wahrer Länge zu sehen?", ["[AC]", "[MS]", "[AS]", "*[BS]"], "A, C, M und S liegen in einer Ebene parallel zur Vorderseite. B liegt davor.", ["Welcher Punkt liegt nicht in der Ebene mit A, C und S?"]],
      ],
    },

    // ---------- 6: Körper erkennen (mittel) ----------
    {
      titel: "Körper erkennen", min: 7,
      info: "Gestrichelt sind Kanten, die man von vorne nicht sieht.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7d.svg\" alt=\"Vier Körper. A: ein Zylinder. B: ein Kegel. C: eine Pyramide mit viereckiger Grundfläche. D: ein Prisma mit dreieckiger Grundfläche.\">Welcher Körper hat eine Spitze und einen Kreis als Grundfläche?", ["A", "*B", "C", "D"], "Das ist der Kegel.", ["Zwei Körper haben eine Spitze. Welcher davon ist unten rund?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7d.svg\" alt=\"Vier Körper. A: ein Zylinder. B: ein Kegel. C: eine Pyramide mit viereckiger Grundfläche. D: ein Prisma mit dreieckiger Grundfläche.\">Wie viele Kanten hat Körper D?", "§9", "3 vorne, 3 hinten und 3 dazwischen: 9", ["Zähle auch die gestrichelten Kanten."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7d.svg\" alt=\"Vier Körper. A: ein Zylinder. B: ein Kegel. C: eine Pyramide mit viereckiger Grundfläche. D: ein Prisma mit dreieckiger Grundfläche.\">Wie viele Flächen hat Körper C?", "§5", "Ein Viereck unten und 4 Dreiecke: 5", ["Vergiss die Grundfläche nicht."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7d.svg\" alt=\"Vier Körper. A: ein Zylinder. B: ein Kegel. C: eine Pyramide mit viereckiger Grundfläche. D: ein Prisma mit dreieckiger Grundfläche.\">Ein Rechteck dreht sich ganz schnell um eine seiner Seiten. Welcher Körper entsteht?", ["*A", "B", "C", "D"], "Die gegenüberliegende Seite läuft im Kreis herum: ein Zylinder.", ["Denk an eine Fahne, die sich um die Stange dreht."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7d.svg\" alt=\"Vier Körper. A: ein Zylinder. B: ein Kegel. C: eine Pyramide mit viereckiger Grundfläche. D: ein Prisma mit dreieckiger Grundfläche.\">Ein rechtwinkliges Dreieck dreht sich um eine der kurzen Seiten. Welcher Körper entsteht?", ["A", "*B", "C", "D"], "Unten entsteht ein Kreis, oben bleibt eine Spitze: ein Kegel.", ["Ein Eckpunkt bleibt oben stehen."]],
      ],
    },

    // ---------- 7: Würfel und Schachteln (mittel) ----------
    {
      titel: "Würfel und Schachteln", min: 8,
      schritte: [
        {
          art: "tabelle", titel: "Würfel vergleichen",
          info: "Fülle die Tabelle aus.",
          kopf: ["Kante in cm", "Volumen in cm³", "Oberfläche in cm²"],
          zeilen: [
            ["2", "[[8]]", "[[24]]"],
            ["4", "[[64]]", "[[96]]"],
            ["10", "[[1000]]", "[[600]]"],
          ],
          hilfe: [
            "Volumen: Kante · Kante · Kante. Oberfläche: 6 · Kante · Kante",
          ],
        },
        {
          info: "Stell dir vor, du schichtest Würfel in die Schachtel.",
          aufgaben: [
            ["Du verdoppelst die Kante eines Würfels. Wievielmal so groß wird sein Volumen?", "§8", "2 · 2 · 2 = 8", ["Vergleiche in der Tabelle die Würfel mit 2 cm und 4 cm."]],
            ["Eine Schachtel ist innen 12 cm lang, 8 cm breit und 4 cm hoch. Wie viele Würfel mit 2 cm Kante passen hinein?", "§48", "6 · 4 · 2 = 48", ["Wie viele passen in die Länge, die Breite und die Höhe?"]],
            ["Dieselbe Schachtel: 12 cm lang, 8 cm breit, 4 cm hoch. Wie viele Würfel mit 3 cm Kante passen höchstens hinein?", "§8", "4 in die Länge, 2 in die Breite, 1 in die Höhe: 4 · 2 · 1 = 8", ["Halbe Würfel gibt es nicht. In die Höhe passt nur eine Schicht."]],
          ],
        },
      ],
    },

    // ---------- 8: Zusammengesetzte Körper (schwer) ----------
    {
      titel: "Zusammengesetzte Körper", min: 8,
      info: "Vorderfläche mal Tiefe ergibt das Volumen.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7e.svg\" alt=\"Rinne, von vorne ein U. Sie ist 6 cm breit, 4 cm hoch und 5 cm tief. Die beiden Wände sind je 2 cm dick, der Boden ist 2 cm hoch.\">Wie groß ist die Vorderfläche?", "§20|cm²", "6 · 4 − 2 · 2 = 24 − 4 = 20", ["Nimm das ganze Rechteck und zieh die Lücke ab."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7e.svg\" alt=\"Rinne, von vorne ein U. Sie ist 6 cm breit, 4 cm hoch und 5 cm tief. Die beiden Wände sind je 2 cm dick, der Boden ist 2 cm hoch.\">Wie groß ist das Volumen?", "§100|cm³", "20 · 5 = 100", ["Vorderfläche mal Tiefe"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7e.svg\" alt=\"Rinne, von vorne ein U. Sie ist 6 cm breit, 4 cm hoch und 5 cm tief. Die beiden Wände sind je 2 cm dick, der Boden ist 2 cm hoch.\">Wie viel Wasser passt in die Rinne, wenn sie vorne und hinten verschlossen ist?", "§20|cm³", "Die Lücke ist 2 cm breit, 2 cm hoch und 5 cm tief: 2 · 2 · 5 = 20", ["Wie groß ist die Lücke?"]],
        ["Ein Träger aus Stahl hat überall die gleiche Vorderfläche von 12 cm². Sein Volumen ist 960 cm³. Wie lang ist er?", "§80|cm", "960 : 12 = 80", ["Vorderfläche mal Länge ergibt das Volumen."]],
        ["Eine Wand ist 5 m lang und 3 m hoch. Darin ist ein Fenster mit 2 m². Eine Dose Farbe reicht für 6 m². Wie viele Dosen brauchst du?", "§3", "5 · 3 − 2 = 13 m² und 13 : 6 ist etwas mehr als 2. Du brauchst 3 Dosen.", ["Rechne zuerst die Fläche aus. Halbe Dosen gibt es nicht."]],
      ],
    },

    // ---------- 9: Gefäße füllen (schwer) ----------
    {
      titel: "Gefäße füllen", min: 9,
      info: "In jedes Gefäß läuft gleichmäßig Wasser.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7g.svg\" alt=\"Diagramm: Waagrecht die Zeit in Minuten bis 8, senkrecht die Wasserhöhe in Zentimetern bis 20. Die Linie steigt zuerst langsam bis (6 | 10), dann steil bis (8 | 20).\">Wie hoch steht das Wasser nach 6 Minuten?", "§10|cm", "Bei 6 Minuten zeigt die Linie 10 cm.", ["Geh bei 6 senkrecht nach oben bis zur Linie."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7g.svg\" alt=\"Diagramm: Waagrecht die Zeit in Minuten bis 8, senkrecht die Wasserhöhe in Zentimetern bis 20. Die Linie steigt zuerst langsam bis (6 | 10), dann steil bis (8 | 20).\">Wann steigt das Wasser schneller?", ["in den ersten 6 Minuten", "*in den letzten 2 Minuten", "immer gleich schnell"], "Zuletzt steigt die Linie viel steiler: 10 cm in 2 Minuten.", ["Wo ist die Linie steiler?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7f.svg\" alt=\"Vier Gefäße von der Seite. A: überall gleich breit. B: unten breit, ab der halben Höhe schmal. C: unten schmal, ab der halben Höhe breit. D: unten breit, nach oben gleichmäßig schmaler.\">Das Wasser steigt zuerst langsam und gleichmäßig, ab der halben Höhe viel schneller, aber wieder gleichmäßig. Welches Gefäß ist es?", ["A", "*B", "C", "D"], "Unten ist viel Platz, oben wenig. Bei D würde das Wasser immer schneller steigen, ohne Knick.", ["Wo muss das Gefäß breit sein, damit das Wasser langsam steigt?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7f.svg\" alt=\"Vier Gefäße von der Seite. A: überall gleich breit. B: unten breit, ab der halben Höhe schmal. C: unten schmal, ab der halben Höhe breit. D: unten breit, nach oben gleichmäßig schmaler.\">Zu welchem Gefäß gehört eine gerade Linie im Diagramm?", ["*A", "B", "C", "D"], "A ist überall gleich breit. Das Wasser steigt immer gleich schnell.", ["Bei welchem Gefäß ändert sich die Breite nie?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-7f.svg\" alt=\"Vier Gefäße von der Seite. A: überall gleich breit. B: unten breit, ab der halben Höhe schmal. C: unten schmal, ab der halben Höhe breit. D: unten breit, nach oben gleichmäßig schmaler.\">Welches Gefäß füllt sich in der oberen Hälfte am langsamsten?", ["A", "B", "*C", "D"], "C ist oben am breitesten.", ["Wo ist oben am meisten Platz?"]],
      ],
    },

    // ---------- 10: Knobeln im Raum (schwer) ----------
    {
      titel: "Knobeln im Raum", min: 9,
      info: "Eine Skizze hilft, auch wenn sie nicht schön wird.",
      aufgaben: [
        ["Von einem Würfel mit 10 cm Kante sägst du an zwei Ecken kleine Würfel mit der Kante x ab. Wie groß ist das Volumen jetzt?", ["1000 − x^3", "1000 − 2x^2", "(10 − 2x)^3", "*1000 − 2x^3"], "10 · 10 · 10 = 1000. Zweimal geht x<sup>3</sup> weg.", ["Wie groß ist ein kleiner Würfel?"]],
        ["Eine Pyramide hat ein Quadrat als Grundfläche, und alle 8 Kanten sind gleich lang. Wie groß ist jeder Winkel in den Seitenflächen?", "§60|°", "Jede Seitenfläche ist ein gleichseitiges Dreieck: 180° : 3 = 60°", ["Was für Dreiecke sind die Seitenflächen?"]],
        ["Ein Quader aus Holz ist 5 cm lang, 4 cm breit und 3 cm hoch. Er wird rot angemalt und in Zentimeterwürfel zersägt. Wie viele davon haben keine rote Seite?", "§6", "Innen bleiben 3 · 2 · 1 = 6 Würfel.", ["Nimm außen überall eine Schicht weg."]],
        ["Wie viele der Zentimeterwürfel haben drei rote Seiten? Der Quader war 5 cm lang, 4 cm breit und 3 cm hoch.", "§8", "Das sind genau die 8 Ecken.", ["Wo treffen sich drei Flächen?"]],
        ["1 m³ Beton wiegt 2,4 t. Wie schwer ist ein Würfel aus Beton mit 2 m Kante?", "§19,2|t", "2 · 2 · 2 = 8 m³ und 8 · 2,4 = 19,2", ["Rechne zuerst das Volumen aus."]],
      ],
    },
  ],
});

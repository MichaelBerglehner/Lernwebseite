/* Jahrgangsstufentest Mathematik 6, Kachel 6: Körper

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Körper",
  bild: "bilder/mathe/rau8.svg",
  info: "Ecken, Kanten, Netze",
  material: "Papier, Bleistift und vielleicht eine Schere",
  start: "Kannst du dir ein Netz nicht gefaltet vorstellen? Zeichne es ab, schneide es aus und falte es. Nach drei, vier Netzen geht es im Kopf.",
  videos: [
    ["Quader und Würfel", "DguuIJTuKgU", "1:58", "ObachtMathe"],
    ["Flächen, Kanten, Ecken", "GzKwBJcuhG0", "11:06", "BasisMatheMaria"],
    ["Netz eines Quaders", "5oIGcsi-wIE", "2:55", "Lehrerschmidt"],
    ["Schrägbild eines Quaders", "G-NbCY8YfWQ", "3:41", "Lehrerschmidt"],
  ],

  wissen: {
    text: [
      "<b>Quader:</b> 8 Ecken, 12 Kanten, 6 Flächen. Gegenüberliegende Flächen sind gleich. Beim <b>Würfel</b> sind alle sechs Flächen gleiche Quadrate.",
      "<b>Pyramide</b> mit viereckiger Grundfläche: 5 Ecken, 8 Kanten, 5 Flächen",
      "<b>Zylinder:</b> zwei Kreise und eine gebogene Fläche. <b>Kegel:</b> ein Kreis und eine Spitze. <b>Kugel:</b> keine Ecke und keine Kante",
      "<b>Netz:</b> Liegen zwei Flächen in einer Reihe und genau eine dazwischen, dann liegen sie sich im Körper gegenüber.",
      "<b>Schrägbild:</b> Kanten nach hinten zeichnest du schräg (45°) und nur halb so lang. Verdeckte Kanten sind gestrichelt.",
    ],
  },

  reihen: [
    // ---------- 1: Körper erkennen (leicht) ----------
    {
      titel: "Körper erkennen", min: 6,
      info: "Achte darauf, ob ein Körper Ecken, eine Spitze oder gebogene Flächen hat.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6a.svg\" alt=\"Sechs Körper. A: Würfel, B: Zylinder, C: Pyramide mit viereckiger Grundfläche, D: Kugel, E: Quader, F: Kegel\">Welcher Körper ist ein Quader, aber kein Würfel?", ["A", "B", "C", "D", "*E", "F"], "E hat sechs Rechtecke als Flächen, sie sind aber nicht alle gleich.", ["Ein Quader sieht aus wie eine Schachtel."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6a.svg\" alt=\"Sechs Körper. A: Würfel, B: Zylinder, C: Pyramide mit viereckiger Grundfläche, D: Kugel, E: Quader, F: Kegel\">Welcher Körper hat zwei Kreise als Flächen?", ["A", "*B", "C", "D", "E", "F"], "Der Zylinder B hat oben und unten einen Kreis.", ["Denk an eine Dose."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6a.svg\" alt=\"Sechs Körper. A: Würfel, B: Zylinder, C: Pyramide mit viereckiger Grundfläche, D: Kugel, E: Quader, F: Kegel\">Welcher Körper hat gar keine Kante?", ["A", "B", "C", "*D", "E", "F"], "Die Kugel D ist überall rund.", ["Denk an einen Ball."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6a.svg\" alt=\"Sechs Körper. A: Würfel, B: Zylinder, C: Pyramide mit viereckiger Grundfläche, D: Kugel, E: Quader, F: Kegel\">Was haben C und F gemeinsam?", ["Beide stehen auf einem Kreis.", "*Beide haben eine Spitze.", "Beide haben sechs Flächen."], "C ist eine Pyramide, F ein Kegel. Die Pyramide steht auf einem Viereck, der Kegel auf einem Kreis.", ["Schau dir beide Körper oben an."]],
      ],
    },

    // ---------- 2: Ecken, Kanten, Flächen (leicht) ----------
    {
      titel: "Ecken, Kanten, Flächen", min: 7,
      info: "Zähle mit System: zuerst unten, dann oben, dann dazwischen.",
      aufgaben: [
        ["Wie viele Kanten hat ein Quader?", "§12", "4 unten, 4 oben und 4 senkrechte: 12", ["Unten sind es 4, oben auch."]],
        ["Wie viele Ecken hat ein Würfel?", "§8", "4 unten und 4 oben: 8", ["Der Würfel ist ein besonderer Quader."]],
        ["Wie viele Kanten hat eine Pyramide mit viereckiger Grundfläche?", "§8", "4 unten und 4 zur Spitze: 8", ["Wie viele Kanten laufen zur Spitze?"]],
        ["Welcher Körper hat 6 Ecken, 9 Kanten und 5 Flächen?", ["Pyramide mit dreieckiger Grundfläche", "Quader", "*Prisma mit dreieckiger Grundfläche", "Zylinder"], "Unten 3 Ecken und oben 3 Ecken, dazu 3 + 3 + 3 Kanten. Flächen: 2 Dreiecke und 3 Rechtecke.", ["6 Ecken sind 3 unten und 3 oben."]],
        ["Wie viele Flächen hat ein Zylinder?", "§3", "Zwei Kreise und die gebogene Fläche dazwischen: 3", ["Denk an eine Dose: Boden, Deckel und …"]],
      ],
    },

    // ---------- 3: Würfelnetze (leicht) ----------
    {
      titel: "Würfelnetze", min: 7,
      info: "Ein Würfelnetz hat sechs Quadrate. Beim Falten darf sich nichts überdecken.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6b.svg\" alt=\"Vier Figuren aus sechs Quadraten. A: zwei Reihen mit je drei Quadraten. B: vier Quadrate in einer Reihe, über und unter dem zweiten je eines. C: fünf Quadrate in einer Reihe, über dem mittleren noch eines. D: vier Quadrate in einer Reihe, unter dem ersten und unter dem dritten je eines.\">Welche Figur ist ein Würfelnetz?", ["A", "*B", "C", "D"], "Bei B werden aus den vier Quadraten in der Reihe die Seiten, oben und unten schließen die anderen zwei.", ["Wo liegen zwei Quadrate nach dem Falten aufeinander?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6b.svg\" alt=\"Vier Figuren aus sechs Quadraten. A: zwei Reihen mit je drei Quadraten. B: vier Quadrate in einer Reihe, über und unter dem zweiten je eines. C: fünf Quadrate in einer Reihe, über dem mittleren noch eines. D: vier Quadrate in einer Reihe, unter dem ersten und unter dem dritten je eines.\">Warum ist C kein Würfelnetz?", ["*Fünf Quadrate in einer Reihe: Das fünfte liegt auf dem ersten.", "Es sind nur fünf Quadrate.", "Die Quadrate sind zu klein."], "Nach vier Quadraten ist man einmal um den Würfel herum.", ["Falte die lange Reihe in Gedanken."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6c.svg\" alt=\"Vier Figuren aus sechs Quadraten. A: eine Treppe aus drei Zweierpaaren. B: drei Quadrate oben, darunter drei in einer Spalte unter dem mittleren. C: zwei Reihen mit je drei Quadraten. D: zwei Dreierreihen, die untere beginnt erst unter dem letzten Quadrat der oberen.\">Welche Figur ist kein Würfelnetz?", ["A", "B", "*C", "D"], "C ist ein Block aus zwei Dreierreihen. Er lässt sich nicht zum Würfel falten.", ["Drei Figuren lassen sich falten.", "Stoßen irgendwo vier Quadrate an einer Ecke zusammen, geht es nicht."]],
        ["Wie viele Kanten musst du zukleben, wenn du ein Würfelnetz aus Papier faltest?", "§7", "Der Würfel hat 12 Kanten, 5 davon sind schon Faltkanten im Netz: 12 − 5 = 7", ["Wie viele Kanten hat ein Würfel?", "Im Netz hängen sechs Quadrate an fünf Kanten zusammen."]],
      ],
    },

    // ---------- 4: Wer liegt gegenüber? (mittel) ----------
    {
      titel: "Wer liegt gegenüber?", min: 8,
      info: "Liegen zwei Flächen in einer Reihe und genau eine dazwischen, dann liegen sie sich gegenüber.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6d.svg\" alt=\"Würfelnetz: in der Mitte vier Quadrate nebeneinander mit 2, 3, 4 und 5, über der 3 liegt die 1, unter der 3 die 6\">Welche Zahl liegt der 2 gegenüber?", "§4", "In der Reihe 2, 3, 4 liegt genau die 3 dazwischen. Also 4", ["Falte zuerst die Reihe 2, 3, 4, 5 zusammen."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6d.svg\" alt=\"Würfelnetz: in der Mitte vier Quadrate nebeneinander mit 2, 3, 4 und 5, über der 3 liegt die 1, unter der 3 die 6\">Welche Zahl liegt der 1 gegenüber?", "§6", "Zwischen der 1 und der 6 liegt genau die 3.", ["Die 1 wird zum Deckel. Was wird zum Boden?"]],
        ["Bei einem Spielwürfel ergeben gegenüberliegende Zahlen zusammen 7. Welche Zahl liegt der 2 gegenüber?", "§5", "7 − 2 = 5", ["2 plus wie viel ist 7?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6e.svg\" alt=\"Würfelnetz: eine Viererreihe mit leerem Feld, 6, 2 und leerem Feld, darüber am linken Ende die 3, darunter am rechten Ende die 4\">Gegenüberliegende Flächen sollen zusammen 10 ergeben. Welche Zahl gehört auf x?", "§8", "x liegt der 2 gegenüber, denn nur die 6 ist dazwischen: 10 − 2 = 8", ["In der Reihe steht x, 6, 2, y. Welche Fläche liegt x gegenüber?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6e.svg\" alt=\"Würfelnetz: eine Viererreihe mit leerem Feld, 6, 2 und leerem Feld, darüber am linken Ende die 3, darunter am rechten Ende die 4\">Gegenüberliegende Flächen sollen zusammen 10 ergeben. Welche Zahl gehört auf y?", "§4", "y liegt der 6 gegenüber: 10 − 6 = 4", ["Welche Fläche liegt zwischen y und der gegenüberliegenden?"]],
      ],
    },

    // ---------- 5: Netz vom Quader (mittel) ----------
    {
      titel: "Netz vom Quader", min: 8,
      info: "Ein Quader hat drei Paare mit gleichen Flächen.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6f.svg\" alt=\"Netz eines Quaders, eine Fläche fehlt. Zu sehen sind zwei Rechtecke mit 5 cm mal 3 cm, zwei mit 2 cm mal 3 cm und eines mit 5 cm mal 2 cm.\">Bei diesem Netz fehlt eine Fläche. Wie groß ist sie?", ["*5 cm mal 2 cm", "5 cm mal 3 cm", "3 cm mal 2 cm"], "Von 5 cm mal 3 cm und von 2 cm mal 3 cm gibt es schon zwei. Nur 5 cm mal 2 cm ist erst einmal da.", ["Such die Paare. Welche Fläche hat noch keinen Partner?"]],
        ["Ein Quader ist 7 cm lang, 4 cm breit und 3 cm hoch. Wie viele verschiedene Rechtecke kommen in seinem Netz vor?", "§3", "7 mal 4, 7 mal 3 und 4 mal 3, jedes zweimal: 3", ["Welche Fläche ist der Boden? Welche ist vorne, welche ist rechts?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6g.svg\" alt=\"Rechteckiger Karton mit dem Netz einer Schachtel. Der Karton ist 56 cm lang. In der mittleren Reihe liegen nebeneinander: Höhe h, 20 cm, Höhe h und 20 cm.\">Der Karton ist 56 cm lang. Wie hoch wird die Schachtel?", "§8|cm", "In einer Reihe liegen h, 20 cm, h und 20 cm. 56 − 40 = 16 cm für zwei Höhen, also 8", ["Zähle auf, was in der mittleren Reihe nebeneinander liegt.", "Zwei Höhen sind zusammen 16 cm."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6g.svg\" alt=\"Rechteckiger Karton mit dem Netz einer Schachtel. Der Karton ist 56 cm lang. In der mittleren Reihe liegen nebeneinander: Höhe h, 20 cm, Höhe h und 20 cm.\">Die Schachtel ist außerdem 14 cm breit. Wie breit muss der Karton sein?", "§30|cm", "Untereinander liegen h, 14 cm und h: 8 + 14 + 8 = 30", ["Was liegt in der Spalte mit dem Boden untereinander?"]],
      ],
    },

    // ---------- 6: Modell aus Draht (mittel) ----------
    {
      titel: "Modell aus Draht", min: 7,
      info: "Bei einem Modell aus Draht brauchst du jede Kante einmal.",
      aufgaben: [
        ["Wie viel Draht brauchst du für einen Würfel mit 5 cm langen Kanten?", "§60|cm", "12 · 5 cm = 60 cm", ["Wie viele Kanten hat ein Würfel?"]],
        ["Ein Quader ist 6 cm lang, 4 cm breit und 3 cm hoch. Wie viel Draht brauchst du?", "§52|cm", "Jede Länge kommt viermal vor: 4 · (6 + 4 + 3) = 4 · 13 = 52", ["Jede der drei Längen gibt es viermal."]],
        ["Aus 96 cm Draht soll ein möglichst großer Würfel werden. Wie lang ist eine Kante?", "§8|cm", "96 cm : 12 = 8 cm", ["Teile den Draht auf alle Kanten auf."]],
        ["Ein Quader aus 80 cm Draht ist 9 cm lang und 7 cm breit. Wie hoch ist er?", "§4|cm", "80 : 4 = 20 cm für Länge, Breite und Höhe. 20 − 9 − 7 = 4", ["Länge, Breite und Höhe sind zusammen ein Viertel vom Draht."]],
      ],
    },

    // ---------- 7: Schrägbild (mittel) ----------
    {
      titel: "Schrägbild", min: 8,
      info: "Im Schrägbild sehen manche Kanten kürzer aus, als sie in Wirklichkeit sind.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6h.svg\" alt=\"Schrägbild eines Quaders: 6 cm lang, 3 cm hoch, 4 cm tief. Die obere vordere Kante heißt a, die obere rechte Kante nach hinten b, die hintere rechte senkrechte Kante c.\">Wie lang ist die Kante a in Wirklichkeit?", "§6|cm", "a ist parallel zur Kante unten vorne: 6 cm", ["Welche beschriftete Kante ist genauso lang?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6h.svg\" alt=\"Schrägbild eines Quaders: 6 cm lang, 3 cm hoch, 4 cm tief. Die obere vordere Kante heißt a, die obere rechte Kante nach hinten b, die hintere rechte senkrechte Kante c.\">Wie lang ist die Kante b in Wirklichkeit?", "§4|cm", "b geht nach hinten, genauso wie die Kante mit 4 cm.", ["Welche Kante zeigt auch nach hinten?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6h.svg\" alt=\"Schrägbild eines Quaders: 6 cm lang, 3 cm hoch, 4 cm tief. Die obere vordere Kante heißt a, die obere rechte Kante nach hinten b, die hintere rechte senkrechte Kante c.\">Wie lang zeichnest du die Kante b im Schrägbild?", "§2|cm", "Kanten nach hinten werden halb so lang gezeichnet: 4 cm : 2 = 2 cm", ["Kanten nach hinten zeichnet man nur halb so lang."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6h.svg\" alt=\"Schrägbild eines Quaders: 6 cm lang, 3 cm hoch, 4 cm tief. Die obere vordere Kante heißt a, die obere rechte Kante nach hinten b, die hintere rechte senkrechte Kante c.\">Wie viele Kanten von diesem Quader sind 3 cm lang?", "§4", "Alle senkrechten Kanten: 4, eine davon ist verdeckt", ["Zähle auch die verdeckte Kante mit."]],
        ["Warum zeichnet man manche Kanten gestrichelt?", ["Sie sind kürzer als die anderen.", "Sie gehören nicht zum Körper.", "*Man kann sie von vorne nicht sehen."], "Verdeckte Kanten sind da, aber von der vorderen Seite nicht zu sehen.", ["Stell dir eine Schachtel aus Pappe vor."]],
      ],
    },

    // ---------- 8: Würfel zählen (schwer) ----------
    {
      titel: "Würfel zählen", min: 8,
      info: "Zähle jeden Turm einzeln, auch die versteckten Würfel. Lücken gibt es keine.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6i.svg\" alt=\"Gebäude aus Würfeln in zwei Reihen. Hinten stehen Türme mit 3, 2 und 1 Würfeln, vorne mit 2, 1 und 1.\">Aus wie vielen Würfeln besteht das Gebäude?", "§10", "Hinten 3 + 2 + 1 = 6, vorne 2 + 1 + 1 = 4, zusammen 10", ["Zähle zuerst die hintere Reihe."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6i.svg\" alt=\"Gebäude aus Würfeln in zwei Reihen. Hinten stehen Türme mit 3, 2 und 1 Würfeln, vorne mit 2, 1 und 1.\">Wie viele Würfel fehlen, bis ein Quader daraus wird, der 3 Würfel hoch ist?", "§8", "Der Quader hat 3 · 2 · 3 = 18 Würfel. 18 − 10 = 8", ["Der Quader ist 3 lang, 2 breit und 3 hoch."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6j.svg\" alt=\"Gebäude aus Würfeln in drei Reihen. Hinten Türme mit 3, 3 und 2 Würfeln, in der Mitte mit 3, 2 und 1, vorne überall 1.\">Aus wie vielen Würfeln besteht dieses Gebäude?", "§17", "Hinten 3 + 3 + 2 = 8, in der Mitte 3 + 2 + 1 = 6, vorne 1 + 1 + 1 = 3, zusammen 17", ["Zähle Reihe für Reihe von hinten nach vorne."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6j.svg\" alt=\"Gebäude aus Würfeln in drei Reihen. Hinten Türme mit 3, 3 und 2 Würfeln, in der Mitte mit 3, 2 und 1, vorne überall 1.\">Wie viele Würfel fehlen zu einem großen Würfel, der 3 lang, 3 breit und 3 hoch ist?", "§10", "3 · 3 · 3 = 27 und 27 − 17 = 10", ["Aus wie vielen kleinen Würfeln besteht der große?"]],
      ],
    },

    // ---------- 9: Außen grau (schwer) ----------
    {
      titel: "Außen grau", min: 9,
      info: "Ein großer Würfel aus 27 kleinen Würfeln wird außen ganz grau angemalt. Dann fällt er auseinander.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6k.svg\" alt=\"Großer Würfel aus 3 mal 3 mal 3 kleinen Würfeln, außen ganz grau\">Wie viele kleine Würfel haben drei graue Flächen?", "§8", "Das sind die Würfel an den Ecken: 8", ["Wo am großen Würfel stoßen drei Flächen zusammen?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6k.svg\" alt=\"Großer Würfel aus 3 mal 3 mal 3 kleinen Würfeln, außen ganz grau\">Wie viele kleine Würfel haben genau zwei graue Flächen?", "§12", "An jeder der 12 Kanten liegt einer zwischen zwei Ecken: 12", ["Sie liegen an den Kanten, aber nicht an den Ecken."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6k.svg\" alt=\"Großer Würfel aus 3 mal 3 mal 3 kleinen Würfeln, außen ganz grau\">Wie viele kleine Würfel haben genau eine graue Fläche?", "§6", "In der Mitte jeder der 6 Flächen liegt einer: 6", ["Sie liegen in der Mitte einer Fläche."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-6k.svg\" alt=\"Großer Würfel aus 3 mal 3 mal 3 kleinen Würfeln, außen ganz grau\">Wie viele kleine Würfel haben gar keine graue Fläche?", "§1", "8 + 12 + 6 = 26, es bleibt einer ganz innen: 1", ["Zähle zusammen, was du schon hast. Insgesamt sind es 27."]],
        ["Jetzt ist der große Würfel 5 kleine Würfel lang, breit und hoch. Wie viele kleine Würfel haben genau eine graue Fläche?", "§54", "In der Mitte jeder Fläche liegen 3 · 3 = 9 Würfel. 6 · 9 = 54", ["Nimm von einer Fläche mit 5 mal 5 den Rand weg. Was bleibt?"]],
      ],
    },

    // ---------- 10: Stimmt das? (schwer) ----------
    {
      titel: "Stimmt das?", min: 8,
      schritte: [
        {
          art: "ordnen", titel: "Wahr oder falsch?",
          info: "Ein einziges Gegenbeispiel genügt für falsch.",
          gruppen: ["wahr", "falsch"],
          dinge: [
            ["Jeder Würfel ist auch ein Quader.", 0],
            ["Jeder Quader ist auch ein Würfel.", 1],
            ["Ein Zylinder hat zwei Ecken.", 1],
            ["Eine Pyramide hat immer so viele Ecken wie Flächen.", 0],
          ],
          hilfe: [
            "Denk an eine Schachtel, eine Dose und einen Ball.",
          ],
        },
        {
          info: "Überlege dir zu jeder Frage ein Beispiel.",
          aufgaben: [
            ["Eine Pyramide hat unten ein Sechseck. Wie viele Kanten hat sie?", "§12", "6 unten und 6 zur Spitze: 12", ["Von jeder Ecke unten geht eine Kante zur Spitze."]],
            ["Ein Körper hat genau 6 Flächen, alle sind gleich große Quadrate. Wie heißt er?", ["Quader mit verschiedenen Kanten", "*Würfel", "Prisma mit dreieckiger Grundfläche", "Pyramide"], "Nur beim Würfel sind alle sechs Flächen gleiche Quadrate.", ["Denk an einen Spielwürfel."]],
            ["Ein Turm besteht aus 4 Würfeln, die übereinander auf dem Tisch stehen. Wie viele Quadratflächen siehst du, wenn du um den Turm herumgehst und von oben schaust?", "§17", "4 · 4 = 16 an den Seiten und 1 oben: 17", ["Jeder Würfel hat 4 Flächen zur Seite hin.", "Vergiss die Fläche ganz oben nicht."]],
          ],
        },
      ],
    },
  ],
});

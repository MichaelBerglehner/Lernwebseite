/* Grundwissentest Mathematik 7, Kachel 8: Körper und Größen

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Körper und Größen",
  bild: "bilder/mathe/raum6.svg",
  info: "Volumen, Einheiten, Zeit",
  material: "Papier und Stift. Kein Taschenrechner!",
  start: "Schau bei jeder Aufgabe zuerst auf die Einheiten. Passen sie nicht zusammen, wandelst du um, bevor du rechnest.",
  videos: [
    ["Volumen vergleichen", "CPM1GWOrX8o", "4:42"],
    ["Volumeneinheiten", "R9d0BW1FgVY", "4:13"],
    ["Oberfläche von Würfel und Quader", "TKpHMhsd-VI", "4:17"],
    ["Zeit", "y1kr3J4cUcQ", "4:28"],
    ["Längen", "S6grrFYPJx0", "4:26"],
    ["Masse", "lqH4_RyB5eU", "4:06"],
  ],

  wissen: {
    text: [
      "<b>Quader:</b> V = l · b · h. <b>Würfel:</b> V = a · a · a = a<sup>3</sup>",
      "<b>Volumeneinheiten:</b> Von mm³ zu cm³ zu dm³ zu m³ ist es immer der Faktor 1000.",
      "<b>Liter:</b> 1 l = 1 dm³ und 1 ml = 1 cm³. In 1 m³ passen 1000 l.",
      "<b>Flächen:</b> Faktor 100. <b>Längen:</b> Faktor 10, aber 1 km = 1000 m.",
      "<b>Zeit:</b> 1 h = 60 min, 1 min = 60 s. Vorsicht: 1,5 h sind 90 min und nicht 150.",
      "<b>Zusammengesetzte Körper:</b> Zerlege sie in Quader, oder ergänze sie zu einem großen und zieh ab.",
    ],
  },

  reihen: [
    // ---------- 1: Längen, Gewichte, Liter (leicht) ----------
    {
      titel: "Längen, Gewichte, Liter", min: 6,
      info: "Überlege zuerst: Wird die Zahl größer oder kleiner?",
      aufgaben: [
        ["Wandle um:<span class=\"j-rechnung\">0,35 kg = ☐ g</span>", "§350", "0,35 · 1000 = 350", ["1 kg = 1000 g"]],
        ["Wandle um:<span class=\"j-rechnung\">2,4 km = ☐ m</span>", "§2400", "2,4 · 1000 = 2400", ["1 km = 1000 m"]],
        ["Wandle um:<span class=\"j-rechnung\">7 mm = ☐ cm</span>", "§0,7", "7 : 10 = 0,7", ["1 cm = 10 mm. Ist 7 mm mehr oder weniger als 1 cm?"]],
        ["Wandle um:<span class=\"j-rechnung\">1<span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span> t = ☐ kg</span>", "§1250", "1000 + 250 = 1250", ["1 t = 1000 kg, und ein Viertel davon sind 250 kg."]],
        ["Wandle um:<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span> l = ☐ ml</span>", "§750", "1000 : 4 · 3 = 750", ["1 l = 1000 ml"]],
        ["Ein Nagel ist 4,8 cm lang. Davon stecken 9 mm im Brett. Wie viele Zentimeter schauen heraus?", "§3,9|cm", "9 mm = 0,9 cm und 4,8 − 0,9 = 3,9", ["Wandle 9 mm in cm um."]],
      ],
    },

    // ---------- 2: Zeit (leicht) ----------
    {
      titel: "Zeit", min: 7,
      info: "Eine Stunde hat 60 Minuten, nicht 100.",
      aufgaben: [
        ["Wie viele Minuten sind 2,5 Stunden?", "§150|min", "2 · 60 + 30 = 150", ["Eine halbe Stunde sind 30 Minuten."]],
        ["Wie viele Sekunden sind 3 min 20 s?", "§200|s", "3 · 60 + 20 = 200", ["3 Minuten sind 180 Sekunden."]],
        ["Ein Ausflug dauert von 7:48 Uhr bis 13:05 Uhr. Wie viele Minuten sind das?", "§317|min", "Von 7:48 bis 12:48 sind es 5 h = 300 min, bis 13:05 noch 17, zusammen 317", ["Zähle zuerst die ganzen Stunden: 7:48, 8:48, …"]],
        ["Welche Zeit ist am längsten?", ["1,5 h", "*100 min", "5000 s", "1 h 35 min"], "1,5 h sind 90 min, 5000 s sind etwa 83 min und 1 h 35 min sind 95 min.", ["Wandle alles in Minuten um."]],
        ["Ein Film dauert 1 h 50 min. Mit Werbung sind es 2<span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span> Stunden. Wie lange dauert die Werbung?", "§25|min", "2<span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span> h sind 135 min, der Film hat 110 min: 135 − 110 = 25", ["Ein Viertel von einer Stunde sind 15 Minuten."]],
      ],
    },

    // ---------- 3: Quader und Würfel (leicht) ----------
    {
      titel: "Quader und Würfel", min: 6,
      info: "Länge mal Breite mal Höhe. Alle drei brauchen dieselbe Einheit.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-8a.svg\" alt=\"Quader, 5 cm breit, 4 cm hoch und 3 cm tief\">Wie groß ist das Volumen?", "§60|cm³", "5 · 3 · 4 = 60", ["Nimm alle drei Kanten mal."]],
        ["Ein Würfel hat 6 cm lange Kanten. Wie groß ist sein Volumen?", "§216|cm³", "6 · 6 · 6 = 36 · 6 = 216", ["6 · 6 = 36. Und noch einmal mal 6?"]],
        ["Ein Quader hat das Volumen 72 cm³. Er ist 6 cm lang und 4 cm breit. Wie hoch ist er?", "§3|cm", "6 · 4 = 24 und 72 : 24 = 3", ["Rechne zuerst 6 · 4."]],
        ["Ein Würfel hat das Volumen 64 cm³. Wie lang ist eine Kante?", "§4|cm", "4 · 4 · 4 = 64", ["Probiere 3 · 3 · 3 und 4 · 4 · 4."]],
        ["Ein Quader ist 20 cm lang, 5 cm breit und 30 mm hoch. Wie groß ist sein Volumen?", "§300|cm³", "30 mm = 3 cm, also 20 · 5 · 3 = 300", ["Wandle 30 mm in cm um."]],
      ],
    },

    // ---------- 4: Einheiten für Flächen und Volumen (mittel) ----------
    {
      titel: "Einheiten für Flächen und Volumen", min: 8,
      info: "Zähle, wie oft du zur nächsten Einheit gehst.",
      aufgaben: [
        ["Wandle um:<span class=\"j-rechnung\">3 dm³ = ☐ cm³</span>", "§3000", "3 · 1000 = 3000", ["Bei Volumen ist es der Faktor 1000."]],
        ["Wandle um:<span class=\"j-rechnung\">4500 cm³ = ☐ l</span>", "§4,5", "4500 : 1000 = 4,5 dm³, und 1 dm³ ist 1 l", ["1 l = 1 dm³ = 1000 cm³"]],
        ["Wandle um:<span class=\"j-rechnung\">2,5 m³ = ☐ l</span>", "§2500", "2,5 · 1000 = 2500", ["In 1 m³ passen 1000 l."]],
        ["Wandle um:<span class=\"j-rechnung\">12 cm² = ☐ mm²</span>", "§1200", "12 · 100 = 1200", ["Das ist eine Fläche. Hier ist es der Faktor 100."]],
        ["Wandle um:<span class=\"j-rechnung\">0,006 km = ☐ m</span>", "§6", "0,006 · 1000 = 6", ["1 km = 1000 m"]],
        ["Was passt ungefähr in einen Würfel mit 10 cm langen Kanten?", ["ein Fingerhut voll Wasser", "100 Liter Wasser", "*1 Liter Milch", "ein Eimer voll Sand"], "10 cm · 10 cm · 10 cm = 1000 cm³ = 1 dm³ = 1 l", ["Wie viel sind 10 · 10 · 10 Kubikzentimeter?"]],
      ],
    },

    // ---------- 5: Wasser im Becken (mittel) ----------
    {
      titel: "Wasser im Becken", min: 8,
      info: "1 Liter sind 1000 cm³.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-8c.svg\" alt=\"Becken in Form eines Quaders, 50 cm lang, 30 cm breit und 40 cm hoch. Es ist zum Teil mit Wasser gefüllt.\">Wie viele Liter passen in das ganze Becken?", "§60|l", "50 · 30 · 40 = 60 000 cm³ = 60 l", ["Rechne zuerst das Volumen in cm³ aus.", "1000 cm³ sind 1 l."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-8c.svg\" alt=\"Becken in Form eines Quaders, 50 cm lang, 30 cm breit und 40 cm hoch. Es ist zum Teil mit Wasser gefüllt.\">Du füllst 45 Liter hinein. Wie hoch steht das Wasser?", "§30|cm", "45 l = 45 000 cm³. Der Boden hat 50 · 30 = 1500 cm². 45 000 : 1500 = 30", ["Wie groß ist der Boden?", "45 l sind 45 000 cm³."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-8c.svg\" alt=\"Becken in Form eines Quaders, 50 cm lang, 30 cm breit und 40 cm hoch. Es ist zum Teil mit Wasser gefüllt.\">Du legst einen Stein ins Wasser. Das Wasser steigt um 2 cm. Wie groß ist das Volumen vom Stein?", "§3000|cm³", "50 · 30 · 2 = 3000", ["Der Stein verdrängt so viel Wasser, wie er selbst groß ist.", "Denk dir eine 2 cm hohe Schicht Wasser."]],
        ["In eine Kiste mit 6 dm Länge und 4 dm Breite kommen 60 dm³ Sand. Wie hoch liegt der Sand, wenn er glatt gestrichen ist?", "§2,5|dm", "6 · 4 = 24 und 60 : 24 = 2,5", ["Wie groß ist der Boden?"]],
      ],
    },

    // ---------- 6: Zusammengesetzte Körper (mittel) ----------
    {
      titel: "Zusammengesetzte Körper", min: 8,
      info: "Zerlege in Quader oder ergänze zu einem großen Quader.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-8b.svg\" alt=\"Körper in L-Form: unten ein Quader, 6 cm breit, 2 cm hoch und 3 cm tief. Links darauf steht ein zweiter, 2 cm breit und genauso tief. Zusammen sind sie 5 cm hoch.\">Wie groß ist das Volumen vom unteren Quader? Er ist 6 cm breit.", "§36|cm³", "6 · 3 · 2 = 36", ["6 cm breit, 3 cm tief, 2 cm hoch"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-8b.svg\" alt=\"Körper in L-Form: unten ein Quader, 6 cm breit, 2 cm hoch und 3 cm tief. Links darauf steht ein zweiter, 2 cm breit und genauso tief. Zusammen sind sie 5 cm hoch.\">Wie hoch ist der Quader, der links darauf steht?", "§3|cm", "5 − 2 = 3", ["Zusammen sind beide 5 cm hoch."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-8b.svg\" alt=\"Körper in L-Form: unten ein Quader, 6 cm breit, 2 cm hoch und 3 cm tief. Links darauf steht ein zweiter, 2 cm breit und genauso tief. Zusammen sind sie 5 cm hoch.\">Wie groß ist das Volumen vom ganzen Körper?", "§54|cm³", "36 + 2 · 3 · 3 = 36 + 18 = 54", ["Der obere Quader ist 2 cm breit, 3 cm tief und 3 cm hoch."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-8b.svg\" alt=\"Körper in L-Form: unten ein Quader, 6 cm breit, 2 cm hoch und 3 cm tief. Links darauf steht ein zweiter, 2 cm breit und genauso tief. Zusammen sind sie 5 cm hoch.\">Lisa denkt sich einen großen Quader mit 6 cm, 3 cm und 5 cm. Wie viel muss sie davon abziehen?", "§36|cm³", "Rechts oben fehlt ein Quader mit 4 · 3 · 3 = 36", ["Was fehlt rechts oben? Wie breit und wie hoch ist das Stück?"]],
        ["Ein Schwimmbecken ist 10 m lang und 4 m breit. Auf der einen Hälfte ist es 1 m tief, auf der anderen 2 m. Wie viel Wasser passt hinein?", "§60|m³", "5 · 4 · 1 + 5 · 4 · 2 = 20 + 40 = 60", ["Teile das Becken in zwei Quader, jeder ist 5 m lang."]],
      ],
    },

    // ---------- 7: Bauen mit Würfeln (mittel) ----------
    {
      titel: "Bauen mit Würfeln", min: 7,
      info: "Schau dir jeden Turm einzeln an, auch die hinten.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-8d.svg\" alt=\"Gebäude aus Würfeln auf 3 mal 2 Feldern. Hinten stehen von links nach rechts 3, 2 und 1 Würfel übereinander, vorne 2, 1 und 1.\">Aus wie vielen Würfeln besteht das Gebäude?", "§10", "Hinten 3 + 2 + 1 = 6, vorne 2 + 1 + 1 = 4, zusammen 10", ["Zähle die hintere und die vordere Reihe getrennt."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-8d.svg\" alt=\"Gebäude aus Würfeln auf 3 mal 2 Feldern. Hinten stehen von links nach rechts 3, 2 und 1 Würfel übereinander, vorne 2, 1 und 1.\">Das Gebäude soll zu einem Quader werden: 3 breit, 2 tief und 3 hoch. Wie viele Würfel fehlen?", "§8", "Der Quader hat 3 · 2 · 3 = 18 Würfel. 18 − 10 = 8", ["Aus wie vielen Würfeln besteht der fertige Quader?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-8d.svg\" alt=\"Gebäude aus Würfeln auf 3 mal 2 Feldern. Hinten stehen von links nach rechts 3, 2 und 1 Würfel übereinander, vorne 2, 1 und 1.\">Jeder Würfel hat 2 cm lange Kanten. Wie groß ist das Volumen vom Gebäude?", "§80|cm³", "Ein Würfel hat 2 · 2 · 2 = 8 cm³. 10 · 8 = 80", ["Wie groß ist ein einzelner Würfel?"]],
        ["Aus 27 kleinen Würfeln wird ein großer gebaut. Wie viele kleine Würfel sieht man von außen gar nicht?", "§1", "Der große Würfel ist 3 breit, 3 tief und 3 hoch. Nur der 1 in der Mitte ist ganz verdeckt.", ["3 · 3 · 3 = 27. Welcher Würfel liegt ganz innen?"]],
      ],
    },

    // ---------- 8: Kisten packen (schwer) ----------
    {
      titel: "Kisten packen", min: 9,
      info: "Überlege für jede Richtung: Wie viele passen nebeneinander?",
      aufgaben: [
        ["Ein Karton ist 12 cm lang, 9 cm breit und 6 cm hoch. Wie viele Würfel mit 3 cm langen Kanten passen hinein?", "§24", "4 in die Länge, 3 in die Breite, 2 in die Höhe: 4 · 3 · 2 = 24", ["12 : 3 = 4. Und in den anderen Richtungen?"]],
        ["Eine Schachtel ist 14 cm lang, 8 cm breit und 9 cm hoch. Es kommen Würfel mit 4 cm langen Kanten hinein. Wie viele ganze Würfel passen?", "§12", "3 in die Länge, 2 in die Breite, 2 in die Höhe: 3 · 2 · 2 = 12", ["14 : 4 ist nicht ganz 4. Es passen also nur 3 ganze Würfel."]],
        ["Die Schachtel aus der letzten Aufgabe hat ein Volumen von 1008 cm³. Wie viel Platz bleibt neben den 12 Würfeln frei?", "§240|cm³", "Ein Würfel hat 64 cm³. 12 · 64 = 768 und 1008 − 768 = 240", ["Wie groß sind alle 12 Würfel zusammen?"]],
        ["Eine Firma packt Päckchen mit 5 cm, 5 cm und 4 cm in Kartons mit 20 cm, 15 cm und 12 cm. Wie viele passen höchstens hinein?", "§36", "20 : 5 = 4, 15 : 5 = 3 und 12 : 4 = 3. 4 · 3 · 3 = 36", ["Stell die Päckchen so, dass die 4 cm in die Höhe gehen."]],
      ],
    },

    // ---------- 9: Füllen und schätzen (schwer) ----------
    {
      titel: "Füllen und schätzen", min: 9,
      info: "Schreib auf, was in einer Stunde, in einer Minute oder an einem Tag passiert.",
      aufgaben: [
        ["Ein Becken ist 8 m lang, 5 m breit und 1,5 m tief. In jeder Stunde laufen 4 m³ Wasser hinein. Nach wie vielen Stunden ist es voll?", "§15|h", "8 · 5 · 1,5 = 60 m³ und 60 : 4 = 15", ["Wie viel passt in das ganze Becken?"]],
        ["In einer Regentonne sind 30 Liter. Das ist <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span> von dem, was hineinpasst. Jede Minute kommen 3 Liter dazu. Nach wie vielen Minuten ist sie voll?", "§30|min", "Voll sind es 120 l. Es fehlen 90 l, und 90 : 3 = 30", ["Wie viel passt insgesamt hinein?", "Wie viel fehlt noch?"]],
        ["Ein Wasserhahn tropft. In jeder Minute sind das 5 ml. Wie viele Liter sind es an einem Tag?", "§7,2|l", "24 · 60 = 1440 Minuten, 1440 · 5 = 7200 ml = 7,2 l", ["Wie viele Minuten hat ein Tag?"]],
        ["Eine Uhr geht jeden Tag 15 Sekunden vor. Um wie viele Minuten geht sie nach 4 Wochen falsch?", "§7|min", "28 · 15 = 420 s und 420 : 60 = 7", ["4 Wochen sind 28 Tage."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-8f.svg\" alt=\"Ein Mann steht neben einem Container. Der Container ist etwas höher als der Mann und mehr als dreimal so lang, wie der Mann groß ist.\">Der Mann ist ungefähr 1,80 m groß, der Container etwa so tief wie hoch. Wie viel passt ungefähr hinein?", ["*35 m³", "3,5 m³", "350 m³", "3500 m³"], "Der Container ist ungefähr 6 m lang, 2,4 m breit und 2,4 m hoch: 6 · 2,4 · 2,4 ist etwa 35 m³.", ["Wie oft passt der Mann in die Länge vom Container? Wie hoch ist der Container?"]],
      ],
    },

    // ---------- 10: Netz und Oberfläche (schwer) ----------
    {
      titel: "Netz und Oberfläche", min: 9,
      info: "Die Oberfläche besteht aus sechs Flächen. Je zwei davon sind gleich.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-8e.svg\" alt=\"Netz eines Quaders. Der Boden in der Mitte ist 5 cm breit und 4 cm hoch. Links und rechts daneben liegen 2 cm breite Flächen, ganz rechts noch eine mit 5 cm. Oben und unten am Boden hängen 2 cm hohe Flächen.\">Das ist das Netz von einem Quader. Wie groß ist sein Volumen?", "§40|cm³", "Der Quader ist 5 cm lang, 4 cm breit und 2 cm hoch: 5 · 4 · 2 = 40", ["Falte das Netz in Gedanken zusammen. Wie hoch wird der Quader?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-8e.svg\" alt=\"Netz eines Quaders. Der Boden in der Mitte ist 5 cm breit und 4 cm hoch. Links und rechts daneben liegen 2 cm breite Flächen, ganz rechts noch eine mit 5 cm. Oben und unten am Boden hängen 2 cm hohe Flächen.\">Wie groß ist seine Oberfläche?", "§76|cm²", "2 · (5 · 4 + 5 · 2 + 4 · 2) = 2 · 38 = 76", ["Es gibt zwei Flächen mit 5 · 4, zwei mit 5 · 2 und zwei mit 4 · 2."]],
        ["Ein Würfel hat die Oberfläche 54 cm². Wie groß ist sein Volumen?", "§27|cm³", "Eine Fläche hat 54 : 6 = 9 cm², also ist die Kante 3 cm lang. 3 · 3 · 3 = 27", ["Ein Würfel hat sechs gleiche Flächen. Wie groß ist eine?"]],
        ["Alle Kanten von einem Würfel werden doppelt so lang. Was passiert mit dem Volumen?", ["Es wird doppelt so groß.", "Es wird viermal so groß.", "Es wird sechsmal so groß.", "*Es wird achtmal so groß."], "Zum Beispiel 1 · 1 · 1 = 1 und 2 · 2 · 2 = 8", ["Probiere es mit 1 cm und 2 cm aus."]],
        ["Ein Würfel mit 6 cm langen Kanten und ein Quader haben das gleiche Volumen. Der Quader ist 9 cm lang und 8 cm breit. Wie hoch ist er?", "§3|cm", "6 · 6 · 6 = 216 und 9 · 8 = 72. 216 : 72 = 3", ["Wie groß ist der Würfel?"]],
      ],
    },
  ],
});

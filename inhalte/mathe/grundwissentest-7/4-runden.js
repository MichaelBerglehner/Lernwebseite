/* Grundwissentest Mathematik 7, Kachel 4: Runden und Teiler

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Runden und Teiler",
  bild: "bilder/mathe/nat.svg",
  info: "Stellen, Teilbarkeit, Ziffernkarten",
  material: "Papier und Stift. Kein Taschenrechner!",
  start: "Beim Runden entscheidet immer nur eine einzige Ziffer. Bei den Teilern helfen dir die letzte Ziffer und die Quersumme.",
  videos: [
    ["Dezimalzahlen runden", "kh6pughqUxs", "2:01"],
    ["Runden", "VcIl43Z6ByE", "2:52"],
    ["Teilbar durch 2, 5, 10, 4 und 25", "G3QC0J_EDB4", "5:13"],
    ["Teilbar durch 3, 6 und 9", "SYXQCUZH97s", "3:57"],
    ["ggT und kgV", "XoeYU_wdyCQ", "5:09"],
  ],

  wissen: {
    text: [
      "<b>Runden:</b> Such die Stelle, auf die du runden sollst. Entscheidend ist die Ziffer rechts daneben. Bei 0 bis 4 abrunden, bei 5 bis 9 aufrunden.",
      "<b>Stellen nach dem Komma:</b> Zehntel, Hundertstel, Tausendstel",
      "<b>Durch 2:</b> letzte Ziffer gerade. <b>Durch 5:</b> letzte Ziffer 0 oder 5. <b>Durch 10:</b> letzte Ziffer 0.",
      "<b>Durch 3 und durch 9:</b> Die Quersumme muss durch 3 oder durch 9 teilbar sein.",
      "<b>Durch zwei Zahlen zugleich:</b> Prüfe beide Regeln, zum Beispiel durch 2 und durch 3.",
      "<b>Rückwärts:</b> Auf 0,4 gerundet wird alles von 0,35 bis kurz vor 0,45.",
    ],
  },

  reihen: [
    // ---------- 1: Kommazahlen runden (leicht) ----------
    {
      titel: "Kommazahlen runden", min: 6,
      info: "Schau nur auf die Ziffer rechts neben der gesuchten Stelle.",
      aufgaben: [
        ["Runde auf Zehntel:<span class=\"j-rechnung\">4,37</span>", "§4,4", "Rechts neben der 3 steht eine 7, also aufrunden: 4,4", ["Die Zehntel sind die erste Stelle nach dem Komma."]],
        ["Runde auf Hundertstel:<span class=\"j-rechnung\">0,6142</span>", "§0,61", "Rechts neben der 1 steht eine 4, also abrunden: 0,61", ["Die Hundertstel sind die zweite Stelle nach dem Komma."]],
        ["Runde auf Ganze:<span class=\"j-rechnung\">18,5</span>", "§19", "Bei 5 wird aufgerundet: 19", ["Welche Ziffer steht rechts neben dem Komma?"]],
        ["Runde auf zwei Stellen nach dem Komma:<span class=\"j-rechnung\">7,095</span>", "§7,1", "Die dritte Stelle ist eine 5, also aufrunden: aus 9 wird 10, das ergibt 7,10 = 7,1", ["Aus 7,09 wird beim Aufrunden die nächste Zahl mit zwei Stellen."]],
        ["Runde auf Zehner:<span class=\"j-rechnung\">36,82</span>", "§40", "An der Einerstelle steht eine 6, also aufrunden: 40", ["Die Zehner stehen vor den Einern. Das Komma ist hier unwichtig."]],
      ],
    },

    // ---------- 2: Große Zahlen runden (leicht) ----------
    {
      titel: "Große Zahlen runden", min: 6,
      info: "Ab der Stelle rechts daneben werden alle Ziffern zu Nullen.",
      aufgaben: [
        ["Runde auf Hunderter:<span class=\"j-rechnung\">7348</span>", "§7300", "Rechts neben der 3 steht eine 4: abrunden auf 7300", ["Die Hunderter sind die dritte Stelle von hinten."]],
        ["Runde auf Tausender:<span class=\"j-rechnung\">59 712</span>", "§60000", "Rechts neben der 9 steht eine 7: Aus 59 Tausendern werden 60, also 60 000", ["Es sind 59 Tausender. Wird auf- oder abgerundet?"]],
        ["Runde auf Millionen:<span class=\"j-rechnung\">2 480 000</span>", "§2000000", "Rechts neben der 2 steht eine 4: abrunden auf 2 000 000", ["Welche Ziffer steht bei den Hunderttausendern?"]],
        ["Eine Zeitung schreibt: „Rund 13 000 Menschen waren im Stadion.“ Welche Zahl kann es genau gewesen sein?", ["12 489", "13 508", "*12 614", "12 099"], "12 614 wird auf 13 000 aufgerundet. Die anderen ergeben 12 000, 14 000 und 12 000.", ["Runde alle vier Zahlen auf Tausender."]],
        ["Mia rundet 3449 auf Hunderter und bekommt 3500. Was hat sie falsch gemacht?", ["Sie hat auf Tausender gerundet.", "*Sie hat zuerst auf 3450 gerundet und dann noch einmal.", "Sie hat die Quersumme verwendet."], "Man rundet nur einmal. Rechts neben den Hundertern steht eine 4: 3400", ["Welche Ziffer entscheidet beim Runden auf Hunderter?"]],
      ],
    },

    // ---------- 3: Teilbar oder nicht? (leicht) ----------
    {
      titel: "Teilbar oder nicht?", min: 7,
      schritte: [
        {
          art: "ordnen", titel: "Durch 3, durch 5 oder durch beides?",
          info: "Für die 5 zählt die letzte Ziffer, für die 3 die Quersumme.",
          gruppen: ["nur durch 3", "nur durch 5", "durch 3 und 5"],
          dinge: [
            ["471", 0],
            ["620", 1],
            ["735", 2],
            ["1 002", 0],
            ["2 350", 1],
            ["4 110", 2],
          ],
          hilfe: [
            "Rechne zu jeder Zahl die Quersumme aus.",
          ],
        },
        {
          info: "Schreib die Quersumme auf, bevor du antwortest.",
          aufgaben: [
            ["Wie groß ist die Quersumme von 80 715?", "§21", "8 + 0 + 7 + 1 + 5 = 21", ["Zähle alle fünf Ziffern zusammen."]],
            ["Ist 80 715 durch 9 teilbar?", ["ja", "*nein"], "Die Quersumme 21 ist nicht durch 9 teilbar.", ["Ist 21 durch 9 teilbar?"]],
            ["Wodurch ist 80 715 teilbar?", ["durch 10", "*durch 15", "durch 6", "durch 2"], "Die Quersumme 21 ist durch 3 teilbar, und die letzte Ziffer ist eine 5. 3 · 5 = 15", ["Durch 3? Durch 5? Und durch beides zugleich?"]],
          ],
        },
      ],
    },

    // ---------- 4: Teiler in Paaren (mittel) ----------
    {
      titel: "Teiler in Paaren", min: 7,
      info: "Schreib die Teiler immer in Paaren auf. Dann vergisst du keinen.",
      aufgaben: [
        ["Zwei natürliche Zahlen haben das Produkt 30. Eine davon ist 6. Wie heißt die andere?", "§5", "30 : 6 = 5", ["6 mal wie viel ist 30?"]],
        ["Zwei natürliche Zahlen haben das Produkt 30 und die Summe 13. Wie heißen sie?", "§3;10", "3 · 10 = 30 und 3 + 10 = 13", ["Die Paare sind 1 · 30, 2 · 15, 3 · 10 und 5 · 6."]],
        ["Zwei natürliche Zahlen haben das Produkt 40. Wie groß ist ihre Summe höchstens?", "§41", "1 · 40 hat die größte Summe: 1 + 40 = 41", ["Die Paare sind 1 · 40, 2 · 20, 4 · 10 und 5 · 8."]],
        ["Wie viele Teiler hat die 36?", "§9", "1, 2, 3, 4, 6, 9, 12, 18 und 36, das sind 9", ["6 · 6 = 36. Die 6 zählst du nur einmal."]],
        ["Welche Zahl zwischen 50 und 60 hat nur zwei Teiler und endet mit 3?", "§53", "53 ist eine Primzahl. Ihre Teiler sind 1 und 53", ["Zahlen mit genau zwei Teilern heißen Primzahlen."]],
      ],
    },

    // ---------- 5: Zahlen mit Bedingungen (mittel) ----------
    {
      titel: "Zahlen mit Bedingungen", min: 8,
      info: "Schreib zuerst alle Zahlen auf, die zur ersten Bedingung passen.",
      aufgaben: [
        ["Welche Zahl zwischen 40 und 50 ist durch 3 und durch 5 teilbar?", "§45", "Durch 5 teilbar ist nur 45. Die Quersumme 9 passt auch.", ["Welche Zahlen dazwischen enden mit 0 oder 5?"]],
        ["Welche Zahlen zwischen 100 und 130 sind durch 4 und durch 3 teilbar? Es sind zwei.", "§108;120", "Durch 12 teilbar sind 108 und 120.", ["Durch 4 und durch 3 teilbar heißt: durch 12 teilbar. 9 · 12 = 108"]],
        ["Wie heißt die kleinste dreistellige Zahl, die durch 9 teilbar ist?", "§108", "Die Quersumme muss 9 sein. 100 bis 107 haben kleinere, 108 passt", ["Die Zahl beginnt mit 10. Welche Ziffer macht die Quersumme 9?"]],
        ["Wie heißt die größte zweistellige ungerade Zahl, die durch 3 teilbar ist?", "§99", "99 ist ungerade, und die Quersumme 18 ist durch 3 teilbar.", ["Beginne ganz oben bei 99."]],
        ["Ich bin die kleinste dreistellige Zahl mit der Quersumme 12. Wie heiße ich?", "§129", "Vorne steht die 1. Es fehlen 11, und hinten passt höchstens die 9. In der Mitte bleibt die 2, also 129", ["Die erste Ziffer soll möglichst klein sein, also 1.", "Mach die letzte Ziffer möglichst groß."]],
      ],
    },

    // ---------- 6: Runden rückwärts (mittel) ----------
    {
      titel: "Runden rückwärts", min: 8,
      info: "Frag dich: Ab wann wird auf diese Zahl aufgerundet? Und bis wann noch abgerundet?",
      aufgaben: [
        ["Welche ist die kleinste natürliche Zahl, die auf Hunderter gerundet 5300 ergibt?", "§5250", "Ab 5250 wird aufgerundet.", ["Die Mitte zwischen 5200 und 5300 ist 5250."]],
        ["Welche ist die größte natürliche Zahl, die auf Hunderter gerundet 5300 ergibt?", "§5349", "Bei 5350 würde schon aufgerundet, also 5349.", ["Die Mitte zwischen 5300 und 5400 ist 5350. Zählt die noch dazu?"]],
        ["Welche ist die kleinste Zahl mit zwei Stellen nach dem Komma, die auf Zehntel gerundet 2,8 ergibt?", "§2,75", "Ab 2,75 wird auf 2,8 aufgerundet.", ["Die Mitte zwischen 2,7 und 2,8"]],
        ["Welche ist die größte Zahl mit drei Stellen nach dem Komma, die auf Hundertstel gerundet 6,54 ergibt?", "§6,544", "Bei 6,545 würde schon aufgerundet, also 6,544.", ["Hinter 6,54 kommt noch eine Ziffer. Welche ist die größte, bei der du abrundest?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-4d.svg\" alt=\"Zahlengerade von 3,6 bis 3,8 mit einem Strich für jedes Hundertstel. A zeigt auf den vierten Strich nach 3,6, B auf den sechsten nach 3,7.\">Welche Zahl gehört zu A? Runde sie auf Zehntel.", "§3,6", "A gehört zu 3,64. Die 4 wird abgerundet: 3,6", ["A liegt 4 Hundertstel hinter 3,6.", "Liegt A näher bei 3,6 oder bei 3,7?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-4d.svg\" alt=\"Zahlengerade von 3,6 bis 3,8 mit einem Strich für jedes Hundertstel. A zeigt auf den vierten Strich nach 3,6, B auf den sechsten nach 3,7.\">Welche Zahl gehört zu B? Runde sie auf Zehntel.", "§3,8", "B gehört zu 3,76. Die 6 wird aufgerundet: 3,8", ["B liegt 6 Hundertstel hinter 3,7."]],
      ],
    },

    // ---------- 7: Ziffernkarten (mittel) ----------
    {
      titel: "Ziffernkarten", min: 8,
      info: "Probiere immer zuerst die letzte Stelle aus.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-4a.svg\" alt=\"Vier Karten mit den Ziffern 1, 4, 6 und 8\">Lege mit allen vier Karten die größte Zahl, die ungerade ist.", "§8641", "Hinten muss die 1 stehen. Davor der Größe nach: 8641", ["Welche Karte muss hinten stehen?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-4a.svg\" alt=\"Vier Karten mit den Ziffern 1, 4, 6 und 8\">Lege mit drei von den Karten die größte Zahl, die durch 4 teilbar ist. Die letzten beiden Ziffern entscheiden.", "§864", "Vorne 8. Hinten sind 64 oder 16 durch 4 teilbar, 864 ist am größten.", ["Beginne mit der 8.", "Welche der Zahlen 14, 16, 41, 46, 61 und 64 sind durch 4 teilbar?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-4b.svg\" alt=\"Vier Karten nebeneinander: 7, eine leere, 4, eine leere\">Lege zwei der Karten 2, 3, 5 und 8 auf die leeren Plätze, sodass die Zahl durch 5 und durch 3 teilbar ist. Wie heißt die Zahl?", "§7245", "Hinten die 5. 7 + 4 + 5 = 16, mit der 2 sind es 18: 7245", ["Welche Karte muss hinten liegen?", "7 + 4 + 5 = 16. Welche Karte macht daraus eine Zahl, die durch 3 teilbar ist?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-4b.svg\" alt=\"Vier Karten nebeneinander: 7, eine leere, 4, eine leere\">Jetzt soll die Zahl gerade und durch 9 teilbar sein. Du hast wieder die Karten 2, 3, 5 und 8. Wie heißt sie?", "§7542", "Hinten 2 oder 8. 7 + 4 + 2 = 13, mit der 5 sind es 18: 7542. Mit der 8 hinten fehlt die passende Karte.", ["Hinten passen nur 2 oder 8.", "Die Quersumme soll 18 sein."]],
        ["Du hast die Karten 0, 1, 2, 7, 8 und 9. Welche vierstellige Zahl kannst du damit legen, die möglichst nah an 2000 liegt?", "§1987", "Mit der 1 vorne kommst du bis 1987, das ist 13 weg. Mit der 2 vorne geht es erst bei 2017 los, das ist 17 weg.", ["Lege eine Zahl knapp unter 2000 und eine knapp darüber.", "Welche der beiden ist näher dran?"]],
      ],
    },

    // ---------- 8: Ziffern wegnehmen (schwer) ----------
    {
      titel: "Ziffern wegnehmen", min: 9,
      info: "Hier kommt es auf die Quersumme und auf die letzte Ziffer an.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-4c.svg\" alt=\"Fünf Karten mit den Ziffern 3, 5, 8, 1 und 6\">Nimm eine Karte weg. Dann soll eine gerade Zahl übrig bleiben, die durch 3 teilbar ist. Welche Ziffer nimmst du weg?", "§5", "Die Quersumme ist 23. Ohne die 5 sind es 18, und 3816 ist gerade.", ["Rechne die Quersumme aller fünf Karten aus.", "Welche Ziffer musst du von 23 abziehen, damit es durch 3 teilbar ist? Die 6 muss hinten stehen bleiben."]],
        ["Streiche bei 74 295 eine Ziffer, sodass die neue Zahl durch 5 und durch 9 teilbar ist. Wie heißt die neue Zahl?", "§7425", "Die Quersumme ist 27. Ohne die 9 sind es 18: 7425", ["Die 5 am Ende muss stehen bleiben.", "Die Quersumme ist 27. Was darfst du wegnehmen?"]],
        ["Streiche bei 9 182 733 zwei Ziffern, sodass die größte Zahl übrig bleibt. Wie heißt sie?", "§98733", "Die 9 bleibt vorne. Streichst du 1 und 2, steht dahinter gleich die 8: 98 733", ["Vorne bleibt die 9. Welche Ziffer soll als Nächstes kommen?"]],
        ["Häng an 358 hinten eine Ziffer an, sodass eine Zahl entsteht, die durch 6 teilbar ist. Welche Ziffer passt?", "§2", "Die Ziffer muss gerade sein. 3 + 5 + 8 = 16, mit der 2 sind es 18.", ["Durch 6 teilbar heißt: durch 2 und durch 3 teilbar."]],
      ],
    },

    // ---------- 9: Gerundet im Alltag (schwer) ----------
    {
      titel: "Gerundet im Alltag", min: 8,
      info: "Gerundete Zahlen können in Wirklichkeit etwas größer oder kleiner sein.",
      aufgaben: [
        ["Ein Ort hat auf Tausender gerundet 24 000 Einwohner. Wie viele sind es mindestens?", "§23500", "Ab 23 500 wird auf 24 000 aufgerundet.", ["Die Mitte zwischen 23 000 und 24 000"]],
        ["Ein Ort hat auf Tausender gerundet 24 000 Einwohner. Wie viele sind es höchstens?", "§24499", "Bei 24 500 würde schon auf 25 000 aufgerundet, also 24 499.", ["Ab 24 500 rundet man auf."]],
        ["An der Kasse im Supermarkt in Finnland wird der Betrag auf 5 Cent gerundet, wenn man bar bezahlt. Was zahlst du für 7,98 €?", "§8|€", "7,98 liegt zwischen 7,95 und 8,00. Näher dran ist 8,00.", ["Zwischen welchen Beträgen mit 5 oder 0 am Ende liegt 7,98?"]],
        ["Der Taschenrechner zeigt für 2 : 7 die Zahl 0,285714… Runde auf Tausendstel.", "§0,286", "An der vierten Stelle steht eine 7, also aufrunden: 0,286", ["Tausendstel sind drei Stellen nach dem Komma."]],
        ["31 Kinder fahren mit Taxis. In jedes passen 4 Kinder. 31 : 4 = 7,75. Wie viele Taxis braucht ihr?", "§8", "Mit 7 Taxis kommen nur 28 Kinder mit, also braucht ihr 8.", ["Was passiert mit den Kindern, die übrig bleiben?"]],
        ["Aus 50 cm Draht werden Stücke mit 8 cm Länge geschnitten. 50 : 8 = 6,25. Wie viele ganze Stücke gibt es?", "§6", "6 · 8 = 48. Für ein siebtes Stück reicht der Draht nicht, also 6.", ["Reicht der Rest noch für ein ganzes Stück?"]],
      ],
    },

    // ---------- 10: Gleich große Stücke (schwer) ----------
    {
      titel: "Gleich große Stücke", min: 9,
      info: "Gleiche Stücke ohne Rest: Dafür brauchst du einen Teiler. Wann trifft es sich wieder? Dafür brauchst du ein Vielfaches.",
      aufgaben: [
        ["Eine Platte ist 60 cm lang und 48 cm breit. Sie soll ohne Rest in möglichst große Quadrate zersägt werden. Wie lang ist eine Seite?", "§12|cm", "60 = 5 · 12 und 48 = 4 · 12. Größer geht es nicht.", ["Welche Zahl teilt 60 und 48?", "Probiere 6 und 12."]],
        ["Wie viele solche Quadrate bekommst du aus der Platte mit 60 cm und 48 cm?", "§20", "5 nebeneinander und 4 übereinander: 5 · 4 = 20", ["Wie viele passen in die Länge, wie viele in die Breite?"]],
        ["Ein Quader ist 24 cm lang, 16 cm breit und 8 cm hoch. Er soll ohne Rest in möglichst große Würfel zerlegt werden. Wie lang ist eine Kante?", "§8|cm", "24, 16 und 8 sind alle durch 8 teilbar.", ["Die Kante muss Länge, Breite und Höhe teilen."]],
        ["Ein Signal blinkt alle 8 Sekunden, ein anderes alle 12 Sekunden. Gerade haben beide gleichzeitig geblinkt. Nach wie vielen Sekunden passiert das wieder?", "§24|s", "8, 16, 24 und 12, 24: nach 24 Sekunden", ["Welche Zahl steht in der Achterreihe und in der Zwölferreihe?"]],
        ["Die 7a hat mehr als 20 und weniger als 30 Kinder. Bei Vierergruppen und bei Sechsergruppen bleibt niemand übrig. Wie viele Kinder sind es?", "§24", "Durch 4 und durch 6 teilbar sind 12, 24, 36. Dazwischen liegt nur die 24.", ["Die Zahl muss durch 4 und durch 6 teilbar sein."]],
      ],
    },
  ],
});

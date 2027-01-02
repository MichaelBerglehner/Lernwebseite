/* Jahrgangsstufentest Mathematik 6, Kachel 4: Teiler und Primzahlen

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Teiler und Primzahlen",
  bild: "bilder/mathe/nat-38.svg",
  info: "Endziffern, Quersumme, Primzahlen",
  material: "Papier und Stift. Kein Taschenrechner!",
  start: "Mit zwei Regeln kommst du weit: Die Endziffer verrät dir 2, 5 und 10, die Quersumme verrät dir 3 und 9.",
  videos: [
    ["Teiler und Vielfache", "jMuNVieirnY", "4:27"],
    ["Teilbar durch 2, 5, 10, 4, 25, 100", "G3QC0J_EDB4", "5:13"],
    ["Teilbar durch 3, 6 und 9", "SYXQCUZH97s", "3:57"],
    ["Primzahlen", "X6sT2SpCDYI", "6:25"],
    ["ggT und kgV", "XoeYU_wdyCQ", "5:09"],
  ],

  wissen: {
    text: [
      "<b>Durch 2:</b> Die letzte Ziffer ist 0, 2, 4, 6 oder 8. <b>Durch 5:</b> 0 oder 5. <b>Durch 10:</b> 0",
      "<b>Durch 4:</b> Die letzten beiden Ziffern bilden eine Zahl, die durch 4 teilbar ist. <b>Durch 25:</b> Am Ende steht 00, 25, 50 oder 75.",
      "<b>Durch 3:</b> Die Quersumme ist durch 3 teilbar. <b>Durch 9:</b> Die Quersumme ist durch 9 teilbar.",
      "<b>Primzahlen</b> haben genau zwei Teiler: die 1 und sich selbst. 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, … Die 1 gehört nicht dazu.",
      "<b>ggT:</b> größter gemeinsamer Teiler, ggT(18; 24) = 6",
      "<b>kgV:</b> kleinstes gemeinsames Vielfaches, kgV(6; 8) = 24",
    ],
  },

  reihen: [
    // ---------- 1: Teiler und Vielfache (leicht) ----------
    {
      titel: "Teiler und Vielfache", min: 6,
      info: "Teiler findest du am schnellsten in Paaren: 36 = 1 · 36 = 2 · 18 = 3 · 12 = …",
      aufgaben: [
        ["Welcher Teiler von 36 fehlt?<span class=\"j-rechnung\">1, 2, 3, 4, 6, 9, 12, ☐, 36</span>", "§18", "2 · 18 = 36, also fehlt die 18", ["Welcher Partner gehört zur 2?"]],
        ["Wie viele Teiler hat 24?", "§8", "1, 2, 3, 4, 6, 8, 12 und 24, das sind 8", ["Schreib Paare auf: 1 und 24, 2 und 12, …"]],
        ["Ist 7 ein Teiler von 91?", ["*ja", "nein"], "13 · 7 = 91", ["10 · 7 = 70. Wie viel fehlt noch bis 91?"]],
        ["Welches ist das kleinste Vielfache von 15, das größer als 100 ist?", "§105", "15 · 6 = 90 und 15 · 7 = 105", ["Zähle in Fünfzehnerschritten weiter: 60, 75, 90, …"]],
        ["Welche Zahl ist kein Teiler von 60?", ["4", "*8", "12", "15"], "60 : 8 = 7 Rest 4", ["Teile 60 durch jede der vier Zahlen."]],
      ],
    },

    // ---------- 2: Auf die Endziffer schauen (leicht) ----------
    {
      titel: "Auf die Endziffer schauen", min: 7,
      schritte: [
        {
          art: "ordnen", titel: "Durch 2, durch 5 oder durch beides?",
          info: "Du musst nur auf die letzte Ziffer schauen.",
          gruppen: ["nur durch 2", "nur durch 5", "durch 2 und 5"],
          dinge: [
            ["3 748", 0],
            ["9 015", 1],
            ["6 120", 2],
            ["4 586", 0],
            ["77 775", 1],
          ],
          hilfe: [
            "Durch 2: 0, 2, 4, 6, 8. Durch 5: 0, 5.",
          ],
        },
        {
          info: "Für 4 und für 25 schaust du auf die letzten beiden Ziffern.",
          aufgaben: [
            ["Welche Zahl ist durch 4 teilbar?", ["7314", "7318", "7342", "*7316"], "16 ist durch 4 teilbar, 14, 18 und 42 nicht.", ["Prüfe nur die letzten beiden Ziffern."]],
            ["Welche Zahl ist durch 25 teilbar?", ["8455", "8420", "*8450", "8405"], "Am Ende steht 50.", ["Am Ende muss 00, 25, 50 oder 75 stehen."]],
            ["Eine Zahl endet mit 00. Wodurch ist sie sicher teilbar?", ["*durch 100", "durch 3", "durch 9", "durch 1000"], "Zwei Nullen am Ende heißt: durch 100 teilbar.", ["Denk an 100, 200, 300, …"]],
          ],
        },
      ],
    },

    // ---------- 3: Quersumme (leicht) ----------
    {
      titel: "Quersumme", min: 7,
      info: "Zähle alle Ziffern zusammen.",
      aufgaben: [
        ["Wie groß ist die Quersumme?<span class=\"j-rechnung\">5274</span>", "§18", "5 + 2 + 7 + 4 = 18", ["Zähle alle vier Ziffern zusammen."]],
        ["Ist 5274 durch 9 teilbar?", ["*ja", "nein"], "Die Quersumme 18 ist durch 9 teilbar.", ["Die Quersumme ist 18."]],
        ["Welche Zahl ist durch 3 teilbar, aber nicht durch 9?", ["*4215", "4212", "4216", "4211"], "Quersummen: 4215 hat 12, 4212 hat 9, 4216 hat 13 und 4211 hat 8. Nur 12 ist durch 3, aber nicht durch 9 teilbar.", ["Rechne alle vier Quersummen aus."]],
        ["Eine Zahl ist durch 9 teilbar. Was weißt du dann sicher?", ["Sie ist auch durch 6 teilbar.", "*Sie ist auch durch 3 teilbar.", "Ihre letzte Ziffer ist eine 9."], "9 = 3 · 3, also steckt die 3 immer mit drin. 27 ist ungerade, also nicht durch 6 teilbar.", ["Probiere es mit 27 aus."]],
        ["Wann ist eine Zahl durch 6 teilbar?", ["Wenn ihre letzte Ziffer eine 6 ist.", "Wenn ihre Quersumme 6 ist.", "*Wenn sie gerade und durch 3 teilbar ist."], "6 = 2 · 3. Die 26 endet mit 6, und die 15 hat die Quersumme 6. Beide sind aber nicht durch 6 teilbar.", ["6 = 2 · 3"]],
      ],
    },

    // ---------- 4: Ziffer gesucht (mittel) ----------
    {
      titel: "Ziffer gesucht", min: 8,
      info: "Rechne zuerst die Quersumme der Ziffern aus, die du schon kennst.",
      aufgaben: [
        ["Welche Ziffer fehlt, damit die Zahl durch 9 teilbar ist?<span class=\"j-rechnung\">47☐</span>", "§7", "4 + 7 = 11. Bis 18 fehlen noch 7", ["Die Quersumme muss 9 oder 18 sein."]],
        ["Welche Ziffer fehlt, damit die Zahl durch 2 und durch 3 teilbar ist?<span class=\"j-rechnung\">53☐</span>", "§4", "5 + 3 = 8. Für die 3 passen 1, 4 und 7. Gerade ist davon nur die 4", ["Für die 3: Welche Ziffern passen zur Quersumme?", "Für die 2: Welche davon ist gerade?"]],
        ["Welche vier Ziffern passen, damit die Zahl durch 3 teilbar ist?<span class=\"j-rechnung\">1☐26</span>", "§0;3;6;9", "1 + 2 + 6 = 9. Dazu passen 0, 3, 6 und 9", ["Ohne das Kästchen ist die Quersumme 9."]],
        ["Die letzten beiden Ziffern fehlen. Die Zahl soll durch 3 und durch 25 teilbar sein. Wie heißt sie?<span class=\"j-rechnung\">61☐☐</span>", "§6150", "Am Ende steht 00, 25, 50 oder 75. Die Quersummen sind 7, 14, 12 und 19. Nur 12 passt: 6150", ["Welche Endungen gibt es bei der 25?", "Rechne für jede Endung die Quersumme aus."]],
        ["Welche ist die kleinste Ziffer, die passt, damit die Zahl durch 4 teilbar ist?<span class=\"j-rechnung\">93☐6</span>", "§1", "16 ist durch 4 teilbar, 06 nicht. Also 1", ["Prüfe 06, 16, 26, …"]],
      ],
    },

    // ---------- 5: Primzahlen (mittel) ----------
    {
      titel: "Primzahlen", min: 8,
      schritte: [
        {
          art: "ordnen", titel: "Primzahl oder nicht?",
          info: "Such nach einem Teiler, der nicht 1 und nicht die Zahl selbst ist.",
          gruppen: ["Primzahl", "keine Primzahl"],
          dinge: [
            ["17", 0],
            ["21", 1],
            ["29", 0],
            ["39", 1],
            ["51", 1],
            ["2", 0],
          ],
          hilfe: [
            "Probiere es mit 2, 3, 5 und 7.",
          ],
        },
        {
          info: "Bei Zahlen bis 120 musst du nur 2, 3, 5 und 7 ausprobieren.",
          aufgaben: [
            ["Wie viele Primzahlen gibt es zwischen 20 und 40?", "§4", "23, 29, 31 und 37, also 4", ["Gerade Zahlen und Zahlen mit einer 5 am Ende fallen gleich weg."]],
            ["Wie heißt die kleinste zweistellige Primzahl?", "§11", "10 ist gerade, 11 hat nur die Teiler 1 und 11", ["10 ist es nicht."]],
            ["Wie heißt die größte zweistellige Primzahl?", "§97", "99 = 9 · 11 und 98 ist gerade. 97 ist durch 2, 3, 5 und 7 nicht teilbar.", ["Prüfe 99, 98, 97, … der Reihe nach."]],
            ["Warum ist die 1 keine Primzahl?", ["*Sie hat nur einen Teiler.", "Sie ist zu klein.", "Sie ist ungerade."], "Eine Primzahl hat genau zwei Teiler. Die 1 hat nur sich selbst.", ["Zähle die Teiler der 1."]],
          ],
        },
      ],
    },

    // ---------- 6: In Primzahlen zerlegen (mittel) ----------
    {
      titel: "In Primzahlen zerlegen", min: 7,
      info: "Jede Zahl lässt sich als Produkt aus Primzahlen schreiben.",
      aufgaben: [
        ["Welche Primzahl fehlt?<span class=\"j-rechnung\">60 = 2 · 2 · 3 · ☐</span>", "§5", "2 · 2 · 3 = 12 und 60 : 12 = 5", ["Rechne 2 · 2 · 3 aus."]],
        ["Welche Primzahl fehlt?<span class=\"j-rechnung\">84 = 2 · 2 · ☐ · 7</span>", "§3", "2 · 2 · 7 = 28 und 84 : 28 = 3", ["84 : 4 = 21. Und 21 : 7?"]],
        ["Welche Zahl ist das?<span class=\"j-rechnung\">2<sup>3</sup> · 3<sup>2</sup></span>", "§72", "8 · 9 = 72", ["2<sup>3</sup> = 8 und 3<sup>2</sup> = 9"]],
        ["Welche Zerlegung in Primzahlen ist richtig?<span class=\"j-rechnung\">90</span>", ["2 · 5 · 9", "9 · 10", "*2 · 3 · 3 · 5", "2 · 3 · 5"], "2 · 3 · 3 · 5 = 90, und alle Faktoren sind Primzahlen. Die 9 und die 10 sind keine.", ["Alle Faktoren müssen Primzahlen sein."]],
        ["Wie heißt der größte Primfaktor von 110?", "§11", "110 = 2 · 5 · 11", ["110 = 11 · 10"]],
      ],
    },

    // ---------- 7: Gemeinsame Teiler und Vielfache (mittel) ----------
    {
      titel: "Gemeinsame Teiler und Vielfache", min: 8,
      info: "ggT: Was teilt beide Zahlen? kgV: Welche Zahl kommt in beiden Reihen vor?",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">ggT(18; 24)</span>", "§6", "Gemeinsame Teiler sind 1, 2, 3 und 6. Der größte ist 6", ["Die Teiler von 18 sind 1, 2, 3, 6, 9 und 18."]],
        ["Berechne:<span class=\"j-rechnung\">kgV(6; 8)</span>", "§24", "Vielfache von 8: 8, 16, 24. Die 24 ist auch in der Sechserreihe", ["Geh die Achterreihe durch: Welche Zahl teilt auch 6?"]],
        ["Berechne:<span class=\"j-rechnung\">ggT(45; 60)</span>", "§15", "45 = 3 · 15 und 60 = 4 · 15, also 15", ["Die Teiler von 45 sind 1, 3, 5, 9, 15 und 45."]],
        ["Berechne:<span class=\"j-rechnung\">kgV(10; 12)</span>", "§60", "Vielfache von 12: 12, 24, 36, 48, 60. Die 60 endet mit 0", ["Geh die Zwölferreihe durch. Welche Zahl endet mit 0?"]],
        ["Was ist der ggT von zwei verschiedenen Primzahlen?", "§1", "Sie haben nur die 1 gemeinsam.", ["Probiere es mit 5 und 7."]],
      ],
    },

    // ---------- 8: Es soll genau aufgehen (schwer) ----------
    {
      titel: "Es soll genau aufgehen", min: 9,
      info: "Überlege zuerst: Brauchst du einen Teiler oder ein Vielfaches?",
      aufgaben: [
        ["Eine Wand ist 216 cm breit. Sie soll mit gleich breiten Brettern verkleidet werden, ohne eines zu zersägen. Welche Breite passt?", ["*18 cm", "14 cm", "16 cm", "20 cm"], "216 : 18 = 12 geht auf. Bei den anderen bleibt ein Rest.", ["Teile 216 durch jede Breite."]],
        ["24 Äpfel und 36 Birnen sollen auf möglichst viele Körbe verteilt werden. In jedem Korb soll das Gleiche liegen. Wie viele Körbe sind das?", "§12", "ggT(24; 36) = 12. In jedem Korb liegen 2 Äpfel und 3 Birnen", ["Die Zahl der Körbe teilt 24 und 36."]],
        ["Bus A fährt alle 12 Minuten, Bus B alle 15 Minuten. Um 8 Uhr fahren beide gleichzeitig ab. Nach wie vielen Minuten passiert das wieder?", "§60|min", "kgV(12; 15) = 60", ["Welche Zahl kommt in der Zwölferreihe und in der Fünfzehnerreihe vor?"]],
        ["Würstchen gibt es in Packungen zu 10 Stück, Semmeln in Packungen zu 8 Stück. Du willst gleich viele von beidem. Wie viele Packungen Semmeln musst du mindestens kaufen?", "§5", "kgV(10; 8) = 40, und 40 : 8 = 5", ["Wie viele Semmeln sind es mindestens?", "Es müssen 40 Semmeln sein."]],
      ],
    },

    // ---------- 9: Begründen (schwer) ----------
    {
      titel: "Begründen", min: 8,
      info: "Im Test sollst du manchmal erklären, warum etwas stimmt.",
      aufgaben: [
        ["Du legst mit den Karten 2, 3 und 4 eine dreistellige Zahl. Warum ist sie immer durch 3 teilbar?", ["*Die Quersumme ist immer 9.", "Eine der Karten ist eine 3.", "Die Zahl ist immer kleiner als 500."], "2 + 3 + 4 = 9, egal in welcher Reihenfolge. 9 ist durch 3 teilbar.", ["Was ändert sich, wenn du die Karten vertauschst?"]],
        ["Warum ist die Summe von zwei ungeraden Zahlen immer gerade?", ["Ungerade Zahlen sind größer als gerade.", "*Die beiden übrigen Einer ergeben zusammen 2.", "Man kann jede Summe halbieren."], "Bei beiden Zahlen bleibt beim Teilen durch 2 ein Rest von 1. Zusammen ist das noch einmal 2.", ["Lege 5 und 7 als Zweierpaare. Was bleibt jeweils übrig?"]],
        ["Tim sagt: „Alle Primzahlen sind ungerade.“ Welche Zahl zeigt, dass das nicht stimmt?", "§2", "Die 2 ist gerade und hat genau zwei Teiler: 1 und 2", ["Welche gerade Zahl hat nur zwei Teiler?"]],
        ["Ist 1 234 567 890 durch 9 teilbar?", ["*Ja, die Quersumme ist 45.", "Nein, sie endet mit 0.", "Nein, sie ist nur durch 10 teilbar."], "1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 + 0 = 45, und 45 = 5 · 9", ["Rechne die Quersumme geschickt aus: 1 + 9, 2 + 8, …"]],
      ],
    },

    // ---------- 10: Steckbriefe (schwer) ----------
    {
      titel: "Steckbriefe", min: 9,
      info: "Alle Hinweise müssen gleichzeitig stimmen.",
      aufgaben: [
        ["Ich bin die kleinste dreistellige Zahl, die durch 2, 3 und 5 teilbar ist.", "§120", "Durch 2 und 5 heißt: Endziffer 0. 100 und 110 haben keine passende Quersumme, 120 schon.", ["Die letzte Ziffer muss 0 sein."]],
        ["Ich liege zwischen 50 und 90. Ich bin gerade und durch 7 teilbar. Teilst du mich durch 5, bleibt der Rest 1.", "§56", "Vielfache von 7: 56, 63, 70, 77, 84. Gerade sind 56, 70 und 84. Nur bei 56 bleibt der Rest 1", ["Schreib die Siebenerreihe von 50 bis 90 auf."]],
        ["Ich bin eine zweistellige Primzahl zwischen 30 und 70. Vertauschst du meine Ziffern, kommt wieder eine Primzahl heraus, und zwar eine größere.", "§37", "Primzahlen dazwischen: 31, 37, 41, 43, 47, 53, 59, 61 und 67. Vertauscht sind nur 13 und 73 wieder Primzahlen. Größer wird die Zahl nur bei 37.", ["Schreib die Primzahlen zwischen 30 und 70 auf und vertausche die Ziffern."]],
        ["Ich bin die größte vierstellige Zahl mit vier verschiedenen Ziffern, die durch 9 teilbar ist.", "§9873", "98 vorne, dann 7: Die Quersumme ist bis jetzt 24. Bis 27 fehlen 3, also 9873", ["Beginne mit 987. Welche Ziffer fehlt dann noch?"]],
      ],
    },
  ],
});

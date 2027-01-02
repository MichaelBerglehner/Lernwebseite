/* Jahrgangsstufentest Mathematik 6, Kachel 2: Große Zahlen

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Große Zahlen",
  bild: "bilder/mathe/nat.svg",
  info: "Stellenwert, Runden, Zahlengerade",
  material: "Papier und Stift. Kein Taschenrechner!",
  start: "Große Zahlen sind leichter, wenn du sie in Dreierpäckchen schreibst: 4 250 000. Beim Runden schaust du nur auf eine einzige Ziffer.",
  videos: [
    ["Das Dezimalsystem", "STR9l1PDrtY", "3:39"],
    ["Zahlen anordnen", "E4-lXPIXbwA", "3:46"],
    ["Runden", "VcIl43Z6ByE", "2:52"],
  ],

  wissen: {
    text: [
      "<b>Stellen:</b> Einer, Zehner, Hunderter, Tausender, Zehntausender, Hunderttausender, Million. Eine Million hat 6 Nullen, eine Milliarde 9.",
      "<b>Runden:</b> Schau auf die Ziffer rechts neben der Stelle, auf die du rundest. Bei 0, 1, 2, 3, 4 abrunden, bei 5, 6, 7, 8, 9 aufrunden.",
      "<b>Beispiel:</b> 73 482 auf Hunderter: Rechts daneben steht die 8, also aufrunden: 73 500",
      "<b>Zahlengerade:</b> Rechne zuerst aus, wie viel ein Abschnitt wert ist. Teile dazu den Unterschied durch die Anzahl der Abschnitte.",
      "<b>Ziffernkarten:</b> Für eine große Zahl kommt die größte Ziffer nach vorne, für eine kleine die kleinste. Nur die 0 darf nicht vorne stehen.",
    ],
  },

  reihen: [
    // ---------- 1: Stellen und Nullen (leicht) ----------
    {
      titel: "Stellen und Nullen", min: 6,
      info: "Schreib die Zahlen in Dreierpäckchen, dann siehst du die Stellen besser.",
      aufgaben: [
        ["Welche Ziffer steht bei den Zehntausendern?<span class=\"j-rechnung\">6 482 915</span>", "§8", "Von rechts: 5 Einer, 1 Zehner, 9 Hunderter, 2 Tausender, 8 Zehntausender. Also die 8", ["Zähle von rechts: Einer, Zehner, Hunderter, Tausender, …"]],
        ["Schreib als Zahl: drei Millionen fünfundvierzigtausendzwölf", "§3045012", "3 | 045 | 012, also 3 045 012", ["Jedes Päckchen hinter den Millionen hat drei Stellen. Fülle mit 0 auf."]],
        ["Wie viele Nullen hat eine Milliarde?", "§9", "1 000 000 000 hat 9 Nullen", ["Eine Milliarde sind tausend Millionen."]],
        ["Berechne:<span class=\"j-rechnung\">4 · 10<sup>4</sup> + 6 · 10<sup>2</sup> + 5</span>", "§40605", "40 000 + 600 + 5 = 40 605", ["10<sup>4</sup> = 10 000 und 10<sup>2</sup> = 100"]],
        ["Wie viele Nullen hat diese Zahl?<span class=\"j-rechnung\">30 · 10<sup>5</sup></span>", "§6", "3 000 000 hat 6 Nullen", ["10<sup>5</sup> hat 5 Nullen. Eine kommt von der 30 dazu."]],
      ],
    },

    // ---------- 2: Runden (leicht) ----------
    {
      titel: "Runden", min: 6,
      info: "Unterstreiche die Stelle, auf die du rundest. Dann schaust du auf die Ziffer rechts davon.",
      aufgaben: [
        ["Runde auf Hunderter:<span class=\"j-rechnung\">4738</span>", "§4700", "Rechts neben den Hundertern steht eine 3, also abrunden: 4700", ["Die Hunderterstelle ist die 7. Was steht rechts davon?"]],
        ["Runde auf Tausender:<span class=\"j-rechnung\">25 961</span>", "§26000", "Rechts neben den Tausendern steht eine 9, also aufrunden: 26 000", ["Die Tausenderstelle ist die 5."]],
        ["Runde auf Tausender:<span class=\"j-rechnung\">649 500</span>", "§650000", "Rechts daneben steht eine 5, also aufrunden: 650 000", ["Bei 5 wird schon aufgerundet."]],
        ["Runde auf Zehner:<span class=\"j-rechnung\">8995</span>", "§9000", "Rechts steht eine 5, also aufrunden. Aus 899 Zehnern werden 900 Zehner: 9000", ["Aus der 9 bei den Zehnern wird eine 10. Was passiert mit den Hundertern?"]],
        ["Auf welche Stelle wurde gerundet?<span class=\"j-rechnung\">73 482 ≈ 73 500</span>", ["Zehner", "*Hunderter", "Tausender", "Zehntausender"], "Alles hinter den Hundertern ist 0 geworden.", ["Welche Ziffer hat sich zuletzt verändert? Was steht dahinter?"]],
      ],
    },

    // ---------- 3: Zahlengerade ablesen (leicht) ----------
    {
      titel: "Zahlengerade ablesen", min: 7,
      info: "Zähle immer die Abschnitte, nicht die Striche.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-2a.svg\" alt=\"Zahlengerade von 0 bis 1 000 000 mit zehn gleichen Abschnitten. Der Pfeil A zeigt auf den siebten Strich nach der 0.\">Wie viel ist ein Abschnitt wert?", "§100000", "1 000 000 : 10 = 100 000", ["Wie viele Abschnitte sind es von 0 bis 1 000 000?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-2a.svg\" alt=\"Zahlengerade von 0 bis 1 000 000 mit zehn gleichen Abschnitten. Der Pfeil A zeigt auf den siebten Strich nach der 0.\">Welche Zahl gehört zu A?", "§700000", "7 · 100 000 = 700 000", ["Zähle von der 0 aus, wie viele Abschnitte es bis A sind."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-2b.svg\" alt=\"Zahlengerade von 20 000 bis 24 000 mit acht gleichen Abschnitten. Der Pfeil B zeigt auf den fünften Strich nach 20 000.\">Welche Zahl gehört zu B?", "§22500", "Ein Abschnitt ist 4000 : 8 = 500 wert. 20 000 + 5 · 500 = 22 500", ["Von 20 000 bis 24 000 sind es 8 Abschnitte.", "Ein Abschnitt ist 500 wert."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-2c.svg\" alt=\"Zahlengerade mit vierzehn gleichen Abschnitten. Beschriftet sind nur 0 und 3 000 000 beim sechsten Strich. Der Pfeil C zeigt auf den elften Strich.\">Welche Zahl gehört zu C?", "§5500000", "Bis 3 000 000 sind es 6 Abschnitte, jeder ist 500 000 wert. 11 · 500 000 = 5 500 000", ["Wie viele Abschnitte sind es von 0 bis 3 000 000?", "Ein Abschnitt ist eine halbe Million wert."]],
      ],
    },

    // ---------- 4: Ziffernkarten (mittel) ----------
    {
      titel: "Ziffernkarten", min: 7,
      info: "Du hast die Karten 1, 4, 7 und 9. Jede Karte darfst du nur einmal nehmen.",
      aufgaben: [
        ["Lege die größte vierstellige Zahl.", "§9741", "Die größte Ziffer kommt nach vorne: 9741", ["Ordne die Ziffern von groß nach klein."]],
        ["Lege die größte gerade Zahl mit vier Stellen.", "§9714", "Gerade ist die Zahl nur, wenn die 4 hinten steht: 9714", ["Welche Ziffer muss ganz hinten stehen?"]],
        ["Lege die kleinste vierstellige Zahl, die mit 9 beginnt.", "§9147", "Hinter der 9 ordnest du von klein nach groß: 9147", ["Die 9 steht schon fest. Ordne den Rest."]],
        ["Lege die Zahl, die am nächsten an 5000 liegt.", "§4971", "Mit 4 vorne: 4971 ist nur 29 weg. Mit 7 vorne geht es erst bei 7149 los.", ["Vergleiche die größte Zahl mit 4 vorne und die kleinste Zahl mit 7 vorne."]],
        ["Lege zwei zweistellige Zahlen, die möglichst weit auseinanderliegen. Wie groß ist der Unterschied?", "§83", "97 − 14 = 83", ["Die eine Zahl soll möglichst groß sein, die andere möglichst klein."]],
      ],
    },

    // ---------- 5: Runden rückwärts (mittel) ----------
    {
      titel: "Runden rückwärts", min: 8,
      info: "Hier kennst du die gerundete Zahl und suchst die Zahl davor.",
      aufgaben: [
        ["Welche ist die kleinste Zahl, die auf Hunderter gerundet 3400 ergibt?", "§3350", "Ab 3350 wird auf 3400 aufgerundet.", ["Ab welcher Zahl rundest du auf?"]],
        ["Welche ist die größte natürliche Zahl, die auf Hunderter gerundet 3400 ergibt?", "§3449", "3449 wird noch abgerundet, 3450 schon aufgerundet.", ["Bei welcher Ziffer hört das Abrunden auf?"]],
        ["Auf Tausender gerundet waren 12 000 Fans im Stadion. Wie viele waren es höchstens?", "§12499", "Bis 12 499 wird abgerundet.", ["12 500 wird schon auf 13 000 gerundet."]],
        ["Wie viele natürliche Zahlen ergeben auf Zehner gerundet 60?", "§10", "Es sind 55, 56, 57, 58, 59, 60, 61, 62, 63 und 64, also 10", ["Die kleinste ist 55. Welche ist die größte?"]],
        ["Wie viele verschiedene Ziffern passen in das Kästchen?<span class=\"j-rechnung\">47 ☐28 ≈ 47 000</span>", "§5", "Abgerundet wird bei 0, 1, 2, 3 und 4, das sind 5 Ziffern", ["Auf Tausender gerundet schaust du auf die Hunderter."]],
      ],
    },

    // ---------- 6: Vergleichen und ordnen (mittel) ----------
    {
      titel: "Vergleichen und ordnen", min: 7,
      schritte: [
        {
          art: "paare", titel: "Was ist gleich groß?",
          info: "Wähle zu jeder Zahl das passende Wort aus.",
          paare: [
            ["3 · 10<sup>6</sup>", "3 Millionen"],
            ["3 · 10<sup>5</sup>", "300 Tausend"],
            ["3 · 10<sup>9</sup>", "3 Milliarden"],
            ["3 · 10<sup>4</sup>", "30 Tausend"],
          ],
          hilfe: [
            "10<sup>6</sup> ist eine Million.",
          ],
        },
        {
          info: "Achte auf die Anzahl der Stellen.",
          aufgaben: [
            ["Welche Zahl ist am größten?", ["*1 001 000", "999 999", "10^6", "9 · 10^5"], "10<sup>6</sup> = 1 000 000 und 9 · 10<sup>5</sup> = 900 000. Nur 1 001 000 ist größer als eine Million.", ["Schreib alle ohne Potenz auf."]],
            ["Wie heißt der Vorgänger von 2 000 000?", "§1999999", "2 000 000 − 1 = 1 999 999", ["Der Vorgänger ist um 1 kleiner."]],
            ["Welche Zahl liegt genau in der Mitte zwischen 4000 und 10 000?", "§7000", "Der Unterschied ist 6000, die Hälfte davon 3000. 4000 + 3000 = 7000", ["Wie groß ist der Unterschied? Nimm die Hälfte davon."]],
            ["Welche Zahl liegt genau in der Mitte zwischen 18 500 und 19 300?", "§18900", "Der Unterschied ist 800, die Hälfte davon 400. 18 500 + 400 = 18 900", ["Der Unterschied ist 800."]],
          ],
        },
      ],
    },

    // ---------- 7: Zahlen mit Muster (mittel) ----------
    {
      titel: "Zahlen mit Muster", min: 8,
      info: "Die Quersumme ist die Summe aller Ziffern.",
      aufgaben: [
        ["Spiegelzahlen liest man vorwärts und rückwärts gleich, zum Beispiel 343. Wie heißt die kleinste fünfstellige Spiegelzahl?", "§10001", "Vorne steht eine 1, also auch hinten. Dazwischen nur Nullen: 10 001", ["Fünfstellig heißt: Vorne darf keine 0 stehen."]],
        ["Wie heißt die kleinste vierstellige Zahl, in der alle Ziffern verschieden sind?", "§1023", "Vorne die 1, dann die kleinsten Ziffern, die noch frei sind: 1023", ["Vorne darf keine 0 stehen, an der zweiten Stelle schon."]],
        ["Wie heißt die größte vierstellige Zahl mit der Quersumme 10?", "§9100", "Vorne die 9, dann bleibt noch 1 übrig: 9100", ["Die größte Ziffer kommt nach vorne. Was fehlt dann noch bis 10?"]],
        ["Wie heißt die kleinste Zahl mit der Quersumme 20?", "§299", "9 + 9 = 18, es fehlen noch 2. Die 2 kommt nach vorne: 299", ["Mit möglichst wenigen Ziffern wird die Zahl am kleinsten.", "Zwei Ziffern reichen nicht, denn 9 + 9 = 18."]],
        ["Spiegelzahlen mit vier Stellen sehen aus wie 2772. Wie heißt die größte, die kleiner als 5000 ist?", "§4994", "Vorne und hinten eine 4, in der Mitte zwei Neuner: 4994", ["Vorne steht eine 4. Was steht dann hinten?"]],
      ],
    },

    // ---------- 8: Zahlengerade zeichnen (schwer) ----------
    {
      titel: "Zahlengerade zeichnen", min: 8,
      info: "Stell dir eine Zahlengerade im Heft vor. Ein Kästchen ist ein Abschnitt.",
      aufgaben: [
        ["Die Zahlen 0 und 120 000 sind 12 Kästchen auseinander. Wie viele Kästchen rechts von der 0 liegt 70 000?", "§7", "Ein Kästchen ist 120 000 : 12 = 10 000 wert. 70 000 sind 7 Kästchen", ["Wie viel ist ein Kästchen wert?"]],
        ["Die Zahlen 250 000 und 270 000 sind 10 Kästchen auseinander. Wie viele Kästchen rechts von 270 000 liegt 300 000?", "§15", "Ein Kästchen ist 20 000 : 10 = 2000 wert. Es fehlen 30 000, das sind 15 Kästchen", ["Ein Kästchen ist 2000 wert.", "Wie viel fehlt von 270 000 bis 300 000?"]],
        ["Die Zahlen 600 und 1000 sind 8 Kästchen auseinander. Wie viele Kästchen links von 600 liegt die 0?", "§12", "Ein Kästchen ist 400 : 8 = 50 wert. Bis zur 0 sind es 600 : 50 = 12", ["Ein Kästchen ist 50 wert."]],
        ["Du sollst die Zahlen 15, 45 und 120 auf eine Zahlengerade zeichnen, die in dein Heft passt. Dein Heft ist etwa 30 Kästchen breit. Welche Einteilung passt am besten?", ["Ein Kästchen ist 1 wert.", "Ein Kästchen ist 100 wert.", "*Ein Kästchen ist 5 wert."], "Mit 5 pro Kästchen brauchst du 120 : 5 = 24 Kästchen. Mit 1 wären es 120, mit 100 kannst du 15 und 45 nicht genau einzeichnen.", ["Wie viele Kästchen brauchst du jeweils bis 120?"]],
      ],
    },

    // ---------- 9: Karten aneinanderlegen (schwer) ----------
    {
      titel: "Karten aneinanderlegen", min: 9,
      info: "Du hast die vier Zahlenkarten 5, 53, 35 und 350. Alle vier werden nebeneinandergelegt und ergeben zusammen eine große Zahl.",
      aufgaben: [
        ["Wie viele Stellen hat die Zahl?", "§8", "1 + 2 + 2 + 3 = 8", ["Zähle die Ziffern auf allen Karten."]],
        ["Lege die größte Zahl.", "§55335350", "Vorne 5, dann 53: 5 53 35 350, zusammen 55 335 350", ["Vergleiche 5 | 53 und 53 | 5: Was ist größer?", "Vergleiche am Ende 35 | 350 und 350 | 35."]],
        ["Lege die kleinste Zahl.", "§35035535", "350 | 35 ist kleiner als 35 | 350, und 53 | 5 ist kleiner als 5 | 53. Zusammen 35 035 535", ["Die Karten mit einer 3 vorne kommen zuerst.", "Vergleiche 350 | 35 und 35 | 350."]],
        ["Die Karte 350 wird zur 530. Welche Karte kommt jetzt bei der größten Zahl ganz nach vorne?", ["53", "530", "*5", "35"], "5 | 53 … ist größer als 53 | 5 … und 530 | 5 …, weil an der zweiten Stelle schon wieder eine 5 kommt.", ["Leg alle Möglichkeiten in Gedanken hin. Was steht jeweils an der zweiten Stelle?"]],
      ],
    },

    // ---------- 10: Knobeln mit Ziffern (schwer) ----------
    {
      titel: "Knobeln mit Ziffern", min: 9,
      info: "Hier hilft Ausprobieren mit System.",
      aufgaben: [
        ["Eine dreistellige Zahl hat in der Mitte eine 0. Vorne steht das Doppelte der letzten Ziffer. Die Quersumme ist 9. Wie heißt sie?", "§603", "6 + 0 + 3 = 9, und 6 ist das Doppelte von 3: 603", ["Die erste und die letzte Ziffer ergeben zusammen 9."]],
        ["Streich in dieser Zahl drei Ziffern. Der Rest bleibt in der gleichen Reihenfolge und soll möglichst groß sein.<span class=\"j-rechnung\">7 354 812</span>", "§7812", "Behalte die 7 vorne. Dahinter soll möglichst bald die 8 kommen: Streich 3, 5 und 4. Es bleibt 7812", ["Vier Ziffern bleiben stehen. Die erste soll möglichst groß sein.", "Könnte die 8 vorne stehen? Dann bleiben nur noch 3 Ziffern."]],
        ["Wie viele dreistellige Zahlen gibt es?", "§900", "Von 100 bis 999 sind es 999 − 99 = 900", ["Es gibt 999 Zahlen bis 999. Wie viele davon haben nur eine oder zwei Stellen?"]],
        ["Du schreibst alle Zahlen von 1 bis 100 auf. Wie oft schreibst du die Ziffer 7?", "§20", "Zehnmal als Einer (7, 17, …, 97) und zehnmal als Zehner (70 bis 79): 20", ["Zähle zuerst die Siebener hinten, dann die vorne.", "Bei 77 schreibst du zwei Siebener."]],
      ],
    },
  ],
});

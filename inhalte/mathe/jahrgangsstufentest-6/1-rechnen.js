/* Jahrgangsstufentest Mathematik 6, Kachel 1: Rechnen

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Rechnen",
  bild: "bilder/mathe/nat-22.svg",
  info: "Punkt vor Strich, schriftlich, Potenzen",
  material: "Papier und Stift. Kein Taschenrechner!",
  start: "Mit solchen Aufgaben beginnt jeder Test. Schreib jeden Schritt in eine eigene Zeile, dann passieren weniger Fehler.",
  videos: [
    ["Schriftlich malnehmen und teilen", "OQxBFHszoEc", "4:36"],
    ["Vorteilhaft rechnen", "ekolwMIaPKc", "5:26"],
    ["Potenzen", "IOfJkFpog60", "5:41"],
    ["PoKlaPS: Was kommt zuerst?", "aquQrLwqvIA", "4:15"],
    ["Fachbegriffe", "8rj08MoHXhU", "4:38"],
  ],

  wissen: {
    text: [
      "<b>PoKlaPS</b> sagt dir die Reihenfolge: Potenz, Klammer, Punkt (mal und geteilt), Strich (plus und minus). Sonst von links nach rechts.",
      "<b>Potenz:</b> 2<sup>5</sup> = 2 · 2 · 2 · 2 · 2 = 32. Die 2 ist die Basis, die 5 der Exponent.",
      "<b>Geschickt rechnen:</b> Bei plus und bei mal darfst du vertauschen. Gute Paare sind 2 · 5, 4 · 25 und 8 · 125.",
      "<b>Ausklammern:</b> 7 · 36 + 7 · 64 = 7 · (36 + 64) = 7 · 100",
      "<b>Schriftlich teilen:</b> Passt die Zahl nicht hinein, schreibst du eine 0 ins Ergebnis.",
      "<b>Fachwörter:</b> Summe (+), Differenz (−), Produkt (·), Quotient (:)",
    ],
  },

  reihen: [
    // ---------- 1: Was kommt zuerst? (leicht) ----------
    {
      titel: "Was kommt zuerst?", min: 6,
      info: "Punkt vor Strich, aber Klammern gehen vor. Schreib dir die Zwischenergebnisse auf.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">6 + 4 · 9</span>", "§42", "Zuerst 4 · 9 = 36, dann 6 + 36 = 42", ["Rechne zuerst 4 · 9."]],
        ["Berechne:<span class=\"j-rechnung\">50 − 20 : 5</span>", "§46", "Zuerst 20 : 5 = 4, dann 50 − 4 = 46", ["Geteilt ist eine Punktrechnung, sie kommt zuerst."]],
        ["Berechne:<span class=\"j-rechnung\">7 · 8 − 6 · 5</span>", "§26", "56 − 30 = 26", ["Rechne beide Malaufgaben aus. Erst dann ziehst du ab."]],
        ["Berechne:<span class=\"j-rechnung\">(30 − 12) : 6</span>", "§3", "Zuerst die Klammer: 18 : 6 = 3", ["30 − 12 = 18"]],
        ["Was rechnest du hier zuerst aus?<span class=\"j-rechnung\">80 − 3 · (4 + 6)</span>", ["80 − 3", "3 · 4", "*4 + 6"], "Die Klammer kommt zuerst: 4 + 6 = 10. Danach 3 · 10 = 30 und zuletzt 80 − 30 = 50.", ["Steht irgendwo eine Klammer?"]],
        ["Berechne:<span class=\"j-rechnung\">100 − (25 + 15) · 2</span>", "§20", "Klammer: 40. Mal 2: 80. Dann 100 − 80 = 20", ["Erst die Klammer, dann mal, dann minus."]],
      ],
    },

    // ---------- 2: Schriftlich malnehmen (leicht) ----------
    {
      titel: "Schriftlich malnehmen", min: 7,
      info: "Schreib genau untereinander, für jede Ziffer ein Kästchen.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">413 · 6</span>", "§2478", "400 · 6 = 2400, 13 · 6 = 78, zusammen 2478", ["3 · 6 = 18: Schreib 8, merk dir 1."]],
        ["Berechne:<span class=\"j-rechnung\">37 · 24</span>", "§888", "37 · 20 = 740 und 37 · 4 = 148, zusammen 888", ["Nimm zuerst mal 20, dann mal 4."]],
        ["Berechne:<span class=\"j-rechnung\">205 · 31</span>", "§6355", "205 · 30 = 6150 und 205 · 1 = 205, zusammen 6355", ["Achte auf die 0 in der Mitte."]],
        ["Welches Ergebnis passt zu dieser Aufgabe?<span class=\"j-rechnung\">398 · 21</span>", ["838", "*8358", "83 580"], "Überschlag: 400 · 20 = 8000. Nur 8358 liegt in der Nähe.", ["Runde beide Zahlen und rechne im Kopf."]],
        ["Berechne:<span class=\"j-rechnung\">708 · 45</span>", "§31860", "708 · 40 = 28 320 und 708 · 5 = 3540, zusammen 31 860", ["Nimm zuerst mal 40, dann mal 5."]],
      ],
    },

    // ---------- 3: Schriftlich teilen (leicht) ----------
    {
      titel: "Schriftlich teilen", min: 7,
      info: "Nach jedem Schritt holst du die nächste Ziffer herunter.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">936 : 4</span>", "§234", "9 : 4 = 2 Rest 1, 13 : 4 = 3 Rest 1, 16 : 4 = 4, also 234", ["Wie oft passt die 4 in die 9? Was bleibt übrig?"]],
        ["Berechne:<span class=\"j-rechnung\">2135 : 7</span>", "§305", "21 : 7 = 3, 3 : 7 = 0, 35 : 7 = 5, also 305", ["Die 7 passt nicht in die 3. Dann kommt eine 0 ins Ergebnis."]],
        ["Berechne:<span class=\"j-rechnung\">1728 : 12</span>", "§144", "17 : 12 = 1 Rest 5, 52 : 12 = 4 Rest 4, 48 : 12 = 4, also 144", ["Schreib dir die Zwölferreihe auf: 12, 24, 36, 48, 60"]],
        ["Berechne:<span class=\"j-rechnung\">4896 : 24</span>", "§204", "48 : 24 = 2, 9 : 24 = 0, 96 : 24 = 4, also 204", ["Die 24 passt zweimal in die 48.", "Die 24 passt nicht in die 9. Was schreibst du dann ins Ergebnis?"]],
        ["Berechne:<span class=\"j-rechnung\">8400 : 120</span>", "§70", "Streich bei beiden Zahlen eine Null: 840 : 12 = 70", ["Beide Zahlen enden mit einer 0. Die darfst du weglassen."]],
      ],
    },

    // ---------- 4: Geschickt rechnen (mittel) ----------
    {
      titel: "Geschickt rechnen", min: 7,
      info: "Such zuerst zwei Zahlen, die gut zusammenpassen.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">25 · 13 · 4</span>", "§1300", "25 · 4 = 100 und 100 · 13 = 1300", ["Nimm zuerst 25 · 4."]],
        ["Berechne:<span class=\"j-rechnung\">67 + 48 + 33</span>", "§148", "67 + 33 = 100 und 100 + 48 = 148", ["Welche zwei Zahlen ergeben zusammen 100?"]],
        ["Berechne:<span class=\"j-rechnung\">17 · 46 + 17 · 54</span>", "§1700", "17 · (46 + 54) = 17 · 100 = 1700", ["Beide Male kommt die 17 vor. Klammere sie aus."]],
        ["Berechne:<span class=\"j-rechnung\">98 · 7</span>", "§686", "100 · 7 = 700 und 2 · 7 = 14, also 700 − 14 = 686", ["98 ist 100 − 2."]],
        ["Berechne:<span class=\"j-rechnung\">8 · 37 · 125</span>", "§37000", "8 · 125 = 1000 und 1000 · 37 = 37 000", ["8 · 125 ist eine ganz runde Zahl."]],
        ["Mia rechnet so. Was hat sie falsch gemacht?<span class=\"j-rechnung\">120 − 45 + 15 = 120 − 60 = 60</span>", ["Sie hat 45 und 15 falsch addiert.", "Sie hätte mit 120 + 15 nicht anfangen dürfen.", "*Sie hat zuerst 45 + 15 gerechnet."], "Ohne Klammer geht es von links nach rechts: 120 − 45 = 75, dann 75 + 15 = 90.", ["Steht um 45 + 15 eine Klammer?"]],
      ],
    },

    // ---------- 5: Potenzen (mittel) ----------
    {
      titel: "Potenzen", min: 7,
      info: "Der Exponent sagt dir, wie oft die Basis dasteht.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">2<sup>5</sup></span>", "§32", "2 · 2 · 2 · 2 · 2 = 32", ["Schreib fünf Zweier auf und nimm sie nacheinander mal."]],
        ["Berechne:<span class=\"j-rechnung\">15<sup>2</sup></span>", "§225", "15 · 15 = 225", ["15 · 10 = 150 und 15 · 5 = 75"]],
        ["Berechne:<span class=\"j-rechnung\">5<sup>3</sup></span>", "§125", "5 · 5 · 5 = 25 · 5 = 125", ["5 · 5 = 25. Und noch einmal mal 5?"]],
        ["Berechne:<span class=\"j-rechnung\">10<sup>4</sup> + 10<sup>2</sup></span>", "§10100", "10 000 + 100 = 10 100", ["Der Exponent sagt dir, wie viele Nullen hinter der 1 stehen."]],
        ["Berechne:<span class=\"j-rechnung\">3 · 4<sup>2</sup></span>", "§48", "Zuerst die Potenz: 4<sup>2</sup> = 16. Dann 3 · 16 = 48", ["Die Potenz gehört nur zur 4."]],
        ["Welche Zahl ist die größte, deren Quadrat noch kleiner als 150 ist?", "§12", "12 · 12 = 144 passt noch, 13 · 13 = 169 ist zu groß. Also 12", ["Probiere 11 · 11, 12 · 12 und 13 · 13."]],
      ],
    },

    // ---------- 6: PoKlaPS (mittel) ----------
    {
      titel: "PoKlaPS", min: 8,
      info: "Potenz, Klammer, Punkt, Strich. Schreib nach jedem Schritt alles Übrige noch einmal ab.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">12<sup>2</sup> − 4 · 11</span>", "§100", "144 − 44 = 100", ["Rechne 12<sup>2</sup> und 4 · 11 getrennt aus."]],
        ["Berechne:<span class=\"j-rechnung\">2<sup>3</sup> · (9 − 4)</span>", "§40", "8 · 5 = 40", ["2<sup>3</sup> = 8, nicht 6."]],
        ["Berechne:<span class=\"j-rechnung\">(17 − 12)<sup>2</sup> + 6 · 5</span>", "§55", "5<sup>2</sup> = 25 und 6 · 5 = 30, zusammen 55", ["Hier musst du zuerst in der Klammer rechnen. Dann kommt das Quadrat."]],
        ["Berechne:<span class=\"j-rechnung\">90 : (3<sup>2</sup> + 6)</span>", "§6", "In der Klammer: 9 + 6 = 15. Dann 90 : 15 = 6", ["Auch in der Klammer gilt: Potenz zuerst."]],
        ["Berechne:<span class=\"j-rechnung\">4 · [20 − (3 + 9)]</span>", "§32", "Innere Klammer: 12. Dann 20 − 12 = 8 und 4 · 8 = 32", ["Rechne von innen nach außen."]],
      ],
    },

    // ---------- 7: Rückwärts rechnen (mittel) ----------
    {
      titel: "Rückwärts rechnen", min: 8,
      info: "Welche Zahl gehört in das Kästchen?",
      aufgaben: [
        ["<span class=\"j-rechnung\">☐ + 38 = 95</span>", "§57", "95 − 38 = 57", ["Rechne rückwärts: Zieh 38 wieder ab."]],
        ["<span class=\"j-rechnung\">4 · ☐ = 92</span>", "§23", "92 : 4 = 23", ["Das Gegenteil von mal 4 ist geteilt durch 4."]],
        ["<span class=\"j-rechnung\">☐ : 6 = 14</span>", "§84", "14 · 6 = 84", ["Das Gegenteil von geteilt durch 6 ist mal 6."]],
        ["<span class=\"j-rechnung\">5 · (☐ − 8) = 35</span>", "§15", "35 : 5 = 7, also muss in der Klammer 7 herauskommen: 15 − 8 = 7", ["Wie groß muss die ganze Klammer sein?"]],
        ["<span class=\"j-rechnung\">(☐ + 4) · 3 = 60</span>", "§16", "60 : 3 = 20 und 20 − 4 = 16", ["Wie groß muss die ganze Klammer sein?"]],
        ["Ich denke mir eine Zahl. Ich verdopple sie und ziehe 9 ab. Dann habe ich 31. Wie heißt meine Zahl?", "§20", "31 + 9 = 40 und 40 : 2 = 20", ["Mach alles in umgekehrter Reihenfolge rückgängig."]],
      ],
    },

    // ---------- 8: Vom Text zum Term (schwer) ----------
    {
      titel: "Vom Text zum Term", min: 9,
      schritte: [
        {
          art: "paare", titel: "Fachwörter",
          info: "Wähle zu jeder Rechnung das passende Wort aus.",
          paare: [
            ["24 + 6", "Summe"],
            ["24 − 6", "Differenz"],
            ["24 · 6", "Produkt"],
            ["24 : 6", "Quotient"],
          ],
          hilfe: [
            "Produkt gehört zu mal, Quotient zu geteilt.",
          ],
        },
        {
          info: "Schreib zuerst den Term auf, dann rechnest du ihn aus.",
          aufgaben: [
            ["Multipliziere die Summe aus 14 und 6 mit 5. Welches Ergebnis bekommst du?", "§100", "(14 + 6) · 5 = 20 · 5 = 100", ["Die Summe wird zuerst gerechnet, also braucht sie eine Klammer."]],
            ["Subtrahiere vom Produkt aus 9 und 8 die Zahl 12. Welches Ergebnis bekommst du?", "§60", "9 · 8 − 12 = 72 − 12 = 60", ["Vom Produkt wird etwas abgezogen. Was steht also vorne?"]],
            ["Dividiere 96 durch die Differenz aus 20 und 12. Welches Ergebnis bekommst du?", "§12", "96 : (20 − 12) = 96 : 8 = 12", ["Die Differenz braucht eine Klammer."]],
            ["Welcher Term passt zu diesem Text? „Addiere zur Zahl 50 den Quotienten aus 36 und 4.“", ["*50 + 36 : 4", "(50 + 36) : 4", "50 + 36 · 4"], "Quotient heißt geteilt: 36 : 4. Er kommt zur 50 dazu. Eine Klammer ist nicht nötig, weil Punkt vor Strich gilt.", ["Was wird zuerst gerechnet: der Quotient oder die Summe?"]],
            ["Welcher Text passt zu diesem Term?<span class=\"j-rechnung\">(18 + 7) · 4</span>", ["Addiere zu 18 das Produkt aus 7 und 4.", "*Multipliziere die Summe aus 18 und 7 mit 4.", "Addiere die Summe aus 18 und 7 zu 4."], "Die letzte Rechnung ist das Malnehmen, also ist es ein Produkt.", ["Was rechnest du zuletzt?"]],
          ],
        },
      ],
    },

    // ---------- 9: Klammern setzen (schwer) ----------
    {
      titel: "Klammern setzen", min: 9,
      info: "Ohne Klammern stimmt die Rechnung nicht. Probier aus, wo sie hingehören.",
      aufgaben: [
        ["<span class=\"j-rechnung\">3 · 5 + 4 = 27</span>", ["(3 · 5) + 4", "(3 · 5 + 4)", "*3 · (5 + 4)"], "3 · (5 + 4) = 3 · 9 = 27", ["27 ist 3 mal wie viel?"]],
        ["<span class=\"j-rechnung\">60 − 20 + 10 = 30</span>", ["(60 − 20) + 10", "*60 − (20 + 10)", "(60 − 20 + 10)"], "60 − (20 + 10) = 60 − 30 = 30", ["Wie viel musst du von 60 abziehen, damit 30 bleibt?"]],
        ["<span class=\"j-rechnung\">48 : 4 + 2 · 2 = 6</span>", ["(48 : 4 + 2) · 2", "48 : (4 + 2) · 2", "*48 : (4 + 2 · 2)"], "4 + 2 · 2 = 8 und 48 : 8 = 6", ["48 geteilt durch wie viel ergibt 6?"]],
        ["<span class=\"j-rechnung\">2 + 3 · 4 + 1 = 25</span>", ["(2 + 3) · 4 + 1", "*(2 + 3) · (4 + 1)", "2 + 3 · (4 + 1)"], "5 · 5 = 25", ["25 = 5 · 5"]],
        ["Welcher Term hat den größten Wert?", ["12 + 8 · 5 − 2", "12 + 8 · (5 − 2)", "(12 + 8) · (5 − 2)", "*(12 + 8) · 5 − 2"], "Die Werte sind 98, 50, 36 und 60.", ["Rechne alle vier aus."]],
      ],
    },

    // ---------- 10: Folgen und Zahlenrätsel (schwer) ----------
    {
      titel: "Folgen und Zahlenrätsel", min: 9,
      info: "Schreib auf, was du probierst. So findest du die Regel schneller.",
      aufgaben: [
        ["Welche Zahl kommt als Nächstes?<span class=\"j-rechnung\">5, 11, 23, 47, ☐</span>", "§95", "Die Regel ist: mal 2, plus 1. 47 · 2 + 1 = 95", ["Wie kommst du von 5 zu 11 und von 11 zu 23?", "Verdopple die Zahl. Was fehlt dann noch?"]],
        ["Welche Zahl kommt als Nächstes?<span class=\"j-rechnung\">100, 50, 60, 30, 40, ☐</span>", "§20", "Die Regel wechselt ab: geteilt durch 2, plus 10. 40 : 2 = 20", ["Es sind zwei Regeln, die sich abwechseln."]],
        ["Die Summe von drei Zahlen, die direkt aufeinander folgen, ist 72. Wie heißt die kleinste?", "§23", "Die mittlere Zahl ist 72 : 3 = 24. Die kleinste ist 23", ["Die mittlere Zahl ist ein Drittel der Summe."]],
        ["Zwei Zahlen haben die Summe 20 und das Produkt 96. Wie heißen sie?", "§8;12", "8 + 12 = 20 und 8 · 12 = 96", ["Schreib Paare mit der Summe 20 auf: 10 und 10, 9 und 11, …"]],
        ["Wie viele Nullen hat das Ergebnis?<span class=\"j-rechnung\">20 · 50 · 300</span>", "§5", "20 · 50 = 1000 und 1000 · 300 = 300 000, das sind 5 Nullen", ["Vorsicht, 2 · 5 ergibt noch eine Null dazu."]],
      ],
    },
  ],
});

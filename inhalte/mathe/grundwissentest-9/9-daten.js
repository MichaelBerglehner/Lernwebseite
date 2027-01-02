/* Grundwissentest Mathematik 9, Kachel 9: Daten und Häufigkeit

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Daten und Häufigkeit",
  bild: "bilder/mathe/dat8.svg",
  info: "Diagramme, Mittelwert, Zufall",
  material: "Papier, Bleistift und Geodreieck. Kein Taschenrechner!",
  start: "Hier geht es oft um genaues Lesen: Was steht an der Achse, und wo beginnt sie? Dann sind die Punkte schnell geholt.",
  videos: [
    ["Absolute und relative Häufigkeit", "2BW805pJM4g", "3:15"],
    ["Zufallsexperimente", "ks9coYtYLFU", "2:35"],
    ["Diagramme", "gta_tU39_FE", "4:52"],
    ["Kenngrößen", "mg2GHiBqApk", "2:47"],
    ["Diagramme, die täuschen", "E5ObjfLN4R4", "3:17"],
  ],

  wissen: {
    text: [
      "<b>Absolute Häufigkeit:</b> wie oft etwas vorkommt. <b>Relative Häufigkeit:</b> dieser Wert geteilt durch die Gesamtzahl, oft in Prozent",
      "<b>Mittelwert:</b> alle Werte zusammenzählen und durch ihre Anzahl teilen",
      "<b>Median:</b> Ordne die Werte der Größe nach. Der Median steht in der Mitte. Bei einer geraden Anzahl nimmst du den Mittelwert der beiden mittleren.",
      "<b>Spannweite:</b> größter Wert minus kleinster Wert. <b>Modalwert:</b> der Wert, der am häufigsten vorkommt",
      "<b>Kreisdiagramm:</b> 100 % sind 360°, 1 % sind 3,6°, 10 % sind 36°.",
      "<b>Baumdiagramm:</b> Jeder Weg von links nach rechts ist ein Ergebnis.",
    ],
  },

  reihen: [
    // ---------- 1: Häufigkeiten (leicht) ----------
    {
      titel: "Häufigkeiten", min: 6,
      info: "Absolut: wie oft? Relativ: welcher Anteil?",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9a.svg\" alt=\"Säulendiagramm zu Würfelergebnissen. Die 1 kam 4-mal, die 2 6-mal, die 3 5-mal, die 4 3-mal, die 5 7-mal und die 6 5-mal.\">Ein Würfel wurde mehrmals geworfen. Wie viele Würfe waren es insgesamt?", "§30", "4 + 6 + 5 + 3 + 7 + 5 = 30", ["Zähle alle Säulen zusammen."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9a.svg\" alt=\"Säulendiagramm zu Würfelergebnissen. Die 1 kam 4-mal, die 2 6-mal, die 3 5-mal, die 4 3-mal, die 5 7-mal und die 6 5-mal.\">Wie groß ist die absolute Häufigkeit der 5?", "§7", "Die Säule bei 5 ist 7 hoch.", ["Absolut heißt: Wie oft kam die 5?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9a.svg\" alt=\"Säulendiagramm zu Würfelergebnissen. Die 1 kam 4-mal, die 2 6-mal, die 3 5-mal, die 4 3-mal, die 5 7-mal und die 6 5-mal.\">Insgesamt wurde 30-mal gewürfelt. Wie groß ist die relative Häufigkeit der 2 in Prozent?", "§20|%", "<span class=\"br\" role=\"img\" aria-label=\"6 durch 30\"><i>6</i><i>30</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 5\"><i>1</i><i>5</i></span> = 20 %", ["Die 2 kam 6-mal."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9a.svg\" alt=\"Säulendiagramm zu Würfelergebnissen. Die 1 kam 4-mal, die 2 6-mal, die 3 5-mal, die 4 3-mal, die 5 7-mal und die 6 5-mal.\">Wie oft kam eine gerade Zahl?", "§14", "2, 4 und 6: 6 + 3 + 5 = 14", ["Gerade Zahlen auf dem Würfel sind 2, 4 und 6."]],
        ["8 von 25 Kindern haben ein Haustier. Wie groß ist die relative Häufigkeit in Prozent?", "§32|%", "<span class=\"br\" role=\"img\" aria-label=\"8 durch 25\"><i>8</i><i>25</i></span> = <span class=\"br\" role=\"img\" aria-label=\"32 durch 100\"><i>32</i><i>100</i></span> = 32 %", ["Erweitere auf Hundertstel."]],
      ],
    },

    // ---------- 2: Mittelwert und Median (leicht) ----------
    {
      titel: "Mittelwert und Median", min: 6,
      info: "Beim Median ordnest du die Werte zuerst.",
      aufgaben: [
        ["Wie groß ist der Mittelwert von 2, 3, 1, 4 und 5?", "§3", "15 : 5 = 3", ["Zähle zusammen und teile durch 5."]],
        ["Wie groß ist der Median von 7, 3, 12, 5 und 8?", "§7", "Geordnet: 3, 5, 7, 8, 12. In der Mitte steht 7.", ["Ordne zuerst der Größe nach."]],
        ["Wie groß ist die Spannweite von 18, 25, 11 und 30?", "§19", "30 − 11 = 19", ["Größter Wert minus kleinster Wert"]],
        ["Welcher Wert ist der Modalwert von 4, 6, 6, 7, 9 und 6?", "§6", "Die 6 kommt dreimal vor, öfter als alle anderen.", ["Welcher Wert kommt am häufigsten vor?"]],
        ["Wie groß ist der Median von 2, 5, 9 und 30?", "§7", "In der Mitte stehen 5 und 9: (5 + 9) : 2 = 7", ["Bei vier Werten gibt es zwei mittlere."]],
      ],
    },

    // ---------- 3: Diagramm lesen (leicht) ----------
    {
      titel: "Diagramm lesen", min: 6,
      info: "Bei dieser Wahl hatte jedes Kind eine Stimme.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9b.svg\" alt=\"Balkendiagramm zu einer Wahl: Ali 12 Stimmen, Bea 8, Cem 5, Dana 15\">Wie viele Stimmen wurden abgegeben?", "§40", "12 + 8 + 5 + 15 = 40", ["Zähle alle Balken zusammen."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9b.svg\" alt=\"Balkendiagramm zu einer Wahl: Ali 12 Stimmen, Bea 8, Cem 5, Dana 15\">Wie viele Stimmen bekam Ali mehr als Cem?", "§7", "12 − 5 = 7", ["Lies beide Balken ab."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9b.svg\" alt=\"Balkendiagramm zu einer Wahl: Ali 12 Stimmen, Bea 8, Cem 5, Dana 15\">Insgesamt gab es 40 Stimmen. Wie viel Prozent davon bekam Bea?", "§20|%", "<span class=\"br\" role=\"img\" aria-label=\"8 durch 40\"><i>8</i><i>40</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 5\"><i>1</i><i>5</i></span> = 20 %", ["Bea bekam 8 Stimmen."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9b.svg\" alt=\"Balkendiagramm zu einer Wahl: Ali 12 Stimmen, Bea 8, Cem 5, Dana 15\">Hat jemand mehr als die Hälfte aller Stimmen bekommen?", ["ja", "*nein"], "Dana hat 15 von 40. Die Hälfte wären 20.", ["Wie viele Stimmen sind die Hälfte?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9b.svg\" alt=\"Balkendiagramm zu einer Wahl: Ali 12 Stimmen, Bea 8, Cem 5, Dana 15\">Welche Aussage stimmt?", ["*Dana hat dreimal so viele Stimmen wie Cem.", "Ali und Bea haben zusammen mehr als die Hälfte.", "Bea hat halb so viele Stimmen wie Dana."], "15 = 3 · 5. Ali und Bea haben zusammen 20, das ist genau die Hälfte von 40.", ["Rechne jede Aussage nach."]],
      ],
    },

    // ---------- 4: Kreisdiagramm (mittel) ----------
    {
      titel: "Kreisdiagramm", min: 7,
      info: "Der ganze Kreis hat 360° und steht für 100 %.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9c.svg\" alt=\"Kreisdiagramm zum Essen bei einem Schulfest: Pizza 40 Prozent, Nudeln 25 Prozent, Salat 20 Prozent, Burger 15 Prozent\">Wie groß ist der Winkel bei den Nudeln?", "§90|°", "25 % = <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span>, also 360° : 4 = 90°", ["25 % sind ein Viertel vom Kreis."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9c.svg\" alt=\"Kreisdiagramm zum Essen bei einem Schulfest: Pizza 40 Prozent, Nudeln 25 Prozent, Salat 20 Prozent, Burger 15 Prozent\">Wie groß ist der Winkel beim Salat?", "§72|°", "10 % sind 36°, also sind 20 % 72°", ["Rechne zuerst 10 % von 360°."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9c.svg\" alt=\"Kreisdiagramm zum Essen bei einem Schulfest: Pizza 40 Prozent, Nudeln 25 Prozent, Salat 20 Prozent, Burger 15 Prozent\">Es waren 200 Gäste da. Wie viele haben Pizza gegessen?", "§80", "40 % von 200 sind 80", ["10 % sind 20 Gäste."]],
        ["Ein Feld im Kreisdiagramm hat 120°. Welcher Anteil ist das? Schreib ihn als Bruch.", "§1/3", "<span class=\"br\" role=\"img\" aria-label=\"120 durch 360\"><i>120</i><i>360</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span>", ["Kürze <span class=\"br\" role=\"img\" aria-label=\"120 durch 360\"><i>120</i><i>360</i></span>."]],
        ["60 von 400 Jugendlichen kommen zu Fuß zur Schule. Wie groß ist ihr Winkel im Kreisdiagramm?", "§54|°", "<span class=\"br\" role=\"img\" aria-label=\"60 durch 400\"><i>60</i><i>400</i></span> = 15 % und 15 · 3,6° = 54°", ["Rechne zuerst den Anteil in Prozent aus."]],
      ],
    },

    // ---------- 5: Mittelwert rückwärts (mittel) ----------
    {
      titel: "Mittelwert rückwärts", min: 7,
      info: "Mittelwert mal Anzahl ergibt die Summe aller Werte.",
      aufgaben: [
        ["Nele lernt an 5 Tagen durchschnittlich 3 Stunden. Von Montag bis Donnerstag waren es 4, 2, 5 und 1 Stunde. Wie lange lernt sie am Freitag?", "§3|h", "5 · 3 = 15 Stunden insgesamt. 15 − 4 − 2 − 5 − 1 = 3", ["Wie viele Stunden sind es in der ganzen Woche?"]],
        ["Drei Pakete wiegen im Mittel 6 kg. Zwei davon wiegen 5 kg und 4 kg. Wie schwer ist das dritte?", "§9|kg", "3 · 6 = 18 und 18 − 5 − 4 = 9", ["Zusammen wiegen sie 18 kg."]],
        ["Vier Zahlen haben den Mittelwert 10. Es kommt die Zahl 20 dazu. Wie groß ist der Mittelwert jetzt?", "§12", "4 · 10 + 20 = 60 und 60 : 5 = 12", ["Jetzt sind es fünf Zahlen."]],
        ["Die Zahlen x, 8 und 10 haben den Mittelwert 7. Wie groß ist x?", "§3", "3 · 7 = 21 und 21 − 8 − 10 = 3", ["Die Summe ist 21."]],
        ["Jede Zahl einer Liste wird um 2 größer. Was passiert mit dem Mittelwert?", ["Er wird doppelt so groß.", "Er bleibt gleich.", "Das hängt von der Anzahl ab.", "*Er wird um 2 größer."], "Die Summe wächst für jede Zahl um 2. Geteilt durch die Anzahl bleibt genau 2 übrig.", ["Probiere es mit 1, 2 und 6 aus."]],
      ],
    },

    // ---------- 6: Zweimal ziehen (mittel) ----------
    {
      titel: "Zweimal ziehen", min: 8,
      info: "In einem Beutel sind 4 Kugeln. Du ziehst zwei nacheinander, ohne die erste zurückzulegen.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9d.svg\" alt=\"Baumdiagramm zum Ziehen von zwei Kugeln. Nach Grün kommt Weiß oder Rot. Nach Weiß kommt Grün, Weiß oder Rot. Nach Rot kommt Grün oder Weiß.\">Das Baumdiagramm zeigt alle Möglichkeiten. Wie viele weiße Kugeln sind im Beutel?", "§2", "Grün und Rot kommen nach sich selbst nicht mehr vor, es gibt sie nur einmal. Von den 4 Kugeln bleiben 2 weiße.", ["Welche Farbe kann zweimal hintereinander kommen?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9d.svg\" alt=\"Baumdiagramm zum Ziehen von zwei Kugeln. Nach Grün kommt Weiß oder Rot. Nach Weiß kommt Grün, Weiß oder Rot. Nach Rot kommt Grün oder Weiß.\">Warum steht nach Grün nicht noch einmal Grün?", ["*Es gibt nur eine grüne Kugel.", "Grün wurde beim Zeichnen vergessen.", "Nach Grün muss immer Weiß kommen."], "Die grüne Kugel liegt schon draußen, und eine zweite gibt es nicht.", ["Die erste Kugel wird nicht zurückgelegt."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9d.svg\" alt=\"Baumdiagramm zum Ziehen von zwei Kugeln. Nach Grün kommt Weiß oder Rot. Nach Weiß kommt Grün, Weiß oder Rot. Nach Rot kommt Grün oder Weiß.\">Wie viele verschiedene Ergebnisse gibt es?", "§7", "Jeder Weg ist ein Ergebnis: 2 + 3 + 2 = 7", ["Zähle die Enden auf der rechten Seite."]],
        ["Du wirfst eine Münze dreimal hintereinander. Wie viele verschiedene Ergebnisse gibt es?", "§8", "2 · 2 · 2 = 8", ["Bei jedem Wurf verdoppelt sich die Zahl der Wege."]],
        ["Maja hat 4 Hosen und 3 T-Shirts. Wie viele verschiedene Paare aus Hose und T-Shirt kann sie anziehen?", "§12", "4 · 3 = 12", ["Zu jeder Hose passen 3 T-Shirts."]],
      ],
    },

    // ---------- 7: Glücksrad (mittel) ----------
    {
      titel: "Glücksrad", min: 7,
      info: "Alle 8 Felder sind gleich groß.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9g.svg\" alt=\"Glücksrad mit 8 gleich großen Feldern: 4 gelbe, 3 blaue und 1 rotes\">Wie viel Prozent der Felder sind blau?", "§37,5|%", "<span class=\"br\" role=\"img\" aria-label=\"3 durch 8\"><i>3</i><i>8</i></span> = 0,375 = 37,5 %", ["<span class=\"br\" role=\"img\" aria-label=\"1 durch 8\"><i>1</i><i>8</i></span> sind 12,5 %."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9g.svg\" alt=\"Glücksrad mit 8 gleich großen Feldern: 4 gelbe, 3 blaue und 1 rotes\">Du drehst 80-mal. Wie oft erwartest du ungefähr Rot?", "§10", "Ein Achtel von 80 ist 10", ["Nur ein Feld von 8 ist rot."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9g.svg\" alt=\"Glücksrad mit 8 gleich großen Feldern: 4 gelbe, 3 blaue und 1 rotes\">Bei 50 Drehungen kam 26-mal Gelb. Wie groß ist die relative Häufigkeit in Prozent?", "§52|%", "<span class=\"br\" role=\"img\" aria-label=\"26 durch 50\"><i>26</i><i>50</i></span> = <span class=\"br\" role=\"img\" aria-label=\"52 durch 100\"><i>52</i><i>100</i></span> = 52 %", ["Erweitere auf Hundertstel."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9g.svg\" alt=\"Glücksrad mit 8 gleich großen Feldern: 4 gelbe, 3 blaue und 1 rotes\">Lea dreht 10-mal und bekommt 7-mal Gelb. Ist das Rad deshalb falsch gebaut?", ["ja", "*nein"], "Bei nur 10 Drehungen schwankt das Ergebnis stark. Erst bei sehr vielen Drehungen wäre das auffällig.", ["Wirf in Gedanken 4-mal eine Münze. Kommt immer genau 2-mal Kopf?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9g.svg\" alt=\"Glücksrad mit 8 gleich großen Feldern: 4 gelbe, 3 blaue und 1 rotes\">Du drehst viele Tausend Mal. Welchem Wert nähert sich die relative Häufigkeit von Gelb?", "§50|%", "4 von 8 Feldern sind gelb, das sind 50 %.", ["Wie groß ist der Anteil der gelben Felder?"]],
      ],
    },

    // ---------- 8: Diagramme, die täuschen (schwer) ----------
    {
      titel: "Diagramme, die täuschen", min: 8,
      info: "Schau genau, wo die Achse beginnt.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9e.svg\" alt=\"Säulendiagramm zu Besuchern im Kino. Die Achse beginnt bei 90. Mai: 100, Juni: 110, Juli: 120.\">Wie viele Besucher kamen im Juli?", "§120", "Die Säule reicht bis 120.", ["Lies an der Achse links ab."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9e.svg\" alt=\"Säulendiagramm zu Besuchern im Kino. Die Achse beginnt bei 90. Mai: 100, Juni: 110, Juli: 120.\">Die Säule im Juni ist doppelt so hoch wie die im Mai. Kamen auch doppelt so viele Besucher?", ["ja", "*nein"], "Im Mai waren es 100, im Juni 110.", ["Lies beide Zahlen ab."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9e.svg\" alt=\"Säulendiagramm zu Besuchern im Kino. Die Achse beginnt bei 90. Mai: 100, Juni: 110, Juli: 120.\">Warum täuscht das Diagramm?", ["Die Säulen sind zu schmal.", "*Die Achse beginnt nicht bei 0.", "Es fehlen neun Monate."], "Die Achse beginnt bei 90. Kleine Unterschiede sehen dadurch riesig aus.", ["Welche Zahl steht links ganz unten?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9e.svg\" alt=\"Säulendiagramm zu Besuchern im Kino. Die Achse beginnt bei 90. Mai: 100, Juni: 110, Juli: 120.\">Um wie viel Prozent stieg die Zahl der Besucher von Mai auf Juni?", "§10|%", "10 mehr bei 100, also 10 %", ["Wie viele Besucher kamen dazu?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9e.svg\" alt=\"Säulendiagramm zu Besuchern im Kino. Die Achse beginnt bei 90. Mai: 100, Juni: 110, Juli: 120.\">Die Werbung sagt: „Dreimal so viele Besucher im Juli!“ Was stimmt?", ["Es waren 200 % mehr als im Mai.", "*Es waren 20 % mehr als im Mai.", "Es waren 20 % mehr als im Juni."], "Von 100 auf 120 sind es 20 % mehr.", ["Vergleiche 100 und 120."]],
      ],
    },

    // ---------- 9: Stimmt das? (schwer) ----------
    {
      titel: "Stimmt das?", min: 9,
      schritte: [
        {
          art: "ordnen", titel: "Aussagen zu einer Liste",
          info: "Die Liste heißt: 3, 5, 5, 7, 10.",
          gruppen: ["wahr", "falsch"],
          dinge: [
            ["Der Mittelwert ist 6.", 0],
            ["Der Median ist 6.", 1],
            ["Die Spannweite ist 10.", 1],
            ["Der Modalwert ist 5.", 0],
            ["Kommt eine 6 dazu, bleibt der Mittelwert 6.", 0],
            ["Die Hälfte der Werte ist größer als 6.", 1],
          ],
          hilfe: [
            "Die Summe ist 30.",
          ],
        },
        {
          info: "Eine Mannschaft zählt ihre Tore.",
          aufgaben: [
            ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9f.svg\" alt=\"Säulendiagramm zu Toren in vier Handballspielen: 20, 25, 15 und 24 Tore\">Wie viele Tore waren es durchschnittlich in einem Spiel?", "§21", "20 + 25 + 15 + 24 = 84 und 84 : 4 = 21", ["Zähle alle vier Werte zusammen."]],
            ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9f.svg\" alt=\"Säulendiagramm zu Toren in vier Handballspielen: 20, 25, 15 und 24 Tore\">Im 5. Spiel schießt die Mannschaft 31 Tore. Wie groß ist der Durchschnitt jetzt?", "§23", "84 + 31 = 115 und 115 : 5 = 23", ["Die ersten vier Spiele ergeben zusammen 84 Tore."]],
            ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-9f.svg\" alt=\"Säulendiagramm zu Toren in vier Handballspielen: 20, 25, 15 und 24 Tore\">Welche Aussage ist falsch?", ["Im 2. Spiel waren es die meisten Tore.", "Im 3. Spiel waren es 10 Tore weniger als im 2.", "*Im 4. Spiel waren es doppelt so viele wie im 3.", "Im 1. Spiel waren es weniger als im 4."], "15 · 2 = 30, im 4. Spiel waren es aber 24.", ["Prüfe jede Aussage am Diagramm."]],
          ],
        },
      ],
    },

    // ---------- 10: Knobeln mit Daten (schwer) ----------
    {
      titel: "Knobeln mit Daten", min: 9,
      info: "Schreib dir auf, was du schon weißt.",
      aufgaben: [
        ["Von 120 Kindern gehen 45 % in den Fußballverein und ein Drittel in den Turnverein. Kein Kind ist in beiden. Wie viele sind in keinem der beiden?", "§26", "45 % von 120 sind 54, ein Drittel sind 40. 120 − 54 − 40 = 26", ["Rechne beide Anzahlen aus."]],
        ["10 Mädchen sind im Mittel 150 cm groß, 15 Jungen im Mittel 160 cm. Wie groß sind alle 25 Kinder im Mittel?", "§156|cm", "10 · 150 + 15 · 160 = 3900 und 3900 : 25 = 156", ["Die Mitte 155 stimmt nicht, denn es sind mehr Jungen als Mädchen."]],
        ["Drei Zahlen haben den Mittelwert 5 und den Median 4. Die kleinste ist 2. Wie heißt die größte?", "§9", "Summe 15. 15 − 2 − 4 = 9", ["Der Median ist die mittlere der drei Zahlen."]],
        ["Bei 200 Würfen mit einer Heftzwecke war die relative Häufigkeit für „Spitze nach oben“ 0,35. Wie oft lag sie so?", "§70", "0,35 · 200 = 70", ["35 von 100, und das zweimal"]],
        ["Du bildest zweistellige Zahlen aus den Ziffern 1, 2, 3 und 4. Keine Ziffer darf doppelt vorkommen. Wie viele Zahlen gibt es?", "§12", "4 · 3 = 12", ["Für den Zehner hast du 4 Möglichkeiten. Und für den Einer?"]],
      ],
    },
  ],
});

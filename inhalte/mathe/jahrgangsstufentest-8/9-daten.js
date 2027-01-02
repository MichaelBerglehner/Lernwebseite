/* Jahrgangsstufentest Mathematik 8 II/III, Kachel 9: Daten und Diagramme

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Daten und Diagramme",
  bild: "bilder/mathe/dat7.svg",
  info: "Mittelwert, Zentralwert, Diagramme",
  material: "Papier und Stift. Kein Taschenrechner!",
  start: "Durchschnitte und Diagramme kommen meistens auf der letzten Seite. Lass dir dafür im Test noch etwas Zeit.",
  videos: [
    ["Mittelwert, Spannweite, größter Wert", "mg2GHiBqApk", "2:47"],
    ["Zentralwert und Modalwert", "DQYlT5OoYGQ", "3:16"],
    ["Stichproben", "oDCeoVIcsbo", "2:56"],
    ["Rechnen mit Stichproben", "48wLHpFGEww", "3:18"],
    ["Diagramme deuten", "gta_tU39_FE", "4:52"],
  ],

  wissen: {
    text: [
      "<b>Mittelwert</b> (Durchschnitt): alle Werte zusammenzählen, dann durch die Anzahl teilen.",
      "<b>Zentralwert</b> (Median): Ordne die Werte nach der Größe. Er steht genau in der Mitte. Bei einer geraden Anzahl nimmst du den Mittelwert der beiden mittleren.",
      "<b>Modalwert:</b> der Wert, der am häufigsten vorkommt. <b>Spannweite:</b> größter minus kleinster Wert.",
      "<b>Fehlender Wert:</b> Aus dem Mittelwert bekommst du die Summe: Mittelwert mal Anzahl. Davon ziehst du die bekannten Werte ab.",
      "<b>Kreisdiagramm:</b> 100 % sind 360°, also ist 1 % = 3,6° und 10 % = 36°.",
      "<b>Diagramme prüfen:</b> Beginnt die Achse nicht bei 0, sehen kleine Unterschiede riesig aus.",
    ],
  },

  reihen: [
    // ---------- 1: Kennwerte finden (leicht) ----------
    {
      titel: "Kennwerte finden", min: 6,
      info: "So viele Seilsprünge schafft Lena bei fünf Versuchen. Die Zahlen sind schon geordnet.",
      aufgaben: [
        ["Wie groß ist die Spannweite?<span class=\"j-rechnung\">3, 5, 5, 8, 9</span>", "§6", "9 − 3 = 6", ["Größter Wert minus kleinster Wert"]],
        ["Wie heißt der Zentralwert?<span class=\"j-rechnung\">3, 5, 5, 8, 9</span>", "§5", "In der Mitte steht die dritte Zahl: 5", ["Welche Zahl steht genau in der Mitte?"]],
        ["Wie heißt der Modalwert?<span class=\"j-rechnung\">3, 5, 5, 8, 9</span>", "§5", "Die 5 kommt am häufigsten vor, nämlich zweimal.", ["Welche Zahl kommt am häufigsten vor?"]],
        ["Wie groß ist der Mittelwert?<span class=\"j-rechnung\">3, 5, 5, 8, 9</span>", "§6", "3 + 5 + 5 + 8 + 9 = 30 und 30 : 5 = 6", ["Zähle alles zusammen. Es sind fünf Werte."]],
      ],
    },

    // ---------- 2: Mittelwert (leicht) ----------
    {
      titel: "Mittelwert", min: 7,
      info: "Zusammenzählen, dann durch die Anzahl teilen.",
      aufgaben: [
        ["Berechne den Mittelwert:<span class=\"j-rechnung\">4, 8, 6</span>", "§6", "4 + 8 + 6 = 18 und 18 : 3 = 6", ["Die Summe ist 18."]],
        ["Berechne den Mittelwert:<span class=\"j-rechnung\">10, 12, 14, 20</span>", "§14", "10 + 12 + 14 + 20 = 56 und 56 : 4 = 14", ["Die Summe ist 56. Wie viele Werte sind es?"]],
        ["Berechne den Mittelwert:<span class=\"j-rechnung\">2,5; 3,5; 0; 4</span>", "§2,5", "2,5 + 3,5 + 0 + 4 = 10 und 10 : 4 = 2,5", ["Auch die 0 zählt als Wert mit."]],
        ["5 Kinder haben zusammen 60 € dabei. Wie viel sind das im Durchschnitt?", "§12|€", "60 : 5 = 12", ["Stell dir vor, das Geld wird gleichmäßig verteilt."]],
        ["Ein Bus hat am Montag 20 Minuten Verspätung, von Dienstag bis Freitag keine. Wie groß ist die Verspätung im Durchschnitt?", "§4|min", "20 + 0 + 0 + 0 + 0 = 20 und 20 : 5 = 4", ["Es sind fünf Tage."]],
      ],
    },

    // ---------- 3: Zentralwert (leicht) ----------
    {
      titel: "Zentralwert", min: 7,
      info: "Erst ordnen, dann die Mitte suchen!",
      aufgaben: [
        ["Wie heißt der Zentralwert?<span class=\"j-rechnung\">7, 2, 9, 4, 5</span>", "§5", "Geordnet: 2, 4, 5, 7, 9. In der Mitte steht 5", ["Ordne die Zahlen zuerst nach der Größe."]],
        ["Wie heißt der Zentralwert?<span class=\"j-rechnung\">3, 8, 4, 10</span>", "§6", "Geordnet: 3, 4, 8, 10. Die Mitte zwischen 4 und 8 ist 6", ["Bei vier Werten stehen zwei in der Mitte. Nimm ihren Mittelwert."]],
        ["In einer geordneten Liste wird der größte Wert von 10 auf 100 geändert. Was ändert sich nicht?<span class=\"j-rechnung\">2, 4, 5, 7, 10</span>", ["der Mittelwert", "die Spannweite", "der größte Wert", "*der Zentralwert"], "In der Mitte steht immer noch die 5. Der Mittelwert und die Spannweite werden viel größer.", ["Ersetze die 10 durch 100 und such noch einmal die Mitte."]],
        ["Fünf Freunde bekommen diese Taschengelder in Euro. Welcher Wert beschreibt die Gruppe am besten?<span class=\"j-rechnung\">20, 20, 22, 24, 200</span>", ["*der Zentralwert 22 €", "der Mittelwert 57,20 €", "die Spannweite 180 €"], "Ein einziger sehr hoher Wert zieht den Mittelwert nach oben. Fast alle bekommen etwa 22 €.", ["Wie viele von den fünf bekommen mehr als 57 €?"]],
      ],
    },

    // ---------- 4: Diagramm lesen (mittel) ----------
    {
      titel: "Diagramm lesen", min: 8,
      info: "Das Diagramm zeigt, wie viele Besucher an fünf Tagen im Freibad waren.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-9a.svg\" alt=\"Säulendiagramm mit den Besuchern im Freibad: Montag 120, Dienstag 80, Mittwoch 150, Donnerstag 200, Freitag 100\">Wie viele Besucher waren es am Donnerstag mehr als am Freitag?", "§100", "200 − 100 = 100", ["Lies beide Säulen ab."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-9a.svg\" alt=\"Säulendiagramm mit den Besuchern im Freibad: Montag 120, Dienstag 80, Mittwoch 150, Donnerstag 200, Freitag 100\">Wie viele Besucher waren es in allen fünf Tagen zusammen?", "§650", "120 + 80 + 150 + 200 + 100 = 650", ["120 + 80 = 200"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-9a.svg\" alt=\"Säulendiagramm mit den Besuchern im Freibad: Montag 120, Dienstag 80, Mittwoch 150, Donnerstag 200, Freitag 100\">Wie viele Besucher waren es im Durchschnitt an einem Tag?", "§130", "650 : 5 = 130", ["Zusammen waren es 650 Besucher."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-9a.svg\" alt=\"Säulendiagramm mit den Besuchern im Freibad: Montag 120, Dienstag 80, Mittwoch 150, Donnerstag 200, Freitag 100\">Um wie viel Prozent ist die Zahl von Montag auf Mittwoch gestiegen?", "§25|%", "30 mehr. 30 von 120 ist ein Viertel: 25", ["Von 120 auf 150 sind es 30 mehr. Welcher Teil von 120 ist das?"]],
      ],
    },

    // ---------- 5: Was fehlt? (mittel) ----------
    {
      titel: "Was fehlt?", min: 8,
      info: "Rechne zuerst die Summe aus: Mittelwert mal Anzahl.",
      aufgaben: [
        ["Der Mittelwert von vier Zahlen ist 5. Drei davon sind 3, 6 und 4. Wie heißt die vierte?", "§7", "Die Summe ist 4 · 5 = 20. Dann 20 − 3 − 6 − 4 = 7", ["Wie groß ist die Summe aller vier Zahlen?"]],
        ["Die Spannweite ist 12, der kleinste Wert ist 5. Wie heißt der größte Wert?", "§17", "5 + 12 = 17", ["Größter Wert minus 5 ist 12."]],
        ["An drei Tagen kamen im Durchschnitt 90 Besucher. Am ersten waren es 70, am zweiten 95. Wie viele waren es am dritten?", "§105", "3 · 90 = 270 und 270 − 70 − 95 = 105", ["Zusammen waren es 270 Besucher."]],
        ["Lea hat in drei Tests die Noten 2, 3 und 4. Welche Note braucht sie im vierten, damit der Durchschnitt genau 2,5 ist?", "§1", "4 · 2,5 = 10 und 10 − 2 − 3 − 4 = 1", ["Die Summe aller vier Noten muss 10 sein."]],
        ["Die Zahlen sind geordnet, der Zentralwert ist 8. Welche Zahl fehlt?<span class=\"j-rechnung\">3, 6, ☐, 9, 12</span>", "§8", "Bei fünf Zahlen steht der Zentralwert an dritter Stelle: 8", ["An welcher Stelle steht der Zentralwert?"]],
      ],
    },

    // ---------- 6: Kreisdiagramm (mittel) ----------
    {
      titel: "Kreisdiagramm", min: 8,
      info: "100 % sind der ganze Kreis, also 360°.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-9b.svg\" alt=\"Kreisdiagramm zum Lieblingssport: Fußball 50 Prozent, Tanzen 25 Prozent, andere 10 Prozent. Der Anteil für Schwimmen fehlt.\">Der rote Teil steht für Schwimmen. Wie viel Prozent sind das?", "§15|%", "100 − 50 − 25 − 10 = 15", ["Alle Teile zusammen sind 100 %."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-9b.svg\" alt=\"Kreisdiagramm zum Lieblingssport: Fußball 50 Prozent, Tanzen 25 Prozent, andere 10 Prozent. Der Anteil für Schwimmen fehlt.\">200 Kinder wurden gefragt. Wie viele haben Schwimmen gewählt, also den roten Teil mit 15 %?", "§30|Kinder", "10 % sind 20, 5 % sind 10, zusammen 30", ["10 % von 200 sind 20."]],
        ["Wie groß ist der Winkel für 25 %?", "§90|°", "360° : 4 = 90°", ["25 % ist ein Viertel vom Kreis."]],
        ["Wie groß ist der Winkel für 10 %?", "§36|°", "360° : 10 = 36°", ["10 % ist ein Zehntel vom Kreis."]],
        ["Ein Teil im Kreisdiagramm hat den Winkel 72°. Wie viel Prozent sind das?", "§20|%", "36° sind 10 %, 72° sind 20", ["36° sind 10 %."]],
      ],
    },

    // ---------- 7: Notendurchschnitt (mittel) ----------
    {
      titel: "Notendurchschnitt", min: 9,
      info: "Das Diagramm zeigt, wie oft es jede Note gab.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-9e.svg\" alt=\"Säulendiagramm zu einer Schulaufgabe: Note 1 zweimal, Note 2 fünfmal, Note 3 sechsmal, Note 4 viermal, Note 5 zweimal, Note 6 einmal\">Wie viele Schüler haben mitgeschrieben?", "§20", "2 + 5 + 6 + 4 + 2 + 1 = 20", ["Zähle die Höhen aller Säulen zusammen."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-9e.svg\" alt=\"Säulendiagramm zu einer Schulaufgabe: Note 1 zweimal, Note 2 fünfmal, Note 3 sechsmal, Note 4 viermal, Note 5 zweimal, Note 6 einmal\">Wie viel Prozent haben eine 2?", "§25|%", "5 von 20 ist ein Viertel: 25", ["Insgesamt sind es 20 Schüler."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-9e.svg\" alt=\"Säulendiagramm zu einer Schulaufgabe: Note 1 zweimal, Note 2 fünfmal, Note 3 sechsmal, Note 4 viermal, Note 5 zweimal, Note 6 einmal\">Zähle alle Noten zusammen. Wie groß ist die Summe?", "§62", "2 · 1 + 5 · 2 + 6 · 3 + 4 · 4 + 2 · 5 + 1 · 6 = 2 + 10 + 18 + 16 + 10 + 6 = 62", ["Die Note 2 gab es fünfmal: 5 · 2 = 10"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-9e.svg\" alt=\"Säulendiagramm zu einer Schulaufgabe: Note 1 zweimal, Note 2 fünfmal, Note 3 sechsmal, Note 4 viermal, Note 5 zweimal, Note 6 einmal\">Wie groß ist der Notendurchschnitt?", "§3,1", "62 : 20 = 3,1", ["Summe aller Noten geteilt durch die Zahl der Schüler: 62 : 20"]],
      ],
    },

    // ---------- 8: Täuschende Diagramme (schwer) ----------
    {
      titel: "Täuschende Diagramme", min: 8,
      info: "Werbung macht Unterschiede gern größer, als sie sind.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-9c.svg\" alt=\"Säulendiagramm, dessen Achse erst bei 94 beginnt. Saft A reicht bis 96, Saft B bis 100. Die Säule von Saft B sieht dreimal so hoch aus.\">Warum sieht der Unterschied so groß aus?", ["Die Säulen sind verschieden breit.", "Die Zahlen auf der Achse sind falsch.", "*Die Achse beginnt nicht bei 0."], "Die Achse beginnt erst bei 94. Von den Säulen ist nur das oberste Stück zu sehen.", ["Schau dir die unterste Zahl auf der Achse an."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-9c.svg\" alt=\"Säulendiagramm, dessen Achse erst bei 94 beginnt. Saft A reicht bis 96, Saft B bis 100. Die Säule von Saft B sieht dreimal so hoch aus.\">Wie viele Gläser sind es bei Saft B wirklich mehr?", "§4", "100 − 96 = 4", ["Lies beide Säulen an der Achse ab."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-9d.svg\" alt=\"Säulendiagramm, dessen Achse bei 0 beginnt. Saft A reicht bis 96, Saft B bis 100. Die Säulen sehen fast gleich hoch aus.\">Dieselben Zahlen, diesmal beginnt die Achse bei 0. Was siehst du jetzt?", ["Saft B wird dreimal so oft getrunken.", "*Beide Säfte werden fast gleich oft getrunken.", "Saft A wird öfter getrunken."], "96 und 100 liegen nah beieinander.", ["Vergleiche die Höhe der beiden Säulen."]],
        ["Eine Firma schreibt: „Unser Umsatz hat sich verdoppelt!“ Im Diagramm ist das neue Haus doppelt so hoch und doppelt so breit wie das alte. Was stimmt nicht?", ["*Die Fläche ist 4-mal so groß.", "Die Fläche ist gleich groß.", "Die Fläche ist nur halb so groß."], "Doppelt so hoch und doppelt so breit: 2 · 2 = 4. Das Bild übertreibt.", ["Zeichne ein Rechteck und eines, das doppelt so hoch und doppelt so breit ist."]],
      ],
    },

    // ---------- 9: Stichproben (schwer) ----------
    {
      titel: "Stichproben", min: 8,
      info: "Eine gute Stichprobe ist groß genug und bunt gemischt.",
      aufgaben: [
        ["Du willst wissen, welche Pausensnacks an deiner Schule beliebt sind. Wen fragst du am besten?", ["nur deine Freunde", "nur die Klasse 10a", "alle, die gerade am Kiosk stehen", "*aus jeder Klasse 5 zufällig ausgewählte Kinder"], "Alle Klassenstufen kommen vor, und niemand wird bevorzugt.", ["Bei welcher Gruppe sind alle Jahrgänge dabei?"]],
        ["In einer Stichprobe kommen 12 von 40 Schülern mit dem Rad. Wie viel Prozent sind das?", "§30|%", "4 von 40 sind 10 %, 12 sind 30", ["4 von 40 sind 10 %."]],
        ["12 von 40 befragten Schülern kommen mit dem Rad. Wie viele sind es ungefähr an der ganzen Schule mit 600 Schülern?", "§180", "600 ist 15-mal 40, also 15 · 12 = 180", ["Wie oft passt 40 in 600?"]],
        ["Ein Sportverein fragt am Eingang der Turnhalle, ob die Stadt mehr Sportplätze braucht. 90 % sagen Ja. Was ist das Problem?", ["90 % ist zu viel für eine Umfrage.", "*Dort stehen fast nur Leute, die Sport machen.", "Man darf nicht nach Sportplätzen fragen."], "Die Stichprobe ist einseitig. Für die ganze Stadt sagt sie wenig aus.", ["Wer geht zur Turnhalle?"]],
      ],
    },

    // ---------- 10: Durchschnitt für Profis (schwer) ----------
    {
      titel: "Durchschnitt für Profis", min: 10,
      info: "Rechne immer über die Summe, nie über die Mittelwerte allein.",
      aufgaben: [
        ["12 Mädchen haben den Durchschnitt 2,5, die 8 Jungen 3,0. Wie groß ist der Durchschnitt der ganzen Klasse?", "§2,7", "12 · 2,5 = 30 und 8 · 3 = 24. Dann 54 : 20 = 2,7", ["Die Gruppen sind verschieden groß. Rechne zuerst die Summe der Noten aus.", "30 + 24 = 54"]],
        ["Fünf Zahlen haben den Mittelwert 8. Eine sechste Zahl kommt dazu, sie heißt 14. Wie groß ist der Mittelwert jetzt?", "§9", "5 · 8 = 40, dazu 14 sind 54. Dann 54 : 6 = 9", ["Wie groß ist die Summe der fünf Zahlen?"]],
        ["Drei Kinder sind im Durchschnitt 150 cm groß. Mit dem Trainer zusammen sind es im Durchschnitt 160 cm. Wie groß ist der Trainer?", "§190|cm", "3 · 150 = 450 und 4 · 160 = 640. Dann 640 − 450 = 190", ["Rechne beide Summen aus."]],
        ["Alle Werte einer Liste werden um 5 größer. Was passiert mit dem Mittelwert und der Spannweite?", ["*Der Mittelwert wird um 5 größer, die Spannweite bleibt gleich.", "Beide werden um 5 größer.", "Beide bleiben gleich."], "Jeder Wert rückt um 5 weiter. Der Abstand zwischen dem größten und dem kleinsten bleibt gleich.", ["Probier es mit 1, 2, 3 und 6, 7, 8 aus."]],
      ],
    },
  ],
});

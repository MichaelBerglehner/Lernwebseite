/* Jahrgangsstufentest Mathematik 8 II/III, Kachel 8: Prozent und Zinsen

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Prozent und Zinsen",
  bild: "bilder/mathe/jst-prozent.svg",
  info: "Rabatt, Mehrwertsteuer, Zinssatz",
  material: "Papier und Stift. Kein Taschenrechner!",
  start: "Frag dich immer zuerst: Was sind 100 %? Danach rechnest du mit dem Dreisatz, meistens über 1 % oder 10 %.",
  videos: [
    ["Vermehrter und verminderter Grundwert", "yx993zKwwKE", "5:39"],
    ["Zinsrechnung", "Kf_FS2O1lOc", "3:45"],
  ],

  wissen: {
    text: [
      "<b>Grundwert:</b> Das Ganze sind immer 100 %. <b>Prozentwert:</b> der Teil davon.",
      "<b>Schnell im Kopf:</b> 50 % ist die Hälfte, 25 % ein Viertel, 20 % ein Fünftel, 10 % ein Zehntel, 1 % ein Hundertstel.",
      "<b>Rabatt:</b> Bei 20 % Rabatt zahlst du 80 %. Sind 80 % = 64 €, dann sind 10 % = 8 € und 100 % = 80 €.",
      "<b>Erhöhung:</b> Wird etwas um 10 % teurer, zahlst du 110 %. Der alte Preis sind 100 %.",
      "<b>Zinsen:</b> Das Kapital sind 100 %, der Zinssatz sagt, wie viel Prozent davon du in einem Jahr bekommst.",
      "<b>Zweimal hintereinander:</b> Beim zweiten Mal ist der neue Preis der Grundwert. Die Prozente darfst du nicht einfach zusammenzählen.",
    ],
  },

  reihen: [
    // ---------- 1: Im Kopf (leicht) ----------
    {
      titel: "Im Kopf", min: 6,
      schritte: [
        {
          art: "paare", titel: "Prozent und Bruchteil",
          info: "Wähle zu jedem Prozentsatz den passenden Teil.",
          paare: [
            ["50 %", "die Hälfte"],
            ["25 %", "ein Viertel"],
            ["10 %", "ein Zehntel"],
            ["20 %", "ein Fünftel"],
            ["75 %", "drei Viertel"],
          ],
          hilfe: [
            "100 % sind das Ganze. Wie oft passt der Prozentsatz hinein?",
          ],
        },
        {
          info: "Nutze die Bruchteile.",
          aufgaben: [
            ["Wie viel sind 10 % von 80 €?", "§8|€", "80 : 10 = 8", ["10 % ist ein Zehntel."]],
            ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-8d.svg\" alt=\"Prozentstreifen in vier gleichen Teilen. Der ganze Streifen gehört zu 60 Euro, gesucht ist der Wert für 25 Prozent.\">Wie viel sind 25 % von 60 €?", "§15|€", "60 : 4 = 15", ["25 % ist ein Viertel."]],
            ["Wie viel sind 5 % von 240 kg?", "§12|kg", "10 % sind 24 kg, 5 % die Hälfte davon: 12", ["Rechne zuerst 10 % aus."]],
            ["Wie viel sind 1 % von 350 m?", "§3,5|m", "350 : 100 = 3,5", ["1 % ist ein Hundertstel."]],
            ["Wie viel sind 75 % von 40 Kindern?", "§30|Kinder", "Ein Viertel sind 10, drei Viertel sind 30", ["25 % von 40 sind 10."]],
          ],
        },
      ],
    },

    // ---------- 2: Was ist gesucht? (leicht) ----------
    {
      titel: "Was ist gesucht?", min: 8,
      info: "Gegeben sind immer zwei Werte: das Ganze, der Teil oder der Prozentsatz. Den dritten rechnest du aus.",
      aufgaben: [
        ["12 von 48 Kindern kommen mit dem Rad. Wie viel Prozent sind das?", "§25|%", "12 von 48 ist ein Viertel: 25", ["Wie oft passt 12 in 48?"]],
        ["30 % von 50 € sind …", "§15|€", "10 % sind 5 €, 30 % sind 3 · 5 = 15", ["10 % von 50 € sind 5 €."]],
        ["20 % sind 8 €. Wie viel sind 100 %?", "§40|€", "100 % ist 5-mal so viel wie 20 %: 5 · 8 = 40", ["Wie oft passt 20 % in 100 %?"]],
        ["18 von 60 Losen gewinnen. Wie viel Prozent sind das?", "§30|%", "6 von 60 sind 10 %, 18 sind 3-mal so viel: 30", ["6 von 60 Losen sind 10 %."]],
        ["In der 8a haben 6 von 24 Kindern ein Haustier, in der 8b 6 von 30. In welcher Klasse ist der Anteil größer?", ["8b", "gleich groß", "*8a"], "8a: 6 von 24 = 25 %. 8b: 6 von 30 = 20 %", ["6 von weniger Kindern ist ein größerer Teil."]],
      ],
    },

    // ---------- 3: Zinsen (leicht) ----------
    {
      titel: "Zinsen", min: 7,
      info: "Das Kapital sind 100 %. Alle Zinsen gelten für ein Jahr.",
      aufgaben: [
        ["Wie viel Zinsen bringen 2000 € bei 3 %?", "§60|€", "1 % sind 20 €, 3 % sind 3 · 20 = 60", ["1 % von 2000 € sind 20 €."]],
        ["Wie viel Zinsen bringen 800 € bei 2,5 %?", "§20|€", "1 % sind 8 €, 2,5 % sind 2,5 · 8 = 20", ["1 % von 800 € sind 8 €."]],
        ["4000 € bringen in einem Jahr 80 € Zinsen. Wie hoch ist der Zinssatz?", "§2|%", "1 % sind 40 €, 80 € sind 2-mal so viel, also 2", ["Wie viel ist 1 % von 4000 €?"]],
        ["Bei 3 % gibt es 45 € Zinsen. Wie groß ist das Kapital?", "§1500|€", "1 % sind 45 € : 3 = 15 €, 100 % sind 1500", ["Wie viel ist 1 %?", "Dann mal 100."]],
        ["Wie viel Zinsen bringen 600 € bei 1,5 %?", "§9|€", "1 % sind 6 €, 1,5 % sind 1,5 · 6 = 9", ["1 % sind 6 €, 0,5 % sind 3 €."]],
      ],
    },

    // ---------- 4: Teurer und billiger (mittel) ----------
    {
      titel: "Teurer und billiger", min: 8,
      info: "Der alte Preis sind 100 %. Rechne die Änderung in Prozent vom alten Preis aus.",
      aufgaben: [
        ["Ein Ticket kostete 40 € und kostet jetzt 50 €. Um wie viel Prozent ist es teurer geworden?", "§25|%", "10 € mehr. 10 € von 40 € ist ein Viertel: 25", ["Die Änderung ist 10 €. Wie viel Prozent vom alten Preis sind das?"]],
        ["Ein Spiel kostete 60 € und kostet jetzt 45 €. Um wie viel Prozent ist es billiger geworden?", "§25|%", "15 € weniger. 15 € von 60 € ist ein Viertel: 25", ["Teile die Änderung durch den alten Preis."]],
        ["Ein Fahrrad kostet 200 €. Der Preis steigt um 5 %. Was kostet es jetzt?", "§210|€", "5 % von 200 € sind 10 €, also 200 + 10 = 210", ["10 % von 200 € sind 20 €."]],
        ["Schuhe kosten 80 €. Es gibt 30 % Rabatt. Was zahlst du?", "§56|€", "Du zahlst 70 %. 10 % sind 8 €, 70 % sind 7 · 8 = 56", ["Wie viel Prozent musst du noch zahlen?"]],
        ["Aus 200 Mitgliedern wurden 230. Um wie viel Prozent ist der Verein gewachsen?", "§15|%", "30 mehr. 2 Mitglieder sind 1 %, 30 sind 15", ["1 % von 200 sind 2."]],
      ],
    },

    // ---------- 5: Wie teuer war es vorher? (mittel) ----------
    {
      titel: "Wie teuer war es vorher?", min: 8,
      info: "Du kennst den Preis nach dem Rabatt. Gesucht ist der alte Preis, also 100 %.",
      aufgaben: [
        ["Es gibt 15 % Rabatt. Wie viel Prozent vom alten Preis zahlst du?", "§85|%", "100 % − 15 % = 85", ["Zieh den Rabatt von 100 % ab."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-8a.svg\" alt=\"Prozentstreifen: 80 Prozent sind blau und gehören zu 64 Euro. Gesucht ist der Wert für 100 Prozent.\">Nach 20 % Rabatt kostet eine Jacke 64 €. Was kostete sie vorher?", "§80|€", "80 % sind 64 €, 10 % sind 64 : 8 = 8 €, 100 % sind 80", ["64 € sind nur 80 %.", "Rechne auf 10 %: 64 € : 8"]],
        ["Nach 30 % Rabatt kostet eine Lampe 84 €. Was kostete sie vorher?", "§120|€", "70 % sind 84 €, 10 % sind 84 : 7 = 12 €, 100 % sind 120", ["84 € sind 70 %. Rechne auf 10 %."]],
        ["Nach 25 % Rabatt kostet ein Helm 60 €. Was kostete er vorher?", "§80|€", "75 % sind 60 €, 25 % sind 60 : 3 = 20 €, 100 % sind 80", ["75 % sind drei Viertel. Wie viel ist ein Viertel?"]],
        ["So rechnet Tarik: „Nach 20 % Rabatt kostet der Ball 40 €. 20 % von 40 € sind 8 €, also kostete er 48 €.“ Was ist falsch?", ["20 % von 40 € sind nicht 8 €.", "Er hätte 8 € abziehen müssen.", "*Die 20 % beziehen sich auf den alten Preis."], "40 € sind 80 %. Dann sind 10 % = 5 € und 100 % = 50 €.", ["Was sind hier 100 %?"]],
      ],
    },

    // ---------- 6: Erhöht (mittel) ----------
    {
      titel: "Erhöht", min: 8,
      info: "Nach einer Erhöhung sind es mehr als 100 %. Gesucht ist der Wert davor.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-8b.svg\" alt=\"Prozentstreifen bis 110 Prozent: 100 Prozent sind blau, 10 Prozent gelb. Der ganze Streifen gehört zu 550 Euro, gesucht ist der Wert für 100 Prozent.\">Die Miete ist um 10 % gestiegen und beträgt jetzt 550 €. Wie hoch war sie vorher?", "§500|€", "110 % sind 550 €, 10 % sind 550 : 11 = 50 €, 100 % sind 500", ["550 € sind 110 %.", "Teile durch 11, dann hast du 10 %."]],
        ["Ein Kalb ist in einem Monat um 50 % schwerer geworden und wiegt jetzt 120 kg. Wie viel wog es vorher?", "§80|kg", "150 % sind 120 kg, 50 % sind 120 : 3 = 40 kg, 100 % sind 80", ["120 kg sind 150 %. Wie oft passt 50 % hinein?"]],
        ["Nach einer Erhöhung um 5 % kostet die Jahreskarte 84 €. Was kostete sie vorher?", "§80|€", "105 % sind 84 €, 5 % sind 84 : 21 = 4 €, 100 % sind 80", ["105 : 5 = 21"]],
        ["Der Eintritt ist um 20 % gestiegen und kostet jetzt 18 €. Was kostete er vorher?", "§15|€", "120 % sind 18 €, 20 % sind 18 : 6 = 3 €, 100 % sind 15", ["18 € sind 120 %. Rechne auf 20 %."]],
      ],
    },

    // ---------- 7: Mehrwertsteuer (mittel) ----------
    {
      titel: "Mehrwertsteuer", min: 8,
      info: "Auf den Preis ohne Steuer kommen meistens 19 % dazu, bei vielen Lebensmitteln 7 %.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-8c.svg\" alt=\"Prozentstreifen bis 119 Prozent: 100 Prozent sind blau und gehören zu 200 Euro. Gesucht ist der Wert für 119 Prozent.\">Ein Tisch kostet ohne Mehrwertsteuer 200 €. Was kostet er mit 19 % Mehrwertsteuer?", "§238|€", "1 % sind 2 €, 19 % sind 38 €, also 200 + 38 = 238", ["1 % von 200 € sind 2 €."]],
        ["Ein Drucker kostet mit 19 % Mehrwertsteuer 119 €. Was kostet er ohne?", "§100|€", "119 % sind 119 €, 1 % ist 1 €, 100 % sind 100", ["119 € sind 119 %."]],
        ["Ein Tablet kostet 595 €. Darin sind 19 % Mehrwertsteuer enthalten. Wie viel Euro Steuer sind das?", "§95|€", "119 % sind 595 €, 1 % sind 595 : 119 = 5 €, 19 % sind 19 · 5 = 95", ["595 € sind 119 %. Wie viel ist 1 %?", "119 · 5 = 595"]],
        ["Ein Einkauf kostet mit 7 % Mehrwertsteuer 53,50 €. Was kostet er ohne?", "§50|€", "107 % sind 53,50 €, 1 % sind 0,50 €, 100 % sind 50", ["53,50 € sind 107 %.", "107 · 0,5 = 53,5"]],
      ],
    },

    // ---------- 8: Sparen und leihen (schwer) ----------
    {
      titel: "Sparen und leihen", min: 9,
      info: "Wer spart, bekommt Zinsen. Wer sich Geld leiht, muss Zinsen zahlen.",
      aufgaben: [
        ["Herr Yilmaz leiht sich 3000 € und zahlt nach einem Jahr 3150 € zurück. Wie hoch ist der Zinssatz?", "§5|%", "150 € Zinsen. 1 % sind 30 €, 150 € sind 5-mal so viel, also 5", ["Wie viel Euro Zinsen zahlt er?", "1 % von 3000 € sind 30 €."]],
        ["Emma legt 1200 € zu 4 % an. Wie viel Geld hat sie nach einem Jahr?", "§1248|€", "1 % sind 12 €, 4 % sind 48 €, also 1200 + 48 = 1248", ["Rechne zuerst die Zinsen aus.", "Das Kapital bekommt sie auch zurück."]],
        ["Jonas will in einem Jahr 50 € Zinsen bekommen. Der Zinssatz ist 2 %. Wie viel muss er anlegen?", "§2500|€", "2 % sind 50 €, 1 % sind 25 €, 100 % sind 2500", ["50 € sind 2 %. Wie viel ist 1 %?"]],
        ["Bank A zahlt 2,5 % Zinsen, Bank B jedes Jahr 90 €. Wo bekommst du für 4000 € mehr?", ["bei Bank B", "bei beiden gleich viel", "*bei Bank A"], "Bank A: 1 % sind 40 €, 2,5 % sind 100 €. Das ist mehr als 90 €.", ["Rechne aus, wie viel 2,5 % von 4000 € sind."]],
      ],
    },

    // ---------- 9: Zweimal hintereinander (schwer) ----------
    {
      titel: "Zweimal hintereinander", min: 9,
      info: "Vorsicht: Beim zweiten Mal hat sich der Grundwert geändert.",
      aufgaben: [
        ["Ein Mantel kostet 100 €. Zuerst gibt es 20 % Rabatt, an der Kasse noch einmal 10 % auf den neuen Preis. Was zahlst du?", "§72|€", "Zuerst 80 €. 10 % davon sind 8 €, also 80 − 8 = 72", ["Rechne zuerst den Preis nach 20 % Rabatt aus."]],
        ["Wie viel Prozent Rabatt sind das zusammen? Zuerst 20 %, dann 10 % auf den neuen Preis.", "§28|%", "Von 100 € bleiben 72 € übrig. 100 − 72 = 28", ["Nimm als Beispiel 100 €."]],
        ["Ein Preis von 100 € steigt um 10 % und sinkt danach um 10 %. Wie hoch ist er am Ende?", "§99|€", "Zuerst 110 €. 10 % davon sind 11 €, also 110 − 11 = 99", ["Die zweiten 10 % rechnest du von 110 €."]],
        ["Ein Preis wird zuerst um 50 % erhöht und dann um 50 % gesenkt. Was stimmt?", ["Er ist am Ende so hoch wie am Anfang.", "Er ist am Ende höher als am Anfang.", "*Er ist am Ende niedriger als am Anfang."], "Aus 100 € werden 150 €. Die Hälfte davon sind 75 €.", ["Rechne mit 100 €."]],
      ],
    },

    // ---------- 10: Knifflig (schwer) ----------
    {
      titel: "Knifflig", min: 9,
      info: "Schreib dir immer auf, was 100 % sind.",
      aufgaben: [
        ["15 % von einem Betrag sind 12 €. Wie groß ist der Betrag?", "§80|€", "5 % sind 4 €, 100 % sind 20 · 4 = 80", ["Rechne auf 5 %: 12 € : 3"]],
        ["In einer Klasse sind 40 % Jungen. Es sind 18 Mädchen. Wie viele Kinder hat die Klasse?", "§30", "60 % sind 18 Mädchen, 10 % sind 3, 100 % sind 30", ["Wie viel Prozent sind Mädchen?"]],
        ["Ein Laden verkauft nur noch halb so viel wie früher. Um wie viel Prozent muss der Verkauf steigen, damit es wieder so viel ist wie früher?", "§100|%", "Aus 50 sollen wieder 100 werden. Es muss sich verdoppeln: 100", ["Nimm an, früher waren es 100 Stück. Jetzt sind es 50."]],
        ["Von 200 Gurken sind 10 % krumm. Davon ist die Hälfte zu klein. Wie viele Gurken sind krumm und zu klein?", "§10", "10 % von 200 sind 20, die Hälfte davon sind 10", ["Rechne zuerst aus, wie viele krumm sind."]],
        ["Ein Quadrat wird auf jeder Seite um 100 % länger. Was passiert mit seiner Fläche?", ["Sie wird doppelt so groß.", "*Sie wird 4-mal so groß.", "Sie wird um 100 % größer."], "100 % länger heißt doppelt so lang. Aus 1 · 1 wird 2 · 2 = 4.", ["Zeichne ein Quadrat mit 1 cm und eines mit 2 cm Seitenlänge."]],
      ],
    },
  ],
});

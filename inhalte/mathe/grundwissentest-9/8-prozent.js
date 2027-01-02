/* Grundwissentest Mathematik 9, Kachel 8: Prozent und Zuordnungen

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Prozent und Zuordnungen",
  bild: "bilder/mathe/pro7.svg",
  info: "Prozent, Dreisatz, je mehr desto weniger",
  material: "Papier und Stift. Kein Taschenrechner!",
  start: "Ohne Taschenrechner rechnest du am besten mit 1 %, 10 % und 25 %. Überlege bei jedem Dreisatz zuerst: mehr oder weniger?",
  videos: [
    ["Prozentrechnung: Wiederholung", "v9Ickw_EHxQ", "4:58"],
    ["Vermehrter und verminderter Grundwert", "yx993zKwwKE", "5:39"],
    ["Dreisatz", "DmrS4rhyAD4", "5:05"],
    ["Indirekte Proportionalität", "z3Sw29fAQaw", "4:58"],
    ["Indirekt proportional: Übungen", "vqfsOk8-m-M", "4:39"],
    ["Maßstab", "YhWlm8_732M", "4:35"],
  ],

  wissen: {
    text: [
      "<b>Prozent:</b> 1 % ist ein Hundertstel. 10 % = <span class=\"br\" role=\"img\" aria-label=\"1 durch 10\"><i>1</i><i>10</i></span>, 20 % = <span class=\"br\" role=\"img\" aria-label=\"1 durch 5\"><i>1</i><i>5</i></span>, 25 % = <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span>, 50 % = <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span>",
      "<b>Mehr und weniger:</b> 20 % mehr heißt 120 % vom alten Wert. 20 % weniger heißt 80 % vom alten Wert.",
      "<b>Achtung:</b> Erst 10 % mehr, dann 10 % weniger ergibt nicht den alten Wert, denn der Grundwert ist beim zweiten Mal größer.",
      "<b>Direkt proportional:</b> doppelt so viel, doppelt so teuer. Der Graph ist eine Gerade durch den Ursprung.",
      "<b>Indirekt proportional:</b> doppelt so viele Helfer, halbe Zeit. Das Produkt bleibt gleich, der Graph ist eine gebogene Linie (Hyperbel).",
      "<b>Maßstab 1 : 500:</b> 1 cm im Plan sind 500 cm in Wirklichkeit, also 5 m.",
    ],
  },

  reihen: [
    // ---------- 1: Prozent im Kopf (leicht) ----------
    {
      titel: "Prozent im Kopf", min: 6,
      info: "Rechne über 1 %, 10 % oder mit einem Bruch.",
      aufgaben: [
        ["Wie viel sind 25 % von 60 €?", "§15|€", "25 % = <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span>, also 60 : 4 = 15", ["25 % ist ein Viertel."]],
        ["Wie viel Prozent sind 12 von 40?", "§30|%", "<span class=\"br\" role=\"img\" aria-label=\"12 durch 40\"><i>12</i><i>40</i></span> = <span class=\"br\" role=\"img\" aria-label=\"3 durch 10\"><i>3</i><i>10</i></span> = 30 %", ["Kürze den Bruch mit 4."]],
        ["20 % einer Zahl sind 13. Wie heißt die Zahl?", "§65", "20 % = <span class=\"br\" role=\"img\" aria-label=\"1 durch 5\"><i>1</i><i>5</i></span>, also 5 · 13 = 65", ["Wie oft passen 20 % in 100 %?"]],
        ["Wie viel sind 15 % von 80 kg?", "§12|kg", "10 % sind 8 kg, 5 % sind 4 kg, zusammen 12 kg", ["Rechne 10 % und 5 % getrennt."]],
        ["Jede achte Schülerin spielt Handball. Wie viel Prozent sind das?", "§12,5|%", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 8\"><i>1</i><i>8</i></span> = 0,125 = 12,5 %", ["Die Hälfte von einem Viertel"]],
      ],
    },

    // ---------- 2: Direkt oder indirekt? (leicht) ----------
    {
      titel: "Direkt oder indirekt?", min: 6,
      schritte: [
        {
          art: "ordnen", titel: "Je mehr, desto …",
          info: "Was passiert, wenn du die erste Größe verdoppelst?",
          gruppen: ["direkt", "indirekt"],
          dinge: [
            ["Brötchen und Preis", 0],
            ["Maler und Arbeitszeit", 1],
            ["Liter Benzin und Kilometer", 0],
            ["Geschwindigkeit und Fahrzeit", 1],
            ["Gäste und Größe der Tortenstücke", 1],
            ["Stunden und Lohn", 0],
          ],
          hilfe: [
            "Direkt: beides verdoppelt sich. Indirekt: Das eine verdoppelt sich, das andere halbiert sich.",
          ],
        },
        {
          info: "Die Form der Linie verrät dir die Art der Zuordnung.",
          aufgaben: [
            ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-8a.svg\" alt=\"Vier Diagramme. A: Gerade, die im Ursprung beginnt und steigt. B: gebogene Linie, die zuerst steil und dann immer flacher fällt. C: Gerade, die fällt. D: Gerade, die oberhalb vom Ursprung beginnt und steigt.\">Welches Diagramm zeigt eine direkte Proportionalität?", ["*A", "B", "C", "D"], "Eine Gerade durch den Ursprung", ["Bei 0 Brötchen zahlst du 0 €."]],
            ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-8a.svg\" alt=\"Vier Diagramme. A: Gerade, die im Ursprung beginnt und steigt. B: gebogene Linie, die zuerst steil und dann immer flacher fällt. C: Gerade, die fällt. D: Gerade, die oberhalb vom Ursprung beginnt und steigt.\">Welches Diagramm zeigt eine indirekte Proportionalität?", ["A", "*B", "C", "D"], "Die Linie ist gebogen und berührt die Achsen nie. Man nennt sie Hyperbel.", ["Eine Gerade ist es nicht."]],
            ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-8a.svg\" alt=\"Vier Diagramme. A: Gerade, die im Ursprung beginnt und steigt. B: gebogene Linie, die zuerst steil und dann immer flacher fällt. C: Gerade, die fällt. D: Gerade, die oberhalb vom Ursprung beginnt und steigt.\">Welches Diagramm passt zu einem Handytarif mit Grundgebühr und einem festen Preis je Gigabyte?", ["A", "B", "C", "*D"], "Die Grundgebühr zahlst du auch bei 0 GB. Die Linie beginnt also weiter oben.", ["Was zahlst du, wenn du gar nichts verbrauchst?"]],
          ],
        },
      ],
    },

    // ---------- 3: Dreisatz (leicht) ----------
    {
      titel: "Dreisatz", min: 6,
      info: "Rechne zuerst auf 1 zurück.",
      aufgaben: [
        ["4 kg Äpfel kosten 10 €. Was kosten 7 kg?", "§17,50|€", "1 kg kostet 10 : 4 = 2,50 €. 7 · 2,50 = 17,50", ["Was kostet 1 kg?"]],
        ["Ein Auto braucht für 300 km 18 Liter. Wie viel braucht es für 500 km?", "§30|l", "Für 100 km sind es 6 Liter, also 5 · 6 = 30", ["Rechne zuerst für 100 km."]],
        ["3 Maler brauchen für ein Haus 8 Tage. Wie lange brauchen 4 Maler?", "§6", "1 Maler braucht 3 · 8 = 24 Tage, 4 Maler also 24 : 4 = 6", ["Mehr Maler, weniger Tage. Wie lange braucht einer allein?"]],
        ["Mit 60 km/h dauert eine Fahrt 40 Minuten. Wie lange dauert sie mit 80 km/h?", "§30|min", "60 · 40 = 2400 und 2400 : 80 = 30", ["Schneller heißt kürzer. Das Produkt bleibt gleich."]],
        ["Für 200 m² Spielplatz braucht man 8 kg Rasensamen. Wie viel für 350 m²?", "§14|kg", "Für 50 m² sind es 2 kg, also 7 · 2 = 14", ["Rechne mit 50 m²."]],
      ],
    },

    // ---------- 4: Rabatt und Aufschlag (mittel) ----------
    {
      titel: "Rabatt und Aufschlag", min: 7,
      info: "Überlege immer: Wie viel Prozent vom alten Preis sind das jetzt?",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-8b.svg\" alt=\"Schild: Kopfhörer, alter Preis 80 Euro, neuer Preis 60 Euro\">Um wie viel Prozent ist der Kopfhörer billiger geworden?", "§25|%", "20 € weniger, <span class=\"br\" role=\"img\" aria-label=\"20 durch 80\"><i>20</i><i>80</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span> = 25 %", ["Vergleiche die 20 € mit dem alten Preis."]],
        ["Ein Pulli kostet 45 €. Du bekommst 20 % Rabatt. Was zahlst du?", "§36|€", "80 % von 45 €: 45 : 5 · 4 = 36", ["20 % sind ein Fünftel."]],
        ["Nach einer Erhöhung um 10 % kostet eine Fahrkarte 66 €. Was hat sie vorher gekostet?", "§60|€", "66 € sind 110 %. 10 % sind 6 €, also 100 % = 60 €", ["66 € sind nicht 100 %, sondern 110 %."]],
        ["Eine Packung enthält jetzt 25 % mehr, das sind 500 g. Wie viel war vorher drin?", "§400|g", "500 g sind 125 %. 25 % sind 100 g, also 100 % = 400 g", ["Teile durch 5. Wie viel Prozent hast du dann?"]],
        ["Ein Rucksack für 50 € wird um 20 % teurer und später um 20 % billiger. Was kostet er am Ende?", "§48|€", "50 · 1,2 = 60 und 60 · 0,8 = 48", ["Der zweite Schritt rechnet mit dem neuen Preis."]],
      ],
    },

    // ---------- 5: Tabellen prüfen (mittel) ----------
    {
      titel: "Tabellen prüfen", min: 7,
      info: "Direkt: Der Quotient bleibt gleich. Indirekt: Das Produkt bleibt gleich.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-8d.svg\" alt=\"Tabelle: 1 Pumpe 24 Stunden, 2 Pumpen 12 Stunden, 3 Pumpen 6 Stunden, 4 Pumpen 6 Stunden\">Die Zuordnung ist indirekt proportional. Bei wie vielen Pumpen steht ein falscher Wert?", "§3", "3 · 6 = 18, sonst kommt immer 24 heraus.", ["Nimm in jeder Spalte die beiden Zahlen mal."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-8d.svg\" alt=\"Tabelle: 1 Pumpe 24 Stunden, 2 Pumpen 12 Stunden, 3 Pumpen 6 Stunden, 4 Pumpen 6 Stunden\">Welche Zahl müsste dort stehen?", "§8", "24 : 3 = 8", ["3 mal welche Zahl ergibt 24?"]],
        ["Welche Wertepaare gehören zu einer direkten Proportionalität?", ["(2 | 5), (4 | 7), (6 | 9)", "(2 | 12), (4 | 6), (6 | 4)", "*(2 | 5), (4 | 10), (6 | 15)", "(2 | 4), (4 | 16), (6 | 36)"], "5 : 2 = 10 : 4 = 15 : 6 = 2,5", ["Teile immer die zweite Zahl durch die erste."]],
        ["Welche Wertepaare gehören zu einer indirekten Proportionalität?", ["(2 | 5), (4 | 10), (6 | 15)", "(2 | 9), (4 | 7), (6 | 5)", "*(2 | 12), (4 | 6), (6 | 4)", "(2 | 20), (4 | 10), (6 | 5)"], "2 · 12 = 4 · 6 = 6 · 4 = 24", ["Nimm die beiden Zahlen mal."]],
        ["Die Punkte (3 | 10) und (x | 6) gehören zu einer indirekten Proportionalität. Wie groß ist x?", "§5", "3 · 10 = 30 und 30 : 6 = 5", ["Das Produkt ist bei beiden gleich."]],
      ],
    },

    // ---------- 6: Maßstab (mittel) ----------
    {
      titel: "Maßstab", min: 7,
      info: "1 : 500 heißt: In Wirklichkeit ist alles 500-mal so lang.",
      aufgaben: [
        ["Maßstab 1 : 500: Ein Haus ist im Plan 4 cm lang. Wie lang ist es in Wirklichkeit?", "§20|m", "4 · 500 = 2000 cm = 20 m", ["Rechne zuerst in Zentimetern."]],
        ["Maßstab 1 : 25 000: Wie viele Kilometer sind 12 cm auf der Karte?", "§3|km", "12 · 25 000 = 300 000 cm = 3000 m = 3 km", ["4 cm sind 1 km."]],
        ["Ein Zimmer ist 6 m lang. Wie lang zeichnest du es im Maßstab 1 : 50?", "§12|cm", "600 cm : 50 = 12 cm", ["Verwandle 6 m in Zentimeter."]],
        ["Auf einer Karte ist ein 3 km langer See 6 cm lang. Welchen Maßstab hat die Karte?", ["1 : 5000", "1 : 2000", "1 : 500 000", "*1 : 50 000"], "3 km = 300 000 cm und 300 000 : 6 = 50 000", ["Verwandle 3 km in Zentimeter."]],
        ["Ein Modellauto im Maßstab 1 : 40 ist 11 cm lang. Wie lang ist das echte Auto?", "§4,4|m", "11 · 40 = 440 cm = 4,4 m", ["Rechne zuerst in Zentimetern."]],
      ],
    },

    // ---------- 7: Vergleichen und entscheiden (mittel) ----------
    {
      titel: "Vergleichen und entscheiden", min: 8,
      info: "Rechne beides auf dieselbe Menge um.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-8c.svg\" alt=\"Schild: Müsli. 350 Gramm kosten 2,80 Euro, 500 Gramm kosten 3,50 Euro\">Was kosten 100 g in der kleinen Packung?", "§0,80|€", "2,80 : 3,5 = 0,80", ["Für 50 g sind es 2,80 : 7 = 0,40 €."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g9-8c.svg\" alt=\"Schild: Müsli. 350 Gramm kosten 2,80 Euro, 500 Gramm kosten 3,50 Euro\">Welche Packung ist günstiger?", ["die kleine", "*die große", "beide gleich"], "Groß: 3,50 : 5 = 0,70 € für 100 g. Klein: 0,80 €", ["Rechne auch bei der großen Packung den Preis für 100 g aus."]],
        ["Tim trifft 12 von 30 Würfen, Ali 14 von 35. Wer trifft besser?", ["Tim", "Ali", "*beide gleich gut"], "<span class=\"br\" role=\"img\" aria-label=\"12 durch 30\"><i>12</i><i>30</i></span> = <span class=\"br\" role=\"img\" aria-label=\"2 durch 5\"><i>2</i><i>5</i></span> und <span class=\"br\" role=\"img\" aria-label=\"14 durch 35\"><i>14</i><i>35</i></span> = <span class=\"br\" role=\"img\" aria-label=\"2 durch 5\"><i>2</i><i>5</i></span>, also beide 40 %", ["Kürze beide Brüche."]],
        ["In der 9a fahren 18 von 24 Kindern mit dem Bus, in der 9b 20 von 25. In welcher Klasse ist der Anteil größer?", ["9a", "*9b", "in beiden gleich"], "<span class=\"br\" role=\"img\" aria-label=\"18 durch 24\"><i>18</i><i>24</i></span> = 75 % und <span class=\"br\" role=\"img\" aria-label=\"20 durch 25\"><i>20</i><i>25</i></span> = 80 %", ["Kürze den ersten Bruch und erweitere den zweiten auf Hundertstel."]],
        ["Welches Angebot ist für ein Spiel zu 40 € das beste?", ["10 % Rabatt", "*6 € weniger", "zahl 4, nimm 5, wenn du nur eines brauchst"], "10 % von 40 € sind nur 4 €. Das dritte Angebot hilft dir bei einem Spiel nicht.", ["Wie viel Euro sind 10 % von 40 €?"]],
      ],
    },

    // ---------- 8: Prozent hintereinander (schwer) ----------
    {
      titel: "Prozent hintereinander", min: 9,
      info: "Nimm als Startwert 100 €, wenn keiner dasteht.",
      aufgaben: [
        ["Eine Aktie steigt zuerst um 10 % und fällt dann um 10 %. Wo steht sie im Vergleich zum Anfang?", ["genau gleich", "*etwas niedriger", "etwas höher"], "100 → 110 → 99. Die zweiten 10 % rechnest du vom größeren Wert.", ["Rechne mit 100 €."]],
        ["Ein Preis wird zweimal hintereinander halbiert. Um wie viel Prozent ist er insgesamt gesunken?", "§75|%", "100 → 50 → 25. Es bleiben 25 %, also sind es 75 % weniger.", ["Rechne mit 100 €."]],
        ["Ein Verein hatte 200 Mitglieder und hat jetzt 50 % mehr. Wie viele sind es?", "§300", "200 + 100 = 300", ["50 % von 200 kommen dazu."]],
        ["„Die Zahl der Besucher ist um 300 % gestiegen.“ Vorher waren es 200. Wie viele sind es jetzt?", "§800", "300 % von 200 sind 600. Dazu kommen die alten 200: 800", ["Um 300 % mehr heißt: 300 % kommen noch dazu."]],
        ["30 % der 120 Kinder im Zeltlager sind krank. Davon haben 50 % Fieber. Wie viele Kinder haben Fieber?", "§18", "30 % von 120 sind 36, die Hälfte davon ist 18", ["Die zweite Prozentangabe bezieht sich nur auf die kranken Kinder."]],
      ],
    },

    // ---------- 9: Dreisatz mit Haken (schwer) ----------
    {
      titel: "Dreisatz mit Haken", min: 9,
      info: "Lies genau: Was bleibt gleich, was ändert sich?",
      aufgaben: [
        ["6 Pumpen leeren ein Becken in 10 Stunden. Nach 5 Stunden fallen 3 Pumpen aus. Wie lange dauert es dann noch?", "§10|h", "Nach 5 Stunden ist die Hälfte weg. 6 Pumpen bräuchten noch 5 Stunden, 3 Pumpen doppelt so lange: 10", ["Wie lange hätten alle 6 Pumpen noch gebraucht?"]],
        ["Ein Flug dauert normalerweise 4 Stunden. Wegen Gegenwind dauert er 15 % länger. Wie viele Minuten sind das mehr?", "§36|min", "4 h = 240 min. 10 % sind 24 min, 5 % sind 12 min, zusammen 36", ["Verwandle 4 Stunden in Minuten."]],
        ["Ein Chor mit 20 Kindern singt ein Lied in 3 Minuten. Wie lange brauchen 40 Kinder?", "§3|min", "Das Lied wird nicht kürzer: 3 Minuten", ["Singen 40 Kinder schneller als 20?"]],
        ["8 Kinder reicht ein Sack Äpfel 6 Tage. Es kommen 4 Kinder dazu. Wie viele Tage reicht er jetzt?", "§4", "8 · 6 = 48 und 48 : 12 = 4", ["Wie viele Kinder sind es jetzt insgesamt?"]],
        ["Ein Schiff fährt 9 km in 45 Minuten. Wie schnell ist es in km/h?", "§12|km/h", "In 15 Minuten sind es 3 km, in 60 Minuten also 12 km", ["Rechne zuerst für 15 Minuten."]],
      ],
    },

    // ---------- 10: Fehler finden (schwer) ----------
    {
      titel: "Fehler finden", min: 8,
      info: "Im Test sollst du Fehler nicht nur finden, sondern auch beschreiben.",
      aufgaben: [
        ["Eine Jacke für 200 € kostet nach 25 % Rabatt 175 €, sagt Lara. Was hat sie falsch gemacht?", ["*Sie hat 25 € statt 25 % abgezogen.", "Sie hat mit dem neuen Preis gerechnet.", "Sie hat falsch subtrahiert."], "25 % von 200 € sind 50 €. Die Jacke kostet 150 €.", ["Wie viel sind 25 % von 200 €?"]],
        ["2 Bagger brauchen 6 Stunden. Ole rechnet für 4 Bagger 12 Stunden aus. Was ist falsch?", ["Er hätte durch 6 teilen müssen.", "*Mehr Bagger brauchen weniger Zeit, nicht mehr.", "Er hat die Bagger addiert."], "Doppelt so viele Bagger, halbe Zeit: 3 Stunden", ["Direkt oder indirekt proportional?"]],
        ["Ein Preis steigt von 50 € auf 60 €. Jonas sagt: „Das sind 10 % mehr.“ Was stimmt?", ["Es sind 10 % mehr.", "Es sind 60 % mehr.", "*Es sind 20 % mehr."], "<span class=\"br\" role=\"img\" aria-label=\"10 durch 50\"><i>10</i><i>50</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 5\"><i>1</i><i>5</i></span> = 20 %", ["10 € sind es. Wie viel Prozent von 50 € sind das?"]],
        ["Von 1000 Losen gewinnen 50. Emma sagt: „Jedes fünfte Los gewinnt.“ Was stimmt?", ["Jedes fünfte Los gewinnt.", "*Jedes zwanzigste Los gewinnt.", "Jedes fünfzigste Los gewinnt."], "<span class=\"br\" role=\"img\" aria-label=\"50 durch 1000\"><i>50</i><i>1000</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 20\"><i>1</i><i>20</i></span>, das sind 5 %", ["Kürze <span class=\"br\" role=\"img\" aria-label=\"50 durch 1000\"><i>50</i><i>1000</i></span>."]],
      ],
    },
  ],
});

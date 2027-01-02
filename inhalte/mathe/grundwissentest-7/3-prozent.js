/* Grundwissentest Mathematik 7, Kachel 3: Bruchteile und Prozent

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Bruchteile und Prozent",
  bild: "bilder/mathe/jst-prozent.svg",
  info: "Anteile, Vergleichen, Prozentwert",
  material: "Papier und Stift. Kein Taschenrechner!",
  start: "Kein anderes Thema bringt im Test so viele Punkte. Fast immer hilft dieselbe Frage: Wie viel ist ein einzelner Teil?",
  videos: [
    ["Bruchteile", "HYdjV8nhxtg", "3:53"],
    ["Bruchteile von Größen", "-AiYazA8YZ8", "4:21"],
    ["Vom Teil zum Ganzen", "DETxU7zdyAk", "2:58"],
    ["Erweitern und kürzen", "ljTsm-i5Uow", "3:16"],
    ["Brüche vergleichen", "aW5RMT-vcoM", "3:39"],
    ["Prozent", "zJkDKLRTZcw", "2:59"],
    ["Prozent mit Dreisatz", "v9Ickw_EHxQ", "4:58"],
  ],

  wissen: {
    text: [
      "<b>Bruchteil:</b> <span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span> von 20 € heißt: durch 4, dann mal 3. Also 20 € : 4 · 3 = 15 €.",
      "<b>Vom Teil zum Ganzen:</b> <span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span> sind 15 €. Dann ist <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span> gleich 5 €, und das Ganze sind 4 · 5 € = 20 €.",
      "<b>Auswendig:</b> 50 % = <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span>, 25 % = <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span>, 75 % = <span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span>, 20 % = <span class=\"br\" role=\"img\" aria-label=\"1 durch 5\"><i>1</i><i>5</i></span>, 10 % = <span class=\"br\" role=\"img\" aria-label=\"1 durch 10\"><i>1</i><i>10</i></span>, 1 % = <span class=\"br\" role=\"img\" aria-label=\"1 durch 100\"><i>1</i><i>100</i></span>",
      "<b>Prozent im Kopf:</b> Rechne zuerst 10 % aus. 30 % sind dreimal so viel, 5 % halb so viel.",
      "<b>Erweitern und kürzen:</b> Zähler und Nenner mit derselben Zahl malnehmen oder teilen. Der Wert bleibt gleich.",
      "<b>Vergleichen:</b> Bei gleichem Nenner zählt der Zähler. Bei gleichem Zähler ist der Bruch mit dem größeren Nenner kleiner.",
    ],
  },

  reihen: [
    // ---------- 1: Anteile ablesen (leicht) ----------
    {
      titel: "Anteile ablesen", min: 6,
      info: "Der Nenner sagt, wie viele gleiche Teile es sind. Der Zähler sagt, wie viele davon gemeint sind.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-3a.svg\" alt=\"Rechteck aus 20 gleichen Kästchen, 5 nebeneinander und 4 übereinander. 7 davon sind blau.\">Welcher Bruchteil ist blau?", "§7/20", "7 von 20 Kästchen: <span class=\"br\" role=\"img\" aria-label=\"7 durch 20\"><i>7</i><i>20</i></span>", ["Zähle alle Kästchen. Dann zähle die blauen."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-3a.svg\" alt=\"Rechteck aus 20 gleichen Kästchen, 5 nebeneinander und 4 übereinander. 7 davon sind blau.\">Wie viel Prozent sind das?", "§35|%", "<span class=\"br\" role=\"img\" aria-label=\"7 durch 20\"><i>7</i><i>20</i></span> = <span class=\"br\" role=\"img\" aria-label=\"35 durch 100\"><i>35</i><i>100</i></span> = 35 %", ["Erweitere <span class=\"br\" role=\"img\" aria-label=\"7 durch 20\"><i>7</i><i>20</i></span> auf Hundertstel."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-3a.svg\" alt=\"Rechteck aus 20 gleichen Kästchen, 5 nebeneinander und 4 übereinander. 7 davon sind blau.\">Wie viele Kästchen musst du noch färben, damit genau die Hälfte blau ist?", "§3", "Die Hälfte sind 10 Kästchen. 10 − 7 = 3", ["Wie viele Kästchen sind die Hälfte?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-3b.svg\" alt=\"Sechseck aus 6 gleichen Dreiecken, 2 davon sind gelb\">Welcher Bruchteil ist gelb? Kürze, so weit es geht.", "§1/3", "<span class=\"br\" role=\"img\" aria-label=\"2 durch 6\"><i>2</i><i>6</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span>", ["2 von 6 Dreiecken. Das kannst du noch kürzen."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-3c.svg\" alt=\"Kreis mit 8 gleichen Teilen, 3 davon sind gelb\">Welcher Bruchteil ist weiß?", "§5/8", "3 von 8 Teilen sind gelb, also bleiben <span class=\"br\" role=\"img\" aria-label=\"5 durch 8\"><i>5</i><i>8</i></span>.", ["Zähle die weißen Teile."]],
      ],
    },

    // ---------- 2: Bruch, Dezimalzahl, Prozent (leicht) ----------
    {
      titel: "Bruch, Dezimalzahl, Prozent", min: 7,
      schritte: [
        {
          art: "paare", titel: "Was gehört zusammen?",
          info: "Wähle zu jedem Bruch die passende Prozentzahl aus.",
          paare: [
            ["<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span>", "50 %"],
            ["<span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span>", "25 %"],
            ["<span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span>", "75 %"],
            ["<span class=\"br\" role=\"img\" aria-label=\"1 durch 5\"><i>1</i><i>5</i></span>", "20 %"],
            ["<span class=\"br\" role=\"img\" aria-label=\"3 durch 5\"><i>3</i><i>5</i></span>", "60 %"],
            ["<span class=\"br\" role=\"img\" aria-label=\"1 durch 10\"><i>1</i><i>10</i></span>", "10 %"],
          ],
          hilfe: [
            "<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> ist die Hälfte von 100 %.",
            "<span class=\"br\" role=\"img\" aria-label=\"1 durch 5\"><i>1</i><i>5</i></span> von 100 % sind 20 %.",
          ],
        },
        {
          info: "Der Weg geht immer über Hundertstel.",
          aufgaben: [
            ["Schreib <span class=\"br\" role=\"img\" aria-label=\"9 durch 20\"><i>9</i><i>20</i></span> als Dezimalzahl.", "§0,45", "<span class=\"br\" role=\"img\" aria-label=\"9 durch 20\"><i>9</i><i>20</i></span> = <span class=\"br\" role=\"img\" aria-label=\"45 durch 100\"><i>45</i><i>100</i></span> = 0,45", ["Erweitere auf Hundertstel. 20 · 5 = 100"]],
            ["Schreib 0,08 in Prozent.", "§8|%", "0,08 = <span class=\"br\" role=\"img\" aria-label=\"8 durch 100\"><i>8</i><i>100</i></span> = 8 %", ["8 Hundertstel sind wie viel Prozent?"]],
            ["Schreib 45 % als Bruch und kürze, so weit es geht.", "§9/20", "<span class=\"br\" role=\"img\" aria-label=\"45 durch 100\"><i>45</i><i>100</i></span> = <span class=\"br\" role=\"img\" aria-label=\"9 durch 20\"><i>9</i><i>20</i></span>", ["45 und 100 sind beide durch 5 teilbar."]],
            ["Schreib 1<span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span> als Dezimalzahl.", "§1,25", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span> = 0,25, also 1,25", ["Ein Viertel ist 0,25."]],
          ],
        },
      ],
    },

    // ---------- 3: Teile von Größen (leicht) ----------
    {
      titel: "Teile von Größen", min: 7,
      info: "Zuerst durch den Nenner teilen, dann mit dem Zähler malnehmen.",
      aufgaben: [
        ["Wie viel sind <span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span> von 20 €?", "§15|€", "20 : 4 = 5 und 3 · 5 = 15", ["Wie viel ist ein Viertel von 20 €?"]],
        ["Wie viele Zentimeter sind <span class=\"br\" role=\"img\" aria-label=\"2 durch 5\"><i>2</i><i>5</i></span> von 1 m?", "§40|cm", "100 : 5 = 20 und 2 · 20 = 40", ["1 m = 100 cm"]],
        ["Wie viele Minuten sind <span class=\"br\" role=\"img\" aria-label=\"5 durch 6\"><i>5</i><i>6</i></span> von einer Stunde?", "§50|min", "60 : 6 = 10 und 5 · 10 = 50", ["1 Stunde = 60 Minuten"]],
        ["Wie viele Gramm sind <span class=\"br\" role=\"img\" aria-label=\"3 durch 8\"><i>3</i><i>8</i></span> von 1 kg?", "§375|g", "1000 : 8 = 125 und 3 · 125 = 375", ["1 kg = 1000 g, und ein Achtel davon sind 125 g."]],
        ["Wie viele Liter sind <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span> von 1,2 Litern?", "§0,8|l", "1,2 : 3 = 0,4 und 2 · 0,4 = 0,8", ["Rechne 12 : 3. Dann setzt du das Komma."]],
      ],
    },

    // ---------- 4: Prozent im Kopf (mittel) ----------
    {
      titel: "Prozent im Kopf", min: 7,
      info: "Rechne zuerst 10 % oder 1 % aus.",
      aufgaben: [
        ["Wie viel sind 10 % von 80 €?", "§8|€", "80 : 10 = 8", ["10 % ist ein Zehntel."]],
        ["Wie viel sind 30 % von 250 g?", "§75|g", "10 % sind 25 g. 3 · 25 = 75", ["Wie viel sind 10 % von 250 g?"]],
        ["Wie viel sind 15 % von 40 m?", "§6|m", "10 % sind 4 m, 5 % sind 2 m, zusammen 6", ["15 % sind 10 % und noch einmal die Hälfte davon."]],
        ["Wie viel sind 80 % von 35 €?", "§28|€", "10 % sind 3,50 €. 8 · 3,5 = 28", ["Oder anders: 20 % sind 7 €. Die ziehst du ab."]],
        ["Bei 6000 Flaschen sind 0,5 % nicht richtig verschlossen. Wie viele Flaschen sind das?", "§30", "1 % sind 60 Flaschen, 0,5 % sind 30.", ["Rechne zuerst 1 % aus."]],
        ["Was ist mehr: 20 % von 60 € oder 60 % von 20 €?", ["20 % von 60 €", "60 % von 20 €", "*beides ist gleich viel"], "20 % von 60 € sind 12 €, und 60 % von 20 € sind auch 12 €.", ["Rechne beides aus."]],
      ],
    },

    // ---------- 5: Vom Teil zum Ganzen (mittel) ----------
    {
      titel: "Vom Teil zum Ganzen", min: 8,
      info: "Rechne zuerst einen Teil aus. Dann weißt du, wie viel alle zusammen sind.",
      aufgaben: [
        ["25 % sind 45 €. Wie viel sind 100 %?", "§180|€", "25 % passt viermal in 100 %: 4 · 45 = 180", ["Wie oft passen 25 % in 100 %?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-3g.svg\" alt=\"Prozentstreifen: 30 Prozent gehören zu 12 Euro, gesucht ist der Betrag bei 100 Prozent\">30 % sind 12 €. Wie viel sind 100 %?", "§40|€", "10 % sind 12 : 3 = 4 €, also sind 100 % zehnmal so viel: 40", ["Wie viel sind 10 %?"]],
        ["Jonas ist 8 km gelaufen. Das sind <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span> der Strecke. Wie lang ist die ganze Strecke?", "§12|km", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span> sind 8 : 2 = 4 km, <span class=\"br\" role=\"img\" aria-label=\"3 durch 3\"><i>3</i><i>3</i></span> sind 3 · 4 = 12", ["Wie lang ist ein Drittel?"]],
        ["In der 7b spielen 9 Kinder ein Instrument. Das sind 36 %. Wie viele Kinder sind in der Klasse?", "§25", "4 % sind 9 : 9 = 1 Kind. 100 % sind 25-mal so viel: 25", ["36 % geteilt durch 9 sind 4 %. Wie viele Kinder sind das?"]],
        ["Eine Jacke ist um 20 % billiger. Man spart 18 €. Wie viel hat sie vorher gekostet?", "§90|€", "20 % sind 18 €. 100 % sind fünfmal so viel: 90", ["Wie oft passen 20 % in 100 %?"]],
      ],
    },

    // ---------- 6: Vergleichen und ordnen (mittel) ----------
    {
      titel: "Vergleichen und ordnen", min: 8,
      schritte: [
        {
          art: "ordnen", titel: "Mehr oder weniger als ein Halbes?",
          info: "Verdopple in Gedanken den Zähler und vergleiche ihn mit dem Nenner.",
          gruppen: ["weniger als 1/2", "genau 1/2", "mehr als 1/2"],
          dinge: [
            ["<span class=\"br\" role=\"img\" aria-label=\"3 durch 7\"><i>3</i><i>7</i></span>", 0],
            ["<span class=\"br\" role=\"img\" aria-label=\"6 durch 12\"><i>6</i><i>12</i></span>", 1],
            ["<span class=\"br\" role=\"img\" aria-label=\"5 durch 9\"><i>5</i><i>9</i></span>", 2],
            ["0,49", 0],
            ["<span class=\"br\" role=\"img\" aria-label=\"7 durch 13\"><i>7</i><i>13</i></span>", 2],
            ["50 %", 1],
            ["<span class=\"br\" role=\"img\" aria-label=\"4 durch 9\"><i>4</i><i>9</i></span>", 0],
            ["0,6", 2],
          ],
          hilfe: [
            "Bei <span class=\"br\" role=\"img\" aria-label=\"3 durch 7\"><i>3</i><i>7</i></span> ist das Doppelte von 3 gleich 6. Das ist weniger als 7.",
          ],
        },
        {
          info: "Mach die Brüche gleichnamig, oder nutze einen Trick.",
          aufgaben: [
            ["Setz das richtige Zeichen ein:<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"3 durch 7\"><i>3</i><i>7</i></span> ☐ <span class=\"br\" role=\"img\" aria-label=\"3 durch 5\"><i>3</i><i>5</i></span></span>", ["=", ">", "*<"], "Gleiche Zähler: Siebtel sind kleiner als Fünftel.", ["Was ist größer: ein Siebtel oder ein Fünftel?"]],
            ["Setz das richtige Zeichen ein:<span class=\"j-rechnung\">−<span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span> ☐ −<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span></span>", ["=", "*<", ">"], "−<span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span> liegt auf der Zahlengeraden weiter links.", ["Bei Minuszahlen ist es umgekehrt."]],
            ["Welcher Bruch ist am größten?", ["2/3", "*3/4", "5/8", "7/12"], "Mit dem Nenner 24 sind es <span class=\"br\" role=\"img\" aria-label=\"16 durch 24\"><i>16</i><i>24</i></span>, <span class=\"br\" role=\"img\" aria-label=\"18 durch 24\"><i>18</i><i>24</i></span>, <span class=\"br\" role=\"img\" aria-label=\"15 durch 24\"><i>15</i><i>24</i></span> und <span class=\"br\" role=\"img\" aria-label=\"14 durch 24\"><i>14</i><i>24</i></span>.", ["24 ist durch 3, 4, 8 und 12 teilbar."]],
            ["Welche natürlichen Zahlen passen in den Nenner? Es gibt zwei.<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> < <span class=\"br\" role=\"img\" aria-label=\"3 durch ☐\"><i>3</i><i>☐</i></span> < 1</span>", "§4;5", "<span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span> und <span class=\"br\" role=\"img\" aria-label=\"3 durch 5\"><i>3</i><i>5</i></span> liegen zwischen <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> und 1. <span class=\"br\" role=\"img\" aria-label=\"3 durch 3\"><i>3</i><i>3</i></span> ist genau 1 und <span class=\"br\" role=\"img\" aria-label=\"3 durch 6\"><i>3</i><i>6</i></span> genau <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span>.", ["Bei welchem Nenner kommt genau 1 heraus? Und bei welchem genau <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span>?"]],
          ],
        },
      ],
    },

    // ---------- 7: Erweitern und kürzen (mittel) ----------
    {
      titel: "Erweitern und kürzen", min: 7,
      info: "Oben und unten immer mit derselben Zahl.",
      aufgaben: [
        ["Kürze so weit wie möglich:<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"48 durch 72\"><i>48</i><i>72</i></span></span>", "§2/3", "Durch 24 gekürzt: <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span>", ["Beide Zahlen sind durch 12 teilbar. Geht danach noch etwas?"]],
        ["Welche Zahl gehört in das Kästchen?<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"3 durch 8\"><i>3</i><i>8</i></span> = <span class=\"br\" role=\"img\" aria-label=\"☐ durch 40\"><i>☐</i><i>40</i></span></span>", "§15", "8 · 5 = 40, also auch 3 · 5 = 15", ["Womit wurde der Nenner malgenommen?"]],
        ["Welche Zahl gehört in das Kästchen?<span class=\"j-rechnung\">0,75 = <span class=\"br\" role=\"img\" aria-label=\"☐ durch 12\"><i>☐</i><i>12</i></span></span>", "§9", "0,75 = <span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span> = <span class=\"br\" role=\"img\" aria-label=\"9 durch 12\"><i>9</i><i>12</i></span>", ["0,75 ist <span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span>."]],
        ["Welche Zahl gehört in das Kästchen?<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"7 durch ☐\"><i>7</i><i>☐</i></span> = 0,5</span>", "§14", "0,5 = <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span>, also ist der Nenner doppelt so groß wie der Zähler: 14", ["0,5 ist die Hälfte."]],
        ["Ein Bruch hat den Nenner 30 und den Wert 0,4. Wie heißt sein Zähler?", "§12", "0,4 = <span class=\"br\" role=\"img\" aria-label=\"4 durch 10\"><i>4</i><i>10</i></span> = <span class=\"br\" role=\"img\" aria-label=\"12 durch 30\"><i>12</i><i>30</i></span>", ["Schreib 0,4 als Zehntel und erweitere."]],
        ["Welcher Bruch hat denselben Wert wie 1,2?", ["12/100", "*6/5", "1/2", "5/6"], "1,2 = <span class=\"br\" role=\"img\" aria-label=\"12 durch 10\"><i>12</i><i>10</i></span> = <span class=\"br\" role=\"img\" aria-label=\"6 durch 5\"><i>6</i><i>5</i></span>", ["1,2 sind 12 Zehntel. Kürze."]],
      ],
    },

    // ---------- 8: Wie viel Prozent? (schwer) ----------
    {
      titel: "Wie viel Prozent?", min: 9,
      info: "Schreib zuerst einen Bruch: Teil durch Ganzes. Dann mach Hundertstel daraus.",
      aufgaben: [
        ["6 von 24 Kindern kommen mit dem Rad. Wie viel Prozent sind das?", "§25|%", "<span class=\"br\" role=\"img\" aria-label=\"6 durch 24\"><i>6</i><i>24</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span> = 25 %", ["Kürze <span class=\"br\" role=\"img\" aria-label=\"6 durch 24\"><i>6</i><i>24</i></span>."]],
        ["Im Training trifft Lara 18 von 25 Würfen. Wie viel Prozent sind das?", "§72|%", "<span class=\"br\" role=\"img\" aria-label=\"18 durch 25\"><i>18</i><i>25</i></span> = <span class=\"br\" role=\"img\" aria-label=\"72 durch 100\"><i>72</i><i>100</i></span> = 72 %", ["Erweitere auf Hundertstel. 25 · 4 = 100"]],
        ["Eine Kinokarte kostet statt 8 € jetzt 10 €. Um wie viel Prozent ist sie teurer geworden?", "§25|%", "Sie kostet 2 € mehr. <span class=\"br\" role=\"img\" aria-label=\"2 durch 8\"><i>2</i><i>8</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span> = 25 %", ["Wie viel Euro mehr sind es?", "Vergleiche mit dem alten Preis."]],
        ["Ein Ball kostet statt 20 € nur noch 17 €. Um wie viel Prozent ist er billiger?", "§15|%", "Er kostet 3 € weniger. <span class=\"br\" role=\"img\" aria-label=\"3 durch 20\"><i>3</i><i>20</i></span> = <span class=\"br\" role=\"img\" aria-label=\"15 durch 100\"><i>15</i><i>100</i></span> = 15 %", ["Wie viel Euro weniger sind es? Vergleiche mit 20 €."]],
        ["Von 400 Losen sind 32 Gewinne. Wie viel Prozent sind das?", "§8|%", "<span class=\"br\" role=\"img\" aria-label=\"32 durch 400\"><i>32</i><i>400</i></span> = <span class=\"br\" role=\"img\" aria-label=\"8 durch 100\"><i>8</i><i>100</i></span> = 8 %", ["1 % von 400 sind 4."]],
      ],
    },

    // ---------- 9: Schritt für Schritt (schwer) ----------
    {
      titel: "Schritt für Schritt", min: 9,
      info: "Achte immer darauf, wovon der Bruchteil ist: vom Ganzen oder vom Rest?",
      aufgaben: [
        ["In einer Tüte sind 240 g Nüsse. Tim isst <span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span> davon, Emma <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span> vom Rest. Wie viel Gramm bleiben übrig?", "§120|g", "Tim 80 g, es bleiben 160 g. Emma 40 g, es bleiben 120", ["Wie viel ist noch da, wenn Tim fertig ist?", "Emma nimmt ein Viertel von 160 g."]],
        ["In einer Flasche sind 750 ml Saft. Du füllst ein Glas mit 250 ml und trinkst dann <span class=\"br\" role=\"img\" aria-label=\"3 durch 5\"><i>3</i><i>5</i></span> vom Rest direkt aus der Flasche. Wie viel Saft ist noch in der Flasche?", "§200|ml", "750 − 250 = 500. <span class=\"br\" role=\"img\" aria-label=\"3 durch 5\"><i>3</i><i>5</i></span> davon sind 300, es bleiben 200", ["Wie viel ist nach dem Glas noch in der Flasche?"]],
        ["Ein Fahrrad kostet 400 €. Der Preis sinkt um 10 %. Ein paar Wochen später steigt er wieder um 10 %. Wie viel kostet das Rad jetzt?", "§396|€", "400 − 40 = 360. 10 % davon sind 36, also 360 + 36 = 396", ["Wie viel kostet das Rad nach der ersten Änderung?", "Die zweiten 10 % rechnest du vom neuen Preis."]],
        ["Von 60 Minuten Training sind 20 % Aufwärmen. Die Hälfte vom Rest wird gespielt. Wie viele Minuten wird gespielt?", "§24|min", "Aufwärmen: 12 Minuten. Es bleiben 48, die Hälfte davon sind 24", ["Wie lange dauert das Aufwärmen?"]],
        ["Eine Familie macht eine Radtour mit 50 km. Am Vormittag schafft sie <span class=\"br\" role=\"img\" aria-label=\"2 durch 5\"><i>2</i><i>5</i></span>, am Nachmittag 18 km. Wie viele Kilometer fehlen noch?", "§12|km", "<span class=\"br\" role=\"img\" aria-label=\"2 durch 5\"><i>2</i><i>5</i></span> von 50 km sind 20 km. 50 − 20 − 18 = 12", ["Wie viele Kilometer waren es am Vormittag?"]],
      ],
    },

    // ---------- 10: Figuren und Zahlengerade (schwer) ----------
    {
      titel: "Figuren und Zahlengerade", min: 9,
      info: "Hier musst du zuerst etwas ablesen.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-3d.svg\" alt=\"Rechteck aus 12 gleichen Kästchen, 4 nebeneinander und 3 übereinander. 8 davon sind blau.\">Welcher Bruchteil ist blau? Kürze, so weit es geht.", "§2/3", "<span class=\"br\" role=\"img\" aria-label=\"8 durch 12\"><i>8</i><i>12</i></span> = <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span>", ["8 von 12 Kästchen. Beide Zahlen sind durch 4 teilbar."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-3b.svg\" alt=\"Sechseck aus 6 gleichen Dreiecken, 2 davon sind gelb\">Hier soll derselbe Bruchteil gelb sein wie bei einem Rechteck, von dem <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span> blau sind. Wie viele Dreiecke musst du noch färben?", "§2", "<span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span> von 6 sind 4 Dreiecke. Zwei sind es schon, also fehlen noch 2.", ["Wie viel sind <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span> von 6?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-3f.svg\" alt=\"Rechteck auf Kästchenpapier, 6 breit und 4 hoch. In der linken unteren Ecke ist ein Dreieck blau: 3 Kästchen breit und 4 hoch.\">Welcher Bruchteil vom Rechteck ist blau?", "§1/4", "Das Rechteck hat 6 · 4 = 24 Kästchen, das Dreieck 3 · 4 : 2 = 6. <span class=\"br\" role=\"img\" aria-label=\"6 durch 24\"><i>6</i><i>24</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span>", ["Das Dreieck ist die Hälfte von einem Rechteck mit 3 mal 4 Kästchen."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-3e.svg\" alt=\"Zahlengerade von 0 bis 2, zwischen 0 und 1 und zwischen 1 und 2 liegen je 5 kleine Striche. A zeigt auf den vierten Strich nach 0, B auf den ersten nach 1, C auf den dritten nach 1.\">Welcher Buchstabe zeigt auf <span class=\"br\" role=\"img\" aria-label=\"7 durch 6\"><i>7</i><i>6</i></span>?", ["A", "*B", "C"], "Zwischen 0 und 1 sind es 6 Schritte, ein Schritt ist also <span class=\"br\" role=\"img\" aria-label=\"1 durch 6\"><i>1</i><i>6</i></span>. <span class=\"br\" role=\"img\" aria-label=\"7 durch 6\"><i>7</i><i>6</i></span> ist ein Schritt hinter der 1.", ["In wie viele gleiche Teile ist die Strecke von 0 bis 1 geteilt?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-3e.svg\" alt=\"Zahlengerade von 0 bis 2, zwischen 0 und 1 und zwischen 1 und 2 liegen je 5 kleine Striche. A zeigt auf den vierten Strich nach 0, B auf den ersten nach 1, C auf den dritten nach 1.\">Welche Zahl gehört zu A? Kürze, so weit es geht.", "§2/3", "Vier Schritte mit <span class=\"br\" role=\"img\" aria-label=\"1 durch 6\"><i>1</i><i>6</i></span>: <span class=\"br\" role=\"img\" aria-label=\"4 durch 6\"><i>4</i><i>6</i></span> = <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span>", ["Ein Schritt ist <span class=\"br\" role=\"img\" aria-label=\"1 durch 6\"><i>1</i><i>6</i></span>."]],
        ["Eine Strecke ist 7 cm lang. Sie soll um 20 % kürzer werden. Wie lang ist sie dann?", "§5,6|cm", "10 % sind 0,7 cm, 20 % sind 1,4 cm. 7 − 1,4 = 5,6", ["Wie viel sind 10 % von 7 cm?"]],
      ],
    },
  ],
});

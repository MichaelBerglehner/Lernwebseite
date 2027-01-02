/* Jahrgangsstufentest Mathematik 8 II/III, Kachel 7: Proportionalität

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Proportionalität",
  bild: "bilder/mathe/pro7.svg",
  info: "Direkt, indirekt, Dreisatz",
  material: "Papier und Stift. Kein Taschenrechner!",
  start: "Frag dich zuerst immer: Je mehr, desto mehr? Oder je mehr, desto weniger? Danach rechnest du mit dem Dreisatz.",
  videos: [
    ["Indirekte Proportionalität", "z3Sw29fAQaw", "4:58"],
    ["Direkt oder indirekt?", "vqfsOk8-m-M", "4:39"],
  ],

  wissen: {
    text: [
      "<b>Direkt proportional:</b> doppelt so viel, doppelt so teuer. Der Quotient y : x ist immer gleich.",
      "<b>Indirekt proportional:</b> doppelt so viele Helfer, halb so viel Zeit. Das Produkt x · y ist immer gleich.",
      "<b>Dreisatz:</b> Rechne zuerst auf 1. Bei direkt heißt das links und rechts teilen. Bei indirekt: links teilen, rechts malnehmen.",
      "<b>Graph:</b> Direkt ist eine Gerade durch den Nullpunkt. Indirekt ist eine fallende Kurve, die die Achsen nie berührt.",
      "<b>Achtung:</b> Nicht alles ist proportional. Drei Eier brauchen im selben Topf nicht länger als eines.",
    ],
  },

  reihen: [
    // ---------- 1: Direkt oder indirekt? (leicht) ----------
    {
      titel: "Direkt oder indirekt?", min: 7,
      schritte: [
        {
          art: "ordnen", titel: "Sortiere!",
          info: "Überlege, was passiert, wenn sich die erste Zahl verdoppelt.",
          gruppen: ["direkt", "indirekt", "keins von beiden"],
          dinge: [
            ["Zahl der Brezen und Preis", 0],
            ["Zahl der Helfer und Arbeitszeit", 1],
            ["Alter und Körpergröße", 2],
            ["Geschwindigkeit und Fahrzeit", 1],
          ],
          hilfe: [
            "Je mehr Helfer, desto weniger Zeit: Das ist indirekt.",
          ],
        },
        {
          info: "Überlege dir zu jeder Frage ein Beispiel.",
          aufgaben: [
            ["Zwei Größen sind direkt proportional. Die erste verdreifacht sich. Was passiert mit der zweiten?", ["Sie ist nur noch ein Drittel so groß.", "Sie wird um 3 größer.", "*Sie verdreifacht sich auch."], "3-mal so viele Brezen kosten 3-mal so viel.", ["Denk an Brezen und Preis."]],
            ["Zwei Größen sind indirekt proportional. Die erste verdoppelt sich. Was passiert mit der zweiten?", ["Sie verdoppelt sich auch.", "*Sie halbiert sich.", "Sie wird um 2 kleiner."], "Doppelt so viele Helfer brauchen halb so lange.", ["Denk an Helfer und Arbeitszeit."]],
            ["Was ist bei indirekt proportionalen Größen immer gleich?", ["der Quotient y : x", "die Summe x + y", "die Differenz y − x", "*das Produkt x · y"], "2 Helfer · 6 Stunden = 12 und 4 Helfer · 3 Stunden = 12", ["2 Helfer brauchen 6 Stunden, 4 Helfer brauchen 3 Stunden. Was ist gleich?"]],
          ],
        },
      ],
    },

    // ---------- 2: Dreisatz: direkt (leicht) ----------
    {
      titel: "Dreisatz: direkt", min: 8,
      schritte: [
        {
          art: "tabelle", titel: "Hefte kaufen",
          info: "4 Hefte kosten 6 €. Was kosten 7 Hefte?",
          kopf: ["Hefte", "Preis in €"],
          zeilen: [
            ["4", "6"],
            ["1", "[[1,5]]"],
            ["7", "[[10,5]]"],
          ],
          hilfe: [
            "Teile beide Seiten durch 4.",
            "Dann beide Seiten mal 7.",
          ],
        },
        {
          info: "Rechne zuerst auf 1 oder auf eine andere einfache Zahl.",
          aufgaben: [
            ["5 Semmeln kosten 3,50 €. Was kosten 3 Semmeln?", "§2,1|€", "1 Semmel kostet 3,50 € : 5 = 0,70 €. Dann 3 · 0,70 = 2,10 €, also 2,1", ["Was kostet eine Semmel?"]],
            ["Ein Rezept für 4 Personen braucht 300 g Mehl. Wie viel Mehl brauchst du für 10 Personen?", "§750|g", "Für 2 Personen sind es 150 g. Für 10 Personen 5 · 150 = 750", ["Rechne zuerst auf 2 Personen oder auf 1 Person."]],
            ["Ein Auto verbraucht 6 Liter auf 100 km. Wie viel verbraucht es auf 250 km?", "§15|Liter", "Auf 50 km sind es 3 Liter. 250 km sind 5 · 50 km, also 5 · 3 = 15", ["Wie viel sind es auf 50 km?"]],
          ],
        },
      ],
    },

    // ---------- 3: Dreisatz: indirekt (leicht) ----------
    {
      titel: "Dreisatz: indirekt", min: 8,
      schritte: [
        {
          art: "tabelle", titel: "Der Vorrat",
          info: "Der Vorrat reicht für 6 Personen 10 Tage. Wie lange reicht er für 4 Personen?",
          kopf: ["Personen", "Tage"],
          zeilen: [
            ["6", "10"],
            ["1", "[[60]]"],
            ["4", "[[15]]"],
          ],
          hilfe: [
            "Eine Person allein kommt viel länger aus: mal 6.",
            "4 Personen teilen sich das wieder.",
          ],
        },
        {
          info: "Je mehr, desto weniger: Links teilst du, rechts nimmst du mal.",
          aufgaben: [
            ["3 Pumpen leeren ein Becken in 8 Stunden. Wie lange brauchen 6 Pumpen?", "§4|h", "Doppelt so viele Pumpen brauchen halb so lange: 8 : 2 = 4", ["6 ist das Doppelte von 3."]],
            ["Das Heu reicht für 5 Pferde 12 Tage. Wie lange reicht es für 4 Pferde?", "§15|Tage", "5 · 12 = 60 Portionen und 60 : 4 = 15", ["Wie viele Tagesportionen sind es insgesamt?"]],
            ["Bei 60 km/h dauert eine Fahrt 3 Stunden. Wie lange dauert sie bei 90 km/h?", "§2|h", "Die Strecke ist 60 · 3 = 180 km lang. Dann 180 : 90 = 2", ["Wie lang ist die Strecke?"]],
          ],
        },
      ],
    },

    // ---------- 4: Tabellen ergänzen (mittel) ----------
    {
      titel: "Tabellen ergänzen", min: 9,
      schritte: [
        {
          art: "tabelle", titel: "Direkt proportional",
          info: "Der Quotient y : x ist immer gleich.",
          kopf: ["x", "2", "4", "5", "10"],
          zeilen: [
            ["y", "7", "[[14]]", "[[17,5]]", "[[35]]"],
          ],
          hilfe: [
            "7 : 2 = 3,5. Nimm jede Zahl oben mal 3,5.",
          ],
        },
        {
          art: "tabelle", titel: "Indirekt proportional",
          info: "Das Produkt x · y ist immer gleich.",
          kopf: ["x", "2", "3", "4", "12"],
          zeilen: [
            ["y", "18", "[[12]]", "[[9]]", "[[3]]"],
          ],
          hilfe: [
            "2 · 18 = 36. Teile 36 durch jede Zahl oben.",
          ],
        },
        {
          info: "Prüfe immer zuerst Quotient oder Produkt.",
          aufgaben: [
            ["3 kg Kartoffeln kosten 4,50 €, 5 kg kosten 7 €. Ist der Preis direkt proportional zur Menge?", ["Ja, denn mehr Kartoffeln kosten mehr.", "*Nein, 5 kg müssten 7,50 € kosten.", "Nein, 5 kg müssten 6,50 € kosten."], "1 kg kostet 1,50 €, 5 kg wären dann 7,50 €. Je mehr, desto mehr reicht nicht.", ["Was kostet 1 kg, wenn 3 kg 4,50 € kosten?"]],
            ["Welche Tabelle gehört zu indirekt proportionalen Größen?", ["x: 2, 4, 8 und y: 20, 18, 14", "x: 2, 4, 8 und y: 5, 10, 20", "*x: 2, 4, 8 und y: 20, 10, 5"], "2 · 20 = 4 · 10 = 8 · 5 = 40. Das Produkt ist immer gleich.", ["Rechne in jeder Tabelle x · y aus."]],
          ],
        },
      ],
    },

    // ---------- 5: Zahlenpaare (mittel) ----------
    {
      titel: "Zahlenpaare", min: 7,
      info: "Ein Zahlenpaar (x | y) gehört zusammen wie in einer Tabelle.",
      aufgaben: [
        ["x und y sind indirekt proportional. Welche Zahl fehlt?<span class=\"j-rechnung\">(6 | 5) und (3 | ☐)</span>", "§10", "6 · 5 = 30 und 30 : 3 = 10", ["Das Produkt ist 30."]],
        ["x und y sind direkt proportional. Welche Zahl fehlt?<span class=\"j-rechnung\">(4 | 10) und (6 | ☐)</span>", "§15", "10 : 4 = 2,5 und 6 · 2,5 = 15", ["10 : 4 = 2,5"]],
        ["x und y sind indirekt proportional. Welche Zahl fehlt?<span class=\"j-rechnung\">(8 | 3) und (☐ | 6)</span>", "§4", "8 · 3 = 24 und 24 : 6 = 4", ["Das Produkt ist 24."]],
        ["x und y sollen indirekt proportional sein. Welches Paar passt nicht dazu?", ["(2 | 12)", "(3 | 8)", "*(6 | 3)", "(4 | 6)"], "2 · 12 = 3 · 8 = 4 · 6 = 24, aber 6 · 3 = 18. Richtig wäre (6 | 4).", ["Rechne bei jedem Paar x · y aus."]],
      ],
    },

    // ---------- 6: Graphen (mittel) ----------
    {
      titel: "Graphen", min: 8,
      schritte: [
        {
          info: "Schau auf den Anfang und auf die Form des Graphen.",
          aufgaben: [
            ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-7a.svg\" alt=\"Vier Graphen. A: eine steigende Gerade durch den Nullpunkt. B: eine Kurve, die erst steil und dann immer flacher fällt. C: eine steigende Gerade, die oberhalb des Nullpunkts beginnt. D: eine fallende Gerade bis zur x-Achse.\">Welcher Graph gehört zu direkt proportionalen Größen?", ["*A", "B", "C", "D"], "Eine Gerade durch den Nullpunkt: 0 Brezen kosten 0 €.", ["Was kosten 0 Brezen?"]],
            ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-7a.svg\" alt=\"Vier Graphen. A: eine steigende Gerade durch den Nullpunkt. B: eine Kurve, die erst steil und dann immer flacher fällt. C: eine steigende Gerade, die oberhalb des Nullpunkts beginnt. D: eine fallende Gerade bis zur x-Achse.\">Welcher Graph gehört zu indirekt proportionalen Größen?", ["A", "*B", "C", "D"], "Die Kurve fällt und berührt die Achsen nie.", ["Je mehr Helfer, desto weniger Zeit. Ganz ohne Zeit geht es aber nie."]],
            ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-7a.svg\" alt=\"Vier Graphen. A: eine steigende Gerade durch den Nullpunkt. B: eine Kurve, die erst steil und dann immer flacher fällt. C: eine steigende Gerade, die oberhalb des Nullpunkts beginnt. D: eine fallende Gerade bis zur x-Achse.\">Eine Taxifahrt kostet 4 € Grundgebühr und dazu 2 € für jeden Kilometer. Welcher Graph passt?", ["A", "B", "*C", "D"], "Schon bei 0 km zahlt man 4 €. Der Graph beginnt oberhalb des Nullpunkts.", ["Was zahlst du bei 0 km?"]],
          ],
        },
        {
          info: "Der Graph zeigt, wie lange verschieden viele Pumpen für ein Becken brauchen.",
          aufgaben: [
            ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-7b.svg\" alt=\"Diagramm: Zahl der Pumpen nach rechts, Stunden nach oben. Die fallende Kurve geht durch (2 | 6), (3 | 4), (4 | 3) und (6 | 2).\">Wie lange brauchen 3 Pumpen?", "§4|h", "Bei 3 Pumpen liegt der Punkt auf der Höhe 4.", ["Geh auf der unteren Achse zur 3 und dann senkrecht nach oben."]],
            ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-7b.svg\" alt=\"Diagramm: Zahl der Pumpen nach rechts, Stunden nach oben. Die fallende Kurve geht durch (2 | 6), (3 | 4), (4 | 3) und (6 | 2).\">Wie lange würde 1 Pumpe brauchen?", "§12|h", "2 Pumpen brauchen 6 Stunden, 1 Pumpe doppelt so lange: 12", ["Der Graph reicht nicht so weit. Nimm das Produkt: 2 · 6"]],
          ],
        },
      ],
    },

    // ---------- 7: Gleiche Fläche (mittel) ----------
    {
      titel: "Gleiche Fläche", min: 8,
      info: "Bei gleicher Fläche sind Länge und Breite indirekt proportional.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j8-7c.svg\" alt=\"Zwei Rechtecke mit gleicher Fläche: das erste 6 cm lang und 4 cm breit, das zweite 8 cm lang, die Breite ist gesucht\">Beide Rechtecke haben dieselbe Fläche. Wie breit ist das untere?", "§3|cm", "6 · 4 = 24 und 24 : 8 = 3", ["Wie viele Kästchen hat das obere Rechteck?"]],
        ["Ein Rechteck ist 9 cm lang und 4 cm breit. Welche Seitenlänge hat ein Quadrat mit derselben Fläche?", "§6|cm", "9 · 4 = 36 und 6 · 6 = 36, also 6", ["Welche Zahl ergibt mit sich selbst malgenommen 36?"]],
        ["Ein Grundstück ist 30 m lang und 20 m breit. Ein anderes mit derselben Fläche ist 25 m lang. Wie breit ist es?", "§24|m", "30 · 20 = 600 und 600 : 25 = 24", ["600 : 25 ist dasselbe wie 2400 : 100."]],
        ["Die Länge eines Rechtecks wird verdreifacht, die Fläche bleibt gleich. Was passiert mit der Breite?", ["Sie wird auch verdreifacht.", "*Sie ist nur noch ein Drittel so groß.", "Sie wird um 3 cm kleiner."], "Länge mal Breite bleibt gleich. 3-mal so lang heißt ein Drittel so breit.", ["Probier es mit 4 cm mal 6 cm aus."]],
      ],
    },

    // ---------- 8: Zwei Dreisätze (schwer) ----------
    {
      titel: "Zwei Dreisätze", min: 9,
      info: "Ändere immer nur eine Größe. Die andere lässt du in Ruhe.",
      aufgaben: [
        ["3 Maschinen stellen in 4 Stunden 600 Teile her. Wie viele Teile schafft 1 Maschine in 4 Stunden?", "§200", "600 : 3 = 200", ["Die Zeit bleibt gleich. Ändere nur die Zahl der Maschinen."]],
        ["3 Maschinen stellen in 4 Stunden 600 Teile her. Wie viele Teile schafft 1 Maschine in 1 Stunde?", "§50", "1 Maschine schafft in 4 Stunden 200 Teile, in 1 Stunde 200 : 4 = 50", ["Zuerst auf 1 Maschine, dann auf 1 Stunde."]],
        ["3 Maschinen stellen in 4 Stunden 600 Teile her. Wie viele Teile schaffen 5 Maschinen in 2 Stunden?", "§500", "1 Maschine schafft 50 Teile in 1 Stunde: 5 · 2 · 50 = 500", ["Eine Maschine schafft in einer Stunde 50 Teile."]],
        ["2 Mähdrescher ernten in 6 Stunden 48 Hektar. Wie viel schaffen 3 Mähdrescher in 5 Stunden?", "§60|Hektar", "1 Mähdrescher schafft in 1 Stunde 48 : 2 : 6 = 4 Hektar. Dann 3 · 5 · 4 = 60", ["Rechne zuerst aus, was 1 Mähdrescher in 1 Stunde schafft."]],
      ],
    },

    // ---------- 9: Mitten in der Arbeit (schwer) ----------
    {
      titel: "Mitten in der Arbeit", min: 10,
      info: "Rechne aus, wie viel Arbeit es insgesamt ist und wie viel davon schon geschafft ist.",
      aufgaben: [
        ["4 Maler brauchen für ein Haus 6 Tage. Wie viele Tage bräuchte 1 Maler allein?", "§24|Tage", "4 · 6 = 24", ["Einer allein braucht 4-mal so lange."]],
        ["4 Maler brauchen für ein Haus 6 Tage. Nach 3 Tagen wird ein Maler krank. Wie viele Tage dauert die Arbeit insgesamt?", "§7|Tage", "Insgesamt sind es 24 Arbeitstage. In 3 Tagen sind 12 geschafft. Den Rest schaffen 3 Maler in 12 : 3 = 4 Tagen. Zusammen 3 + 4 = 7", ["Nach 3 Tagen ist die Hälfte geschafft.", "Wie lange brauchen 3 Maler für 12 Arbeitstage?"]],
        ["Ein Vorrat reicht für 10 Personen 12 Tage. Nach 4 Tagen reisen 2 Personen ab. Wie viele Tage reicht der Rest noch?", "§10|Tage", "120 Portionen, davon sind 4 · 10 = 40 weg. Die übrigen 80 reichen für 8 Personen 80 : 8 = 10 Tage.", ["Wie viele Tagesportionen sind nach 4 Tagen noch da?"]],
        ["6 Kinder wollen für ein Geschenk je 5 € zahlen. Ein Kind macht doch nicht mit. Wie viel zahlt jedes andere?", "§6|€", "Das Geschenk kostet 6 · 5 = 30 €. Dann 30 : 5 = 6", ["Was kostet das Geschenk?"]],
      ],
    },

    // ---------- 10: Passt das überhaupt? (schwer) ----------
    {
      titel: "Passt das überhaupt?", min: 8,
      info: "Nicht alles, was nach Dreisatz aussieht, ist einer. Denk nach, bevor du rechnest.",
      aufgaben: [
        ["Ein Ei kocht 5 Minuten, bis es weich ist. Wie lange kochen 3 Eier zusammen in einem Topf?", "§5|min", "Alle Eier kochen gleichzeitig: 5", ["Müssen die Eier nacheinander kochen?"]],
        ["40 Musiker spielen ein Stück in 10 Minuten. Wie lange brauchen 80 Musiker für dasselbe Stück?", "§10|min", "Das Stück dauert immer gleich lang: 10", ["Wird ein Lied kürzer, wenn mehr mitspielen?"]],
        ["Lukas läuft 100 m in 15 Sekunden. Läuft er 3000 m in 450 Sekunden?", ["Ja, denn 30 · 15 = 450.", "Nein, es müssten 4500 Sekunden sein.", "*Nein, das Tempo hält er nicht durch."], "Die Rechnung setzt voraus, dass er immer gleich schnell läuft. Das schafft niemand.", ["Kann man 3000 m lang sprinten?"]],
        ["2 Kinokarten kosten 18 €, 5 Karten kosten 40 €. Was stimmt?", ["*Der Preis ist nicht direkt proportional.", "Der Preis ist direkt proportional.", "Der Preis ist indirekt proportional."], "18 : 2 = 9, aber 40 : 5 = 8. Bei 5 Karten gibt es Rabatt.", ["Was kostet eine Karte in beiden Fällen?"]],
      ],
    },
  ],
});

/* Grundwissentest Mathematik 7, Kachel 9: Sachaufgaben und Diagramme

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Sachaufgaben und Diagramme",
  bild: "bilder/mathe/pro6.svg",
  info: "Dreisatz, Ablesen, Schätzen",
  material: "Papier und Stift. Kein Taschenrechner!",
  start: "Bei diesen Aufgaben steht die Rechnung nicht da. Schreib auf, was du weißt und was gesucht ist. Dann fängst du an.",
  videos: [
    ["Zuordnungen", "a022Qzt7riU", "3:13"],
    ["Direkt proportional", "gh0ZyykppCg", "4:08"],
    ["Dreisatz", "DmrS4rhyAD4", "5:05"],
    ["Diagramme lesen", "plbNH1wWweA", "3:38"],
    ["Diagramme, die täuschen", "E5ObjfLN4R4", "3:17"],
    ["Maßstab", "YhWlm8_732M", "4:35"],
  ],

  wissen: {
    text: [
      "<b>Direkt proportional:</b> Doppelt so viel Menge kostet doppelt so viel Geld, halb so viel Menge die Hälfte.",
      "<b>Graph dazu:</b> eine gerade Linie, die im Ursprung (0 | 0) beginnt",
      "<b>Dreisatz:</b> Rechne zuerst aus, wie viel es für eines ist. Oder nimm eine Zahl, die in beide passt.",
      "<b>Achsen:</b> Lies zuerst, was dort steht. Bei „in 10 000“ bedeutet eine 3 in Wirklichkeit 30 000.",
      "<b>Kreisdiagramm:</b> Der ganze Kreis sind 100 %, ein Viertel sind 25 %.",
      "<b>Schätzen:</b> Nimm etwas im Bild, dessen Größe du kennst. Wie oft passt es hinein?",
    ],
  },

  reihen: [
    // ---------- 1: Direkt proportional (leicht) ----------
    {
      titel: "Direkt proportional", min: 7,
      schritte: [
        {
          art: "tabelle", titel: "Beim Bäcker",
          info: "4 Brezen kosten 3 €. Wie viel kosten 10 Brezen?",
          kopf: ["Brezen", "Preis in €"],
          zeilen: [
            ["4", "3"],
            ["1", "[[0,75]]"],
            ["10", "[[7,5]]"],
          ],
          hilfe: [
            "Teile beide Seiten durch 4.",
            "Dann beide Seiten mal 10.",
          ],
        },
        {
          info: "Rechne zuerst aus, wie viel es für eines ist.",
          aufgaben: [
            ["3 kg Äpfel kosten 7,50 €. Wie viel kosten 5 kg?", "§12,5|€", "1 kg kostet 2,50 €. 5 · 2,5 = 12,5", ["Wie viel kostet 1 kg?"]],
            ["Ein Auto braucht auf 100 km 6 Liter Benzin. Wie viel braucht es auf 350 km?", "§21|l", "350 km sind 3,5-mal 100 km. 3,5 · 6 = 21", ["Wie viel sind es auf 50 km?"]],
            ["Ein Drucker schafft in 2 Minuten 30 Seiten. Wie viele Minuten braucht er für 75 Seiten?", "§5|min", "In 1 Minute sind es 15 Seiten. 75 : 15 = 5", ["Wie viele Seiten sind es in einer Minute?"]],
          ],
        },
      ],
    },

    // ---------- 2: Säulen lesen (leicht) ----------
    {
      titel: "Säulen lesen", min: 7,
      info: "Schau genau auf die Achse: Was steht dort oben?",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9a.svg\" alt=\"Säulendiagramm. An der Achse steht: gehört in 10 000. Lied 1: 3, Lied 2: 5, Lied 3: 2. Die Säule für Lied 4 fehlt.\">Wie oft wurde Lied 1 gehört?", ["*30 000-mal", "3-mal", "3000-mal", "300 000-mal"], "Die Säule endet bei 3, und gezählt wird in 10 000: 3 · 10 000 = 30 000", ["An der Achse steht „in 10 000“."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9a.svg\" alt=\"Säulendiagramm. An der Achse steht: gehört in 10 000. Lied 1: 3, Lied 2: 5, Lied 3: 2. Die Säule für Lied 4 fehlt.\">Wie viel öfter wurde Lied 2 gehört als Lied 3?", "§30000", "50 000 − 20 000 = 30 000", ["Der Unterschied sind 3 Striche an der Achse."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9a.svg\" alt=\"Säulendiagramm. An der Achse steht: gehört in 10 000. Lied 1: 3, Lied 2: 5, Lied 3: 2. Die Säule für Lied 4 fehlt.\">Lied 4 wurde 45 000-mal gehört. Wie hoch muss die Säule werden?", "§4,5", "45 000 : 10 000 = 4,5", ["Wie oft passen 10 000 in 45 000?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9a.svg\" alt=\"Säulendiagramm. An der Achse steht: gehört in 10 000. Lied 1: 3, Lied 2: 5, Lied 3: 2. Die Säule für Lied 4 fehlt.\">Mia sagt: „Lied 2 wurde so oft gehört wie Lied 1 und Lied 3 zusammen.“ Stimmt das?", ["*ja", "nein"], "3 + 2 = 5, also 30 000 + 20 000 = 50 000", ["Zähle die Höhen von Lied 1 und Lied 3 zusammen."]],
      ],
    },

    // ---------- 3: Proportional oder nicht? (leicht) ----------
    {
      titel: "Proportional oder nicht?", min: 7,
      schritte: [
        {
          art: "ordnen", titel: "Was wird immer doppelt so viel?",
          info: "Frag dich: Wenn ich die erste Größe verdopple, verdoppelt sich dann auch die zweite?",
          gruppen: ["direkt proportional", "nicht direkt proportional"],
          dinge: [
            ["Liter Benzin und Preis", 0],
            ["Alter und Körpergröße", 1],
            ["Anzahl der Stufen und Höhe", 0],
            ["Seitenzahl und Lesespaß", 1],
            ["Länge vom Stoff und Preis", 0],
            ["Größe der Schuhe und Preis", 1],
          ],
          hilfe: [
            "Zwei Liter Milch kosten doppelt so viel wie einer.",
            "Mit 20 Jahren bist du nicht doppelt so groß wie mit 10.",
          ],
        },
        {
          info: "So sehen die Graphen dazu aus.",
          aufgaben: [
            ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9c.svg\" alt=\"Vier Diagramme. A: gerade Linie, die im Ursprung beginnt und steigt. B: waagrechte Linie. C: steigende gerade Linie, die oberhalb vom Ursprung beginnt. D: gebogene Linie, die fällt.\">Welcher Graph gehört zu einer direkten Proportionalität?", ["*A", "B", "C", "D"], "Nur A ist eine gerade Linie, die im Ursprung beginnt.", ["Für 0 kg zahlt man 0 €. Wo muss der Graph also beginnen?"]],
            ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9c.svg\" alt=\"Vier Diagramme. A: gerade Linie, die im Ursprung beginnt und steigt. B: waagrechte Linie. C: steigende gerade Linie, die oberhalb vom Ursprung beginnt. D: gebogene Linie, die fällt.\">Eine Fahrt mit dem Taxi kostet 4 € und dazu 2 € für jeden Kilometer. Welcher Graph passt?", ["A", "B", "*C", "D"], "Schon bei 0 km zahlt man 4 €. Danach steigt der Preis gleichmäßig.", ["Wie viel zahlt man bei 0 km?"]],
            ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9c.svg\" alt=\"Vier Diagramme. A: gerade Linie, die im Ursprung beginnt und steigt. B: waagrechte Linie. C: steigende gerade Linie, die oberhalb vom Ursprung beginnt. D: gebogene Linie, die fällt.\">Ein Monatsticket kostet immer gleich viel, egal wie oft du fährst. Welcher Graph passt?", ["A", "*B", "C", "D"], "Der Preis ändert sich nicht, also ist die Linie waagrecht.", ["Steigt der Preis, wenn du öfter fährst?"]],
          ],
        },
      ],
    },

    // ---------- 4: Preise ablesen (mittel) ----------
    {
      titel: "Preise ablesen", min: 7,
      info: "Geh von der Menge senkrecht nach oben bis zur Linie und dann waagrecht zum Preis.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9b.svg\" alt=\"Diagramm zum Preis von Kirschen. Waagrecht die Menge in kg bis 5, senkrecht der Preis in Euro bis 24. Die Linie beginnt bei 0 und geht gerade durch (1 | 4) und (5 | 20).\">Wie viel kosten 2 kg Kirschen?", "§8|€", "Bei 2 kg ist die Linie auf der Höhe 8.", ["Such die 2 auf der waagrechten Achse."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9b.svg\" alt=\"Diagramm zum Preis von Kirschen. Waagrecht die Menge in kg bis 5, senkrecht der Preis in Euro bis 24. Die Linie beginnt bei 0 und geht gerade durch (1 | 4) und (5 | 20).\">Wie viel Kilogramm bekommst du für 16 €?", "§4|kg", "Bei 16 € ist die Linie über der 4.", ["Geh diesmal von 16 € waagrecht zur Linie und dann nach unten."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9b.svg\" alt=\"Diagramm zum Preis von Kirschen. Waagrecht die Menge in kg bis 5, senkrecht der Preis in Euro bis 24. Die Linie beginnt bei 0 und geht gerade durch (1 | 4) und (5 | 20).\">Wie viel kosten 1,5 kg?", "§6|€", "1 kg kostet 4 €, 0,5 kg kosten 2 €, zusammen 6", ["Die Stelle liegt genau in der Mitte zwischen 1 und 2."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9b.svg\" alt=\"Diagramm zum Preis von Kirschen. Waagrecht die Menge in kg bis 5, senkrecht der Preis in Euro bis 24. Die Linie beginnt bei 0 und geht gerade durch (1 | 4) und (5 | 20).\">Am Abend kosten die Kirschen nur noch die Hälfte. Durch welchen Punkt geht die neue Linie?", ["(4 | 16)", "(2 | 8)", "(4 | 4)", "*(4 | 8)"], "4 kg kosten jetzt 8 € statt 16 €.", ["Wie viel kosten 4 kg vorher? Und die Hälfte davon?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9b.svg\" alt=\"Diagramm zum Preis von Kirschen. Waagrecht die Menge in kg bis 5, senkrecht der Preis in Euro bis 24. Die Linie beginnt bei 0 und geht gerade durch (1 | 4) und (5 | 20).\">Ein Händler am Stand daneben verlangt 9 € für 2 kg. Wie viel zahlst du dort für 1 kg mehr als hier?", "§0,5|€", "9 : 2 = 4,50 € für 1 kg. Hier sind es 4 €. 4,5 − 4 = 0,5", ["Was kostet 1 kg am anderen Stand?"]],
      ],
    },

    // ---------- 5: Kreisdiagramm (mittel) ----------
    {
      titel: "Kreisdiagramm", min: 8,
      info: "Der Verein hat 240 Mitglieder. Jedes macht genau eine Sportart.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9d.svg\" alt=\"Kreisdiagramm zu einem Sportverein: Fußball ein halber Kreis, Tanzen ein Viertel. Turnen und Judo teilen sich das letzte Viertel, Turnen hat etwas mehr.\">Wie viele spielen Fußball?", "§120", "Das ist ein halber Kreis: 240 : 2 = 120", ["Welcher Teil vom Kreis ist das?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9d.svg\" alt=\"Kreisdiagramm zu einem Sportverein: Fußball ein halber Kreis, Tanzen ein Viertel. Turnen und Judo teilen sich das letzte Viertel, Turnen hat etwas mehr.\">10 % machen Judo. Wie viele sind das?", "§24", "240 : 10 = 24", ["10 % ist ein Zehntel."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9d.svg\" alt=\"Kreisdiagramm zu einem Sportverein: Fußball ein halber Kreis, Tanzen ein Viertel. Turnen und Judo teilen sich das letzte Viertel, Turnen hat etwas mehr.\">Wie viel Prozent turnen?", "§15|%", "100 − 50 − 25 − 10 = 15", ["Alle Teile zusammen sind 100 %. Fußball sind 50 %, Tanzen 25 % und Judo 10 %."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9d.svg\" alt=\"Kreisdiagramm zu einem Sportverein: Fußball ein halber Kreis, Tanzen ein Viertel. Turnen und Judo teilen sich das letzte Viertel, Turnen hat etwas mehr.\">Welche Aussage stimmt?", ["Beim Judo sind mehr als beim Turnen.", "*Beim Fußball sind doppelt so viele wie beim Tanzen.", "Mehr als ein Viertel turnt.", "Tanzen und Turnen sind zusammen die Hälfte."], "Fußball ist ein halber Kreis, Tanzen ein Viertel.", ["Vergleiche jedes Feld mit einem Viertelkreis."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9d.svg\" alt=\"Kreisdiagramm zu einem Sportverein: Fußball ein halber Kreis, Tanzen ein Viertel. Turnen und Judo teilen sich das letzte Viertel, Turnen hat etwas mehr.\">Der Teil für Tanzen hat am Mittelpunkt wie viel Grad?", "§90|°", "Ein Viertel von 360° sind 90°.", ["Der ganze Kreis hat 360°."]],
      ],
    },

    // ---------- 6: Dreisatz mit Tempo (mittel) ----------
    {
      titel: "Dreisatz mit Tempo", min: 8,
      info: "Such eine Zahl, die in beide Angaben passt. Dann geht es oft schneller als mit der Eins.",
      aufgaben: [
        ["Eine Maschine füllt in 4 Sekunden 6 Flaschen. Wie viele Sekunden braucht sie für 90 Flaschen?", "§60|s", "90 : 6 = 15 und 15 · 4 = 60", ["Wie oft passen 6 Flaschen in 90?"]],
        ["Lena ist mit dem Rad in 20 Minuten 6 km weit gekommen. Wie weit kommt sie in einer Stunde, wenn sie gleich schnell bleibt?", "§18|km", "Eine Stunde sind dreimal 20 Minuten: 3 · 6 = 18", ["Wie oft passen 20 Minuten in eine Stunde?"]],
        ["Ein Zug fährt 120 km in einer Stunde. Wie lange braucht er für 50 km?", "§25|min", "In 1 Minute fährt er 2 km. 50 : 2 = 25", ["Wie weit kommt er in einer Minute?"]],
        ["Eine Treppe mit 120 Stufen ist 24 m hoch. Auf einen Turm führen 400 solche Stufen. Wie hoch ist er?", "§80|m", "10 Stufen sind 2 m. 40 · 2 = 80", ["Wie hoch sind 10 Stufen?"]],
        ["Auf einer Karte mit dem Maßstab 1 : 25 000 sind zwei Orte 8 cm voneinander entfernt. Wie viele Kilometer sind das in Wirklichkeit?", "§2|km", "8 · 25 000 cm = 200 000 cm = 2000 m = 2 km", ["1 cm auf der Karte sind 25 000 cm, also 250 m."]],
      ],
    },

    // ---------- 7: Punkte im Diagramm (mittel) ----------
    {
      titel: "Punkte im Diagramm", min: 8,
      info: "Jeder Punkt ist ein Handy. Nach rechts wird es teurer, nach oben hält der Akku länger.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9e.svg\" alt=\"Punktdiagramm zu fünf Handys. Waagrecht der Preis in Euro, senkrecht wie viele Stunden der Akku hält. A: 150 Euro, 20 Stunden. B: 250 Euro, 30 Stunden. C: 250 Euro, 15 Stunden. D: 400 Euro, 25 Stunden. E: 450 Euro, 35 Stunden.\">Welche zwei Handys kosten gleich viel?", ["*B und C", "A und C", "D und E", "B und D"], "B und C liegen genau übereinander, beide kosten 250 €.", ["Gleicher Preis heißt: gleich weit rechts."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9e.svg\" alt=\"Punktdiagramm zu fünf Handys. Waagrecht der Preis in Euro, senkrecht wie viele Stunden der Akku hält. A: 150 Euro, 20 Stunden. B: 250 Euro, 30 Stunden. C: 250 Euro, 15 Stunden. D: 400 Euro, 25 Stunden. E: 450 Euro, 35 Stunden.\">Wie viele Stunden hält der Akku von Handy D?", "§25|h", "D liegt auf der Höhe 25.", ["Geh von D waagrecht zur Achse links."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9e.svg\" alt=\"Punktdiagramm zu fünf Handys. Waagrecht der Preis in Euro, senkrecht wie viele Stunden der Akku hält. A: 150 Euro, 20 Stunden. B: 250 Euro, 30 Stunden. C: 250 Euro, 15 Stunden. D: 400 Euro, 25 Stunden. E: 450 Euro, 35 Stunden.\">Jan sagt: „Je teurer, desto länger hält der Akku.“ Welche zwei Handys zeigen, dass das nicht immer stimmt?", ["A und B", "*B und D", "C und E", "A und E"], "D kostet mehr als B, aber der Akku hält kürzer.", ["Such ein teureres Handy, das tiefer liegt."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9e.svg\" alt=\"Punktdiagramm zu fünf Handys. Waagrecht der Preis in Euro, senkrecht wie viele Stunden der Akku hält. A: 150 Euro, 20 Stunden. B: 250 Euro, 30 Stunden. C: 250 Euro, 15 Stunden. D: 400 Euro, 25 Stunden. E: 450 Euro, 35 Stunden.\">Ein neues Handy F kostet doppelt so viel wie A. Der Akku hält so lange wie bei B. Welche Koordinaten hat der Punkt F?", "§(300|30)", "2 · 150 = 300 und 30 Stunden: F(300 | 30)", ["Der Preis steht an erster Stelle."]],
      ],
    },

    // ---------- 8: Schätzen (schwer) ----------
    {
      titel: "Schätzen", min: 9,
      info: "Beim Schätzen zählt dein Weg. Im Test musst du ihn aufschreiben.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9f.svg\" alt=\"Ein gelber Bus fährt über eine lange Brücke mit drei Pfeilern. Die Brücke ist ungefähr siebenmal so lang wie der Bus.\">Der Bus ist 12 m lang. Wie lang ist die Brücke ungefähr?", ["30 m", "250 m", "500 m", "*85 m"], "Der Bus passt etwa 7-mal auf die Brücke: 7 · 12 = 84", ["Miss den Bus mit zwei Fingern ab. Wie oft passt er auf die Brücke?"]],
        ["Vor einer Kasse steht eine 30 m lange Schlange. Wie viele Menschen sind das ungefähr?", ["10", "*60", "300", "1000"], "Jeder braucht etwa 50 cm: 30 m : 0,5 m = 60", ["Wie viel Platz braucht ein Mensch in der Schlange?"]],
        ["Wie weit kommst du ungefähr, wenn du 10 Minuten zu Fuß gehst?", ["80 m", "8 km", "80 km", "*800 m"], "Zu Fuß schaffst du etwa 5 km in einer Stunde. In 10 Minuten ist es ein Sechstel davon, also gut 800 m.", ["Wie weit kommst du in einer Stunde?"]],
        ["Ein Erwachsener sollte am Tag etwa 1,5 Liter trinken. Wie viele Gläser mit 250 ml sind das?", "§6", "1500 : 250 = 6", ["1,5 Liter = 1500 ml"]],
        ["Ein Wasserfall ist auf einem Foto 9 cm hoch. Davor steht eine Frau, die auf dem Foto 0,5 cm groß ist. Wie hoch ist der Wasserfall ungefähr?", ["*30 m", "9 m", "90 m", "300 m"], "9 : 0,5 = 18. Die Frau ist etwa 1,70 m groß: 18 · 1,7 ist ungefähr 30.", ["Wie oft passt die Frau in den Wasserfall?"]],
      ],
    },

    // ---------- 9: Muster und Anzahlen (schwer) ----------
    {
      titel: "Muster und Anzahlen", min: 9,
      info: "Zeichne die nächste Figur dazu. Dann siehst du, was neu ist.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9g.svg\" alt=\"Drei Treppen aus Quadraten. Die 1. Figur hat ein Quadrat, die 2. Figur drei, die 3. Figur sechs.\">Wie viele Quadrate hat die 4. Figur?", "§10", "1, 3, 6: Es kommen 2, dann 3, dann 4 dazu. 6 + 4 = 10", ["Wie viele Quadrate kommen von Figur zu Figur dazu?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9g.svg\" alt=\"Drei Treppen aus Quadraten. Die 1. Figur hat ein Quadrat, die 2. Figur drei, die 3. Figur sechs.\">Wie viele Quadrate hat die 6. Figur?", "§21", "10 + 5 + 6 = 21", ["Von der 4. zur 5. Figur kommen 5 dazu."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-9g.svg\" alt=\"Drei Treppen aus Quadraten. Die 1. Figur hat ein Quadrat, die 2. Figur drei, die 3. Figur sechs.\">Du hast 30 Quadrate. Reichen sie für die Figuren 1 bis 5 nebeneinander?", ["ja", "*nein"], "1 + 3 + 6 + 10 + 15 = 35. Es fehlen 5.", ["Zähle alle fünf Figuren zusammen."]],
        ["Im Kino hat die erste Reihe 14 Plätze. Jede Reihe dahinter hat 2 Plätze mehr. Wie viele Plätze haben die ersten fünf Reihen zusammen?", "§90", "14 + 16 + 18 + 20 + 22 = 90", ["Schreib die Plätze aller fünf Reihen auf."]],
        ["In einem Waggon sind 12 Reihen mit je 4 Plätzen. Ein Zug hat 7 solche Waggons. In zwei davon ist jeder zweite Platz besetzt, alle anderen sind voll. Wie viele Menschen sitzen im Zug?", "§288", "Ein Waggon hat 48 Plätze. 5 · 48 + 2 · 24 = 240 + 48 = 288", ["Wie viele Plätze hat ein Waggon?", "Fünf Waggons sind voll, zwei halb voll."]],
      ],
    },

    // ---------- 10: Rechnen und begründen (schwer) ----------
    {
      titel: "Rechnen und begründen", min: 9,
      info: "Rechne zuerst beide Seiten aus. Dann kannst du vergleichen.",
      aufgaben: [
        ["Zwei Erwachsene und drei Kinder zahlen im Freizeitpark 84 €. Kinder zahlen die Hälfte. Wie viel kostet eine Karte für Erwachsene?", "§24|€", "Drei Kinder kosten so viel wie 1,5 Erwachsene. Also 3,5 Karten: 84 : 3,5 = 24", ["Wie vielen Karten für Erwachsene entsprechen drei Kinderkarten?"]],
        ["Tarif A kostet 5 € im Monat und dazu 20 Cent für jede Minute. Tarif B kostet nur 40 Cent für jede Minute. Bei wie vielen Minuten sind beide gleich teuer?", "§25", "B ist je Minute 20 Cent teurer. 5 € : 0,20 € = 25", ["Um wie viel ist B bei jeder Minute teurer?", "Wann sind die 5 € von Tarif A wieder aufgeholt?"]],
        ["Tom hat dreimal so viele Sammelkarten wie Ben. Gibt er Ben 6 Stück, haben beide gleich viele. Wie viele hat Ben am Anfang?", "§6", "Tom hat 12 mehr als Ben, das sind zwei gleiche Teile: 12 : 2 = 6", ["Gibt Tom 6 ab, wird der Unterschied um 12 kleiner.", "Der Unterschied ist zweimal so groß wie das, was Ben hat."]],
        ["In Ort A leben 2000 Kinder, 500 sind in einem Sportverein. In Ort B leben 800 Kinder, 320 sind in einem Verein. Wo ist der Anteil größer?", ["in Ort A", "*in Ort B", "Er ist gleich groß."], "A: 500 von 2000 sind 25 %. B: 320 von 800 sind 40 %.", ["Rechne beide Anteile in Prozent aus."]],
        ["Beim Kauf von 3 T-Shirts ist das billigste umsonst. Lea nimmt welche für 15 €, 12 € und 9 €. Wie viel Prozent spart sie?", "§25|%", "Ohne Angebot sind es 36 €. Sie spart 9 €, das ist <span class=\"br\" role=\"img\" aria-label=\"9 durch 36\"><i>9</i><i>36</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span> = 25 %", ["Wie viel würden alle drei zusammen kosten?"]],
      ],
    },
  ],
});

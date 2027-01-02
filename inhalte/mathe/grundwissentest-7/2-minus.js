/* Grundwissentest Mathematik 7, Kachel 2: Minus, Klammern, Potenzen

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Minus, Klammern, Potenzen",
  bild: "bilder/mathe/gw7.svg",
  info: "Vorzeichen und Reihenfolge",
  material: "Papier und Stift. Kein Taschenrechner!",
  start: "Hier gehen die meisten Punkte durch ein vergessenes Minus verloren. Schreib jeden Schritt auf, auch wenn du ihn im Kopf kannst.",
  videos: [
    ["Alles auf einmal mit Minuszahlen", "0cgruufbGJ8", "4:34"],
    ["Plus und minus mit Minuszahlen", "4UJL1Epg9Nc", "5:36"],
    ["Mal mit Minuszahlen", "YkZbOV8IDr0", "3:51"],
    ["Geteilt mit Minuszahlen", "U9f1D3JuyDs", "3:23"],
    ["Potenzen", "zVgpglih04c", "5:14"],
  ],

  wissen: {
    text: [
      "<b>Zwei Zeichen hintereinander:</b> + (−3) wird zu − 3, und − (−3) wird zu + 3.",
      "<b>Mal und geteilt:</b> Gleiche Vorzeichen ergeben Plus, verschiedene ergeben Minus.",
      "<b>Reihenfolge:</b> Potenz, Klammer, Punkt, Strich. Sonst von links nach rechts.",
      "<b>Mit Klammer:</b> (−3)<sup>2</sup> = (−3) · (−3) = 9",
      "<b>Ohne Klammer:</b> −3<sup>2</sup> = −(3 · 3) = −9. Das Minus gehört nicht zur Potenz.",
      "<b>Gerade oder ungerade:</b> (−2)<sup>4</sup> = 16, aber (−2)<sup>3</sup> = −8. Bei einem ungeraden Exponenten bleibt das Minus.",
    ],
  },

  reihen: [
    // ---------- 1: Plus und minus (leicht) ----------
    {
      titel: "Plus und minus", min: 6,
      info: "Stell dir die Zahlengerade vor: Plus geht nach rechts, minus nach links.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-2a.svg\" alt=\"Zahlengerade von −8 bis 6 mit einem Strich für jede ganze Zahl\">Berechne:<span class=\"j-rechnung\">−7 + 4</span>", "§-3", "Von −7 gehst du 4 nach rechts und landest bei −3.", ["Starte bei −7. In welche Richtung geht es?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-2a.svg\" alt=\"Zahlengerade von −8 bis 6 mit einem Strich für jede ganze Zahl\">Berechne:<span class=\"j-rechnung\">5 − 9</span>", "§-4", "Von 5 gehst du 9 nach links und landest bei −4.", ["Starte bei 5 und geh nach links."]],
        ["Berechne:<span class=\"j-rechnung\">−3 − 6</span>", "§-9", "Von −3 noch 6 nach links: −9", ["Beide Zahlen gehen nach links. Es wird also noch kleiner."]],
        ["Berechne:<span class=\"j-rechnung\">4 + (−7)</span>", "§-3", "4 − 7 = −3", ["+ (−7) ist dasselbe wie − 7."]],
        ["Berechne:<span class=\"j-rechnung\">−2 − (−8)</span>", "§6", "−2 + 8 = 6", ["Minus minus wird zu plus."]],
        ["Berechne:<span class=\"j-rechnung\">−10 − (−3) + 5</span>", "§-2", "−10 + 3 + 5 = −2", ["Schreib die Aufgabe zuerst ohne Klammern auf."]],
      ],
    },

    // ---------- 2: Mal und geteilt (leicht) ----------
    {
      titel: "Mal und geteilt", min: 6,
      info: "Überlege zuerst das Vorzeichen, dann die Zahl.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">−6 · 7</span>", "§-42", "6 · 7 = 42. Verschiedene Vorzeichen: −42", ["Minus mal Plus ist Minus."]],
        ["Berechne:<span class=\"j-rechnung\">(−4) · (−9)</span>", "§36", "4 · 9 = 36. Gleiche Vorzeichen: 36", ["Minus mal Minus ist Plus."]],
        ["Berechne:<span class=\"j-rechnung\">45 : (−5)</span>", "§-9", "45 : 5 = 9. Verschiedene Vorzeichen: −9", ["Bei geteilt gilt dieselbe Regel wie bei mal."]],
        ["Berechne:<span class=\"j-rechnung\">(−72) : (−8)</span>", "§9", "72 : 8 = 9. Gleiche Vorzeichen: 9", ["Gleiche Vorzeichen ergeben Plus."]],
        ["Berechne:<span class=\"j-rechnung\">(−2) · 5 · (−3)</span>", "§30", "(−2) · 5 = −10 und −10 · (−3) = 30", ["Geh von links nach rechts vor."]],
        ["Welches Ergebnis ist negativ?", ["(−3) · (−8)", "*(−3) · 8", "(−24) : (−3)", "0 · (−8)"], "Nur bei (−3) · 8 sind die Vorzeichen verschieden. 0 mal etwas ist immer 0.", ["Wo sind die Vorzeichen verschieden?"]],
      ],
    },

    // ---------- 3: Punkt vor Strich (leicht) ----------
    {
      titel: "Punkt vor Strich", min: 6,
      info: "Unterstreiche zuerst, was mal oder geteilt ist.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">8 + 12 : 4</span>", "§11", "12 : 4 = 3, dann 8 + 3 = 11", ["Zuerst geteilt, dann plus."]],
        ["Berechne:<span class=\"j-rechnung\">3 − 2 · 6</span>", "§-9", "2 · 6 = 12, dann 3 − 12 = −9", ["Zuerst 2 · 6"]],
        ["Berechne:<span class=\"j-rechnung\">−4 + 3 · (−2)</span>", "§-10", "3 · (−2) = −6, dann −4 − 6 = −10", ["Was ist 3 · (−2)?"]],
        ["Berechne:<span class=\"j-rechnung\">18 : (−3) − 1</span>", "§-7", "18 : (−3) = −6, dann −6 − 1 = −7", ["Das Teilen kommt zuerst. Welches Vorzeichen hat das Ergebnis?"]],
        ["Berechne:<span class=\"j-rechnung\">5 · (−2) + 4 · 3</span>", "§2", "−10 + 12 = 2", ["Rechne beide Malaufgaben getrennt aus."]],
      ],
    },

    // ---------- 4: Klammern zuerst (mittel) ----------
    {
      titel: "Klammern zuerst", min: 7,
      info: "Rechne die Klammer aus und schreib den Rest noch einmal ab.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">5 + 4 · (3 − 8)</span>", "§-15", "3 − 8 = −5, dann 4 · (−5) = −20 und 5 − 20 = −15", ["In der Klammer kommt −5 heraus.", "Danach kommt mal, erst am Schluss plus."]],
        ["Berechne:<span class=\"j-rechnung\">−9 − (7 − 2)</span>", "§-14", "7 − 2 = 5, dann −9 − 5 = −14", ["In der Klammer kommt 5 heraus."]],
        ["Berechne:<span class=\"j-rechnung\">−(6 − 9) + 4</span>", "§7", "6 − 9 = −3, dann −(−3) = 3 und 3 + 4 = 7", ["In der Klammer kommt −3 heraus.", "Das Minus vor der Klammer macht daraus + 3."]],
        ["Berechne:<span class=\"j-rechnung\">(2 − 7) · (−3)</span>", "§15", "−5 · (−3) = 15", ["2 − 7 = −5"]],
        ["Berechne:<span class=\"j-rechnung\">30 : (4 − 10)</span>", "§-5", "4 − 10 = −6, dann 30 : (−6) = −5", ["4 − 10 = −6"]],
        ["Berechne:<span class=\"j-rechnung\">2 · [1 − (5 + 3)]</span>", "§-14", "Innen: 8. Dann 1 − 8 = −7 und 2 · (−7) = −14", ["Rechne von innen nach außen."]],
      ],
    },

    // ---------- 5: Potenzen mit Minus (mittel) ----------
    {
      titel: "Potenzen mit Minus", min: 7,
      info: "Schau genau hin: Steht das Minus in der Klammer oder davor?",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">(−5)<sup>2</sup></span>", "§25", "(−5) · (−5) = 25", ["Schreib zweimal (−5) auf."]],
        ["Berechne:<span class=\"j-rechnung\">−5<sup>2</sup></span>", "§-25", "−(5 · 5) = −25", ["Ohne Klammer gehört das Minus nicht zur Potenz."]],
        ["Berechne:<span class=\"j-rechnung\">(−4)<sup>3</sup></span>", "§-64", "(−4) · (−4) = 16 und 16 · (−4) = −64", ["Nimm zuerst zwei davon mal."]],
        ["Berechne:<span class=\"j-rechnung\">(−1)<sup>10</sup></span>", "§1", "Immer zwei ergeben zusammen 1. Bei zehn geht es genau auf: 1", ["10 ist eine gerade Zahl."]],
        ["Berechne:<span class=\"j-rechnung\">−2<sup>4</sup></span>", "§-16", "2 · 2 · 2 · 2 = 16, davor das Minus: −16", ["Ohne Klammer gehört das Minus nicht zur Potenz."]],
        ["Berechne:<span class=\"j-rechnung\">−3 + (−3)<sup>2</sup></span>", "§6", "(−3)<sup>2</sup> = 9, dann −3 + 9 = 6", ["Die Potenz kommt zuerst."]],
      ],
    },

    // ---------- 6: Was stimmt? (mittel) ----------
    {
      titel: "Was stimmt?", min: 7,
      info: "Rechne die Potenzen aus, bevor du dich entscheidest.",
      aufgaben: [
        ["Was weißt du über 2<sup>5</sup>?", ["*Es ist eine gerade Zahl.", "Es ist dasselbe wie 5^2.", "Es ist dasselbe wie 2 · 5.", "Es ist größer als 50."], "2<sup>5</sup> = 32. Das ist gerade, 5<sup>2</sup> ist 25 und 2 · 5 ist 10.", ["2 · 2 · 2 · 2 · 2"]],
        ["Welche Potenz ist am größten?", ["4^3", "*3^4", "2^6", "6^2"], "4<sup>3</sup> = 64, 3<sup>4</sup> = 81, 2<sup>6</sup> = 64 und 6<sup>2</sup> = 36", ["Rechne alle vier aus."]],
        ["Welche Zahl ist negativ?", ["(−6)^2", "*−6^2", "(−1)^8", "(−2)^4"], "−6<sup>2</sup> = −36. Bei den anderen steht das Minus in der Klammer, und der Exponent ist gerade.", ["Bei welcher Zahl steht das Minus nicht in der Klammer?"]],
        ["Welche Zahl muss man quadrieren, damit 144 herauskommt? Es gibt zwei davon.", "§12;-12", "12 · 12 = 144 und (−12) · (−12) = 144", ["12 · 12 = 144", "Auch Minus mal Minus ergibt Plus."]],
        ["Setz das richtige Zeichen ein:<span class=\"j-rechnung\">(−2)<sup>3</sup> ☐ −2<sup>3</sup></span>", ["<", "*=", ">"], "(−2)<sup>3</sup> = −8 und −2<sup>3</sup> = −8. Bei einem ungeraden Exponenten ist beides gleich.", ["Rechne beide Seiten aus."]],
      ],
    },

    // ---------- 7: Klammern setzen (mittel) ----------
    {
      titel: "Klammern setzen", min: 7,
      info: "Ohne Klammer stimmt die Rechnung nicht. Wo muss sie hin?",
      aufgaben: [
        ["<span class=\"j-rechnung\">3 · 7 − 2 = 15</span>", ["(3 · 7) − 2", "(3 · 7 − 2)", "*3 · (7 − 2)"], "3 · (7 − 2) = 3 · 5 = 15", ["15 ist 3 mal wie viel?"]],
        ["<span class=\"j-rechnung\">20 − 8 − 5 = 17</span>", ["(20 − 8) − 5", "(20 − 8 − 5)", "*20 − (8 − 5)"], "20 − (8 − 5) = 20 − 3 = 17", ["Wie viel musst du von 20 abziehen, damit 17 bleibt?"]],
        ["<span class=\"j-rechnung\">2 · 5 + 3 · 4 = 64</span>", ["(2 · 5 + 3) · 4", "2 · (5 + 3 · 4)", "*2 · (5 + 3) · 4"], "2 · 8 · 4 = 64. Die anderen ergeben 52 und 34.", ["64 = 2 · 8 · 4"]],
        ["<span class=\"j-rechnung\">4 − 10 : 2 = −3</span>", ["*(4 − 10) : 2", "4 − (10 : 2)", "(4 − 10 : 2)"], "(4 − 10) : 2 = −6 : 2 = −3", ["−3 ist die Hälfte von welcher Zahl?"]],
        ["<span class=\"j-rechnung\">5 − 3 · 2 + 1 = 6</span>", ["(5 − 3) · 2 + 1", "*(5 − 3) · (2 + 1)", "5 − 3 · (2 + 1)"], "2 · 3 = 6. Die anderen ergeben 5 und −4.", ["6 = 2 · 3"]],
      ],
    },

    // ---------- 8: Alles auf einmal (schwer) ----------
    {
      titel: "Alles auf einmal", min: 9,
      info: "Potenz, Klammer, Punkt, Strich. Schreib nach jedem Schritt alles Übrige noch einmal ab.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">−2 + 3<sup>2</sup> − (−4)</span>", "§11", "−2 + 9 + 4 = 11", ["3<sup>2</sup> = 9, und − (−4) ist + 4."]],
        ["Berechne:<span class=\"j-rechnung\">(−2)<sup>3</sup> + 5 · (−1)</span>", "§-13", "−8 + (−5) = −13", ["(−2)<sup>3</sup> = −8"]],
        ["Berechne:<span class=\"j-rechnung\">6 − (−3)<sup>2</sup> · 2</span>", "§-12", "(−3)<sup>2</sup> = 9, dann 9 · 2 = 18 und 6 − 18 = −12", ["Zuerst die Potenz, dann mal, dann minus."]],
        ["Berechne:<span class=\"j-rechnung\">−(4 − 7) · (−2)</span>", "§-6", "4 − 7 = −3, also −(−3) = 3 und 3 · (−2) = −6", ["In der Klammer kommt −3 heraus. Davor steht noch ein Minus."]],
        ["Berechne:<span class=\"j-rechnung\">(−6)<sup>2</sup> : (2 − 11)</span>", "§-4", "36 : (−9) = −4", ["(−6)<sup>2</sup> = 36 und 2 − 11 = −9"]],
        ["Berechne:<span class=\"j-rechnung\">−4<sup>2</sup> + (5 − 8)<sup>2</sup></span>", "§-7", "−16 + 9 = −7", ["−4<sup>2</sup> = −16, aber (−3)<sup>2</sup> = 9"]],
      ],
    },

    // ---------- 9: Fehler finden (schwer) ----------
    {
      titel: "Fehler finden", min: 8,
      info: "Jede Rechnung enthält genau einen Fehler. Wo steckt er?",
      aufgaben: [
        ["Tom rechnet:<span class=\"j-rechnung\">2 + 3 · (−4) = 5 · (−4) = −20</span>", ["*Er hat Strich vor Punkt gerechnet.", "Er hat das Vorzeichen vergessen.", "Er hat falsch malgenommen."], "Richtig: 3 · (−4) = −12, dann 2 − 12 = −10.", ["Was kommt zuerst: plus oder mal?"]],
        ["Lea rechnet:<span class=\"j-rechnung\">5 − (−3) = 5 − 3 = 2</span>", ["Sie hätte zuerst malnehmen müssen.", "*Aus minus minus muss plus werden.", "Sie hat falsch abgezogen."], "Richtig: 5 + 3 = 8", ["Was passiert mit zwei Minuszeichen hintereinander?"]],
        ["Jan rechnet:<span class=\"j-rechnung\">−6<sup>2</sup> = 36</span>", ["6^2 ist 12.", "Das Ergebnis muss gerade sein.", "*Das Minus gehört nicht zur Potenz."], "Ohne Klammer wird nur die 6 quadriert: −36", ["Steht das Minus in einer Klammer?"]],
        ["Mila rechnet:<span class=\"j-rechnung\">10 − 2 · (3 − 5) = 10 − 2 · 2 = 6</span>", ["Sie hätte zuerst 10 − 2 rechnen müssen.", "2 · 2 ist falsch.", "*In der Klammer kommt −2 heraus."], "Richtig: 10 − 2 · (−2) = 10 + 4 = 14", ["Rechne die Klammer nach."]],
        ["Ben rechnet:<span class=\"j-rechnung\">(−1)<sup>5</sup> = −5</span>", ["*Er hat −1 · 5 gerechnet.", "Das Ergebnis muss positiv sein.", "Er hat eine Klammer vergessen."], "(−1) · (−1) · (−1) · (−1) · (−1) = −1", ["Was bedeutet der Exponent 5?"]],
      ],
    },

    // ---------- 10: Temperatur, Konto, Aufzug (schwer) ----------
    {
      titel: "Temperatur, Konto, Aufzug", min: 8,
      info: "Schreib zu jeder Aufgabe zuerst die Rechnung auf.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-2b.svg\" alt=\"Haus mit Aufzug. Die Stockwerke gehen von 6 ganz oben bis −3 in der Tiefgarage. Der Aufzug steht im Stockwerk −2.\">Der Aufzug steht im Stockwerk −2. Er fährt 7 Stockwerke nach oben und dann 3 nach unten. Wo ist er jetzt?", "§2", "−2 + 7 − 3 = 2", ["Nach oben heißt plus, nach unten heißt minus."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/g7-2b.svg\" alt=\"Haus mit Aufzug. Die Stockwerke gehen von 6 ganz oben bis −3 in der Tiefgarage. Der Aufzug steht im Stockwerk −2.\">Wie viele Stockwerke fährt der Aufzug vom untersten bis zum obersten?", "§9", "Von −3 bis 0 sind es 3, von 0 bis 6 noch 6: 6 − (−3) = 9", ["Zähl von −3 bis 0 und von 0 bis 6."]],
        ["Am Morgen hat es −6 °C. Bis Mittag steigt die Temperatur um 9 Grad, bis zum Abend fällt sie um 5 Grad. Wie viel Grad hat es dann?", "§-2|°C", "−6 + 9 − 5 = −2", ["Wie warm ist es am Mittag?"]],
        ["In fünf Nächten hatte es −4 °C, −1 °C, 2 °C, −5 °C und −2 °C. Wie hoch war die Temperatur im Durchschnitt?", "§-2|°C", "Die Summe ist −4 − 1 + 2 − 5 − 2 = −10. Geteilt durch 5 sind es −2.", ["Zähle alle fünf zusammen und teile durch 5."]],
        ["Auf Lenas Konto sind 35 €. Sie bezahlt damit dreimal 15 €. Wie viel Geld steht danach auf dem Konto?", "§-10|€", "35 − 3 · 15 = 35 − 45 = −10", ["Wie viel bezahlt sie insgesamt?"]],
        ["Ein Taucher ist 18 m unter der Wasseroberfläche. Er steigt in jeder Minute 4 m nach oben. Wo ist er nach 3 Minuten? Schreib die Höhe mit Vorzeichen.", "§-6|m", "−18 + 3 · 4 = −18 + 12 = −6", ["Unter Wasser sind die Höhen negativ. Er startet bei −18."]],
      ],
    },
  ],
});

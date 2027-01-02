/* Jahrgangsstufentest Mathematik 6, Kachel 3: Ganze Zahlen

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Ganze Zahlen",
  bild: "bilder/mathe/ganz.svg",
  info: "Rechnen mit Plus und Minus",
  material: "Papier und Stift. Kein Taschenrechner!",
  start: "Zeichne dir bei plus und minus eine Zahlengerade an den Rand. Plus geht nach rechts, minus geht nach links.",
  videos: [
    ["Ganze Zahlen anordnen", "ly9XOMn5p_k", "2:48"],
    ["Addieren", "RMJgqtiyQ0A", "4:50"],
    ["Subtrahieren", "SaUOfRDRk60", "4:42"],
    ["Kurz geschrieben: Beispiele", "4UJL1Epg9Nc", "5:36"],
    ["Multiplizieren", "YkZbOV8IDr0", "3:51"],
    ["Dividieren", "U9f1D3JuyDs", "3:23"],
  ],

  wissen: {
    text: [
      "<b>Zahlengerade:</b> Weiter links ist kleiner: −9 < −4. Der Betrag ist der Abstand zur 0: |−9| = 9",
      "<b>Plus und minus:</b> Starte bei der ersten Zahl. Plus geht nach rechts, minus nach links: −8 + 13 = 5 und −8 − 3 = −11",
      "<b>Zwei Zeichen hintereinander:</b> + (−3) wird − 3, und − (−3) wird + 3",
      "<b>Mal und geteilt:</b> Gleiche Vorzeichen ergeben plus, verschiedene ergeben minus: −6 · (−7) = 42, aber −6 · 7 = −42",
      "<b>Minus und Quadrat:</b> −5<sup>2</sup> = −25, aber (−5)<sup>2</sup> = 25",
      "<b>Mitte zwischen zwei Zahlen:</b> Nimm den halben Abstand und geh damit von einer Zahl zur anderen.",
    ],
  },

  reihen: [
    // ---------- 1: Auf der Zahlengeraden (leicht) ----------
    {
      titel: "Auf der Zahlengeraden", min: 6,
      info: "Schau zuerst, wie viel ein Abschnitt wert ist.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-3a.svg\" alt=\"Zahlengerade mit einem Strich für jede ganze Zahl. Beschriftet sind −5, 0 und 5. Der Pfeil A zeigt auf den dritten Strich links von −5, der Pfeil B auf den zweiten Strich links von der 0.\">Welche Zahl gehört zu A?", "§-8", "Drei Schritte links von −5: −8", ["Von −5 aus sind es drei Schritte nach links."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-3a.svg\" alt=\"Zahlengerade mit einem Strich für jede ganze Zahl. Beschriftet sind −5, 0 und 5. Der Pfeil A zeigt auf den dritten Strich links von −5, der Pfeil B auf den zweiten Strich links von der 0.\">Welche Zahl gehört zu B?", "§-2", "Zwei Schritte links von der 0: −2", ["Zähle von der 0 aus nach links."]],
        ["Welche Zahl ist am kleinsten?", ["*−12", "−3", "0", "5"], "−12 liegt am weitesten links.", ["Welche Zahl liegt auf der Zahlengeraden ganz links?"]],
        ["Wie heißt der Nachfolger von −40?", "§-39", "Eins weiter rechts: −40 + 1 = −39", ["Der Nachfolger steht eins weiter rechts."]],
        ["Wie heißt der Vorgänger von −99?", "§-100", "Eins weiter links: −99 − 1 = −100", ["Der Vorgänger steht eins weiter links."]],
      ],
    },

    // ---------- 2: Plus und minus (leicht) ----------
    {
      titel: "Plus und minus", min: 7,
      info: "Plus geht nach rechts, minus geht nach links.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">−8 + 13</span>", "§5", "Von −8 acht Schritte bis zur 0, dann noch 5 weiter: 5", ["Von −8 gehst du 13 Schritte nach rechts."]],
        ["Berechne:<span class=\"j-rechnung\">6 − 15</span>", "§-9", "Von 6 sechs Schritte bis zur 0, dann noch 9 weiter: −9", ["Du ziehst mehr ab, als da ist."]],
        ["Berechne:<span class=\"j-rechnung\">−12 − 9</span>", "§-21", "Beide führen nach links: 12 + 9 = 21, also −21", ["Von −12 gehst du noch weiter nach links."]],
        ["Berechne:<span class=\"j-rechnung\">−30 + 12</span>", "§-18", "30 − 12 = 18, und die 30 hat den größeren Betrag: −18", ["Du kommst nicht bis zur 0."]],
        ["Berechne:<span class=\"j-rechnung\">24 − 50</span>", "§-26", "50 − 24 = 26, also −26", ["Ist das Ergebnis positiv oder negativ?"]],
        ["Berechne:<span class=\"j-rechnung\">−2450 + 1450</span>", "§-1000", "2450 − 1450 = 1000, also −1000", ["Rechne zuerst ohne Vorzeichen: 2450 − 1450"]],
      ],
    },

    // ---------- 3: Mal und geteilt (leicht) ----------
    {
      titel: "Mal und geteilt", min: 6,
      info: "Rechne zuerst ohne Vorzeichen. Dann überlegst du: plus oder minus?",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">−6 · 7</span>", "§-42", "6 · 7 = 42, verschiedene Vorzeichen: −42", ["Eine Zahl ist negativ, eine positiv."]],
        ["Berechne:<span class=\"j-rechnung\">(−9) · (−5)</span>", "§45", "9 · 5 = 45, gleiche Vorzeichen: 45", ["Minus mal Minus ergibt Plus."]],
        ["Berechne:<span class=\"j-rechnung\">56 : (−8)</span>", "§-7", "56 : 8 = 7, verschiedene Vorzeichen: −7", ["Bei geteilt gilt dieselbe Regel wie bei mal."]],
        ["Berechne:<span class=\"j-rechnung\">−100 : (−4)</span>", "§25", "100 : 4 = 25, gleiche Vorzeichen: 25", ["Beide Zahlen sind negativ."]],
        ["Berechne:<span class=\"j-rechnung\">−5 · 4 · 20</span>", "§-400", "5 · 20 = 100 und 100 · 4 = 400. Ein Minuszeichen bleibt: −400", ["Rechne zuerst 5 · 20."]],
        ["Berechne:<span class=\"j-rechnung\">(−2) · (−2) · (−2)</span>", "§-8", "(−2) · (−2) = 4 und 4 · (−2) = −8", ["Immer zwei Minuszeichen heben sich auf. Eines bleibt übrig."]],
      ],
    },

    // ---------- 4: Temperatur und Konto (mittel) ----------
    {
      titel: "Temperatur und Konto", min: 7,
      info: "Mach dir eine Skizze: eine Zahlengerade, die nach oben geht.",
      aufgaben: [
        ["Am Morgen hat es −7 °C, am Mittag 5 °C. Um wie viel Grad ist es wärmer geworden?", "§12", "Von −7 bis 0 sind es 7, dann noch 5: 12", ["Geh zuerst bis zur 0."]],
        ["In einer Eishalle hat es −4 °C. Draußen ist es 21 Grad wärmer. Wie warm ist es draußen?", "§17|°C", "−4 + 21 = 17", ["Wärmer heißt: nach oben, also plus."]],
        ["Eine Tiefkühltruhe hat −20 °C. Der Strom fällt aus, und alle 10 Minuten wird es 4 Grad wärmer. Welche Temperatur hat sie nach 30 Minuten?", "§-8|°C", "30 Minuten sind dreimal 10 Minuten: 3 · 4 = 12. Dann −20 + 12 = −8", ["Wie oft wird es in 30 Minuten um 4 Grad wärmer?"]],
        ["Auf einem Konto sind −45 €. Dann werden 60 € eingezahlt. Wie viel Geld ist jetzt auf dem Konto?", "§15|€", "−45 + 60 = 15", ["Zuerst werden die Schulden ausgeglichen."]],
        ["Ein Taucher ist 18 m unter der Wasseroberfläche. Über ihm fliegt eine Möwe 7 m über dem Wasser. Wie viele Meter liegen zwischen den beiden?", "§25|m", "Von −18 bis 0 sind es 18 m, bis zur Möwe noch 7 m: 25", ["Der Taucher ist bei −18, die Möwe bei 7."]],
      ],
    },

    // ---------- 5: Klammern weg (mittel) ----------
    {
      titel: "Klammern weg", min: 7,
      info: "Aus − (−3) wird + 3, aus + (−3) wird − 3.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">5 − (−3)</span>", "§8", "5 + 3 = 8", ["Zwei Minuszeichen hintereinander werden zu Plus."]],
        ["Berechne:<span class=\"j-rechnung\">−4 + (−6)</span>", "§-10", "−4 − 6 = −10", ["Aus + (−6) wird − 6."]],
        ["Berechne:<span class=\"j-rechnung\">−10 − (−15)</span>", "§5", "−10 + 15 = 5", ["Aus − (−15) wird + 15."]],
        ["Berechne:<span class=\"j-rechnung\">8 + (−12) − (−1)</span>", "§-3", "8 − 12 + 1 = −3", ["Schreib zuerst alles ohne Klammern auf."]],
        ["Welche Rechnung hat ein anderes Ergebnis als die anderen drei?", ["−7 + (−3)", "−7 − 3", "−3 − 7", "*−7 − (−3)"], "−7 − (−3) = −7 + 3 = −4. Die anderen drei ergeben −10.", ["Schreib alle Rechnungen ohne Klammern."]],
      ],
    },

    // ---------- 6: Alles gemischt (mittel) ----------
    {
      titel: "Alles gemischt", min: 8,
      info: "Auch mit negativen Zahlen gilt PoKlaPS: Potenz, Klammer, Punkt, Strich.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">−4 · 5 + 12</span>", "§-8", "−20 + 12 = −8", ["Punkt vor Strich: zuerst −4 · 5"]],
        ["Berechne:<span class=\"j-rechnung\">3 − 5 · 4</span>", "§-17", "3 − 20 = −17", ["Zuerst 5 · 4 = 20."]],
        ["Berechne:<span class=\"j-rechnung\">(4 − 9) · 3</span>", "§-15", "−5 · 3 = −15", ["Die Klammer zuerst: 4 − 9"]],
        ["Berechne. Achtung, hier steht keine Klammer.<span class=\"j-rechnung\">−6<sup>2</sup></span>", "§-36", "Nur die 6 wird quadriert: −(6 · 6) = −36", ["Rechne zuerst 6<sup>2</sup>, dann kommt das Minus davor."]],
        ["Berechne:<span class=\"j-rechnung\">(−6)<sup>2</sup></span>", "§36", "(−6) · (−6) = 36", ["Jetzt gehört das Minus mit in die Potenz."]],
        ["Berechne:<span class=\"j-rechnung\">−2 · (3 − 8) − 1</span>", "§9", "−2 · (−5) = 10 und 10 − 1 = 9", ["In der Klammer kommt −5 heraus."]],
      ],
    },

    // ---------- 7: Zahlengerade mit großen Schritten (mittel) ----------
    {
      titel: "Zahlengerade mit großen Schritten", min: 8,
      info: "Zähle zuerst, wie viele Abschnitte zwischen zwei beschrifteten Strichen liegen.",
      aufgaben: [
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-3b.svg\" alt=\"Zahlengerade, beschriftet sind −300, −200 und −100. Dazwischen liegen immer vier Abschnitte. Der Pfeil C zeigt auf den zweiten Strich rechts von −200, der Pfeil D auf den vierten Strich rechts von −100, der Pfeil E auf den sechsten Strich rechts von −100.\">Wie viel ist ein Abschnitt wert?", "§25", "Zwischen −300 und −200 liegen 4 Abschnitte: 100 : 4 = 25", ["Von −300 bis −200 sind es 100."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-3b.svg\" alt=\"Zahlengerade, beschriftet sind −300, −200 und −100. Dazwischen liegen immer vier Abschnitte. Der Pfeil C zeigt auf den zweiten Strich rechts von −200, der Pfeil D auf den vierten Strich rechts von −100, der Pfeil E auf den sechsten Strich rechts von −100.\">Welche Zahl gehört zu C?", "§-150", "Zwei Abschnitte rechts von −200: −200 + 50 = −150", ["Ein Abschnitt ist 25 wert."]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-3b.svg\" alt=\"Zahlengerade, beschriftet sind −300, −200 und −100. Dazwischen liegen immer vier Abschnitte. Der Pfeil C zeigt auf den zweiten Strich rechts von −200, der Pfeil D auf den vierten Strich rechts von −100, der Pfeil E auf den sechsten Strich rechts von −100.\">Welche Zahl gehört zu D?", "§0", "Vier Abschnitte rechts von −100: −100 + 100 = 0", ["Wie viele Abschnitte sind es von −100 bis D?"]],
        ["<img class=\"fragebild\" src=\"bilder/pruefung/j6-3b.svg\" alt=\"Zahlengerade, beschriftet sind −300, −200 und −100. Dazwischen liegen immer vier Abschnitte. Der Pfeil C zeigt auf den zweiten Strich rechts von −200, der Pfeil D auf den vierten Strich rechts von −100, der Pfeil E auf den sechsten Strich rechts von −100.\">Welche Zahl gehört zu E?", "§50", "Sechs Abschnitte rechts von −100: −100 + 150 = 50", ["E liegt rechts von der 0."]],
        ["Auf einer Zahlengeraden sind −1800 und −600 genau 6 Abschnitte auseinander. Wie viele Abschnitte sind es von −600 bis zur 0?", "§3", "1200 : 6 = 200 je Abschnitt, und 600 : 200 = 3", ["Wie viel ist ein Abschnitt wert?"]],
      ],
    },

    // ---------- 8: Lücken füllen (schwer) ----------
    {
      titel: "Lücken füllen", min: 9,
      info: "Rechne rückwärts oder probiere auf der Zahlengeraden.",
      aufgaben: [
        ["<span class=\"j-rechnung\">−17 + ☐ = −5</span>", "§12", "Von −17 bis −5 sind es 12 Schritte nach rechts.", ["Wie viele Schritte sind es von −17 bis −5?"]],
        ["<span class=\"j-rechnung\">6 − ☐ = −10</span>", "§16", "Von 6 bis −10 sind es 16 Schritte nach links.", ["Zuerst 6 Schritte bis zur 0. Und dann?"]],
        ["<span class=\"j-rechnung\">☐ · (−4) = 36</span>", "§-9", "36 : (−4) = −9", ["Welches Vorzeichen muss die Zahl haben, damit Plus herauskommt?"]],
        ["<span class=\"j-rechnung\">☐ : (−3) = −12</span>", "§36", "−12 · (−3) = 36", ["Das Gegenteil von geteilt ist mal."]],
        ["<span class=\"j-rechnung\">−50 · ☐ + 200 = 50</span>", "§3", "Vor dem Addieren müssen es −150 sein. −50 · 3 = −150, also 3", ["Was muss bei −50 · ☐ herauskommen, damit mit + 200 noch 50 übrig sind?"]],
      ],
    },

    // ---------- 9: Mitte und Abstand (schwer) ----------
    {
      titel: "Mitte und Abstand", min: 9,
      info: "Der Abstand ist immer positiv.",
      aufgaben: [
        ["Wie weit sind −35 und 48 voneinander entfernt?", "§83", "35 + 48 = 83", ["Geh zuerst von −35 bis zur 0, dann weiter bis 48."]],
        ["Welche Zahl liegt genau in der Mitte zwischen −9 und 3?", "§-3", "Der Abstand ist 12, die Hälfte 6: −9 + 6 = −3", ["Wie groß ist der Abstand? Nimm die Hälfte."]],
        ["Welche Zahl liegt genau in der Mitte zwischen −20 und −4?", "§-12", "Der Abstand ist 16, die Hälfte 8: −20 + 8 = −12", ["Der Abstand ist 16."]],
        ["Die Mitte zwischen zwei Zahlen ist −2. Die eine Zahl ist 5. Wie heißt die andere?", "§-9", "Von 5 bis −2 sind es 7 Schritte nach links. Noch einmal 7 Schritte: −9", ["Auf der anderen Seite der Mitte ist es genauso weit."]],
        ["Auf dem Merkur sind es am Tag bis zu 430 °C, in der Nacht −180 °C. Wie groß ist der Unterschied?", "§610", "180 + 430 = 610", ["Geh zuerst von −180 bis zur 0."]],
      ],
    },

    // ---------- 10: Vorzeichen knobeln (schwer) ----------
    {
      titel: "Vorzeichen knobeln", min: 9,
      info: "Achte darauf, wie viele Minuszeichen zusammenkommen.",
      aufgaben: [
        ["Setz ein einziges Minuszeichen, damit die Rechnung stimmt.<span class=\"j-rechnung\">8 · 4 + 50 = 18</span>", ["8 · 4 + (−50) = 18", "−(8 · 4 + 50) = 18", "*−8 · 4 + 50 = 18"], "−8 · 4 = −32 und −32 + 50 = 18", ["Rechne alle drei aus."]],
        ["Du hast die Zahlen −7, −4, 3 und 6. Nimm zwei davon mal. Wie heißt das größte Ergebnis?", "§28", "−7 · (−4) = 28, aber 3 · 6 ist nur 18", ["Vergleiche auch das Produkt der beiden negativen Zahlen."]],
        ["Du hast die Zahlen −7, −4, 3 und 6. Nimm zwei davon mal. Wie heißt das kleinste Ergebnis?", "§-42", "−7 · 6 = −42", ["Das Ergebnis soll negativ sein, aber ohne Vorzeichen möglichst groß."]],
        ["Fünf negative Zahlen werden miteinander malgenommen. Wie ist das Ergebnis?", ["positiv", "0", "Das kann man nicht sagen.", "*negativ"], "Zwei Minuszeichen heben sich auf, noch zwei heben sich auf, eines bleibt übrig.", ["Probiere es mit fünfmal −1."]],
        ["Zwei ganze Zahlen haben die Summe −1 und das Produkt −12. Wie heißen sie?", "§-4;3", "−4 + 3 = −1 und −4 · 3 = −12", ["Eine Zahl ist positiv, eine negativ.", "Welche zwei Zahlen ergeben malgenommen 12? Der Unterschied ist 1."]],
      ],
    },
  ],
});

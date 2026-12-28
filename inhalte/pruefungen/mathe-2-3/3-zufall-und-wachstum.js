/* Prüfungstraining Mathematik II/III, Kachel 3: Teil B: Zufall und Wachstum

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner darüber. */

PRUEFUNG_M2.push({
  titel: "Teil B: Zufall und Wachstum",
  bild: "bilder/pruefung/k-m2-3.svg",
  info: "Baumdiagramm mit Prozent, Wachstum und Zerfall",
  material: "Formelsammlung, Taschenrechner, Geodreieck, Papier und Stift",
  start: "Die beiden kürzeren Aufgaben in Teil B drehen sich oft um ein Baumdiagramm und um Wachstum. Hier rechnest du beides mit dem Taschenrechner durch.",

  wissen: {
    text: [
      "<b>Pfadregeln:</b> Entlang eines Pfads multiplizieren. Mehrere passende Pfade addieren. An jeder Verzweigung ergeben die Wahrscheinlichkeiten zusammen 100 %.",
      "<b>Gegenteil:</b> Bei „mindestens einmal“ rechnest du zuerst „keinmal“ aus und ziehst das von 100 % ab.",
      "<b>Wachstum in Prozent:</b> y = y₀ · q<sup>x</sup>. Bei 15 % Zunahme ist q = 1 + 0,15 = 1,15. Bei 15 % Abnahme ist q = 1 − 0,15 = 0,85.",
      "<b>Nach x auflösen:</b> Aus q<sup>x</sup> = 5 wird x = log 5 : log q.",
      "<b>Nach q auflösen:</b> Aus q³ = 2 wird q = ³√2.",
      "<b>Runden:</b> Rechne im Taschenrechner mit allen Stellen weiter und runde erst am Ende auf zwei Stellen nach dem Komma.",
    ],
  },

  reihen: [
    // ---------- 1: Das E-Bike wird älter (leicht) ----------
    {
      titel: "Das E-Bike wird älter", min: 9,
      bild: "m2-3c.svg",
      alt: "Fallende Kurve: Der Wert des E-Bikes beginnt bei 3200 Euro und sinkt jedes Jahr weniger stark.",
      info: "<b>Angabe:</b> Ein E-Bike kostet neu 3200 €. Es verliert jedes Jahr 18 % an Wert.",
      aufgaben: [
        ["Mit welchem Faktor q ändert sich der Wert jedes Jahr?", "§0,82", "Es bleiben 100 % − 18 % = 82 % übrig, also q = 0,82", ["Wie viel Prozent bleiben nach einem Jahr übrig?"]],
        ["Wie viel ist das E-Bike nach einem Jahr noch wert?", "§2624|€", "3200 · 0,82 = 2624", ["Multipliziere den alten Wert mit q."]],
        ["Gib die Gleichung der Funktion an. x ist die Zahl der Jahre, y der Wert in Euro.", "§y=3200·0,82^x", "Anfangswert mal Faktor hoch x: y = 3200 · 0,82<sup>x</sup>", ["y = Anfangswert · q hoch x"]],
        ["Wie viel ist es nach 5 Jahren noch wert?", "§≈1186,37|€", "y = 3200 · 0,82⁵ = 1186,37", ["Setz x = 5 ein."]],
        ["Nach wie vielen vollen Jahren ist es zum ersten Mal weniger als 1000 € wert?", "§6|Jahre", "0,82<sup>x</sup> = 1000 : 3200 = 0,3125, also x = log 0,3125 : log 0,82 ≈ 5,86. Also nach 6 Jahren.", ["3200 · 0,82<sup>x</sup> = 1000. Teile zuerst durch 3200.", "x = log 0,3125 : log 0,82. Dann aufrunden."]],
      ],
    },

    // ---------- 2: Algen im See (leicht) ----------
    {
      titel: "Algen im See", min: 12,
      bild: "m2-3b.svg",
      alt: "Wachstumskurve: Die Algenfläche beginnt bei 40 Quadratmetern und wächst immer schneller. Eine rote Linie markiert 200 Quadratmeter.",
      info: "<b>Angabe:</b> Eine Algenfläche ist am Anfang 40 m² groß. Sie wächst jede Woche um 15 %. x ist die Zahl der Wochen, y die Fläche in m².",
      aufgaben: [
        ["Mit welchem Faktor q wächst die Fläche jede Woche?", "§1,15", "q = 1 + 15/100 = 1,15", ["Nach einer Woche sind es 115 % der alten Fläche."]],
        ["Gib die Gleichung der Funktion an.", "§y=40·1,15^x", "y = 40 · 1,15<sup>x</sup>. Der Anfangswert steht vorne, der Faktor wird mit x hoch genommen.", ["y = Anfangswert · Faktor hoch x"]],
        ["Wie groß ist die Fläche nach 6 Wochen? Runde auf zwei Stellen nach dem Komma.", "§≈92,52|m²", "y = 40 · 1,15⁶ = 92,52", ["Setz x = 6 ein. Im Taschenrechner: 40 · 1,15 hoch 6"]],
        ["Nach wie vielen ganzen Wochen sind es zum ersten Mal mehr als 200 m²?", "§12|Wochen", "40 · 1,15<sup>x</sup> = 200, also 1,15<sup>x</sup> = 5 und x = log 5 : log 1,15 ≈ 11,52. Nach 12 vollen Wochen sind es zum ersten Mal mehr.", ["Teile 200 durch 40: 1,15<sup>x</sup> = 5", "x = log 5 : log 1,15. Überleg dann, ob du auf- oder abrunden musst."]],
        ["Um wie viel Prozent ist die Fläche nach 4 Wochen insgesamt gewachsen?", "§≈74,90|%", "1,15⁴ = 1,749, also sind es 174,90 % der Anfangsfläche. Zuwachs: 74,90 %. Einfach 4 · 15 % zu rechnen, wäre falsch.", ["Berechne zuerst 1,15⁴.", "Zieh 1 ab (das ist die Anfangsfläche) und rechne in Prozent um."]],
      ],
    },

    // ---------- 3: Fahrradkontrolle (leicht) ----------
    {
      titel: "Fahrradkontrolle", min: 9,
      bild: "m2-3a.svg",
      alt: "Baumdiagramm: Jungen 64 Prozent, Mädchen Fragezeichen, dahinter jeweils o für Licht in Ordnung und k für kaputt",
      info: "<b>Angabe:</b> Bei einer Fahrradkontrolle gehören 64 % der Räder Jungen (J), der Rest Mädchen (M). Bei 25 % der Jungenräder und bei 15 % der Mädchenräder ist das Licht kaputt (k).",
      aufgaben: [
        ["Wie groß ist der Anteil der Mädchenräder?", "§36|%", "100 % − 64 % = 36 %", ["Die beiden Äste ergeben zusammen 100 %."]],
        ["Wie viel Prozent aller Räder sind Jungenräder mit kaputtem Licht?", "§16|%", "0,64 · 0,25 = 0,16 = 16 %", ["Pfad J und k: Multipliziere 0,64 und 0,25."]],
        ["Mit welcher Wahrscheinlichkeit ist das Licht bei einem zufällig gewählten Rad kaputt?", "§≈21,40|%", "0,64 · 0,25 + 0,36 · 0,15 = 0,16 + 0,054 = 0,214 = 21,40 %", ["Es gibt zwei Pfade, die mit k enden.", "0,64 · 0,25 + 0,36 · 0,15"]],
        ["Es werden 350 Räder kontrolliert. Mit etwa wie vielen kaputten Lichtern ist zu rechnen?", "§75", "350 · 0,214 = 74,9, also rund 75", ["Multipliziere die Anzahl mit der Wahrscheinlichkeit. Runde auf eine ganze Zahl."]],
      ],
    },

    // ---------- 4: Luftdruck in den Bergen (mittel) ----------
    {
      titel: "Luftdruck in den Bergen", min: 10,
      info: "<b>Angabe:</b> Auf Meereshöhe beträgt der Luftdruck etwa 1013 hPa. Mit jedem Kilometer Höhe sinkt er um etwa 12 %. x ist die Höhe in km.",
      aufgaben: [
        ["Mit welchem Faktor q ändert sich der Luftdruck pro Kilometer?", "§0,88", "q = 1 − 0,12 = 0,88", ["Es bleiben 88 % übrig."]],
        ["Wie hoch ist der Luftdruck auf der Zugspitze, also in rund 3 km Höhe?", "§≈690,33|hPa", "y = 1013 · 0,88³ = 690,33", ["y = 1013 · 0,88<sup>x</sup> mit x = 3"]],
        ["Und auf dem Mount Everest in rund 8,8 km Höhe?", "§≈328,89|hPa", "y = 1013 · 0,88<sup>8,8</sup> = 328,89", ["Für x darfst du auch eine Kommazahl einsetzen."]],
        ["In welcher Höhe ist der Luftdruck nur noch halb so groß wie auf Meereshöhe?", "§≈5,42|km", "0,88<sup>x</sup> = 0,5, also x = log 0,5 : log 0,88 = 5,42", ["Die Hälfte heißt: 0,88<sup>x</sup> = 0,5", "x = log 0,5 : log 0,88"]],
        ["Auf einem Gipfel misst eine Bergsteigerin 600 hPa. Wie hoch steht sie ungefähr?", "§≈4,10|km", "0,88<sup>x</sup> = 600 : 1013 = 0,5923, also x = log 0,5923 : log 0,88 = 4,10", ["1013 · 0,88<sup>x</sup> = 600. Teile zuerst durch 1013."]],
      ],
    },

    // ---------- 5: Wer fährt mit dem Bus? (mittel) ----------
    {
      titel: "Wer fährt mit dem Bus?", min: 12,
      schritte: [
        {
          art: "tabelle", titel: "Wer fährt mit dem Bus?",
          info: "<b>Angabe:</b> 200 Jugendliche wurden gefragt, 110 davon sind Mädchen. 66 Mädchen und 45 Jungen fahren mit dem Bus zur Schule. Ergänze die Tabelle.",
          kopf: ["", "mit Bus", "ohne Bus", "zusammen"],
          zeilen: [
            ["Mädchen", "66", "[[44]]", "110"],
            ["Jungen", "45", "[[45]]", "[[90]]"],
            ["zusammen", "[[111]]", "[[89]]", "200"],
          ],
          hilfe: [
            "In jeder Zeile und jeder Spalte ergeben die ersten beiden Zahlen zusammen die dritte.",
            "Fang mit den Jungen an: 200 − 110",
          ],
        },
        {
          info: "66 von 110 Mädchen und 45 von 90 Jungen fahren mit dem Bus. Insgesamt sind es 111 von 200.",
          aufgaben: [
            ["Wie viel Prozent aller Befragten fahren mit dem Bus?", "§55,5|%", "111 : 200 = 0,555 = 55,5 %", ["Teile die Zahl der Busfahrer durch die Zahl aller Befragten."]],
            ["Wer fährt häufiger mit dem Bus?", ["*Mädchen: 60 % gegen 50 %", "Jungen: 50 % gegen 40 %", "beide gleich oft"], "Mädchen: 66 : 110 = 0,6. Jungen: 45 : 90 = 0,5.", ["Vergleiche Anteile, nicht Anzahlen. Teile durch die Zahl der Mädchen und der Jungen."]],
            ["Eine Person steigt aus dem Bus. Mit welcher Wahrscheinlichkeit ist es ein Mädchen?", "§≈59,46|%", "Es zählen nur die 111 Busfahrer: 66 : 111 = 0,5946 = 59,46 %", ["Betrachte nur noch die Spalte „mit Bus“."]],
            ["Zwei der 200 Befragten werden zufällig ausgewählt. Mit welcher Wahrscheinlichkeit fahren beide mit dem Bus?", "§≈30,68|%", "<span class=\"br\" role=\"img\" aria-label=\"111 durch 200\"><i>111</i><i>200</i></span> · <span class=\"br\" role=\"img\" aria-label=\"110 durch 199\"><i>110</i><i>199</i></span> = 0,3068 = 30,68 %. Beim zweiten Mal ist eine Person weniger da.", ["Die erste Person wird nicht noch einmal ausgewählt. Wie viele bleiben übrig?"]],
          ],
        },
      ],
    },

    // ---------- 6: Zwei Sparangebote (mittel) ----------
    {
      titel: "Zwei Sparangebote", min: 11,
      bild: "m2-3d.svg",
      alt: "Zwei Kurven beginnen bei 2000 Euro. B ist eine Gerade, A liegt am Anfang knapp darunter und steigt später immer schneller.",
      info: "<b>Angabe:</b> Mia legt 2000 € an. Angebot A: jedes Jahr 3 % Zinsen auf das ganze Guthaben. Angebot B: jedes Jahr 65 € dazu.",
      aufgaben: [
        ["Wie viel Geld hat Mia bei Angebot A nach 5 Jahren?", "§≈2318,55|€", "2000 · 1,03⁵ = 2318,55", ["Die Zinsen werden mitverzinst: q = 1,03"]],
        ["Wie viel Geld hat Mia bei Angebot B nach 5 Jahren?", "§2325|€", "2000 + 5 · 65 = 2325", ["Jedes Jahr kommen genau 65 € dazu."]],
        ["Wie wächst das Guthaben bei Angebot B?", ["exponentiell, jedes Jahr kommt gleich viel Prozent dazu", "*linear, jedes Jahr kommt gleich viel dazu", "gar nicht"], "Immer die gleiche Summe dazu heißt linear. Der Graph ist eine Gerade.", ["Vergleiche mit den Graphen im Bild."]],
        ["Nach wie vielen vollen Jahren ist Angebot A zum ersten Mal besser?", "§7|Jahre", "Nach 6 Jahren: A 2388,10 €, B 2390 €. Nach 7 Jahren: A 2459,75 €, B 2455 €. Also nach 7 Jahren.", ["Probier die Jahre der Reihe nach aus. Berechne A und B für 6 und für 7 Jahre."]],
        ["Wie viele Jahre dauert es bei Angebot A, bis sich das Geld verdoppelt hat?", "§≈23,45|Jahre", "1,03<sup>x</sup> = 2, also x = log 2 : log 1,03 = 23,45", ["Verdoppeln heißt: 1,03<sup>x</sup> = 2. Der Anfangswert spielt keine Rolle."]],
      ],
    },

    // ---------- 7: Koffein im Körper (mittel) ----------
    {
      titel: "Koffein im Körper", min: 11,
      bild: "m2-3e.svg",
      alt: "Fallende Kurve: Die Koffeinmenge beginnt bei 90 Milligramm und sinkt am Anfang schnell, dann immer langsamer.",
      info: "<b>Angabe:</b> Eine Tasse Kaffee enthält etwa 90 mg Koffein. Der Körper baut davon ungefähr 13 % pro Stunde ab. x ist die Zeit in Stunden.",
      aufgaben: [
        ["Gib die Gleichung für die Koffeinmenge y in mg an.", "§y=90·0,87^x", "Es bleiben 87 % pro Stunde: y = 90 · 0,87<sup>x</sup>", ["q = 1 − 0,13"]],
        ["Wie viel Koffein ist nach 3 Stunden noch im Körper?", "§≈59,27|mg", "90 · 0,87³ = 59,27", ["Setz x = 3 ein."]],
        ["Wie viel Prozent des Koffeins sind nach 8 Stunden noch da?", "§≈32,82|%", "0,87⁸ = 0,3282 = 32,82 %", ["Für den Anteil brauchst du die 90 mg nicht."]],
        ["Nach welcher Zeit ist nur noch die Hälfte da?", "§≈4,98|Stunden", "0,87<sup>x</sup> = 0,5, also x = log 0,5 : log 0,87 = 4,98. Das ist die Halbwertszeit.", ["0,87<sup>x</sup> = 0,5"]],
        ["Nach wie vielen Halbwertszeiten ist nur noch ein Achtel übrig?", "§3", "½ · ½ · ½ = ⅛, also nach 3 Halbwertszeiten", ["Halbiere immer wieder: 1 → ½ → …"]],
        ["Nach wie vielen vollen Stunden sind es zum ersten Mal weniger als 20 mg?", "§11|Stunden", "0,87<sup>x</sup> = 20 : 90, also x = log (20 : 90) : log 0,87 = 10,80. Nach 11 vollen Stunden sind es weniger als 20 mg.", ["90 · 0,87<sup>x</sup> = 20. Teile zuerst durch 90."]],
      ],
    },

    // ---------- 8: Rückwärts gedacht (schwer) ----------
    {
      titel: "Rückwärts gedacht", min: 12,
      schritte: [
        {
          info: "<b>Angabe:</b> Bei 21,4 % aller Räder einer Schule ist das Licht kaputt. 16 % aller Räder sind Jungenräder mit kaputtem Licht.",
          aufgaben: [
            ["Ein Rad hat ein kaputtes Licht. Mit welcher Wahrscheinlichkeit gehört es einem Jungen?", "§≈74,77|%", "16 von 21,4 Prozent: 0,16 : 0,214 = 0,7477 = 74,77 %", ["Du betrachtest nur noch die Räder mit kaputtem Licht. Welcher Teil davon sind Jungenräder?"]],
            ["Zwei Räder werden zufällig ausgewählt. Mit welcher Wahrscheinlichkeit ist bei beiden das Licht in Ordnung? Rechne mit 78,6 % für jedes Rad.", "§≈61,78|%", "0,786 · 0,786 = 0,6178 = 61,78 %", ["Entlang des Pfads multiplizieren."]],
            ["Mit welcher Wahrscheinlichkeit ist bei genau einem der beiden Räder das Licht kaputt?", "§≈33,64|%", "Zwei Pfade: 0,214 · 0,786 + 0,786 · 0,214 = 0,3364 = 33,64 %", ["Entweder das erste oder das zweite Licht ist kaputt. Das sind zwei Pfade."]],
          ],
        },
        {
          bild: "m2-3f.svg",
          alt: "Baumdiagramm: Jungen p, Mädchen 1 minus p, dahinter k mit 10 Prozent und 4 Prozent sowie o mit 90 Prozent und 96 Prozent",
          info: "<b>Angabe:</b> An einer anderen Schule ist bei 10 % der Jungenräder und bei 4 % der Mädchenräder das Licht kaputt, insgesamt bei 7,6 %. p ist der Anteil der Jungenräder.",
          aufgaben: [
            ["Welche Gleichung passt dazu?", ["p · 0,10 + p · 0,04 = 0,076", "p · 0,10 · 0,04 = 0,076", "(1 − p) · 0,10 + p · 0,04 = 0,076", "*p · 0,10 + (1 − p) · 0,04 = 0,076"], "Zwei Pfade enden mit k: über J mit p · 0,10 und über M mit (1 − p) · 0,04.", ["Schreib für jeden Pfad mit k das Produkt auf und addiere beide."]],
            ["Wie viel Prozent der Räder gehören Jungen?", "§60|%", "0,10p + 0,04 − 0,04p = 0,076, also 0,06p = 0,036 und p = 0,6 = 60 %", ["Löse die Klammer auf und fasse die Glieder mit p zusammen."]],
          ],
        },
      ],
    },

    // ---------- 9: Zwei Messwerte (schwer) ----------
    {
      titel: "Zwei Messwerte", min: 13,
      schritte: [
        {
          bild: "m2-3g.svg",
          alt: "Steigende Kurve durch die zwei Messpunkte (2 | 360) und (5 | 1215)",
          info: "<b>Angabe:</b> Bakterien vermehren sich nach y = k · a<sup>x</sup>. Nach 2 Stunden zählt man 360 Bakterien, nach 5 Stunden 1215.",
          aufgaben: [
            ["Auf das Wievielfache ist die Zahl in diesen 3 Stunden gewachsen?", "§3,375", "1215 : 360 = 3,375", ["Teile die neue Zahl durch die alte."]],
            ["Wie groß ist a?", "§1,5", "In 3 Stunden wird dreimal mit a multipliziert: a³ = 3,375, also a = ³√3,375 = 1,5", ["a³ = 3,375. Zieh die dritte Wurzel."]],
            ["Wie groß ist k, also die Zahl am Anfang?", "§160", "360 = k · 1,5², also k = 360 : 2,25 = 160", ["Setz x = 2, y = 360 und a = 1,5 ein."]],
            ["Um wie viel Prozent wächst die Zahl pro Stunde?", "§50|%", "a = 1,5 heißt: 150 % vom alten Wert, also 50 % mehr.", ["1,5 = 1 + ?"]],
            ["Nach wie vielen Stunden sind es 10 000 Bakterien?", "§≈10,20|Stunden", "1,5<sup>x</sup> = 10 000 : 160 = 62,5, also x = log 62,5 : log 1,5 = 10,20", ["160 · 1,5<sup>x</sup> = 10 000. Teile zuerst durch 160."]],
          ],
        },
        {
          info: "<b>Angabe:</b> Ein E-Bike für 3200 € ist nach 4 Jahren noch 1500 € wert. Der Wert sinkt jedes Jahr um denselben Prozentsatz.",
          aufgaben: [
            ["Um wie viel Prozent sinkt der Wert jedes Jahr?", "§≈17,26|%", "q⁴ = 1500 : 3200 = 0,46875, also q = ⁴√0,46875 ≈ 0,8274. Der Wert sinkt um 17,26 %.", ["3200 · q⁴ = 1500. Löse zuerst nach q⁴ auf.", "Zieh die vierte Wurzel. Dann ist der Verlust 1 − q."]],
          ],
        },
      ],
    },

    // ---------- 10: Mindestens einmal treffen (schwer) ----------
    {
      titel: "Mindestens einmal treffen", min: 13,
      bild: "m2-3h.svg",
      alt: "Baumdiagramm für zwei Würfe: T für Treffer mit 70 Prozent, n für nicht getroffen mit 30 Prozent",
      info: "<b>Angabe:</b> Mira trifft beim Freiwurf mit 70 % Wahrscheinlichkeit, Tom mit 30 %. Jeder Wurf ist unabhängig vom vorigen.",
      aufgaben: [
        ["Mira wirft zweimal. Mit welcher Wahrscheinlichkeit trifft sie beide Male?", "§49|%", "0,7 · 0,7 = 0,49 = 49 %", ["Entlang des Pfads multiplizieren."]],
        ["Mira wirft zweimal. Mit welcher Wahrscheinlichkeit trifft sie mindestens einmal?", "§91|%", "Gegenteil: beide Male daneben, 0,3 · 0,3 = 0,09. Also 1 − 0,09 = 0,91 = 91 %", ["Das Gegenteil ist leichter: beide Male daneben."]],
        ["Mira wirft dreimal. Auf wie viele Arten kann sie genau zweimal treffen?", "§3", "TTn, TnT oder nTT: Es sind 3 Pfade.", ["Schreib die Pfade mit T und n auf. An welcher Stelle steht das n?"]],
        ["Mit welcher Wahrscheinlichkeit trifft Mira bei drei Würfen genau zweimal?", "§44,1|%", "3 · 0,7 · 0,7 · 0,3 = 0,441 = 44,1 %", ["Jeder der 3 Pfade hat die Wahrscheinlichkeit 0,7 · 0,7 · 0,3."]],
        ["Tom wirft dreimal. Mit welcher Wahrscheinlichkeit trifft er mindestens einmal?", "§65,7|%", "Keinmal: 0,7³ = 0,343. Also 1 − 0,343 = 0,657 = 65,7 %", ["Tom wirft mit 70 % daneben. Wie wahrscheinlich ist dreimal daneben?"]],
        ["Wie oft muss Tom mindestens werfen, damit er mit mindestens 95 % Wahrscheinlichkeit wenigstens einmal trifft?", "§9", "0,7<sup>n</sup> darf höchstens 0,05 sein. n = log 0,05 : log 0,7 = 8,40, also mindestens 9 Würfe", ["Die Wahrscheinlichkeit für „immer daneben“ darf höchstens 5 % sein.", "0,7<sup>n</sup> = 0,05. Löse nach n auf und runde auf."]],
      ],
    },
  ],
});

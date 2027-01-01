/* Modul 2.2.1 Tabellenkalkulation I, Klasse 9: „Wiebke ist unschuldig“. 14 Kacheln.
   Grundlage: LehrplanPLUS Informationstechnologie, Realschule, Modul 2.2.1 (ca. 14 Stunden).
   Texte, Aufgaben, Tabellen und Bilder sind selbst erstellt.

   Der Rahmen: Auf dem Sommerfest der Georg-Büchner-Realschule verschwindet am 16. Juli 2027 um 16:47 Uhr von Biertisch 7 eine
   Schinkensemmel. Verhaftet wird Wiebke. Begründung: Streifen. Dabei ist sie eine Haus-Feldwespe, und Feldwespen gehen nie an
   den Tisch. Die Klasse ist das Team der Verteidigung. In jeder Stunde wird in Microsoft Excel ein Beweisstück fertig, und die
   Waage kippt ein Stück weiter in Richtung Freispruch. Anwältin Libby Bell ist eine Libelle, Staatsanwältin Dr. Brummer eine
   Schmeißfliege und befangen (Feldwespen füttern ihren Nachwuchs mit Fliegen), Richter Zwick ein Hirschkäfer, Amei eine Ameise,
   Kuno ein Ohrwurm. Der wahre Täter ist Dackel Wastl. Alle Zahlen zum Fall sind ausgedacht, die Angaben zu den Arten stimmen
   (Quellen: NABU, BUND, Umweltbundesamt, Bayerische Akademie für Naturschutz und Landschaftspflege).

   Jede Kachel dauert etwa 45 Minuten. Alle Arten von Schritten erklärt README.md in diesem Ordner.
   {Start > Sortieren} wird als Klickweg gezeigt. Was der Excel-Check prüft, steht bei p und ist oben in
   js/tabelle/pruefen.js erklärt. Die Dateien baut erzeuger/excel-2-2-1.py: Wer dort eine Zelle verschiebt, ändert auch hier p.
   Spiele: js/werkzeuge/werkzeuge-2-2-1.js und werkzeuge-2-2-1-daten.js, Übersicht: js/geschichten/wiebke.js,
   Bilder: erzeuger/bilder-2-2-1.py und excelbilder-2-2-1.py. */
{
const F = "bilder/figuren/";
const B = "bilder/wiebke/";
const EXCEL = "Computer mit Excel";
const start = name => [["Startdatei herunterladen", `excel/wiebke-${name}.xlsx`]];
const ziel = n => B + `ziel-${n}.svg`;
// So rechnet der Excel-Check Zeugen und Kartei nach: zusammengehörige Werte einer Zeile
const ZEUGEN = ["Mia, 5a|Grillstand|Hund|12|4", "Jonas, 7b|Torwand|Wespe|35|1", "Pola|Eisstand|Hund|8|5", "Pit|Eisstand|nichts|8|1", "Emre, 9d|Bühne|Hund|20|3", "Lena, 6c|Grillstand|Krähe|14|2", "Karl|Bank|nichts|5|2", "Frieda|Apfelbaum|Hund|6|5", "Ali, 8a|Torwand|Wespe|32|2", "Nora, 10b|Bühne|nichts|22|3", "Heinz|Café|Hund|15|4", "Tom, 5c|Grillstand|Wespe|11|2", "Sina, 7a|Bühne|Krähe|24|2", "Gurrtrud|Apfelbaum|Hund|7|5", "Luis, 9b|Torwand|Wespe|30|1", "Ella|Café|nichts|18|4", "Zoe, 6a|Grillstand|Hund|13|3", "Paul, 8d|Bühne|Wespe|26|2", "Amira, 10a|Café|Hund|16|4", "Hari|Apfelbaum|Krähe|9|1", "Edi|Torwand|nichts|33|3", "Ida, 5b|Grillstand|Hund|10|4", "Max, 7d|Torwand|Wespe|29|1", "Pythia|Bank|Hund|6|5"];
const ARTEN = ["Rote Wespe|14|200|im Boden|nein", "Deutsche Wespe|16|7000|in dunklen Höhlen|ja", "Feldwespe|15|30|offen, ohne Hülle|nein", "Mittlere Wespe|19|200|frei im Gebüsch|nein", "Hornisse|25|700|in Baumhöhlen|nein", "Waldwespe|15|300|frei, auch unterm Dach|nein", "Gemeine Wespe|14|5000|in dunklen Höhlen|ja", "Norwegische Wespe|15|300|frei im Gebüsch|nein", "Sächsische Wespe|15|300|frei, auch unterm Dach|nein"];

THEMEN.i221.kapitel = [
  // ---------- 1: Der Fall Wiebke ----------
  {
    titel: "Der Fall Wiebke", bild: "bilder/informatik/i221-1.svg", figur: F + "wiebke-traurig.svg", info: "Formeln, Funktionen und $ auffrischen",
    material: EXCEL,
    start: "16. Juli, Sommerfest an der Georg-Büchner-Realschule. Um 16:47 Uhr verschwindet von Biertisch 7 eine Schinkensemmel. Um 17:10 Uhr sitzt Wiebke in Haft. Die Begründung ist kurz: Streifen.",
    schritte: [
      { art: "lies", titel: "Wer ist hier wer?", min: 3, figur: " ",
        text: [
          `<div class="wi-tafel"><div><img src="${F}wiebke-traurig.svg" alt=""><b>Wiebke</b> soll die Semmel von Herrn Berglehner gestohlen haben. Sie sagt: „Ich mag gar keinen Schinken!“</div><div><img src="${F}libby.svg" alt=""><b>Libby Bell</b> verteidigt sie. Die Anwältin sieht alles, auch nach hinten. Nur Excel kann sie nicht.</div><div><img src="${F}brummer.svg" alt=""><b>Dr. Brummer</b> klagt an. Die Staatsanwältin ist eine Fliege und mag Wespen überhaupt nicht.</div><div><img src="${F}zwick.svg" alt=""><b>Richter Zwick</b> glaubt nur, was man nachrechnen kann.</div></div>`,
          "<b>Du</b> bist das Team der Verteidigung. In jeder Stunde machst du in Excel ein <b>Beweisstück</b> fertig. Mit jedem kippt die Waage ein Stück mehr zu Wiebkes Gunsten.",
        ],
        hilfe: ["Excel kennst du schon aus Modul 1.6. Heute holst du alles Wichtige wieder hervor."],
      },
      { art: "paare", titel: "Weißt du es noch?", min: 3, info: "Was macht welche Funktion?",
        paare: [
          ["=SUMME(B2:B9)", "zählt alle Werte zusammen"],
          ["=MITTELWERT(B2:B9)", "rechnet den Durchschnitt aus"],
          ["=MAX(B2:B9)", "findet den größten Wert"],
          ["=MIN(B2:B9)", "findet den kleinsten Wert"],
          ["=ANZAHL(B2:B9)", "zählt, in wie vielen Zellen eine Zahl steht"],
        ],
      },
      { art: "spiel", name: "luegendetektor", wort: "Training", titel: "Sagt die Zelle die Wahrheit?", min: 7, info: "Jede Zelle behauptet, was in ihr steht. Oben siehst du ihre Formel. Rechne nach!",
        daten: {
          blatt: { kopf: [1], breit: { A: 20 }, format: { E: "0,00 €", B7: "0,00 €", B8: "0,00 €" },
            zellen: { A1: "Speise", B1: "geliefert", C1: "verkauft", D1: "übrig", E1: "Preis", A2: "Schinkensemmel", B2: 80, C2: 71, D2: 8, E2: 2.5, A3: "Käsesemmel", B3: 60, C3: 48, D3: 12, E3: 2.2, A4: "Breze", B4: 150, C4: 143, D4: 7, E4: 1.2, A6: "Schinken: fehlt", B6: "=B2-C2-D2", A7: "Geld für Brezen", B7: "=C4*E4", A8: "teuerste Speise", B8: "=MAX(E2:E4)", A9: "Semmeln verkauft", B9: "=SUMME(C2:C3)", A10: "übrig im Schnitt", B10: "=MITTELWERT(D2:D4)", A11: "Zahlen in Zeile 2", B11: "=ANZAHL(A2:E2)" } },
          runden: [
            { z: "B6", sagt: "0", wahl: ["9", "-1"], warum: "80 − 71 − 8 = 1. Eine Schinkensemmel fehlt!", tipp: "80 geliefert, 71 verkauft, 8 übrig. Was bleibt?" },
            { z: "B7", sagt: "171,60 €", warum: "143 · 1,20&nbsp;€ = 171,60&nbsp;€", tipp: "143 Brezen zu je 1,20 €. Überschlage: 140 · 1,20 = 168." },
            { z: "B8", sagt: "2,50 €", warum: "Von 2,50 €, 2,20 € und 1,20 € ist 2,50 € der größte Wert.", tipp: "MAX sucht den größten Wert im Bereich." },
            { z: "B9", sagt: "262", wahl: ["23", "140"], warum: "C2:C3 sind nur zwei Zellen: 71 + 48 = 119. Die Brezen gehören nicht dazu.", tipp: "Wo beginnt der Bereich, und wo hört er auf?" },
            { z: "B10", sagt: "9", warum: "(8 + 12 + 7) : 3 = 9", tipp: "Zusammenzählen und durch die Anzahl teilen." },
            { z: "B11", sagt: "5", wahl: ["3", "244"], warum: "In A2 steht ein Text, und den zählt ANZAHL nicht mit. Es bleiben vier Zahlen.", tipp: "Welche der fünf Zellen enthält keine Zahl?" },
          ],
          ende: "Jetzt bist du wieder drin!",
        },
      },
      { art: "arbeitsmappe", titel: "Die Buffetliste", min: 15, info: "Amei hat notiert, was geliefert, verkauft und übrig ist. Fehlt wirklich etwas?",
        dateien: start("01-buffet"), bild: ziel(1), alt: "Buffetliste in Excel mit ausgerechneten Spalten fehlt und Einnahme",
        auftraege: [
          { t: "Speichere die Datei mit <b>F12</b> in deinem Ordner. Rechne in <b>E5</b> aus, wie viele Schinkensemmeln fehlen, und zieh die Formel bis <b>E11</b>.", tipp: "geliefert − verkauft − übrig. Zieh am kleinen Quadrat unten rechts an der Zelle. Erscheint oben ein gelber Balken, klicke auf {Bearbeitung aktivieren}.", p: { blatt: "Buffet", formel: { z: "E5:E11", soll: "=B5-C5-D5" } } },
          { t: "Zeile 12: Rechne in <b>B12 bis E12</b> die Summen aus.", tipp: "Eine Formel in B12 genügt: =SUMME(B5:B11). Dann nach rechts ziehen.", p: { blatt: "Buffet", formel: { z: "B12:E12", soll: "=SUMME(B5:B11)", muss: ["SUMME"] } } },
          { t: "Spalte G: Wie viel Geld hat jede Speise <b>eingebracht</b>?", tipp: "Verkaufte Stücke mal Preis, von G5 bis G11.", p: { blatt: "Buffet", formel: { z: "G5:G11", soll: "=C5*F5", hinweis: "Geld gibt es nur für das, was verkauft wurde." } } },
          { t: "In <b>G12</b> steht die Summe aller Einnahmen.", tipp: "Auch hier: SUMME", p: { blatt: "Buffet", formel: { z: "G12", soll: "=SUMME(G5:G11)" } } },
          { t: "<b>B14:</b> Wie viel Prozent der gelieferten Sachen fehlen? Zeig das Ergebnis als Prozentzahl mit <b>einer Kommastelle</b>.", tipp: "Teil durch Ganzes: Was fehlt, geteilt durch alles, was geliefert wurde. Dann {Start > %} und einmal auf {Dezimalstelle hinzufügen}. Nicht mal 100 nehmen, das macht das Format.", p: { blatt: "Buffet", formel: { z: "B14", soll: "=E12/B12", hinweis: "Geteilt wird durch alles, was geliefert wurde." }, zahlenformat: { z: "B14", so: [[0.001, "0,1%"]] } } },
        ],
      },
      { art: "arbeitsmappe", titel: "Was zahlen die Helfer?", min: 8, info: "Dieselbe Datei, zweites Blatt: Wer am Stand hilft, bekommt Rabatt. Ein $ hält die Adresse beim Kopieren fest.",
        dateien: start("01-buffet"), bild: ziel("1b"), alt: "Blatt Helferpreise mit Ersparnis und Helferpreis",
        auftraege: [
          { t: "Öffne unten das Blatt <b>Helferpreise</b>. <b>C6</b> ist die Ersparnis bei der Schinkensemmel: Preis mal Rabatt. Zieh die Formel bis <b>C12</b>.", tipp: "Der Rabatt steht für alle in B3. Setz den Cursor in der Formel auf B3 und drücke <b>F4</b>, dann wird daraus $B$3.", p: { blatt: "Helferpreise", formel: { z: "C6:C12", soll: "=B6*$B$3", hinweis: "Steht in der Formel $B$3?" } } },
          { t: "<b>D6 bis D12:</b> So viel zahlen die Helfer.", tipp: "Preis minus Ersparnis", p: { blatt: "Helferpreise", formel: { z: "D6:D12", soll: "=B6-C6" } } },
          { t: "Die Schulleitung ist großzügig: Ändere den Rabatt in <b>B3</b> auf <b>30&nbsp;%</b>. Alle Preise ändern sich von selbst.", tipp: "Tippe 30% in die blaue Zelle. Ändert sich nichts, steht in deinen Formeln noch eine feste Zahl.", p: { blatt: "Helferpreise", werte: { B3: 0.3 }, formel: { z: "D6:D12", soll: "=B6-B6*$B$3" } } },
        ],
        hilfe: ["Ohne $ wird beim Ziehen aus B3 eine Zeile tiefer B4, dann B5 und so weiter. Dort steht aber kein Rabatt."],
      },
      { art: "aufgaben", titel: "Was beweist die Liste?", min: 5,
        aufgaben: [
          ["Dr. Brummer ruft: „Am Buffet wurde geplündert!“ Was sagt deine Liste?", ["Es fehlen viele Sachen.", "*Von 1000 Sachen fehlt genau eine.", "Es fehlt nichts."], "In E12 steht 1. Alles andere ist verkauft oder noch da."],
          ["Was genau fehlt?", ["nur der Schinken", "*eine ganze Schinkensemmel", "ein Krümel"], "Gezählt wurden ganze Semmeln. Wer immer es war: Er oder sie hat die Semmel <b>mitsamt</b> dem Schinken mitgenommen."],
          ["Die Zelle B14 zeigt 0,1&nbsp;%. Welche Zahl hat Excel darin gespeichert?", "0,001", "1 : 1000 = 0,001. Das Prozentformat zeigt sie nur anders an.", ["Prozent heißt „von hundert“: 0,1 : 100"]],
          ["Warum ist $B$3 besser, als 20% direkt in jede Formel zu tippen?", ["Es rechnet schneller.", "*Man ändert nur eine Zelle, und alles stimmt wieder.", "Excel erlaubt keine Zahlen in Formeln."], "Genau das hast du bei 30&nbsp;% gesehen."],
        ],
      },
      { art: "arbeitsmappe", titel: "Ein Bild für die Akte", min: 8, zusatz: "Für Schnelle", info: "Libby hätte das gern als Diagramm. Zahlen liest sie erst nach dem dritten Kaffee.",
        dateien: start("01-buffet"),
        auftraege: [
          { t: "Markiere auf dem Blatt „Buffet“ die Speisen und die Einnahmen. Füge ein <b>Säulendiagramm</b> ein.", tipp: "Markiere A4:A11, halte <b>Strg</b> fest und markiere G4:G11. Dann {Einfügen > Säulendiagramm}.", p: { blatt: "Buffet", diagramm: { art: "saeule", namen: "A5:A11", werte: "G5:G11" } } },
          { t: "Gib dem Diagramm einen <b>Titel</b>, der sagt, was man sieht.", tipp: "Zum Beispiel: Mit Kugeln Eis wurde am meisten verdient. Klicke auf den Titel und tippe.", p: { blatt: "Buffet", diagramm: { art: "saeule", namen: "A5:A11", werte: "G5:G11", titel: true } } },
        ],
      },
    ],
  },

  // ---------- 2: 473 Flüge ----------
  {
    titel: "473 Flüge", bild: "bilder/informatik/i221-2.svg", figur: F + "libby-denkt.svg", info: "Datenflussdiagramm, AUFRUNDEN, Funktionen verketten",
    material: EXCEL,
    start: "Auf der Semmel lagen 35 Gramm Schinken. Wiebke wiegt viel weniger als ein Gummibärchen. Kann sie das tragen? Und wenn nicht: Wie oft müsste sie fliegen? Bevor du rechnest, machst du einen Plan.",
    schritte: [
      { art: "lies", titel: "So fließen die Daten", min: 4,
        get text() {
          return [
            "Ein <b>Datenflussdiagramm</b> zeigt, welche Werte hineinfließen, was mit ihnen passiert und was herauskommt. Man liest es von oben nach unten.",
            `<div class="wi-zwei"><div>${PLAENE.fluss("=B1*B2", { namen: { B1: "Brezen", B2: "Preis" }, aus: "Einnahme", werte: { B1: 3, B2: 1.2 } })}</div><ul class="wi-legende"><li><i class="ein"></i><b>Blau:</b> Eingabe, ein Wert aus einer Zelle</li><li><i class="fn"></i><b>Orange:</b> Hier wird gerechnet, mit einem Rechenzeichen oder einer Funktion</li><li><i class="konst"></i><b>Grau:</b> eine feste Zahl, die sich nie ändert</li><li><i class="aus"></i><b>Grün:</b> Ausgabe, das Ergebnis</li></ul></div>`,
            "In Excel wird daraus: <code>=B1*B2</code>",
          ];
        },
        hilfe: ["Zeichnest du auf Papier, genügen Rechtecke für Ein- und Ausgabe, Ellipsen zum Rechnen und Pfeile dazwischen."],
      },
      { art: "spiel", name: "datenfluss", wort: "Training", titel: "Bau den Plan", min: 12, info: "Setz die Teile an ihren Platz. Stimmt alles, fließen die Zahlen durch, und die Formel entsteht.",
        daten: {
          aufgaben: [
            { t: "Der Schinken wiegt 35&nbsp;g. Wiebke rechnet lieber in Milligramm. Ein Gramm sind 1000&nbsp;mg.", f: "=B5*1000", namen: { B5: "Schinken in g" }, aus: "Schinken in mg", werte: { B5: 35 }, falsch: [["fn", "/"], ["konst", "100"]], danach: "35 g sind 35 000 mg. Die 1000 ist immer gleich, deshalb ist sie grau.", nein: "35 g sind mehr als 35 mg. Die Zahl muss größer werden." },
            { t: "Wiebke trägt 74&nbsp;mg je Flug. Wie viele Flüge sind das für 35&nbsp;000&nbsp;mg?", f: "=B10/B6", namen: { B10: "Schinken in mg", B6: "Last je Flug" }, aus: "Flüge, genau", werte: { B10: 35000, B6: 74 }, falsch: [["fn", "*"]], danach: "472,97… Flüge. Aber was ist ein 0,97-facher Flug?", nein: "Beim Teilen zählt die Reihenfolge: Das Ganze steht links, geteilt wird durch die Last." },
            { t: "Einen halben Flug gibt es nicht. Fang mit 472,97 an und <b>runde auf</b>, mit 0 Nachkommastellen.", f: "=AUFRUNDEN(B11;0)", namen: { B11: "Flüge, genau" }, aus: "Flüge", werte: { B11: 472.972973 }, falsch: [["fn", "SUMME"], ["konst", "2"]], danach: "AUFRUNDEN braucht zwei Angaben: welche Zahl und wie viele Stellen nach dem Komma.", nein: "Zuerst kommt die Zahl, dann die Anzahl der Nachkommastellen." },
            { art: "formel", t: "Und jetzt alles in einem Plan. Welche Formel gehört dazu?", f: "=AUFRUNDEN(B5*1000/B6;0)", namen: { B5: "Schinken in g", B6: "Last je Flug" }, aus: "Flüge", werte: { B5: 35, B6: 74 }, wahl: ["=AUFRUNDEN(B5;0)*1000/B6", "=AUFRUNDEN(B6*1000/B5;0)"], danach: "Das Ergebnis der einen Rechnung fließt gleich in die nächste. Das nennt man <b>Verketten</b>." },
          ],
        },
      },
      { art: "arbeitsmappe", titel: "Der Flugrechner", min: 14, info: "Setz deinen Plan in Excel um, erst Schritt für Schritt, dann in einer einzigen Zelle.",
        dateien: start("02-flugrechner"), bild: ziel(2), alt: "Flugrechner in Excel mit 473 Flügen und 31,5 Stunden",
        auftraege: [
          { t: "<b>B10:</b> Rechne den Schinken in Milligramm um.", tipp: "Nimm die Zelle B5 und nicht die Zahl 35. Dann stimmt es auch für andere Semmeln.", p: { blatt: "Flugrechner", formel: { z: "B10", soll: "=B5*1000" } } },
          { t: "<b>B11:</b> Wie viele Flüge sind das genau?", tipp: "Dein zweiter Plan: Schinken in mg geteilt durch die Last je Flug", p: { blatt: "Flugrechner", formel: { z: "B11", soll: "=B10/B6" } } },
          { t: "<b>B12:</b> Runde mit der Funktion <b>AUFRUNDEN</b> auf ganze Flüge auf.", tipp: "=AUFRUNDEN(Zahl;0) Die 0 heißt: keine Nachkommastelle. Dazwischen steht ein Strichpunkt.", p: { blatt: "Flugrechner", formel: { z: "B12", soll: "=AUFRUNDEN(B11;0)", muss: [["AUFRUNDEN", "OBERGRENZE"]] } } },
          { t: "<b>B13 und B14:</b> Wie lange dauert das, in Minuten und in Stunden?", tipp: "Jeder Flug dauert so lange, wie in B7 steht. Eine Stunde hat 60 Minuten.", p: { blatt: "Flugrechner", formel: [{ z: "B13", soll: "=B12*B7" }, { z: "B14", soll: "=B13/60" }] } },
          { t: "<b>B16:</b> Jetzt die Flüge noch einmal, aber <b>alles in einer Formel</b>, nur mit B5 und B6.", tipp: "Schau in das letzte Diagramm: Was steht ganz unten? Diese Funktion steht in der Formel ganz außen.", p: { blatt: "Flugrechner", formel: { z: "B16", soll: "=AUFRUNDEN(B5*1000/B6;0)", hinweis: "Die Rechnung kommt in die Klammer von AUFRUNDEN." } } },
        ],
      },
      { art: "arbeitsmappe", titel: "Was müsste sie noch schleppen?", min: 6, info: "Dieselbe Datei, zweites Blatt: Dr. Brummer traut Wiebke alles zu.",
        dateien: start("02-flugrechner"), bild: ziel("2b"), alt: "Blatt Andere Beute mit der Zahl der Flüge je Gegenstand",
        auftraege: [
          { t: "Blatt <b>Andere Beute</b>: Rechne in <b>C6</b> die Flüge aus, in einer Formel. Zieh sie bis <b>C11</b>.", tipp: "Die Last steht für alle in B3, also $B$3. Diesmal sind die Gewichte schon in mg.", p: { blatt: "Andere Beute", formel: { z: "C6:C11", soll: "=AUFRUNDEN(B6/$B$3;0)", hinweis: "Steht in der Formel $B$3?" } } },
        ],
      },
      { art: "aufgaben", titel: "Auf oder ab?", min: 5, info: "Es gibt drei Funktionen: RUNDEN (ab 5 auf, sonst ab), AUFRUNDEN (immer auf) und ABRUNDEN (immer ab).",
        aufgaben: [
          ["41 Kinder fahren im Kleinbus, in jeden passen 8. Welche Funktion brauchst du für die Zahl der Busse?", ["RUNDEN", "*AUFRUNDEN", "ABRUNDEN"], "41 : 8 = 5,125. Beim normalen Runden käme 5 heraus, und ein Kind müsste zu Fuß gehen."],
          ["Du hast 10&nbsp;€, eine Breze kostet 1,20&nbsp;€. Welche Funktion sagt dir, wie viele du kaufen kannst?", ["RUNDEN", "AUFRUNDEN", "*ABRUNDEN"], "10 : 1,20 = 8,33… Für die neunte reicht das Geld nicht."],
          ["Was liefert =RUNDEN(472,97;0)?", "473", "Bei ,97 wird auch normal aufgerundet."],
          ["Was sagt Libby jetzt vor Gericht? „Wiebke müsste 473-mal fliegen und wäre … Stunden unterwegs.“ Runde auf eine Kommastelle.", "31,5", "473 · 4 : 60 = 31,53… Der Schinken war aber nach zwei Minuten weg."],
        ],
      },
      { art: "auftrag", name: "Arbeite am Computer", titel: "Zeichne selbst einen Plan", min: 8, zusatz: "Für Schnelle", info: "Mit dem Programm Orinoco baust du Datenflussdiagramme, die wirklich rechnen. Ein- und Ausgabe sind dort beide grün.",
        dateien: [["Orinoco öffnen", "https://klassenkarte.de/orinoco-online/"]],
        liste: [
          "Baue ein Diagramm für die <b>Dauer</b>: Flüge mal Minuten je Flug, geteilt durch 60.",
          "Gib 473 und 4 ein. Kommt 31,53… heraus?",
          "Erfinde einen eigenen Plan. Zum Beispiel: Wie viele Packungen Eier braucht die Schulküche für Pfannkuchen?",
        ],
      },
    ],
  },

  // ---------- 3: Das Krümel-Gutachten ----------
  {
    titel: "Das Krümel-Gutachten", bild: "bilder/informatik/i221-3.svg", figur: F + "amei.svg", info: "ANZAHL, ANZAHL2 und RUNDEN",
    material: EXCEL,
    start: "Die Spurensicherung war da. Sie besteht aus Amei und 300 Cousinen. Sie haben jeden Krümel gewogen, der nicht weggeweht ist. Jetzt liegen 14 Proben auf dem Tisch. Wie viele davon zählen?",
    schritte: [
      { art: "spiel", name: "luegendetektor", wort: "Training", titel: "Was wird hier gezählt?", min: 7, info: "<b>ANZAHL</b> zählt nur Zahlen. <b>ANZAHL2</b> zählt alles, was nicht leer ist.",
        daten: {
          blatt: { kopf: [1], breit: { A: 15, B: 11, D: 24, E: 9 },
            zellen: { A1: "Fundort", B1: "Gewicht", D1: "Auswertung", E1: "Ergebnis", A2: "Teller", B2: 412, A3: "Bank", B3: "verweht", A4: "Kies", B4: 318, A5: "Wiese", B5: "verweht", A6: "Serviette", B6: 96, A7: "Hundedecke", D2: "gewogene Proben", E2: "=ANZAHL(B2:B7)", D3: "Felder mit Eintrag", E3: "=ANZAHL2(B2:B7)", D4: "Fundorte", E4: "=ANZAHL2(A2:A7)", D5: "Zahlen bei Fundort", E5: "=ANZAHL(A2:A7)", D6: "verweht", E6: "=E3-E2", D7: "leer", E7: "=E4-E3" } },
          runden: [
            { z: "E2", sagt: "6", wahl: ["5", "2"], warum: "Nur 412, 318 und 96 sind Zahlen. „verweht“ ist ein Text, und B7 ist leer.", tipp: "Zähle nur die Zellen, in denen eine Zahl steht." },
            { z: "E3", sagt: "5", warum: "Drei Zahlen und zweimal „verweht“. Nur B7 ist leer.", tipp: "Alles, was nicht leer ist, zählt." },
            { z: "E4", sagt: "6", warum: "In Spalte A ist jede Zelle gefüllt.", tipp: "Auch Texte zählen bei ANZAHL2." },
            { z: "E5", sagt: "6", wahl: ["1", "3"], warum: "ANZAHL zählt keine Texte. In Spalte A steht keine einzige Zahl.", tipp: "Steht in Spalte A irgendwo eine Zahl?" },
            { z: "E6", sagt: "2", warum: "Mit Eintrag minus Zahl: 5 − 3 = 2", tipp: "Rechne mit den Ergebnissen von vorhin weiter." },
            { z: "E7", sagt: "0", wahl: ["6", "2"], warum: "6 Fundorte, aber nur 5 Einträge beim Gewicht. Die Hundedecke hat niemand gewogen. Seltsam.", tipp: "6 − 5" },
          ],
          ende: "Merke dir die Hundedecke …",
        },
      },
      { art: "spiel", name: "anzeige", wort: "Probier es aus", titel: "2 + 2 = 5?", min: 6, info: "Dr. Brummer hat Kommas entfernt. Jetzt behauptet sie, die Verteidigung könne nicht rechnen." },
      { art: "arbeitsmappe", titel: "Die Krümelwaage", min: 17, info: "14 Proben, alle Gewichte in Milligramm. Mach das Gutachten fertig.",
        dateien: start("03-kruemel"), bild: ziel(3), alt: "Krümelwaage in Excel mit Auswertung von 14 Proben",
        auftraege: [
          { t: "<b>F5:</b> Wie viele Proben stehen auf der Liste? <b>F6:</b> Bei wie vielen ist beim Gewicht etwas eingetragen?", tipp: "Beides zählt ANZAHL2. Für F5 nimmst du die Fundorte (B5:B18), für F6 die Gewichte (C5:C18).", p: { blatt: "Krümelwaage", formel: [{ z: "F5", soll: "=ANZAHL2(B5:B18)", muss: [["ANZAHL2", "ANZAHL"]] }, { z: "F6", soll: "=ANZAHL2(C5:C18)", muss: ["ANZAHL2"] }] } },
          { t: "<b>F7:</b> Wie viele Proben wurden wirklich gewogen? <b>F8:</b> Wie viele hat der Wind verweht?", tipp: "F7 zählt nur Zahlen. F8 ist eine einfache Rechnung mit F6 und F7.", p: { blatt: "Krümelwaage", formel: [{ z: "F7", soll: "=ANZAHL(C5:C18)", muss: ["ANZAHL"] }, { z: "F8", soll: "=F6-F7" }] } },
          { t: "<b>F9 bis F11:</b> schwerste Probe, leichteste Probe, Durchschnitt", tipp: "MAX, MIN und MITTELWERT. Texte und leere Zellen überspringen sie von allein.", p: { blatt: "Krümelwaage", formel: [{ z: "F9", soll: "=MAX(C5:C18)" }, { z: "F10", soll: "=MIN(C5:C18)" }, { z: "F11", soll: "=MITTELWERT(C5:C18)" }] } },
          { t: "<b>F12:</b> Der Durchschnitt noch einmal, in einer Formel auf <b>ganze Milligramm gerundet</b>.", tipp: "Verkette zwei Funktionen: =RUNDEN(MITTELWERT(…);0)", p: { blatt: "Krümelwaage", formel: { z: "F12", soll: "=RUNDEN(MITTELWERT(C5:C18);0)", muss: ["RUNDEN"] } } },
          { t: "<b>F13:</b> Wie viel <b>Gramm</b> wiegen alle Krümel zusammen? Runde in derselben Formel auf eine Nachkommastelle.", tipp: "Erst die SUMME, dann durch 1000, dann RUNDEN mit einer Stelle. Von innen nach außen!", p: { blatt: "Krümelwaage", formel: { z: "F13", soll: "=RUNDEN(SUMME(C5:C18)/1000;1)", muss: ["RUNDEN"] } } },
        ],
        hilfe: ["Kommt #WERT! heraus? Dann rechnest du mit einer Zelle, in der ein Text steht. Die Funktionen können damit umgehen, ein + kann es nicht."],
      },
      { art: "luecke", titel: "Das Gutachten für Richter Zwick", min: 5, info: "Übertrage deine Ergebnisse aus Excel.",
        text: "Auf der Liste stehen [[14]] Proben. Gewogen wurden [[10]], denn [[3]] hat der Wind verweht und [[1]] hat niemand gewogen. Im Durchschnitt wiegt eine Probe [[227]] mg. Alle Krümel zusammen wiegen [[2,3]] g. Die Semmel mit Schinken wog 95 g. Das meiste wurde also [[gefressen]] und nicht in Krümeln davongetragen.",
      },
      { art: "aufgaben", titel: "Sicher ist sicher", min: 6,
        aufgaben: [
          ["In B2 bis B9 stehen fünf Zahlen, zwei Texte und eine leere Zelle. Was liefert =ANZAHL2(B2:B9)?", "7", "5 Zahlen + 2 Texte = 7. Nur die leere Zelle zählt nicht."],
          ["In C1 steht 7,45. Mit {Start > Dezimalstelle löschen} zeigt Excel nur noch 7. Was liefert danach =C1*2?", "14,9", "Gerechnet wird mit dem gespeicherten Wert: 7,45 · 2 = 14,9", ["Hat sich der Wert geändert oder nur die Anzeige?"]],
          ["Was liefert =RUNDEN(7,45;0)*2?", "14", "RUNDEN macht aus 7,45 wirklich eine 7. Dann 7 · 2 = 14."],
          ["Warum ist der Mittelwert der Krümel nicht kleiner geworden, obwohl drei Proben fehlen?", ["Excel setzt dort den Durchschnitt ein.", "*Texte und leere Zellen werden nicht mitgezählt.", "Das ist Zufall."], "MITTELWERT teilt durch 10 und nicht durch 14. Stünde dort eine 0, würde sie mitzählen."],
        ],
      },
      { art: "aufgaben", titel: "Runden nach links", min: 5, zusatz: "Für Schnelle", info: "Die Zahl der Stellen darf auch negativ sein. Probier es in Excel aus!",
        aufgaben: [
          ["Was liefert =RUNDEN(2273,6;-2)?", "2300~2.300", "−2 heißt: zwei Stellen links vom Komma, also auf Hunderter."],
          ["Was liefert =ABRUNDEN(2273,6;-3)?", "2000~2.000", "Auf Tausender, und immer nach unten"],
          ["Mit welcher Formel rundest du den Wert in A1 auf 50 Cent genau?", ["=RUNDEN(A1;0,5)", "*=RUNDEN(A1*2;0)/2", "=RUNDEN(A1/2;0)*2"], "Erst verdoppeln, dann ganz runden, dann halbieren: 3,70 → 7,40 → 7 → 3,50"],
        ],
      },
    ],
  },

  // ---------- 4: 24 Zeugen ----------
  {
    titel: "24 Zeugen", bild: "bilder/informatik/i221-4.svg", figur: F + "kuno.svg", info: "ZÄHLENWENN und SUMMEWENN",
    material: EXCEL,
    start: "Kuno hat auf dem Fest alle gefragt, und alle haben etwas gesehen: einen Hund, eine Wespe, eine Krähe oder gar nichts. 24 Aussagen, und Richter Zwick will nur eine einzige Zahl hören. Zählen wäre möglich. Aber Excel zählt schneller.",
    schritte: [
      { art: "spiel", name: "zaehlenwenn", wort: "Training", titel: "Zählen mit Bedingung", min: 9, info: "Stell die Formel zusammen. Dann geht Excel jede Zeile durch, und du siehst dabei zu.",
        daten: {
          blatt: { kopf: [1], breit: { A: 10, B: 9, C: 9, E: 8 }, zellen: { A1: "Zeuge", B1: "sah", C1: "Punkte", E1: "Hund", A2: "Mia", B2: "Hund", C2: 4, A3: "Jonas", B3: "Wespe", C3: 1, A4: "Pola", B4: "Hund", C4: 5, A5: "Pit", B5: "nichts", C5: 1, A6: "Emre", B6: "Hund", C6: 3, A7: "Lena", B7: "Krähe", C7: 2, A8: "Karl", B8: "nichts", C8: 2, A9: "Frieda", B9: "Hund", C9: 5 } },
          runden: [
            { t: "Wie viele Zeugen sahen einen <b>Hund</b>?", fn: "ZÄHLENWENN", teile: [["Bereich", "B2:B9", "A2:A9", "C2:C9"], ["Suchkriterium", '"Hund"', "Hund", '"Wespe"']], nein: { "A2:A9": "In Spalte A stehen die Namen. Wo steht, was sie sahen?", "C2:C9": "In Spalte C stehen die Punkte.", '"Wespe"': "Gefragt ist der Hund." }, danach: "Vier Zeugen. Das Wort steht in Anführungszeichen, weil es ein Text ist." },
            { t: "Wie viele Zeugen haben <b>mindestens 4 Punkte</b>?", fn: "ZÄHLENWENN", teile: [["Bereich", "C2:C9", "B2:B9"], ["Suchkriterium", '">=4"', '">4"', '"<=4"']], nein: { '">4"': "So zählen nur 5 Punkte. Mindestens 4 heißt: Die 4 gehört dazu.", '"<=4"': "Das zählt alle bis 4 Punkte.", "B2:B9": "In Spalte B stehen keine Punkte." }, danach: "Auch ein Vergleich steht in Anführungszeichen." },
            { t: "Wie viele <b>Punkte</b> haben alle Hunde-Zeugen zusammen? Jetzt brauchst du SUMMEWENN.", fn: "SUMMEWENN", teile: [["Bereich", "B2:B9", "C2:C9"], ["Suchkriterium", '"Hund"', '">=4"'], ["Summe_Bereich", "C2:C9", "B2:B9"]], nein: { '">=4"': "Gesucht sind alle, die einen Hund sahen.", "B2:B9": "Zusammengezählt werden die Punkte, und die stehen in Spalte C." }, danach: "Gesucht wird in Spalte B, zusammengezählt wird in Spalte C: 4 + 5 + 3 + 5 = 17" },
            { t: "In <b>E1</b> steht das Wort „Hund“. Die Formel soll das Wort dort ablesen.", fn: "ZÄHLENWENN", teile: [["Bereich", "B2:B9", "A2:A9"], ["Suchkriterium", "E1", '"E1"']], nein: { '"E1"': "In Anführungszeichen sucht Excel nach dem Text „E1“. Eine Adresse steht ohne.", "A2:A9": "In Spalte A stehen die Namen." }, danach: "Eine Adresse steht ohne Anführungszeichen. Schreibst du in E1 „Wespe“, zählt die Formel sofort die Wespen." },
          ],
        },
      },
      { art: "paare", titel: "Was zählt hier mit?", min: 4, info: "Ordne jedem Suchkriterium zu, was es findet.",
        paare: [
          ['"Hund"', "nur das Wort Hund"],
          ['">=4"', "4 und alles darüber"],
          ['"<10"', "alles unter 10"],
          ['"<>nichts"', "alles außer „nichts“"],
          ['"*espe"', "alles, was auf „espe“ endet"],
        ],
        hilfe: ["<> heißt „ungleich“. Der Stern * steht für beliebig viele Zeichen."],
      },
      { art: "arbeitsmappe", titel: "Kunos Zeugenliste", min: 19, info: "Die Punkte sagen, wie glaubwürdig jemand ist: 5 ist am besten.",
        dateien: start("04-zeugen"), bild: ziel(4), alt: "Zeugenliste in Excel mit der Auswertung nach Hund, Wespe, Krähe und nichts",
        auftraege: [
          { t: "<b>H5:</b> Wie viele Zeugen sahen einen Hund? Nimm als Suchkriterium die Zelle <b>G5</b>.", tipp: "=ZÄHLENWENN(Bereich;Suchkriterium) Der Bereich ist die Spalte „sah“: C5:C28", p: { blatt: "Zeugen", formel: { z: "H5", soll: "=ZÄHLENWENN(C5:C28;G5)", muss: [["ZÄHLENWENN", "ZÄHLENWENNS"]] } } },
          { t: "Mach den Bereich mit <b>$</b> fest und zieh die Formel bis <b>H8</b>.", tipp: "Setz den Cursor in C5:C28 und drücke <b>F4</b>. G5 bleibt ohne $, denn das Wort soll mitwandern.", p: { blatt: "Zeugen", formel: { z: "H5:H8", soll: "=ZÄHLENWENN($C$5:$C$28;G5)", hinweis: "Ist der Bereich mit $ festgehalten?" } } },
          { t: "<b>I5 bis I8:</b> Zähl mit <b>SUMMEWENN</b> die Punkte zusammen.", tipp: "=SUMMEWENN(Bereich;Suchkriterium;Summe_Bereich) Gesucht wird in Spalte C, zusammengezählt in Spalte E. Beide Bereiche brauchen $.", p: { blatt: "Zeugen", formel: { z: "I5:I8", soll: "=SUMMEWENN($C$5:$C$28;G5;$E$5:$E$28)", muss: [["SUMMEWENN", "SUMMEWENNS"]], hinweis: "Sind beide Bereiche mit $ festgehalten?" } } },
          { t: "<b>H9 und I9:</b> die Summen. Kommt bei den Zeugen 24 heraus?", tipp: "So prüfst du dich selbst: Jeder Zeuge muss genau einmal gezählt sein.", p: { blatt: "Zeugen", formel: { z: "H9:I9", soll: "=SUMME(H5:H8)" } } },
          { t: "<b>J5 bis J8:</b> Punkte je Zeuge, mit <b>einer Kommastelle</b>", tipp: "Punkte geteilt durch Zeugen", p: { blatt: "Zeugen", formel: { z: "J5:J8", soll: "=I5/H5" }, zahlenformat: { z: "J5:J8", so: [[4.2, "4,2"], [1.5, "1,5"]] } } },
          { t: "<b>H11:</b> Wie viele standen <b>näher als 10&nbsp;m</b>? <b>H12:</b> Wie viele haben <b>mindestens 4 Punkte</b>?", tipp: "Der Vergleich kommt in Anführungszeichen: \"<10\"", p: { blatt: "Zeugen", formel: [{ z: "H11", soll: '=ZÄHLENWENN(D5:D28;"<10")', proben: [{ D5: 10 }], hinweis: "Zehn Meter sind nicht näher als zehn Meter." }, { z: "H12", soll: '=ZÄHLENWENN(E5:E28;">=4")', proben: [{ E6: 4 }], hinweis: "Mindestens 4 heißt: Die 4 zählt mit." }] } },
        ],
      },
      { art: "finde", titel: "Fünf Formeln, drei Fehler", min: 4, info: "Dr. Brummer hat auch gezählt. Klicke auf alle Formeln, die nicht funktionieren.",
        teile: [
          ['=ZÄHLENWENN(C5:C28;"Wespe")', ""],
          ["=ZÄHLENWENN(C5:C28;Wespe)", "Texte brauchen Anführungszeichen. So kommt 0 oder ein Fehler heraus."],
          ["=ZÄHLENWENN(D5:D28;>10)", "Auch ein Vergleich steht in Anführungszeichen: \">10\""],
          ['=SUMMEWENN(C5:C28;"Hund";E5:E28)', ""],
          ['=ZÄHLENWENN("Hund";C5:C28)', "Zuerst kommt der Bereich, dann das Suchkriterium."],
        ],
      },
      { art: "aufgaben", titel: "Sechs gegen zehn", min: 5,
        aufgaben: [
          ["Dr. Brummer ruft: „Sechs Zeugen sahen eine Wespe!“ Wie viele Punkte hat so ein Zeuge im Durchschnitt?", "1,5", "9 Punkte : 6 Zeugen = 1,5. Das ist von allen Gruppen die schlechteste.", ["Schau in Spalte J deiner Tabelle."]],
          ["Warum haben diese Zeugen so wenige Punkte? Sieh in deiner Tabelle nach.", ["Sie sind jünger als die anderen.", "*Fast alle standen an der Torwand, rund 30&nbsp;m entfernt.", "Sie mögen keine Wespen."], "Auf 30&nbsp;m erkennt niemand eine Wespe. Aus der Ferne ist ein gestreiftes Trikot auch eine."],
          ["Was wäre dein wichtigster Satz für Richter Zwick?", ["Mehr Zeugen sahen nichts als eine Krähe.", "*Zehn Zeugen sahen einen Hund, und sie sind die glaubwürdigsten.", "24 Zeugen sind sehr viele."], "4,2 Punkte im Durchschnitt. Nur welcher Hund war es?"],
        ],
      },
      { art: "auftrag", name: "Arbeite in Excel", titel: "Der schnelle Durchschnitt", min: 6, zusatz: "Für Schnelle", info: "SUMMEWENN geteilt durch ZÄHLENWENN geht auch in einem Schritt.",
        liste: [
          "Schreib in eine freie Zelle <b>=MITTELWERTWENN($C$5:$C$28;G5;$E$5:$E$28)</b>. Stimmt das Ergebnis mit J5 überein?",
          "Wie viele Zeugen sahen einen Hund <b>und</b> standen näher als 10&nbsp;m? Das kann <b>ZÄHLENWENNS</b> mit einem s am Ende: Bereich; Kriterium; Bereich; Kriterium",
          "Erfinde eine dritte Frage an die Liste und lass deine Nachbarin oder deinen Nachbarn die Formel dazu finden.",
        ],
      },
    ],
  },

  // ---------- 5: Wenn, dann, sonst ----------
  {
    titel: "Wenn, dann, sonst", bild: "bilder/informatik/i221-5.svg", figur: F + "zwick.svg", info: "WENN und das Struktogramm",
    material: EXCEL,
    start: "Richter Zwick entscheidet den ganzen Tag: Wenn das stimmt, dann dieses, sonst jenes. Er hat dafür einen Stempel, eine Robe und 40 Jahre Erfahrung. Excel hat dafür eine Funktion mit vier Buchstaben.",
    schritte: [
      { art: "spiel", name: "stempel", wort: "Training", titel: "Entscheide wie Richter Zwick", min: 6, info: "Links siehst du die Regel als <b>Struktogramm</b>: oben die Frage, darunter die zwei Möglichkeiten.",
        daten: {
          faelle: [
            { f: "B1<=74", feld: "Gewicht in mg", ja: "tragbar", nein: "zu schwer", werte: [12, 300, 74], grenze: 74 },
            { f: "B1<10", feld: "Abstand in m", ja: "guter Zeuge", nein: "zu weit weg", werte: [6, 35, 10], grenze: 10 },
            { f: 'B1="Hund"', feld: "sah", ja: "wichtig", nein: "weglegen", werte: ["Krähe", "Hund"] },
          ],
          ende: "Zwei Wege, und immer genau einer davon: Das ist eine <b>zweiseitige Auswahl</b>.",
        },
      },
      { art: "spiel", name: "planfeld", wort: "Training", titel: "Jetzt bist du der Chef", min: 7, info: "Füll das Struktogramm: Welche Frage wird gestellt? Was passiert bei Ja, was bei Nein?",
        daten: {
          runden: [
            { t: "Ab <b>16&nbsp;Jahren</b> darf man im Gericht zusehen, alle anderen warten draußen.", f: '=WENN(B1>=16;"darf zusehen";"wartet draußen")', namen: { B1: "Alter" }, falsch: ["B1>16", "B1<=16"], werte: [15, 16, 17], danach: "„Ab 16“ heißt: 16 gehört dazu, also ≥." },
            { t: "Ein Beweis mit <b>weniger als 3&nbsp;Seiten</b> wird vorgelesen, alles andere wird verteilt.", f: '=WENN(B1<3;"vorlesen";"verteilen")', namen: { B1: "Seiten" }, falsch: ["B1<=3", '"wegwerfen"'], werte: [2, 3, 4], danach: "„Weniger als 3“ heißt: Bei genau 3 Seiten gilt schon das andere." },
            { t: "Wespen mit <b>orangen Fühlern</b> sind Feldwespen, die anderen schaut sich Amei genauer an.", f: '=WENN(B1="orange";"Feldwespe";"genauer ansehen")', namen: { B1: "Fühler" }, falsch: ['B1="schwarz"', '"Hornisse"'], werte: ["orange", "schwarz", "gelb"], danach: "Auch Texte kann man vergleichen, mit =." },
          ],
        },
      },
      { art: "spiel", name: "wennbau", wort: "Training", titel: "Die Funktion WENN", min: 6, info: "WENN braucht drei Angaben, getrennt durch Strichpunkte: <b>Prüfung; Dann; Sonst</b>",
        daten: {
          blatt: { kopf: [1], breit: { A: 13, B: 8, C: 13 }, zellen: { A1: "Fund", B1: "mg", C1: "Urteil", A2: "Zuckerkorn", B2: 1, A3: "Käsekrümel", B3: 74, A4: "Kirschkern", B4: 300, A5: "Serviette", B5: 2500 } },
          worte: { B2: "Gewicht" },
          runden: [
            { t: "Bis 74&nbsp;mg kann Wiebke alles tragen. In Spalte C soll „tragbar“ oder „zu schwer“ stehen.", z: "C2:C5", geruest: "=WENN(□;□;□)", teile: ["B2<=74", '"tragbar"', '"zu schwer"'], falsch: ["tragbar", "B2<74"], proben: [{ B2: 74 }], tipp: "Texte stehen in Anführungszeichen. Und der Käsekrümel wiegt genau 74 mg.", danach: "Fertig! Beim Ziehen wird aus B2 von selbst B3, B4 und B5." },
            { t: "Amei will es andersherum: Wenn das Gewicht <b>über 74</b> liegt, soll „zu schwer“ stehen, sonst „tragbar“.", z: "C2:C5", geruest: "=WENN(□;□;□)", teile: ["B2>74", '"zu schwer"', '"tragbar"'], falsch: ["B2>=74"], proben: [{ B2: 74 }], danach: "Andere Frage, vertauschte Antworten, dasselbe Ergebnis." },
          ],
        },
      },
      { art: "arbeitsmappe", titel: "Was kann Wiebke tragen?", min: 8, info: "Neun Fundstücke vom Tatort. Was hätte Wiebke überhaupt mitnehmen können?",
        dateien: start("05-wenn"), bild: ziel(5), alt: "Fundstücke in Excel, jedes mit dem Urteil tragbar oder zu schwer",
        auftraege: [
          { t: "<b>C6:</b> Steht in B6 höchstens das Gewicht aus B3, soll „tragbar“ erscheinen, sonst „zu schwer“. Zieh die Formel bis <b>C14</b>.", tipp: "=WENN(B6<=$B$3;\"…\";\"…\") Das Zeichen ≤ tippst du als < und =.", p: { blatt: "Fundstücke", formel: { z: "C6:C14", soll: '=WENN(B6<=$B$3;"tragbar";"zu schwer")', muss: ["WENN"], proben: [{ B6: 74 }], hinweis: "Achte auf $B$3 und auf den Käsekrümel mit genau 74 mg." } } },
        ],
      },
      { art: "arbeitsmappe", titel: "Welche Wespe ist Wiebke?", min: 9, info: "Dieselbe Datei, zweites Blatt. In Deutschland gehen nur zwei Arten an den Tisch: die Deutsche und die Gemeine Wespe.",
        dateien: start("05-wenn"), bild: ziel("5b"), alt: "Steckbrief in Excel: Alle sechs Merkmale passen zur Feldwespe",
        auftraege: [
          { t: "<b>E5 bis E10:</b> Passt Wiebkes Merkmal (D) zur Feldwespe (B), soll „Feldwespe“ erscheinen, sonst „Deutsche Wespe“.", tipp: "Die Prüfung vergleicht zwei Zellen: D5=B5", p: { blatt: "Steckbrief", formel: { z: "E5:E10", soll: '=WENN(D5=B5;"Feldwespe";"Deutsche Wespe")', muss: ["WENN"] } } },
          { t: "<b>B12:</b> Wie oft steht in Spalte E „Feldwespe“?", tipp: "Das kann ZÄHLENWENN aus der letzten Stunde.", p: { blatt: "Steckbrief", formel: { z: "B12", soll: '=ZÄHLENWENN(E5:E10;"Feldwespe")' } } },
          { t: "<b>B13:</b> Sind es genau 6 Treffer, soll „Feldwespe“ erscheinen, sonst „unklar“.", tipp: "Die 6 ist eine Zahl und steht ohne Anführungszeichen.", p: { blatt: "Steckbrief", formel: { z: "B13", soll: '=WENN(B12=6;"Feldwespe";"unklar")', muss: ["WENN"], proben: [{ D5: "schwarz" }] } } },
        ],
      },
      { art: "aufgaben", titel: "Genau auf der Grenze", min: 4,
        aufgaben: [
          ["Was liefert =WENN(5>5;\"ja\";\"nein\")?", "nein", "5 ist nicht größer als 5. Mit >= käme „ja“ heraus."],
          ["Mit welchem Zeichen prüft man „mindestens 18“?", ["A1>18", "*A1>=18", "A1<=18"], "Mindestens heißt: 18 oder mehr."],
          ["Was liefert =WENN(A1=\"ja\";1;0), wenn in A1 das Wort „Ja“ steht?", "1", "Beim Vergleichen sind Excel große und kleine Buchstaben egal."],
        ],
      },
      { art: "auftrag", name: "Arbeite in Excel", titel: "Frag alles in einer Zelle", min: 6, zusatz: "Für Schnelle", info: "Die Datei fragt, du antwortest. Und Excel gibt seinen Senf dazu.",
        liste: [
          "Schreib in A1 die Frage „Wie heißt die Hauptstadt von Bayern?“. B1 ist für die Antwort.",
          "In C1 kommt eine Formel: Stimmt die Antwort, erscheint ein Lob, sonst ein Tipp.",
          "Ist B1 noch leer, soll C1 auch leer bleiben. Dafür steckst du ein WENN in das andere: =WENN(B1=\"\";\"\";WENN(…))",
          "Baue ein Quiz mit fünf Fragen und einer Zelle, die die richtigen Antworten zählt.",
        ],
      },
    ],
  },

  // ---------- 6: Das Beutebuch ----------
  {
    titel: "Das Beutebuch", bild: "bilder/informatik/i221-6.svg", figur: F + "wiebke-zeigt.svg", info: "WENN rechnet mit, WENN mit MAX",
    material: EXCEL,
    start: "„Und wovon lebt Ihre Mandantin?“, fragt Dr. Brummer. Wiebke legt ihr Beutebuch auf den Tisch. Darin stehen zwölf Tage harter Arbeit: 320 Fliegen und 191 Raupen für den Nachwuchs. Dr. Brummer wird ganz blass um die Fühler.",
    schritte: [
      { art: "spiel", name: "luegendetektor", wort: "Training", titel: "WENN unter dem Lügendetektor", min: 7, info: "Die Prüfung stimmt: Dann gilt der zweite Teil. Sie stimmt nicht: Dann gilt der dritte.",
        daten: {
          blatt: { kopf: [1], breit: { A: 10, B: 9, C: 9, E: 12, F: 9 }, zellen: { A1: "Tag", B1: "Beute", C1: "Soll", E1: "Auswertung", F1: "Ergebnis", A2: "1. Juli", B2: 37, C2: 40, A3: "2. Juli", B3: 45, C3: 40, A4: "3. Juli", B4: 40, C4: 40, E2: "1. Juli", F2: '=WENN(B2>=C2;"ja";"nein")', E3: "3. Juli", F3: '=WENN(B4>C4;"mehr";"nicht mehr")', E4: "2. Juli", F4: "=WENN(B3>C3;B3-C3;0)", E5: "1. Juli", F5: "=WENN(B2>C2;B2-C2;0)", E6: "Bester Tag?", F6: '=WENN(B3=MAX(B2:B4);"Rekord";"")', E7: "Bester Tag?", F7: '=WENN(B4=MAX(B2:B4);"Rekord";"")' } },
          runden: [
            { z: "F2", sagt: "nein", warum: "37 ist nicht ≥ 40, also gilt der dritte Teil: „nein“.", tipp: "Ist 37 größer oder gleich 40?" },
            { z: "F3", sagt: "mehr", wahl: ["0"], warum: "40 > 40 stimmt nicht. Also: „nicht mehr“", tipp: "Ist 40 größer als 40?" },
            { z: "F4", sagt: "5", warum: "45 > 40 stimmt, also rechnet Excel 45 − 40 = 5.", tipp: "Dann-Teil: B3 minus C3" },
            { z: "F5", sagt: "-3", wahl: ["3", "37"], warum: "37 > 40 stimmt nicht. Dann wird gar nicht gerechnet, es gilt die 0.", tipp: "Welcher Teil gilt, wenn die Prüfung nicht stimmt?" },
            { z: "F6", sagt: "Rekord", warum: "Der größte Wert ist 45, und der steht in B3.", tipp: "Rechne zuerst MAX aus: 37, 45, 40" },
            { z: "F7", sagt: "Rekord", wahl: ["0", "nein"], warum: "40 ist nicht der größte Wert. Zwei Anführungszeichen ohne etwas dazwischen heißen: Die Zelle sieht leer aus.", tipp: "Was steht zwischen den letzten beiden Anführungszeichen?" },
          ],
          ende: "WENN kann Texte ausgeben, rechnen oder gar nichts anzeigen.",
        },
      },
      { art: "spiel", name: "wennbau", wort: "Training", titel: "Belohnung nur für Fleißige", min: 8, info: "Für jedes Tier über dem Soll gibt es einen halben Tropfen Nektar.",
        daten: {
          blatt: { kopf: [3], breit: { A: 12, B: 9, C: 12 }, zellen: { A1: "Soll", B1: 40, A3: "Tag", B3: "Beute", C3: "Ergebnis", A4: "1. Juli", B4: 37, A5: "2. Juli", B5: 45, A6: "3. Juli", B6: 40, A7: "4. Juli", B7: 55 } },
          worte: { B4: "Beute", B1: "Soll" },
          runden: [
            { t: "Wie viele Tiere sind es <b>mehr</b> als das Soll? Wer es nicht schafft, bekommt eine 0.", z: "C4:C7", geruest: "=WENN(□;□;□)", teile: ["B4>$B$1", "B4-$B$1", "0"], falsch: ["B4>B1", '"B4-$B$1"'], tipp: "Das Soll gilt für alle Tage. Beim Ziehen darf B1 nicht mitwandern.", danach: "Im Dann-Teil darf eine Rechnung stehen, ohne Anführungszeichen." },
            { t: "Jetzt der Nektar: für jedes Tier über dem Soll <b>0,5 Tropfen</b>.", z: "C4:C7", geruest: "=WENN(B4>$B$1;□*□;□)", namen: ["Rechnung", "Zahl", "Sonst"], teile: ["(B4-$B$1)", "0,5", "0"], falsch: ["B4-$B$1", '"0,5"'], tipp: "Punkt vor Strich! Ohne Klammer rechnet Excel zuerst das Mal.", danach: "Die Klammer ist wichtig: erst abziehen, dann malnehmen." },
            { t: "Am besten Tag soll „Rekord“ erscheinen, an allen anderen <b>nichts</b>.", z: "C4:C7", geruest: "=WENN(B4=□;□;□)", namen: ["bester Wert", "Dann", "Sonst"], teile: ["MAX($B$4:$B$7)", '"Rekord"', '""'], falsch: ["MAX(B4:B7)", '" nichts"'], tipp: "Der Bereich für MAX muss in jeder Zeile derselbe sein.", danach: "Zwei Anführungszeichen ohne Inhalt lassen die Zelle leer aussehen.", plan: false },
          ],
        },
      },
      { art: "arbeitsmappe", titel: "Zwölf Tage im Juli", min: 17, info: "Aus Wiebkes Notizen wird ein Beweis. Die Angaben, die für alle Tage gelten, stehen oben in den blauen Feldern.",
        dateien: start("06-beutebuch"), bild: ziel(6), alt: "Beutebuch in Excel mit Soll, Nektar und Rekord für zwölf Tage",
        auftraege: [
          { t: "<b>D6 bis D17:</b> die Beute des Tages, Fliegen und Raupen zusammen", tipp: "Eine einfache Summe. Doppelklick auf das Ausfüllkästchen füllt alle Zeilen auf einmal.", p: { blatt: "Beutebuch", formel: { z: "D6:D17", soll: "=B6+C6" } } },
          { t: "<b>E6 bis E17:</b> „ja“, wenn das Soll aus B3 geschafft ist, sonst „nein“", tipp: "Genau 40 ist auch geschafft. Und B3 braucht $.", p: { blatt: "Beutebuch", formel: { z: "E6:E17", soll: '=WENN(D6>=$B$3;"ja";"nein")', muss: ["WENN"], proben: [{ B6: 30, C6: 10 }], hinweis: "Genau 40 Tiere sind auch geschafft." } } },
          { t: "<b>F6 bis F17:</b> Für jedes Tier <b>über</b> dem Soll gibt es so viel Nektar, wie in E3 steht. Sonst 0.", tipp: "=WENN(D6>$B$3;(D6-$B$3)*$E$3;0) Versuch es erst ohne diesen Tipp!", p: { blatt: "Beutebuch", formel: { z: "F6:F17", soll: "=WENN(D6>$B$3;(D6-$B$3)*$E$3;0)", muss: [["WENN", "MAX"]], hinweis: "Steht das Abziehen in Klammern?" } } },
          { t: "<b>G6 bis G17:</b> Am besten Tag steht „Rekord“, sonst nichts.", tipp: "Vergleiche D6 mit =MAX($D$6:$D$17). Für „nichts“ tippst du zwei Anführungszeichen: \"\"", p: { blatt: "Beutebuch", formel: { z: "G6:G17", soll: '=WENN(D6=MAX($D$6:$D$17);"Rekord";"")', muss: ["WENN", "MAX"] } } },
          { t: "<b>Zeile 18:</b> Zähl Fliegen, Raupen, Beute und Nektar zusammen.", tipp: "B18, C18, D18 und F18. In Spalte E stehen Texte, dort gibt es nichts zu addieren.", p: { blatt: "Beutebuch", formel: [{ z: "B18:D18", soll: "=SUMME(B6:B17)" }, { z: "F18", soll: "=SUMME(F6:F17)" }] } },
        ],
      },
      { art: "finde", titel: "Dr. Brummers Notizzettel", min: 4, info: "Sie will auch WENN benutzen. Klicke auf alles, was so nicht geht oder etwas Falsches liefert.", figur: F + "brummer.svg",
        teile: [
          ['=WENN(D6>40;"ja";"nein")', ""],
          ['=WENN(D6>40,"ja","nein")', "In der deutschen Version trennt der Strichpunkt die Angaben. Das Komma gehört zu den Dezimalzahlen."],
          ['=WENN(D6=>40;"ja";"nein")', "Das Gleichheitszeichen steht immer hinten: >="],
          ["=WENN(D6>40;D6*0,5;0)", ""],
          ['=WENN(D6>"40";1;0)', "In Anführungszeichen ist die 40 ein Text. Zahlen stehen ohne."],
          ['=WENN(D6>40;"ja")', "Der Sonst-Teil fehlt. Bei Nein steht dann FALSCH in der Zelle."],
        ],
      },
      { art: "aufgaben", titel: "Kein Motiv", min: 4,
        aufgaben: [
          ["Wie viele Tiere hat Wiebke in den zwölf Tagen insgesamt gefangen?", "511", "320 Fliegen + 191 Raupen = 511", ["D18 verrät es dir."]],
          ["Was beweist das Beutebuch?", ["Wiebke ist sehr sportlich.", "*Wiebke jagt Insekten und braucht keinen Schinken.", "Im Juli gibt es viele Fliegen."], "Feldwespen füttern ihre Larven mit Fliegen und Raupen. Sie selbst trinken Nektar."],
          ["Warum ist Dr. Brummer keine gute Staatsanwältin für diesen Fall?", ["Sie kann nicht rechnen.", "*Sie ist eine Fliege und hat vor Wiebke Angst.", "Sie war selbst am Buffet."], "So jemanden nennt man vor Gericht <b>befangen</b>. Libby macht sich eine Notiz."],
        ],
      },
      { art: "auftrag", name: "Arbeite in Excel", titel: "Besser als der Durchschnitt", min: 6, zusatz: "Für Schnelle", info: "Auch in der Prüfung darf eine Funktion stehen.",
        liste: [
          "Schreib in Spalte H eine Formel: Liegt die Beute über dem <b>Durchschnitt</b> aller Tage, erscheint ein ★, sonst nichts.",
          "Wie viele Sterne sind es? Zähl sie mit ZÄHLENWENN.",
          "Ändere das Soll in B3 auf 50. An wie vielen Tagen hätte Wiebke es dann geschafft? Zähl auch das mit einer Formel.",
        ],
      },
    ],
  },

  // ---------- 7: Das Alibi ----------
  {
    titel: "Das Alibi", bild: "bilder/informatik/i221-7.svg", figur: F + "libby-akte.svg", info: "Rechnen mit Uhrzeiten",
    material: EXCEL,
    start: "„Wo war Ihre Mandantin um 16:47 Uhr?“ Zum Glück ist ein Wespennest besser bewacht als jedes Museum. Die Wächterin am Eingang schreibt jeden Flug auf: wann es losgeht und wann jemand zurückkommt. Acht Flüge, auf die Minute genau.",
    schritte: [
      { art: "spiel", name: "uhrwerk", wort: "Training", titel: "Ein Tag ist eine 1", min: 7, info: "Excel speichert jede Uhrzeit als Teil eines Tages. Nur deshalb kann man mit Uhrzeiten rechnen.",
        daten: {
          runden: [
            { art: "stell", t: "Stell <b>12:00&nbsp;Uhr</b> ein. Welche Zahl speichert Excel?", zeit: "12:00", danach: "Mittag ist ein halber Tag: 0,5" },
            { art: "stell", t: "Stell die Uhr so, dass Excel <b>0,75</b> speichert.", zeit: "18:00", danach: "Drei Viertel von 24 Stunden sind 18 Stunden." },
            { art: "frage", t: "In einer Zelle steht 0,25. Du stellst das Format auf „Uhrzeit“. Was zeigt Excel?", zahl: 0.25, antwort: "06:00", wahl: ["02:50", "25:00", "15:00"], danach: "Ein Viertel von 24 Stunden sind 6 Stunden." },
            { art: "frage", t: "Ein Flug geht von 11:00 bis 14:00 Uhr. Was liefert die Formel <b>zurück − ab</b>, als Uhrzeit angezeigt?", antwort: "03:00", wahl: ["3", "25:00", "01:25"], danach: "Excel rechnet 0,5833… − 0,4583… = 0,125. Das sind 3 Stunden." },
            { art: "frage", t: "Und wie rechnest du 0,125 Tage in <b>Minuten</b> um?", antwort: "· 24 · 60", wahl: ["· 60", ": 24", "· 100"], danach: "0,125 · 24 · 60 = 180 Minuten. Ein Tag hat 24 Stunden mit je 60 Minuten." },
          ],
        },
      },
      { art: "lies", titel: "Aus einer Uhrzeit Minuten machen", min: 3,
        text: [
          "Zwei Funktionen holen die Teile aus einer Uhrzeit heraus. In D6 steht zum Beispiel 01:38:",
          '<table class="wi-merktab"><tr><th>Formel</th><th>liefert</th></tr><tr><td><code>=STUNDE(D6)</code></td><td>1</td></tr><tr><td><code>=MINUTE(D6)</code></td><td>38</td></tr><tr><td><code>=STUNDE(D6)*60+MINUTE(D6)</code></td><td>98</td></tr></table>',
          "1 Stunde sind 60 Minuten, dazu kommen die 38 Minuten. Das sind zusammen <b>98 Minuten</b>.",
        ],
        hilfe: ["Zeigt Excel statt 98 etwas wie 00:00? Dann steht die Zelle noch im Format „Uhrzeit“. Stell sie auf {Start > Zahlenformat > Standard}."],
      },
      { art: "arbeitsmappe", titel: "Das Flugbuch der Wächterin", min: 20, info: "War Wiebke zur Tatzeit unterwegs? Nur dann könnte sie es gewesen sein.",
        dateien: start("07-alibi"), bild: ziel(7), alt: "Flugbuch in Excel: Um 16:47 Uhr war Wiebke bei keinem Flug unterwegs",
        auftraege: [
          { t: "<b>D6 bis D13:</b> Wie lange dauert jeder Flug?", tipp: "zurück minus ab", p: { blatt: "Flugbuch", formel: { z: "D6:D13", soll: "=C6-B6" } } },
          { t: "<b>E6 bis E13:</b> die Dauer in <b>Minuten</b> als ganze Zahl", tipp: "=STUNDE(D6)*60+MINUTE(D6) Steht 00:00 in der Zelle, stell sie auf {Start > Zahlenformat > Standard}.", p: { blatt: "Flugbuch", formel: { z: "E6:E13", soll: "=STUNDE(D6)*60+MINUTE(D6)", hinweis: "Der dritte Flug dauert länger als eine Stunde, auch der muss stimmen." }, zahlenformat: { z: "E6:E13", so: [[38, "38"]] } } },
          { t: "<b>F6 bis F13 (schon weg?):</b> 1, wenn der Flug zur Tatzeit aus B3 schon begonnen hat, sonst 0", tipp: "Ist „ab“ früher als die Tatzeit oder gleich? =WENN(B6<=$B$3;1;0)", p: { blatt: "Flugbuch", formel: { z: "F6:F13", soll: "=WENN(B6<=$B$3;1;0)", proben: [{ B6: 0.7 }], hinweis: "Steht in der Formel $B$3?" } } },
          { t: "<b>G6 bis G13 (noch weg?):</b> 1, wenn Wiebke erst <b>nach</b> der Tatzeit zurückkam, sonst 0", tipp: "Jetzt vergleichst du „zurück“ mit der Tatzeit, diesmal mit >.", p: { blatt: "Flugbuch", formel: { z: "G6:G13", soll: "=WENN(C6>$B$3;1;0)", proben: [{ C6: 0.71 }] } } },
          { t: "<b>H6 bis H13:</b> „unterwegs“, wenn <b>beides</b> eine 1 ist, sonst „im Nest“", tipp: "Zähl F und G zusammen: Nur bei 2 stimmt beides.", p: { blatt: "Flugbuch", formel: { z: "H6:H13", soll: '=WENN(F6+G6=2;"unterwegs";"im Nest")', muss: ["WENN"], proben: [{ B6: 0.69, C6: 0.71 }] } } },
          { t: "<b>D15:</b> die gesamte Flugzeit. <b>D16:</b> Steht in Spalte H kein einziges Mal „unterwegs“, soll „Alibi“ erscheinen, sonst „kein Alibi“.", tipp: "D16 verkettet zwei Funktionen: =WENN(ZÄHLENWENN(H6:H13;\"unterwegs\")=0;…;…)", p: { blatt: "Flugbuch", formel: [{ z: "D15", soll: "=SUMME(D6:D13)" }, { z: "D16", soll: '=WENN(ZÄHLENWENN(H6:H13;"unterwegs")=0;"Alibi";"kein Alibi")', muss: ["WENN"], proben: [{ B6: 0.69, C6: 0.71 }] }] } },
        ],
        hilfe: ["Steht irgendwo ######? Dann ist die Spalte zu schmal, oder die Zeit ist kleiner als null. Prüfe, ob du „zurück minus ab“ gerechnet hast."],
      },
      { art: "spiel", name: "tippformel", wort: "Ohne Netz", titel: "Jetzt ohne Startdatei", min: 7, info: "Drei Formeln, selbst getippt. Auf Zellen darfst du klicken, wie in Excel.",
        daten: {
          blatt: { kopf: [3], breit: { A: 12, B: 9, C: 9, D: 9, E: 10, F: 12 }, format: { B1: "hh:mm", B4: "hh:mm", B5: "hh:mm", B6: "hh:mm", C4: "hh:mm", C5: "hh:mm", C6: "hh:mm", D: "hh:mm" }, zellen: { A1: "Gong", B1: 0.3958333333333333, A3: "Stunde", B3: "von", C3: "bis", D3: "Dauer", E3: "Minuten", F3: "beim Gong", A4: "Mathe", B4: 0.3333333333333333, C4: 0.3645833333333333, A5: "Sport", B5: 0.3645833333333333, C5: 0.4270833333333333, A6: "IT", B6: 0.4479166666666667, C6: 0.5104166666666666 } },
          runden: [
            { t: "Wie lange dauert jede Stunde?", z: "D4:D6", soll: "=C4-B4", tipp: "bis minus von" },
            { t: "Rechne die Dauer in Minuten um.", z: "E4:E6", soll: "=STUNDE(D4)*60+MINUTE(D4)", tipp: "Stunden mal 60 plus Minuten. Du brauchst STUNDE und MINUTE." },
            { t: "War die Stunde beim Gong um 09:30 Uhr <b>schon vorbei</b>? „ja“ oder „nein“", z: "F4:F6", soll: '=WENN(C4<=$B$1;"ja";"nein")', muss: ["WENN"], tipp: "Vergleiche das Ende der Stunde mit B1. Denk an die $." },
          ],
        },
      },
      { art: "aufgaben", titel: "Hohes Gericht!", min: 5,
        aufgaben: [
          ["Wo war Wiebke um 16:47 Uhr?", ["am Buffet", "*im Nest", "auf dem Weg nach Hause"], "Um 16:44 Uhr kam sie zurück, um 16:52 Uhr flog sie wieder los. Drei Minuten vor der Tat war sie daheim."],
          ["Wie viele Minuten war sie an diesem Tag insgesamt in der Luft?", "267", "4:27 Stunden = 4 · 60 + 27 = 267 Minuten", ["Zähl Spalte E zusammen oder rechne D15 um."]],
          ["Dr. Brummer: „Das Flugbuch ist gefälscht!“ Welcher Beweis passt zum Alibi?", ["*Kein Zeuge in der Nähe hat eine Wespe gesehen.", "Die Breze hat 1,20&nbsp;€ gekostet.", "Es sind 14 Krümelproben."], "Ein Beweis ist stark, wenn ein zweiter dasselbe sagt."],
        ],
      },
      { art: "aufgaben", titel: "Über Mitternacht", min: 5, zusatz: "Für Schnelle", info: "Hornisse Hulda arbeitet nachts: von 22:00 bis 02:00 Uhr. Probier es in Excel aus!",
        aufgaben: [
          ["Was zeigt Excel bei <b>=C1-B1</b>, wenn in B1 22:00 und in C1 02:00 steht?", ["04:00", "20:00", "*######"], "2 Uhr ist eine kleinere Zahl als 22 Uhr, also wird das Ergebnis negativ. Negative Uhrzeiten kann Excel nicht anzeigen."],
          ["Mit welcher Formel klappt es?", ["=B1-C1", "*=C1+1-B1", "=C1*24-B1"], "+1 heißt: ein Tag später. Wie das für Tag- und Nachtflüge gleichzeitig geht, zeigt dir Hulda in Modul 2.2.2."],
        ],
      },
    ],
  },

  // ---------- 8: Ordnung in der Kartei ----------
  {
    titel: "Ordnung in der Kartei", bild: "bilder/informatik/i221-8.svg", figur: F + "amei.svg", info: "Sortieren nach einer und mehreren Ebenen",
    material: EXCEL,
    start: "Amei räumt auf. Sie ist eine Ameise, sie kann nicht anders. In der Arten-Kartei des Gerichts stehen neun Wespenarten, kreuz und quer. Vielleicht verrät eine gute Ordnung, wer überhaupt an den Kaffeetisch kommt.",
    schritte: [
      { art: "spiel", name: "umsortieren", wort: "Training", titel: "Wonach wird sortiert?", min: 9, info: "Stell ein, in welcher Spalte sortiert wird und in welche Richtung.",
        daten: {
          kopf: ["Art", "Volk bis", "am Tisch"],
          zeilen: [["Deutsche Wespe", 7000, "ja"], ["Gemeine Wespe", 5000, "ja"], ["Hornisse", 700, "nein"], ["Waldwespe", 300, "nein"], ["Sächsische Wespe", 300, "nein"], ["Rote Wespe", 200, "nein"], ["Feldwespe", 30, "nein"]],
          runden: [
            { t: "Alle Arten in der Reihenfolge des <b>Alphabets</b>", nach: [["Art", "auf"]], danach: "Von A nach Z, also aufsteigend. „Sächsische“ steht nach „Rote“." },
            { t: "Das <b>größte Volk</b> zuerst", nach: [["Volk bis", "ab"]], danach: "Von groß nach klein heißt absteigend. Zwei Arten haben 300 Tiere: Bei Gleichstand ist die Reihenfolge offen." },
            { t: "Noch einmal das größte Volk zuerst. Bei <b>Gleichstand</b> entscheidet das Alphabet.", nach: [["Volk bis", "ab"], ["Art", "auf"]], danach: "Die zweite Ebene entscheidet nur, wenn die erste unentschieden ist." },
            { t: "Zuerst alle, die an den <b>Tisch</b> kommen (ja vor nein). Darin das <b>kleinste Volk</b> zuerst.", nach: [["am Tisch", "auf"], ["Volk bis", "auf"]], danach: "„ja“ kommt im Alphabet vor „nein“, deshalb aufsteigend." },
          ],
        },
      },
      { art: "lies", titel: "So geht es in Excel", min: 3,
        text: [
          "<b>Eine Ebene:</b> Klicke <b>eine</b> Zelle in der Spalte an. Dann {Daten > Von A bis Z sortieren} oder {Daten > Von Z bis A sortieren}.",
          "<b>Mehrere Ebenen:</b> Klicke irgendwo in die Tabelle, dann {Daten > Sortieren}. Mit {Ebene hinzufügen} kommt „Dann nach“ dazu.",
          "<b>Achtung:</b> Markiere nie nur eine einzelne Spalte! Sonst bewegen sich nur diese Zellen, und jede Art bekommt ein fremdes Volk. Fragt Excel nach, wähle {Markierung erweitern}.",
        ],
        hilfe: ["Ist die Überschrift mit in die Liste gerutscht? Dann fehlt im Fenster „Sortieren“ das Häkchen bei „Daten haben Überschriften“."],
      },
      { art: "arbeitsmappe", titel: "Drei Stapel für Amei", min: 17, info: "Drei Blätter, drei Ordnungen. Die Zeilen müssen dabei zusammenbleiben.",
        dateien: start("08-kartei"), bild: ziel(8), alt: "Arten-Kartei in Excel, nach der Größe des Volkes sortiert",
        auftraege: [
          { t: "Blatt <b>Arten</b>: das größte Volk zuerst, das kleinste zuletzt", tipp: "Klicke eine Zahl in Spalte C an. Von groß nach klein ist absteigend.", p: { blatt: "Arten", sortiert: { z: "A5:E13", nach: [["C", "ab"]], zeilen: ARTEN } } },
          { t: "Blatt <b>Zeugen</b>: zuerst nach dem, was sie <b>sahen</b> (A bis Z), dann nach <b>Punkten</b> (die meisten zuerst)", tipp: "Zwei Ebenen: sah, aufsteigend. Dann nach: Punkte, absteigend.", p: { blatt: "Zeugen", sortiert: { z: "A5:E28", nach: [["C", "auf"], ["E", "ab"]], zeilen: ZEUGEN } } },
          { t: "Blatt <b>Bücherkiste</b>: nach <b>Regal</b>, dann nach <b>Autor</b>, dann nach <b>Jahr</b>, alles aufsteigend", tipp: "Drei Ebenen. Die wichtigste steht oben.", p: { blatt: "Bücherkiste", sortiert: { z: "A5:D12", nach: [["C", "auf"], ["B", "auf"], ["D", "auf"]], zeilen: ["Recht für Insekten|Käfer, Hans|B|2019", "Streifen im Wandel der Zeit|Hummel, Ute|A|2021", "Mein Leben als Zeuge|Assel, Kurt|C|2016", "Stachel und Strafe|Käfer, Hans|B|2008", "Wer zirpt, der lügt|Grille, Gerti|A|2018", "Spuren lesen für Anfänger|Assel, Kurt|B|2012", "Die Semmel in der Geschichte|Motte, Rosa|C|2020", "Kleines Flug-Einmaleins|Hummel, Ute|A|2014"] } } },
        ],
        hilfe: ["Ist etwas schiefgegangen? <b>Strg + Z</b> macht das Sortieren rückgängig."],
      },
      { art: "aufgaben", titel: "Da hat jemand gepfuscht", min: 7, info: "Dr. Brummer hat heimlich auch sortiert.", figur: F + "brummer.svg",
        aufgaben: [
          ['<table class="wi-merktab"><tr><th>Art</th><th>Volk bis</th></tr><tr><td>Deutsche Wespe</td><td>30</td></tr><tr><td>Feldwespe</td><td>7.000</td></tr><tr><td>Hornisse</td><td>700</td></tr></table>Was ist hier passiert?', ["Sie hat absteigend sortiert.", "*Sie hat nur Spalte A sortiert und die Zahlen stehen gelassen.", "Die Zahlen sind falsch gerundet."], "Jetzt hätte die harmlose Feldwespe angeblich 7000 Verwandte. Aus Daten ist Unsinn geworden."],
          ["In einer Spalte stehen 9, 10 und 100 als <b>Text</b>. Wie sortiert Excel sie aufsteigend?", ["9, 10, 100", "*10, 100, 9", "100, 10, 9"], "Texte werden Zeichen für Zeichen verglichen, und die 1 kommt vor der 9. Zahlen müssen deshalb Zahlen sein."],
          ["Nach welcher Spalte sortierst du, um die <b>Top 3 der größten Arten</b> sofort zu sehen?", ["Art, aufsteigend", "Größe, aufsteigend", "*Größe, absteigend"], "Dann steht die Hornisse mit 25 mm ganz oben."],
          ["Sieh in deine sortierte Kartei: Wie viele Tiere hat ein Volk der Feldwespe höchstens?", "30", "Ganz unten in der Liste. 30 Tiere gegen 7000 bei der Deutschen Wespe."],
        ],
      },
      { art: "frei", titel: "Eine Notiz für Libby", min: 5, info: "Libby fragt: „Was sagt uns die Kartei über Wiebke?“ Antworte in ganzen Sätzen.",
        felder: [
          ["Welche Arten kommen an den Kaffeetisch? Was fällt dir an ihren Völkern auf?", "Nur die Deutsche und die Gemeine Wespe kommen an den Tisch. Sie haben mit Abstand die größten Völker: bis zu 7000 und 5000 Tiere."],
          ["Was bedeutet das für Wiebke?", "Wiebke ist eine Feldwespe. Diese Art hat kleine Völker und geht nicht an den Tisch. Sie wurde verwechselt, nur weil sie gestreift ist."],
        ],
      },
      { art: "arbeitsmappe", titel: "Nur das Wichtige zeigen", min: 6, zusatz: "Für Schnelle", info: "Ein <b>Filter</b> versteckt alle Zeilen, die man gerade nicht braucht. Gelöscht wird nichts.",
        dateien: start("08-kartei"),
        auftraege: [
          { t: "Blatt <b>Zeugen</b>: Schalte den Filter ein und zeig nur die Zeugen, die einen <b>Hund</b> sahen.", tipp: "Klicke in die Tabelle, dann {Daten > Filtern}. Neben jeder Überschrift erscheint ein Pfeil. Entferne bei „sah“ alle Häkchen außer Hund.", p: { blatt: "Zeugen", filter: { z: "A5:E28", zeigt: '=C5="Hund"' } } },
        ],
      },
    ],
  },

  // ---------- 9: Die Krümelspur ----------
  {
    titel: "Die Krümelspur", bild: "bilder/informatik/i221-9.svg", figur: F + "libby.svg", info: "Bedingte Formatierung",
    material: EXCEL,
    start: "Amei hat den ganzen Pausenhof abgesucht, Quadratmeter für Quadratmeter, und überall Krümel gezählt. Das Ergebnis: 144 Zahlen. Libby starrt darauf und sieht nur Zahlen. Aber was wäre, wenn die Zahlen Farbe bekämen?",
    schritte: [
      { art: "spiel", name: "faerben", wort: "Training", titel: "Welche Regel steckt dahinter?", min: 11, info: "Excel kann Zellen von selbst färben, wenn eine Bedingung stimmt. Das heißt <b>bedingte Formatierung</b>.",
        daten: {
          blatt: { kopf: [1], breit: { A: 9, B: 9, C: 9 }, zellen: { A1: "Zeuge", B1: "sah", C1: "Punkte", A2: "Mia", B2: "Hund", C2: 4, A3: "Jonas", B3: "Wespe", C3: 1, A4: "Pola", B4: "Hund", C4: 5, A5: "Pit", B5: "nichts", C5: 1, A6: "Emre", B6: "Hund", C6: 3, A7: "Lena", B7: "Krähe", C7: 2, A8: "Karl", B8: "nichts", C8: 2 } },
          runden: [
            { t: "Die glaubwürdigsten Zeugen sind grün.", bereich: "C2:C8", ziel: { op: ">=", w: 4, farbe: "gruen" }, danach: "Ab 4 Punkten. „Größer als 3“ färbt hier dasselbe." },
            { t: "Wer wenige Punkte hat, ist rot.", bereich: "C2:C8", ziel: { op: "<=", w: 2, farbe: "rot" }, danach: "Höchstens 2 Punkte" },
            { t: "Diese Zellen sind gelb. Es geht um ein Wort!", bereich: "B2:B8", ziel: { op: "=", w: "Hund", farbe: "gelb" }, danach: "Auch Texte funktionieren: gleich Hund" },
            { t: "Blau sind zwei verschiedene Wörter. Sie haben einen <b>Buchstaben</b> gemeinsam, den die anderen nicht haben.", bereich: "B2:B8", ziel: { op: "enthält", w: "e", farbe: "blau" }, danach: "„Textinhalt“ sucht auch mitten im Wort: Wesp<b>e</b> und Kräh<b>e</b>." },
          ],
        },
      },
      { art: "arbeitsmappe", titel: "144 Zahlen bekommen Farbe", min: 10, info: "Der Pausenhof als Karte: Jede Zelle ist ein Quadratmeter. Die Zahl sagt, wie viele Krümel dort lagen.",
        dateien: start("09-spur"), bild: ziel(9), alt: "Hofplan in Excel: Eine rote Spur führt vom Biertisch quer über den Hof",
        auftraege: [
          { t: "Markiere auf dem Blatt <b>Hofplan</b> alle Zahlen (<b>B4 bis M15</b>) und wähle eine <b>Farbskala</b>.", tipp: "{Start > Bedingte Formatierung > Farbskalen} Nimm eine, bei der viele Krümel kräftig und wenige blass sind, zum Beispiel Weiß-Rot.", p: { blatt: "Hofplan", bedingt: { z: "B4:M15", art: "farbskala" } } },
          { t: "Die Spur beginnt am Biertisch 7 in C5. Wo <b>endet</b> sie? Schreib die Adresse in <b>P6</b>.", tipp: "Folge den kräftigen Farben. Die Adresse beginnt mit dem Buchstaben der Spalte.", p: { blatt: "Hofplan", zellen: { P6: [/^\s*\$?L\$?14\s*$/i, "Dort endet die Spur nicht. Folge den kräftigen Farben bis zur letzten Zelle."] } } },
          { t: "<b>P7:</b> Wie viele Krümel liegen in der vollsten Zelle? Rechne es mit einer Funktion aus.", tipp: "=MAX(B4:M15)", p: { blatt: "Hofplan", formel: { z: "P7", soll: "=MAX(B4:M15)" } } },
        ],
      },
      { art: "arbeitsmappe", titel: "Die Zeugen-Ampel", min: 11, info: "Dieselbe Datei, Blatt „Ampel“. Hier schreibst du die Regeln selbst.",
        dateien: start("09-spur"), bild: ziel("9b"), alt: "Zeugenliste in Excel mit grünen, roten und gelben Zellen",
        auftraege: [
          { t: "Markiere die <b>Punkte</b> (E5 bis E28). Ab <b>4&nbsp;Punkten</b> wird die Zelle <b>grün</b>.", tipp: "{Start > Bedingte Formatierung > Regeln zum Hervorheben von Zellen > Größer als} Größer als 3 ist bei ganzen Zahlen dasselbe wie ab 4. Unter {Weitere Regeln} gibt es auch „größer oder gleich“.", p: { blatt: "Ampel", bedingt: { z: "E5:E28", wenn: "=E5>=4", farbe: "grün" } } },
          { t: "Bis <b>2&nbsp;Punkte</b> wird die Zelle <b>rot</b>.", tipp: "Eine zweite Regel für denselben Bereich: Kleiner als 3", p: { blatt: "Ampel", bedingt: { z: "E5:E28", wenn: "=E5<=2", farbe: "rot" } } },
          { t: "Spalte C: Steht dort <b>Hund</b>, wird die Zelle <b>gelb</b>.", tipp: "Markiere C5 bis C28. {Regeln zum Hervorheben von Zellen > Gleich} oder {Textinhalt}", p: { blatt: "Ampel", bedingt: { z: "C5:C28", wenn: '=C5="Hund"', farbe: "gelb" } } },
          { t: "Der Test: Gib <b>Jonas</b> (Zeile 6) statt 1 jetzt <b>5&nbsp;Punkte</b>. Wird die Zelle grün? Dann mach es mit <b>Strg + Z</b> rückgängig.", tipp: "Genau das ist der Vorteil: Die Farbe passt sich an, und niemand malt mehr von Hand.", p: { blatt: "Ampel", bedingt: { z: "E5:E28", wenn: "=E5>=4", farbe: "grün" }, werte: { E6: 1 } } },
        ],
        hilfe: ["Ist eine Regel falsch? Unter {Start > Bedingte Formatierung > Regeln verwalten} kannst du sie ändern oder löschen."],
      },
      { art: "ordnen", titel: "WENN oder bedingte Formatierung?", min: 4, info: "Beide prüfen eine Bedingung. Was brauchst du wofür?", gruppen: ["WENN", "bedingte Formatierung"],
        dinge: [
          ["In der Zelle soll „zu schwer“ stehen.", 0],
          ["Große Zahlen sollen rot leuchten.", 1],
          ["Für jedes Tier über dem Soll gibt es Nektar.", 0],
          ["Alle Wochenenden im Kalender werden grau.", 1],
          ["Im Hofplan soll man die Spur sehen.", 1],
          ["Eine andere Zelle soll mit dem Ergebnis weiterrechnen.", 0],
        ],
        hilfe: ["WENN ändert den <b>Inhalt</b> einer Zelle, die bedingte Formatierung nur ihr <b>Aussehen</b>."],
      },
      { art: "aufgaben", titel: "Wohin führt die Spur?", min: 4,
        aufgaben: [
          ['<img src="bilder/wiebke/hof.svg" alt="Plan vom Pausenhof: In C5 steht Biertisch 7, in L14 liegt hinter der Hecke eine karierte Decke">Vergleiche die Karte mit deinem Hofplan. Was liegt dort, wo die Spur endet?', ["ein Wespennest", "*eine karierte Hundedecke", "die Mülltonne"], "In L14 liegt Wastls Decke. Und genau diese Probe hat in Stunde 3 niemand gewogen."],
          ["Eine Wespe fliegt. Warum spricht die Spur gegen Dr. Brummer?", ["Wespen machen keine Krümel.", "*Eine Spur am Boden hinterlässt, wer die Semmel zu Fuß wegträgt.", "Die Spur ist zu kurz."], "Alle paar Schritte fiel etwas herunter. Das war jemand mit vier Pfoten."],
        ],
      },
      { art: "arbeitsmappe", titel: "Die ganze Zeile", min: 8, zusatz: "Für Schnelle", info: "Bisher färbt sich nur die Zelle selbst. Mit einer Formel klappt es für die ganze Zeile.",
        dateien: start("09-spur"), bild: ziel("9c"), alt: "Zeugenliste in Excel, bei nahen Zeugen ist die ganze Zeile blau",
        auftraege: [
          { t: "Blatt <b>Ganze Zeile</b>: Alle Zeugen, die <b>näher als 10&nbsp;m</b> standen, bekommen eine <b>blaue Zeile</b>.", tipp: "Markiere A5 bis E28. {Bedingte Formatierung > Neue Regel > Formel zur Ermittlung der zu formatierenden Zellen verwenden} Die Formel heißt =$D5<10. Das $ hält die Spalte D fest, die Zeile wandert mit.", p: { blatt: "Ganze Zeile", bedingt: { z: "A5:E28", wenn: "=$D5<10", farbe: "blau" } } },
        ],
      },
    ],
  },

  // ---------- 10: Mit Einheit, bitte! ----------
  {
    titel: "Mit Einheit, bitte!", bild: "bilder/informatik/i221-10.svg", figur: F + "zwick-denkt.svg", info: "Benutzerdefinierte Zahlenformate",
    material: EXCEL,
    start: "Richter Zwick blättert in den Zahlen aus dem Labor. „95000. Fünfundneunzigtausend was? Äpfel? Ohren?“ Er setzt die Brille ab. „Ohne Einheit ist eine Zahl kein Beweis, sondern ein Gerücht.“",
    schritte: [
      { art: "arbeitsmappe", titel: "Warum nicht einfach dazutippen?", min: 6, info: "Zwei Krümel, zweimal dieselben Gewichte. In Spalte C hat jemand „mg“ dazugetippt.",
        dateien: start("10-labor"),
        auftraege: [
          { t: "Blatt <b>Versuch</b>, Zelle <b>B7</b>: Zähl B5 und B6 zusammen.", tipp: "=B5+B6", p: { blatt: "Versuch", formel: { z: "B7", soll: "=B5+B6" } } },
          { t: "Zelle <b>C7</b>: Zähl genauso C5 und C6 zusammen. Was kommt heraus?", tipp: "Erschrick nicht! #WERT! ist hier die richtige Antwort.", p: { blatt: "Versuch", formel: { z: "C7", soll: "=C5+C6", fest: true } } },
        ],
        hilfe: ["„18 mg“ ist für Excel ein Text, genau wie „Hallo“. Mit Texten kann man nicht rechnen. In B5 steht die Zahl 18, und das Format hängt „mg“ nur für die Augen an."],
      },
      { art: "spiel", name: "formatcode", wort: "Training", titel: "Erfinde das Format", min: 12, info: "Ein Zahlenformat ist ein kleiner Code. Die Vorschau zeigt dir sofort, was Excel daraus macht.",
        daten: {
          runden: [
            { t: "Zwei Nachkommastellen und dahinter <b>mg</b>", w: 2.5, soll: "2,50 mg", code: '0,00 "mg"', proben: [[12, "12,00 mg"]], knoepfe: ["0", "0,00", " ", '"mg"', "mg"], danach: "Jede 0 ist ein Platz für eine Ziffer. Text steht in Anführungszeichen." },
            { t: "Große Zahlen brauchen einen <b>Punkt</b> bei den Tausendern.", w: 95000, soll: "95.000 mg", code: '#.##0 "mg"', proben: [[7, "7 mg"]], knoepfe: ["0", "#.##0", " ", '"mg"'], danach: "#.##0 setzt den Punkt nur, wenn die Zahl groß genug ist.", nein: "Probier den Baustein #.##0." },
            { t: "Beweisnummern haben immer <b>drei Stellen</b>.", w: 7, soll: "Beweis 007", code: '"Beweis "000', proben: [[12, "Beweis 012"], [473, "Beweis 473"]], knoepfe: ["0", "000", " ", '"Beweis"', '"00"'], danach: "Drei Nullen: Fehlende Stellen füllt Excel mit 0 auf." },
            { t: "Ein Datum mit dem <b>Wochentag</b>", w: ["16.07.2027"], soll: "Fr, 16.07.", code: "TTT, TT.MM.", proben: [[["19.07.2027"], "Mo, 19.07."]], knoepfe: ["TT", "TTT", "TTTT", "MM", ", ", "."], danach: "TT ist der Tag als Zahl, TTT der kurze und TTTT der ganze Wochentag." },
            { t: "Minuspunkte sollen <b>rot</b> sein.", w: -4, soll: "-4 Punkte", code: '0 "Punkte";[Rot]-0 "Punkte"', proben: [[3, "3 Punkte"]], knoepfe: ["0", " ", '"Punkte"', ";", "[Rot]", "-"], danach: "Vor dem Strichpunkt steht das Format für positive Zahlen, dahinter das für negative.", nein: "Du brauchst zwei Formate, getrennt durch einen Strichpunkt: eines für plus, eines für minus." },
          ],
        },
      },
      { art: "arbeitsmappe", titel: "Das Laborblatt für den Richter", min: 15, info: "Öffne die Zellen mit <b>Strg + 1</b>, dann {Zahlen > Benutzerdefiniert}. Den Code schreibst du in das Feld „Typ“.",
        dateien: start("10-labor"), bild: ziel(10), alt: "Laborblatt in Excel: Alle Zahlen haben Einheiten",
        auftraege: [
          { t: "Blatt <b>Labor</b>, Spalte A: Aus 1 wird <b>Beweis 001</b>.", tipp: "\"Beweis \"000 Das Leerzeichen steht mit in den Anführungszeichen.", p: { blatt: "Labor", zahlenformat: { z: "A5:A10", so: [[1, "Beweis 001"], [12, "Beweis 012"]] } } },
          { t: "Spalte B: Datum mit kurzem Wochentag, also <b>Fr, 16.07.</b> Spalte C: Uhrzeit mit <b>Uhr</b>, also <b>16:49 Uhr</b>", tipp: "TTT, TT.MM. und hh:mm \"Uhr\"", p: { blatt: "Labor", zahlenformat: [{ z: "B5:B10", so: [[46584, "Fr, 16.07."]] }, { z: "C5:C10", so: [[0.7006944444444444, "16:49 Uhr"]] }] } },
          { t: "Spalte D: zwei Nachkommastellen, Tausenderpunkt und <b>mg</b>", tipp: "#.##0,00 \"mg\"", p: { blatt: "Labor", zahlenformat: { z: "D5:D10", so: [[95000, "95.000,00 mg"], [74.1, "74,10 mg"]] } } },
          { t: "Spalte F: Tausenderpunkt und <b>Flüge</b>", tipp: "#.##0 \"Flüge\"", p: { blatt: "Labor", zahlenformat: { z: "F5:F10", so: [[10250, "10.250 Flüge"], [473, "473 Flüge"]] } } },
          { t: "Spalte G: <b>Punkte</b>, und negative Zahlen sind <b>rot</b> mit Minus.", tipp: "0 \"Punkte\";[Rot]-0 \"Punkte\"", p: { blatt: "Labor", zahlenformat: { z: "G5:G10", so: [[3, "3 Punkte"], [-2, "-2 Punkte"]], farbe: [[-2, "rot"]] } } },
          { t: "Spalte E, die schwerste: Vor Plusgraden steht ein <b>+</b>, also <b>+2,5&nbsp;°C</b> und <b>-1,2&nbsp;°C</b>.", tipp: "+0,0 \"°C\";-0,0 \"°C\";0,0 \"°C\" Der dritte Teil gilt für die Null. Das ° liegt links oben neben der 1.", p: { blatt: "Labor", zahlenformat: { z: "E5:E10", so: [[2.5, "+2,5 °C"], [-1.2, "-1,2 °C"]] } } },
        ],
      },
      { art: "paare", titel: "Code und Anzeige", min: 3, info: "In der Zelle steht 1234,5. Was zeigt Excel?",
        paare: [
          ["0", "1235"],
          ["0,00", "1234,50"],
          ["#.##0,0", "1.234,5"],
          ['0 "Stück"', "1235 Stück"],
          ["000000", "001235"],
        ],
      },
      { art: "aufgaben", titel: "Nur eine Brille", min: 4,
        aufgaben: [
          ["In A1 steht 18, angezeigt wird „18 mg“. Was liefert =A1*2, wenn die Zelle das Format „Standard“ hat?", "36", "Gespeichert ist die Zahl 18. Mit ihr rechnet Excel."],
          ["Mit welchem Code wird aus 5 die Anzeige „5 €/kg“?", ["0 €/kg", "*0 \"€/kg\"", "\"0 €/kg\""], "Nur der Text kommt in die Anführungszeichen. Steht auch die 0 darin, ist sie kein Platz für eine Ziffer mehr."],
          ["Wofür ist ein Zahlenformat <b>nicht</b> geeignet?", ["für eine Einheit hinter der Zahl", "für einen Wochentag beim Datum", "*um aus Gramm Kilogramm zu machen"], "Ein Format rechnet nichts um. Stünde hinter 500 einfach „kg“, wäre das schlicht gelogen."],
        ],
      },
      { art: "auftrag", name: "Arbeite in Excel", titel: "Formate mit Köpfchen", min: 6, zusatz: "Für Schnelle", info: "In eckigen Klammern darf sogar eine Bedingung stehen.",
        liste: [
          "Tippe drei Zahlen ein: 3, 0 und −5. Gib ihnen das Format <b>[Grün]\"gut\";[Rot]\"schlecht\";\"genau null\"</b>",
          "Probier bei 250 und 4200 das Format <b>[>=1000]0,0. \"kg\";0 \"g\"</b> Der Punkt am Ende teilt die Anzeige durch 1000.",
          "Erfinde ein Format für Punktestände beim Basketball, für deine Schuhgröße oder für dein Alter.",
        ],
      },
    ],
  },

  // ---------- 11: Akte an Akte ----------
  {
    titel: "Akte an Akte", bild: "bilder/informatik/i221-11.svg", figur: F + "amei-schreibt.svg", info: "Zellen aus anderen Tabellenblättern verknüpfen",
    material: EXCEL,
    start: "Die Akte Wiebke hat jetzt fünf Tabellenblätter. Richter Zwick liest genau eines davon: das Deckblatt. Dort soll alles Wichtige stehen. Abtippen? Ändert sich im Labor eine Zahl, wäre das Deckblatt falsch, und Dr. Brummer hätte ein Fest.",
    schritte: [
      { art: "spiel", name: "register", wort: "Training", titel: "Hol den Wert von nebenan", min: 9, info: "Tippe =, wechsle das Blatt, klicke die Zelle an, drücke Enter. Die Adresse schreibt Excel selbst.",
        daten: {
          start: "Deckblatt",
          blaetter: {
            Deckblatt: { kopf: [1], breit: { A: 26, B: 24 }, zellen: { A1: "Ergebnis", B1: "Wert", A2: "Flüge für den Schinken", A3: "Zeugen, die einen Hund sahen", A4: "Krümel in g", A5: "Kosten für Kopien" }, ze: 6, format: { B5: "0,00 €" } },
            Flüge: { kopf: [1], breit: { A: 24, B: 11 }, zellen: { A1: "Rechnung", B1: "Wert", A2: "Schinken in mg", B2: 35000, A3: "Last je Flug in mg", B3: 74, A4: "Flüge", B4: "=AUFRUNDEN(B2/B3;0)" } },
            Zeugen: { kopf: [1], breit: { A: 14, B: 11, C: 11 }, zellen: { A1: "sah", B1: "Zeugen", C1: "Punkte", A2: "Hund", B2: 10, C2: 42, A3: "Wespe", B3: 6, C3: 9 } },
            "Krümel Labor": { kopf: [1], breit: { A: 24, B: 11 }, zellen: { A1: "Auswertung", B1: "Wert", A2: "gewogene Proben", B2: 10, A3: "alle Krümel in g", B3: 2.3 } },
            Kosten: { kopf: [1], breit: { A: 24, B: 11 }, zellen: { A1: "Posten", B1: "Wert", A2: "Seiten", B2: 27, A3: "Kopien von jeder Seite", B3: 5, A4: "Preis je Kopie", B4: 0.15, A5: "zusammen", B5: "=B2*B3*B4" }, format: { B4: "0,00 €", B5: "0,00 €" } },
          },
          runden: [
            { t: "Hol die Zahl der <b>Flüge</b> auf das Deckblatt.", in: "B2", ziel: "Flüge!B4", danach: "<b>Flüge!B4</b> heißt: Blatt „Flüge“, Zelle B4. Dazwischen steht ein Ausrufezeichen." },
            { t: "Wie viele <b>Zeugen</b> sahen einen Hund?", in: "B3", ziel: "Zeugen!B2", danach: "Das Ausrufezeichen trennt Blatt und Zelle." },
            { t: "Wie viel <b>Gramm</b> Krümel sind es?", in: "B4", ziel: "'Krümel Labor'!B3", danach: "Der Name hat ein Leerzeichen. Deshalb setzt Excel ihn in Hochkommas." },
            { t: "Was kosten alle <b>Kopien</b> zusammen?", in: "B5", ziel: "Kosten!B5", danach: "Fertig! Ändert sich drüben der Preis, stimmt es auch auf dem Deckblatt." },
          ],
        },
      },
      { art: "lies", titel: "So geht es in Excel", min: 3,
        text: [
          "<ol><li>Klicke auf die Zelle, in der das Ergebnis stehen soll, und tippe <b>=</b></li><li>Klicke unten auf das <b>andere Blatt</b>.</li><li>Klicke dort auf die <b>Zelle</b>.</li><li>Drücke <b>Enter</b>. Excel springt von selbst zurück.</li></ol>",
          "<b>Die häufigste Falle:</b> vor dem Enter noch schnell auf das erste Blatt zurückklicken. Dann schreibt Excel die falsche Adresse in deine Formel.",
          "Gilt ein Wert für viele Zeilen, drücke nach dem Klick auf die Zelle <b>F4</b>. Aus <code>Konstanten!B4</code> wird <code>Konstanten!$B$4</code>.",
        ],
        hilfe: ["Hast du dich verklickt? Mit <b>Esc</b> brichst du ab, und die Zelle bleibt, wie sie war."],
      },
      { art: "arbeitsmappe", titel: "Die Akte Wiebke", min: 20, info: "Fünf Blätter werden zu einer Akte. Auf dem Deckblatt steht am Ende keine einzige abgetippte Zahl.",
        dateien: start("11-akte"), bild: ziel(11), alt: "Deckblatt in Excel mit Werten aus allen anderen Blättern und den Gerichtskosten",
        auftraege: [
          { t: "Das erste Blatt heißt noch „Tabelle1“. Nenne es <b>Deckblatt</b>.", tipp: "Doppelklick auf den Namen unten, dann tippen und Enter", p: { blaetter: ["Deckblatt", "Flüge", "Zeugen", "Krümel Labor", "Konstanten"] } },
          { t: "<b>B5:</b> die aufgerundeten Flüge vom Blatt „Flüge“. <b>B6 und B7:</b> wie viele einen Hund und wie viele eine Wespe sahen", tipp: "= tippen, unten auf das Blatt klicken, Zelle anklicken, Enter. Nicht vorher zurückklicken!", p: { blatt: "Deckblatt", bezug: [{ z: "B5", blatt: "Flüge" }, { z: "B6:B7", blatt: "Zeugen" }], formel: [{ z: "B5", soll: "=Flüge!B8" }, { z: "B6", soll: "=Zeugen!B5" }, { z: "B7", soll: "=Zeugen!B6" }] } },
          { t: "<b>B8:</b> alle Krümel in Gramm vom Blatt „Krümel Labor“", tipp: "Achte auf die Einheit: Es gibt dort eine Zeile in mg und eine in g.", p: { blatt: "Deckblatt", formel: { z: "B8", soll: "='Krümel Labor'!B9" } } },
          { t: "<b>C11 bis C14:</b> Seiten mal „Kopien von jeder Seite“. Diese Zahl steht auf dem Blatt <b>Konstanten</b>.", tipp: "=B11*Konstanten!$B$4 Drücke nach dem Klick auf die Zelle F4, damit sie beim Ziehen stehen bleibt.", p: { blatt: "Deckblatt", bezug: { z: "C11:C14", blatt: "Konstanten" }, formel: { z: "C11:C14", soll: "=B11*Konstanten!$B$4", hinweis: "Ist die Konstante mit $ festgehalten?" } } },
          { t: "<b>D11 bis D14:</b> Was kosten die Kopien? <b>D15:</b> Summe", tipp: "Kopien mal „Preis für eine Kopie“, auch von den Konstanten und mit $", p: { blatt: "Deckblatt", formel: [{ z: "D11:D14", soll: "=C11*Konstanten!$B$5", hinweis: "Ist der Preis mit $ festgehalten?" }, { z: "D15", soll: "=SUMME(D11:D14)" }] } },
          { t: "Kopien werden teurer: Ändere auf dem Blatt „Konstanten“ den Preis auf <b>0,20&nbsp;€</b>.", tipp: "27 Seiten, 5 Kopien, 0,20 €: In D15 müssen jetzt 27,00 € stehen.", p: { blatt: "Konstanten", werte: { B5: 0.2 } } },
        ],
      },
      { art: "tabelle", titel: "Lies die Adresse", min: 4, info: "Welches Blatt und welche Zelle sind gemeint?", breit: true, kopf: ["Formel", "Blatt", "Zelle"],
        zeilen: [["=Zeugen!C5", "[[Zeugen]]", "[[C5]]"], ["='Krümel Labor'!B9", "[[Krümel Labor]]", "[[B9]]"], ["=SUMME(Flüge!B5:B8)", "[[Flüge]]", "[[B5:B8]]"], ["=2*Kosten!$B$4", "[[Kosten]]", "[[$B$4~B4]]"]],
      },
      { art: "aufgaben", titel: "Verknüpfen statt abtippen", min: 5,
        aufgaben: [
          ["Was ist der größte Vorteil von =Flüge!B8 gegenüber einer abgetippten 473?", ["Es sieht professioneller aus.", "*Ändert sich der Wert auf dem Blatt „Flüge“, stimmt auch das Deckblatt.", "Die Datei wird kleiner."], "Jede Zahl steht nur an <b>einer</b> Stelle. Alle anderen holen sie dort ab."],
          ["Du benennst das Blatt „Flüge“ in „Flugplan“ um. Was passiert mit =Flüge!B8?", ["Es erscheint #BEZUG!.", "*Excel schreibt von selbst =Flugplan!B8.", "Die Formel zeigt 0."], "Excel merkt sich das Blatt und nicht nur den Namen. Löschst du das Blatt, steht dort aber #BEZUG!."],
          ["Auf jedem der Blätter Mai, Juni und Juli steht in B20 ein Gewinn. Welche Formel zählt alle drei zusammen?", ["=SUMME(B20)", "*=Mai!B20+Juni!B20+Juli!B20", "=Mai+Juni+Juli!B20"], "Jede Zelle braucht ihr Blatt davor."],
        ],
      },
      { art: "auftrag", name: "Arbeite in Excel", titel: "Ein Blatt, drei Monate", min: 8, zusatz: "Für Schnelle", info: "Ein fertiges Blatt kann man kopieren, mitsamt Formeln und Formaten.",
        liste: [
          "Baue ein Blatt <b>Juli</b> für dein Taschengeld: Einnahmen, Ausgaben, Rest. Die Zahlen erfindest du.",
          "Klicke unten mit der <b>rechten Maustaste</b> auf den Namen: {Verschieben oder kopieren}. Setz das Häkchen bei {Kopie erstellen}. Nenne die Kopien August und September und ändere die Zahlen.",
          "Erstelle ein Blatt <b>Übersicht</b>, das die drei Reste holt und zusammenzählt.",
          "Profis schreiben =SUMME(Juli:September!B10). Finde heraus, was das bedeutet.",
        ],
      },
    ],
  },

  // ---------- 12: Ein Bild für den Richter ----------
  {
    titel: "Ein Bild für den Richter", bild: "bilder/informatik/i221-12.svg", figur: F + "libby-jubelt.svg", info: "Diagramme auswählen, erstellen, ehrlich gestalten",
    material: EXCEL,
    start: "Morgen sind die Plädoyers, und Richter Zwick hat nach der zehnten Tabelle immer Kopfweh. „Ein Bild“, murmelt er. „Ein einziges Bild.“ Dr. Brummer hat schon eines mitgebracht. Groß, bunt und gelogen.",
    schritte: [
      { art: "finde", titel: "Dr. Brummers Plakat", min: 5, info: "Klicke auf alles, womit sie das Gericht täuschen will.", figur: F + "brummer.svg", bild: B + "plakat.svg", alt: "Säulendiagramm mit der Überschrift Wespen sind überall, die Achse beginnt bei 2, die Hunde-Säule ist oben abgeschnitten",
        teile: [
          ["Die Überschrift heißt „Wespen sind überall!“", "Ein Titel sagt, was zu sehen ist, und nicht, was man gern hätte."],
          ["Die Säulen haben Namen", ""],
          ["Die Achse beginnt bei 2 statt bei 0", "So wirkt die Wespe viermal so hoch wie die Krähe. In Wahrheit sind es 6 gegen 3, also doppelt so viele."],
          ["Die Hunde-Säule ist abgeschnitten", "Zehn Zeugen sahen einen Hund! Die Säule passt angeblich nicht auf das Plakat."],
          ["An der Achse stehen Zahlen", ""],
          ["Die Wespen-Säule ist breiter als die anderen", "Breit wirkt groß. Alle Säulen müssen gleich breit sein."],
        ],
      },
      { art: "ordnen", titel: "Welches Bild passt?", min: 4, info: "<b>Säulen</b> vergleichen, eine <b>Linie</b> zeigt einen Verlauf, ein <b>Kreis</b> zeigt Teile vom Ganzen.", gruppen: ["Säulen", "Linie", "Kreis"],
        dinge: [
          ["Wie viele Zeugen sahen Hund, Wespe, Krähe?", 0],
          ["Wespen am Kuchentisch von 12 bis 18 Uhr", 1],
          ["Welcher Anteil der Beute sind Fliegen?", 2],
          ["Größe von neun Wespenarten", 0],
          ["Temperatur an einem Sommertag", 1],
          ["So verteilt Wiebke die 24 Stunden eines Tages", 2],
        ],
      },
      { art: "arbeitsmappe", titel: "Zwei ehrliche Diagramme", min: 20, info: "Baue die Bilder, die Libby morgen zeigt. Bei beiden muss man auf den ersten Blick sehen, worum es geht.",
        dateien: start("12-bilder"), bild: ziel(12), alt: "Säulendiagramm in Excel mit dem Titel Zehn von 24 Zeugen sahen einen Hund",
        auftraege: [
          { t: "Blatt <b>Aussagen</b>: Baue ein <b>Säulendiagramm</b>. Es zeigt, wie viele Zeugen was gesehen haben.", tipp: "Markiere A4 bis B8. {Einfügen > Säulen- oder Balkendiagramm einfügen > Gruppierte Säulen}", p: { blatt: "Aussagen", diagramm: { art: "saeule", namen: "A5:A8", werte: "B5:B8" } } },
          { t: "Gib ihm einen <b>Titel</b>, der die Aussage nennt, und beschrifte <b>beide Achsen</b>.", tipp: "Zum Beispiel: Zehn von 24 Zeugen sahen einen Hund. Klicke das Diagramm an, dann {+ > Achsentitel}.", p: { blatt: "Aussagen", diagramm: { art: "saeule", namen: "A5:A8", werte: "B5:B8", titel: true, x: true, y: true } } },
          { t: "Die Achse beginnt bei <b>0</b>, und die Säule „Hund“ bekommt eine andere Farbe.", tipp: "Eine einzelne Säule färben: einmal klicken (alle sind markiert), noch einmal klicken (nur diese), dann {Format > Fülleffekt}.", p: { blatt: "Aussagen", diagramm: { art: "saeule", namen: "A5:A8", werte: "B5:B8", null: true } } },
          { t: "Blatt <b>Betrieb</b>: Wann war am Kuchentisch am meisten los? Baue ein <b>Liniendiagramm</b>.", tipp: "Markiere A4 bis B11. {Einfügen > Linien- oder Flächendiagramm einfügen > Linie}", p: { blatt: "Betrieb", diagramm: { art: "linie", namen: "A5:A11", werte: "B5:B11" } } },
          { t: "Auch hier: <b>Titel</b> mit Aussage und <b>beide Achsen</b> beschriften", tipp: "Was fällt auf den ersten Blick auf? Das gehört in den Titel. Einheit an der senkrechten Achse: Wespen pro Minute", p: { blatt: "Betrieb", diagramm: { art: "linie", namen: "A5:A11", werte: "B5:B11", titel: true, x: true, y: true } } },
        ],
        hilfe: ["Das Diagramm zeigt etwas ganz anderes? Klicke es an und prüfe unter {Diagrammentwurf > Daten auswählen}, welche Zellen es benutzt."],
      },
      { art: "frei", titel: "Dein Plädoyer", min: 7, info: "Ein <b>Plädoyer</b> ist die Schlussrede vor Gericht. Schreib Libby drei bis fünf Sätze auf. Jeder Satz braucht eine Zahl aus deinen Beweisen!",
        felder: [
          ["Hohes Gericht, meine Mandantin ist unschuldig, denn …", "Wiebke kann höchstens 74 mg tragen. Für 35 g Schinken müsste sie 473-mal fliegen und wäre über 31 Stunden unterwegs. Zehn von 24 Zeugen sahen einen Hund, und sie sind mit 4,2 Punkten am glaubwürdigsten. Um 16:47 Uhr war Wiebke im Nest, das beweist das Flugbuch."],
        ],
        stopp: "Lest euch die Plädoyers zu zweit vor. Welche Zahl überzeugt am meisten?",
      },
      { art: "aufgaben", titel: "Lass dich nicht täuschen", min: 4,
        aufgaben: [
          ["Zwei Säulen zeigen 96 und 98. Die Achse beginnt bei 95. Wievielmal so hoch ist die zweite Säule gezeichnet?", "3", "Gezeichnet werden 1 und 3 Einheiten, also dreimal so hoch. In Wahrheit ist 98 nur etwa 2&nbsp;% mehr als 96.", ["Zieh von beiden Zahlen 95 ab."]],
          ["Warum passt ein Kreisdiagramm nicht zu „Wespen von 12 bis 18 Uhr“?", ["Es gibt zu wenige Farben.", "*Ein Kreis zeigt Anteile und keinen Verlauf.", "Kreise sind altmodisch."], "Die Reihenfolge der Uhrzeiten ginge im Kreis verloren."],
          ["Ein guter Diagrammtitel für das erste Bild?", ["Diagramm 1", "Zeugen", "*Die meisten Zeugen sahen einen Hund"], "Ein guter Titel sagt, was man sehen soll."],
        ],
      },
      { art: "arbeitsmappe", titel: "Ein Stück vom Kreis", min: 6, zusatz: "Für Schnelle", info: "Was bekommen die Larven im Feldwespen-Nest zu fressen?",
        dateien: start("12-bilder"),
        auftraege: [
          { t: "Blatt <b>Nahrung</b>: Baue ein <b>Kreisdiagramm</b> mit Titel.", tipp: "Markiere A4 bis B6. {Einfügen > Kreisdiagramm}", p: { blatt: "Nahrung", diagramm: { art: "kreis", namen: "A5:A6", werte: "B5:B6", titel: true } } },
          { t: "Zeig die Anteile in <b>Prozent</b> direkt im Kreis an.", tipp: "Diagramm anklicken, {+ > Datenbeschriftungen > Weitere Optionen}, dann „Prozentsatz“ ankreuzen und „Wert“ wegnehmen." },
        ],
      },
    ],
  },

  // ---------- 13: Wer war es? ----------
  {
    titel: "Wer war es?", bild: "bilder/informatik/i221-13.svg", figur: F + "zenzi.svg", info: "Projekt: alles zusammen",
    material: EXCEL,
    start: "Wiebke war es nicht, so viel steht fest. Aber Richter Zwick will mehr: „Und wer dann?“ Acht Verdächtige stehen auf der Liste, vom Eichhörnchen bis zum Pinguin. Du entscheidest nicht nach Gefühl, sondern nach Punkten.",
    schritte: [
      { art: "lies", titel: "Die Tat in drei Zahlen", min: 3,
        text: [
          "Um 16:47 Uhr liegt die Semmel noch auf Biertisch 7. Herr Berglehner dreht sich um und hilft einer Fünftklässlerin mit ihrem Luftballon. <b>120&nbsp;Sekunden</b> später ist die Semmel weg.",
          "Mit Schinken wiegt sie <b>95&nbsp;g</b>. Von Biertisch 7 bis hinter die Hecke sind es <b>18&nbsp;m</b>.",
          "Wer es war, muss also vier Bedingungen erfüllen: die Semmel <b>tragen</b> können, <b>schnell</b> genug sein, Schinken <b>mögen</b> und am Hof gewesen <b>sein</b>.",
        ],
      },
      { art: "paare", titel: "Aus Sätzen werden Prüfungen", min: 4, info: "Wie fragst du Excel danach? Die Werte zur Tat stehen auf dem Blatt „Tat“.",
        paare: [
          ["Trägt mindestens 95 g", "C5>=Tat!$B$4"],
          ["Schafft in 120 s mindestens 18 m", "D5*Tat!$B$5>=Tat!$B$6"],
          ["Mag Schinken", 'E5="ja"'],
          ["War am Hof", 'F5="ja"'],
        ],
        hilfe: ["Weg = Geschwindigkeit mal Zeit: So viele Meter schafft jemand in der Zeit, bis es auffiel."],
      },
      { art: "arbeitsmappe", titel: "Teil 1: Vier Bedingungen", min: 13, info: "Jede erfüllte Bedingung gibt einen Punkt, sonst null. Die Werte zur Tat holst du vom Blatt „Tat“.",
        dateien: start("13-verdacht"),
        auftraege: [
          { t: "<b>G5 bis G12 (trägt es?):</b> 1, wenn jemand mindestens so viel trägt, wie die Semmel wiegt, sonst 0", tipp: "=WENN(C5>=Tat!$B$4;1;0) Klicke auf das Blatt und die Zelle, statt die Adresse zu tippen. Dann F4.", p: { blatt: "Verdächtige", formel: { z: "G5:G12", soll: "=WENN(C5>=Tat!$B$4;1;0)", muss: ["WENN"], proben: [{ C5: 95 }], hinweis: "Sind die Werte vom Blatt „Tat“ mit $ festgehalten?" } } },
          { t: "<b>H5 bis H12 (schafft es?):</b> Kommt jemand in den 120&nbsp;s mindestens 18&nbsp;m weit?", tipp: "Tempo mal Zeit, verglichen mit dem Weg: D5*Tat!$B$5>=Tat!$B$6", p: { blatt: "Verdächtige", formel: { z: "H5:H12", soll: "=WENN(D5*Tat!$B$5>=Tat!$B$6;1;0)", muss: ["WENN"], hinweis: "Sind die Werte vom Blatt „Tat“ mit $ festgehalten?" } } },
          { t: "<b>I5 bis I12 (mag es?)</b> und <b>J5 bis J12 (war da?):</b> 1 bei „ja“, sonst 0", tipp: "Mit dem richtigen Bezug genügt eine Formel: =WENN(E5=\"ja\";1;0). Zieh sie erst nach rechts, dann nach unten.", p: { blatt: "Verdächtige", formel: { z: "I5:J12", soll: '=WENN(E5="ja";1;0)', muss: ["WENN"] } } },
        ],
      },
      { art: "arbeitsmappe", titel: "Teil 2: Das Urteil", min: 12, info: "Jetzt zählst du die Punkte und machst das Ergebnis sichtbar.",
        dateien: start("13-verdacht"), bild: ziel(13), alt: "Liste der acht Verdächtigen in Excel mit Punkten und Urteil",
        auftraege: [
          { t: "<b>K5 bis K12:</b> die Summe der Punkte", tipp: "SUMME von G bis J", p: { blatt: "Verdächtige", formel: { z: "K5:K12", soll: "=SUMME(G5:J5)" } } },
          { t: "<b>L5 bis L12:</b> „dringend verdächtig“ bei genau 4 Punkten, sonst „frei“", tipp: "=WENN(K5=4;…;…)", p: { blatt: "Verdächtige", formel: { z: "L5:L12", soll: '=WENN(K5=4;"dringend verdächtig";"frei")', muss: ["WENN"] } } },
          { t: "Sortiere alle Verdächtigen nach den <b>Punkten</b>, die meisten zuerst.", tipp: "Klicke eine Zelle in Spalte K an, dann {Daten > Von Z bis A sortieren}. Steht danach Unsinn in den Formeln, fehlt irgendwo ein $.", p: { blatt: "Verdächtige", sortiert: { z: "A5:L12", nach: [["K", "ab"]] } } },
          { t: "In Spalte L leuchtet „dringend verdächtig“ <b>rot</b>.", tipp: "Bedingte Formatierung: {Regeln zum Hervorheben von Zellen > Gleich}", p: { blatt: "Verdächtige", bedingt: { z: "L5:L12", wenn: '=L5="dringend verdächtig"', farbe: "rot" } } },
        ],
      },
      { art: "spiel", name: "gegenueberstellung", wort: "Gegenüberstellung", titel: "Wer bleibt übrig?", min: 6, info: "Alle acht stehen im Gerichtssaal. Deine Tabelle liefert die Spuren.",
        daten: {
          leute: [
            { name: "Wiebke", bild: "bilder/figuren/wiebke.svg", a: { g: 0.074, v: 3, s: "nein", h: "nein" } },
            { name: "Zenzi", bild: "bilder/figuren/zenzi.svg", a: { g: 60, v: 10, s: "ja", h: "ja" } },
            { name: "Frieda", bild: "bilder/figuren/frieda.svg", a: { g: 150, v: 4, s: "nein", h: "ja" } },
            { name: "Fritz", bild: "bilder/figuren/fritz.svg", a: { g: 3000, v: 8, s: "ja", h: "nein" } },
            { name: "Susi", bild: "bilder/figuren/susi.svg", a: { g: 5, v: 0.002, s: "nein", h: "ja" } },
            { name: "Wastl", bild: "bilder/figuren/wastl.svg", a: { g: 900, v: 5, s: "ja", h: "ja" } },
            { name: "Karl", bild: "bilder/figuren/karl.svg", a: { g: 400, v: 2, s: "nein", h: "ja" } },
            { name: "Pit", bild: "bilder/figuren/pit.svg", a: { g: 1500, v: 1.5, s: "nein", h: "ja" } },
          ],
          runden: [
            { t: "Die Semmel wiegt 95&nbsp;g. Wer kann sie <b>nicht</b> tragen?", raus: a => a.g < 95, zeig: a => `trägt<br>${a.g.toLocaleString("de-DE", { maximumFractionDigits: 3 })} g`, danach: "Wiebke ist raus! Libby klatscht mit allen vier Flügeln." },
            { t: "Es ist eine <b>Schinkensemmel</b>. Wer mag keinen Schinken?", raus: a => a.s == "nein", zeig: a => `mag Schinken:<br>${a.s}`, danach: "Frieda mag Nüsse, Karl mag Brezen und Pit mag Fisch." },
            { t: "Um 16:47 Uhr war der Täter am <b>Hof</b>. Wer war gar nicht da?", raus: a => a.h == "nein", zeig: a => `war am Hof:<br>${a.h}`, danach: "Fritz lag schon im Bau und hat geschlafen." },
          ],
          taeterbild: "bilder/figuren/wastl-semmel.svg",
          ende: "<b>Wastl!</b> Der Dackel schaut auf den Boden. Unter seiner karierten Decke liegt noch ein Zipfel Schinken. „Die Semmel“, sagt er leise, „lag so traurig da.“",
        },
      },
      { art: "aufgaben", titel: "Was heißt das?", min: 3,
        aufgaben: [
          ["Zenzi hat drei von vier Punkten. Welche Bedingung erfüllt die Krähe nicht?", ["Sie war nicht am Hof.", "*Sie kann die Semmel nicht tragen.", "Sie ist zu langsam."], "60 g sind weniger als 95 g. Fast reicht vor Gericht nicht."],
          ["Die Semmel hätte nur 50&nbsp;g gewogen. Wie viele wären dann „dringend verdächtig“? Probier es auf dem Blatt „Tat“ aus.", "2", "Zenzi und Wastl. Genau dafür steht die 95 in einer eigenen Zelle: Man ändert sie einmal, und alles rechnet neu."],
        ],
      },
      { art: "auftrag", name: "Arbeite in Excel", titel: "Alles in einer Formel", min: 6, zusatz: "Für Schnelle", info: "Die Spalten G bis J sind nur Helfer. Mit <b>UND</b> geht es ohne sie.",
        liste: [
          "Schreib in M5: <b>=WENN(UND(C5>=Tat!$B$4;<wbr>D5*Tat!$B$5>=Tat!$B$6;<wbr>E5=\"ja\";F5=\"ja\");<wbr>\"dringend verdächtig\";<wbr>\"frei\")</b>",
          "Zieh sie nach unten. Stimmt jede Zeile mit Spalte L überein?",
          "Was ist besser: eine lange Formel oder vier kurze Hilfsspalten? Überleg dir für beides einen guten Grund.",
        ],
      },
    ],
  },

  // ---------- 14: Das Urteil ----------
  {
    titel: "Das Urteil", bild: "bilder/informatik/i221-14.svg", figur: F + "zwick-froh.svg", info: "Meisterprüfung: Der Fall Himbeereis",
    material: EXCEL,
    start: "Der Saal ist voll, sogar auf den Ästen sitzt jemand. Richter Zwick hebt den Hammer. Da stürzt Pola herein: „Am Eisstand fehlen Kugeln! Himbeere!“ Alle schauen Wastl an. Wastl schaut die Decke an. Ein letzter Fall, und diesmal löst du ihn allein.",
    schritte: [
      { art: "aufgaben", titel: "Das Kreuzverhör", min: 9, info: "Zehn Fragen aus dreizehn Stunden. Wer verteidigt, muss alles wissen!",
        aufgaben: [
          ["Was liefert =AUFRUNDEN(4,1;0)?", "5", "AUFRUNDEN geht immer nach oben."],
          ["In A1 bis A5 stehen 3, „x“, 7, nichts und 5. Was liefert =ANZAHL(A1:A5)?", "3", "Nur 3, 7 und 5 sind Zahlen."],
          ["Welche Formel zählt, wie oft „ja“ in B1 bis B9 steht?", ["=ZÄHLENWENN(ja;B1:B9)", "*=ZÄHLENWENN(B1:B9;\"ja\")", "=ANZAHL(B1:B9;\"ja\")"], "Erst der Bereich, dann das Suchkriterium in Anführungszeichen."],
          ["Was liefert =WENN(8>=8;\"frei\";\"Haft\")?", "frei", "8 ist gleich 8, also stimmt ≥."],
          ["In A1 steht 06:00. Was liefert =A1*24 im Format Standard?", "6", "06:00 ist ein Viertel Tag: 0,25 · 24 = 6"],
          ["Du sortierst nach „Klasse“ und dann nach „Name“. Was macht die zweite Ebene?", ["Sie sortiert alles noch einmal neu.", "*Sie ordnet die Namen innerhalb derselben Klasse.", "Sie löscht doppelte Namen."], "Sie entscheidet nur bei Gleichstand."],
          ["Was macht die bedingte Formatierung?", ["Sie ändert den Inhalt einer Zelle.", "*Sie ändert das Aussehen, wenn eine Bedingung stimmt.", "Sie löscht falsche Werte."], "Die Werte bleiben, wie sie sind."],
          ["Mit welchem Code wird aus 12 die Anzeige „012 Stück“?", ["012 \"Stück\"", "*000 \"Stück\"", "000 Stück"], "Drei Nullen für drei Stellen, der Text in Anführungszeichen."],
          ["Wie holt man B4 vom Blatt „Kasse“?", ["=Kasse:B4", "*=Kasse!B4", "=B4(Kasse)"], "Blatt, Ausrufezeichen, Zelle"],
          ["Welches Diagramm zeigt, wie sich die Temperatur über den Tag verändert?", ["Säulen", "*Linie", "Kreis"], "Ein Verlauf über die Zeit ist eine Linie."],
        ],
      },
      { art: "arbeitsmappe", titel: "Polas Liste", min: 14, info: "Polas Verkaufsliste, eine zweite Tabelle und die Angaben. Zuerst die Frage: Wer hat noch nicht bezahlt?",
        dateien: start("14-himbeereis"), bild: ziel("14b"), alt: "Verkaufsliste in Excel, nach Sorten sortiert, drei Gäste haben noch nicht bezahlt",
        auftraege: [
          { t: "Blatt <b>Verkauf</b>: In <b>F5 bis F16</b> steht der Preis, Kugeln mal Kugelpreis vom Blatt „Angaben“. In <b>G5 bis G16</b> steht, was noch <b>offen</b> ist: 0 bei „ja“, sonst der Preis.", tipp: "Der Kugelpreis steht in Angaben!B4 und gilt für alle. Für G brauchst du WENN.", p: { blatt: "Verkauf", formel: [{ z: "F5:F16", soll: "=C5*Angaben!$B$4", hinweis: "Ist der Kugelpreis mit $ festgehalten?" }, { z: "G5:G16", soll: '=WENN(E5="ja";0;F5)', muss: ["WENN"] }] } },
          { t: "<b>F17 und G17:</b> die Summen. Spalte D zeigt die Zeit mit <b>Uhr</b>, zum Beispiel 14:20&nbsp;Uhr.", tipp: "hh:mm \"Uhr\"", p: { blatt: "Verkauf", formel: { z: "F17:G17", soll: "=SUMME(F5:F16)" }, zahlenformat: { z: "D5:D16", so: [[0.5972222222222222, "14:20 Uhr"]] } } },
          { t: "Sortiere den Verkauf nach <b>Sorte</b> (A bis Z), dann nach <b>Kugeln</b> (die meisten zuerst). Steht in Spalte E „nein“, wird die Zelle <b>rot</b>.", tipp: "Zeile 17 mit den Summen darf nicht mitsortiert werden. Markiere A4 bis G16, dann {Daten > Sortieren}.", p: { blatt: "Verkauf", sortiert: { z: "A5:G16", nach: [["B", "auf"], ["C", "ab"]] }, bedingt: { z: "E5:E16", wenn: '=E5="nein"', farbe: "rot" } } },
        ],
      },
      { art: "arbeitsmappe", titel: "Der Fall Himbeereis", min: 13, info: "Dieselbe Datei. Aus der Wanne ist mehr Eis verschwunden, als Pola verkauft hat.",
        dateien: start("14-himbeereis"), bild: ziel(14), alt: "Auswertung in Excel: Bei Himbeere fehlen vier Kugeln",
        auftraege: [
          { t: "Nenne „Tabelle2“ in <b>Auswertung</b> um. In <b>B5 bis B7</b> steht, wie viele Kugeln von jeder Sorte verkauft wurden.", tipp: "SUMMEWENN: Sorte suchen, Kugeln zusammenzählen, beides auf dem Blatt „Verkauf“ und mit $. Das Suchkriterium steht in A5.", p: { blatt: "Auswertung", formel: { z: "B5:B7", soll: "=SUMMEWENN(Verkauf!$B$5:$B$16;A5;Verkauf!$C$5:$C$16)", hinweis: "Sind beide Bereiche mit $ festgehalten?" } } },
          { t: "<b>D5 bis D7:</b> Wie viele Kugeln fehlen? <b>E5 bis E7:</b> Fehlt mehr als erlaubt (Blatt „Angaben“), steht dort „Diebstahl“, sonst „alles gut“.", tipp: "Aus der Wanne minus verkauft. Erlaubt ist eine Kugel, die steht in Angaben!B5.", p: { blatt: "Auswertung", formel: [{ z: "D5:D7", soll: "=C5-B5" }, { z: "E5:E7", soll: '=WENN(D5>Angaben!$B$5;"Diebstahl";"alles gut")', muss: ["WENN"], proben: [{ "Angaben!B5": 4 }], hinweis: "Genau so viel wie erlaubt ist noch kein Diebstahl." }] } },
          { t: "Zeig die <b>fehlenden Kugeln</b> als Säulendiagramm mit einem Titel, der die Aussage nennt.", tipp: "Markiere A4:A7, dann mit Strg D4:D7.", p: { blatt: "Auswertung", diagramm: { art: "saeule", namen: "A5:A7", werte: "D5:D7", titel: true, null: true } } },
        ],
      },
      { art: "aufgaben", titel: "Und, wer war es?", min: 3,
        aufgaben: [
          ["Wie viele Kugeln Himbeere fehlen?", "4", "15 aus der Wanne, 11 verkauft"],
          ["Wie viel Geld ist noch offen?", "§10,5|€", "3 + 2 + 2 = 7 Kugeln zu je 1,50&nbsp;€ sind 10,50&nbsp;€."],
          ["Wastl hat rosa Flecken im Bart. Reicht das als Beweis?", ["Ja, das sieht man doch.", "*Nein. Es ist ein Verdacht, den man prüfen muss.", "Ja, er war es ja schon einmal."], "Genau so wurde Wiebke verhaftet: wegen Streifen. (Es war übrigens Erdbeermarmelade. Das Himbeereis hatte Pit gegessen.)"],
        ],
      },
      { art: "check", titel: "Das kann ich jetzt", min: 3, info: "Hake nur ab, was du ohne Hilfe schaffst. Den Rest übst du noch einmal in der passenden Stunde.",
        liste: ["Ich kann ein Problem als Datenflussdiagramm oder Struktogramm planen.", "Ich kann mit WENN zwischen zwei Möglichkeiten entscheiden.", "Ich kann mit ZÄHLENWENN und SUMMEWENN zählen und addieren.", "Ich kann nach mehreren Ebenen sortieren.", "Ich kann Zellen mit einer Regel färben lassen.", "Ich kann Zahlenformate mit Einheiten schreiben.", "Ich kann Zellen aus anderen Blättern holen.", "Ich kann ein ehrliches Diagramm bauen."],
      },
      { art: "auftrag", name: "Arbeite in Excel", titel: "Dein eigener Fall", min: 10, zusatz: "Für Schnelle", info: "Wer hat den letzten Keks gegessen? Wer hat das Fenster offen gelassen?",
        liste: [
          "Denk dir einen harmlosen Fall mit fünf erfundenen Verdächtigen aus.",
          "Leg auf einem Blatt fest, was über die Tat bekannt ist.",
          "Auf dem zweiten Blatt prüfst du jede Person mit WENN und vergibst Punkte.",
          "Färbe das Ergebnis und lass jemanden aus der Klasse raten, bevor du es zeigst.",
        ],
      },
    ],
  },
];
}

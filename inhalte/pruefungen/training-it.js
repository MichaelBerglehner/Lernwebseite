/* Prüfungstraining für die freiwillige Prüfung in Informationstechnologie: eine Kachel für jedes der sechs Module

   Zuerst stehen die Tabellen für die Aufgaben: BLAETTER für Excel (Aufbau siehe js/pruefungen/formeln.js),
   TABELLEN für die Datenbank. Danach kommen die Kacheln.
   Die Arten von Schritten stehen oben in js/lernen/stunde.js und js/pruefungen/pruef-schritte.js. */

Object.assign(BLAETTER, {
  lauf1: {"name": "Lauf", "zellen": [["km je Runde", 0.8], ["Name", "Runden", "je Runde", "Spende"], ["Anna", 12, 1.5, null], ["Ben", 8, 2.0, null], ["Cem", 15, 1.0, null], ["Dilara", 10, 2.5, null], ["Emil", 6, 1.5, null]], "kopf": [2], "format": {"C": "€", "D": "€"}},
  lauf2: {"name": "Lauf", "zellen": [["km je Runde", 0.8], ["Name", "Runden", "je Runde", "Spende"], ["Anna", 12, 1.5, 18.0], ["Ben", 8, 2.0, 16.0], ["Cem", 15, 1.0, 15.0], ["Dilara", 10, 2.5, 25.0], ["Emil", 6, 1.5, 9.0], ["Summe", null, null, null], ["Mittelwert", null]], "kopf": [2], "format": {"C": "€", "D": "€"}},
  lauf3: {"name": "Lauf", "zellen": [["km je Runde", 0.8], ["Name", "Runden", "je Runde", "Spende", "Strecke"], ["Anna", 12, 1.5, 18.0, null], ["Ben", 8, 2.0, 16.0, null], ["Cem", 15, 1.0, 15.0, null], ["Dilara", 10, 2.5, 25.0, null], ["Emil", 6, 1.5, 9.0, null]], "kopf": [2], "format": {"C": "€", "D": "€"}},
  lauf4: {"name": "Lauf", "zellen": [["km je Runde", 0.8], ["Name", "Runden", "je Runde", "Spende", "Anteil"], ["Anna", 12, 1.5, 18.0, null], ["Ben", 8, 2.0, 16.0, null], ["Cem", 15, 1.0, 15.0, null], ["Dilara", 10, 2.5, 25.0, null], ["Emil", 6, 1.5, 9.0, null], ["Summe", 51, null, 83.0]], "kopf": [2], "format": {"C": "€", "D": "€", "E": "%"}},
  lauf5: {"name": "Lauf", "zellen": [["km je Runde", 0.8], ["Name", "Runden", "je Runde", "Ergebnis"], ["Anna", 12, 1.5, null], ["Ben", 8, 2.0, null], ["Cem", 15, 1.0, null], ["Dilara", 10, 2.5, null], ["Emil", 6, 1.5, null]], "kopf": [2], "format": {"C": "€"}},
  best: {"name": "Bestellung", "zellen": [["Artikel", "Anzahl", "Kosten"], ["T-Shirt", 25, null], ["Kappe", 18, null], ["Flasche", 30, null]], "kopf": [1], "format": {"C": "€"}, "andere": {"Preise": {"zellen": [["Artikel", "Preis"], ["T-Shirt", 7.9], ["Kappe", 4.5], ["Flasche", 3.2]], "kopf": [1], "format": {"B": "€"}}}},
  lager: {"name": "Lager", "zellen": [["Getränk", "Bestand", "Minimum", "Hinweis"], ["Wasser", 40, 60, null], ["Apfelsaft", 35, 20, null], ["Eistee", 24, 24, null], ["Spezi", 12, 30, null]], "kopf": [1]},
  gold: {"name": "Lauf", "zellen": [["km je Runde", 0.8], ["Name", "Runden", "je Runde", "Medaille"], ["Anna", 12, 1.5, null], ["Ben", 8, 2.0, null], ["Cem", 15, 1.0, null], ["Dilara", 10, 2.5, null], ["Emil", 6, 1.5, null]], "kopf": [2], "format": {"C": "€"}},
});

const TABELLEN = {
  // Datentypen: Text, Zahl, Datum (Jahr-Monat-Tag), Ja/Nein, Währung
  tiere: { name: "Tiere", felder: [["Nr", "Zahl"], ["Name", "Text"], ["Tierart", "Text"], ["Geboren", "Datum"], ["Gewicht", "Zahl"], ["Geimpft", "Ja/Nein"], ["Gebühr", "Währung"]], zeilen: [
    [1, "Luna", "Katze", "2022-04-12", 4.2, true, 90],
    [2, "Bello", "Hund", "2019-09-03", 24.5, true, 250],
    [3, "Mimi", "Katze", "2024-06-28", 3.1, false, 90],
    [4, "Rocky", "Hund", "2021-01-17", 31, true, 250],
    [5, "Flocke", "Kaninchen", "2024-05-05", 1.9, true, 30],
    [6, "Leo", "Katze", "2020-11-19", 5.6, true, 90],
    [7, "Nala", "Hund", "2023-08-08", 12.4, false, 280],
    [8, "Hoppel", "Kaninchen", "2023-02-22", 2.3, false, 30],
    [9, "Sammy", "Hund", "2018-12-30", 20, true, 200],
    [10, "Lilly", "Katze", "2024-10-14", 2.8, true, 110],
    [11, "Krümel", "Meerschweinchen", "2024-03-09", 0.9, false, 20],
    [12, "Max", "Hund", "2022-07-25", 8.7, true, 280],
    [13, "Minka", "Katze", "2017-02-02", 4.9, true, 60],
    [14, "Lotte", "Hund", "2024-06-11", 6.5, false, 320],
    [15, "Paulchen", "Meerschweinchen", "2023-09-27", 1.1, false, 20],
    [16, "Mogli", "Katze", "2021-12-06", 5, false, 90],
  ] },
};

const PRUEFUNG_IT = [
  // ---------- 1: Textverarbeitung ----------
  {
    titel: "Textverarbeitung", bild: "bilder/pruefung/k-it-1.svg", info: "Modul 2.1.1",
    material: "Einen Computer mit Microsoft Word oder LibreOffice Writer. Alles bis zum ersten Auftrag geht auch am Tablet.",
    start: "Zuerst findest du Fehler in einem Brief und wiederholst die wichtigsten Werkzeuge. Dann gestaltest du in Word eine Bewerbung und ein Infoblatt.",
    schritte: [
      { art: "lies", titel: "Ein Brief nach DIN 5008", min: 3,
        text: [
          "<b>Ränder:</b> links 2,5 cm, rechts 2 cm. <b>Datum:</b> 23.02.2027 oder 23. Februar 2027.",
          "<b>Betreff:</b> fett, ohne das Wort „Betreff“ und ohne Punkt am Ende. Davor und danach stehen zwei Leerzeilen.",
          "<b>Anrede:</b> mit dem Namen, wenn du ihn kennst. Danach kommt ein Komma, eine Leerzeile und dann geht es klein weiter.",
          "<b>Text:</b> Zwischen zwei Absätzen steht eine Leerzeile.",
          "<b>Schluss:</b> „Mit freundlichen Grüßen“ ohne Komma, drei Leerzeilen für die Unterschrift, dein Name. Ganz unten stehen die Anlagen.",
        ],
      },
      { art: "finde", titel: "Fünf Fehler im Brief", min: 4, brief: true,
        info: "Lena bewirbt sich bei der Gärtnerei von Frau Linde. Klick die fünf Stellen an, die nicht stimmen.",
        teile: [
          ["Lena Beispiel, Musterstraße 12, 80999 München", ""],
          ["München, den 3.2.27", "Das Datum schreibt man nach der Norm so: 03.02.2027 oder 3. Februar 2027"],
          ["Gärtnerei Grünzeug GmbH, Frau Petra Linde, Gartenweg 3, 12345 Blumenstadt", ""],
          ["<b>Betreff: Bewerbung um ein Praktikum.</b>", "Das Wort „Betreff“ und der Punkt gehören weg."],
          ["Sehr geehrte Damen und Herren,", "Lena kennt den Namen, also: Sehr geehrte Frau Linde,"],
          ["Ich habe gelesen, dass sie Praktikumsplätze anbieten.", "Nach dem Komma der Anrede geht es klein weiter: ich. Die Anrede „Sie“ schreibt man groß."],
          ["Ich arbeite gerne im Freien und helfe seit zwei Jahren im Schulgarten.", ""],
          ["Mit freundlichen Grüßen,", "Nach dem Gruß steht kein Komma."],
          ["Lena Beispiel", ""],
          ["Anlagen: Lebenslauf, Zwischenzeugnis", ""],
        ],
        hilfe: [
          "Schau dir Datum, Betreff, Anrede, den ersten Satz und den Gruß genau an.",
        ],
      },
      { art: "paare", titel: "Vier Tabstopps", min: 2,
        info: "Welche Art von Tabstopp steckt hinter welcher Nummer? Schau, wie der Text zur roten Linie steht.",
        bild: "bilder/pruefung/it-1a.svg",
        alt: "Lineal mit vier Tabstopps. Bei 1 beginnen die Wörter genau am Tabstopp, bei 2 stehen sie mittig darunter, bei 3 enden sie dort, bei 4 stehen die Kommas genau untereinander.",
        paare: [
          ["1", "links"],
          ["2", "zentriert"],
          ["3", "rechts"],
          ["4", "dezimal"],
        ],
        hilfe: [
          "Bei welcher Linie stehen alle Kommas genau untereinander?",
        ],
      },
      { art: "aufgaben", titel: "Welches Werkzeug hilft?", min: 8,
        info: "Mit dem Zeichen ¶ auf „Start“ machst du sichtbar, was sonst versteckt ist: Punkte sind Leerzeichen, ¶ ist ein Absatz.",
        aufgaben: [
          ["<img class=\"fragebild\" src=\"bilder/pruefung/it-1b.svg\" alt=\"Preisliste mit sichtbaren Steuerzeichen: Zwischen Name und Preis stehen viele Leerzeichen. Die Preise stehen nicht genau untereinander.\">Womit wurden die Preise nach rechts geschoben?", ["*mit Leerzeichen", "mit Tabstopps", "mit einer Tabelle", "mit Absatzmarken"], "Jeder blaue Punkt ist ein Leerzeichen. Deshalb stehen die Preise nicht genau untereinander.", ["Was bedeuten die kleinen blauen Punkte?"]],
          ["Wie stehen Preise wie 0,90 € und 10,00 € mit dem Komma genau untereinander?", ["mit einem linken Tabstopp", "*mit einem Dezimaltabstopp", "mit mehr Leerzeichen", "mit Blocksatz"], "Der Dezimaltabstopp richtet Zahlen am Komma aus.", ["Woran sollen sich die Zahlen ausrichten?"]],
          ["<img class=\"fragebild\" src=\"bilder/pruefung/it-1c.svg\" alt=\"Text mit sichtbaren Steuerzeichen: Nach dem letzten Satz folgen fünf leere Absätze, dann kommt die Überschrift Checkliste.\">Die Checkliste soll immer auf einer neuen Seite beginnen. Was ist besser als viele leere Absätze?", ["*ein Seitenumbruch", "eine größere Schrift", "ein Textfeld", "noch mehr Absätze"], "Mit Strg + Enter fügst du einen Seitenumbruch ein. Er bleibt richtig, auch wenn du oben etwas änderst.", ["Was passiert mit den leeren Absätzen, wenn du oben eine Zeile löschst?"]],
          ["Nur der Text in der Mitte der Seite soll zwei Spalten haben. Was braucht Word davor und danach?", ["einen Seitenumbruch", "*einen fortlaufenden Abschnittsumbruch", "einen Tabstopp", "eine Fußnote"], "Spalten gelten immer für einen ganzen Abschnitt. Markierst du nur den Text und wählst Spalten, setzt Word die Abschnittsumbrüche selbst.", ["Der Text danach steht auf derselben Seite, also geht es fortlaufend weiter."]],
          ["Unter jeder Seite soll „Seite 1 von 3“ stehen, mit den richtigen Zahlen. Wie geht das?", ["auf jede Seite von Hand schreiben", "*mit Feldfunktionen in der Fußzeile", "mit einer Nummerierung", "mit einem Textfeld auf jeder Seite"], "Felder wie PAGE (Seitenzahl) und NUMPAGES (Anzahl der Seiten) rechnet Word selbst aus.", ["Die Zahlen sollen sich von selbst ändern. In welchem Bereich steht, was auf jeder Seite gleich ist?"]],
          ["„14 Tage“ soll am Zeilenende nie getrennt werden. Was setzt du zwischen 14 und Tage?", ["zwei Leerzeichen", "einen Tabstopp", "*ein geschütztes Leerzeichen", "einen Bindestrich"], "Das geschützte Leerzeichen bekommst du mit Strg + Umschalt + Leertaste.", ["Es sieht aus wie ein normales Leerzeichen, hält aber beide Teile zusammen."]],
          ["Alle Überschriften sollen gleich aussehen und später im Inhaltsverzeichnis stehen. Was nimmst du?", ["fett und Größe 16 bei jeder einzeln", "*die Formatvorlage „Überschrift 1“", "WordArt", "ein Textfeld"], "Word findet Überschriften für das Inhaltsverzeichnis an der Formatvorlage. Änderst du die Vorlage, ändern sich alle auf einmal.", ["Woran könnte Word eine Überschrift erkennen?"]],
        ],
      },
      { art: "luecke", titel: "Wo findest du das in Word?", min: 2,
        text: "Seitenränder, Spalten und Umbrüche findest du auf der Registerkarte [[Layout]]. Formatvorlagen, Nummerierung und das Zeichen ¶ stehen auf [[Start]]. Kopfzeile, Fußzeile, Seitenzahl und Textfeld fügst du über [[Einfügen]] hinzu. Das Inhaltsverzeichnis gehört zu [[Verweise]]. Die Rechtschreibung prüfst du mit [[Überprüfen]].",
      },
      { art: "auftrag", titel: "Wie in der Prüfung: a) Bewerbung (10 Punkte)", min: 9, name: "Arbeite in Word",
        liste: [
          "Stell die Seitenränder links auf 2,5 cm und rechts auf 2 cm. Schrift: Arial, 11 pt.",
          "Setz das Datum in die erste Zeile neben den Namen, mit einem <b>rechten Tabstopp</b> bei 16,5 cm.",
          "Gestalte Betreff, Anrede, Absätze, Gruß und Anlagen nach DIN 5008.",
          "Setz bei „14 Tagen“ und „15:00 Uhr“ ein geschütztes Leerzeichen.",
        ],
        hilfe: [
          "Blende zuerst mit ¶ die Steuerzeichen ein. Dann siehst du jede Leerzeile.",
          "Tabstopp setzen: „Start“, kleiner Pfeil bei „Absatz“, „Tabstopps“. Danach vor dem Datum die Tab-Taste drücken.",
          "Geschütztes Leerzeichen: Strg + Umschalt + Leertaste",
        ],
        dateien: [
          ["Brief-Rohtext.docx", "uebung/pruefung/Brief-Rohtext.docx"],
          ["So soll es aussehen (PDF)", "uebung/pruefung/Brief-Vorlage.pdf"],
        ],
      },
      { art: "auftrag", titel: "b) Infoblatt (10 Punkte)", min: 12, name: "Arbeite in Word",
        liste: [
          "Gib allen Überschriften eine <b>Formatvorlage</b>: oben Überschrift 1, sonst Überschrift 2.",
          "Richte den Wochenplan mit <b>Tabstopps</b> aus: Programm links bei 4 cm, Kosten dezimal bei 15 cm mit Punkten als Füllzeichen.",
          "Setz den Text „Der Beruf“ in <b>zwei Spalten</b> mit Zwischenlinie.",
          "Nummeriere die fünf Schritte und setz vor die Checkliste einen <b>Seitenumbruch</b>.",
          "Fußzeile: links dein Name, rechts „Seite … von …“ mit <b>Feldfunktionen</b>.",
        ],
        hilfe: [
          "Lösch zwischen Tag, Programm und Kosten die Leerzeichen und drück stattdessen die Tab-Taste.",
          "Spalten: Markier nur die drei Absätze, dann „Layout“, „Spalten“, „Weitere Spalten“. Dort gibt es auch die Zwischenlinie.",
          "Felder in der Fußzeile: „Einfügen“, „Seitenzahl“ oder „Schnellbausteine“, „Feld“ mit Page und NumPages.",
        ],
        dateien: [
          ["Infoblatt-Rohtext.docx", "uebung/pruefung/Infoblatt-Rohtext.docx"],
          ["So soll es aussehen (PDF)", "uebung/pruefung/Infoblatt-Vorlage.pdf"],
        ],
      },
      { art: "punkte", titel: "Zähl deine Punkte", min: 1,
        info: "Blende die Steuerzeichen ein und vergleiche mit den Vorlagen.",
        liste: [
          ["Brief: Ränder und Schrift stimmen", 2],
          ["Brief: Datum mit rechtem Tabstopp", 2],
          ["Brief: Betreff fett, ohne „Betreff“, ohne Punkt, Leerzeilen richtig", 3],
          ["Brief: Anrede, Absätze, Gruß und Anlagen stimmen", 2],
          ["Brief: zwei geschützte Leerzeichen", 1],
          ["Infoblatt: Überschriften mit Formatvorlagen", 2],
          ["Infoblatt: Wochenplan mit zwei Tabstopps und Füllzeichen", 3],
          ["Infoblatt: zwei Spalten mit Linie, der Rest einspaltig", 2],
          ["Infoblatt: Nummerierung und Seitenumbruch", 1],
          ["Infoblatt: Fußzeile mit Seite … von …", 2],
        ],
      },
      { art: "auftrag", titel: "Ein Inhaltsverzeichnis", zusatz: "Für Schnelle", name: "Arbeite in Word",
        liste: [
          "Füg im Infoblatt ganz oben eine leere Seite ein.",
          "Erstelle dort über „Verweise“ ein automatisches <b>Inhaltsverzeichnis</b>.",
          "Ändere eine Überschrift und schieb eine andere auf die nächste Seite. Klick dann mit rechts auf das Verzeichnis und wähle „Felder aktualisieren“.",
        ],
        hilfe: [
          "Das Verzeichnis bleibt leer? Dann haben deine Überschriften keine Formatvorlage.",
        ],
      },
      { art: "auftrag", titel: "Ein Brief für viele", zusatz: "Für Schnelle", name: "Arbeite in Word",
        liste: [
          "Schreib in Excel eine kleine Tabelle mit drei Firmen: Firma, Anrede, Straße, Ort.",
          "Öffne deinen Brief und wähle „Sendungen“, „Seriendruck starten“, „Briefe“. Verbinde ihn mit der Tabelle.",
          "Ersetze Anschrift und Anrede durch <b>Seriendruckfelder</b> und sieh dir die Vorschau an.",
        ],
        hilfe: [
          "In der ersten Zeile der Tabelle müssen die Feldnamen stehen.",
          "„Empfänger auswählen“, „Vorhandene Liste verwenden“, dann deine Excel-Datei.",
        ],
      },
    ],
  },

  // ---------- 2: Tabellenkalkulation ----------
  {
    titel: "Tabellenkalkulation", bild: "bilder/pruefung/k-it-2.svg", info: "Modul 2.2.1",
    material: "Einen Computer mit Excel oder LibreOffice Calc. Alles bis zum letzten Auftrag geht auch am Tablet.",
    start: "Beim Sponsorenlauf läuft jeder für einen guten Zweck. Du rechnest die Spenden aus, entscheidest mit WENN und machst am Ende alles in einer echten Excel-Datei.",
    schritte: [
      { art: "lies", titel: "Das hilft dir", min: 2,
        text: [
          "Jede Formel beginnt mit <b>=</b>. Rechne mit Zellen, nicht mit abgetippten Zahlen.",
          "<b>B4</b> wandert beim Ausfüllen mit: In der nächsten Zeile wird daraus B5. <b>$B$1</b> bleibt immer B1. Das Dollarzeichen setzt du mit der Taste F4.",
          "<b>=WENN(Bedingung; Dann; Sonst)</b> entscheidet zwischen zwei Möglichkeiten. Texte stehen in Anführungszeichen, zum Beispiel =WENN(B4&gt;=10;\"ja\";\"nein\").",
          "<b>=B2*Preise!B2</b> holt den zweiten Wert vom Blatt „Preise“.",
        ],
      },
      { art: "aufgaben", titel: "Formeln schreiben", min: 11,
        info: "Schreib die Formel für die Zelle mit dem grünen Rand. Sie soll auch noch stimmen, wenn man sie über alle gelben Zellen zieht.",
        aufgaben: [
          ["<div class=\"excel\" data-b=\"lauf1\" data-z=\"D3:D7\"></div>Spende: Runden mal Betrag je Runde. Welche Formel gehört in D3?", "§=B3*C3|D3:D7|lauf1", "=B3*C3, denn in B3 stehen die Runden und in C3 der Betrag je Runde.", ["Klick in Gedanken zuerst auf die Runden von Anna, dann auf ihren Betrag.", "Malnehmen schreibt man mit *"]],
          ["<div class=\"excel\" data-b=\"lauf2\" data-z=\"D8\"></div>Wie viel Geld kommt insgesamt zusammen? Welche Formel gehört in D8?", "§=SUMME(D3:D7)|D8|lauf2", "=SUMME(D3:D7). Der Doppelpunkt bedeutet „bis“.", ["Du brauchst die Funktion SUMME und den Bereich von D3 bis D7."]],
          ["<div class=\"excel\" data-b=\"lauf2\" data-z=\"B9\"></div>Wie viele Runden wurden im Durchschnitt gelaufen? Welche Formel gehört in B9?", "§=MITTELWERT(B3:B7)|B9|lauf2", "=MITTELWERT(B3:B7)", ["Die Funktion heißt MITTELWERT."]],
          ["<div class=\"excel\" data-b=\"lauf3\" data-z=\"E3:E7\"></div>Strecke in km: Runden mal Rundenlänge. Welche Formel gehört in E3?", "§=B3*$B$1|E3:E7|lauf3", "=B3*$B$1. Die Rundenlänge steht nur in B1. Ohne die Dollarzeichen würde Excel in der nächsten Zeile B2 nehmen.", ["Die Rundenlänge steht in B1.", "B1 darf beim Ausfüllen nicht mitwandern. Setz Dollarzeichen."]],
          ["<div class=\"excel\" data-b=\"lauf4\" data-z=\"E3:E7\"></div>Welchen Anteil an der gesamten Spende hat jeder? Welche Formel gehört in E3?", "§=D3/$D$8|E3:E7|lauf4", "=D3/$D$8. Das Ergebnis zeigt Excel mit dem Format Prozent an.", ["Anteil = Teil geteilt durch das Ganze", "Das Ganze steht in D8 und muss fest bleiben."]],
          ["<div class=\"excel\" data-b=\"best\" data-z=\"C2:C4\"></div>Die Preise stehen auf einem eigenen Blatt. Welche Formel gehört in C2?", "§=B2*Preise!B2|C2:C4|best", "=B2*Preise!B2. Vor dem Ausrufezeichen steht der Name des Blatts.", ["So holst du einen Wert von einem anderen Blatt: Blattname!Zelle"]],
        ],
      },
      { art: "aufgaben", titel: "Entscheiden mit WENN", min: 7,
        info: "Achte auf „mindestens“ und „mehr als“. In der Tabelle gibt es immer jemanden, der genau an der Grenze liegt.",
        aufgaben: [
          ["<div class=\"excel\" data-b=\"lauf5\" data-z=\"D3:D7\"></div>Wer mindestens 10 Runden schafft, bekommt eine „Urkunde“, alle anderen „Teilnahme“. Welche Formel gehört in D3?", "§=WENN(B3>=10;\"Urkunde\";\"Teilnahme\")|D3:D7|lauf5", "=WENN(B3&gt;=10;\"Urkunde\";\"Teilnahme\")", ["Mindestens 10 heißt 10 oder mehr: &gt;=10", "=WENN(B3&gt;=10; … ; … )"]],
          ["<div class=\"excel\" data-b=\"lauf5\" data-z=\"D3:D7\"></div>Für mehr als 12 Runden gibt es 5 € extra, sonst nichts. Welche Formel gehört in D3?", "§=WENN(B3>12;5;0)|D3:D7|lauf5", "=WENN(B3&gt;12;5;0). Zahlen stehen ohne Anführungszeichen.", ["„Mehr als 12“ heißt &gt;12. Anna mit genau 12 Runden bekommt nichts.", "Zahlen brauchen keine Anführungszeichen."]],
          ["<div class=\"excel\" data-b=\"lager\" data-z=\"D2:D5\"></div>Ist der Bestand kleiner als das Minimum, soll „nachbestellen“ erscheinen, sonst „ok“. Welche Formel gehört in D2?", "§=WENN(B2<C2;\"nachbestellen\";\"ok\")|D2:D5|lager", "=WENN(B2&lt;C2;\"nachbestellen\";\"ok\")", ["Vergleiche B2 mit C2."]],
          ["In B5 steht 8. Was zeigt die Formel =WENN(B5&gt;=10;B5*2;B5) an?", "8", "8 &gt;= 10 ist falsch. Also gilt der dritte Teil: B5, das ist 8.", ["Ist die Bedingung wahr oder falsch?"]],
        ],
      },
      { art: "paare", titel: "Benutzerdefinierte Zahlenformate", min: 3,
        info: "In der Zelle steht immer dieselbe Zahl: 7,5. Was zeigt Excel mit dem Format an?",
        paare: [
          ["0,00 \"€\"", "7,50 €"],
          ["0,0 \"km\"", "7,5 km"],
          ["0 \"Stück\"", "8 Stück"],
          ["0 %", "750 %"],
          ["00,00", "07,50"],
          ["0,000 \"kg\"", "7,500 kg"],
        ],
        hilfe: [
          "Jede 0 ist eine Stelle, die immer angezeigt wird.",
          "Bei Prozent wird die Zahl mit 100 malgenommen.",
        ],
      },
      { art: "ordnen", titel: "Welches Diagramm passt?", min: 2,
        info: "Säulen vergleichen, Linien zeigen einen Verlauf, Kreise zeigen Anteile an einem Ganzen.",
        dinge: [
          ["Die Strecken der fünf Läufer vergleichen", 0],
          ["Die Temperatur während des Laufs von 8 bis 12 Uhr", 1],
          ["60 % der Spenden für das Tierheim, 40 % für die Schule", 2],
          ["Spenden der letzten zehn Jahre", 1],
          ["Anteil jeder Klasse an allen Spenden", 2],
          ["Verkaufte Getränke je Sorte", 0],
        ],
        gruppen: ["Säulen", "Linie", "Kreis"],
      },
      { art: "aufgaben", titel: "Datenflussdiagramme", min: 2,
        info: "Folge den Pfeilen von oben nach unten. In den Ovalen steht, was mit den Werten passiert.",
        aufgaben: [
          ["<img class=\"fragebild\" src=\"bilder/pruefung/it-2a.svg\" alt=\"Datenflussdiagramm: A1 und B1 gehen in Plus. Das Ergebnis und C1 gehen in Mal. Das Ergebnis steht in D1.\">Welche Formel steht in D1?", ["*=(A1+B1)*C1", "=A1+B1*C1", "=A1*B1+C1", "=(A1+C1)*B1"], "Zuerst wird addiert, danach malgenommen. Weil sonst Punkt vor Strich gilt, braucht man die Klammer.", ["Was passiert zuerst, Plus oder Mal?", "Punkt vor Strich: Damit zuerst addiert wird, braucht es eine Klammer."]],
          ["<img class=\"fragebild\" src=\"bilder/pruefung/it-2b.svg\" alt=\"Datenflussdiagramm: B2 bis B9 gehen in SUMME. Das Ergebnis wird durch C1 geteilt und steht in D1.\">Welche Formel steht in D1?", ["=SUMME(B2:B9;C1)", "*=SUMME(B2:B9)/C1", "=C1/SUMME(B2:B9)", "=SUMME(B2:B9/C1)"], "Zuerst die Summe von B2 bis B9, dann wird sie durch C1 geteilt.", ["Der linke Pfeil kommt zuerst."]],
        ],
      },
      { art: "auftrag", titel: "Wie in der Prüfung: a) Formeln (9 Punkte)", min: 8, name: "Arbeite in Excel",
        text: [
          "Öffne die Datei und arbeite auf dem Blatt <b>Lauf</b>. Gelbe Zellen werden grün, wenn dein Ergebnis stimmt.",
        ],
        liste: [
          "Berechne in Spalte E die Spende jedes Kindes. Zieh die Formel bis Zeile 15.",
          "Berechne in Spalte F die Strecke in km. Die Rundenlänge steht auf dem Blatt „Daten“.",
          "Berechne in Zeile 17 die Summen und in Zeile 18 die Mittelwerte.",
          "Berechne in E20, wie viel nach Abzug der Kosten übrig bleibt. Die Kosten stehen auf dem Blatt „Daten“.",
        ],
        hilfe: [
          "Wert von einem anderen Blatt: Tippe =, klick unten auf das Blatt „Daten“ und dort auf die Zelle.",
          "Wird es ab Zeile 5 rot? Dann ist die Zelle vom Blatt „Daten“ mitgewandert. Setz mit F4 Dollarzeichen.",
        ],
        dateien: [
          ["Sponsorenlauf.xlsx herunterladen", "uebung/pruefung/Sponsorenlauf.xlsx"],
        ],
      },
      { art: "auftrag", titel: "b) Auswerten und gestalten (6 Punkte)", min: 5, name: "Arbeite in Excel",
        liste: [
          "Schreib in Spalte G mit WENN: Wer mindestens so viele Runden geschafft hat, wie auf dem Blatt „Daten“ steht, bekommt <b>Urkunde</b>, sonst <b>Teilnahme</b>.",
          "Zeig die Strecken mit der Einheit an, zum Beispiel <b>9,6 km</b>. Nimm ein benutzerdefiniertes Zahlenformat.",
          "Färb mit einer <b>bedingten Formatierung</b> alle Strecken ab 10 km grün.",
        ],
        hilfe: [
          "Texte in der Formel brauchen Anführungszeichen, zum Beispiel \"Urkunde\".",
          "Rechtsklick, „Zellen formatieren“, „Benutzerdefiniert“, Typ: 0,0 \"km\"",
          "„Start“, „Bedingte Formatierung“, „Regeln zum Hervorheben von Zellen“. Dort gibt es nur „Größer als“. Bei „Weitere Regeln“ findest du auch „größer oder gleich“.",
        ],
      },
      { art: "auftrag", titel: "c) Sortieren und Diagramm (5 Punkte)", min: 4, name: "Arbeite in Excel",
        liste: [
          "Sortiere die Kinder nach der Spende: Die höchste Spende steht ganz oben. Summe und Mittelwert bleiben unten stehen.",
          "Erstelle ein <b>Säulendiagramm</b> mit den Namen und den Spenden.",
          "Gib dem Diagramm den Titel <b>Sponsorenlauf 2027</b> und beschrifte die senkrechte Achse mit <b>Spende in Euro</b>.",
          "Verschieb das Diagramm auf ein eigenes Blatt.",
        ],
        hilfe: [
          "Markiere A3 bis G15, also ohne die Summen. Dann „Daten“, „Sortieren“.",
          "Zwei getrennte Spalten markierst du mit gedrückter Strg-Taste: A3 bis A15 und E3 bis E15.",
          "Klick das Diagramm an: Das Plus daneben schaltet Titel und Achsentitel ein.",
          "Rechtsklick auf das Diagramm, „Diagramm verschieben“, „Neues Blatt“.",
        ],
      },
      { art: "punkte", titel: "Zähl deine Punkte", min: 1,
        info: "Vergleiche am Ende mit der fertigen Datei.",
        liste: [
          ["Spalte E: Die Spenden sind alle grün", 2],
          ["Spalte F: Die Strecken sind alle grün", 3],
          ["Summen und Mittelwerte sind grün", 2],
          ["E20: Der Rest ist grün", 2],
          ["Spalte G: WENN stimmt in jeder Zeile", 3],
          ["Die Einheit km steht als Zahlenformat in Spalte F", 1],
          ["Strecken ab 10 km werden von selbst grün gefärbt", 2],
          ["Richtig sortiert, Summen stehen noch unten", 2],
          ["Das Diagramm hat Titel und Achsentitel und steht auf einem eigenen Blatt", 3],
        ],
        dateien: [
          ["Fertige Datei zum Vergleichen", "uebung/pruefung/Sponsorenlauf-Loesung.xlsx"],
        ],
      },
      { art: "aufgaben", titel: "WENN im WENN", zusatz: "Für Schnelle",
        info: "Bei drei Möglichkeiten steht im „Sonst“ einfach das nächste WENN.",
        aufgaben: [
          ["<div class=\"excel\" data-b=\"gold\" data-z=\"D3:D7\"></div>Ab 15 Runden gibt es „Gold“, ab 10 Runden „Silber“, sonst „Bronze“. Welche Formel gehört in D3?", "§=WENN(B3>=15;\"Gold\";WENN(B3>=10;\"Silber\";\"Bronze\"))|D3:D7|gold", "=WENN(B3&gt;=15;\"Gold\";WENN(B3&gt;=10;\"Silber\";\"Bronze\"))", ["Fang mit der höchsten Grenze an: =WENN(B3&gt;=15;\"Gold\"; … )", "Statt der Punkte kommt ein zweites WENN. Am Ende stehen zwei Klammern."]],
          ["<div class=\"excel\" data-b=\"lauf2\" data-z=\"D9\"></div>Wie groß ist der Unterschied zwischen der höchsten und der niedrigsten Spende? Welche Formel gehört in D9?", "§=MAX(D3:D7)-MIN(D3:D7)|D9|lauf2", "=MAX(D3:D7)-MIN(D3:D7)", ["MAX findet den größten Wert, MIN den kleinsten."]],
          ["<div class=\"excel\" data-b=\"lauf5\" data-z=\"D3:D7\"></div>Einen Preis gibt es ab 10 Runden, aber nur, wenn je Runde auch mindestens 2 € gespendet werden. Zeige „Preis“ oder „kein Preis“.", "§=WENN(UND(B3>=10;C3>=2);\"Preis\";\"kein Preis\")|D3:D7|lauf5", "=WENN(UND(B3&gt;=10;C3&gt;=2);\"Preis\";\"kein Preis\")", ["Zwei Bedingungen zugleich: UND(Bedingung 1; Bedingung 2)"]],
        ],
      },
    ],
  },

  // ---------- 3: Datenbanken ----------
  {
    titel: "Datenbanken", bild: "bilder/pruefung/k-it-3.svg", info: "Modul 2.3.1",
    material: "Einen Computer mit Microsoft Access oder LibreOffice Base. Alles bis zum letzten Auftrag geht auch am Tablet.",
    start: "Im Tierheim leben Hunde, Katzen und Kleintiere. Du planst die Datenbank, suchst mit Abfragen die richtigen Tiere heraus und baust alles am Ende selbst nach.",
    schritte: [
      { art: "lies", titel: "Das hilft dir", min: 2, neben: true,
        bild: "bilder/pruefung/it-3a.svg",
        alt: "Tabelle mit den Spalten Nr, Name, Tierart und Gewicht. Eine Spalte heißt Feld, eine Zeile heißt Datensatz, die Spalte Nr ist der Primärschlüssel.",
        text: [
          "Jedes <b>Feld</b> hat einen Datentyp, zum Beispiel Text, Zahl, Datum, Währung oder Ja/Nein.",
          "Der <b>Primärschlüssel</b> macht jeden Datensatz eindeutig. Kein Wert kommt darin doppelt vor.",
          "In jedem Feld steht nur eine Angabe. Man sagt: Die Felder sind <b>atomar</b>.",
          "In Abfragen heißt <b>*</b> „beliebig viele Zeichen“ und <b>?</b> „genau ein Zeichen“. Davor steht das Wort <b>Wie</b>.",
        ],
      },
      { art: "aufgaben", titel: "Eine Tabelle planen", min: 5,
        info: "Der Sportverein will seine Mitglieder in einer Datenbank speichern.",
        aufgaben: [
          ["In einem Feld steht „Huber, Mia, 81245 München“. Was ist daran schlecht?", ["*Man kann nicht nach dem Ort sortieren oder suchen.", "Das Feld ist zu kurz.", "Namen darf man nicht speichern.", "Es fehlt das Geburtsdatum."], "Das Feld ist nicht atomar. Besser sind vier Felder: Nachname, Vorname, PLZ, Ort.", ["Stell dir vor, du brauchst eine Liste aller Mitglieder aus München."]],
          ["Welches Feld eignet sich als Primärschlüssel?", ["Nachname", "Geburtsdatum", "*Mitgliedsnummer", "Ort"], "Namen, Geburtstage und Orte können doppelt vorkommen. Die Mitgliedsnummer gibt es nur einmal.", ["Welcher Wert kommt garantiert nie zweimal vor?"]],
          ["Welcher Datentyp passt zur Postleitzahl?", ["*Text", "Zahl", "Währung", "Datum"], "Mit Postleitzahlen rechnet man nicht. Außerdem ginge bei 01067 Dresden sonst die Null am Anfang verloren.", ["Was passiert mit der 0 am Anfang von 01067, wenn man sie als Zahl speichert?"]],
          ["Welcher Datentyp passt zu „Beitrag bezahlt?“", ["Text", "*Ja/Nein", "Zahl", "Datum"], "Es gibt nur zwei Möglichkeiten: bezahlt oder nicht bezahlt.", []],
          ["Warum speichert man das Geburtsdatum und nicht das Alter?", ["*Das Alter wäre spätestens nach einem Jahr falsch.", "Ein Datum braucht weniger Speicherplatz.", "Das Alter darf man nicht speichern.", "Access kennt keine Zahlen über 18."], "Das Geburtsdatum ändert sich nie. Das Alter kann man jederzeit daraus berechnen.", ["Was passiert mit dem Alter am nächsten Geburtstag?"]],
        ],
      },
      { art: "ordnen", titel: "Tabelle, Abfrage, Formular oder Bericht?", min: 3,
        info: "Eine Datenbank besteht aus verschiedenen Teilen. Womit erledigst du das?",
        dinge: [
          ["Hier liegen alle Daten.", 0],
          ["Nur Katzen unter 5 kg heraussuchen", 1],
          ["Bequem ein neues Tier eintragen", 2],
          ["Eine schöne Liste für den Aushang drucken", 3],
          ["Datentypen und Primärschlüssel festlegen", 0],
          ["Alle nicht geimpften Tiere nach Alter sortiert anzeigen", 1],
          ["Auf dem Papier nach Tierart gruppieren, mit Seitenzahlen", 3],
        ],
        hilfe: [
          "Eine Abfrage ist eine Frage an die Datenbank.",
          "Formulare sind für den Bildschirm, Berichte für das Papier.",
        ],
        gruppen: ["Tabelle", "Abfrage", "Formular", "Bericht"],
      },
      { art: "paare", titel: "Was bedeutet das Kriterium?", min: 3,
        info: "So schreibst du Bedingungen in Access. In LibreOffice Base sehen sie fast genauso aus.",
        paare: [
          ["&gt;=10", "10 oder mehr"],
          ["&lt;10", "weniger als 10"],
          ["Zwischen 5 Und 10", "von 5 bis 10"],
          ["&lt;&gt;\"Hund\"", "alles außer Hund"],
          ["Wie \"M*\"", "beginnt mit M"],
          ["Wie \"*er\"", "endet mit er"],
          ["Ist Null", "das Feld ist leer"],
        ],
        hilfe: [
          "&lt;&gt; bedeutet ungleich.",
          "Der Stern steht für beliebig viele Zeichen.",
        ],
      },
      { art: "abfrage", titel: "Alle Katzen", min: 2, spalten: 3,
        info: "Zeig von allen Katzen den Namen und das Geburtsdatum. Mehr soll nicht zu sehen sein.",
        loesung: [{"f": "Name"}, {"f": "Geboren"}, {"f": "Tierart", "k": "\"Katze\"", "z": false}],
        tabelle: "tiere",
        hilfe: [
          "Du brauchst drei Spalten: Name, Geboren und Tierart.",
          "Bei Tierart schreibst du unter „Kriterien“: Katze",
          "Nimm bei Tierart den Haken bei „Anzeigen“ weg.",
        ],
      },
      { art: "abfrage", titel: "Große Hunde", min: 3, spalten: 3,
        info: "Gesucht sind alle Hunde, die mindestens 20 kg wiegen, der schwerste zuerst. Zeig Name und Gewicht.",
        loesung: [{"f": "Name"}, {"f": "Gewicht", "k": ">=20", "s": "ab"}, {"f": "Tierart", "k": "\"Hund\"", "z": false}],
        tabelle: "tiere",
        hilfe: [
          "„Mindestens 20“ heißt 20 oder mehr: >=20",
          "Der schwerste zuerst: Sortierung absteigend",
        ],
      },
      { art: "abfrage", titel: "Namen mit L", min: 2, spalten: 3,
        info: "Zeig Name und Tierart aller Tiere, deren Name mit L beginnt. Sortiere nach dem Namen von A bis Z.",
        loesung: [{"f": "Name", "k": "Wie \"L*\"", "s": "auf"}, {"f": "Tierart"}],
        tabelle: "tiere",
        hilfe: [
          "Nach dem L dürfen beliebig viele Zeichen kommen.",
          "Wie \"L*\"",
        ],
      },
      { art: "abfrage", titel: "Wer muss zum Impfen?", min: 3, spalten: 3,
        info: "Zeig Name und Tierart aller Hunde und Katzen, die noch nicht geimpft sind.",
        loesung: [{"f": "Name"}, {"f": "Tierart", "k": "\"Hund\" Oder \"Katze\""}, {"f": "Geimpft", "k": "Nein", "z": false}],
        tabelle: "tiere",
        hilfe: [
          "Welche Tierart darf es sein? Hund <b>Oder</b> Katze. Kein Tier ist beides zugleich.",
          "Bei Geimpft schreibst du Nein.",
        ],
      },
      { art: "abfrage", titel: "Geboren 2024", min: 2, spalten: 3,
        info: "Zeig Name, Tierart und Geburtsdatum aller Tiere, die im Jahr 2024 geboren sind. Das jüngste Tier steht ganz oben.",
        loesung: [{"f": "Name"}, {"f": "Tierart"}, {"f": "Geboren", "k": "Zwischen #01.01.2024# Und #31.12.2024#", "s": "ab"}],
        tabelle: "tiere",
        hilfe: [
          "Zwischen dem ersten und dem letzten Tag des Jahres: Zwischen #01.01.2024# Und #31.12.2024#",
          "Das jüngste Tier hat das späteste Datum. Sortiere also absteigend.",
        ],
      },
      { art: "abfrage", titel: "Leicht oder günstig", min: 2, spalten: 3,
        info: "Zeig Name, Gewicht und Gebühr aller Tiere, die leichter als 3 kg sind oder höchstens 30 € kosten.",
        loesung: [{"f": "Name"}, {"f": "Gewicht", "k": "<3"}, {"f": "Gebühr", "o": "<=30"}],
        tabelle: "tiere",
        hilfe: [
          "Stehen zwei Kriterien in derselben Zeile, müssen beide zutreffen.",
          "Schreib das zweite Kriterium eine Zeile tiefer, neben „oder“.",
        ],
      },
      { art: "auftrag", titel: "Wie in der Prüfung: a) Die Tabelle (8 Punkte)", min: 6, name: "Arbeite in Access",
        liste: [
          "Leg eine leere Datenbank mit dem Namen <b>Tierheim</b> an und importiere die Excel-Datei als Tabelle <b>Tiere</b>.",
          "Mach <b>Nr</b> zum Primärschlüssel und prüfe alle Datentypen. Die Gebühr soll Währung sein.",
          "Trag ein neues Tier ein: <b>17, Balu, Hund, 15.03.2025, 27,5 kg, nicht geimpft, 290 €</b>",
          "Kontrolliere: Deine Tabelle hat jetzt <b>17 Datensätze</b> und sieben Felder.",
        ],
        hilfe: [
          "Access: „Externe Daten“, „Neue Datenquelle“, „Aus Datei“, „Excel“. Die erste Zeile enthält die Überschriften.",
          "Base: Öffne die Datei in Calc, kopiere die Tabelle und füge sie in Base bei „Tabellen“ ein.",
          "Rechtsklick auf die Tabelle und „Entwurfsansicht“ zeigt die Datentypen. Das Schlüssel-Symbol setzt den Primärschlüssel.",
        ],
        dateien: [
          ["Tierheim.xlsx herunterladen", "uebung/pruefung/Tierheim.xlsx"],
        ],
      },
      { art: "aufgaben", titel: "b) Drei Abfragen (8 Punkte)", min: 5, name: "Arbeite in Access",
        info: "Erstelle die Abfrage und speichere sie unter dem angegebenen Namen. Balu ist schon dabei.",
        aufgaben: [
          ["<b>Schwere Hunde:</b> Name und Gewicht aller Hunde ab 10 kg, der schwerste zuerst. Wie viele Tiere zeigt deine Abfrage?", "5", "Rocky, Balu, Bello, Sammy und Nala: 5 Tiere", ["„Erstellen“, „Abfrageentwurf“. Kriterium bei Gewicht: >=10", "Hast du Balu schon eingetragen?"]],
          ["<b>Impfliste:</b> Name und Tierart aller Tiere außer Meerschweinchen, die nicht geimpft sind. Wie viele Tiere sind es?", "6", "Mimi, Nala, Hoppel, Lotte, Mogli und Balu: 6 Tiere", ["Alles außer Meerschweinchen: &lt;&gt;\"Meerschweinchen\""]],
          ["<b>Junge Tiere:</b> Name und Geburtsdatum aller Tiere, die nach dem 01.01.2024 geboren sind. Wie heißt das jüngste?", "Balu", "Balu ist am 15.03.2025 geboren. Die Abfrage zeigt sechs Tiere.", ["Sortiere das Geburtsdatum absteigend. Dann steht das jüngste Tier oben."]],
        ],
      },
      { art: "auftrag", titel: "c) Formular und Bericht (4 Punkte)", min: 3, name: "Arbeite in Access",
        liste: [
          "Erstelle ein <b>Formular</b> zur Tabelle Tiere, mit dem man neue Tiere eintragen kann.",
          "Erstelle einen <b>Bericht</b> mit Name, Tierart und Gebühr. Gruppiere ihn nach der Tierart.",
          "Der Bericht bekommt die Überschrift <b>Unsere Tiere suchen ein Zuhause</b>.",
        ],
        hilfe: [
          "Klick die Tabelle an und wähle „Erstellen“, „Formular“.",
          "Beim Bericht hilft der Berichts-Assistent: Er fragt nach Feldern, Gruppierung und Sortierung.",
        ],
      },
      { art: "punkte", titel: "Zähl deine Punkte", min: 1,
        info: "Hake nur ab, was wirklich fertig ist.",
        liste: [
          ["Die Tabelle ist importiert und heißt Tiere", 2],
          ["Nr ist der Primärschlüssel", 2],
          ["Alle Datentypen stimmen", 3],
          ["Balu ist richtig eingetragen", 1],
          ["Schwere Hunde: 5 Tiere, richtig sortiert", 3],
          ["Impfliste: 6 Tiere, nur zwei Spalten", 3],
          ["Junge Tiere: 6 Tiere, das jüngste zuerst", 2],
          ["Das Formular ist da", 2],
          ["Der Bericht ist nach Tierart gruppiert und hat die richtige Überschrift", 2],
        ],
      },
      { art: "abfrage", titel: "Knifflige Suche", zusatz: "Für Schnelle", spalten: 3,
        info: "Zeig nur die Namen aller Tiere, die geimpft sind, weniger als 100 € kosten und deren Name auf a endet. Sortiere von A bis Z.",
        loesung: [{"f": "Name", "k": "Wie \"*a\"", "s": "auf"}, {"f": "Geimpft", "k": "Ja", "z": false}, {"f": "Gebühr", "k": "<100", "z": false}],
        tabelle: "tiere",
        hilfe: [
          "Drei Bedingungen, die alle gelten müssen: Schreib sie in dieselbe Zeile.",
          "Endet auf a: Wie \"*a\"",
        ],
      },
      { art: "auftrag", titel: "Eine Abfrage, die nachfragt", zusatz: "Für Schnelle", name: "Arbeite in Access",
        liste: [
          "Kopiere die Abfrage „Schwere Hunde“ und nenne sie <b>Tiersuche</b>.",
          "Schreib bei Tierart als Kriterium: <b>[Welche Tierart suchst du?]</b>",
          "Führ die Abfrage aus. Access fragt dich jetzt nach der Tierart.",
          "Erweitere sie: Auch das Mindestgewicht soll abgefragt werden, mit <b>&gt;=[Wie schwer mindestens?]</b>",
        ],
        hilfe: [
          "Was in eckigen Klammern steht und kein Feld ist, wird zur Frage.",
        ],
      },
    ],
  },

  // ---------- 4: Technisches Zeichnen ----------
  {
    titel: "Technisches Zeichnen", bild: "bilder/pruefung/k-it-4.svg", info: "Module 2.4.1 und 2.4.2",
    material: "Papier, Bleistift, Geodreieck und Taschenrechner, am Ende einen Computer mit Solid Edge, FreeCAD oder MegaCAD. FreeCAD ist kostenlos.",
    start: "Zuerst trainierst du dein räumliches Denken und die Regeln für Zeichnungen. Dann konstruierst du einen Haltewinkel im CAD-Programm.",
    schritte: [
      { art: "lies", titel: "Drei Ansichten", min: 3, neben: true,
        bild: "bilder/pruefung/it-4a.svg",
        alt: "Ein Körper in drei Ansichten: links oben die Vorderansicht, rechts daneben die Seitenansicht von links, unter der Vorderansicht die Draufsicht. Rechts unten der Körper im Schrägbild.",
        text: [
          "Rechts neben der Vorderansicht steht die <b>Seitenansicht von links</b>, darunter die <b>Draufsicht</b>.",
          "Jede Kante, die man sieht, ist eine breite Volllinie. Kanten, die verdeckt sind, zeichnet man gestrichelt.",
          "<b>Bemaßen:</b> jedes Maß nur einmal, ohne „mm“. Vor einen Durchmesser gehört das Zeichen Ø.",
        ],
      },
      { art: "paare", titel: "Vier Linienarten", min: 2,
        bild: "bilder/pruefung/it-4b.svg",
        alt: "Zeichnung eines Winkels mit vier Nummern. 1: dicke durchgezogene Linie am Rand, 2: gestrichelte Linie, 3: Linie aus Strichen und Punkten, 4: dünne Linie mit Pfeilen und der Zahl 70.",
        paare: [
          ["1", "sichtbare Kante"],
          ["2", "verdeckte Kante"],
          ["3", "Mittellinie"],
          ["4", "Maßlinie"],
        ],
        hilfe: [
          "Die Strichpunktlinie zeigt immer die Mitte, zum Beispiel von einer Bohrung.",
        ],
      },
      { art: "aufgaben", titel: "Körper und Ansichten", min: 9,
        info: "Der rote Pfeil zeigt, wo vorne ist. Stell dir vor, du schaust genau in dieser Richtung auf den Körper.",
        aufgaben: [
          ["<img class=\"fragebild\" src=\"bilder/pruefung/it-4c.svg\" alt=\"Links ein Körper im Schrägbild, rechts vier Zeichnungen A bis D. Gesucht ist die Vorderansicht.\">Welche Zeichnung ist die Vorderansicht?", ["A", "B", "*C", "D"], "Von vorne siehst du eine Treppe: links 3 hoch, in der Mitte 2, rechts 1.", ["Wo ist der Körper am höchsten, links oder rechts?"]],
          ["<img class=\"fragebild\" src=\"bilder/pruefung/it-4d.svg\" alt=\"Links ein Körper im Schrägbild, rechts vier Zeichnungen A bis D. Gesucht ist die Draufsicht.\">Welche Zeichnung ist die Draufsicht?", ["A", "*B", "C", "D"], "Der hohe Block steht in der Mitte und reicht bis ganz nach hinten. Hinten ist in der Draufsicht oben.", ["Hinten liegt in der Draufsicht oben, vorne unten.", "Berührt der hohe Block die hintere oder die vordere Kante?"]],
          ["<img class=\"fragebild\" src=\"bilder/pruefung/it-4e.svg\" alt=\"Links ein Körper im Schrägbild, rechts vier Zeichnungen A bis D. Gesucht ist die Seitenansicht von links.\">Welche Zeichnung ist die Seitenansicht von links?", ["*A", "B", "C", "D"], "Von links gesehen ist vorne rechts, dort ist die Stufe. Den Boden der Nut sieht man von der Seite nicht, also ist er gestrichelt.", ["Von links gesehen liegt vorne auf der rechten Seite.", "Der Boden der Nut ist verdeckt. Wie zeichnet man verdeckte Kanten?"]],
          ["<img class=\"fragebild\" src=\"bilder/pruefung/it-4f.svg\" alt=\"Links ein Körper im Schrägbild, rechts vier Zeichnungen A bis D. Gesucht ist die Vorderansicht.\">Welche Zeichnung ist die Vorderansicht?", ["A", "B", "C", "*D"], "Unten in der Mitte ist ein Tunnel. Oben rechts fehlt vorne ein Stück, dahinter geht der Körper aber hoch bis zur vollen Höhe.", ["Schau oben rechts: Ist da hinten noch etwas vom Körper zu sehen?"]],
          ["<img class=\"fragebild\" src=\"bilder/pruefung/it-4g.svg\" alt=\"Links drei Ansichten: Vorderansicht, Seitenansicht von links und Draufsicht. Rechts vier Körper A bis D.\">Zu welchem Körper gehören die drei Ansichten?", ["*A", "B", "C", "D"], "In der Vorderansicht ist links oben ein schmaler Block. In der Draufsicht fehlt unten rechts ein Stück, also vorne.", ["Wo steht in der Vorderansicht der höchste Teil?", "Unten in der Draufsicht heißt vorne am Körper."]],
          ["<img class=\"fragebild\" src=\"bilder/pruefung/it-4h.svg\" alt=\"Links drei Ansichten: Vorderansicht, Seitenansicht von links und Draufsicht. Rechts vier Körper A bis D.\">Zu welchem Körper gehören die drei Ansichten?", ["A", "B", "C", "*D"], "Links und hinten ist der Körper überall 3 hoch, vorne rechts nur 1 hoch.", ["Wie hoch ist der niedrige Teil? Schau in die Vorderansicht.", "In der Draufsicht siehst du, welcher Teil hoch ist: ein L."]],
        ],
      },
      { art: "finde", titel: "Fünf Fehler in der Bemaßung", min: 3,
        info: "Klick die Nummern an, bei denen eine Regel verletzt ist.",
        bild: "bilder/pruefung/it-4i.svg",
        alt: "Zeichnung mit sieben nummerierten Maßen. 1: Breite 60 mm mit Einheit. 2: Abstand der Bohrung 15. 3: Höhe 40. 4: Breite 35 mit dicker Maßlinie. 5: noch einmal die Breite 60. 6: Höhe 25, die Zahl steht andersherum als bei 3. 7: Bohrung mit der Zahl 12 ohne Durchmesserzeichen.",
        teile: [
          ["1", "Die Einheit mm schreibt man nicht dazu. Technische Zeichnungen sind immer in Millimetern."],
          ["2", ""],
          ["3", ""],
          ["4", "Maßlinien sind schmal, nicht so breit wie Körperkanten."],
          ["5", "Jedes Maß steht nur einmal in der Zeichnung. Die Breite 60 gibt es schon."],
          ["6", "Maßzahlen müssen von unten oder von rechts lesbar sein."],
          ["7", "Vor dem Durchmesser fehlt das Zeichen Ø."],
        ],
        hilfe: [
          "Vergleiche 3 und 6: Wie stehen die Zahlen?",
          "Wie dick ist die Maßlinie bei 4?",
        ],
      },
      { art: "aufgaben", titel: "Maßstab und Volumen", min: 5,
        info: "Maßstab 1:2 heißt: 1 mm in der Zeichnung sind 2 mm in Wirklichkeit. Bei 2:1 ist die Zeichnung doppelt so groß.",
        aufgaben: [
          ["Eine Kante ist in Wirklichkeit 80 mm lang. Wie lang zeichnest du sie im Maßstab 1:2?", "§40|mm", "80 mm : 2 = 40 mm", ["1:2 ist eine Verkleinerung."]],
          ["Eine kleine Schraube ist im Maßstab 5:1 gezeichnet. In der Zeichnung ist sie 60 mm lang. Wie lang ist sie wirklich?", "§12|mm", "60 mm : 5 = 12 mm", ["5:1 ist eine Vergrößerung. In Wirklichkeit ist die Schraube kleiner."]],
          ["Ein Zimmer ist 4,50 m lang. Wie lang ist es im Plan im Maßstab 1:50?", "§9|cm", "4,50 m = 450 cm und 450 cm : 50 = 9 cm", ["Rechne zuerst in Zentimeter um."]],
          ["Ein Quader ist 60 mm lang, 40 mm breit und 30 mm hoch. Welches Volumen hat er in cm³?", "§72|cm³", "6 cm · 4 cm · 3 cm = 72 cm³", ["Rechne die Längen zuerst in cm um."]],
        ],
      },
      { art: "paare", titel: "In der richtigen Reihenfolge", min: 2,
        info: "Du konstruierst im CAD-Programm eine Platte mit Bohrung. Was machst du nacheinander?",
        paare: [
          ["Die Skizze zu einem Körper ausprägen (extrudieren)", "3."],
          ["Eine Ebene auswählen", "1."],
          ["Die Bohrung auf die Oberfläche setzen", "4."],
          ["Ein Rechteck skizzieren und bemaßen", "2."],
          ["Die Kanten mit Fasen versehen", "5."],
        ],
        hilfe: [
          "Bevor ein Körper entsteht, brauchst du eine Skizze, und jede Skizze liegt auf einer Ebene.",
        ],
      },
      { art: "auftrag", titel: "Wie in der Prüfung: a) Haltewinkel (12 Punkte)", min: 11, name: "Arbeite im CAD-Programm",
        text: [
          "<img class=\"auftrag-bild gross\" src=\"bilder/pruefung/it-4j.svg\" alt=\"Haltewinkel in drei Ansichten: Grundplatte 80 mal 50 mal 20, hinten eine Wand 15 dick, Gesamthöhe 60. In der Platte eine Nut, 20 breit und 8 tief, von vorne bis zur Wand. In der Wand mittig eine Bohrung mit Durchmesser 16 in 40 Höhe. Die oberen Ecken der Wand haben Fasen 10 mal 45 Grad.\">",
        ],
        liste: [
          "Konstruiere den Haltewinkel als 3D-Modell. Alle Maße sind in mm.",
          "Speichere das Modell unter <b>Haltewinkel</b> mit deinem Namen.",
        ],
        hilfe: [
          "Fang mit dem L-Profil aus der Seitenansicht an und präge es 80 mm weit aus.",
          "Danach kommen die Nut (20 breit, 8 tief), die Bohrung Ø16 und zuletzt die zwei Fasen.",
          "Die Bohrung sitzt genau in der Mitte: 40 mm vom Rand und 40 mm über dem Boden.",
        ],
        dateien: [
          ["Zeichnung groß öffnen (PDF)", "uebung/pruefung/Haltewinkel.pdf"],
        ],
      },
      { art: "aufgaben", titel: "b) Prüfe dein Modell (2 Punkte)", min: 2, name: "Arbeite im CAD-Programm",
        info: "Lass dir vom Programm das Volumen anzeigen. In Solid Edge findest du es bei „Prüfen“ in den physikalischen Eigenschaften.",
        aufgaben: [
          ["Welches Volumen hat dein Haltewinkel?", "§≈117884|mm³", "Platte 80 000 + Wand 48 000 − Nut 5 600 − Bohrung 3 016 − zwei Fasen 1 500 = 117884 mm³", ["Zu groß? Dann fehlt noch ein Ausschnitt. Nut: 5 600 mm³, Bohrung: 3 016 mm³, jede Fase: 750 mm³."]],
          ["Der Winkel ist aus Aluminium. 1 cm³ wiegt 2,7 g. Wie schwer ist er?", "§≈318,3|g", "117884 mm³ = 117,9 cm³ und 117,9 · 2,7 = 318,3 g", ["1 cm³ sind 1000 mm³."]],
        ],
      },
      { art: "auftrag", titel: "c) Zeichnung ableiten (6 Punkte)", min: 4, name: "Arbeite im CAD-Programm",
        liste: [
          "Erstelle aus deinem Modell eine <b>technische Zeichnung</b> auf A4 im Maßstab 1:1.",
          "Sie zeigt Vorderansicht, Seitenansicht von links und Draufsicht, dazu das Schrägbild.",
          "Bemaße den Winkel vollständig. Kein Maß kommt doppelt vor.",
          "Fülle das Schriftfeld aus: Bauteil, Maßstab, Werkstoff, Name und Datum.",
        ],
        hilfe: [
          "Neue Zeichnungsdatei öffnen, Modell einfügen, zuerst die Vorderansicht ablegen. Die anderen Ansichten ziehst du daraus nach rechts und nach unten.",
          "Verdeckte Kanten kannst du bei jeder Ansicht ein- und ausschalten.",
        ],
      },
      { art: "punkte", titel: "Zähl deine Punkte", min: 1,
        info: "Vergleiche mit der Vorlage und den Lösungen aus b).",
        liste: [
          ["Grundkörper: Platte und Wand haben die richtigen Maße", 4],
          ["Die Nut stimmt", 3],
          ["Die Bohrung sitzt richtig", 3],
          ["Beide Fasen sind da", 2],
          ["Volumen und Masse stimmen", 2],
          ["Drei Ansichten stehen an der richtigen Stelle", 2],
          ["Die Bemaßung ist vollständig, kein Maß ist doppelt", 3],
          ["Das Schriftfeld ist ausgefüllt", 1],
        ],
      },
      { art: "blatt", titel: "Mit der Zeichenplatte", zusatz: "Für Schnelle", name: "Zeichne auf Papier",
        loesung: "<img class=\"fragebild\" src=\"bilder/pruefung/it-4k.svg\" alt=\"Schnitt durch die Mitte: Die Grundplatte ist vorne nur 12 hoch, weil die Nut durchgeschnitten wird. Die Wand ist schraffiert, dazwischen liegt die Bohrung ohne Schraffur.\">",
        text: [
          "Zeichne den Haltewinkel als <b>Schnitt</b>: Stell dir vor, du sägst ihn genau in der Mitte von vorne nach hinten durch und schaust von links auf die Schnittfläche.",
          "Schraffiere, was du durchgesägt hast. Maßstab 1:1.",
        ],
        hilfe: [
          "Genau in der Mitte liegen die Nut und die Bohrung.",
          "Schraffiert wird im Winkel von 45 Grad, aber nur dort, wo Material ist.",
        ],
      },
    ],
  },

  // ---------- 5: Datennetze ----------
  {
    titel: "Datennetze", bild: "bilder/pruefung/k-it-5.svg", info: "Modul 2.5.1",
    material: "Einen Computer mit Filius. Das Programm ist kostenlos. Alles bis zum letzten Auftrag geht auch am Tablet.",
    start: "IP-Adressen verstehen, Fehler im Netz finden und selbst ein Netz aufbauen: zuerst hier im Browser, dann in Filius wie in der Prüfung.",
    schritte: [
      { art: "lies", titel: "Das hilft dir", min: 3, neben: true,
        bild: "bilder/pruefung/it-5a.svg",
        alt: "IP-Adresse 192.168.10.25 mit der Subnetzmaske 255.255.255.0: Die ersten drei Zahlen stehen für das Netz, die letzte für das Gerät.",
        text: [
          "Die <b>Subnetzmaske</b> sagt, welcher Teil der IP-Adresse zum Netz gehört. Wo 255 steht, müssen alle Geräte im selben Netz die gleiche Zahl haben.",
          "In ein <b>anderes Netz</b> kommt ein Gerät nur über einen Router. Seine Adresse trägst du als <b>Gateway</b> ein.",
          "Der <b>DNS-Server</b> übersetzt Namen wie www.schule.example in IP-Adressen.",
          "Der <b>DHCP-Server</b> verteilt IP-Adressen automatisch.",
        ],
      },
      { art: "paare", titel: "Wer macht was?", min: 4,
        paare: [
          ["Switch", "verbindet Geräte im selben Netz"],
          ["Router", "verbindet verschiedene Netze"],
          ["Access Point", "bringt Geräte per Funk ins Netz"],
          ["DHCP-Server", "gibt neuen Geräten eine IP-Adresse"],
          ["DNS-Server", "übersetzt Namen in IP-Adressen"],
          ["Firewall", "lässt nur erlaubte Daten durch"],
        ],
        hilfe: [
          "WLAN zu Hause: Welches Gerät funkt?",
          "In DNS steckt „Name“.",
        ],
      },
      { art: "aufgaben", titel: "Adressen und Netze", min: 7,
        info: "Schau zuerst auf die Subnetzmaske. Dann weißt du, welche Zahlen gleich sein müssen.",
        aufgaben: [
          ["Welche IP-Adresse ist gültig?", ["*172.16.4.200", "192.168.1.256", "10.0.5", "192.168.1.1.7"], "Eine IP-Adresse (Version 4) hat genau vier Zahlen, jede liegt zwischen 0 und 255.", ["Zähle die Zahlen. Wie groß darf jede höchstens sein?"]],
          ["<img class=\"fragebild\" src=\"bilder/pruefung/it-5a.svg\" alt=\"IP-Adresse 192.168.10.25 mit der Subnetzmaske 255.255.255.0: Die ersten drei Zahlen stehen für das Netz, die letzte für das Gerät.\">Welche Adresse liegt im selben Netz wie dieser PC?", ["*192.168.10.200", "192.168.11.25", "192.169.10.26", "10.168.10.25"], "Bei der Maske 255.255.255.0 müssen die ersten drei Zahlen gleich sein: 192.168.10", ["Vergleiche die ersten drei Zahlen."]],
          ["<img class=\"fragebild\" src=\"bilder/pruefung/it-5a.svg\" alt=\"IP-Adresse 192.168.10.25 mit der Subnetzmaske 255.255.255.0: Die ersten drei Zahlen stehen für das Netz, die letzte für das Gerät.\">Wie viele Geräte können in diesem Netz höchstens eine Adresse bekommen?", "254", "Für das Gerät bleiben 256 Zahlen von 0 bis 255. Die 0 steht für das Netz selbst, die 255 ist die Broadcast-Adresse. 256 − 2 = 254", ["Die letzte Zahl geht von 0 bis 255. Zwei davon darf kein Gerät haben."]],
          ["<img class=\"fragebild\" src=\"bilder/pruefung/it-5a.svg\" alt=\"IP-Adresse 192.168.10.25 mit der Subnetzmaske 255.255.255.0: Die ersten drei Zahlen stehen für das Netz, die letzte für das Gerät.\">Wie lautet die Broadcast-Adresse? An sie schickt man Daten, die alle im Netz bekommen sollen.", "192.168.10.255", "Die Broadcast-Adresse ist immer die letzte im Netz: 192.168.10.255", ["Welche Adresse ist die letzte im Netz?"]],
          ["Ein PC hat die Adresse 192.168.10.25, ein Server 192.168.20.5, beide mit der Maske 255.255.255.0. Was brauchen sie, um sich zu erreichen?", ["*einen Router", "nur einen Switch", "einen DNS-Server", "ein längeres Kabel"], "Die dritte Zahl ist verschieden, also sind es zwei Netze. Netze verbindet man mit einem Router.", ["Sind die beiden im selben Netz?"]],
          ["Der Router hat im Büronetz die Adresse 192.168.10.1 und im Servernetz 192.168.20.1. Was trägst du bei einem PC im Büro als Gateway ein?", "192.168.10.1", "Das Gateway muss im eigenen Netz liegen. Im Büro ist das die 192.168.10.1.", ["Das Gateway ist die Adresse des Routers, die im eigenen Netz liegt."]],
          ["Was ist eine MAC-Adresse?", ["*die feste Nummer einer Netzwerkkarte", "die Adresse einer Webseite", "eine Adresse, die der Router jeden Tag neu vergibt", "das Passwort für das WLAN"], "Jede Netzwerkkarte bekommt vom Hersteller eine eigene MAC-Adresse, zum Beispiel 3C:52:82:4A:0F:B1.", ["Die IP-Adresse kann sich ändern. Die MAC-Adresse gehört zur Netzwerkkarte."]],
        ],
      },
      { art: "netz", titel: "Der Laptop ist nicht zu erreichen", min: 3,
        info: "PC 1 erreicht PC 2 und den Drucker, aber nicht den Laptop. Klick die Geräte an, vergleiche ihre Einstellungen und verbessere den Fehler. Mit „Senden“ probierst du die Verbindung aus.",
        loesung: {"p3": {"ip": "192.168.1.13"}},
        ziele: [["p1", "p3"], ["p1", "p2"], ["p1", "p4"], ["p3", "p4"]],
        fest: ["p1", "p2", "p4"],
        netz: { geraete: [
          {"id": "p1", "art": "pc", "name": "PC 1", "x": 70, "y": 50, "ip": "192.168.1.11", "maske": "255.255.255.0", "gw": "", "bx": 70, "by": 50},
          {"id": "p2", "art": "pc", "name": "PC 2", "x": 70, "y": 270, "ip": "192.168.1.12", "maske": "255.255.255.0", "gw": "", "bx": 70, "by": 190},
          {"id": "p3", "art": "laptop", "name": "Laptop", "x": 290, "y": 50, "ip": "192.168.2.13", "maske": "255.255.255.0", "gw": "", "bx": 400, "by": 50},
          {"id": "p4", "art": "drucker", "name": "Drucker", "x": 290, "y": 270, "ip": "192.168.1.14", "maske": "255.255.255.0", "gw": "", "bx": 400, "by": 190},
          {"id": "s", "art": "switch", "name": "Switch", "x": 180, "y": 172, "bx": 235, "by": 120},
        ], kabel: [["p1", "s"], ["p2", "s"], ["p3", "s"], ["p4", "s"]] },
        hilfe: [
          "Bei der Maske 255.255.255.0 müssen die ersten drei Zahlen bei allen gleich sein.",
          "Schau dir die dritte Zahl beim Laptop an.",
        ],
      },
      { art: "netz", titel: "Der Schulserver antwortet nicht", min: 4,
        info: "Beide PCs sollen den Schulserver im anderen Netz erreichen. Zwei Geräte sind falsch eingestellt. Der Router stimmt.",
        loesung: {"p2": {"gw": "192.168.1.1"}, "w": {"gw": "10.0.0.1"}},
        ziele: [["p1", "w"], ["p2", "w"]],
        fest: ["r"],
        netz: { geraete: [
          {"id": "p1", "art": "pc", "name": "PC 1", "x": 70, "y": 50, "ip": "192.168.1.11", "maske": "255.255.255.0", "gw": "192.168.1.1", "bx": 70, "by": 50},
          {"id": "p2", "art": "pc", "name": "PC 2", "x": 290, "y": 50, "ip": "192.168.1.12", "maske": "255.255.255.0", "gw": "", "bx": 400, "by": 50},
          {"id": "w", "art": "server", "name": "Schulserver", "x": 180, "y": 408, "ip": "10.0.0.80", "maske": "255.255.255.0", "gw": "10.0.1.1", "bx": 430, "by": 186},
          {"id": "s", "art": "switch", "name": "Switch", "x": 180, "y": 150, "bx": 235, "by": 50},
          {"id": "r", "art": "router", "name": "Router", "x": 180, "y": 268, "karten": [{"ip": "192.168.1.1", "maske": "255.255.255.0"}, {"ip": "10.0.0.1", "maske": "255.255.255.0"}], "bx": 235, "by": 176},
        ], kabel: [["p1", "s"], ["p2", "s"], ["s", "r", 0], ["r", "w", 1]] },
        hilfe: [
          "In ein anderes Netz kommt man nur über das Gateway. Hat jeder eines?",
          "Auch der Server braucht das richtige Gateway, sonst kommt seine Antwort nicht zurück.",
          "Das Gateway ist immer die Adresse des Routers im eigenen Netz.",
        ],
      },
      { art: "netz", titel: "Die Webseite lädt nicht", min: 4, dns: true,
        info: "PC 1 und der Laptop sollen www.schule.example öffnen. Finde die zwei Fehler.",
        loesung: {"p1": {"dns": "10.0.0.53"}, "p2": {"ip": "172.16.0.22"}},
        ziele: [["p1", "www.schule.example"], ["p2", "www.schule.example"]],
        fest: ["r", "w", "d"],
        netz: { geraete: [
          {"id": "p1", "art": "pc", "name": "PC 1", "x": 70, "y": 50, "ip": "172.16.0.21", "maske": "255.255.255.0", "gw": "172.16.0.1", "dns": "", "bx": 70, "by": 46},
          {"id": "p2", "art": "laptop", "name": "Laptop", "x": 290, "y": 50, "ip": "172.16.0.21", "maske": "255.255.255.0", "gw": "172.16.0.1", "dns": "10.0.0.53", "bx": 400, "by": 46},
          {"id": "w", "art": "server", "name": "Webserver", "x": 70, "y": 430, "ip": "10.0.0.80", "maske": "255.255.255.0", "gw": "10.0.0.1", "dns": "", "bx": 70, "by": 232},
          {"id": "d", "art": "server", "name": "DNS-Server", "x": 290, "y": 430, "ip": "10.0.0.53", "maske": "255.255.255.0", "gw": "10.0.0.1", "dns": "", "namen": {"www.schule.example": "10.0.0.80"}, "bx": 400, "by": 232},
          {"id": "s", "art": "switch", "name": "Switch 1", "x": 180, "y": 130, "bx": 235, "by": 46},
          {"id": "r", "art": "router", "name": "Router", "x": 180, "y": 236, "karten": [{"ip": "172.16.0.1", "maske": "255.255.255.0"}, {"ip": "10.0.0.1", "maske": "255.255.255.0"}], "bx": 235, "by": 140},
          {"id": "t", "art": "switch", "name": "Switch 2", "x": 180, "y": 350, "bx": 235, "by": 244},
        ], kabel: [["p1", "s"], ["p2", "s"], ["s", "r", 0], ["r", "t", 1], ["t", "w"], ["t", "d"]] },
        hilfe: [
          "Wer übersetzt den Namen www.schule.example? Kennt PC 1 diesen Server?",
          "Vergleiche die IP-Adressen von PC 1 und Laptop.",
        ],
      },
      { art: "paare", titel: "In der richtigen Reihenfolge", min: 3,
        info: "Du tippst www.schule.example in den Browser. Was passiert nacheinander?",
        paare: [
          ["Der DNS-Server schickt die IP-Adresse zurück.", "2."],
          ["Der Browser zeigt die Seite an.", "5."],
          ["Der PC fragt den DNS-Server nach dem Namen.", "1."],
          ["Der Webserver schickt die Seite.", "4."],
          ["Der Browser fordert die Seite beim Webserver an.", "3."],
        ],
        hilfe: [
          "Bevor der Browser den Webserver ansprechen kann, braucht er dessen IP-Adresse.",
        ],
      },
      { art: "ordnen", titel: "Welche Schicht?", min: 3,
        info: "Jede Schicht hat ihre eigene Aufgabe. Ordne die Protokolle und Techniken zu.",
        dinge: [
          ["HTTP (Webseiten)", 0],
          ["TCP", 1],
          ["IP", 2],
          ["WLAN", 3],
          ["SMTP (E-Mails verschicken)", 0],
          ["UDP", 1],
          ["Ethernet (Kabel)", 3],
          ["DNS", 0],
        ],
        hilfe: [
          "Protokolle, die Programme wie Browser oder E-Mail benutzen, gehören zur Anwendungsschicht.",
          "TCP und UDP teilen Daten in Pakete auf und transportieren sie.",
        ],
        gruppen: ["Anwendung", "Transport", "Internet", "Netzzugang"],
      },
      { art: "auftrag", titel: "Wie in der Prüfung: a) Netz aufbauen (10 Punkte)", min: 6, name: "Arbeite in Filius",
        text: [
          "<img class=\"auftrag-bild\" src=\"bilder/pruefung/it-5b.svg\" alt=\"Netzplan: PC Anna 192.168.5.10 und PC Ben 192.168.5.11 hängen an Switch 1. Der Vermittlungsrechner verbindet Switch 1 (192.168.5.1) mit Switch 2 (10.10.0.1). An Switch 2 hängen der Webserver 10.10.0.80 und der DNS-Server 10.10.0.53.\">",
        ],
        liste: [
          "Bau das Netz genau wie im Bild auf und benenne alle Geräte. Der Router heißt in Filius <b>Vermittlungsrechner</b>.",
          "Stell überall IP-Adresse, Subnetzmaske 255.255.255.0 und Gateway ein.",
          "Prüfe die Verbindung: Starte den Aktionsmodus, installiere bei Anna die <b>Befehlszeile</b> und tippe <b>ping 10.10.0.80</b>",
        ],
        hilfe: [
          "Mit dem Hammer oben baust du auf, mit dem grünen Pfeil startest du den Aktionsmodus.",
          "Doppelklick auf ein Gerät öffnet seine Einstellungen. Die Subnetzmaske heißt dort Netzmaske. Beim Vermittlungsrechner hat jedes Netz eine eigene Karteikarte.",
          "Der ping klappt nicht? Prüfe das Gateway: im Büro 192.168.5.1, bei den Servern 10.10.0.1.",
        ],
      },
      { art: "auftrag", titel: "b) Webserver (5 Punkte)", min: 3, name: "Arbeite in Filius",
        text: [
          "<img class=\"auftrag-bild\" src=\"bilder/pruefung/it-5b.svg\" alt=\"Netzplan: PC Anna 192.168.5.10 und PC Ben 192.168.5.11 hängen an Switch 1. Der Vermittlungsrechner verbindet Switch 1 (192.168.5.1) mit Switch 2 (10.10.0.1). An Switch 2 hängen der Webserver 10.10.0.80 und der DNS-Server 10.10.0.53.\">",
        ],
        liste: [
          "Installiere auf dem Webserver die Software <b>Webserver</b> und starte sie.",
          "Installiere bei Ben den <b>Webbrowser</b>.",
          "Öffne bei Ben die Adresse <b>http://10.10.0.80</b>",
        ],
        hilfe: [
          "Im Aktionsmodus klickst du auf ein Gerät und wählst „Software-Installation“.",
          "Der Server antwortet erst, wenn du auf „Starten“ geklickt hast.",
        ],
      },
      { art: "auftrag", titel: "c) DNS-Server (5 Punkte)", min: 3, name: "Arbeite in Filius",
        text: [
          "<img class=\"auftrag-bild\" src=\"bilder/pruefung/it-5b.svg\" alt=\"Netzplan: PC Anna 192.168.5.10 und PC Ben 192.168.5.11 hängen an Switch 1. Der Vermittlungsrechner verbindet Switch 1 (192.168.5.1) mit Switch 2 (10.10.0.1). An Switch 2 hängen der Webserver 10.10.0.80 und der DNS-Server 10.10.0.53.\">",
        ],
        liste: [
          "Installiere auf dem DNS-Server die Software <b>DNS-Server</b>, trag dort <b>www.buero.example</b> mit der Adresse 10.10.0.80 ein und starte sie.",
          "Trag die Adresse des DNS-Servers bei Anna und Ben ein.",
          "Öffne bei Ben die Seite <b>http://www.buero.example</b>",
        ],
        hilfe: [
          "Einstellungen wie den DNS-Server änderst du mit dem Hammer, also nicht im Aktionsmodus.",
          "Bei Anna und Ben gehört 10.10.0.53 in das Feld „Domain Name Server“.",
        ],
      },
      { art: "punkte", titel: "Zähl deine Punkte", min: 1,
        info: "Hake nur ab, was wirklich klappt.",
        liste: [
          ["Alle Geräte sind da, richtig verkabelt und benannt", 4],
          ["IP-Adressen und Subnetzmasken stimmen überall", 4],
          ["Das Gateway ist bei Anna, Ben und beiden Servern eingetragen", 2],
          ["ping von Anna zum Webserver klappt", 2],
          ["Der Webserver läuft und Ben sieht die Seite unter http://10.10.0.80", 3],
          ["Der DNS-Server läuft und kennt www.buero.example", 3],
          ["Die Seite öffnet sich auch mit dem Namen", 2],
        ],
      },
      { art: "aufgaben", titel: "Kleinere Netze", zusatz: "Für Schnelle",
        info: "Eine Subnetzmaske muss nicht überall 255 oder 0 haben. Schreib die letzte Zahl als Binärzahl: Jede 1 gehört zum Netz, jede 0 zum Gerät.",
        aufgaben: [
          ["Schreib 192 als Binärzahl mit acht Stellen.", "11000000", "192 = 128 + 64, also 1100 0000", ["128 + 64 = 192"]],
          ["Die Maske ist 255.255.255.192. Wie viele Nullen bleiben für das Gerät?", "6", "1100 0000 hat sechs Nullen.", ["Zähle die Nullen in 1100 0000."]],
          ["Wie viele Geräte passen dann höchstens in jedes dieser Netze?", "62", "2⁶ = 64 Adressen, zwei davon darf kein Gerät haben: 64 − 2 = 62", ["2 · 2 · 2 · 2 · 2 · 2 = 64. Zieh Netz- und Broadcast-Adresse ab."]],
          ["Liegen 192.168.1.50 und 192.168.1.70 mit der Maske 255.255.255.192 im selben Netz?", ["ja", "*nein"], "Das erste Netz geht von 0 bis 63, das zweite von 64 bis 127. 50 und 70 liegen in verschiedenen Netzen.", ["Jedes Netz hat 64 Adressen: 0 bis 63, 64 bis 127 …"]],
        ],
      },
    ],
  },

  // ---------- 6: Programmieren ----------
  {
    titel: "Programmieren", bild: "bilder/pruefung/k-it-6.svg", info: "Modul 2.6.1",
    material: "Einen Computer oder ein Tablet mit Tastatur. Wenn du willst, kannst du die Programme auch in IDLE schreiben.",
    start: "Struktogramme lesen, Fehler finden und Programme schreiben: Alles läuft direkt hier im Browser. In der Prüfung arbeitest du genauso, nur in IDLE.",
    schritte: [
      { art: "lies", titel: "Struktogramm und Python", min: 3, neben: true,
        bild: "bilder/pruefung/it-6a.svg",
        alt: "Struktogramm: Eingabe alter. Entscheidung alter kleiner 18: ja preis = 3, nein preis = 5. Ausgabe preis.",
        text: [
          "<pre class=\"code\">alter = int(input(<i class=\"py-s\">\"Alter: \"</i>))\n<i class=\"py-k\">if</i> alter &lt; 18:\n    preis = 3\n<i class=\"py-k\">else</i>:\n    preis = 5\nprint(preis)</pre>",
          "Bild und Programm bedeuten genau dasselbe.",
          "<b>input</b> liefert immer Text. Zum Rechnen brauchst du <b>int(…)</b> oder für Kommazahlen <b>float(…)</b>.",
          "Nach <b>if</b>, <b>else</b>, <b>while</b>, <b>for</b> und <b>def</b> steht ein Doppelpunkt. Die Zeilen darunter rückst du ein.",
        ],
      },
      { art: "aufgaben", titel: "Was gibt das Programm aus?", min: 8,
        info: "Spiel selbst Computer: Geh Zeile für Zeile durch und schreib dir auf, welcher Wert gerade in jeder Variablen steckt.",
        aufgaben: [
          ["<pre class=\"code\">x = 17\ny = 5\nprint(x // y)\nprint(x % y)</pre>Welche zwei Zahlen erscheinen?", ["*3 und 2", "3,4 und 2", "2 und 3", "3 und 0,4"], "17 : 5 = 3 Rest 2. Mit // bekommst du das ganzzahlige Ergebnis, mit % den Rest.", ["// teilt ohne Komma, % liefert den Rest."]],
          ["<pre class=\"code\"><i class=\"py-k\">for</i> i <i class=\"py-k\">in</i> range(2, 9, 3):\n    print(i)</pre>Welche Zahlen erscheinen?", ["*2, 5, 8", "2, 5, 8, 11", "2, 3, 4, 5, 6, 7, 8", "3, 6, 9"], "range(2, 9, 3) startet bei 2, geht in 3er-Schritten und hört vor 9 auf.", ["range(Start, Ende, Schritt): Das Ende gehört nicht mehr dazu."]],
          ["<pre class=\"code\">n = 20\n<i class=\"py-k\">while</i> n &gt; 5:\n    n = n - 4\nprint(n)</pre>Welche Zahl erscheint?", "4", "20, 16, 12, 8, 4: Bei 8 läuft die Schleife noch einmal, bei 4 ist n > 5 falsch. Ausgegeben wird 4.", ["Schreib alle Werte von n untereinander. Wann ist n > 5 zum ersten Mal falsch?"]],
          ["<pre class=\"code\">punkte = 50\n<i class=\"py-k\">if</i> punkte &gt; 50:\n    print(<i class=\"py-s\">\"super\"</i>)\n<i class=\"py-k\">elif</i> punkte &gt;= 40:\n    print(<i class=\"py-s\">\"gut\"</i>)\n<i class=\"py-k\">else</i>:\n    print(<i class=\"py-s\">\"weiter üben\"</i>)</pre>Was erscheint?", ["super", "*gut", "weiter üben", "super und gut"], "50 > 50 ist falsch, 50 >= 40 ist richtig. Es wird immer nur ein Zweig ausgeführt.", ["Ist 50 größer als 50?"]],
          ["<pre class=\"code\">a = input(<i class=\"py-s\">\"Zahl: \"</i>)\nprint(a + a)</pre>Du tippst 4 ein. Was erscheint?", ["*44", "8", "16", "eine Fehlermeldung"], "input liefert Text. Bei Text hängt + die beiden Teile aneinander: \"4\" + \"4\" ist \"44\".", ["Steckt in a eine Zahl oder ein Text?"]],
          ["<pre class=\"code\"><i class=\"py-k\">def</i> rabatt(betrag):\n    <i class=\"py-k\">if</i> betrag &gt;= 100:\n        <i class=\"py-k\">return</i> betrag * 0.9\n    <i class=\"py-k\">return</i> betrag\n\nprint(rabatt(200) + rabatt(50))</pre>Welche Zahl erscheint?", "230", "rabatt(200) gibt 180 zurück, rabatt(50) gibt 50 zurück. Zusammen sind das 230 (Python schreibt 230.0).", ["Rechne zuerst rabatt(200) aus, dann rabatt(50)."]],
          ["<pre class=\"code\">werte = [4, 9, 2, 7]\nprint(werte[1] + werte[3])</pre>Welche Zahl erscheint?", "16", "Python zählt ab 0: werte[1] ist 9 und werte[3] ist 7, zusammen 16.", ["Das erste Element hat die Nummer 0."]],
        ],
      },
      { art: "aufgaben", titel: "Struktogramme lesen", min: 6,
        info: "Ein Struktogramm liest du von oben nach unten. Der blaue Rahmen mit dem Rand links ist eine Schleife.",
        aufgaben: [
          ["<img class=\"fragebild\" src=\"bilder/pruefung/it-6b.svg\" alt=\"Struktogramm: Eingabe menge. Entscheidung menge größer oder gleich 10: ja preis = menge mal 0,8, nein preis = menge mal 1,0. Ausgabe preis.\">Welcher Preis wird bei der Eingabe 10 ausgegeben?", "8", "10 ≥ 10 ist wahr, also gilt der linke Zweig: 10 · 0,8 = 8", ["Gehört die 10 zu „ja“ oder zu „nein“?"]],
          ["<img class=\"fragebild\" src=\"bilder/pruefung/it-6c.svg\" alt=\"Struktogramm: summe = 0, i = 1. Solange i kleiner oder gleich 4: summe = summe + i mal i, i = i + 1. Danach Ausgabe summe.\">Wie oft wird die Schleife durchlaufen?", "4", "i ist nacheinander 1, 2, 3 und 4. Bei i = 5 ist Schluss. Das sind 4 Durchläufe.", ["Mit welchem Wert startet i? Bei welchem Wert ist i ≤ 4 falsch?"]],
          ["<img class=\"fragebild\" src=\"bilder/pruefung/it-6c.svg\" alt=\"Struktogramm: summe = 0, i = 1. Solange i kleiner oder gleich 4: summe = summe + i mal i, i = i + 1. Danach Ausgabe summe.\">Welche Zahl wird ausgegeben?", "30", "1 + 4 + 9 + 16 = 30", ["In jedem Durchlauf kommt i · i dazu: zuerst 1, dann 4 …"]],
          ["<img class=\"fragebild\" src=\"bilder/pruefung/it-6d.svg\" alt=\"Struktogramm: geheim = 7, Eingabe zahl. Solange zahl ungleich geheim: Entscheidung zahl kleiner geheim, ja Ausgabe zu klein, nein Ausgabe zu groß, danach Eingabe zahl. Nach der Schleife Ausgabe Richtig.\">Jemand tippt nacheinander 3, 9 und 7 ein. Was erscheint?", ["*zu klein, zu groß, Richtig!", "zu groß, zu klein, Richtig!", "zu klein, zu klein, Richtig!", "nur Richtig!"], "3 < 7: zu klein. 9 ist nicht kleiner als 7: zu groß. Bei 7 endet die Schleife: Richtig!", ["Vergleiche jede Zahl mit 7."]],
          ["<img class=\"fragebild\" src=\"bilder/pruefung/it-6d.svg\" alt=\"Struktogramm: geheim = 7, Eingabe zahl. Solange zahl ungleich geheim: Entscheidung zahl kleiner geheim, ja Ausgabe zu klein, nein Ausgabe zu groß, danach Eingabe zahl. Nach der Schleife Ausgabe Richtig.\">Mit welcher Zeile beginnt die Schleife in Python?", ["*while zahl != geheim:", "for zahl in geheim:", "if zahl != geheim:", "while zahl == geheim:"], "„solange“ heißt while, „ungleich“ schreibt man !=. Am Ende steht ein Doppelpunkt.", ["„solange“ heißt auf Englisch while."]],
        ],
      },
      { art: "python", titel: "Drei Fehler im Programm", min: 3,
        info: "Das Programm soll den Durchschnitt mehrerer Noten berechnen. Führ es aus, lies die Meldung und verbessere es. Es sind drei Fehler.",
        start: `anzahl = input("Wie viele Noten? ")
summe = 0
for i in range(anzahl)
    note = float(input("Note: "))
    summe = note
print("Durchschnitt:", summe / anzahl)
`,
        loesung: `anzahl = int(input("Wie viele Noten? "))
summe = 0
for i in range(anzahl):
    note = float(input("Note: "))
    summe = summe + note
print("Durchschnitt:", summe / anzahl)
`,
        hilfe: [
          "Die Fehlermeldung nennt dir die Zeile. Was muss am Ende einer Zeile mit for stehen?",
          "input liefert Text. range braucht aber eine ganze Zahl.",
          "Zählt die Summe wirklich alle Noten zusammen oder merkt sie sich nur die letzte?",
        ],
        tests: [
          {"ein": ["3", "2", "3", "4"], "aus": ["3"]},
          {"ein": ["2", "1", "2"], "aus": ["1.5"]},
        ],
      },
      { art: "python", titel: "Es läuft, ist aber falsch", min: 3,
        info: "Bis 5 Jahre: Kleinkind. Von 6 bis 17: Kind. Ab 18: erwachsen. Python meldet keinen Fehler, trotzdem stimmt etwas nicht. Probier 5, 6, 17 und 18 aus.",
        start: `alter = int(input("Alter: "))
if alter > 18:
    print("erwachsen")
elif alter > 6:
    print("Kind")
else:
    print("Kleinkind")
`,
        loesung: `alter = int(input("Alter: "))
if alter >= 18:
    print("erwachsen")
elif alter >= 6:
    print("Kind")
else:
    print("Kleinkind")
`,
        hilfe: [
          "Was gibt das Programm bei genau 18 aus? Und bei genau 6?",
          "Der Unterschied zwischen > und >= ist hier entscheidend.",
        ],
        tests: [
          {"ein": ["18"], "aus": ["erwachsen"]},
          {"ein": ["17"], "aus": ["Kind"], "nicht": ["Kleinkind"]},
          {"ein": ["6"], "aus": ["Kind"], "nicht": ["Kleinkind"]},
          {"ein": ["5"], "aus": ["Kleinkind"]},
          {"ein": ["40"], "aus": ["erwachsen"]},
        ],
      },
      { art: "python", titel: "Vom Struktogramm zum Programm", min: 4,
        info: "Parkhaus: Aus der Parkzeit in Stunden soll der Preis werden. Schreib das Programm zum Struktogramm.",
        bild: "bilder/pruefung/it-6e.svg",
        alt: "Struktogramm: Eingabe zeit. Wenn zeit kleiner oder gleich 1: preis = 2, sonst preis = 2 + (zeit minus 1) mal 1,5. Ausgabe preis.",
        start: `zeit = int(input("Stunden: "))
`,
        loesung: `zeit = int(input("Stunden: "))
if zeit <= 1:
    preis = 2
else:
    preis = 2 + (zeit - 1) * 1.5
print(preis)
`,
        hilfe: [
          "Aus „≤“ wird in Python <=",
          "Kommazahlen schreibt man in Python mit Punkt: 1.5",
          "So beginnt es: if zeit <= 1:",
        ],
        tests: [
          {"ein": ["1"], "aus": ["2"]},
          {"ein": ["3"], "aus": ["5"]},
          {"ein": ["6"], "aus": ["9.5"]},
        ],
      },
      { art: "python", titel: "Mit einer Schleife", min: 4,
        info: "Sparplan: Wie viele Monate dauert es, bis das Ziel erreicht ist? Schreib das Programm zum Struktogramm.",
        bild: "bilder/pruefung/it-6f.svg",
        alt: "Struktogramm: Eingabe ziel, Eingabe rate, betrag = 0, monate = 0. Solange betrag kleiner ziel: betrag = betrag + rate, monate = monate + 1. Ausgabe monate.",
        start: "",
        loesung: `ziel = int(input("Ziel: "))
rate = int(input("Rate: "))
betrag = 0
monate = 0
while betrag < ziel:
    betrag = betrag + rate
    monate = monate + 1
print(monate)
`,
        hilfe: [
          "Es gibt zwei Eingaben. Frag zuerst nach dem Ziel, dann nach der Rate.",
          "„solange betrag < ziel“ heißt: while betrag < ziel:",
          "Die beiden Zeilen in der Schleife sind eingerückt, print steht wieder ganz links.",
        ],
        tests: [
          {"ein": ["100", "30"], "aus": ["4"]},
          {"ein": ["60", "20"], "aus": ["3"]},
          {"ein": ["5", "10"], "aus": ["1"]},
        ],
      },
      { art: "python", titel: "Wie in der Prüfung: a) Die Funktion (6 Punkte)", min: 4,
        info: "Hallenbad: Kinder unter 6 Jahren zahlen nichts, von 6 bis 17 kostet der Eintritt 2,50 €, ab 18 Jahren 4 €. Schreib die Funktion preis(alter), die den Preis zurückgibt.",
        start: `def preis(alter):
    `,
        loesung: `def preis(alter):
    if alter < 6:
        return 0
    elif alter < 18:
        return 2.5
    else:
        return 4
`,
        hilfe: [
          "Eine Funktion gibt ihr Ergebnis mit return zurück, nicht mit print.",
          "Beginne so: if alter < 6: und darunter eingerückt return 0",
          "Drei Fälle: if, elif, else",
        ],
        tests: [
          {"fn": "preis", "mit": [5], "gibt": 0},
          {"fn": "preis", "mit": [6], "gibt": 2.5},
          {"fn": "preis", "mit": [17], "gibt": 2.5},
          {"fn": "preis", "mit": [18], "gibt": 4},
          {"fn": "preis", "mit": [70], "gibt": 4},
        ],
      },
      { art: "python", titel: "b) Eine ganze Gruppe (8 Punkte)", min: 5,
        info: "Das Programm fragt zuerst, wie viele Personen kommen, danach nach dem Alter jeder Person. Am Ende gibt es den Gesamtpreis aus. Benutze deine Funktion.",
        start: `def preis(alter):
    if alter < 6:
        return 0
    elif alter < 18:
        return 2.5
    else:
        return 4

`,
        loesung: `def preis(alter):
    if alter < 6:
        return 0
    elif alter < 18:
        return 2.5
    else:
        return 4

anzahl = int(input("Wie viele Personen? "))
summe = 0
for i in range(anzahl):
    alter = int(input("Alter: "))
    summe = summe + preis(alter)
print("Gesamtpreis:", summe, "Euro")
`,
        hilfe: [
          "Du brauchst eine Zählschleife: for i in range(anzahl):",
          "Vor der Schleife: summe = 0. In der Schleife: summe = summe + preis(alter)",
          "Die Ausgabe kommt nach der Schleife, also nicht eingerückt.",
        ],
        tests: [
          {"ein": ["3", "5", "12", "40"], "aus": ["6.5"]},
          {"ein": ["2", "30", "31"], "aus": ["8"]},
          {"ein": ["1", "4"], "aus": ["0"]},
        ],
      },
      { art: "python", titel: "c) Falsche Eingaben und Rabatt (6 Punkte)", min: 4,
        info: "Ist ein Alter kleiner als 0, fragt das Programm noch einmal nach. Kostet alles zusammen 10 € oder mehr, gibt es 10 % Rabatt.",
        start: `def preis(alter):
    if alter < 6:
        return 0
    elif alter < 18:
        return 2.5
    else:
        return 4

anzahl = int(input("Wie viele Personen? "))
summe = 0
for i in range(anzahl):
    alter = int(input("Alter: "))
    summe = summe + preis(alter)
print("Gesamtpreis:", summe, "Euro")
`,
        loesung: `def preis(alter):
    if alter < 6:
        return 0
    elif alter < 18:
        return 2.5
    else:
        return 4

anzahl = int(input("Wie viele Personen? "))
summe = 0
for i in range(anzahl):
    alter = int(input("Alter: "))
    while alter < 0:
        alter = int(input("Das geht nicht. Alter: "))
    summe = summe + preis(alter)
if summe >= 10:
    summe = summe * 0.9
print("Gesamtpreis:", summe, "Euro")
`,
        hilfe: [
          "Nachfragen, bis es passt: while alter < 0:",
          "Bei 10 % Rabatt bleiben 90 %: summe * 0.9",
          "Der Rabatt kommt nach der Schleife, aber vor der Ausgabe.",
        ],
        tests: [
          {"ein": ["3", "20", "30", "40"], "aus": ["10.8"]},
          {"ein": ["2", "-3", "12", "40"], "aus": ["6.5"]},
          {"ein": ["4", "6", "7", "8", "9"], "aus": ["9"]},
          {"ein": ["4", "18", "19", "20", "-1", "-5", "21"], "aus": ["14.4"]},
        ],
      },
      { art: "python", titel: "Die größte Zahl suchen", zusatz: "Für Schnelle",
        info: "Schreib eine Funktion groesste(liste), die die größte Zahl einer Liste zurückgibt. Aber ohne max: Geh die Liste mit einer Schleife durch.",
        start: `def groesste(liste):
    `,
        loesung: `def groesste(liste):
    bisher = liste[0]
    for zahl in liste:
        if zahl > bisher:
            bisher = zahl
    return bisher
`,
        braucht: [["^(?![\\s\\S]*\\b(max|sorted)\\b)", "Schaff es aber ohne max und ohne Sortieren."]],
        hilfe: [
          "Merk dir zuerst die erste Zahl: bisher = liste[0]",
          "Vergleiche jede Zahl der Liste mit bisher. Ist sie größer, merk dir die neue.",
        ],
        tests: [
          {"fn": "groesste", "mit": [[3, 9, 2]], "gibt": 9},
          {"fn": "groesste", "mit": [[-5, -2, -8]], "gibt": -2},
          {"fn": "groesste", "mit": [[4]], "gibt": 4},
        ],
      },
      { art: "python", titel: "Sortieren wie ein Computer", zusatz: "Für Schnelle",
        info: "Bubblesort: Geh die Liste immer wieder durch und tausche zwei Nachbarn, wenn sie falsch herum stehen. Die Funktion sortiert(liste) gibt die sortierte Liste zurück.",
        start: `def sortiert(liste):
    for runde in range(len(liste)):
        for i in range(len(liste) - 1):
            # Vergleiche liste[i] mit liste[i + 1]
            pass
    return liste
`,
        loesung: `def sortiert(liste):
    for runde in range(len(liste)):
        for i in range(len(liste) - 1):
            if liste[i] > liste[i + 1]:
                merk = liste[i]
                liste[i] = liste[i + 1]
                liste[i + 1] = merk
    return liste
`,
        braucht: [["^(?![\\s\\S]*\\b(sort|sorted)\\b)", "Schaff es aber ohne sort."]],
        hilfe: [
          "Zum Tauschen brauchst du eine Hilfsvariable, sonst geht ein Wert verloren.",
          "merk = liste[i], dann liste[i] = liste[i + 1], dann liste[i + 1] = merk",
        ],
        tests: [
          {"fn": "sortiert", "mit": [[5, 1, 4, 2]], "gibt": [1, 2, 4, 5]},
          {"fn": "sortiert", "mit": [[3, 3, 1]], "gibt": [1, 3, 3]},
          {"fn": "sortiert", "mit": [[9, 8, 7, 6, 5]], "gibt": [5, 6, 7, 8, 9]},
        ],
      },
    ],
  },
];

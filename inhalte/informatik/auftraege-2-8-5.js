/* Die Aufträge in Modul 2.8.5 (Vier im Bau). Aus diesen neun Projekten sucht sich jedes Team eines aus.

   Ein Auftrag:
     titel      Name am Brett
     kunde      wer den Auftrag erteilt, figur: sein Bild
     bild       Bild auf der Karte
     brief      was der Kunde schreibt
     ergebnis   was am Ende auf dem Messestand liegt
     stufe      1 leicht, 2 mittel, 3 knifflig
     druck      "ja" (mit 3D-Drucker), "kann" (nur, wenn ihr wollt) oder "nein"
     mit        Programme und Geräte
     muss, kann Vorschläge für die Ziele. Das Team ändert sie in der Projektmappe.
     klein      die kleine Fassung, wenn die Zeit knapp wird
     pakete     Vorschläge für den Plan: [Arbeitspaket, bis zu welcher Stunde]
     prototyp   was man in Stunde 6 schnell bastelt
     test       Aufgaben für die Leute, die testen
     bau        Bauhilfe für die Stunden 7 bis 12: [Überschrift, Text, [[Name, Adresse], …]]
     vorlage    Dateien zum Weiterbauen: [[Name, Adresse], …]
     lehrkraft  Hinweis auf der Seite für Lehrkräfte (projektbau.html)

   Diese Datei brauchen die Auftragsbörse, die Projektmappe, die Bauhilfe, die Seite für Lehrkräfte und die Aushänge
   als PDF (erzeuger/blaetter-2-8-5.py). Die Aushänge müssen nach einer Änderung neu erzeugt werden.
   3D: Die drei Wege zum 3D-Modell stehen ganz unten bei WEGE3D. */
const AUFTRAEGE = {
  pausenspiel: {
    titel: "Pausenspiel zum Anfassen", kunde: "Rosi, Robbe", figur: "bilder/figuren/rosi.svg", bild: "bilder/projekt/a-pausenspiel.svg",
    brief: "In der Pause liege ich nur herum. Erfindet mir ein Spiel! Es soll in eine Brotdose passen, und nach zwei Minuten will ich losspielen.",
    ergebnis: "Ein Spiel mit eigenen Figuren, Spielplan, Anleitung und Verpackung",
    stufe: 2, druck: "ja", mit: ["3D-Drucker", "Vektorwerkstatt", "Word"],
    muss: [
      "Zwei bis vier Leute können mitspielen.",
      "Die Regeln passen auf eine Seite und sind in 2 Minuten erklärt.",
      "Eine Runde dauert höchstens 10 Minuten.",
      "Die Spielfiguren kommen aus dem 3D-Drucker.",
      "Alles passt in eine Brotdose.",
    ],
    kann: ["Ereigniskarten", "Eine schwere Fassung für Profis", "Eine Schachtel mit eigenem Logo", "Ein Erklärvideo, auf dem man nur Hände sieht"],
    klein: "Nehmt ein Spiel, das jeder kennt, zum Beispiel Drei gewinnt. Gebt ihm ein eigenes Thema, eigene Figuren und eine neue Regel.",
    pakete: [
      ["Regeln aufschreiben und einmal durchspielen", 7], ["Erste Spielfigur als 3D-Modell bauen", 7], ["Spielplan am Computer zeichnen", 8], ["Probedruck bestellen und ausprobieren", 8],
      ["Anleitung mit Bildern schreiben", 9], ["Karten oder Würfel gestalten", 9], ["Alle Figuren fertig bauen und drucken lassen", 10], ["Schachtel basteln, alles einpacken", 10],
    ],
    prototyp: ["Malt den Spielplan mit einem dicken Stift auf Papier.", "Radiergummis, Münzen und Spitzer sind eure Figuren.", "Spielt zwei Runden. Schreibt jede Frage auf, die dabei auftaucht."],
    test: ["Baut das Spiel nur mit der Anleitung auf.", "Spielt eine Runde. Wer nicht weiterweiß, sagt es laut."],
    bau: [
      ["Regeln", "Fünf Überschriften genügen: Ziel, Material, Aufbau, So geht ein Zug, Wer gewinnt? Lest euch die Regeln gegenseitig vor. Wo ihr stockt, fehlt etwas.", [["Vorlage für die Anleitung", "word/IT-2-8-5-spielanleitung.docx"]]],
      ["Spielfiguren", "Höchstens 30 mm hoch, unten flach, nichts dünner als 2 mm. Baut zuerst eine einzige Figur fertig. Die anderen sind Kopien in anderer Farbe.", "3d"],
      ["Spielplan", "Ein Feld ist mindestens 5 mm größer als der Fuß der Figur. Zeichnet ein Feld und kopiert es, dann sind alle gleich groß.", [["Vektorwerkstatt", "werkstatt.html#vektor"], ["So zeichnest du mit Formen", "informatik.html#7-i15-3"]]],
      ["Karten", "Acht Karten passen auf ein A4-Blatt: eine Tabelle in Word mit 2 Spalten und 4 Zeilen. Schreibt auf jede Karte höchstens zwei kurze Sätze.", [["Tabellen anlegen", "informatik.html#7-i13-6"]]],
      ["Bilder in der Anleitung", "Ein Foto vom fertigen Aufbau spart zehn Sätze. Schneidet es zu, bevor ihr es einfügt.", [["Bilder einfügen", "informatik.html#7-i13-8"], ["Bilder zuschneiden", "informatik.html#7-i15-9"]]],
      ["Schachtel", "Messt eine Brotdose aus. Alles, was ins Spiel gehört, muss hinein. Faltet den Spielplan so, dass keine Falte durch ein Feld geht."],
    ],
    vorlage: [["Vorlage: Spielanleitung (Word)", "word/IT-2-8-5-spielanleitung.docx"]],
    lehrkraft: "Vier bis acht kleine Figuren sind schnell gedruckt. Bitte früh auf einfache Regeln drängen, sonst bleibt keine Zeit zum Testen.",
  },

  helfer: {
    titel: "Der Alltagsretter", kunde: "Wastl, Dackel", figur: "bilder/figuren/wastl.svg", bild: "bilder/projekt/a-helfer.svg",
    brief: "Meine Tasche liegt im Dreck, mein Stift rollt unter den Schrank, und die Tür fällt mir auf den Schwanz. Baut endlich etwas, das hilft!",
    ergebnis: "Ein Helfer aus dem 3D-Drucker mit Anleitung und ausgerechnetem Preis",
    stufe: 3, druck: "ja", mit: ["3D-Drucker", "Excel", "Word"],
    muss: [
      "Er löst ein Problem, das es an unserer Schule wirklich gibt.",
      "Er ist kleiner als 10 × 10 × 10 cm und wiegt höchstens 60 g.",
      "Er besteht einen Härtetest, den wir vorher festlegen.",
      "Eine halbe Seite Anleitung mit Bild liegt dabei.",
      "Der Preis ist in Excel ausgerechnet.",
    ],
    kann: ["Zwei Größen oder zwei Farben", "Ein eingeprägtes Zeichen", "Eine Verpackung mit Logo", "Eine Bestellliste für andere Klassen"],
    klein: "Ein Teil, eine Aufgabe: zum Beispiel eine Klammer, die ein Kabel am Tisch festhält.",
    pakete: [
      ["Problem ausmessen, Skizze mit Maßen zeichnen", 7], ["Erstes 3D-Modell bauen", 7], ["Probedruck bestellen und ausprobieren", 8], ["Preis in Excel ausrechnen", 8],
      ["Härtetest machen und aufschreiben", 9], ["Anleitung mit Bild schreiben", 9], ["Modell verbessern und endgültig drucken lassen", 10], ["Verpackung oder Plakat gestalten", 10],
    ],
    prototyp: ["Baut den Helfer aus Pappe oder Knete in echter Größe.", "Haltet ihn dorthin, wo er später gebraucht wird.", "Passt er? Messt alles, was nicht passt, in Millimetern."],
    test: ["Benutzt den Helfer, ohne dass wir etwas erklären.", "Was stört euch daran? Was würdet ihr ändern?"],
    bau: [
      ["Ideen sammeln", "Geht mit offenen Augen durch die Schule. Was fällt um, rollt weg, klemmt oder liegt am Boden? Haken, Klammern, Keile, Halter für Whiteboardstifte: Kleine Teile helfen oft am meisten."],
      ["Messen", "Messt alles zweimal und immer in Millimetern. Zwischen zwei Teilen, die ineinandergreifen, bleiben etwa 0,3 mm Luft. Sonst klemmt es.", [["Skizze mit Maßen", "informatik.html#8-i-i241-3"]]],
      ["Modell bauen", "Beginnt mit dem Körper, der am größten ist. Danach kommen Löcher, Haken und runde Kanten. Nichts ist dünner als 2 mm.", "3d"],
      ["Probedruck", "Der erste Druck passt fast nie. Das ist normal. Schreibt mit Stift direkt darauf, was größer oder kleiner werden muss."],
      ["Härtetest", "Legt vorher fest, was der Helfer aushalten muss. Zum Beispiel: Der Haken trägt eine Minute lang eine Tasche mit 5 kg. Dann wird getestet, gemessen und aufgeschrieben."],
      ["Preis", "Fragt, was eine Rolle kostet und wie viel Gramm Filament darauf sind. Damit rechnet Excel aus, was ein Teil kostet.", [["Preisrechner für Excel", "excel/IT-2-8-5-preisrechner.xlsx"], ["Formeln", "informatik.html#8-i-i16-8"]]],
    ],
    vorlage: [["Vorlage: Preisrechner (Excel)", "excel/IT-2-8-5-preisrechner.xlsx"]],
    lehrkraft: "Braucht am meisten Erfahrung mit 3D. Zwei Druckrunden einplanen. Ein echter Auftraggeber (Hausmeister, Sekretariat, Bücherei) macht das Projekt stark.",
  },

  turnier: {
    titel: "Alles fürs Turnier", kunde: "Karl, Murmeltier", figur: "bilder/figuren/karl-ball.svg", bild: "bilder/projekt/a-turnier.svg",
    brief: "Ich richte ein Turnier aus. Bälle habe ich, Mannschaften auch. Mir fehlen nur noch Logo, Spielplan, Medaillen, Urkunden und ein Plakat. Also alles.",
    ergebnis: "Logo, Spielplan mit Tabelle, Medaille, Urkunde und Plakat aus einem Guss",
    stufe: 2, druck: "ja", mit: ["Vektorwerkstatt", "Excel", "Word", "3D-Drucker"],
    muss: [
      "Der Spielplan rechnet Punkte und Tore von selbst aus.",
      "Logo, Farben und Schrift sind auf allen Teilen gleich.",
      "Die Medaille kommt aus dem 3D-Drucker und ist höchstens 60 mm breit.",
      "Die Urkunde lässt sich am Computer ausfüllen.",
      "Auf dem Plakat stehen Was, Wann und Wo.",
    ],
    kann: ["Medaillen für Platz 1, 2 und 3", "Startnummern", "Eine Regelkarte für Schiedsrichter", "Eine Einladung an alle Klassen"],
    klein: "Vier Mannschaften, eine Medaille für alle, und das Plakat ist zugleich die Einladung.",
    pakete: [
      ["Logo zeichnen und als SVG speichern", 7], ["Spielplan in Excel anlegen", 7], ["Medaille als 3D-Modell bauen", 8], ["Probedruck der Medaille bestellen", 8],
      ["Tabelle mit erfundenen Ergebnissen prüfen", 9], ["Urkunde in Word gestalten", 9], ["Plakat gestalten", 10], ["Medaille verbessern und drucken lassen", 10],
    ],
    prototyp: ["Zeichnet Logo, Medaille, Urkunde und Plakat in echter Größe auf Papier.", "Legt alles nebeneinander. Sieht man, dass es zusammengehört?", "Spielt den Spielplan auf Papier mit erfundenen Ergebnissen durch."],
    test: ["Tragt drei Ergebnisse ein. Wer steht jetzt auf Platz 1?", "Schaut fünf Sekunden auf das Plakat. Wann und wo findet das Turnier statt?"],
    bau: [
      ["Logo", "Ein gutes Logo erkennt man auch, wenn es nur 2 cm groß ist. Höchstens drei Farben. Speichert es als SVG, dann bleibt es auf dem Plakat scharf.", [["Vektorwerkstatt", "werkstatt.html#vektor"], ["Pixel oder Vektor?", "informatik.html#7-i15-4"]]],
      ["Spielplan", "Vier Mannschaften, jede gegen jede: Das sind sechs Spiele. In der Vorlage rechnet schon eine Zeile. Schaut euch die Formel an und kopiert sie nach unten.", [["Spielplan für Excel", "excel/IT-2-8-5-turnierplan.xlsx"], ["Formeln kopieren", "informatik.html#8-i-i16-14"]]],
      ["Medaille", "Rund, höchstens 60 mm breit und 4 mm dick, oben ein Loch für das Band. Feine Linien verschwinden beim Drucken. Macht das Logo für die Medaille einfacher.", "3d"],
      ["Urkunde", "Oben das Logo, in der Mitte viel Platz für den Namen, unten Datum und Unterschrift. Druckt eine Probe in Schwarz-Weiß.", [["Absätze ausrichten", "informatik.html#7-i13-3"]]],
      ["Plakat", "Das Wichtigste ist am größten. Aus drei Metern Abstand muss man Was, Wann und Wo lesen können.", [["Ein schlechtes Plakat retten", "informatik.html#7-i13-11"]]],
      ["Aus einem Guss", "Schreibt auf einen Zettel: unsere zwei Farben mit ihren Nummern, unsere Schrift, unser Logo. Dieser Zettel gilt für alle Teile."],
    ],
    vorlage: [["Vorlage: Turnierplan (Excel)", "excel/IT-2-8-5-turnierplan.xlsx"]],
    lehrkraft: "Am schönsten mit einem echten Anlass, zum Beispiel einem Klassenturnier. Dann ist die Sportlehrkraft oder die SMV der Kunde.",
  },

  rundgang: {
    titel: "Rundgang zum Anklicken", kunde: "Gerda, Giraffe", figur: "bilder/figuren/gerda.svg", bild: "bilder/projekt/a-rundgang.svg",
    brief: "Ich bin neu und stoße mir überall den Kopf an. Zeigt mir vorher am Bildschirm, wo was ist!",
    ergebnis: "Ein digitaler Rundgang durch eure Schule oder durch die Geschichte eures Viertels",
    stufe: 1, druck: "kann", mit: ["PowerPoint oder Scratch", "Kamera", "Pixelwerkstatt"],
    muss: [
      "Vom Start kommt man mit einem Klick zu jeder Station.",
      "Von jeder Station geht es wieder zurück.",
      "Es gibt mindestens acht Stationen mit eigenem Foto und zwei bis drei Sätzen.",
      "Auf keinem Foto ist ein Mensch zu erkennen.",
      "Auf der letzten Seite stehen alle Quellen.",
    ],
    kann: ["Texte zum Anhören", "Ein Quiz am Ende", "Eine zweite Sprache", "Ein Wegweiser aus dem 3D-Drucker", "Damals und heute: alte und neue Fotos im Vergleich"],
    klein: "Fünf Stationen, dafür alle fertig und alle Links geprüft.",
    pakete: [
      ["Stationen festlegen, Erlaubnis zum Fotografieren holen", 7], ["Fotos machen und sichern", 7], ["Startseite mit Plan bauen", 8], ["Stationen 1 bis 4 bauen", 8],
      ["Stationen 5 bis 8 bauen", 9], ["Texte schreiben und Fakten prüfen", 9], ["Alles einheitlich gestalten, Quellen eintragen", 10], ["Alle Links testen, Extras einbauen", 10],
    ],
    prototyp: ["Schreibt jede Station auf einen eigenen Zettel, dazu einen Zettel für den Start.", "Eine Person tippt auf einen Zettel, die andere legt den nächsten hin. So merkt ihr, ob alle Wege stimmen.", "Baut danach drei Folien mit Links am Computer."],
    test: ["Such die Bücherei. Wie viele Klicks brauchst du?", "Geh von der letzten Station zurück zum Start."],
    bau: [
      ["Fotos", "Fragt vorher, wo ihr fotografieren dürft, und stört keinen Unterricht. Drei Fotos je Station reichen, das beste kommt hinein. Ist jemand zu erkennen? Dann noch einmal.", [["Licht und Retusche", "informatik.html#7-i15-10"], ["Pixelwerkstatt", "werkstatt.html#pixel"]]],
      ["Startseite", "Ein Plan mit Punkten zum Anklicken. Zeichnet ihn selbst, er muss nicht maßstabsgetreu sein.", [["So geht eine Karte zum Anklicken", "informatik.html#6-i17-6"], ["Gerüst für PowerPoint", "powerpoint/IT-2-8-5-rundgang.pptx"]]],
      ["Stationen", "Baut eine Station ganz fertig und kopiert sie dann. So sitzen Titel, Foto und Zurück-Knopf immer am selben Fleck."],
      ["Texte", "Zwei bis drei Sätze reichen. Schreibt, was man auf dem Foto nicht sieht: Was passiert hier? Was war hier früher?", [["Stimmt das wirklich?", "informatik.html#6-i17-8"]]],
      ["Geschichte eures Viertels", "Fragt Großeltern, Läden, die Stadtbibliothek. Schreibt zu jeder Angabe auf, wer sie gesagt hat oder wo sie steht."],
      ["Links prüfen", "Startet die Präsentation und klickt jeden Knopf einmal an. Führt eine Strichliste, dann vergesst ihr keinen."],
    ],
    vorlage: [["Gerüst: Rundgang (PowerPoint)", "powerpoint/IT-2-8-5-rundgang.pptx"]],
    lehrkraft: "Der sichere Einstieg für Klassen mit wenig Erfahrung. Fotoerlaubnis und Räume vorher mit der Schulleitung klären. Mit „Heimatgeschichte“ deckt der Auftrag ein Themenbeispiel aus dem Lehrplan ab.",
  },

  lernspiel: {
    titel: "Lernspiel für Jüngere", kunde: "Frieda, Eichhörnchen", figur: "bilder/figuren/frieda-chefin.svg", bild: "bilder/projekt/a-lernspiel.svg",
    brief: "Meine Sechstklässler schlafen beim Üben ein. Baut ihnen ein Lernspiel, das sie freiwillig noch einmal spielen!",
    ergebnis: "Ein Lernspiel am Computer mit mindestens zehn Aufgaben",
    stufe: 2, druck: "kann", mit: ["PowerPoint oder Scratch", "Vektorwerkstatt"],
    muss: [
      "Das Thema kommt im Unterricht der 5. oder 6. Klasse vor.",
      "Es gibt mindestens zehn Aufgaben, und alle Lösungen sind geprüft.",
      "Nach jeder Antwort sieht man sofort, ob sie stimmt.",
      "Wer falsch liegt, bekommt einen Tipp und darf noch einmal.",
      "Man versteht das Spiel ohne Erklärung.",
    ],
    kann: ["Punkte oder Sterne", "Zwei Schwierigkeitsstufen", "Eine eigene Spielfigur", "Töne, die man ausschalten kann", "Ein Anhänger als Belohnung aus dem 3D-Drucker"],
    klein: "Fünf Aufgaben, dafür mit guten Tipps. Wenn alles läuft, kommen fünf dazu.",
    pakete: [
      ["Thema wählen, zehn Aufgaben mit Lösungen sammeln", 7], ["Startseite und erste Aufgabe bauen", 7], ["Aufgaben von einer Lehrkraft prüfen lassen", 8], ["Aufgaben 1 bis 5 einbauen", 8],
      ["Spielfigur und Hintergrund zeichnen", 9], ["Aufgaben 6 bis 10 einbauen", 9], ["Tipps für falsche Antworten schreiben", 10], ["Schluss mit Ergebnis bauen, alles durchspielen", 10],
    ],
    prototyp: ["Schreibt drei Aufgaben auf Karten.", "Eine Person spielt den Computer: Sie dreht je nach Antwort die Karte „Richtig!“ oder den Tipp um.", "Ist der Tipp hilfreich, oder verrät er schon alles?"],
    test: ["Spiel los. Ich erkläre dir nichts.", "Gib einmal absichtlich eine falsche Antwort. Hilft dir der Tipp?"],
    bau: [
      ["Aufgaben sammeln", "Fragt eine 5. oder 6. Klasse, was gerade schwer ist. Schreibt zu jeder Aufgabe drei Antworten auf: eine richtige und zwei, auf die man leicht hereinfällt."],
      ["Mit PowerPoint", "Jede Aufgabe hat drei Folien: Frage, „Richtig!“ und Tipp. Die Antworten sind Knöpfe mit Links. Schaltet aus, dass ein Klick daneben weiterblättert.", [["Gerüst für PowerPoint", "powerpoint/IT-2-8-5-quiz.pptx"], ["Links auf Folien", "informatik.html#6-i17-6"]]],
      ["Mit Scratch", "Die Figur fragt, die Antwort kommt ins Eingabefeld, eine Auswahl prüft sie. Eine Variable zählt die Punkte.", [["Variablen", "informatik.html#7-i12-7"], ["Auswahl", "informatik.html#7-i12-8"]]],
      ["Gute Tipps", "„Leider falsch“ hilft niemandem. Besser: „Denk an Punkt vor Strich.“ Ein Tipp zeigt den Weg, aber nicht das Ziel."],
      ["Aussehen", "Große Schrift, wenig Text, Knöpfe immer am selben Platz. Fragt euch bei jedem Bild: Hilft es, oder lenkt es ab?", [["Gute Folien, schlechte Folien", "informatik.html#6-i17-4"]]],
      ["Eigene Figur", "Zeichnet sie einmal froh und einmal ratlos. Mehr braucht ein Spiel nicht.", [["Vektorwerkstatt", "werkstatt.html#vektor"]]],
    ],
    vorlage: [["Gerüst: Quiz (PowerPoint)", "powerpoint/IT-2-8-5-quiz.pptx"]],
    lehrkraft: "Deckt „Entwicklung einer Lernsoftware“ aus dem Lehrplan ab. Am besten testet am Ende eine echte 5. oder 6. Klasse.",
  },

  raetselraum: {
    titel: "Rätselraum", kunde: "Fritz, Fuchs", figur: "bilder/figuren/fritz.svg", bild: "bilder/projekt/a-raetselraum.svg",
    brief: "Angeblich komme ich überall heraus. Beweist mir das Gegenteil! Baut einen Rätselraum, an dem ich eine Viertelstunde zu knobeln habe.",
    ergebnis: "Fünf Rätsel, die aufeinander aufbauen, mit Geschichte, Tippkarten und Lösungsheft",
    stufe: 3, druck: "kann", mit: ["PowerPoint", "Word", "Bastelmaterial", "3D-Drucker"],
    muss: [
      "Eine Geschichte erzählt, was passiert ist und was das Ziel ist.",
      "Es gibt mindestens fünf Rätsel, und jedes führt zum nächsten.",
      "Mindestens ein Rätsel ist zum Anfassen, mindestens eines am Bildschirm.",
      "Zu jedem Rätsel gibt es eine Tippkarte.",
      "Fremde schaffen alles in 10 bis 20 Minuten.",
    ],
    kann: ["Ein Schlüssel oder eine Codescheibe aus dem 3D-Drucker", "Ein Countdown am Bildschirm", "Ein Rätsel mit Binärcode oder Morsezeichen", "Eine Urkunde für alle, die es schaffen"],
    klein: "Drei Rätsel in einer Schuhschachtel statt in einem ganzen Raum.",
    pakete: [
      ["Geschichte und Reihenfolge der Rätsel festlegen", 7], ["Rätsel 1 und 2 bauen", 7], ["Teile für den 3D-Drucker bauen", 8], ["Rätsel 3 und 4 bauen", 8],
      ["Rätsel am Bildschirm bauen", 9], ["Rätsel 5 und Schluss bauen", 9], ["Tippkarten und Lösungsheft schreiben", 10], ["Alles aufbauen und durchspielen", 10],
    ],
    prototyp: ["Schreibt jedes Rätsel auf einen Zettel und steckt ihn in einen Umschlag mit Nummer.", "Die Lösung eines Rätsels verrät, welcher Umschlag als Nächstes dran ist.", "Kommt ein anderes Team bis zum Schluss?"],
    test: ["Spielt los und sagt laut, was ihr gerade denkt.", "Wir helfen nur mit Tippkarten. Nach zehn Minuten schauen wir, wo ihr seid."],
    bau: [
      ["Der rote Faden", "Zeichnet die Rätsel als Kette auf: Was braucht man, was findet man, wohin führt es? Jedes Rätsel liefert genau eine Sache für das nächste."],
      ["Rätselideen", "Geheimschrift, Binärcode, Morsezeichen, zerschnittenes Bild, Rechnung mit Symbolen, versteckte Buchstaben in einem Text. Mischt leichte und schwere.", [["Morsen und Codes", "informatik.html#8-i-i14-3"], ["Binärzahlen", "informatik.html#8-i-i14-6"]]],
      ["Am Bildschirm", "Ein Zahlenschloss in PowerPoint: Nur eine von vielen Schaltflächen führt weiter, die anderen zeigen „Klick, klick, nichts passiert“.", [["Links auf Folien", "informatik.html#6-i17-6"], ["Gerüst für PowerPoint", "powerpoint/IT-2-8-5-quiz.pptx"]]],
      ["Zum Anfassen", "Aus dem Drucker kommt etwas, das man wirklich braucht: eine Schablone, die auf einen Text gelegt wird, ein Schlüssel oder ein Stempel.", "3d"],
      ["Tippkarten", "Zwei Tipps je Rätsel: Der erste stupst an, der zweite verrät fast alles. Im Lösungsheft steht jede Lösung mit Weg."],
      ["Sicherheit", "Die Tür bleibt offen, niemand wird wirklich eingesperrt. Nichts Scharfes, nichts zum Klettern."],
    ],
    vorlage: [["Gerüst: Zahlenschloss und Quiz (PowerPoint)", "powerpoint/IT-2-8-5-quiz.pptx"]],
    lehrkraft: "Sehr beliebt und sehr aufwendig. Auf fünf Rätsel begrenzen und die Kette in Stunde 5 zeigen lassen.",
  },

  umfrage: {
    titel: "So tickt unsere Schule", kunde: "Honigunde, Bienenkönigin", figur: "bilder/bienen/honigunde.svg", bild: "bilder/projekt/a-umfrage.svg",
    brief: "Im Stock wird viel gesummt. Ich will keine Gerüchte, ich will Zahlen! Fragt nach und zeigt mir das Ergebnis auf einen Blick.",
    ergebnis: "Fragebogen, Auswertung in Excel und ein Plakat mit drei Ergebnissen",
    stufe: 2, druck: "kann", mit: ["Word", "Excel", "PowerPoint für das Plakat"],
    muss: [
      "Die Schulleitung hat den Fragebogen erlaubt.",
      "Er hat fünf bis sieben Fragen, und niemand schreibt seinen Namen darauf.",
      "Mindestens 40 Leute machen mit.",
      "Excel zählt die Antworten mit Formeln aus.",
      "Ein Plakat zeigt drei Ergebnisse mit passenden Diagrammen.",
    ],
    kann: ["Ein Vergleich zwischen zwei Jahrgängen", "Ein Vorschlag an die SMV", "Ein Säulendiagramm aus dem 3D-Drucker", "Ein kurzer Bericht für die Schule"],
    klein: "Drei Fragen, zwei Klassen, ein Diagramm für jede Frage.",
    pakete: [
      ["Fragebogen fertig schreiben und erlauben lassen", 6], ["40 Leute befragen", 8], ["Antworten in Excel eintragen", 8], ["Antworten mit Formeln auszählen", 9],
      ["Drei Diagramme erstellen", 9], ["Ergebnisse in drei Sätzen aufschreiben", 9], ["Plakat gestalten", 10], ["Säulendiagramm für den 3D-Drucker bauen", 9],
    ],
    prototyp: ["Schreibt eure Fragen auf ein Blatt und lasst sie von fünf Leuten aus einem anderen Team beantworten.", "Wo haben sie nachgefragt? Diese Frage ist noch unklar.", "Tragt die fünf Antworten in Excel ein. Lässt sich alles zählen?"],
    test: ["Füll den Fragebogen aus und streich an, was unklar ist.", "Schau zehn Sekunden auf das Plakat. Was ist das wichtigste Ergebnis?"],
    bau: [
      ["Fragebogen", "Fragen zum Ankreuzen lassen sich zählen, lange Antworten nicht. Bietet immer auch „weiß nicht“ an. Fragt nichts Privates: keine Namen, keine Noten, keine Krankheiten.", [["Vorlage für Word", "word/IT-2-8-5-fragebogen.docx"]]],
      ["Erlaubnis", "Bevor ihr jemanden befragt, muss die Schulleitung zustimmen. Gebt den fertigen Bogen eurer Lehrkraft, am besten schon in Stunde 6. Mitmachen ist immer freiwillig."],
      ["Antworten eintragen", "Jeder Bogen ist eine Zeile, jede Frage eine Spalte. Eine Person liest vor, die andere tippt. Danach tauscht ihr.", [["Vorlage für Excel", "excel/IT-2-8-5-umfrage.xlsx"]]],
      ["Auszählen", "Die Funktion ZÄHLENWENN zählt, wie oft eine Antwort vorkommt. In der Vorlage steht sie schon einmal. Kopiert sie und passt sie an.", [["Weitere Funktionen", "informatik.html#8-i-i16-11"]]],
      ["Diagramme", "Säulen für Anzahlen, Kreis nur, wenn alles zusammen 100 % ergibt. Die Achse beginnt bei 0.", [["Diagramme", "informatik.html#8-i-i16-12"], ["Diagramme, die lügen", "informatik.html#7-i15-12"]]],
      ["Plakat", "Die Überschrift ist das Ergebnis: „Die meisten kommen mit der U-Bahn“ statt „Umfrage“. Unten steht, wie viele Leute ihr wann befragt habt."],
    ],
    vorlage: [["Vorlage: Fragebogen (Word)", "word/IT-2-8-5-fragebogen.docx"], ["Vorlage: Auswertung (Excel)", "excel/IT-2-8-5-umfrage.xlsx"]],
    lehrkraft: "Über Umfragen innerhalb der Schule entscheidet die Schulleitung (§ 24 Abs. 1 BaySchO). Den Bogen deshalb schon nach Stunde 6 vorlegen. Anonym halten, keine persönlichen Daten.",
  },

  beruf: {
    titel: "Messestand für einen Beruf", kunde: "Heinz, Oktopus", figur: "bilder/figuren/heinz.svg", bild: "bilder/projekt/a-beruf.svg",
    brief: "Ich suche Azubis mit acht Armen, zwei reichen auch. Zeigt an einem Messestand, was man in einem Beruf wirklich macht. Niemand soll einfach vorbeilaufen!",
    ergebnis: "Ein Messestand mit Flyer, kurzem Vortrag und einer Station zum Mitmachen",
    stufe: 1, druck: "kann", mit: ["Word", "PowerPoint", "Internet"],
    muss: [
      "Der Stand zeigt einen Beruf, den man in München lernen kann.",
      "Aufgaben, Dauer, Schulabschluss und Gehalt stehen mit Quelle da.",
      "Es gibt einen Flyer zum Mitnehmen.",
      "Besucher können am Stand etwas selbst ausprobieren.",
      "Der Vortrag dauert höchstens drei Minuten.",
    ],
    kann: ["Ein Interview mit jemandem aus dem Beruf", "Ein Werkzeug aus dem 3D-Drucker", "Ein Selbsttest: Passt der Beruf zu mir?", "Ein Vergleich mit einem ähnlichen Beruf"],
    klein: "Flyer und Mitmach-Station genügen. Den Vortrag haltet ihr frei mit Stichwortkarten.",
    pakete: [
      ["Beruf wählen, Fakten mit Quellen sammeln", 7], ["Fragen für ein Interview schreiben", 7], ["Flyer gestalten", 8], ["Interview führen oder zweite Quelle suchen", 8],
      ["Mitmach-Station bauen", 9], ["Präsentation bauen", 9], ["Stand planen, Schild gestalten", 10], ["Flyer drucken und falten", 10],
    ],
    prototyp: ["Faltet ein A4-Blatt zu einem Flyer und schreibt nur die Überschriften hinein.", "Probiert eure Mitmach-Station mit einfachem Material aus.", "Bleibt ein anderes Team stehen? Was fragt es zuerst?"],
    test: ["Nimm den Flyer. Wie lange dauert die Ausbildung?", "Probier die Station aus. Was macht man in diesem Beruf?"],
    bau: [
      ["Fakten", "Im BERUFENET der Bundesagentur für Arbeit steht zu jedem Beruf ein Steckbrief. Schreibt zu jeder Zahl das Datum dazu, an dem ihr nachgesehen habt.", [["BERUFENET", "https://berufenet.arbeitsagentur.de"], ["Quellen prüfen", "informatik.html#6-i17-8"]]],
      ["Interview", "Fragt Eltern, Verwandte oder jemanden aus eurem Praktikum. Gute Fragen beginnen mit Wie, Was und Warum. Fragt, ob ihr die Antworten zeigen dürft."],
      ["Flyer", "Zwei Seiten, je drei Spalten. Auf die Vorderseite kommt eine Frage, die neugierig macht. Zahlen in eine kleine Tabelle, nicht in lange Sätze.", [["Vorlage für den Flyer", "word/IT-2-8-5-flyer.docx"], ["Tabellen gestalten", "informatik.html#7-i13-7"]]],
      ["Mitmach-Station", "In einer Minute verstanden, in drei Minuten ausprobiert. Zum Beispiel: ein Kabel richtig einstecken, einen Fehler im Bauplan finden, eine Bestellung sortieren."],
      ["Vortrag", "Drei Minuten sind fünf Folien. Erzählt einen Arbeitstag statt einer Liste.", [["Frei vortragen", "informatik.html#6-i17-13"]]],
      ["Stand", "Alles Wichtige auf Augenhöhe, die Station vorne, der Flyer zum Greifen nah. Macht ein Foto vom Aufbau, dann geht es bei der Messe schnell."],
    ],
    vorlage: [["Vorlage: Flyer (Word)", "word/IT-2-8-5-flyer.docx"]],
    lehrkraft: "„Vorstellung eines Berufsbildes“ ist ein Themenbeispiel aus dem Lehrplan. Passt gut zu Praktikum und Berufsorientierung in Klasse 8.",
  },

  eigene: {
    titel: "Eure eigene Idee", kunde: "Suri, Erdmännchen", figur: "bilder/figuren/suri.svg", bild: "bilder/projekt/a-eigene.svg",
    brief: "Unsere beste Idee kam auch nicht vom Brett. Ihr habt etwas Besseres vor? Dann schreibt einen Antrag, und eure Lehrkraft entscheidet.",
    ergebnis: "Das, was ihr euch vornehmt",
    stufe: 2, druck: "kann", mit: ["mindestens zwei Programme"],
    muss: [
      "Es gibt einen echten Kunden oder eine klare Zielgruppe.",
      "Wir brauchen dafür mindestens zwei Programme oder Geräte.",
      "Am Ende gibt es etwas zum Anfassen oder Ausprobieren.",
      "Unsere Lehrkraft hat den Antrag genehmigt.",
    ],
    kann: ["Ein Teil aus dem 3D-Drucker", "Ein eigenes Logo"],
    klein: "Streicht alles, was nicht unbedingt nötig ist. Was bleibt übrig, wenn ihr nur vier Stunden hättet?",
    pakete: [
      ["Material und Daten sammeln", 7], ["Den wichtigsten Teil bauen", 7], ["Den wichtigsten Teil fertigstellen", 8], ["Den zweiten Teil bauen", 9], ["Texte schreiben und prüfen", 9], ["Alles zusammensetzen", 10],
    ],
    prototyp: ["Baut den wichtigsten Teil aus Papier, Pappe oder drei Folien.", "Er darf hässlich sein. Man muss nur erkennen, wie es gemeint ist."],
    test: ["Probier es aus, ohne dass wir etwas erklären.", "Was hast du erwartet? Was ist passiert?"],
    bau: [
      ["Zuerst das Herzstück", "Fangt mit dem Teil an, ohne den das ganze Projekt keinen Sinn ergibt. Farben, Titelbild und Verzierung kommen zum Schluss."],
      ["Klein anfangen", "Baut eine Seite, eine Figur oder eine Aufgabe komplett fertig. Erst wenn sie funktioniert, macht ihr mehr davon."],
      ["3D-Teile", "Alles, was gedruckt wird, braucht Vorlauf. Der erste Druck soll nach Stunde 8 fertig sein, der letzte nach Stunde 10.", "3d"],
      ["Programme", "Zeichnen, Fotos bearbeiten und Webseiten bauen könnt ihr direkt hier.", [["Programme", "werkstatt.html"]]],
      ["Hilfe holen", "Steckt ihr länger als zehn Minuten fest? Dann fragt ein anderes Team, danach die Lehrkraft. Schreibt die Lösung ins Tagebuch."],
    ],
    vorlage: [],
    lehrkraft: "Den Antrag in Stunde 2 kurz besprechen: Kunde, Ergebnis, Programme, kleine Fassung. Nur genehmigen, wenn es in vier Baustunden zu schaffen ist.",
  },
};

/* Drei Wege zum 3D-Modell, vom leichten zum schweren. Steht bei bau statt einer Liste "3d", erscheinen diese Wege. */
const WEGE3D = [
  ["Prägewerk", "Aus einer Zeichnung wird ein Anhänger, eine Medaille, ein Stempel oder eine Spielfigur. Ohne Vorwissen.", "praegewerk"],
  ["Filomenas Werkbank", "Quader, Zylinder und eigene Formen mit genauen Maßen zusammensetzen. Ohne Konto.", "werkbank"],
  ["Onshape", "Für alle, die Modul 2.4.2 kennen. Am Ende als STL exportieren.", "https://cad.onshape.com/signin"],
];

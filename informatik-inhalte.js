/* Inhalte für Informatik. Diese Datei kannst du direkt auf GitHub bearbeiten.

   THEMEN: kürzel: { nr, titel, bild, info, zeichen, merke:[...], beispiel:[Aufgabe, Schritt, Schritt ...], aufgaben:[[Frage, Antwort, Lösungsweg], ...], videos:[[Titel, Link], ...] }
   nr                 = Nummer des Moduls im LehrplanPLUS, zum Beispiel "2.8.4".
   bild               = Bilddatei der Kachel, zum Beispiel "bilder/informatik/i11.svg" (auch .jpg oder .png). Ohne bild erscheint das Zeichen.
   zeichen            = das große Zeichen oben in der Kachel.
   Antwort als Text   = Eingabefeld. Mehrere richtige Antworten mit ~ trennen, zum Beispiel "1/2~0,5".
   Antwort als Liste  = Auswahl. Vor der richtigen Antwort steht ein *.
   Themen ohne "merke" werden als "kommt bald" angezeigt. */
const THEMEN = {
i11: {
  nr: "1.1", titel: "Texterfassung", bild: "bilder/informatik/i11.svg", info: "Zehnfingersystem und Arbeitsplatz", zeichen: "A S D F",
  merke: [
    "Grundstellung links: A S D F, rechts: J K L Ö.",
    "Die Zeigefinger finden F und J durch kleine Erhebungen.",
    "Rücken gerade, Füße am Boden, oberer Bildschirmrand höchstens auf Augenhöhe.",
  ],
  beispiel: ["So startest du", "Zeigefinger auf F und J legen", "Restliche Finger daneben, Daumen auf die Leertaste"],
  aufgaben: [
    ["Welche zwei Tasten haben eine fühlbare Markierung?", ["A und Ö", "*F und J", "G und H"], "Auf F und J liegen die Zeigefinger."],
    ["Welcher Finger drückt die Leertaste?", ["Zeigefinger", "kleiner Finger", "*Daumen"], "Der Daumen liegt schon über der Leertaste."],
    ["Welcher Buchstabe folgt in der Grundstellung links auf A, S, D?", "F", "A S D F."],
  ],
  videos: [],
},
i12: {
  nr: "1.2", titel: "Einführung in die Programmierung", bild: "bilder/informatik/i12.svg", info: "Anweisung, Wiederholung, Bedingung", zeichen: "<img src=\"bilder/scratch-logo.png\" alt=\"\">",
  merke: [
    "Ein Algorithmus ist eine eindeutige Schritt-für-Schritt-Anleitung.",
    "Sequenz: Anweisungen nacheinander.",
    "Wiederholung: etwas mehrmals tun. Bedingte Anweisung: nur, wenn etwas stimmt.",
  ],
  beispiel: ["Ein Quadrat zeichnen", "Wiederhole 4-mal:", "gehe 100 Schritte, drehe dich um 90°"],
  aufgaben: [
    ["„Wiederhole 4-mal: gehe 10 Schritte.“ Wie viele Schritte sind es insgesamt?", "40", "4 · 10 = 40."],
    ["„Wenn Leertaste gedrückt, dann springe.“ Was ist das?", ["Wiederholung", "*bedingte Anweisung", "Variable"], "„Wenn … dann …“ ist eine bedingte Anweisung."],
    ["Um wie viel Grad muss sich die Figur an jeder Ecke drehen, damit ein gleichseitiges Dreieck entsteht?", "120", "Eine volle Drehung geteilt durch 3 Ecken: 360° : 3 = 120°."],
  ],
  videos: [],
},
i13: {
  nr: "1.3", titel: "Einführung in die Textverarbeitung", bild: "bilder/informatik/i13.svg", info: "Zeichen, Absätze, Seiten formatieren", zeichen: "Abc",
  merke: [
    "Objekte im Text: Zeichen, Absatz, Seite. Jedes hat eigene Attribute.",
    "Zeichen: Schriftart, Größe, Farbe. Absatz: Ausrichtung, Abstand, Einzug.",
    "Enter erzeugt einen neuen Absatz. Abstände nie mit vielen Leerzeichen machen.",
  ],
  beispiel: ["Überschrift zentrieren", "Cursor in den Absatz setzen", "Absatz-Ausrichtung „zentriert“ wählen"],
  aufgaben: [
    ["Zu welchem Objekt gehört die Schriftgröße?", ["*Zeichen", "Absatz", "Seite"], "Die Schriftgröße ist ein Attribut des Zeichens."],
    ["Zu welchem Objekt gehört „zentriert“?", ["Zeichen", "*Absatz", "Seite"], "Die Ausrichtung gilt für den ganzen Absatz."],
    ["Welche Tastenkombination macht die letzte Aktion rückgängig?", ["Strg + C", "Strg + S", "*Strg + Z"], "Strg + Z macht rückgängig, Strg + C kopiert, Strg + S speichert."],
  ],
  videos: [],
},
i14: {
  nr: "1.4", titel: "Informationsaustausch", bild: "bilder/informatik/i14.svg", info: "Sender, Empfänger, Bit und Byte, Datenschutz", zeichen: "01101",
  merke: [
    "Beim Informationsaustausch schickt ein Sender eine Nachricht über einen Kanal an einen Empfänger.",
    "Damit beide sich verstehen, brauchen sie denselben Code, zum Beispiel Morse oder ASCII.",
    "Computer codieren alles mit 0 und 1. Eine Stelle heißt Bit, 8 Bit sind 1 Byte.",
    "Stellenwerte im Dualsystem: 1, 2, 4, 8, 16 …",
  ],
  beispiel: ["Dualzahl 1011 umrechnen", "8 + 0 + 2 + 1", "Dezimal: 11"],
  aufgaben: [
    ["Wandle die Dualzahl 1101 ins Dezimalsystem um.", "13", "8 + 4 + 0 + 1 = 13."],
    ["Wie viele Bit hat ein Byte?", "8", "1 Byte = 8 Bit."],
    ["Du schreibst Lena eine Nachricht. Wer ist der Empfänger?", ["du", "*Lena", "das Handy"], "Du bist der Sender, Lena empfängt die Nachricht. Das Netz ist der Kanal."],
  ],
  videos: [],
},
i15: {
  nr: "1.5", titel: "Einführung in die Bildbearbeitung", bild: "bilder/informatik/i15.svg", info: "Pixel, Auflösung, Bildrechte", zeichen: "PNG",
  merke: [
    "Rasterbilder bestehen aus Pixeln.",
    "Beim Vergrößern werden Rasterbilder unscharf, Vektorgrafiken nicht.",
    "JPG eignet sich für Fotos, PNG kann Transparenz speichern.",
    "Für fremde Bilder brauchst du eine Erlaubnis oder passende Lizenz.",
  ],
  beispiel: ["Wie viele Pixel hat ein Bild mit 200 × 100?", "200 · 100", "20 000 Pixel"],
  aufgaben: [
    ["Ein Bild ist 40 Pixel breit und 30 Pixel hoch. Wie viele Pixel hat es?", "1200", "40 · 30 = 1200."],
    ["Welches Format kann einen durchsichtigen Hintergrund speichern?", ["JPG", "*PNG"], "PNG unterstützt Transparenz, JPG nicht."],
    ["Ein Logo soll beliebig groß gedruckt werden. Was passt am besten?", ["Rasterbild", "*Vektorgrafik"], "Vektorgrafiken lassen sich ohne Qualitätsverlust vergrößern."],
  ],
  videos: [],
},
i16: {
  nr: "1.6", titel: "Einführung in die Tabellenkalkulation", bild: "bilder/informatik/i16.svg", info: "Zellen, Formeln, Diagramme", zeichen: "=SUMME(A1:A5)",
  merke: [
    "Eine Zelle hat eine Adresse aus Spalte und Zeile, zum Beispiel B3.",
    "Jede Formel beginnt mit =.",
    "=SUMME(A1:A5) addiert alle Zellen von A1 bis A5.",
  ],
  beispiel: ["Preis in B2, Anzahl in C2", "In D2 eingeben: =B2*C2", "Das Ergebnis passt sich bei Änderungen an"],
  aufgaben: [
    ["Mit welchem Zeichen beginnt jede Formel?", "=", "Ohne = erkennt das Programm nur Text."],
    ["A1 = 4, A2 = 6, A3 = 5. Was ergibt =SUMME(A1:A3)?", "15", "4 + 6 + 5 = 15."],
    ["Welche Adresse hat die Zelle in Spalte C und Zeile 7?", "C7", "Erst Spalte, dann Zeile: C7."],
  ],
  videos: [],
},
i17: {
  nr: "1.7", titel: "Informationsbeschaffung und -präsentation", bild: "bilder/informatik/i17.svg", info: "Suchen, Quellen prüfen, Folien gestalten", zeichen: "www",
  merke: [
    "Prüfe jede Quelle: Wer schreibt? Wann? Mit welcher Absicht?",
    "Gib Quellen immer an.",
    "Folien: wenige Stichpunkte, große Schrift, guter Kontrast.",
  ],
  beispiel: ["Quelle angeben", "Name der Seite und genauer Link", "Datum, an dem du sie aufgerufen hast"],
  aufgaben: [
    ["Was macht eine gute Folie aus?", ["viele ganze Sätze", "*wenige Stichpunkte", "möglichst viele Animationen"], "Das Publikum soll zuhören und nicht lange lesen."],
    ["Welche Angabe hilft dir am meisten, eine Webseite zu beurteilen?", ["die Farbe der Seite", "die Anzahl der Bilder", "*Autor und Impressum"], "So erkennst du, wer für den Inhalt verantwortlich ist."],
    ["Du suchst eine genaue Wortfolge. Was setzt du um die Wörter?", ["Klammern", "*Anführungszeichen", "Sternchen"], "Mit Anführungszeichen suchen viele Suchmaschinen nach der exakten Wortfolge."],
  ],
  videos: [],
},
i18: {
  nr: "1.8", titel: "Grundlagen elektronischer Datenverarbeitung", bild: "bilder/informatik/i18.svg", info: "EVA-Prinzip, Aufbau des Computers, Dateien", zeichen: "EVA",
  merke: [
    "EVA-Prinzip: Eingabe, Verarbeitung, Ausgabe.",
    "Der Prozessor (CPU) rechnet und steuert. Der Arbeitsspeicher (RAM) ist schnell, verliert aber ohne Strom seinen Inhalt.",
    "Das Betriebssystem verwaltet Geräte, Programme und Dateien.",
    "Sichere wichtige Dateien zusätzlich an einem anderen Ort (Backup).",
  ],
  beispiel: ["Du tippst einen Text und druckst ihn", "Eingabe: Tastatur", "Verarbeitung: Prozessor", "Ausgabe: Drucker"],
  aufgaben: [
    ["Was ist ein Ausgabegerät?", ["Tastatur", "*Drucker", "Maus"], "Der Drucker gibt Daten aus, Tastatur und Maus geben sie ein."],
    ["Welcher Speicher verliert seinen Inhalt, wenn der Strom weg ist?", ["*Arbeitsspeicher", "Festplatte", "USB-Stick"], "Darum speicherst du deine Arbeit regelmäßig als Datei."],
    ["Was ist ein Betriebssystem?", ["Word", "*Linux", "Google"], "Linux, Windows, macOS, Android und iOS sind Betriebssysteme."],
  ],
  videos: [],
},
i19: {
  nr: "1.9", titel: "Digitale Medien", bild: "bilder/informatik/i19.svg", info: "Sicherheit, Rechte, bewusster Umgang", zeichen: "****",
  merke: [
    "Sichere Passwörter sind lang, einmalig und nicht zu erraten.",
    "Recht am eigenen Bild: Vor dem Veröffentlichen fragst du die abgebildeten Personen.",
    "Bei Cybermobbing: Beweise sichern, blockieren, einer Vertrauensperson Bescheid geben.",
  ],
  beispiel: ["Gutes Passwort bauen", "Mehrere zufällige Wörter aneinanderreihen", "Für jedes Konto ein eigenes verwenden"],
  aufgaben: [
    ["Welches Passwort-Muster ist am sichersten?", ["Name und Geburtsjahr", "123456", "*vier zufällige Wörter"], "Lange, zufällige Passwörter sind schwer zu erraten."],
    ["Du willst ein Foto deiner Freundin posten. Was brauchst du?", ["nichts", "*ihre Zustimmung", "nur ein gutes Foto"], "Sie hat ein Recht am eigenen Bild."],
    ["Was tust du bei Cybermobbing zuerst?", ["zurückbeleidigen", "alles löschen", "*Beweise sichern und Hilfe holen"], "Screenshots helfen später, und eine Vertrauensperson kann unterstützen."],
  ],
  videos: [],
},
i211: {
  nr: "2.1.1", titel: "Textverarbeitung I", bild: "bilder/informatik/i211.svg", info: "Geschäftsbrief, Bewerbung, Tabulatoren", zeichen: "Brief",
  merke: [
    "Ein Geschäftsbrief hat einen festen Aufbau nach DIN 5008: Absender, Empfänger, Datum, Betreff, Anrede, Text, Gruß.",
    "Das Wort „Betreff“ schreibst du nicht hin. Die Betreffzeile steht ohne Punkt am Ende.",
    "Mit Tabulatoren richtest du Text genau aus, nicht mit Leerzeichen.",
    "Zur Bewerbung gehören Anschreiben, Lebenslauf und Zeugnisse.",
  ],
  beispiel: ["Anschreiben für ein Praktikum", "Betreff: Bewerbung um ein Praktikum als Mediengestalterin", "Anrede: Sehr geehrte Frau Huber,", "Gruß: Mit freundlichen Grüßen"],
  aufgaben: [
    ["Womit richtest du Text in Spalten sauber aus?", ["mit Leerzeichen", "*mit Tabulatoren", "mit Bindestrichen"], "Leerzeichen sind je nach Schriftart unterschiedlich breit, Tabulatoren stehen fest."],
    ["Welcher Gruß passt in einen Geschäftsbrief?", ["Ciao", "*Mit freundlichen Grüßen", "Bis dann"], "Das ist die übliche höfliche Grußformel."],
    ["Nach „Sehr geehrte Frau Huber,“ beginnt der Text …", ["*klein", "immer groß"], "Nach dem Komma schreibst du klein weiter, außer das erste Wort ist ein Nomen oder eine Höflichkeitsanrede wie „Sie“."],
  ],
  videos: [],
},
i221: {
  nr: "2.2.1", titel: "Tabellenkalkulation I", bild: "bilder/informatik/i221.svg", info: "WENN-Funktion, Sortieren, bedingte Formatierung", zeichen: "=WENN(…)",
  merke: [
    "Relativer Bezug (A1) wandert beim Kopieren mit, absoluter ($A$1) bleibt fest.",
    "Zweiseitige Auswahl: =WENN(Bedingung; Dann; Sonst)",
    "Bedingte Formatierung färbt Zellen automatisch, zum Beispiel alle Werte unter 0 rot.",
    "Auf ein anderes Tabellenblatt greifst du so zu: =Tabelle2!A1",
  ],
  beispiel: ["Bestanden ab 50 Punkten (Punkte in B2)", "=WENN(B2>=50;\"ja\";\"nein\")", "Bei 62 Punkten erscheint: ja"],
  aufgaben: [
    ["In C1 steht =A1+B1. Du kopierst sie nach C2. Was steht dort?", ["=A1+B1", "*=A2+B2", "=B1+C1"], "Relative Bezüge wandern eine Zeile mit."],
    ["Wie schreibst du A1 als absoluten Bezug?", "$A$1", "Vor Spalte und Zeile steht ein Dollarzeichen."],
    ["B2 = 30. Was zeigt =WENN(B2>25;\"hoch\";\"tief\")?", "hoch", "30 ist größer als 25, also „hoch“."],
  ],
  videos: [],
},
i222: {
  nr: "2.2.2", titel: "Tabellenkalkulation II", bild: "bilder/informatik/i222.svg", info: "Mehrstufige Auswahl, UND/ODER, Filter", zeichen: "=UND(…)",
  merke: [
    "Mehrstufige Auswahl: In eine WENN-Funktion setzt du eine weitere WENN-Funktion.",
    "UND ist wahr, wenn alle Bedingungen stimmen. ODER ist wahr, wenn mindestens eine stimmt.",
    "Ein Filter zeigt nur passende Zeilen. Die anderen sind ausgeblendet, nicht gelöscht.",
    "Die Gültigkeitsprüfung verhindert falsche Eingaben, der Zellschutz verhindert Änderungen.",
  ],
  beispiel: ["Rabatt nach Menge (Menge in A2)", "=WENN(A2>=100;10%;WENN(A2>=50;5%;0%))", "Bei 60 Stück: nicht ab 100, aber ab 50. Ergebnis: 5%"],
  aufgaben: [
    ["A1 = 8 und B1 = 3. Was ergibt =UND(A1>5;B1>5)?", ["WAHR", "*FALSCH"], "A1 ist größer als 5, B1 aber nicht. Bei UND müssen beide Bedingungen stimmen."],
    ["A2 = 120. Wie viel Prozent zeigt =WENN(A2>=100;10%;WENN(A2>=50;5%;0%))?", "10%~10", "120 ist mindestens 100, also gilt gleich der erste Fall."],
    ["Du filterst eine Liste nach „Klasse 9“. Was passiert mit den anderen Zeilen?", ["Sie werden gelöscht", "*Sie werden ausgeblendet", "Sie werden rot"], "Wenn du den Filter entfernst, sind alle Zeilen wieder da."],
  ],
  videos: [],
},
i231: {
  nr: "2.3.1", titel: "Datenbanksysteme I", bild: "bilder/informatik/i231.svg", info: "Tabelle, Abfrage, Formular, Bericht", zeichen: "DB",
  merke: [
    "Zeile = Datensatz, Spalte = Datenfeld.",
    "Der Primärschlüssel kennzeichnet jeden Datensatz eindeutig.",
    "Tabellen speichern Daten, Abfragen filtern sie, Formulare helfen beim Eingeben, Berichte beim Drucken.",
  ],
  beispiel: ["Alle Schüler der 10a finden", "Abfrage für die Tabelle Schüler anlegen", "Felder Name und Klasse auswählen", "Bedingung bei Klasse: \"10a\""],
  aufgaben: [
    ["Was kennzeichnet einen Datensatz eindeutig?", ["das erste Feld", "*der Primärschlüssel", "der Datentyp"], "Jeder Primärschlüssel kommt nur einmal vor."],
    ["Womit suchst du alle Kunden aus München heraus?", ["*mit einer Abfrage", "mit einem Formular", "mit einem Bericht"], "In der Abfrage steht die Bedingung Ort = \"München\"."],
    ["Eine Tabelle hat 5 Felder und 30 Datensätze. Wie viele Zeilen mit Daten hat sie?", "30", "Jeder Datensatz ist eine Zeile, jedes Feld eine Spalte."],
  ],
  videos: [],
},
i241: {
  nr: "2.4.1", titel: "Grundlagen des Technischen Zeichnens", bild: "bilder/informatik/i241.svg", info: "Ansichten, Linienarten, Bemaßung", zeichen: "90 mm",
  merke: [
    "Drei Ansichten: Vorderansicht, Seitenansicht von links, Draufsicht.",
    "Sichtbare Kanten: breite Volllinie. Verdeckte Kanten: Strichlinie. Mittellinien: Strichpunktlinie.",
    "Maße in technischen Zeichnungen gelten in Millimetern.",
  ],
  beispiel: ["Anordnung der Ansichten", "Vorderansicht zuerst, Seitenansicht von links rechts daneben", "Draufsicht unter die Vorderansicht"],
  aufgaben: [
    ["Wie zeichnest du verdeckte Kanten?", ["Volllinie", "*Strichlinie", "Strichpunktlinie"], "Verdeckte Kanten sind gestrichelt."],
    ["In welcher Einheit sind Maße ohne Angabe gemeint?", ["cm", "m", "*mm"], "In technischen Zeichnungen gilt Millimeter."],
    ["Wo liegt die Draufsicht?", ["über der Vorderansicht", "*unter der Vorderansicht", "links daneben"], "Bei der in Deutschland üblichen Anordnung liegt sie darunter."],
  ],
  videos: [],
},
i242: {
  nr: "2.4.2", titel: "Grundlagen des Computer Aided Design", bild: "bilder/informatik/i242.svg", info: "Skizze, Extrusion, 3D-Körper", zeichen: "3D",
  merke: [
    "Aus einer 2D-Skizze entsteht durch Extrusion ein 3D-Körper.",
    "Boolesche Operationen: vereinigen, abziehen, Schnittmenge.",
    "In einer Baugruppe werden mehrere Bauteile zusammengesetzt.",
  ],
  beispiel: ["Platte mit Bohrung", "Rechteck zeichnen und extrudieren", "Zylinder abziehen"],
  aufgaben: [
    ["Wie heißt der Schritt von der Skizze zum Körper durch „Hochziehen“?", ["*Extrusion", "Bemaßung", "Rotation"], "Die Fläche wird in die Höhe gezogen."],
    ["Wie entsteht eine Bohrung?", ["Zylinder vereinigen", "*Zylinder abziehen", "Zylinder kopieren"], "Das Material des Zylinders wird entfernt."],
    ["Wie nennt man mehrere zusammengesetzte Bauteile?", "Baugruppe", "Bauteile bilden zusammen eine Baugruppe."],
  ],
  videos: [],
},
i246: {
  nr: "2.4.6", titel: "Produktentwicklung", bild: "bilder/informatik/i246.svg", info: "Von der Idee zum gedruckten 3D-Modell", zeichen: "Idee",
  merke: [
    "Phasen: Aufgabe klären, Ideen sammeln, entwerfen, ausarbeiten, testen und verbessern.",
    "Ein Prototyp ist ein erstes Muster, mit dem man das Produkt ausprobiert.",
    "Rapid Prototyping: Ein 3D-Drucker baut das Modell schnell Schicht für Schicht auf.",
  ],
  beispiel: ["Handyhalter entwickeln", "Anforderung: Handy steht schräg und fest", "Entwurf als 3D-Modell", "Drucken, ausprobieren, verbessern"],
  aufgaben: [
    ["Wie heißt ein erstes Muster zum Ausprobieren?", "Prototyp", "Am Prototyp erkennst du Fehler, bevor viele Stücke hergestellt werden."],
    ["Wie baut ein 3D-Drucker ein Modell auf?", ["*Schicht für Schicht", "aus einem Block gefräst", "in einem Guss"], "Schicht auf Schicht wächst das Modell in die Höhe."],
    ["Ein Modell ist 20 mm hoch, jede Schicht 0,2 mm. Wie viele Schichten sind es?", "100", "20 : 0,2 = 100."],
  ],
  videos: [],
},
i251: {
  nr: "2.5.1", titel: "Datennetze I", bild: "bilder/informatik/i251.svg", info: "IP-Adresse, Router, Dienste", zeichen: "192.168.0.1",
  merke: [
    "Jedes Gerät im Netz braucht eine eindeutige IP-Adresse.",
    "Switch: verbindet Geräte in einem Netz. Router: verbindet verschiedene Netze.",
    "DNS übersetzt Namen wie beispiel.de in IP-Adressen.",
  ],
  beispiel: ["Du rufst eine Webseite auf", "DNS liefert die IP-Adresse", "Browser fragt den Server, der schickt die Seite"],
  aufgaben: [
    ["Welches Gerät verbindet verschiedene Netze?", ["Switch", "*Router", "Drucker"], "Der Router leitet Pakete zwischen Netzen weiter."],
    ["Welcher Dienst übersetzt Domainnamen in IP-Adressen?", "DNS", "DNS heißt Domain Name System."],
    ["Wie groß darf jede der vier Zahlen einer IPv4-Adresse höchstens sein?", "255", "Jede Zahl hat 8 Bit, also 0 bis 255."],
  ],
  videos: [],
},
i261: {
  nr: "2.6.1", titel: "Modellieren und Codieren von Algorithmen", bild: "bilder/informatik/i261.svg", info: "Struktogramm, Variablen, Schleifen", zeichen: "<img class=\"weiss\" src=\"bilder/python-logo.png\" alt=\"\">",
  merke: [
    "Variablen speichern Werte, die sich ändern können.",
    "Zählschleife: feste Anzahl. Bedingte Schleife: solange eine Bedingung gilt.",
    "Erst Struktogramm planen, dann programmieren.",
  ],
  beispiel: ["Summe von 1 bis 3", "summe = 0", "for i in 1, 2, 3: summe = summe + i. Ergebnis: 6"],
  aufgaben: [
    ["x = 5, dann x = x + 3. Welchen Wert hat x?", "8", "5 + 3 = 8 wird neu in x gespeichert."],
    ["Du weißt vorher, dass etwas 10-mal laufen soll. Was passt?", ["*Zählschleife", "bedingte Schleife", "Verzweigung"], "Bei fester Anzahl nimmt man die Zählschleife."],
    ["s = 0. Für i = 1 bis 4: s = s + i. Welchen Wert hat s am Ende?", "10", "1 + 2 + 3 + 4 = 10."],
  ],
  videos: [],
},
i262: {
  nr: "2.6.2", titel: "Objektorientierte Softwareentwicklung", info: "Klasse, Objekt, Attribut, Methode", zeichen: "{ }",
  merke: [
    "Klasse: Bauplan. Objekt: ein konkretes Exemplar.",
    "Attribute sind Eigenschaften, Methoden sind Fähigkeiten.",
    "Vererbung: Eine Unterklasse übernimmt Attribute und Methoden der Oberklasse.",
  ],
  beispiel: ["Klasse Hund", "Attribute: name, alter", "Methode: bellen(). Objekt: bello"],
  aufgaben: [
    ["Klasse „Auto“: Was ist „farbe“?", ["Methode", "*Attribut", "Objekt"], "Eine Eigenschaft ist ein Attribut."],
    ["Klasse „Auto“: Was ist „bremsen()“?", ["*Methode", "Attribut", "Klasse"], "Etwas, das das Objekt tun kann, ist eine Methode."],
    ["Wie heißt das Prinzip, bei dem eine Unterklasse alles von der Oberklasse übernimmt?", "Vererbung", "Das nennt man Vererbung."],
  ],
  videos: [],
},
i271: {
  nr: "2.7.1", titel: "Logische Schaltungen", info: "UND, ODER, NICHT, Wahrheitstabellen", zeichen: "1 0 1",
  merke: [
    "UND: 1 nur, wenn beide Eingänge 1 sind.",
    "ODER: 1, wenn mindestens ein Eingang 1 ist.",
    "NICHT: dreht den Wert um.",
  ],
  beispiel: ["A = 1, B = 0", "A UND B = 0", "A ODER B = 1"],
  aufgaben: [
    ["1 UND 0 = ?", "0", "Beide müssten 1 sein."],
    ["NICHT (0 ODER 0) = ?", "1", "0 ODER 0 = 0, umgedreht ergibt das 1."],
    ["Wie viele Zeilen hat die Wahrheitstabelle bei 3 Eingängen?", "8", "2 · 2 · 2 = 8."],
  ],
  videos: [],
},
i272: {
  nr: "2.7.2", titel: "Robotik und eingebettete Systeme", info: "Sensor, Steuerung, Aktor", zeichen: "if … else",
  merke: [
    "Sensoren messen, zum Beispiel Licht oder Abstand.",
    "Der Mikrocontroller verarbeitet die Messwerte.",
    "Aktoren handeln, zum Beispiel Motor, LED oder Summer.",
  ],
  beispiel: ["Automatisches Nachtlicht", "Lichtsensor misst Helligkeit", "Wenn es dunkel ist, schaltet der Controller die LED ein"],
  aufgaben: [
    ["Was ist ein Temperaturfühler?", ["*Sensor", "Aktor", "Programm"], "Er misst etwas, also ist er ein Sensor."],
    ["Was ist ein Motor?", ["Sensor", "*Aktor", "Controller"], "Er bewegt etwas, also ist er ein Aktor."],
    ["Der Roboter soll vor einer Wand stoppen. Welchen Sensor braucht er?", ["Temperatursensor", "Lautsprecher", "*Abstandssensor"], "Der Abstandssensor erkennt das Hindernis."],
  ],
  videos: [],
},
i273: {
  nr: "2.7.3", titel: "Künstliche Intelligenz", bild: "bilder/informatik/i273.svg", info: "Maschinelles Lernen, Daten, Grenzen", zeichen: "KI",
  merke: [
    "Beim maschinellen Lernen findet ein System Muster in Trainingsdaten.",
    "Schlechte oder einseitige Daten führen zu schlechten Ergebnissen.",
    "KI-Texte können falsch sein. Prüfe sie immer nach.",
  ],
  beispiel: ["Bilder von Katzen erkennen", "Viele beschriftete Bilder zum Training", "Mit neuen Bildern testen"],
  aufgaben: [
    ["Woraus lernt ein KI-System beim maschinellen Lernen?", ["aus festen Regeln, die jemand einzeln eintippt", "*aus vielen Beispieldaten", "aus Zufall"], "Es findet Muster in den Trainingsdaten."],
    ["Das Training enthielt nur Bilder von Dackeln. Was passiert bei einem Schäferhund?", ["Er wird sicher erkannt", "*Er wird vielleicht nicht als Hund erkannt", "Das System lernt sofort dazu"], "Einseitige Daten führen zu Fehlern."],
    ["Ein Chatbot nennt dir ein Datum für dein Referat. Was tust du?", ["übernehmen", "*in einer zweiten Quelle prüfen", "abrunden"], "KI-Antworten können überzeugend klingen und falsch sein."],
  ],
  videos: [],
},
i281: {
  nr: "2.8.1", titel: "Computergrafik", bild: "bilder/informatik/i281.svg", info: "Farbmodelle, Raster und Vektor", zeichen: "RGB",
  merke: [
    "RGB: Rot, Grün, Blau für Bildschirme.",
    "CMYK: Cyan, Magenta, Gelb, Schwarz für den Druck.",
    "In RGB ergibt (255, 255, 255) Weiß und (0, 0, 0) Schwarz.",
  ],
  beispiel: ["Farbe Gelb in RGB", "Rot und Grün voll, Blau aus", "(255, 255, 0)"],
  aufgaben: [
    ["Welches Farbmodell nutzt ein Bildschirm?", "RGB", "Rot, Grün und Blau werden als Licht gemischt."],
    ["Welche Farbe ist RGB (0, 0, 0)?", "Schwarz", "Kein Licht ergibt Schwarz."],
    ["Welches Farbmodell nimmt man für den Druck?", ["RGB", "*CMYK"], "Druckfarben sind Cyan, Magenta, Gelb und Schwarz."],
  ],
  videos: [],
},
i282: {
  nr: "2.8.2", titel: "Computeranimation", bild: "bilder/informatik/i282.svg", info: "Einzelbilder, Schlüsselbilder, Tweening", zeichen: "24 fps",
  merke: [
    "Eine Animation besteht aus vielen Einzelbildern (Frames).",
    "Schlüsselbilder legen Anfang und Ende einer Bewegung fest.",
    "Die Bilder dazwischen berechnet der Computer (Tweening).",
  ],
  beispiel: ["3 Sekunden bei 24 Bildern pro Sekunde", "3 · 24", "72 Einzelbilder"],
  aufgaben: [
    ["5 Sekunden bei 25 Bildern pro Sekunde: Wie viele Einzelbilder?", "125", "5 · 25 = 125."],
    ["Was legt Start und Ende einer Bewegung fest?", ["*Schlüsselbild", "Hintergrund", "Tonspur"], "Schlüsselbilder (Keyframes) markieren wichtige Zustände."],
    ["Wer berechnet beim Tweening die Zwischenbilder?", ["die Kamera", "*der Computer", "niemand"], "Der Computer füllt die Lücken."],
  ],
  videos: [],
},
i283: {
  nr: "2.8.3", titel: "Audio und Video", bild: "bilder/informatik/i283.svg", info: "Aufnehmen, schneiden, exportieren", zeichen: "MP3",
  merke: [
    "Abtastrate: Messungen pro Sekunde, bei der CD 44 100 Hz.",
    "Storyboard: Plan mit den einzelnen Szenen.",
    "Nutze nur Musik, für die du die Rechte hast.",
  ],
  beispiel: ["Kurzfilm planen", "Idee und Storyboard", "Drehen, schneiden, exportieren"],
  aufgaben: [
    ["Womit planst du die Szenen eines Films?", ["*Storyboard", "Tabellenblatt", "Abspann"], "Das Storyboard zeigt Szene für Szene."],
    ["MP3 speichert Ton …", ["ohne jeden Verlust", "*verlustbehaftet komprimiert", "nur als Noten"], "MP3 lässt kaum hörbare Anteile weg und spart so Platz."],
    ["Du willst einen Chart-Hit im Schulfilm auf YouTube verwenden. Was brauchst du?", ["nichts, ist ja Schule", "*die Nutzungsrechte", "nur den Namen der Band"], "Musik ist urheberrechtlich geschützt."],
  ],
  videos: [],
},
i284: {
  nr: "2.8.4", titel: "Webdesign", bild: "bilder/informatik/i284.svg", info: "HTML für Inhalt, CSS für Aussehen", zeichen: "&lt;/&gt;",
  merke: [
    "HTML beschreibt den Inhalt, CSS das Aussehen.",
    "Elemente haben Start- und End-Tag: <code>&lt;p&gt;Text&lt;/p&gt;</code>",
    "Eine öffentliche Schulseite braucht Impressum und Datenschutzerklärung.",
  ],
  beispiel: ["Rote Überschrift", "HTML: <code>&lt;h1&gt;Hallo&lt;/h1&gt;</code>", "CSS: <code>h1 { color: red; }</code>"],
  aufgaben: [
    ["Welche Sprache bestimmt das Aussehen einer Webseite?", "CSS", "CSS steht für Cascading Style Sheets."],
    ["Welches Element ist die wichtigste Überschrift?", ["<p>", "*<h1>", "<a>"], "h1 ist die Hauptüberschrift, p ein Absatz, a ein Link."],
    ["Welches Element erzeugt einen Link?", ["*<a>", "<img>", "<li>"], "Das Ziel steht im Attribut href."],
  ],
  videos: [],
},
i285: {
  nr: "2.8.5", titel: "IT-Projekt", bild: "bilder/informatik/i285.svg", info: "Planen, umsetzen, präsentieren", zeichen: "1 → 2 → 3",
  merke: [
    "Phasen: Ziel festlegen, planen, umsetzen, testen, präsentieren.",
    "Meilensteine sind wichtige Zwischenziele mit Termin.",
    "Aufgaben im Team klar verteilen und dokumentieren.",
  ],
  beispiel: ["Projekt „Klassen-Webseite“", "Meilenstein 1: Entwurf fertig", "Meilenstein 2: Seite getestet"],
  aufgaben: [
    ["Wie heißt ein wichtiges Zwischenziel mit Termin?", "Meilenstein", "Meilensteine zeigen, ob ihr im Plan liegt."],
    ["Was kommt zuerst?", ["Testen", "Umsetzen", "*Ziel festlegen"], "Ohne klares Ziel kann man nicht planen."],
    ["Warum testet man vor der Präsentation?", ["*um Fehler zu finden", "um Zeit zu füllen", "um neue Ziele zu setzen"], "So lassen sich Fehler noch rechtzeitig beheben."],
  ],
  videos: [],
},
};

/* KLASSEN: Modulverteilung der Schule. Klasse 6 und 7 für alle, ab Klasse 8 je Zweig (i, ii, iiia, iiib).
   Module, die hier nicht stehen, sind auf der Webseite nicht zu sehen (zurzeit i262, i271 und i272). */
const KLASSEN = {
  "6": ["i11", "i17"],
  "7": ["i12", "i13", "i15", "i18"],
  "8-i": ["i14", "i16", "i19", "i241", "i242", "i285"],
  "8-ii": ["i14", "i16", "i19", "i285"],
  "8-iiia": ["i14", "i16", "i19", "i285"],
  "8-iiib": ["i14", "i16", "i19", "i241", "i242", "i285"],
  "9-i": ["i211", "i221", "i222", "i246", "i284", "i261"],
  "9-ii": ["i211", "i221", "i222", "i251"],
  "9-iiia": ["i211", "i221", "i222", "i251"],
  "9-iiib": ["i211", "i221", "i222", "i251"],
  "10-i": ["i231", "i251", "i273", "i283"],
  "10-ii": ["i231", "i283"],
  "10-iiia": [],
  "10-iiib": ["i281", "i282"],
};

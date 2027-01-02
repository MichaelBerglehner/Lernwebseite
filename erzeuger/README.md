# Erzeuger

Mit diesen Programmen hat Claude die Bilder, Arbeitsblätter, Excel-Dateien und einen Teil der Inhalte erzeugt. Die Webseite braucht sie nicht. Du kannst diesen Ordner einfach ignorieren.

**Achtung:** Ein Erzeuger schreibt seine Dateien komplett neu. Hast du zum Beispiel in `inhalte/informatik/modul-1-6.js` etwas von Hand geändert, geht das verloren, wenn `bau-1-6.py` noch einmal läuft. Deshalb Änderungen vorher auch hier eintragen oder nur noch in `inhalte/` arbeiten.

| Dateien | Was entsteht? |
| --- | --- |
| `veroeffentlichen.py` | Erzeugt nichts, sondern bringt die Branches `Informatik` und `Mathematik` auf die Webseite und führt sie vorher mit `main` zusammen |
| `bau-….py` | Inhalte, QR-Codes und Arbeitsblätter eines Moduls. Die Texte stehen in `modul-….py`, die Tipps in `hilfen.py`. Mit Zahlen dahinter werden nur diese Arbeitsblätter gedruckt, mit `0` gar keines (Module 1.4, 1.6 und 1.9). |
| `training-mathe/m1-….py`, `m2-….py` | Üben für die Mathematikprüfung, eine Datei je Kachel, mit allen Zeichnungen. `gemeinsam.py` enthält die Helfer. |
| `training-mathe/j6-….py`, `g7-….py`, `j8-….py`, `g9-….py` | Üben für den Jahrgangsstufentest in Klasse 6 und 8 und den Grundwissentest in Klasse 7 und 9, eine Datei je Kachel. `g9-1.py` und `g9-6.py` erzeugen zwei Fassungen, eine für Zweig I und eine für Zweig II/III. `winkelbilder.py` zeichnet Dreiecke, Parallelen und Vierecke mit Winkeln. `grund.py` zeichnet Zahlengeraden, Geodreieck, Netze, Körper und Diagramme. `jst.py` enthält die übrigen Helfer: Kurzschreibweisen für Potenzen, Brüche, Vektoren und Determinanten, die Zeichnungen und eine Probe, die jede Lösung nachrechnet. |
| `mathe-figuren.py` | Die Crew in Mathematik, Klasse 5 und 6: Alba Tross, Deka und Ham Ster in je vier Haltungen |
| `mathe-bilder-5.py` | Mathematik, Klasse 5: Seekarte, Kutter, Muscheln, Beutel, Kisten und die Bilder der Kacheln. Braucht `mathe-figuren.py` als Baukasten. Mit Namen dahinter nur diese Bilder. |
| `mathe-bilder-8.py` | Mathematik, Klasse 8, „Dreiecke und Vierecke“: die vierzehn Teile der Bühne, die Bilder der Kacheln und die Dinge neben den Sprechblasen. Mit Namen dahinter nur diese Bilder |
| `mathe-bilder-8-terme.py` | Mathematik, Klasse 8, „Terme und Gleichungen“: der Pausenhof in Teilen, die Bilder der Kacheln und die Dinge neben den Sprechblasen. Braucht `mathe-bilder-8.py` als Baukasten |
| `bilder-mathe-jahrgangsstufentest.py` | Bilder zu „0: Grundwissen“: die Kacheln in Klasse 6 bis 9 und Bilder der Themen |
| `training-it….py` | IT-Training mit Zeichnungen |
| `bilder-….py` | Bilder der Kacheln und Zeichnungen |
| `lernpakete.py`, `lernpaket/` | Lernpakete für ByCS im Ordner [`lernpakete/`](../lernpakete): kleine ZIP-Dateien, die ein Modul im ByCS-Kurs öffnen und dort den Stand speichern |
| `gipfelpass-1-1.py` | Gipfelpass als PDF |
| `word-1-1.js` | Word-Dateien in Modul 1.1 |
| `bilder-1-2.py` | Tiere, Dinge und Titelbilder in Modul 1.2 |
| `bild-blockwerkstatt.py` | Bildschirmfoto der Blockwerkstatt für „Entdecke“ in Modul 1.2, Stunde 2. Nötig, wenn sich ihr Aussehen ändert. |
| `strecke-1-2.py` | Strecke für den Ardubot als PDF |
| `word-1-3.py`, `docx_bau.py` | Startdateien in Modul 1.3 und die fertigen Beispiele, aus denen Bilder werden. `docx_bau.py` baut die Word-Dateien, auch für die Module 2.1.1 und 2.3.1. |
| `bilder-1-3.py` | Modul 1.3: Titelbilder, Erklärbilder und Bilder zum Einfügen in Word (Bühne, Torwand, Schule und andere) |
| `druckstuecke-1-3.py` | „So kann es aussehen“ und Bilder für den Schaukasten in Modul 1.3. Vorher muss `word-1-3.py` laufen. |
| `auftragsmappe-1-3.py` | Auftragsmappe mit Spickzettel als PDF |
| `bilder-1-4.py` | Modul 1.4: Vögel, Erklärbilder und Titelbilder. Braucht `bilder-1-8.py` als Baukasten. |
| `lapbook-1-4.py` | Vorlagen für das Lapbook in Modul 1.4 als PDF. Mit Seitenzahlen dahinter nur eine Probe. |
| `bilder-1-6.py` | Modul 1.6: die Tiere der Bienen-AG, Erklärbilder und Titelbilder. Braucht `bilder-1-9.py` als Baukasten. |
| `bilder-1-6-excel.py` | Modul 1.6: Mauszeiger, Symbole und Programmfenster von Excel |
| `modul-1-6-spiele.py` | Modul 1.6: Aufgaben in den Spielen |
| `bilder-1-9.py` | Modul 1.9: Tiere bei Tag und Nacht, Szenen, Titelbilder und Bilder für die Post-Werkstatt. Braucht `bilder-1-4.py` als Baukasten. |
| `bilder-1-5.py` | Modul 1.5: Gemälde, Beweisstücke, Figuren zum Einfügen und Titelbilder. Braucht `bilder-1-3.py` und `muenchen.py` als Baukasten. |
| `ermittlungsakte-1-5.py` | Ermittlungsakte mit Spickzettel als PDF |
| `bilder-figuren.py` | Die Tiere aus `bilder/figuren`, die links neben den Aufgaben stehen. Braucht `bilder-1-8.py` als Baukasten. Mit Namen dahinter nur diese Bilder. |
| `bilder-1-8.py` | Modul 1.8: Meister Heinz, Bauteile, Geräte, Titelbilder und `js/rechner/bauteile.js`. Braucht `bilder-1-5.py` als Baukasten. Mit Namen dahinter nur diese Bilder. |
| `rollenkarten-1-8.py` | Rollenkarten zum Von-Neumann-Rechner als PDF |
| `bilder-2-1-1.py` | Modul 2.1.1: Pola, Pit, Dora, Alma und Erik, die Eisdiele, Kugeln, Titelbilder und Bilder zum Einfügen in Word. Braucht `bilder-2-8-4-maeuse.py` als Baukasten. Mit Namen dahinter nur diese Bilder. |
| `word-2-1-1.py` | Startdateien in Modul 2.1.1, dazu die fertigen Beispiele und ihre Bilder „So kann es aussehen“. Die fertigen Dateien landen nur in `/tmp/kalte-flosse`, damit prüft `tests/modul-2-1-1.py` den Word-Check. |
| `blaetter-2-1-1.py` | Polas Spickzettel und das Planungsblatt für die Bewerbung als PDF |
| `bilder-2-2-1.py` | Modul 2.2.1: Wiebke, Libby Bell, Dr. Brummer, Richter Zwick, Amei, Kuno und Zenzi, der Gerichtssaal, Beweisstücke, Titelbilder. Braucht `bilder-2-1-1.py` als Baukasten. Mit Namen dahinter nur diese Bilder. |
| `bilder-2-2-2.py` | Modul 2.2.2: Hulda, Hedwig, Hertha, Hannes, Lumi Nös, Falter Ego, Kröte Knete, Grillhild und Amtmann Weberknecht, das Leuchtfest an der Isar, Titelbilder. Braucht `bilder-2-2-1.py` als Baukasten. Mit Namen dahinter nur diese Bilder. |
| `excel-2-2-1.py`, `excel-2-2-2.py`, `excel_bau.py` | Startdateien in den Modulen 2.2.1 und 2.2.2. Die Lösungen landen nur in `/tmp/wiebke` und `/tmp/hulda`, damit prüfen `tests/modul-2-2-1.py` und `tests/modul-2-2-2.py` den Excel-Check. |
| `excelbilder.py` | Bilder „So sieht es fertig aus“ aus den Lösungen |
| `blaetter-2-2-1.py`, `blaetter-2-2-2.py` | Spickzettel zu den Modulen 2.2.1 und 2.2.2 als PDF |
| `bilder-2-3-1.py` | Modul 2.3.1: Abe, Anna, Tabea, Primo, Ulla, Debbie, Phil, Jo, Sören, Bea, Else und Gustl, die Ermittlungswand mit ihren Fundstücken, Zeichnungen zu den Erklärungen und Titelbilder. Braucht `bilder-2-5-1.py` als Baukasten. Mit Namen dahinter nur diese Bilder. |
| `daten-2-3-1.py` | Modul 2.3.1: erfindet die Datenbank zum Fall und schreibt `inhalte/informatik/daten-2-3-1.js`. Prüft danach, ob die Spuren noch eindeutig sind. |
| `serienbrief-2-3-1.py` | Word-Vorlage und Empfängerliste für den Serienbrief in Modul 2.3.1, dazu das Bild „So kann es aussehen“. Der fertige Brief landet nur in `/tmp/abe-serienbrief`, damit prüft `tests/modul-2-3-1.py` den Word-Check. |
| `blaetter-2-3-1.py` | Spickzettel zu Modul 2.3.1 als PDF. Meldet, wenn etwas nicht auf die Seite passt. |
| `zeichnungen-2-4-1.js` | Modul 2.4.1: alle technischen Zeichnungen. Die Maße stehen in `inhalte/informatik/modul-2-4-1.js` bei `TEILE`. |
| `bilder-2-4-1.py` | Modul 2.4.1: Burgi, Mauritz, Konrad, Szenen und Titelbilder. Braucht `bilder-1-8.py` als Baukasten. |
| `zeichenblaetter-2-4-1.py`, `zeichenblaetter-2-4-1.js` | Zeichenblätter und Lösungen in Originalgröße als PDF. Vorher muss `zeichnungen-2-4-1.js` laufen. |
| `druckteile-2-4-1.py`, `druckteile-2-4-2.py`, `druckteile-2-4-6.py` | Teile für den 3D-Drucker (3MF und STL). Prüfen jedes Netz auf Lücken. `druckdatei.py` enthält die Helfer. |
| `bilder-2-4-2.py` | Modul 2.4.2: Filomena, 3D-Modelle, Szenen und Titelbilder. Braucht `bilder-2-4-1.py` als Baukasten. Mit Namen dahinter nur diese Bilder, `befehle` und `koerper` sind die kleinen Zeichen und Modelle. |
| `planungsblaetter-2-4-2.py` | Planungsblätter für Anhänger und Bahnteil in Originalgröße als PDF |
| `bilder-2-4-6.py` | Modul 2.4.6: Edi, sein Erfinderwerk mit Fließband, Szenen und Titelbilder. Braucht `bilder-2-8-5.py` als Baukasten. Mit Namen dahinter nur diese Bilder. |
| `excel-2-4-6.py` | Kalkulation als Excel-Datei in Modul 2.4.6 |
| `bilder-2-5-1.py` | Modul 2.5.1: Annette, Ada, Sven, Ruth, Klaas, Waldemar, Dr. Pichler, Dennis, Pauline, Kurt und Nele, der Meeresgrund, Zeichnungen zu den Erklärungen und Titelbilder. Mit Namen dahinter nur diese Bilder. |
| `blaetter-2-5-1.py` | Spickzettel zu Modul 2.5.1 als PDF. Meldet, wenn etwas nicht auf die Seite passt. |
| `bilder-2-6-1.py` | Modul 2.6.1: Pythia, Hilde, Leon und die anderen Tiere der Reptilienstation, Käfer, Terrarien, Szenen und Titelbilder. Braucht `bilder-2-4-6.py` als Baukasten. Mit Namen dahinter nur diese Bilder. |
| `blaetter-2-6-1.py` | Pythias Spickzettel und das Planungsblatt fürs Projekt als PDF. Der Spickzettel liest `js/python/spickzettel.js`. Bricht ab, wenn etwas nicht auf die Seite passt. |
| `bilder-2-7-3.py` | Modul 2.7.3: Kilian, Bello, Dr. Ferenz, der Professor und alle anderen aus der Hundeschule, der Übungsplatz mit 14 Geräten, Dinge für die Spiele, Zeichnungen zu den Erklärungen und Titelbilder. Braucht `bilder-2-3-1.py` als Baukasten. Mit Namen dahinter nur diese Bilder. |
| `blaetter-2-7-3.py` | Spickzettel zu Modul 2.7.3 als PDF. Meldet, wenn etwas nicht auf die Seite passt. |
| `bilder-2-8-1.py` | Modul 2.8.1: P. Ixel, V. Ektor, Graf Ik und alle anderen von der Pixelalm, die vierzehn Kühe mit ihren Mustern, Almabtrieb, Ebenen und Dinge für die Spiele, Titelbilder. Braucht `bilder-2-8-3.py` als Baukasten. Mit Namen dahinter nur diese Bilder. |
| `bilder-2-8-1-vorschau.py` | Modul 2.8.1: die kleinen Bilder neben den Aufträgen für die Vektorwerkstatt und die Skizze der Kuh. Liest `inhalte/informatik/vorlagen-2-8-1.js`. |
| `bilder-2-8-1-fotos.py` | Fotos und Montagen zum Üben in `bilder/werkstatt/` |
| `blaetter-2-8-1.py` | Spickzettel und Skizzenblatt zu Modul 2.8.1 als PDF. Meldet, wenn etwas nicht auf die Seite passt. |
| `bilder-2-8-2.js` | Modul 2.8.2: alle Faultiere und Hek Tick, als bewegte und als stehende Bilder, der Baum mit dem Kino, Zeichnungen zu den Erklärungen und Titelbilder. Läuft mit Node und benutzt dieselben Puppen wie das Keyframe-Studio. Mit `figuren`, `palast`, `kacheln`, `schritte` oder `buchstaben` dahinter nur dieser Teil. |
| `klang-2-8-2.py` | Modul 2.8.2: zehn Geräusche fürs Trickstudio, alles ausgerechnet. Mit Namen dahinter nur diese Dateien. |
| `blaetter-2-8-2.py` | Spickzettel zu Modul 2.8.2 als PDF. Meldet, wenn etwas nicht auf die Seite passt. |
| `bilder-2-8-3.py` | Modul 2.8.3: Paula und alle anderen vom Filmset, der See mit Seerosen und Leinwand, Standbilder aus den Klipps, Zeichnungen zu den Erklärungen, QR-Codes und Titelbilder. Braucht `bilder-2-3-1.py` als Baukasten. Mit Namen dahinter nur diese Bilder. |
| `klang-2-8-3.py` | Modul 2.8.3: Stimmen, Geräusche und Musik, alles ausgerechnet. Schreibt auch `js/film/klangdaten.js`. Mit Namen dahinter nur diese Dateien. |
| `klipps-2-8-3.py` | Modul 2.8.3: die zehn Klipps als MP4 für das Handy, mit `musik` dahinter die Musikstücke als Video. Vorher muss `klang-2-8-3.py` laufen. |
| `blaetter-2-8-3.py` | Spickzettel und Storyboard-Vorlage zu Modul 2.8.3 als PDF. Meldet, wenn etwas nicht auf die Seite passt. |
| `word-2-8-3.py` | Brief an die Eltern und Einwilligung zum Filmen als Word-Vorlage |
| `bilder-2-8-5.py` | Modul 2.8.5: die vier Erdmännchen, der Bau mit seinen Kammern, Aufträge, Szenen und Titelbilder. Braucht `bilder-2-4-2.py` als Baukasten. Mit Namen dahinter nur diese Bilder. |
| `vorlagen-2-8-5.py` | Vorlagen für Word, Excel und PowerPoint in Modul 2.8.5 |
| `blaetter-2-8-5.py` | Aushänge für die Auftragsbörse und Entwurfsblätter als PDF. Die Texte kommen aus `inhalte/informatik/auftraege-2-8-5.js`. Bricht ab, wenn etwas nicht auf die Seite passt. |
| `bilder-1-7.py`, `muenchen.py` | Zeichnungen von München, Linie 1.7 und Bilder zum Einfügen in PowerPoint |
| `powerpoint-1-7.py` | PowerPoint-Dateien in Modul 1.7 und die Bilder „So kann deine Folie aussehen“ |
| `reiseheft-1-7.py` | Reiseheft als PDF |
| `bilder-2-8-4-maeuse.py` | Modul 2.8.4: Justina, Flitz, Klecks, Ohrlando, Krümel und Kater Ex, Rakete, Himmel und Titelbilder. Braucht `bilder-2-6-1.py` als Baukasten. Mit Namen dahinter nur diese Bilder. |
| `bilder-2-8-4.py`, `bilder-2-8-4-sammlung.py`, `bilder-2-8-4-vorschau.py` | Modul 2.8.4: Zeichnungen in den Stunden, Bildersammlung für eigene Webseiten, kleine Bilder der fertigen Seiten neben den Aufträgen |
| `blaetter-2-8-4.py` | Arbeitsblätter in Modul 2.8.4 und die kleinen Bilder davon. Titel und Schritt kommen aus `inhalte/informatik/modul-2-8-4.js`. Ändert sich dort die Reihenfolge, bitte neu starten. Mit Zahlen dahinter nur diese Kapitel. |
| `probepruefung-2-8-4.py` | Probeprüfung als ZIP und PDF |
| `medien-2-8-4.py` | Countdown und Raketenstart |
| `schriftformen.py`, danach `schriftformen-bereinigen.js` | Umrisse der Schriften für die Vektorwerkstatt |
| `zeichnen_….py`, `schreiben.py`, `bauen.py`, `ort.py`, `rechenblatt.js` | Helfer für die anderen Programme |

Aufruf im Ordner der Webseite, zum Beispiel:

```
python3 erzeuger/bilder-spiele.py
python3 erzeuger/training-mathe/m2-4.py
```

Nötig sind Python 3 mit `opencv-python`, `numpy`, `Pillow`, `fonttools`, `openpyxl`, `python-docx`, `python-pptx`, `playwright`, dazu Google Chrome, Node und LibreOffice. Die Pfade sind für Linux eingetragen.

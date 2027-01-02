# Tests

Diese Programme bedienen die Webseite automatisch und melden, wenn etwas nicht stimmt. Die Webseite selbst braucht sie nicht.

| Datei | Was wird geprüft? |
| --- | --- |
| `alle-aufgaben.py` | jede Aufgabe in Mathematik und Informatik mit leerer, falscher und richtiger Antwort, dazu Pfeile und Schlösser |
| `seiten-passen.py` | Passt jede Seite auf den Bildschirm? Sieben Größen vom Handy bis zum großen Monitor |
| `text-im-kasten.py` | Ragt irgendwo ein Wort über den Rand seines Kastens? Sechs Größen, mit `NUR=i18` davor nur dieses Modul |
| `mathe-uebungen.js` | rechnet die Übungen mit drei Stufen in Mathematik nach, jede Stufe 3000 Mal mit eigenem Rechenweg. Dauert Sekunden: `node tests/mathe-uebungen.js` |
| `mathe-5-nat.py` | Mathematik, Klasse 5, „Natürliche Zahlen“: spielt alle fertigen Kacheln durch, zuerst mit Fehlern, dann richtig. Dazu Seekarte, Sterne und Merken. Mit Zahlen dahinter nur diese Kacheln, mit `1024x690` in dieser Bildschirmgröße, mit `bilder` gibt es Bilder. |
| `mathe-8-dv.py` | Mathematik, Klasse 8 II/III, „Dreiecke und Vierecke“: dasselbe für die Bühne, die Werkstätten und das Zeichenbrett. Mit `1180x746` auf dem iPad, mit `safari` rechnet der Browser wie ältere iPads |
| `mathe-8-te.py` | dasselbe für „Terme und Gleichungen“: Pausenhof, Werkstätten, Terme eintippen. Was beide brauchen, steht in `mathe_8.py` |
| `mathe-uebungen-8.js` | rechnet die Übungen zu Dreiecken und Vierecken nach, Zeichnungen über ihre Punkte: `node tests/mathe-uebungen-8.js` |
| `mathe-terme.js` | rechnet die Übungen mit Termen, Extremwerten und Gleichungen nach, dazu jede Gleichung mit Variablen in den Texten: `node tests/mathe-terme.js`. Mit `liste` dahinter zeigt es alle Gleichungen aus den Texten mit ihrer Lösung |
| `mathe-geo.js` | prüft die Rechnungen in `js/mathe/geo.js`: Dreiecke, Vierecke, Schnittpunkte, Spiegelbilder |
| `mathe_hand.py` | kein eigener Test, sondern die Handgriffe für alle Mathematik-Stunden: bedient Aufgaben, Videos, Hefteinträge und Selbsttest wie ein Kind |
| `mathe-jahrgangsstufentest.py` | Seiten zu „0: Grundwissen“, zum Beispiel `seite=6`: alle echten Tests mit Punkten, Noten, Erklärungen, Videofenster und Merken, dazu jede Übungsaufgabe mit falscher und richtiger Antwort. Mit `tests`, `ueben` oder Zahlen dahinter nur dieser Teil, mit `1024x690` in dieser Bildschirmgröße. |
| `pruefungstraining.py` | Üben für die Abschlussprüfungen: jede Auswahl und jede Aufgabe mit falscher und richtiger Antwort, dazu Hilfen und Fahnen |
| `pruefung-it-bedienen.py` | Python, Netzwerk, Datenbank und Excel-Formeln im IT-Training |
| `loesungsvideos.py` | alle Fenster mit Lösungsvideos, alle Knöpfe und Links |
| `alle-spiele.py`, `spiel-training.py` | alle Lernspiele komplett durchgespielt |
| `tippberg.py` | spielt alle Level in Modul 1.1, prüft Spielstand, Fehlerzählung und Tipptest |
| `bloecke.js` | rechnet alle Musterlösungen in Modul 1.2 nach, dazu Minuten, Tipps und Bilder. Schnell, ohne Browser. |
| `blockwerkstatt.py` | spielt alle Aufgaben der Blockwerkstatt im Browser durch, auch das eigene Spiel. Mit Zahlen dahinter nur diese Stunden, zum Beispiel `3 10`. |
| `blockpruefung.py` | Prüfungsmodus der Blockwerkstatt mit einer Beispielprüfung: Fragen, Programme, Neuladen, Speichern, Uhr, beschädigte Dateien, sieben Bildschirmgrößen |
| `test-oeffnen.py` | Seite `test.html`: öffnet eine Beispieldatei, erkennt falsche Dateien, fünf Bildschirmgrößen. Mit dem Namen einer echten Prüfungsdatei dahinter öffnet es auch diese |
| `bildpruefung.py` | Prüfungsmodus von Vektorwerkstatt und Pixelwerkstatt mit einer Beispielprüfung: Fragen, Bilder, Neuladen, Speichern, veränderte Dateien, vier Bildschirmgrößen |
| `ardubot.py` | übersetzt das Grundprogramm für einen nachgebauten Ardubot (`ardubot/`), vergleicht ihn mit der Arena und prüft Verbinden, Übertragen, Einstellen und die Dateien für die Arduino IDE. Ersetzt keinen Versuch mit einem echten Roboter. |
| `modul-1-3.py` | Word-Check in Modul 1.3 mit fertigen, unfertigen und anders gespeicherten Word-Dateien, alle Werkzeuge, alle Level, Code, Schaukasten und Urkunde. Vorher einmal `python3 erzeuger/word-1-3.py` starten. |
| `modul-1-5.py` | alle Aufträge und Spiele in Modul 1.5, dazu Museumssaal, Akte, Code und Urkunde. Mit Zahlen dahinter nur diese Stunden, zum Beispiel `9 11`. |
| `modul-1-7.py` | Folien-Check in Modul 1.7 mit fertigen und unfertigen PowerPoint-Dateien, alle Werkzeuge, Uhr, Stempel und Urkunde (die Lösungen stehen in `loese-1-7.js`) |
| `modul-1-8.py` | alle Spiele in Modul 1.8, zuerst mit Fehlern, dann richtig, dazu Werkbank, Code, Einschalten und Gesellenbrief. Mit Zahlen dahinter nur diese Stunden (die Lösungswege stehen in `loese-1-8.js` und `loese-dateien.js`). |
| `modul-2-1-1.py` | Modul 2.1.1: alle Spiele, zuerst mit einem Fehler, dann richtig, dazu Zeiten, Tipps, der Word-Check mit fertigen, unfertigen und fehlerhaften Dateien und der PDF-Check. Mit Zahlen dahinter nur diese Kapitel, mit `texte` oder `word` nur dieser Teil. Vorher einmal `python3 erzeuger/word-2-1-1.py` starten. |
| `modul-2-2-1.py` | Modul 2.2.1: alle Spiele, zuerst mit einem Fehler, dann richtig, dazu Zeiten, Tipps, der Rechenkern und der Excel-Check mit Lösungen, Startdateien, anderen richtigen Wegen und typischen Fehlern. Mit Zahlen dahinter nur diese Kapitel, mit `texte` oder `excel` nur dieser Teil. Vorher einmal `python3 erzeuger/excel-2-2-1.py` starten. |
| `modul-2-2-2.py` | Modul 2.2.2: dasselbe für die 13 Spiele und die Excel-Dateien vom Leuchtfest. Vorher einmal `python3 erzeuger/excel-2-2-2.py` starten. |
| `excelhilfe.py` | gemeinsame Helfer für `modul-2-2-1.py`, `modul-2-2-2.py`, `modul-2-3-1.py`, `modul-2-5-1.py`, `modul-2-7-3.py`, `modul-2-8-1.py`, `modul-2-8-2.py` und `modul-2-8-3.py`, allein tut die Datei nichts |
| `modul-2-3-1.py` | Modul 2.3.1: rechnet jede Aufgabe in der Datenwerkstatt mit ihrer Lösung nach, arbeitet danach alle von Hand durch und spielt alle Spiele, zuerst mit einem Fehler, dann richtig. Dazu der Serienbrief in Word und die Seite „Datenwerkstatt“ mit Beispielen, Dateien und CSV. Mit Zahlen dahinter nur diese Kapitel, mit `texte`, `werkstatt`, `spiele`, `word` oder `frei` nur dieser Teil, mit `1024x690` in dieser Bildschirmgröße. Vorher einmal `python3 erzeuger/serienbrief-2-3-1.py` starten. |
| `daten.js` | die Datenbank hinter der Datenwerkstatt ohne Browser: Tabellen, Datentypen, Schlüssel, SQL, Fehlermeldungen, Baukasten, CSV und jedes Beispiel auf dem Spickzettel. Dauert Sekunden: `node tests/daten.js` |
| `modul-2-4-1.py` | alle Spiele in Modul 2.4.1 mit der Maus, die Rechnung mit den Körpern, die Murmelbahn mit verschieden vielen Teilen und die Dateien für den 3D-Drucker. Mit Zahlen dahinter nur diese Stunden, mit `1024x690` in dieser Bildschirmgröße. |
| `modul-2-4-2.py` | alle Spiele in Modul 2.4.2 mit der Maus, Rauminhalt aller Teile, Modell-Check mit richtigen und falschen Dateien, Werkbank, Murmelrennen und Druckdateien. Mit Zahlen dahinter nur diese Stunden, mit `check`, `werkbank`, `rennen` oder `druck` nur dieser Teil. |
| `modul-2-4-6.py` | Modul 2.4.6: Eine erfundene Schülerin arbeitet alle 14 Stunden durch, füllt ihre Produktakte aus, speichert und öffnet sie. Dazu beschädigte Dateien, Ausdruck und Plakate, der Druck-Check, Excel-Tabelle und Druckteile. Mit Zahlen dahinter nur diese Stunden, mit `akte`, `modell` oder `dateien` nur dieser Teil. |
| `modul-2-5-1.py` | Modul 2.5.1: rechnet jede Aufgabe im Netzlabor mit ihrer Lösung nach, löst danach alle Labore von Hand mit Maus und Tastatur und spielt alle Spiele durch, zuerst mit einem Fehler, dann richtig. Dazu die Seite „Netzlabor“ mit Beispielen, Dateien und Störungen. Mit Zahlen dahinter nur diese Kapitel, mit `texte`, `labor`, `spiele` oder `frei` nur dieser Teil, mit `1024x690` in dieser Bildschirmgröße. |
| `netz.js` | die Simulation hinter dem Netzlabor ohne Browser: Adressen, ARP, Router, DHCP, DNS, Webseiten, E-Mail, Befehle, Beispiele und Störungen. Dauert Sekunden: `node tests/netz.js` |
| `python-werkstatt.py` | Macht die Python-Werkstatt dasselbe wie das echte Python? Rund 1600 Programme aus `python-programme.txt` und 1500 zufällige laufen in beiden. Dazu die Seite „Python-Werkstatt“ mit allen Beispielen, Links, Merken und sechs Bildschirmgrößen. Mit `programme`, `zufall 7` oder `seite` nur dieser Teil. |
| `modul-2-6-1.py` | Modul 2.6.1: Ein erfundener Schüler arbeitet alle 14 Stunden durch, zuerst mit Fehlern, dann mit der Musterlösung. Dazu Projektmappe, Merken und Haltepunkte. Mit Zahlen dahinter nur diese Stunden. Mit `texte` nur Zeiten, Tipps und Musterlösungen, das dauert Sekunden. |
| `modul-2-7-3.py` | Modul 2.7.3: baut jede Lösung im KI-Labor ein und prüft, ob damit alle Ziele stimmen, arbeitet danach die Programme von Hand mit Maus und Tastatur durch und spielt alle Spiele, zuerst mit einem Fehler, dann richtig. Dazu die Seite „KI-Labor“ mit allen Programmen und Dateien. Mit Zahlen dahinter nur diese Kapitel, mit `texte`, `loesungen`, `hand`, `spiele` oder `frei` nur dieser Teil, mit `1024x690` in dieser Bildschirmgröße. |
| `ki.js` | die Programme hinter dem KI-Labor ohne Browser: Bauernschach, Lernen mit Leckerli, Stöckchen-Garten, Regeln, Entscheidungsbäume, Gruppen, Neuronen, Sprache, dazu alle Zahlen in den Aufgaben und auf dem Spickzettel. Dauert Sekunden: `node tests/ki.js` |
| `modul-2-8-1.py` | Modul 2.8.1: alle Spiele mit Maus und Tastatur, zuerst mit einem Fehler, dann richtig, dazu Zeiten, Tipps und Angaben. Kommen die Bilder aus den Werkstätten auf die Kühe? Lässt sich die Ausstellungstafel ausfüllen, speichern, öffnen und drucken? Mit Zahlen dahinter nur diese Kapitel, mit `texte`, `kuehe` oder `tafel` nur dieser Teil. |
| `modul-2-8-2.py` | Modul 2.8.2: baut jede Lösung im Trickstudio ein und prüft, ob damit alle Ziele stimmen, arbeitet danach alles von Hand mit Maus und Tastatur durch, auch mit einer falschen Kamera und einem falschen Mikrofon, und spielt alle Spiele, zuerst mit einem Fehler, dann richtig. Ein erfundenes Team füllt die Trickmappe aus. Die gespeicherten Filme, GIFs und Projekte liest zum Schluss ein fremdes Programm (`ffprobe`). Dazu die Seite „Trickstudio“ und die Premiere. Mit Zahlen dahinter nur diese Kapitel, mit `texte`, `loesungen`, `hand`, `spiele`, `mappe`, `dateien` oder `frei` nur dieser Teil. Echte Tablets, Safari und einen echten Dreh ersetzt der Test nicht. |
| `trick.js` | das Trickstudio ohne Browser: Zwischenbilder, Übergänge, Schneiden, GIF und ZIP, dazu alle Zahlen in den Aufgaben. Dauert Sekunden: `node tests/trick.js` |
| `modul-2-8-3.py` | Modul 2.8.3: baut jede Lösung im Filmstudio ein und prüft, ob damit alle Ziele stimmen, arbeitet danach alles von Hand mit Maus und Tastatur durch und spielt alle Spiele, zuerst mit einem Fehler, dann richtig. Ein erfundenes Team füllt die Filmmappe aus, und der Film-Check bekommt einen guten und einen schlechten Film. Dazu die Seiten „Filmstudio“ und „Drehmaterial“. Mit Zahlen dahinter nur diese Kapitel, mit `texte`, `loesungen`, `hand`, `spiele`, `mappe`, `check`, `stille` oder `frei` nur dieser Teil. Echte Handys, Safari, CapCut und ein echtes Mikrofon ersetzt der Test nicht. |
| `film.js` | das Filmstudio ohne Browser: Klipps, Randlochung, Filter, Pegel, ob sich jede verlangte Einstellung einstellen lässt, Dateigrößen und alle Zahlen in den Aufgaben. Dauert Sekunden: `node tests/film.js` |
| `modul-2-8-4.py` | Modul 2.8.4: alle Spiele mit den Mäusen, zuerst mit einem Fehler, dann richtig, dazu Zeiten, Tipps und Angaben. Mit Zahlen dahinter nur diese Kapitel, mit `texte` geht es in Sekunden. |
| `modul-2-8-5.py` | Modul 2.8.5: Ein erfundenes Team arbeitet alle 14 Stunden durch, füllt seine Projektmappe aus, speichert und öffnet sie. Dazu beschädigte Dateien, der Ausdruck, alle Formen aus dem Prägewerk, Vorlagen und Links. Mit Zahlen dahinter nur diese Stunden, mit `mappe`, `praegewerk` oder `dateien` nur dieser Teil. |
| `lernstand.py` | Merkt sich die Webseite angefangene Stunden nur mit Häkchen? Funktionieren die Lernpakete für ByCS? Dafür gibt es eine nachgebaute Lernplattform. Mit `bilder` dahinter entstehen Bilder, mit `i261` ist am Ende nur dieses Modul dran. |
| `geschichten.py` | alle Spiele in den Modulen 1.4, 1.6 und 1.9, zuerst mit Fehlern, dann richtig, dazu Übersicht, Code, Merken und Urkunde, auch in den Modulen 2.1.1, 2.2.1, 2.2.2, 2.3.1, 2.4.1, 2.4.2, 2.4.6, 2.5.1, 2.6.1, 2.7.3, 2.8.1, 2.8.2, 2.8.3, 2.8.4 und 2.8.5. Mit `1.4 bilder` dahinter gibt es Bilder von jedem Spiel (die Lösungswege stehen in `loese-geschichten.js`). |
| `vektor-und-pixelwerkstatt.py` | alle Aufträge für die Vektorwerkstatt und die Pixelwerkstatt in Modul 2.8.1, mit der Maus gezeichnet. Mit Zahlen dahinter nur diese Kapitel. |
| `webwerkstatt.py` | alle Aufträge in Modul 2.8.4, einen nach dem anderen. Die Lösungen stehen in `loesungen-2-8-4.json`. Mit Zahlen dahinter nur diese Kapitel. |
| `test-….js` | Rechenteile einzeln: Antworten, Excel-Formeln, Python, Netzwerk, Datenbankabfragen |
| `vorher-nachher.py` | vergleicht jede Seite mit einer früheren Fassung und meldet jeden Unterschied |

Aufruf im Ordner der Webseite, zum Beispiel:

```
python3 tests/alle-aufgaben.py
node tests/test-antworten.js
```

Vergleich mit einer früheren Fassung:

```
git worktree add /tmp/frueher c5b7064
python3 tests/vorher-nachher.py /tmp/frueher .
```

Nötig sind Python 3 mit `playwright`, `Pillow` und `python-pptx`, Google Chrome und Node, für `ardubot.py` auch `g++`.

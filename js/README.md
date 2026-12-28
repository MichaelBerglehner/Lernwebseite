# Programme

Diese Dateien machen aus den Inhalten die fertigen Seiten. Oben in jeder Datei steht, was sie tut und welche Angaben sie versteht.

| Ordner | Wofür? |
| --- | --- |
| `lernen/` | Kacheln, Aufgaben und Seitenansicht für Mathematik, Informatik und das Prüfungstraining |
| `werkzeuge/` | kleine Werkzeuge in den Kacheln, zum Beispiel Morse-Übersetzer oder Box-Modell, eine Datei je Modul |
| `pruefungen/` | Seite „Abschlussprüfungen“ mit Lösungsvideos und besonderen Aufgaben im Training |
| `spiele/` | die acht Lernspiele, eine Datei je Spiel |
| `werkstatt/` | Vektorwerkstatt, Pixelwerkstatt und Webwerkstatt |

## lernen

| Datei | Aufgabe |
| --- | --- |
| `lernen.js` | baut `mathe.html` und `informatik.html` auf: Klassenauswahl und Kacheln |
| `folien.js` | zeigt eine Kachel Seite für Seite: Pfeile, Hilfe-Knopf, oben der Berg mit dem Fortschritt |
| `stunde.js` | macht aus den Schritten einer Stunde Seiten, zum Beispiel Lückentext, Tabelle, Fehlersuche |
| `fragen.js` | zeichnet und prüft einzelne Aufgaben |
| `antworten.js` | vergleicht Antworten: Zahlen, Brüche, Punkte, Terme, Funktionsgleichungen, auch wenn sie anders geschrieben sind |
| `codefarben.js` | färbt HTML und CSS in den Lerntexten ein |

## pruefungen

| Datei | Aufgabe |
| --- | --- |
| `pruefungen.js` | baut `pruefungen.html` auf: Countdown, Ablauf, echte Prüfungen, Fenster mit den Lösungsvideos |
| `pruef-schritte.js` | Programme schreiben, Datenbankabfragen stellen, Punkte zählen |
| `pruef-werkzeuge.js` | bewegliche Zeichnungen, zum Beispiel das Dreieck zwischen Parabel und Gerade |
| `python.js` | ein kleines Python für den Browser, erklärt Fehler auf Deutsch |
| `formeln.js` | rechnet Excel-Formeln nach und merkt, wenn Dollarzeichen fehlen |
| `netz.js` | Netzwerke zum Reparieren mit IP-Adresse, Subnetzmaske, Gateway und DNS-Server |

## spiele

`spiele.js` ist der Rahmen mit Übersicht und Tastenfeld. `aufgaben.js` enthält alle Zufallsaufgaben für das 10-Minuten-Training.

**Aufgabe ändern:** In `aufgaben.js` nach dem Kürzel suchen, zum Beispiel `rabatt`. Bei `f` steht die Frage, bei `a` die Lösung, bei `h` der Tipp und bei `l` der Lösungsweg. `z(2, 9)` ist eine Zufallszahl von 2 bis 9.

**Mars-Rover:** Oben in `rover.js` steht jede Karte als kleines Textbild. `#` ist ein Fels, `*` ein Kristall, `>` der Rover.

**Tipptrainer:** Die Übungen stehen oben in `tippen.js`.

## werkstatt

| Datei | Aufgabe |
| --- | --- |
| `werkstatt.js` | gemeinsamer Rahmen: Menüs, Auftragsleiste, Speichern |
| `vektor.js`, `pfade.js`, `schriftformen.js` | Vektorwerkstatt, ähnlich wie Inkscape, mit Kurvenrechnung und Umrissen der Schriften |
| `pixel.js` | Pixelwerkstatt, ähnlich wie GIMP |
| `web.js`, `webcode.js` | Webwerkstatt: HTML und CSS schreiben, Fehler finden, als ZIP speichern |

**Leistungsnachweis in der Webwerkstatt:** Öffnet man eine ZIP-Datei, in der `pruefung.json` steckt, zeigt die Webwerkstatt die Aufgaben daraus und blendet alle Hilfen aus. Der Aufbau steht oben in `web.js`.

## Gut zu wissen

- Die Seiten laden die Dateien in einer festen Reihenfolge, sie steht unten in jeder HTML-Datei.
- Hinter jedem Namen steht dort eine Versionsnummer, zum Beispiel `?v=35`. Zählt man sie überall hoch, holen sich alle Browser sofort die neue Fassung. Ohne das dauert es bis zu zehn Minuten.
- Nichts wird auf dem Gerät gespeichert oder verschickt. Videos von YouTube laden erst nach einem Klick.

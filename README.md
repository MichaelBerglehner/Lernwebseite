# Lernwebseite

Kostenlose Lernwebseite für Mathematik und Informatik an der Realschule in Bayern.

**Online:** https://michaelberglehner.github.io/Lernwebseite/

## Dateien

| Datei | Inhalt |
| --- | --- |
| `index.html` | Titelseite mit Logo, Comiczeichnung der Schule und Kacheln |
| `mathe.html` | Mathematik: Klassenauswahl, Themen und Aufgaben |
| `mathe-inhalte.js` | Texte, Aufgaben und Video-Links für Mathematik. Oben in der Datei steht, wie sie aufgebaut ist. |
| `informatik.html` | Informatik: Klassenauswahl und Themen |
| `informatik-inhalte.js` | Texte, Aufgaben und Video-Links für Informatik, gleicher Aufbau wie bei Mathematik |
| `lernen.css` und `lernen.js` | Aussehen und Funktionen, die beide Fachseiten gemeinsam nutzen |
| `spiele.html`, `spiele.js` und `spiele.css` | Lernspiele: Übersicht, Rahmen und Aussehen |
| `spiele/` | Jedes Spiel hat eine eigene Datei: `training.js` (10-Minuten-Training), `duell.js` (Kopfrechen-Duell), `nuss.js` (Zahlenstrahl), `winkel.js` (Winkel schätzen), `sterne.js` (Geraden und Parabeln), `rover.js` (Programmieren), `binaer.js` (Binärzahlen), `tippen.js` (Zehnfingersystem). In `aufgaben.js` stehen alle Zufallsaufgaben für das Training und ganz unten, welche in welcher Klasse vorkommen. |
| `pruefungen.html` und `pruefungen.js` | Abschlussprüfungen: Auswahl, Termin mit Countdown, Ablauf, echte Prüfungen und das Fenster mit den Lösungsvideos |
| `pruefung-inhalte.js` | Texte, Termine und Links der Abschlussprüfungen. Hier trägst du jedes Jahr den neuen Termin ein. |
| `pruefung-videos.js` | Lösungsvideos (YouTube) und Lösungswege zum Lesen (serlo.org) zu jeder Mathematikprüfung ab 2020. Hier kommen neue Jahrgänge und neue Videos dazu. |
| `pruefung-m1.js` und `pruefung-m2.js` | Prüfungstraining Mathematik I und Mathematik II/III: je sieben Kacheln mit etwa 45 Minuten. Jede Aufgabe steht in einer Zeile: Frage, Lösung, Lösungsweg, Tipps. |
| `pruefung-it.js` | Prüfungstraining für die freiwillige IT-Prüfung: eine Kachel für jedes der sechs Module. Ganz oben stehen die Tabellen für die Abfragen und die Excel-Aufgaben. |
| `pruef-schritte.js` | Neue Arten von Seiten im Training: Programme schreiben, Datenbankabfragen stellen, Punkte zählen |
| `python.js` | Ein kleines Python für den Browser. Es führt Übungsprogramme aus, prüft sie und erklärt Fehler auf Deutsch. |
| `formeln.js` | Prüft Excel-Formeln: Es rechnet sie in jeder Zelle nach und merkt, wenn Dollarzeichen fehlen oder Zahlen abgetippt sind. |
| `netz.js` | Kleine Netze zum Reparieren: Der Weg eines Pakets wird mit IP-Adresse, Subnetzmaske, Gateway und DNS-Server nachgerechnet. |
| `pruef-werkzeuge.js` | Bewegliche Zeichnungen im Prüfungstraining, zum Beispiel das Dreieck zwischen Parabel und Gerade |
| `fragen.js` | Zeichnet und prüft einzelne Aufgaben. Oben in der Datei steht, wie man Lösungen schreibt, zum Beispiel `"§≈5,39\|cm"` für eine gerundete Zahl mit Einheit. |
| `antworten.js` | Prüft Antworten in den Spielen und beim Prüfungstraining: Zahlen, Brüche, Punkte und Vektoren, Terme und Funktionsgleichungen mit Potenzen und Logarithmen, auch wenn sie anders geschrieben sind |
| `impressum.html` | Impressum |
| `datenschutz.html` | Datenschutzerklärung |
| `arbeitsblaetter/` | Die Arbeitsblätter als PDF und die QR-Codes dazu. Eigenes Blatt: PDF mit demselben Namen hier hochladen, dann bleiben Link und QR-Code gleich. |
| `uebung/` | Die Probeprüfung zu Modul 2.8.4: Prüfungsdatei (ZIP) und Musterlösung (PDF). Die Angabe liegt bei den Arbeitsblättern. In `uebung/pruefung/` liegen die Word-, Excel- und PDF-Dateien für das Training zur IT-Prüfung. |
| `excel/` | Die Übungsdateien für Modul 1.6 zum Herunterladen. Gelbe Zellen werden grün, wenn das Ergebnis stimmt. |
| `werkstatt/` | Programme, mit denen Claude Bilder, Stunden und Arbeitsblätter erzeugt. Für die Webseite selbst nicht nötig. |
| `folien.js` | Zeigt den Inhalt jeder Kachel Seite für Seite: eine Aufgabe pro Bildschirm, Pfeile links und rechts, oben der Berg mit dem Fortschritt. |
| `stunde.js` | Baut die Unterrichtsstunden in Informatik aus Schritten: Lesetext, Lückentext, Zuordnung, Tabelle, Freitext, Fehlersuche, Zeichenprogramm, Webwerkstatt. Oben in der Datei stehen alle Arten. |
| `werkzeuge.js` | Die Werkzeuge zum Ausprobieren, zum Beispiel Morse-Übersetzer, Pixelbild, Post-Werkstatt, Farbcodes, Box-Modell und die Geschichten zum Entscheiden. |
| `werkstatt.html` | Webwerkstatt, Vektorwerkstatt und Pixelwerkstatt ohne Aufträge, zum freien Arbeiten |
| `web.js` und `web.css` | Die Webwerkstatt (Modul 2.8.4): HTML und CSS schreiben, die Seite sofort sehen, als ZIP-Datei speichern und wieder öffnen |
| `webcode.js` | Der Prüfer der Webwerkstatt: Er findet Fehler in HTML und CSS und erklärt sie auf Deutsch. |
| `webvorlagen.js` | Startseiten und Ziele für die Aufträge in der Webwerkstatt, die Beispiel-Webseite und die Liste der Bildersammlung |
| `codefarben.js` | Färbt HTML und CSS in den Lerntexten ein |
| `vektor.js` | Die Vektorwerkstatt (Modul 2.8.1): Zeichenprogramm für Vektorgrafiken, ähnlich wie Inkscape |
| `pixel.js` | Die Pixelwerkstatt (Modul 2.8.1): Bildbearbeitung, ähnlich wie GIMP |
| `werkstatt.js` und `werkstatt.css` | Rahmen und Aussehen, die alle drei Programme gemeinsam nutzen: Menüs, Auftragsleiste, Speichern |
| `vorlagen.js` | Startbilder, Schablonen und Ziele für die Aufträge in Vektorwerkstatt und Pixelwerkstatt |
| `pfade.js` und `schriftformen.js` | Rechnen mit Kurven und Umrisse der Schriften für die Vektorwerkstatt |
| `bilder/werkstatt/` | Fotos und Skizzen zum Üben, mit Quellenangaben |
| `bilder/web/` | Die Zeichnungen der Bildersammlung für eigene Webseiten |
| `medien/` | Countdown (Ton) und Raketenstart (Film) für Modul 2.8.4, beide selbst erzeugt |
| `bilder/informatik/` | Bilder der Kacheln in Informatik. Welches Modul in welcher Klasse steht, legst du unten in `informatik-inhalte.js` bei `KLASSEN` fest. |
| `bilder/pruefung/` | Zeichnungen und Titelbilder im Prüfungstraining, erzeugt mit den Programmen `ap_m1.py`, `ap_m2.py`, `ap_it.py` und `bilderap.py` im Ordner `werkstatt` |
| `bilder/spiele/` | Bilder der Lernspiele und das Eichhörnchen |
| `bilder/mathe/` | Bilder der Kacheln in Mathematik. Eigenes Bild: Datei hier hochladen und in `mathe-inhalte.js` bei `bild` den Namen eintragen. |
| `bilder/` | Bilder, zurzeit die Logos von Python (Marke der Python Software Foundation) und Scratch (Marke der Scratch Foundation) |
| `schriften/` | Schriftarten der Seite mit Lizenzen |
| `.nojekyll` | Leere Datei. Sie sorgt dafür, dass GitHub die Seiten unverändert anzeigt. Bitte nicht löschen. |

Es gibt kein Programm, das vorher laufen muss: Was in den Dateien steht, ist genau das, was online erscheint.

## Selbst etwas ändern

1. Hier auf GitHub die Datei anklicken, zum Beispiel `index.html`.
2. Oben rechts auf den Stift klicken („Edit this file“).
3. Text ändern und auf **Commit changes** klicken.
4. Ein bis zwei Minuten warten und die Webseite neu laden.

Mit Strg + F findest du in `index.html` schnell die richtige Stelle:

| Das möchte ich ändern | Danach suchen |
| --- | --- |
| Überschrift | `<h1>` |
| Zeile unter der Überschrift | `class="unter"` |
| Größe von Überschrift und Logo | `--k` |
| Kacheln | `id="kacheln"` |
| Farben der Kacheln | `.blau`, `.gruen`, `.orange` und `.lila` |
| Logo | `class="logo"` |
| Zeichnung der Schule | `class="schule"` |
| Eichhörnchen auf dem Ahorn | `<!-- Eichhörnchen -->` |

Die Titelseite passt sich der Bildschirmhöhe an, damit man nicht scrollen muss. Längere Texte in den Kacheln machen die Zeichnung der Schule kleiner.

Farben in den Kacheln: In `lernen.css` stehen bei `--ton` die Farben der linken Spalte (zum Beispiel Gelb für das Arbeitsblatt, Grün für „Löse“).

Tipps ändern: In `informatik-inhalte.js` steht bei jedem Schritt `hilfe: [ … ]`. Jede Zeile ist ein Tipp, sie erscheinen nacheinander. Zusatzaufgaben erkennst du an `zusatz: "Für Schnelle"`.

Video austauschen: In `informatik-inhalte.js` nach `art: "video"` suchen und bei `url` die neue Adresse eintragen. Auch `quelle` und `fragen` anpassen.

Aufträge in der Vektorwerkstatt oder Pixelwerkstatt ändern: In `informatik-inhalte.js` nach `art: "vektor"` oder `art: "pixel"` suchen. Bei `auftraege` steht je Auftrag der Text bei `t` und die Hilfe bei `tipp`. Bei `p` steht, was das Programm prüft. Lässt du `p` weg, hakt man den Auftrag selbst ab.

Aufträge in der Webwerkstatt ändern: Es geht genauso, such nach `art: "web"`. Welche Bedingungen bei `p` möglich sind, steht oben in `web.js`. Bei `start` steht, mit welcher Seite es losgeht, bei `ziel`, wie sie am Ende aussehen soll. Beide findest du unter diesem Namen in `webvorlagen.js`.

Leistungsnachweis in der Webwerkstatt: Öffnet man eine ZIP-Datei, in der `pruefung.json` steckt, zeigt die Webwerkstatt die Aufgaben daraus und blendet alle Hilfen aus. Wie die Datei aufgebaut ist, steht oben in `web.js`. **Prüfungen und Lösungen nie hier hochladen**, denn alles auf GitHub ist öffentlich.

Probeprüfung ändern: `uebung/probepruefung.zip` herunterladen und entpacken. In `pruefung.json` stehen bei `aufgaben` die Texte, die Punkte und bei `p`, was die Auswertung prüft. Danach alle Dateien wieder als ZIP mit demselben Namen packen und hochladen. Angabe und Musterlösung sind eigene PDF-Dateien. Alle drei zusammen erzeugt `werkstatt/probe284.py`.

Neuer Prüfungstermin: In `pruefung-inhalte.js` bei `termine` das Datum ergänzen, zum Beispiel `"2028-06-26"`. Angezeigt wird immer der nächste Termin, der Countdown rechnet sich selbst aus. Neue IT-Prüfung: ganz unten in der Datei bei `echte` die Jahreszahl ergänzen.

Neue Mathematikprüfung: In `pruefung-videos.js` bei `m1` (Mathematik I) und bei `m2` (Mathematik II/III) oben eine Zeile einfügen, zum Beispiel `2027:{H:{},N:{}},`. Reiter und Links zu Aufgaben und Lösungen beim ISB erscheinen dann von selbst. Ist erst der Haupttermin veröffentlicht, lass `N:{}` weg.

Lösungsvideo eintragen: Auf YouTube stehen in der Adresse hinter `v=` elf Zeichen, das ist die Kennung. In `pruefung-videos.js` beim Jahrgang und Prüfungsteil eintragen, zum Beispiel `B3:["o:e48P32N_ZcA 10:57"]`. Das `o` ist das Kürzel des Kanals, die Kürzel stehen oben bei `KANAELE`. Soll YouTube lieber in einem neuen Tab aufgehen statt auf der Seite, setz oben `VIDEO_AUF_DER_SEITE` auf `false`.

Sind alle Videos noch da? Die Seite `werkstatt/videos-pruefen.html` öffnen und auf den Knopf klicken. Gelöschte Videos werden rot markiert. Am besten einmal im Jahr machen.

Direkt zu einem Lösungsvideo verlinken: `pruefungen.html#m2/2025-h-b3` öffnet Mathematik II/III, Haupttermin 2025, Aufgabe B 3. Mit `n` statt `h` ist es der Nachtermin, `pruefungen.html#m1/2024` zeigt den ganzen Jahrgang.

Aufgabe im 10-Minuten-Training ändern: In `spiele/aufgaben.js` steht jede Aufgabe in einer Zeile, zum Beispiel `rabatt` für „Rabatt und Aufschlag“. `z(2,9)` ist eine Zufallszahl von 2 bis 9. Bei `f` steht die Frage, bei `a` die Lösung, bei `h` der Tipp und bei `l` der Lösungsweg.

Aufträge im Mars-Rover ändern: Oben in `spiele/rover.js` steht jede Karte als kleines Textbild, `#` ist ein Fels, `*` ein Kristall, `>` der Rover. Übungen im Tipptrainer stehen oben in `spiele/tippen.js`. Ein Spiel ausblenden: in `spiele.html` die Zeile mit seinem Namen löschen.

Eigenes Bild in die Bildersammlung aufnehmen: Datei in `bilder/web/` hochladen und ganz unten in `webvorlagen.js` bei `WEBSAMMLUNG` eine Zeile mit Name und Dateiname ergänzen.

Direkt zu einer Aufgabe verlinken: Klicke dich bis zur Aufgabe und kopiere die Adresse. `informatik.html#8-i-i14-3/5` öffnet zum Beispiel Kapitel 3, Schritt 5.

## Etwas rückgängig machen

GitHub speichert jede Version. In der Datei oben rechts auf **History** klicken, dort die ältere Fassung öffnen und ihren Inhalt wieder übernehmen.

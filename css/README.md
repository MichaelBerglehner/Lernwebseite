# Aussehen

| Datei | Wofür? |
| --- | --- |
| `titelseite.css` | Titelseite. Ganz oben stehen die Farben der vier Kacheln. |
| `grundlagen.css` | Schriften, Farben, Kopfzeile, Klassenauswahl, Kacheln, Fußzeile |
| `folien.css` | Seitenansicht einer Kachel und alles darin: Lückentext, Tabelle, Hefteintrag, Hilfe, Pfeile |
| `werkzeuge.css` | Werkzeuge zum Ausprobieren, kleine Bildschirme, Drucken |
| `pruefungen.css` | Abschlussprüfungen und Lösungsvideos |
| `auswahl.css` | Auswahl „Aufgabe 1 bis 10“ beim Üben für die Mathematikprüfung |
| `tippen.css` | Tippberg in Modul 1.1 und Tipptest |
| `bloecke.css` | Modul 1.2: Blockwerkstatt, Ardubot-Führerschein, Seite „Ardubots vorbereiten“ |
| `blockpruefung.css` | Prüfungsmodus der Blockwerkstatt |
| `praesentation.css` | Modul 1.7: Aufträge in PowerPoint, Linie 1.7, Werkzeuge |
| `studio.css` | erwachsenere Gestaltung für Module mit `stil: "studio"`, zurzeit Modul 1.3 |
| `studio-werkzeuge.css` | Werkzeuge in Modul 1.3 |
| `spiele.css` | Lernspiele |
| `werkstatt.css` | Vektorwerkstatt und Pixelwerkstatt |
| `web.css` | Webwerkstatt |
| `rechtliches.css` | Impressum und Datenschutzerklärung |

`grundlagen.css`, `folien.css`, `werkzeuge.css` und `pruefungen.css` gehören zusammen. Die Reihenfolge ist wichtig, weil spätere Regeln frühere überschreiben.

## Farben ändern

| Was? | Wo? |
| --- | --- |
| Kacheln der Titelseite | `titelseite.css`, ganz oben: `--mathe`, `--informatik`, `--spiele`, `--pruefungen` |
| Mathematik (Blau) | `grundlagen.css`: `--fach` bei `:root` |
| Informatik (Grün) | `grundlagen.css`: `--fach` bei `.informatik` |
| Abschlussprüfungen (Lila) | `pruefungen.css`: `--fach` bei `.pruefungen` |
| linke Spalte bei den Aufgaben, zum Beispiel Gelb für das Arbeitsblatt | `folien.css`: `--ton` |
| Rot, Grün und Blau in Modul 1.3 | `studio.css`, ganz oben: `--rot`, `--gruen`, `--blau` sind die Schulfarben, `--fest` ist der dunklere Ton für große Flächen |

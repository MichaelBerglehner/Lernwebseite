# Abschlussprüfungen

| Datei | Inhalt |
| --- | --- |
| `termine.js` | Termine, Ablauf und Links zum ISB |
| `videos.js` | Lösungsvideos (YouTube) und Lösungswege zum Lesen (serlo.org) zu den Mathematikprüfungen ab 2010 |
| `videos-pruefen.html` | zeigt, ob noch alle Videos da sind |
| `mathe-1/` | Üben für Mathematik I: sieben Kacheln mit je zehn Aufgaben |
| `mathe-2-3/` | Üben für Mathematik II/III: sieben Kacheln mit je zehn Aufgaben |
| `training-it.js` | Training für die freiwillige IT-Prüfung, eine Kachel für jedes der sechs Module |

## Jedes Schuljahr

1. **Termin:** In `termine.js` bei `termine` das Datum ergänzen, zum Beispiel `"2028-06-26"`. Angezeigt wird immer der nächste Termin, der Countdown rechnet sich selbst aus.
2. **Mathematikprüfung:** In `videos.js` bei `m1` (Mathematik I) und bei `m2` (Mathematik II/III) oben eine Zeile einfügen, zum Beispiel `2027: { H: {}, N: {} },`. Der Knopf für den Jahrgang und die Links zum ISB erscheinen dann von selbst. Ist erst der Haupttermin veröffentlicht, lass `N: {}` weg.
3. **IT-Prüfung:** In `termine.js` ganz unten bei `echte` die Jahreszahl ergänzen.
4. **Videos prüfen:** Die Seite [videos-pruefen.html](https://www.herrberglehner.de/inhalte/pruefungen/videos-pruefen.html) öffnen und auf den Knopf klicken. Gelöschte Videos werden rot markiert.

Bis 2015 hatten die Dateien beim ISB andere Namen. Sie stehen in `termine.js` bei `ALTE_DATEIEN`.

## Übungsaufgabe ändern

In `mathe-1` und `mathe-2-3` gehört jede Datei zu einer Kachel. Such die Aufgabe über ihren Titel, zum Beispiel `Algen im See`. Eine Aufgabe sieht so aus:

```js
{
  titel: "Algen im See", min: 12,
  bild: "m2-3b.svg",
  alt: "Wachstumskurve: Die Algenfläche beginnt bei 40 Quadratmetern …",
  info: "<b>Angabe:</b> Eine Algenfläche ist am Anfang 40 m² groß. …",
  aufgaben: [
    ["Mit welchem Faktor q wächst die Fläche jede Woche?", "§1,15", "q = 1 + 15/100 = 1,15", ["Nach einer Woche sind es 115 % der alten Fläche."]],
  ],
},
```

Jede Zeile bei `aufgaben` ist ein Schritt: **Frage, Lösung, Lösungsweg, Tipps**. Die Lösung schreibst du so:

| Schreibweise | Bedeutung |
| --- | --- |
| `"§5\|cm"` | Zahl mit Einheit |
| `"§≈5,39\|cm"` | gerundete Zahl, kleine Abweichungen sind erlaubt |
| `"§3/8"` | Bruch, gekürzt oder ungekürzt |
| `"§-2;4"` | zwei Lösungen, Reihenfolge egal |
| `"§(2\|-3)"` | Punkt oder Vektor |
| `"§term:-0,5x²+x+14"` | Term, fertig zusammengefasst, Reihenfolge egal |
| `"§y=2^x+1"` | Funktionsgleichung |
| `["falsch", "*richtig", "falsch"]` | Auswahl, der Stern steht vor der richtigen Antwort. Hochzahlen schreibst du mit `^`, zum Beispiel `2^x` oder `(x − 5)^2` |

- `min` ist die Zeit in Minuten, die auf der Karte steht.
- `bild` ist eine Datei aus `bilder/pruefung/`. Ohne Bild lässt du `bild` und `alt` weg.
- Bei `wissen` am Anfang der Datei steht der Text für „Das hilft dir“.
- Hat eine Aufgabe mehrere Teile mit eigener Angabe, stehen die Teile in einer Liste bei `schritte`.

**Neue Aufgabe:** Einen Block kopieren und ändern. Die Reihenfolge bestimmt die Stufe: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Mehr als zehn sind möglich, sie zählen dann zu den schweren.

**Achtung:** Die Dateien stammen aus den Programmen in `erzeuger/training-mathe`. Läuft dort eines noch einmal, überschreibt es deine Änderungen.

## Lösungsvideo eintragen

Auf YouTube stehen in der Adresse hinter `v=` elf Zeichen, das ist die Kennung. In `videos.js` beim Jahrgang und Prüfungsteil eintragen:

```js
B3: ["o:e48P32N_ZcA 10:57"],
```

Das `o` ist das Kürzel des Kanals. Die Kürzel stehen oben bei `KANAELE`. Dahinter steht die Länge.

Kurze Videos zu einzelnen Teilaufgaben stehen bei `einzeln`: Nummer, Leerzeichen, Kennung. Vor der Liste steht das Kürzel des Kanals:

```js
einzeln: { n: "A1.1 JJ5rwdtJOV8 A1.2 JjRrP0S4PXs" },
```

Soll YouTube lieber in einem neuen Tab aufgehen statt auf der Seite, setz oben `VIDEO_AUF_DER_SEITE` auf `false`.

## Regeln

- Prüfungsaufgaben des ISB werden nur verlinkt, nicht kopiert. Die Übungsaufgaben sind selbst geschrieben, mit eigenen Zahlen.
- Neue Leistungsnachweise und ihre Lösungen kommen nie auf GitHub.

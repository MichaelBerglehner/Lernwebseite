# Inhalte

Hier stehen alle Texte und Aufgaben. Du änderst nur, was zwischen den Anführungszeichen steht. Die Seiten bauen sich daraus von selbst auf.

| Ordner | Inhalt |
| --- | --- |
| [`mathe/`](mathe) | `klassen.js` legt fest, welcher Lernbereich in welcher Klasse kommt. `klasse-5.js` bis `klasse-10.js` enthalten Hefteinträge und Aufgaben. Ausgebaute Lernbereiche haben eine eigene Datei, zum Beispiel `klasse-5-natuerliche-zahlen.js`. |
| [`informatik/`](informatik) | `klassen.js` ist die Modulverteilung. `module.js` enthält Namen und Bilder aller Module. Ausgebaute Module haben eine eigene Datei, zum Beispiel `modul-1-6.js`. |
| [`pruefungen/`](pruefungen) | Termine, Lösungsvideos und das Training für die Abschlussprüfungen |

## Eine Aufgabe schreiben

Eine Aufgabe steht in eckigen Klammern: Frage, Antwort, Lösungsweg. Dahinter dürfen Tipps stehen.

```js
["Berechne 48 + 12 · 5", "108", "Punkt vor Strich: 12 · 5 = 60, dann 48 + 60 = 108."],
["Wie heißt ein wichtiges Zwischenziel?", ["Notiz", "*Meilenstein", "Pause"], "Meilensteine zeigen, ob ihr im Plan liegt."],
["Kürze 6/8", "3/4", "Beide Zahlen durch 2 teilen.", ["Durch welche Zahl kannst du beide teilen?"]],
```

- **Antwort in Anführungszeichen:** Es erscheint ein Eingabefeld. Mehrere richtige Schreibweisen trennst du mit `~`, zum Beispiel `"1/2~0,5"`.
- **Antwort in eckigen Klammern:** Es erscheinen Knöpfe zur Auswahl. Vor der richtigen Antwort steht ein `*`.
- **Im Prüfungstraining** gibt es mehr, zum Beispiel `"§≈5,39|cm"` für eine gerundete Zahl mit Einheit. Alle Formen stehen oben in [`js/lernen/fragen.js`](../js/lernen/fragen.js).

## Darauf musst du achten

- Jede Zeile in einer Liste endet mit einem Komma.
- Im Text darfst du „diese Anführungszeichen“ benutzen. Vor ein gerades Anführungszeichen gehört ein umgekehrter Schrägstrich: `\"`.
- `<b>fett</b>`, `x<sup>2</sup>` und `H<sub>2</sub>O` funktionieren im Text.
- Suchst du eine bestimmte Stelle, hilft Strg + F mit einem Wort aus der Aufgabe. In den Modulen und im Prüfungstraining steht über jeder Kachel eine Zeile mit Nummer und Name.

## Direkt zu einer Aufgabe verlinken

Klick dich bis zur Aufgabe und kopiere die Adresse.

| Adresse | öffnet |
| --- | --- |
| `mathe.html#8-ii` | Mathematik, Klasse 8, Zweig II/III |
| `mathe.html#5-nat-6/4` | Mathematik, Klasse 5, „Natürliche Zahlen“, Kachel 6 (1.6 Runden), 1. Stunde, Schritt 4 |
| `mathe.html#5-nat-6-2/3` | dieselbe Kachel, 2. Stunde, Schritt 3 |
| `informatik.html#8-i-i14-3/5` | Modul 1.4, Kachel 3, Schritt 5 |
| `pruefungen.html#m1-3` | Üben für Mathematik I, Kachel 3: Auswahl „Aufgabe 1 bis 10“ |
| `pruefungen.html#m1-3-7` | Kachel 3, Aufgabe 7 |
| `pruefungen.html#m1/2024` | Mathematik I, Prüfungen von 2024 |
| `pruefungen.html#m2/2025-h-b3` | Video zu Mathematik II/III, Haupttermin 2025, Aufgabe B 3. Mit `n` statt `h` ist es der Nachtermin. |
| `jahrgangsstufentest.html#m8-3` | Üben für den Jahrgangsstufentest, Kachel 3: Auswahl „Aufgabe 1 bis 10“ |
| `jahrgangsstufentest.html#m8-3-7` | Kachel 3, Aufgabe 7 |
| `jahrgangsstufentest.html#m8/2025` | Jahrgangsstufentest von 2025 |
| `jahrgangsstufentest.html#m8/2025-6` | dieser Test, Erklärung zu Aufgabe 6 |
| `jahrgangsstufentest-6.html#m6-3` | dasselbe für Klasse 6, mit `m6` statt `m8` |
| `grundwissentest-7.html#m7-3` | dasselbe für den Grundwissentest in Klasse 7, mit `m7` |
| `grundwissentest-9-ii.html#m92-3` | dasselbe für den Grundwissentest in Klasse 9, Zweig II und III, mit `m92`. Zweig I: `grundwissentest-9-i.html` mit `m91` |
| `spiele.html#training` | 10-Minuten-Training |

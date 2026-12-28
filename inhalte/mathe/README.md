# Inhalte für Mathematik

| Datei | Inhalt |
| --- | --- |
| `klassen.js` | welcher Lernbereich in welcher Klasse kommt, Reihenfolge wie im LehrplanPLUS |
| `klasse-5.js` bis `klasse-10.js` | die Lernbereiche mit Hefteintrag, Beispiel und Aufgaben |

Kommt ein Lernbereich in mehreren Klassen vor, steht er in der Datei der niedrigsten Klasse. Darüber steht dann zum Beispiel `// auch in Klasse 9`.

## So ist ein Lernbereich aufgebaut

```js
nat: {
  titel: "Natürliche Zahlen", bild: "bilder/mathe/nat.svg", info: "Stellenwerte, Grundrechenarten, Rechengesetze", zeichen: "1 2 3",
  merke: [
    "Jede Zeile ist ein Punkt im Hefteintrag.",
  ],
  beispiel: ["Rechne geschickt: 25 · 17 · 4", "Vertauschen: 25 · 4 · 17", "100 · 17 = 1700"],
  aufgaben: [
    ["Berechne 48 + 12 · 5", "108", "Punkt vor Strich: 12 · 5 = 60, dann 48 + 60 = 108."],
  ],
  videos: [["Titel des Videos", "https://…"]],
},
```

- `nat` ist das Kürzel. Es steht auch in `klassen.js` und in der Adresse.
- `beispiel`: zuerst die Aufgabe, dann jeder Rechenschritt
- `zeichen` erscheint nur, wenn es kein `bild` gibt.
- Ein Lernbereich ohne `merke` erscheint als „Kommt bald“.

Wie man Aufgaben schreibt, steht in der [Anleitung zu den Inhalten](../README.md).

## Eigenes Bild für eine Kachel

Datei in [`bilder/mathe/`](../../bilder/mathe) hochladen und bei `bild` den Namen eintragen.

# Abschlussprüfungen

| Datei | Inhalt |
| --- | --- |
| `termine.js` | Termine, Ablauf und Links zum ISB |
| `videos.js` | Lösungsvideos (YouTube) und Lösungswege zum Lesen (serlo.org) zu jeder Mathematikprüfung ab 2020 |
| `videos-pruefen.html` | zeigt, ob noch alle Videos da sind |
| `training-mathe-1.js` | Training Mathematik I, sieben Kacheln |
| `training-mathe-2-3.js` | Training Mathematik II/III, sieben Kacheln |
| `training-it.js` | Training für die freiwillige IT-Prüfung, eine Kachel für jedes der sechs Module |

## Jedes Schuljahr

1. **Termin:** In `termine.js` bei `termine` das Datum ergänzen, zum Beispiel `"2028-06-26"`. Angezeigt wird immer der nächste Termin, der Countdown rechnet sich selbst aus.
2. **Mathematikprüfung:** In `videos.js` bei `m1` (Mathematik I) und bei `m2` (Mathematik II/III) oben eine Zeile einfügen, zum Beispiel `2027: { H: {}, N: {} },`. Reiter und Links zum ISB erscheinen dann von selbst. Ist erst der Haupttermin veröffentlicht, lass `N: {}` weg.
3. **IT-Prüfung:** In `termine.js` ganz unten bei `echte` die Jahreszahl ergänzen.
4. **Videos prüfen:** Die Seite [videos-pruefen.html](https://michaelberglehner.github.io/Lernwebseite/inhalte/pruefungen/videos-pruefen.html) öffnen und auf den Knopf klicken. Gelöschte Videos werden rot markiert.

## Lösungsvideo eintragen

Auf YouTube stehen in der Adresse hinter `v=` elf Zeichen, das ist die Kennung. In `videos.js` beim Jahrgang und Prüfungsteil eintragen:

```js
B3: ["o:e48P32N_ZcA 10:57"],
```

Das `o` ist das Kürzel des Kanals. Die Kürzel stehen oben bei `KANAELE`. Dahinter steht die Länge.

Soll YouTube lieber in einem neuen Tab aufgehen statt auf der Seite, setz oben `VIDEO_AUF_DER_SEITE` auf `false`.

## Regeln

- Prüfungsaufgaben des ISB werden nur verlinkt, nicht kopiert.
- Neue Leistungsnachweise und ihre Lösungen kommen nie auf GitHub.

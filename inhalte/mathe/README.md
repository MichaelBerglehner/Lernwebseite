# Inhalte für Mathematik

| Datei | Inhalt |
| --- | --- |
| `klassen.js` | welcher Lernbereich in welcher Klasse kommt, Reihenfolge wie im LehrplanPLUS |
| `klasse-5.js` bis `klasse-10.js` | die Lernbereiche mit Hefteintrag, Beispiel und Aufgaben |
| `klasse-5-natuerliche-zahlen.js` | Klasse 5, Natürliche Zahlen: 41 Kacheln mit allen Unterrichtsstunden, dazu die Seekarte „Kurs Unendlich“ |
| `klasse-8-dreiecke-vierecke.js` | Klasse 8 II/III, Dreiecke und Vierecke: 14 Kacheln mit denselben Nummern wie im Unterricht, 1.1 bis 1.14. Wird erst geladen, wenn jemand den Lernbereich öffnet |
| `klasse-8-terme-gleichungen.js` | Klasse 8 II/III, Terme und Gleichungen: 17 Kacheln mit 22 Stunden, 3.1 bis 3.17, dazu der Pausenhof, der mit jedem Stern weiter wächst. Ganz oben steht, wie man Terme und Gleichungen schreibt |
| `jahrgangsstufentest-6/` | Jahrgangsstufentest in Klasse 6, aufgebaut wie der für Klasse 8 |
| `grundwissentest-7/` | Grundwissentest in Klasse 7, genauso aufgebaut |
| `grundwissentest-9/` | Grundwissentest in Klasse 9. Zweig I und Zweig II/III schreiben verschiedene Tests, deshalb gibt es `tests-i.js` und `tests-ii.js`. Sieben Themen sind gleich, Geraden und Pfeile gibt es in zwei Fassungen |
| `jahrgangsstufentest-8/` | Jahrgangsstufentest in Klasse 8 II/III. `tests.js`: Termin, Notenschlüssel und die echten Tests seit 2017 mit einer Erklärung zu jeder Aufgabe. `1-potenzen.js` bis `9-daten.js`: neun Kacheln zum Üben mit je zehn Aufgaben |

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

## So ist eine Unterrichtsstunde aufgebaut

Ein ausgebauter Lernbereich wie `klasse-5-natuerliche-zahlen.js` besteht aus Kacheln, und jede Kachel aus Schritten:

```js
{
  titel: "1.6 Runden", bild: "bilder/mathe/nat-6.svg", ohne: true,
  start: "Zwei, drei Sätze zum Einstieg",
  lehrer: { std: 2, heft: "S. 9", bett: "Runden natürlicher Zahlen" },
  schritte: [
    { art: "warm", titel: "Fünf schnelle Aufgaben", aus: [["runden", 0], ["mal"]] },
    { art: "entdecken", was: "kipp", titel: "Wo kippt es?" },
    { art: "kino", titel: "Auf oder ab?", film: ["2.5 Runden", "VcIl43Z6ByE", "2:52"], fragen: [["Frage?", ["*richtig", "falsch"]]] },
    { art: "heftseite", titel: "Ab ins Heft!", ueber: "Runden", zeilen: [{ kasten: ["Regel mit [[richtig|falsch]] als Lücke"] }, { bsp: ["Beispiel"] }] },
    { art: "training", was: "runden", titel: "Runden" },
    { art: "blatt", wort: "Rechne im Heft", titel: "…", zusatz: "Hausaufgabe", text: ["…"], kontrolle: { frage: "…", code: "42" }, loesung: "…" },
  ],
},
```

- Alle anderen Arten aus den Informatikmodulen gehen auch, zum Beispiel `paare` oder `ordnen`. Sie stehen oben in [`js/lernen/stunde.js`](../../js/lernen/stunde.js).
- `["runden", 0]` beim Aufwärmen heißt: Übung „runden“, Stufe ★. `1` ist ★★. Kürzel ohne Zahl kommen aus [`js/spiele/aufgaben.js`](../../js/spiele/aufgaben.js).
- Im Hefteintrag färben `{b:Wort}`, `{g:Wort}` und `{p:Wort}` einen Fachbegriff blau, grün oder pink.
- `{ neben: [links, rechts] }` stellt im Hefteintrag zwei Teile nebeneinander, zum Beispiel Zeichnung und Beschreibung.
- Bei `kontrolle` trennt `~` mehrere gültige Werte: `"6~6,1~6,2"`. Beim Messen ist ein Millimeter daneben in Ordnung.
- **Reihenfolge nicht ändern:** Die Nummer der Kachel steht in der Adresse und in den gemerkten Sternen.
- Die Texte über Inseln und Crew stehen ganz unten in der Datei bei `REISE`.

## Jahrgangsstufentest und Grundwissentest: neuer Termin, neuer Test

Alles steht in `tests.js` im Ordner `jahrgangsstufentest-6/`, `grundwissentest-7/` oder `jahrgangsstufentest-8/`, für Klasse 9 in `tests-i.js` und `tests-ii.js` im Ordner `grundwissentest-9/`. Die Erklärung dazu steht ganz oben in der Datei.

- **Termin:** Bei `termin` steht zuerst nur der Monat, zum Beispiel `"2027-09"`. Steht der Tag fest, schreibst du ihn dazu: `"2027-09-28"`. Dann zählt die Seite die Tage herunter. Bei `zuletzt` steht der Tag vom letzten Test.
- **Neuer Test im Herbst:** Das ISB stellt ihn nach dem Termin ins Netz. Den Block vom letzten Jahr kopieren, darüber einfügen und Jahr, Dateinamen und Aufgaben anpassen. Am einfachsten macht das Claude.
- Die Aufgaben des ISB werden nur verlinkt, nicht kopiert. Die Erklärungen und die Übungsaufgaben sind selbst geschrieben, mit eigenen Zahlen.
- **Übungsaufgabe ändern:** Die neun Kacheln sind aufgebaut wie die Übungen für die Abschlussprüfungen. Die Schreibweisen stehen in der [Anleitung dort](../pruefungen/README.md).
- **Anderes Lernvideo:** Jede Kachel hat eine Liste `videos` mit Name, Kennung bei YouTube und Länge. Ist das Video nicht von „Lernen - Leicht gemacht“, steht der Kanal dahinter.

## Eigenes Bild für eine Kachel

Datei in [`bilder/mathe/`](../../bilder/mathe) hochladen und bei `bild` den Namen eintragen.

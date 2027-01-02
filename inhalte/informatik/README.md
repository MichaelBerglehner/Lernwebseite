# Inhalte für Informatik

| Datei | Inhalt |
| --- | --- |
| `klassen.js` | Modulverteilung: welches Modul in welcher Klasse kommt |
| `module.js` | alle Module mit Nummer, Name und Bild, dazu kurze Aufgaben für Module, die noch nicht ausgebaut sind |
| `modul-1-1.js` | Texterfassung (Tippberg), 14 Kacheln |
| `modul-1-2.js` | Einführung in die Programmierung (Ardubot-Führerschein), 14 Kacheln |
| `modul-1-3.js` | Einführung in die Textverarbeitung (Studio GBR), 14 Kacheln |
| `modul-1-4.js` | Informationsaustausch (Die Vogelpost), 16 Kacheln |
| `modul-1-5.js` | Einführung in die Bildbearbeitung (Die Pixakothek), 14 Kacheln |
| `modul-1-6.js` | Einführung in die Tabellenkalkulation (Die Bienen-AG), 21 Kacheln |
| `modul-1-7.js` | Informationsbeschaffung und -präsentation (Linie 1.7), 14 Kacheln |
| `modul-1-8.js` | Grundlagen elektronischer Datenverarbeitung (Café Kabelsalat), 14 Kacheln |
| `modul-1-9.js` | Digitale Medien (Der digitale Dschungel), 14 Kacheln |
| `modul-2-1-1.js` | Textverarbeitung I (Pola bleibt cool), 14 Kacheln |
| `modul-2-2-1.js` | Tabellenkalkulation I (Wiebke ist unschuldig), 14 Kacheln |
| `modul-2-2-2.js` | Tabellenkalkulation II (Hulda passt auf), 14 Kacheln |
| `modul-2-3-1.js`, `modul-2-3-1-abfragen.js` | Datenbanksysteme I (Kein Hahn kräht), 14 Kacheln. In der ersten Datei stehen die Kacheln 1 bis 7, in der zweiten 8 bis 14 |
| `daten-2-3-1.js` | die Datenbank zum Fall: Stadtkartei, Hinweise, Fahrkarten und Gästebuch. Sie kommt aus `erzeuger/daten-2-3-1.py`, bitte nur dort ändern |
| `beispiele-2-3-1.js` | die drei Beispiele auf der Seite „Datenwerkstatt“ |
| `modul-2-4-1.js` | Grundlagen des Technischen Zeichnens (Die Murmelbahn), 14 Kacheln |
| `modul-2-4-2.js` | Grundlagen des Computer Aided Design mit Onshape (Filomena spinnt), 14 Kacheln |
| `modul-2-4-6.js` | Produktentwicklung (Edi erfindet), 14 Kacheln |
| `kundschaft-2-4-6.js` | die Kundschaft zur Auswahl in Modul 2.4.6, Edis Klemmast und die sechs Bauhilfen für Onshape |
| `modul-2-5-1.js`, `modul-2-5-1-netze.js` | Datennetze I (Meer Netz!), 14 Kacheln. In der ersten Datei stehen die Kacheln 1 bis 7, in der zweiten 8 bis 14 |
| `beispiele-2-5-1.js` | die sechs Beispiele auf der Seite „Netzlabor“ |
| `modul-2-6-1.js` | Modellieren und Codieren von Algorithmen mit Python (Pythia versteht dich), 14 Kacheln |
| `projekte-2-6-1.js` | die sieben Projekte zur Auswahl in Modul 2.6.1: Beschreibung, Eingabe, Verarbeitung, Ausgabe, Grundgerüst |
| `beispiele-2-6-1.js` | die 14 Beispiele auf der Seite „Python-Werkstatt“ |
| `modul-2-7-3.js`, `modul-2-7-3-daten.js` | Künstliche Intelligenz (Sitz, Platz, KI!), 14 Kacheln. In der ersten Datei stehen die Kacheln 1 bis 7, in der zweiten 8 bis 14 |
| `modul-2-8-1.js`, `modul-2-8-1-projekt.js` | Computergrafik (Das ist Kuhnst!), 14 Kacheln. In der ersten Datei stehen die Kacheln 1 bis 10, in der zweiten 11 bis 14 mit dem eigenen Motiv |
| `modul-2-8-2.js`, `modul-2-8-2-vektor.js` | Computeranimation (Filmpalast), 14 Kacheln. In der ersten Datei stehen die Kacheln 1 bis 8 mit Daumenkino, GIF und dem eigenen Stop-Motion-Film, in der zweiten 9 bis 14 mit Schlüsselbildern |
| `werke-2-8-2.js` | bewegte Bilder für die Spiele und Aufgaben in Modul 2.8.2 |
| `modul-2-8-3.js`, `modul-2-8-3-projekt.js` | Audio und Video (Sei kein Frosch!), 14 Kacheln. In der ersten Datei stehen die Kacheln 1 bis 8, in der zweiten 9 bis 14 mit dem eigenen Film |
| `modul-2-8-4.js` | Webdesign (Justina will zum Mond), 14 Kacheln und die Probeprüfung |
| `modul-2-8-5.js` | IT-Projekt (Vier im Bau), 14 Kacheln |
| `auftraege-2-8-5.js` | die neun Projekte zur Auswahl in Modul 2.8.5: Ziele, Pakete für den Plan, Bauhilfe und Vorlagen |
| `vorlagen-1-5.js` | Startbilder und Ziele für Modul 1.5 |
| `vorlagen-2-8-1.js` | Startbilder und Ziele für Modul 2.8.1. Nach einer Änderung einmal `python3 erzeuger/bilder-2-8-1-vorschau.py` starten, dann stimmen auch die kleinen Bilder daneben |
| `vorlagen-2-8-4.js` | Startseiten und Ziele für die Webwerkstatt, ganz unten die Bildersammlung |

## So ist eine Kachel aufgebaut

```js
{
  titel: "Bit und Byte", bild: "bilder/informatik/i14-7.svg", info: "Speichergrößen vergleichen",
  arbeitsblatt: "IT-1-4-11", material: "Computer und Tablet mit Stift",
  start: "Ein Satz, der neugierig macht.",
  schritte: [
    { art: "lies", titel: "Das Bit", min: 4,
      text: ["Erster Absatz.", "Zweiter Absatz."],
      hilfe: ["Einfach erklärt: …"],
    },
    { art: "aufgaben", titel: "Rechne um", min: 8,
      aufgaben: [
        ["Wie viele Bit hat ein Byte?", "8", "1 Byte = 8 Bit"],
      ],
    },
  ],
},
```

Die Zeiten bei `min` ergeben zusammen etwa 45 Minuten. Zusätzliches für Schnelle steht am Ende und bekommt `zusatz: "Für Schnelle"`, dann zählt es nicht mit.

## Arten von Schritten

| `art` | Was sieht man? | Das gehört dazu |
| --- | --- | --- |
| `lies` | Text, auf Wunsch mit Bild | `text: ["Absatz", "Absatz"]`, dazu `bild` und `alt` |
| `luecke` | Lückentext | `text: "Spalten haben [[Buchstaben]], Zeilen [[Nummern]]."` |
| `paare` | Zuordnen | `paare: [["mal", "*"], ["geteilt durch", "/"]]` |
| `ordnen` | Entscheiden | `gruppen: ["Inhalt", "Format"], dinge: [["Fettdruck", 1]]`, die Zählung beginnt bei 0 |
| `tabelle` | Tabelle mit Lücken | `zeilen: [["24 Bit", "= [[3]] Byte"]]`, dazu `kopf`. Mit `genau: true` zählt jeder Punkt und jedes Leerzeichen. |
| `aufgaben` | einzelne Aufgaben | `aufgaben: [["Frage", "Antwort", "Lösungsweg"]]` |
| `finde` | Fehler suchen | `teile: [["=B2*C2", ""], ["B3*C3", "Das Gleichheitszeichen fehlt."]]`, leer bedeutet richtig. Mit `fliess: true` läuft alles als Text in einer Zeile weiter. |
| `memo` | Paare aufdecken | `paare: [["3₁₀", "11₂"]]` |
| `schloesser` | Aufgaben, die nacheinander aufgehen | `aufgaben` wie oben, dazu `ende` |
| `frei` | Schreibfelder | `felder: [["Frage", "Beispiel-Lösung"]]`. Mit `zwei: true` stehen auf breiten Bildschirmen zwei nebeneinander |
| `auftrag` | Liste mit Aufträgen | `liste: ["Erstens", "Zweitens"]`, dazu auf Wunsch `text`, `bild` und `alt` |
| `check` | Liste zum Abhaken | `liste: ["Die Datei ist gespeichert."]` |
| `blatt` | Aufgabe auf dem Arbeitsblatt | `text`, dazu `loesung`, `bild` und `alt` |
| `excel` | Aufgabe in Excel | `text`, `datei: "IT-1-6-01"`, `loesung`, dazu `kontrolle: {frage: "Kontrollzahl", code: "57"}` |
| `video` | Link zu einem Film auf YouTube | `url`, `quelle`, `text`, `fragen` |
| `film` | Film von YouTube direkt auf der Seite | `filme: [["Name", "Nummer aus dem YouTube-Link", "2:10"]]`, `von` |
| `bloecke` | Aufgabe in der Blockwerkstatt | `welt`, `bloecke` und `stufen`, siehe unten |
| `python` | Aufgabe in der Python-Werkstatt | `stufen`, siehe unten |
| `netz` | Aufgabe im Netzlabor | `netz`, `ziele` und `loesung`, siehe unten |
| `daten` | Aufgabe in der Datenwerkstatt | `bank`, `teile`, `ziele` und `loesung`, siehe unten |
| `ki` | Aufgabe im KI-Labor | `programm`, `daten`, `ziele` und `loesung`, siehe unten |
| `dreh` | Aufgabe im Filmstudio | `programm`, `daten`, `ziele` und `loesung`, siehe unten |
| `filmmappe` | ein Blatt der Filmmappe | `mappe` mit dem Namen des Blatts, siehe unten |
| `planer` | Struktogramm zusammensetzen | `loesung` als Python-Programm, dazu `text` und auf Wunsch `falsch` |
| `tippen` | Level zum Tippen | `level`, `runden`, `ziel`, siehe unten |
| `probetest` | Übung für den Tipptest | `level`, `text`, `minuten` |
| `powerpoint` | Aufträge in PowerPoint mit Folien-Check | `auftraege`, dazu `bild`, `dateien` und `infotext`, siehe unten |
| `word` | Aufträge in Word mit Word-Check | genauso wie `powerpoint` |
| `pdf` | Aufträge zu einer PDF-Datei mit PDF-Check | genauso wie `powerpoint`, die vier Regeln stehen in [`js/textverarbeitung/pdf.js`](../../js/textverarbeitung/pdf.js) |
| `arbeitsmappe` | Aufträge in Excel mit Excel-Check | genauso wie `powerpoint`, alle Regeln stehen oben in [`js/tabelle/pruefen.js`](../../js/tabelle/pruefen.js) |
| `spiel` | Werkzeug, das als Aufgabe zählt | `name: "reihe"`, `daten: {dinge: ["Titelfolie", "Quellen"]}`, dazu `wort` für die Überschrift |
| `werkzeug` | etwas zum Ausprobieren | `name: "morse"`, die Namen stehen in [`js/werkzeuge/`](../../js/werkzeuge) |
| `vektor`, `pixel`, `web` | Aufträge in den drei Programmen | `start`, `ziel` und `auftraege` |

Bei jedem Schritt möglich:

- `min`: Zeit in Minuten
- `hilfe`: Liste mit Tipps, sie erscheinen nacheinander
- `blatt`: Nummer der Aufgabe auf dem Arbeitsblatt
- `stopp`: Hinweis, etwas gemeinsam zu besprechen
- `info`: Satz in der farbigen Spalte links
- `zusatz`: `"Für Schnelle"` oder `"Hausaufgabe"`
- `zeichen`: anderes Bild neben dem Namen, zum Beispiel `"ardubot"`, `"brett"` oder `"onshape"`
- `wort`: anderes Wort über der Überschrift, zum Beispiel `"Am Zeichenbrett"`
- `figur`: Tier in der farbigen Spalte links, zum Beispiel `"bilder/bienen/bruno.svg"`. Steht `figur` bei der Kachel, gilt es für alle Schritte ohne eigenes Bild. Ist links kein Platz, erscheint es nicht.

## Aufgaben in der Blockwerkstatt ändern

```js
{ art: "bloecke", titel: "Auf zum Napf!", min: 6,
  welt: { art: "raster", thema: "park" }, bloecke: ["vor", "links", "rechts", ["mal", 4]],
  text: "Bring Wastl zu seinem Napf.",
  hilfe: ["Erster Tipp", "Zweiter Tipp"],
  stufen: [
    { karte: ["#..#.",
              ">...F",
              ".#..."],
      loesung: "vorwaerts()\nvorwaerts()\nvorwaerts()\nvorwaerts()" },
  ],
},
```

- `karte`: ein kleines Textbild. `#` ist ein Hindernis, `.` ein freies Feld, `>` das Tier mit Blick nach rechts (auch `<`, `^`, `v`), `*` etwas zum Aufsammeln, `F` das Ziel. Mit `karten` gibt es mehrere, dann muss dasselbe Programm auf allen klappen.
- `bloecke`: diese Bausteine liegen in der Palette. `["mal", 4]` ist „wiederhole 4 mal“. Alle Kürzel stehen in [`js/bloecke/sprache.js`](../../js/bloecke/sprache.js).
- `stufen`: bis zu drei, von leicht (★) bis schwer (★★★). Jede Stufe darf `text`, `bloecke` und `hilfe` selbst angeben.
- `loesung`: die Musterlösung in Python, `\n` ist eine neue Zeile. Sie erscheint im letzten Tipp. Änderst du eine Karte, musst du sie anpassen.
- `max`: höchstens so viele Bausteine.
- `thema`: `garten`, `park`, `hoehle`, `strasse`, `stadt`, `strand`, `wald` oder `tierpark`.

`node tests/bloecke.js` rechnet alle Musterlösungen nach. Alle weiteren Angaben erklären [`aufgabe.js`](../../js/bloecke/aufgabe.js) und die vier Dateien `welt-….js` daneben.

## Aufgaben in der Python-Werkstatt ändern

```js
{ art: "python", titel: "Vom Plan zum Programm", min: 11,
  stufen: [
    { text: "Frag nach der Temperatur. Unter 28 Grad soll die Lampe an sein.", plan: "struktogramm",
      anfang: `temperatur = int(input("Wie warm ist es? "))\nif temperatur ___ 28:\n    print("Lampe an")`,
      loesung: `temperatur = int(input("Wie warm ist es? "))\nif temperatur < 28:\n    print("Lampe an")`,
      proben: [["25"], ["31"], ["28"]], muss: ["wenn"],
      hilfe: ["Erster Tipp", "Zweiter Tipp"] },
  ],
},
```

- `stufen`: bis zu drei, von leicht (★) bis schwer (★★★).
- `anfang`: Dieses Programm steht schon da. `___` ist eine Lücke zum Anklicken.
- `loesung`: die Musterlösung. Damit wird verglichen, sie erscheint auch im letzten Tipp. Jeder andere Weg, der dasselbe ausgibt, gilt genauso.
- `proben`: Damit wird das Programm beim Prüfen gestartet, jede eckige Klammer ist ein Lauf mit seinen Eingaben. Nimm immer auch einen Wert genau an der Grenze.
- `muss`: Was vorkommen muss, zum Beispiel `"wenn"`, `"sonst"`, `"fuer"` für eine for-Schleife oder `"solange"` für eine while-Schleife.
- `plan`: Zeigt den Plan der Musterlösung, als `"struktogramm"` oder `"ablauf"`.
- `modus`: `"vorhersage"` (erst aufschreiben, was herauskommt) oder `"puzzle"` (Zeilen sortieren).

Zeilen eines Programms trennst du mit `\n` oder schreibst sie zwischen zwei Zeichen `` ` `` einfach untereinander. Alle weiteren Angaben stehen oben in [`aufgabe.js`](../../js/python/aufgabe.js) und [`pruefen.js`](../../js/python/pruefen.js).

`python3 tests/modul-2-6-1.py texte` rechnet alle Musterlösungen nach und meldet, wenn der Anfang schon als Lösung durchgeht. Das dauert nur Sekunden.

## Aufgaben in der Datenwerkstatt ändern

```js
{ art: "daten", titel: "Wer war am Marienplatz?", min: 6, text: "<p>Frag Debbie nach allen Hinweisen vom Marienplatz.</p>",
  bank: "fall", nur: ["HINWEISE"], teile: ["abfrage"],
  ziele: [
    { t: "Zeige <b>Zeit</b> und <b>Gesehen</b> aller Hinweise vom Marienplatz.",
      abfrage: "SELECT Zeit, Gesehen FROM HINWEISE WHERE Ort = 'Marienplatz'",
      tipp: "Der Ort steht in einfachen Hochkommas." },
  ],
  loesung: () => {},
},
```

- `bank`: `"fall"` ist die Datenbank zum Fall, `"danach"` dieselbe ab Kachel 12. Eine eigene kleine Datenbank geht auch, die Schreibweise steht oben in [`kern.js`](../../js/daten/kern.js).
- `nur`: Diese Tabellen sind zu sehen. `teile`: Was man öffnen kann, nämlich `tabelle`, `abfrage`, `formular`, `bericht` und `brief`.
- `start`: Was beim Öffnen schon dasteht, zum Beispiel `{ abfrage: { sicht: "sql", sql: "SELECT " } }`.
- `ziele`: die Aufträge. Jeder hat einen Text `t`, auf Wunsch einen `tipp` und eine Prüfung. Bei `abfrage` zählt nur das Ergebnis, nicht der Weg: Die Datenwerkstatt führt deine Musterlösung und die eingetippte Abfrage aus und vergleicht beide, auch mit veränderten Daten. Alle anderen Prüfungen stehen oben in [`pruefen.js`](../../js/daten/pruefen.js).
- `loesung`: baut die Lösung ein, zum Beispiel eine fertige Tabelle oder einen Bericht. Der letzte Tipp benutzt sie, und der Test rechnet damit nach. Bei reinen Abfragen bleibt sie leer, denn dort steht die Lösung schon beim Auftrag.

Alle weiteren Angaben stehen oben in [`aufgabe.js`](../../js/daten/aufgabe.js).

`python3 tests/modul-2-3-1.py texte` rechnet alle Lösungen nach und meldet, wenn ein Auftrag schon am Anfang erledigt ist. Das dauert nur Sekunden.

## Aufgaben im Netzlabor ändern

```js
{ art: "netz", titel: "Der Drucker antwortet nicht", min: 8, text: "<p>Ada will drucken.</p>",
  netz: {
    g: [["laptop", "Ada", 200, 300, { ip: "192.168.1.10", wer: "ada" }],
        ["switch", "Sven", 500, 300],
        ["drucker", "Drucker", 800, 300, { ip: "192.168.7.20" }]],
    k: ["Ada|Sven", "Drucker|Sven"] },
  reiter: ["adresse", "befehle"], felder: ["ip", "maske"], auswahl: "Ada", zeigt: "befehle",
  ziele: [
    { t: "Ada erreicht den Drucker.", erreicht: ["Ada", "Drucker"], tipp: "Vergleiche die dritte Zahl der beiden Adressen." },
  ],
  loesung: n => { n.g("Drucker").karten[0].ip = "192.168.1.20"; },
},
```

- `netz`: Bei `g` stehen die Geräte mit Art, Name und Platz auf einer Fläche von 1000 mal 600, bei `k` die Kabel. `"Ruth:2"` ist der zweite Anschluss am Router. `wer` setzt ein Gesicht auf den Bildschirm.
- `reiter` und `felder`: Was sich im Fenster eines Geräts öffnen und ändern lässt.
- `bau`: Womit man bauen darf, zum Beispiel `["kabel", "weg", "switch"]`.
- `ziele`: die Aufträge. Jeder hat einen Text `t`, auf Wunsch einen `tipp` und eine Prüfung. Alle Prüfungen stehen oben in [`pruefen.js`](../../js/netz/pruefen.js). Mit `frage: ["falsch", "*richtig"]` wird daraus eine kleine Frage.
- `loesung`: baut die Lösung ein. Der letzte Tipp benutzt sie, und der Test rechnet damit nach.

Alle weiteren Angaben stehen oben in [`aufgabe.js`](../../js/netz/aufgabe.js) und [`kern.js`](../../js/netz/kern.js).

`python3 tests/modul-2-5-1.py texte` rechnet alle Lösungen nach und meldet, wenn ein Auftrag schon am Anfang erledigt ist. Das dauert nur Sekunden.

## Aufgabe im KI-Labor ändern

```js
{ art: "ki", titel: "Im Hundesalon", min: 7, programm: "rudel", text: "<p>46 Punkte, keine Namen.</p>",
  daten: { satz: "salon", k: 1, kWahl: true },
  ziele: [
    { t: "Lass Klaus für <b>jedes k</b> von 1 bis 6 fertig werden.", wenn: w => Object.keys(w.probiert).length >= 6 },
    { t: "Ab welchem k lohnt sich ein weiterer Napf kaum noch?", antwort: ["4"], falsch: "Wo ist der Knick?" },
  ],
  loesung: w => [1, 2, 3, 4, 5, 6].forEach(k => { w.stellK(k); w.alles(); }),
},
```

- `programm`: eines von acht Programmen: `schach`, `garten`, `regeln`, `baum`, `auge`, `rudel`, `neuron`, `sprache`.
- `daten`: die Einstellungen. Was ein Programm versteht, steht oben in seiner Datei, zum Beispiel in [`rudel.js`](../../js/ki/rudel.js) bei „daten“.
- `ziele`: die Aufträge. Zu sehen ist immer nur der nächste, die anderen klappt ein Klick auf. Es gibt drei Arten: `wenn` (das Programm merkt selbst, ob es geschafft ist), `frage: ["falsch", "*richtig"]` und `antwort: ["4", "vier"]`. Dazu auf Wunsch `tipp`, `falsch` (Hinweis bei einer falschen Antwort) und `woran` (was noch fehlt).
- `wenn` und `loesung` bekommen den Zustand `w` des Programms. Was er enthält, steht oben in der Datei bei „Zustand“.

Alle Angaben stehen noch einmal kurz in [`aufgabe.js`](../../js/ki/aufgabe.js).

`python3 tests/modul-2-7-3.py loesungen` baut jede Lösung ein und meldet, wenn ein Ziel damit nicht erreicht wird. `node tests/ki.js` rechnet die Programme selbst nach. Beides dauert nur kurz.

## Aufgabe im Filmstudio ändern

```js
{ art: "dreh", titel: "Gerd läuft durchs Bild", min: 6, programm: "schnitt", text: "<p>Mitten im Gespräch sucht Gerd das Klo.</p>",
  daten: { start: [["deal", 0, 10]], werkzeuge: ["kuerzen", "teilen", "loeschen"] },
  ziele: [
    { t: "Schneide Gerd heraus.", wenn: w => w.muell("Gerd") < 0.1, woran: w => `Noch ${w.muell("Gerd")} Sekunden Gerd.`, tipp: "Erst teilen, dann löschen." },
    { t: "Warum kann man Gerd nicht einfach am Rand wegziehen?", frage: ["Weil er zu schwer ist", "*Weil er in der Mitte läuft"] },
  ],
  loesung: w => w.setzeFilm({ bild: [["deal", 0.3, 3.9], ["deal", 6.5, 9.8]] }),
},
```

- `programm`: eines von acht Programmen: `kamera` (Kamerakran), `ton` (Tonstudio), `richtung` (Mikrofone), `schnitt` (Schneidetisch), `presse` (Filmpresse), `klappe` (Filmklappe), `pannen` (Pannendreh) und `check` (Film-Check).
- `daten`: die Einstellungen. Was ein Programm versteht, steht oben in seiner Datei in [`js/film/`](../../js/film) bei „daten“.
- `["deal", 0, 10]` ist ein Klipp mit Anfang und Ende in Sekunden. Die zehn Klipps heißen `brunnen`, `kugel`, `weint`, `quak`, `deal`, `flucht`, `tuer`, `teller`, `wurf` und `doch`.
- `ziele` und `loesung`: genau wie im KI-Labor.

`python3 tests/modul-2-8-3.py loesungen` baut jede Lösung ein und meldet, wenn ein Ziel damit nicht erreicht wird. `node tests/film.js` rechnet Klipps, Ton und alle Zahlen in den Aufgaben nach. Beides dauert nur kurz.

## Blätter der Filmmappe

`{ art: "filmmappe", titel: "Storyboard", min: 25, mappe: "board", daten: { bilder: 6 } }` zeigt ein Blatt der Filmmappe. Es gibt `idee`, `buch` (Drehbuch), `board` (Storyboard), `plan` (Drehplan), `recht` (Rechte), `test` (Testpublikum), `ende` (Rückblick) und `blick` (Überblick). Die Zahlen bei `daten` sagen, wie viel ausgefüllt sein muss, zum Beispiel sechs Bilder oder mit `szenen: 1` eine Szene. Die Fragen auf den Blättern stehen in [`js/film/blaetter.js`](../../js/film/blaetter.js).

## Aufgabe im Trickstudio ändern

```js
{ art: "trick", titel: "Von hier nach dort", min: 9, programm: "keyframes", text: "<p>Dein erstes Schlüsselbild ist schon da.</p>",
  daten: { start: { dauer: 2, ebenen: [{ n: "Ball", keys: [{ x: 130, y: 400, c: "#e2432f" }] }] }, neu: [], grund: false },
  ziele: [
    { t: "Zieh den Ball bei 2 Sekunden nach <b>rechts</b>.", wenn: w => w.K("Ball").some(k => k.t >= 1.8 && k.x > 680) },
    { t: "Drück auf <b>Abspielen</b>.", wenn: w => w.gespielt > 0 },
  ],
  loesung: w => { w.nimm({ dauer: 2, ebenen: [{ n: "Ball", keys: [{ x: 130, y: 400 }, { t: 2, x: 820, y: 400 }] }] }); w.gespielt = 1; },
},
```

- `programm`: `daumenkino`, `stopmotion` oder `keyframes`.
- `daten`: die Einstellungen. Was ein Programm versteht, steht oben in [`studio.js`](../../js/trick/studio.js) (Daumenkino und Stop Motion) und [`keyframes.js`](../../js/trick/keyframes.js) bei „daten“. Die Bühne ist immer 960 breit und 540 hoch, links oben ist 0|0.
- `daten: { projekt: "film" }`: Alle Aufgaben mit demselben Namen arbeiten am selben Film. So geht der eigene Film in der nächsten Stunde weiter.
- `ziele` und `loesung`: genau wie im KI-Labor.

Ein Blatt der Trickmappe zeigt `{ art: "trickmappe", titel: "Euer Storyboard", min: 17, mappe: "board" }`. Es gibt `idee`, `board` (Storyboard), `plan` (Drehplan) und `ende` (Rückblick).

`python3 tests/modul-2-8-2.py loesungen` baut jede Lösung ein und meldet, wenn ein Ziel damit nicht erreicht wird. `node tests/trick.js` rechnet Zwischenbilder, GIF, ZIP und alle Zahlen in den Aufgaben nach.

## Level zum Tippen ändern

```js
{ art: "tippen", level: "3-3", titel: "Wörter mit e und i", min: 5, ziel: 40,
  text: "Dieser Satz steht vor dem Start auf dem Schild.",
  runden: ["~die sie das als jede alle diese leise", "das seil fiel leise"],
},
```

- `level`: Etappe und Nummer. Unter diesem Namen stehen die Sterne im Spielstand, deshalb bitte nicht ändern.
- `runden`: die Texte zum Abtippen. Beginnt ein Text mit `~`, stehen die Wörter jedes Mal in anderer Reihenfolge.
- `ziel`: Anschläge pro Minute für den Blitz.
- `form`: `"regen"`, `"klettern"` oder `"takt"` macht aus dem Text ein Spiel. Bei `"kasse"` stehen Bestellung und Betrag in `runden`: `"Waffel mit Kirschen|2,50"`.
- `check`: Nummer des Tempo-Checks in den Modulen 1.3 und 2.1.1. Das Ergebnis erscheint in der Tempokurve oder auf dem Thermometer.

Es dürfen nur Tasten vorkommen, die schon dran waren. Welche das sind, steht ganz oben in `modul-1-1.js`. In Modul 1.3 kommen Ziffern und Sonderzeichen dazu, sie stehen dort bei `neu`. Alle weiteren Angaben erklärt [`js/tippen/level.js`](../../js/tippen/level.js).

## Aufträge in PowerPoint ändern

```js
auftraege: [
  { t: "Schreib <b>drei Stichpunkte</b> über den Marienplatz.",
    tipp: "Nach jedem Stichpunkt drückst du <b>Enter</b>.",
    p: { punkte: ["Marienplatz", 3, 5, 7] } },
],
```

- `t`: der Auftrag
- `tipp`: Hilfe hinter dem Fragezeichen
- `p`: was der Folien-Check prüft, hier 3 bis 5 Stichpunkte mit höchstens 7 Wörtern auf der Folie „Marienplatz“. Lässt du `p` weg, hakt man den Auftrag selbst ab. Alle Regeln stehen mit Beispiel in [`js/praesentation/pruefen.js`](../../js/praesentation/pruefen.js).
- `{Einfügen > Bilder}` wird im Text zu kleinen Knöpfen. Das geht überall in Modul 1.7.

Der Folien-Check findet eine Folie über ein Wort im Titel. Änderst du im Auftrag den Titel, ändere ihn auch bei `p`.

## Aufträge in Word ändern

```js
auftraege: [
  { t: "Datum und Uhrzeit müssen ins Auge springen: <b>20 Punkt</b> und fett.",
    tipp: "Markiere beide Zeilen. Fett geht mit <b>Strg + Umschalt + F</b>.",
    p: { zeichen: [["Freitag", { groesse: [20, 20], fett: true }]] } },
],
```

`t`, `tipp` und `p` bedeuten dasselbe wie bei PowerPoint. `"Freitag"` ist der Anfang des Absatzes, um den es geht. Hier muss er genau 20 Punkt groß und fett sein, `[20, 40]` würde 20 bis 40 Punkt erlauben. Alle Regeln stehen mit Beispiel in [`js/textverarbeitung/pruefen.js`](../../js/textverarbeitung/pruefen.js), die für Tabstopps, Spalten, Listen und Briefe in [`briefe.js`](../../js/textverarbeitung/briefe.js).

Ein Brief wird mit wenigen Worten geprüft: `p: { brief: ["datum", "betreff"] }` schaut, ob das Datum rechtsbündig in Zeile 14 steht und ob der Betreff fett ist und vorher und nachher zwei leere Zeilen hat. Die Maße stehen in `briefe.js` ganz oben.

Änderst du einen Text in einer Startdatei im Ordner [`word/`](../../word), ändere ihn auch bei `p`. Sonst findet der Word-Check den Absatz nicht.

## Spiele in Modul 1.8 ändern

Alle Spiele sind Schritte mit `art: "spiel"`. Texte und Lösungen stehen bei `daten`, zum Beispiel beim Fließband:

```js
{ art: "spiel", titel: "Kann es dir auf den Fuß fallen?", min: 5, name: "fliessband",
  daten: { frage: "In welche Kiste gehört die Karte?", kisten: ["Hardware", "Software"],
    dinge: [["Maus", 0, "maus", "Auch Peripherie ist Hardware."], ["Browser", 1, "s-browser", "Ein Programm."]] } },
```

`0` ist die erste Kiste, `1` die zweite. Danach stehen das Bild aus `bilder/kabelsalat/` und der Satz, der nach der richtigen Antwort erscheint. Welche Angaben jedes Spiel versteht, steht oben in [`js/werkzeuge/werkzeuge-1-8.js`](../../js/werkzeuge/werkzeuge-1-8.js), [`modell.js`](../../js/rechner/modell.js) und [`dateien.js`](../../js/rechner/dateien.js).

Nach einer Änderung zeigt `python3 tests/modul-1-8.py 4`, ob sich alle Spiele in Stunde 4 noch lösen lassen.

## Aufträge in den Programmen ändern

Bei `auftraege` steht je Auftrag der Text bei `t`, die Hilfe bei `tipp` und bei `p`, was das Programm prüft. Lässt du `p` weg, hakt man den Auftrag selbst ab. Welche Prüfungen in der Webwerkstatt möglich sind, steht oben in [`js/werkstatt/web.js`](../../js/werkstatt/web.js).

`start` und `ziel` sind Namen aus den Dateien mit `vorlagen`. In der Pixelwerkstatt darf bei `start` auch direkt eine Bilddatei stehen.

In Modul 1.5 sind Vektorwerkstatt und Pixelwerkstatt vereinfacht:

```js
{ art: "pixel", titel: "Rette das Gemälde", min: 12, rahmen: true,
  start: "bilder/pixakothek/garten-schief.jpg",
  nur: ["form", "zuschneiden", "hand", "b-links", "b-rechts"], frisch: ["zuschneiden"],
  auftraege: [
    { k: "Aufstellen", t: "Wähle <b>Nach links drehen</b>.", p: [{ groesse: [1200, 900] }],
      tipp: ["Der Himmel gehört nach oben."], zeig: ["m-bild"] },
  ],
},
```

- `nur`: Nur diese Werkzeuge, Menüpunkte und Knöpfe sind zu sehen. Ohne `nur` ist alles da, wie in Modul 2.8.1.
- `frisch`: Diese Werkzeuge bekommen ein Schild „neu“.
- `zeig`: Diese Knöpfe leuchten auf, wenn man auf „Zeig mir“ oder nach dem letzten Tipp klickt.
- `sammlung`: Bilder zum Einfügen in der Pixelwerkstatt. Ein Beispiel steht oben in `modul-1-5.js`.
- `rahmen`: Das fertige Bild hängt danach in der Pixakothek.
- `kuhnst`: In Modul 2.8.1 liegt das fertige Bild danach als Muster auf der Kuh dieser Stunde, zum Beispiel `kuhnst: "herz"`. Welche Namen es gibt, steht in [`js/geschichten/kuhnst.js`](../../js/geschichten/kuhnst.js) bei `teile`.
- `mal`: Einstellungen am Anfang, zum Beispiel `gr` (Größe des Pinsels) und `vorn` (Farbe).

Die Kürzel für Werkzeuge und Menüs stehen in [`js/werkstatt/pixel.js`](../../js/werkstatt/pixel.js) und [`vektor.js`](../../js/werkstatt/vektor.js), die Prüfungen dort bei `function pruefe`. Zahlen bei `bereich` sind Pixel im Bild: links, oben, Breite, Höhe.

## Modulverteilung ändern

In `klassen.js` hat jede Klasse eine Zeile, ab Klasse 8 jeder Zweig. `"i241"` ist Modul 2.4.1. Die Reihenfolge ist die Reihenfolge der Kacheln:

```js
"8-i": ["i14", "i16", "i19", "i241", "i242", "i285"],
```

## Ein weiteres Modul ausbauen

Neue Datei nach dem Muster von `modul-1-4.js` anlegen, oben `THEMEN.i241.kapitel = [` schreiben und die Datei in `informatik.html` bei den anderen Inhalten eintragen.

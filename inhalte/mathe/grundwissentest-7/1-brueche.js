/* Grundwissentest Mathematik 7, Kachel 1: Brüche und Dezimalzahlen

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Brüche und Dezimalzahlen",
  bild: "bilder/mathe/rat.svg",
  info: "Plus, minus, mal und geteilt",
  material: "Papier und Stift. Kein Taschenrechner!",
  start: "Mit Brüchen und Kommazahlen beginnt jeder Test. Kürz dein Ergebnis am Schluss, und mach bei Kommazahlen einen Überschlag.",
  videos: [
    ["Brüche mit gleichem Nenner", "XMZ4paTYGO0", "2:22"],
    ["Brüche mit verschiedenen Nennern", "3mRhvmTkLI0", "1:50"],
    ["Brüche malnehmen", "gCUgPabokfA", "2:49"],
    ["Durch einen Bruch teilen", "k0xA_0dIX5o", "2:34"],
    ["Dezimalzahlen: plus und minus", "NYIGlDJrTVQ", "3:01"],
    ["Dezimalzahlen: mal", "J8WERdjIMBY", "2:59"],
    ["Dezimalzahlen: geteilt", "pfg96twCsGo", "3:28"],
  ],

  wissen: {
    text: [
      "<b>Plus und minus:</b> Mach die Brüche gleichnamig. Dann rechnest du nur mit den Zählern: <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> + <span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span> = <span class=\"br\" role=\"img\" aria-label=\"3 durch 6\"><i>3</i><i>6</i></span> + <span class=\"br\" role=\"img\" aria-label=\"2 durch 6\"><i>2</i><i>6</i></span> = <span class=\"br\" role=\"img\" aria-label=\"5 durch 6\"><i>5</i><i>6</i></span>",
      "<b>Mal:</b> Zähler mal Zähler, Nenner mal Nenner. Kürz am besten vorher.",
      "<b>Geteilt:</b> Nimm mal mit dem Kehrbruch: <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span> : <span class=\"br\" role=\"img\" aria-label=\"5 durch 7\"><i>5</i><i>7</i></span> = <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span> · <span class=\"br\" role=\"img\" aria-label=\"7 durch 5\"><i>7</i><i>5</i></span>",
      "<b>Komma bei plus und minus:</b> Schreib Komma unter Komma.",
      "<b>Komma bei mal:</b> Rechne zuerst ohne Komma. Das Ergebnis hat so viele Stellen nach dem Komma wie beide Zahlen zusammen.",
      "<b>Komma bei geteilt:</b> Verschieb das Komma bei beiden Zahlen gleich weit, bis die zweite keines mehr hat: 2,4 : 0,06 = 240 : 6",
    ],
  },

  reihen: [
    // ---------- 1: Brüche: plus und minus (leicht) ----------
    {
      titel: "Brüche: plus und minus", min: 6,
      info: "Schreib dein Ergebnis so: 3/4. Kürz es, so weit es geht.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"2 durch 9\"><i>2</i><i>9</i></span> + <span class=\"br\" role=\"img\" aria-label=\"5 durch 9\"><i>5</i><i>9</i></span></span>", "§7/9", "Der Nenner bleibt: <span class=\"br\" role=\"img\" aria-label=\"2 durch 9\"><i>2</i><i>9</i></span> + <span class=\"br\" role=\"img\" aria-label=\"5 durch 9\"><i>5</i><i>9</i></span> = <span class=\"br\" role=\"img\" aria-label=\"7 durch 9\"><i>7</i><i>9</i></span>", ["Die Nenner sind gleich. Zähle nur die Zähler zusammen."]],
        ["Berechne:<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> + <span class=\"br\" role=\"img\" aria-label=\"1 durch 8\"><i>1</i><i>8</i></span></span>", "§5/8", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> = <span class=\"br\" role=\"img\" aria-label=\"4 durch 8\"><i>4</i><i>8</i></span>, also <span class=\"br\" role=\"img\" aria-label=\"4 durch 8\"><i>4</i><i>8</i></span> + <span class=\"br\" role=\"img\" aria-label=\"1 durch 8\"><i>1</i><i>8</i></span> = <span class=\"br\" role=\"img\" aria-label=\"5 durch 8\"><i>5</i><i>8</i></span>", ["Mach aus <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> Achtel."]],
        ["Berechne:<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"5 durch 6\"><i>5</i><i>6</i></span> − <span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span></span>", "§1/2", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span> = <span class=\"br\" role=\"img\" aria-label=\"2 durch 6\"><i>2</i><i>6</i></span>, also <span class=\"br\" role=\"img\" aria-label=\"5 durch 6\"><i>5</i><i>6</i></span> − <span class=\"br\" role=\"img\" aria-label=\"2 durch 6\"><i>2</i><i>6</i></span> = <span class=\"br\" role=\"img\" aria-label=\"3 durch 6\"><i>3</i><i>6</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span>", ["<span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span> = <span class=\"br\" role=\"img\" aria-label=\"2 durch 6\"><i>2</i><i>6</i></span>", "Am Ende kannst du noch kürzen."]],
        ["Berechne:<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"2 durch 5\"><i>2</i><i>5</i></span> + <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span></span>", "§13/20", "<span class=\"br\" role=\"img\" aria-label=\"2 durch 5\"><i>2</i><i>5</i></span> = <span class=\"br\" role=\"img\" aria-label=\"8 durch 20\"><i>8</i><i>20</i></span> und <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span> = <span class=\"br\" role=\"img\" aria-label=\"5 durch 20\"><i>5</i><i>20</i></span>, zusammen <span class=\"br\" role=\"img\" aria-label=\"13 durch 20\"><i>13</i><i>20</i></span>", ["Welche Zahl ist durch 5 und durch 4 teilbar?"]],
        ["Berechne:<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"7 durch 10\"><i>7</i><i>10</i></span> − <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span></span>", "§1/5", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> = <span class=\"br\" role=\"img\" aria-label=\"5 durch 10\"><i>5</i><i>10</i></span>, also <span class=\"br\" role=\"img\" aria-label=\"7 durch 10\"><i>7</i><i>10</i></span> − <span class=\"br\" role=\"img\" aria-label=\"5 durch 10\"><i>5</i><i>10</i></span> = <span class=\"br\" role=\"img\" aria-label=\"2 durch 10\"><i>2</i><i>10</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 5\"><i>1</i><i>5</i></span>", ["Mach aus <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> Zehntel. Am Ende kannst du kürzen."]],
      ],
    },

    // ---------- 2: Dezimalzahlen: plus und minus (leicht) ----------
    {
      titel: "Dezimalzahlen: plus und minus", min: 6,
      info: "Schreib Komma unter Komma. Fehlt hinten eine Stelle, ergänzt du eine 0.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">2,35 + 1,4</span>", "§3,75", "2,35 + 1,40 = 3,75", ["1,4 ist dasselbe wie 1,40."]],
        ["Berechne:<span class=\"j-rechnung\">6 − 1,7</span>", "§4,3", "6,0 − 1,7 = 4,3", ["6 ist dasselbe wie 6,0."]],
        ["Berechne:<span class=\"j-rechnung\">0,85 + 0,25</span>", "§1,1", "85 Hundertstel + 25 Hundertstel sind 110 Hundertstel: 1,10 = 1,1", ["Denk an Geld: 85 Cent und 25 Cent"]],
        ["Berechne:<span class=\"j-rechnung\">9,2 − 3,85</span>", "§5,35", "9,20 − 3,85 = 5,35", ["Schreib 9,20. Jetzt haben beide Zahlen zwei Stellen nach dem Komma."]],
        ["Tim rechnet so. Was hat er falsch gemacht?<span class=\"j-rechnung\">3,5 + 1,25 = 4,30</span>", ["Er hat die Ganzen falsch addiert.", "Er hat das Komma vergessen.", "*Er hat 5 und 25 addiert, als wären beide gleich viel wert."], "Die 5 steht für 5 Zehntel, also 50 Hundertstel. Richtig ist 3,50 + 1,25 = 4,75.", ["Schreib die Zahlen genau untereinander, Komma unter Komma."]],
      ],
    },

    // ---------- 3: Dezimalzahlen: mal (leicht) ----------
    {
      titel: "Dezimalzahlen: mal", min: 6,
      info: "Rechne zuerst ohne Komma. Danach zählst du die Stellen.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">0,3 · 0,4</span>", "§0,12", "3 · 4 = 12. Zusammen zwei Stellen nach dem Komma: 0,12", ["Jede Zahl hat eine Stelle nach dem Komma, zusammen sind es zwei."]],
        ["Berechne:<span class=\"j-rechnung\">1,5 · 0,6</span>", "§0,9", "15 · 6 = 90. Zwei Stellen nach dem Komma: 0,90 = 0,9", ["15 · 6 = 90. Wo kommt das Komma hin?"]],
        ["Berechne:<span class=\"j-rechnung\">7,3 · 0,1</span>", "§0,73", "Mal 0,1 ist geteilt durch 10: 0,73", ["Mal 0,1 macht die Zahl zehnmal kleiner."]],
        ["Berechne:<span class=\"j-rechnung\">1,1<sup>2</sup></span>", "§1,21", "1,1 · 1,1: 11 · 11 = 121, mit zwei Stellen nach dem Komma 1,21", ["1,1<sup>2</sup> = 1,1 · 1,1"]],
        ["Berechne:<span class=\"j-rechnung\">0,25 · 8</span>", "§2", "25 · 8 = 200. Zwei Stellen nach dem Komma: 2,00 = 2", ["0,25 ist ein Viertel. Was ist ein Viertel von 8?"]],
      ],
    },

    // ---------- 4: Brüche: mal und geteilt (mittel) ----------
    {
      titel: "Brüche: mal und geteilt", min: 8,
      info: "Kürz vor dem Malnehmen. Schreib dein Ergebnis so: 3/4",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span> · <span class=\"br\" role=\"img\" aria-label=\"4 durch 5\"><i>4</i><i>5</i></span></span>", "§8/15", "<span class=\"br\" role=\"img\" aria-label=\"2 · 4 durch 3 · 5\"><i>2 · 4</i><i>3 · 5</i></span> = <span class=\"br\" role=\"img\" aria-label=\"8 durch 15\"><i>8</i><i>15</i></span>", ["Zähler mal Zähler, Nenner mal Nenner"]],
        ["Berechne:<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span> · <span class=\"br\" role=\"img\" aria-label=\"2 durch 9\"><i>2</i><i>9</i></span></span>", "§1/6", "3 und 9 kürzt du durch 3, 2 und 4 durch 2: <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · <span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 6\"><i>1</i><i>6</i></span>", ["3 und 9 lassen sich kürzen, 2 und 4 auch."]],
        ["Berechne:<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"3 durch 5\"><i>3</i><i>5</i></span> : <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span></span>", "§9/10", "<span class=\"br\" role=\"img\" aria-label=\"3 durch 5\"><i>3</i><i>5</i></span> · <span class=\"br\" role=\"img\" aria-label=\"3 durch 2\"><i>3</i><i>2</i></span> = <span class=\"br\" role=\"img\" aria-label=\"9 durch 10\"><i>9</i><i>10</i></span>", ["Dreh den zweiten Bruch um und nimm mal."]],
        ["Berechne:<span class=\"j-rechnung\">1<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span></span>", "§1", "1<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> = <span class=\"br\" role=\"img\" aria-label=\"3 durch 2\"><i>3</i><i>2</i></span>, und <span class=\"br\" role=\"img\" aria-label=\"3 durch 2\"><i>3</i><i>2</i></span> · <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span> = 1", ["Mach aus 1<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> zuerst einen Bruch mit dem Nenner 2."]],
        ["Berechne:<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"5 durch 6\"><i>5</i><i>6</i></span> : 5</span>", "§1/6", "<span class=\"br\" role=\"img\" aria-label=\"5 durch 6\"><i>5</i><i>6</i></span> · <span class=\"br\" role=\"img\" aria-label=\"1 durch 5\"><i>1</i><i>5</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 6\"><i>1</i><i>6</i></span>", ["Wie groß ist jeder Teil, wenn du 5 Sechstel in 5 Teile teilst?"]],
        ["Wie oft passt <span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span> in die 4?", "§12", "4 : <span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span> = 4 · 3 = 12", ["In 1 Ganzes passt <span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span> dreimal."]],
      ],
    },

    // ---------- 5: Durch Kommazahlen teilen (mittel) ----------
    {
      titel: "Durch Kommazahlen teilen", min: 7,
      info: "Nimm beide Zahlen mal 10 oder mal 100. Das Ergebnis ändert sich dabei nicht.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">6 : 0,5</span>", "§12", "60 : 5 = 12", ["Ein halber passt zweimal in 1. Wie oft passt er in 6?"]],
        ["Berechne:<span class=\"j-rechnung\">2,4 : 0,8</span>", "§3", "24 : 8 = 3", ["Nimm beide Zahlen mal 10."]],
        ["Berechne:<span class=\"j-rechnung\">3 : 0,06</span>", "§50", "300 : 6 = 50", ["Damit die 6 ohne Komma dasteht, nimmst du beide Zahlen mal 100."]],
        ["Berechne:<span class=\"j-rechnung\">1,8 : 0,15</span>", "§12", "180 : 15 = 12", ["Nimm beide Zahlen mal 100: 180 : 15"]],
        ["Welche Aufgabe hat dasselbe Ergebnis wie 4,2 : 0,07?", ["42 : 7", "*420 : 7", "4,2 : 7", "4200 : 7"], "Beide Zahlen mal 100: 420 : 7 = 60", ["Um wie viele Stellen musst du das Komma bei 0,07 verschieben?"]],
        ["Wie oft kannst du mit 1,5 Liter Wasser ein Glas mit 0,25 Litern füllen?", "§6", "1,5 : 0,25 = 150 : 25 = 6", ["4 Gläser sind 1 Liter."]],
      ],
    },

    // ---------- 6: Was fehlt? (mittel) ----------
    {
      titel: "Was fehlt?", min: 7,
      info: "Rechne rückwärts oder probiere.",
      aufgaben: [
        ["Welcher Bruch gehört in das Kästchen?<span class=\"j-rechnung\">☐ + <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span> = <span class=\"br\" role=\"img\" aria-label=\"5 durch 8\"><i>5</i><i>8</i></span></span>", "§3/8", "<span class=\"br\" role=\"img\" aria-label=\"5 durch 8\"><i>5</i><i>8</i></span> − <span class=\"br\" role=\"img\" aria-label=\"2 durch 8\"><i>2</i><i>8</i></span> = <span class=\"br\" role=\"img\" aria-label=\"3 durch 8\"><i>3</i><i>8</i></span>", ["Rechne <span class=\"br\" role=\"img\" aria-label=\"5 durch 8\"><i>5</i><i>8</i></span> − <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span>."]],
        ["Welche Zahl gehört in das Kästchen?<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span> · <span class=\"br\" role=\"img\" aria-label=\"☐ durch 4\"><i>☐</i><i>4</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span></span>", "§3", "<span class=\"br\" role=\"img\" aria-label=\"2 · 3 durch 3 · 4\"><i>2 · 3</i><i>3 · 4</i></span> = <span class=\"br\" role=\"img\" aria-label=\"6 durch 12\"><i>6</i><i>12</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span>. Es ist die 3.", ["Der Nenner vom Ergebnis ist 3 · 4 = 12. Welcher Zähler macht daraus <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span>?"]],
        ["Welche Zahl gehört in das Kästchen?<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span> + <span class=\"br\" role=\"img\" aria-label=\"☐ durch 8\"><i>☐</i><i>8</i></span> = <span class=\"br\" role=\"img\" aria-label=\"9 durch 8\"><i>9</i><i>8</i></span></span>", "§3", "<span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span> = <span class=\"br\" role=\"img\" aria-label=\"6 durch 8\"><i>6</i><i>8</i></span>. Bis <span class=\"br\" role=\"img\" aria-label=\"9 durch 8\"><i>9</i><i>8</i></span> fehlen <span class=\"br\" role=\"img\" aria-label=\"3 durch 8\"><i>3</i><i>8</i></span>.", ["Mach aus <span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span> Achtel."]],
        ["Welche Zahl gehört in das Kästchen?<span class=\"j-rechnung\">4 · <span class=\"br\" role=\"img\" aria-label=\"☐ durch 10\"><i>☐</i><i>10</i></span> = 2</span>", "§5", "4 · <span class=\"br\" role=\"img\" aria-label=\"5 durch 10\"><i>5</i><i>10</i></span> = <span class=\"br\" role=\"img\" aria-label=\"20 durch 10\"><i>20</i><i>10</i></span> = 2", ["2 sind <span class=\"br\" role=\"img\" aria-label=\"20 durch 10\"><i>20</i><i>10</i></span>. Wie viele Zehntel sind das bei jedem der 4?"]],
        ["Welche Zahl gehört in das Kästchen?<span class=\"j-rechnung\">0,4 · ☐ = 2</span>", "§5", "2 : 0,4 = 20 : 4 = 5", ["Rechne 2 : 0,4."]],
        ["Welche Zahl gehört in das Kästchen?<span class=\"j-rechnung\">☐ : 0,3 = 5</span>", "§1,5", "5 · 0,3 = 1,5", ["Rechne 5 · 0,3."]],
      ],
    },

    // ---------- 7: Mit Minus (mittel) ----------
    {
      titel: "Mit Minus", min: 8,
      info: "Rechne mit Brüchen und Kommazahlen wie mit ganzen Zahlen. Negative Brüche schreibst du so: −3/4",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">−<span class=\"br\" role=\"img\" aria-label=\"1 durch 5\"><i>1</i><i>5</i></span> + <span class=\"br\" role=\"img\" aria-label=\"4 durch 5\"><i>4</i><i>5</i></span></span>", "§3/5", "−1 + 4 = 3, also <span class=\"br\" role=\"img\" aria-label=\"3 durch 5\"><i>3</i><i>5</i></span>", ["Der Nenner ist gleich. Rechne −1 + 4."]],
        ["Berechne:<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"1 durch 10\"><i>1</i><i>10</i></span> − <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span></span>", "§-2/5", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 10\"><i>1</i><i>10</i></span> − <span class=\"br\" role=\"img\" aria-label=\"5 durch 10\"><i>5</i><i>10</i></span> = −<span class=\"br\" role=\"img\" aria-label=\"4 durch 10\"><i>4</i><i>10</i></span> = −<span class=\"br\" role=\"img\" aria-label=\"2 durch 5\"><i>2</i><i>5</i></span>", ["<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> = <span class=\"br\" role=\"img\" aria-label=\"5 durch 10\"><i>5</i><i>10</i></span>, und 1 − 5 = −4."]],
        ["Berechne:<span class=\"j-rechnung\">−<span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span> · <span class=\"br\" role=\"img\" aria-label=\"1 durch 5\"><i>1</i><i>5</i></span></span>", "§-2/15", "<span class=\"br\" role=\"img\" aria-label=\"2 · 1 durch 3 · 5\"><i>2 · 1</i><i>3 · 5</i></span> = <span class=\"br\" role=\"img\" aria-label=\"2 durch 15\"><i>2</i><i>15</i></span>. Minus mal Plus ist Minus: −<span class=\"br\" role=\"img\" aria-label=\"2 durch 15\"><i>2</i><i>15</i></span>", ["Welches Vorzeichen hat Minus mal Plus?"]],
        ["Berechne:<span class=\"j-rechnung\">0,5 − 1,2</span>", "§-0,7", "1,2 − 0,5 = 0,7. Weil mehr abgezogen wird als da ist: −0,7", ["5 − 12 = −7. Und mit Komma?"]],
        ["Berechne:<span class=\"j-rechnung\">(−0,2) · (−0,3)</span>", "§0,06", "2 · 3 = 6, zwei Stellen nach dem Komma: 0,06. Minus mal Minus ist Plus.", ["Zwei Zahlen mit je einer Stelle nach dem Komma ergeben zwei Stellen."]],
        ["Berechne:<span class=\"j-rechnung\">−1,5 : 0,5</span>", "§-3", "15 : 5 = 3. Minus geteilt durch Plus ist Minus: −3", ["Wie oft passt 0,5 in 1,5?"]],
      ],
    },

    // ---------- 8: Wo ist das Komma? (schwer) ----------
    {
      titel: "Wo ist das Komma?", min: 8,
      info: "Nutze immer, dass 312 · 45 = 14 040 ist. Ein Überschlag hilft dir.",
      aufgaben: [
        ["Setz das Komma im Ergebnis:<span class=\"j-rechnung\">31,2 · 4,5 = ☐</span>", "§140,4", "Zusammen zwei Stellen nach dem Komma: 140,40 = 140,4", ["Überschlag: 30 · 4,5 = 135"]],
        ["Setz das Komma im Ergebnis:<span class=\"j-rechnung\">3,12 · 4,5 = ☐</span>", "§14,04", "Zusammen drei Stellen nach dem Komma: 14,040 = 14,04", ["Überschlag: 3 · 4,5 = 13,5"]],
        ["Welche Zahl gehört in das Kästchen?<span class=\"j-rechnung\">312 · ☐ = 140,4</span>", "§0,45", "140,4 ist 100-mal kleiner als 14 040. Also muss auch die 45 hundertmal kleiner werden: 0,45", ["Aus 14 040 wird 140,4. Wie viele Stellen ist das Komma gewandert?"]],
        ["Welche Aufgabe hat das Ergebnis 1,404?", ["31,2 · 0,45", "*3,12 · 0,45", "0,312 · 45", "3,12 · 4,5"], "14 040 mit vier Stellen nach dem Komma ist 1,4040. 3,12 und 0,45 haben zusammen vier Stellen.", ["Wie viele Stellen nach dem Komma brauchen beide Zahlen zusammen? Denk an die 0 am Ende von 14 040."]],
        ["Bei 25 · 48 = 1200 fehlen die Kommas. Welche Aufgabe hat das Ergebnis 0,12?", ["*0,25 · 0,48", "2,5 · 4,8", "0,25 · 4,8", "2,5 · 0,48"], "0,25 · 0,48 = 0,1200 = 0,12. Zusammen sind es vier Stellen nach dem Komma.", ["Ein Viertel von etwa 0,5 ist ungefähr 0,12."]],
      ],
    },

    // ---------- 9: Alles zusammen (schwer) ----------
    {
      titel: "Alles zusammen", min: 9,
      info: "Auch bei Brüchen und Kommazahlen gilt: Klammer, dann Punkt, dann Strich.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\"><span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> + <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · <span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span></span>", "§2/3", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> · <span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 6\"><i>1</i><i>6</i></span>, dann <span class=\"br\" role=\"img\" aria-label=\"3 durch 6\"><i>3</i><i>6</i></span> + <span class=\"br\" role=\"img\" aria-label=\"1 durch 6\"><i>1</i><i>6</i></span> = <span class=\"br\" role=\"img\" aria-label=\"4 durch 6\"><i>4</i><i>6</i></span> = <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span>", ["Zuerst kommt das Malnehmen."]],
        ["Berechne:<span class=\"j-rechnung\"><span class=\"j-kl\">(</span><span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span> − <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span><span class=\"j-kl\">)</span> : <span class=\"br\" role=\"img\" aria-label=\"1 durch 8\"><i>1</i><i>8</i></span></span>", "§2", "In der Klammer: <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span>. Dann <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span> · 8 = 2", ["In der Klammer kommt <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span> heraus.", "Wie oft passt ein Achtel in ein Viertel?"]],
        ["Berechne:<span class=\"j-rechnung\">3,6 − 0,6 · 4</span>", "§1,2", "0,6 · 4 = 2,4 und 3,6 − 2,4 = 1,2", ["Rechne zuerst 0,6 · 4."]],
        ["Berechne:<span class=\"j-rechnung\">(2,1 + 0,9) : 0,1</span>", "§30", "3 : 0,1 = 30 : 1 = 30", ["Wie oft passt 0,1 in die 3?"]],
        ["Berechne und schreib das Ergebnis als Dezimalzahl:<span class=\"j-rechnung\">0,75 + <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span></span>", "§1,25", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> = 0,5, also 0,75 + 0,5 = 1,25", ["Mach aus <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> eine Dezimalzahl."]],
        ["Berechne:<span class=\"j-rechnung\">1 − <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span> · <span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span></span>", "§1/2", "<span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span> · <span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span> = <span class=\"br\" role=\"img\" aria-label=\"6 durch 12\"><i>6</i><i>12</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span>, dann 1 − <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span>", ["Das Malnehmen kommt zuerst."]],
      ],
    },

    // ---------- 10: Brüche im Alltag (schwer) ----------
    {
      titel: "Brüche im Alltag", min: 9,
      info: "Schreib zuerst auf, was du rechnen musst: plus, minus, mal oder geteilt?",
      aufgaben: [
        ["In einer Kanne sind <span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span> Liter Tee. In jede Tasse passt <span class=\"br\" role=\"img\" aria-label=\"1 durch 8\"><i>1</i><i>8</i></span> Liter. Wie viele Tassen kannst du füllen?", "§6", "<span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span> : <span class=\"br\" role=\"img\" aria-label=\"1 durch 8\"><i>1</i><i>8</i></span> = <span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span> · 8 = 6", ["Mach aus <span class=\"br\" role=\"img\" aria-label=\"3 durch 4\"><i>3</i><i>4</i></span> Achtel. Wie viele sind es?"]],
        ["Ein Brett ist 2,4 m lang. Davon werden 5 Stücke mit je 0,35 m abgesägt. Wie viel bleibt übrig?", "§0,65|m", "5 · 0,35 = 1,75 und 2,4 − 1,75 = 0,65", ["Wie lang sind die 5 Stücke zusammen?"]],
        ["Emma liest am Samstag <span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span> von ihrem Buch, am Sonntag <span class=\"br\" role=\"img\" aria-label=\"2 durch 5\"><i>2</i><i>5</i></span>. Welcher Bruchteil fehlt ihr noch?", "§7/20", "<span class=\"br\" role=\"img\" aria-label=\"1 durch 4\"><i>1</i><i>4</i></span> + <span class=\"br\" role=\"img\" aria-label=\"2 durch 5\"><i>2</i><i>5</i></span> = <span class=\"br\" role=\"img\" aria-label=\"5 durch 20\"><i>5</i><i>20</i></span> + <span class=\"br\" role=\"img\" aria-label=\"8 durch 20\"><i>8</i><i>20</i></span> = <span class=\"br\" role=\"img\" aria-label=\"13 durch 20\"><i>13</i><i>20</i></span>. Es fehlen <span class=\"br\" role=\"img\" aria-label=\"7 durch 20\"><i>7</i><i>20</i></span>.", ["Wie viel hat sie schon gelesen? Der Hauptnenner ist 20."]],
        ["Für 4 Personen brauchst du <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span> Liter Milch. Du kochst für 6 Personen. Wie viele Liter brauchst du?", "§1|l", "6 Personen sind 1<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span>-mal so viele: <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span> · <span class=\"br\" role=\"img\" aria-label=\"3 durch 2\"><i>3</i><i>2</i></span> = 1", ["Wie viel braucht man für 2 Personen?"]],
        ["Ein Liter Heizöl wiegt 0,85 kg. Wie schwer sind 20 Liter?", "§17|kg", "0,85 · 20 = 8,5 · 2 = 17", ["Rechne 0,85 · 10 und verdopple das Ergebnis."]],
      ],
    },
  ],
});

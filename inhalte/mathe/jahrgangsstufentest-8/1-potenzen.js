/* Jahrgangsstufentest Mathematik 8 II/III, Kachel 1: Potenzen

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner inhalte/pruefungen. */

JST_UEBEN.push({
  titel: "Potenzen",
  bild: "bilder/mathe/pot7.svg",
  info: "Rechenregeln, Zehnerpotenzen",
  material: "Papier und Stift. Kein Taschenrechner!",
  start: "Jeder Test beginnt mit Potenzen. Wenn du die vier Rechenregeln kennst, sind die ersten Punkte schnell geholt.",
  videos: [
    ["Potenzen mit gleicher Basis", "8nJNhwPVA60", "4:46"],
    ["Potenzen mit gleichem Exponenten", "h7lmUz8S86M", "2:53"],
    ["Besondere Potenzen", "O0qD8Yf0ADw", "4:10"],
    ["Zehnerpotenzen", "KrKMfpm3K9s", "4:27"],
  ],

  wissen: {
    text: [
      "<b>Gleiche Basis:</b> Beim Malnehmen addierst du die Exponenten, beim Teilen subtrahierst du sie. 2<sup>3</sup> · 2<sup>4</sup> = 2<sup>7</sup> und 7<sup>12</sup> : 7<sup>10</sup> = 7<sup>2</sup>",
      "<b>Gleicher Exponent:</b> Rechne nur mit den Basen. 2<sup>3</sup> · 5<sup>3</sup> = 10<sup>3</sup> und 80<sup>2</sup> : 20<sup>2</sup> = 4<sup>2</sup>",
      "<b>Potenz einer Potenz:</b> Multipliziere die Exponenten. (3<sup>2</sup>)<sup>4</sup> = 3<sup>8</sup>",
      "<b>Exponent 0:</b> Das Ergebnis ist 1. <b>Minus im Exponenten:</b> Bilde den Kehrbruch. 5<sup>−2</sup> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 5²\"><i>1</i><i>5²</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 25\"><i>1</i><i>25</i></span> und <span class=\"j-kl\">(</span><span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span><span class=\"j-kl\">)</span><sup>−3</sup> = 2<sup>3</sup> = 8",
      "<b>Minus in der Basis:</b> Bei geradem Exponenten ist das Ergebnis positiv, bei ungeradem negativ. Ohne Klammer bleibt das Minus vorne stehen: −5<sup>2</sup> = −25, aber (−5)<sup>2</sup> = 25",
      "<b>Zehnerpotenzen:</b> 4,2 · 10<sup>3</sup> = 4200 (Komma 3 Stellen nach rechts) und 4,2 · 10<sup>−3</sup> = 0,0042 (Komma 3 Stellen nach links)",
    ],
  },

  reihen: [
    // ---------- 1: Potenzen ausrechnen (leicht) ----------
    {
      titel: "Potenzen ausrechnen", min: 6,
      info: "Eine Potenz ist eine kurze Malaufgabe: 3<sup>4</sup> heißt 3 · 3 · 3 · 3.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">3<sup>4</sup></span>", "§81", "3 · 3 · 3 · 3 = 9 · 9 = 81", ["Schreib die vier Dreier auf und nimm immer zwei zusammen.", "3 · 3 = 9. Und 9 · 9?"]],
        ["Berechne:<span class=\"j-rechnung\">0,2<sup>2</sup></span>", "§0,04", "0,2 · 0,2 = 0,04", ["2 · 2 = 4. Wo steht das Komma?", "Jeder Faktor hat eine Stelle nach dem Komma, das Ergebnis also zwei."]],
        ["Berechne:<span class=\"j-rechnung\"><span class=\"j-kl\">(</span><span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span><span class=\"j-kl\">)</span><sup>2</sup></span>", "§4/9", "<span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span> · <span class=\"br\" role=\"img\" aria-label=\"2 durch 3\"><i>2</i><i>3</i></span> = <span class=\"br\" role=\"img\" aria-label=\"4 durch 9\"><i>4</i><i>9</i></span>", ["Zähler mal Zähler, Nenner mal Nenner"]],
        ["Berechne:<span class=\"j-rechnung\">(−2)<sup>4</sup></span>", "§16", "(−2) · (−2) · (−2) · (−2) = 4 · 4 = 16", ["Minus mal Minus gibt Plus."]],
        ["Berechne:<span class=\"j-rechnung\">1<sup>80</sup> + 80<sup>1</sup></span>", "§81", "1<sup>80</sup> = 1 und 80<sup>1</sup> = 80, zusammen 81", ["1 · 1 · 1 · … bleibt immer 1.", "Hoch 1 heißt: Die Zahl steht nur einmal da."]],
        ["Berechne:<span class=\"j-rechnung\">500<sup>0</sup></span>", "§1", "Hoch 0 ergibt bei jeder Zahl außer 0 das Ergebnis 1.", ["Teile immer wieder durch die Basis: 500<sup>2</sup> = 250 000, 500<sup>1</sup> = 500, 500<sup>0</sup> = …"]],
      ],
    },

    // ---------- 2: Gleiche Basis (leicht) ----------
    {
      titel: "Gleiche Basis", min: 7,
      info: "Die Basis ist überall gleich. Dann rechnest du nur mit den Exponenten.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">2<sup>3</sup> · 2<sup>4</sup></span>", "§128", "2<sup>3</sup> · 2<sup>4</sup> = 2<sup>3 + 4</sup> = 2<sup>7</sup> = 128", ["Beim Malnehmen werden die Exponenten addiert.", "2<sup>7</sup> = 2<sup>5</sup> · 2<sup>2</sup> = 32 · 4"]],
        ["Berechne:<span class=\"j-rechnung\">7<sup>12</sup> : 7<sup>10</sup></span>", "§49", "7<sup>12</sup> : 7<sup>10</sup> = 7<sup>12 − 10</sup> = 7<sup>2</sup> = 49", ["Beim Teilen werden die Exponenten subtrahiert."]],
        ["Welcher Exponent fehlt?<span class=\"j-rechnung\">5<sup>3</sup> · 5<sup>☐</sup> = 5<sup>11</sup></span>", "§8", "3 + 8 = 11, also 5<sup>3</sup> · 5<sup>8</sup> = 5<sup>11</sup>", ["3 plus wie viel ist 11?"]],
        ["Welcher Exponent fehlt?<span class=\"j-rechnung\">10<sup>☐</sup> : 10<sup>4</sup> = 10<sup>3</sup></span>", "§7", "7 − 4 = 3, also 10<sup>7</sup> : 10<sup>4</sup> = 10<sup>3</sup>", ["Von welcher Zahl musst du 4 abziehen, damit 3 herauskommt?"]],
        ["Berechne:<span class=\"j-rechnung\">(3<sup>2</sup>)<sup>2</sup></span>", "§81", "(3<sup>2</sup>)<sup>2</sup> = 3<sup>2 · 2</sup> = 3<sup>4</sup> = 81", ["Steht die Potenz in einer Klammer, werden die Exponenten multipliziert."]],
        ["Berechne:<span class=\"j-rechnung\">2<sup>6</sup> : 2<sup>6</sup></span>", "§1", "2<sup>6 − 6</sup> = 2<sup>0</sup> = 1", ["Was kommt heraus, wenn du eine Zahl durch sich selbst teilst?"]],
      ],
    },

    // ---------- 3: Gleicher Exponent (leicht) ----------
    {
      titel: "Gleicher Exponent", min: 7,
      info: "Der Exponent ist überall gleich. Dann rechnest du nur mit den Basen.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">2<sup>3</sup> · 5<sup>3</sup></span>", "§1000", "2<sup>3</sup> · 5<sup>3</sup> = (2 · 5)<sup>3</sup> = 10<sup>3</sup> = 1000", ["Multipliziere zuerst die beiden Basen."]],
        ["Berechne:<span class=\"j-rechnung\">80<sup>2</sup> : 20<sup>2</sup></span>", "§16", "80<sup>2</sup> : 20<sup>2</sup> = (80 : 20)<sup>2</sup> = 4<sup>2</sup> = 16", ["Teile zuerst die Basen: 80 : 20"]],
        ["Welche Basis fehlt?<span class=\"j-rechnung\">4<sup>5</sup> · ☐<sup>5</sup> = 20<sup>5</sup></span>", "§5", "4 · 5 = 20, also 4<sup>5</sup> · 5<sup>5</sup> = 20<sup>5</sup>", ["4 mal wie viel ist 20?"]],
        ["Berechne:<span class=\"j-rechnung\">0,5<sup>4</sup> · 2<sup>4</sup></span>", "§1", "0,5<sup>4</sup> · 2<sup>4</sup> = (0,5 · 2)<sup>4</sup> = 1<sup>4</sup> = 1", ["Was ist 0,5 · 2?"]],
        ["Welche Regel steckt dahinter?<span class=\"j-rechnung\">6<sup>4</sup> · 3<sup>4</sup> = 18<sup>4</sup></span>", ["Exponenten addieren, Basis bleibt", "Basen addieren, Exponent bleibt", "*Basen multiplizieren, Exponent bleibt"], "Der Exponent 4 ist gleich. Du rechnest 6 · 3 = 18 und lässt den Exponenten stehen.", ["Wie kommst du von 6 und 3 zu 18?"]],
      ],
    },

    // ---------- 4: Minus im Exponenten (mittel) ----------
    {
      titel: "Minus im Exponenten", min: 7,
      info: "Ein Minus im Exponenten macht das Ergebnis nicht negativ. Es bedeutet: Kehrbruch bilden.",
      aufgaben: [
        ["Schreib als Bruch:<span class=\"j-rechnung\">5<sup>−2</sup></span>", "§1/25", "5<sup>−2</sup> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 5²\"><i>1</i><i>5²</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 25\"><i>1</i><i>25</i></span>", ["Schreib die Potenz ohne Minus in den Nenner: <span class=\"br\" role=\"img\" aria-label=\"1 durch 5²\"><i>1</i><i>5²</i></span>"]],
        ["Welchen Wert hat diese Potenz?<span class=\"j-rechnung\">4<sup>−3</sup></span>", ["*1/64", "−64", "−12", "1/12"], "4<sup>−3</sup> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 4³\"><i>1</i><i>4³</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 64\"><i>1</i><i>64</i></span>", ["Berechne 4 · 4 · 4."]],
        ["Berechne:<span class=\"j-rechnung\">2<sup>−4</sup> · 2<sup>6</sup></span>", "§4", "2<sup>−4 + 6</sup> = 2<sup>2</sup> = 4", ["Die Basis ist gleich. Was ist −4 + 6?"]],
        ["Berechne:<span class=\"j-rechnung\">4 + <span class=\"j-kl\">(</span><span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span><span class=\"j-kl\">)</span><sup>−2</sup></span>", "§8", "<span class=\"j-kl\">(</span><span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span><span class=\"j-kl\">)</span><sup>−2</sup> = 2<sup>2</sup> = 4, also 4 + 4 = 8", ["Der Kehrbruch von <span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span> ist 2."]],
        ["Welcher Exponent fehlt?<span class=\"j-rechnung\">0,001 = 10<sup>☐</sup></span>", "§-3", "0,001 = <span class=\"br\" role=\"img\" aria-label=\"1 durch 1000\"><i>1</i><i>1000</i></span> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 10³\"><i>1</i><i>10³</i></span> = 10<sup>−3</sup>", ["0,001 ist ein Tausendstel.", "1000 = 10<sup>3</sup>. Was ändert sich beim Kehrbruch?"]],
        ["Berechne:<span class=\"j-rechnung\">3<sup>0</sup> + 3<sup>−1</sup> · 3</span>", "§2", "3<sup>0</sup> = 1 und 3<sup>−1</sup> · 3 = <span class=\"br\" role=\"img\" aria-label=\"1 durch 3\"><i>1</i><i>3</i></span> · 3 = 1, zusammen 2", ["Punkt vor Strich: Rechne zuerst 3<sup>−1</sup> · 3."]],
      ],
    },

    // ---------- 5: Minus in der Basis (mittel) ----------
    {
      titel: "Minus in der Basis", min: 7,
      info: "Achte auf die Klammer. Sie entscheidet, ob das Minus mit potenziert wird.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">(−3)<sup>3</sup></span>", "§-27", "(−3) · (−3) · (−3) = 9 · (−3) = −27", ["Drei Minuszeichen: Ist das Ergebnis positiv oder negativ?"]],
        ["Berechne. Achtung, hier steht keine Klammer.<span class=\"j-rechnung\">−5<sup>2</sup></span>", "§-25", "Nur die 5 wird quadriert: −(5 · 5) = −25", ["Rechne zuerst 5<sup>2</sup>. Das Minus kommt danach dazu."]],
        ["Berechne:<span class=\"j-rechnung\">(−1)<sup>100</sup></span>", "§1", "100 ist gerade. Immer zwei Minuszeichen heben sich auf, das Ergebnis ist 1.", ["(−1)<sup>2</sup> = 1, (−1)<sup>3</sup> = −1, (−1)<sup>4</sup> = 1, …"]],
        ["Welcher Term hat den Wert −8?", ["*−2^3", "2^(−3)", "−4^2", "−8^0"], "−2<sup>3</sup> = −(2 · 2 · 2) = −8. Die anderen Werte sind <span class=\"br\" role=\"img\" aria-label=\"1 durch 8\"><i>1</i><i>8</i></span>, −16 und −1.", ["Rechne jeden Term aus. Nirgends steht eine Klammer, also kommt das Minus erst am Schluss dazu."]],
        ["Berechne:<span class=\"j-rechnung\">(−2)<sup>3</sup> · (−2)<sup>2</sup></span>", "§-32", "(−2)<sup>3 + 2</sup> = (−2)<sup>5</sup> = −32", ["Die Basis ist beide Male −2. Addiere die Exponenten.", "5 ist ungerade. Welches Vorzeichen hat das Ergebnis?"]],
        ["So rechnet Lea. Was stimmt nicht?<span class=\"j-rechnung\"><span class=\"j-kl\">(</span>−<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span><span class=\"j-kl\">)</span><sup>4</sup> = −<span class=\"br\" role=\"img\" aria-label=\"1 durch 16\"><i>1</i><i>16</i></span></span>", ["*Das Ergebnis muss positiv sein.", "Der Nenner muss 8 sein.", "Im Zähler muss 4 stehen."], "Der Exponent 4 ist gerade, also heben sich die Minuszeichen auf: <span class=\"j-kl\">(</span>−<span class=\"br\" role=\"img\" aria-label=\"1 durch 2\"><i>1</i><i>2</i></span><span class=\"j-kl\">)</span><sup>4</sup> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 16\"><i>1</i><i>16</i></span>", ["Zähle die Minuszeichen, wenn du die Potenz ausschreibst."]],
      ],
    },

    // ---------- 6: Große und kleine Zahlen (mittel) ----------
    {
      titel: "Große und kleine Zahlen", min: 8,
      info: "Mit Zehnerpotenzen schreibt man sehr große und sehr kleine Zahlen kürzer.",
      aufgaben: [
        ["Schreib ohne Zehnerpotenz:<span class=\"j-rechnung\">4,25 · 10<sup>4</sup></span>", "§42500", "Das Komma wandert 4 Stellen nach rechts: 42 500", ["10<sup>4</sup> = 10 000"]],
        ["Schreib ohne Zehnerpotenz:<span class=\"j-rechnung\">6,1 · 10<sup>−3</sup></span>", "§0,0061", "Das Komma wandert 3 Stellen nach links: 0,0061", ["10<sup>−3</sup> = 0,001. Das Ergebnis ist kleiner als 1."]],
        ["Der Radius der Erde ist etwa 6 Millionen Meter lang. Welcher Exponent fehlt?<span class=\"j-rechnung\">6 000 000 = 6 · 10<sup>☐</sup></span>", "§6", "1 Million hat 6 Nullen: 6 000 000 = 6 · 10<sup>6</sup>", ["Zähle die Nullen."]],
        ["Ein Haar ist etwa 0,00007 m dick. Welcher Exponent fehlt?<span class=\"j-rechnung\">0,00007 = 7 · 10<sup>☐</sup></span>", "§-5", "Die 7 steht an der 5. Stelle nach dem Komma: 7 · 10<sup>−5</sup>", ["An welcher Stelle nach dem Komma steht die 7?", "Die Zahl ist kleiner als 1. Was heißt das für den Exponenten?"]],
        ["Auf eine Festplatte passen 2 · 10<sup>12</sup> Byte. Ein Film braucht 4 · 10<sup>9</sup> Byte. Wie viele Filme passen darauf?", "§500", "2 : 4 = 0,5 und 10<sup>12</sup> : 10<sup>9</sup> = 10<sup>3</sup>, also 0,5 · 1000 = 500", ["Teile die Zahlen vorne und die Zehnerpotenzen getrennt.", "10<sup>12</sup> : 10<sup>9</sup> = 10<sup>3</sup> = 1000"]],
        ["Licht legt in einer Sekunde 3 · 10<sup>8</sup> m zurück. Wie viele Kilometer sind das?", "§300000|km", "1 km = 10<sup>3</sup> m, also 3 · 10<sup>8</sup> : 10<sup>3</sup> = 3 · 10<sup>5</sup> = 300 000", ["1 km hat 1000 m. Teile durch 10<sup>3</sup>."]],
      ],
    },

    // ---------- 7: Lücken füllen (mittel) ----------
    {
      titel: "Lücken füllen", min: 7,
      schritte: [
        {
          art: "paare", titel: "Was gehört zusammen?",
          info: "Wähle zu jedem Term den passenden Wert aus.",
          paare: [
            ["2<sup>3</sup> · 2<sup>2</sup>", "32"],
            ["2<sup>5</sup> · 2<sup>−3</sup>", "4"],
            ["(2<sup>2</sup>)<sup>3</sup>", "64"],
            ["2<sup>7</sup> : 2<sup>7</sup>", "1"],
            ["2<sup>−1</sup>", "0,5"],
          ],
          hilfe: [
            "Schreib zuerst jeden Term als eine einzige Potenz.",
            "2<sup>5</sup> · 2<sup>−3</sup> = 2<sup>2</sup>",
          ],
        },
        {
          info: "Welche Zahl gehört in das Kästchen?",
          aufgaben: [
            ["<span class=\"j-rechnung\">3<sup>5</sup> = 3<sup>2</sup> · 3<sup>☐</sup></span>", "§3", "2 + 3 = 5, also 3<sup>5</sup> = 3<sup>2</sup> · 3<sup>3</sup>", ["2 plus wie viel ist 5?"]],
            ["<span class=\"j-rechnung\">(4<sup>☐</sup>)<sup>3</sup> = 4<sup>12</sup></span>", "§4", "4 · 3 = 12, also (4<sup>4</sup>)<sup>3</sup> = 4<sup>12</sup>", ["Die Exponenten werden multipliziert: ☐ · 3 = 12"]],
            ["<span class=\"j-rechnung\">2<sup>☐</sup> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 8\"><i>1</i><i>8</i></span></span>", "§-3", "8 = 2<sup>3</sup>, also <span class=\"br\" role=\"img\" aria-label=\"1 durch 8\"><i>1</i><i>8</i></span> = 2<sup>−3</sup>", ["Schreib 8 als Zweierpotenz. Was macht der Bruch daraus?"]],
            ["<span class=\"j-rechnung\">☐<sup>3</sup> = −27</span>", "§-3", "(−3) · (−3) · (−3) = −27, also −3", ["Welche Zahl ergibt dreimal mit sich selbst malgenommen 27? Achte auf das Vorzeichen."]],
            ["<span class=\"j-rechnung\">10<sup>☐</sup> · 10<sup>−2</sup> = 10<sup>5</sup></span>", "§7", "7 + (−2) = 5, also 10<sup>7</sup> · 10<sup>−2</sup> = 10<sup>5</sup>", ["Welche Zahl minus 2 ergibt 5?"]],
          ],
        },
      ],
    },

    // ---------- 8: Fehler finden (schwer) ----------
    {
      titel: "Fehler finden", min: 8,
      info: "Hier hat jeder einen Fehler gemacht. Im Test sollst du solche Fehler beschreiben oder verbessern.",
      aufgaben: [
        ["So rechnet Tim. Was hat er falsch gemacht?<span class=\"j-rechnung\">2<sup>3</sup> · 2<sup>4</sup> = 4<sup>7</sup></span>", ["Er hätte die Exponenten multiplizieren müssen.", "*Die Basis 2 bleibt gleich. Er hat sie auch multipliziert.", "Er hätte die Exponenten subtrahieren müssen."], "Bei gleicher Basis werden nur die Exponenten addiert: 2<sup>3</sup> · 2<sup>4</sup> = 2<sup>7</sup>", ["Schreib beide Potenzen als Malaufgabe aus. Wie viele Zweier sind es?"]],
        ["So rechnet Mia. Wie heißt das richtige Ergebnis?<span class=\"j-rechnung\">3<sup>2</sup> + 3<sup>3</sup> = 3<sup>5</sup></span>", "§36", "Für Plus gibt es keine Regel, hier muss man ausrechnen: 9 + 27 = 36", ["Die Regeln gelten nur für Mal und Geteilt.", "Rechne beide Potenzen einzeln aus."]],
        ["So rechnet Ben. Wie heißt das richtige Ergebnis?<span class=\"j-rechnung\">900<sup>2</sup> : 300<sup>2</sup> = 3</span>", "§9", "(900 : 300)<sup>2</sup> = 3<sup>2</sup> = 9. Ben hat den Exponenten vergessen.", ["900 : 300 = 3. Was fehlt noch?"]],
        ["So rechnet Nele. Welcher Wert ist richtig?<span class=\"j-rechnung\">5<sup>−1</sup> = −5</span>", "§1/5", "Das Minus im Exponenten bedeutet Kehrbruch: 5<sup>−1</sup> = <span class=\"br\" role=\"img\" aria-label=\"1 durch 5\"><i>1</i><i>5</i></span>", ["Bilde den Kehrbruch von 5."]],
        ["So rechnet Ali. Welcher Exponent ist richtig?<span class=\"j-rechnung\">(10<sup>2</sup>)<sup>3</sup> = 10<sup>5</sup></span>", "§6", "Bei einer Potenz einer Potenz wird multipliziert: 2 · 3 = 6, also 10<sup>6</sup>", ["(10<sup>2</sup>)<sup>3</sup> = 10<sup>2</sup> · 10<sup>2</sup> · 10<sup>2</sup>"]],
      ],
    },

    // ---------- 9: Mehrere Regeln (schwer) ----------
    {
      titel: "Mehrere Regeln", min: 9,
      info: "Hier brauchst du mehr als eine Regel. Schreib jeden Schritt auf.",
      aufgaben: [
        ["Berechne:<span class=\"j-rechnung\">10<sup>7</sup> · 10<sup>−3</sup> : 10<sup>2</sup></span>", "§100", "10<sup>7 − 3 − 2</sup> = 10<sup>2</sup> = 100", ["Die Basis ist immer 10. Rechne nur mit den Exponenten."]],
        ["Berechne:<span class=\"j-rechnung\">(3<sup>4</sup>)<sup>2</sup> : 3<sup>6</sup></span>", "§9", "3<sup>8</sup> : 3<sup>6</sup> = 3<sup>2</sup> = 9", ["Zuerst die Klammer: 4 · 2 = 8"]],
        ["Berechne:<span class=\"j-rechnung\">6<sup>5</sup> : 3<sup>5</sup> : 2<sup>3</sup></span>", "§4", "6<sup>5</sup> : 3<sup>5</sup> = 2<sup>5</sup> und 2<sup>5</sup> : 2<sup>3</sup> = 2<sup>2</sup> = 4", ["Die ersten beiden Potenzen haben denselben Exponenten.", "6 : 3 = 2, also 2<sup>5</sup> : 2<sup>3</sup>"]],
        ["Welcher Term ist gleichwertig zu x<sup>12</sup>?", ["x^24 : x^2", "x^3 · x^4", "x^6 + x^6", "*x^24 : x^12"], "x<sup>24</sup> : x<sup>12</sup> = x<sup>24 − 12</sup> = x<sup>12</sup>. Die anderen ergeben x<sup>22</sup>, x<sup>7</sup> und 2x<sup>6</sup>.", ["Fass jeden Term zu einer Potenz zusammen. Achte auf das Rechenzeichen."]],
        ["Berechne:<span class=\"j-rechnung\">9<sup>2</sup> : 3<sup>3</sup></span>", "§3", "9 = 3<sup>2</sup>, also 9<sup>2</sup> = 3<sup>4</sup>. Dann 3<sup>4</sup> : 3<sup>3</sup> = 3<sup>1</sup> = 3", ["Schreib 9 als Dreierpotenz."]],
        ["Berechne:<span class=\"j-rechnung\">25 · 5<sup>−3</sup> · 5<sup>2</sup></span>", "§5", "25 = 5<sup>2</sup>, also 5<sup>2 − 3 + 2</sup> = 5<sup>1</sup> = 5", ["Schreib 25 als Fünferpotenz."]],
      ],
    },

    // ---------- 10: Genau hinschauen (schwer) ----------
    {
      titel: "Genau hinschauen", min: 9,
      info: "Diese Fragen gehen nur mit Nachdenken. Probier mehrere Zahlen aus, auch Brüche und negative Zahlen.",
      aufgaben: [
        ["Jonas behauptet: „Wenn ich eine Zahl quadriere, wird sie immer größer.“ Mit welcher Zahl kannst du ihn widerlegen?", ["2,5", "−3", "4", "*0,4"], "0,4<sup>2</sup> = 0,16. Das ist kleiner als 0,4. Ein Gegenbeispiel genügt.", ["Setz jede Zahl ein und vergleiche."]],
        ["Welche Zahl zeigt, dass x<sup>3</sup> nicht immer größer ist als x<sup>2</sup>?", ["*0,5", "1,5", "3", "10"], "0,5<sup>3</sup> = 0,125 und 0,5<sup>2</sup> = 0,25. Hier ist x<sup>3</sup> kleiner.", ["Nimmt man eine Zahl zwischen 0 und 1 noch einmal mal, wird sie kleiner."]],
        ["Für welche zwei Zahlen gilt x<sup>2</sup> = x?", "§0;1", "0 · 0 = 0 und 1 · 1 = 1. Bei allen anderen Zahlen ändert sich der Wert.", ["Probiere kleine Zahlen aus."]],
        ["2<sup>10</sup> = 1024. Wie groß ist 2<sup>11</sup>?", "§2048", "2<sup>11</sup> = 2<sup>10</sup> · 2 = 1024 · 2 = 2048", ["Eine Zwei mehr heißt: noch einmal verdoppeln."]],
        ["Welcher Exponent fehlt?<span class=\"j-rechnung\">4<sup>5</sup> = 2<sup>☐</sup></span>", "§10", "4 = 2<sup>2</sup>, also 4<sup>5</sup> = (2<sup>2</sup>)<sup>5</sup> = 2<sup>10</sup>", ["Schreib 4 als Zweierpotenz."]],
        ["2<sup>10</sup> ist etwas mehr als 1000. Was ist also größer?", ["10^9", "Beide sind gleich groß.", "*2^30"], "2<sup>30</sup> = (2<sup>10</sup>)<sup>3</sup> = 1024<sup>3</sup> und 10<sup>9</sup> = (10<sup>3</sup>)<sup>3</sup> = 1000<sup>3</sup>, also ist 2<sup>30</sup> größer.", ["Schreib beide Zahlen als dritte Potenz: 2<sup>30</sup> = (2<sup>10</sup>)<sup>3</sup>"]],
      ],
    },
  ],
});

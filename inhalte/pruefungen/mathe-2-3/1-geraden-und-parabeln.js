/* Prüfungstraining Mathematik II/III, Kachel 1: Teil A: Geraden und Parabeln

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner darüber. */

PRUEFUNG_M2.push({
  titel: "Teil A: Geraden und Parabeln",
  bild: "bilder/pruefung/k-m2-1.svg",
  info: "Ablesen, umformen, Gleichungen aufstellen",
  material: "Formelsammlung, Papier und Stift. Kein Taschenrechner!",
  start: "In Teil A geht es fast immer auch um Parabeln und Geraden. Hier übst du alles, was dabei vorkommt, ohne Taschenrechner.",

  wissen: {
    bild: "m2-1a.svg",
    alt: "Parabel mit Scheitel S(2 | −3), einem Schritt nach rechts und einem Schritt nach oben",
    text: [
      "<b>Scheitelform:</b> y = a(x − x<sub>S</sub>)² + y<sub>S</sub>. Den Scheitel S(x<sub>S</sub> | y<sub>S</sub>) liest du direkt ab. Achte auf das Minus in der Klammer.",
      "<b>Den Faktor a ablesen:</b> Geh vom Scheitel 1 nach rechts. So viel, wie es dann bis zur Parabel nach oben geht, ist a. Geht es nach unten, ist a negativ.",
      "<b>Allgemeine Form:</b> y = ax² + bx + c. Bei c schneidet die Parabel die y-Achse.",
      "<b>Gerade:</b> y = mx + t mit der Steigung m und dem y-Achsenabschnitt t. Stehen zwei Geraden senkrecht aufeinander, gilt m₁ · m₂ = −1.",
    ],
  },

  reihen: [
    // ---------- 1: Aus dem Graphen ablesen (leicht) ----------
    {
      titel: "Aus dem Graphen ablesen", min: 8,
      bild: "m2-1b.svg",
      alt: "Koordinatensystem mit der nach oben geöffneten Parabel p und der steigenden Geraden g",
      info: "Lies die Punkte genau ab. In der Prüfung liegen sie auf den Gitterpunkten.",
      aufgaben: [
        ["Wo liegt der Scheitel der Parabel p?", ["S(−4 | 1)", "*S(1 | −4)", "S(−1 | −4)", "S(1 | 4)"], "Der tiefste Punkt liegt bei x = 1 und y = −4. Zuerst kommt immer die x-Koordinate.", ["Such den tiefsten Punkt der Parabel. Geh von dort senkrecht zur x-Achse."]],
        ["Geh vom Scheitel 1 nach rechts. Wie groß ist der Faktor a?", "§1", "Von S(1 | −4) kommst du zu (2 | −3). Es geht 1 nach oben, also a = 1.", ["Der Punkt neben dem Scheitel hat die x-Koordinate 2. Welche y-Koordinate liest du ab?"]],
        ["Gib die Gleichung von p an.", "§y=(x-1)²-4", "Scheitelform mit S(1 | −4) und a = 1: y = (x − 1)² − 4", ["Setz S in y = a(x − x<sub>S</sub>)² + y<sub>S</sub> ein. a = 1 schreibt man nicht hin."]],
        ["Welche Wertemenge hat p?", ["y ≤ −4", "*y ≥ −4", "y ≥ 1", "x ≥ 1"], "Die Parabel ist nach oben offen. Der kleinste y-Wert ist der vom Scheitel, also −4.", ["Welche y-Werte kommen vor? Wo ist der kleinste?"]],
        ["Lies die Steigung der Geraden g ab.", "§0,5", "Von (0 | 2) geht es 2 nach rechts und 1 nach oben: m = 1 : 2 = 0,5", ["Such zwei Gitterpunkte auf der Geraden, zum Beispiel (0 | 2) und (2 | 3)."]],
        ["Gib die Gleichung von g an.", "§y=0,5x+2", "m = 0,5 und t = 2, also y = 0,5x + 2", ["t ist die Stelle, an der g die y-Achse schneidet."]],
      ],
    },

    // ---------- 2: Nach unten geöffnet (leicht) ----------
    {
      titel: "Nach unten geöffnet", min: 8,
      schritte: [
        {
          bild: "m2-1c.svg",
          alt: "Koordinatensystem mit der nach unten geöffneten Parabel q",
          info: "Diese Parabel ist breiter und nach unten offen. Lies wieder zuerst den Scheitel ab.",
          aufgaben: [
            ["Vom Scheitel S(−1 | 4) geht es 2 nach rechts und 2 nach unten bis zur Parabel. Wie groß ist a?", "§-0,5", "Setz den Punkt (1 | 2) ein: 2 = a · (1 + 1)² + 4, also −2 = 4a und a = −0,5.", ["Setz den Punkt (1 | 2) in y = a(x + 1)² + 4 ein.", "2 = a · 4 + 4. Löse nach a auf."]],
            ["Gib die Gleichung von q an.", "§y=-0,5(x+1)²+4", "y = −0,5(x + 1)² + 4. In der Klammer steht +, weil x<sub>S</sub> = −1 ist.", ["x − (−1) ist dasselbe wie x + 1."]],
            ["Welche Gerade ist die Symmetrieachse von q?", ["y = −1", "x = 1", "y = 4", "*x = −1"], "Die Symmetrieachse geht senkrecht durch den Scheitel. Alle Punkte darauf haben x = −1.", ["Die Achse verläuft senkrecht. Was haben alle ihre Punkte gemeinsam?"]],
            ["In welcher Höhe schneidet q die y-Achse?", "§3,5", "x = 0 einsetzen: y = −0,5 · 1² + 4 = 3,5", ["Auf der y-Achse ist x = 0. Setz das in die Gleichung ein."]],
          ],
        },
        {
          art: "ordnen", titel: "Welche Wertemenge?",
          info: "Schau auf das Vorzeichen von a und auf den Scheitel.",
          gruppen: ["y ≥ 3", "y ≤ 3", "y ≥ −3"],
          dinge: [
            ["y = 2(x − 1)² + 3", 0],
            ["y = −x² + 3", 1],
            ["y = 0,5(x + 3)² − 3", 2],
            ["y = 4x² + 3", 0],
            ["y = −0,25(x − 3)² + 3", 1],
            ["y = x² − 3", 2],
          ],
          hilfe: [
            "a positiv: Die Parabel ist nach oben offen, der Scheitel ist der tiefste Punkt.",
          ],
        },
      ],
    },

    // ---------- 3: Zwei Geraden (leicht) ----------
    {
      titel: "Zwei Geraden", min: 9,
      bild: "m2-1d.svg",
      alt: "Koordinatensystem mit der steilen, steigenden Geraden g und der fallenden Geraden h",
      info: "<b>Angabe:</b> Im Koordinatensystem siehst du die Geraden g und h.",
      aufgaben: [
        ["Lies die Steigung von g ab.", "§2", "Von (0 | −1) geht es 1 nach rechts und 2 nach oben: m = 2 : 1 = 2", ["Geh von (0 | −1) um 1 nach rechts. Wie viel geht es nach oben?"]],
        ["Gib die Gleichung von g an.", "§y=2x-1", "m = 2 und t = −1, also y = 2x − 1", ["Wo schneidet g die y-Achse?"]],
        ["Gib die Gleichung von h an.", "§y=-0,5x+4", "h schneidet die y-Achse bei 4. Von dort geht es 2 nach rechts und 1 nach unten: m = −0,5, also y = −0,5x + 4", ["h fällt, also ist die Steigung negativ.", "Von (0 | 4) zu (2 | 3): 1 nach unten auf 2 nach rechts"]],
        ["In welchem Punkt schneiden sich g und h?", "§(2|3)", "Gleichsetzen: 2x − 1 = −0,5x + 4, also 2,5x = 5 und x = 2. Dann y = 2 · 2 − 1 = 3. Schnittpunkt (2 | 3)", ["Setz die beiden Terme gleich: 2x − 1 = −0,5x + 4"]],
        ["Welcher Winkel liegt zwischen g und h?", ["45°", "60°", "*90°", "120°"], "m₁ · m₂ = 2 · (−0,5) = −1. Die Geraden stehen senkrecht aufeinander.", ["Multipliziere die beiden Steigungen."]],
        ["Wo schneidet h die x-Achse? Gib die x-Koordinate an.", "§8", "0 = −0,5x + 4, also 0,5x = 4 und x = 8", ["Auf der x-Achse ist y = 0."]],
        ["Liegt der Punkt P(10 | 19) auf g?", ["*ja, weil 2 · 10 − 1 = 19", "nein, weil 2 · 10 + 1 = 21", "nein, weil 2 · 19 − 1 = 37"], "Setz x = 10 in y = 2x − 1 ein. Kommt 19 heraus, liegt P auf der Geraden.", ["Die erste Zahl ist x. Setz sie ein."]],
      ],
    },

    // ---------- 4: Von einer Form in die andere (mittel) ----------
    {
      titel: "Von einer Form in die andere", min: 10,
      info: "Binomische Formeln: (a + b)² = a² + 2ab + b² und (a − b)² = a² − 2ab + b²",
      aufgaben: [
        ["Bring y = (x − 3)² − 4 in die allgemeine Form.", "§term:x²-6x+5", "(x − 3)² = x² − 6x + 9, also y = x² − 6x + 9 − 4 = x² − 6x + 5", ["Löse zuerst nur die Klammer auf: (x − 3)² = x² − 6x + …", "Ziehe danach die 4 ab."]],
        ["Bring y = −2(x + 1)² + 5 in die allgemeine Form.", "§term:-2x²-4x+3", "(x + 1)² = x² + 2x + 1. Mal −2: −2x² − 4x − 2. Dann + 5: y = −2x² − 4x + 3", ["Zuerst die Klammer ausrechnen, dann mit −2 malnehmen, zum Schluss 5 addieren."]],
        ["Jetzt rückwärts: Welche Zahl macht aus x² + 6x + ☐ eine binomische Formel?", "§9", "Die Hälfte von 6 ist 3 und 3² = 9: x² + 6x + 9 = (x + 3)²", ["Halbiere die Zahl vor dem x und quadriere das Ergebnis."]],
        ["Es gilt y = x² + 6x + 4 = (x + 3)² + ☐. Welche Zahl gehört in das Kästchen?", "§-5", "(x + 3)² = x² + 6x + 9. Du brauchst aber nur + 4, also 4 − 9 = −5.", ["Du hast 9 ergänzt. Wie kommst du von 9 zu 4?"]],
        ["Wo liegt der Scheitel von y = 0,5x² − 2x − 1?", ["S(−2 | −3)", "*S(2 | −3)", "S(2 | −1)", "S(4 | −1)"], "0,5(x² − 4x) − 1 = 0,5(x² − 4x + 4) − 2 − 1 = 0,5(x − 2)² − 3", ["Klammere zuerst 0,5 aus: 0,5(x² − 4x) − 1", "Ergänze in der Klammer 4. Wie viel hast du damit wirklich dazugezählt?"]],
      ],
    },

    // ---------- 5: Gleichungen aufstellen (mittel) ----------
    {
      titel: "Gleichungen aufstellen", min: 9,
      info: "Setz die Punkte in die passende Form ein und rechne aus, was noch fehlt.",
      aufgaben: [
        ["Eine Parabel hat den Scheitel S(1 | 2) und geht durch P(3 | 10). Wie groß ist a?", "§2", "10 = a · (3 − 1)² + 2, also 8 = 4a und a = 2", ["Setz S und P in die Scheitelform ein: 10 = a(3 − 1)² + 2"]],
        ["Eine nach unten geöffnete Normalparabel hat den Scheitel S(−4 | 1). Gib ihre Gleichung an.", "§y=-(x+4)²+1", "Normalparabel nach unten: a = −1. Also y = −(x + 4)² + 1", ["Bei einer Normalparabel ist a = 1 oder a = −1."]],
        ["Eine Gerade geht durch A(−2 | 1) und B(4 | 4). Wie groß ist ihre Steigung?", "§0,5", "m = (4 − 1) : (4 − (−2)) = 3 : 6 = 0,5", ["Unterschied der y-Werte geteilt durch Unterschied der x-Werte"]],
        ["Gib die Gleichung der Geraden AB an.", "§y=0,5x+2", "1 = 0,5 · (−2) + t, also t = 2 und y = 0,5x + 2", ["Setz A(−2 | 1) in y = 0,5x + t ein."]],
        ["Die Gerade h steht senkrecht auf AB und geht durch P(1 | 3). Gib ihre Gleichung an.", "§y=-2x+5", "m₁ · m₂ = −1, also m = −2. Mit P: 3 = −2 · 1 + t, also t = 5 und y = −2x + 5", ["Für senkrechte Geraden gilt m₁ · m₂ = −1.", "m = −2. Setz jetzt P ein."]],
      ],
    },

    // ---------- 6: Parabel durch zwei Punkte (mittel) ----------
    {
      titel: "Parabel durch zwei Punkte", min: 8,
      info: "<b>Angabe:</b> Die Parabel p hat die Gleichung y = −x² + bx + c. Die Punkte A(0 | −1) und B(4 | −1) liegen auf p.",
      aufgaben: [
        ["Setz A(0 | −1) ein. Wie groß ist c?", "§-1", "−1 = −0² + b · 0 + c, also c = −1", ["Für x = 0 bleibt nur c übrig."]],
        ["Setz B(4 | −1) ein. Wie groß ist b?", "§4", "−1 = −16 + 4b − 1, also 4b = 16 und b = 4", ["−1 = −(4²) + b · 4 − 1"]],
        ["A und B liegen gleich hoch. Welche x-Koordinate hat dann der Scheitel?", "§2", "Eine Parabel ist symmetrisch. Der Scheitel liegt genau in der Mitte zwischen x = 0 und x = 4, also bei x = 2.", ["Der Scheitel liegt auf der Symmetrieachse. Wo muss sie zwischen A und B verlaufen?"]],
        ["p hat die Gleichung y = −x² + 4x − 1. Welche y-Koordinate hat der Scheitel?", "§3", "x = 2 einsetzen: y = −4 + 8 − 1 = 3", ["Setz x = 2 in die Gleichung ein."]],
        ["Welche Wertemenge hat p?", ["y ≥ 3", "*y ≤ 3", "y ≤ 2", "y ≤ −1"], "Die Parabel ist nach unten offen, ihr höchster y-Wert ist 3.", ["Vor dem x² steht ein Minus. Wohin ist die Parabel offen?"]],
      ],
    },

    // ---------- 7: Parabeln verschieben (mittel) ----------
    {
      titel: "Parabeln verschieben", min: 9,
      bild: "m2-1e.svg",
      alt: "Gestrichelt die Normalparabel n, dazu zwei verschobene Normalparabeln: p weiter rechts und tiefer, q weiter links und höher",
      info: "<b>Angabe:</b> Die Normalparabel n hat die Gleichung y = x². Durch Verschieben entstehen p und q.",
      aufgaben: [
        ["p entsteht, wenn du n um 3 nach rechts und um 2 nach unten verschiebst. Gib die Gleichung von p an.", "§y=(x-3)²-2", "Der Scheitel wandert von (0 | 0) nach (3 | −2), also y = (x − 3)² − 2", ["Wo liegt der Scheitel nach dem Verschieben?"]],
        ["Bring die Gleichung von p in die allgemeine Form.", "§term:x²-6x+7", "(x − 3)² − 2 = x² − 6x + 9 − 2 = x² − 6x + 7", ["(x − 3)² = x² − 6x + 9"]],
        ["q hat die Gleichung y = (x + 2)² + 1. Wie wurde n verschoben?", ["*2 nach links und 1 nach oben", "2 nach rechts und 1 nach oben", "1 nach links und 2 nach oben", "2 nach links und 1 nach unten"], "Der Scheitel von q liegt bei (−2 | 1).", ["Lies den Scheitel ab und achte auf das Vorzeichen in der Klammer."]],
        ["p wird an der x-Achse gespiegelt. Gib die neue Gleichung an.", "§y=-(x-3)²+2", "Beim Spiegeln wechseln alle y-Werte das Vorzeichen. Der Scheitel liegt dann bei (3 | 2) und die Parabel ist nach unten offen: y = −(x − 3)² + 2", ["Wo liegt der Scheitel nach dem Spiegeln? Wohin ist die Parabel offen?"]],
        ["Welche Parabel hat mit q keinen gemeinsamen Punkt?", ["y = −(x + 2)² + 1", "y = −(x + 2)² + 4", "*y = −(x + 2)² − 1", "y = x²"], "q ist nach oben offen und geht nur bis y = 1 hinunter. y = −(x + 2)² − 1 geht nur bis y = −1 hinauf. Die beiden treffen sich nie.", ["q hat keine Punkte unter y = 1. Welche der Parabeln bleibt immer darunter?"]],
      ],
    },

    // ---------- 8: Schnittpunkte berechnen (schwer) ----------
    {
      titel: "Schnittpunkte berechnen", min: 11,
      info: "Setz gleich, bring alles auf eine Seite und löse die Gleichung. Alles ohne Taschenrechner.",
      aufgaben: [
        ["Wo schneidet y = (x − 1)² − 4 die x-Achse? Gib beide x-Werte an.", "§-1;3", "(x − 1)² = 4, also x − 1 = 2 oder x − 1 = −2. Damit x = 3 oder x = −1.", ["Setz y = 0 und zieh die Wurzel. Es gibt zwei Lösungen."]],
        ["Die Parabel y = x² − 2 und die Gerade y = x schneiden sich. Gib beide x-Werte an.", "§-1;2", "x² − 2 = x, also x² − x − 2 = 0 und (x − 2)(x + 1) = 0. Damit x = 2 oder x = −1.", ["Setz gleich: x² − x − 2 = 0", "Welche zwei Zahlen ergeben mal −2 und plus −1? Oder nimm die Lösungsformel."]],
        ["Die Parabeln y = x² − 4x + 5 und y = −x² + 2x + 1 schneiden sich zweimal. Gib beide x-Werte an.", "§1;2", "2x² − 6x + 4 = 0, also x² − 3x + 2 = 0 und x = (3 ± √(9 − 8)) : 2. Damit x = 1 oder x = 2.", ["Bring alles auf eine Seite: 2x² − 6x + 4 = 0", "Teile durch 2, bevor du die Lösungsformel nimmst."]],
        ["Welche Koordinaten hat der linke dieser beiden Schnittpunkte?", "§(1|2)", "Links heißt kleinerer x-Wert: x = 1. Dann y = 1 − 4 + 5 = 2, also (1 | 2).", ["Setz x = 1 in eine der beiden Gleichungen ein."]],
        ["Wie viele gemeinsame Punkte haben y = x² + 3 und y = 2x + 1?", ["einen", "*keinen", "zwei"], "x² − 2x + 2 = 0 hat die Diskriminante 4 − 8 = −4. Unter der Wurzel steht eine negative Zahl, also gibt es keine Lösung.", ["Setz gleich und schau nur auf die Zahl unter der Wurzel."]],
      ],
    },

    // ---------- 9: Der Springbrunnen (schwer) ----------
    {
      titel: "Der Springbrunnen", min: 12,
      bild: "m2-1f.svg",
      alt: "Ein Wasserstrahl steigt von O aus in einem Bogen hoch und fällt 6 Meter weiter wieder auf den Boden. Der höchste Punkt liegt 4,5 Meter hoch. Unter dem Bogen steht ein Kind.",
      info: "<b>Angabe:</b> Ein Wasserstrahl tritt in O(0 | 0) aus dem Boden. 6 m weiter trifft er wieder auf. An der höchsten Stelle ist er 4,5 m hoch. Er hat die Form einer Parabel. 1 Einheit ist 1 m.",
      aufgaben: [
        ["Welche Koordinaten hat der höchste Punkt?", "§(3|4,5)", "Er liegt genau in der Mitte zwischen 0 und 6, also bei x = 3. S(3 | 4,5)", ["Eine Parabel ist symmetrisch. Welche x-Koordinate liegt in der Mitte?"]],
        ["Wie groß ist der Faktor a?", "§-0,5", "O(0 | 0) einsetzen: 0 = a · (0 − 3)² + 4,5, also 9a = −4,5 und a = −0,5", ["Setz S und den Punkt O in die Scheitelform ein.", "0 = a · 9 + 4,5"]],
        ["Gib die Gleichung der Parabel an.", "§y=-0,5(x-3)²+4,5", "y = −0,5(x − 3)² + 4,5", ["Setz a und S in die Scheitelform ein."]],
        ["Wie hoch ist das Wasser 1 m neben O?", "§2,5|m", "y = −0,5 · (1 − 3)² + 4,5 = −0,5 · 4 + 4,5 = 2,5", ["Setz x = 1 ein."]],
        ["Ein Kind ist 1,60 m groß und steht 5 m neben O. Fliegt das Wasser über seinen Kopf?", ["*ja, dort ist das Wasser 2,5 m hoch", "nein, dort ist das Wasser 1,5 m hoch", "nein, dort ist das Wasser schon am Boden"], "x = 5 liegt genauso weit vom Scheitel weg wie x = 1. Also ist das Wasser auch dort 2,5 m hoch.", ["Wie weit ist x = 5 vom Scheitel weg? Nutze die Symmetrie."]],
        ["An zwei Stellen ist das Wasser genau 4 m hoch. Gib beide x-Werte an.", "§2;4", "−0,5(x − 3)² + 4,5 = 4, also (x − 3)² = 1. Damit x = 4 oder x = 2.", ["Setz den Term gleich 4 und löse nach (x − 3)² auf."]],
      ],
    },

    // ---------- 10: Schneiden, berühren, vorbei (schwer) ----------
    {
      titel: "Schneiden, berühren, vorbei", min: 13,
      bild: "m2-1g.svg",
      alt: "Parabel p mit drei parallelen, steigenden Geraden: g1 schneidet die Parabel zweimal, g2 berührt sie, g3 geht rechts an ihr vorbei",
      info: "<b>Angabe:</b> Die Parabel p hat die Gleichung y = x² − 2x + 3. Die Geraden g<sub>1</sub>, g<sub>2</sub> und g<sub>3</sub> haben alle die Gleichung y = 2x + t, aber verschiedene t.",
      aufgaben: [
        ["Setz p und y = 2x + t gleich. Welche Gleichung entsteht?", ["*x² − 4x + 3 − t = 0", "x² + 3 − t = 0", "x² − 4x + 3 + t = 0", "x² + 4x + 3 − t = 0"], "x² − 2x + 3 = 2x + t. Bring 2x und t nach links: x² − 4x + 3 − t = 0", ["Zieh auf beiden Seiten 2x und t ab."]],
        ["Für welches t gibt es genau einen gemeinsamen Punkt?", "§-1", "Die Diskriminante muss 0 sein: 16 − 4 · (3 − t) = 4 + 4t = 0, also t = −1", ["Berühren heißt: Die Gleichung hat genau eine Lösung. Was muss für die Diskriminante gelten?", "(−4)² − 4 · 1 · (3 − t) = 0"]],
        ["Welche Koordinaten hat der Berührpunkt?", "§(2|3)", "Mit t = −1: x² − 4x + 4 = 0, also (x − 2)² = 0 und x = 2. Dann y = 2 · 2 − 1 = 3. Berührpunkt (2 | 3)", ["Setz t = −1 in die Gleichung ein: x² − 4x + 4 = 0"]],
        ["Für welche t schneidet die Gerade die Parabel zweimal?", ["t < −1", "*t > −1", "t > 3", "für jedes t"], "4 + 4t > 0, also t > −1. Im Bild ist das g<sub>1</sub>.", ["Schau ins Bild: Liegt g<sub>1</sub> höher oder tiefer als g<sub>2</sub>?"]],
        ["g<sub>2</sub> mit y = 2x − 1 schließt mit den beiden Achsen ein kleines Dreieck ein. Wie groß ist sein Flächeninhalt?", "§0,25|FE", "g<sub>2</sub> schneidet die y-Achse bei −1 und die x-Achse bei 0,5. A = ½ · 1 · 0,5 = 0,25", ["Berechne zuerst beide Achsenschnittpunkte.", "Das Dreieck ist rechtwinklig. Der rechte Winkel liegt im Ursprung."]],
        ["Welche Gerade steht im Berührpunkt (2 | 3) senkrecht auf g<sub>2</sub>?", "§y=-0,5x+4", "m = −1 : 2 = −0,5. Punkt einsetzen: 3 = −0,5 · 2 + t, also t = 4 und y = −0,5x + 4", ["Für senkrechte Geraden gilt m₁ · m₂ = −1.", "3 = −0,5 · 2 + t"]],
      ],
    },
  ],
});

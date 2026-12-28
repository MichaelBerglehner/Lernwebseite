/* Prüfungstraining Mathematik II/III, Kachel 7: Teil B: Pyramide

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner darüber. */

PRUEFUNG_M2.push({
  titel: "Teil B: Pyramide",
  bild: "bilder/pruefung/k-m2-7.svg",
  info: "Schrägbild, Winkel im Raum, Volumen mit x",
  material: "Formelsammlung, Taschenrechner, Geodreieck, Papier und Stift",
  start: "Bei der Pyramide geht es immer um rechtwinklige Dreiecke, die im Raum versteckt sind. Wenn du sie findest, ist der Rest wie in der Ebene.",

  wissen: {
    bild: "m2-7a.svg",
    alt: "Schrägbild der Pyramide ABCDS mit der Höhe MS",
    text: [
      "<b>Schrägbild:</b> Strecken nach hinten zeichnest du mit q verkürzt und unter dem Winkel ω. Alles auf der Achse und alles nach oben bleibt gleich lang.",
      "<b>Rechte Winkel finden:</b> Die Höhe [MS] steht auf jeder Strecke der Grundfläche senkrecht, die durch M geht. Zeichne dir das Dreieck einzeln heraus.",
      "<b>Volumen:</b> Pyramide V = ⅓ · G · h, Prisma V = G · h",
      "<b>Drachenviereck und Raute:</b> A = ½ · e · f",
      "<b>Verkleinern:</b> Werden alle Längen k-mal so lang, wird die Fläche k²-mal und das Volumen k³-mal so groß.",
    ],
  },

  reihen: [
    // ---------- 1: Die Pyramide verstehen (leicht) ----------
    {
      titel: "Die Pyramide verstehen", min: 9,
      bild: "m2-7a.svg",
      alt: "Schrägbild der Pyramide ABCDS, die Grundfläche ist ein Drachenviereck",
      info: "<b>Angabe:</b> Die Grundfläche der Pyramide ABCDS ist das Drachenviereck ABCD mit der Symmetrieachse AC. <span class=\"ueber\">AC</span> = 10 cm, <span class=\"ueber\">BD</span> = 8 cm, <span class=\"ueber\">AM</span> = 4 cm. Die Spitze S liegt senkrecht über M, <span class=\"ueber\">MS</span> = 8 cm.",
      aufgaben: [
        ["Im Schrägbild liegt [AC] auf der Schrägbildachse, q = 0,5 und ω = 45°. Wie lang zeichnest du [BD]?", "§4|cm", "[BD] verläuft nach hinten: 8 cm · 0,5 = 4 cm", ["Alles, was nach hinten geht, wird mit q = 0,5 verkürzt."]],
        ["Wie lang ist [MC]?", "§6|cm", "10 cm − 4 cm = 6 cm", ["[AM] und [MC] ergeben zusammen [AC]."]],
        ["Welches Dreieck ist rechtwinklig, weil [MS] die Höhe ist?", ["Dreieck ACS mit dem rechten Winkel bei S", "*Dreieck MCS mit dem rechten Winkel bei M", "Dreieck BCS mit dem rechten Winkel bei C"], "[MS] steht senkrecht auf der Grundfläche, also auch auf [MC].", ["Wo steht die Höhe auf?"]],
        ["Wie groß ist der Flächeninhalt der Grundfläche?", "§40|cm²", "A = ½ · 10 · 8 = 40", ["Drachenviereck: ½ · e · f"]],
        ["Wie groß ist das Volumen der Pyramide?", "§≈106,67|cm³", "V = ⅓ · 40 · 8 = 106,67", ["V = ⅓ · G · h"]],
      ],
    },

    // ---------- 2: Längen und Winkel (leicht) ----------
    {
      titel: "Längen und Winkel", min: 9,
      bild: "m2-7a.svg",
      alt: "Schrägbild der Pyramide ABCDS, die Grundfläche ist ein Drachenviereck",
      info: "<b>Angabe:</b> In der Pyramide ABCDS ist <span class=\"ueber\">MC</span> = 6 cm, <span class=\"ueber\">AM</span> = 4 cm, <span class=\"ueber\">BD</span> = 8 cm und <span class=\"ueber\">MS</span> = 8 cm. M halbiert [BD]. Runde auf zwei Stellen nach dem Komma.",
      aufgaben: [
        ["Wie lang ist die Kante [CS]?", "§10|cm", "√(6² + 8²) = √100 = 10", ["Satz des Pythagoras im Dreieck MCS"]],
        ["Wie groß ist der Winkel SCM?", "§≈53,13|°", "tan = 8 : 6, also 53,13°", ["Der Winkel liegt bei C. Gegenkathete ist [MS], Ankathete ist [MC]."]],
        ["Wie lang ist die Kante [BS]?", "§≈8,94|cm", "<span class=\"ueber\">BM</span> = 4 cm, also √(4² + 8²) = √80 = 8,94", ["Im Dreieck BMS ist bei M ein rechter Winkel. [BM] ist halb so lang wie [BD]."]],
        ["Wie groß ist der Winkel MAS?", "§≈63,43|°", "tan = 8 : 4 = 2, also 63,43°", ["Jetzt liegt der Winkel bei A. Ankathete ist [AM]."]],
        ["Welche Kante ist am steilsten?", ["[CS]", "alle sind gleich steil", "*[AS]"], "[AS] hat 63,43° Steigungswinkel, [CS] nur 53,13°. Je näher der Fußpunkt an M liegt, desto steiler ist die Kante.", ["Vergleiche die beiden Winkel aus den letzten Schritten."]],
      ],
    },

    // ---------- 3: Quadratische Pyramide (leicht) ----------
    {
      titel: "Quadratische Pyramide", min: 9,
      bild: "m2-7c.svg",
      alt: "Schrägbild einer Pyramide mit quadratischer Grundfläche: Seite 9 cm, Höhe 11 cm, die Spitze S liegt über dem Mittelpunkt M",
      info: "<b>Angabe:</b> Eine Pyramide hat als Grundfläche ein Quadrat mit 9 cm Seitenlänge. Die Spitze S liegt 11 cm senkrecht über dem Mittelpunkt M des Quadrats.",
      aufgaben: [
        ["Wie groß ist das Volumen?", "§297|cm³", "V = ⅓ · 81 · 11 = 297", ["V = ⅓ · G · h. Die Grundfläche ist ein Quadrat."]],
        ["Wie lang ist die Diagonale des Quadrats?", "§≈12,73|cm", "√(9² + 9²) = 12,73", ["Pythagoras in einer Hälfte des Quadrats"]],
        ["Wie lang ist eine Seitenkante, zum Beispiel [AS]?", "§≈12,71|cm", "<span class=\"ueber\">AM</span> ist die halbe Diagonale: 6,36. Also √(6,36² + 11²) = 12,71", ["Du brauchst die halbe Diagonale und die Höhe."]],
        ["Welchen Winkel schließt eine Seitenkante mit der Grundfläche ein?", "§≈59,95|°", "tan = 11 : 6,36, also 59,95°", ["Der Winkel liegt bei A im Dreieck AMS."]],
        ["Wie hoch ist eine Seitenfläche, gemessen von der Mitte einer Quadratseite bis S?", "§≈11,88|cm", "Von M bis zur Seitenmitte sind es 4,5 cm: √(4,5² + 11²) = 11,88", ["Vom Mittelpunkt bis zur Mitte einer Seite sind es 4,5 cm."]],
      ],
    },

    // ---------- 4: P wandert auf der Kante (mittel) ----------
    {
      titel: "P wandert auf der Kante", min: 15,
      schritte: [
        {
          art: "werkzeug", name: "pyramide", titel: "P wandert auf der Kante",
          info: "Der Punkt P läuft auf der Kante [CS]. x ist die Länge der Strecke [CP]. Wann ist [MP] am kürzesten? Was passiert mit dem Volumen der Pyramide BCDP?",
          daten: {"ac": 10, "bd": 8, "am": 4, "h": 8, "x": [0, 10, 5]},
          hilfe: [
            "Beobachte die Länge [MP], während du den Regler von links nach rechts ziehst.",
            "Am kürzesten ist der Weg, wenn [MP] senkrecht auf [CS] steht.",
          ],
        },
        {
          bild: "m2-7b.svg",
          alt: "Schrägbild der Pyramide mit einem Punkt Pn auf der Kante CS",
          info: "<b>Angabe:</b> Punkte P<sub>n</sub> liegen auf der Kante [CS] mit <span class=\"ueber\">CP<sub>n</sub></span> = x cm. Es gilt <span class=\"ueber\">CS</span> = 10 cm, <span class=\"ueber\">MC</span> = 6 cm, <span class=\"ueber\">MS</span> = 8 cm und <span class=\"ueber\">BD</span> = 8 cm.",
          aufgaben: [
            ["Wie hoch liegt P<sub>n</sub> über der Grundfläche? Stell einen Term mit x auf.", "§term:0,8x", "sin C = 8 : 10 = 0,8. Also h = x · 0,8 = 0,8x", ["Der Winkel bei C ist immer derselbe. Wie groß ist sein Sinus?", "sin C = [MS] : [CS] = 8 : 10. Und h = x · sin C."]],
            ["Das Dreieck BCD ist die Grundfläche der Pyramiden BCDP<sub>n</sub>. Wie groß ist sein Flächeninhalt?", "§24|cm²", "½ · 8 · 6 = 24", ["Grundlinie [BD], Höhe [MC]"]],
            ["Stell das Volumen der Pyramiden BCDP<sub>n</sub> in Abhängigkeit von x auf.", "§term:6,4x", "V(x) = ⅓ · 24 · 0,8x = 6,4x", ["V = ⅓ · G · h mit G = 24 und h = 0,8x"]],
            ["Für welches x ist das Volumen 32 cm³ groß?", "§5", "6,4x = 32, also x = 5", ["Setz den Term gleich 32."]],
            ["Wie lang ist [MP] für x = 5?", "§5|cm", "Kosinussatz mit cos C = 6 : 10 = 0,6: √(6² + 5² − 2 · 6 · 5 · 0,6) = √25 = 5", ["Im Dreieck MCP kennst du 6 cm, 5 cm und den Winkel dazwischen.", "cos C = 6 : 10 = 0,6"]],
            ["Für welches x ist [MP<sub>n</sub>] am kürzesten?", "§3,6", "Dann steht [MP] senkrecht auf [CS]. Im rechtwinkligen Dreieck MCP gilt x = 6 · cos C = 6 · 0,6 = 3,6", ["Der kürzeste Weg zu einer Strecke steht senkrecht darauf.", "x = 6 · cos C"]],
          ],
        },
      ],
    },

    // ---------- 5: Das Zelt (mittel) ----------
    {
      titel: "Das Zelt", min: 12,
      bild: "m2-7d.svg",
      alt: "Schrägbild eines Zelts: ein liegendes Prisma mit dreieckiger Vorderseite, 2,4 m breit, 1,6 m hoch und 3 m lang. Die Strecke von der vorderen Ecke A zur hinteren Spitze G ist gestrichelt.",
      info: "<b>Angabe:</b> Ein Zelt ist 2,4 m breit, 1,6 m hoch und 3 m lang. Vorne und hinten ist es ein gleichschenkliges Dreieck. Auch der Boden besteht aus Stoff.",
      aufgaben: [
        ["Wie lang ist die schräge Kante [BF]?", "§2|m", "√(1,2² + 1,6²) = √4 = 2", ["Die Höhe halbiert die Breite. Wie lang sind die beiden Katheten?"]],
        ["Wie viele Kubikmeter Luft passen in das Zelt?", "§5,76|m³", "V = G · h = ½ · 2,4 · 1,6 · 3 = 5,76", ["Das Zelt ist ein liegendes Prisma. Die Grundfläche ist das Dreieck vorne."]],
        ["Wie viel Stoff steckt im Zelt mit Boden?", "§23,04|m²", "Zwei Dreiecke: 2 · 1,92 = 3,84. Zwei Dachflächen: 2 · 2 · 3 = 12. Boden: 2,4 · 3 = 7,2. Zusammen 23,04", ["Fünf Flächen: zwei Dreiecke und drei Rechtecke"]],
        ["Wie steil ist die Zeltwand? Gib den Winkel FBA an.", "§≈53,13|°", "tan = 1,6 : 1,2, also 53,13°", ["Gegenkathete ist die Höhe, Ankathete die halbe Breite."]],
        ["Wie weit ist es von der vorderen Ecke A zur hinteren Spitze G?", "§≈3,61|m", "Am Boden: 1,2² + 3² = 10,44. Das ist das Quadrat der Strecke am Boden. Dann nach oben: √(10,44 + 1,6²) = √13 = 3,61", ["Geh in zwei Schritten: zuerst am Boden bis unter G, dann nach oben.", "Am Boden sind die Katheten 1,2 m und 3 m."]],
        ["Welchen Winkel schließt [AG] mit dem Boden ein?", "§≈26,34|°", "sin = 1,6 : 3,61, also 26,34°. Rechne mit √13 weiter.", ["Im zweiten Dreieck ist [AG] die Hypotenuse und die Zelthöhe die Gegenkathete."]],
      ],
    },

    // ---------- 6: Eine dreiseitige Pyramide (mittel) ----------
    {
      titel: "Eine dreiseitige Pyramide", min: 12,
      bild: "m2-7e.svg",
      alt: "Schrägbild einer Pyramide ABCS mit dreieckiger Grundfläche. M halbiert BC, die Spitze S liegt über M.",
      info: "<b>Angabe:</b> Die Grundfläche der Pyramide ABCS ist das gleichschenklige Dreieck ABC mit der Basis <span class=\"ueber\">BC</span> = 8 cm. M halbiert [BC], <span class=\"ueber\">AM</span> = 6 cm. S liegt senkrecht über M, <span class=\"ueber\">MS</span> = 9 cm.",
      aufgaben: [
        ["Wie groß ist das Volumen der Pyramide?", "§72|cm³", "G = ½ · 8 · 6 = 24. V = ⅓ · 24 · 9 = 72", ["Berechne zuerst die Grundfläche ABC."]],
        ["Wie groß ist der Winkel MAS?", "§≈56,31|°", "tan = 9 : 6, also 56,31°", ["Im Dreieck AMS liegt der rechte Winkel bei M."]],
        ["Wie lang ist die Kante [AS]?", "§≈10,82|cm", "√(6² + 9²) = √117 = 10,82", ["Satz des Pythagoras im Dreieck AMS"]],
        ["Wie lang ist die Kante [BS]?", "§≈9,85|cm", "√(4² + 9²) = √97 = 9,85", ["M halbiert [BC]. Wie lang ist [BM]?"]],
        ["Wie groß ist der Winkel BSC?", "§≈47,92|°", "Halber Winkel: tan = 4 : 9, also 23,96°. Ganzer Winkel: 47,92°", ["Das Dreieck BCS ist gleichschenklig. Halbiere es."]],
        ["Wie groß ist der Flächeninhalt der Seitenfläche BCS?", "§36|cm²", "½ · 8 · 9 = 36. [MS] ist auch in diesem Dreieck die Höhe.", ["Grundlinie [BC]. Welche Strecke ist die Höhe dazu?"]],
      ],
    },

    // ---------- 7: Die Pyramide verändert sich (mittel) ----------
    {
      titel: "Die Pyramide verändert sich", min: 13,
      bild: "m2-7f.svg",
      alt: "Schrägbild der Pyramide ABCDS in Schwarz. In Blau eine veränderte Pyramide: Die Grundfläche ist nach links und rechts länger, die Spitze Sn liegt tiefer.",
      info: "<b>Angabe:</b> Die Pyramide ABCDS hat eine Raute als Grundfläche. <span class=\"ueber\">AC</span> = 12 cm, <span class=\"ueber\">BD</span> = 6 cm, Höhe <span class=\"ueber\">MS</span> = 10 cm. Jetzt wird [AC] auf beiden Seiten um x cm länger und die Höhe um x cm kürzer.",
      aufgaben: [
        ["Wie lang ist die neue Diagonale für x = 1?", "§14|cm", "Auf beiden Seiten kommt 1 cm dazu: 12 + 2 · 1 = 14", ["Verlängert wird links und rechts."]],
        ["Wie groß ist das Volumen für x = 1?", "§126|cm³", "G = ½ · 14 · 6 = 42, h = 9. V = ⅓ · 42 · 9 = 126", ["Grundfläche: ½ · 14 · 6. Die Höhe ist nur noch 9 cm."]],
        ["Stell das Volumen in Abhängigkeit von x auf und fasse zusammen.", "§term:-2x²+8x+120", "V(x) = ⅓ · ½ · (12 + 2x) · 6 · (10 − x) = (12 + 2x)(10 − x) = −2x² + 8x + 120", ["V = ⅓ · ½ · (12 + 2x) · 6 · (10 − x)", "⅓ · ½ · 6 = 1. Jetzt nur noch die Klammern ausmultiplizieren."]],
        ["Für welches x ist das Volumen am größten?", "§2", "x = −8 : (−4) = 2. Das Volumen ist dann 128 cm³ groß.", ["Wo liegt der Scheitel? x = −b : (2a)"]],
        ["Für x = 0 ist das Volumen 120 cm³. Für welches andere x ist es genauso groß?", "§4", "−2x² + 8x = 0, also x(−2x + 8) = 0 und x = 4", ["Setz den Term gleich 120. Dann kannst du x ausklammern."]],
        ["Welche Werte darf x haben?", ["0 < x < 12", "x > 0", "*0 < x < 10", "0 < x < 6"], "Die Höhe 10 − x muss größer als 0 sein, also x < 10.", ["Was passiert mit der Höhe, wenn x immer größer wird?"]],
      ],
    },

    // ---------- 8: Quer durchgeschnitten (schwer) ----------
    {
      titel: "Quer durchgeschnitten", min: 13,
      bild: "m2-7g.svg",
      alt: "Pyramide ABCDS mit einer blauen Schnittfläche parallel zur Grundfläche in der Höhe y",
      info: "<b>Angabe:</b> Die Pyramide hat 40 cm² Grundfläche und ist 8 cm hoch. Sie wird parallel zur Grundfläche durchgeschnitten. Der Schnitt liegt y cm über der Grundfläche.",
      aufgaben: [
        ["Wie groß ist die Schnittfläche für y = 4?", "§10|cm²", "Auf halber Höhe sind alle Längen halb so groß, die Fläche also ein Viertel: 40 : 4 = 10", ["Auf halber Höhe sind alle Längen halb so groß. Und die Fläche?"]],
        ["Wie viel Prozent vom Volumen der großen Pyramide hat dann die kleine Pyramide über dem Schnitt?", "§12,5|%", "Längenfaktor 0,5, Volumenfaktor 0,5³ = 0,125 = 12,5 %", ["Das Volumen wächst mit k³."]],
        ["Wie groß ist das Volumen des unteren Teils?", "§≈93,33|cm³", "Ganze Pyramide: ⅓ · 40 · 8 = 106,67. Davon bleiben 87,5 %: 93,33", ["Berechne das Volumen der ganzen Pyramide. Wie viel Prozent davon liegen unter dem Schnitt?"]],
        ["In welcher Höhe y ist die Schnittfläche nur noch 10 % der Grundfläche?", "§≈5,47|cm", "k² = 0,1, also k = √0,1 = 0,3162. Die kleine Pyramide ist 8 · k = 2,53 hoch, also y = 8 − 2,53 = 5,47", ["Die Fläche wächst mit k². Welches k gehört zu 10 %?", "8 · k ist die Höhe der kleinen Pyramide. Gefragt ist y."]],
        ["In welcher Höhe y musst du schneiden, damit beide Teile gleich viel Volumen haben?", "§≈1,65|cm", "k³ = 0,5, also k = ³√0,5 = 0,7937. Kleine Pyramide: 8 · k = 6,35. y = 8 − 6,35 = 1,65", ["Die kleine Pyramide soll die Hälfte vom Volumen haben: k³ = 0,5"]],
      ],
    },

    // ---------- 9: Schräge Dreiecke im Raum (schwer) ----------
    {
      titel: "Schräge Dreiecke im Raum", min: 14,
      bild: "m2-7h.svg",
      alt: "Pyramide ABCDS, die Seitenfläche BCS ist gelb gefärbt",
      info: "<b>Angabe:</b> Wieder die Pyramide mit <span class=\"ueber\">AC</span> = 10 cm, <span class=\"ueber\">BD</span> = 8 cm, <span class=\"ueber\">AM</span> = 4 cm und <span class=\"ueber\">MS</span> = 8 cm. Die Kante [CS] ist 10 cm lang.",
      aufgaben: [
        ["Wie lang ist die Kante [BC]?", "§≈7,21|cm", "√(4² + 6²) = √52 = 7,21", ["In der Grundfläche ist das Dreieck BMC bei M rechtwinklig."]],
        ["Wie lang ist die Kante [BS]?", "§≈8,94|cm", "√(4² + 8²) = √80 = 8,94", ["Dreieck BMS mit dem rechten Winkel bei M"]],
        ["Wie groß ist der Winkel BSC?", "§≈44,31|°", "cos ε = (10² + 80 − 52) : (2 · 10 · √80) = 0,7155, also ε = 44,31°", ["Im Dreieck BCS kennst du alle drei Seiten: Kosinussatz", "Dem Winkel bei S liegt [BC] gegenüber."]],
        ["Wie groß ist der Flächeninhalt der Seitenfläche BCS?", "§≈31,24|cm²", "½ · 10 · 8,94 · sin 44,31° ≈ 31,24", ["½ · Seite · Seite · Sinus des Winkels dazwischen"]],
        ["Die Seitenfläche ABS ist 24 cm² groß. Wie groß ist die Oberfläche der ganzen Pyramide?", "§≈150,48|cm²", "40 + 2 · 24 + 2 · 31,24 = 150,48", ["Grundfläche und vier Seitenflächen. Je zwei davon sind gleich groß."]],
        ["Welchen Winkel schließt die Seitenfläche BCS mit der Grundfläche ein?", "§≈67,41|°", "Abstand von M zu [BC]: 4 · 6 : 7,21 = 3,33. tan = 8 : 3,33, also 67,41°", ["Du brauchst den Abstand von M zu [BC]. Berechne die Fläche des Dreiecks BMC auf zwei Arten.", "½ · 4 · 6 = ½ · 7,21 · d"]],
      ],
    },

    // ---------- 10: Pyramide in der Pyramide (schwer) ----------
    {
      titel: "Pyramide in der Pyramide", min: 15,
      bild: "m2-7i.svg",
      alt: "Pyramide ABCDS mit den Punkten Pn auf AS und Qn auf CS. Das Dreieck PnQnM ist blau gefärbt, PnQn ist parallel zu AC.",
      info: "<b>Angabe:</b> Die Pyramide ABCDS hat eine 48 cm² große Grundfläche mit <span class=\"ueber\">AC</span> = 12 cm und <span class=\"ueber\">BM</span> = 4 cm. S liegt 12 cm über M. P<sub>n</sub> auf [AS] und Q<sub>n</sub> auf [CS] liegen beide x cm über der Grundfläche.",
      aufgaben: [
        ["Wie lang ist [P<sub>n</sub>Q<sub>n</sub>] für x = 6?", "§6|cm", "Auf halber Höhe ist die Strecke halb so lang wie [AC], also 6 cm.", ["x = 6 ist genau die halbe Höhe."]],
        ["Stell die Länge <span class=\"ueber\">P<sub>n</sub>Q<sub>n</sub></span> in Abhängigkeit von x auf.", "§term:12-x", "Strahlensatz mit dem Zentrum S: <span class=\"ueber\">P<sub>n</sub>Q<sub>n</sub></span> : 12 = (12 − x) : 12, also 12 − x", ["Strahlensatz: Wie hoch ist das kleine Dreieck mit der Spitze S?", "(12 − x) : 12 = Länge : 12"]],
        ["Stell den Flächeninhalt der Dreiecke P<sub>n</sub>Q<sub>n</sub>M in Abhängigkeit von x auf.", "§term:-0,5x²+6x", "½ · (12 − x) · x = −0,5x² + 6x", ["Grundlinie [P<sub>n</sub>Q<sub>n</sub>]. M liegt x cm darunter."]],
        ["Wie groß ist dieser Flächeninhalt höchstens?", "§18|cm²", "x = −6 : (−1) = 6. A = −18 + 36 = 18", ["Such den Scheitel und setz den x-Wert ein."]],
        ["Das größte Dreieck PQM ist die Grundfläche einer Pyramide mit der Spitze B. Wie groß ist ihr Volumen?", "§24|cm³", "[BM] steht senkrecht auf der Ebene ACS, also ist die Höhe 4 cm: ⅓ · 18 · 4 = 24", ["Kipp die Pyramide in Gedanken. Welche Strecke steht senkrecht auf dem Dreieck PQM?"]],
        ["Wie viel Prozent vom Volumen der großen Pyramide sind das?", "§12,5|%", "Große Pyramide: ⅓ · 48 · 12 = 192. 24 : 192 = 0,125 = 12,5 %", ["Berechne das Volumen der großen Pyramide und teile."]],
      ],
    },
  ],
});

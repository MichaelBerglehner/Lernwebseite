/* Prüfungstraining Mathematik I, Kachel 6: Dreiecke mit Winkel φ

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner darüber. */

PRUEFUNG_M1.push({
  titel: "Dreiecke mit Winkel φ",
  bild: "bilder/pruefung/k-m1-6.svg",
  info: "Sinussatz, Kosinussatz, kürzeste Strecke, Gleichungen mit Winkeln",
  material: "Formelsammlung, Taschenrechner, Geodreieck, Papier und Stift",
  start: "Ein Punkt wandert auf einer Seite und ein Winkel φ ändert sich mit. Du beschreibst Längen und Flächen mit φ und findest die kürzeste Strecke.",

  wissen: {
    bild: "m2-6d.svg",
    alt: "Dreieck ABC mit den Seiten a, b, c und den Winkeln α, β, γ. Jede Seite liegt der Ecke mit dem gleichen Buchstaben gegenüber.",
    text: [
      "<b>Sinussatz:</b> Seite : Sinus des Winkels gegenüber ist in einem Dreieck immer gleich groß.",
      "<b>Kosinussatz:</b> a² = b² + c² − 2 · b · c · cos α. Du brauchst ihn, wenn du zwei Seiten und den Winkel dazwischen kennst.",
      "<b>Fläche:</b> A = ½ · b · c · sin α",
      "<b>Kürzeste Strecke:</b> Von einem Punkt zu einer Geraden ist der Weg am kürzesten, wenn er senkrecht darauf steht.",
      "<b>Zwei Lösungen:</b> Zu sin φ = 0,8 gehören 53,13° und 180° − 53,13° = 126,87°. Prüfe immer, welche davon möglich ist.",
    ],
  },

  reihen: [
    // ---------- 1: Ein rechtwinkliges Dreieck (leicht) ----------
    {
      titel: "Ein rechtwinkliges Dreieck", min: 9,
      bild: "m1-6d.svg",
      alt: "Rechtwinkliges Dreieck ABCn mit der Hypotenuse AB = 10 cm. Der rechte Winkel liegt bei Cn, der Winkel bei A heißt φ.",
      info: "<b>Angabe:</b> In den Dreiecken ABC<sub>n</sub> ist die Hypotenuse [AB] immer 10 cm lang. Der rechte Winkel liegt bei C<sub>n</sub>, der Winkel bei A heißt φ.",
      aufgaben: [
        ["Wie lang ist die Seite a in Abhängigkeit von φ?", ["10 · cos φ cm", "10 : sin φ cm", "10 · tan φ cm", "*10 · sin φ cm"], "a liegt gegenüber von φ: sin φ = a : 10, also a = 10 · sin φ", ["a ist die Gegenkathete von φ."]],
        ["Wie lang ist die Seite b in Abhängigkeit von φ?", ["10 · sin φ cm", "*10 · cos φ cm", "10 : cos φ cm", "10 · tan φ cm"], "b liegt an φ an: cos φ = b : 10, also b = 10 · cos φ", ["b ist die Ankathete von φ."]],
        ["Wie lang ist a für φ = 25°?", "§≈4,23|cm", "10 · sin 25° = 4,23", ["Setz φ = 25° ein."]],
        ["Wie groß ist die Fläche der Dreiecke in Abhängigkeit von φ?", ["*50 · sin φ · cos φ cm²", "100 · sin φ · cos φ cm²", "50 · sin φ cm²", "25 · sin φ · cos φ cm²"], "½ · 10 · sin φ · 10 · cos φ = 50 · sin φ · cos φ", ["½ · Kathete · Kathete"]],
        ["Für welchen Winkel φ ist a = 4 cm?", "§≈23,58|°", "sin φ = 4 : 10 = 0,4, also φ = 23,58°. 180° minus diesen Winkel geht hier nicht, denn bei C ist schon ein rechter Winkel.", ["10 · sin φ = 4. Löse nach sin φ auf."]],
      ],
    },

    // ---------- 2: Gleichungen mit Winkeln (leicht) ----------
    {
      titel: "Gleichungen mit Winkeln", min: 9,
      info: "Alle Winkel liegen zwischen 0° und 180°. Runde auf zwei Stellen nach dem Komma.",
      aufgaben: [
        ["Für welche Winkel gilt sin φ = 0,8? Gib beide an.", "§≈53,13;126,87|°", "φ = 53,13° oder φ = 180° − 53,13° = 126,87°", ["Der Taschenrechner zeigt nur einen Winkel. Der zweite ist 180° minus dieser Winkel."]],
        ["Für welchen Winkel gilt cos φ = −0,3?", "§≈107,46|°", "φ = 107,46°. Beim Kosinus gibt es zwischen 0° und 180° nur eine Lösung.", ["Der Kosinus ist negativ, also ist φ stumpf."]],
        ["Für welchen Winkel gilt tan φ = −2?", "§≈116,57|°", "Der Taschenrechner zeigt −63,43°. Dazu 180°: 116,57°", ["Der Tangens ist negativ, also ist φ stumpf.", "Zum Ergebnis des Taschenrechners musst du 180° addieren."]],
        ["Für welchen Winkel gilt 2 · sin φ = cos φ?", "§≈26,57|°", "Teile durch cos φ: 2 · tan φ = 1, also tan φ = 0,5 und φ = 26,57°", ["sin φ : cos φ = tan φ"]],
        ["Es gilt 2 · cos² φ + 3 · sin φ = 3. Ersetze cos² φ durch 1 − sin² φ. Welche zwei Werte kann sin φ haben?", "§0,5;1", "2 − 2 · sin² φ + 3 · sin φ = 3, also 2 · sin² φ − 3 · sin φ + 1 = 0. Lösungen: sin φ = 1 oder sin φ = 0,5", ["Setz u = sin φ: 2u² − 3u + 1 = 0"]],
      ],
    },

    // ---------- 3: Sinussatz und Kosinussatz (leicht) ----------
    {
      titel: "Sinussatz und Kosinussatz", min: 10,
      schritte: [
        {
          bild: "m1-6e.svg",
          alt: "Dreieck ABC mit AB = 9 cm, AC = 7 cm und 55 Grad bei A",
          info: "<b>Angabe:</b> <span class=\"ueber\">AB</span> = 9 cm, <span class=\"ueber\">AC</span> = 7 cm, Winkel BAC = 55°. Runde auf zwei Stellen nach dem Komma.",
          aufgaben: [
            ["Wie lang ist die Seite [BC]?", "§≈7,60|cm", "<span class=\"ueber\">BC</span>² = 9² + 7² − 2 · 9 · 7 · cos 55° = 57,73, also <span class=\"ueber\">BC</span> = 7,60", ["Zwei Seiten und der Winkel dazwischen: Kosinussatz"]],
            ["Wie groß ist der Winkel CBA?", "§≈49,00|°", "sin β : 7 = sin 55° : 7,60, also sin β = 0,7547 und β = 49,00°", ["Sinussatz: Dem Winkel bei B liegt [AC] gegenüber."]],
            ["Wie groß ist der Flächeninhalt?", "§≈25,80|cm²", "½ · 9 · 7 · sin 55° = 25,80", ["½ · b · c · sin α"]],
          ],
        },
        {
          bild: "m1-6f.svg",
          alt: "Zwei Dreiecke mit derselben Seite AC = 8 cm und 40 Grad bei A: Die 6 cm lange Seite von C aus trifft die Gerade AB in B1 oder in B2.",
          info: "<b>Angabe:</b> Jetzt ist <span class=\"ueber\">AC</span> = 8 cm, <span class=\"ueber\">BC</span> = 6 cm und Winkel BAC = 40°. Dazu gibt es zwei verschiedene Dreiecke.",
          aufgaben: [
            ["Wie groß kann der Winkel bei B sein? Gib beide Werte an.", "§≈58,99;121,01|°", "sin β = 8 · sin 40° : 6 = 0,8571, also β = 58,99° oder β = 180° − 58,99° = 121,01°", ["Sinussatz: sin β : 8 = sin 40° : 6", "Zum Sinus gehören zwei Winkel."]],
            ["Warum sind hier beide Winkel möglich?", ["[AC] ist länger als [BC], also ist das Dreieck rechtwinklig.", "Die Winkel im Dreieck ergeben zusammen immer 180°.", "*[BC] liegt dem Winkel bei A gegenüber und ist kürzer als [AC]."], "Die kurze Seite [BC] kann von C aus nach rechts oder nach links zur Geraden AB zeigen. Wäre [BC] länger als [AC], ginge nur eine Richtung.", ["Schau dir das Bild an: Wohin kann die 6 cm lange Seite zeigen?"]],
          ],
        },
      ],
    },

    // ---------- 4: Eine Strecke im Dreieck (mittel) ----------
    {
      titel: "Eine Strecke im Dreieck", min: 14,
      bild: "m1-6a.svg",
      alt: "Dreieck ABC mit AB = 10 cm, BC = 7 cm und 50° bei B. Von A geht die Strecke AP n zu einem Punkt auf BC. Der Winkel zwischen AB und AP n heißt φ.",
      info: "<b>Angabe:</b> <span class=\"ueber\">AB</span> = 10 cm, <span class=\"ueber\">BC</span> = 7 cm, ∢CBA = 50°. P<sub>n</sub> wandert auf [BC]. Der Winkel P<sub>n</sub>AB heißt φ.",
      aufgaben: [
        ["Wie lang ist [AC]?", "§≈7,68|cm", "<span class=\"ueber\">AC</span>² = 10² + 7² − 2 · 10 · 7 · cos 50°, also <span class=\"ueber\">AC</span> = 7,68 cm", ["Zwei Seiten und der Winkel dazwischen: Kosinussatz"]],
        ["Wie groß ist der Winkel BAC? Weiter kann φ nicht wachsen.", "§≈44,27|°", "sin ∢BAC = 7 · sin 50° : 7,68, also ∢BAC = 44,27°", ["Sinussatz: 7 cm liegt gegenüber vom gesuchten Winkel."]],
        ["Wie groß ist der Winkel AP<sub>n</sub>B?", ["50° + φ", "*130° − φ", "180° − φ", "90° − φ"], "180° − 50° − φ = 130° − φ", ["Winkelsumme im Dreieck ABP<sub>n</sub>"]],
        ["Wie lang ist [AP<sub>n</sub>] in Abhängigkeit von φ?", ["10 : sin (130° − φ)", "*7,66 : sin (130° − φ)", "7,66 · sin (130° − φ)", "7,66 : sin φ"], "10 · sin 50° : sin (130° − φ) = 7,66 : sin (130° − φ)", ["[AP<sub>n</sub>] liegt gegenüber von 50°, [AB] gegenüber von 130° − φ."]],
        ["Wie lang ist [AP<sub>n</sub>] für φ = 20°?", "§≈8,15|cm", "10 · sin 50° : sin 110° = 8,15 cm", ["Setz φ = 20° ein: sin (130° − 20°)"]],
        ["Für welchen Winkel φ ist [AP<sub>n</sub>] am kürzesten?", "§40|°", "sin (130° − φ) = 1, also 130° − φ = 90° und φ = 40°. Dann ist <span class=\"ueber\">AP<sub>n</sub></span> = 7,66 cm.", ["Wie groß muss der Winkel AP<sub>n</sub>B dann sein?"]],
        ["Für welchen Winkel φ ist <span class=\"ueber\">AP<sub>n</sub></span> = 8 cm?", "§≈23,25|°", "sin (130° − φ) = 0,9576, also 130° − φ = 73,25° oder 106,75°. Damit φ = 56,75° oder φ = 23,25°. Weil φ höchstens 44,27° sein kann, bleibt φ = 23,25°", ["Löse nach sin (130° − φ) auf. Dazu gehören zwei Winkel.", "φ darf nicht größer als der Winkel BAC sein."]],
      ],
    },

    // ---------- 5: Dreiecke im Halbkreis (mittel) ----------
    {
      titel: "Dreiecke im Halbkreis", min: 10,
      bild: "m1-6b.svg",
      alt: "Halbkreis über der Strecke AB mit dem Mittelpunkt M und dem Radius 6 cm. C n liegt auf dem Halbkreis, der Winkel bei A heißt φ.",
      info: "<b>Angabe:</b> C<sub>n</sub> wandert auf dem Halbkreis über [AB]. Der Radius ist 6 cm, der Winkel C<sub>n</sub>AB heißt φ.",
      aufgaben: [
        ["Wie groß ist der Winkel bei C<sub>n</sub>?", "§90|°", "Satz des Thales: Der Winkel ist immer 90°.", ["Der Punkt liegt auf dem Thaleskreis über [AB]."]],
        ["Wie lang ist [AC<sub>n</sub>] in Abhängigkeit von φ?", ["12 · sin φ cm", "6 · cos φ cm", "*12 · cos φ cm", "12 : cos φ cm"], "[AB] ist die Hypotenuse und 12 cm lang: <span class=\"ueber\">AC<sub>n</sub></span> = 12 · cos φ", ["Ankathete = Hypotenuse · cos φ"]],
        ["Wie groß ist die Fläche des Dreiecks ABC<sub>n</sub>?", ["144 · sin φ · cos φ cm²", "36 · sin φ · cos φ cm²", "72 · sin φ cm²", "*72 · sin φ · cos φ cm²"], "½ · 12 cos φ · 12 sin φ = 72 · sin φ · cos φ", ["½ · Kathete · Kathete"]],
        ["Für φ = 35°: Wie groß ist diese Fläche?", "§≈33,83|cm²", "72 · sin 35° · cos 35° = 33,83 cm²", ["Setz φ = 35° ein."]],
        ["Wie groß ist der Winkel BMC<sub>n</sub> in Abhängigkeit von φ?", ["φ", "180° − φ", "90° + φ", "*2 · φ"], "Der Mittelpunktswinkel ist doppelt so groß wie der Randwinkel über demselben Bogen.", ["Das Dreieck AMC<sub>n</sub> ist gleichschenklig."]],
        ["Für φ = 35°: Wie lang ist der Kreisbogen von B nach C<sub>n</sub>?", "§≈7,33|cm", "70° : 360° · 2 · π · 6 = 7,33 cm", ["Der Mittelpunktswinkel ist 2 · 35° = 70°."]],
      ],
    },

    // ---------- 6: Drachenvierecke mit φ (mittel) ----------
    {
      titel: "Drachenvierecke mit φ", min: 13,
      bild: "m1-6g.svg",
      alt: "Drachenviereck ABnCDn mit der Symmetrieachse AC = 10 cm. Der Winkel zwischen AC und CDn ist 35 Grad groß, der Winkel zwischen AC und ADn heißt φ.",
      info: "<b>Angabe:</b> Die Drachenvierecke AB<sub>n</sub>CD<sub>n</sub> haben die Symmetrieachse [AC] mit <span class=\"ueber\">AC</span> = 10 cm. Der Winkel ACD<sub>n</sub> ist immer 35° groß, der Winkel D<sub>n</sub>AC heißt φ.",
      aufgaben: [
        ["Wie groß ist der Winkel AD<sub>n</sub>C?", ["*145° − φ", "35° + φ", "180° − φ", "55° − φ"], "180° − 35° − φ = 145° − φ", ["Winkelsumme im Dreieck ACD<sub>n</sub>"]],
        ["Wie lang ist [AD<sub>n</sub>] in Abhängigkeit von φ?", ["*5,74 : sin (145° − φ)", "5,74 · sin (145° − φ)", "10 : sin (145° − φ)", "5,74 : sin φ"], "Sinussatz: <span class=\"ueber\">AD<sub>n</sub></span> : sin 35° = 10 : sin (145° − φ), also 10 · sin 35° = 5,74 im Zähler", ["[AD<sub>n</sub>] liegt gegenüber von 35°, [AC] gegenüber von 145° − φ."]],
        ["Wie lang ist [AD<sub>n</sub>] für φ = 40°?", "§≈5,94|cm", "10 · sin 35° : sin 105° = 5,94 cm", ["Setz φ = 40° ein: sin (145° − 40°)"]],
        ["Für welchen Winkel φ ist [AD<sub>n</sub>] am kürzesten?", "§55|°", "sin (145° − φ) = 1, also 145° − φ = 90° und φ = 55°. Dann ist <span class=\"ueber\">AD<sub>n</sub></span> = 5,74 cm.", ["Am kürzesten ist der Weg, wenn bei D<sub>n</sub> ein rechter Winkel ist."]],
        ["Für welchen Winkel φ ist das Drachenviereck eine Raute?", "§35|°", "Bei einer Raute sind alle Seiten gleich lang, das Dreieck ACD<sub>n</sub> ist dann gleichschenklig. Also φ = 35°.", ["Dann sind [AD<sub>n</sub>] und [CD<sub>n</sub>] gleich lang. Was heißt das für die Winkel bei A und C?"]],
        ["Wie groß ist die Fläche des Drachenvierecks für φ = 40°?", "§≈38,17|cm²", "Zweimal das Dreieck ACD<sub>n</sub>: 2 · ½ · 10 · 5,94 · sin 40° ≈ 38,17 cm²", ["Die Achse teilt es in zwei gleiche Dreiecke.", "½ · 10 · Seite · sin φ, dann mal 2"]],
      ],
    },

    // ---------- 7: Punkt auf dem Kreis (mittel) ----------
    {
      titel: "Punkt auf dem Kreis", min: 13,
      bild: "m1-6h.svg",
      alt: "Kreis um M mit dem Radius 6 cm. A liegt außerhalb, 10 cm von M entfernt. Pn wandert auf dem Kreis, der Winkel bei M heißt φ.",
      info: "<b>Angabe:</b> A liegt 10 cm vom Mittelpunkt M eines Kreises mit dem Radius 6 cm entfernt. P<sub>n</sub> wandert auf dem Kreis. Der Winkel AMP<sub>n</sub> heißt φ.",
      aufgaben: [
        ["Wie lang ist [AP<sub>n</sub>] in Abhängigkeit von φ?", ["√(136 + 120 · cos φ) cm", "√(16 · cos φ) cm", "136 − 120 · cos φ cm", "*√(136 − 120 · cos φ) cm"], "Kosinussatz: <span class=\"ueber\">AP<sub>n</sub></span>² = 6² + 10² − 2 · 6 · 10 · cos φ", ["Zwei Seiten und der Winkel dazwischen: Kosinussatz"]],
        ["Wie lang ist [AP<sub>n</sub>] für φ = 60°?", "§≈8,72|cm", "√(136 − 120 · 0,5) = √76 = 8,72 cm", ["cos 60° = 0,5"]],
        ["Für welchen Winkel φ ist <span class=\"ueber\">AP<sub>n</sub></span> = 12 cm?", "§≈93,82|°", "136 − 120 · cos φ = 144, also cos φ = −8 : 120 und φ = 93,82°", ["Quadriere: 136 − 120 · cos φ = 144"]],
        ["Für welchen Winkel φ berührt [AP<sub>n</sub>] den Kreis?", "§≈53,13|°", "Dann ist bei P<sub>n</sub> ein rechter Winkel: cos φ = 6 : 10 = 0,6, also φ = 53,13°", ["Eine Tangente steht senkrecht auf dem Radius.", "Im rechtwinkligen Dreieck ist [MA] die Hypotenuse."]],
        ["Wie groß ist der Flächeninhalt des Dreiecks MAP dann?", "§24|cm²", "Zweite Kathete: √(10² − 6²) = 8 cm. ½ · 6 · 8 = 24 cm²", ["Wie lang ist [AP<sub>n</sub>] in diesem rechtwinkligen Dreieck?"]],
        ["Welcher Teil dieses Dreiecks liegt außerhalb des Kreises? Gib die Fläche an.", "§≈7,31|cm²", "Sektor: 53,13 : 360 · 6² · π = 16,69. Rest: 24 − 16,69 = 7,31 cm²", ["Dreieck minus Kreissektor mit dem Winkel φ"]],
      ],
    },

    // ---------- 8: Im Trapez (schwer) ----------
    {
      titel: "Im Trapez", min: 13,
      bild: "m1-6c.svg",
      alt: "Trapez ABCD mit rechten Winkeln bei A und D, AB = 9 cm, CD = 5 cm, AD = 6 cm. Von A geht die Strecke AE n zu einem Punkt auf BC. Der Winkel zwischen AB und AE n heißt φ.",
      info: "<b>Angabe:</b> Im Trapez ABCD sind bei A und D rechte Winkel. <span class=\"ueber\">AB</span> = 9 cm, <span class=\"ueber\">AD</span> = 6 cm, <span class=\"ueber\">CD</span> = 5 cm. E<sub>n</sub> wandert auf [BC], der Winkel E<sub>n</sub>AB heißt φ.",
      aufgaben: [
        ["Wie groß ist der Winkel CBA?", "§≈56,31|°", "tan ∢CBA = 6 : (9 − 5) = 1,5, also 56,31°", ["Zeichne von C aus senkrecht nach unten. So entsteht ein rechtwinkliges Dreieck."]],
        ["Bis zu welchem Winkel kann φ wachsen?", "§≈50,19|°", "Bei C ist Schluss: tan φ = 6 : 5, also φ = 50,19°", ["Der letzte Punkt E<sub>n</sub> ist C. Wie groß ist dann der Winkel CAB?"]],
        ["Wie lang ist [AE<sub>n</sub>] in Abhängigkeit von φ?", ["7,49 · sin (123,69° − φ)", "*7,49 : sin (123,69° − φ)", "9 : sin (123,69° − φ)", "7,49 : sin (56,31° − φ)"], "9 · sin 56,31° : sin (180° − 56,31° − φ) = 7,49 : sin (123,69° − φ)", ["Sinussatz im Dreieck ABE<sub>n</sub>. Der Winkel bei E<sub>n</sub> ist 180° − 56,31° − φ."]],
        ["Wie lang ist [AE<sub>n</sub>] für φ = 30°?", "§≈7,50|cm", "7,49 : sin 93,69° ≈ 7,50 cm", ["Setz φ = 30° ein: 123,69° − 30°"]],
        ["Für welchen Winkel φ ist [AE<sub>n</sub>] am kürzesten?", "§≈33,69|°", "123,69° − φ = 90°, also φ = 33,69°", ["Am kürzesten ist der Weg, wenn bei E<sub>n</sub> ein rechter Winkel ist."]],
        ["Wie groß ist die Fläche des Dreiecks ABE<sub>n</sub> für φ = 30°?", "§≈16,88|cm²", "½ · 9 · 7,50 · sin 30° = 16,88 cm²", ["A = ½ · b · c · sin φ mit den Seiten, die φ einschließen"]],
      ],
    },

    // ---------- 9: Die größte Fläche (schwer) ----------
    {
      titel: "Die größte Fläche", min: 13,
      bild: "m1-6b.svg",
      alt: "Halbkreis über der Strecke AB mit dem Mittelpunkt M und dem Radius 6 cm. C n liegt auf dem Halbkreis, der Winkel bei A heißt φ.",
      info: "<b>Angabe:</b> Zurück zum Halbkreis mit dem Radius 6 cm. Die Dreiecke haben die Fläche A(φ) = 72 · sin φ · cos φ cm². Es gilt 2 · sin φ · cos φ = sin 2φ.",
      aufgaben: [
        ["Schreib A(φ) mit sin 2φ. Welche Zahl steht davor?", "§36", "72 · sin φ · cos φ = 36 · (2 · sin φ · cos φ) = 36 · sin 2φ", ["Klammere 36 aus."]],
        ["Für welchen Winkel φ ist die Fläche am größten?", "§45|°", "sin 2φ = 1, also 2φ = 90° und φ = 45°", ["Wie groß kann ein Sinus höchstens werden?"]],
        ["Wie viel Prozent des Halbkreises bedeckt das größte Dreieck?", "§≈63,66|%", "Halbkreis: ½ · 6² · π = 56,55 cm². 36 : 56,55 = 0,6366, also 63,66 %", ["Berechne die Fläche des Halbkreises und teile."]],
        ["Für welche zwei Winkel φ ist die Fläche genau 18 cm²?", "§15;75|°", "sin 2φ = 0,5, also 2φ = 30° oder 2φ = 150° und φ = 15° oder φ = 75°", ["sin 2φ = 0,5 hat zwei Lösungen für 2φ."]],
        ["Für welchen Winkel φ ist [AC<sub>n</sub>] doppelt so lang wie [BC<sub>n</sub>]?", "§≈26,57|°", "tan φ = <span class=\"ueber\">BC<sub>n</sub></span> : <span class=\"ueber\">AC<sub>n</sub></span> = 1 : 2, also φ = 26,57°", ["tan φ = Gegenkathete : Ankathete"]],
        ["Wie lang ist der Umfang des Dreiecks für φ = 30°?", "§≈28,39|cm", "12 + 12 · cos 30° + 12 · sin 30° = 28,39 cm", ["Zähl alle drei Seiten zusammen: 12 cm, 12 · cos φ und 12 · sin φ"]],
      ],
    },

    // ---------- 10: Fläche gegeben, Winkel gesucht (schwer) ----------
    {
      titel: "Fläche gegeben, Winkel gesucht", min: 15,
      bild: "m1-6a.svg",
      alt: "Dreieck ABC mit AB = 10 cm, BC = 7 cm und 50° bei B. Von A geht die Strecke AP n zu einem Punkt auf BC. Der Winkel zwischen AB und AP n heißt φ.",
      info: "<b>Angabe:</b> Noch einmal das Dreieck ABC mit <span class=\"ueber\">AB</span> = 10 cm und 50° bei B. P<sub>n</sub> liegt auf [BC], und es gilt <span class=\"ueber\">AP<sub>n</sub></span> = 7,66 : sin (130° − φ) cm. Gesucht ist der Winkel φ, bei dem das Dreieck ABP<sub>n</sub> genau 20 cm² groß ist.",
      aufgaben: [
        ["Wie groß ist die Fläche des Dreiecks ABP<sub>n</sub> in Abhängigkeit von φ?", ["76,60 · sin φ : sin (130° − φ) cm²", "38,30 : sin (130° − φ) cm²", "38,30 · sin (130° − φ) : sin φ cm²", "*38,30 · sin φ : sin (130° − φ) cm²"], "½ · 10 · 7,66 : sin (130° − φ) · sin φ = 38,30 · sin φ : sin (130° − φ)", ["½ · Seite · Seite · Sinus des Winkels dazwischen"]],
        ["Setz die Fläche gleich 20. Welche Zahl ist dann sin φ : sin (130° − φ)?", "§≈0,52", "20 : 38,30 = 0,5222", ["Teile 20 durch 38,30."]],
        ["Zerlege sin (130° − φ) mit einem Additionstheorem.", ["sin 130° · cos φ + cos 130° · sin φ", "*sin 130° · cos φ − cos 130° · sin φ", "cos 130° · cos φ + sin 130° · sin φ", "sin 130° − sin φ"], "sin (α − β) = sin α · cos β − cos α · sin β", ["Schau in die Formelsammlung: sin (α − β)"]],
        ["Also gilt sin φ = 0,5222 · (0,7660 · cos φ + 0,6428 · sin φ). Wie groß ist tan φ?", "§≈0,60", "Teile durch cos φ: tan φ = 0,40 + 0,3356 · tan φ, also tan φ · 0,6644 = 0,4 und tan φ = 0,60", ["Teile die ganze Gleichung durch cos φ. Dann steht überall tan φ.", "Bring alle Glieder mit tan φ auf eine Seite und klammere aus."]],
        ["Wie groß ist φ?", "§≈31,05|°", "φ = 31,05°. Rechne mit dem genauen Wert von tan φ weiter.", ["Nimm die Umkehrtaste von tan."]],
        ["Es geht auch anders: Wie hoch liegt P<sub>n</sub> dann über [AB]?", "§4|cm", "½ · 10 · h = 20, also h = 4 cm", ["½ · Grundseite · Höhe = 20"]],
      ],
    },
  ],
});

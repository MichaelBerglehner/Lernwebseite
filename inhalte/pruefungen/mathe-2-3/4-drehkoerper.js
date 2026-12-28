/* Prüfungstraining Mathematik II/III, Kachel 4: Teil B: Drehkörper

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md im Ordner darüber. */

PRUEFUNG_M2.push({
  titel: "Teil B: Drehkörper",
  bild: "bilder/pruefung/k-m2-4.svg",
  info: "Zylinder, Kegel und Kugel zusammengesetzt",
  material: "Formelsammlung, Taschenrechner, Geodreieck, Papier und Stift",
  start: "Eine Figur dreht sich um eine Achse, und es entsteht ein Körper aus Zylinder, Kegel und Kugel. Du zerlegst ihn, suchst die fehlenden Längen und rechnest Volumen und Oberfläche aus.",

  wissen: {
    text: [
      "<b>Zylinder:</b> V = r²πh, Mantel M = 2rπh",
      "<b>Kegel:</b> V = ⅓ · r²πh, Mantel M = rπs. Die Mantellinie s bekommst du mit dem Satz des Pythagoras: s² = r² + h²",
      "<b>Kugel:</b> V = ⁴⁄₃ · r³π, Oberfläche O = 4r²π. Bei einer Halbkugel nimmst du jeweils die Hälfte.",
      "<b>Achtung bei der Oberfläche:</b> Zähl nur Flächen, die man von außen anfassen kann. Flächen zwischen zwei Teilen gehören nicht dazu.",
      "<b>Winkel an der Spitze:</b> Halbiere ihn zuerst. Dann hast du ein rechtwinkliges Dreieck aus r, h und s.",
      "<b>Einheiten:</b> 1 Liter = 1000 cm³. Masse = Volumen · Dichte",
    ],
  },

  reihen: [
    // ---------- 1: Zylinder und Kegel (leicht) ----------
    {
      titel: "Zylinder und Kegel", min: 9,
      schritte: [
        {
          art: "paare", titel: "Was entsteht beim Drehen?",
          info: "Stell dir vor, die Figur dreht sich schnell um die angegebene Achse.",
          paare: [
            ["Rechteck um eine Seite", "Zylinder"],
            ["Rechtwinkliges Dreieck um eine Kathete", "Kegel"],
            ["Halbkreis um seinen Durchmesser", "Kugel"],
            ["Viertelkreis um einen Radius", "Halbkugel"],
          ],
        },
        {
          bild: "m2-4d.svg",
          alt: "Rechteck, 3 cm breit und 8 cm hoch. Die Drehachse liegt auf der linken langen Seite.",
          info: "<b>Angabe:</b> Das Rechteck dreht sich um seine 8 cm lange Seite. Runde auf zwei Stellen nach dem Komma.",
          aufgaben: [
            ["Wie groß ist das Volumen des Zylinders?", "§≈226,19|cm³", "V = 3² · π · 8 = 72π = 226,19", ["V = r² · π · h. Welche Seite ist der Radius, welche die Höhe?"]],
            ["Wie groß ist sein Mantel?", "§≈150,80|cm²", "M = 2 · 3 · π · 8 = 48π = 150,80", ["M = 2 · r · π · h"]],
          ],
        },
        {
          bild: "m2-4e.svg",
          alt: "Rechtwinkliges Dreieck mit den Katheten 5 cm und 12 cm. Die Drehachse liegt auf der langen Kathete.",
          info: "<b>Angabe:</b> Das Dreieck dreht sich um seine 12 cm lange Kathete.",
          aufgaben: [
            ["Wie lang ist die Mantellinie s?", "§13|cm", "s² = 5² + 12² = 169, also s = 13", ["s ist die Hypotenuse. Nimm den Satz des Pythagoras."]],
            ["Wie groß ist das Volumen des Kegels?", "§≈314,16|cm³", "V = ⅓ · 5² · π · 12 = 100π = 314,16", ["V = ⅓ · r² · π · h"]],
          ],
        },
      ],
    },

    // ---------- 2: Eistüte mit einer halben Kugel (leicht) ----------
    {
      titel: "Eistüte mit einer halben Kugel", min: 13,
      bild: "m2-4a.svg",
      alt: "Achsenschnitt einer Eistüte: Dreieck mit Radius 3 cm und Höhe 11 cm, darauf ein Halbkreis",
      info: "<b>Angabe:</b> Das Bild zeigt den Achsenschnitt einer Eistüte (Kegel) mit einer halben Kugel Eis. Radius 3 cm, Höhe der Tüte 11 cm. Runde auf zwei Stellen nach dem Komma.",
      aufgaben: [
        ["Wie lang ist die Mantellinie s?", "§≈11,40|cm", "s = √(3² + 11²) = √130 = 11,40", ["Im rechtwinkligen Dreieck SBM sind 3 cm und 11 cm die Katheten."]],
        ["Wie groß ist das Volumen des Kegels?", "§≈103,67|cm³", "V = ⅓ · 3² · π · 11 = 33π = 103,67", ["V = ⅓ · r² · π · h"]],
        ["Wie groß ist das Volumen der halben Kugel?", "§≈56,55|cm³", "V = ½ · ⁴⁄₃ · 3³ · π = 18π = 56,55", ["Die ganze Kugel hat ⁴⁄₃ · r³ · π. Nimm davon die Hälfte."]],
        ["Wie groß ist die Oberfläche der gefüllten Eistüte?", "§≈164,01|cm²", "Kegelmantel: 3 · π · √130 = 107,46. Halbe Kugeloberfläche: 2 · 3² · π = 56,55. Zusammen 164,01", ["Von außen siehst du nur den Kegelmantel und die halbe Kugeloberfläche. Der Kreis dazwischen zählt nicht.", "M = r · π · s und ½ · 4r²π"]],
        ["Wie groß ist der Winkel an der Spitze S?", "§≈30,51|°", "Der halbe Winkel: tan = 3 : 11, also 15,26°. Ganzer Winkel: 30,51°", ["Betrachte nur das halbe Dreieck SBM: tan = Gegenkathete durch Ankathete.", "Vergiss am Ende nicht zu verdoppeln."]],
      ],
    },

    // ---------- 3: Eine Boje im See (leicht) ----------
    {
      titel: "Eine Boje im See", min: 10,
      bild: "m2-4f.svg",
      alt: "Achsenschnitt einer Boje im Wasser: oben ein Dreieck mit 40 cm Höhe, unten ein Halbkreis mit 30 cm Radius",
      info: "<b>Angabe:</b> Eine Boje besteht aus einer Halbkugel und einem Kegel. Beide haben 30 cm Radius, der Kegel ist 40 cm hoch.",
      aufgaben: [
        ["Wie lang ist die Mantellinie s des Kegels?", "§50|cm", "s = √(30² + 40²) = √2500 = 50", ["Satz des Pythagoras mit den Katheten 30 cm und 40 cm"]],
        ["Wie groß ist das Volumen der Boje?", "§≈94247,78|cm³", "Halbkugel: ⅔ · 30³ · π = 18 000π. Kegel: ⅓ · 30² · π · 40 = 12 000π. Zusammen 30 000π = 94 247,78", ["Rechne beide Teile mit π und setz π erst am Ende ein.", "Halbkugel: ⅔ · r³ · π. Kegel: ⅓ · r² · π · h"]],
        ["Wie viele Liter sind das?", "§≈94,25|Liter", "1 Liter = 1000 cm³, also 94 247,78 : 1000 = 94,25", ["1 Liter sind 1000 cm³."]],
        ["Welcher Anteil des Volumens gehört zur Halbkugel?", "§60|%", "18 000π : 30 000π = 0,6 = 60 %", ["Teile das Volumen der Halbkugel durch das ganze Volumen. π kürzt sich weg."]],
        ["Die Boje bekommt einen neuen Anstrich. Wie groß ist ihre Oberfläche?", "§≈10367,26|cm²", "Kegelmantel: 30 · π · 50 = 1500π. Halbe Kugel: 2 · 30² · π = 1800π. Zusammen 3300π = 10 367,26", ["Der Kreis zwischen den beiden Teilen zählt nicht mit.", "M = r · π · s und ½ · 4r²π"]],
      ],
    },

    // ---------- 4: Zylinder mit Bohrung (mittel) ----------
    {
      titel: "Zylinder mit Bohrung", min: 13,
      bild: "m2-4b.svg",
      alt: "Achsenschnitt: Zylinder mit Radius 4 cm und Höhe 10 cm, aus dem oben ein Kegel mit Tiefe 6 cm herausgebohrt ist",
      info: "<b>Angabe:</b> Aus einem Zylinder (r = 4 cm, h = 10 cm) wird oben ein Kegel mit demselben Radius herausgebohrt. Die Bohrung ist 6 cm tief.",
      aufgaben: [
        ["Wie groß ist das Volumen des ganzen Zylinders?", "§≈502,65|cm³", "V = 4² · π · 10 = 160π = 502,65", ["V = r² · π · h"]],
        ["Wie groß ist das Volumen der Bohrung?", "§≈100,53|cm³", "V = ⅓ · 4² · π · 6 = 32π = 100,53", ["Die Bohrung ist ein Kegel mit h = 6 cm."]],
        ["Wie viel Prozent des Zylinders fallen beim Bohren weg?", "§20|%", "32π : 160π = 0,2 = 20 %. π kürzt sich weg.", ["Teile das Volumen der Bohrung durch das Volumen des Zylinders."]],
        ["Wie lang ist die Mantellinie s der Bohrung?", "§≈7,21|cm", "s = √(4² + 6²) = √52 = 7,21", ["Der Radius und die Tiefe der Bohrung sind die Katheten."]],
        ["Wie groß ist die Oberfläche des Körpers, der übrig bleibt?", "§≈392,21|cm²", "Boden 16π = 50,27, Zylindermantel 2 · 4 · π · 10 = 251,33, Kegelmantel 4 · π · √52 = 90,62. Zusammen 392,21", ["Drei Flächen: Boden, Zylindermantel und innen der Kegelmantel"]],
      ],
    },

    // ---------- 5: Ein Fünfeck dreht sich (mittel) ----------
    {
      titel: "Ein Fünfeck dreht sich", min: 13,
      bild: "m2-4c.svg",
      alt: "Fünfeck ABCSD als Achsenschnitt: unten ein Rechteck mit 10 cm Breite und 8 cm Höhe, oben ein Dreieck mit 80 Grad an der Spitze",
      info: "<b>Angabe:</b> Das achsensymmetrische Fünfeck ABCSD dreht sich um seine Symmetrieachse. Der Winkel DSC ist 80° groß. Der Körper ist aus Holz: 1 cm³ wiegt 0,7 g.",
      aufgaben: [
        ["Wie hoch ist der Kegel?", "§≈5,96|cm", "Halber Winkel: 40°. tan 40° = 5 : h, also h = 5 : tan 40° = 5,96", ["Halbiere zuerst den Winkel an der Spitze.", "tan 40° = 5 : h. Löse nach h auf."]],
        ["Wie lang ist die Mantellinie [CS]?", "§≈7,78|cm", "sin 40° = 5 : s, also s = 5 : sin 40° = 7,78", ["[CS] ist die Hypotenuse. Die 5 cm liegen dem halben Winkel gegenüber."]],
        ["Wie groß ist das Volumen des ganzen Körpers?", "§≈784,32|cm³", "Zylinder: 5² · π · 8 = 628,32. Kegel: ⅓ · 5² · π · 5,96 ≈ 156,00. Zusammen 784,32", ["Zylinder plus Kegel, beide mit r = 5 cm"]],
        ["Wie viel wiegt der Körper?", "§≈549,02|g", "784,32 · 0,7 g = 549,02 g", ["Masse = Volumen · Dichte"]],
        ["Wie groß ist die Oberfläche?", "§≈452,05|cm²", "Boden 25π = 78,54, Zylindermantel 80π = 251,33, Kegelmantel 5 · π · 7,78 ≈ 122,19. Zusammen 452,05", ["Boden, Zylindermantel und Kegelmantel", "2 · 5 · π · 8 und 5 · π · s"]],
      ],
    },

    // ---------- 6: Wie viel passt in den Eimer? (mittel) ----------
    {
      titel: "Wie viel passt in den Eimer?", min: 13,
      bild: "m2-4g.svg",
      alt: "Achsenschnitt eines Eimers: oben 12 cm Radius, unten 8 cm Radius, 20 cm hoch. Gestrichelt ist er nach unten zu einem ganzen Kegel mit der Spitze S verlängert.",
      info: "<b>Angabe:</b> Ein Eimer hat oben 12 cm und unten 8 cm Radius. Er ist 20 cm hoch. Verlängert man ihn nach unten, entsteht ein ganzer Kegel mit der Spitze S.",
      aufgaben: [
        ["x ist die Höhe des kleinen, gestrichelten Kegels. Welche Gleichung stimmt?", ["x : 20 = 8 : 12", "x : (x + 20) = 12 : 8", "*x : (x + 20) = 8 : 12", "x : 8 = 20 : 12"], "Beide Kegel haben dieselbe Form. Höhe zu Höhe verhält sich wie Radius zu Radius: x : (x + 20) = 8 : 12", ["Der große Kegel ist x + 20 hoch. Vergleiche Höhe mit Höhe und Radius mit Radius."]],
        ["Wie hoch ist der kleine Kegel?", "§40|cm", "12x = 8(x + 20), also 4x = 160 und x = 40", ["12x = 8(x + 20). Löse die Klammer auf."]],
        ["Wie groß ist das Volumen des großen Kegels?", "§≈9047,79|cm³", "V = ⅓ · 12² · π · 60 = 2880π = 9047,79", ["Der große Kegel hat r = 12 cm und h = 60 cm."]],
        ["Wie groß ist das Volumen des Eimers?", "§≈6366,96|cm³", "Kleiner Kegel: ⅓ · 8² · π · 40 = 2680,83. Eimer: 9047,79 − 2680,83 = 6366,96", ["Großer Kegel minus kleiner Kegel"]],
        ["Wie viele Gläser mit 0,3 Litern kann man aus dem vollen Eimer ganz füllen?", "§21", "6366,96 : 300 = 21,22, also 21 volle Gläser", ["0,3 Liter sind 300 cm³. Runde ab."]],
      ],
    },

    // ---------- 7: Gedreht um die längste Seite (mittel) ----------
    {
      titel: "Gedreht um die längste Seite", min: 12,
      bild: "m2-4h.svg",
      alt: "Rechtwinkliges Dreieck ABC mit AC = 8 cm, BC = 6 cm und AB = 10 cm. Die Drehachse ist AB, das Spiegelbild ist gestrichelt.",
      info: "<b>Angabe:</b> Das rechtwinklige Dreieck ABC hat die Katheten 6 cm und 8 cm. Es dreht sich um seine Hypotenuse [AB].",
      aufgaben: [
        ["Welcher Körper entsteht?", ["ein Kegel", "*zwei Kegel mit gemeinsamer Grundfläche", "ein Zylinder", "ein Zylinder mit aufgesetztem Kegel"], "Links und rechts von F entsteht je ein Kegel. Beide haben denselben Grundkreis mit dem Radius [CF].", ["Schau dir die gestrichelte Figur an. Wo ist der Körper am dicksten?"]],
        ["Wie groß ist der Radius r = [CF]?", "§4,8|cm", "Fläche des Dreiecks auf zwei Arten: ½ · 6 · 8 = ½ · 10 · r, also r = 48 : 10 = 4,8", ["Berechne den Flächeninhalt mit den Katheten. Er ist auch ½ · 10 · r."]],
        ["Wie groß ist das Volumen des Körpers?", "§≈241,27|cm³", "Beide Kegel zusammen: ⅓ · 4,8² · π · 10 = 76,8π = 241,27", ["Die Höhen der beiden Kegel ergeben zusammen 10 cm. Du darfst sie auf einmal rechnen."]],
        ["Wie groß ist die Oberfläche?", "§≈211,12|cm²", "Zwei Kegelmäntel: 4,8 · π · 8 + 4,8 · π · 6 = 67,2π = 211,12", ["Die Mantellinien sind 8 cm und 6 cm lang."]],
        ["Um welche Seite musst du das Dreieck drehen, damit das Volumen am größten wird?", ["um die Hypotenuse", "um die 8 cm lange Kathete", "*um die 6 cm lange Kathete"], "Um 6 cm: ⅓ · 8² · π · 6 = 402,12. Um 8 cm: ⅓ · 6² · π · 8 = 301,59. Um die Hypotenuse: 241,27 (alles in cm³)", ["Rechne alle drei Möglichkeiten durch. Der Radius geht quadratisch ein."]],
      ],
    },

    // ---------- 8: Schmilzt das Eis? (schwer) ----------
    {
      titel: "Schmilzt das Eis?", min: 12,
      bild: "m2-4a.svg",
      alt: "Achsenschnitt einer Eistüte: Dreieck mit Radius 3 cm und Höhe 11 cm, darauf ein Halbkreis",
      info: "<b>Angabe:</b> Eine Eistüte (r = 3 cm, h = 11 cm) fasst 103,67 cm³. Darauf sitzt eine halbe Kugel Eis mit 56,55 cm³. Rechne mit den genauen Werten 33π und 18π.",
      aufgaben: [
        ["Das Eis schmilzt, die Tüte war leer. Passt es hinein?", ["*ja, die Tüte fasst mehr", "nein, das Eis läuft über"], "Die Tüte fasst 103,67 cm³, das Eis hat nur 56,55 cm³. Beim Schmelzen wird es sogar noch weniger.", ["Vergleiche die beiden Volumen."]],
        ["Wie viel Prozent der Tüte füllt es dann höchstens?", "§≈54,55|%", "18π : 33π = 0,5455 = 54,55 %", ["Teile das Volumen des Eises durch das Volumen der Tüte."]],
        ["Wie hoch müsste eine Tüte mit r = 3 cm sein, damit das Eis genau hineinpasst?", "§6|cm", "⅓ · 3² · π · h = 18π, also 3h = 18 und h = 6", ["Setz die Volumenformel für den Kegel gleich 18π."]],
        ["In der 11 cm hohen Tüte bildet das flüssige Eis einen kleineren Kegel. Wie hoch steht es, wenn es 18π cm³ sind?", "§≈8,99|cm", "Ist der kleine Kegel k-mal so hoch, dann hat er k³-mal so viel Volumen: k³ = 18 : 33, also k = ³√0,5455 = 0,8171. Höhe: 11 · k = 8,99", ["Der Eiskegel hat dieselbe Form wie die Tüte. Werden alle Längen k-mal so groß, wird das Volumen k³-mal so groß.", "k³ = 18 : 33. Zieh die dritte Wurzel."]],
        ["Welchen Radius hätte eine Kugel mit demselben Volumen wie Tüte und Eis zusammen?", "§≈3,37|cm", "⁴⁄₃ · r³ · π = 51π, also r³ = 51 · 3 : 4 = 38,25 und r = 3,37", ["Löse V = ⁴⁄₃ · r³ · π nach r³ auf.", "Zieh am Ende die dritte Wurzel."]],
      ],
    },

    // ---------- 9: Der Trichter (schwer) ----------
    {
      titel: "Der Trichter", min: 14,
      bild: "m2-4i.svg",
      alt: "Achsenschnitt eines Trichters: oben 6 cm Radius, darunter ein Rohr mit 1 cm Radius und 5 cm Länge. Die verlängerten Seiten schließen 60 Grad ein.",
      info: "<b>Angabe:</b> Ein Trichter hat oben 6 cm Radius. Unten hat er ein 5 cm langes Rohr mit 1 cm Radius. Verlängert man den Kegel bis zur Spitze, ist der Winkel dort 60° groß.",
      aufgaben: [
        ["Wie hoch wäre der ganze Kegel, wenn man ihn bis zur Spitze verlängert?", "§≈10,39|cm", "Halber Winkel: 30°. tan 30° = 6 : h, also h = 6 : tan 30° = 10,39", ["Halbiere den Winkel an der Spitze. Die 6 cm liegen ihm gegenüber."]],
        ["Wie hoch ist der kleine Kegel, der unten fehlt?", "§≈1,73|cm", "h = 1 : tan 30° = 1,73", ["Derselbe Winkel, aber der Radius ist nur 1 cm."]],
        ["Wie viel passt in den Trichter ohne das Rohr?", "§≈389,97|cm³", "⅓ · 6² · π · 10,39 − ⅓ · 1² · π · 1,73 ≈ 391,78 − 1,81 = 389,97", ["Großer Kegel minus kleiner Kegel. Rechne mit den genauen Höhen weiter."]],
        ["Wie viel passt in Trichter und Rohr zusammen?", "§≈405,67|cm³", "Rohr: 1² · π · 5 = 15,71. Zusammen 389,97 + 15,71 ≈ 405,67", ["Das Rohr ist ein Zylinder."]],
        ["Unten fließen 40 cm³ in der Sekunde heraus. Wie lange dauert es, bis der volle Trichter leer ist?", "§≈10,14|s", "405,67 : 40 = 10,14", ["Teile das ganze Volumen durch 40."]],
        ["Der Trichter wird innen beschichtet. Wie groß ist diese Fläche mit dem Rohr?", "§≈251,33|cm²", "Mantellinien: 6 : sin 30° = 12 und 1 : sin 30° = 2. Fläche: 6 · π · 12 − 1 · π · 2 + 2 · 1 · π · 5 = 72π − 2π + 10π = 80π = 251,33", ["Großer Kegelmantel minus kleiner Kegelmantel plus Rohr", "Die Mantellinien findest du mit sin 30°."]],
      ],
    },

    // ---------- 10: Die Kugel aus dem Würfel (schwer) ----------
    {
      titel: "Die Kugel aus dem Würfel", min: 13,
      schritte: [
        {
          bild: "m2-4j.svg",
          alt: "Blick von vorne: Ein Kreis berührt alle vier Seiten eines Quadrats mit 10 cm Seitenlänge.",
          info: "<b>Angabe:</b> Aus einem Holzwürfel mit 10 cm Kantenlänge wird die größte mögliche Kugel gedreht.",
          aufgaben: [
            ["Wie groß ist das Volumen der Kugel?", "§≈523,60|cm³", "r = 5 cm, V = ⁴⁄₃ · 5³ · π = 523,60", ["Die Kugel berührt alle Seiten des Würfels. Wie groß ist dann ihr Radius?"]],
            ["Wie viel Prozent des Holzes werden zu Spänen?", "§≈47,64|%", "Würfel: 1000 cm³. Abfall: 1000 − 523,60 = 476,40, also 47,64 %", ["Berechne zuerst, wie viele cm³ wegfallen.", "Teile durch das Volumen des Würfels."]],
            ["Statt der Kugel wird der größte mögliche Zylinder gedreht. Um wie viel Prozent ist sein Volumen größer als das der Kugel?", "§50|%", "Zylinder: 5² · π · 10 = 250π. Kugel: ⁴⁄₃ · 125π = <span class=\"br\" role=\"img\" aria-label=\"500 durch 3\"><i>500</i><i>3</i></span>π. 250 : <span class=\"br\" role=\"img\" aria-label=\"500 durch 3\"><i>500</i><i>3</i></span> = 1,5, also 50 % mehr", ["Der Zylinder hat r = 5 cm und h = 10 cm.", "Teile das Volumen des Zylinders durch das Volumen der Kugel."]],
          ],
        },
        {
          bild: "m2-4k.svg",
          alt: "Schnitt durch eine Hohlkugel: Außenradius 5 cm, die Wand ist 0,5 cm dick.",
          info: "<b>Angabe:</b> Eine Kugel mit 5 cm Radius soll aus Stahl sein. 1 cm³ Stahl wiegt 7,85 g. Es gibt sie voll oder als Hohlkugel mit 0,5 cm dicker Wand.",
          aufgaben: [
            ["Wie viele Kilogramm wiegt die volle Stahlkugel?", "§≈4,11|kg", "523,60 · 7,85 g ≈ 4110,25 g = 4,11 kg", ["Masse = Volumen · Dichte. 1000 g = 1 kg"]],
            ["Wie viel Stahl steckt in der Hohlkugel?", "§≈141,90|cm³", "Innen ist r = 4,5 cm: 523,60 − ⁴⁄₃ · 4,5³ · π = 523,60 − 381,70 = 141,90", ["Volle Kugel minus Hohlraum. Welchen Radius hat der Hohlraum?"]],
            ["Um wie viel Prozent ist die Hohlkugel leichter als die volle Kugel?", "§72,9|%", "Es fehlt der Hohlraum. Sein Anteil ist 4,5³ : 5³ = 0,9³ = 0,729 = 72,9 %", ["Wie groß ist der Anteil des Hohlraums an der ganzen Kugel?", "⁴⁄₃ und π kürzen sich weg."]],
          ],
        },
      ],
    },
  ],
});

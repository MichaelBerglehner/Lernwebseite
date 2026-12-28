# Mathematik II/III, Kachel 4: Teil B: Drehkörper
from gemeinsam import *

# ---------- Bilder ----------
f = Figur(-4.6, 4.6, -0.8, 14.8, 22, 14)
f.s((-3, 11), (0, 0), (3, 11), zu=True, fill="#f2c98a").bogen((0, 11), 3, 0, 180, fill="#ffd9e2").s((-3, 11), (3, 11), w=2.4, e=STRICH)
achse(f, (0, -0.8), (0, 14.8)).p(0, 0, "S", 16, 8).p(0, 11, "M", -14, 18).p(3, 11, "B", 16, 8)
f.t(1.5, 11, "3 cm", 14, dy=-8).t(0, 8.3, "11 cm", 14, dx=-26).t(2.2, 5.2, "s", 16, ORANGE, dx=6)
b_eis = f.bild("m2-4a", "Achsenschnitt einer Eistüte: Dreieck mit Radius 3 cm und Höhe 11 cm, darauf ein Halbkreis")

f = Figur(-5.4, 5.4, -0.6, 10.8, 27, 16)
f.s((-4, 0), (4, 0), (4, 10), (0, 4), (-4, 10), zu=True, fill="#cfe3f5").s((-4, 10), (4, 10), w=2.2, e=STRICH)
achse(f, (0, -0.6), (0, 10.8)).p(0, 4, "S", 14, 18).p(0, 10, "M", 14, -9)
f.t(2, 0, "4 cm", 14, dy=19).t(-4, 5, "10 cm", 14, dx=-29).t(0, 7.3, "6 cm", 14, dx=24).t(-2.5, 7.2, "s", 16, ORANGE, dx=-9)
b_bohr = f.bild("m2-4b", "Achsenschnitt: Zylinder mit Radius 4 cm und Höhe 10 cm, aus dem oben ein Kegel mit Tiefe 6 cm herausgebohrt ist")

hk, sk = 5 / tan(40), 5 / sin(40)
f = Figur(-6.6, 6.6, -0.6, 8 + hk + 0.7, 23, 16)
f.s((-5, 0), (5, 0), (5, 8), (0, 8 + hk), (-5, 8), zu=True, fill="#e8d5b0").s((-5, 8), (5, 8), w=2.2, e=STRICH)
achse(f, (0, -0.6), (0, 8 + hk + 0.7)).winkel((0, 8 + hk), 230, 310, 2.1, "80°", nr=1.45, size=14)
f.p(-5, 0, "A", -13, 10).p(5, 0, "B", 13, 10).p(5, 8, "C", 14, 4).p(0, 8 + hk, "S", 16, 0).p(-5, 8, "D", -14, 4)
f.t(2.6, 0, "5 cm", 14, dy=19).t(5, 4, "8 cm", 14, dx=26)
b_fuenf = f.bild("m2-4c", "Fünfeck ABCSD als Achsenschnitt: unten ein Rechteck mit 10 cm Breite und 8 cm Höhe, oben ein Dreieck mit 80 Grad an der Spitze")

f = Figur(-1.6, 5, -0.6, 8.6, 32, 18)
f.s((0, 0), (3, 0), (3, 8), (0, 8), zu=True, fill="#cfe3f5")
achse(f, (0, -0.6), (0, 8.6)).t(1.5, 0, "3 cm", 15, dy=22).t(3, 4, "8 cm", 15, dx=28)
b_recht = f.bild("m2-4d", "Rechteck, 3 cm breit und 8 cm hoch. Die Drehachse liegt auf der linken langen Seite.")
f = Figur(-2, 7, -0.8, 12.8, 22, 18)
f.s((0, 0), (5, 0), (0, 12), zu=True, fill="#f2c98a").recht((0, 0), 0, 0.8)
achse(f, (0, -0.8), (0, 12.8)).t(2.5, 0, "5 cm", 15, dy=22).t(0, 6, "12 cm", 15, dx=-28).t(2.5, 6, "s", 17, ORANGE, dx=12, dy=-4)
b_dreieck = f.bild("m2-4e", "Rechtwinkliges Dreieck mit den Katheten 5 cm und 12 cm. Die Drehachse liegt auf der langen Kathete.")

f = Figur(-4.8, 4.8, -3.8, 4.9, 33, 14)
f.o += P(f"M0 {f.Y(-0.9)}Q{f.b / 8} {f.Y(-0.62)} {f.b / 4} {f.Y(-0.9)}T{f.b / 2} {f.Y(-0.9)}T{f.b * 3 / 4} {f.Y(-0.9)}T{f.b} {f.Y(-0.9)}V{f.h}H0Z", "#d5eefb", 0)
f.s((-3, 0), (0, 4), (3, 0), zu=True, fill="#ff9d8f").bogen((0, 0), 3, 180, 360, fill="#fff3b8").s((-3, 0), (3, 0), w=2.4, e=STRICH)
achse(f, (0, -3.8), (0, 4.9)).p(0, 4, "S", 17, 2).p(0, 0, "M", -14, 18)
f.t(1.5, 0, "30 cm", 14, dy=17).t(0, 0.95, "40 cm", 14, dx=-29).t(1.5, 2, "s", 17, ORANGE, dx=12, dy=-4)
b_boje = f.bild("m2-4f", "Achsenschnitt einer Boje im Wasser: oben ein Dreieck mit 40 cm Höhe, unten ein Halbkreis mit 30 cm Radius")

f = Figur(-24, 24, -42, 22, 5.2, 12)
f.s((-8, 0), (0, -40), (8, 0), w=2.4, e=STRICH, c="#5b6469").s((-8, 0), (8, 0), (12, 20), (-12, 20), zu=True, fill="#cfe3f5")
achse(f, (0, -42), (0, 22)).p(0, -40, "S", 17, 4)
f.t(6, 20, "12 cm", 14, dy=-8).t(4.4, 0, "8 cm", 14, dy=17).s((14, 0), (14, 20), w=2.2).s((13, 0), (15, 0), w=2.2).s((13, 20), (15, 20), w=2.2).t(14, 10, "20 cm", 14, dx=28, dy=5)
f.t(0, -20, "x", 17, ORANGE, dx=-12)
b_eimer = f.bild("m2-4g", "Achsenschnitt eines Eimers: oben 12 cm Radius, unten 8 cm Radius, 20 cm hoch. Gestrichelt ist er nach unten zu einem ganzen Kegel mit der Spitze S verlängert.")

f = Figur(-0.6, 10.6, -5.2, 5.2, 34, 14)
Cq = (6.4, 4.8)
f.s((0, 0), (6.4, -4.8), (10, 0), w=2.2, e=STRICH, c="#5b6469").s((0, 0), (10, 0), Cq, zu=True, fill="#cfe3f5")
f.s(Cq, (6.4, 0), c=ORANGE, w=3).recht((6.4, 0), 90, 0.45).recht(Cq, 180 + atan(0.75), 0.5)
achse(f, (-0.6, 0), (10.6, 0)).p(0, 0, "A", 4, 22).p(10, 0, "B", -2, 22).p(*Cq, "C", 0, -11).p(6.4, 0, "F", -13, 19)
f.t(3.2, 2.4, "8 cm", 15, dx=-20, dy=-8).t(8.2, 2.4, "6 cm", 15, dx=26, dy=-4).t(3, 0, "10 cm", 15, dy=21).t(6.4, 2.4, "r", 17, ORANGE, dx=12)
b_doppel = f.bild("m2-4h", "Rechtwinkliges Dreieck ABC mit AC = 8 cm, BC = 6 cm und AB = 10 cm. Die Drehachse ist AB, das Spiegelbild ist gestrichelt.")

H9, h9 = 6 / tan(30), 1 / tan(30)
f = Figur(-7.4, 7.4, h9 - 5.5, H9 + 1.1, 25, 12)
f.s((-6, H9), (-1, h9), (-1, h9 - 5), (1, h9 - 5), (1, h9), (6, H9), zu=True, fill="#e6e0f5").s((-1, h9), (0, 0), (1, h9), w=2, e=STRICH, c="#5b6469").s((-1, h9), (1, h9), w=2, e=STRICH, c="#5b6469")
achse(f, (0, h9 - 5.5), (0, H9 + 1.1)).winkel((0, 0), 60, 120, 3.6, "60°", nr=2.75, size=14)
f.t(3, H9, "6 cm", 14, dy=-8).t(1, h9 - 2.5, "5 cm", 14, dx=24).t(-1, h9 - 4.4, "r = 1 cm", 14, dx=-38)
b_trichter = f.bild("m2-4i", "Achsenschnitt eines Trichters: oben 6 cm Radius, darunter ein Rohr mit 1 cm Radius und 5 cm Länge. Die verlängerten Seiten schließen 60 Grad ein.")

f = Figur(-6.4, 6.4, -6.1, 5.2, 27, 14)
f.s((-5, -5), (5, -5), (5, 5), (-5, 5), zu=True, fill="#f2dcb8")
f.o += kreis(f.X(0), f.Y(0), 5 * 27, "#cfe3f5", 3.5)
f.s((0, 0), (5, 0), c=ORANGE, w=3).p(0, 0).t(2.5, 0, "r", 17, ORANGE, dy=-8).t(0, -5, "10 cm", 15, dy=22)
b_wuerfel = f.bild("m2-4j", "Blick von vorne: Ein Kreis berührt alle vier Seiten eines Quadrats mit 10 cm Seitenlänge.")
f = Figur(-6.4, 6.4, -5.4, 5.4, 27, 14)
f.o += kreis(f.X(0), f.Y(0), 5 * 27, "#b9c3cc", 3.5) + kreis(f.X(0), f.Y(0), 4.5 * 27, "#fff", 3.5)
f.s((0, 0), (5 * cos(35), 5 * sin(35)), c=ORANGE, w=3).p(0, 0).t(2.2 * cos(35), 2.2 * sin(35), "5 cm", 15, dx=-12, dy=-10).t(-4.5, 0, "0,5 cm", 15, dx=36, dy=5)
b_hohl = f.bild("m2-4k", "Schnitt durch eine Hohlkugel: Außenradius 5 cm, die Wand ist 0,5 cm dick.")

# ---------- Rechnen ----------
s1, Vkeg, Vhalb = W(9 + 121), 9 * pi * 11 / 3, 2 / 3 * 27 * pi
O2 = 3 * pi * s1 + 18 * pi
s2, Vz, Vb = W(16 + 36), 160 * pi, 16 * pi * 6 / 3
OK = 2 * 4 * pi * 10 + 16 * pi + 4 * pi * s2
V5 = 25 * pi * 8 + 25 * pi * hk / 3
O5 = 25 * pi + 80 * pi + 5 * pi * sk
rk = (3 * (Vkeg + Vhalb) / (4 * pi)) ** (1 / 3)
gl(30000 * pi, 2 / 3 * 27000 * pi + 900 * 40 * pi / 3), gl(3300 * pi, 30 * 50 * pi + 2 * 900 * pi)
gl(12 / 60, 8 / 40)
Ve, Vs = 144 * 60 * pi / 3, 64 * 40 * pi / 3
gl(Ve - Vs, 20 * pi / 3 * (144 + 96 + 64))  # Formel für den Kegelstumpf als Gegenprobe
assert int((Ve - Vs) / 300) == 21
gl(6 * 8 / 10, 4.8), gl(4.8 ** 2 * 10 / 3, 76.8)
k8 = (18 / 33) ** (1 / 3)
gl(pi / 3 * (3 * k8) ** 2 * 11 * k8, Vhalb)
Vt = pi / 3 * (36 * H9 - h9)
gl(Vt, pi / 3 * (H9 - h9) * (36 + 6 + 1))
Vku = 4 / 3 * 125 * pi
Vho = Vku - 4 / 3 * 4.5 ** 3 * pi
gl(1 - Vho / Vku, 0.9 ** 3)

kachel(
    "mathe-2-3/4-drehkoerper",
    titel="Teil B: Drehkörper",
    bild="bilder/pruefung/k-m2-4.svg",
    info="Zylinder, Kegel und Kugel zusammengesetzt",
    material=TR,
    start="Eine Figur dreht sich um eine Achse, und es entsteht ein Körper aus Zylinder, Kegel und Kugel. Du zerlegst ihn, suchst die fehlenden Längen und rechnest Volumen und Oberfläche aus.",
    wissen=dict(
        text=[
            "<b>Zylinder:</b> V = r²πh, Mantel M = 2rπh",
            "<b>Kegel:</b> V = ⅓ · r²πh, Mantel M = rπs. Die Mantellinie s bekommst du mit dem Satz des Pythagoras: s² = r² + h²",
            "<b>Kugel:</b> V = ⁴⁄₃ · r³π, Oberfläche O = 4r²π. Bei einer Halbkugel nimmst du jeweils die Hälfte.",
            "<b>Achtung bei der Oberfläche:</b> Zähl nur Flächen, die man von außen anfassen kann. Flächen zwischen zwei Teilen gehören nicht dazu.",
            "<b>Winkel an der Spitze:</b> Halbiere ihn zuerst. Dann hast du ein rechtwinkliges Dreieck aus r, h und s.",
            "<b>Einheiten:</b> 1 Liter = 1000 cm³. Masse = Volumen · Dichte",
        ],
    ),
    reihen=[
        A("Zylinder und Kegel", 9, "", [], schritte=[
            dict(art="paare", titel="Was entsteht beim Drehen?", info="Stell dir vor, die Figur dreht sich schnell um die angegebene Achse.", paare=[["Rechteck um eine Seite", "Zylinder"], ["Rechtwinkliges Dreieck um eine Kathete", "Kegel"], ["Halbkreis um seinen Durchmesser", "Kugel"], ["Viertelkreis um einen Radius", "Halbkugel"]]),
            T("<b>Angabe:</b> Das Rechteck dreht sich um seine 8 cm lange Seite. Runde auf zwei Stellen nach dem Komma.", [
                ["Wie groß ist das Volumen des Zylinders?", ca(72 * pi, "cm³"), f"V = 3² · π · 8 = 72π = {g2(72 * pi)}", ["V = r² · π · h. Welche Seite ist der Radius, welche die Höhe?"]],
                ["Wie groß ist sein Mantel?", ca(48 * pi, "cm²"), f"M = 2 · 3 · π · 8 = 48π = {g2(48 * pi)}", ["M = 2 · r · π · h"]],
            ], b_recht),
            T("<b>Angabe:</b> Das Dreieck dreht sich um seine 12 cm lange Kathete.", [
                ["Wie lang ist die Mantellinie s?", "§13|cm", "s² = 5² + 12² = 169, also s = 13", ["s ist die Hypotenuse. Nimm den Satz des Pythagoras."]],
                ["Wie groß ist das Volumen des Kegels?", ca(100 * pi, "cm³"), f"V = ⅓ · 5² · π · 12 = 100π = {g2(100 * pi)}", ["V = ⅓ · r² · π · h"]],
            ], b_dreieck),
        ]),
        A("Eistüte mit einer halben Kugel", 13, "<b>Angabe:</b> Das Bild zeigt den Achsenschnitt einer Eistüte (Kegel) mit einer halben Kugel Eis. Radius 3 cm, Höhe der Tüte 11 cm. Runde auf zwei Stellen nach dem Komma.", [
            ["Wie lang ist die Mantellinie s?", ca(s1, "cm"), f"s = √(3² + 11²) = √130 = {g2(s1)}", ["Im rechtwinkligen Dreieck SBM sind 3 cm und 11 cm die Katheten."]],
            ["Wie groß ist das Volumen des Kegels?", ca(Vkeg, "cm³"), f"V = ⅓ · 3² · π · 11 = 33π = {g2(Vkeg)}", ["V = ⅓ · r² · π · h"]],
            ["Wie groß ist das Volumen der halben Kugel?", ca(Vhalb, "cm³"), f"V = ½ · ⁴⁄₃ · 3³ · π = 18π = {g2(Vhalb)}", ["Die ganze Kugel hat ⁴⁄₃ · r³ · π. Nimm davon die Hälfte."]],
            ["Wie groß ist die Oberfläche der gefüllten Eistüte?", ca(O2, "cm²"), f"Kegelmantel: 3 · π · √130 = {g2(3 * pi * s1)}. Halbe Kugeloberfläche: 2 · 3² · π = {g2(18 * pi)}. Zusammen {g2(O2)}", ["Von außen siehst du nur den Kegelmantel und die halbe Kugeloberfläche. Der Kreis dazwischen zählt nicht.", "M = r · π · s und ½ · 4r²π"]],
            ["Wie groß ist der Winkel an der Spitze S?", ca(2 * atan(3 / 11), "°"), f"Der halbe Winkel: tan = 3 : 11, also {g2(atan(3 / 11))}°. Ganzer Winkel: {g2(2 * atan(3 / 11))}°", ["Betrachte nur das halbe Dreieck SBM: tan = Gegenkathete durch Ankathete.", "Vergiss am Ende nicht zu verdoppeln."]],
        ], b_eis),
        A("Eine Boje im See", 10, "<b>Angabe:</b> Eine Boje besteht aus einer Halbkugel und einem Kegel. Beide haben 30 cm Radius, der Kegel ist 40 cm hoch.", [
            ["Wie lang ist die Mantellinie s des Kegels?", "§50|cm", "s = √(30² + 40²) = √2500 = 50", ["Satz des Pythagoras mit den Katheten 30 cm und 40 cm"]],
            ["Wie groß ist das Volumen der Boje?", ca(30000 * pi, "cm³"), f"Halbkugel: ⅔ · 30³ · π = 18 000π. Kegel: ⅓ · 30² · π · 40 = 12 000π. Zusammen 30 000π = {g2(30000 * pi)}", ["Rechne beide Teile mit π und setz π erst am Ende ein.", "Halbkugel: ⅔ · r³ · π. Kegel: ⅓ · r² · π · h"]],
            ["Wie viele Liter sind das?", ca(30 * pi, "Liter"), f"1 Liter = 1000 cm³, also {g2(30000 * pi)} : 1000 = {g2(30 * pi)}", ["1 Liter sind 1000 cm³."]],
            ["Welcher Anteil des Volumens gehört zur Halbkugel?", "§60|%", "18 000π : 30 000π = 0,6 = 60 %", ["Teile das Volumen der Halbkugel durch das ganze Volumen. π kürzt sich weg."]],
            ["Die Boje bekommt einen neuen Anstrich. Wie groß ist ihre Oberfläche?", ca(3300 * pi, "cm²"), f"Kegelmantel: 30 · π · 50 = 1500π. Halbe Kugel: 2 · 30² · π = 1800π. Zusammen 3300π = {g2(3300 * pi)}", ["Der Kreis zwischen den beiden Teilen zählt nicht mit.", "M = r · π · s und ½ · 4r²π"]],
        ], b_boje),
        A("Zylinder mit Bohrung", 13, "<b>Angabe:</b> Aus einem Zylinder (r = 4 cm, h = 10 cm) wird oben ein Kegel mit demselben Radius herausgebohrt. Die Bohrung ist 6 cm tief.", [
            ["Wie groß ist das Volumen des ganzen Zylinders?", ca(Vz, "cm³"), f"V = 4² · π · 10 = 160π = {g2(Vz)}", ["V = r² · π · h"]],
            ["Wie groß ist das Volumen der Bohrung?", ca(Vb, "cm³"), f"V = ⅓ · 4² · π · 6 = 32π = {g2(Vb)}", ["Die Bohrung ist ein Kegel mit h = 6 cm."]],
            ["Wie viel Prozent des Zylinders fallen beim Bohren weg?", "§20|%", "32π : 160π = 0,2 = 20 %. π kürzt sich weg.", ["Teile das Volumen der Bohrung durch das Volumen des Zylinders."]],
            ["Wie lang ist die Mantellinie s der Bohrung?", ca(s2, "cm"), f"s = √(4² + 6²) = √52 = {g2(s2)}", ["Der Radius und die Tiefe der Bohrung sind die Katheten."]],
            ["Wie groß ist die Oberfläche des Körpers, der übrig bleibt?", ca(OK, "cm²"), f"Boden 16π = {g2(16 * pi)}, Zylindermantel 2 · 4 · π · 10 = {g2(80 * pi)}, Kegelmantel 4 · π · √52 = {g2(4 * pi * s2)}. Zusammen {g2(OK)}", ["Drei Flächen: Boden, Zylindermantel und innen der Kegelmantel"]],
        ], b_bohr),
        A("Ein Fünfeck dreht sich", 13, "<b>Angabe:</b> Das achsensymmetrische Fünfeck ABCSD dreht sich um seine Symmetrieachse. Der Winkel DSC ist 80° groß. Der Körper ist aus Holz: 1 cm³ wiegt 0,7 g.", [
            ["Wie hoch ist der Kegel?", ca(hk, "cm"), f"Halber Winkel: 40°. tan 40° = 5 : h, also h = 5 : tan 40° = {g2(hk)}", ["Halbiere zuerst den Winkel an der Spitze.", "tan 40° = 5 : h. Löse nach h auf."]],
            ["Wie lang ist die Mantellinie [CS]?", ca(sk, "cm"), f"sin 40° = 5 : s, also s = 5 : sin 40° = {g2(sk)}", ["[CS] ist die Hypotenuse. Die 5 cm liegen dem halben Winkel gegenüber."]],
            ["Wie groß ist das Volumen des ganzen Körpers?", ca(V5, "cm³"), f"Zylinder: 5² · π · 8 = {g2(200 * pi)}. Kegel: ⅓ · 5² · π · {g2(hk)} ≈ {g2(25 * pi * hk / 3)}. Zusammen {g2(V5)}", ["Zylinder plus Kegel, beide mit r = 5 cm"]],
            ["Wie viel wiegt der Körper?", ca(V5 * 0.7, "g"), f"{g2(V5)} · 0,7 g = {g2(V5 * 0.7)} g", ["Masse = Volumen · Dichte"]],
            ["Wie groß ist die Oberfläche?", ca(O5, "cm²"), f"Boden 25π = {g2(25 * pi)}, Zylindermantel 80π = {g2(80 * pi)}, Kegelmantel 5 · π · {g2(sk)} ≈ {g2(5 * pi * sk)}. Zusammen {g2(O5)}", ["Boden, Zylindermantel und Kegelmantel", "2 · 5 · π · 8 und 5 · π · s"]],
        ], b_fuenf),
        A("Wie viel passt in den Eimer?", 13, "<b>Angabe:</b> Ein Eimer hat oben 12 cm und unten 8 cm Radius. Er ist 20 cm hoch. Verlängert man ihn nach unten, entsteht ein ganzer Kegel mit der Spitze S.", [
            ["x ist die Höhe des kleinen, gestrichelten Kegels. Welche Gleichung stimmt?", ["*x : (x + 20) = 8 : 12", "x : 20 = 8 : 12", "x : (x + 20) = 12 : 8", "x : 8 = 20 : 12"], "Beide Kegel haben dieselbe Form. Höhe zu Höhe verhält sich wie Radius zu Radius: x : (x + 20) = 8 : 12", ["Der große Kegel ist x + 20 hoch. Vergleiche Höhe mit Höhe und Radius mit Radius."]],
            ["Wie hoch ist der kleine Kegel?", "§40|cm", "12x = 8(x + 20), also 4x = 160 und x = 40", ["12x = 8(x + 20). Löse die Klammer auf."]],
            ["Wie groß ist das Volumen des großen Kegels?", ca(Ve, "cm³"), f"V = ⅓ · 12² · π · 60 = 2880π = {g2(Ve)}", ["Der große Kegel hat r = 12 cm und h = 60 cm."]],
            ["Wie groß ist das Volumen des Eimers?", ca(Ve - Vs, "cm³"), f"Kleiner Kegel: ⅓ · 8² · π · 40 = {g2(Vs)}. Eimer: {g2(Ve)} − {g2(Vs)} = {g2(Ve - Vs)}", ["Großer Kegel minus kleiner Kegel"]],
            ["Wie viele Gläser mit 0,3 Litern kann man aus dem vollen Eimer ganz füllen?", "§21", f"{g2(Ve - Vs)} : 300 = {g2((Ve - Vs) / 300)}, also 21 volle Gläser", ["0,3 Liter sind 300 cm³. Runde ab."]],
        ], b_eimer),
        A("Gedreht um die längste Seite", 12, "<b>Angabe:</b> Das rechtwinklige Dreieck ABC hat die Katheten 6 cm und 8 cm. Es dreht sich um seine Hypotenuse [AB].", [
            ["Welcher Körper entsteht?", ["ein Kegel", "*zwei Kegel mit gemeinsamer Grundfläche", "ein Zylinder", "ein Zylinder mit aufgesetztem Kegel"], "Links und rechts von F entsteht je ein Kegel. Beide haben denselben Grundkreis mit dem Radius [CF].", ["Schau dir die gestrichelte Figur an. Wo ist der Körper am dicksten?"]],
            ["Wie groß ist der Radius r = [CF]?", "§4,8|cm", "Fläche des Dreiecks auf zwei Arten: ½ · 6 · 8 = ½ · 10 · r, also r = 48 : 10 = 4,8", ["Berechne den Flächeninhalt mit den Katheten. Er ist auch ½ · 10 · r."]],
            ["Wie groß ist das Volumen des Körpers?", ca(76.8 * pi, "cm³"), f"Beide Kegel zusammen: ⅓ · 4,8² · π · 10 = 76,8π = {g2(76.8 * pi)}", ["Die Höhen der beiden Kegel ergeben zusammen 10 cm. Du darfst sie auf einmal rechnen."]],
            ["Wie groß ist die Oberfläche?", ca(67.2 * pi, "cm²"), f"Zwei Kegelmäntel: 4,8 · π · 8 + 4,8 · π · 6 = 67,2π = {g2(67.2 * pi)}", ["Die Mantellinien sind 8 cm und 6 cm lang."]],
            ["Um welche Seite musst du das Dreieck drehen, damit das Volumen am größten wird?", ["um die Hypotenuse", "um die 8 cm lange Kathete", "*um die 6 cm lange Kathete"], f"Um 6 cm: ⅓ · 8² · π · 6 = {g2(128 * pi)}. Um 8 cm: ⅓ · 6² · π · 8 = {g2(96 * pi)}. Um die Hypotenuse: {g2(76.8 * pi)} (alles in cm³)", ["Rechne alle drei Möglichkeiten durch. Der Radius geht quadratisch ein."]],
        ], b_doppel),
        A("Schmilzt das Eis?", 12, f"<b>Angabe:</b> Eine Eistüte (r = 3 cm, h = 11 cm) fasst {g2(Vkeg)} cm³. Darauf sitzt eine halbe Kugel Eis mit {g2(Vhalb)} cm³. Rechne mit den genauen Werten 33π und 18π.", [
            ["Das Eis schmilzt, die Tüte war leer. Passt es hinein?", ["*ja, die Tüte fasst mehr", "nein, das Eis läuft über"], f"Die Tüte fasst {g2(Vkeg)} cm³, das Eis hat nur {g2(Vhalb)} cm³. Beim Schmelzen wird es sogar noch weniger.", ["Vergleiche die beiden Volumen."]],
            ["Wie viel Prozent der Tüte füllt es dann höchstens?", ca(1800 / 33, "%"), f"18π : 33π = {g4(18 / 33)} = {g2(1800 / 33)} %", ["Teile das Volumen des Eises durch das Volumen der Tüte."]],
            ["Wie hoch müsste eine Tüte mit r = 3 cm sein, damit das Eis genau hineinpasst?", "§6|cm", "⅓ · 3² · π · h = 18π, also 3h = 18 und h = 6", ["Setz die Volumenformel für den Kegel gleich 18π."]],
            ["In der 11 cm hohen Tüte bildet das flüssige Eis einen kleineren Kegel. Wie hoch steht es, wenn es 18π cm³ sind?", ca(11 * k8, "cm"), f"Ist der kleine Kegel k-mal so hoch, dann hat er k³-mal so viel Volumen: k³ = 18 : 33, also k = ³√{g4(18 / 33)} = {g4(k8)}. Höhe: 11 · k = {g2(11 * k8)}", ["Der Eiskegel hat dieselbe Form wie die Tüte. Werden alle Längen k-mal so groß, wird das Volumen k³-mal so groß.", "k³ = 18 : 33. Zieh die dritte Wurzel."]],
            ["Welchen Radius hätte eine Kugel mit demselben Volumen wie Tüte und Eis zusammen?", ca(rk, "cm"), f"⁴⁄₃ · r³ · π = 51π, also r³ = 51 · 3 : 4 = 38,25 und r = {g2(rk)}", ["Löse V = ⁴⁄₃ · r³ · π nach r³ auf.", "Zieh am Ende die dritte Wurzel."]],
        ], b_eis),
        A("Der Trichter", 14, "<b>Angabe:</b> Ein Trichter hat oben 6 cm Radius. Unten hat er ein 5 cm langes Rohr mit 1 cm Radius. Verlängert man den Kegel bis zur Spitze, ist der Winkel dort 60° groß.", [
            ["Wie hoch wäre der ganze Kegel, wenn man ihn bis zur Spitze verlängert?", ca(H9, "cm"), f"Halber Winkel: 30°. tan 30° = 6 : h, also h = 6 : tan 30° = {g2(H9)}", ["Halbiere den Winkel an der Spitze. Die 6 cm liegen ihm gegenüber."]],
            ["Wie hoch ist der kleine Kegel, der unten fehlt?", ca(h9, "cm"), f"h = 1 : tan 30° = {g2(h9)}", ["Derselbe Winkel, aber der Radius ist nur 1 cm."]],
            ["Wie viel passt in den Trichter ohne das Rohr?", ca(Vt, "cm³"), f"⅓ · 6² · π · {g2(H9)} − ⅓ · 1² · π · {g2(h9)} ≈ {g2(36 * pi * H9 / 3)} − {g2(pi * h9 / 3)} = {g2(Vt)}", ["Großer Kegel minus kleiner Kegel. Rechne mit den genauen Höhen weiter."]],
            ["Wie viel passt in Trichter und Rohr zusammen?", ca(Vt + 5 * pi, "cm³"), f"Rohr: 1² · π · 5 = {g2(5 * pi)}. Zusammen {g2(Vt)} + {g2(5 * pi)} ≈ {g2(Vt + 5 * pi)}", ["Das Rohr ist ein Zylinder."]],
            ["Unten fließen 40 cm³ in der Sekunde heraus. Wie lange dauert es, bis der volle Trichter leer ist?", ca((Vt + 5 * pi) / 40, "s"), f"{g2(Vt + 5 * pi)} : 40 = {g2((Vt + 5 * pi) / 40)}", ["Teile das ganze Volumen durch 40."]],
            ["Der Trichter wird innen beschichtet. Wie groß ist diese Fläche mit dem Rohr?", ca(80 * pi, "cm²"), f"Mantellinien: 6 : sin 30° = 12 und 1 : sin 30° = 2. Fläche: 6 · π · 12 − 1 · π · 2 + 2 · 1 · π · 5 = 72π − 2π + 10π = 80π = {g2(80 * pi)}", ["Großer Kegelmantel minus kleiner Kegelmantel plus Rohr", "Die Mantellinien findest du mit sin 30°."]],
        ], b_trichter),
        A("Die Kugel aus dem Würfel", 13, "", [], schritte=[
            T("<b>Angabe:</b> Aus einem Holzwürfel mit 10 cm Kantenlänge wird die größte mögliche Kugel gedreht.", [
                ["Wie groß ist das Volumen der Kugel?", ca(Vku, "cm³"), f"r = 5 cm, V = ⁴⁄₃ · 5³ · π = {g2(Vku)}", ["Die Kugel berührt alle Seiten des Würfels. Wie groß ist dann ihr Radius?"]],
                ["Wie viel Prozent des Holzes werden zu Spänen?", ca(100 - Vku / 10, "%"), f"Würfel: 1000 cm³. Abfall: 1000 − {g2(Vku)} = {g2(1000 - Vku)}, also {g2(100 - Vku / 10)} %", ["Berechne zuerst, wie viele cm³ wegfallen.", "Teile durch das Volumen des Würfels."]],
                ["Statt der Kugel wird der größte mögliche Zylinder gedreht. Um wie viel Prozent ist sein Volumen größer als das der Kugel?", "§50|%", f"Zylinder: 5² · π · 10 = 250π. Kugel: ⁴⁄₃ · 125π = {B(500, 3)}π. 250 : {B(500, 3)} = 1,5, also 50 % mehr", ["Der Zylinder hat r = 5 cm und h = 10 cm.", "Teile das Volumen des Zylinders durch das Volumen der Kugel."]],
            ], b_wuerfel),
            T("<b>Angabe:</b> Eine Kugel mit 5 cm Radius soll aus Stahl sein. 1 cm³ Stahl wiegt 7,85 g. Es gibt sie voll oder als Hohlkugel mit 0,5 cm dicker Wand.", [
                ["Wie viele Kilogramm wiegt die volle Stahlkugel?", ca(Vku * 7.85 / 1000, "kg"), f"{g2(Vku)} · 7,85 g ≈ {g2(Vku * 7.85)} g = {g2(Vku * 7.85 / 1000)} kg", ["Masse = Volumen · Dichte. 1000 g = 1 kg"]],
                ["Wie viel Stahl steckt in der Hohlkugel?", ca(Vho, "cm³"), f"Innen ist r = 4,5 cm: {g2(Vku)} − ⁴⁄₃ · 4,5³ · π = {g2(Vku)} − {g2(4 / 3 * 4.5 ** 3 * pi)} = {g2(Vho)}", ["Volle Kugel minus Hohlraum. Welchen Radius hat der Hohlraum?"]],
                ["Um wie viel Prozent ist die Hohlkugel leichter als die volle Kugel?", "§72,9|%", "Es fehlt der Hohlraum. Sein Anteil ist 4,5³ : 5³ = 0,9³ = 0,729 = 72,9 %", ["Wie groß ist der Anteil des Hohlraums an der ganzen Kugel?", "⁴⁄₃ und π kürzen sich weg."]],
            ], b_hohl),
        ]),
    ],
)

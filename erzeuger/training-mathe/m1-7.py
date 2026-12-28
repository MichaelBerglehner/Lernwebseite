# Mathematik I, Kachel 7: Körper mit veränderlichem Winkel
from gemeinsam import *

GRAU = "#5b6469"
ko = lambda s: s.replace(".", ",")  # noqa: E731

# ---------- Zahlen für Bilder und Aufgaben ----------
e4 = atan(8 / 6)
k4 = 6 * sin(e4)
MP = lambda g: k4 / sin(180 - e4 - g)  # noqa: E731
gl(k4, 4.8)
am = 3 * W(2)
e8 = atan(8 / am)
k8 = am * sin(e8)
AQ = lambda g: k8 / sin(180 - e8 - g)  # noqa: E731


def raum(pts, u, rand=34):
    "Figur mit allen Punkten im Schrägbild: q = 0,5 und 45 Grad"
    q = {n: schraeg(*c) for n, c in pts.items()}
    X, Y = [p[0] for p in q.values()], [p[1] for p in q.values()]
    return Figur(min(X), max(X), min(Y), max(Y), u=u, rand=rand), q


# ---------- Bilder ----------
g_ = 60
f, q = raum(dict(A=(-6, 0, 0), C=(6, 0, 0), B=(0, -4, 0), D=(0, 4, 0), S=(0, 0, 8), M=(0, 0, 0), P=(MP(g_) * cos(g_), 0, MP(g_) * sin(g_))), 30)
s = lambda a, b, **k_: f.s(q[a], q[b], **k_)  # noqa: E731
f.s(q["A"], q["B"], q["C"], q["D"], zu=True, fill="#fbeccb", w=0).s(q["B"], q["P"], q["D"], zu=True, fill="#f9c7d088", w=0)
for a, b in ("AD", "DC", "DS", "AC", "BD", "MS"):
    s(a, b, w=2.4, e=STRICH)
for a, b in ("AB", "BC", "AS", "BS", "CS"):
    s(a, b)
s("M", "P", c=ROT, w=4), s("B", "P", c=ROT, w=2.4), s("D", "P", c=ROT, w=2.4, e=STRICH), f.winkel(q["M"], 0, g_, 1.5, "φ", nr=1.05)
for n, dx, dy in (("A", -14, 6), ("B", -4, 24), ("C", 15, 8), ("D", 14, -8), ("S", 0, -12), ("M", -14, 18)):
    f.p(*q[n], n, dx, dy)
f.p(*q["P"], "P_n", 18, -4, c=ROT)
b_kante = f.bild("m1-7a", "Pyramide ABCDS mit einer Raute als Grundfläche. Die Spitze S liegt senkrecht über dem Schnittpunkt M der Diagonalen. Auf der Kante CS liegt P n. Der Winkel zwischen MC und MP n heißt φ.")

h = 4 * tan(50)
f = Figur(-4.2, 4.2, -0.3, 5.3, u=38, rand=28)
f.s((-4, 0), (4, 0), (0, h), zu=True, fill="#cfe8f8").s((-4, 0), (4, 0), w=3.5)
achse(f, (0, -0.4), (0, h + 0.3)).winkel((-4, 0), 0, 50, 1.0, "α").p(-4, 0, "A", -8, 20).p(4, 0, "B", 8, 20).p(0, h, "C_n", 18, -8).p(0, 0, "M", 14, 20).t(2, 0, "4 cm", 15, dy=20)
b_kegel = f.bild("m1-7b", "Gleichschenkliges Dreieck ABC n mit der Basis AB. M ist die Mitte, MB ist 4 cm lang. Der Winkel bei A heißt α. Die rote Achse geht durch M und C n.")

g_ = 40
f, q = raum(dict(A=(0, 0, 0), M=(am, 0, 0), B=(am, -am, 0), C=(am, am, 0), S=(0, 0, 8), P=(AQ(g_) * cos(g_), 0, AQ(g_) * sin(g_))), 36)
f.s(q["A"], q["B"], q["C"], zu=True, fill="#fbeccb", w=0)
for a, b in ("AC", "AM"):
    s(a, b, w=2.4, e=STRICH)
for a, b in ("AB", "BC", "AS", "BS", "CS", "MS"):
    s(a, b, w=3.5 if a + b != "MS" else 2.6)
s("A", "P", c=ROT, w=4), f.winkel(q["A"], 0, 40, 1.3, "φ", nr=0.95)
for n, dx, dy in (("A", -14, 8), ("B", 4, 24), ("C", 16, 2), ("S", 0, -12), ("M", 16, 12)):
    f.p(*q[n], n, dx, dy)
f.p(*q["P"], "P_n", 18, -2, c=ROT)
b_schief = f.bild("m1-7c", "Pyramide ABCS. Bei A ist ein rechter Winkel, S liegt senkrecht über A. M ist die Mitte von BC. Auf der Strecke MS liegt P n. Der Winkel zwischen AM und AP n heißt φ.")

f, q = raum(dict(A=(0, 0, 0), B=(8, 0, 0), C=(8, 6, 0), D=(0, 6, 0), E=(0, 0, 5), F=(8, 0, 5), G=(8, 6, 5), H=(0, 6, 5), P=(8, 6, 3)), 33, 30)
f.s(q["A"], q["C"], q["P"], zu=True, fill="#ffd21f44", w=0)
for a, b in ("AD", "DC", "DH", "AC"):
    s(a, b, w=2.4, e=STRICH)
s("A", "G", w=2.4, e=STRICH, c=GRAU), s("A", "P", c=ROT, w=3.6)
for a, b in ("AB", "BC", "AE", "BF", "CG", "EF", "FG", "GH", "HE"):
    s(a, b)
wa, wb_ = (grad(math.atan2(q[n][1], q[n][0])) for n in "CP")
f.winkel(q["A"], wa, wb_, 3.2, "φ", nr=2.65)
for n, dx, dy in (("A", -12, 14), ("B", 12, 16), ("C", 15, 6), ("D", -13, -6), ("E", -13, 0), ("F", 13, 16), ("G", 14, -4), ("H", -4, -11)):
    f.p(*q[n], n, dx, dy)
f.p(*q["P"], "P_n", 18, 3, c=ROT).t(4, 0, "8 cm", 15, dy=21).mass(q["B"], q["C"], "6 cm", -0.75).t(0, 3.1, "5 cm", 15, dx=27)
b_quader = f.bild("m1-7d", "Schrägbild eines Quaders, 8 cm lang, 6 cm breit und 5 cm hoch. Auf der Kante CG liegt Pn. Der Winkel zwischen AC und APn heißt φ.")

f, q = raum(dict(A=(0, 0, 0), B=(8, 0, 0), C=(8, 6, 0), D=(0, 6, 0), M=(4, 3, 0), S=(4, 3, 12)), 23, 28)
for a, b in ("AD", "DC", "DS"):
    s(a, b, w=2.4, e=STRICH)
s("A", "C", w=2.2, e=STRICH, c=GRAU), s("B", "D", w=2.2, e=STRICH, c=GRAU), s("M", "S", w=2.4, e=STRICH, c=ROT)
for a, b in ("AB", "BC", "AS", "BS", "CS"):
    s(a, b)
for n, dx, dy in (("A", -12, 14), ("B", 12, 16), ("C", 15, 4), ("D", -14, -3), ("S", 0, -11), ("M", 15, 14)):
    f.p(*q[n], n, dx, dy)
f.t(4, 0, "8 cm", 14, dy=20).mass(q["B"], q["C"], "6 cm", -1.1, 14)
b_zahl = f.bild("m1-7e", "Schrägbild einer Pyramide ABCDS mit rechteckiger Grundfläche, 8 cm lang und 6 cm breit. S liegt über dem Schnittpunkt M der Diagonalen.")

g_ = 35
f, q = raum(dict(A=(0, 0, 0), B=(10, 0, 0), C=(10 * cos(g_) ** 2, 10 * cos(g_) * sin(g_), 0), D=(0, 0, 9), E=(10, 0, 9), F=(10 * cos(g_) ** 2, 10 * cos(g_) * sin(g_), 9)), 28, 30)
f.s(q["A"], q["B"], q["C"], zu=True, fill="#ffd21f55", w=0).s(q["D"], q["E"], q["F"], zu=True, fill="#cfe3f5", w=0)
for a, b in ("AC", "BC", "CF"):
    s(a, b, w=2.4, e=STRICH)
for a, b in ("AB", "AD", "BE", "DE", "EF", "DF"):
    s(a, b)
f.winkel(q["A"], 0, grad(math.atan2(q["C"][1], q["C"][0])), 2.6, "φ", nr=2.05)
for n, m, dx, dy in (("A", "A", -12, 14), ("B", "B", 12, 16), ("C", "C_n", 18, -6), ("D", "D", -13, 0), ("E", "E", 13, 6), ("F", "F_n", 4, -11)):
    f.p(*q[n], m, dx, dy)
f.t(5, 0, "10 cm", 15, dy=21).t(0, 4.5, "12 cm", 15, dx=31)
b_prisma = f.bild("m1-7f", "Schrägbild eines Prismas mit dreieckiger Grundfläche ABCn. AB ist 10 cm lang, die Höhe ist 12 cm. Der Winkel bei A heißt φ, bei Cn ist ein rechter Winkel.")

g_ = 50
hk6 = 3 / tan(g_)
f = Figur(-0.6, 5 + hk6 + 0.7, -3.4, 3.5, u=42, rand=20)
f.s((0, 0), (0, -3), (5, -3), (5 + hk6, 0), w=2.2, e=STRICH, c=GRAU).s((0, 0), (5 + hk6, 0), (5, 3), (0, 3), zu=True, fill="#cfe3f5").s((5, 0), (5, 3), w=2.2, e=STRICH)
f.winkel((5 + hk6, 0), 180 - g_, 180, 1.2, "φ", nr=0.8).recht((0, 0), 0).recht((0, 3), 270)
achse(f, (-0.6, 0), (5 + hk6 + 0.7, 0)).p(0, 0, "A", -13, 18).p(5 + hk6, 0, "B_n", 2, 23).p(5, 3, "C", 10, -9).p(0, 3, "D", -10, -9).t(2.5, 3, "5 cm", 15, dy=-9).t(0, 1.5, "3 cm", 15, dx=28, dy=5)
b_trapez = f.bild("m1-7g", "Trapez ABnCD mit rechten Winkeln bei A und D, AD = 3 cm und CD = 5 cm. Es dreht sich um die Achse ABn. Der Winkel bei Bn heißt φ. Das Spiegelbild ist gestrichelt.")

C7 = (6 * cos(60), 6 * sin(60))
f = Figur(-0.6, 6.7, -5.5, 5.6, u=33, rand=18)
f.s((0, 0), (C7[0], -C7[1]), (6, 0), w=2.2, e=STRICH, c=GRAU).s((0, 0), (6, 0), C7, zu=True, fill="#ffd9e2").s(C7, (C7[0], 0), c=ORANGE, w=3)
f.winkel((0, 0), 0, 60, 1.2, "φ")
achse(f, (-0.6, 0), (6.7, 0)).p(0, 0, "A", -8, 21).p(6, 0, "B", 8, 21).p(*C7, "C_n", 0, -11).t(3, 2.2, "r", 17, ORANGE, dx=12).mass((0, 0), C7, "6 cm", 0.75).t(4.4, 0, "6 cm", 15, dy=21)
b_dreh = f.bild("m1-7h", "Gleichschenkliges Dreieck ABCn mit AB = AC = 6 cm und dem Winkel φ bei A. Es dreht sich um die Achse AB, das Spiegelbild ist gestrichelt.")

f = Figur(-7.6, 7.6, -1.2, 12.9, u=24, rand=14)
f.s((-6, 0), (6, 0), (0, 12), zu=True, fill="#fff6d8").s((-3.5, 0), (3.5, 0), (3.5, 5), (-3.5, 5), zu=True, fill="#cfe3f5", c=BLAU)
achse(f, (0, -0.6), (0, 12.9)).p(0, 12, "S", 15, 0).p(0, 0).t(1.75, 5, "x", 18, BLAU, dy=-8).t(3.5, 2.4, "h", 18, BLAU, dx=-13).s((0, 0), (6, 0), w=3.5).t(3, 0, "6 cm", 15, dy=20).t(0, 8.4, "12 cm", 15, dx=-24)
b_innen = f.bild("m1-7i", "Achsenschnitt eines Kegels mit 6 cm Radius und 12 cm Höhe. Darin steht ein Zylinder mit dem Radius x und der Höhe h, der oben den Mantel berührt.")
b_schar = pyr_schar("m1-7j", 8, 6, 9, 2, "Schrägbild der Pyramide ABCDS in Schwarz. In Blau eine veränderte Pyramide: Die Grundfläche ist nach links und rechts länger, die Spitze Sn liegt tiefer.", u=25)

# ---------- Rechnen ----------
V4 = 24 * MP(45) * sin(45) / 3
kv = 64 / 3 * pi
V8 = 18 * AQ(40) * sin(40) / 3
f1 = atan(50 / 160)
p5a = asin(2 / 3) / 2
gl(600 * sin(p5a) * cos(p5a), 200)
M5 = (10 + 10 * cos(30) + 10 * sin(30)) * 12
v6 = lambda g: 45 * pi + 9 * pi / tan(g)  # noqa: E731
f6 = atan(9 * pi / (160 - 45 * pi))
gl(v6(f6), 160)
o6 = 9 * pi + 30 * pi + 9 * pi / sin(40)
gl(9 * pi / sin(40), pi * 3 * W(9 + (3 / tan(40)) ** 2))
f7 = asin(W(100 / (72 * pi)))
vs = lambda x: (8 + 2 * x) * 6 / 2 * (9 - x) / 3  # noqa: E731
for x in (0, 1, 2.5, 4, 6):
    gl(vs(x), -2 * x * x + 10 * x + 72)
x60 = (9 - 4 * W(3)) / (1 + W(3))
gl(atan((9 - x60) / (4 + x60)), 60)

kachel(
    "mathe-1/7-koerper-mit-winkel",
    titel="Körper mit Winkel φ",
    bild="bilder/pruefung/k-m1-7.svg",
    info="Pyramiden, Rotationskörper, Volumen in Abhängigkeit von φ",
    material=TR,
    start="Auch in Körpern wandern Punkte und Winkel. Der Trick ist immer derselbe: Such das ebene Dreieck, in dem der Winkel liegt.",
    wissen=dict(
        text=[
            "<b>Such das Dreieck:</b> Zeichne die Ebene, in der φ liegt, noch einmal in wahrer Größe daneben. Dort gelten Sinussatz und Kosinussatz.",
            "<b>Pyramide und Kegel:</b> V = ⅓ · G · h. <b>Prisma und Zylinder:</b> V = G · h",
            "<b>Mantelflächen:</b> Kegel M = π · r · s mit der Mantellinie s, Zylinder M = 2 · π · r · h",
            f"<b>Höhe eines wandernden Punkts:</b> Liegt P{N} unter dem Winkel φ über der Grundfläche, ist seine Höhe h = Strecke · sin φ.",
            "<b>Zwei Lösungen:</b> Zu sin φ gehören zwei Winkel, zu cos φ und tan φ nur einer. Prüfe, welcher davon möglich ist.",
        ],
    ),
    reihen=[
        A("Quer durch den Quader", 10, f"<b>Angabe:</b> Ein Quader ist 8 cm lang, 6 cm breit und 5 cm hoch. P{N} wandert auf der Kante [CG]. Der Winkel P{N}AC heißt φ.", [
            ["Wie lang ist die Diagonale [AC] der Grundfläche?", "§10|cm", "√(8² + 6²) = √100 = 10", ["Satz des Pythagoras im Rechteck ABCD"]],
            ["Wie lang ist die Raumdiagonale [AG]?", ca(W(125), "cm"), f"√(10² + 5²) = √125 = {g2(W(125))}", ["Das Dreieck ACG hat bei C einen rechten Winkel."]],
            ["Bis zu welchem Winkel kann φ wachsen?", ca(atan(0.5), "°"), f"Bei G ist Schluss: tan φ = 5 : 10, also φ = {g2(atan(0.5))}°", [f"Der letzte Punkt P{N} ist G. Welcher Winkel gehört dazu?"]],
            [f"Wie lang ist [CP{N}] in Abhängigkeit von φ?", ["*10 · tan φ cm", "10 · sin φ cm", "10 : tan φ cm", "5 · tan φ cm"], f"Im Dreieck ACP{N}: tan φ = {U(f'CP{N}')} : 10", ["Gegenkathete durch Ankathete"]],
            [f"Das Volumen der Pyramide ABCDP{N} ist ☐ · tan φ cm³. Welche Zahl gehört in das Kästchen?", "§160", "V = ⅓ · 48 · 10 · tan φ = 160 · tan φ", [f"Grundfläche 8 · 6 = 48 cm², Höhe {U(f'CP{N}')} = 10 · tan φ"]],
            ["Für welchen Winkel φ ist das Volumen 50 cm³?", ca(f1, "°"), f"tan φ = 50 : 160 = 0,3125, also φ = {g2(f1)}°", ["160 · tan φ = 50. Löse nach tan φ auf."]],
        ], b_quader),
        A("Kegel durch Drehung", 10, f"<b>Angabe:</b> Gleichschenklige Dreiecke ABC{N} haben die Basis {U('AB')} = 8 cm und den Basiswinkel α. Sie drehen sich um die Achse MC{N}.", [
            ["Wie hoch ist der Kegel in Abhängigkeit von α?", ["*4 · tan α cm", "8 · tan α cm", "4 · sin α cm", "4 : tan α cm"], f"Im Dreieck AMC{N}: tan α = h : 4 cm", ["Das rechtwinklige Dreieck hat die Kathete 4 cm."]],
            ["Welches Volumen hat der Kegel in Abhängigkeit von α?", ["201,06 · tan α cm³", "*67,02 · tan α cm³", "67,02 : tan α cm³", "21,33 · tan α cm³"], f"⅓ · 4² · π · 4 · tan α = {g2(kv)} · tan α", ["V = ⅓ · r² · π · h"]],
            ["Welches Volumen hat der Kegel für α = 50°?", ca(kv * tan(50), "cm³"), f"{g2(kv)} · tan 50° = {g2(kv * tan(50))} cm³", ["Setz α = 50° ein."]],
            ["Für welchen Winkel α ist das Volumen 100 cm³?", ca(atan(100 / kv), "°"), f"tan α = 100 : {g2(kv)}, also α = {g2(atan(100 / kv))}°", ["Löse nach tan α auf."]],
            ["Wie lang ist eine Mantellinie in Abhängigkeit von α?", ["*4 : cos α cm", "4 · cos α cm", "4 : sin α cm", "4 · tan α cm"], "cos α = 4 cm : s, also s = 4 : cos α", ["s ist die Hypotenuse."]],
            ["Für welchen Winkel α ist die Mantelfläche doppelt so groß wie die Grundfläche?", "§60|°", "π · 4 · 4 : cos α = 2 · π · 4², also 1 : cos α = 2 und cos α = 0,5. Damit α = 60°", ["M = π · r · s und G = π · r²", "Es bleibt 1 : cos α = 2 übrig."]],
        ], b_kegel),
        A("Pyramide auf dem Rechteck", 10, f"<b>Angabe:</b> Die Pyramide ABCDS hat eine rechteckige Grundfläche mit {U('AB')} = 8 cm und {U('BC')} = 6 cm. Die Spitze S liegt 12 cm senkrecht über dem Schnittpunkt M der Diagonalen.", [
            ["Wie lang ist [AM]?", "§5|cm", "Diagonale: √(8² + 6²) = 10. Die Hälfte davon ist 5.", ["M halbiert die Diagonale [AC]."]],
            ["Wie lang ist die Kante [AS]?", "§13|cm", "√(5² + 12²) = √169 = 13", ["Das Dreieck AMS hat bei M einen rechten Winkel."]],
            ["Welchen Winkel schließt [AS] mit der Grundfläche ein?", ca(atan(12 / 5), "°"), f"tan = 12 : 5, also {g2(atan(12 / 5))}°", ["Der Winkel liegt bei A im Dreieck AMS."]],
            ["Wie groß ist das Volumen?", "§192|cm³", "⅓ · 8 · 6 · 12 = 192", ["V = ⅓ · G · h"]],
            ["Wie groß ist der Winkel ASC?", ca(2 * atan(5 / 12), "°"), f"Halber Winkel: tan = 5 : 12, also {g2(atan(5 / 12))}°. Verdoppelt: {g2(2 * atan(5 / 12))}°", ["Das Dreieck ACS ist gleichschenklig. [MS] halbiert den Winkel."]],
            ["Welchen Winkel schließt die Seitenfläche BCS mit der Grundfläche ein?", ca(atan(3), "°"), f"Von M bis zur Mitte von [BC] sind es 4 cm: tan = 12 : 4 = 3, also {g2(atan(3))}°", ["Geh von M senkrecht auf [BC] zu. Wie weit ist das?"]],
        ], b_zahl),
        A("Ein Punkt auf der Kante", 15, f"<b>Angabe:</b> Pyramide ABCDS mit einer Raute als Grundfläche: {U('AC')} = 12 cm, {U('BD')} = 8 cm, {U('MS')} = 8 cm. P{N} wandert auf [CS]. Der Winkel CMP{N} heißt φ.", [
            ["Wie lang ist die Kante [CS]?", "§10|cm", "√(6² + 8²) = 10 cm", ["Das Dreieck MCS hat bei M einen rechten Winkel."]],
            ["Wie groß ist der Winkel SCM?", ca(e4, "°"), f"tan ∢SCM = 8 : 6, also {g2(e4)}°", ["Gegenkathete 8 cm, Ankathete 6 cm"]],
            ["Welches Volumen hat die Pyramide?", "§128|cm³", "⅓ · ½ · 12 · 8 · 8 = 128 cm³", ["Grundfläche der Raute: ½ · e · f"]],
            [f"Wie lang ist [MP{N}] in Abhängigkeit von φ?", ["*4,80 : sin (126,87° − φ)", "4,80 · sin (126,87° − φ)", "6 : sin (126,87° − φ)", "4,80 : sin (53,13° − φ)"], f"Im Dreieck MCP{N}: 6 · sin {g2(e4)}° : sin (180° − {g2(e4)}° − φ) = 4,80 : sin (126,87° − φ)", [f"Sinussatz im Dreieck MCP{N}. Du kennst {U('MC')} = 6 cm."]],
            [f"Wie lang ist [MP{N}] für φ = 45°?", ca(MP(45), "cm"), f"4,80 : sin 81,87° = {g2(MP(45))} cm", ["Setz φ = 45° ein: 126,87° − 45°"]],
            [f"Für welchen Winkel φ ist [MP{N}] am kürzesten?", ca(90 - e4, "°"), f"126,87° − φ = 90°, also φ = {g2(90 - e4)}°. Die Strecke ist dann 4,80 cm lang.", ["Dann steht die Strecke senkrecht auf [CS]."]],
            [f"Wie groß ist die Fläche des Dreiecks BDP{N} für φ = 45°?", ca(4 * MP(45), "cm²"), f"[MP{N}] steht senkrecht auf [BD]: ½ · 8 · {g2(MP(45))} ≈ {g2(4 * MP(45))} cm²", [f"[BD] ist die Grundseite, [MP{N}] die Höhe."]],
            [f"Welches Volumen hat die Pyramide BCDP{N} für φ = 45°?", ca(V4, "cm³"), f"Grundfläche BCD: ½ · 8 · 6 = 24 cm². Höhe: {g2(MP(45))} · sin 45° = {g2(MP(45) * sin(45))} cm. V = ⅓ · 24 · {g2(MP(45) * sin(45))} ≈ {g2(V4)} cm³", ["Die Grundfläche ist die halbe Raute BCD.", f"Die Höhe von P{N} über der Grundfläche ist {U(f'MP{N}')} · sin φ."]],
        ], b_kante),
        A("Prismen mit Winkel φ", 12, f"<b>Angabe:</b> Die Grundflächen der Prismen sind Dreiecke ABC{N} mit einem rechten Winkel bei C{N} und {U('AB')} = 10 cm. Der Winkel bei A heißt φ. Alle Prismen sind 12 cm hoch.", [
            ["Wie groß ist die Grundfläche für φ = 30°?", ca(50 * sin(30) * cos(30), "cm²"), f"½ · 10 · cos 30° · 10 · sin 30° = {g2(50 * sin(30) * cos(30))} cm²", ["Die Katheten sind 10 · cos φ und 10 · sin φ lang."]],
            ["Welches Volumen haben die Prismen in Abhängigkeit von φ?", ["*600 · sin φ · cos φ cm³", "1200 · sin φ · cos φ cm³", "200 · sin φ · cos φ cm³", "600 · sin φ cm³"], "½ · 10 · cos φ · 10 · sin φ · 12 = 600 · sin φ · cos φ", ["V = Grundfläche · Höhe"]],
            ["Es gilt 2 · sin φ · cos φ = sin 2φ. Also ist V = ☐ · sin 2φ. Welche Zahl gehört in das Kästchen?", "§300", "600 · sin φ · cos φ = 300 · 2 · sin φ · cos φ = 300 · sin 2φ", ["Teile die 600 auf: 300 · 2"]],
            ["Für welchen Winkel φ ist das Volumen am größten?", "§45|°", "sin 2φ ist höchstens 1, und zwar für 2φ = 90°. Also φ = 45°", ["Wie groß kann ein Sinus höchstens werden?"]],
            ["Für welche zwei Winkel φ ist das Volumen 200 cm³?", ca2(p5a, 90 - p5a, e="°"), f"sin 2φ = 200 : 300, also 2φ = {g2(2 * p5a)}° oder 2φ = {g2(180 - 2 * p5a)}°. Damit φ = {g2(p5a)}° oder φ = {g2(90 - p5a)}°", ["Löse nach sin 2φ auf. Dazu gehören zwei Winkel.", "Vergiss am Ende nicht zu halbieren."]],
            ["Wie groß ist die Mantelfläche für φ = 30°?", ca(M5, "cm²"), f"(10 + 10 · cos 30° + 10 · sin 30°) · 12 = {g2(M5 / 12)} · 12 = {g2(M5)} cm²", ["Umfang der Grundfläche mal Höhe"]],
        ], b_prisma),
        A("Ein Trapez dreht sich", 13, f"<b>Angabe:</b> Die Trapeze AB{N}CD haben rechte Winkel bei A und D, {U('AD')} = 3 cm und {U('CD')} = 5 cm. Der Winkel CB{N}A heißt φ. Sie drehen sich um die Achse AB{N}.", [
            ["Welcher Körper entsteht?", ["*ein Zylinder mit aufgesetztem Kegel", "ein Kegelstumpf", "zwei Kegel", "ein Zylinder mit kegelförmiger Bohrung"], "Das Rechteck wird zum Zylinder, das Dreieck daneben zum Kegel.", ["Zerlege das Trapez in ein Rechteck und ein Dreieck."]],
            ["Wie hoch ist der Kegel in Abhängigkeit von φ?", ["*3 : tan φ cm", "3 · tan φ cm", "3 : sin φ cm", "5 : tan φ cm"], "tan φ = 3 : h, also h = 3 : tan φ", ["Der Radius liegt gegenüber von φ, die Höhe liegt an."]],
            ["Welches Volumen hat der Körper in Abhängigkeit von φ?", ["*45π + 9π : tan φ cm³", "45π + 27π : tan φ cm³", "45π + 9π · tan φ cm³", "15π + 9π : tan φ cm³"], "Zylinder: 3² · π · 5 = 45π. Kegel: ⅓ · 3² · π · 3 : tan φ = 9π : tan φ", ["Zylinder plus Kegel, beide mit r = 3 cm"]],
            ["Wie groß ist das Volumen für φ = 40°?", ca(v6(40), "cm³"), f"45π + 9π : tan 40° = {g2(45 * pi)} + {g2(9 * pi / tan(40))} = {g2(v6(40))} cm³", ["Setz φ = 40° ein."]],
            ["Für welchen Winkel φ ist das Volumen 160 cm³?", ca(f6, "°"), f"9π : tan φ = 160 − 45π = {g2(160 - 45 * pi)}, also tan φ = {g2(9 * pi)} : {g2(160 - 45 * pi)} und φ = {g2(f6)}°. Rechne mit den genauen Werten.", ["Zieh zuerst 45π ab.", "tan φ = 9π : (160 − 45π)"]],
            ["Wie groß ist die Oberfläche für φ = 40°?", ca(o6, "cm²"), f"Boden 9π, Zylindermantel 2 · 3 · π · 5 = 30π, Kegelmantel 3 · π · 3 : sin 40° = {g2(9 * pi / sin(40))}. Zusammen {g2(o6)} cm²", ["Boden, Zylindermantel und Kegelmantel", "Die Mantellinie ist 3 : sin φ lang."]],
        ], b_trapez),
        A("Gedreht um einen Schenkel", 13, f"<b>Angabe:</b> In den gleichschenkligen Dreiecken ABC{N} sind [AB] und [AC{N}] 6 cm lang. Der Winkel bei A heißt φ. Die Dreiecke drehen sich um AB.", [
            [f"Wie weit ist C{N} von der Achse entfernt? Gib den Radius r in Abhängigkeit von φ an.", ["*6 · sin φ cm", "6 · cos φ cm", "6 · tan φ cm", "3 · sin φ cm"], f"sin φ = r : 6, also r = 6 · sin φ", [f"Fäll von C{N} das Lot auf AB. [AC{N}] ist die Hypotenuse."]],
            ["Welches Volumen haben die Drehkörper in Abhängigkeit von φ?", ["*72π · sin² φ cm³", "72π · sin φ cm³", "216π · sin² φ cm³", "12π · sin² φ cm³"], "Zwei Kegel mit zusammen 6 cm Höhe: ⅓ · (6 · sin φ)² · π · 6 = 72π · sin² φ", ["Die Höhen der beiden Kegel ergeben zusammen [AB].", "V = ⅓ · r² · π · 6"]],
            ["Wie groß ist das Volumen für φ = 60°?", ca(54 * pi, "cm³"), f"sin² 60° = 0,75. V = 72π · 0,75 = 54π = {g2(54 * pi)} cm³", ["sin² φ heißt: zuerst den Sinus, dann quadrieren."]],
            ["Für welchen Winkel φ ist das Volumen am größten?", "§90|°", f"sin² φ ist höchstens 1, und zwar für φ = 90°. Das Volumen ist dann 72π = {g2(72 * pi)} cm³.", ["Wie groß kann ein Sinus höchstens werden?"]],
            ["Für welche zwei Winkel φ ist das Volumen 100 cm³?", ca2(f7, 180 - f7, e="°"), f"sin² φ = 100 : (72π) = {g4(100 / (72 * pi))}, also sin φ = {g4(sin(f7))}. Damit φ = {g2(f7)}° oder φ = {g2(180 - f7)}°", ["Löse nach sin² φ auf und zieh die Wurzel.", "Zu diesem Sinus gehören zwei Winkel."]],
            ["Wie groß ist die Oberfläche für φ = 60°?", ca(12 * pi * 6 * sin(60), "cm²"), f"Das Dreieck ist gleichseitig, r = 6 · sin 60° = {g2(6 * sin(60))}. Zwei Kegelmäntel: 2 · {g2(6 * sin(60))} · π · 6 ≈ {g2(12 * pi * 6 * sin(60))} cm²", ["Für φ = 60° sind alle drei Seiten 6 cm lang.", "Kegelmantel: r · π · s"]],
        ], b_dreh),
        A("Die Spitze über einer Ecke", 13, f"<b>Angabe:</b> Pyramide ABCS: {U('AB')} = {U('AC')} = 6 cm, bei A ein rechter Winkel, S liegt 8 cm senkrecht über A. M ist die Mitte von [BC]. P{N} wandert auf [MS]. Der Winkel MAP{N} heißt φ.", [
            ["Wie lang ist [AM]?", ca(am, "cm"), f"{U('BC')} = √72 cm, [AM] ist halb so lang: {g2(am)} cm", ["Das Dreieck ABC ist rechtwinklig und gleichschenklig.", "Im rechtwinkligen Dreieck ist die Mitte der Hypotenuse von allen Ecken gleich weit entfernt."]],
            ["Wie groß ist der Winkel SMA?", ca(e8, "°"), f"tan ∢SMA = 8 : {g2(am)}, also {g2(e8)}°", ["Das Dreieck AMS hat bei A einen rechten Winkel."]],
            [f"Wie lang ist [AP{N}] in Abhängigkeit von φ?", [ko(f"*{k8:.2f} : sin ({180 - e8:.2f}° − φ)"), ko(f"{k8:.2f} · sin ({180 - e8:.2f}° − φ)"), ko(f"4,24 : sin ({180 - e8:.2f}° − φ)"), ko(f"{k8:.2f} : sin ({e8:.2f}° − φ)")], f"Im Dreieck AMP{N}: {g2(am)} · sin {g2(e8)}° : sin ({g2(180 - e8)}° − φ)", [f"Sinussatz im Dreieck AMP{N}"]],
            [f"Wie lang ist [AP{N}] für φ = 40°?", ca(AQ(40), "cm"), f"{g2(k8)} : sin {g2(140 - e8)}° = {g2(AQ(40))} cm", ["Setz φ = 40° ein."]],
            [f"Welches Volumen hat die Pyramide ABCP{N} für φ = 40°?", ca(V8, "cm³"), f"Höhe: {g2(AQ(40))} · sin 40° = {g2(AQ(40) * sin(40))} cm. V = ⅓ · 18 · {g2(AQ(40) * sin(40))} ≈ {g2(V8)} cm³", ["Grundfläche: ½ · 6 · 6 = 18 cm²", f"Höhe: {U(f'AP{N}')} · sin φ"]],
            [f"Für welchen Winkel φ ist [AP{N}] am kürzesten?", ca(90 - e8, "°"), f"{g2(180 - e8)}° − φ = 90°, also φ = {g2(90 - e8)}°", ["Dann steht die Strecke senkrecht auf [MS]."]],
        ], b_schief),
        A("Ein Zylinder im Kegel", 13, "<b>Angabe:</b> Ein Kegel hat den Radius 6 cm und die Höhe 12 cm. In ihm stehen Zylinder mit dem Radius x cm, die oben den Kegelmantel berühren.", [
            ["Wie hoch ist der Zylinder in Abhängigkeit von x?", "§term:12-2x", "Strahlensatz: (12 − h) : 12 = x : 6, also 12 − h = 2x und h = 12 − 2x", ["Über dem Zylinder sitzt ein kleiner Kegel mit dem Radius x. Er hat dieselbe Form wie der große."]],
            ["Wie groß ist die Mantelfläche des Zylinders? Welche Zahl gehört in das Kästchen: M(x) = 4π · (☐ · x − x²)", "§6", "M = 2 · π · x · (12 − 2x) = 4π · (6x − x²)", ["M = 2 · π · r · h"]],
            ["Für welches x ist die Mantelfläche am größten?", "§3", "6x − x² = −(x − 3)² + 9, also x = 3", ["Bring 6x − x² in die Scheitelform."]],
            ["Wie groß ist die größte Mantelfläche?", ca(36 * pi, "cm²"), f"4π · 9 = 36π = {g2(36 * pi)} cm²", ["Setz x = 3 in M(x) = 4π · (6x − x²) ein."]],
            ["Welcher dieser Zylinder hat das größte Volumen?", ["x = 3", "*x = 4", "x = 5"], "V = x² · π · (12 − 2x): Für x = 3 sind es 54π, für x = 4 sind es 64π, für x = 5 nur 50π cm³.", ["Rechne das Volumen für alle drei Radien aus. π kannst du stehen lassen."]],
            ["Wie viel Prozent des Kegels füllt der Zylinder mit x = 4?", ca(6400 / 144, "%"), f"Kegel: ⅓ · 6² · π · 12 = 144π. 64 : 144 = {g4(64 / 144)} = {g2(6400 / 144)} %", ["Der Zylinder hat 64π cm³. Wie viel hat der ganze Kegel?"]],
        ], b_innen),
        A("Die größte Pyramide der Schar", 15, f"<b>Angabe:</b> Die Grundfläche der Pyramide ABCDS ist eine Raute: {U('AC')} = 8 cm, {U('BD')} = 6 cm, {U('MS')} = 9 cm. Jetzt wird [AC] auf beiden Seiten um x cm länger und die Höhe um x cm kürzer.", [
            ["Welches Volumen hat die Pyramide für x = 1?", "§80|cm³", "G = ½ · 10 · 6 = 30, h = 8. V = ⅓ · 30 · 8 = 80", ["Die Diagonale wächst auf beiden Seiten. Wie lang ist sie dann?"]],
            ["Stell das Volumen in Abhängigkeit von x auf und fasse zusammen.", "§term:-2x²+10x+72", "V(x) = ⅓ · ½ · (8 + 2x) · 6 · (9 − x) = (8 + 2x)(9 − x) = −2x² + 10x + 72", ["V = ⅓ · ½ · (8 + 2x) · 6 · (9 − x)", "⅓ · ½ · 6 = 1. Jetzt nur noch die Klammern ausmultiplizieren."]],
            ["Wie groß kann das Volumen höchstens werden?", "§84,5|cm³", "Scheitel bei x = 10 : 4 = 2,5. V = −12,5 + 25 + 72 = 84,5", ["Wo liegt der Scheitel? Setz den x-Wert dann ein."]],
            ["Für welche zwei Werte von x ist das Volumen 80 cm³?", "§1;4", "−2x² + 10x − 8 = 0, also x² − 5x + 4 = 0 und x = 1 oder x = 4", ["Setz den Term gleich 80 und teile durch −2."]],
            [f"Wie groß ist der Winkel S{N}A{N}M für x = 1?", ca(atan(1.6), "°"), f"{U(f'A{N}M')} = 5 cm, {U(f'MS{N}')} = 8 cm: tan = 8 : 5, also {g2(atan(1.6))}°", [f"Im rechtwinkligen Dreieck A{N}MS{N} kennst du beide Katheten."]],
            ["Für welches x ist dieser Winkel genau 60° groß?", ca(x60), f"(9 − x) : (4 + x) = √3, also 9 − x = 4√3 + √3 · x und x = (9 − 4√3) : (1 + √3) = {g2(x60)}", ["tan 60° = √3 = (9 − x) : (4 + x)", "Multipliziere mit (4 + x) und bring alle x auf eine Seite."]],
        ], b_schar),
    ],
)

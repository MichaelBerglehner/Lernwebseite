# Jahrgangsstufentest Mathematik 8 II/III, Kachel 4: Winkel
from jst import *

HELL = "#eef6f9"


# ---------- Bilder ----------
def drei(name, alpha, beta, namen, neu, alt, c=6, u=46, r=1.15):
    "Dreieck mit drei beschrifteten Winkeln. neu: Nummer des gesuchten Winkels"
    A_, B_, C = dreieck(alpha, beta, c)
    x0, x1 = min(0, C[0]), max(c, C[0])
    f = Winkelbild(x0 - 0.15, x1 + 0.15, -0.1, C[1] + 0.1, u=u)
    f.s(A_, B_, C, zu=True, fill=HELL, w=0.01)
    masse = (alpha, beta, 180 - alpha - beta)
    for i, (S_, P_, Q_) in enumerate(((A_, B_, C), (B_, C, A_), (C, A_, B_))):
        f.w(S_, P_, Q_, namen[i], neu=i == neu, mass=masse[i], r=r)
    f.s(A_, B_, C, zu=True)
    return f.bild(name, alt)


d1 = drei("j8-4a", 50, 70, ["50°", "70°", "γ"], 2, "Dreieck mit den Winkeln 50°, 70° und γ")
A_, B_, C = dreieck(55, 55, 5.4)
f = Winkelbild(-0.15, 5.55, -0.1, C[1] + 0.1, u=48)
f.s(A_, B_, C, zu=True, fill=HELL, w=0.01).w(A_, B_, C, "α", neu=True, mass=55).w(B_, C, A_, r=1.1, mass=55).w(C, A_, B_, "70°").s(A_, B_, C, zu=True)
for p, q in ((A_, C), (B_, C)):
    m, g = ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2), richtung(p, q) + 90
    f.s(strahl_ab(m, g, 0.17), strahl_ab(m, g, -0.17), w=3)
d2 = f.bild("j8-4b", "Gleichschenkliges Dreieck: Der Winkel an der Spitze hat 70°, gesucht ist der Basiswinkel α")
d3 = drei("j8-4c", 90, 20, ["", "20°", "γ"], 2, "Rechtwinkliges Dreieck mit einem Winkel von 20° und dem gesuchten Winkel γ", r=1.5, c=7, u=42)
A_, B_ = (0, 0), (6, 0)
D = strahl_ab(A_, 75, 4.2)
C = schnitt(D, 350, B_, 110)
f = Winkelbild(-0.15, 6.15, -0.1, D[1] + 0.1, u=46)
f.s(A_, B_, C, D, zu=True, fill=HELL, w=0.01).w(A_, B_, D, "75°").w(B_, C, A_, "70°").w(D, A_, C, "95°").w(C, D, B_, "γ", neu=True, mass=120).s(A_, B_, C, D, zu=True)
v1 = f.bild("j8-4d", "Viereck mit den Winkeln 75°, 70°, 95° und γ")


def kreuz(name, grad_, namen, alt):
    "Zwei Geraden schneiden sich. namen: Winkel rechts, oben, links, unten; None lässt ihn weg"
    f = Winkelbild(-3.6, 3.6, -2.4, 2.4, u=52, rand=16)
    O = (0, 0)  # noqa: E741
    ri = (0, grad_, 180, 180 + grad_, 360)
    for i, n in enumerate(namen):
        if n:
            f.w(O, ri[i], ri[i + 1], n, neu=not n[0].isdigit(), r=1.25, mass=(ri[i + 1] - ri[i]))
    f.s((-3.6, 0), (3.6, 0)).s(strahl_ab(O, grad_, 2.9), strahl_ab(O, grad_ + 180, 2.9))
    return f.bild(name, alt)


k1 = kreuz("j8-4e", 65, [None, "115°", "β", None], "Zwei Geraden schneiden sich. Ein Winkel hat 115°, der Winkel β liegt direkt daneben.")
k2 = kreuz("j8-4f", 65, [None, "115°", None, "γ"], "Zwei Geraden schneiden sich. Ein Winkel hat 115°, der Winkel γ liegt ihm gegenüber.")


def parallel(name, grad_, unten, oben, alt, grad2=None, namen=("g", "h")):
    """Zwei Geraden g (oben) und h (unten) und eine dritte, die beide schneidet. unten und oben: {Feld: Name}, Feld 0 rechts
    oben, 1 links oben, 2 links unten, 3 rechts unten am Schnittpunkt. grad2: dritte Gerade zu g, wenn g schräg liegt."""
    f = Winkelbild(-0.2, 7.2, -0.9, 4.5, u=46, rand=18)
    schief = 0 if grad2 is None else grad_ - grad2  # so viel ist g gedreht
    P1 = (2.55, 0.55)
    P2 = schnitt(P1, grad_, (3.5, 3.1), schief)
    for P_, felder, dreh in ((P1, unten, 0), (P2, oben, schief)):
        ri = (dreh, grad_, dreh + 180, grad_ + 180, dreh + 360)
        for i, n in felder.items():
            f.w(P_, ri[i], ri[i + 1], n, neu=not n[0].isdigit(), r=1.05, nr=0.68 if n in "ABCD" else None, size=23)
    f.g((0.1, 0.55), (6.4, 0.55), namen[1], vor=0.3, dx=16, dy=8)
    l, r_ = strahl_ab(P2, schief + 180, (P2[0] - 0.1) / cos(schief)), strahl_ab(P2, schief, (6.4 - P2[0]) / cos(schief))
    f.g(l, r_, namen[0], vor=0.3, dx=16, dy=8)
    f.s(strahl_ab(P1, grad_ + 180, 1.45 / sin(grad_)), strahl_ab(P2, grad_, 1.45 / sin(grad_)))
    return f.bild(name, alt)


p1 = parallel("j8-4g", 72, {0: "72°"}, {0: "α"}, "Parallele Geraden g und h mit einer dritten Geraden. Der Winkel rechts oben an h hat 72°, der Winkel α liegt rechts oben an g.")
p2 = parallel("j8-4h", 52, {1: "128°"}, {3: "β"}, "Parallele Geraden g und h mit einer dritten Geraden. Der Winkel links oben an h hat 128°, der Winkel β liegt rechts unten an g.")
p3 = parallel("j8-4i", 65, {0: "65°"}, {3: "δ"}, "Parallele Geraden g und h mit einer dritten Geraden. Der Winkel rechts oben an h hat 65°, der Winkel δ liegt rechts unten an g.")
p4 = parallel("j8-4j", 62, {1: "α"}, {0: "A", 1: "B", 2: "C", 3: "D"}, "Parallele Geraden g und h. Der Winkel α liegt links oben an h. An g heißen die Winkel A rechts oben, B links oben, C links unten und D rechts unten.")
n1 = parallel("j8-4k", 62, {0: "62°"}, {0: "58°"}, "Die Geraden g und h werden von einer dritten Geraden geschnitten. Der Winkel rechts oben an h hat 62°, der Winkel rechts oben an g hat 58°.", grad2=58)
n2 = parallel("j8-4l", 68, {0: "68°"}, {3: "112°"}, "Die Geraden g und h werden von einer dritten Geraden geschnitten. Der Winkel rechts oben an h hat 68°, der Winkel rechts unten an g hat 112°.")


def aussen(name, alpha, beta, a, c, aus, alt):
    "Dreieck, Grundseite nach rechts verlängert. a, c, aus: Namen der Winkel bei A, bei C und außen bei B"
    A_, B_, C = dreieck(alpha, beta, 5)
    f = Winkelbild(-0.15, 7.6, -0.25, C[1] + 0.1, u=45)
    f.s(A_, B_, C, zu=True, fill=HELL, w=0.01)
    for S_, P_, Q_, n, m in ((A_, B_, C, a, alpha), (C, A_, B_, c, 180 - alpha - beta), (B_, (9, 0), C, aus, 180 - beta)):
        if n:
            f.w(S_, P_, Q_, n, neu=not n[0].isdigit(), mass=m)
    f.s(A_, B_, C, zu=True).s(B_, (7.5, 0))
    return f.bild(name, alt)


a1 = aussen("j8-4m", 60, 55, "60°", "γ", "125°", "Dreieck mit verlängerter Grundseite: links innen 60°, außen rechts 125°, oben der gesuchte Winkel γ")
a2 = aussen("j8-4n", 55, 40, "α", "85°", "140°", "Dreieck mit verlängerter Grundseite: oben 85°, außen rechts 140°, links innen der gesuchte Winkel α")
a3 = aussen("j8-4o", 45, 55, "45°", "80°", "δ", "Dreieck mit verlängerter Grundseite: links innen 45°, oben 80°, außen rechts der gesuchte Winkel δ")


def zwischen(name, alpha, beta, namen, alt, c=4.6):
    "Dreieck zwischen zwei Parallelen: C auf g, A und B auf h. namen: bei A, B, C, links und rechts von C an g"
    A_, B_, C = dreieck(alpha, beta, c)
    f = Winkelbild(c - 6.3, 6.5, -0.45, C[1] + 0.45, u=42, rand=18)
    f.s(A_, B_, C, zu=True, fill=HELL, w=0.01)
    L, R_ = (c - 5.9, C[1]), (5.9, C[1])
    for S_, P_, Q_, n, m in ((A_, B_, C, namen[0], alpha), (B_, C, A_, namen[1], beta), (C, A_, B_, namen[2], 180 - alpha - beta), (C, L, A_, namen[3], alpha), (C, B_, R_, namen[4], beta)):
        if n:
            f.w(S_, P_, Q_, n, neu=not n[0].isdigit(), mass=m, size=23)
    f.s(A_, B_, C, zu=True).g((c - 5.9, 0), (5.9, 0), "h", vor=0.2, dx=15, dy=8).g(L, R_, "g", vor=0.2, dx=15, dy=8)
    return f.bild(name, alt)


z1 = zwischen("j8-4p", 35, 65, [None, "65°", "80°", "ε", None], "Dreieck zwischen den Parallelen g und h. Auf h liegt der Winkel 65°, an der Spitze auf g 80°. Links daneben an g liegt ε.", c=5.5)
z2 = zwischen("j8-4q", 50, 60, ["α", "β", None, "50°", "60°"], "Dreieck zwischen den Parallelen g und h. An der Spitze auf g liegen links 50° und rechts 60°. Gesucht sind die Winkel α und β an h.")

# Teildreieck: D auf [AB]
A_, B_, C = dreieck(40, 60, 6.4)
D = schnitt(C, 75, A_, 0)
f = Winkelbild(-0.15, 6.55, -0.1, C[1] + 0.1, u=47)
f.s(A_, B_, C, zu=True, fill=HELL, w=0.01)
f.w(A_, B_, C, "40°").w(B_, C, A_, "60°").w(D, B_, C, "75°").w(D, C, A_, "δ", neu=True, mass=105, r=0.9).w(C, A_, D, "ε", neu=True, mass=35, r=1.4).w(C, D, B_, "φ", neu=True, mass=45)
f.s(A_, B_, C, zu=True).s(C, D)
m1 = f.bild("j8-4r", "Dreieck mit den Winkeln 40° links und 60° rechts. Eine Strecke teilt es von der Spitze aus. An der Grundseite liegen 75° und daneben δ, an der Spitze links ε und rechts φ.")

# Knick zwischen zwei Parallelen
K = (1.2, 1.55)
T1, T2 = schnitt(K, 35, (0, 3.5), 0), schnitt(K, 320, (0, 0), 0)
f = Winkelbild(-0.2, 6.9, -0.4, 3.9, u=47, rand=18)
f.w(T1, 180, K, "35°", size=23).w(T2, 180, K, "40°", size=23).w(K, T1, T2, "φ", neu=True, mass=75, r=1.1)
f.s(T1, K, T2).g((0.1, 3.5), (6.2, 3.5), "g", vor=0.2, dx=15, dy=8).g((0.1, 0), (6.2, 0), "h", vor=0.2, dx=15, dy=8)
m2 = f.bild("j8-4s", "Zwischen den Parallelen g und h liegt ein geknickter Streckenzug. An g hat der Winkel 35°, an h 40°, am Knick liegt φ.")


def eck4(name, E, winkel, alt, diag=None, parallel_=False, u=46):
    "Viereck aus vier Ecken. winkel: {Nummer der Ecke: Name}"
    xs, ys = [p[0] for p in E], [p[1] for p in E]
    f = Winkelbild(min(xs) - 0.15, max(xs) + 0.15, min(ys) - 0.1, max(ys) + 0.1, u=u)
    f.s(*E, zu=True, fill=HELL, w=0.01)
    for i, n in winkel.items():
        f.w(E[i], E[(i + 1) % 4], E[i - 1], n, neu=not n[0].isdigit())
    f.s(*E, zu=True)
    if diag:
        diag(f)
    return f.bild(name, alt)


A_, B_ = (0, 0), (5.4, 0)
D = strahl_ab(A_, 70, 3.3)
par = eck4("j8-4t", [A_, B_, (B_[0] + D[0], D[1]), D], {0: "70°", 1: "β", 3: "δ"}, "Parallelogramm mit dem Winkel 70° links unten, β rechts unten und δ links oben")
D = strahl_ab(A_, 65, 3.5)
C = schnitt((6.6, 0), 130, D, 0)
tra = eck4("j8-4u", [A_, (6.6, 0), C, D], {0: "65°", 1: "50°", 2: "γ", 3: "δ"}, "Trapez: unten links 65°, unten rechts 50°, oben rechts γ, oben links δ. Die obere und die untere Seite sind parallel.")
s_ = 3.3
R4 = [(0, 0), (s_ * cos(35), -s_ * sin(35)), (2 * s_ * cos(35), 0), (s_ * cos(35), s_ * sin(35))]
f = Winkelbild(-0.15, R4[2][0] + 0.15, R4[1][1] - 0.1, R4[3][1] + 0.1, u=52)
f.s(*R4, zu=True, fill=HELL, w=0.01).w(R4[0], R4[2], R4[3], "35°").w(R4[3], R4[0], R4[2], "β", neu=True, mass=110, r=0.95).s(*R4, zu=True).s(R4[0], R4[2], w=3)
for i in range(4):
    p, q = R4[i], R4[(i + 1) % 4]
    m, g = ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2), richtung(p, q) + 90
    f.s(strahl_ab(m, g, 0.15), strahl_ab(m, g, -0.15), w=3)
rau = f.bild("j8-4v", "Raute mit eingezeichneter Diagonale. Zwischen Diagonale und Seite liegen 35°, oben ist der Winkel β.")
h_ = 1.9
Dr = [(0, 0), (h_ / tan(50), -h_), (h_ / tan(50) + h_ / tan(30), 0), (h_ / tan(50), h_)]
dra = eck4("j8-4w", Dr, {0: "100°", 2: "60°", 3: "δ"}, "Drachenviereck: links 100°, rechts 60°, oben δ", u=62)


def formen():
    "F, Z und U für das Hilfefenster"
    o = ""
    for i, (b, t1_, t2_) in enumerate((("F", "Stufenwinkel", "gleich groß"), ("Z", "Wechselwinkel", "gleich groß"), ("U", "zusammen", "180°"))):
        f = Winkelbild(0, 3.1, 0, 3.3, u=44, rand=4)
        a, P1, P2 = 62, (0.95, 0.6), (0.95 + 1.75 / tan(62), 2.35)
        if b == "F":
            f.w(P1, 0, a, "α", neu=True, r=0.8, size=20).w(P2, 0, a, "α", neu=True, r=0.8, size=20)
            dick = [((0.95, 0.6), (2.6, 0.6)), (P2, (P2[0] + 1.3, 2.35)), (strahl_ab(P1, a + 180, 0.55), P2)]
        elif b == "Z":
            f.w(P1, 0, a, "α", neu=True, r=0.8, size=20).w(P2, 180, a + 180, "α", neu=True, r=0.8, size=20)
            dick = [((0.95, 0.6), (2.6, 0.6)), (P2, (P2[0] - 1.4, 2.35)), (P1, P2)]
        else:
            f.w(P1, 0, a, "α", neu=True, r=0.8, size=20).w(P2, a + 180, 360, "β", r=0.8, size=20)
            dick = [((0.95, 0.6), (2.7, 0.6)), (P2, (P2[0] + 1.05, 2.35)), (P1, P2)]
        f.s((0.1, 0.6), (3, 0.6), w=2.6).s((0.1, 2.35), (3, 2.35), w=2.6).s(strahl_ab(P1, a + 180, 0.62), strahl_ab(P2, a, 0.72), w=2.6)
        for p, q in dick:
            f.s(p, q, c=ROT, w=6.5)
        o += f'<g transform="translate({i * 148} 0)">{f.o}</g>' + text(i * 148 + 72, 184, t1_, 18.5) + text(i * 148 + 72, 209, t2_, 18.5)
    return speicher("j8-4z", 440, 222, o, "")


formen()
kachel(
    "4-winkel",
    titel="Winkel",
    bild="bilder/mathe/jst-winkel.svg",
    info="Dreiecke, Vierecke, Parallelen",
    material=OHNE,
    start="Miss hier nichts nach, rechne! Zeichnungen im Test sind oft nicht maßstabsgetreu, und Messen bringt keinen Punkt.",
    videos=[
        ["Parallele Geraden", "fTHZTnOJvRI", "2:12"],
        ["Winkel an parallelen Geraden", "rXfkDDOHoFQ", "5:37"],
        ["Innenwinkel im Dreieck", "3YwxV4rPDyg", "3:30"],
        ["Außenwinkel", "RIm6exw6ARA", "1:49"],
        ["Innenwinkel im Viereck", "IvFUfmGiVok", "1:27"],
    ],
    wissen=dict(
        bild="j8-4z.svg",
        alt="Drei Zeichnungen mit parallelen Geraden. F-Form: zwei Stufenwinkel, beide heißen α. Z-Form: zwei Wechselwinkel, beide heißen α. U-Form: α und β ergeben zusammen 180°.",
        text=[
            "<b>Dreieck:</b> Alle drei Innenwinkel ergeben zusammen 180°. <b>Viereck:</b> Alle vier ergeben 360°.",
            "<b>Gleichschenkliges Dreieck:</b> Die beiden Basiswinkel sind gleich groß.",
            "<b>Nebenwinkel</b> ergeben zusammen 180°. <b>Scheitelwinkel</b> liegen sich gegenüber und sind gleich groß.",
            "<b>An parallelen Geraden</b> sind Stufenwinkel gleich groß (F-Form) und Wechselwinkel gleich groß (Z-Form). Zwei Winkel in der U-Form ergeben zusammen 180°.",
            "<b>Umgekehrt:</b> Sind zwei Stufenwinkel verschieden groß, dann sind die Geraden nicht parallel.",
            "<b>Außenwinkel:</b> Er ist so groß wie die beiden Innenwinkel zusammen, die nicht neben ihm liegen.",
        ],
    ),
    reihen=[
        A("Winkelsummen", 6, "Dreieck: 180°, Viereck: 360°. Rechne die fehlenden Winkel aus.", [
            [d1 + "Wie groß ist γ?", "§60|°", "180° − 50° − 70° = 60°", ["Zähle die beiden bekannten Winkel zusammen.", "180 − 120"], 180 - 50 - 70],
            [d2 + "Das Dreieck ist gleichschenklig. Wie groß ist α?", "§55|°", "180° − 70° = 110° für beide Basiswinkel zusammen, also 110° : 2 = 55°", ["Die beiden unteren Winkel sind gleich groß."], (180 - 70) / 2],
            [d3 + "Wie groß ist γ?", "§70|°", "180° − 90° − 20° = 70°", ["Das Zeichen mit dem Punkt bedeutet 90°."], 180 - 90 - 20],
            [v1 + "Wie groß ist γ?", "§120|°", "360° − 75° − 70° − 95° = 360° − 240° = 120°", ["Im Viereck sind es zusammen 360°."], 360 - 75 - 70 - 95],
            ["In einem Dreieck ist α = 10°. Die Winkel β und γ sind gleich groß. Wie groß ist β?", "§85|°", "180° − 10° = 170° und 170° : 2 = 85°", ["β und γ sind zusammen 170° groß."], (180 - 10) / 2],
        ]),
        A("Winkel an Geraden", 6, "Nebenwinkel liegen nebeneinander, Scheitelwinkel liegen sich gegenüber.", [
            [k1 + "Wie groß ist β?", "§65|°", "Nebenwinkel: 180° − 115° = 65°", ["Beide Winkel zusammen bilden eine gerade Linie."], 180 - 115],
            [k1 + "Wie nennt man β und den Winkel mit 115°?", ["*Nebenwinkel", "Scheitelwinkel", "Stufenwinkel", "Wechselwinkel"], "Sie liegen direkt nebeneinander an einer Geraden.", ["Liegen sie nebeneinander oder gegenüber?"], True],
            [k2 + "Wie groß ist γ?", "§115|°", "Scheitelwinkel sind gleich groß: 115°", ["Die beiden Winkel liegen sich gegenüber."], 115],
            [k2 + "Wie nennt man γ und den Winkel mit 115°?", ["*Scheitelwinkel", "Nebenwinkel", "Stufenwinkel", "Wechselwinkel"], "Sie liegen sich am Schnittpunkt gegenüber.", ["Haben sie einen gemeinsamen Schenkel?"], True],
            ["Zwei Nebenwinkel sind gleich groß. Wie groß ist jeder?", "§90|°", "180° : 2 = 90°", ["Zusammen sind es 180°."], 180 / 2],
        ]),
        A("Winkel an Parallelen", 7, "Die Geraden g und h sind parallel. Such die Form eines F, eines Z oder eines U.", [
            [p1 + "Wie groß ist α?", "§72|°", "Stufenwinkel an Parallelen sind gleich groß: 72°", ["Fahre die Form eines F nach."], 72],
            [p2 + "Wie groß ist β?", "§128|°", "Wechselwinkel an Parallelen sind gleich groß: 128°", ["Fahre die Form eines Z nach."], 128],
            [p3 + "Wie groß ist δ?", "§115|°", "U-Form: Beide Winkel ergeben zusammen 180°. 180° − 65° = 115°", ["Ist δ größer oder kleiner als 90°?", "Über δ liegt der Stufenwinkel zu 65°."], 180 - 65],
            [p4 + "Welcher Winkel ist der Stufenwinkel zu α?", ["A", "*B", "C", "D"], "B liegt an g genau an derselben Stelle wie α an h: links oben.", ["α liegt links oben am Schnittpunkt."], True],
            [p4 + "Welcher Winkel ist der Wechselwinkel zu α?", ["A", "B", "C", "*D"], "D liegt auf der anderen Seite der dritten Geraden und wie α zwischen den Parallelen.", ["Der Scheitelwinkel von B ist der Wechselwinkel zu α."], True],
        ]),
        A("Außenwinkel", 7, "Ein Außenwinkel entsteht, wenn du eine Seite verlängerst.", [
            ["Ein Außenwinkel ist 110° groß. Wie groß ist der Innenwinkel daneben?", "§70|°", "Nebenwinkel: 180° − 110° = 70°", ["Außenwinkel und Innenwinkel bilden eine gerade Linie."], 180 - 110],
            [a3 + "Wie groß ist δ?", "§125|°", "Außenwinkel = Summe der beiden anderen Innenwinkel: 45° + 80° = 125°", ["Rechne zuerst den dritten Innenwinkel aus oder zähle gleich 45° und 80° zusammen."], 45 + 80],
            [a1 + "Wie groß ist γ?", "§65|°", "60° + γ = 125°, also γ = 65°", ["Der Außenwinkel ist so groß wie 60° und γ zusammen."], 125 - 60],
            [a2 + "Wie groß ist α?", "§55|°", "α + 85° = 140°, also α = 55°", ["140° − 85°"], 140 - 85],
            ["Warum ist ein Außenwinkel so groß wie die beiden anderen Innenwinkel zusammen?", ["*Beide ergeben mit dem Innenwinkel daneben 180°.", "Außen ist immer doppelt so viel Platz.", "Alle Außenwinkel sind gleich groß."], "Nebenwinkel: Außenwinkel + β = 180°. Dreieck: α + γ + β = 180°. Also ist der Außenwinkel so groß wie α + γ.", ["Was ergeben Außenwinkel und β zusammen? Was ergeben α, β und γ zusammen?"], True],
        ]),
        A("Dreieck und Parallelen", 8, "Die Geraden g und h sind parallel.", [
            [z1 + "Wie groß ist der dritte Winkel im Dreieck, der ohne Namen?", "§35|°", "180° − 65° − 80° = 35°", ["Nimm die Innenwinkelsumme im Dreieck."], 180 - 65 - 80],
            [z1 + "Wie groß ist ε?", "§35|°", "ε ist Wechselwinkel zum Dreieckswinkel links unten: 35°", ["Such das Z: Welcher Winkel an h ist Wechselwinkel zu ε?"], 35],
            [z2 + "Wie groß ist α?", "§50|°", "α und 50° sind Wechselwinkel an Parallelen: α = 50°", ["Such das Z zwischen g und h."], 50],
            [z2 + "Wie groß ist β?", "§60|°", "β und 60° sind Wechselwinkel an Parallelen: β = 60°", ["Auch rechts gibt es ein Z, nur gespiegelt."], 60],
            [z2 + "Wie groß ist der Winkel im Dreieck oben an der Spitze?", "§70|°", "An der Geraden g: 180° − 50° − 60° = 70°", ["Die drei Winkel an g bilden zusammen eine gerade Linie."], 180 - 50 - 60],
        ]),
        A("Parallel oder nicht?", 8, "Verlass dich nicht auf dein Auge. Begründe mit den Winkeln.", [
            [n1 + "Sind g und h parallel?", ["ja", "*nein"], "Die Stufenwinkel 62° und 58° sind verschieden groß.", ["Was müsste für Stufenwinkel an Parallelen gelten?"], 62 != 58],
            [n1 + "Welche Begründung bekommt den Punkt?", ["*Die Stufenwinkel sind verschieden groß.", "Man sieht, dass g schräg ist.", "62° + 58° ist nicht 180°."], "Wären die Geraden parallel, müssten die Stufenwinkel gleich groß sein.", ["Wie heißen die beiden Winkel zueinander?"], 62 != 58],
            [n2 + "Sind g und h parallel?", ["*ja", "nein"], "112° + 68° = 180°. Der Nebenwinkel zu 112° ist 68° und damit genauso groß wie der Stufenwinkel an h.", ["Rechne den Nebenwinkel zu 112° aus."], 112 + 68 == 180],
            ["Zwei Geraden werden von einer dritten geschnitten. Zwei Wechselwinkel sind 47° und 74° groß. Was folgt daraus?", ["*Die Geraden sind nicht parallel.", "Die Geraden sind parallel.", "Die Geraden stehen senkrecht aufeinander."], "An Parallelen wären die Wechselwinkel gleich groß.", ["Was gilt für Wechselwinkel an Parallelen?"], 47 != 74],
            ["Zwei Stufenwinkel heißen 3x und 75°. Für welches x sind die Geraden parallel?", "§25|°", "3x = 75°, also x = 25°", ["Stufenwinkel müssen gleich groß sein."], 75 / 3],
        ]),
        A("Schritt für Schritt", 9, "Trag in Gedanken jeden Winkel ein, den du kennst. Dann findest du den nächsten.", [
            [m1 + "Wie groß ist δ?", "§105|°", "Nebenwinkel: 180° − 75° = 105°", ["δ liegt neben dem Winkel mit 75°."], 180 - 75],
            [m1 + "Wie groß ist ε?", "§35|°", "Im linken Dreieck: 180° − 40° − 105° = 35°", ["Schau nur das linke Dreieck an. δ hat 105°."], 180 - 40 - 105],
            [m1 + "Wie groß ist φ?", "§45|°", "Im rechten Dreieck: 180° − 75° − 60° = 45°", ["Schau nur das rechte Dreieck an."], 180 - 75 - 60],
            [m2 + "g und h sind parallel. Wie groß ist φ?", "§75|°", "Eine dritte Parallele durch den Knick teilt φ in zwei Wechselwinkel: 35° + 40° = 75°", ["Zeichne durch den Knick eine Parallele zu g.", "Jetzt gibt es oben und unten ein Z."], 35 + 40],
        ]),
        A("Winkel mit x", 9, "Stell eine Gleichung auf. Die Summe der Winkel kennst du.", [
            ["Die Winkel eines Dreiecks heißen x, 2x und 3x. Wie groß ist x?", "§30|°", "x + 2x + 3x = 6x = 180°, also x = 30°", ["Zusammen sind es 180°."], 180 / 6],
            ["Was für ein Dreieck ist das? Die Winkel heißen x, 2x und 3x.", ["*rechtwinklig", "gleichschenklig", "gleichseitig", "stumpfwinklig"], "x = 30°, also sind die Winkel 30°, 60° und 90° groß.", ["Rechne alle drei Winkel aus."], 3 * 30 == 90],
            ["Die Winkel eines Vierecks heißen x, 2x, 3x und 4x. Wie groß ist x?", "§36|°", "10x = 360°, also x = 36°", ["Im Viereck sind es zusammen 360°."], 360 / 10],
            ["In einem gleichschenkligen Dreieck ist jeder Basiswinkel viermal so groß wie der Winkel an der Spitze. Wie groß ist der Winkel an der Spitze?", "§20|°", "x + 4x + 4x = 9x = 180°, also x = 20°", ["Die Spitze hat x, jeder Basiswinkel 4x."], 180 / 9],
            ["In einem gleichschenkligen Dreieck ist ein Winkel 40° groß. Wie groß kann der größte Winkel sein? Gib beide Möglichkeiten an.", "§70;100", "Liegt 40° an der Spitze, sind die Basiswinkel (180° − 40°) : 2 = 70° groß. Ist 40° ein Basiswinkel, hat die Spitze 180° − 80° = 100°.", ["Die 40° können an der Spitze liegen oder an der Basis.", "Rechne beide Fälle aus."], (70, 100)],
        ]),
        A("Stimmt das?", 9, "", schritte=[
            S("ordnen", "Wahr oder falsch?", "Mach dir eine Skizze, wenn du unsicher bist.", ["Ein stumpfer Winkel ist größer als 90°."], gruppen=["wahr", "falsch"], dinge=[["Scheitelwinkel sind immer gleich groß.", 0], ["Ein Dreieck kann zwei stumpfe Winkel haben.", 1], ["Nebenwinkel sind immer gleich groß.", 1], ["Ein Dreieck kann gleichschenklig und rechtwinklig sein.", 0]]),
            T("Im Test sollst du manchmal eine falsche Aussage verbessern.", [
                ["„Wechselwinkel an parallelen Geraden ergeben zusammen 180°.“ Wie heißt es richtig?", ["*Sie sind gleich groß.", "Sie ergeben zusammen 90°.", "Sie ergeben zusammen 360°."], "Wechselwinkel an parallelen Geraden sind gleich groß.", ["Zeichne ein Z mit parallelen Strichen."], True],
                ["Welche drei Winkel gibt es in keinem Dreieck?", ["*60°, 70°, 60°", "90°, 45°, 45°", "120°, 30°, 30°", "20°, 80°, 80°"], "60° + 70° + 60° = 190°. Das ist zu viel.", ["Zähle immer alle drei zusammen."], [sum(w) for w in ((60, 70, 60), (90, 45, 45), (120, 30, 30), (20, 80, 80))] == [190, 180, 180, 180]],
                ["Warum kann ein Viereck nicht vier Winkel mit 100° haben?", ["*Sie wären zusammen 400° groß, es müssen aber 360° sein.", "Ein Viereck hat immer vier rechte Winkel.", "100° ist größer als 90°."], "4 · 100° = 400°. Die Innenwinkelsumme im Viereck ist 360°.", ["Rechne 4 · 100°."], 4 * 100 == 400],
                ["In einem Dreieck sind alle Winkel gleich groß. Welche Aussage stimmt?", ["*Jeder Winkel hat 60°.", "Jeder Winkel hat 90°.", "So ein Dreieck gibt es nicht."], "180° : 3 = 60°. Das Dreieck ist gleichseitig.", ["Teile 180° durch 3."], 180 / 3 == 60],
            ]),
        ]),
        A("Vierecke", 9, "Gegenüberliegende Seiten sind oft parallel. Dann helfen dir F, Z und U.", [
            [par + "Das Viereck ist ein Parallelogramm. Wie groß ist β?", "§110|°", "U-Form an den parallelen Seiten: 180° − 70° = 110°", ["Die linke und die rechte Seite sind parallel. Such das U."], 180 - 70],
            [tra + "Die obere und die untere Seite sind parallel. Wie groß ist δ?", "§115|°", "U-Form links: 180° − 65° = 115°", ["65° und δ liegen an derselben Seite des Trapezes."], 180 - 65],
            [tra + "Die obere und die untere Seite sind parallel. Wie groß ist γ?", "§130|°", "U-Form rechts: 180° − 50° = 130°. Probe: 65° + 50° + 130° + 115° = 360°", ["50° und γ liegen an derselben Seite des Trapezes."], 180 - 50],
            [rau + "Das Viereck ist eine Raute. Wie groß ist β?", "§110|°", "Die Diagonale teilt den Winkel links in zweimal 35°, er ist also 70° groß. Dann ist β = 180° − 70° = 110°", ["Das obere Dreieck ist gleichschenklig. Beide Basiswinkel haben 35°.", "180° − 2 · 35°"], 180 - 2 * 35],
            [dra + "Das Viereck ist ein Drachenviereck. Der Winkel unten ist genauso groß wie δ. Wie groß ist δ?", "§100|°", "360° − 100° − 60° = 200° für beide Winkel, also 200° : 2 = 100°", ["Zieh die beiden bekannten Winkel von 360° ab."], (360 - 100 - 60) / 2],
        ]),
    ],
)

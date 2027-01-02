# Grundwissentest Mathematik 9, Kachel 4: Dreiecke und Vierecke (mit Ortslinien und Thaleskreis)
from grund import *

HELL, GELB_, GRUEN_ = "#d3e9f1", "#fff3b8", "#dff0d0"


# ---------- Bilder ----------
def eck(punkte, f=HELL, w=4):
    return P("M" + "L".join(f"{x} {y}" for x, y in punkte) + "Z", f, w)


def gleich(p, q, n=1, l=8):
    "Kleine Striche in der Mitte einer Seite: gleich lang"
    a = math.atan2(q[1] - p[1], q[0] - p[0])
    mx, my = (p[0] + q[0]) / 2, (p[1] + q[1]) / 2
    o = ""
    for i in range(n):
        d = (i - (n - 1) / 2) * 7
        x, y = mx + d * math.cos(a), my + d * math.sin(a)
        o += P(f"M{x - l * math.sin(a):.1f} {y + l * math.cos(a):.1f}L{x + l * math.sin(a):.1f} {y - l * math.cos(a):.1f}", "none", 3)
    return o


DR = [(125, 32), (190, 82), (125, 172), (60, 82)]
RA = [(125, 34), (208, 100), (125, 166), (42, 100)]
TR = [(48, 162), (212, 162), (172, 52), (88, 52)]
PA = [(38, 158), (168, 158), (214, 54), (84, 54)]
assert len({round(math.dist(RA[i], RA[i - 1]), 6) for i in range(4)}) == 1 and math.dist(TR[1], TR[2]) == math.dist(TR[3], TR[0])
v4 = tafeln("g9-4a", [
    eck(DR, GELB_) + gleich(DR[0], DR[1]) + gleich(DR[0], DR[3]) + gleich(DR[1], DR[2], 2) + gleich(DR[3], DR[2], 2),
    eck(RA) + "".join(gleich(RA[i - 1], RA[i]) for i in range(4)),
    eck(TR, GRUEN_) + gleich(TR[1], TR[2]) + gleich(TR[3], TR[0]),
    eck(PA, "#f8d5d0") + gleich(PA[0], PA[1]) + gleich(PA[2], PA[3]) + gleich(PA[1], PA[2], 2) + gleich(PA[3], PA[0], 2),
], "Vier Vierecke. A: oben zwei kurze, unten zwei lange gleiche Seiten. B: vier gleich lange Seiten, schiefe Winkel. C: unten und oben parallel, links und rechts gleich lang. D: gegenüberliegende Seiten gleich lang und parallel.")

A_, B_, C = dreieck(75, 45, 6)
f = Winkelbild(-0.45, 6.15, -0.55, C[1] + 0.45, u=48)
f.s(A_, B_, C, zu=True, fill="#eef6f9", w=0.01).w(A_, B_, C, "75°").w(B_, C, A_, "45°").w(C, A_, B_, "60°").s(A_, B_, C, zu=True)
f.t(3, -0.5, "c", 25).t((B_[0] + C[0]) / 2 + 0.3, C[1] / 2 + 0.12, "a", 25).t(C[0] / 2 - 0.3, C[1] / 2, "b", 25)
d1 = f.bild("g9-4b", "Dreieck mit den Winkeln 75° bei A, 45° bei B und 60° bei C. Die Seite a liegt A gegenüber, b liegt B gegenüber, c liegt C gegenüber.")


def raute():
    "Raute aus der Diagonale AC und der Seitenlänge"
    r, h = 4, math.sqrt(4 * 4 - 3 * 3)
    f = Winkelbild(-0.8, 6.8, -h - 0.7, h + 0.7, u=46, rand=12)
    f.s((0, 0), (3, -h), (6, 0), (3, h), zu=True, fill=HELL, w=0.01)
    w_ = grad_(h / 3)
    f.bogen((0, 0), r, -w_ - 9, w_ + 9, c=BLAU, w=4).bogen((6, 0), r, 180 - w_ - 9, 180 + w_ + 9, c=ROT, w=4)
    f.s((0, 0), (3, -h), (6, 0), (3, h), zu=True, e=STRICH, w=3).s((0, 0), (6, 0))
    f.p(0, 0, "A", -18, 8).p(6, 0, "C", 18, 8).p(3, -h, "B", 0, 31).p(3, h, "D", 0, -15).t(1.0, 1.66, "4 cm", 22).t(3, 0.16, "6 cm", 22)
    return f.bild("g9-4c", "Strecke AC mit 6 cm. Um A und um C ist je ein Kreisbogen mit 4 cm gezeichnet. Die Bögen schneiden sich unten in B und oben in D. Gestrichelt: die Raute ABCD.")


def grad_(t):
    return math.degrees(math.atan(t))


ra = raute()

# Gleichschenkliges Trapez mit Achse
E = [(0, 0), (8, 0), (6, 3.4), (2, 3.4)]
f = Winkelbild(-0.5, 8.5, -0.75, 4.15, u=42, rand=12)
f.s(*E, zu=True, fill=GRUEN_, w=0.01).s((4, -0.35), (4, 3.95), c=ROT, e=STRICH, w=3).s(*E, zu=True)
f.p(*E[0], "A", -15, 22).p(*E[1], "B", 15, 22).p(*E[2], "C", 14, -9).p(*E[3], "D", -14, -9).t(2.1, -0.62, "8 cm", 22).t(2.95, 3.56, "4 cm", 22)
tr = f.bild("g9-4d", "Gleichschenkliges Trapez ABCD mit senkrechter Symmetrieachse. Die Seite AB unten ist 8 cm lang, die Seite CD oben 4 cm.")


def linien4():
    "Vier Ortslinien mit verschiedenen Vorgaben"
    pk = lambda x, y, n="", dx=0, dy=-12: kreis(x, y, 5.5) + (text(x + dx, y + dy, n, 21) if n else "")  # noqa: E731
    return tafeln("g9-4e", [
        P("M50 160L226 160M50 160L170 36", "none", 4) + pk(50, 160) + P(f"M50 160L{50 + 176 * math.cos(math.radians(22.95)):.1f} {160 - 176 * math.sin(math.radians(22.95)):.1f}", "none", 4, BLAU),
        f'<circle cx="125" cy="100" r="58" fill="none" stroke="{BLAU}" stroke-width="4"/>' + pk(125, 100, "M", 0, -12),
        P("M72 172L178 28", "none", 4, BLAU) + pk(68, 59, "A", -14, -5) + pk(182, 141, "B", 15, 12) + P("M68 59L182 141", "none", 2.4, e=STRICH),
        P("M16 100H234", "none", 4) + text(226, 91, "g", 21, halo="") + P("M16 54H234M16 146H234", "none", 4, BLAU),
    ], "Vier Zeichnungen mit blauen Linien. A: ein Winkel, blau ist die Linie genau in der Mitte zwischen den Schenkeln. B: ein Kreis um M. C: eine Gerade genau in der Mitte zwischen A und B, senkrecht zur Strecke. D: zwei Parallelen zur Geraden g, eine auf jeder Seite.")


assert abs(grad_(124 / 120) - 2 * 22.95) < 0.1 and abs((178 - 72) * (182 - 68) - (172 - 28) * (141 - 59)) < 300
ol = linien4()

# Thaleskreis mit Höhe: AB = 10 cm, h = 4 cm
f = Winkelbild(-0.6, 10.6, -0.85, 5.35, u=35, rand=12)
M_, C = (5, 0), (8, 4)
gl4 = math.dist(M_, C)
assert gl4 == 5
f.s((0, 0), (10, 0), C, zu=True, fill=GELB_, w=0.01).bogen(M_, 5, 0, 180, c=BLAU, w=4).s((0, 0), (10, 0), C, zu=True)
f.s((8, 0), C, c=ROT, w=3.2).recht((8, 0), 90, r=0.55).p(0, 0, "A", -2, 28).p(10, 0, "B", 2, 28).p(8, 4, "C", 14, -9).t(7.35, 1.35, "4 cm", 21, ROT).t(5, -0.72, "10 cm", 22)
th = f.bild("g9-4f", "Halbkreis über der Strecke AB mit 10 cm. C liegt auf dem Halbkreis, die Höhe von C auf AB ist 4 cm lang.")

# Quadrat aus drei gleichen Rechtecken
f = Winkelbild(-0.2, 4.7, -0.2, 4.7, u=48, rand=10)
for i, c in enumerate((HELL, GELB_, GRUEN_)):
    f.s((1.5 * i, 0), (1.5 * i + 1.5, 0), (1.5 * i + 1.5, 4.5), (1.5 * i, 4.5), zu=True, fill=c)
q3 = f.bild("g9-4g", "Quadrat, mit zwei senkrechten Linien in drei gleich große Rechtecke geteilt")


def haus():
    "Sechs Vierecke mit Symmetrieachsen für das Hilfefenster"
    A4 = lambda p, q: P(f"M{p[0]} {p[1]}L{q[0]} {q[1]}", "none", 2.6, ROT, STRICH)  # noqa: E731
    B6 = (
        ("Quadrat", [(36, 22), (104, 22), (104, 90), (36, 90)], A4((70, 8), (70, 104)) + A4((22, 56), (118, 56)) + A4((28, 14), (112, 98)) + A4((112, 14), (28, 98))),
        ("Rechteck", [(20, 30), (120, 30), (120, 84), (20, 84)], A4((70, 14), (70, 100)) + A4((6, 57), (134, 57))),
        ("Raute", [(70, 20), (122, 57), (70, 94), (18, 57)], A4((70, 6), (70, 108)) + A4((4, 57), (136, 57))),
        ("Parallelogramm", [(12, 88), (98, 88), (128, 28), (42, 28)], ""),
        ("Drachenviereck", [(70, 14), (112, 44), (70, 100), (28, 44)], A4((70, 2), (70, 112))),
        ("gleichsch. Trapez", [(16, 88), (124, 88), (98, 28), (42, 28)], A4((70, 12), (70, 104))),
    )
    o = ""
    for i, (n, E_, a) in enumerate(B6):
        o += f'<g transform="translate({(i % 3) * 152 + 8} {(i // 3) * 150 + 2})">' + eck(E_, (GELB_, HELL, GRUEN_)[i % 3], 3.5) + a + text(70, 134, n, 17) + "</g>"
    return speicher("g9-4z", 462, 300, o, "")


haus()


def moeglich(a, b, c):
    "Dreiecksungleichung"
    a, b, c = sorted((a, b, c))
    return a + b > c


kachel(
    "gwt-9/4-dreiecke-vierecke",
    titel="Dreiecke und Vierecke",
    bild="bilder/mathe/vie8.svg",
    info="Konstruieren, Eigenschaften, Ortslinien",
    material=MIT,
    start="In jedem Test zeichnest du ein Dreieck oder ein Viereck. Mach dir zuerst eine Skizze und trag ein, was du kennst.",
    videos=[
        ["Seiten und Winkel im Dreieck", "qEE-EIEwQos", "7:49"],
        ["Dreieck aus drei Seiten", "uo52W9ft2ew", "4:56"],
        ["Dreieck aus zwei Seiten und Winkel", "EF8msYX3hac", "4:37"],
        ["Dreieck aus Seite und zwei Winkeln", "r7kbTR4-g48", "3:46"],
        ["Trapeze", "es5nEvEnpGs", "5:53"],
        ["Drachenvierecke", "nSU59qKALr8", "5:41"],
        ["Parallelogramme", "SZZO4A9LY48", "4:43"],
        ["Mittelsenkrechte", "5ZyYCBrcbMs", "3:55"],
        ["Satz des Thales", "Fdx6cQaCVbE", "4:26"],
    ],
    wissen=dict(
        bild="g9-4z.svg",
        alt="Sechs Vierecke mit roten Symmetrieachsen: Quadrat mit vier Achsen, Rechteck mit zwei, Raute mit zwei, Parallelogramm ohne Achse, Drachenviereck mit einer, gleichschenkliges Trapez mit einer",
        text=[
            "<b>Seiten und Winkel:</b> Der längsten Seite liegt der größte Winkel gegenüber, der kürzesten Seite der kleinste.",
            "<b>Dreiecksungleichung:</b> Zwei Seiten sind zusammen immer länger als die dritte.",
            "<b>Raute und Parallelogramm:</b> Die Diagonalen halbieren sich. Bei der Raute stehen sie auch senkrecht aufeinander.",
            "<b>Drachenviereck:</b> Eine Diagonale ist Symmetrieachse. Trapez: Zwei Seiten sind parallel.",
            "<b>Mittelsenkrechte:</b> alle Punkte, die von A und B gleich weit entfernt sind. <b>Winkelhalbierende:</b> alle Punkte, die von beiden Schenkeln gleich weit entfernt sind.",
            "<b>Thaleskreis:</b> Liegt C auf dem Kreis über [AB], ist der Winkel bei C 90° groß.",
        ],
    ),
    reihen=[
        A("Vierecke erkennen", 6, "Gleich viele Striche auf zwei Seiten heißt: Die Seiten sind gleich lang.", [
            [v4 + "Welches Viereck ist eine Raute?", ["A", "*B", "C", "D"], "Bei B sind alle vier Seiten gleich lang.", ["Bei einer Raute sind alle vier Seiten gleich lang."], True],
            [v4 + "Bei welchem Viereck sind nur zwei Seiten parallel?", ["A", "B", "*C", "D"], "C ist ein Trapez. Nur oben und unten sind parallel.", ["Bei einem sind es zwei Paare, bei einem gar keines. Welches bleibt?"], True],
            [v4 + "Welches Viereck hat keine Symmetrieachse?", ["A", "B", "C", "*D"], "Ein Parallelogramm kannst du nicht so falten, dass beide Hälften aufeinanderliegen.", ["Falte in Gedanken."], True],
            [v4 + "Bei welchem Viereck geht die einzige Symmetrieachse durch zwei Ecken?", ["*A", "B", "C", "D"], "Beim Drachenviereck A ist eine Diagonale die Achse. Bei C liegt die Achse zwischen den Ecken.", ["Zwei Vierecke haben genau eine Achse: A und C."], True],
            [v4 + "Wie viele Symmetrieachsen hat Viereck B?", "§2", "Bei der Raute sind beide Diagonalen Symmetrieachsen: 2", ["Falte an den Diagonalen."], 2],
        ]),
        A("Seiten und Winkel", 6, "Der größte Winkel liegt der längsten Seite gegenüber.", [
            [d1 + "Welche Seite ist am längsten?", ["*a", "b", "c"], "a liegt dem größten Winkel gegenüber, 75°.", ["Such den größten Winkel und geh auf die andere Seite des Dreiecks."], max((75, "a"), (45, "b"), (60, "c"))[1] == "a"],
            [d1 + "Ordne die Seiten. Welche Reihenfolge stimmt?", ["*b < c < a", "a < c < b", "b < a < c", "c < b < a"], "45° < 60° < 75°, also b < c < a", ["Ordne zuerst die Winkel der Größe nach."], [n for _, n in sorted(((75, "a"), (45, "b"), (60, "c")))] == ["b", "c", "a"]],
            ["In einem Dreieck ist α = 62° und β = 15°. Welche Seite ist am längsten?", ["a", "b", "*c"], "γ = 180° − 62° − 15° = 103° ist der größte Winkel, also ist c am längsten.", ["Rechne zuerst γ aus."], 180 - 62 - 15 > 62],
            ["Ein Dreieck hat die Seiten a = 6 cm, b = 8 cm und c = 5 cm. Welcher Winkel ist am größten?", ["α", "*β", "γ"], "b ist die längste Seite, und β liegt b gegenüber.", ["Welcher Winkel liegt der Seite mit 8 cm gegenüber?"], max(6, 8, 5) == 8],
            ["Gibt es ein Dreieck mit a = 7 cm, b = 5 cm, α = 40° und β = 85°?", ["ja", "*nein"], "a ist länger als b. Dann müsste α größer als β sein.", ["Vergleiche die Seiten und die Winkel, die ihnen gegenüberliegen."], not ((7 > 5) == (40 > 85))],
        ]),
        A("Gibt es dieses Dreieck?", 6, "Zwei Seiten müssen zusammen länger sein als die dritte.", [
            ["Kann man aus drei Stäben mit 3 cm, 4 cm und 8 cm ein Dreieck legen?", ["ja", "*nein"], "3 + 4 = 7, das ist kürzer als 8.", ["Leg die beiden kurzen Stäbe in Gedanken an den langen."], not moeglich(3, 4, 8)],
            ["Welche drei Längen ergeben ein Dreieck?", ["*5 cm, 6 cm, 10 cm", "2 cm, 5 cm, 7 cm", "4 cm, 4 cm, 9 cm", "1 cm, 3 cm, 6 cm"], "5 + 6 = 11, das ist länger als 10.", ["Zähle immer die beiden kürzeren Seiten zusammen."], [moeglich(*t) for t in ((5, 6, 10), (2, 5, 7), (4, 4, 9), (1, 3, 6))] == [True, False, False, False]],
            ["Zwei Seiten sind 4 cm und 9 cm lang. Die dritte hat eine ganze Zahl an Zentimetern. Wie lang ist sie mindestens?", "§6|cm", "4 + 5 = 9 reicht gerade nicht. Mit 6 cm klappt es: 4 + 6 = 10 > 9", ["Die 9 cm lange Seite muss kürzer sein als die beiden anderen zusammen."], min(c for c in range(1, 30) if moeglich(4, 9, c))],
            ["Zwei Seiten sind 4 cm und 9 cm lang. Die dritte hat eine ganze Zahl an Zentimetern. Wie lang ist sie höchstens?", "§12|cm", "Sie muss kürzer als 4 + 9 = 13 sein, also höchstens 12 cm.", ["Die dritte Seite ist kürzer als die beiden anderen zusammen."], max(c for c in range(1, 30) if moeglich(4, 9, c))],
            ["Ein gleichschenkliges Dreieck hat die Seiten 4 cm und 9 cm. Wie groß ist sein Umfang?", "§22|cm", "4 cm, 4 cm und 9 cm geht nicht. Also 9 + 9 + 4 = 22", ["Welche Seite kommt zweimal vor? Probiere beide Möglichkeiten."], 9 + 9 + 4 if not moeglich(4, 4, 9) else 0],
        ]),
        A("Dreiecke konstruieren", 8, "", schritte=[
            S("paare", "Was ist gegeben?", "S steht für eine Seite, W für einen Winkel. Die Reihenfolge ist die im Dreieck.", ["SWS heißt: zwei Seiten und der Winkel dazwischen.", "Der Winkel α liegt bei A, zwischen den Seiten b und c."], paare=[["a = 4 cm, b = 5 cm, c = 6 cm", "SSS"], ["b = 5 cm, c = 7 cm, α = 40°", "SWS"], ["c = 6 cm, α = 50°, β = 60°", "WSW"]]),
            T("Mach dir zu jeder Frage eine kleine Skizze mit A, B und C.", [
                ["Gegeben sind a = b = 4 cm und γ = 80°. Was zeichnest du zuerst?", ["*in C den Winkel 80° und auf beiden Schenkeln 4 cm", "die Strecke [AB] mit 4 cm", "einen Kreis um A mit 4 cm"], "a und b treffen sich in C. Mit dem Winkel dort hast du sofort A und B.", ["Bei welcher Ecke liegt γ?"], True],
                ["Gegeben sind b = 5 cm, α = 30° und γ = 95°. Wie groß ist der dritte Winkel?", "§55|°", "180° − 30° − 95° = 55°", ["Alle drei Winkel sind zusammen 180° groß."], 180 - 30 - 95],
                ["Gegeben sind c = 6 cm, α = 50° und γ = 70°. Was hilft dir beim Zeichnen?", ["*zuerst β ausrechnen", "zuerst a ausrechnen", "einen Kreis um C zeichnen"], "An der Seite c liegen α und β. Mit β = 60° zeichnest du wie bei WSW.", ["Welche Winkel liegen an der Seite [AB]?"], 180 - 50 - 70 == 60],
                ["Von einem Dreieck kennst du nur α = 60°, β = 70° und γ = 50°. Kannst du genau ein Dreieck zeichnen?", ["ja", "*nein"], "Die Winkel legen nur die Form fest. Es gibt große und kleine Dreiecke mit diesen Winkeln.", ["Fehlt etwas, das die Größe festlegt?"], 60 + 70 + 50 == 180],
            ]),
        ]),
        A("Raute und Drachenviereck", 7, "Nutze, welche Seiten gleich lang sind.", [
            [ra + "Von der Raute ABCD kennst du A, C und die Seitenlänge 4 cm. Warum helfen die beiden Kreisbögen?", ["*B und D sind von A und von C 4 cm entfernt.", "B und D sind 4 cm voneinander entfernt.", "Die Bögen sind gleich lang wie [AC]."], "Jeder Punkt auf dem Bogen um A ist 4 cm von A entfernt. Im Schnittpunkt passt auch der Abstand zu C.", ["Wie weit ist jeder Punkt auf dem blauen Bogen von A entfernt?"], True],
            ["Eine Raute hat den Umfang 26 cm. Wie lang ist eine Seite?", "§6,5|cm", "26 : 4 = 6,5", ["Alle vier Seiten sind gleich lang."], 26 / 4],
            ["Ein Drachenviereck hat den Umfang 26 cm. Zwei Seiten sind je 5 cm lang. Wie lang ist jede der beiden anderen?", "§8|cm", "26 − 2 · 5 = 16 und 16 : 2 = 8", ["Immer zwei Seiten sind gleich lang."], (26 - 2 * 5) / 2],
            ["Im Drachenviereck ABCD ist AC die Symmetrieachse. Welche Seiten sind gleich lang?", ["*[AB] und [AD]", "[AB] und [BC]", "[AB] und [CD]", "[AC] und [BD]"], "Beim Falten an AC kommt B auf D. Also liegt [AB] auf [AD].", ["Auf welchen Punkt kommt B beim Falten an AC?"], True],
            ["Im Drachenviereck ABCD ist AC die Symmetrieachse, α = 70° und γ = 50°. Wie groß ist β?", "§120|°", "β und δ sind gleich groß: (360° − 70° − 50°) : 2 = 120°", ["Alle vier Winkel sind zusammen 360° groß. β = δ"], (360 - 70 - 50) / 2],
        ]),
        A("Trapez und Parallelogramm", 7, "Skizziere die Figur und trag ein, was du kennst.", [
            [tr + "Wie lang ist das Stück von A bis genau unter D?", "§2|cm", "Links und rechts bleibt gleich viel übrig: (8 − 4) : 2 = 2", ["Zieh die obere Seite von der unteren ab. Der Rest verteilt sich auf beide Seiten."], (8 - 4) / 2],
            [tr + "Der Winkel bei A hat 65°. Wie groß ist der Winkel bei B?", "§65|°", "An der Achse gespiegelt liegt B auf A, also auch 65°", ["Falte an der roten Achse."], 65],
            [tr + "Der Winkel bei A hat 65°. Wie groß ist der Winkel bei D?", "§115|°", "AB und CD sind parallel: 180° − 65° = 115°", ["Die Winkel bei A und D ergeben zusammen 180°."], 180 - 65],
            ["Ein Parallelogramm ABCD hat den Umfang 24 cm, [AB] ist 7 cm lang. Wie lang ist [BC]?", "§5|cm", "24 : 2 = 12 und 12 − 7 = 5", ["Zwei benachbarte Seiten sind zusammen der halbe Umfang."], 24 / 2 - 7],
            ["Von einem Parallelogramm ABCD sind A, B und D gezeichnet, [AB] hat 5 cm und [AD] 3 cm. Wie findest du C?", ["*Kreis um B mit 3 cm, Kreis um D mit 5 cm", "Kreis um B mit 5 cm, Kreis um D mit 3 cm", "Kreis um A mit 8 cm"], "[BC] ist so lang wie [AD], also 3 cm. [DC] ist so lang wie [AB], also 5 cm.", ["Gegenüberliegende Seiten sind gleich lang."], True],
        ]),
        A("Alle Punkte, die …", 7, "Die blauen Linien zeigen alle Punkte mit einer bestimmten Eigenschaft.", [
            [ol + "Welche Zeichnung zeigt alle Punkte, die von A und B gleich weit entfernt sind?", ["A", "B", "*C", "D"], "Das ist die Mittelsenkrechte zur Strecke [AB].", ["In welcher Zeichnung gibt es A und B?"], True],
            [ol + "Welche Zeichnung zeigt alle Punkte, die von zwei Schenkeln gleich weit entfernt sind?", ["*A", "B", "C", "D"], "Das ist die Winkelhalbierende.", ["Ein Schenkel ist eine der Linien, die einen Winkel einschließen."], True],
            [ol + "Ein Weg soll überall genau 2 m von einer geraden Mauer g entfernt sein. Welche Zeichnung zeigt, wo er liegen kann?", ["A", "B", "C", "*D"], "Das Parallelenpaar: eine Linie auf jeder Seite der Mauer.", ["Der Weg kann auf beiden Seiten liegen."], True],
            ["Ein Brunnen soll von drei Häusern gleich weit entfernt sein. Die Häuser stehen nicht in einer Reihe. Wo baust du ihn?", ["*am Schnittpunkt der Mittelsenkrechten", "am Schnittpunkt der Winkelhalbierenden", "in der Mitte zwischen zwei Häusern"], "Auf jeder Mittelsenkrechten sind zwei Häuser gleich weit weg. Im Schnittpunkt gilt das für alle drei.", ["Wo sind zwei der Häuser gleich weit entfernt?"], True],
            ["Ein Schatz liegt genau 3 m von einer Eiche und gleich weit von zwei Felsen entfernt. An wie vielen Stellen kann er höchstens liegen?", "§2", "Ein Kreis und eine Gerade schneiden sich in höchstens 2 Punkten.", ["Kreis um die Eiche und Mittelsenkrechte zwischen den Felsen"], 2],
        ]),
        A("Thaleskreis", 8, "C liegt auf dem Halbkreis über [AB].", [
            [th + "Wie groß ist der Winkel bei C?", "§90|°", "Nach dem Satz des Thales ist der Winkel bei C immer 90° groß.", ["Was gilt für alle Punkte auf diesem Kreis?"], 90],
            [th + "Wie groß ist der Flächeninhalt des Dreiecks?", "§20|cm²", "{1/2} · 10 · 4 = 20", ["Grundseite mal Höhe, geteilt durch 2"], 10 * 4 / 2],
            [th + "C darf auf dem Halbkreis wandern. Wie hoch kann das Dreieck höchstens werden?", "§5|cm", "In der Mitte ist die Höhe so lang wie der Radius: 10 : 2 = 5", ["Am höchsten ist es genau über der Mitte von [AB]."], 10 / 2],
            ["C liegt auf dem Thaleskreis über [AB], und α ist 28° groß. Wie groß ist β?", "§62|°", "γ = 90°, also β = 90° − 28° = 62°", ["α und β sind zusammen 90° groß."], 90 - 28],
            ["C liegt außerhalb des Kreises über [AB]. Was gilt dann für den Winkel bei C?", ["*Er ist kleiner als 90°.", "Er ist genau 90°.", "Er ist größer als 90°."], "Je weiter C weg ist, desto spitzer wird der Winkel.", ["Stell dir vor, C rückt ganz weit weg."], True],
        ]),
        A("Stimmt das?", 9, "", schritte=[
            S("ordnen", "Wahr oder falsch?", "Ein einziges Gegenbeispiel genügt für „falsch“.", ["Zeichne zu jeder Aussage ein besonders schiefes Viereck."], gruppen=["wahr", "falsch"], dinge=[["Jedes Quadrat ist eine Raute.", 0], ["Jedes Trapez hat eine Symmetrieachse.", 1], ["Jedes Rechteck ist ein Parallelogramm.", 0], ["Jede Raute ist ein Quadrat.", 1], ["Die Diagonalen einer Raute stehen senkrecht aufeinander.", 0], ["Jedes Drachenviereck hat parallele Seiten.", 1]]),
            T("Welche Figur ist gemeint?", [
                ["Sie ist punktsymmetrisch, hat aber keine Symmetrieachse.", ["*Parallelogramm", "Raute", "Drachenviereck", "gleichseitiges Dreieck"], "Dreht man ein Parallelogramm um 180°, liegt es wieder auf sich selbst. Falten klappt nicht.", ["Bei welcher Figur helfen nur Drehungen?"], True],
                ["Sie hat genau eine Symmetrieachse, und die geht durch keine Ecke.", ["*gleichschenkliges Trapez", "Drachenviereck", "Rechteck", "gleichschenkliges Dreieck"], "Die Achse geht durch die Mitten der beiden parallelen Seiten.", ["Beim Drachenviereck geht die Achse durch zwei Ecken."], True],
                ["Die Diagonalen sind gleich lang und halbieren sich. Was ist das Viereck auf jeden Fall?", ["*ein Rechteck", "ein Quadrat", "eine Raute", "ein Drachenviereck"], "Ein Quadrat ist es nur, wenn die Diagonalen auch senkrecht aufeinander stehen.", ["Zeichne zwei gleich lange Diagonalen, die sich schräg in der Mitte schneiden."], True],
                ["Wie viele Symmetrieachsen hat ein gleichseitiges Dreieck?", "§3", "Durch jede Ecke geht eine Achse: 3", ["Falte durch jede Ecke."], 3],
            ]),
        ]),
        A("Knobeln mit Umfang und Fläche", 9, "Nenn eine Länge x oder probiere geschickt.", [
            [q3 + "Jedes der drei Rechtecke hat den Umfang 24 cm. Wie lang ist eine Seite des Quadrats?", "§9|cm", "Jedes Rechteck ist x breit und 3x hoch: 8x = 24, also x = 3. Die Seite ist 3 · 3 = 9 cm lang.", ["Die lange Seite ist dreimal so lang wie die kurze.", "Umfang eines Rechtecks: x + 3x + x + 3x"], 24 / 8 * 3],
            [q3 + "Jedes der drei Rechtecke hat den Umfang 24 cm. Wie groß ist die Fläche des Quadrats?", "§81|cm²", "Die Seite ist 9 cm lang: 9 · 9 = 81", ["Rechne zuerst die Seitenlänge aus."], 9 * 9],
            ["Ein Rechteck ist viermal so lang wie breit und hat den Umfang 40 cm. Wie groß ist seine Fläche?", "§64|cm²", "10x = 40, also x = 4. 4 · 16 = 64", ["Die Breite ist x, die Länge 4x."], 4 * 16],
            ["Ein Quadrat und ein gleichseitiges Dreieck haben denselben Umfang. Eine Seite des Dreiecks ist 8 cm lang. Wie lang ist eine Seite des Quadrats?", "§6|cm", "3 · 8 = 24 und 24 : 4 = 6", ["Rechne den Umfang des Dreiecks aus."], 3 * 8 / 4],
            ["Ein gleichschenkliges Trapez hat den Umfang 30 cm. Die parallelen Seiten sind 11 cm und 5 cm lang. Wie lang ist ein Schenkel?", "§7|cm", "30 − 11 − 5 = 14 und 14 : 2 = 7", ["Beide Schenkel sind gleich lang."], (30 - 11 - 5) / 2],
        ]),
    ],
)

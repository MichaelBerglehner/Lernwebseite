# Mathematik I, Kachel 4: Skalarprodukt
from gemeinsam import *

skal = lambda a, b: a[0] * b[0] + a[1] * b[1]  # noqa: E731
von = lambda p, q: (q[0] - p[0], q[1] - p[1])  # noqa: E731
wink = lambda a, b: acos(skal(a, b) / math.hypot(*a) / math.hypot(*b))  # noqa: E731
drei = lambda A_, Bq, C: abs((Bq[0] - A_[0]) * (C[1] - A_[1]) - (C[0] - A_[0]) * (Bq[1] - A_[1])) / 2  # noqa: E731

# ---------- Bilder ----------
k = Koord(-4, 6, -1, 6, u=33)
pfeil(k, (0, 0), (4, 2)), pfeil(k, (0, 0), (-1, 3), ROT), bogen(k, 0, 0, 1.5, atan(0.5), 180 - atan(3), "φ")
k.t(2.6, 0.8, "a", 20, BLAU).t(-1.1, 1.6, "b", 20, ROT)
k.bild("m1-4a")

A2, B2, C2 = (-3, -2), (5, 2), (3, 4)
k = Koord(-5, 7, -5, 6, u=30)
k.v += kreis(k.X(1), k.Y(0), round(W(20) * 30, 1), "none", 2.2, "#8b969b")
k.s(A2, B2, C2, zu=True, f="#cfe8f8aa", c=BLAU).p(*A2, "A(−3 | −2)", -14, 24).p(*B2, "B(5 | 2)", 40, 10).p(*C2, "C(3 | 4)", 34, -10).p(1, 0, "M", 14, 18)
b_thales = k.bild("m1-4e", "Dreieck ABC mit A(−3 | −2), B(5 | 2) und C(3 | 4). Ein Kreis um den Mittelpunkt M von AB geht durch alle drei Ecken.")

A3, B3, C3 = (-2, -1), (5, 0), (1, 4)
k = Koord(-4, 7, -3, 6, u=33)
k.s(A3, B3, C3, zu=True, f="#eaf6e4aa")
bogen(k, *A3, 1.5, atan(1 / 7), atan(5 / 3), "α"), bogen(k, *B3, 1.4, 135, 180 + atan(1 / 7), "β"), bogen(k, *C3, 1.2, 180 + atan(5 / 3), 315, "γ")
k.p(*A3, "A(−2 | −1)", -6, 24).p(*B3, "B(5 | 0)", 18, 24).p(*C3, "C(1 | 4)", 36, -8)
b_winkel = k.bild("m1-4f", "Dreieck ABC mit A(−2 | −1), B(5 | 0) und C(1 | 4) und den Winkeln α, β und γ")

g4 = lambda x: 0.5 * x - 1  # noqa: E731
k = Koord(-2, 8, -3, 7, u=32)
k.f(g4, ROT, name="g", bei=7.3, dy=-14).p(1, 6, "A(1 | 6)", 38, -4)
for x in (1, 6):
    k.s((1, 6), (x, g4(x)), c="#8b969b", w=2.2).p(x, g4(x), "P_n" if x == 6 else "", 4, 23, r=4)
k.s((1, 6), (3.6, 0.8), c=BLAU, w=4).p(3.6, 0.8, "P_0", 21, 16)
b_kurz = k.bild("m1-4b", "Punkt A(1 | 6) und die Gerade g mit y = 0,5x − 1. Von A gehen drei Strecken zu Punkten auf g, die kürzeste ist blau.")

g5 = lambda x: -0.5 * x + 7  # noqa: E731
k = Koord(-4, 9, -1, 9, u=30)
k.f(g5, ROT, name="g", bei=8.2, dy=-14).s((-3, 1), (7, 1), (2, 6), zu=True, f="#eaf6e4aa").s((-3, 1), (6, 4), (7, 1), c="#8b969b", w=2.4)
k.p(-3, 1, "A", -10, 20).p(7, 1, "B", 10, 20).p(2, 6, "C_1", 0, -12).p(6, 4, "C_2", 18, -6)
b_recht = k.bild("m1-4c", "Punkte A(−3 | 1) und B(7 | 1) und die fallende Gerade g mit y = −0,5x + 7. Auf g liegen die Punkte C1 und C2.")

A6, B6, C6, F6 = (-3, 1), (5, -1), (1, 7), (2.6, 3.8)
k = Koord(-5, 7, -3, 8, u=30)
k.s(A6, B6, C6, zu=True, f="#fff0c8aa").s(A6, F6, c=ROT, w=3.4)
recht_k(k, *F6, 180 + atan(0.5))
k.p(*A6, "A(−3 | 1)", -14, 24).p(*B6, "B(5 | −1)", 26, 22).p(*C6, "C(1 | 7)", 36, -2).p(*F6, "F", 15, -4, ROT)
b_hoehe = k.bild("m1-4g", "Dreieck ABC mit A(−3 | 1), B(5 | −1) und C(1 | 7). Die Höhe von A trifft die Seite BC in F.")

g6 = lambda x: -0.5 * x - 1  # noqa: E731
k = Koord(-3, 8, -5, 10, u=26)
k.f(g6, ROT, name="g", bei=7.2, dy=-13).s((-1, 2), (4, -3), (5, 4), (0, 9), zu=True, f="#fff0c8aa").s((-1, 2), (5, 4), c=BLAU, w=2.4).s((4, -3), (0, 9), c=BLAU, w=2.4)
k.p(-1, 2, "A", -14, 4).p(4, -3, "B_n", 18, 16).p(5, 4, "C", 14, 4).p(0, 9, "D_n", 20, -2).p(2, 3, "M", 14, 18)
b_par = k.bild("m1-4d", "Parallelogramm mit den festen Ecken A(−1 | 2) und C(5 | 4). Die Ecke B n liegt auf der Geraden g mit y = −0,5x − 1. M ist der Schnittpunkt der Diagonalen.")

k = Koord(-5, 7, -1, 5, u=36)
k.s((0, 0), (6, 0), (2, 2.5), zu=True, f="#cfe8f8aa", c=BLAU).f(lambda x: -0.125 * x * x + 3, "#5b6469", w=2.6, e=STRICH, a=-3.98, b=3.98)
k.p(0, 0, "A", -13, 34).p(6, 0, "B", 4, 34).p(2, 2.5, "C_1", 6, -12)
b_phi = k.bild("m1-4h", "Dreieck mit A(0 | 0), B(6 | 0) und der Ecke C1(2 | 2,5). Die Punkte Cn wandern auf einem gestrichelten Bogen.")

A9, B9, C9, D9 = (-1, -2), (5, -4), (9, 3), (1, 4)
k = Koord(-3, 11, -6, 6, u=27)
k.s(A9, B9, C9, D9, zu=True, f="#ffd21f44").s(A9, C9, c=BLAU, w=2.4, e=STRICH).s(B9, D9, c=BLAU, w=2.4, e=STRICH)
k.p(*A9, "A(−1 | −2)", -16, 24).p(*B9, "B(5 | −4)", 20, 22).p(*C9, "C(9 | 3)", 20, -12).p(*D9, "D", -5, -12).p(3, 0, "M", 5, -13)
b_drach = k.bild("m1-4i", "Drachenviereck ABCD mit A(−1 | −2), B(5 | −4) und C(9 | 3). AC ist die Symmetrieachse, die Diagonalen schneiden sich in M.")

# ---------- Rechnen ----------
ab4, w4 = W(2.6 ** 2 + 5.2 ** 2), acos(2 / W(200))
gl(2 * (3.6 - 1) + (0.5 * 3.6 - 7), 0), gl(1.25 * 4 - 20 + 15, 0), gl(1.25 * 36 - 60 + 15, 0)
gl(skal(von(C2, A2), von(C2, B2)), 0), gl(drei(A2, B2, C2), 12)
al, be, ga = wink(von(A3, B3), von(A3, C3)), wink(von(B3, A3), von(B3, C3)), wink(von(C3, A3), von(C3, B3))
gl(al + be + ga, 180), gl(drei(A3, B3, C3), 16)
gl(skal(von(A6, F6), von(B6, C6)), 0), gl(drei(A6, B6, C6), 28), gl(0.5 * math.dist(A6, F6) * math.dist(B6, C6), 28)
c8 = lambda g: (4 * cos(g), 2 * sin(g) ** 2 + 1)  # noqa: E731
gl(c8(60)[1], 2.5), gl(drei((0, 0), (6, 0), c8(30)), 4.5), gl(c8(40)[1], -0.125 * c8(40)[0] ** 2 + 3)
gl(skal(von(A9, C9), von(B9, D9)), 0), gl(skal(von(A9, B9), von(A9, D9)), 0), gl(math.dist(B9, C9), math.dist(D9, C9))
c9 = wink(von(C9, B9), von(C9, D9))
gl(0.5 * math.dist(A9, C9) * math.dist(B9, D9), 50)
gl(drei(A9, B9, C9) + drei(A9, C9, D9), 50)
wb = wink(von((4, -3), (-1, 2)), von((4, -3), (5, 4)))
gl(wb, 180 - 2 * atan(2))

kachel(
    "mathe-1/4-skalarprodukt",
    titel="Skalarprodukt",
    bild="bilder/pruefung/k-m1-4.svg",
    info="Winkel, kürzester Abstand, besondere Vierecke",
    material=TR,
    start="Mit dem Skalarprodukt findest du rechte Winkel, ohne zu messen. Damit bestimmst du den kürzesten Abstand, rechtwinklige Dreiecke und Rauten.",
    wissen=dict(
        bild="m1-4a.svg",
        alt="Zwei Vektoren a = (4 | 2) und b = (−1 | 3) beginnen im Ursprung und schließen den Winkel φ ein.",
        text=[
            f"<b>Skalarprodukt:</b> {Vk('a', 'b')} ∘ {Vk('c', 'd')} = a · c + b · d",
            f"<b>Länge:</b> Der Vektor {Vk('a', 'b')} ist √(a² + b²) lang.",
            "<b>Winkel:</b> cos φ = Skalarprodukt : (Länge · Länge)",
            "<b>Rechter Winkel:</b> Das Skalarprodukt ist genau dann 0, wenn die Vektoren senkrecht aufeinander stehen.",
            "<b>Winkel im Dreieck:</b> Beide Vektoren müssen an derselben Ecke beginnen.",
        ],
    ),
    reihen=[
        A("Rechnen mit Vektoren", 8, "Achte auf die Vorzeichen: x mal x plus y mal y.", [
            [f"Berechne {Vk(3, 4)} ∘ {Vk('−4', 3)}.", "§0", "3 · (−4) + 4 · 3 = 0. Die Vektoren stehen senkrecht aufeinander.", ["3 · (−4) + 4 · 3"]],
            [f"Wie lang ist der Vektor {Vk(3, 4)}?", "§5|LE", "√(3² + 4²) = √25 = 5", ["Satz des Pythagoras"]],
            [f"Welchen Winkel schließen {Vk(2, 1)} und {Vk(1, 3)} ein?", "§45|°", "cos φ = 5 : (√5 · √10) = 0,7071…, also φ = 45°", ["Skalarprodukt: 2 · 1 + 1 · 3 = 5", "Längen: √5 und √10"]],
            [f"Welchen Winkel schließen {Vk(4, 2)} und {Vk('−1', 3)} ein?", ca(w4, "°"), f"cos φ = 2 : (√20 · √10) = {de(2 / W(200), 4)}, also φ = {g2(w4)}°", ["Skalarprodukt: 4 · (−1) + 2 · 3 = 2", "Längen: √20 und √10"]],
            [f"Für welche Zahl k steht {Vk('k', 2)} senkrecht auf {Vk(3, '−6')}?", "§4", "3k − 12 = 0, also k = 4", ["Das Skalarprodukt muss 0 sein: k · 3 + 2 · (−6) = 0"]],
        ]),
        A("Wo ist der rechte Winkel?", 9, "<b>Angabe:</b> Dreieck ABC mit A(−3 | −2), B(5 | 2) und C(3 | 4)", [
            [f"Welche Koordinaten hat der Vektor {Vp('CA')}?", "§(-6|-6)", "−3 − 3 = −6 und −2 − 4 = −6, also (−6 | −6)", ["Spitze minus Fuß: A minus C"]],
            [f"{Vp('CB')} ist (2 | −2). Berechne das Skalarprodukt von {Vp('CA')} und {Vp('CB')}.", "§0", "−6 · 2 + (−6) · (−2) = −12 + 12 = 0. Bei C ist ein rechter Winkel.", ["x mal x plus y mal y"]],
            ["Wie groß ist der Flächeninhalt des Dreiecks?", "§12|FE", "Die Katheten sind √72 und √8 lang: ½ · √72 · √8 = ½ · √576 = 12", ["½ · Kathete · Kathete", "√72 · √8 = √576"]],
            ["Wie lang ist die Seite [AB]?", ca(W(80), "LE"), f"{Vp('AB')} = (8 | 4), also √(64 + 16) = √80 = {g2(W(80))}", ["Berechne zuerst den Vektor von A nach B."]],
            ["Welchen Radius hat der Kreis, der durch alle drei Ecken geht?", ca(W(20), "LE"), f"Der rechte Winkel liegt bei C, also ist [AB] der Durchmesser (Satz des Thales): {g2(W(80))} : 2 = {g2(W(20))}", ["Denk an den Satz des Thales. Welche Seite ist der Durchmesser?"]],
        ], b_thales),
        A("Alle Winkel im Dreieck", 9, "<b>Angabe:</b> Dreieck ABC mit A(−2 | −1), B(5 | 0) und C(1 | 4)", [
            [f"Welche Koordinaten hat der Vektor {Vp('AB')}?", "§(7|1)", "5 − (−2) = 7 und 0 − (−1) = 1, also (7 | 1)", ["B minus A"]],
            [f"{Vp('AC')} ist (3 | 5). Berechne das Skalarprodukt von {Vp('AB')} und {Vp('AC')}.", "§26", "7 · 3 + 1 · 5 = 26", ["x mal x plus y mal y"]],
            ["Wie groß ist der Winkel α?", ca(al, "°"), f"cos α = 26 : (√50 · √34) = {de(cos(al), 4)}, also α = {g2(al)}°", ["cos α = Skalarprodukt : (Länge · Länge)", "Die Längen sind √50 und √34."]],
            ["Wie groß ist der Winkel β?", ca(be, "°"), f"{Vp('BA')} = (−7 | −1) und {Vp('BC')} = (−4 | 4): cos β = 24 : (√50 · √32) = 0,6, also β = {g2(be)}°", ["Beide Vektoren müssen bei B beginnen.", "Skalarprodukt: −7 · (−4) + (−1) · 4"]],
            ["Wie groß ist der Winkel γ?", ca(ga, "°"), f"180° − {g2(al)}° − {g2(be)}° = {g2(ga)}°", ["Die Winkel im Dreieck ergeben zusammen 180°."]],
            ["Wie groß ist der Flächeninhalt des Dreiecks?", "§16|FE", "½ · (7 · 5 − 3 · 1) = ½ · 32 = 16", ["½ · (a · d − c · b) mit (7 | 1) und (3 | 5)"]],
        ], b_winkel),
        A("Der kürzeste Abstand", 10, f"<b>Angabe:</b> A(1 | 6) ist fest, P{N}(x | 0,5x − 1) wandert auf der Geraden g. Gesucht ist der Punkt P₀, der am nächsten bei A liegt.", [
            [f"Welche Koordinaten hat der Vektor {Vp(f'AP{N}')}?", ["*(x − 1 | 0,5x − 7)", "(x + 1 | 0,5x + 5)", "(1 − x | 7 − 0,5x)", "(x − 1 | 0,5x + 5)"], "x − 1 und 0,5x − 1 − 6 = 0,5x − 7", [f"Spitze minus Fuß: P{N} minus A"]],
            ["Welcher Vektor zeigt in die Richtung von g?", ["*(2 | 1)", "(1 | 2)", "(−1 | 2)", "(0,5 | −1)"], "g hat die Steigung 0,5: 2 nach rechts und 1 nach oben", ["Steigung 0,5 heißt: 1 nach rechts, 0,5 nach oben."]],
            [f"Berechne das Skalarprodukt von {Vp(f'AP{N}')} und {Vk(2, 1)}. Fasse zusammen.", "§term:2,5x-9", "2(x − 1) + (0,5x − 7) = 2,5x − 9", ["(x − 1) · 2 + (0,5x − 7) · 1"]],
            [f"Für welches x steht [AP{N}] senkrecht auf g?", "§3,6", "2,5x − 9 = 0, also x = 3,6", ["Setz das Skalarprodukt gleich 0."]],
            ["Wie weit ist A von der Geraden g entfernt?", ca(ab4, "LE"), f"P₀(3,6 | 0,8) und AP₀ = (2,6 | −5,2). Die Länge ist √(2,6² + 5,2²) = {g2(ab4)}", ["Berechne zuerst P₀ und dann die Länge des Vektors von A nach P₀."]],
        ], b_kurz),
        A("Rechtwinklige Dreiecke", 11, f"<b>Angabe:</b> A(−3 | 1) und B(7 | 1) sind fest, C{N}(x | −0,5x + 7) wandert auf g.", [
            [f"Welche Koordinaten hat der Vektor {Vp(f'C{N}B')}?", ["*(7 − x | 0,5x − 6)", "(x − 7 | −0,5x + 6)", "(7 − x | −0,5x + 6)", "(7 + x | 0,5x + 8)"], "7 − x und 1 − (−0,5x + 7) = 0,5x − 6", [f"B minus C{N}, mit Klammer um den y-Wert von C{N}"]],
            [f"{Vp(f'C{N}A')} ist (−3 − x | 0,5x − 6). Berechne das Skalarprodukt mit {Vp(f'C{N}B')} und fasse zusammen.", "§term:1,25x²-10x+15", "(−3 − x)(7 − x) + (0,5x − 6)² = x² − 4x − 21 + 0,25x² − 6x + 36 = 1,25x² − 10x + 15", ["(−3 − x)(7 − x) = x² − 4x − 21", "(0,5x − 6)² = 0,25x² − 6x + 36"]],
            [f"Für welche x hat das Dreieck bei C{N} einen rechten Winkel?", "§2;6", "1,25x² − 10x + 15 = 0, also x² − 8x + 12 = 0 und x = 2 oder x = 6", ["Teile die Gleichung durch 1,25."]],
            [f"Für welche x ist der Winkel bei C{N} größer als 90°?", ["*2 < x < 6", "x < 2", "x > 6", "x < 2 oder x > 6"], f"Zwischen C₁ und C₂ liegt C{N} näher an [AB], dort ist der Winkel stumpf. Das Skalarprodukt ist dann negativ.", ["Setz zum Beispiel x = 4 ein: Ist das Skalarprodukt positiv oder negativ?"]],
            ["Wie groß ist die Fläche des Dreiecks ABC₁?", "§25|FE", "C₁(2 | 6): Grundseite 10, Höhe 5, also ½ · 10 · 5 = 25", ["[AB] ist waagrecht. Wie hoch liegt C₁ darüber?"]],
        ], b_recht),
        A("Die Höhe im Dreieck", 11, "<b>Angabe:</b> Dreieck ABC mit A(−3 | 1), B(5 | −1) und C(1 | 7). Die Höhe von A trifft [BC] im Punkt F.", [
            [f"{Vp('BC')} ist (−4 | 8). Welcher kürzere Vektor zeigt in dieselbe Richtung?", ["*(−1 | 2)", "(1 | 2)", "(−2 | 1)", "(2 | −4)"], "(−4 | 8) = 4 · (−1 | 2)", ["Teile beide Koordinaten durch dieselbe positive Zahl."]],
            [f"Die Punkte auf BC sind P{N}(5 − t | −1 + 2t). Welche Koordinaten hat der Vektor {Vp(f'AP{N}')}?", ["*(8 − t | 2t − 2)", "(2 − t | 2t)", "(8 − t | 2t)", "(t − 8 | 2 − 2t)"], "5 − t − (−3) = 8 − t und −1 + 2t − 1 = 2t − 2", ["Spitze minus Fuß. A hat die Koordinaten (−3 | 1)."]],
            [f"Für welches t steht [AP{N}] senkrecht auf BC?", "§2,4", "(8 − t) · (−1) + (2t − 2) · 2 = −8 + t + 4t − 4 = 5t − 12 = 0, also t = 2,4", ["Skalarprodukt mit (−1 | 2) gleich 0 setzen"]],
            ["Welche Koordinaten hat der Punkt F?", "§(2,6|3,8)", "t = 2,4 einsetzen: (5 − 2,4 | −1 + 4,8) = (2,6 | 3,8)", ["Setz t in (5 − t | −1 + 2t) ein."]],
            ["Wie lang ist die Höhe [AF]?", ca(math.dist(A6, F6), "LE"), f"{Vp('AF')} = (5,6 | 2,8), also √(5,6² + 2,8²) = {g2(math.dist(A6, F6))}", ["F minus A, dann Pythagoras"]],
            ["Wie groß ist der Flächeninhalt des Dreiecks?", "§28|FE", f"½ · {U('BC')} · {U('AF')} = ½ · √80 · √39,2 = 28", ["½ · Grundseite · Höhe. [BC] ist √80 lang."]],
        ], b_hoehe),
        A("Parallelogramm und Raute", 11, f"<b>Angabe:</b> In den Parallelogrammen AB{N}CD{N} sind A(−1 | 2) und C(5 | 4) fest. B{N}(x | −0,5x − 1) wandert auf g.", [
            ["Welche Koordinaten hat der Schnittpunkt M der Diagonalen?", "§(2|3)", "M ist die Mitte von [AC]: ((−1 + 5) : 2 | (2 + 4) : 2) = (2 | 3)", ["Die Diagonalen halbieren sich."]],
            ["Für x = 0: Welche Koordinaten hat D?", "§(4|7)", "B(0 | −1). M ist auch die Mitte von [BD], also D = (2 · 2 − 0 | 2 · 3 − (−1)) = (4 | 7)", ["Von B nach M ist es genauso weit wie von M nach D."]],
            [f"Welche Koordinaten hat der Vektor {Vp(f'MB{N}')}?", ["*(x − 2 | −0,5x − 4)", "(x − 2 | −0,5x + 2)", "(x + 2 | −0,5x − 4)", "(2 − x | −0,5x − 4)"], "x − 2 und −0,5x − 1 − 3 = −0,5x − 4", [f"B{N} minus M"]],
            ["Für welches x ist das Parallelogramm eine Raute?", "§4", f"{Vp('AC')} = (6 | 2). 6(x − 2) + 2(−0,5x − 4) = 5x − 20 = 0, also x = 4", ["Bei einer Raute stehen die Diagonalen senkrecht aufeinander.", f"{Vp('AC')} ∘ {Vp(f'MB{N}')} = 0"]],
            ["Welchen Flächeninhalt hat diese Raute?", "§40|FE", f"{U('AC')} = √40 und {U('BD')} = 2 · √(2² + 6²) = 2 · √40, also ½ · √40 · 2 · √40 = 40", ["A = ½ · e · f", "B(4 | −3): Wie lang ist [MB]?"]],
        ], b_par),
        A("Punkte mit Winkel φ", 14, f"<b>Angabe:</b> A(0 | 0) und B(6 | 0) sind fest. C{N}(4 · cos φ | 2 · sin² φ + 1) wandert, φ liegt zwischen 0° und 180°.", [
            ["Welche Koordinaten hat C<sub>1</sub> für φ = 60°?", "§(2|2,5)", "4 · 0,5 = 2 und 2 · 0,75 + 1 = 2,5, also (2 | 2,5)", ["cos 60° = 0,5 und sin² 60° = 0,75"]],
            [f"Wie groß ist der Winkel BAC<sub>1</sub> für φ = 60°?", ca(atan(1.25), "°"), f"[AB] liegt auf der x-Achse: tan = 2,5 : 2, also {g2(atan(1.25))}°", ["C<sub>1</sub>(2 | 2,5) und A(0 | 0): y durch x"]],
            [f"Berechne das Skalarprodukt von {Vp('AB')} und {Vp(f'AC{N}')}.", ["*24 · cos φ", "24 · cos φ + 2 · sin² φ + 1", "10 · cos φ", "24 · sin² φ"], "6 · 4 · cos φ + 0 · (2 · sin² φ + 1) = 24 · cos φ", [f"{Vp('AB')} = (6 | 0)"]],
            ["Für welchen Winkel φ hat das Dreieck bei A einen rechten Winkel?", "§90|°", "24 · cos φ = 0, also cos φ = 0 und φ = 90°", ["Setz das Skalarprodukt gleich 0."]],
            ["Wie groß ist die Fläche der Dreiecke in Abhängigkeit von φ?", ["*6 · sin² φ + 3", "12 · sin² φ + 6", "6 · sin² φ + 1", "12 · cos φ"], "½ · 6 · (2 · sin² φ + 1) = 6 · sin² φ + 3", [f"[AB] ist die Grundseite, die y-Koordinate von C{N} die Höhe."]],
            ["Für welche φ ist die Fläche 4,5 FE groß? Gib beide an.", "§30;150|°", "6 · sin² φ = 1,5, also sin² φ = 0,25 und sin φ = 0,5. Damit φ = 30° oder φ = 150°", ["Löse nach sin² φ auf und zieh die Wurzel.", "Zu sin φ = 0,5 gehören zwei Winkel."]],
            [f"Auf welcher Kurve liegen alle Punkte C{N}?", "§y=-0,125x²+3", "x = 4 · cos φ, also cos² φ = x² : 16 und sin² φ = 1 − x² : 16. Damit y = 2 · (1 − x² : 16) + 1 = −0,125x² + 3", ["cos φ = x : 4. Und sin² φ = 1 − cos² φ", "y = 2 · (1 − x² : 16) + 1"]],
        ], b_phi),
        A("Ein Drachenviereck", 13, "<b>Angabe:</b> [AC] ist die Symmetrieachse des Drachenvierecks ABCD mit A(−1 | −2), B(5 | −4) und C(9 | 3). M ist der Schnittpunkt der Diagonalen.", [
            [f"{Vp('AC')} ist (10 | 5). Auf AC liegen die Punkte (−1 + 2t | −2 + t). Für welches t liegt der Punkt genau in M?", "§2", f"{Vp('BM')} = (−6 + 2t | 2 + t) muss senkrecht auf (2 | 1) stehen: −12 + 4t + 2 + t = 5t − 10 = 0, also t = 2", ["Die Diagonalen stehen senkrecht aufeinander.", "(−6 + 2t) · 2 + (2 + t) · 1 = 0"]],
            ["Welche Koordinaten hat M?", "§(3|0)", "t = 2 einsetzen: (−1 + 4 | −2 + 2) = (3 | 0)", ["Setz t in (−1 + 2t | −2 + t) ein."]],
            ["Welche Koordinaten hat die Ecke D?", "§(1|4)", "M ist die Mitte von [BD]: D = (2 · 3 − 5 | 2 · 0 − (−4)) = (1 | 4)", ["Die Achse [AC] halbiert [BD]. Von B nach M ist es so weit wie von M nach D."]],
            ["Wie groß ist der Flächeninhalt des Drachenvierecks?", "§50|FE", f"{U('AC')} = √125 und {U('BD')} = √80. ½ · √125 · √80 = ½ · √{de(10000)} = 50", ["A = ½ · e · f. Berechne beide Diagonalen."]],
            ["Wie groß ist der Winkel BAD?", "§90|°", f"{Vp('AB')} = (6 | −2) und {Vp('AD')} = (2 | 6): 12 − 12 = 0, also 90°", ["Beide Vektoren beginnen bei A. Berechne zuerst das Skalarprodukt."]],
            ["Wie groß ist der Winkel DCB?", ca(c9, "°"), f"{Vp('CB')} = (−4 | −7) und {Vp('CD')} = (−8 | 1): cos = 25 : (√65 · √65) = {de(25 / 65, 4)}, also {g2(c9)}°", ["Beide Vektoren beginnen bei C.", "Skalarprodukt: −4 · (−8) + (−7) · 1"]],
        ], b_drach),
        A("Gibt es ein Rechteck?", 13, f"<b>Angabe:</b> Wieder die Parallelogramme AB{N}CD{N} mit A(−1 | 2), C(5 | 4), M(2 | 3) und B{N}(x | −0,5x − 1).", [
            [f"Berechne {U('MA')}².", "§10", "(−3)² + (−1)² = 10", ["M minus A oder A minus M"]],
            [f"Berechne {U(f'MB{N}')}² in Abhängigkeit von x und fasse zusammen.", "§term:1,25x²+20", "(x − 2)² + (0,5x + 4)² = x² − 4x + 4 + 0,25x² + 4x + 16 = 1,25x² + 20", ["(x − 2)² + (−0,5x − 4)²"]],
            ["Kann eines der Parallelogramme ein Rechteck sein?", ["ja, eines", "ja, zwei", "*nein, keines"], "Beim Rechteck sind beide Diagonalen gleich lang. 1,25x² + 20 ist mindestens 20, für ein Rechteck müsste es 10 sein.", ["Bei einem Rechteck sind beide Diagonalen gleich lang.", "Wie klein kann 1,25x² + 20 werden?"]],
            [f"Für welches x ist die Diagonale [B{N}D{N}] am kürzesten?", "§0", "1,25x² + 20 ist am kleinsten, wenn x = 0 ist.", ["Ein Quadrat wird nie negativ."]],
            [f"Wie lang ist [B{N}D{N}] dann?", ca(2 * W(20), "LE"), f"{U('MB')} = √20, also {U('BD')} = 2 · √20 = {g2(2 * W(20))}", [f"{U('MB')}² = 20. Die ganze Diagonale ist doppelt so lang wie [MB]."]],
            ["Für x = 4 ist das Parallelogramm eine Raute mit B(4 | −3). Wie groß ist der Winkel CBA?", ca(wb, "°"), f"{Vp('BA')} = (−5 | 5) und {Vp('BC')} = (1 | 7): cos = 30 : (√50 · √50) = 0,6, also {g2(wb)}°", ["Beide Vektoren beginnen bei B(4 | −3)."]],
        ], b_par),
    ],
)

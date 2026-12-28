# Mathematik I, Kachel 3: Figuren zwischen zwei Graphen
from gemeinsam import *

lg = lambda x: log(2, x)  # noqa: E731

# ---------- Bilder ----------
f1, g1 = lambda x: 2 ** (x - 1) + 2, lambda x: 0.5 * x - 1
k = Koord(-4, 5, -4, 8, u=30)
k.f(f1, name="f", bei=3.15, dx=-16).f(g1, ROT, name="g", bei=4.5, dy=22)
for x, n, c in ((1, "1", ORANGE), (3, "2", GRUEN)):
    k.s((x, f1(x)), (x, g1(x)), c=c, w=5).p(x, f1(x), f"P_{n}", -4 if x == 1 else 20, -11 if x == 1 else 8).p(x, g1(x), f"Q_{n}", 6 if x == 1 else -20, 22 if x == 1 else -6)
b_stab = k.bild("m1-3d", "Oben der Graph f, der immer steiler steigt, unten die Gerade g. Dazwischen zwei senkrechte Strecken bei x = 1 und x = 3.")

p2, g2_ = lambda x: 0.5 * x * x - 2 * x + 6, lambda x: -x + 1
k = Koord(-3, 7, -4, 9, u=28)
k.f(p2, name="p", bei=4.75, dx=16).f(g2_, ROT, name="g", bei=-2.6, dy=-13)
x = 2
k.s((x, p2(x)), (x, g2_(x)), (x + 4, 1.5), zu=True, f="#ffd21f55", c=ORANGE, w=3).p(x, p2(x), "C_1", -4, -12).p(x, g2_(x), "A_1", -8, 22).p(x + 4, 1.5, "B_1", 4, -12)
b_dreh = k.bild("m1-3e", "Parabel p über der fallenden Geraden g, dazwischen das Dreieck A1B1C1 mit einer senkrechten Seite bei x = 2 und der Ecke B1, die 4 Einheiten weiter rechts liegt")

p_, g_ = lambda x: 0.25 * x * x - x + 5, lambda x: 0.5 * x - 1
k = Koord(-2, 9, -3, 8, u=31)
k.f(p_, name="p", bei=-1.1, dx=20, dy=-2, b=6.6).f(g_, ROT, name="g", bei=8.2, dy=-16)
x = 1
k.s((x, g_(x)), (x + 3, g_(x) + 2), (x, p_(x)), zu=True, f="#ffe9a8aa", c=ORANGE, w=3).p(x, g_(x), "A_1", -4, 20).p(x + 3, g_(x) + 2, "B_1", 18, 14).p(x, p_(x), "C_1", 4, -12)
b_a = k.bild("m1-3a", "Nach oben geöffnete Parabel p, darunter die steigende Gerade g. Das Dreieck A1 B1 C1 hat eine senkrechte Seite von g nach p, die Ecke B1 liegt rechts davon.")

f_, h_ = lambda x: lg(x + 4) - 2, lambda x: 2 ** (x - 2) + 3
gl(f_(4), 1), gl(h_(4), 7)
k = Koord(-4, 7, -4, 8, u=30)
k.f(f_, ROT, a=-3.93, name="f", bei=6.4, dy=20).f(h_, name="h", bei=-3, dy=-12)
k.s((4, 1), (6, 4), (4, 7), (2, 4), zu=True, f="#cfe8f8aa", c=LILA, w=3).p(4, 1, "A_1", 14, 18).p(6, 4, "B_1", 14, 18).p(4, 7, "C_1", -18, -4).p(2, 4, "D_1", -18, 14)
b_b = k.bild("m1-3b", "Oben der Graph h, unten der Graph f. Dazwischen liegt die Raute A1 B1 C1 D1. Die Ecke A1 liegt auf f, C1 liegt senkrecht darüber auf h.")

f5, g5 = lambda x: 2 ** x + 1, lambda x: 0.5 * x - 3
k = Koord(-3, 8, -5, 8, u=29)
k.f(f5, name="f", bei=2.55, dx=-17).f(g5, ROT, name="g", bei=-2.2, dy=-12)
x = 1
k.s((x, g5(x)), (x + 4, g5(x) + 1), (x + 4, f5(x) + 1), (x, f5(x)), zu=True, f="#7fdc4a55", c=GRUEN, w=3)
k.p(x, g5(x), "A_1", -4, 21).p(x + 4, g5(x) + 1, "B_1", 6, 22).p(x + 4, f5(x) + 1, "C_1", 14, -8).p(x, f5(x), "D_1", -16, -6)
b_par = k.bild("m1-3f", "Oben der Graph f, unten die Gerade g. Dazwischen das Parallelogramm A1B1C1D1 mit den Ecken A1 auf g und D1 auf f.")

k = Koord(-3, 7, -1, 7, u=36)
x = 2
k.f(lambda x: 0.5 * x * x + 1, "#8b969b", w=2.4, e=STRICH, a=-3, b=3.4).s((1, 0), (x + 2, 1), (x, 3), zu=True, f="#cfe8f8aa", c=BLAU, w=3)
k.p(1, 0, "A", -4, 34).p(x + 2, 1, "B_n", 18, 4).p(x, 3, "C_n", -18, -4)
b_vek = k.bild("m1-3g", "Dreieck mit der festen Ecke A(1 | 0) und den wandernden Ecken Bn und Cn. Cn liegt auf einer gestrichelten Parabel.")

p7, g7 = lambda x: 0.25 * x * x + 2, lambda x: x - 3
k = Koord(-4, 7, -4, 8, u=30)
k.f(p7, name="p", bei=-3.3, dx=17).f(g7, ROT, name="g", bei=6.3, dy=22)
x = 0
k.s((x, g7(x)), (x + 2, p7(x) - 2), (x, p7(x)), (x - 2, p7(x) - 2), zu=True, f="#ffd21f55", c=ORANGE, w=3)
k.p(x, g7(x), "A_1", 18, 14).p(x + 2, p7(x) - 2, "B_1", 14, -10).p(x, p7(x), "C_1", 16, -9).p(x - 2, p7(x) - 2, "D_1", -14, -9).p(x, p7(x) - 2, "M_1", 17, -8, r=4)
b_drach = k.bild("m1-3h", "Parabel p über der Geraden g. Dazwischen das Drachenviereck A1B1C1D1 für x = 0: C1 liegt auf p, A1 auf g, B1 und D1 liegen 2 Einheiten rechts und links.")

r_, t_ = lambda x: 6 / (x + 1) + 1, lambda x: -0.5 * x - 2
k = Koord(-2, 8, -7, 8, u=27)
k.f(r_, a=-0.17, name="r", bei=6.6, dy=-14).f(t_, ROT, name="t", bei=6.6, dy=-13).s((-1, -7), (-1, 8), c=BLAU, w=2, e=STRICH).s((-2, 1), (8, 1), c=BLAU, w=2, e=STRICH).s((2, r_(2)), (2, t_(2)), c=ORANGE, w=4).p(2, 3, "P_1", 14, -8).p(2, -3, "Q_1", 16, 18)
b_c = k.bild("m1-3c", "Oben der Graph r, eine Hyperbel mit zwei gestrichelten Asymptoten. Unten die fallende Gerade t. Die Strecke P1 Q1 verläuft senkrecht dazwischen.")

f9, g9 = lambda x: lg(x + 2) + 3, lambda x: -lg(x + 2) - 1
k = Koord(-3, 7, -5, 7, u=30)
k.f(f9, a=-1.99, name="f", bei=5.6, dy=-12).f(g9, ROT, a=-1.97, name="g", bei=5.6, dy=22).s((-2, -5), (-2, 7), c="#5b6469", w=2, e=STRICH)
x = 2
k.s((x, f9(x)), (x, g9(x)), (x + 3, 1), zu=True, f="#8ed6f855", c=LILA, w=3).p(x, f9(x), "P_1", -6, -12).p(x, g9(x), "Q_1", -6, 22).p(x + 3, 1, "R_1", 17, -6)
b_log = k.bild("m1-3i", "Der steigende Graph f und der fallende Graph g mit derselben Asymptote x = −2. Dazwischen das Dreieck P1Q1R1 für x = 2.")

k = Koord(-3, 7, -4, 7, u=33)
k.f(lambda x: 0.5 * x - 2, ROT, w=3, name="g", bei=6.2, dy=22).f(lambda x: -0.5 * x + 5.5, GRUEN, w=3, name="h", bei=6.2, dy=-11)
x = 2
k.s((-2, 1), (x, 0.5 * x - 2), (x + 1, -0.5 * x + 5), zu=True, f="#ffd21f55", c=ORANGE, w=3).p(-2, 1, "A", -13, 14).p(x, 0.5 * x - 2, "B_1", 6, 22).p(x + 1, -0.5 * x + 5, "C_1", 6, -12)
b_frei = k.bild("m1-3j", "Dreieck AB1C1 mit A(−2 | 1). B1 liegt auf der steigenden Geraden g, C1 auf der fallenden Geraden h.")

# ---------- Rechnen ----------
w3 = 2 * atan(2 / 1.625)
gl(p_(3) - g_(3), 3.75), gl(r_(2) - t_(2), 6), gl(r_(3) - t_(3), 6)
fl = lambda A_, Bq, C: abs((Bq[0] - A_[0]) * (C[1] - A_[1]) - (C[0] - A_[0]) * (Bq[1] - A_[1])) / 2  # noqa: E731
for x in (0, 1, 2, 3.7):
    gl(fl((1, 0), (x + 2, 1), (x, 0.5 * x * x + 1)), 0.25 * x ** 3 + 0.25 * x * x + 1)
    gl(fl((-2, 1), (x, 0.5 * x - 2), (x + 1, -0.5 * x + 5)), -0.5 * x * x + 2.25 * x + 8.5)
    gl(p7(x) - g7(x), 0.25 * x * x - x + 5)
    gl(f9(x) - g9(x), 2 * lg(x + 2) + 4)
wA = atan(4)
gl(acos((4 * 0 + 1 * 1) / W(17)), wA)

kachel(
    "mathe-1/3-figuren-zwischen-graphen",
    titel="Figuren zwischen Graphen",
    bild="bilder/pruefung/k-m1-3.svg",
    info="Längen, Flächen und Extremwerte in Abhängigkeit von x",
    material=TR,
    start="Auf zwei Graphen wandern Punkte. Dazwischen entstehen Dreiecke und Rauten, die sich mit x verändern. Du findest die kleinste Fläche und besondere Figuren.",
    wissen=dict(
        bild="m1-3a.svg",
        alt="Parabel p und Gerade g mit dem Dreieck A1B1C1, das eine senkrechte Seite hat",
        text=[
            "<b>Zwei Punkte übereinander:</b> Der Abstand ist der obere y-Wert minus der untere y-Wert. Setz um den unteren Term eine Klammer.",
            "<b>Dreieck mit senkrechter Seite:</b> A = ½ · senkrechte Seite · waagrechter Abstand der dritten Ecke",
            "<b>Raute und Drachenviereck:</b> A = ½ · e · f mit den Diagonalen e und f",
            f"<b>Fläche mit Vektoren:</b> Mit {Vk('a', 'b')} und {Vk('c', 'd')} gilt A = ½ · (a · d − c · b).",
            "<b>Kleinster oder größter Wert:</b> Den quadratischen Term in die Scheitelform bringen. Zum Beispiel ist 0,5(x − 2)² + 7 am kleinsten für x = 2, der kleinste Wert ist 7.",
        ],
    ),
    reihen=[
        A("Senkrechte Strecken", 9, f"<b>Angabe:</b> P{N} liegt auf f: y = 2<sup>x − 1</sup> + 2, Q{N} senkrecht darunter auf g: y = 0,5x − 1.", [
            ["Für x = 1: Wie lang ist [P<sub>1</sub>Q<sub>1</sub>]?", "§3,5|LE", "f: 2⁰ + 2 = 3. g: 0,5 − 1 = −0,5. Länge: 3 − (−0,5) = 3,5", ["Setz x = 1 in beide Gleichungen ein.", "Oberer y-Wert minus unterer y-Wert"]],
            ["Für x = 3: Wie lang ist [P<sub>2</sub>Q<sub>2</sub>]?", "§5,5|LE", "f: 2² + 2 = 6. g: 1,5 − 1 = 0,5. Länge: 6 − 0,5 = 5,5", ["Setz x = 3 in beide Gleichungen ein."]],
            ["Für x = −1: Wie lang ist die Strecke?", "§3,75|LE", "f: 2⁻² + 2 = 2,25. g: −0,5 − 1 = −1,5. Länge: 2,25 − (−1,5) = 3,75", ["2⁻² = 1/4"]],
            [f"Wie lang ist [P{N}Q{N}] in Abhängigkeit von x?", ["*2^(x − 1) − 0,5x + 3", "2^(x − 1) − 0,5x + 1", "2^(x − 1) + 0,5x + 1", "0,5x − 3 − 2^(x − 1)"], "2<sup>x − 1</sup> + 2 − (0,5x − 1) = 2<sup>x − 1</sup> − 0,5x + 3", ["Oben minus unten. Beim Auflösen der Klammer wird aus −(… − 1) ein + 1."]],
            ["Welche Gerade ist die Asymptote des Graphen zu f?", ["y = −1", "x = 1", "*y = 2", "y = 0"], "2<sup>x − 1</sup> wird für kleine x fast 0. Dann bleibt y = 2 übrig.", ["Was passiert mit 2<sup>x − 1</sup>, wenn x sehr klein wird?"]],
        ], b_stab),
        A("Dreiecke mit fester Höhe", 10, f"<b>Angabe:</b> C{N} liegt auf p: y = 0,5x² − 2x + 6, A{N} senkrecht darunter auf g: y = −x + 1. B{N} liegt immer 4 LE rechts von der Strecke [A{N}C{N}].", [
            ["Für x = 2: Wie lang ist [A<sub>1</sub>C<sub>1</sub>]?", "§5|LE", "p: 2 − 4 + 6 = 4. g: −2 + 1 = −1. Länge: 4 − (−1) = 5", ["Setz x = 2 in beide Gleichungen ein."]],
            [f"Wie lang ist [A{N}C{N}] in Abhängigkeit von x?", "§term:0,5x²-x+5", "0,5x² − 2x + 6 − (−x + 1) = 0,5x² − x + 5", ["Oben minus unten, mit Klammer um den unteren Term"]],
            ["Für welches x ist die Strecke am kürzesten?", "§1", "0,5(x² − 2x) + 5 = 0,5(x − 1)² + 4,5, also x = 1", ["Bring den Term in die Scheitelform."]],
            ["Wie groß ist die Fläche der Dreiecke in Abhängigkeit von x?", "§term:x²-2x+10", "½ · (0,5x² − x + 5) · 4 = x² − 2x + 10", ["½ · Grundseite · 4 heißt: mal 2"]],
            ["Für welche x ist die Fläche 13 FE groß? Gib beide Werte an.", "§-1;3", "x² − 2x + 10 = 13, also x² − 2x − 3 = 0 und x = −1 oder x = 3", ["Bring alles auf eine Seite und löse die quadratische Gleichung."]],
        ], b_dreh),
        A("Rauten zwischen zwei Kurven", 10, f"<b>Angabe:</b> A{N} liegt auf f: y = log₂ (x + 4) − 2, C{N} senkrecht darüber auf h: y = 2<sup>x − 2</sup> + 3. In den Rauten A{N}B{N}C{N}D{N} ist {U(f'B{N}D{N}')} = 4 LE.", [
            ["Für x = 4: Wie lang ist die senkrechte Diagonale?", "§6|LE", "C(4 | 7) und A(4 | 1), also 7 − 1 = 6", ["h: 2² + 3 und f: log₂ 8 − 2"]],
            ["Wie groß ist die Fläche dieser Raute?", "§12|FE", "½ · 6 · 4 = 12", ["A = ½ · e · f"]],
            ["Welche Koordinaten hat die rechte Ecke B₁?", "§(6|4)", "Der Mittelpunkt ist (4 | 4). Von dort geht es 2 nach rechts: (6 | 4)", ["Die Diagonalen halbieren sich. Wo ist die Mitte zwischen A₁ und C₁?"]],
            [f"Wie lang ist [A{N}C{N}] in Abhängigkeit von x?", ["*2^(x − 2) − log₂ (x + 4) + 5", "2^(x − 2) − log₂ (x + 4) + 1", "2^(x − 2) + log₂ (x + 4) + 1", "log₂ (x + 4) − 2^(x − 2) − 5"], "2<sup>x − 2</sup> + 3 − (log₂ (x + 4) − 2) = 2<sup>x − 2</sup> − log₂ (x + 4) + 5", ["Oben minus unten. Achte auf das Minus vor der Klammer."]],
            ["Für x = 0: Wie groß ist der Winkel bei A?", ca(w3, "°"), f"A(0 | 0) und C(0 | 3,25). Die halben Diagonalen sind 1,625 und 2 lang: tan (½α) = 2 : 1,625, also α = {g2(w3)}°", ["Die Diagonale halbiert den Winkel und steht senkrecht auf der anderen.", "tan (½α) = halbe waagrechte Diagonale : halbe senkrechte Diagonale"]],
        ], b_b),
        A("Dreiecke unter der Parabel", 13, f"<b>Angabe:</b> A{N} liegt auf g: y = 0,5x − 1. C{N} liegt senkrecht darüber auf p: y = 0,25x² − x + 5. Außerdem gilt immer {Vp(f'A{N}B{N}')} = {Vk(3, 2)}.", [
            [f"Für x = 0: Wie lang ist die Strecke [A{N}C{N}]?", "§6|LE", "A(0 | −1) und C(0 | 5), also 5 − (−1) = 6", ["Setz x = 0 in beide Gleichungen ein."]],
            [f"Wie lang ist [A{N}C{N}] in Abhängigkeit von x? Fasse zusammen.", "§term:0,25x²-1,5x+6", "0,25x² − x + 5 − (0,5x − 1) = 0,25x² − 1,5x + 6", ["Oben minus unten: 0,25x² − x + 5 − (0,5x − 1)", "Beim Auflösen der Klammer wird aus −(… − 1) ein + 1."]],
            ["Für x = 2: Welche Koordinaten hat die Ecke B?", "§(5|2)", "A(2 | 0) und B = (2 + 3 | 0 + 2) = (5 | 2)", ["Zuerst A ausrechnen, dann den Vektor addieren."]],
            ["Wie groß ist die Fläche der Dreiecke in Abhängigkeit von x?", "§term:0,375x²-2,25x+9", "½ · (0,25x² − 1,5x + 6) · 3 = 0,375x² − 2,25x + 9", [f"Die senkrechte Seite ist die Grundseite. B{N} liegt immer 3 weiter rechts.", "½ · 3 = 1,5. Multipliziere jeden Teil damit."]],
            ["Für welches x ist die Fläche am kleinsten?", "§3", "0,25x² − 1,5x + 6 = 0,25(x − 3)² + 3,75, also x = 3", ["Klammere 0,25 aus: 0,25(x² − 6x) + 6", "Ergänze in der Klammer 9."]],
            ["Wie groß ist die kleinste Fläche?", ca(5.625, "FE"), "½ · 3,75 · 3 = 5,625, gerundet 5,63", ["Die kleinste senkrechte Seite ist 3,75 lang."]],
            [f"Für welche x sind die Dreiecke gleichschenklig mit der Basis [A{N}C{N}]? Es gibt zwei Lösungen.", "§2;4", f"B{N} muss auf halber Höhe liegen: 2 = ½ · (0,25x² − 1,5x + 6), also 0,25(x − 3)² + 3,75 = 4. Damit (x − 3)² = 1 und x = 2 oder x = 4.", [f"B{N} liegt immer 2 höher als A{N}. Bei einem gleichschenkligen Dreieck ist das genau die Hälfte der Basis.", "Die Basis muss 4 lang sein."]],
        ], b_a),
        A("Parallelogramme", 13, f"<b>Angabe:</b> A{N} liegt auf g: y = 0,5x − 3, D{N} senkrecht darüber auf f: y = 2<sup>x</sup> + 1. In den Parallelogrammen A{N}B{N}C{N}D{N} gilt immer {Vp(f'A{N}B{N}')} = {Vk(4, 1)}.", [
            ["Für x = 1: Wie lang ist [A<sub>1</sub>D<sub>1</sub>]?", "§5,5|LE", "f: 2 + 1 = 3. g: 0,5 − 3 = −2,5. Länge: 3 − (−2,5) = 5,5", ["Setz x = 1 in beide Gleichungen ein."]],
            ["Welche Koordinaten hat die Ecke C<sub>1</sub>?", "§(5|4)", "D₁(1 | 3), dazu der Vektor (4 | 1): C₁(5 | 4)", [f"{Vp('DC')} ist derselbe Vektor wie {Vp('AB')}."]],
            ["Wie groß ist die Fläche des Parallelogramms für x = 1?", "§22|FE", "Grundseite 5,5, Höhe 4 (waagrechter Abstand): 5,5 · 4 = 22", ["Nimm die senkrechte Seite als Grundseite. Wie weit rechts liegt die Gegenseite?"]],
            [f"Wie groß ist die Fläche in Abhängigkeit von x?", ["*4 · 2^x − 2x + 16", "4 · 2^x + 2x − 8", "2^x − 0,5x + 4", "4 · 2^x − 0,5x + 4"], "Länge: 2<sup>x</sup> + 1 − (0,5x − 3) = 2<sup>x</sup> − 0,5x + 4. Mal 4: 4 · 2<sup>x</sup> − 2x + 16", ["Zuerst die Länge der senkrechten Seite, dann mal 4"]],
            [f"Wie groß ist der Winkel B{N}A{N}D{N}?", ca(wA, "°"), f"[A{N}D{N}] ist senkrecht, {Vp('AB')} = (4 | 1): tan = 4 : 1, also {g2(wA)}°. Er ist bei allen Parallelogrammen gleich.", ["Der Winkel liegt zwischen der senkrechten Seite und dem Vektor (4 | 1).", "tan = waagrecht : senkrecht"]],
            [f"Auf welcher Kurve liegen alle Punkte C{N}?", "§y=2^(x-4)+2", f"C{N}(x + 4 | 2<sup>x</sup> + 2). x′ = x + 4, also x = x′ − 4 und y = 2<sup>x′ − 4</sup> + 2", [f"C{N} hat die Koordinaten (x + 4 | 2<sup>x</sup> + 1 + 1).", "Der Graph zu f wird um 4 nach rechts und 1 nach oben verschoben."]],
        ], b_par),
        A("Fläche mit Vektoren", 11, f"<b>Angabe:</b> A(1 | 0) ist fest. B{N}(x + 2 | 1) und C{N}(x | 0,5x² + 1) wandern.", [
            [f"Welche Koordinaten hat der Vektor {Vp(f'AB{N}')}?", ["*(x + 1 | 1)", "(x + 3 | 1)", "(x + 1 | −1)", "(x − 1 | 1)"], "x + 2 − 1 = x + 1 und 1 − 0 = 1", ["Spitze minus Fuß"]],
            [f"Wie groß ist die Fläche der Dreiecke AB{N}C{N}? Fasse so weit wie möglich zusammen.", "§term:0,25x³+0,25x²+1", "½ · ((x + 1)(0,5x² + 1) − (x − 1) · 1) = ½ · (0,5x³ + 0,5x² + x + 1 − x + 1) = 0,25x³ + 0,25x² + 1", [f"{Vp(f'AC{N}')} = (x − 1 | 0,5x² + 1)", "A = ½ · (a · d − c · b)"]],
            ["Wie groß ist die Fläche für x = 2?", "§4|FE", "0,25 · 8 + 0,25 · 4 + 1 = 4", ["Setz x = 2 ein."]],
            [f"Welche Koordinaten hat der Mittelpunkt M{N} der Strecke [B{N}C{N}]?", ["*(x + 1 | 0,25x² + 1)", "(x + 1 | 0,5x² + 2)", "(2x + 2 | 0,5x² + 2)", "(x + 2 | 0,25x² + 1)"], "x: (x + 2 + x) : 2 = x + 1. y: (1 + 0,5x² + 1) : 2 = 0,25x² + 1", ["Addiere die Koordinaten und teile durch 2."]],
            [f"Auf welcher Kurve liegen alle Mittelpunkte M{N}?", "§y=0,25(x-1)²+1", "x′ = x + 1, also x = x′ − 1. Eingesetzt: y = 0,25(x′ − 1)² + 1", ["Löse x′ = x + 1 nach x auf und setz das in die y-Koordinate ein."]],
        ], b_vek),
        A("Drachenvierecke", 13, f"<b>Angabe:</b> C{N} liegt auf p: y = 0,25x² + 2, A{N} senkrecht darunter auf g: y = x − 3. [A{N}C{N}] ist die Symmetrieachse der Drachenvierecke A{N}B{N}C{N}D{N}. Der Schnittpunkt M{N} der Diagonalen liegt 2 LE unter C{N}, und {U(f'B{N}D{N}')} = 4 LE.", [
            [f"Wie lang ist [A{N}C{N}] in Abhängigkeit von x?", "§term:0,25x²-x+5", "0,25x² + 2 − (x − 3) = 0,25x² − x + 5", ["Oben minus unten, mit Klammer um den unteren Term"]],
            [f"Wie lang ist [A{N}C{N}] mindestens?", "§4|LE", "0,25(x − 2)² + 4: Der kleinste Wert ist 4, für x = 2.", ["Bring den Term in die Scheitelform."]],
            ["Wie groß ist die Fläche der Drachenvierecke in Abhängigkeit von x?", "§term:0,5x²-2x+10", "½ · (0,25x² − x + 5) · 4 = 0,5x² − 2x + 10", ["A = ½ · e · f"]],
            ["Für welche x ist die Fläche 10 FE groß? Gib beide Werte an.", "§0;4", "0,5x² − 2x = 0, also 0,5x(x − 4) = 0. Damit x = 0 oder x = 4", ["Setz den Term gleich 10 und klammere x aus."]],
            [f"Wie groß ist der Winkel bei C{N}?", "§90|°", f"Von M{N} sind es 2 LE bis C{N} und 2 LE bis B{N}: halber Winkel 45°, ganzer Winkel 90°. Er ist immer gleich.", [f"Schau auf das rechtwinklige Dreieck M{N}B{N}C{N}. Beide Katheten sind bekannt."]],
            ["Für welches x ist das Drachenviereck ein Quadrat?", "§2", f"Dann muss M{N} die Strecke [A{N}C{N}] halbieren, sie ist also 4 LE lang. Das ist nur für x = 2 so.", ["Beim Quadrat sind beide Diagonalen gleich lang und halbieren sich."]],
        ], b_drach),
        A("Unter der Hyperbel", 13, f"<b>Angabe:</b> P{N} liegt auf r: y = {B(6, 'x + 1')} + 1 (für x > −1). Q{N} liegt senkrecht darunter auf t: y = −0,5x − 2.", [
            ["Welche Asymptoten hat der Graph zu r?", ["*x = −1 und y = 1", "x = 1 und y = −1", "x = 1 und y = 1", "x = −1 und y = 6"], "Der Nenner wird bei x = −1 null. Für große x bleibt y = 1.", ["Für welches x wird der Nenner 0?"]],
            [f"Für x = 2: Wie lang ist [P{N}Q{N}]?", "§6|LE", "P(2 | 3) und Q(2 | −3), also 6", ["Setz x = 2 in beide Gleichungen ein."]],
            ["Für x = 5: Wie lang ist die Strecke dann?", "§6,5|LE", "P(5 | 2) und Q(5 | −4,5), also 6,5", ["6 : 6 + 1 und −2,5 − 2"]],
            [f"Wie lang ist [P{N}Q{N}] in Abhängigkeit von x?", ["*6 : (x + 1) + 0,5x + 3", "6 : (x + 1) − 0,5x − 1", "6 : (x + 1) + 0,5x − 1", "6 : (x + 1) − 0,5x + 3"], "6 : (x + 1) + 1 − (−0,5x − 2) = 6 : (x + 1) + 0,5x + 3", ["Oben minus unten, mit Klammer um den unteren Term"]],
            [f"Für zwei Werte von x ist [P{N}Q{N}] genau 6 LE lang. Welche?", "§2;3", "6 : (x + 1) + 0,5x + 3 = 6. Mit (x + 1) malnehmen: 6 + 0,5x(x + 1) = 3(x + 1), also x² − 5x + 6 = 0 und x = 2 oder x = 3.", ["Bring die 3 auf die andere Seite und multipliziere mit (x + 1).", "x² − 5x + 6 = 0"]],
            [f"R{N} liegt immer 4 LE rechts von der Strecke [P{N}Q{N}]. Wie groß ist die Fläche des Dreiecks P{N}Q{N}R{N} für x = 5?", "§13|FE", "½ · 6,5 · 4 = 13", ["Die Strecke ist die Grundseite, 4 ist die Höhe."]],
        ], b_c),
        A("Zwei Logarithmen", 13, f"<b>Angabe:</b> P{N} liegt auf f: y = log₂ (x + 2) + 3, Q{N} senkrecht darunter auf g: y = −log₂ (x + 2) − 1. R{N} liegt 3 LE rechts von [P{N}Q{N}] auf halber Höhe.", [
            ["Für x = 2: Wie lang ist [P<sub>1</sub>Q<sub>1</sub>]?", "§8|LE", "f: log₂ 4 + 3 = 5. g: −log₂ 4 − 1 = −3. Länge: 5 − (−3) = 8", ["log₂ 4 = 2"]],
            [f"Wie lang ist [P{N}Q{N}] in Abhängigkeit von x?", ["*2 · log₂ (x + 2) + 4", "2 · log₂ (x + 2) + 2", "4", "log₂ (2x + 4) + 4"], "log₂ (x + 2) + 3 − (−log₂ (x + 2) − 1) = 2 · log₂ (x + 2) + 4", ["Oben minus unten. Minus mal minus wird plus."]],
            ["Für welches x ist die Strecke 10 LE lang?", "§6", "2 · log₂ (x + 2) = 6, also log₂ (x + 2) = 3 und x + 2 = 8. Damit x = 6", ["Zuerst − 4, dann durch 2."]],
            ["Für welches x fallen P und Q zusammen?", "§-1,75", "2 · log₂ (x + 2) = −4, also log₂ (x + 2) = −2 und x + 2 = ¼. Damit x = −1,75", ["Dann ist die Strecke 0 lang.", "log₂ (x + 2) = −2 heißt x + 2 = 2⁻²"]],
            ["Welchen Flächeninhalt hat das Dreieck P<sub>1</sub>Q<sub>1</sub>R<sub>1</sub> für x = 2?", "§12|FE", "½ · 8 · 3 = 12", ["½ · Grundseite · Höhe. Die Höhe ist 3."]],
            [f"Für welches x hat das Dreieck bei R{N} einen rechten Winkel?", "§0", f"Dann ist die halbe Grundseite so lang wie die Höhe, also 3. Die Grundseite ist 6: 2 · log₂ (x + 2) + 4 = 6, also log₂ (x + 2) = 1 und x = 0", [f"R{N} liegt auf halber Höhe, das Dreieck ist gleichschenklig. Wie lang ist die Grundseite, wenn der Winkel an der Spitze 90° ist?", "Die Grundseite muss 6 LE lang sein."]],
        ], b_log),
        A("Ein freies Dreieck", 15, f"<b>Angabe:</b> A(−2 | 1) ist fest. B{N}(x | 0,5x − 2) und C{N}(x + 1 | −0,5x + 5) wandern. Keine Seite ist senkrecht.", [
            [f"Welche Koordinaten hat der Vektor {Vp(f'AB{N}')}?", ["*(x + 2 | 0,5x − 3)", "(x − 2 | 0,5x − 1)", "(x + 2 | 0,5x − 1)", "(x − 2 | 0,5x − 3)"], "x − (−2) = x + 2 und 0,5x − 2 − 1 = 0,5x − 3", ["Spitze minus Fuß. A hat die x-Koordinate −2."]],
            [f"{Vp(f'AC{N}')} ist (x + 3 | −0,5x + 4). Wie groß ist die Fläche der Dreiecke in Abhängigkeit von x?", "§term:-0,5x²+2,25x+8,5", "½ · ((x + 2)(−0,5x + 4) − (x + 3)(0,5x − 3)) = ½ · (−x² + 4,5x + 17) = −0,5x² + 2,25x + 8,5", ["A = ½ · (a · d − c · b)", "(x + 2)(−0,5x + 4) = −0,5x² + 3x + 8 und (x + 3)(0,5x − 3) = 0,5x² − 1,5x − 9"]],
            ["Wie groß ist die Fläche für x = 2?", "§11|FE", "−2 + 4,5 + 8,5 = 11", ["Setz x = 2 ein."]],
            ["Wie groß ist die Fläche höchstens?", ca(11.03125, "FE"), "Scheitel bei x = −2,25 : (−1) = 2,25. A = −0,5 · 2,25² + 2,25 · 2,25 + 8,5 = 11,03125, gerundet 11,03", ["Wo liegt der Scheitel? x = −b : (2a)"]],
            [f"Auf welcher Geraden liegen alle Punkte C{N}?", "§y=-0,5x+5,5", "x′ = x + 1, also x = x′ − 1. y = −0,5(x′ − 1) + 5 = −0,5x′ + 5,5", ["Löse x′ = x + 1 nach x auf und setz das ein."]],
            ["Für x = 2: Welche Koordinaten hat der Schwerpunkt des Dreiecks?", ["*(1 | 4/3)", "(1 | 2)", "(1,5 | 2)", "(4/3 | 1)"], "B(2 | −1) und C(3 | 4). x: (−2 + 2 + 3) : 3 = 1 und y: (1 − 1 + 4) : 3 = 4/3", ["Addiere die Koordinaten der drei Ecken und teile durch 3."]],
        ], b_frei),
    ],
)

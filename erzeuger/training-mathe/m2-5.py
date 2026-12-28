# Mathematik II/III, Kachel 5: Teil B: Parabel und Gerade
from gemeinsam import *

# ---------- Bilder ----------
p5, g5 = lambda x: -0.25 * x * x + x + 4, lambda x: 0.5 * x - 3


def dreiecke(name, xs, alt):
    k = Koord(-5, 9, -6, 6, 27)
    k.f(p5, name="p", bei=-3.3, dx=-13).f(g5, ROT, name="g", bei=8.1, dy=22)
    for i, (x, n) in enumerate(xs):
        m = (p5(x) + g5(x)) / 2
        k.s((x, p5(x)), (x, g5(x)), (x + 4, m), zu=True, f=["#ffd21f66", "#7fdc4a55"][i % 2], c=[ORANGE, GRUEN][i % 2], w=3)
        k.p(x, p5(x), f"A_{n}", -14 if x < 2 else 10, -9).p(x, g5(x), f"C_{n}", -14 if x < 2 else 6, 20).p(x + 4, m, f"B_{n}", 17, -9 if x < 0 else 6)
    return k.bild(name, alt)


b_a = dreiecke("m2-5a", [(-1, "1")], "Parabel p und Gerade g, dazu das Dreieck A1B1C1 für x = −1")
b_b = dreiecke("m2-5b", [(-1, "1"), (3, "2")], "Parabel p und Gerade g mit zwei Dreiecken der Schar")

p6, g6 = lambda x: 0.5 * x * x - 2 * x - 1, lambda x: -0.5 * x + 6
k = Koord(-4, 8, -4, 10, 25, zahlen=2)
k.f(p6, GRUEN, name="p", bei=5.95, dx=17).f(g6, ROT, name="g", bei=-3.2, dy=-12)
x = 1
k.s((x, p6(x)), (x + 3, p6(x)), (x + 3, g6(x)), (x, g6(x)), zu=True, f="#8ed0ff66", c=BLAU, w=3)
k.p(x, p6(x), "P_1", -14, 18).p(x + 3, p6(x), "Q_1", 16, 16).p(x + 3, g6(x), "R_1", 16, -8).p(x, g6(x), "S_1", -15, 17)
b_c = k.bild("m2-5c", "Parabel p, Gerade g und das Rechteck P1Q1R1S1 für x = 1")

p3, g3 = lambda x: x * x - 4 * x + 5, lambda x: x - 4
k = Koord(-2, 7, -5, 7, 30)
k.f(p3, name="p", bei=4.25, dx=17).f(g3, ROT, name="g", bei=6.3, dy=22)
for x, n, c in ((1, "1", ORANGE), (4, "2", GRUEN)):
    k.s((x, p3(x)), (x, g3(x)), c=c, w=5).p(x, p3(x), f"P_{n}", -16 if x == 1 else 18, 8 if x == 1 else 6).p(x, g3(x), f"Q_{n}", 18 if x == 1 else -20, 16 if x == 1 else -8)
b_d = k.bild("m2-5d", "Parabel p über der Geraden g, dazwischen zwei senkrechte Strecken: P1Q1 bei x = 1 und P2Q2 bei x = 4")

p7, g7 = lambda x: -0.5 * x * x + 2 * x + 4, lambda x: 0.5 * x - 2
k = Koord(-3, 8, -4, 9, 28)
k.f(p7, name="p", bei=-1.3, dx=-16).f(g7, ROT, name="g", bei=7.2, dy=22)
x = 1
k.s((x, g7(x)), (x + 4, g7(x) + 2), (x + 4, p7(x) + 2), (x, p7(x)), zu=True, f="#ffd21f55", c=ORANGE, w=3)
k.p(x, g7(x), "A_1", 4, 21).p(x + 4, g7(x) + 2, "B_1", -16, -12).p(x + 4, p7(x) + 2, "C_1", 16, -6).p(x, p7(x), "D_1", -15, -8)
b_e = k.bild("m2-5e", "Parabel p, Gerade g und das Parallelogramm A1B1C1D1 für x = 1. A1 und B1 liegen auf g, D1 liegt auf p.")

p9, g9 = lambda x: -0.25 * x * x + x + 5, lambda x: -0.5 * x - 1
k = Koord(-4, 8, -5, 7, 28)
k.f(p9, name="p", bei=5.6, dx=16, dy=-2).f(g9, ROT, name="g", bei=-3.1, dy=-12)
x = 0.5
k.s((x, g9(x)), (x + 2, g9(x + 2)), (x + 2, p9(x + 2)), (x, p9(x)), zu=True, f="#7fdc4a55", c=GRUEN, w=3)
k.p(x, g9(x), "A_1", -4, 21).p(x + 2, g9(x + 2), "B_1", 6, 21).p(x + 2, p9(x + 2), "C_1", 12, -11).p(x, p9(x), "D_1", 3, -15)
b_f = k.bild("m2-5f", "Parabel p und fallende Gerade g, dazwischen ein Trapez mit zwei senkrechten Seiten im Abstand 2")

p10, q10 = lambda x: -0.5 * x * x + 2 * x + 5, lambda x: 0.5 * x * x - x - 1
k = Koord(-3, 7, -3, 8, 32)
k.f(p10, name="p", bei=-1.45, dx=-16).f(q10, GRUEN, name="q", bei=4.95, dx=17)
x = 1
k.s((x, p10(x)), (x, q10(x)), (x + 3, 2.5), zu=True, f="#ffd21f55", c=ORANGE, w=3)
k.p(x, p10(x), "P_1", -14, -8).p(x, q10(x), "Q_1", -17, 16).p(x + 3, 2.5, "R_1", 18, 14)
b_g = k.bild("m2-5g", "Nach unten geöffnete Parabel p und nach oben geöffnete Parabel q, dazwischen das Dreieck P1Q1R1 für x = 1")

# ---------- Rechnen ----------
xmax, w1 = 1 + W(29), 2 * atan(3.625 / 4)
gl(p5(xmax), g5(xmax)), gl(p5(1) - g5(1), 7.25), gl(p5(3) - g5(3), 6.25)
q1, q2 = 1.5 - W(10.25), 1.5 + W(10.25)
gl(g6(q1) - p6(q1), 3), gl(g6(q2) - p6(q2), 3)
f1, f2 = (3 - W(17)) / 2, (3 + W(17)) / 2
gl(4 * (p7(f1) - g7(f1)), 20), gl(4 * (p7(f2) - g7(f2)), 20)
r1, r2 = 1.5 - W(14.25 - 2 * W(20)), 1.5 + W(14.25 - 2 * W(20))
gl(p7(r1) - g7(r1), W(20)), gl(p7(r2) - g7(r2), W(20))
s1, s2 = 1 - W(5), 1 + W(5)
gl(p5(s1) - g5(s1), 6), gl(p5(s2) - g5(s2), 6)
gs = 8 / W(3)
u1, u2 = 1 - W(29 - 4 * gs), 1 + W(29 - 4 * gs)
gl(p5(u1) - g5(u1), gs), gl(p5(u2) - g5(u2), gs), gl(gs * W(3) / 2, 4)
v1, v2 = (3 - W(33)) / 2, (3 + W(33)) / 2
gl(p10(v1), q10(v1)), gl(p10(v2), q10(v2)), gl(p10(1.5) - q10(1.5), 8.25)
fl9 = lambda x: (p9(x) - g9(x) + p9(x + 2) - g9(x + 2)) / 2 * 2  # noqa: E731
gl(fl9(0), 14), gl(fl9(2), 16), gl(fl9(5), -0.5 * 25 + 2 * 5 + 14)

AC, L = n_(U("AnCn")), "(−0,25x² + 0,5x + 7)"
schar = n_("<b>Angabe:</b> p: y = −0,25x² + x + 4 und g: y = 0,5x − 3. Punkte An auf p und Cn auf g haben dieselbe x-Koordinate x. Die Punkte Bn liegen 4 Einheiten rechts von der Strecke [AnCn].")

kachel(
    "mathe-2-3/5-parabel-und-gerade",
    titel="Teil B: Parabel und Gerade",
    bild="bilder/pruefung/k-m2-5.svg",
    info="Dreiecke zwischen zwei Graphen, Länge und Fläche mit x",
    material=TR,
    start="Zwischen einer Parabel und einer Geraden wandern Dreiecke hin und her. Diese Aufgabe kommt fast jedes Jahr und bringt viele Punkte. Der Ablauf ist immer gleich, und genau den lernst du hier.",
    wissen=dict(
        bild="m2-5a.svg",
        alt="Parabel p und Gerade g, dazu das Dreieck A1B1C1 für x = −1",
        text=[
            "<b>Länge einer senkrechten Strecke:</b> oberer y-Wert minus unterer y-Wert. Mit x geht es genauso: Term oben − (Term unten). Vergiss die Klammer nicht.",
            "<b>Flächen:</b> Dreieck ½ · Grundlinie · Höhe, Parallelogramm Grundlinie · Höhe, Trapez ½ · (a + c) · h",
            "<b>Größter oder kleinster Wert:</b> Bring den Term in die Scheitelform. Oder rechne x = −b : (2a).",
            "<b>Gleichung lösen:</b> Alles auf eine Seite, dann die Lösungsformel: x = (−b ± √(b² − 4ac)) : (2a)",
            "<b>Wo ist Schluss?</b> Wo sich die Graphen schneiden, ist die Strecke 0 lang.",
        ],
    ),
    reihen=[
        A("Zuerst die Gleichung", 8, "<b>Angabe:</b> Die Parabel p hat die Gleichung y = −0,25x² + bx + c. Sie geht durch P(−2 | 1) und Q(4 | 4).", [
            ["Setz P(−2 | 1) ein. Welche Gleichung entsteht?", ["*−2b + c = 2", "2b + c = 2", "−2b + c = 0", "−2b + c = 1"], "1 = −0,25 · 4 − 2b + c, also 1 = −1 − 2b + c und −2b + c = 2", ["(−2)² = 4 und −0,25 · 4 = −1", "Bring die −1 auf die andere Seite."]],
            ["Setz Q(4 | 4) ein. Welche Gleichung entsteht?", ["*4b + c = 8", "4b + c = 0", "16b + c = 8", "4b + c = 4"], "4 = −0,25 · 16 + 4b + c, also 4 = −4 + 4b + c und 4b + c = 8", ["4² = 16 und −0,25 · 16 = −4"]],
            ["Löse das Gleichungssystem. Wie groß ist b?", "§1", "Zweite minus erste Gleichung: 6b = 6, also b = 1", ["Zieh die erste Gleichung von der zweiten ab. Dann fällt c weg."]],
            ["Und wie groß ist c?", "§4", "4 · 1 + c = 8, also c = 4. Die Parabel hat die Gleichung y = −0,25x² + x + 4.", ["Setz b = 1 in 4b + c = 8 ein."]],
            ["Welche Koordinaten hat der Scheitel von y = −0,25x² + x + 4?", "§(2|5)", "x = −b : (2a) = −1 : (−0,5) = 2. Dann y = −0,25 · 4 + 2 + 4 = 5, also S(2 | 5)", ["Die x-Koordinate ist −b : (2a). Setz sie danach in die Gleichung ein."]],
        ]),
        A("Zieh das Dreieck über die Graphen", 9, "", [], schritte=[
            dict(art="werkzeug", titel="Zieh das Dreieck über die Graphen", name="dreieckschar", info="A und C haben immer dieselbe x-Koordinate. B liegt 4 Einheiten weiter rechts. Wo ist die Strecke AC am längsten? Wo hört es auf?", daten=dict(p=[-0.25, 1, 4], g=[0.5, -3], x=[-4.3, 6.3, -1], b=4, fenster=[-5, 11, -6, 6]), hilfe=["Beweg den Regler langsam nach rechts und schau auf die Länge.", "Wenn A und C zusammenfallen, gibt es kein Dreieck mehr. Dort schneiden sich p und g."]),
            T(schar, nn([
                ["Für welchen x-Wert ist die Strecke [AC] am längsten?", "§1", "Beim Ziehen siehst du: Bei x = 1 ist die Strecke am längsten.", ["Geh noch einmal einen Schritt zurück und zieh den Regler."]],
                ["Wie lang ist sie dort? Rechne mit x = 1.", "§7,25|LE", "p: −0,25 + 1 + 4 = 4,75. g: 0,5 − 3 = −2,5. Länge: 4,75 − (−2,5) = 7,25", ["Setz x = 1 in beide Gleichungen ein.", "Oberer y-Wert minus unterer y-Wert. Achte auf das Minus."]],
                ["Welchen Flächeninhalt hat das Dreieck dann?", "§14,5|FE", "A = ½ · 7,25 · 4 = 14,5", ["Die Grundlinie ist [AC], die Höhe ist 4."]],
                ["Warum ist die Höhe bei allen Dreiecken gleich?", ["*weil B immer 4 Einheiten rechts von [AC] liegt", "weil [AC] immer gleich lang ist", "weil B immer auf der Geraden g liegt"], "Die Höhe ist der waagrechte Abstand von B zur senkrechten Strecke [AC]. Er ist immer 4.", ["Die Strecke [AC] ist senkrecht. In welche Richtung misst du dann die Höhe?"]],
                ["Welchen Flächeninhalt hat das Dreieck A<sub>2</sub>B<sub>2</sub>C<sub>2</sub> für x = 3?", "§12,5|FE", "p: −2,25 + 3 + 4 = 4,75. g: 1,5 − 3 = −1,5. Länge 6,25. A = ½ · 6,25 · 4 = 12,5", ["Berechne zuerst wieder die Länge von [AC] für x = 3."]],
            ]), b_b),
        ]),
        A("Strecken zwischen zwei Graphen", 9, "<b>Angabe:</b> p: y = x² − 4x + 5 und g: y = x − 4. Die Punkte P<sub>n</sub> auf p und Q<sub>n</sub> auf g haben dieselbe x-Koordinate x.", [
            ["Für x = 1 entsteht die Strecke [P<sub>1</sub>Q<sub>1</sub>]. Welche Koordinaten hat P<sub>1</sub>?", "§(1|2)", "y = 1 − 4 + 5 = 2, also P<sub>1</sub>(1 | 2)", ["Setz x = 1 in die Gleichung von p ein."]],
            ["Welche Koordinaten hat Q<sub>1</sub>?", "§(1|-3)", "y = 1 − 4 = −3, also Q<sub>1</sub>(1 | −3)", ["Setz x = 1 in die Gleichung von g ein."]],
            ["Wie lang ist [P<sub>1</sub>Q<sub>1</sub>]?", "§5|LE", "2 − (−3) = 5", ["Oberer y-Wert minus unterer y-Wert"]],
            [f"Stell die Länge {n_(U('PnQn'))} in Abhängigkeit von x auf.", "§term:x²-5x+9", "x² − 4x + 5 − (x − 4) = x² − 4x + 5 − x + 4 = x² − 5x + 9", ["Term von p minus Term von g. Setz den Term von g in Klammern."]],
            ["Für welches x ist die Strecke am kürzesten?", "§2,5", "x = −b : (2a) = 5 : 2 = 2,5", ["Der Term x² − 5x + 9 ist selbst eine Parabel. Wo liegt ihr Scheitel?"]],
            ["Wie lang ist die kürzeste Strecke?", "§2,75|LE", "2,5² − 5 · 2,5 + 9 = 6,25 − 12,5 + 9 = 2,75", ["Setz x = 2,5 in den Term ein."]],
        ], b_d),
        A("Die Länge der Strecke", 11, schar, nn([
            ["Berechne die y-Koordinate von A<sub>1</sub> für x = −1.", "§2,75", "y = −0,25 · 1 − 1 + 4 = 2,75", ["Setz x = −1 in die Gleichung von p ein."]],
            ["Berechne die y-Koordinate von C<sub>1</sub> für x = −1.", "§-3,5", "y = 0,5 · (−1) − 3 = −3,5", ["Setz x = −1 in die Gleichung von g ein."]],
            ["Wie lang ist die Strecke [A<sub>1</sub>C<sub>1</sub>]?", "§6,25|LE", "2,75 − (−3,5) = 6,25", ["Oberer y-Wert minus unterer y-Wert"]],
            [f"Stell die Länge {AC} in Abhängigkeit von x auf und fasse zusammen.", "§term:-0,25x²+0,5x+7", "−0,25x² + x + 4 − (0,5x − 3) = −0,25x² + 0,5x + 7", ["Oben minus unten, genau wie bei x = −1: Term von p minus Term von g", "−0,25x² + x + 4 − (0,5x − 3). Achte auf die Klammer."]],
            ["Für welchen Wert von x ist die Strecke [AnCn] am längsten?", "§1", "−0,25(x² − 2x) + 7 = −0,25(x − 1)² + 7,25. Der größte Wert liegt bei x = 1.", ["Bring den Term in die Scheitelform.", "Klammere −0,25 aus: −0,25(x² − 2x) + 7"]],
            ["Wie lang ist sie dann?", "§7,25|LE", "−0,25 + 0,5 + 7 = 7,25", ["Setz x = 1 in den Term ein."]],
        ]), b_b),
        A("Der Flächeninhalt", 11, f"<b>Angabe:</b> Bei den Dreiecken A{N}B{N}C{N} ist die Grundlinie {AC} = {L} LE. Die Höhe ist immer 4 LE.", [
            ["Stell den Flächeninhalt A der Dreiecke in Abhängigkeit von x auf.", "§term:-0,5x²+x+14", "A(x) = ½ · (−0,25x² + 0,5x + 7) · 4 = 2 · (−0,25x² + 0,5x + 7) = −0,5x² + x + 14", ["A = ½ · Grundlinie · Höhe", "½ · 4 = 2. Multipliziere jedes Glied mit 2."]],
            ["Für welche Werte von x ist der Flächeninhalt 10 FE groß? Gib beide an.", "§-2;4", "−0,5x² + x + 14 = 10, also x² − 2x − 8 = 0 und x = 1 ± √9, damit x = 4 oder x = −2", ["Setz −0,5x² + x + 14 = 10 und bring alles auf eine Seite.", "Mal −2: x² − 2x − 8 = 0. Dann die Lösungsformel."]],
            ["Gibt es in der Schar ein Dreieck mit 15 FE?", ["ja, eines", "ja, zwei", "*nein"], "Der größte Flächeninhalt liegt bei x = 1: −0,5 + 1 + 14 = 14,5 FE. 15 FE werden nie erreicht.", ["Wie groß ist der Flächeninhalt höchstens? Der Scheitel liegt bei x = 1."]],
            ["Es gibt nur Dreiecke, solange A über C liegt. Bis zu welchem größten x-Wert geht das?", ca(xmax), f"−0,25x² + 0,5x + 7 = 0, also x² − 2x − 28 = 0 und x = 1 + √29 = {g2(xmax)}", ["Am Rand ist die Strecke 0 lang.", "x² − 2x − 28 = 0. Du brauchst die größere Lösung."]],
            ["Für x = 1 ist das Dreieck gleichschenklig, B liegt auf halber Höhe. Wie groß ist der Winkel bei B?", ca(w1, "°"), f"Halbe Grundlinie: 7,25 : 2 = 3,625. tan = 3,625 : 4, also {g2(w1 / 2)}°. Verdoppelt: {g2(w1)}°", ["Halbiere das Dreieck. Dann entsteht ein rechtwinkliges Dreieck mit den Katheten 3,625 und 4.", "Berechne den halben Winkel mit tan und verdopple ihn."]],
        ], b_b),
        A("Rechtecke", 11, n_("<b>Angabe:</b> p: y = 0,5x² − 2x − 1 und g: y = −0,5x + 6. Punkte Pn auf p und Sn auf g haben dieselbe x-Koordinate x. Zusammen mit Qn und Rn sind sie Eckpunkte von Rechtecken, die 3 LE breit sind."), [
            ["Welchen y-Wert hat der Scheitel von p?", "§-3", "0,5(x² − 4x) − 1 = 0,5(x − 2)² − 3, also S(2 | −3)", ["Bring p in die Scheitelform."]],
            [f"Stell die Länge {n_(U('PnSn'))} in Abhängigkeit von x auf.", "§term:-0,5x²+1,5x+7", "−0,5x + 6 − (0,5x² − 2x − 1) = −0,5x² + 1,5x + 7", ["Hier liegt die Gerade oben: Term von g minus Term von p"]],
            ["Stell den Flächeninhalt der Rechtecke in Abhängigkeit von x auf.", "§term:-1,5x²+4,5x+21", "3 · (−0,5x² + 1,5x + 7) = −1,5x² + 4,5x + 21", ["Länge mal Breite, die Breite ist 3"]],
            ["Für welchen Wert von x ist der Flächeninhalt am größten?", "§1,5", "−1,5(x² − 3x) + 21 = −1,5(x − 1,5)² + 24,375. Der größte Wert liegt bei x = 1,5.", ["Scheitelform: Halbiere die Zahl vor dem x in der Klammer."]],
            ["Für welche Werte von x ist das Rechteck ein Quadrat? Gib beide auf zwei Stellen gerundet an.", ca2(q1, q2), f"Quadrat: Länge = 3. −0,5x² + 1,5x + 7 = 3, also x² − 3x − 8 = 0 und x = 1,5 ± √10,25. Damit x = {g2(q1)} oder x = {g2(q2)}", ["Beim Quadrat ist die Länge genauso groß wie die Breite, also 3.", "x² − 3x − 8 = 0"]],
        ], b_c),
        A("Parallelogramme", 13, n_("<b>Angabe:</b> p: y = −0,5x² + 2x + 4 und g: y = 0,5x − 2. Punkte Dn auf p und An auf g haben dieselbe x-Koordinate x. Von An geht es 4 nach rechts und 2 nach oben zu Bn, von Dn genauso zu Cn."), [
            ["Wie lang ist die Seite [A<sub>1</sub>D<sub>1</sub>] für x = 1?", "§7|LE", "p: −0,5 + 2 + 4 = 5,5. g: 0,5 − 2 = −1,5. Länge: 5,5 − (−1,5) = 7", ["Setz x = 1 in beide Gleichungen ein."]],
            ["Welchen Flächeninhalt hat das Parallelogramm für x = 1?", "§28|FE", "Grundlinie mal Höhe: 7 · 4 = 28. Die Höhe ist der waagrechte Abstand 4.", ["Grundlinie ist die senkrechte Seite [A<sub>1</sub>D<sub>1</sub>]. Wie weit ist [B<sub>1</sub>C<sub>1</sub>] davon entfernt?"]],
            ["Stell den Flächeninhalt der Parallelogramme in Abhängigkeit von x auf.", "§term:-2x²+6x+24", "Länge: −0,5x² + 2x + 4 − (0,5x − 2) = −0,5x² + 1,5x + 6. Mal 4: −2x² + 6x + 24", ["Zuerst die Länge: Term von p minus Term von g", "Dann mal 4"]],
            ["Welcher Flächeninhalt ist der größte?", "§28,5|FE", "x = −6 : (−4) = 1,5. A = −2 · 2,25 + 9 + 24 = 28,5", ["Wo liegt der Scheitel? Setz diesen x-Wert in den Term ein."]],
            ["Für welche Werte von x ist der Flächeninhalt 20 FE groß?", ca2(f1, f2), f"−2x² + 6x + 24 = 20, also x² − 3x − 2 = 0 und x = 1,5 ± √4,25. Damit x = {g2(f1)} oder x = {g2(f2)}", ["Setz gleich 20 und teile durch −2: x² − 3x − 2 = 0"]],
            ["Für welche Werte von x ist das Parallelogramm eine Raute?", ca2(r1, r2), f"{n_(U('AnBn'))} = √(4² + 2²) = √20. Also −0,5x² + 1,5x + 6 = √20 und damit x = {g2(r1)} oder x = {g2(r2)}", ["Bei einer Raute sind alle Seiten gleich lang. Wie lang ist [A<sub>n</sub>B<sub>n</sub>]? Geh 4 nach rechts und 2 nach oben.", "−0,5x² + 1,5x + 6 = √20. Bring alles auf eine Seite."]],
        ], b_e),
        A("Besondere Dreiecke", 13, f"<b>Angabe:</b> Bei den Dreiecken A{N}B{N}C{N} ist die Grundlinie {AC} = {L} LE, höchstens aber 7,25 LE. Die Höhe ist 4 LE. B{N} liegt auf halber Höhe zwischen A{N} und C{N}.", nn([
            ["Für welche Werte von x ist die Grundlinie 6 LE lang?", ca2(s1, s2), f"−0,25x² + 0,5x + 7 = 6, also x² − 2x − 4 = 0 und x = 1 ± √5. Damit x = {g2(s1)} oder x = {g2(s2)}", ["Setz den Term gleich 6 und bring alles auf eine Seite."]],
            ["Wie lang sind dann die beiden Schenkel [AnBn] und [CnBn]?", "§5|LE", "Halbe Grundlinie 3, Höhe 4: √(3² + 4²) = 5", ["Die Höhe halbiert die Grundlinie. Nimm den Satz des Pythagoras."]],
            ["Wie lang müsste die Grundlinie sein, damit der Winkel bei Bn genau 90° groß ist?", "§8|LE", "Dann ist das halbe Dreieck gleichschenklig-rechtwinklig: halbe Grundlinie = Höhe = 4, also 8.", ["Halber Winkel: 45°. Wie lang ist dann die halbe Grundlinie?"]],
            ["Gibt es in der Schar ein solches Dreieck?", ["ja, eines", "ja, zwei", "*nein"], "Die Grundlinie ist höchstens 7,25 lang, gebraucht werden 8.", ["Wie lang ist die Grundlinie höchstens?"]],
            ["Wie lang muss die Grundlinie sein, damit das Dreieck gleichseitig ist?", ca(gs, "LE"), f"Im gleichseitigen Dreieck gilt h = ½ · a · √3. Aus 4 = ½ · a · √3 wird a = 8 : √3 = {g2(gs)}", ["Höhe im gleichseitigen Dreieck: h = ½ · a · √3", "Oder: Der halbe Winkel bei Bn ist 30° groß. tan 30° = halbe Grundlinie : 4"]],
            ["Für welche Werte von x gibt es gleichseitige Dreiecke?", ca2(u1, u2), f"−0,25x² + 0,5x + 7 = 8 : √3 führt zu x = {g2(u1)} oder x = {g2(u2)}. Rechne mit dem genauen Wert weiter.", ["Setz den Term gleich 8 : √3.", "Mal −4: x² − 2x − 28 + 32 : √3 = 0"]],
        ]), b_b),
        A("Trapeze", 14, n_("<b>Angabe:</b> p: y = −0,25x² + x + 5 und g: y = −0,5x − 1. An und Bn liegen auf g, Dn und Cn auf p. An und Dn haben die x-Koordinate x, Bn und Cn die x-Koordinate x + 2."), nn([
            ["Wie lang ist [AD] für x = 0?", "§6|LE", "p: 5. g: −1. Länge: 5 − (−1) = 6", ["Setz x = 0 in beide Gleichungen ein."]],
            ["Wie lang ist dann [BC]? Beachte: Diese Seite liegt bei x = 2.", "§8|LE", "p: −1 + 2 + 5 = 6. g: −1 − 1 = −2. Länge: 6 − (−2) = 8", ["Setz x = 2 in beide Gleichungen ein."]],
            ["Welchen Flächeninhalt hat dieses Trapez?", "§14|FE", "A = ½ · (6 + 8) · 2 = 14", ["Trapez: ½ · (a + c) · h. Die Höhe ist der waagrechte Abstand."]],
            [f"Stell die Länge {n_(U('AnDn'))} in Abhängigkeit von x auf.", "§term:-0,25x²+1,5x+6", "−0,25x² + x + 5 − (−0,5x − 1) = −0,25x² + 1,5x + 6", ["Term von p minus Term von g. Minus mal minus wird plus."]],
            [f"Setz jetzt x + 2 statt x ein: Welcher Term gehört zu {n_(U('BnCn'))}?", "§term:-0,25x²+0,5x+8", "−0,25(x + 2)² + 1,5(x + 2) + 6 = −0,25x² − x − 1 + 1,5x + 3 + 6 = −0,25x² + 0,5x + 8", ["−0,25(x + 2)² + 1,5(x + 2) + 6", "(x + 2)² = x² + 4x + 4"]],
            ["Der Flächeninhalt ist dann A(x) = −0,5x² + 2x + 14. Wie groß ist er höchstens?", "§16|FE", "x = −2 : (−1) = 2. A = −2 + 4 + 14 = 16", ["Wo liegt der Scheitel?"]],
            ["Für welches x wird aus dem Trapez ein Parallelogramm?", "§2", "Beide Seiten müssen gleich lang sein: −0,25x² + 1,5x + 6 = −0,25x² + 0,5x + 8, also x = 2", ["Bei einem Parallelogramm sind [AnDn] und [BnCn] gleich lang. Setz die Terme gleich."]],
        ]), b_f),
        A("Zwischen zwei Parabeln", 14, n_("<b>Angabe:</b> p: y = −0,5x² + 2x + 5 und q: y = 0,5x² − x − 1. Pn auf p und Qn auf q haben dieselbe x-Koordinate x. Die Punkte Rn liegen 3 Einheiten rechts von [PnQn]."), nn([
            ["Wie lang ist [P<sub>1</sub>Q<sub>1</sub>] für x = 1?", "§8|LE", "p: −0,5 + 2 + 5 = 6,5. q: 0,5 − 1 − 1 = −1,5. Länge: 6,5 − (−1,5) = 8", ["Setz x = 1 in beide Gleichungen ein."]],
            [f"Stell die Länge {n_(U('PnQn'))} in Abhängigkeit von x auf.", "§term:-x²+3x+6", "−0,5x² + 2x + 5 − (0,5x² − x − 1) = −x² + 3x + 6", ["Oben minus unten. Setz den ganzen Term von q in Klammern."]],
            ["Welchen größten Flächeninhalt können die Dreiecke PnQnRn haben?", ca(12.375, "FE"), "Längste Strecke bei x = 1,5: −2,25 + 4,5 + 6 = 8,25. Fläche: ½ · 8,25 · 3 = 12,375 ≈ 12,38", ["Such zuerst die größte Länge.", "Dann ½ · Länge · 3"]],
            ["Für welche Werte von x ist [PnQn] genau 6 LE lang?", "§0;3", "−x² + 3x + 6 = 6, also −x² + 3x = 0 und x(3 − x) = 0. Damit x = 0 oder x = 3", ["Setz den Term gleich 6. Dann kannst du x ausklammern."]],
            ["Zwischen welchen x-Werten gibt es Dreiecke? Gib die beiden Grenzen an.", ca2(v1, v2), f"Dort schneiden sich p und q: x² − 3x − 6 = 0, also x = 1,5 ± √8,25. Damit x = {g2(v1)} und x = {g2(v2)}", ["An den Grenzen ist die Strecke 0 lang.", "x² − 3x − 6 = 0"]],
            ["Rn liegt auf halber Höhe zwischen Pn und Qn. Wie groß ist der Winkel bei R für x = 0?", "§90|°", "Für x = 0 ist [PQ] 6 LE lang, die Hälfte davon ist 3. Der Abstand von R ist auch 3. Also tan = 3 : 3 = 1, der halbe Winkel ist 45° und der ganze 90° groß.", ["Halbiere das Dreieck. Wie lang sind die beiden Katheten?", "Der halbe Winkel hat tan = 3 : 3."]],
        ]), b_g),
    ],
)

# Mathematik I, Kachel 5: Abbildungen und Trägergraphen
from gemeinsam import *

dreh = lambda v, g: (v[0] * cos(g) - v[1] * sin(g), v[0] * sin(g) + v[1] * cos(g))  # noqa: E731
pk = lambda p: "§(≈{}|≈{})".format(*[f"{rund(v):.2f}".replace(".", ",") for v in p])  # noqa: E731  gerundeter Punkt

# ---------- Bilder ----------
k = Koord(-3, 6, -1, 7, u=34)
k.p(1, 2, "Z(1 | 2)", 34, 20)
pfeil(k, (1, 2), (5, 3)), pfeil(k, (1, 2), (0, 6), ROT), bogen(k, 1, 2, 1.3, atan(0.25), 90 + atan(0.25), "90°")
k.p(5, 3, "P", 14, 16, c=BLAU).p(0, 6, "P'", 18, -4, c=ROT)
k.bild("m1-5a")

k = Koord(-4, 8, -3, 8, u=30)
k.f(lambda x: 0.5 * x, GRUEN, name="a", bei=7.3, dy=-13).s((2, 6), (6, -2), c="#5b6469", w=2.4, e=STRICH)
recht_k(k, 4, 2, atan(0.5))
k.p(2, 6, "P(2 | 6)", 38, -6, c=BLAU).p(6, -2, "P'", 17, 6, c=ROT).p(4, 2)
bogen(k, 0, 0, 1.9, 0, atan(0.5), "", w=3).t(2.35, 0.42, "α", 16)
b_achse = k.bild("m1-5c", "Der Punkt P(2 | 6) wird an der steigenden Ursprungsgeraden a mit y = 0,5x gespiegelt. Der Bildpunkt P' liegt rechts unten.")

k = Koord(-1, 8, -1, 6, u=36)
k.s((1, 1), (6.6, 3.8), c="#8b969b", w=2.2, e=STRICH).s((1, 1), (3.2, 5.4), c="#8b969b", w=2.2, e=STRICH)
k.s((3, 2), (3, 3), (2, 3), zu=True, f="#8ed6f855", c=BLAU).s((5, 3), (5, 5), (3, 5), zu=True, f="#ffb1a855", c=ROT).s((1, 1), (5.6, 5.6), c="#8b969b", w=2.2, e=STRICH)
k.p(1, 1, "Z(1 | 1)", 4, 24).p(3, 2, "P", 14, 16, BLAU).p(5, 3, "P'", 17, 14, ROT)
b_streck = k.bild("m1-5d", "Zentrische Streckung mit dem Zentrum Z(1 | 1): Das kleine blaue Dreieck mit der Ecke P(3 | 2) wird auf das doppelt so große rote Dreieck mit der Ecke P' abgebildet.")

x = 6
k = Koord(-3, 8, -1, 9, u=30)
D7 = dreh((x, 4), 60)
k.f(lambda x: 4, BLAU, w=3, name="b", bei=7.5, dy=-9).f(lambda x: W(3) * x + 8, ROT, w=3, name="t", bei=-1.9, dx=-14).s((0, 0), (x, 4), D7, zu=True, f="#ffd21f55", c=ORANGE)
bogen(k, 0, 0, 1.6, atan(4 / 6), atan(4 / 6) + 60, "60°")
k.p(0, 0, "A", -12, 33).p(x, 4, "B_n", 6, 23).p(*D7, "C_n", -20, -2)
b_dreh = k.bild("m1-5e", "Gleichseitiges Dreieck ABnCn mit A im Ursprung. Bn liegt auf der waagrechten Geraden b mit y = 4, Cn auf der steilen Geraden t.")

g7 = lambda x: 0.5 * x + 2  # noqa: E731
k = Koord(-6, 7, -3, 9, u=28)
k.f(g7, ROT, name="g", bei=6, dy=-13).s((1, -1), (4, 4), (-1, 7), (-4, 2), zu=True, f="#e3d3f5aa", c=LILA).p(1, -1, "A(1 | −1)", 38, 12).p(4, 4, "B_n", 18, 16).p(-1, 7, "C_n", 0, -12).p(-4, 2, "D_n", -20, 8)
b_quad = k.bild("m1-5b", "Quadrat A B n C n D n. A(1 | −1) ist fest, B n liegt auf der steigenden Geraden g mit y = 0,5x + 2.")

g9 = lambda x: 0.5 * x - 3  # noqa: E731
k = Koord(-2, 8, -4, 5, u=33)
k.f(g9, ROT, name="g", bei=7.4, dy=22).f(lambda x: -2 * x + 6.5, GRUEN, w=2.6, e=STRICH).s((1, 1), (4, -1), (5, 0.5), (2, 2.5), zu=True, f="#8ed6f855", c=BLAU)
k.p(1, 1, "A", -13, 6).p(4, -1, "B_1", 23, 15).p(5, 0.5, "C_1", 19, 2).p(2, 2.5, "D_1", 19, -6)
b_recht = k.bild("m1-5f", "Rechteck AB1C1D1 mit A(1 | 1). B1 liegt auf der steigenden Geraden g, D1 auf einer gestrichelten fallenden Geraden.")

k = Koord(-2, 9, -1, 8, u=32)
k.f(lambda x: 0.5 * x + 3, ROT, name="c", bei=8.2, dy=-12).s((0, 0), (6, 0), (6, 6), zu=True, f="#eaf6e4aa", c=GRUEN).s((3, 0), (6, 6), c="#5b6469", w=2.2, e=STRICH)
k.p(0, 0, "A", -13, 32).p(6, 0, "B", 13, 32).p(6, 6, "C_n", 19, 12).p(4, 2, "S_n", -17, -6).p(3, 0, "M", 0, 34)
b_schwer = k.bild("m1-5g", "Dreieck ABCn mit A(0 | 0) und B(6 | 0). Cn liegt auf der steigenden Geraden c. Der Schwerpunkt Sn liegt auf der Strecke von M nach Cn.")

# ---------- Rechnen ----------
p6 = dreh((6, 2), 60)
spiegel = lambda p, a: (p[0] * cos(2 * a) + p[1] * sin(2 * a), p[0] * sin(2 * a) - p[1] * cos(2 * a))  # noqa: E731
a4 = atan(0.5)
gl(cos(2 * a4), 0.6), gl(sin(2 * a4), 0.8)
assert max(abs(u - v) for p, q in (((5, 0), (3, 4)), ((2, 6), (6, -2))) for u, v in zip(spiegel(p, a4), q)) < 1e-9
c7 = dreh((4, 2), 60)
c7 = (1 + c7[0], c7[1])
gl((-1.4) ** 2 + 2.8 ** 2, 9.8)
for x in (0, 2, 4, 7.5):  # Quadrate, Rechtecke, gleichseitige Dreiecke und Schwerpunkte mit Zahlen nachprüfen
    d = dreh((x - 1, 0.5 * x + 3), 90)
    gl(-1 + d[1], -2 * (1 + d[0]) - 6)
    d = dreh((x - 1, 0.5 * x - 4), 90)
    gl(1 + d[1] / 2, -2 * (1 + d[0] / 2) + 6.5)
    d = dreh((x, 4), 60)
    gl(d[1], W(3) * d[0] + 8)
    gl((0.5 * x + 3) / 3, 0.5 * (6 + x) / 3)

kachel(
    "mathe-1/5-abbildungen",
    titel="Abbildungen und Trägergraphen",
    bild="bilder/pruefung/k-m1-5.svg",
    info="Drehen, spiegeln, verschieben, Parameter eliminieren",
    material=TR,
    start="Wenn ein Punkt auf einem Graphen wandert, wandern seine Bildpunkte mit. Du drehst und verschiebst Punkte und findest heraus, auf welcher Linie sie sich bewegen.",
    wissen=dict(
        bild="m1-5a.svg",
        alt="Der Punkt P(5 | 3) wird um Z(1 | 2) um 90° gedreht. Der Bildpunkt ist (0 | 6).",
        text=[
            f"<b>Drehen um 90°</b> (gegen den Uhrzeigersinn): Aus {Vk('x', 'y')} wird {Vk('−y', 'x')}.",
            f"<b>Drehen um φ:</b> Aus {Vk('x', 'y')} wird {Vk('x · cos φ − y · sin φ', 'x · sin φ + y · cos φ')}.",
            f"<b>Drehen oder strecken mit Zentrum Z:</b> Bilde den Vektor {Vp('ZP')} ab und addiere ihn danach zu Z.",
            f"<b>Spiegeln an y = m · x</b> mit tan α = m: Aus {Vk('x', 'y')} wird {Vk('x · cos 2α + y · sin 2α', 'x · sin 2α − y · cos 2α')}.",
            "<b>Trägergraph:</b> Lös die x-Koordinate nach dem Parameter auf und setz ihn in die y-Koordinate ein.",
        ],
    ),
    reihen=[
        A("Punkte abbilden", 8, "Gedreht wird gegen den Uhrzeigersinn, wenn der Winkel positiv ist.", [
            [f"Der Vektor {Vk(4, 1)} wird um 90° gedreht. Welcher Vektor entsteht?", "§(-1|4)", "Aus (x | y) wird (−y | x), also (−1 | 4)", ["Koordinaten tauschen, dann bekommt die neue x-Koordinate das andere Vorzeichen."]],
            [f"Der Vektor {Vk(4, 1)} wird um −90° gedreht. Welcher Vektor entsteht?", "§(1|-4)", "Im Uhrzeigersinn wird aus (x | y) der Vektor (y | −x), also (1 | −4)", ["Mach dir eine Skizze. −90° heißt im Uhrzeigersinn."]],
            ["P(5 | 3) wird um Z(1 | 2) um 90° gedreht. Welche Koordinaten hat der Bildpunkt?", "§(0|6)", f"{Vp('ZP')} = (4 | 1) wird zu (−1 | 4). Mit Z: (1 − 1 | 2 + 4) = (0 | 6)", [f"Zuerst der Vektor {Vp('ZP')}, dann drehen, dann zu Z addieren."]],
            ["P(5 | 2) wird an der Geraden y = x gespiegelt. Welche Koordinaten hat der Bildpunkt?", "§(2|5)", "Beim Spiegeln an y = x tauschen x und y die Plätze: (2 | 5)", ["Denk an die Umkehrfunktion."]],
            [f"Der Vektor {Vk(6, 2)} wird um 60° gedreht. Welcher Vektor entsteht? Runde auf zwei Stellen.", pk(p6), f"x: 6 · cos 60° − 2 · sin 60° = {g2(p6[0])} und y: 6 · sin 60° + 2 · cos 60° = {g2(p6[1])}", ["x · cos φ − y · sin φ", "x · sin φ + y · cos φ"]],
        ]),
        A("Den Parameter eliminieren", 9, "Zuerst die x-Koordinate: Löse x′ = … nach x auf. Dann setz das in die y-Koordinate ein.", [
            [f"Auf welcher Linie liegen alle Punkte C{N}(x + 3 | 2x)?", "§y=2x-6", "x′ = x + 3, also x = x′ − 3. Eingesetzt: y = 2(x′ − 3) = 2x′ − 6", ["x = x′ − 3. Setz das in 2x ein."]],
            [f"Auf welcher Linie liegen alle Punkte C{N}(2x + 1 | x − 3)?", "§y=0,5x-3,5", "x′ = 2x + 1, also x = 0,5x′ − 0,5. Eingesetzt: y = 0,5x′ − 0,5 − 3 = 0,5x′ − 3,5", ["x = (x′ − 1) : 2", "Setz das in x − 3 ein."]],
            [f"Auf welcher Linie liegen alle Punkte C{N}(x − 2 | x² − 4x + 1)?", "§y=x²-3", "x = x′ + 2. Eingesetzt: (x′ + 2)² − 4(x′ + 2) + 1 = x′² + 4x′ + 4 − 4x′ − 8 + 1 = x′² − 3", ["x = x′ + 2", "(x′ + 2)² = x′² + 4x′ + 4"]],
            [f"Auf welcher Linie liegen alle Punkte C{N}(4 − x | 2<sup>x</sup> − 1)?", "§y=2^(4-x)-1", "x = 4 − x′, also y = 2<sup>4 − x′</sup> − 1", ["x = 4 − x′"]],
            [f"Auf welcher Linie liegen alle Punkte C{N}(2x | log₂ x + 3)?", "§y=log2(x)+2", "x = x′ : 2, also y = log₂ (x′ : 2) + 3 = log₂ x′ − 1 + 3 = log₂ x′ + 2", ["x = x′ : 2", "log₂ (x′ : 2) = log₂ x′ − log₂ 2"]],
        ]),
        A("Ganze Graphen abbilden", 9, "Welche Gleichung hat der Bildgraph?", [
            [f"Die Gerade y = 2x + 1 wird mit dem Vektor {Vk(3, '−2')} verschoben.", "§y=2x-7", "x durch x − 3 ersetzen, dann − 2: y = 2(x − 3) + 1 − 2 = 2x − 7", ["Um 3 nach rechts heißt: x wird durch x − 3 ersetzt."]],
            [f"Die Parabel y = x² wird mit dem Vektor {Vk('−1', 4)} verschoben.", "§y=(x+1)²+4", "Der Scheitel wandert nach (−1 | 4): y = (x + 1)² + 4", ["Wo liegt der Scheitel nach dem Verschieben?"]],
            ["Der Graph zu y = (x − 2)² + 1 wird an der x-Achse gespiegelt.", "§y=-(x-2)²-1", "Alle y-Werte wechseln das Vorzeichen: y = −((x − 2)² + 1) = −(x − 2)² − 1", ["Setz ein Minus vor den ganzen Term. Klammer nicht vergessen."]],
            ["Der Graph zu y = 2<sup>x</sup> wird an der y-Achse gespiegelt.", "§y=2^(-x)", "Alle x-Werte wechseln das Vorzeichen: y = 2<sup>−x</sup>. Das ist dasselbe wie y = 0,5<sup>x</sup>.", ["Ersetze x durch −x."]],
            ["Die Gerade y = 3x − 6 wird an der Geraden y = x gespiegelt.", ["*y = 1/3 · x + 2", "y = −3x + 6", "y = 1/3 · x − 6", "y = 1/3 · x + 6"], "x und y vertauschen: x = 3y − 6, also 3y = x + 6 und y = 1/3 · x + 2", ["Spiegeln an y = x heißt: Umkehrfunktion bilden."]],
        ]),
        A("Spiegeln an einer Ursprungsgeraden", 11, f"<b>Angabe:</b> Die Spiegelachse a hat die Gleichung y = 0,5x. Sie schließt mit der x-Achse den Winkel α ein. Aus {Vk('x', 'y')} wird {Vk('x · cos 2α + y · sin 2α', 'x · sin 2α − y · cos 2α')}.", [
            ["Wie groß ist der Winkel α?", ca(a4, "°"), f"tan α = 0,5, also α = {g2(a4)}°", ["Die Steigung ist der Tangens des Winkels."]],
            ["Wie groß ist cos 2α? Runde auf eine Stelle nach dem Komma.", "§0,6", f"cos {g2(2 * a4)}° = 0,6. Und sin 2α = 0,8.", ["Verdopple den Winkel und nimm den Kosinus. Rechne mit allen Stellen weiter."]],
            ["Der Punkt (5 | 0) wird an a gespiegelt. Welche Koordinaten hat der Bildpunkt?", "§(3|4)", "x: 5 · 0,6 + 0 · 0,8 = 3 und y: 5 · 0,8 − 0 · 0,6 = 4, also (3 | 4)", ["cos 2α = 0,6 und sin 2α = 0,8"]],
            ["Der Punkt P(2 | 6) wird an a gespiegelt. Welche Koordinaten hat P'?", "§(6|-2)", "x: 2 · 0,6 + 6 · 0,8 = 6 und y: 2 · 0,8 − 6 · 0,6 = −2, also (6 | −2)", ["x · 0,6 + y · 0,8", "x · 0,8 − y · 0,6"]],
            ["Probe: Wo liegt der Mittelpunkt der Strecke [PP']?", "§(4|2)", "((2 + 6) : 2 | (6 − 2) : 2) = (4 | 2). Er liegt auf der Achse, denn 0,5 · 4 = 2.", ["Der Mittelpunkt muss auf der Spiegelachse liegen."]],
        ], b_achse),
        A("Zentrische Streckung", 11, "", [], schritte=[
            T("<b>Angabe:</b> Gestreckt wird mit dem Zentrum Z(1 | 1). Der Streckungsfaktor heißt k.", [
                ["P(3 | 2) wird mit k = 2 gestreckt. Welche Koordinaten hat P'?", "§(5|3)", f"{Vp('ZP')} = (2 | 1), mal 2: (4 | 2). Mit Z: (1 + 4 | 1 + 2) = (5 | 3)", [f"Zuerst der Vektor {Vp('ZP')}, dann mal k, dann zu Z addieren."]],
                ["P(3 | 2) wird mit k = −0,5 gestreckt. Welche Koordinaten hat der Bildpunkt jetzt?", "§(0|0,5)", "(2 | 1) mal −0,5 ist (−1 | −0,5). Mit Z: (1 − 1 | 1 − 0,5) = (0 | 0,5)", ["Ein negatives k dreht den Vektor um. Der Bildpunkt liegt auf der anderen Seite von Z."]],
                ["Q' = (5 | −1) ist durch Strecken mit k = 2 entstanden. Welche Koordinaten hatte Q?", "§(3|0)", f"{Vp('ZQ′')} = (4 | −2), geteilt durch 2: (2 | −1). Mit Z: (3 | 0)", ["Geh rückwärts: Teile den Vektor von Z nach Q' durch 2."]],
                ["Ein Dreieck mit 6 FE wird mit k = 3 gestreckt. Welchen Flächeninhalt hat das Bilddreieck?", "§54|FE", "Die Fläche wächst mit k²: 6 · 3² = 54", ["Alle Längen werden dreimal so lang. Und die Fläche?"]],
            ], b_streck),
            T("<b>Angabe:</b> Jetzt ist der Ursprung O(0 | 0) das Zentrum und k = 2.", [
                ["Welche Gleichung hat das Bild der Geraden y = x + 2?", "§y=x+4", "Die Steigung bleibt. Der Punkt (0 | 2) wandert nach (0 | 4): y = x + 4", ["Parallele Geraden bleiben parallel. Wohin wandert der Schnittpunkt mit der y-Achse?"]],
                ["Welche Gleichung hat das Bild der Parabel y = x²?", "§y=0,5x²", "x = x′ : 2 und y′ = 2y = 2 · (x′ : 2)² = 0,5x′²", ["Aus (x | x²) wird (2x | 2x²). Eliminiere x.", "Probe: (2 | 4) wandert nach (4 | 8)."]],
            ]),
        ]),
        A("Erst verschieben, dann spiegeln", 11, f"<b>Angabe:</b> A{N}(x | 2<sup>x</sup> − 1) wandert auf dem Graphen zu f: y = 2<sup>x</sup> − 1. Jeder Punkt wird mit dem Vektor (3 | −2) verschoben und dann an der x-Achse gespiegelt. So entsteht P{N}.", [
            ["Welche Koordinaten hat der Punkt nach dem Verschieben?", ["*(x + 3 | 2^x − 3)", "(x − 3 | 2^x + 1)", "(x + 3 | 2^x + 1)", "(x + 3 | 2^(x − 2) − 1)"], "x + 3 und 2<sup>x</sup> − 1 − 2 = 2<sup>x</sup> − 3", ["Addiere den Vektor."]],
            [f"Welche Koordinaten hat P{N} nach dem Spiegeln?", ["*(x + 3 | −2^x + 3)", "(−x − 3 | 2^x − 3)", "(x + 3 | −2^x − 3)", "(x + 3 | 2^(−x) + 3)"], "Beim Spiegeln an der x-Achse wechselt nur die y-Koordinate das Vorzeichen: −(2<sup>x</sup> − 3)", ["x bleibt gleich, y bekommt das andere Vorzeichen."]],
            ["Welche Koordinaten hat P für x = 3?", "§(6|-5)", "x + 3 = 6 und −2³ + 3 = −5, also (6 | −5)", ["Setz x = 3 ein."]],
            [f"Welche Gleichung hat der Trägergraph der Punkte P{N}?", "§y=-2^(x-3)+3", "x = x′ − 3, also y = −2<sup>x′ − 3</sup> + 3", ["x′ = x + 3. Löse nach x auf."]],
            ["Welche Wertemenge hat dieser Trägergraph?", ["*y < 3", "y > 3", "y > −3", "y ≤ 3"], "−2<sup>x − 3</sup> ist immer negativ, also ist y immer kleiner als 3.", ["2 hoch irgendwas ist immer positiv."]],
        ]),
        A("Gleichseitige Dreiecke", 13, "", [], schritte=[
            T("<b>Angabe:</b> In einem gleichseitigen Dreieck ABC sind A(1 | 0) und B(5 | 2). Die Ecken laufen gegen den Uhrzeigersinn.", [
                ["Um welchen Winkel musst du [AB] drehen, damit [AC] entsteht?", "§60|°", "Im gleichseitigen Dreieck sind alle Winkel 60° groß.", ["Wie groß ist der Winkel bei A?"]],
                ["Welche Koordinaten hat C? Runde auf zwei Stellen.", pk(c7), f"{Vp('AB')} = (4 | 2) um 60° gedreht: ({g2(c7[0] - 1)} | {g2(c7[1])}). Mit A: ({g2(c7[0])} | {g2(c7[1])})", ["Vektor (4 | 2) um 60° drehen, dann A addieren", "4 · cos 60° − 2 · sin 60° und 4 · sin 60° + 2 · cos 60°"]],
            ]),
            T(f"<b>Angabe:</b> Jetzt ist A(0 | 0), und B{N}(x | 4) wandert auf der Geraden b mit y = 4. Die Dreiecke AB{N}C{N} sind gleichseitig.", [
                [f"Welche Koordinaten hat C{N} in Abhängigkeit von x? Gerundet auf zwei Stellen.", ["*(0,5x − 3,46 | 0,87x + 2)", "(0,5x + 3,46 | 0,87x − 2)", "(0,87x − 2 | 0,5x + 3,46)", "(0,5x − 2 | 0,87x + 3,46)"], "x · cos 60° − 4 · sin 60° = 0,5x − 3,46 und x · sin 60° + 4 · cos 60° = 0,87x + 2", [f"Dreh den Vektor (x | 4) um 60°.", "sin 60° = 0,87 (gerundet) und 4 · sin 60° = 3,46"]],
                [f"Welche Gleichung hat der Trägergraph t der Punkte C{N}? Runde auf zwei Stellen.", ["*y = 1,73x + 8", "y = 0,58x + 4", "y = 1,73x + 4", "y = −1,73x + 8"], "x = 2x′ + 6,93. Eingesetzt: y = 0,87 · (2x′ + 6,93) + 2 = 1,73x′ + 8 (mit genauen Werten gerechnet)", ["x′ = 0,5x − 3,46, also x = 2x′ + 6,93", "Setz das in 0,87x + 2 ein."]],
                ["Welchen Winkel schließen die Geraden b und t ein?", "§60|°", "tan φ = 1,73 = √3, also 60°. Dreht man B auf b, dreht sich die ganze Gerade um 60° mit.", ["b ist waagrecht. Welcher Winkel gehört zur Steigung 1,73?"]],
            ], b_dreh),
        ]),
        A("Quadrate an einer Geraden", 14, f"<b>Angabe:</b> A(1 | −1) ist fest, B{N}(x | 0,5x + 2) wandert auf g. Die Quadrate heißen AB{N}C{N}D{N}, gegen den Uhrzeigersinn.", [
            [f"Für x = 4: Welche Koordinaten hat der Vektor {Vp('AB')}?", "§(3|5)", "B(4 | 4), also (4 − 1 | 4 + 1) = (3 | 5)", ["Berechne zuerst B."]],
            ["Für x = 4: Welche Koordinaten hat die Ecke D?", "§(-4|2)", f"{Vp('AB')} = (3 | 5) um 90° gedreht: (−5 | 3). D = (1 − 5 | −1 + 3) = (−4 | 2)", [f"{Vp('AD')} entsteht aus {Vp('AB')} durch eine Drehung um 90°."]],
            ["Für x = 4: Welche Koordinaten hat die Ecke C?", "§(-1|7)", "C = B + (−5 | 3) = (4 − 5 | 4 + 3) = (−1 | 7)", [f"{Vp('BC')} = {Vp('AD')}"]],
            [f"Welche Koordinaten hat D{N} in Abhängigkeit von x?", ["*(−0,5x − 2 | x − 2)", "(0,5x + 4 | x)", "(−0,5x − 3 | x − 1)", "(−0,5x + 4 | −x)"], f"{Vp(f'AB{N}')} = (x − 1 | 0,5x + 3) wird zu (−0,5x − 3 | x − 1). Mit A: (−0,5x − 2 | x − 2)", [f"{Vp(f'AB{N}')} = (x − 1 | 0,5x + 3)", "Drehen und dann A(1 | −1) addieren."]],
            [f"Welche Gleichung hat der Trägergraph der Punkte D{N}?", "§y=-2x-6", "x′ = −0,5x − 2, also x = −2x′ − 4 und y = −2x′ − 4 − 2 = −2x′ − 6", ["x = −2x′ − 4", "Zur Probe: D(−4 | 2) muss darauf liegen."]],
            ["Für welches x ist das Quadrat am kleinsten?", "§-0,4", f"[AB{N}] muss senkrecht auf g stehen: 2(x − 1) + (0,5x + 3) = 2,5x + 1 = 0, also x = −0,4", ["Das Quadrat ist am kleinsten, wenn die Seite am kürzesten ist.", "Skalarprodukt mit (2 | 1) gleich 0 setzen."]],
            ["Welchen Flächeninhalt hat dieses kleinste Quadrat?", "§9,8|FE", f"{Vp('AB')} = (−1,4 | 2,8), also A = 1,4² + 2,8² = 9,8", ["Seitenlänge zum Quadrat: Du brauchst keine Wurzel."]],
        ], b_quad),
        A("Rechtecke an einer Geraden", 15, f"<b>Angabe:</b> A(1 | 1) ist fest, B{N}(x | 0,5x − 3) wandert auf g. In den Rechtecken AB{N}C{N}D{N} ist [AB{N}] doppelt so lang wie [AD{N}]. Die Ecken laufen gegen den Uhrzeigersinn.", [
            ["Für x = 4: Welche Koordinaten hat die Ecke D<sub>1</sub>?", "§(2|2,5)", f"{Vp('AB')} = (3 | −2), gedreht (2 | 3), halbiert (1 | 1,5). D₁ = (1 + 1 | 1 + 1,5) = (2 | 2,5)", ["Zuerst um 90° drehen, dann mal 0,5.", "Danach A addieren."]],
            ["Für x = 4: Welche Koordinaten hat die Ecke C<sub>1</sub>?", "§(5|0,5)", "C₁ = B₁ + (1 | 1,5) = (4 + 1 | −1 + 1,5) = (5 | 0,5)", [f"{Vp('BC')} = {Vp('AD')}"]],
            ["Für x = 4: Welchen Flächeninhalt hat das Rechteck?", "§6,5|FE", f"{U('AB')}² = 3² + 2² = 13. A = {U('AB')} · ½ · {U('AB')} = 13 : 2 = 6,5", ["[AD] ist halb so lang wie [AB]. Dann brauchst du keine Wurzel."]],
            [f"Welche Koordinaten hat D{N} in Abhängigkeit von x?", ["*(−0,25x + 3 | 0,5x + 0,5)", "(−0,25x + 2 | 0,5x − 0,5)", "(−0,5x + 5 | x)", "(0,25x − 1 | −0,5x + 1,5)"], f"{Vp(f'AB{N}')} = (x − 1 | 0,5x − 4) wird gedreht zu (−0,5x + 4 | x − 1), halbiert (−0,25x + 2 | 0,5x − 0,5). Mit A: (−0,25x + 3 | 0,5x + 0,5)", [f"{Vp(f'AB{N}')} = (x − 1 | 0,5x − 4)", "Drehen, halbieren, dann A addieren."]],
            [f"Welche Gleichung hat der Trägergraph der Punkte D{N}?", "§y=-2x+6,5", "x′ = −0,25x + 3, also x = −4x′ + 12 und y = 0,5(−4x′ + 12) + 0,5 = −2x′ + 6,5", ["x = −4x′ + 12", "Zur Probe: D(2 | 2,5) muss darauf liegen."]],
            ["Welchen Flächeninhalt hat das kleinste Rechteck?", "§4,9|FE", f"[AB{N}] senkrecht auf g: 2(x − 1) + (0,5x − 4) = 2,5x − 6 = 0, also x = 2,4. {Vp('AB')} = (1,4 | −2,8) und A = ½ · (1,96 + 7,84) = 4,9", ["Wann ist [AB] am kürzesten? Skalarprodukt mit (2 | 1)", "x = 2,4. Berechne damit den Vektor von A nach B."]],
        ], b_recht),
        A("Schwerpunkt auf Wanderschaft", 14, f"<b>Angabe:</b> In den Dreiecken ABC{N} sind A(0 | 0) und B(6 | 0) fest. C{N}(x | 0,5x + 3) wandert auf der Geraden c.", [
            ["Welche Koordinaten hat der Schwerpunkt für x = 3?", "§(3|1,5)", "C(3 | 4,5): x: (0 + 6 + 3) : 3 = 3 und y: 4,5 : 3 = 1,5, also (3 | 1,5)", ["Addiere die drei Koordinaten und teile durch 3."]],
            ["Für welches x ist das Dreieck gleichschenklig mit der Basis [AB]?", "§3", "C muss über der Mitte von [AB] liegen, also x = 3", ["Wo liegt die Symmetrieachse des Dreiecks?"]],
            ["Der Schwerpunkt ist S(4 | 2). Welche Koordinaten hat dann C?", "§(6|6)", "x: 3 · 4 − 0 − 6 = 6 und y: 3 · 2 − 0 − 0 = 6, also (6 | 6)", ["Rechne rückwärts: mal 3, dann die Koordinaten von A und B abziehen."]],
            [f"Welche Gleichung hat der Trägergraph der Schwerpunkte S{N}?", "§y=0,5x", "x′ = (6 + x) : 3, also x = 3x′ − 6. y = (0,5(3x′ − 6) + 3) : 3 = 0,5x′", [f"S{N}((6 + x) : 3 | (0,5x + 3) : 3)", "x = 3x′ − 6"]],
            ["M ist die Mitte von [AB]. Mit welchem Faktor k wird die Gerade c von M aus gestreckt, damit die Gerade der Schwerpunkte entsteht?", "§1/3", f"Der Schwerpunkt liegt von M aus bei einem Drittel des Weges nach C. Es ist eine zentrische Streckung mit k = {B(1, 3)}.", ["Der Schwerpunkt teilt die Seitenhalbierende im Verhältnis 2 : 1."]],
            ["Welchen Flächeninhalt hat das Dreieck ABS, wenn das Dreieck ABC 12 FE groß ist?", "§4|FE", "Beide Dreiecke haben die Grundseite [AB]. S liegt nur ein Drittel so hoch wie C, also 12 : 3 = 4", ["Vergleiche die Höhen der beiden Dreiecke über [AB]."]],
        ], b_schwer),
    ],
)

# Jahrgangsstufentest Mathematik 8 II/III, Kachel 6: Pfeile, Vektoren und Determinanten
from itertools import permutations

from jst import *


def det(a, b, c, d):
    "Determinante mit den Zeilen a b und c d"
    return a * d - b * c


def pf(p, q):
    "Spitze minus Fuß"
    return (q[0] - p[0], q[1] - p[1])


# ---------- Bilder ----------
k = Gitter(-1, 8, -1, 6, u=46)
k.pf((1, 1), (6, 4)).p(1, 1, "A", -15, -5).p(6, 4, "B", 15, -8)
k.s((1, 1), (6, 1), (6, 4), c=ORANGE, w=2.6, e=STRICH)
p1 = k.bild("j8-6a", "Koordinatensystem mit dem Pfeil von A(1 | 1) nach B(6 | 4). Gestrichelt: 5 nach rechts und 3 nach oben")


def feldpfeil(x, y, dx, dy, c=BLAU, u=30):
    "Pfeil in einer der vier Tafeln auf Kästchenpapier"
    o = "".join(P(f"M{i} 0V190", "none", 1.2, "#c7d9ea") for i in range(5, 250, u)) + "".join(P(f"M0 {i}H250", "none", 1.2, "#c7d9ea") for i in range(5, 190, u))
    X1, Y1, X2, Y2 = 5 + x * u, 5 + y * u, 5 + (x + dx) * u, 5 + (y - dy) * u
    a = math.atan2(Y2 - Y1, X2 - X1)
    o += P(f"M{X1} {Y1}L{X2} {Y2}", "none", 5, c) + P(f"M{X2 - 17 * math.cos(a - 0.4):.1f} {Y2 - 17 * math.sin(a - 0.4):.1f}L{X2} {Y2} {X2 - 17 * math.cos(a + 0.4):.1f} {Y2 - 17 * math.sin(a + 0.4):.1f}", "none", 4.5, c)
    return o + kreis(X1, Y1, 5)


t1 = tafeln("j8-6b", [feldpfeil(3, 4, 3, 2), feldpfeil(6, 2, -3, -2), feldpfeil(6, 4, -3, 2), feldpfeil(3, 2, 3, -2)],
            "Vier Pfeile auf Kästchenpapier. A: 3 nach rechts, 2 nach oben. B: 3 nach links, 2 nach unten. C: 3 nach links, 2 nach oben. D: 3 nach rechts, 2 nach unten.")

k = Gitter(-1, 10, -1, 7, u=40)
k.pf((1, 4), (4, 6), c=INK).p(1, 4, "A", -14, -5).p(4, 6, "B", 15, -5)
k.pf((1, 1), (4, 3), "a", dx=-6, dy=-12).pf((8, 6), (5, 4), "b", ROT, dx=16, dy=18).pf((5, 1), (7, 4), "c", GRUEN, dx=-18, dy=-3).pf((7, 1), (9, 3), "d", LILA, dx=18, dy=12)
p2 = k.bild("j8-6c", "Koordinatensystem mit dem Pfeil von A(1 | 4) nach B(4 | 6) und vier weiteren: a von (1 | 1) nach (4 | 3), b von (8 | 6) nach (5 | 4), c von (5 | 1) nach (7 | 4), d von (7 | 1) nach (9 | 3)")

A_, B_, C, D = (3, 0), (6, 2), (5, 6), (2, 4)
k = Gitter(-1, 8, -1, 7, u=44)
k.s(A_, B_, C, D, zu=True, f="#d3e9f1").pf(A_, B_, w=4.5).p(*A_, "A", -14, -10).p(*B_, "B", 15, 3).p(*C, "C", 14, -6).p(*D, "D", -14, -5)
assert pf(A_, B_) == (3, 2) and pf(D, C) == (3, 2) and pf(B_, C) == (-1, 4) == pf(A_, D)
pg = k.bild("j8-6d", "Parallelogramm ABCD mit A(3 | 0), B(6 | 2), C(5 | 6), D(2 | 4). Die Seite von A nach B ist als Pfeil gezeichnet.")

k = Gitter(-1, 8, -1, 6, u=44)
k.s((1, 1), (5, 2), (6, 5), (2, 4), zu=True, f="#fff3b8").pf((1, 1), (5, 2)).pf((1, 1), (2, 4), c=ROT).p(1, 1, "A", -14, 4).p(5, 2, "B", 15, 8).p(6, 5, "C", 14, -6).p(2, 4, "D", -14, -6)
fl = k.bild("j8-6e", "Parallelogramm ABCD mit den Pfeilen von A(1 | 1) nach B(5 | 2) und von A nach D(2 | 4)")

k = Gitter(-1, 8, -1, 6, u=44)
k.s((1, 1), (6, 2), (3, 5), zu=True, f="#dff0d0").pf((1, 1), (6, 2)).pf((1, 1), (3, 5), c=ROT).p(1, 1, "A", -14, 4).p(6, 2, "B", 15, 8).p(3, 5, "C", 2, -14)
dr = k.bild("j8-6f", "Dreieck mit A(1 | 1), B(6 | 2), C(3 | 5). Von A aus gehen Pfeile nach B und nach C.")


def kreuz():
    "Determinante über Kreuz für das Hilfefenster"
    o = P("M96 22V178M284 22V178", "none", 4.5)
    o += P("M128 52L252 150", "none", 30, "#8ed6f8") + P("M252 52L128 150", "none", 30, "#f6b5ae")
    o += "".join(text(x, y, t, 46, halo="") for x, y, t in ((128, 68, "4"), (252, 68, "3"), (128, 166, "2"), (252, 166, "5")))
    x = 54
    for t, c in (("4 · 5", BLAU), (" − ", INK), ("3 · 2", ROT), (" = 14", INK)):
        o += text(x, 236, t, 32, c, anchor=0)
        x += breite(t, 32)
    return speicher("j8-6z", 380, 262, o, "")


kreuz()
groesst = max(det(*p) for p in permutations((7, 5, 2, -3)))
kachel(
    "6-pfeile",
    titel="Pfeile und Flächen",
    bild="bilder/mathe/ver7.svg",
    info="Vektoren, Verschiebung, Determinante",
    material="Papier, Bleistift und Geodreieck. Kein Taschenrechner!",
    start="Pfeile oder Determinanten kommen in jedem Test dran. Mit „Spitze minus Fuß“ und „über Kreuz“ schaffst du das meiste.",
    videos=[
        ["Parallelverschiebung", "PBMk22WGl9c", "4:36"],
        ["Vektoren", "PFGL6eZ8l-4", "2:14"],
        ["Vektoren im Koordinatensystem", "kAQtNeEhICg", "3:35"],
        ["Vektorkoordinaten berechnen", "SNz6HEsY2nY", "4:41"],
        ["Vektor und Gegenvektor", "1KaOJMZ48Ew", "3:00"],
        ["Mittelpunkt einer Strecke", "OICpoCB1B3A", "2:31"],
        ["Flächen im Koordinatensystem", "y7vrOG1QeQI", "8:48"],
    ],
    wissen=dict(
        bild="j8-6z.svg",
        alt="Determinante mit 4 und 3 oben, 2 und 5 unten. Blau verbunden sind 4 und 5, rot 3 und 2. Darunter steht 4 · 5 − 3 · 2 = 14.",
        text=[
            "<b>Pfeil:</b> Spitze minus Fuß. Aus A(1 | 1) und B(6 | 4) wird {AB} = {5|3}, also 5 nach rechts und 3 nach oben.",
            "<b>Derselbe Vektor:</b> Die Pfeile sind gleich lang, parallel und zeigen in dieselbe Richtung.",
            "<b>Gegenvektor:</b> Beide Vorzeichen ändern sich.",
            "<b>Mittelpunkt:</b> Zähle die x-Koordinaten zusammen und halbiere, dann dasselbe mit y.",
            "<b>Determinante:</b> über Kreuz malnehmen und abziehen",
            "<b>Fläche:</b> Nimm zwei Pfeile von einer Ecke aus, der erste steht links, der zweite rechts. Die Determinante ist die Fläche des Parallelogramms in FE. Das Dreieck ist halb so groß.",
        ],
    ),
    reihen=[
        A("Pfeile berechnen", 7, "Spitze minus Fuß: erst x, dann y. Gib die Koordinaten so ein: (5 | 3)", [
            [p1 + "Lies die Koordinaten von {AB} ab.", "§(5|3)", "5 nach rechts und 3 nach oben: {AB} = {5|3}", ["Wie viele Kästchen nach rechts? Wie viele nach oben?"], pf((1, 1), (6, 4))],
            ["Berechne {PQ} für P(2 | 7) und Q(3 | 1).", "§(1|-6)", "{3 − 2|1 − 7} = {1|−6}", ["Spitze ist Q, Fuß ist P. Rechne Q minus P."], pf((2, 7), (3, 1))],
            ["Berechne {AB} für A(−2 | 3) und B(3 | −2).", "§(5|-5)", "{3 − (−2)|−2 − 3} = {5|−5}", ["3 − (−2) ist 3 + 2."], pf((-2, 3), (3, -2))],
            [t1 + "Welcher Pfeil gehört zu {−3|2}?", ["A", "B", "*C", "D"], "−3 heißt 3 nach links, 2 heißt 2 nach oben. Das ist Pfeil C.", ["Die erste Zahl ist negativ. In welche Richtung geht es?"], True],
            ["Ein Pfeil hat die Koordinaten {0|−4}. Wohin zeigt er?", ["*genau nach unten", "genau nach oben", "genau nach links", "genau nach rechts"], "x ändert sich nicht, y wird um 4 kleiner.", ["0 nach rechts und −4 nach oben"], True],
        ]),
        A("Determinanten", 7, "Über Kreuz: links oben mal rechts unten, minus rechts oben mal links unten.", [
            ["Berechne: ${4 3; 2 5}$", "§14", "4 · 5 − 3 · 2 = 20 − 6 = 14", ["Zuerst 4 · 5. Was ziehst du ab?"], det(4, 3, 2, 5)],
            ["Berechne: ${6 2; 1 3}$", "§16", "6 · 3 − 2 · 1 = 18 − 2 = 16", ["6 · 3 minus 2 · 1"], det(6, 2, 1, 3)],
            ["Berechne: ${5 −2; 4 3}$", "§23", "5 · 3 − (−2) · 4 = 15 + 8 = 23", ["(−2) · 4 = −8. Minus −8 heißt plus 8."], det(5, -2, 4, 3)],
            ["Berechne: ${0,5 4; 3 8}$", "§-8", "0,5 · 8 − 4 · 3 = 4 − 12 = −8", ["0,5 · 8 ist die Hälfte von 8."], det(0.5, 4, 3, 8)],
            ["Berechne: ${−1 6; 2 −7}$", "§-5", "(−1) · (−7) − 6 · 2 = 7 − 12 = −5", ["Minus mal Minus gibt Plus."], det(-1, 6, 2, -7)],
        ]),
        A("Mittelpunkt einer Strecke", 7, "Der Mittelpunkt liegt genau zwischen den beiden Punkten: zusammenzählen, dann halbieren.", [
            ["Berechne den Mittelpunkt von [AB] für A(2 | 5) und B(8 | 9).", "§(5|7)", "(2 + 8) : 2 = 5 und (5 + 9) : 2 = 7, also M(5 | 7)", ["Rechne x und y getrennt."], ((2 + 8) / 2, (5 + 9) / 2)],
            ["Berechne den Mittelpunkt von [AB] für A(1 | 7) und B(8 | 3).", "§(4,5|5)", "(1 + 8) : 2 = 4,5 und (7 + 3) : 2 = 5, also M(4,5 | 5)", ["Auch Kommazahlen sind erlaubt."], ((1 + 8) / 2, (7 + 3) / 2)],
            ["Berechne den Mittelpunkt von [AB] für A(−3 | 6) und B(5 | −2).", "§(1|2)", "(−3 + 5) : 2 = 1 und (6 + (−2)) : 2 = 2, also M(1 | 2)", ["−3 + 5 = 2"], ((-3 + 5) / 2, (6 - 2) / 2)],
            ["So rechnet Jan den Mittelpunkt von A(1 | 1) und B(7 | 5) aus. Was ist falsch? $(7 − 1) : 2 = 3$ $(5 − 1) : 2 = 2$", ["*Er hätte addieren müssen.", "Er hätte nicht halbieren dürfen.", "Er hat x und y vertauscht."], "Richtig ist (1 + 7) : 2 = 4 und (1 + 5) : 2 = 3, also M(4 | 3).", ["Zeichne A und B. Kann (3 | 2) in der Mitte liegen?"], ((1 + 7) / 2, (1 + 5) / 2) == (4, 3)],
        ]),
        A("Verschieben", 8, "Bei einer Parallelverschiebung wandern alle Punkte gleich weit in dieselbe Richtung.", [
            ["Verschiebe A(2 | 1) mit dem Vektor {3|2}. Wo liegt A′?", "§(5|3)", "2 + 3 = 5 und 1 + 2 = 3, also A′(5 | 3)", ["Geh von A aus 3 nach rechts und 2 nach oben."], (2 + 3, 1 + 2)],
            ["A(4 | 1) landet bei A′(1 | 3). Welcher Vektor verschiebt A?", "§(-3|2)", "Spitze minus Fuß: {1 − 4|3 − 1} = {−3|2}", ["Der Pfeil beginnt bei A und endet bei A′."], pf((4, 1), (1, 3))],
            ["Nach der Verschiebung mit {2|−5} liegt der Punkt bei A′(5 | 3). Wo lag A?", "§(3|8)", "Rückwärts: 5 − 2 = 3 und 3 − (−5) = 8, also A(3 | 8)", ["Zieh den Vektor wieder ab.", "3 − (−5) = 3 + 5"], (5 - 2, 3 + 5)],
            ["Du verschiebst eine Figur mit {4|−7}. Welcher Vektor bringt sie wieder zurück?", "§(-4|7)", "Der Gegenvektor hat die anderen Vorzeichen: {−4|7}", ["4 nach rechts macht man rückgängig mit 4 nach …"], (-4, 7)],
            ["Was ändert sich bei einer Parallelverschiebung?", ["*nur die Lage der Figur", "die Größe der Figur", "die Winkel der Figur", "die Reihenfolge der Ecken"], "Die Figur wird nur verschoben. Längen und Winkel bleiben gleich.", ["Schieb dein Geodreieck über den Tisch. Was ist danach anders?"], True],
        ]),
        A("Derselbe Vektor?", 8, "Alle Pfeile mit gleicher Länge und gleicher Richtung gehören zu einem Vektor.", [
            [p2 + "Welcher Pfeil gehört zum selben Vektor wie {AB}?", ["*a", "b", "c", "d"], "{AB} = {3|2}. Auch a geht 3 nach rechts und 2 nach oben.", ["Zähle bei jedem Pfeil die Kästchen nach rechts und nach oben."], pf((1, 4), (4, 6)) == pf((1, 1), (4, 3))],
            [p2 + "Der Pfeil b gehört nicht zum selben Vektor wie {AB}. Warum?", ["*Er zeigt in die entgegengesetzte Richtung.", "Er ist kürzer.", "Er ist nicht parallel."], "b = {−3|−2}. Er ist gleich lang und parallel, zeigt aber in die andere Richtung.", ["Wo ist die Spitze von b?"], pf((8, 6), (5, 4)) == (-3, -2)],
            [p2 + "Der Pfeil d gehört nicht zum selben Vektor wie {AB}. Warum?", ["*Länge und Richtung sind anders.", "Nur der Anfangspunkt ist anders.", "Er zeigt genau in die Gegenrichtung."], "d = {2|2}, aber {AB} = {3|2}.", ["Zähle die Kästchen: Wie weit geht d nach rechts?"], pf((7, 1), (9, 3)) == (2, 2)],
            ["Gegeben sind A(1 | 2), B(4 | 6) und C(0 | −1). {CD} gehört zum selben Vektor wie {AB}. Wo liegt D?", "§(3|3)", "{AB} = {3|4}. Von C aus: 0 + 3 = 3 und −1 + 4 = 3, also D(3 | 3)", ["Berechne zuerst {AB}.", "Geh dann von C aus genauso weit."], (0 + 3, -1 + 4)],
        ]),
        A("Parallelogramm", 8, "Gegenüberliegende Seiten sind parallel und gleich lang.", [
            [pg + "{AB} = {3|2}. Welche Koordinaten hat {DC}?", "§(3|2)", "{DC} gehört zum selben Vektor wie {AB}: {3|2}", ["Die Seiten liegen sich gegenüber. Zeigen beide Pfeile in dieselbe Richtung?"], pf(D, C)],
            [pg + "{AB} = {3|2}. Welche Koordinaten hat {CD}?", "§(-3|-2)", "{CD} zeigt genau andersherum: {−3|−2}", ["Der Pfeil beginnt bei C und endet bei D."], pf(C, D)],
            [pg + "{BC} = {−1|4}. Welche Koordinaten hat {DA}?", "§(1|-4)", "{DA} ist der Gegenvektor zu {BC}: {1|−4}", ["{AD} ist genauso wie {BC}. Und {DA}?"], pf(D, A_)],
            ["Ein Parallelogramm ABCD hat die Ecken A(0 | 0), B(4 | 1) und C(6 | 4). Wo liegt D?", "§(2|3)", "{BC} = {2|3}. Von A aus: D(0 + 2 | 0 + 3) = D(2 | 3)", ["Von A nach D geht es genauso weit wie von B nach C.", "Mach dir eine Zeichnung."], pf((4, 1), (6, 4))],
        ]),
        A("Flächen berechnen", 9, "Die beiden Pfeile beginnen an derselben Ecke. Der erste steht links, der zweite rechts.", [
            [fl + "Welche Rechnung gehört zur Fläche des Parallelogramms?", ["*4 · 3 − 1 · 1", "4 · 1 − 1 · 3", "4 · 3 + 1 · 1", "5 · 4 − 2 · 2"], "{AB} = {4|1} und {AD} = {1|3}, also {4 1; 1 3} = 4 · 3 − 1 · 1", ["Lies zuerst {AB} und {AD} ab."], det(4, 1, 1, 3) == 4 * 3 - 1 * 1],
            [fl + "Wie groß ist die Fläche des Parallelogramms?", "§11|FE", "{4 1; 1 3} = 12 − 1 = 11", ["{AB} = {4|1} und {AD} = {1|3}"], det(4, 1, 1, 3)],
            [fl + "Wie groß ist die Fläche des Dreiecks ABD?", "§5,5|FE", "Die Hälfte des Parallelogramms: 11 : 2 = 5,5", ["Die Strecke [BD] teilt das Parallelogramm in zwei gleiche Dreiecke."], det(4, 1, 1, 3) / 2],
            ["Wie groß ist die Fläche des Parallelogramms mit {AB} = {5|0} und {AD} = {2|3}?", "§15|FE", "{5 2; 0 3} = 5 · 3 − 2 · 0 = 15", ["Schreib die Pfeile nebeneinander: {5 2; 0 3}"], det(5, 2, 0, 3)],
            ["Ole berechnet eine Fläche und erhält −8 FE. Woran liegt das?", ["*Er hat die beiden Pfeile vertauscht.", "Die Fläche liegt unter der x-Achse.", "Er hat das Halbieren vergessen."], "Vertauschst du die Pfeile, ändert sich das Vorzeichen. Die Fläche ist 8 FE groß.", ["Eine Fläche ist nie negativ. Was passiert beim Vertauschen der Spalten?"], det(1, 4, 3, 1) == -det(4, 1, 1, 3)],
        ]),
        A("Knobeln", 9, "Hier fehlt etwas oder du darfst selbst einsetzen.", [
            ["Setz 7, 5, 2 und −3 so ein, dass der Wert möglichst groß wird. Wie groß ist er dann? ${☐ ☐; ☐ ☐}$", "§41", "7 · 5 − 2 · (−3) = 35 + 6 = 41", ["Das erste Produkt soll groß sein.", "Das zweite wird abgezogen. Es soll also möglichst klein sein, am besten negativ."], groesst],
            ["Welche Zahl ist x? ${3 x; 2 4} = 2$", "§5", "12 − 2x = 2, also 2x = 10 und x = 5", ["Schreib die Determinante aus: 3 · 4 − x · 2"], (12 - 2) / 2],
            ["Welche Zahl ist x? ${x 2; 3 4} = 10$", "§4", "4x − 6 = 10, also 4x = 16 und x = 4", ["x · 4 − 2 · 3 = 10"], (10 + 6) / 4],
            ["Du vertauschst die beiden Spalten einer Determinante. Was passiert mit dem Wert?", ["*Nur das Vorzeichen ändert sich.", "Er bleibt gleich.", "Er wird doppelt so groß.", "Er wird 0."], "{4 3; 2 5} = 14, aber {3 4; 5 2} = 6 − 20 = −14", ["Probier es mit {4 3; 2 5} aus."], det(3, 4, 5, 2) == -det(4, 3, 2, 5)],
            ["Zwei Pfeile haben die Determinante 0. Was heißt das? ${6 3; 4 2} = 0$", ["*Die Pfeile sind parallel.", "Die Pfeile sind gleich lang.", "Die Pfeile stehen senkrecht aufeinander."], "Sie spannen keine Fläche auf. {6|4} und {3|2} zeigen in dieselbe Richtung.", ["Die Fläche ist 0. Wie müssen die Pfeile dann liegen?"], det(6, 3, 4, 2) == 0],
        ]),
        A("Rückwärts rechnen", 9, "Jetzt fehlt ein Punkt. Mach zur Probe eine kleine Zeichnung.", [
            ["{AB} = {4|−1} und A(−1 | 2). Wo liegt B?", "§(3|1)", "−1 + 4 = 3 und 2 + (−1) = 1, also B(3 | 1)", ["Geh von A aus 4 nach rechts und 1 nach unten."], (-1 + 4, 2 - 1)],
            ["{AB} = {5|−2} und B(3 | 1). Wo liegt A?", "§(-2|3)", "3 − 5 = −2 und 1 − (−2) = 3, also A(−2 | 3)", ["Geh von B aus rückwärts: 5 nach links und 2 nach oben."], (3 - 5, 1 + 2)],
            ["M(3 | 4) ist der Mittelpunkt von [AB], und A liegt bei (1 | 1). Wo liegt B?", "§(5|7)", "Von A nach M sind es 2 nach rechts und 3 nach oben. Noch einmal so weit: B(5 | 7)", ["Von A nach M ist es genauso weit wie von M nach B."], (2 * 3 - 1, 2 * 4 - 1)],
            ["Das Dreieck A(0 | 0), B(6 | 2), C(2 | 6) wird verschoben. A′ liegt bei (−2 | 1). Wo liegt C′?", "§(0|7)", "Der Vektor ist {−2|1}. 2 + (−2) = 0 und 6 + 1 = 7, also C′(0 | 7)", ["Mit welchem Vektor wurde A verschoben? C wandert genauso weit."], (2 - 2, 6 + 1)],
        ]),
        A("Dreiecke berechnen", 10, "Zwei Pfeile von einer Ecke aus, Determinante, dann halbieren.", [
            [dr + "Gib {AB} an.", "§(5|1)", "{6 − 1|2 − 1} = {5|1}", ["Spitze minus Fuß"], pf((1, 1), (6, 2))],
            [dr + "Gib {AC} an.", "§(2|4)", "{3 − 1|5 − 1} = {2|4}", ["Spitze minus Fuß"], pf((1, 1), (3, 5))],
            [dr + "Wie groß ist die Fläche des Dreiecks?", "§9|FE", "{5 2; 1 4} = 20 − 2 = 18, die Hälfte davon ist 9", ["{AB} = {5|1} und {AC} = {2|4}", "Vergiss das Halbieren nicht."], det(5, 2, 1, 4) / 2],
            ["Wie groß ist die Fläche des Dreiecks A(0 | 0), B(4 | 0), C(1 | 6)?", "§12|FE", "{4 1; 0 6} = 24, die Hälfte davon ist 12", ["Von A aus: {AB} = {4|0} und {AC} = {1|6}"], det(4, 1, 0, 6) / 2],
            ["Ein Dreieck mit {AB} = {6|0} und {AC} = {3|x} hat die Fläche 15 FE. Welche positive Zahl ist x?", "§5", "{6 3; 0 x} = 6x und 6x : 2 = 15, also 3x = 15 und x = 5", ["Die Determinante ist 6x. Was kommt nach dem Halbieren heraus?"], 15 / 3],
        ]),
    ],
)

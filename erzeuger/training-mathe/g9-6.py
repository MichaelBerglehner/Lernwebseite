# Grundwissentest Mathematik 9, Kachel 6: Pfeile und Flächen. Im Zweig I kommt die Drehung dazu.
from grund import *

HELL, GELB_, GRUEN_, ROT_ = "#d3e9f1", "#fff3b8", "#dff0d0", "#f8d5d0"


def det(a, b, c, d):
    "Determinante mit den Zeilen a b und c d"
    return a * d - b * c


def pf(p, q):
    "Spitze minus Fuß"
    return (q[0] - p[0], q[1] - p[1])


def plus(p, *v):
    return (p[0] + sum(x for x, _ in v), p[1] + sum(y for _, y in v))


def mitte(p, q):
    return ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)


def dreh(Z, P_, n):
    "P um Z gedreht, n-mal 90 Grad gegen den Uhrzeigersinn"
    x, y = pf(Z, P_)
    for _ in range(n % 4):
        x, y = -y, x
    return (Z[0] + x, Z[1] + y)


def dreieck_fl(A_, B_, C):
    a, b = pf(A_, B_), pf(A_, C)
    return abs(det(a[0], b[0], a[1], b[1])) / 2


# ---------- Bilder ----------
A1, B1, C1, D1 = (-2, 1), (2, 4), (5, 3), (3, -1)
k = Gitter(-3, 7, -2, 6, u=42)
k.pf(A1, B1).p(*A1, "A", -14, -6).p(*B1, "B", 15, -6).pf(C1, D1, c=ROT).p(*C1, "C", 14, -6).p(*D1, "D", -15, 8)
p1 = k.bild("g9-6a", "Koordinatensystem mit zwei Pfeilen: von A(−2 | 1) nach B(2 | 4) und von C(5 | 3) nach D(3 | −1)")

A2, B2, D2 = (-1, 0), (3, 1), (1, 3)
C2 = plus(B2, pf(A2, D2))
k = Gitter(-2, 7, -1, 6, u=44, ohne=(-1,), vorn=True)
k.s(A2, B2, C2, D2, zu=True, f=GELB_).pf(A2, B2).pf(A2, D2, c=ROT).p(*A2, "A", -14, -7).p(*B2, "B", 15, 8).p(*C2, "C", 14, -6).p(*D2, "D", -14, -6)
p2 = k.bild("g9-6b", "Parallelogramm ABCD mit den Pfeilen von A(−1 | 0) nach B(3 | 1) und von A nach D(1 | 3)")

T3, v3 = ((-3, 2), (-1, 3), (-2, 5)), (5, -3)
k = Gitter(-4, 6, -2, 6, u=42, vorn=True)
k.s(*T3, zu=True, f="#dfe4e6").s(*(plus(p, v3) for p in T3), zu=True, f="#bfe6f9")
for (x, y), n, dx, dy, dyb in zip(T3, "PQR", (-15, 9, 0), (8, -12, -13), (16, -12, -13)):
    k.p(x, y, n, dx, dy).p(x + 5, y - 3, n + "′", dx + 2, dyb, BLAU)
p3 = k.bild("g9-6c", "Koordinatensystem mit dem Dreieck P(−3 | 2), Q(−1 | 3), R(−2 | 5) und dem verschobenen Dreieck P′(2 | −1), Q′(4 | 0), R′(3 | 2)")

A4, B4, C4 = (-2, -1), (4, 1), (0, 4)
k = Gitter(-3, 6, -2, 6, u=44, vorn=True)
k.s(A4, B4, C4, zu=True, f=GRUEN_).pf(A4, B4).pf(A4, C4, c=ROT).p(*A4, "A", -14, 4).p(*B4, "B", 15, 8).p(*C4, "C", 15, -4)
p4 = k.bild("g9-6d", "Dreieck mit A(−2 | −1), B(4 | 1), C(0 | 4). Von A aus gehen Pfeile nach B und nach C.")

# Fenster: Rechteck mit Halbkreis
f = Figur(-0.9, 3.8, -0.9, 5.3, u=46, rand=8)
f.s((0, 0), (3, 0), (3, 3.6), (0, 3.6), zu=True, fill=HELL)
f.bogen((1.5, 3.6), 1.5, 0, 180, zu=True, fill=GELB_).t(1.5, -0.7, "2x", 25).t(-0.48, 1.65, "3x", 25)
e1 = f.bild("g9-6e", "Fenster aus einem Rechteck, 2x breit und 3x hoch, mit einem Halbkreis darüber. Der Halbkreis ist so breit wie das Rechteck.")

# Quadrat im Quadrat
f = Figur(0, 5, -0.85, 5, u=48, rand=8)
a, b = 1.5, 3.5
aussen, innen = [(0, 0), (5, 0), (5, 5), (0, 5)], [(a, a), (b, a), (b, b), (a, b)]
for i, c in enumerate((HELL, "#fff", "#fff", "#fff")):
    f.s(aussen[i], aussen[(i + 1) % 4], innen[(i + 1) % 4], innen[i], zu=True, fill=c)
f.s(*innen, zu=True, fill=GELB_).t(2.5, -0.68, "10 cm", 23).t(2.5, 2.35, "4 cm", 22)
e2 = f.bild("g9-6f", "Großes Quadrat mit 10 cm Seitenlänge, genau in der Mitte ein kleines Quadrat mit 4 cm. Die Ecken sind verbunden, so entstehen vier gleiche Trapeze.")


# Zweig I: Drehung
def drehtafel(bild_, dx, dy):
    "Graue Figur, Drehpunkt und blaue Bildfigur. dx, dy: Platz für das Z"
    Z, FIG = (125, 100), ((0, 0), (70, 0), (70, 32), (32, 32))
    punkte = lambda g: "M" + "L".join(f"{Z[0] + x} {Z[1] - y}" for x, y in g) + "Z"  # noqa: E731
    return P(punkte([(x + 6, y + 6) for x, y in FIG]), "#cfd6d9", 3) + P(punkte([bild_(x + 6, y + 6) for x, y in FIG]), "#8ed6f8", 3, BLAU) + kreis(*Z, 5.5) + text(Z[0] + dx, Z[1] + dy, "Z", 21)


d4 = tafeln("g9-6g", [
    drehtafel(lambda x, y: (-y, x), 0, 25),
    drehtafel(lambda x, y: (y, -x), -15, 7),
    drehtafel(lambda x, y: (-x, -y), 15, 20),
    drehtafel(lambda x, y: (-x, y), 0, 25),
], "Vier Zeichnungen. Die graue Figur liegt rechts oben von Z. Die blaue liegt bei A: links oben, eine Vierteldrehung gegen den Uhrzeigersinn. B: rechts unten, eine Vierteldrehung im Uhrzeigersinn. C: links unten, eine halbe Drehung. D: links oben, gespiegelt.")
k = Gitter(-5, 6, -5, 6, u=36)
k.p(0, 0, "Z", -15, -9).p(4, 1, "P", 14, -7).s((0, 0), (4, 1), c=INK, w=2.6, e=STRICH)
d5 = k.bild("g9-6h", "Koordinatensystem mit dem Drehpunkt Z(0 | 0) und dem Punkt P(4 | 1)")

WISSEN = [
    "<b>Pfeil:</b> Spitze minus Fuß. Aus A(−2 | 1) und B(2 | 4) wird {AB} = {4|3}.",
    "<b>Mittelpunkt:</b> Zähle die x-Koordinaten zusammen und halbiere, dann dasselbe mit y.",
    "<b>Verschiebung:</b> Jeder Punkt wandert mit demselben Vektor: erst nach rechts oder links, dann nach oben oder unten.",
    "<b>Fläche:</b> Nimm zwei Pfeile von einer Ecke aus und schreib sie nebeneinander. {4 2; 1 3} = 4 · 3 − 2 · 1 = 10. So groß ist das Parallelogramm in FE, das Dreieck ist halb so groß.",
]
TRAPEZ = "<b>Trapez:</b> Zähle die beiden parallelen Seiten zusammen, halbiere und nimm mal Höhe."
DREHUNG = "<b>Drehung:</b> Ein positiver Winkel heißt gegen den Uhrzeigersinn. Bei 90° um Z wird aus dem Pfeil {3|1} der Pfeil {−1|3}."
VIDEOS = [
    ["Vektorkoordinaten berechnen", "SNz6HEsY2nY", "4:41"],
    ["Vektor und Gegenvektor", "1KaOJMZ48Ew", "3:00"],
    ["Mittelpunkt einer Strecke", "OICpoCB1B3A", "2:31"],
    ["Parallelverschiebung", "PBMk22WGl9c", "4:36"],
    ["Flächen im Koordinatensystem", "y7vrOG1QeQI", "8:48"],
]
DREHVIDEOS = [
    ["Drehung", "-rys5FPvQAo", "6:48"],
    ["Drehwinkel und Eigenschaften", "a96HQbwafJU", "4:28"],
    ["Drehungen konstruieren", "tM30Nr8Toz0", "6:51"],
]

pfeile = A("Pfeile berechnen", 6, "Spitze minus Fuß: erst x, dann y. Gib die Koordinaten so ein: (4 | 3)", [
    [p1 + "Lies die Koordinaten von {AB} ab.", "§(4|3)", "4 nach rechts und 3 nach oben: {AB} = {4|3}", ["Wie viele Kästchen nach rechts? Wie viele nach oben?"], pf(A1, B1)],
    [p1 + "Lies die Koordinaten von {CD} ab.", "§(-2|-4)", "2 nach links und 4 nach unten: {CD} = {−2|−4}", ["Nach links und nach unten zählst du negativ."], pf(C1, D1)],
    ["Berechne {PQ} für P(−3 | 5) und Q(1 | −2).", "§(4|-7)", "{1 − (−3)|−2 − 5} = {4|−7}", ["Spitze ist Q, Fuß ist P. Rechne Q minus P."], pf((-3, 5), (1, -2))],
    ["{AB} = {−3|6} und A(2 | −1). Wo liegt B?", "§(-1|5)", "2 + (−3) = −1 und −1 + 6 = 5, also B(−1 | 5)", ["Geh von A aus 3 nach links und 6 nach oben."], plus((2, -1), (-3, 6))],
    ["{AB} = {4|−2} und B(1 | 3). Wo liegt A?", "§(-3|5)", "1 − 4 = −3 und 3 − (−2) = 5, also A(−3 | 5)", ["Geh von B aus rückwärts: 4 nach links und 2 nach oben."], plus((1, 3), (-4, 2))],
])
mittelpunkt = A("Mittelpunkt einer Strecke", 6, "Zusammenzählen, dann halbieren. Erst x, dann y.", [
    ["Berechne den Mittelpunkt von [AB] für A(−4 | 7) und B(2 | 3).", "§(-1|5)", "(−4 + 2) : 2 = −1 und (7 + 3) : 2 = 5, also M(−1 | 5)", ["−4 + 2 = −2"], mitte((-4, 7), (2, 3))],
    ["Berechne den Mittelpunkt von [AB] für A(3 | −8) und B(10 | 2).", "§(6,5|-3)", "(3 + 10) : 2 = 6,5 und (−8 + 2) : 2 = −3, also M(6,5 | −3)", ["Auch Kommazahlen sind erlaubt."], mitte((3, -8), (10, 2))],
    ["Ist M(4 | 6) der Mittelpunkt von [AB] für A(−3 | 2) und B(11 | 9)?", ["ja", "*nein"], "x passt: (−3 + 11) : 2 = 4. Aber (2 + 9) : 2 = 5,5 und nicht 6.", ["Rechne beide Koordinaten nach."], mitte((-3, 2), (11, 9)) == (4, 5.5)],
    ["M(2 | 5) ist der Mittelpunkt von [AB], und A liegt bei (−1 | 8). Wo liegt B?", "§(5|2)", "Von A nach M geht es 3 nach rechts und 3 nach unten. Noch einmal so weit: B(5 | 2)", ["Von M nach B ist es genauso weit wie von A nach M."], (2 * 2 + 1, 2 * 5 - 8)],
    ["Eine Raute ABCD hat die Ecken A(−2 | 1) und C(6 | 7). In welchem Punkt schneiden sich die Diagonalen?", "§(2|4)", "(−2 + 6) : 2 = 2 und (1 + 7) : 2 = 4, also (2 | 4)", ["Die Diagonalen halbieren sich."], mitte((-2, 1), (6, 7))],
])
schieben = A("Verschieben", 7, "Alle Punkte wandern gleich weit in dieselbe Richtung.", [
    [p3 + "Das graue Dreieck wurde verschoben. Wie heißt der Vektor?", "§(5|-3)", "Von P(−3 | 2) nach P′(2 | −1): {5|−3}", ["Nimm einen Punkt und sein Bild: Spitze P′, Fuß P"], pf(T3[0], plus(T3[0], v3))],
    ["Verschiebe P(−4 | 2) mit dem Vektor {6|−5}. Wo liegt P′?", "§(2|-3)", "−4 + 6 = 2 und 2 − 5 = −3, also P′(2 | −3)", ["6 nach rechts und 5 nach unten"], plus((-4, 2), (6, -5))],
    ["Tim verschiebt A(1 | 4) mit {3|−2} und landet bei (−1 | 7). Was hat er falsch gemacht?", ["*Er hat die beiden Zahlen im Vektor vertauscht.", "Er hat in die falsche Richtung verschoben.", "Er hat den Mittelpunkt berechnet."], "Er ist 2 nach links und 3 nach oben gegangen. Richtig ist A′(4 | 2).", ["Wie weit ist Tim nach links und nach oben gegangen?"], plus((1, 4), (-2, 3)) == (-1, 7)],
    ["Nach der Verschiebung mit {−4|3} liegt Q′ im Ursprung (0 | 0). Wo lag Q?", "§(4|-3)", "Rückwärts mit {4|−3}: Q(4 | −3)", ["Der Gegenvektor bringt den Punkt zurück."], (4, -3)],
    ["Eine Figur wird zuerst mit {2|5} und dann mit {−6|1} verschoben. Welcher einzige Vektor macht dasselbe?", "§(-4|6)", "2 + (−6) = −4 und 5 + 1 = 6, also {−4|6}", ["Zähle die oberen Zahlen zusammen, dann die unteren."], plus((2, 5), (-6, 1))],
])
flaeche_ = A("Fläche mit der Determinante", 7, "Über Kreuz: links oben mal rechts unten, minus rechts oben mal links unten.", [
    ["Berechne: ${5 2; 3 4}$", "§14", "5 · 4 − 2 · 3 = 20 − 6 = 14", ["Zuerst 5 · 4. Was ziehst du ab?"], det(5, 2, 3, 4)],
    ["Berechne: ${3 −2; 2 5}$", "§19", "3 · 5 − (−2) · 2 = 15 + 4 = 19", ["(−2) · 2 = −4. Minus −4 heißt plus 4."], det(3, -2, 2, 5)],
    [p2 + "Gib {AD} an.", "§(2|3)", "{1 − (−1)|3 − 0} = {2|3}", ["Von A nach D: nach rechts und nach oben zählen"], pf(A2, D2)],
    [p2 + "{AB} = {4|1}. Wie groß ist die Fläche des Parallelogramms?", "§10|FE", "{4 2; 1 3} = 12 − 2 = 10", ["Schreib {AB} und {AD} nebeneinander: {4 2; 1 3}"], det(4, 2, 1, 3)],
    [p2 + "Wie groß ist die Fläche des Dreiecks ABD?", "§5|FE", "Die Hälfte des Parallelogramms: 10 : 2 = 5", ["Die Strecke [BD] teilt das Parallelogramm in zwei gleiche Dreiecke."], det(4, 2, 1, 3) / 2],
])
ergaenzen = A("Parallelogramm ergänzen", 8, "Zeichne die Punkte auf Karopapier. Dann siehst du sofort, ob es stimmt.", [
    ["Ein Parallelogramm ABCD hat die Ecken A(0 | 0), B(5 | 1) und D(2 | 4). Wo liegt C?", "§(7|5)", "{AD} = {2|4}. Von B aus: 5 + 2 = 7 und 1 + 4 = 5, also C(7 | 5)", ["Von B nach C geht es genauso wie von A nach D."], plus((5, 1), (2, 4))],
    ["Die Fläche eines Parallelogramms ABCD ist {4 1; 2 3}. A liegt bei (1 | 1), in der ersten Spalte steht {AB}. Wo liegt B?", "§(5|3)", "{AB} = {4|2}, also B(1 + 4 | 1 + 2) = B(5 | 3)", ["Die erste Spalte ist links: 4 oben und 2 unten."], plus((1, 1), (4, 2))],
    ["Die Fläche eines Parallelogramms ABCD ist {4 1; 2 3}. A liegt bei (1 | 1), in der zweiten Spalte steht {AD}. Wo liegt D?", "§(2|4)", "{AD} = {1|3}, also D(1 + 1 | 1 + 3) = D(2 | 4)", ["Die zweite Spalte ist rechts: 1 oben und 3 unten."], plus((1, 1), (1, 3))],
    ["Wo liegt dann die Ecke C? A liegt bei (1 | 1), {AB} = {4|2} und {AD} = {1|3}.", "§(6|6)", "Beide Pfeile hintereinander: 1 + 4 + 1 = 6 und 1 + 2 + 3 = 6, also C(6 | 6)", ["Geh von A nach B und dann weiter mit {AD}."], plus((1, 1), (4, 2), (1, 3))],
    ["In einem Parallelogramm ABCD ist {AB} = {3|−1}. Welcher Pfeil hat auch diese Koordinaten?", ["*der Pfeil von D nach C", "der Pfeil von C nach D", "der Pfeil von B nach A", "der Pfeil von A nach C"], "Gegenüberliegende Seiten sind parallel und gleich lang. {DC} zeigt in dieselbe Richtung wie {AB}.", ["Welche Seite liegt [AB] gegenüber? Achte auf die Richtung."], True],
])
umfang_ = A("Umfang und Fläche mit x", 7, "Rechne mit x wie mit einer Zahl.", [
    [e1 + "Wie groß ist der Radius des Halbkreises?", "§term:x", "Der Durchmesser ist so lang wie die Breite: 2x. Die Hälfte davon ist x.", ["Wie lang ist der Durchmesser?"], lambda x: 2 * x / 2],
    [e1 + "Wie groß ist die Fläche des Rechtecks?", "§term:6x²", "2x · 3x = 6x^2", ["Zahlen mal Zahlen, x mal x"], lambda x: 2 * x * 3 * x],
    ["Ein Rechteck ist dreimal so lang wie breit. Die Breite ist x. Welcher Term gibt nicht den Umfang an?", ["x + 3x + x + 3x", "2 · (x + 3x)", "8x", "*x · 3x"], "x · 3x ist die Fläche. Die anderen drei ergeben 8x.", ["Umfang heißt: einmal außen herum. Setz x = 2 ein."], [2 + 6 + 2 + 6, 2 * (2 + 6), 8 * 2, 2 * 6] == [16, 16, 16, 12]],
    ["Ein Trapez hat die parallelen Seiten 9 m und 5 m und die Höhe 6 m. Wie groß ist seine Fläche?", "§42|m²", "(9 + 5) : 2 · 6 = 7 · 6 = 42", ["Mittlere Länge mal Höhe"], (9 + 5) / 2 * 6],
    ["Ein Quadrat hat die Seitenlänge x. Du verlängerst zwei gegenüberliegende Seiten um 4. Um wie viel wächst die Fläche?", "§term:4x", "x · (x + 4) − x^2 = 4x", ["Es kommt ein Streifen dazu. Wie lang und wie breit ist er?"], lambda x: x * (x + 4) - x * x],
])
dreiecke = A("Dreiecke im Koordinatensystem", 8, "Zwei Pfeile von einer Ecke aus, Determinante, dann halbieren.", [
    [p4 + "Gib {AB} an.", "§(6|2)", "{4 − (−2)|1 − (−1)} = {6|2}", ["Spitze minus Fuß"], pf(A4, B4)],
    [p4 + "Gib {AC} an.", "§(2|5)", "{0 − (−2)|4 − (−1)} = {2|5}", ["Spitze minus Fuß"], pf(A4, C4)],
    [p4 + "Wie groß ist die Fläche des Dreiecks?", "§13|FE", "{6 2; 2 5} = 30 − 4 = 26, die Hälfte davon ist 13", ["{AB} = {6|2} und {AC} = {2|5}", "Vergiss das Halbieren nicht."], dreieck_fl(A4, B4, C4)],
    ["Wie groß ist die Fläche des Dreiecks A(1 | 2), B(9 | 2), C(4 | 7)?", "§20|FE", "{8 3; 0 5} = 40, die Hälfte davon ist 20", ["{AB} = {8|0} und {AC} = {3|5}"], dreieck_fl((1, 2), (9, 2), (4, 7))],
    [p4 + "In welcher Reihenfolge schreibst du die Pfeile in die Determinante, damit eine positive Zahl herauskommt?", ["*zuerst AB, dann AC", "zuerst AC, dann AB", "Das ist egal, es kommt immer dasselbe heraus."], "Gehst du vom ersten zum zweiten Pfeil gegen den Uhrzeigersinn, ist die Determinante positiv.", ["Probiere es mit {6 2; 2 5} und {2 6; 5 2} aus."], det(6, 2, 2, 5) > 0 > det(2, 6, 5, 2)],
])
zerlegen = A("Figuren zerlegen", 9, "Schau zuerst, aus welchen Teilen die Figur besteht.", [
    [e2 + "Die vier Trapeze sind gleich groß. Wie groß ist das blaue?", "§21|cm²", "(10 · 10 − 4 · 4) : 4 = 84 : 4 = 21", ["Zieh das kleine Quadrat vom großen ab. Der Rest verteilt sich auf vier Trapeze."], (100 - 16) / 4],
    [e2 + "Wie hoch ist das blaue Trapez?", "§3|cm", "(10 − 4) : 2 = 3. Probe: (10 + 4) : 2 · 3 = 21", ["Oben und unten bleibt gleich viel übrig."], (10 - 4) / 2],
    ["Ein Rechteck besteht aus 12 gleichen Quadraten, 3 übereinander und 4 nebeneinander. Sein Umfang ist 56 cm. Wie lang ist eine Seite eines Quadrats?", "§4|cm", "Außen herum sind es 3 + 4 + 3 + 4 = 14 Quadratseiten: 56 : 14 = 4", ["Wie viele Quadratseiten liegen außen herum?"], 56 / 14],
    ["Ein Quadrat hat die Fläche 64 cm². Wie groß ist sein Umfang?", "§32|cm", "8 · 8 = 64, also 4 · 8 = 32", ["Welche Zahl ergibt mit sich selbst malgenommen 64?"], 4 * 8],
    ["Ein Foto wird doppelt so breit und dreimal so hoch. Wievielmal so groß ist seine Fläche dann?", "§6", "2 · 3 = 6", ["Nimm ein Foto mit 1 cm Breite und 1 cm Höhe."], 2 * 3],
])
fehler = A("Fehler finden", 8, "Im Test sollst du Fehler nicht nur finden, sondern auch beschreiben.", [
    ["Lea berechnet {AB} für A(2 | 5) und B(6 | 3) und erhält {−4|2}. Was ist falsch?", ["*Sie hat Fuß minus Spitze gerechnet.", "Sie hat x und y vertauscht.", "Sie hat zusammengezählt."], "Richtig ist {6 − 2|3 − 5} = {4|−2}. Leas Pfeil zeigt genau in die Gegenrichtung.", ["Welcher Punkt ist die Spitze?"], pf((6, 3), (2, 5)) == (-4, 2)],
    ["Ben rechnet: {3 4; 1 2} = 3 · 2 + 4 · 1 = 10. Was ist falsch?", ["*Er hat addiert statt subtrahiert.", "Er hat falsch über Kreuz multipliziert.", "Er hätte halbieren müssen."], "{3 4; 1 2} = 3 · 2 − 4 · 1 = 2", ["Welches Zeichen steht zwischen den beiden Produkten?"], det(3, 4, 1, 2) == 2],
    ["Für ein Dreieck berechnet Mia die Determinante 18 und schreibt: „Die Fläche ist 18 FE groß.“ Was hat sie vergessen?", ["*das Halbieren", "das Minuszeichen", "das Verdoppeln"], "18 FE hat das Parallelogramm. Das Dreieck hat 9 FE.", ["Zu welcher Figur gehört die Determinante?"], 18 / 2 == 9],
    ["Jan berechnet den Mittelpunkt von A(2 | 3) und B(8 | 7) und erhält (3 | 2). Was ist falsch?", ["*Er hat subtrahiert statt addiert.", "Er hat x und y vertauscht.", "Er hat das Halbieren vergessen."], "(8 − 2) : 2 = 3 ist falsch. Richtig ist (2 + 8) : 2 = 5 und (3 + 7) : 2 = 5, also M(5 | 5).", ["Liegt (3 | 2) überhaupt zwischen A und B?"], mitte((2, 3), (8, 7)) == (5, 5)],
    ["Ida sagt: „Haben zwei Rechtecke denselben Umfang, sind sie auch gleich groß.“ Stimmt das?", ["ja", "*nein"], "Gegenbeispiel: 4 cm mal 4 cm und 2 cm mal 6 cm haben beide 16 cm Umfang, aber 16 cm² und 12 cm² Fläche.", ["Such zwei Rechtecke mit dem Umfang 16 cm."], 2 * (4 + 4) == 2 * (2 + 6) and 4 * 4 != 2 * 6],
])
knobeln = A("Knobeln", 9, "Mach dir zu jeder Aufgabe eine Zeichnung.", [
    ["Welche Zahl ist x? ${4 x; 1 3} = 7$", "§5", "12 − x = 7, also x = 5", ["Schreib die Determinante aus: 4 · 3 − x · 1"], 12 - 7],
    ["Ein Parallelogramm mit {AB} = {6|0} und {AD} = {2|y} hat die Fläche 24 FE. Welche positive Zahl ist y?", "§4", "{6 2; 0 y} = 6y = 24, also y = 4", ["Die Determinante ist 6 · y − 2 · 0."], 24 / 6],
    ["Ein Viereck hat die Ecken A(0 | 0), B(4 | 0), C(6 | 3) und D(0 | 5). Wie groß ist seine Fläche?", "§21|FE", "Dreieck ABC: {4 6; 0 3} : 2 = 6. Dreieck ACD: {6 0; 3 5} : 2 = 15. Zusammen 21", ["Zerlege das Viereck mit der Strecke [AC] in zwei Dreiecke."], dreieck_fl((0, 0), (4, 0), (6, 3)) + dreieck_fl((0, 0), (6, 3), (0, 5))],
    ["Liegen A(1 | 1), B(4 | 2) und C(10 | 4) auf einer Geraden?", ["*ja", "nein"], "{AB} = {3|1} und {AC} = {9|3}. Der zweite Pfeil ist dreimal der erste. Die Determinante ist 0.", ["Vergleiche die Pfeile {AB} und {AC}."], dreieck_fl((1, 1), (4, 2), (10, 4)) == 0],
    ["M ist der Mittelpunkt von [AB] mit A(0 | 0) und B(8 | 6). N ist der Mittelpunkt von [AM]. Wo liegt N?", "§(2|1,5)", "M(4 | 3), also N(2 | 1,5)", ["Rechne zuerst M aus."], mitte((0, 0), mitte((0, 0), (8, 6)))],
])
drehen1 = A("Drehung", 7, "Ein positiver Drehwinkel heißt: gegen den Uhrzeigersinn.", [
    [d4 + "Die graue Figur wird um Z mit 90° gedreht. Welches Bild stimmt?", ["*A", "B", "C", "D"], "90° heißt eine Vierteldrehung gegen den Uhrzeigersinn. Bei D ist die Figur gespiegelt.", ["Dreh dein Blatt eine Vierteldrehung nach links."], True],
    [d4 + "Welches Bild zeigt die Drehung mit −90°?", ["A", "*B", "C", "D"], "Das Minus heißt: im Uhrzeigersinn.", ["Dreh dein Blatt eine Vierteldrehung nach rechts."], True],
    ["Eine Drehung mit −90° ist dasselbe wie eine Drehung mit einem positiven Winkel. Wie groß ist er?", "§270|°", "360° − 90° = 270°", ["Eine ganze Drehung hat 360°."], 360 - 90],
    ["P wird um Z mit 60° auf P′ gedreht. Was für ein Dreieck ist ZPP′?", ["*gleichseitig", "rechtwinklig", "stumpfwinklig"], "[ZP] und [ZP′] sind gleich lang, bei Z liegen 60°. Dann haben auch die anderen beiden Winkel 60°.", ["Was weißt du über die Strecken [ZP] und [ZP′]?"], (180 - 60) / 2 == 60],
    ["Was bleibt bei einer Drehung gleich?", ["*alle Längen und alle Winkel", "nur die Lage", "die Koordinaten aller Punkte", "die Richtung aller Strecken"], "Die Figur liegt danach nur woanders und anders herum.", ["Dreh dein Geodreieck. Was ändert sich daran?"], True],
])
drehen2 = A("Drehen im Koordinatensystem", 8, "Dreh in Gedanken das Kästchenblatt oder zeichne den Pfeil von Z nach P.", [
    [d5 + "P wird um Z mit 90° gedreht. Wo liegt P′?", "§(-1|4)", "Aus 4 nach rechts und 1 nach oben wird 1 nach links und 4 nach oben: P′(−1 | 4)", ["Aus „nach rechts“ wird „nach oben“, aus „nach oben“ wird „nach links“."], dreh((0, 0), (4, 1), 1)],
    [d5 + "P wird um Z mit −90° gedreht. Wo liegt P′?", "§(1|-4)", "Aus 4 nach rechts und 1 nach oben wird 4 nach unten und 1 nach rechts: P′(1 | −4)", ["Im Uhrzeigersinn: Aus „nach rechts“ wird „nach unten“."], dreh((0, 0), (4, 1), -1)],
    [d5 + "P wird um Z mit 180° gedreht. Wo liegt P′?", "§(-4|-1)", "Beide Vorzeichen ändern sich: P′(−4 | −1)", ["Das ist eine Punktspiegelung an Z."], dreh((0, 0), (4, 1), 2)],
    ["P(4 | 3) wird um Z(1 | 2) mit 90° gedreht. Wo liegt P′?", "§(0|5)", "{ZP} = {3|1} wird zu {−1|3}. Von Z aus: 1 − 1 = 0 und 2 + 3 = 5, also P′(0 | 5)", ["Dreh zuerst den Pfeil {ZP}. Geh dann von Z aus los."], dreh((1, 2), (4, 3), 1)],
    ["Ein gleichseitiges Dreieck wird um seinen Mittelpunkt gedreht. Nach wie viel Grad liegt es zum ersten Mal wieder genau auf sich?", "§120|°", "360° : 3 = 120°", ["Bei einer ganzen Drehung passt es dreimal."], 360 / 3],
])

GEMEINSAM = dict(titel="Pfeile und Flächen", bild="bilder/mathe/ver7.svg", material="Papier, Bleistift und Geodreieck. Kein Taschenrechner!")
kachel(
    "gwt-9/6-pfeile-ii",
    **GEMEINSAM,
    info="Vektor, Mittelpunkt, Determinante",
    start="Mit „Spitze minus Fuß“ und „über Kreuz“ schaffst du in jedem Test zwei Punkte. Eine kleine Zeichnung hilft immer.",
    videos=VIDEOS,
    wissen=dict(text=[*WISSEN, TRAPEZ]),
    reihen=[pfeile, mittelpunkt, schieben, flaeche_, ergaenzen, umfang_, dreiecke, zerlegen, fehler, knobeln],
)
kachel(
    "gwt-9/6-pfeile-i",
    **GEMEINSAM,
    info="Vektor, Determinante, Drehung",
    start="Mit „Spitze minus Fuß“ und „über Kreuz“ schaffst du das meiste. Dazu kommt oft eine Drehung.",
    videos=[*VIDEOS, *DREHVIDEOS],
    wissen=dict(text=[*WISSEN, DREHUNG]),
    reihen=[pfeile, mittelpunkt, schieben, flaeche_, ergaenzen, drehen1, dreiecke, drehen2, zerlegen, knobeln],
)

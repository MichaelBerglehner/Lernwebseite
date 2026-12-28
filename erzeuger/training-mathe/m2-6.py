# Mathematik II/III, Kachel 6: Teil B: Trapez und Kreis
from gemeinsam import *

SEKTOR = "#ffb1a855"


def ecke(b, w):
    "Dritter Punkt: von (0 | 0) aus b lang unter dem Winkel w"
    return b * cos(w), b * sin(w)


def richtung(p, q):
    return grad(math.atan2(q[1] - p[1], q[0] - p[0]))


# ---------- Bilder ----------
f = Figur(-0.3, 9.3, -0.4, 6.2, 40, 26)
A_, Bq, C = (0, 0), (9, 0), ecke(6.6, 62)
f.winkel(A_, 0, 62, 1.1, "α").winkel(Bq, richtung(Bq, C), 180, 1.1, "β").winkel(C, richtung(C, A_), richtung(C, Bq), 1.0, "γ").s(A_, Bq, C, zu=True)
f.t(4.5, 0, "c", 20, dy=24).mass(A_, C, "b", 0.42, 20).mass(C, Bq, "a", 0.42, 20).p(*A_, "A", -14, 14).p(*Bq, "B", 14, 14).p(*C, "C", 0, -11)
f.bild("m2-6d")

f = Figur(-0.2, 8.2, -0.3, 4.9, 34, 26)
C = ecke(6, 50)
f.winkel(A_, 0, 50, 1.2, "50°").s(A_, (8, 0), C, zu=True).t(4, 0, "c = 8 cm", 15, dy=23).mass(A_, C, "b = 6 cm", 1.15).mass(C, (8, 0), "a", 0.45, 18)
f.p(*A_, "A", -14, 14).p(8, 0, "B", 14, 14).p(*C, "C", 0, -11)
b_kos = f.bild("m2-6e", "Dreieck ABC mit b = 6 cm, c = 8 cm und 50 Grad bei A. Die Seite a ist gesucht.")
cc = 7 * sin(75) / sin(40)
bb = 7 * sin(65) / sin(40)
f = Figur(-0.2, cc + 1, -0.3, bb * sin(40) + 0.3, 27, 26)
C = ecke(bb, 40)
f.winkel(A_, 0, 40, 1.7, "40°", nr=1.15).winkel((cc, 0), 115, 180, 1.4, "65°", nr=0.9).s(A_, (cc, 0), C, zu=True).mass(C, (cc, 0), "a = 7 cm", 1.5).mass(A_, C, "b", 0.6, 18)
f.p(*A_, "A", -14, 14).p(cc, 0, "B", 14, 14).p(*C, "C", 0, -11)
b_sin = f.bild("m2-6f", "Dreieck ABC mit a = 7 cm, 40 Grad bei A und 65 Grad bei B. Die Seite b ist gesucht.")

f = Figur(-0.2, 9.2, -0.3, 5, 36, 26)
C = ecke(5, 70)
f.winkel(A_, 0, 70, 1.1, "70°").s(A_, (9, 0), C, zu=True).t(4.5, 0, "9 cm", 15, dy=23).mass(A_, C, "5 cm", 0.75).mass(C, (9, 0), "a", 0.45, 18)
f.p(*A_, "A", -14, 14).p(9, 0, "B", 14, 14).p(*C, "C", 0, -11)
b_drei = f.bild("m2-6g", "Dreieck ABC mit AB = 9 cm, AC = 5 cm und 70 Grad bei A")

Bq = (11, 0)
D = ecke(6, 65)
C = (D[0] + 5, D[1])
h6 = D[1]


def trapez(name, was, alt):
    f = Figur(-0.2, 11.2, -0.2 if was == "BD" else -1.2, 5.7, 34, 26)
    if was == "kreis":
        f.bogen(A_, 6, 0, 65, c=ROT, w=2, fill=SEKTOR, zu=True)
    f.winkel(A_, 0, 65, 1.15, "65°").s(A_, Bq, C, D, zu=True)
    if was == "F":
        f.s((5, 0), C, c=GRUEN, w=2.8, e=STRICH)
    else:
        f.s(D, Bq, c=BLAU, w=2.6, e=STRICH)
    if was == "kreis":
        f.bogen(A_, 6, 0, 65, ROT).p(6, 0, "E", 4, 20, ROT)
    if was == "BD":
        f.t(5.5, 0, "11 cm", 15, dy=23)
    else:
        f.s((0, -1.05), (4.7, -1.05), w=2.2).s((6.3, -1.05), (11, -1.05), w=2.2).s((0, -0.8), (0, -1.3), w=2.2).s((11, -0.8), (11, -1.3), w=2.2).t(5.5, -1.05, "11 cm", 15, dy=5)
    f.mass(A_, D, "6 cm", 0.8).mass(D, C, "5 cm", 0.4)
    if was == "F":
        f.p(5, 0, "F", 0, 22, GRUEN)
    f.p(*A_, "A", -14, 14).p(*Bq, "B", 14, 14).p(*C, "C", 14, -6).p(*D, "D", -12, -8)
    return f.bild(name, alt)


b_trap = trapez("m2-6a", "BD", "Trapez ABCD mit AB = 11 cm, AD = 6 cm, CD = 5 cm und 65 Grad bei A, dazu die Diagonale BD")
b_bogen = trapez("m2-6b", "kreis", "Dasselbe Trapez mit einem Kreisbogen um A durch D, der AB in E schneidet")
b_hilfe = trapez("m2-6h", "F", "Dasselbe Trapez mit der gestrichelten Strecke FC. F liegt auf AB, und FC ist parallel zu AD.")

beta = acos((81 + 49 - 64) / 126)
F7 = 0.5 * 9 * 7 * sin(beta)
r7 = 2 * F7 / 8
s7 = beta / 360 * pi * r7 ** 2
al = acos((81 + 64 - 49) / 144)
Bv, Ad, Cv = (0, 0), (9, 0), ecke(7, beta)
t_ = W(81 - r7 ** 2) / 8
Fp = (Ad[0] + (Cv[0] - Ad[0]) * t_, Ad[1] + (Cv[1] - Ad[1]) * t_)
gl(math.hypot(*Fp), r7)
f = Figur(-0.2, 9.2, -0.2, 6.4, 37, 26)
f.bogen(Bv, r7, 0, beta, c=ROT, w=2, fill=SEKTOR, zu=True).s(Bv, Ad, Cv, zu=True).bogen(Bv, r7, 0, beta, ROT).s(Bv, Fp, c=ROT, w=2.4, e=STRICH)
f.recht(Fp, richtung(Fp, Bv), 0.36).winkel(Bv, 0, beta, 0.95, "β").mass(Bv, Ad, "9 cm", -0.5).mass(Bv, Cv, "7 cm", 0.75).mass(Cv, Ad, "8 cm", 0.55)
f.p(*Bv, "B", -14, 14).p(*Ad, "A", 14, 14).p(*Cv, "C", 0, -12).p(*Fp, "F", 15, -6, ROT)
b_ber = f.bild("m2-6c", "Dreieck ABC mit AB = 9 cm, BC = 7 cm und AC = 8 cm. Ein Kreisbogen um B berührt die Seite AC in F.")

B6, D6, C6 = ecke(6, -40), ecke(6, 40), (10, 0)
f = Figur(-0.3, 10.3, -4.1, 4.1, 34, 24)
f.bogen(A_, 6, -40, 40, c=ROT, w=2, fill=SEKTOR, zu=True).s(A_, B6, C6, D6, zu=True).s(A_, C6, c="#5b6469", w=2.2, e=STRICH).winkel(A_, -40, 40, 1.5, "80°", nr=0.95).s(B6, D6, c=BLAU, w=2.4, e=STRICH).bogen(A_, 6, -40, 40, ROT)
f.mass(B6, A_, "6 cm", 0.62).t(8, 0, "10 cm", 15, dy=-8).p(*A_, "A", -14, 5).p(*B6, "B", 0, 21).p(*C6, "C", 14, 5).p(*D6, "D", 0, -11)
b_drach = f.bild("m2-6i", "Drachenviereck ABCD mit der Symmetrieachse AC = 10 cm, AB = AD = 6 cm und 80 Grad bei A. Um A ist ein Kreisbogen durch B und D gezeichnet.")

D7 = ecke(5, 60)
C7 = (D7[0] + 9, D7[1])
f = Figur(-0.2, 11.7, -0.3, 4.6, 34, 26)
f.s(A_, (9, 0), C7, D7, zu=True).s(A_, C7, c=BLAU, w=2.4, e=STRICH).s((9, 0), D7, c=GRUEN, w=2.4, e=STRICH).winkel(A_, 0, 60, 1.35, "60°", nr=0.8)
f.t(4.5, 0, "9 cm", 15, dy=23).mass(A_, D7, "5 cm", 0.75).p(*A_, "A", -14, 14).p(9, 0, "B", 12, 16).p(*C7, "C", 14, -4).p(*D7, "D", -12, -8)
b_par = f.bild("m2-6j", "Parallelogramm ABCD mit AB = 9 cm, AD = 5 cm und 60 Grad bei A, dazu beide Diagonalen")


def berg():
    "1 m = 0,6 Pixel"
    u, x0, y0 = 0.6, 44, 292
    X, Y = lambda x: x0 + x * u, lambda y: y0 - y * u
    fuss = 200 + 339.53 / tan(50)
    o = P(f"M0 {y0}H440V330H0Z", "#cfe6c2", 0)
    sx, sy = X(fuss), Y(339.53)
    o += P(f"M{sx - 78} {y0}L{sx - 34} {y0 - 88} {sx} {sy} {sx + 36} {y0 - 120} {sx + 62} {y0 - 78} {sx + 96} {y0}Z", "#c9d2d8", 3) + P(f"M{sx - 14} {sy + 46}L{sx} {sy} {sx + 19} {sy + 47} {sx + 9} {sy + 38} {sx + 2} {sy + 50} {sx - 6} {sy + 38}Z", "#fff", 2.4)
    o += P(f"M0 {y0}H440", "none", 3) + P(f"M{X(0)} {y0}L{sx} {sy}L{X(200)} {y0}", "none", 3, BLAU) + P(f"M{sx} {sy}V{y0}", "none", 2.6, ROT, STRICH)

    def w(x, g, R, n, nr):
        a, b = X(x), y0
        q = lambda k, r: (a + r * cos(k), b - r * sin(k))  # noqa: E731
        return P(f"M{a:.1f} {b}L{a + R:.1f} {b}A{R} {R} 0 0 0 {q(g, R)[0]:.1f} {q(g, R)[1]:.1f}Z", "#ffd21f88", 2.2, ORANGE) + text(q(g / 2, nr)[0], q(g / 2, nr)[1] + 5, n, 14)

    o += w(0, 35, 52, "35°", 36) + w(200, 50, 46, "50°", 31)
    o += kreis(X(0), y0) + kreis(X(200), y0) + kreis(sx, sy) + text(X(0), y0 + 22, "A", 18) + text(X(200), y0 + 22, "B", 18) + text(sx, sy - 11, "S", 18) + text(X(100), y0 + 22, "200 m", 15) + text(sx + 13, y0 - 60, "h", 18, ROT)
    return speicher("m2-6k", 440, 330, o, "Zwei Punkte A und B liegen 200 m auseinander auf dem Weg zu einem Berg. Von A sieht man den Gipfel S unter 35 Grad, von B unter 50 Grad.")


b_berg = berg()
h10 = 4 * W(3)
f = Figur(-0.4, 8.4, -0.3, h10 + 0.3, 42, 22)
for M, a, b in ((A_, 0, 60), ((8, 0), 120, 180), ((4, h10), 240, 300)):
    f.bogen(M, 4, a, b, c=ROT, w=2.6, fill=SEKTOR, zu=True)
f.s(A_, (8, 0), (4, h10), zu=True).t(2, 0, "4 cm", 15, dy=21).t(6, 0, "4 cm", 15, dy=21).p(*A_, "A", -13, 12).p(8, 0, "B", 13, 12).p(4, h10, "C", 0, -10)
b_drei3 = f.bild("m2-6l", "Gleichseitiges Dreieck mit 8 cm Seitenlänge. Um jede Ecke ist ein Kreisbogen mit 4 cm Radius gezeichnet, in der Mitte bleibt ein kleines Stück frei.")

# ---------- Rechnen ----------
a1 = W(36 + 64 - 96 * cos(50))
a2 = W(81 + 25 - 90 * cos(70))
b2 = asin(5 * sin(70) / a2)
gl(acos((81 + a2 ** 2 - 25) / (18 * a2)), b2)
bd = W(36 + 121 - 132 * cos(65))
wB = asin(6 * sin(65) / bd)
gl(math.hypot(11 - D[0], D[1]), bd), gl(atan(D[1] / (11 - D[0])), wB)
F6 = (11 + 5) / 2 * h6
sek, bog = 65 / 360 * pi * 36, 65 / 360 * 2 * pi * 6
bc = math.hypot(11 - C[0], h6)
um = 5 + bc + 5 + bog
ac = W(36 + 25 - 60 * cos(115))
gl(ac, math.hypot(*C)), gl(atan(h6 / (11 - C[0])), 57.5)
bc6, bd6 = W(36 + 100 - 120 * cos(40)), 12 * sin(40)
gl(bc6, math.dist(B6, C6)), gl(bd6, math.dist(B6, D6))
c6 = 2 * asin(bd6 / 2 / bc6)
F66 = 0.5 * 10 * bd6
ph = asin(2 * 45 * sin(60) / W(61 * 151))
gl(180 - acos((151 / 4 + 61 / 4 - 81) / (2 * W(151) / 2 * W(61) / 2)), ph, 1e-7)
bs = 200 * sin(35) / sin(15)
hh = bs * sin(50)
xb = bs * cos(50)
gl(hh / tan(35) - hh / tan(50), 200), gl(hh, 339.53, 0.01)
rest = 16 * W(3) - 8 * pi
rh = W(16 * W(3) / pi)
gl(3 * pi * rh ** 2 / 6, 8 * W(3))

tr6 = f'<b>Angabe:</b> Im Trapez ABCD mit [AB] ∥ [CD] gilt: {U("AB")} = 11 cm, {U("AD")} = 6 cm, {U("CD")} = 5 cm, Winkel BAD = 65°. Runde auf zwei Stellen nach dem Komma.'

kachel(
    "mathe-2-3/6-trapez-und-kreis",
    titel="Teil B: Trapez und Kreis",
    bild="bilder/pruefung/k-m2-6.svg",
    info="Sinussatz, Kosinussatz, Kreissektor",
    material=TR,
    start="Ein Viereck, ein Kreisbogen und viele kleine Teilaufgaben: Hier brauchst du Sinus, Kosinus und Tangens, den Sinussatz, den Kosinussatz und den Kreissektor.",
    wissen=dict(
        bild="m2-6d.svg",
        alt="Dreieck ABC mit den Seiten a, b, c und den Winkeln α, β, γ. Jede Seite liegt der Ecke mit dem gleichen Buchstaben gegenüber.",
        text=[
            "<b>Rechtwinkliges Dreieck:</b> sin = Gegenkathete : Hypotenuse, cos = Ankathete : Hypotenuse, tan = Gegenkathete : Ankathete",
            "<b>Kosinussatz:</b> Du kennst zwei Seiten und den Winkel dazwischen, oder alle drei Seiten. a² = b² + c² − 2bc · cos α",
            "<b>Sinussatz:</b> Du kennst eine Seite und den Winkel gegenüber, dazu noch etwas. a : sin α = b : sin β",
            "<b>Fläche:</b> A = ½ · b · c · sin α",
            "<b>Kreissektor:</b> A = φ : 360° · r²π, Bogen b = φ : 360° · 2rπ",
        ],
    ),
    reihen=[
        A("Sinussatz oder Kosinussatz?", 9, "", [], schritte=[
            dict(art="ordnen", titel="Sinussatz oder Kosinussatz?", info="Was ist im Dreieck gegeben? Entscheide, womit du anfängst.", gruppen=["Kosinussatz", "Sinussatz"], dinge=[["zwei Seiten und der Winkel dazwischen", 0], ["alle drei Seiten", 0], ["eine Seite und zwei Winkel", 1], ["zwei Seiten und der Winkel gegenüber der längeren", 1]], hilfe=["Kennst du ein Paar aus Seite und gegenüberliegendem Winkel? Dann passt der Sinussatz."]),
            T("<b>Angabe:</b> b = 6 cm, c = 8 cm, α = 50°. Runde auf zwei Stellen nach dem Komma.", [
                ["Wie lang ist die Seite a?", ca(a1, "cm"), f"a² = 6² + 8² − 2 · 6 · 8 · cos 50° = {g2(a1 ** 2)}, also a = {g2(a1)}", ["Zwei Seiten und der Winkel dazwischen: Kosinussatz", "a² = b² + c² − 2bc · cos α. Wurzel nicht vergessen."]],
                ["Wie groß ist der Flächeninhalt des Dreiecks?", ca(24 * sin(50), "cm²"), f"A = ½ · 6 · 8 · sin 50° = {g2(24 * sin(50))}", ["A = ½ · b · c · sin α"]],
            ], b_kos),
            T("<b>Angabe:</b> a = 7 cm, α = 40°, β = 65°.", [
                ["Wie lang ist die Seite b?", ca(bb, "cm"), f"b : sin 65° = 7 : sin 40°, also b = 7 · sin 65° : sin 40° = {g2(bb)}", ["Du kennst das Paar a und α: Sinussatz", "b : sin β = a : sin α"]],
                ["Wie groß ist der Winkel γ?", "§75|°", "γ = 180° − 40° − 65° = 75°", ["Die Winkel im Dreieck ergeben zusammen 180°."]],
            ], b_sin),
        ]),
        A("Ein Dreieck ganz berechnen", 10, f"<b>Angabe:</b> Im Dreieck ABC gilt: {U('AB')} = 9 cm, {U('AC')} = 5 cm, Winkel BAC = 70°. Runde auf zwei Stellen nach dem Komma.", [
            ["Wie lang ist die Seite [BC]?", ca(a2, "cm"), f"a² = 5² + 9² − 2 · 5 · 9 · cos 70° = {g2(a2 ** 2)}, also a = {g2(a2)}", ["Du kennst zwei Seiten und den Winkel dazwischen: Kosinussatz"]],
            ["Wie groß ist der Winkel CBA?", ca(b2, "°"), f"sin β : 5 = sin 70° : {g2(a2)}, also sin β = {g4(sin(b2))} und β = {g2(b2)}°", ["Jetzt kennst du ein Paar: 70° liegt der Seite [BC] gegenüber.", f"sin β = 5 · sin 70° : {g2(a2)}"]],
            ["Wie groß ist der Winkel ACB?", ca(110 - b2, "°"), f"γ = 180° − 70° − {g2(b2)}° = {g2(110 - b2)}°", ["Die Winkel im Dreieck ergeben zusammen 180°."]],
            ["Wie lang ist die Höhe von C auf [AB]?", ca(5 * sin(70), "cm"), f"h = 5 · sin 70° = {g2(5 * sin(70))}", ["Fäll von C das Lot auf [AB]. [AC] ist dann die Hypotenuse."]],
            ["Wie groß ist der Flächeninhalt?", ca(22.5 * sin(70), "cm²"), f"A = ½ · 9 · {g2(5 * sin(70))} ≈ {g2(22.5 * sin(70))}", ["A = ½ · Grundlinie · Höhe"]],
        ], b_drei),
        A("Das Trapez ABCD", 13, tr6, [
            ["Wie groß ist der Winkel ADC?", "§115|°", "[AB] und [CD] sind parallel. Die Winkel bei A und D ergeben zusammen 180°: 180° − 65° = 115°", ["Zwischen zwei Parallelen ergeben die Winkel an einem Schenkel zusammen 180°."]],
            ["Wie hoch ist das Trapez?", ca(h6, "cm"), f"h = 6 · sin 65° = {g2(h6)}", ["Fäll von D das Lot auf [AB]. Dann hast du ein rechtwinkliges Dreieck mit der Hypotenuse 6 cm."]],
            ["Wie lang ist die Diagonale [BD]?", ca(bd, "cm"), f"Kosinussatz: {U('BD')}² = 6² + 11² − 2 · 6 · 11 · cos 65°, also {U('BD')} = √{g2(bd * bd)} = {g2(bd)}", ["Im Dreieck ABD kennst du zwei Seiten und den Winkel dazwischen.", f"{U('BD')}² = 6² + 11² − 2 · 6 · 11 · cos 65°. Wurzel nicht vergessen."]],
            ["Wie groß ist der Winkel ABD?", ca(wB, "°"), f"Sinussatz: sin β : 6 = sin 65° : {g2(bd)}, also sin β = {g4(sin(wB))} und β = {g2(wB)}°", ["Jetzt kennst du ein Paar: 65° liegt [BD] gegenüber.", "sin β = 6 · sin 65° : " + g2(bd)]],
            ["Wie groß ist der Flächeninhalt des Trapezes?", ca(F6, "cm²"), f"A = ½ · (11 + 5) · {g2(h6)} ≈ {g2(F6)}", ["A = ½ · (a + c) · h"]],
        ], b_trap),
        A("Der Kreisbogen kommt dazu", 13, f"<b>Angabe:</b> Wieder das Trapez mit {U('AB')} = 11 cm, {U('AD')} = 6 cm, {U('CD')} = 5 cm und 65° bei A. Es ist {g2(h6)} cm hoch, sein Flächeninhalt ist {g2(F6)} cm². Der Kreis um A mit dem Radius 6 cm geht durch D und schneidet [AB] in E.", [
            ["Wie lang ist der Bogen von E nach D?", ca(bog, "cm"), f"b = 65 : 360 · 2 · 6 · π = {g2(bog)}", ["b = φ : 360° · 2rπ mit φ = 65° und r = 6 cm"]],
            ["Wie groß ist der Flächeninhalt des Kreissektors AED?", ca(sek, "cm²"), f"A = 65 : 360 · 6² · π = {g2(sek)}", ["A = φ : 360° · r²π"]],
            ["Wie viel Prozent der Trapezfläche liegen außerhalb des Sektors?", ca(100 * (F6 - sek) / F6, "%"), f"({g2(F6)} − {g2(sek)}) : {g2(F6)} = {g4((F6 - sek) / F6)} = {g2(100 * (F6 - sek) / F6)} %", ["Zieh zuerst die Sektorfläche von der Trapezfläche ab.", "Teile den Rest durch die ganze Trapezfläche."]],
            ["Wie lang ist die Seite [BC]?", ca(bc, "cm"), f"Waagrecht: 11 − 5 − 6 · cos 65° = {g2(11 - C[0])}. Senkrecht: {g2(h6)}. Pythagoras: {U('BC')} = {g2(bc)}", ["Fäll von C das Lot auf [AB]. Wie lang ist das Stück bis B?", "11 − 5 − 6 · cos 65°. Dann Pythagoras mit der Höhe."]],
            ["Wie lang ist der Umfang der Figur, die von [EB], [BC], [CD] und dem Bogen begrenzt wird?", ca(um, "cm"), f"5 + {g2(bc)} + 5 + {g2(bog)} ≈ {g2(um)}", [f"{U('EB')} = 11 cm − 6 cm. Zähl alle vier Stücke zusammen."]],
        ], b_bogen),
        A("Dreieck mit Kreis", 13, f"<b>Angabe:</b> Im Dreieck ABC gilt: {U('AB')} = 9 cm, {U('BC')} = 7 cm, {U('AC')} = 8 cm. Der Kreis um B berührt die Seite [AC] im Punkt F.", [
            ["Wie groß ist der Winkel β?", ca(beta, "°"), f"cos β = (9² + 7² − 8²) : (2 · 9 · 7) = {g4(66 / 126)}, also β = {g2(beta)}°", ["Alle drei Seiten sind bekannt: Kosinussatz nach cos β umstellen.", "8² = 9² + 7² − 2 · 9 · 7 · cos β"]],
            ["Wie groß ist der Winkel BAC?", ca(al, "°"), f"cos α = (9² + 8² − 7²) : (2 · 9 · 8) = {g4(96 / 144)}, also α = {g2(al)}°", ["Dem Winkel bei A liegt [BC] gegenüber.", "7² = 9² + 8² − 2 · 9 · 8 · cos α"]],
            ["Wie groß ist der Flächeninhalt des Dreiecks?", ca(F7, "cm²"), f"A = ½ · 9 · 7 · sin {g2(beta)}° = {g2(F7)}", ["A = ½ · a · c · sin β"]],
            ["Wie groß ist der Radius des Kreises?", ca(r7, "cm"), f"[BF] ist die Höhe auf [AC]: {g2(F7)} = ½ · 8 · r, also r = {g2(r7)}", ["Der Radius zum Berührpunkt steht senkrecht auf [AC]. Er ist also eine Höhe im Dreieck.", "Stell A = ½ · 8 · r nach r um."]],
            ["Wie viel Fläche des Dreiecks liegt außerhalb des Kreissektors?", ca(F7 - s7, "cm²"), f"Sektor: {g2(beta)} : 360 · {g2(r7)}² · π ≈ {g2(s7)}. Rest: {g2(F7)} − {g2(s7)} = {g2(F7 - s7)}", ["Berechne zuerst den Sektor mit dem Winkel β und dem Radius r."]],
        ], b_ber),
        A("Drachenviereck mit Sektor", 14, f"<b>Angabe:</b> [AC] ist die Symmetrieachse des Drachenvierecks ABCD. {U('AC')} = 10 cm, {U('AB')} = {U('AD')} = 6 cm, Winkel BAD = 80°. Der Kreisbogen um A geht durch B und D.", [
            ["Wie lang ist die Seite [BC]?", ca(bc6, "cm"), f"Halber Winkel: 40°. {U('BC')}² = 6² + 10² − 2 · 6 · 10 · cos 40° = {g2(bc6 ** 2)}, also {U('BC')} = {g2(bc6)}", ["Schau nur auf das Dreieck ABC. Der Winkel bei A ist dort halb so groß.", "Kosinussatz mit 6 cm, 10 cm und 40°"]],
            ["Wie lang ist die Diagonale [BD]?", ca(bd6, "cm"), f"Halbe Diagonale: 6 · sin 40° = {g2(6 * sin(40))}. Verdoppelt: {g2(bd6)}", ["Die Achse [AC] halbiert [BD] und steht senkrecht darauf.", "Im halben Dreieck ABD ist 6 cm die Hypotenuse."]],
            ["Wie groß ist der Flächeninhalt des Drachenvierecks?", ca(F66, "cm²"), f"A = ½ · 10 · {g2(bd6)} ≈ {g2(F66)}", ["A = ½ · e · f"]],
            ["Wie groß ist der Winkel DCB?", ca(c6, "°"), f"sin = {g2(bd6 / 2)} : {g2(bc6)}, also halber Winkel {g2(c6 / 2)}° und ganzer Winkel {g2(c6)}°", ["Im rechtwinkligen Dreieck neben C ist [BC] die Hypotenuse und die halbe Diagonale die Gegenkathete.", "Zum Schluss verdoppeln."]],
            ["Wie groß ist der Flächeninhalt des Kreissektors?", ca(8 * pi, "cm²"), f"A = 80 : 360 · 6² · π = 8π = {g2(8 * pi)}", ["A = φ : 360° · r²π mit φ = 80° und r = 6 cm"]],
            ["Wie viel Prozent des Drachenvierecks bedeckt der Sektor?", ca(800 * pi / F66, "%"), f"{g2(8 * pi)} : {g2(F66)} ≈ {g4(8 * pi / F66)} = {g2(800 * pi / F66)} %", ["Teile die Sektorfläche durch die Fläche des Drachenvierecks."]],
        ], b_drach),
        A("Zwei Diagonalen", 13, f"<b>Angabe:</b> Im Parallelogramm ABCD gilt: {U('AB')} = 9 cm, {U('AD')} = 5 cm, Winkel BAD = 60°.", [
            ["Wie hoch ist das Parallelogramm über [AB]?", ca(5 * sin(60), "cm"), f"h = 5 · sin 60° = {g2(5 * sin(60))}", ["Fäll von D das Lot auf [AB]."]],
            ["Wie groß ist sein Flächeninhalt?", ca(45 * sin(60), "cm²"), f"A = 9 · {g2(5 * sin(60))} = {g2(45 * sin(60))}. Genauer geht es mit A = 9 · 5 · sin 60°.", ["A = Grundlinie · Höhe"]],
            ["Wie lang ist die Diagonale [BD]?", ca(W(61), "cm"), f"{U('BD')}² = 9² + 5² − 2 · 9 · 5 · cos 60° = 106 − 45 = 61, also {U('BD')} = {g2(W(61))}", ["Kosinussatz im Dreieck ABD"]],
            ["Wie groß ist der Winkel CBA?", "§120|°", "Nebeneinanderliegende Winkel im Parallelogramm ergeben zusammen 180°: 180° − 60° = 120°", ["[AD] und [BC] sind parallel."]],
            ["Wie lang ist die Diagonale [AC]?", ca(W(151), "cm"), f"Im Dreieck ABC: {U('AC')}² = 9² + 5² − 2 · 9 · 5 · cos 120° = 106 + 45 = 151, also {U('AC')} = {g2(W(151))}", ["Kosinussatz im Dreieck ABC mit dem Winkel 120°", "cos 120° ist negativ. Minus mal minus wird plus."]],
            ["Unter welchem spitzen Winkel schneiden sich die Diagonalen?", ca(ph, "°"), f"A = ½ · e · f · sin ε, also sin ε = 2 · {g2(45 * sin(60))} : ({g2(W(61))} · {g2(W(151))}) ≈ {g4(sin(ph))} und ε = {g2(ph)}°", ["Du kennst den Flächeninhalt und beide Diagonalen.", "A = ½ · e · f · sin ε. Löse nach sin ε auf."]],
        ], b_par),
        A("Ein geschickter Hilfspunkt", 13, f"<b>Angabe:</b> Noch einmal das Trapez ABCD mit [AB] ∥ [CD], {U('AB')} = 11 cm, {U('AD')} = 6 cm, {U('CD')} = 5 cm und 65° bei A. Der Punkt F liegt auf [AB], und [FC] ist parallel zu [AD].", [
            ["Wie lang ist [FB]?", "§6|cm", "AFCD ist ein Parallelogramm, also ist [AF] 5 cm lang. 11 − 5 = 6", ["AFCD ist ein Parallelogramm. Wie lang ist dann [AF]?"]],
            ["Welche Besonderheit hat das Dreieck FBC?", ["*Es ist gleichschenklig, weil [FB] und [FC] beide 6 cm lang sind.", "Es ist gleichseitig, weil alle Seiten 6 cm lang sind.", "Es ist rechtwinklig, weil [FC] die Höhe ist."], f"[FC] ist so lang wie [AD], also 6 cm. [BC] ist mit {g2(bc)} cm kürzer.", ["Wie lang ist [FC]? Denk an das Parallelogramm."]],
            ["Wie groß ist der Winkel CBA?", "§57,5|°", "Der Winkel BFC ist 65° groß (Stufenwinkel zu A). Die Basiswinkel sind gleich: (180° − 65°) : 2 = 57,5°", ["[FC] ist parallel zu [AD]. Wie groß ist dann der Winkel BFC?", "In einem gleichschenkligen Dreieck sind die Basiswinkel gleich groß."]],
            ["Wie groß ist der Winkel DCB?", "§122,5|°", "Die Winkel bei B und C ergeben zusammen 180°: 180° − 57,5° = 122,5°", ["[AB] und [CD] sind parallel."]],
            ["Wie lang ist die Diagonale [AC]?", ca(ac, "cm"), f"Winkel ADC = 115°. {U('AC')}² = 6² + 5² − 2 · 6 · 5 · cos 115° = {g2(ac ** 2)}, also {U('AC')} = {g2(ac)}", ["Kosinussatz im Dreieck ACD. Wie groß ist der Winkel bei D?"]],
            ["Welchen Anteil an der Trapezfläche hat das Dreieck FBC?", "§37,5|%", "Dreieck: ½ · 6 · h = 3h. Trapez: ½ · (11 + 5) · h = 8h. 3 : 8 = 0,375 = 37,5 %", ["Schreib beide Flächen mit derselben Höhe h auf. Du musst h nicht ausrechnen."]],
        ], b_hilfe),
        A("Wie hoch ist der Berg?", 14, "<b>Angabe:</b> Anna misst in A und in B, unter welchem Winkel sie den Gipfel S sieht. A und B liegen 200 m auseinander, und der Weg führt genau auf den Berg zu.", [
            ["Wie groß ist der Winkel ABS?", "§130|°", "Nebenwinkel zu 50°: 180° − 50° = 130°", ["Der Winkel liegt im Dreieck ABS bei B. Er ist der Nebenwinkel zu 50°."]],
            ["Wie groß ist der Winkel ASB?", "§15|°", "180° − 35° − 130° = 15°", ["Die Winkel im Dreieck ABS ergeben zusammen 180°."]],
            ["Wie weit ist es in gerader Linie von B zum Gipfel?", ca(bs, "m"), f"Sinussatz: {U('BS')} : sin 35° = 200 : sin 15°, also {U('BS')} = {g2(bs)}", ["Der Seite [AB] liegt der Winkel 15° gegenüber. Damit hast du ein Paar für den Sinussatz."]],
            ["Wie hoch liegt der Gipfel über dem Weg?", ca(hh, "m"), f"h = {g2(bs)} · sin 50° = {g2(hh)}", ["Im rechtwinkligen Dreieck rechts ist [BS] die Hypotenuse."]],
            ["Wie weit ist es von B waagrecht bis unter den Gipfel?", ca(xb, "m"), f"{g2(bs)} · cos 50° = {g2(xb)}", ["Gesucht ist die Ankathete zum Winkel 50°."]],
            ["Anna geht von B weiter auf den Berg zu, bis sie S unter 60° sieht. Wie weit geht sie?", ca(xb - hh / tan(60), "m"), f"Dort sind es waagrecht noch {g2(hh)} : tan 60° = {g2(hh / tan(60))}. Also geht sie {g2(xb)} − {g2(hh / tan(60))} = {g2(xb - hh / tan(60))}", ["Die Höhe bleibt gleich. Wie weit ist es waagrecht, wenn der Winkel 60° ist?", "tan 60° = h : Abstand"]],
        ], b_berg),
        A("Was bleibt in der Mitte?", 14, "<b>Angabe:</b> Das Dreieck ABC ist gleichseitig mit 8 cm Seitenlänge. Um jede Ecke ist ein Kreis mit 4 cm Radius gezeichnet. Weiß bleibt nur das Stück in der Mitte.", [
            ["Wie hoch ist das Dreieck?", ca(h10, "cm"), f"h = √(8² − 4²) = √48 = {g2(h10)}", ["Die Höhe halbiert die Grundlinie. Nimm den Satz des Pythagoras."]],
            ["Wie groß ist der Flächeninhalt des Dreiecks?", ca(4 * h10, "cm²"), f"A = ½ · 8 · {g2(h10)} ≈ {g2(4 * h10)}", ["A = ½ · Grundlinie · Höhe"]],
            ["Wie groß ist der Flächeninhalt aller drei Kreissektoren zusammen?", ca(8 * pi, "cm²"), f"Jeder Sektor hat 60°, alle drei zusammen 180°: ½ · 4² · π = 8π = {g2(8 * pi)}", ["Wie groß ist jeder Winkel im gleichseitigen Dreieck?", "3 · 60° = 180°. Das ist ein halber Kreis."]],
            ["Wie viel Prozent des Dreiecks bleiben weiß?", ca(100 * rest / (4 * h10), "%"), f"{g2(4 * h10)} − {g2(8 * pi)} = {g2(rest)}. {g2(rest)} : {g2(4 * h10)} = {g4(rest / (4 * h10))}, also {g2(100 * rest / (4 * h10))} %. Rechne mit den genauen Werten weiter.", ["Dreieck minus alle Sektoren. Teile durch die Fläche des Dreiecks."]],
            ["Wie lang ist der Rand des weißen Stücks?", ca(4 * pi, "cm"), f"Drei Bögen mit je 60° sind ein halber Kreis: ½ · 2 · 4 · π = 4π = {g2(4 * pi)}", ["Der Rand besteht aus drei Kreisbögen."]],
            ["Wie groß müsste der Radius sein, damit die Sektoren genau die halbe Dreiecksfläche bedecken?", ca(rh, "cm"), f"½ · r² · π = ½ · {g2(4 * h10)}, also r² = {g2(4 * h10)} : π = {g2(rh ** 2)} und r = {g2(rh)}", ["Alle drei Sektoren zusammen haben den Flächeninhalt ½ · r²π.", "Setz das gleich der halben Dreiecksfläche und löse nach r auf."]],
        ], b_drei3),
    ],
)

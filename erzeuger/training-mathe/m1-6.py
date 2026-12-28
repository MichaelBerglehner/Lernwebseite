# Mathematik I, Kachel 6: Dreiecke mit veränderlichem Winkel
from gemeinsam import *

# ---------- Zahlen für Bilder und Aufgaben ----------
ac = W(100 + 49 - 140 * cos(50))
al = acos((100 + ac ** 2 - 49) / (20 * ac))
k6 = 10 * sin(50)
AP = lambda g: k6 / sin(130 - g)  # noqa: E731
C6 = (10 - 7 * cos(50), 7 * sin(50))
P6 = (AP(20) * cos(20), AP(20) * sin(20))
ph8 = 130 - (180 - asin(k6 / 8))
gl(AP(ph8), 8, 1e-6)
assert ph8 < al < 130 - asin(k6 / 8)
be = atan(6 / 4)
k7 = 9 * sin(be)
AE = lambda g: k7 / sin(180 - be - g)  # noqa: E731
phm = atan(6 / 5)
E7 = (AE(30) * cos(30), AE(30) * sin(30))
kd = 10 * sin(35)
AB = lambda g: kd / sin(145 - g)  # noqa: E731

# ---------- Bilder ----------
f = Figur(0, 10, 0, 5.6, u=33, rand=28)
f.s((0, 0), (10, 0), C6, zu=True, fill="#eaf4fc").s((0, 0), P6, c=ROT, w=4).winkel((0, 0), 0, 20, 2.3, "φ", nr=1.75).winkel((10, 0), 130, 180, 1.2, "50°", nr=0.72, size=14)
f.p(0, 0, "A", -9, 18).p(10, 0, "B", 9, 18).p(*C6, "C", 0, -11).p(*P6, "P_n", 18, -4, c=ROT).mass((10, 0), (0, 0), "10 cm", ab=0.5).t(8.9, 3.55, "7 cm", 15)
b_strecke = f.bild("m1-6a", "Dreieck ABC mit AB = 10 cm, BC = 7 cm und 50° bei B. Von A geht die Strecke AP n zu einem Punkt auf BC. Der Winkel zwischen AB und AP n heißt φ.")

cq = (6 * cos(70), 6 * sin(70))
f = Figur(-6, 6, 0, 6, u=28, rand=28)
f.bogen((0, 0), 6, 0, 180, fill="#fff6d8").s((-6, 0), (6, 0)).s((-6, 0), cq, c=BLAU, w=4).s((6, 0), cq, c=ROT, w=4).s((0, 0), cq, c="#5b6469", w=2.4, e=STRICH).winkel((-6, 0), 0, 35, 1.7, "φ", nr=1.25)
f.p(-6, 0, "A", -9, 18).p(6, 0, "B", 9, 18).p(0, 0, "M", 0, 22).p(*cq, "C_n", 8, -11).mass((0, 0), (-6, 0), "6 cm", ab=0.55)
b_halb = f.bild("m1-6b", "Halbkreis über der Strecke AB mit dem Mittelpunkt M und dem Radius 6 cm. C n liegt auf dem Halbkreis, der Winkel bei A heißt φ.")

f = Figur(0, 9, 0, 6, u=34, rand=28)
f.s((0, 0), (9, 0), (5, 6), (0, 6), zu=True, fill="#eaf6e4").s((0, 0), E7, c=ROT, w=4).recht((0, 0), 0).recht((0, 6), 270).winkel((0, 0), 0, 30, 1.7, "φ", nr=1.28)
f.p(0, 0, "A", -9, 18).p(9, 0, "B", 9, 18).p(5, 6, "C", 10, -6).p(0, 6, "D", -9, -6).p(*E7, "E_n", 18, 0, c=ROT).mass((9, 0), (0, 0), "9 cm", ab=0.55).mass((0, 6), (5, 6), "5 cm", ab=0.45).t(0, 3, "6 cm", 15, dx=30, dy=5)
b_trap = f.bild("m1-6c", "Trapez ABCD mit rechten Winkeln bei A und D, AB = 9 cm, CD = 5 cm, AD = 6 cm. Von A geht die Strecke AE n zu einem Punkt auf BC. Der Winkel zwischen AB und AE n heißt φ.")

g_ = 32
C1 = (10 * cos(g_) ** 2, 10 * cos(g_) * sin(g_))
f = Figur(-0.3, 10.3, -0.3, 4.9, u=36, rand=26)
f.s((0, 0), (10, 0), C1, zu=True, fill="#eaf4fc").recht(C1, 180 + g_, 0.5).winkel((0, 0), 0, g_, 1.9, "φ", nr=1.35)
f.p(0, 0, "A", -12, 14).p(10, 0, "B", 13, 14).p(*C1, "C_n", 4, -12).t(5, 0, "10 cm", 15, dy=23).mass((0, 0), C1, "b", 0.42, 19).mass(C1, (10, 0), "a", 0.42, 19)
b_hyp = f.bild("m1-6d", "Rechtwinkliges Dreieck ABCn mit der Hypotenuse AB = 10 cm. Der rechte Winkel liegt bei Cn, der Winkel bei A heißt φ.")

C3 = (7 * cos(55), 7 * sin(55))
f = Figur(-0.3, 9.3, -0.3, 6, u=36, rand=26)
f.winkel((0, 0), 0, 55, 1.2, "55°").s((0, 0), (9, 0), C3, zu=True).t(4.5, 0, "9 cm", 15, dy=23).mass((0, 0), C3, "7 cm", 0.75)
f.p(0, 0, "A", -12, 14).p(9, 0, "B", 13, 14).p(*C3, "C", 0, -11)
b_zahl = f.bild("m1-6e", "Dreieck ABC mit AB = 9 cm, AC = 7 cm und 55 Grad bei A")

b31 = asin(8 * sin(40) / 6)
c31, c32 = 6 * sin(140 - b31) / sin(40), 6 * sin(b31 - 40) / sin(40)
C3b = (8 * cos(40), 8 * sin(40))
gl(math.dist(C3b, (c31, 0)), 6), gl(math.dist(C3b, (c32, 0)), 6)
f = Figur(-0.3, 9.9, -0.3, 5.5, u=36, rand=26)
f.winkel((0, 0), 0, 40, 1.4, "40°", nr=0.95).s((0, 0), C3b).s((0, 0), (9.9, 0)).s(C3b, (c31, 0), c=BLAU).s(C3b, (c32, 0), c=ROT)
f.mass((0, 0), C3b, "8 cm", 0.75).mass(C3b, (c31, 0), "6 cm", 0.75).t(4.45, 2, "6 cm", 15, dx=28)
f.p(0, 0, "A", -12, 14).p(*C3b, "C", 0, -11).p(c31, 0, "B_1", 0, 23, BLAU).p(c32, 0, "B_2", 0, 23, ROT)
b_zwei = f.bild("m1-6f", "Zwei Dreiecke mit derselben Seite AC = 8 cm und 40 Grad bei A: Die 6 cm lange Seite von C aus trifft die Gerade AB in B1 oder in B2.")

g_ = 42
B6, D6 = (AB(g_) * cos(g_), -AB(g_) * sin(g_)), (AB(g_) * cos(g_), AB(g_) * sin(g_))
gl(atan(-B6[1] / (10 - B6[0])), 35)
f = Figur(-0.3, 10.3, B6[1] - 0.1, D6[1] + 0.1, u=36, rand=24)
f.s((0, 0), B6, (10, 0), D6, zu=True, fill="#ffd21f44").s((0, 0), (10, 0), c="#5b6469", w=2.4, e=STRICH).winkel((0, 0), 0, g_, 1.5, "φ", nr=1.05).winkel((10, 0), 145, 180, 1.8, "35°", nr=1.25)
f.p(0, 0, "A", -13, 5).p(*B6, "B_n", 0, 21).p(10, 0, "C", 13, 5).p(*D6, "D_n", 0, -11).t(5, 0, "10 cm", 15, dy=20)
b_drach = f.bild("m1-6g", "Drachenviereck ABnCDn mit der Symmetrieachse AC = 10 cm. Der Winkel zwischen AC und CDn ist 35 Grad groß, der Winkel zwischen AC und ADn heißt φ.")

g_ = 75
Pn = (6 * cos(g_), 6 * sin(g_))
f = Figur(-6.2, 10.3, -6.1, 6.4, u=24, rand=24)
f.o += kreis(f.X(0), f.Y(0), 6 * 24, "#f3f7fa", 3.5)
f.bogen((0, 0), 6, 0, g_, c=INK, w=2, fill="#ffd21f55", zu=True).s((0, 0), (10, 0)).s((0, 0), Pn).s(Pn, (10, 0), c=ROT, w=4).winkel((0, 0), 0, g_, 1.6, "φ")
f.p(0, 0, "M", -13, 14).p(10, 0, "A", 13, 14).p(*Pn, "P_n", 6, -12).t(5, 0, "10 cm", 15, dy=21).mass((0, 0), Pn, "6 cm", 1.15)
b_kreis = f.bild("m1-6h", "Kreis um M mit dem Radius 6 cm. A liegt außerhalb, 10 cm von M entfernt. Pn wandert auf dem Kreis, der Winkel bei M heißt φ.")

# ---------- Rechnen ----------
a23 = W(130 - 126 * cos(55))
b23 = asin(7 * sin(55) / a23)
gl(acos((81 + a23 ** 2 - 49) / (18 * a23)), b23)
s6 = lambda g: 10 * AB(g) * sin(g)  # noqa: E731  Fläche des Drachenvierecks
gl(s6(40), 2 * 0.5 * 10 * AB(40) * sin(40))
phk = acos(0.6)
gl(math.dist((10, 0), (6 * cos(phk), 6 * sin(phk))), 8)
sk7 = phk / 360 * 36 * pi
p12 = acos(-1 / 15)
gl(W(136 - 120 * cos(p12)), 12)
k10 = 20 / (5 * k6)
ph10 = atan(k10 * sin(130) / (1 + k10 * cos(130)))
gl(0.5 * 10 * AP(ph10) * sin(ph10), 20), gl(AP(ph10) * sin(ph10), 4)
assert ph10 < al
bp10 = 4 / sin(50)
gl(tan(ph10), 4 / (10 - bp10 * cos(50)))
u30 = 12 * (cos(30) + sin(30) + 1)
s2 = asin(30 / 36) / 2
ko = lambda s: s.replace(".", ",")  # noqa: E731

kachel(
    "mathe-1/6-dreiecke-mit-winkel",
    titel="Dreiecke mit Winkel φ",
    bild="bilder/pruefung/k-m1-6.svg",
    info="Sinussatz, Kosinussatz, kürzeste Strecke, Gleichungen mit Winkeln",
    material=TR,
    start="Ein Punkt wandert auf einer Seite und ein Winkel φ ändert sich mit. Du beschreibst Längen und Flächen mit φ und findest die kürzeste Strecke.",
    wissen=dict(
        bild="m2-6d.svg",
        alt="Dreieck ABC mit den Seiten a, b, c und den Winkeln α, β, γ. Jede Seite liegt der Ecke mit dem gleichen Buchstaben gegenüber.",
        text=[
            "<b>Sinussatz:</b> Seite : Sinus des Winkels gegenüber ist in einem Dreieck immer gleich groß.",
            "<b>Kosinussatz:</b> a² = b² + c² − 2 · b · c · cos α. Du brauchst ihn, wenn du zwei Seiten und den Winkel dazwischen kennst.",
            "<b>Fläche:</b> A = ½ · b · c · sin α",
            "<b>Kürzeste Strecke:</b> Von einem Punkt zu einer Geraden ist der Weg am kürzesten, wenn er senkrecht darauf steht.",
            "<b>Zwei Lösungen:</b> Zu sin φ = 0,8 gehören 53,13° und 180° − 53,13° = 126,87°. Prüfe immer, welche davon möglich ist.",
        ],
    ),
    reihen=[
        A("Ein rechtwinkliges Dreieck", 9, f"<b>Angabe:</b> In den Dreiecken ABC{N} ist die Hypotenuse [AB] immer 10 cm lang. Der rechte Winkel liegt bei C{N}, der Winkel bei A heißt φ.", [
            ["Wie lang ist die Seite a in Abhängigkeit von φ?", ["*10 · sin φ cm", "10 · cos φ cm", "10 : sin φ cm", "10 · tan φ cm"], "a liegt gegenüber von φ: sin φ = a : 10, also a = 10 · sin φ", ["a ist die Gegenkathete von φ."]],
            ["Wie lang ist die Seite b in Abhängigkeit von φ?", ["10 · sin φ cm", "*10 · cos φ cm", "10 : cos φ cm", "10 · tan φ cm"], "b liegt an φ an: cos φ = b : 10, also b = 10 · cos φ", ["b ist die Ankathete von φ."]],
            ["Wie lang ist a für φ = 25°?", ca(10 * sin(25), "cm"), f"10 · sin 25° = {g2(10 * sin(25))}", ["Setz φ = 25° ein."]],
            ["Wie groß ist die Fläche der Dreiecke in Abhängigkeit von φ?", ["*50 · sin φ · cos φ cm²", "100 · sin φ · cos φ cm²", "50 · sin φ cm²", "25 · sin φ · cos φ cm²"], "½ · 10 · sin φ · 10 · cos φ = 50 · sin φ · cos φ", ["½ · Kathete · Kathete"]],
            ["Für welchen Winkel φ ist a = 4 cm?", ca(asin(0.4), "°"), f"sin φ = 4 : 10 = 0,4, also φ = {g2(asin(0.4))}°. 180° minus diesen Winkel geht hier nicht, denn bei C ist schon ein rechter Winkel.", ["10 · sin φ = 4. Löse nach sin φ auf."]],
        ], b_hyp),
        A("Gleichungen mit Winkeln", 9, "Alle Winkel liegen zwischen 0° und 180°. Runde auf zwei Stellen nach dem Komma.", [
            ["Für welche Winkel gilt sin φ = 0,8? Gib beide an.", ca2(asin(0.8), 180 - asin(0.8), e="°"), f"φ = {g2(asin(0.8))}° oder φ = 180° − {g2(asin(0.8))}° = {g2(180 - asin(0.8))}°", ["Der Taschenrechner zeigt nur einen Winkel. Der zweite ist 180° minus dieser Winkel."]],
            ["Für welchen Winkel gilt cos φ = −0,3?", ca(acos(-0.3), "°"), f"φ = {g2(acos(-0.3))}°. Beim Kosinus gibt es zwischen 0° und 180° nur eine Lösung.", ["Der Kosinus ist negativ, also ist φ stumpf."]],
            ["Für welchen Winkel gilt tan φ = −2?", ca(180 - atan(2), "°"), f"Der Taschenrechner zeigt {g2(-atan(2))}°. Dazu 180°: {g2(180 - atan(2))}°", ["Der Tangens ist negativ, also ist φ stumpf.", "Zum Ergebnis des Taschenrechners musst du 180° addieren."]],
            ["Für welchen Winkel gilt 2 · sin φ = cos φ?", ca(atan(0.5), "°"), f"Teile durch cos φ: 2 · tan φ = 1, also tan φ = 0,5 und φ = {g2(atan(0.5))}°", ["sin φ : cos φ = tan φ"]],
            ["Es gilt 2 · cos² φ + 3 · sin φ = 3. Ersetze cos² φ durch 1 − sin² φ. Welche zwei Werte kann sin φ haben?", "§0,5;1", "2 − 2 · sin² φ + 3 · sin φ = 3, also 2 · sin² φ − 3 · sin φ + 1 = 0. Lösungen: sin φ = 1 oder sin φ = 0,5", ["Setz u = sin φ: 2u² − 3u + 1 = 0"]],
        ]),
        A("Sinussatz und Kosinussatz", 10, "", [], schritte=[
            T(f"<b>Angabe:</b> {U('AB')} = 9 cm, {U('AC')} = 7 cm, Winkel BAC = 55°. Runde auf zwei Stellen nach dem Komma.", [
                ["Wie lang ist die Seite [BC]?", ca(a23, "cm"), f"{U('BC')}² = 9² + 7² − 2 · 9 · 7 · cos 55° = {g2(a23 ** 2)}, also {U('BC')} = {g2(a23)}", ["Zwei Seiten und der Winkel dazwischen: Kosinussatz"]],
                ["Wie groß ist der Winkel CBA?", ca(b23, "°"), f"sin β : 7 = sin 55° : {g2(a23)}, also sin β = {g4(sin(b23))} und β = {g2(b23)}°", ["Sinussatz: Dem Winkel bei B liegt [AC] gegenüber."]],
                ["Wie groß ist der Flächeninhalt?", ca(31.5 * sin(55), "cm²"), f"½ · 9 · 7 · sin 55° = {g2(31.5 * sin(55))}", ["½ · b · c · sin α"]],
            ], b_zahl),
            T(f"<b>Angabe:</b> Jetzt ist {U('AC')} = 8 cm, {U('BC')} = 6 cm und Winkel BAC = 40°. Dazu gibt es zwei verschiedene Dreiecke.", [
                ["Wie groß kann der Winkel bei B sein? Gib beide Werte an.", ca2(b31, 180 - b31, e="°"), f"sin β = 8 · sin 40° : 6 = {g4(sin(b31))}, also β = {g2(b31)}° oder β = 180° − {g2(b31)}° = {g2(180 - b31)}°", ["Sinussatz: sin β : 8 = sin 40° : 6", "Zum Sinus gehören zwei Winkel."]],
                ["Warum sind hier beide Winkel möglich?", ["*[BC] liegt dem Winkel bei A gegenüber und ist kürzer als [AC].", "[AC] ist länger als [BC], also ist das Dreieck rechtwinklig.", "Die Winkel im Dreieck ergeben zusammen immer 180°."], "Die kurze Seite [BC] kann von C aus nach rechts oder nach links zur Geraden AB zeigen. Wäre [BC] länger als [AC], ginge nur eine Richtung.", ["Schau dir das Bild an: Wohin kann die 6 cm lange Seite zeigen?"]],
            ], b_zwei),
        ]),
        A("Eine Strecke im Dreieck", 14, f"<b>Angabe:</b> {U('AB')} = 10 cm, {U('BC')} = 7 cm, ∢CBA = 50°. P{N} wandert auf [BC]. Der Winkel P{N}AB heißt φ.", [
            ["Wie lang ist [AC]?", ca(ac, "cm"), f"{U('AC')}² = 10² + 7² − 2 · 10 · 7 · cos 50°, also {U('AC')} = {g2(ac)} cm", ["Zwei Seiten und der Winkel dazwischen: Kosinussatz"]],
            ["Wie groß ist der Winkel BAC? Weiter kann φ nicht wachsen.", ca(al, "°"), f"sin ∢BAC = 7 · sin 50° : {g2(ac)}, also ∢BAC = {g2(al)}°", ["Sinussatz: 7 cm liegt gegenüber vom gesuchten Winkel."]],
            [f"Wie groß ist der Winkel AP{N}B?", ["*130° − φ", "50° + φ", "180° − φ", "90° − φ"], "180° − 50° − φ = 130° − φ", [f"Winkelsumme im Dreieck ABP{N}"]],
            [f"Wie lang ist [AP{N}] in Abhängigkeit von φ?", ["10 : sin (130° − φ)", "*7,66 : sin (130° − φ)", "7,66 · sin (130° − φ)", "7,66 : sin φ"], f"10 · sin 50° : sin (130° − φ) = {g2(k6)} : sin (130° − φ)", [f"[AP{N}] liegt gegenüber von 50°, [AB] gegenüber von 130° − φ."]],
            [f"Wie lang ist [AP{N}] für φ = 20°?", ca(AP(20), "cm"), f"10 · sin 50° : sin 110° = {g2(AP(20))} cm", ["Setz φ = 20° ein: sin (130° − 20°)"]],
            [f"Für welchen Winkel φ ist [AP{N}] am kürzesten?", "§40|°", f"sin (130° − φ) = 1, also 130° − φ = 90° und φ = 40°. Dann ist {U(f'AP{N}')} = {g2(k6)} cm.", [f"Wie groß muss der Winkel AP{N}B dann sein?"]],
            [f"Für welchen Winkel φ ist {U(f'AP{N}')} = 8 cm?", ca(ph8, "°"), f"sin (130° − φ) = {g4(k6 / 8)}, also 130° − φ = {g2(asin(k6 / 8))}° oder {g2(180 - asin(k6 / 8))}°. Damit φ = {g2(130 - asin(k6 / 8))}° oder φ = {g2(ph8)}°. Weil φ höchstens {g2(al)}° sein kann, bleibt φ = {g2(ph8)}°", ["Löse nach sin (130° − φ) auf. Dazu gehören zwei Winkel.", "φ darf nicht größer als der Winkel BAC sein."]],
        ], b_strecke),
        A("Dreiecke im Halbkreis", 10, f"<b>Angabe:</b> C{N} wandert auf dem Halbkreis über [AB]. Der Radius ist 6 cm, der Winkel C{N}AB heißt φ.", [
            [f"Wie groß ist der Winkel bei C{N}?", "§90|°", "Satz des Thales: Der Winkel ist immer 90°.", ["Der Punkt liegt auf dem Thaleskreis über [AB]."]],
            [f"Wie lang ist [AC{N}] in Abhängigkeit von φ?", ["*12 · cos φ cm", "12 · sin φ cm", "6 · cos φ cm", "12 : cos φ cm"], f"[AB] ist die Hypotenuse und 12 cm lang: {U(f'AC{N}')} = 12 · cos φ", ["Ankathete = Hypotenuse · cos φ"]],
            [f"Wie groß ist die Fläche des Dreiecks ABC{N}?", ["*72 · sin φ · cos φ cm²", "144 · sin φ · cos φ cm²", "36 · sin φ · cos φ cm²", "72 · sin φ cm²"], "½ · 12 cos φ · 12 sin φ = 72 · sin φ · cos φ", ["½ · Kathete · Kathete"]],
            ["Für φ = 35°: Wie groß ist diese Fläche?", ca(72 * sin(35) * cos(35), "cm²"), f"72 · sin 35° · cos 35° = {g2(72 * sin(35) * cos(35))} cm²", ["Setz φ = 35° ein."]],
            [f"Wie groß ist der Winkel BMC{N} in Abhängigkeit von φ?", ["*2 · φ", "φ", "180° − φ", "90° + φ"], "Der Mittelpunktswinkel ist doppelt so groß wie der Randwinkel über demselben Bogen.", [f"Das Dreieck AMC{N} ist gleichschenklig."]],
            [f"Für φ = 35°: Wie lang ist der Kreisbogen von B nach C{N}?", ca(2 * pi * 6 * 70 / 360, "cm"), f"70° : 360° · 2 · π · 6 = {g2(2 * pi * 6 * 70 / 360)} cm", ["Der Mittelpunktswinkel ist 2 · 35° = 70°."]],
        ], b_halb),
        A("Drachenvierecke mit φ", 13, f"<b>Angabe:</b> Die Drachenvierecke AB{N}CD{N} haben die Symmetrieachse [AC] mit {U('AC')} = 10 cm. Der Winkel ACD{N} ist immer 35° groß, der Winkel D{N}AC heißt φ.", [
            [f"Wie groß ist der Winkel AD{N}C?", ["*145° − φ", "35° + φ", "180° − φ", "55° − φ"], "180° − 35° − φ = 145° − φ", [f"Winkelsumme im Dreieck ACD{N}"]],
            [f"Wie lang ist [AD{N}] in Abhängigkeit von φ?", [ko(f"*{kd:.2f} : sin (145° − φ)"), ko(f"{kd:.2f} · sin (145° − φ)"), "10 : sin (145° − φ)", ko(f"{kd:.2f} : sin φ")], f"Sinussatz: {U(f'AD{N}')} : sin 35° = 10 : sin (145° − φ), also 10 · sin 35° = {g2(kd)} im Zähler", [f"[AD{N}] liegt gegenüber von 35°, [AC] gegenüber von 145° − φ."]],
            [f"Wie lang ist [AD{N}] für φ = 40°?", ca(AB(40), "cm"), f"10 · sin 35° : sin 105° = {g2(AB(40))} cm", ["Setz φ = 40° ein: sin (145° − 40°)"]],
            [f"Für welchen Winkel φ ist [AD{N}] am kürzesten?", "§55|°", f"sin (145° − φ) = 1, also 145° − φ = 90° und φ = 55°. Dann ist {U(f'AD{N}')} = {g2(kd)} cm.", [f"Am kürzesten ist der Weg, wenn bei D{N} ein rechter Winkel ist."]],
            ["Für welchen Winkel φ ist das Drachenviereck eine Raute?", "§35|°", f"Bei einer Raute sind alle Seiten gleich lang, das Dreieck ACD{N} ist dann gleichschenklig. Also φ = 35°.", [f"Dann sind [AD{N}] und [CD{N}] gleich lang. Was heißt das für die Winkel bei A und C?"]],
            ["Wie groß ist die Fläche des Drachenvierecks für φ = 40°?", ca(s6(40), "cm²"), f"Zweimal das Dreieck ACD{N}: 2 · ½ · 10 · {g2(AB(40))} · sin 40° ≈ {g2(s6(40))} cm²", ["Die Achse teilt es in zwei gleiche Dreiecke.", "½ · 10 · Seite · sin φ, dann mal 2"]],
        ], b_drach),
        A("Punkt auf dem Kreis", 13, f"<b>Angabe:</b> A liegt 10 cm vom Mittelpunkt M eines Kreises mit dem Radius 6 cm entfernt. P{N} wandert auf dem Kreis. Der Winkel AMP{N} heißt φ.", [
            [f"Wie lang ist [AP{N}] in Abhängigkeit von φ?", ["*√(136 − 120 · cos φ) cm", "√(136 + 120 · cos φ) cm", "√(16 · cos φ) cm", "136 − 120 · cos φ cm"], f"Kosinussatz: {U(f'AP{N}')}² = 6² + 10² − 2 · 6 · 10 · cos φ", ["Zwei Seiten und der Winkel dazwischen: Kosinussatz"]],
            [f"Wie lang ist [AP{N}] für φ = 60°?", ca(W(76), "cm"), f"√(136 − 120 · 0,5) = √76 = {g2(W(76))} cm", ["cos 60° = 0,5"]],
            [f"Für welchen Winkel φ ist {U(f'AP{N}')} = 12 cm?", ca(p12, "°"), f"136 − 120 · cos φ = 144, also cos φ = −8 : 120 und φ = {g2(p12)}°", ["Quadriere: 136 − 120 · cos φ = 144"]],
            [f"Für welchen Winkel φ berührt [AP{N}] den Kreis?", ca(phk, "°"), f"Dann ist bei P{N} ein rechter Winkel: cos φ = 6 : 10 = 0,6, also φ = {g2(phk)}°", ["Eine Tangente steht senkrecht auf dem Radius.", "Im rechtwinkligen Dreieck ist [MA] die Hypotenuse."]],
            ["Wie groß ist der Flächeninhalt des Dreiecks MAP dann?", "§24|cm²", f"Zweite Kathete: √(10² − 6²) = 8 cm. ½ · 6 · 8 = 24 cm²", [f"Wie lang ist [AP{N}] in diesem rechtwinkligen Dreieck?"]],
            ["Welcher Teil dieses Dreiecks liegt außerhalb des Kreises? Gib die Fläche an.", ca(24 - sk7, "cm²"), f"Sektor: {g2(phk)} : 360 · 6² · π = {g2(sk7)}. Rest: 24 − {g2(sk7)} = {g2(24 - sk7)} cm²", ["Dreieck minus Kreissektor mit dem Winkel φ"]],
        ], b_kreis),
        A("Im Trapez", 13, f"<b>Angabe:</b> Im Trapez ABCD sind bei A und D rechte Winkel. {U('AB')} = 9 cm, {U('AD')} = 6 cm, {U('CD')} = 5 cm. E{N} wandert auf [BC], der Winkel E{N}AB heißt φ.", [
            ["Wie groß ist der Winkel CBA?", ca(be, "°"), f"tan ∢CBA = 6 : (9 − 5) = 1,5, also {g2(be)}°", ["Zeichne von C aus senkrecht nach unten. So entsteht ein rechtwinkliges Dreieck."]],
            ["Bis zu welchem Winkel kann φ wachsen?", ca(phm, "°"), f"Bei C ist Schluss: tan φ = 6 : 5, also φ = {g2(phm)}°", [f"Der letzte Punkt E{N} ist C. Wie groß ist dann der Winkel CAB?"]],
            [f"Wie lang ist [AE{N}] in Abhängigkeit von φ?", ["*7,49 : sin (123,69° − φ)", "7,49 · sin (123,69° − φ)", "9 : sin (123,69° − φ)", "7,49 : sin (56,31° − φ)"], f"9 · sin {g2(be)}° : sin (180° − {g2(be)}° − φ) = {g2(k7)} : sin ({g2(180 - be)}° − φ)", [f"Sinussatz im Dreieck ABE{N}. Der Winkel bei E{N} ist 180° − {g2(be)}° − φ."]],
            [f"Wie lang ist [AE{N}] für φ = 30°?", ca(AE(30), "cm"), f"{g2(k7)} : sin {g2(150 - be)}° ≈ {g2(AE(30))} cm", ["Setz φ = 30° ein: 123,69° − 30°"]],
            [f"Für welchen Winkel φ ist [AE{N}] am kürzesten?", ca(90 - be, "°"), f"123,69° − φ = 90°, also φ = {g2(90 - be)}°", [f"Am kürzesten ist der Weg, wenn bei E{N} ein rechter Winkel ist."]],
            [f"Wie groß ist die Fläche des Dreiecks ABE{N} für φ = 30°?", ca(0.5 * 9 * AE(30) * 0.5, "cm²"), f"½ · 9 · {g2(AE(30))} · sin 30° = {g2(0.5 * 9 * AE(30) * 0.5)} cm²", ["A = ½ · b · c · sin φ mit den Seiten, die φ einschließen"]],
        ], b_trap),
        A("Die größte Fläche", 13, "<b>Angabe:</b> Zurück zum Halbkreis mit dem Radius 6 cm. Die Dreiecke haben die Fläche A(φ) = 72 · sin φ · cos φ cm². Es gilt 2 · sin φ · cos φ = sin 2φ.", [
            ["Schreib A(φ) mit sin 2φ. Welche Zahl steht davor?", "§36", "72 · sin φ · cos φ = 36 · (2 · sin φ · cos φ) = 36 · sin 2φ", ["Klammere 36 aus."]],
            ["Für welchen Winkel φ ist die Fläche am größten?", "§45|°", "sin 2φ = 1, also 2φ = 90° und φ = 45°", ["Wie groß kann ein Sinus höchstens werden?"]],
            ["Wie viel Prozent des Halbkreises bedeckt das größte Dreieck?", ca(3600 / (18 * pi), "%"), f"Halbkreis: ½ · 6² · π = {g2(18 * pi)} cm². 36 : {g2(18 * pi)} = {g4(36 / (18 * pi))}, also {g2(3600 / (18 * pi))} %", ["Berechne die Fläche des Halbkreises und teile."]],
            ["Für welche zwei Winkel φ ist die Fläche genau 18 cm²?", "§15;75|°", "sin 2φ = 0,5, also 2φ = 30° oder 2φ = 150° und φ = 15° oder φ = 75°", ["sin 2φ = 0,5 hat zwei Lösungen für 2φ."]],
            [f"Für welchen Winkel φ ist [AC{N}] doppelt so lang wie [BC{N}]?", ca(atan(0.5), "°"), f"tan φ = {U(f'BC{N}')} : {U(f'AC{N}')} = 1 : 2, also φ = {g2(atan(0.5))}°", ["tan φ = Gegenkathete : Ankathete"]],
            ["Wie lang ist der Umfang des Dreiecks für φ = 30°?", ca(u30, "cm"), f"12 + 12 · cos 30° + 12 · sin 30° = {g2(u30)} cm", ["Zähl alle drei Seiten zusammen: 12 cm, 12 · cos φ und 12 · sin φ"]],
        ], b_halb),
        A("Fläche gegeben, Winkel gesucht", 15, f"<b>Angabe:</b> Noch einmal das Dreieck ABC mit {U('AB')} = 10 cm und 50° bei B. P{N} liegt auf [BC], und es gilt {U(f'AP{N}')} = 7,66 : sin (130° − φ) cm. Gesucht ist der Winkel φ, bei dem das Dreieck ABP{N} genau 20 cm² groß ist.", [
            [f"Wie groß ist die Fläche des Dreiecks ABP{N} in Abhängigkeit von φ?", ["*38,30 · sin φ : sin (130° − φ) cm²", "76,60 · sin φ : sin (130° − φ) cm²", "38,30 : sin (130° − φ) cm²", "38,30 · sin (130° − φ) : sin φ cm²"], f"½ · 10 · 7,66 : sin (130° − φ) · sin φ = {g2(5 * k6)} · sin φ : sin (130° − φ)", ["½ · Seite · Seite · Sinus des Winkels dazwischen"]],
            ["Setz die Fläche gleich 20. Welche Zahl ist dann sin φ : sin (130° − φ)?", ca(k10), f"20 : {g2(5 * k6)} = {g4(k10)}", ["Teile 20 durch 38,30."]],
            ["Zerlege sin (130° − φ) mit einem Additionstheorem.", ["*sin 130° · cos φ − cos 130° · sin φ", "sin 130° · cos φ + cos 130° · sin φ", "cos 130° · cos φ + sin 130° · sin φ", "sin 130° − sin φ"], "sin (α − β) = sin α · cos β − cos α · sin β", ["Schau in die Formelsammlung: sin (α − β)"]],
            [f"Also gilt sin φ = {g4(k10)} · (0,7660 · cos φ + 0,6428 · sin φ). Wie groß ist tan φ?", ca(tan(ph10)), f"Teile durch cos φ: tan φ = {g2(k10 * sin(130))} + {g4(-k10 * cos(130))} · tan φ, also tan φ · {g4(1 + k10 * cos(130))} = {g4(k10 * sin(130))} und tan φ = {g2(tan(ph10))}", ["Teile die ganze Gleichung durch cos φ. Dann steht überall tan φ.", "Bring alle Glieder mit tan φ auf eine Seite und klammere aus."]],
            ["Wie groß ist φ?", ca(ph10, "°"), f"φ = {g2(ph10)}°. Rechne mit dem genauen Wert von tan φ weiter.", ["Nimm die Umkehrtaste von tan."]],
            [f"Es geht auch anders: Wie hoch liegt P{N} dann über [AB]?", "§4|cm", "½ · 10 · h = 20, also h = 4 cm", ["½ · Grundseite · Höhe = 20"]],
        ], b_strecke),
    ],
)

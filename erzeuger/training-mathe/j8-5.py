# Jahrgangsstufentest Mathematik 8 II/III, Kachel 5: Kreise und Ortslinien
from jst import *

FELD = "#8ed6f8"


# ---------- Bilder ----------
pk = lambda x, y, n="", dx=0, dy=-12: kreis(x, y, 5.5) + (text(x + dx, y + dy, n, 21) if n else "")  # noqa: E731
ring = lambda x, y, r, c=BLAU, f="none", w=3.5, e="": f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}" stroke="{c}" stroke-width="{w}" {e}/>'  # noqa: E731
AB = pk(75, 110, "A", -16, 8) + pk(175, 110, "B", 17, 8)
gleichweit = tafeln("j8-5a", [
    ring(75, 110, 58) + AB,
    P("M46 62H230", "none", 3.5, BLAU) + AB,
    P("M125 14V178", "none", 3.5, BLAU) + AB,
    P("M30 170L220 26", "none", 3.5, BLAU) + AB,
], "Vier Zeichnungen mit den Punkten A und B. A: ein Kreis um A. B: eine Gerade über A und B. C: eine senkrechte Gerade genau in der Mitte zwischen A und B. D: eine schräge Gerade.")

g_ = P("M14 100H236", "none", 4) + text(226, 90, "g", 21, halo="")
abstand = tafeln("j8-5j", [
    P("M46 50H236", "none", 3.5, BLAU) + g_,
    P("M46 50H236M14 150H236", "none", 3.5, BLAU) + g_,
    ring(125, 100, 50) + g_,
    P("M125 20V176", "none", 3.5, BLAU) + g_,
], "Vier Zeichnungen mit einer Geraden g. A: eine Parallele darüber. B: je eine Parallele darüber und darunter. C: ein Kreis auf g. D: eine Senkrechte zu g.")

KA, KB = (100, 100, 62), (168, 100, 46)
rand = ring(*KA) + ring(*KB) + pk(100, 100, "A", -15, 7) + pk(168, 100, "B", 15, 7)
clip = lambda i, form: f'<clipPath id="{i}">{form}</clipPath>'  # noqa: E731
c_ = lambda k: f'<circle cx="{k[0]}" cy="{k[1]}" r="{k[2]}"/>'  # noqa: E731
v_ = lambda k, f=FELD: f'<circle cx="{k[0]}" cy="{k[1]}" r="{k[2]}" fill="{f}"/>'  # noqa: E731
sender = tafeln("j8-5k", [
    v_(KA) + v_(KB) + rand,
    clip("la", c_(KA)) + f'<g clip-path="url(#la)">{v_(KB)}</g>' + rand,
    v_(KA) + v_(KB, "#fff") + rand,
    P("M0 0H250V190H0Z", FELD, 0) + v_(KA, "#fff") + v_(KB, "#fff") + rand,
], "Vier Zeichnungen mit zwei Kreisen um A und B, die sich überschneiden. Blau ist bei A: alles in beiden Kreisen. B: nur die gemeinsame Fläche. C: nur der Kreis um A ohne den um B. D: alles außerhalb der Kreise.")

KA = (88, 100, 66)
mitte = P("M125 0V190", "none", 3.5, ROT, STRICH)
rand = ring(*KA) + pk(88, 100, "A", -15, 7) + pk(162, 100, "B", 15, 7)
links_ = '<path d="M0 0H125V190H0Z"/>'
naeher = tafeln("j8-5l", [
    v_(KA) + mitte + rand,
    P("M0 0H125V190H0Z", FELD, 0) + mitte + rand,
    clip("lb", '<path d="M125 0H250V190H125Z"/>') + f'<g clip-path="url(#lb)">{v_(KA)}</g>' + mitte + rand,
    clip("lc", links_) + f'<g clip-path="url(#lc)">{v_(KA)}</g>' + mitte + rand,
], "Vier Zeichnungen mit einem Kreis um A und der Mittelsenkrechten von A und B. Blau ist bei A: der ganze Kreis. B: alles links von der Mittelsenkrechten. C: das Stück vom Kreis rechts davon. D: das Stück vom Kreis links davon.")

f = Winkelbild(-2.9, 3.5, -2.95, 2.65, u=54, rand=14)
M_ = (0, 0)
f.kreis(M_, 2.5)
q_ = strahl_ab(M_, 35, 2.5)
f.s(M_, q_, w=3).t(0.85, 1.0, "3 cm", 24)
f.p(0, 0, "M", -4, 30).p(-1.2, 1.05, "P", 0, -14, r=6).p(*strahl_ab(M_, 250, 2.5), "Q", -20, 24, r=6).p(3.05, -1.6, "R", 0, -14, r=6).p(*q_, r=4)
kr = f.bild("j8-5b", "Kreis um M mit dem Radius 3 cm. P liegt im Kreis, Q auf der Kreislinie, R außerhalb.")


def thales(name, winkel, alt, drei=False):
    f = Winkelbild(-0.35, 7.35, -0.35, 3.75, u=50, rand=16)
    A_, B_, M_ = (0, 0), (7, 0), (3.5, 0)
    C = strahl_ab(M_, 2 * winkel, 3.5)
    if not drei:
        f.s(A_, B_, C, zu=True, fill="#eef6f9", w=0.01).w(A_, B_, C, f"{winkel}°").w(B_, C, A_, "β", neu=True, mass=90 - winkel).w(C, A_, B_, "γ", neu=True, mass=90)
    f.bogen(M_, 3.5, 0, 180, c=BLAU, w=4)
    if drei:
        for P_, n, c in (((2.55, 1.95), "C_1", ROT), (strahl_ab(M_, 88, 3.5), "C_2", INK), ((5.9, 3.35), "C_3", GRUEN)):
            f.s(A_, P_, B_, c=c, w=3).p(*P_, n, {"C_1": 26, "C_2": 0, "C_3": 20}[n], {"C_1": -3, "C_2": -11, "C_3": -4}[n], r=5.5)
    f.s(A_, B_).p(*A_, "A", -2, 26).p(*B_, "B", 2, 26).p(*M_, "M", 0, 26)
    if not drei:
        f.s(A_, C, B_).p(*C, "C", 0, -11)
    return f.bild(name, alt)


t1 = thales("j8-5c", 35, "Halbkreis über der Strecke AB mit dem Mittelpunkt M. C liegt auf dem Halbkreis. Im Dreieck ABC sind 35° bei A gegeben, gesucht sind β bei B und γ bei C.")
t2 = thales("j8-5d", 35, "Halbkreis über der Strecke AB. C1 liegt innerhalb, C2 auf dem Halbkreis und C3 außerhalb. Alle drei sind mit A und B verbunden.", drei=True)

k = Gitter(-1, 9, -1, 7, u=42)
k.s((1, 1), (7, 1), w=3).p(1, 1, "A", 0, -14).p(7, 1, "B", 0, -14)
ms1 = k.bild("j8-5e", "Koordinatensystem mit den Punkten A(1 | 1) und B(7 | 1)")
k = Gitter(-1, 8, -1, 7, u=44)
k.s((1, 0), (5, 4), w=3).p(1, 0, "A", 0, -14).p(5, 4, "B", 15, -8)
k.s((-1, 6), (6, -1), c=BLAU, w=4).s((2.85, 2.15), (2.6, 1.9), (2.75, 1.75), (2.75, 1.75), c=ORANGE, w=0.01).t(4.9, 0.55, "m", 21, BLAU)
ms2 = k.bild("j8-5f", "Koordinatensystem mit A(1 | 0), B(5 | 4) und der Mittelsenkrechten m. Sie fällt von links oben nach rechts unten.")


k = Gitter(-2, 10, -2, 10, u=36)
k.s((1, 0), (7, 0), (8, 7), zu=True, f="#ffd21f44")
k.kreis((4, 4), 5).p(1, 0, "A", -15, -8).p(7, 0, "B", 17, -8).p(8, 7, "C", 17, -4).p(4, 4, "M", 0, -12, BLAU)
umk = k.bild("j8-5g", "Koordinatensystem mit dem Dreieck A(1 | 0), B(7 | 0), C(8 | 7) und seinem Umkreis. Der Mittelpunkt M liegt auf einem Gitterpunkt.")
assert all(abs(math.dist((4, 4), p) - 5) < 1e-9 for p in ((1, 0), (7, 0), (8, 7), (9, 4)))
k = Gitter(-1, 9, -1, 7, u=42, ohne=(8,))
k.s((0, 0), (8, 0), (0, 6), zu=True, f="#ffd21f44")
k.kreis((2, 2), 2).p(0, 0, "A", -14, 24).p(8, 0, "B", 2, 27).p(0, 6, "C", 17, -4).p(2, 2, "M", 0, -12, BLAU)
ink = k.bild("j8-5h", "Koordinatensystem mit dem Dreieck A(0 | 0), B(8 | 0), C(0 | 6) und seinem Inkreis. Der Mittelpunkt M liegt auf einem Gitterpunkt.")
# Abstand von M(2 | 2) zur Geraden BC: 3x + 4y = 24
assert abs(abs(3 * 2 + 4 * 2 - 24) / 5 - 2) < 1e-9

f = Winkelbild(-3.4, 4.6, -3, 3, u=46, rand=14)
f.kreis((0, 0), 2).s((0, 0), (0, 2), w=3).t(-0.72, 0.85, "4 cm", 22).p(0, 0, "M", 0, 26, r=5.5)
for y, n, c in ((-1.5, "a", ROT), (2, "b", INK), (2.85, "c", GRUEN)):
    f.s((-3.3, y), (3.9, y), c=c).t(4.3, y, n, 23, c, dy=7)
ger = f.bild("j8-5i", "Kreis um M mit dem Radius 4 cm und drei Geraden: a schneidet den Kreis unten, b berührt ihn oben, c verläuft oberhalb vorbei.")


def linien():
    "Vier Ortslinien für das Hilfefenster"
    o = ""
    B_ = (
        ("Mittelsenkrechte", AB2 := pk(52, 74, "A", -15, 7) + pk(148, 74, "B", 15, 7), P("M100 14V128", "none", 4, BLAU)),
        ("Winkelhalbierende", P("M176 112H28L140 14", "none", 3), P("M28 112L176 57", "none", 4, BLAU)),
        ("Parallelenpaar", P("M14 72H186", "none", 3) + text(178, 64, "g", 19, halo=""), P("M14 34H186M14 110H186", "none", 4, BLAU)),
        ("Thaleskreis", P("M36 112H164M36 112L78.1 51.9 164 112", "none", 3) + text(28, 131, "A", 19) + text(172, 131, "B", 19) + text(72, 42, "C", 19), P("M36 112A64 64 0 0 1 164 112", "none", 4, BLAU)),
    )
    for i, (name, unten, blau) in enumerate(B_):
        o += f'<g transform="translate({(i % 2) * 212} {(i // 2) * 180})">{blau}{unten}' + text(100, 161, name, 18.5) + "</g>"
    return speicher("j8-5z", 414, 350, o, "")


linien()
gl(math.dist((78.1, 51.9), (36, 112)) ** 2 + math.dist((78.1, 51.9), (164, 112)) ** 2, 128**2, 30)  # rechter Winkel bei C

kachel(
    "5-ortslinien",
    titel="Kreise und Ortslinien",
    bild="bilder/mathe/ort7.svg",
    info="Mittelsenkrechte, Thaleskreis, Umkreis, Inkreis",
    material=MIT,
    start="Im Test sollst du Punkte mit bestimmten Abständen einzeichnen oder beschreiben, wie du sie findest.",
    videos=[
        ["Ortslinien: Überblick", "So3E0ROX1uA", "5:33"],
        ["Kreis", "0wC602PJk5o", "4:56"],
        ["Mittelsenkrechte", "5ZyYCBrcbMs", "3:55"],
        ["Parallelenpaar", "iZai3XE6Hng", "4:02"],
        ["Winkelhalbierende", "SJTVVQnLFnM", "2:31"],
        ["Zwei Bedingungen zugleich", "e_iA-GgO5mo", "4:12"],
        ["Umkreis", "OtB4hKVHYtM", "3:52"],
        ["Inkreis", "mTv_UJyqRF0", "3:54"],
        ["Satz des Thales", "Fdx6cQaCVbE", "4:26"],
        ["Kreis und Gerade", "7c09_zl1Yd0", "3:26"],
    ],
    wissen=dict(
        bild="j8-5z.svg",
        alt="Vier Zeichnungen: die Mittelsenkrechte zwischen A und B, die Winkelhalbierende, zwei Parallelen zu g und der Thaleskreis über der Strecke AB mit dem Punkt C",
        text=[
            "<b>Kreis:</b> alle Punkte mit demselben Abstand vom Mittelpunkt M. Innen ist der Abstand kleiner, außen größer.",
            "<b>Mittelsenkrechte:</b> alle Punkte, die von A und B gleich weit entfernt sind.",
            "<b>Winkelhalbierende:</b> alle Punkte, die von beiden Schenkeln gleich weit entfernt sind.",
            "<b>Parallelenpaar:</b> alle Punkte mit demselben Abstand von einer Geraden, auf beiden Seiten.",
            "<b>Thaleskreis:</b> Liegt C auf dem Kreis über [AB], ist der Winkel bei C 90° groß. Liegt C innen, ist er größer, liegt C außen, ist er kleiner.",
            "<b>Umkreis:</b> Der Mittelpunkt ist der Schnittpunkt der Mittelsenkrechten. <b>Inkreis:</b> Der Mittelpunkt ist der Schnittpunkt der Winkelhalbierenden.",
        ],
    ),
    reihen=[
        A("Welche Linie ist es?", 7, "", schritte=[
            S("paare", "Alle Punkte, die …", "Wähle zu jeder Beschreibung die passende Linie.", ["Gleich weit von zwei Punkten oder gleich weit von zwei Geraden? Das ist der Unterschied."], paare=[["von M genau 3 cm entfernt sind", "Kreis"], ["von A und B gleich weit entfernt sind", "Mittelsenkrechte"], ["von zwei Schenkeln gleich weit entfernt sind", "Winkelhalbierende"], ["von einer Geraden genau 2 cm entfernt sind", "zwei Parallelen"]]),
            T("Überlege: Geht es um Punkte oder um Geraden?", [
                [gleichweit + "Wo sind alle Punkte blau, die von A und B gleich weit entfernt sind?", ["A", "B", "*C", "D"], "Das ist die Mittelsenkrechte. Sie geht senkrecht durch die Mitte von [AB].", ["Die Mitte zwischen A und B muss dabei sein."], True],
                ["Ein Hund ist mit einer 5 m langen Leine an einem Pfosten angebunden. Welche Form hat der Rand der Fläche, die er erreicht?", ["*Kreis", "Mittelsenkrechte", "Winkelhalbierende", "Quadrat"], "Am Rand ist er immer genau 5 m vom Pfosten entfernt.", ["Wie weit ist jeder Punkt am Rand vom Pfosten weg?"], True],
                ["Zwei gerade Straßen kreuzen sich. Ein Brunnen soll von beiden Straßen gleich weit entfernt sein. Wo muss er stehen?", ["*auf einer Winkelhalbierenden", "auf einer Mittelsenkrechten", "auf einem Kreis", "auf einer der Straßen"], "Gleicher Abstand von zwei Geraden heißt: Winkelhalbierende.", ["Die Straßen bilden einen Winkel."], True],
            ]),
        ]),
        A("Innen oder außen?", 6, "Der Radius ist der Abstand vom Mittelpunkt M bis zur Kreislinie.", [
            [kr + "Welcher Punkt ist weniger als 3 cm von M entfernt?", ["*P", "Q", "R"], "P liegt im Kreis. Alle Punkte innen sind näher als 3 cm bei M.", ["Alle Punkte auf der Kreislinie sind genau 3 cm entfernt."], True],
            [kr + "Welcher Punkt ist genau 3 cm von M entfernt?", ["P", "*Q", "R"], "Q liegt auf der Kreislinie.", ["Der Radius ist 3 cm lang."], True],
            [kr + "Was gilt für R?", ["*R ist mehr als 3 cm von M entfernt.", "R ist weniger als 3 cm von M entfernt.", "R ist genau 3 cm von M entfernt."], "R liegt außerhalb des Kreises.", ["Liegt R innen oder außen?"], True],
            ["Ein Kreis hat den Radius 3 cm. Wie weit können zwei Punkte auf dem Kreis höchstens voneinander entfernt sein?", "§6|cm", "So weit wie der Durchmesser: 2 · 3 = 6", ["Die beiden Punkte liegen sich dann genau gegenüber."], 2 * 3],
            ["Ein Rasensprenger spritzt 8 m weit in alle Richtungen. Welche Blume wird nass?", ["*die Rose, 7,5 m entfernt", "die Tulpe, 8,5 m entfernt", "die Nelke, 16 m entfernt"], "Nass wird alles, was höchstens 8 m entfernt ist.", ["8 m ist der Radius."], 7.5 < 8 < 8.5],
        ]),
        A("Thaleskreis", 7, "Der Kreis über einer Strecke [AB] hilft dir immer, wenn es um rechte Winkel geht.", [
            [t1 + "Wie groß ist γ?", "§90|°", "C liegt auf dem Thaleskreis über [AB]. Also ist γ = 90°", ["Wie heißt der Kreis über [AB]?"], 90],
            [t1 + "Wie groß ist β?", "§55|°", "180° − 90° − 35° = 55°", ["γ ist 90° groß."], 180 - 90 - 35],
            [t2 + "Bei welchem Punkt ist der Winkel größer als 90°?", ["*C₁", "C₂", "C₃"], "C₁ liegt innerhalb des Kreises. Dort ist der Winkel stumpf.", ["Auf dem Kreis sind es genau 90°. Was passiert, wenn der Punkt näher zu [AB] rückt?"], True],
            [t2 + "Bei welchem Punkt ist der Winkel genau 90° groß?", ["C₁", "*C₂", "C₃"], "C₂ liegt auf dem Thaleskreis.", ["Welcher Punkt liegt genau auf dem Halbkreis?"], True],
            ["Die Strecke [AB] ist 8 cm lang. Wie groß ist der Radius des Thaleskreises über [AB]?", "§4|cm", "[AB] ist der Durchmesser: 8 : 2 = 4", ["Der Mittelpunkt liegt in der Mitte von [AB]."], 8 / 2],
        ]),
        A("Mittelsenkrechte", 8, "Zeichne auf Papier mit, dann siehst du die Lösung.", [
            [ms1 + "Die Mittelsenkrechte zu [AB] ist eine senkrechte Gerade. Welche x-Koordinate haben alle ihre Punkte?", "§4", "Die Mitte zwischen 1 und 7 ist 4.", ["Zähle die Kästchen zwischen A und B und nimm die Hälfte."], (1 + 7) / 2],
            [ms1 + "Ist P(4 | 6) von A und B gleich weit entfernt?", ["*ja", "nein"], "P hat die x-Koordinate 4 und liegt deshalb auf der Mittelsenkrechten.", ["Welche x-Koordinate haben die Punkte der Mittelsenkrechten?"], abs(math.dist((4, 6), (1, 1)) - math.dist((4, 6), (7, 1))) < 1e-9],
            [ms2 + "Die Gerade m ist die Mittelsenkrechte zu [AB]. Welcher Punkt auf der y-Achse ist von A und B gleich weit entfernt?", "§(0|5)", "m schneidet die y-Achse bei (0 | 5).", ["Der gesuchte Punkt liegt auf m und auf der y-Achse."], (0, 5)],
            ["Gegeben sind A(3 | 2) und B(3 | 6). Welcher Punkt auf der y-Achse ist von A und B gleich weit entfernt?", "§(0|4)", "Die Mittelsenkrechte ist waagrecht und geht durch (3 | 4). Sie trifft die y-Achse bei (0 | 4).", ["Zeichne A und B. Wie verläuft die Mittelsenkrechte?"], (0, (2 + 6) / 2)],
            ["Wie konstruierst du die Mittelsenkrechte zu [AB] mit dem Zirkel?", ["*Gleich große Kreise um A und B, dann die Schnittpunkte verbinden", "Einen Kreis um die Mitte von [AB] zeichnen", "Von A aus eine Senkrechte zeichnen"], "Beide Schnittpunkte sind von A und B gleich weit entfernt, weil die Kreise gleich groß sind.", ["Jeder Schnittpunkt muss von A und B gleich weit entfernt sein."], True],
        ]),
        A("Umkreis", 8, "Der Umkreis geht durch alle drei Ecken.", [
            ["Wie findest du den Mittelpunkt des Umkreises?", ["*Schnittpunkt der Mittelsenkrechten", "Schnittpunkt der Winkelhalbierenden", "Schnittpunkt der Höhen", "Mitte der längsten Seite"], "Der Mittelpunkt ist von allen drei Ecken gleich weit entfernt. Gleich weit von zwei Punkten: Das ist die Mittelsenkrechte.", ["Der Mittelpunkt ist von A, B und C gleich weit entfernt."], True],
            [umk + "Lies den Mittelpunkt M des Umkreises ab.", "§(4|4)", "M liegt 4 nach rechts und 4 nach oben: M(4 | 4)", ["Zuerst die x-Achse, dann die y-Achse."], (4, 4)],
            [umk + "Wie groß ist der Radius in Kästchenlängen?", "§5", "Von M(4 | 4) waagrecht nach rechts bis zum Kreis: von 4 bis 9 sind es 5.", ["Geh von M waagrecht nach rechts bis zum Kreis und zähle."], 9 - 4],
            ["Drei Dörfer bauen ein gemeinsames Schwimmbad. Es soll von allen drei Dörfern gleich weit entfernt sein. Wo muss es stehen?", ["*im Mittelpunkt des Umkreises", "im Mittelpunkt des Inkreises", "genau in der Mitte zwischen zwei Dörfern"], "Die Dörfer sind die Ecken eines Dreiecks. Gleich weit von drei Punkten: Mittelpunkt des Umkreises.", ["Sind Punkte oder Geraden gegeben?"], True],
            ["Ein Dreieck hat die Ecken A(0 | 0), B(6 | 0) und C(0 | 8). Zeichne es. Wo liegt der Mittelpunkt des Umkreises?", "§(3|4)", "Die Mittelsenkrechte zu [AB] hat x = 3, die zu [AC] hat y = 4. Sie schneiden sich in (3 | 4).", ["Die Mittelsenkrechte zu [AB] ist senkrecht, die zu [AC] waagrecht."], (3, 4)],
        ]),
        A("Inkreis", 8, "", schritte=[
            S("ordnen", "Umkreis oder Inkreis?", "Der eine liegt außen herum, der andere innen drin.", ["Der Umkreis geht durch die Ecken. Der Inkreis berührt die Seiten."], gruppen=["Umkreis", "Inkreis"], dinge=[["geht durch alle drei Ecken", 0], ["berührt alle drei Seiten", 1], ["Mittelsenkrechten", 0], ["Winkelhalbierende", 1]]),
            T("Der Inkreis berührt alle drei Seiten.", [
                [ink + "Lies den Mittelpunkt M des Inkreises ab.", "§(2|2)", "M liegt 2 nach rechts und 2 nach oben: M(2 | 2)", ["Zuerst die x-Achse, dann die y-Achse."], (2, 2)],
                [ink + "Wie groß ist der Radius in Kästchenlängen?", "§2", "Der Kreis berührt die x-Achse genau unter M. Bis dorthin sind es 2.", ["Geh von M senkrecht nach unten bis zum Kreis."], 2],
                ["Drei Wege bilden ein Dreieck. Ein Brunnen soll von allen drei Wegen gleich weit entfernt sein. Wo muss er stehen?", ["*im Mittelpunkt des Inkreises", "im Mittelpunkt des Umkreises", "an einer Ecke"], "Gleich weit von drei Geraden: Mittelpunkt des Inkreises.", ["Sind Punkte oder Geraden gegeben?"], True],
                ["Wie viele Winkelhalbierende musst du mindestens zeichnen, um den Mittelpunkt des Inkreises zu finden?", "§2", "Zwei genügen, denn die 3. geht durch denselben Punkt. Also 2.", ["Wie viele Geraden brauchst du für einen Schnittpunkt?"], 2],
            ]),
        ]),
        A("Kreis und Gerade", 8, "Vergleiche den Abstand vom Mittelpunkt mit dem Radius.", [
            [ger + "Welche Gerade ist eine Tangente?", ["a", "*b", "c"], "b berührt den Kreis in genau einem Punkt.", ["Eine Tangente berührt den Kreis nur."], True],
            [ger + "Wie weit ist die Gerade b von M entfernt?", "§4|cm", "So weit wie der Radius: 4", ["b berührt den Kreis. Wie lang ist die Strecke von M zum Berührpunkt?"], 4],
            ["Ein Kreis hat den Radius 4 cm. Eine Gerade ist 3 cm vom Mittelpunkt entfernt. Wie viele Punkte haben beide gemeinsam?", "§2", "3 cm ist weniger als 4 cm. Die Gerade schneidet den Kreis in 2 Punkten.", ["Mach dir eine Skizze. Geht die Gerade durch den Kreis?"], 2],
            ["Wie groß ist der Winkel zwischen einer Tangente und dem Radius zum Berührpunkt?", "§90|°", "Die Tangente steht senkrecht auf dem Radius: 90°", ["Denk an ein Rad auf der Straße. Wie steht die Speiche, die genau nach unten zeigt?"], 90],
            [abstand + "Wo sind alle Punkte blau, die von g denselben festen Abstand haben?", ["A", "*B", "C", "D"], "Solche Punkte gibt es auf beiden Seiten von g: zwei Parallelen.", ["Der Abstand gilt nach oben und nach unten."], True],
        ]),
        A("Beides zugleich", 9, "Erfülle zuerst die eine Bedingung, dann die andere. Übrig bleibt, was zu beiden passt.", [
            [sender + "Sender A reicht 30 km weit, Sender B 20 km. Wo empfängt man beide?", ["A", "*B", "C", "D"], "Man muss in beiden Kreisen zugleich sein. Das ist nur die gemeinsame Fläche.", ["Der Ort muss im Kreis um A liegen und im Kreis um B."], True],
            [sender + "Wo empfängt man Sender A, aber nicht Sender B?", ["A", "B", "*C", "D"], "Im Kreis um A, aber außerhalb vom Kreis um B.", ["Nimm den ganzen Kreis um A. Was musst du wegnehmen?"], True],
            [naeher + "Welche Fläche liegt im Kreis um A und zugleich näher bei A als bei B?", ["A", "B", "C", "*D"], "Die rote Mittelsenkrechte trennt: Links davon ist man näher bei A. Davon zählt nur, was im Kreis liegt.", ["Auf welcher Seite der roten Linie ist man näher bei A?"], True],
            ["A und B sind 4 cm voneinander entfernt. Wie viele Punkte sind von A und von B genau 3 cm entfernt?", "§2", "Die Kreise um A und B mit dem Radius 3 cm schneiden sich in 2 Punkten.", ["Zeichne um A und um B einen Kreis mit dem Radius 3 cm."], 2],
            ["A und B sind 6 cm voneinander entfernt. Wie viele Punkte sind von A und von B genau 3 cm entfernt?", "§1", "Die beiden Kreise berühren sich nur: Es ist 1 Punkt, die Mitte von [AB].", ["3 cm + 3 cm = 6 cm. Wo treffen sich die Kreise?"], 1],
        ]),
        A("Zeichnen und ablesen", 10, "Hier brauchst du ein Koordinatensystem auf Papier, 1 cm für jede Einheit. Lies den gesuchten Punkt ab.", [
            ["A(0 | 0) und B(6 | 0) sind von S jeweils 5 cm entfernt. S liegt oberhalb der x-Achse. Gib S an.", "§(3|4)", "Kreise um A und B mit dem Radius 5 cm schneiden sich oben in S(3 | 4).", ["Stell den Zirkel auf 5 cm ein. Stich in A und in B ein."], (3, 4) if abs(math.dist((3, 4), (0, 0)) - 5) + abs(math.dist((3, 4), (6, 0)) - 5) < 1e-9 else None],
            ["Gegeben sind A(0 | 0) und B(10 | 0). Das Dreieck ABC hat bei C einen rechten Winkel. C liegt oberhalb von [AB] und hat die x-Koordinate 2. Welche y-Koordinate hat C?", "§4", "C liegt auf dem Thaleskreis um (5 | 0) mit dem Radius 5 cm. Bei x = 2 liest du y = 4 ab.", ["Rechter Winkel bei C: Zeichne den Thaleskreis über [AB].", "Der Mittelpunkt ist (5 | 0)."], math.sqrt(25 - 9)],
            ["Gegeben sind A(−1 | 0) und B(4 | 0). C liegt auf der y-Achse oberhalb der x-Achse, und der Winkel bei C ist 90° groß. Gib C an.", "§(0|2)", "Der Thaleskreis hat den Mittelpunkt (1,5 | 0) und den Radius 2,5 cm. Er schneidet die y-Achse in (0 | 2).", ["Zeichne den Thaleskreis über [AB].", "Der Mittelpunkt ist (1,5 | 0)."], (0, math.sqrt(2.5**2 - 1.5**2))],
            ["Welcher Punkt liegt auf dem Kreis um M(0 | 0) mit dem Radius 5 cm?", ["*(3 | 4)", "(4 | 4)", "(2 | 4)", "(5 | 1)"], "Nur (3 | 4) ist genau 5 cm von M entfernt.", ["Zeichne den Kreis und trag die vier Punkte ein."], [abs(math.hypot(*p) - 5) < 1e-9 for p in ((3, 4), (4, 4), (2, 4), (5, 1))] == [True, False, False, False]],
        ]),
        A("Richtig beschreiben", 9, "Im Test gibt es nur dann einen Punkt, wenn die Beschreibung vollständig ist.", [
            ["„Wie findest du den Mittelpunkt des Umkreises?“ Welche Antwort bekommt den Punkt?", ["*Ich zeichne zwei Mittelsenkrechten. Ihr Schnittpunkt ist der Mittelpunkt.", "Ich zeichne die Mittelsenkrechte.", "Ich suche die Mitte vom Dreieck."], "Eine Mittelsenkrechte allein reicht nicht. Erst der Schnittpunkt von zweien legt den Mittelpunkt fest.", ["Kann ein anderer mit dieser Beschreibung den Punkt genau finden?"], True],
            ["Wo liegt der Mittelpunkt des Umkreises bei einem rechtwinkligen Dreieck?", ["*in der Mitte der längsten Seite", "an der Ecke mit dem rechten Winkel", "immer außerhalb des Dreiecks"], "Der Umkreis ist dann der Thaleskreis über der längsten Seite.", ["Denk an den Thaleskreis."], True],
            ["Ein Dreieck ABC hat bei C einen rechten Winkel, und [AB] ist 9 cm lang. Wie groß ist der Radius des Umkreises?", "§4,5|cm", "[AB] ist der Durchmesser: 9 : 2 = 4,5", ["Der Umkreis ist der Thaleskreis über [AB]."], 9 / 2],
            ["Liegt der Mittelpunkt des Umkreises immer im Dreieck?", ["*Nein, bei einem stumpfen Winkel liegt er außerhalb.", "Ja, das ist bei jedem Dreieck so.", "Nein, er liegt nie im Dreieck."], "Bei einem spitzwinkligen Dreieck liegt er innen, bei einem rechtwinkligen auf einer Seite, bei einem stumpfwinkligen außen.", ["Zeichne ein Dreieck mit einem Winkel von 130°."], True],
            ["Alle Punkte P, die von A höchstens 4 cm entfernt sind. Welche Beschreibung stimmt?", ["*Kreis um A mit Radius 4 cm, innen und mit Rand", "Kreis um A mit Radius 4 cm, nur der Rand", "alles außerhalb vom Kreis um A mit Radius 4 cm"], "Höchstens 4 cm heißt: 4 cm oder weniger. Der Rand gehört dazu.", ["Darf P auch nur 1 cm von A entfernt sein?"], True],
        ]),
    ],
)

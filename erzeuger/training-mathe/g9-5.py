# Grundwissentest Mathematik 9, Kachel 5: Winkel
from grund import *
from winkelbilder import *

GELB_, GRUEN_ = "#fff3b8", "#dff0d0"


# ---------- Bilder ----------
def striche(f, *seiten):
    "Ein kleiner Strich auf jeder Seite: gleich lang"
    for p, q in seiten:
        m, g = ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2), richtung(p, q) + 90
        f.s(strahl_ab(m, g, 0.16), strahl_ab(m, g, -0.16), w=3)
    return f


d1 = drei("g9-5a", 40, 85, ["40°", "85°", "γ"], 2, "Dreieck mit den Winkeln 40°, 85° und γ")
A_, B_, C = dreieck(64, 64, 4.8)
f = Winkelbild(-0.15, 4.95, -0.1, C[1] + 0.1, u=46)
f.s(A_, B_, C, zu=True, fill=HELL, w=0.01).w(A_, B_, C, "64°").w(B_, C, A_, r=1.1, mass=64).w(C, A_, B_, "γ", neu=True, mass=52).s(A_, B_, C, zu=True)
d2 = striche(f, (A_, C), (B_, C)).bild("g9-5b", "Gleichschenkliges Dreieck: Ein Basiswinkel hat 64°, gesucht ist der Winkel γ an der Spitze")
A_, B_ = (0, 0), (5.6, 0)
D = strahl_ab(A_, 80, 3.9)
C = schnitt(D, 10, B_, 90)
f = Winkelbild(-0.15, 5.9, -0.1, C[1] + 0.15, u=46)
f.s(A_, B_, C, D, zu=True, fill=HELL, w=0.01).w(A_, B_, D, "80°").w(B_, C, A_).w(C, D, B_, "δ", neu=True, mass=80).w(D, A_, C, "110°").s(A_, B_, C, D, zu=True)
v1 = f.bild("g9-5c", "Viereck: links unten 80°, rechts unten ein rechter Winkel, links oben 110°, rechts oben der gesuchte Winkel δ")

p1 = parallel("g9-5d", 58, {0: "58°"}, {2: "α"}, "Parallele Geraden g und h mit einer dritten Geraden. Der Winkel rechts oben an h hat 58°, der Winkel α liegt links unten an g.")
p2 = parallel("g9-5e", 75, {1: "105°"}, {2: "β"}, "Parallele Geraden g und h mit einer dritten Geraden. Der Winkel links oben an h hat 105°, der Winkel β liegt links unten an g.")
p3 = parallel("g9-5f", 64, {0: "64°"}, {1: "φ"}, "Parallele Geraden g und h mit einer dritten Geraden. Der Winkel rechts oben an h hat 64°, der Winkel φ liegt links oben an g.")
n1 = parallel("g9-5g", 66, {0: "66°"}, {3: "118°"}, "Die Geraden g und h werden von einer dritten Geraden geschnitten. Der Winkel rechts oben an h hat 66°, der Winkel rechts unten an g hat 118°.", grad2=62)

a1 = aussen("g9-5h", 50, 65, "50°", "65°", "δ", "Dreieck mit verlängerter Grundseite: links innen 50°, oben 65°, außen rechts der gesuchte Winkel δ")
a2 = aussen("g9-5i", 70, 48, "α", "62°", "132°", "Dreieck mit verlängerter Grundseite: oben 62°, außen rechts 132°, links innen der gesuchte Winkel α")

z1 = zwischen("g9-5j", 55, 40, ["α", None, "85°", None, "40°"], "Dreieck zwischen den Parallelen g und h. An der Spitze auf g liegen 85° und rechts daneben 40°. Gesucht ist α links an h.")
z2 = zwischen("g9-5k", 70, 50, [None, "50°", "γ", "70°", None], "Dreieck zwischen den Parallelen g und h. An h liegt rechts 50°, an der Spitze auf g links 70°. Dazwischen liegt γ.")

# Parallelogramm mit gleichschenkligem Dreieck
A_, B_ = (0, 0), (6.4, 0)
D = strahl_ab(A_, 72, 3.7)
C, E_ = (D[0] + 6.4, D[1]), (3.7, 0)
f = Winkelbild(-0.55, 7.95, -0.7, D[1] + 0.65, u=42, rand=8)
f.s(A_, B_, C, D, zu=True, fill=HELL, w=0.01).w(A_, B_, D, "72°").w(E_, D, A_, "ε", neu=True, mass=54).w(D, E_, C, "δ", neu=True, mass=54, r=1.3).w(B_, C, A_, "β", neu=True, mass=108)
f.s(A_, B_, C, D, zu=True).s(E_, D)
striche(f, (A_, D), (A_, E_))
pg = f.p(*A_, "A", -14, 22).p(*B_, "B", 12, 24).p(*C, "C", 14, -8).p(*D, "D", -14, -8).p(*E_, "E", 0, 27).bild("g9-5l", "Parallelogramm ABCD mit dem Winkel 72° bei A. E liegt auf AB. Die Strecken AD und AE sind gleich lang. Gesucht sind der Winkel ε bei E im Dreieck AED, der Winkel δ bei D zwischen DE und DC und der Winkel β bei B.")


def tangente(name, grad, zwei, namen, alt):
    "Kreis um M, von P aus eine oder zwei Tangenten. grad: Winkel bei P zwischen [PM] und der Tangente"
    r = 2.3
    d = r / sin(grad)
    M_, P_ = (0, 0), (d, 0)
    T = strahl_ab(M_, 90 - grad, r)
    U = (T[0], -T[1])
    f = Winkelbild(-r - 0.1, d + 0.6, -r - 0.35, r + 0.75, u=44, rand=10)
    f.s(M_, T, P_, U if zwei else M_, zu=True, fill=GELB_, w=0.01).kreis(M_, r)
    if zwei:
        f.w(P_, T, U, namen[0], neu=not namen[0][0].isdigit(), mass=2 * grad).w(M_, U, T, namen[1], neu=not namen[1][0].isdigit(), mass=180 - 2 * grad)
        f.w(U, P_, M_).s(P_, strahl_ab(U, richtung(P_, U), 1.1)).s(M_, U).p(*U, "B", 2, 28)
    else:
        f.w(P_, T, M_, namen[0], neu=not namen[0][0].isdigit(), mass=grad).w(M_, P_, T, namen[1], neu=not namen[1][0].isdigit(), mass=90 - grad).s(M_, P_)
    f.w(T, M_, P_).s(M_, T)
    a = richtung(P_, T)
    f.s(P_, strahl_ab(T, a, 1.1)).p(*M_, "M", -17, 8).p(*P_, "P", 16, 8).p(*T, "A", 2, -14)
    return f.bild(name, alt)


t1 = tangente("g9-5m", 35, False, ["α", "55°"], "Kreis um M. Die Gerade PA berührt den Kreis in A, dort ist ein rechter Winkel zum Radius. Bei M liegt der Winkel 55°, bei P der gesuchte Winkel α.")
t2 = tangente("g9-5n", 25, True, ["50°", "φ"], "Kreis um M. Von P aus berühren zwei Geraden den Kreis in A und in B. Der Winkel bei P hat 50°, der Winkel φ liegt bei M zwischen den Radien MA und MB.")

# Thaleskreis mit Radius MC
f = Winkelbild(-0.35, 7.35, -0.35, 3.9, u=48, rand=14)
A_, B_, M_ = (0, 0), (7, 0), (3.5, 0)
C = strahl_ab(M_, 60, 3.5)
f.s(A_, B_, C, zu=True, fill=HELL, w=0.01).w(A_, B_, C, "30°").w(B_, C, A_, "β", neu=True, mass=60).w(M_, B_, C, "μ", neu=True, mass=60).bogen(M_, 3.5, 0, 180, c=BLAU, w=4)
f.s(A_, B_, C, zu=True).s(M_, C).p(*A_, "A", -2, 27).p(*B_, "B", 2, 27).p(*M_, "M", 0, 27).p(*C, "C", 8, -12)
t3 = f.bild("g9-5o", "Halbkreis über der Strecke AB mit dem Mittelpunkt M. C liegt auf dem Halbkreis. Im Dreieck ABC hat der Winkel bei A 30°. Gesucht sind β bei B und der Winkel μ bei M zwischen MB und MC.")

# Winkelhalbierende im Dreieck
A_, B_, C = dreieck(56, 72, 5.6)
W = schnitt(A_, 28, B_, 180 - 72)
f = Winkelbild(-0.45, 6.05, -0.6, C[1] + 0.6, u=46, rand=8)
f.s(A_, B_, C, zu=True, fill=HELL, w=0.01).w(A_, B_, W, "28°", r=1.9).w(A_, W, C, "28°", r=1.9).w(B_, C, A_, "72°").w(W, A_, B_, "ψ", neu=True, mass=80, r=0.9)
f.s(A_, B_, C, zu=True).s(A_, W, c=ROT)
wh = f.p(*A_, "A", -12, 24).p(*B_, "B", 12, 24).p(*C, "C", 0, -12).p(*W, "D", 17, -3).bild("g9-5p", "Dreieck ABC mit der Winkelhalbierenden bei A. Sie teilt den Winkel in zweimal 28° und trifft BC in D. Der Winkel bei B hat 72°. Gesucht ist ψ bei D im Dreieck ABD.")

kachel(
    "gwt-9/5-winkel",
    titel="Winkel",
    bild="bilder/mathe/jst-winkel.svg",
    info="Parallelen, Dreiecke, Tangente",
    material=OHNE,
    start="In fast jedem Test gibt es eine Figur, in der du zwei Winkel berechnest. Trag jeden Winkel ein, den du schon kennst.",
    videos=[
        ["Winkel: Wiederholung", "C4FoZM2zRyQ", "4:15"],
        ["Winkel an Parallelen", "rXfkDDOHoFQ", "5:37"],
        ["Innenwinkelsumme", "3YwxV4rPDyg", "3:30"],
        ["Außenwinkel", "RIm6exw6ARA", "1:49"],
        ["Winkel im Viereck", "IvFUfmGiVok", "1:27"],
        ["Kreis und Tangente", "7c09_zl1Yd0", "3:26"],
    ],
    wissen=dict(
        bild="j8-4z.svg",
        alt="Drei Zeichnungen mit parallelen Geraden. F: Stufenwinkel sind gleich groß. Z: Wechselwinkel sind gleich groß. U: Beide Winkel ergeben zusammen 180°.",
        text=[
            "<b>Nebenwinkel</b> ergeben zusammen 180°. <b>Scheitelwinkel</b> sind gleich groß.",
            "<b>An Parallelen:</b> Such ein F, ein Z oder ein U. Bei F und Z sind die Winkel gleich groß, beim U ergeben sie zusammen 180°.",
            "<b>Winkelsumme:</b> im Dreieck 180°, im Viereck 360°",
            "<b>Außenwinkel:</b> so groß wie die beiden Innenwinkel, die nicht daneben liegen, zusammen",
            "<b>Gleichschenkliges Dreieck:</b> Die Basiswinkel sind gleich groß.",
            "<b>Tangente:</b> Sie steht senkrecht auf dem Radius zum Berührpunkt. <b>Thales:</b> Der Winkel im Halbkreis hat 90°.",
        ],
    ),
    reihen=[
        A("Dreieck und Viereck", 6, "Dreieck: 180°, Viereck: 360°. Rechne die fehlenden Winkel aus.", [
            [d1 + "Wie groß ist γ?", "§55|°", "180° − 40° − 85° = 55°", ["Zähle die beiden bekannten Winkel zusammen."], 180 - 40 - 85],
            [d2 + "Das Dreieck ist gleichschenklig. Wie groß ist γ?", "§52|°", "Beide Basiswinkel haben 64°: 180° − 2 · 64° = 52°", ["Der zweite Winkel unten ist auch 64° groß."], 180 - 2 * 64],
            [v1 + "Wie groß ist δ?", "§80|°", "360° − 80° − 90° − 110° = 80°", ["Das Zeichen mit dem Punkt bedeutet 90°."], 360 - 80 - 90 - 110],
            ["Ein Dreieck ist rechtwinklig, und ein Winkel hat 37°. Wie groß ist der dritte?", "§53|°", "180° − 90° − 37° = 53°", ["Die beiden spitzen Winkel sind zusammen 90° groß."], 90 - 37],
            ["In einem Viereck sind drei Winkel je 95° groß. Wie groß ist der vierte?", "§75|°", "360° − 3 · 95° = 360° − 285° = 75°", ["Rechne 3 · 95."], 360 - 3 * 95],
        ]),
        A("Winkel an Parallelen", 6, "Die Geraden g und h sind parallel. Such die Form eines F, eines Z oder eines U.", [
            [p1 + "Wie groß ist α?", "§58|°", "Wechselwinkel an Parallelen sind gleich groß: 58°", ["Fahre die Form eines Z nach."], 58],
            [p2 + "Wie groß ist β?", "§75|°", "U-Form: 180° − 105° = 75°", ["Beide Winkel liegen links und zwischen den Parallelen."], 180 - 105],
            [p3 + "Wie groß ist φ?", "§116|°", "Der Stufenwinkel zu 64° liegt an g rechts oben. φ ist sein Nebenwinkel: 180° − 64° = 116°", ["Übertrage die 64° zuerst als Stufenwinkel an die Gerade g."], 180 - 64],
            [p1 + "Wie nennt man α und den Winkel mit 58°?", ["*Wechselwinkel", "Stufenwinkel", "Scheitelwinkel", "Nebenwinkel"], "Sie liegen auf verschiedenen Seiten der dritten Geraden, beide zwischen g und h.", ["F, Z oder U?"], True],
        ]),
        A("Außenwinkel", 6, "Ein Außenwinkel entsteht, wenn du eine Seite verlängerst.", [
            [a1 + "Wie groß ist δ?", "§115|°", "50° + 65° = 115°", ["Der Außenwinkel ist so groß wie die beiden anderen Innenwinkel zusammen."], 50 + 65],
            [a2 + "Wie groß ist α?", "§70|°", "α + 62° = 132°, also α = 70°", ["132° − 62°"], 132 - 62],
            ["Ein gleichschenkliges Dreieck hat an der Spitze 44°. Wie groß ist der Außenwinkel an einer Ecke der Basis?", "§112|°", "Basiswinkel: (180° − 44°) : 2 = 68°. Außenwinkel: 180° − 68° = 112°", ["Rechne zuerst einen Basiswinkel aus."], 180 - (180 - 44) / 2],
            ["Ein Dreieck hat die Außenwinkel 120° und 130°. Wie groß ist der dritte Innenwinkel?", "§70|°", "Innen sind es 60° und 50°, also 180° − 60° − 50° = 70°", ["Rechne zu jedem Außenwinkel den Innenwinkel daneben aus."], 180 - 60 - 50],
        ]),
        A("Gleichschenklige Dreiecke", 7, "Zwei gleich lange Seiten, zwei gleich große Basiswinkel.", [
            ["Die Spitze hat 100°. Wie groß ist ein Basiswinkel?", "§40|°", "(180° − 100°) : 2 = 40°", ["Für beide Basiswinkel zusammen bleiben 80°."], (180 - 100) / 2],
            ["Der Winkel an der Spitze ist dreimal so groß wie ein Basiswinkel. Wie groß ist ein Basiswinkel?", "§36|°", "x + x + 3x = 5x = 180°, also x = 36°", ["Nenn den Basiswinkel x."], 180 / 5],
            ["Gibt es ein gleichschenkliges Dreieck mit den Winkeln 50° und 70°?", ["ja", "*nein"], "Der dritte Winkel hätte 60°. Dann wären keine zwei Winkel gleich groß.", ["Rechne den dritten Winkel aus."], 180 - 50 - 70 not in (50, 70)],
            ["Gibt es ein gleichschenkliges Dreieck mit den Winkeln 30° und 120°?", ["*ja", "nein"], "Der dritte Winkel hat 30°. Zwei Winkel sind also gleich groß.", ["Rechne den dritten Winkel aus."], 180 - 30 - 120 == 30],
            ["Ein gleichschenkliges Dreieck ist auch noch rechtwinklig. Wie groß sind die beiden spitzen Winkel?", "§45|°", "90° : 2 = 45°", ["Der rechte Winkel muss an der Spitze liegen."], 90 / 2],
        ]),
        A("Dreieck zwischen Parallelen", 8, "Die Geraden g und h sind parallel.", [
            [z1 + "Wie groß ist α?", "§55|°", "An g: 180° − 85° − 40° = 55°. α ist dazu Wechselwinkel, also auch 55°", ["Welcher Winkel fehlt an der Geraden g links?", "Such dann das Z."], 180 - 85 - 40],
            [z1 + "Wie groß ist der dritte Winkel im Dreieck, rechts unten?", "§40|°", "Er ist Wechselwinkel zu 40° an g. Probe: 55° + 40° + 85° = 180°", ["Auch rechts gibt es ein Z."], 40],
            [z2 + "Wie groß ist γ?", "§60|°", "Rechts an g liegt der Wechselwinkel zu 50°. Also 180° − 70° − 50° = 60°", ["Übertrage die 50° als Wechselwinkel nach oben."], 180 - 70 - 50],
            [z2 + "Wie groß ist der Winkel im Dreieck links unten an h?", "§70|°", "Er ist Wechselwinkel zu den 70° an g.", ["Such das Z auf der linken Seite."], 70],
        ]),
        A("Im Parallelogramm", 8, "[AD] und [AE] sind gleich lang.", [
            [pg + "Wie groß ist β?", "§108|°", "U-Form an den parallelen Seiten AD und BC: 180° − 72° = 108°", ["72° und β liegen an derselben Seite."], 180 - 72],
            [pg + "Was für ein Dreieck ist AED?", ["*gleichschenklig", "gleichseitig", "rechtwinklig"], "[AD] und [AE] sind gleich lang. Gleichseitig ist es nicht, denn bei A sind es 72°.", ["Was bedeuten die kleinen Striche?"], True],
            [pg + "Wie groß ist ε?", "§54|°", "Gleichschenklig mit 72° an der Spitze: (180° − 72°) : 2 = 54°", ["Die Spitze dieses Dreiecks ist A."], (180 - 72) / 2],
            [pg + "Wie groß ist δ?", "§54|°", "AB und DC sind parallel. δ und ε sind Wechselwinkel: 54°", ["Such das Z: D, C, E und A"], 54],
            ["In einer Raute ist ein Winkel 110° groß. Wie groß sind die beiden Winkel, in die eine Diagonale den Winkel daneben teilt?", "§35|°", "Daneben liegen 180° − 110° = 70°. Die Diagonale halbiert: 70° : 2 = 35°", ["Die Diagonalen halbieren in der Raute die Winkel."], (180 - 110) / 2],
        ]),
        A("Kreis, Tangente und Thales", 8, "Zwischen Tangente und Radius liegt immer ein rechter Winkel.", [
            [t1 + "Wie groß ist α?", "§35|°", "180° − 90° − 55° = 35°", ["Im Dreieck MAP liegt bei A ein rechter Winkel."], 180 - 90 - 55],
            [t2 + "Wie groß ist φ?", "§130|°", "Im Viereck: 360° − 90° − 90° − 50° = 130°", ["M, A, P und B bilden ein Viereck mit zwei rechten Winkeln."], 360 - 180 - 50],
            [t3 + "Wie groß ist β?", "§60|°", "Bei C liegen 90°, also β = 90° − 30° = 60°", ["C liegt auf dem Thaleskreis."], 90 - 30],
            [t3 + "Wie groß ist μ?", "§60|°", "[MB] und [MC] sind Radien. Das Dreieck MBC hat also gleiche Basiswinkel: 180° − 60° − 60° = 60°", ["Welche zwei Seiten im Dreieck MBC sind gleich lang?"], 180 - 2 * 60],
        ]),
        A("Begründen", 8, "", schritte=[
            S("ordnen", "Gleich groß oder zusammen 180°?", "Die Geraden g und h sind dabei immer parallel.", ["F und Z: gleich groß. U und Nebenwinkel: zusammen 180°."], gruppen=["gleich groß", "zusammen 180°"], dinge=[["Wechselwinkel an g und h", 0], ["Nebenwinkel", 1], ["Scheitelwinkel", 0], ["Winkel im U zwischen g und h", 1], ["Stufenwinkel an g und h", 0], ["benachbarte Winkel im Parallelogramm", 1]]),
            T("Verlass dich nicht auf dein Auge. Begründe mit den Winkeln.", [
                [n1 + "Sind g und h parallel?", ["ja", "*nein"], "66° + 118° = 184°. An Parallelen wären es genau 180°.", ["Was gilt für zwei Winkel in einem U?"], 66 + 118 != 180],
                [n1 + "Wie groß müsste der Winkel an g sein, damit g und h parallel sind? Der Winkel an h bleibt 66°.", "§114|°", "180° − 66° = 114°", ["U-Form: zusammen 180°"], 180 - 66],
                ["Zwei Wechselwinkel heißen 2x und 84°. Für welches x sind die Geraden parallel?", "§42|°", "2x = 84°, also x = 42°", ["Wechselwinkel müssen gleich groß sein."], 84 / 2],
                ["Warum kann ein Dreieck nicht zwei rechte Winkel haben?", ["*Für den dritten Winkel bliebe nichts übrig.", "Rechte Winkel gibt es nur im Viereck.", "Dann wären alle Seiten gleich lang."], "90° + 90° = 180°. Der dritte Winkel hätte 0°.", ["Rechne die Winkelsumme aus."], 180 - 90 - 90 == 0],
            ]),
        ]),
        A("Schritt für Schritt", 9, "Trag in Gedanken jeden Winkel ein, den du kennst. Dann findest du den nächsten.", [
            [wh + "Die rote Linie halbiert den Winkel bei A. Wie groß ist ψ?", "§80|°", "Im Dreieck ABD: 180° − 28° − 72° = 80°", ["Schau nur das untere Dreieck ABD an."], 180 - 28 - 72],
            [wh + "Wie groß ist der Winkel bei C im ganzen Dreieck?", "§52|°", "Bei A sind es 2 · 28° = 56°. Also 180° − 56° − 72° = 52°", ["Wie groß ist der ganze Winkel bei A?"], 180 - 56 - 72],
            ["In einem Trapez sind [AB] und [CD] parallel. Bei A sind es 58°, bei B 71°. Wie groß ist der Winkel bei C?", "§109|°", "B und C liegen am selben Schenkel: 180° − 71° = 109°", ["Mach eine Skizze. Welcher Winkel bildet mit dem bei C ein U?"], 180 - 71],
            ["In einem Dreieck ist α = 40°, und β ist um 20° größer als γ. Wie groß ist β?", "§80|°", "β + γ = 140° und β = γ + 20°. Also γ = 60° und β = 80°", ["Zieh die 20° zuerst ab: 140° − 20° = 120° für zweimal γ"], (140 + 20) / 2],
            ["Die vier Winkel eines Vierecks heißen x, x, 2x und 2x. Wie groß ist x?", "§60|°", "6x = 360°, also x = 60°", ["Im Viereck sind es zusammen 360°."], 360 / 6],
        ]),
        A("Uhr und Vieleck", 9, "Zerlege schwierige Figuren in Dreiecke.", [
            ["Wie groß ist die Summe der Innenwinkel in einem Fünfeck?", "§540|°", "Von einer Ecke aus entstehen 3 Dreiecke: 3 · 180° = 540°", ["Zeichne alle Diagonalen von einer Ecke aus. Wie viele Dreiecke entstehen?"], 3 * 180],
            ["Wie groß ist ein Innenwinkel in einem regelmäßigen Sechseck?", "§120|°", "4 Dreiecke: 4 · 180° = 720° und 720° : 6 = 120°", ["Rechne zuerst die Winkelsumme aus."], 4 * 180 / 6],
            ["Es ist genau 4 Uhr. Wie groß ist der kleinere Winkel zwischen den Zeigern?", "§120|°", "360° : 12 = 30° für eine Stunde, also 4 · 30° = 120°", ["Wie groß ist der Winkel zwischen zwei Zahlen auf der Uhr?"], 360 / 12 * 4],
            ["Es ist genau 3:30 Uhr. Wie groß ist der kleinere Winkel zwischen den Zeigern?", "§75|°", "Der große Zeiger steht auf 6, der kleine genau zwischen 3 und 4. Das sind 2,5 · 30° = 75°", ["Der kleine Zeiger steht nicht mehr auf der 3."], 30 * 6 - 30 * 3.5],
            ["Drei Winkel liegen nebeneinander an einer geraden Linie: α, 50° und noch einmal α. Wie groß ist α?", "§65|°", "2 · α = 180° − 50° = 130°, also α = 65°", ["An einer geraden Linie sind es zusammen 180°."], (180 - 50) / 2],
        ]),
    ],
)

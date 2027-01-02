# Grundwissentest Mathematik 7, Kachel 6: Winkel und Spiegeln
from grund import *

# ---------- Bilder ----------
m1 = messen("g7-6a", 65, "Geodreieck am Winkel α. Der zweite Schenkel geht durch die schwarze Skala in der Mitte zwischen 60 und 70, auf der roten Skala durch 115.")
m2 = messen("g7-6b", 125, "Geodreieck am Winkel α. Der zweite Schenkel geht durch die schwarze Skala in der Mitte zwischen 120 und 130, auf der roten Skala durch 55.")
m3 = messen("g7-6c", 45, "Geodreieck am Winkel α. Der zweite Schenkel geht durch die schwarze Skala in der Mitte zwischen 40 und 50, auf der roten Skala durch 135.")
k1 = kreuz("g7-6d", 52, ["52°", "β", "γ", None], "Zwei Geraden schneiden sich. Ein Winkel hat 52°, β liegt daneben, γ liegt gegenüber.")
d1 = drei_geraden("g7-6e", (0, 42, 132), {0: "42°", 1: "", 2: "α"}, "Drei Geraden gehen durch einen Punkt. Über der waagrechten Geraden liegen nebeneinander 42°, ein rechter Winkel und α.")
d2 = drei_geraden("g7-6f", (0, 58, 124), {0: "58°", 4: "66°", 2: "β"}, "Drei Geraden gehen durch einen Punkt. Rechts oben liegen 58°. Links unten, gegenüber vom oberen mittleren Feld, liegen 66°. Links oben liegt β.")
d3 = drei_geraden("g7-6g", (20, 70, 145), {0: "50°", 2: "55°", 4: "γ"}, "Drei Geraden gehen durch einen Punkt. Rechts oben liegt ein Winkel mit 50°, links oben einer mit 55°. γ liegt unten, gegenüber vom oberen mittleren Feld.")


def drei_winkel():
    "Drei Winkel A, B und C zum Zuordnen"
    o = ""
    for i, (g, n) in enumerate(((25, "A"), (112, "B"), (228, "C"))):
        x, y = (40, 232, 378)[i], 130
        q = lambda w, r: (x + r * cos(w), y - r * sin(w))  # noqa: E731,B023
        (a1, b1), (a2, b2), (a3, b3) = q(0, 84), q(g, 84), q(g, 30)
        o += P(f"M{x} {y}L{x + 30} {y}A30 30 0 {int(g > 180)} 0 {a3:.1f} {b3:.1f}Z", "#8ed6f8cc", 3, BLAU)
        o += P(f"M{a1:.1f} {b1:.1f}L{x} {y}L{a2:.1f} {b2:.1f}", "none", 4) + kreis(x, y, 5)
        o += P(f"M{(10, 168, 318)[i]} 12h32v32h-32z", INK, 0) + text((26, 184, 334)[i], 36, n, 22, "#fff", halo="")
    return speicher("g7-6h", 480, 212, o, "Drei Winkel. A ist spitz, B ist stumpf, C ist überstumpf.")


dw = drei_winkel()

q_ = lambda E: P("M" + "L".join(f"{x} {y}" for x, y in E) + "Z", HELL, 4)  # noqa: E731
sy = tafeln("g7-6i", [
    q_([(70, 60), (200, 60), (200, 140), (70, 140)]),
    q_([(85, 155), (185, 155), (135, 40)]),
    q_([(95, 60), (215, 60), (175, 140), (55, 140)]),
    q_([(135, 42), (193, 100), (135, 158), (77, 100)]),
], "Vier Figuren. A: Rechteck. B: gleichschenkliges Dreieck. C: Parallelogramm mit schrägen Seiten. D: Quadrat, das auf einer Ecke steht.")


def skizze(g1, g2, n1, n2, S="S", gross=False):
    "Winkel mit dem Scheitel unten, Schenkel in den Richtungen g1 und g2, Bogen gegen den Uhrzeigersinn"
    x, y = 125, 142
    w = lambda g, r: (x + r * cos(g), y - r * sin(g))  # noqa: E731
    o = ""
    for g, n in ((g1, n1), (g2, n2)):
        (a, b), (c, d) = w(g, 104), w(g, 82)
        o += P(f"M{x} {y}L{a:.1f} {b:.1f}", "none", 4) + P(f"M{c - 6:.1f} {d - 6:.1f}l12 12M{c - 6:.1f} {d + 6:.1f}l12 -12", "none", 3)
        o += text(c + (0 if g == 0 else 24 if g < 90 else -24), d + (30 if g == 0 else 14), n, 22)
    (a, b), (c, d) = w(g1, 34), w(g2, 34)
    weit = (g2 - g1) % 360
    o += P(f"M{a:.1f} {b:.1f}A34 34 0 {int(weit > 180)} 0 {c:.1f} {d:.1f}", "none", 3.4, BLAU)
    return o + kreis(x, y, 5) + text(x - 2, y + 28, S, 22)


sk = tafeln("g7-6j", [skizze(0, 120, "P", "R"), skizze(0, 60, "P", "R"), skizze(0, 120, "S", "R", "P"), skizze(0, 120, "R", "P")],
    "Vier Skizzen von Winkeln. A: Scheitel S, P rechts, R links oben, 120 Grad. B: Scheitel S, P rechts, R rechts oben, 60 Grad. C: Scheitel P, S rechts, R links oben, 120 Grad. D: Scheitel S, R rechts, P links oben, 120 Grad.")

k = Gitter(-4, 5, -3, 4, u=42)
k.p(3, 2, "A", 0, -12).p(1, -2, "B", 16, 8).p(-2, 3, "C", 0, -12)
ko = k.bild("g7-6k", "Koordinatensystem mit drei Punkten: A drei nach rechts und zwei nach oben, B eins nach rechts und zwei nach unten, C zwei nach links und drei nach oben")
k = Gitter(-3, 6, -1, 5, u=42, ohne=(2,))
k.s((2, -1), (2, 5), c=ROT, w=4)
k.p(5, 1, "P", 0, -12).p(4, 4, "Q", 16, 6).p(2, 3, "R", 16, 6)
k.v += text(k.X(2) + 13, k.Y(0) + 24, "2", 17.5) + text(k.X(2) - 15, k.Y(4.5) + 8, "a", 24, ROT)
ks = k.bild("g7-6l", "Koordinatensystem mit der senkrechten Achse a durch x = 2. P liegt bei 5 nach rechts und 1 nach oben, Q bei 4 nach rechts und 4 nach oben, R bei 2 nach rechts und 3 nach oben auf der Achse.")

ACHSE_, BILDP = lambda x: 1 + x / 2, (5, 1)  # noqa: E731
assert (BILDP[0] - 3) * 2 + (BILDP[1] - 5) * 1 == 0 and ACHSE_((3 + BILDP[0]) / 2) == (5 + BILDP[1]) / 2


def schraege(X, Y):
    o = linie(X, Y, (0, ACHSE_(0)), (11, ACHSE_(11)), ROT, 4.2) + text(X(9.5), Y(ACHSE_(9.5)) + 32, "a", 24, ROT)
    for x, y, n, c, dx in ((3, 5, "P", INK, -18), (3, 0, "A", BLAU, -18), (5, 1, "B", BLAU, 18), (4, 1, "C", BLAU, -18), (7, 2, "D", BLAU, 18)):
        o += kreis(X(x), Y(y), 6, c) + text(X(x) + dx, Y(y) + 8, n, 23, c)
    return o


sa = gitterbild("g7-6m", 11, 7, schraege, "Kästchenpapier mit der schrägen Achse a, die 2 Kästchen nach rechts und 1 nach oben geht. Der Punkt P liegt über der Achse. Darunter liegen vier Punkte A, B, C und D. Von P zu B geht es 2 nach rechts und 4 nach unten.")
k = Gitter(-1, 6, -1, 6, u=42)
k.s((-1, -1), (6, 6), c=ROT, w=4)
k.p(4, 1, "A", 0, -12).p(5, 3, "B", 0, -12).p(2, 2, "C", -16, -6)
k.v += text(k.X(5.6), k.Y(5) + 8, "a", 24, ROT)
kd = k.bild("g7-6n", "Koordinatensystem mit der schrägen Achse a durch (0 | 0), (1 | 1) und (2 | 2). A liegt bei (4 | 1), B bei (5 | 3) und C bei (2 | 2) auf der Achse.")

kachel(
    "gwt-7/6-winkel",
    titel="Winkel und Spiegeln",
    bild="bilder/mathe/achs.svg",
    info="Messen, Geraden, Symmetrie",
    material=GEO,
    start="Miss zuerst, dann überlege: Kann das stimmen? Ein spitzer Winkel hat nie 120°.",
    videos=[
        ["Winkel messen und zeichnen", "EQ0Qmpy_bpk", "4:49"],
        ["Nebenwinkel und Scheitelwinkel", "C4FoZM2zRyQ", "4:15"],
        ["Achsenspiegelung", "IfsKF9Z-lJE", "4:23"],
        ["Was beim Spiegeln gleich bleibt", "6z8W-5PCkYM", "3:42"],
        ["Spiegelachse finden", "ONFANJnpmro", "2:34"],
        ["Lot und Senkrechte", "_NCuxr9nzKo", "3:45"],
    ],
    wissen=dict(
        text=[
            "<b>Nebenwinkel</b> sind zusammen 180° groß. <b>Scheitelwinkel</b> liegen sich gegenüber und sind gleich groß.",
            "<b>Auf einer Seite einer Geraden</b> sind alle Winkel zusammen 180°, einmal ganz herum 360°.",
            "<b>Überstumpfer Winkel:</b> Miss den kleinen Winkel daneben und zieh ihn von 360° ab.",
            "<b>Bezeichnung:</b> Bei ∢PSR steht der Scheitel S in der Mitte. Du drehst von [SP gegen den Uhrzeigersinn nach [SR.",
            "<b>Spiegeln:</b> Geh von jedem Punkt senkrecht zur Achse und auf der anderen Seite genauso weit weiter.",
            "<b>Auf der Achse:</b> Punkte auf der Achse bleiben, wo sie sind. Sie heißen Fixpunkte.",
        ],
    ),
    reihen=[
        A("Winkel erkennen", 6, "Hier brauchst du noch kein Geodreieck. Vergleiche mit 90° und 180°.", [
            [dw + "Welcher Winkel hat 112°?", ["A", "*B", "C"], "112° liegt zwischen 90° und 180°. Nur B ist stumpf.", ["Ist 112° spitz, stumpf oder überstumpf?"], 90 < 112 < 180],
            [dw + "Wie heißt die Art von Winkel C?", ["spitz", "stumpf", "gestreckt", "*überstumpf"], "C ist größer als 180°.", ["Ist C größer als eine gerade Linie?"], 228 > 180],
            [dw + "Der Winkel C hat 228°. Wie groß ist der Winkel auf der anderen Seite?", "§132|°", "360° − 228° = 132°", ["Beide zusammen ergeben 360°."], 360 - 228],
            ["Der Winkel zwischen zwei Schenkeln hat 90°. Wie liegen die Schenkel zueinander?", ["*senkrecht", "parallel", "auf einer Geraden"], "Ein Winkel mit 90° heißt rechter Winkel, die Schenkel stehen senkrecht aufeinander.", ["Denk an die Ecke von einem Blatt."], True],
        ]),
        A("Winkel messen", 7, "Die Skala, die am festen Schenkel mit 0 beginnt, ist die richtige.", [
            [m1 + "Wie groß ist α?", "§65|°", "α ist spitz: 65°", ["Ist α kleiner oder größer als 90°?", "Der Schenkel geht genau zwischen 60 und 70 hindurch."], 65],
            [m2 + "Wie groß ist α?", "§125|°", "α ist stumpf: 125°. Die 55 auf der roten Skala kann nicht stimmen.", ["Ist α kleiner oder größer als 90°?", "Jeder lange Strich ist ein Zehner. Der Schenkel geht genau zwischen 120 und 130 hindurch."], 125],
            [m3 + "Wie groß ist der überstumpfe Winkel, der zu α gehört?", "§315|°", "α = 45°, also 360° − 45° = 315°", ["Lies zuerst α ab.", "Der überstumpfe Winkel ist der Rest bis 360°."], 360 - 45],
            [m2 + "Wie groß ist der überstumpfe Winkel hier?", "§235|°", "360° − 125° = 235°", ["α hat 125°."], 360 - 125],
        ]),
        A("Zwei Geraden", 6, "Nebenwinkel sind zusammen 180° groß, Scheitelwinkel sind gleich.", [
            [k1 + "Wie groß ist β?", "§128|°", "180° − 52° = 128°", ["β und 52° bilden zusammen eine gerade Linie."], 180 - 52],
            [k1 + "Wie groß ist γ?", "§52|°", "γ liegt den 52° gegenüber: 52°", ["γ ist der Scheitelwinkel zu 52°."], 52],
            ["Ein Winkel ist viermal so groß wie sein Nebenwinkel. Wie groß ist der kleinere?", "§36|°", "Zusammen sind es fünf gleiche Teile: 180° : 5 = 36°", ["Der große Winkel besteht aus vier Teilen, der kleine aus einem."], 180 / 5],
            ["Ein Winkel ist um 40° größer als sein Nebenwinkel. Wie groß ist der kleinere?", "§70|°", "180° − 40° = 140°, die Hälfte davon sind 70°", ["Zieh die 40° ab. Dann sind beide gleich groß."], (180 - 40) / 2],
            ["Zwei Scheitelwinkel sind zusammen 150° groß. Wie groß ist jeder?", "§75|°", "Beide sind gleich groß: 150° : 2 = 75°", ["Was weißt du über Scheitelwinkel?"], 150 / 2],
        ]),
        A("Drei Geraden", 7, "Such dir eine Gerade und zähle alle Winkel auf einer Seite zusammen.", [
            [d1 + "Wie groß ist α?", "§48|°", "180° − 42° − 90° = 48°", ["Der Winkel mit dem Punkt ist ein rechter Winkel."], 180 - 42 - 90],
            [d2 + "Wie groß ist β?", "§56|°", "Oben in der Mitte liegt der Scheitelwinkel zu 66°. 180° − 58° − 66° = 56°", ["Welcher Winkel liegt den 66° gegenüber?"], 180 - 58 - 66],
            [d3 + "Wie groß ist γ?", "§75|°", "Oben in der Mitte bleiben 180° − 50° − 55° = 75°. γ liegt gegenüber und ist gleich groß.", ["Wie groß ist das Feld zwischen 50° und 55°?", "γ ist der Scheitelwinkel dazu."], 180 - 50 - 55],
            [d3 + "Alle sechs Winkel zusammen sind wie groß?", "§360|°", "Einmal ganz herum sind 360°.", ["Denk an einen ganzen Kreis."], 2 * (50 + 75 + 55)],
        ]),
        A("Symmetrieachsen", 7, "Stell dir vor, du faltest die Figur. Wann liegen beide Hälften genau aufeinander?", [
            [sy + "Welche Figur ist nicht achsensymmetrisch?", ["A", "B", "*C", "D"], "Beim Parallelogramm passen die Hälften beim Falten nie aufeinander.", ["Probier es mit einem Blatt Papier aus."], True],
            [sy + "Welche Figur hat genau eine Symmetrieachse?", ["A", "*B", "C", "D"], "Beim gleichschenkligen Dreieck geht die Achse durch die Spitze und die Mitte der Basis.", ["Wie kannst du das Dreieck falten?"], True],
            [sy + "Wie viele Symmetrieachsen hat Figur A?", "§2", "Eine senkrechte und eine waagrechte durch die Mitte: 2. Die Diagonalen sind keine.", ["Falte ein Blatt Papier an einer Diagonalen. Passt es?"], 2],
            [sy + "Wie viele Symmetrieachsen hat das Quadrat D?", "§4", "Zwei Diagonalen und zwei durch die Mitten der Seiten: 4", ["Auch an den Diagonalen kannst du es falten."], 4],
            ["Wie viele Symmetrieachsen hat ein gleichseitiges Dreieck?", "§3", "Durch jede Ecke geht eine: 3", ["Alle drei Seiten sind gleich lang."], 3],
            ["Wie viele Symmetrieachsen hat ein Kreis?", ["eine", "vier", "*unendlich viele"], "Jede Gerade durch den Mittelpunkt ist eine Symmetrieachse.", ["Kannst du einen Kreis auch schräg falten?"], True],
        ]),
        A("Punkte spiegeln", 7, "Schreib die Koordinaten zum Beispiel so: (3 | −1)", [
            [ko + "A wird an der y-Achse gespiegelt. Wo liegt A′?", "§(-3|2)", "3 nach rechts wird zu 3 nach links, die Höhe bleibt: A′(−3 | 2)", ["Die y-Achse geht senkrecht nach oben. Was ändert sich: rechts und links oder oben und unten?"], (-3, 2)],
            [ko + "B wird an der x-Achse gespiegelt. Wo liegt B′?", "§(1|2)", "2 nach unten wird zu 2 nach oben: B′(1 | 2)", ["Die x-Achse liegt waagrecht. Was ändert sich?"], (1, 2)],
            [ko + "C wird zuerst an der y-Achse und dann an der x-Achse gespiegelt. Wo landet der Punkt?", "§(2|-3)", "Zuerst (2 | 3), dann (2 | −3)", ["Mach es Schritt für Schritt."], (2, -3)],
            [ks + "P wird an der Achse a gespiegelt. Wo liegt P′?", "§(-1|1)", "P ist 3 Kästchen rechts von a, also liegt P′ 3 Kästchen links davon: (−1 | 1)", ["Wie weit ist P von a weg?"], (2 - 3, 1)],
            [ks + "Q wird an der Achse a gespiegelt. Wo liegt Q′?", "§(0|4)", "Q ist 2 Kästchen rechts von a. 2 Kästchen links davon liegt (0 | 4).", ["Wie weit ist Q von a weg?"], (2 - 2, 4)],
            [ks + "Welcher Punkt bleibt beim Spiegeln, wo er ist?", ["P", "Q", "*R"], "R liegt auf der Achse. Solche Punkte heißen Fixpunkte.", ["Welcher Punkt liegt auf der Achse?"], True],
        ]),
        A("Abstand und Achse", 7, "Mach dir zu jeder Frage eine kleine Skizze.", [
            ["Ein Punkt A hat von der Spiegelachse den Abstand 3,5 cm. Wie weit sind A und der Bildpunkt A′ voneinander entfernt?", "§7|cm", "2 · 3,5 = 7", ["A′ ist auf der anderen Seite genauso weit weg."], 2 * 3.5],
            ["A hat von der Geraden g den Abstand 5 cm. B liegt auf derselben Seite und ist halb so weit von g weg. Welchen Abstand hat B?", "§2,5|cm", "5 : 2 = 2,5", ["Der Abstand wird immer senkrecht zur Geraden gemessen."], 5 / 2],
            ["Du kennst A und den Bildpunkt A′. Wie findest du die Spiegelachse?", ["*Senkrechte durch die Mitte von [AA′] zeichnen", "Gerade durch A und A′ zeichnen", "Parallele zu [AA′] durch A zeichnen"], "Die Achse ist die Mittelsenkrechte von [AA′].", ["Die Achse ist von A und A′ gleich weit entfernt."], True],
            ["Ein Dreieck wird gespiegelt. Was ändert sich?", ["*der Drehsinn: Die Ecken laufen andersherum", "die Länge der Seiten", "die Größe der Winkel", "der Flächeninhalt"], "Seiten, Winkel und Fläche bleiben gleich. Nur der Umlaufsinn dreht sich um.", ["Lies die Ecken A, B, C beim Spiegelbild im Kreis herum."], True],
            ["Ein Kreis wird gespiegelt und liegt danach genau wieder auf sich selbst. Was weißt du über die Achse?", ["*Sie geht durch den Mittelpunkt.", "Sie berührt den Kreis nur.", "Sie liegt neben dem Kreis."], "Der Mittelpunkt muss bleiben, wo er ist. Also liegt er auf der Achse.", ["Wo muss der Mittelpunkt nach dem Spiegeln sein?"], True],
        ]),
        A("Winkel zeichnen", 8, "Lies genau, welcher Punkt der Scheitel ist.", [
            [sk + "Welche Skizze zeigt ∢PSR = 120°?", ["*A", "B", "C", "D"], "S ist der Scheitel, und von P aus gegen den Uhrzeigersinn kommst du nach 120° zu R.", ["Der Buchstabe in der Mitte ist der Scheitel.", "Von P nach R musst du gegen den Uhrzeigersinn drehen."], True],
            [sk + "In welcher Skizze ist der falsche Punkt der Scheitel?", ["A", "B", "*C", "D"], "Dort ist P der Scheitel. Bei ∢PSR muss es S sein.", ["Welcher Punkt steht dort, wo sich die Schenkel treffen?"], True],
            [sk + "Wie groß ist ∢PSR in der Skizze D? Dreh von P aus gegen den Uhrzeigersinn.", "§240|°", "Der Bogen in D geht von R nach P und hat 120°. Von P nach R ist es der Rest: 360° − 120° = 240°", ["Der eingezeichnete Bogen geht von R nach P."], 360 - 120],
            ["Du sollst einen Winkel mit 205° zeichnen. Wie groß ist der Winkel, den du dafür auf der anderen Seite anträgst?", "§155|°", "360° − 205° = 155°", ["Dein Geodreieck geht nur bis 180°."], 360 - 205],
            ["Eine Leiter lehnt an einer senkrechten Mauer. Zwischen Leiter und Mauer sind es 20°. Welchen Winkel hat die Leiter mit dem waagrechten Boden?", "§70|°", "Im Bild unten: Eine Senkrechte zum Boden durch den Fuß der Leiter ist parallel zur Mauer. Von 90° fehlen 20°, es bleiben 70°.", ["Die Mauer steht senkrecht auf dem Boden.", "Denk dir die Mauer an den Fuß der Leiter verschoben."], 90 - 20],
        ]),
        A("Schräge Achse", 9, "Auch hier gehst du senkrecht zur Achse. Auf Kästchenpapier kannst du die Kästchen zählen.", [
            [sa + "P wird an der Achse a gespiegelt. Welcher Punkt ist der Bildpunkt?", ["A", "*B", "C", "D"], "Die Achse geht 2 nach rechts und 1 nach oben. Senkrecht dazu geht es 1 nach rechts und 2 nach unten. Nach einmal bist du auf der Achse, nach zweimal bei B.", ["Gerade nach unten ist falsch, weil die Achse schräg liegt.", "Der Weg muss senkrecht zur Achse sein und auf beiden Seiten gleich lang."], True],
            [sa + "Welcher Punkt liegt gerade unter P, ist aber nicht der Bildpunkt?", ["*A", "B", "C", "D"], "A liegt genau unter P. Der Weg dorthin steht aber nicht senkrecht auf der Achse.", ["Welcher Punkt hat denselben x-Wert wie P?"], True],
            [kd + "A wird an der schrägen Achse gespiegelt. Wo liegt A′?", "§(1|4)", "Bei dieser Achse vertauschen sich x und y: A′(1 | 4)", ["Dreh dein Heft so, dass die Achse senkrecht steht.", "Aus 4 nach rechts und 1 nach oben wird 1 nach rechts und 4 nach oben."], (1, 4)],
            [kd + "B wird an der schrägen Achse gespiegelt. Wo liegt B′?", "§(3|5)", "x und y vertauschen sich: B′(3 | 5)", ["Was passiert bei dieser Achse mit x und y?"], (3, 5)],
            [kd + "Wo liegt der Bildpunkt von C?", "§(2|2)", "C liegt auf der Achse und bleibt, wo er ist: (2 | 2)", ["Liegt C auf der Achse?"], (2, 2)],
        ]),
        A("Winkel-Rätsel", 9, "Zeichne jede Aufgabe auf und trag ein, was du weißt.", [
            ["Ein Papierstreifen wird gefaltet. An der Kante liegen dann dreimal nebeneinander: α, noch einmal α und ein Winkel mit 64°. Zusammen sind es 180°. Wie groß ist α?", "§58|°", "180° − 64° = 116° und 116° : 2 = 58°", ["Zieh zuerst die 64° ab."], (180 - 64) / 2],
            ["Die Winkelhalbierende teilt einen Winkel mit 76° in zwei gleiche Teile. Wie groß ist ein Teil?", "§38|°", "76° : 2 = 38°", ["Winkelhalbierende heißt: Der Winkel wird halbiert."], 76 / 2],
            ["Drei Geraden gehen durch einen Punkt. Zwei Winkel, die nebeneinander liegen, haben 35° und 85°. Wie groß ist der dritte daneben?", "§60|°", "180° − 35° − 85° = 60°", ["Drei nebeneinander liegende Winkel bilden eine gerade Linie."], 180 - 35 - 85],
            ["Um einen Punkt liegen fünf Winkel. Vier davon haben 70°, 90°, 65° und 50°. Wie groß ist der fünfte?", "§85|°", "70° + 90° + 65° + 50° = 275° und 360° − 275° = 85°", ["Einmal ganz herum sind es 360°."], 360 - 70 - 90 - 65 - 50],
            ["Um wie viel Grad dreht sich der große Zeiger einer Uhr in 25 Minuten?", "§150|°", "In 5 Minuten sind es 30°. 5 · 30° = 150°", ["In 60 Minuten sind es 360°. Wie viele sind es in 5 Minuten?"], 360 * 25 / 60],
        ]),
    ],
)

# Jahrgangsstufentest Mathematik 6, Kachel 6: Körper
from grund import *

# ---------- Bilder ----------
koerper = sechs_koerper("j6-6a", "Sechs Körper. A: Würfel, B: Zylinder, C: Pyramide mit viereckiger Grundfläche, D: Kugel, E: Quader, F: Kegel")
KREUZ = [(1, 0), (0, 1), (1, 1), (2, 1), (3, 1), (1, 2)]
TREPPE = [(0, 0), (1, 0), (1, 1), (2, 1), (2, 2), (3, 2)]
BLOCK = [(0, 0), (1, 0), (2, 0), (0, 1), (1, 1), (2, 1)]
LANG = [(0, 1), (1, 1), (2, 1), (3, 1), (4, 1), (2, 0)]
WINKEL = [(0, 0), (0, 1), (1, 1), (2, 1), (3, 1), (3, 2)]
T_ = [(0, 0), (1, 0), (2, 0), (1, 1), (1, 2), (1, 3)]
FALSCH = [(0, 0), (1, 0), (2, 0), (3, 0), (0, 1), (2, 1)]
LEITER = [(0, 0), (1, 0), (2, 0), (2, 1), (3, 1), (4, 1)]
assert [bool(falte(n)) for n in (BLOCK, KREUZ, LANG, FALSCH)] == [False, True, False, False]
assert [bool(falte(n)) for n in (TREPPE, T_, BLOCK, LEITER)] == [True, True, False, True]
n1 = netztafeln("j6-6b", [BLOCK, KREUZ, LANG, FALSCH], "Vier Figuren aus sechs Quadraten. A: zwei Reihen mit je drei Quadraten. B: vier Quadrate in einer Reihe, über und unter dem zweiten je eines. C: fünf Quadrate in einer Reihe, über dem mittleren noch eines. D: vier Quadrate in einer Reihe, unter dem ersten und unter dem dritten je eines.")
n2 = netztafeln("j6-6c", [TREPPE, T_, BLOCK, LEITER], "Vier Figuren aus sechs Quadraten. A: eine Treppe aus drei Zweierpaaren. B: drei Quadrate oben, darunter drei in einer Spalte unter dem mittleren. C: zwei Reihen mit je drei Quadraten. D: zwei Dreierreihen, die untere beginnt erst unter dem letzten Quadrat der oberen.", u=32)
w1 = netz("j6-6d", KREUZ, "Würfelnetz: in der Mitte vier Quadrate nebeneinander mit 2, 3, 4 und 5, über der 3 liegt die 1, unter der 3 die 6", namen=[1, 2, 3, 4, 5, 6])
geg = lambda z, n, i: n[gegenueber(z, n.index(i))]  # noqa: E731
W2 = [3, None, 6, 2, None, 4]
w2 = netz("j6-6e", WINKEL, "Würfelnetz: eine Viererreihe mit leerem Feld, 6, 2 und leerem Feld, darüber am linken Ende die 3, darunter am rechten Ende die 4", namen=["3", "x", "6", "2", "y", "4"])
q1 = quadernetz("j6-6f", 5, 3, 2, "Netz eines Quaders, eine Fläche fehlt. Zu sehen sind zwei Rechtecke mit 5 cm mal 3 cm, zwei mit 2 cm mal 3 cm und eines mit 5 cm mal 2 cm.", u=27, ohne=(4,), masse=((4.5, -0.55, "5 cm"), (0.95, 1, "2 cm"), (1, 3.5, "3 cm")))
q2 = quadernetz("j6-6g", 20 / 8, 14 / 8, 1, "Rechteckiger Karton mit dem Netz einer Schachtel. Der Karton ist 56 cm lang. In der mittleren Reihe liegen nebeneinander: Höhe h, 20 cm, Höhe h und 20 cm.", u=56, masse=((3.5, -0.3, "56 cm"), (1 + 20 / 16, 1 + 14 / 16, "20 cm"), (0.5, 1 + 14 / 16, "h")), karton="#f0e2c4")
s = Winkelbild(-1.35, 8.2, -0.7, 4.1, u=42, rand=14)
quaderbild(s, 0, 0, 6, 2.5, 4)
s.t(3, 0, "6 cm", 20, dy=26).t(-0.2, 1.25, "3 cm", 20, anchor=1, dy=7).t(6.95, 0.55, "4 cm", 20, anchor=0, dy=12)
for n, x, y in (("a", 3, 2.5), ("b", 6.55, 3.45), ("c", 7.42, 2.7)):
    s.t(x, y, n, 24, BLAU, dy=-8 if n == "a" else 0, dx=-12 if n == "b" else 14 if n == "c" else 0)
sb = s.bild("j6-6h", "Schrägbild eines Quaders: 6 cm lang, 3 cm hoch, 4 cm tief. Die obere vordere Kante heißt a, die obere rechte Kante nach hinten b, die hintere rechte senkrechte Kante c.")
B1, B2 = [[3, 2, 1], [2, 1, 1]], [[3, 3, 2], [3, 2, 1], [1, 1, 1]]
b1 = bauten("j6-6i", B1, "Gebäude aus Würfeln in zwei Reihen. Hinten stehen Türme mit 3, 2 und 1 Würfeln, vorne mit 2, 1 und 1.", u=46)
b2 = bauten("j6-6j", B2, "Gebäude aus Würfeln in drei Reihen. Hinten Türme mit 3, 3 und 2 Würfeln, in der Mitte mit 3, 2 und 1, vorne überall 1.", u=44)
gross = bauten("j6-6k", [[3] * 3] * 3, "Großer Würfel aus 3 mal 3 mal 3 kleinen Würfeln, außen ganz grau", u=42, farbe=("#e8eaec", "#c9ced2", "#a3abb1"))


def farben(n):
    "Wie viele kleine Würfel haben 0, 1, 2, 3 bemalte Flächen?"
    z = [0] * 4
    for x in range(n):
        for y in range(n):
            for w in range(n):
                z[sum((k == 0) + (k == n - 1) for k in (x, y, w))] += 1
    return z


kachel(
    "jst-6/6-koerper",
    titel="Körper",
    bild="bilder/mathe/rau8.svg",
    info="Ecken, Kanten, Netze",
    material="Papier, Bleistift und vielleicht eine Schere",
    start="Kannst du dir ein Netz nicht gefaltet vorstellen? Zeichne es ab, schneide es aus und falte es. Nach drei, vier Netzen geht es im Kopf.",
    videos=[
        ["Quader und Würfel", "DguuIJTuKgU", "1:58", "ObachtMathe"],
        ["Flächen, Kanten, Ecken", "GzKwBJcuhG0", "11:06", "BasisMatheMaria"],
        ["Netz eines Quaders", "5oIGcsi-wIE", "2:55", "Lehrerschmidt"],
        ["Schrägbild eines Quaders", "G-NbCY8YfWQ", "3:41", "Lehrerschmidt"],
    ],
    wissen=dict(
        text=[
            "<b>Quader:</b> 8 Ecken, 12 Kanten, 6 Flächen. Gegenüberliegende Flächen sind gleich. Beim <b>Würfel</b> sind alle sechs Flächen gleiche Quadrate.",
            "<b>Pyramide</b> mit viereckiger Grundfläche: 5 Ecken, 8 Kanten, 5 Flächen",
            "<b>Zylinder:</b> zwei Kreise und eine gebogene Fläche. <b>Kegel:</b> ein Kreis und eine Spitze. <b>Kugel:</b> keine Ecke und keine Kante",
            "<b>Netz:</b> Liegen zwei Flächen in einer Reihe und genau eine dazwischen, dann liegen sie sich im Körper gegenüber.",
            "<b>Schrägbild:</b> Kanten nach hinten zeichnest du schräg (45°) und nur halb so lang. Verdeckte Kanten sind gestrichelt.",
        ],
    ),
    reihen=[
        A("Körper erkennen", 6, "Achte darauf, ob ein Körper Ecken, eine Spitze oder gebogene Flächen hat.", [
            [koerper + "Welcher Körper ist ein Quader, aber kein Würfel?", ["A", "B", "C", "D", "*E", "F"], "E hat sechs Rechtecke als Flächen, sie sind aber nicht alle gleich.", ["Ein Quader sieht aus wie eine Schachtel."], True],
            [koerper + "Welcher Körper hat zwei Kreise als Flächen?", ["A", "*B", "C", "D", "E", "F"], "Der Zylinder B hat oben und unten einen Kreis.", ["Denk an eine Dose."], True],
            [koerper + "Welcher Körper hat gar keine Kante?", ["A", "B", "C", "*D", "E", "F"], "Die Kugel D ist überall rund.", ["Denk an einen Ball."], True],
            [koerper + "Was haben C und F gemeinsam?", ["*Beide haben eine Spitze.", "Beide stehen auf einem Kreis.", "Beide haben sechs Flächen."], "C ist eine Pyramide, F ein Kegel. Die Pyramide steht auf einem Viereck, der Kegel auf einem Kreis.", ["Schau dir beide Körper oben an."], True],
        ]),
        A("Ecken, Kanten, Flächen", 7, "Zähle mit System: zuerst unten, dann oben, dann dazwischen.", [
            ["Wie viele Kanten hat ein Quader?", "§12", "4 unten, 4 oben und 4 senkrechte: 12", ["Unten sind es 4, oben auch."], 4 + 4 + 4],
            ["Wie viele Ecken hat ein Würfel?", "§8", "4 unten und 4 oben: 8", ["Der Würfel ist ein besonderer Quader."], 4 + 4],
            ["Wie viele Kanten hat eine Pyramide mit viereckiger Grundfläche?", "§8", "4 unten und 4 zur Spitze: 8", ["Wie viele Kanten laufen zur Spitze?"], 4 + 4],
            ["Welcher Körper hat 6 Ecken, 9 Kanten und 5 Flächen?", ["*Prisma mit dreieckiger Grundfläche", "Pyramide mit dreieckiger Grundfläche", "Quader", "Zylinder"], "Unten 3 Ecken und oben 3 Ecken, dazu 3 + 3 + 3 Kanten. Flächen: 2 Dreiecke und 3 Rechtecke.", ["6 Ecken sind 3 unten und 3 oben."], (3 + 3, 3 * 3, 2 + 3) == (6, 9, 5)],
            ["Wie viele Flächen hat ein Zylinder?", "§3", "Zwei Kreise und die gebogene Fläche dazwischen: 3", ["Denk an eine Dose: Boden, Deckel und …"], 2 + 1],
        ]),
        A("Würfelnetze", 7, "Ein Würfelnetz hat sechs Quadrate. Beim Falten darf sich nichts überdecken.", [
            [n1 + "Welche Figur ist ein Würfelnetz?", ["A", "*B", "C", "D"], "Bei B werden aus den vier Quadraten in der Reihe die Seiten, oben und unten schließen die anderen zwei.", ["Wo liegen zwei Quadrate nach dem Falten aufeinander?"], True],
            [n1 + "Warum ist C kein Würfelnetz?", ["*Fünf Quadrate in einer Reihe: Das fünfte liegt auf dem ersten.", "Es sind nur fünf Quadrate.", "Die Quadrate sind zu klein."], "Nach vier Quadraten ist man einmal um den Würfel herum.", ["Falte die lange Reihe in Gedanken."], True],
            [n2 + "Welche Figur ist kein Würfelnetz?", ["A", "B", "*C", "D"], "C ist ein Block aus zwei Dreierreihen. Er lässt sich nicht zum Würfel falten.", ["Drei Figuren lassen sich falten.", "Stoßen irgendwo vier Quadrate an einer Ecke zusammen, geht es nicht."], True],
            ["Wie viele Kanten musst du zukleben, wenn du ein Würfelnetz aus Papier faltest?", "§7", "Der Würfel hat 12 Kanten, 5 davon sind schon Faltkanten im Netz: 12 − 5 = 7", ["Wie viele Kanten hat ein Würfel?", "Im Netz hängen sechs Quadrate an fünf Kanten zusammen."], 12 - 5],
        ]),
        A("Wer liegt gegenüber?", 8, "Liegen zwei Flächen in einer Reihe und genau eine dazwischen, dann liegen sie sich gegenüber.", [
            [w1 + "Welche Zahl liegt der 2 gegenüber?", "§4", "In der Reihe 2, 3, 4 liegt genau die 3 dazwischen. Also 4", ["Falte zuerst die Reihe 2, 3, 4, 5 zusammen."], geg(KREUZ, [1, 2, 3, 4, 5, 6], 2)],
            [w1 + "Welche Zahl liegt der 1 gegenüber?", "§6", "Zwischen der 1 und der 6 liegt genau die 3.", ["Die 1 wird zum Deckel. Was wird zum Boden?"], geg(KREUZ, [1, 2, 3, 4, 5, 6], 1)],
            ["Bei einem Spielwürfel ergeben gegenüberliegende Zahlen zusammen 7. Welche Zahl liegt der 2 gegenüber?", "§5", "7 − 2 = 5", ["2 plus wie viel ist 7?"], 7 - 2],
            [w2 + "Gegenüberliegende Flächen sollen zusammen 10 ergeben. Welche Zahl gehört auf x?", "§8", "x liegt der 2 gegenüber, denn nur die 6 ist dazwischen: 10 − 2 = 8", ["In der Reihe steht x, 6, 2, y. Welche Fläche liegt x gegenüber?"], 10 - int(geg(WINKEL, ["3", "x", "6", "2", "y", "4"], "x"))],
            [w2 + "Gegenüberliegende Flächen sollen zusammen 10 ergeben. Welche Zahl gehört auf y?", "§4", "y liegt der 6 gegenüber: 10 − 6 = 4", ["Welche Fläche liegt zwischen y und der gegenüberliegenden?"], 10 - int(geg(WINKEL, ["3", "x", "6", "2", "y", "4"], "y"))],
        ]),
        A("Netz vom Quader", 8, "Ein Quader hat drei Paare mit gleichen Flächen.", [
            [q1 + "Bei diesem Netz fehlt eine Fläche. Wie groß ist sie?", ["*5 cm mal 2 cm", "5 cm mal 3 cm", "3 cm mal 2 cm"], "Von 5 cm mal 3 cm und von 2 cm mal 3 cm gibt es schon zwei. Nur 5 cm mal 2 cm ist erst einmal da.", ["Such die Paare. Welche Fläche hat noch keinen Partner?"], True],
            ["Ein Quader ist 7 cm lang, 4 cm breit und 3 cm hoch. Wie viele verschiedene Rechtecke kommen in seinem Netz vor?", "§3", "7 mal 4, 7 mal 3 und 4 mal 3, jedes zweimal: 3", ["Welche Fläche ist der Boden? Welche ist vorne, welche ist rechts?"], 3],
            [q2 + "Der Karton ist 56 cm lang. Wie hoch wird die Schachtel?", "§8|cm", "In einer Reihe liegen h, 20 cm, h und 20 cm. 56 − 40 = 16 cm für zwei Höhen, also 8", ["Zähle auf, was in der mittleren Reihe nebeneinander liegt.", "Zwei Höhen sind zusammen 16 cm."], (56 - 2 * 20) / 2],
            [q2 + "Die Schachtel ist außerdem 14 cm breit. Wie breit muss der Karton sein?", "§30|cm", "Untereinander liegen h, 14 cm und h: 8 + 14 + 8 = 30", ["Was liegt in der Spalte mit dem Boden untereinander?"], 8 + 14 + 8],
        ]),
        A("Modell aus Draht", 7, "Bei einem Modell aus Draht brauchst du jede Kante einmal.", [
            ["Wie viel Draht brauchst du für einen Würfel mit 5 cm langen Kanten?", "§60|cm", "12 · 5 cm = 60 cm", ["Wie viele Kanten hat ein Würfel?"], 12 * 5],
            ["Ein Quader ist 6 cm lang, 4 cm breit und 3 cm hoch. Wie viel Draht brauchst du?", "§52|cm", "Jede Länge kommt viermal vor: 4 · (6 + 4 + 3) = 4 · 13 = 52", ["Jede der drei Längen gibt es viermal."], 4 * (6 + 4 + 3)],
            ["Aus 96 cm Draht soll ein möglichst großer Würfel werden. Wie lang ist eine Kante?", "§8|cm", "96 cm : 12 = 8 cm", ["Teile den Draht auf alle Kanten auf."], 96 / 12],
            ["Ein Quader aus 80 cm Draht ist 9 cm lang und 7 cm breit. Wie hoch ist er?", "§4|cm", "80 : 4 = 20 cm für Länge, Breite und Höhe. 20 − 9 − 7 = 4", ["Länge, Breite und Höhe sind zusammen ein Viertel vom Draht."], 80 / 4 - 9 - 7],
        ]),
        A("Schrägbild", 8, "Im Schrägbild sehen manche Kanten kürzer aus, als sie in Wirklichkeit sind.", [
            [sb + "Wie lang ist die Kante a in Wirklichkeit?", "§6|cm", "a ist parallel zur Kante unten vorne: 6 cm", ["Welche beschriftete Kante ist genauso lang?"], 6],
            [sb + "Wie lang ist die Kante b in Wirklichkeit?", "§4|cm", "b geht nach hinten, genauso wie die Kante mit 4 cm.", ["Welche Kante zeigt auch nach hinten?"], 4],
            [sb + "Wie lang zeichnest du die Kante b im Schrägbild?", "§2|cm", "Kanten nach hinten werden halb so lang gezeichnet: 4 cm : 2 = 2 cm", ["Kanten nach hinten zeichnet man nur halb so lang."], 4 / 2],
            [sb + "Wie viele Kanten von diesem Quader sind 3 cm lang?", "§4", "Alle senkrechten Kanten: 4, eine davon ist verdeckt", ["Zähle auch die verdeckte Kante mit."], 4],
            ["Warum zeichnet man manche Kanten gestrichelt?", ["*Man kann sie von vorne nicht sehen.", "Sie sind kürzer als die anderen.", "Sie gehören nicht zum Körper."], "Verdeckte Kanten sind da, aber von der vorderen Seite nicht zu sehen.", ["Stell dir eine Schachtel aus Pappe vor."], True],
        ]),
        A("Würfel zählen", 8, "Zähle jeden Turm einzeln, auch die versteckten Würfel. Lücken gibt es keine.", [
            [b1 + "Aus wie vielen Würfeln besteht das Gebäude?", "§10", "Hinten 3 + 2 + 1 = 6, vorne 2 + 1 + 1 = 4, zusammen 10", ["Zähle zuerst die hintere Reihe."], sum(map(sum, B1))],
            [b1 + "Wie viele Würfel fehlen, bis ein Quader daraus wird, der 3 Würfel hoch ist?", "§8", "Der Quader hat 3 · 2 · 3 = 18 Würfel. 18 − 10 = 8", ["Der Quader ist 3 lang, 2 breit und 3 hoch."], 18 - sum(map(sum, B1))],
            [b2 + "Aus wie vielen Würfeln besteht dieses Gebäude?", "§17", "Hinten 3 + 3 + 2 = 8, in der Mitte 3 + 2 + 1 = 6, vorne 1 + 1 + 1 = 3, zusammen 17", ["Zähle Reihe für Reihe von hinten nach vorne."], sum(map(sum, B2))],
            [b2 + "Wie viele Würfel fehlen zu einem großen Würfel, der 3 lang, 3 breit und 3 hoch ist?", "§10", "3 · 3 · 3 = 27 und 27 − 17 = 10", ["Aus wie vielen kleinen Würfeln besteht der große?"], 27 - sum(map(sum, B2))],
        ]),
        A("Außen grau", 9, "Ein großer Würfel aus 27 kleinen Würfeln wird außen ganz grau angemalt. Dann fällt er auseinander.", [
            [gross + "Wie viele kleine Würfel haben drei graue Flächen?", "§8", "Das sind die Würfel an den Ecken: 8", ["Wo am großen Würfel stoßen drei Flächen zusammen?"], farben(3)[3]],
            [gross + "Wie viele kleine Würfel haben genau zwei graue Flächen?", "§12", "An jeder der 12 Kanten liegt einer zwischen zwei Ecken: 12", ["Sie liegen an den Kanten, aber nicht an den Ecken."], farben(3)[2]],
            [gross + "Wie viele kleine Würfel haben genau eine graue Fläche?", "§6", "In der Mitte jeder der 6 Flächen liegt einer: 6", ["Sie liegen in der Mitte einer Fläche."], farben(3)[1]],
            [gross + "Wie viele kleine Würfel haben gar keine graue Fläche?", "§1", "8 + 12 + 6 = 26, es bleibt einer ganz innen: 1", ["Zähle zusammen, was du schon hast. Insgesamt sind es 27."], farben(3)[0]],
            ["Jetzt ist der große Würfel 5 kleine Würfel lang, breit und hoch. Wie viele kleine Würfel haben genau eine graue Fläche?", "§54", "In der Mitte jeder Fläche liegen 3 · 3 = 9 Würfel. 6 · 9 = 54", ["Nimm von einer Fläche mit 5 mal 5 den Rand weg. Was bleibt?"], farben(5)[1]],
        ]),
        A("Stimmt das?", 8, "", schritte=[
            S("ordnen", "Wahr oder falsch?", "Ein einziges Gegenbeispiel genügt für falsch.", ["Denk an eine Schachtel, eine Dose und einen Ball."], gruppen=["wahr", "falsch"], dinge=[["Jeder Würfel ist auch ein Quader.", 0], ["Jeder Quader ist auch ein Würfel.", 1], ["Ein Zylinder hat zwei Ecken.", 1], ["Eine Pyramide hat immer so viele Ecken wie Flächen.", 0]]),
            T("Überlege dir zu jeder Frage ein Beispiel.", [
                ["Eine Pyramide hat unten ein Sechseck. Wie viele Kanten hat sie?", "§12", "6 unten und 6 zur Spitze: 12", ["Von jeder Ecke unten geht eine Kante zur Spitze."], 6 + 6],
                ["Ein Körper hat genau 6 Flächen, alle sind gleich große Quadrate. Wie heißt er?", ["*Würfel", "Quader mit verschiedenen Kanten", "Prisma mit dreieckiger Grundfläche", "Pyramide"], "Nur beim Würfel sind alle sechs Flächen gleiche Quadrate.", ["Denk an einen Spielwürfel."], True],
                ["Ein Turm besteht aus 4 Würfeln, die übereinander auf dem Tisch stehen. Wie viele Quadratflächen siehst du, wenn du um den Turm herumgehst und von oben schaust?", "§17", "4 · 4 = 16 an den Seiten und 1 oben: 17", ["Jeder Würfel hat 4 Flächen zur Seite hin.", "Vergiss die Fläche ganz oben nicht."], 4 * 4 + 1],
            ]),
        ]),
    ],
)

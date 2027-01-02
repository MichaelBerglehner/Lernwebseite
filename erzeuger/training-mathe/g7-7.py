# Grundwissentest Mathematik 7, Kachel 7: Flächen
from grund import *


# ---------- Bilder ----------
def hoehe(x, y0, y1, t, dx=0, aussen=None):
    "Höhe bei x von y0 bis y1 mit rechtem Winkel unten, t: Maß. aussen: verlängerte Grundseite bis zu dieser Stelle"

    def male(f):
        if aussen is not None:
            f.s((aussen[0], y0), (aussen[1], y0), w=2.2, e=STRICH)
        f.s((x, y0), (x, y1), c=ROT, w=3.4)
        f.recht((x, y0), 0 if dx >= 0 else 90, r=0.45)
        f.o += text(f.X(x) + (10 if dx >= 0 else -10), f.Y((y0 + y1) / 2) + 7, t, 20, ROT, anchor=0 if dx >= 0 else 1)

    return male


pg = vieleck("g7-7a", [(0, 0), (6, 0), (8, 3.5), (2, 3.5)], {0: "6 cm", 1: "4 cm"}, "Parallelogramm mit einer 6 cm langen Grundseite, 4 cm langen schrägen Seiten und der Höhe 3,5 cm", extra=hoehe(3, 0, 3.5, "3,5 cm"))
dr = vieleck("g7-7b", [(0, 0), (8, 0), (3, 5)], {0: "8 cm"}, "Dreieck mit einer 8 cm langen Grundseite und der Höhe 5 cm", extra=hoehe(3, 0, 5, "5 cm"))


def drachen(name, e, f_, oben, seiten, alt, u=34):
    "Drachenviereck mit waagrechter Diagonale f und senkrechter e, oben: Abstand der Spitze vom Schnittpunkt"
    E = [(0, -(e - oben)), (f_ / 2, 0), (0, oben), (-f_ / 2, 0)]

    def male(f):
        f.s(E[0], E[2], c=ROT, w=3.2).s(E[1], E[3], c=BLAU, w=3.2).recht((0, 0), 0, r=0.5)
        f.o += text(f.X(0) - 9, f.Y(-(e - oben) * 0.5) + 7, "e", 22, ROT, anchor=1) + text(f.X(f_ * 0.27), f.Y(0) + 24, "f", 22, BLAU)

    return vieleck(name, E, seiten, alt, u=u, extra=male)


dv = drachen("g7-7c", 10, 7, 3.2, {}, "Drachenviereck mit der senkrechten Diagonalen e und der waagrechten Diagonalen f, die sich im rechten Winkel schneiden")
tr = vieleck("g7-7d", [(0, 0), (9, 0), (6.5, 4), (1.5, 4)], {0: "a = 9 cm", 1: "b", 2: "c = 5 cm", 3: "d"}, "Trapez mit den parallelen Seiten a = 9 cm unten und c = 5 cm oben, den schrägen Seiten b und d und der Höhe h = 4 cm", extra=hoehe(3, 0, 4, "h = 4 cm"))
K1, K2, K3 = [(1, 1), (7, 1), (4, 5)], [(8, 1), (12, 1), (14, 4), (10, 4)], [(1, 6), (9, 6), (6, 9), (3, 9)]
ka = kaestchen("g7-7e", [(K1, HELL), (K2, GELBL), (K3, ROSA)], 15, 10, "Kästchenpapier mit drei Figuren. A: Dreieck, 6 Kästchen breit und 4 hoch. B: Parallelogramm, 4 breit und 3 hoch. C: Trapez, unten 8 und oben 3 Kästchen breit, 3 hoch.", u=29, texte=((3.9, 2.4, "A"), (11, 2.5, "B"), (4.7, 7.4, "C")))
H = [(0, 0), (6, 0), (6, 4), (3, 7), (0, 4)]


def giebel(f):
    f.s((0, 4), (6, 4), w=2.2, e=STRICH).s((3, 4), (3, 7), c=ROT, w=3.2)
    f.o += text(f.X(3) + 9, f.Y(5.2) + 7, "3 m", 20, ROT, anchor=0)


ha = vieleck("g7-7f", H, {0: "6 m", 1: "4 m"}, "Giebelwand eines Hauses: unten ein Rechteck, 6 m breit und 4 m hoch, darüber ein Dreieck, das 3 m hoch ist", extra=giebel, u=38)
S6 = [(0, 2), (2, 0), (7, 0), (9, 2), (7, 4), (2, 4)]
se = kaestchen("g7-7g", [([(x + 1, y + 1) for x, y in S6], GRUENL)], 11, 6, "Sechseck auf Kästchenpapier: In der Mitte ein Rechteck, 5 Kästchen breit und 4 hoch, links und rechts je ein Dreieck, 2 Kästchen breit und 4 hoch")
AUS = [(0, 0), (8, 0), (8, 5), (4, 2), (0, 5)]


def kerbe(f):
    f.s((0, 5), (8, 5), w=2.2, e=STRICH).s((4, 2), (4, 5), c=ROT, w=3.2)
    f.o += text(f.X(4) + 9, f.Y(4) + 7, "3 cm", 20, ROT, anchor=0)


au = vieleck("g7-7h", AUS, {0: "8 cm", 1: "5 cm"}, "Rechteck, 8 cm breit und 5 cm hoch. Oben ist ein Dreieck ausgeschnitten, das so breit wie das Rechteck und 3 cm hoch ist.", extra=kerbe, u=36)


def beet():
    u = 34
    o = P(f"M14 14H{14 + 11 * u}V44H14Z", "#d8a48a", 3) + "".join(P(f"M{14 + i * u} 14V44", "none", 1.6) for i in range(1, 11)) + text(14 + 5.5 * u, 37, "Hauswand", 20)
    o += P(f"M{14 + 2 * u} 46V{46 + 5 * u}H{14 + 9 * u}V46Z", GRUENL, 0) + P(f"M{14 + 2 * u} 46V{46 + 5 * u}H{14 + 9 * u}V46", "none", 5, "#8a5a2b", "stroke-dasharray=\"10 5\"")
    o += text(14 + 5.5 * u, 46 + 2.5 * u + 8, "Beet", 24, halo="") + text(14 + 5.5 * u, 46 + 5 * u + 28, "7 m", 21)
    return speicher("g7-7i", 28 + 11 * u, 92 + 5 * u, o, "Rechteckiges Beet an einer Hauswand. Drei Seiten haben einen Zaun, die vierte ist die Hauswand. Die Seite an der Wand ist 7 m lang.")


be = beet()

kachel(
    "gwt-7/7-flaechen",
    titel="Flächen",
    bild="bilder/mathe/fla6.svg",
    info="Dreieck, Trapez, Drachenviereck",
    material=GEO,
    start="Eine Formelsammlung gibt es im Test nicht. Die Formeln unten solltest du also auswendig können.",
    videos=[
        ["Höhe von Figuren", "0-rg1csH7Wk", "4:11"],
        ["Parallelogramm", "qrwqZEf4PWM", "3:39"],
        ["Dreieck", "UKS0Z_bAtHU", "3:12"],
        ["Trapez", "4HwNjdQ41xQ", "3:41"],
        ["Drachenviereck", "1gR1xlDji7I", "2:49"],
        ["Zusammengesetzte Figuren", "PqYwZdpCZEI", "3:03"],
    ],
    wissen=dict(
        text=[
            "<b>Parallelogramm:</b> A = g · h. Die Höhe h steht senkrecht auf der Grundseite g, sie ist nicht die schräge Seite.",
            "<b>Dreieck:</b> A = {1/2} · g · h, also ein halbes Parallelogramm",
            "<b>Trapez:</b> A = {1/2} · (a + c) · h. Die Seiten a und c sind parallel.",
            "<b>Drachenviereck, Raute und Quadrat:</b> A = {1/2} · e · f mit den beiden Diagonalen",
            "<b>Umfang:</b> Zähle alle Seiten außen herum zusammen.",
            "<b>Zerlegen:</b> Teile schwierige Figuren in Rechtecke und Dreiecke, oder zieh ein Stück ab.",
        ],
    ),
    reihen=[
        A("Parallelogramm und Dreieck", 6, "Grundseite und Höhe stehen immer senkrecht aufeinander.", [
            [pg + "Wie groß ist der Flächeninhalt?", "§21|cm²", "6 · 3,5 = 21", ["Grundseite mal Höhe"], 6 * 3.5],
            [pg + "Welche Angabe brauchst du für den Flächeninhalt nicht?", ["6 cm", "3,5 cm", "*4 cm"], "Die schräge Seite mit 4 cm steht nicht senkrecht auf der Grundseite.", ["Welche Länge ist nicht die Höhe und nicht die Grundseite dazu?"], True],
            [dr + "Wie groß ist der Flächeninhalt?", "§20|cm²", "{1/2} · 8 · 5 = 20", ["Halbe Grundseite mal Höhe"], 8 * 5 / 2],
            ["Bei einem Dreieck stehen zwei Seiten senkrecht aufeinander. Sie sind 6 cm und 9 cm lang. Wie groß ist der Flächeninhalt?", "§27|cm²", "{1/2} · 6 · 9 = 27", ["Nimm die eine Seite als Grundseite. Dann ist die andere die Höhe."], 6 * 9 / 2],
            ["Ein Parallelogramm hat den Flächeninhalt 34 cm². Eine Diagonale teilt es in zwei gleiche Dreiecke. Wie groß ist eines davon?", "§17|cm²", "34 : 2 = 17", ["Beide Dreiecke sind gleich groß."], 34 / 2],
        ]),
        A("Drachenviereck und Raute", 6, "Du brauchst nur die beiden Diagonalen, die Seiten nicht.", [
            [dv + "Es ist e = 10 cm und f = 7 cm. Wie groß ist der Flächeninhalt?", "§35|cm²", "{1/2} · 10 · 7 = 35", ["Diagonale mal Diagonale, davon die Hälfte"], 10 * 7 / 2],
            ["Bei einer Raute sind die Diagonalen 12 cm und 5 cm lang. Wie groß ist der Flächeninhalt?", "§30|cm²", "{1/2} · 12 · 5 = 30", ["Für die Raute gilt dieselbe Formel wie für das Drachenviereck."], 12 * 5 / 2],
            ["Bei einem Quadrat ist jede Diagonale 6 cm lang. Wie groß ist der Flächeninhalt?", "§18|cm²", "{1/2} · 6 · 6 = 18", ["Auch ein Quadrat ist ein Drachenviereck. Beide Diagonalen sind gleich lang."], 6 * 6 / 2],
            [dv + "Um das Drachenviereck liegt ein Rechteck, das oben, unten, links und rechts genau anstößt. Wie groß ist das Rechteck im Vergleich?", ["*doppelt so groß", "viermal so groß", "gleich groß", "um 2 cm² größer"], "Das Rechteck hat die Seiten e und f, also e · f. Das Drachenviereck ist die Hälfte davon.", ["Wie lang sind die Seiten von diesem Rechteck?"], True],
        ]),
        A("Umfang", 6, "Mach dir eine Skizze und schreib an jede Seite ihre Länge.", [
            ["Ein gleichseitiges Dreieck hat 7 cm lange Seiten. Wie groß ist der Umfang?", "§21|cm", "3 · 7 = 21", ["Alle drei Seiten sind gleich lang."], 3 * 7],
            ["Bei einem gleichschenkligen Dreieck sind die Schenkel je 9 cm lang. Der Umfang ist 26 cm. Wie lang ist die Basis?", "§8|cm", "26 − 2 · 9 = 26 − 18 = 8", ["Zieh beide Schenkel vom Umfang ab."], 26 - 2 * 9],
            ["Eine Raute hat den Umfang 26 cm. Wie lang ist eine Seite?", "§6,5|cm", "26 : 4 = 6,5", ["Bei einer Raute sind alle vier Seiten gleich lang."], 26 / 4],
            ["Ein Drachenviereck hat zwei Seiten mit 4 cm und zwei mit 7 cm. Wie groß ist der Umfang?", "§22|cm", "2 · 4 + 2 · 7 = 8 + 14 = 22", ["Jede Länge kommt zweimal vor."], 2 * 4 + 2 * 7],
            ["Ein gleichseitiges Dreieck und ein Quadrat haben beide den Umfang 36 cm. Um wie viel ist eine Seite vom Dreieck länger als eine vom Quadrat?", "§3|cm", "Dreieck: 36 : 3 = 12. Quadrat: 36 : 4 = 9. Unterschied: 12 − 9 = 3", ["Rechne beide Seiten einzeln aus."], 36 / 3 - 36 / 4],
        ]),
        A("Trapez", 7, "Zähle zuerst die beiden parallelen Seiten zusammen.", [
            [tr + "Wie groß ist der Flächeninhalt?", "§28|cm²", "{1/2} · (9 + 5) · 4 = {1/2} · 14 · 4 = 28", ["Wie lang sind a und c zusammen?"], (9 + 5) * 4 / 2],
            [tr + "Welche Seiten brauchst du für den Flächeninhalt nicht?", ["*b und d", "a und c", "a und b"], "In der Formel stehen nur die parallelen Seiten a und c und die Höhe.", ["Welche Seiten sind nicht parallel?"], True],
            ["Ein Trapez hat die parallelen Seiten 7 cm und 4 cm und die Höhe 6 cm. Wie groß ist der Flächeninhalt?", "§33|cm²", "{1/2} · 11 · 6 = 33", ["7 + 4 = 11. Dann mal 6 und die Hälfte davon."], (7 + 4) * 6 / 2],
            ["Ein Trapez ist 30 cm² groß. Die parallelen Seiten sind zusammen 12 cm lang. Wie hoch ist es?", "§5|cm", "{1/2} · 12 = 6 und 30 : 6 = 5", ["Setz in die Formel ein: 30 = {1/2} · 12 · h"], 30 / 6],
            ["Ein Trapez ist 24 cm² groß und 4 cm hoch. Eine der parallelen Seiten ist 8 cm lang. Wie lang ist die andere?", "§4|cm", "24 = {1/2} · (8 + c) · 4 = 2 · (8 + c). Also 8 + c = 12 und c = 4", ["{1/2} · 4 = 2. Wie groß muss die Klammer sein?"], 24 / 2 - 8],
        ]),
        A("Auf Kästchenpapier", 7, "Zähle Grundseite und Höhe in Kästchen. 4 Kästchen sind im Heft 1 cm² groß.", [
            [ka + "Wie viele Kästchen ist das Dreieck A groß?", "§12", "{1/2} · 6 · 4 = 12", ["Unten sind es 6 Kästchen. Wie hoch ist die Spitze?"], flaeche(K1)],
            [ka + "Wie viele Kästchen ist das Parallelogramm B groß?", "§12", "4 · 3 = 12", ["Zähle die untere Seite und die Höhe, nicht die schräge Seite."], flaeche(K2)],
            [ka + "Wie viele Kästchen ist das Trapez C groß?", "§16,5", "{1/2} · (8 + 3) · 3 = 16,5", ["Unten sind es 8 Kästchen, oben 3. Wie hoch ist es?"], flaeche(K3)],
            [ka + "Wie viele cm² sind das beim Dreieck A im Heft?", "§3|cm²", "12 : 4 = 3", ["4 Kästchen sind 1 cm²."], flaeche(K1) / 4],
            [ka + "Ein anderes Dreieck soll genauso groß sein wie A, aber nur 3 Kästchen hoch. Wie breit muss es unten sein?", "§8", "{1/2} · g · 3 = 12, also g · 3 = 24 und g = 8", ["Grundseite mal Höhe muss doppelt so groß sein wie 12."], 24 / 3],
        ]),
        A("Rückwärts rechnen", 8, "Schreib die Formel hin und setz ein, was du kennst.", [
            ["Ein Parallelogramm ist 42 cm² groß. Die Höhe ist 6 cm. Wie lang ist die Grundseite?", "§7|cm", "g · 6 = 42, also g = 7", ["6 mal wie viel ist 42?"], 42 / 6],
            ["Ein Dreieck ist 18 cm² groß. Die Grundseite ist 9 cm lang. Wie hoch ist es?", "§4|cm", "Das Doppelte ist 36. 36 : 9 = 4", ["Verdopple zuerst die Fläche. Dann hast du Grundseite mal Höhe."], 2 * 18 / 9],
            ["Ein Drachenviereck ist 20 cm² groß. Eine Diagonale ist 8 cm lang. Wie lang ist die andere?", "§5|cm", "Das Doppelte ist 40. 40 : 8 = 5", ["e · f ist doppelt so groß wie die Fläche."], 2 * 20 / 8],
            ["Ein Quadrat ist 49 cm² groß. Wie groß ist sein Umfang?", "§28|cm", "Eine Seite ist 7 cm lang, also 4 · 7 = 28", ["Welche Zahl ergibt mit sich selbst malgenommen 49?"], 4 * 7],
            ["Ein Quadrat ist 32 cm² groß. Wie lang ist eine Diagonale?", "§8|cm", "{1/2} · e · e = 32, also e · e = 64 und e = 8", ["Beim Quadrat sind beide Diagonalen gleich lang.", "Welche Zahl ergibt mit sich selbst malgenommen 64?"], 8],
        ]),
        A("Gleich groß oder größer?", 8, "Probiere es mit einfachen Zahlen aus, wenn keine gegeben sind.", [
            ["Ein Dreieck soll so groß sein wie ein Rechteck mit 5 cm und 3 cm. Es ist 6 cm hoch. Wie lang ist seine Grundseite?", "§5|cm", "Das Rechteck hat 15 cm². {1/2} · g · 6 = 15, also 3 · g = 15 und g = 5", ["Wie groß ist das Rechteck?"], 15 / 3],
            ["Ein Quadrat ist 25 cm² groß. Die Seiten werden doppelt so lang. Wie groß ist es jetzt?", "§100|cm²", "Aus 5 cm werden 10 cm: 10 · 10 = 100", ["Wie lang ist eine Seite am Anfang?"], (2 * 5) ** 2],
            ["Ein Dreieck und ein Parallelogramm haben dieselbe Grundseite und dieselbe Höhe. Was stimmt?", ["*Das Parallelogramm ist doppelt so groß.", "Beide sind gleich groß.", "Das Dreieck ist doppelt so groß."], "Beim Dreieck nimmt man nur die Hälfte von g · h.", ["Vergleiche die beiden Formeln."], True],
            ["Bei einem Dreieck wird die Grundseite verdoppelt und die Höhe halbiert. Was passiert mit dem Flächeninhalt?", ["*Er bleibt gleich.", "Er wird doppelt so groß.", "Er wird halb so groß."], "Zum Beispiel g = 4, h = 6: Fläche 12. Danach g = 8, h = 3: auch 12", ["Probiere es mit g = 4 cm und h = 6 cm aus."], 4 * 6 / 2 == 8 * 3 / 2],
            ["Ein Rechteck mit 6 cm und 4 cm und ein Quadrat haben den gleichen Umfang. Um wie viel ist das Quadrat größer?", "§1|cm²", "Der Umfang ist 20 cm, also ist eine Quadratseite 5 cm lang. 25 − 24 = 1", ["Wie groß ist der Umfang? Wie lang ist dann eine Seite vom Quadrat?"], 5 * 5 - 6 * 4],
        ]),
        A("Zerlegen und ergänzen", 9, "Zeichne Hilfslinien ein. Suche Rechtecke und Dreiecke.", [
            [ha + "Wie groß ist die ganze Giebelwand?", "§33|m²", "Rechteck 6 · 4 = 24, Dreieck {1/2} · 6 · 3 = 9, zusammen 33", ["Unten ist ein Rechteck, oben ein Dreieck.", "Das Dreieck ist 6 m breit und 3 m hoch."], flaeche(H)],
            [se + "Wie viele Kästchen ist das Sechseck groß?", "§28", "Rechteck 5 · 4 = 20, zwei Dreiecke mit je {1/2} · 4 · 2 = 4, zusammen 28", ["In der Mitte liegt ein Rechteck. Was bleibt links und rechts?"], flaeche(S6)],
            [au + "Wie groß ist die blaue Fläche?", "§28|cm²", "Rechteck 8 · 5 = 40, das fehlende Dreieck {1/2} · 8 · 3 = 12. 40 − 12 = 28", ["Rechne das ganze Rechteck aus und zieh das Dreieck ab."], flaeche(AUS)],
            [ha + "Ein Liter Farbe reicht für 8 m². In der Wand ist ein Fenster mit 1 m². Wie viele Liter brauchst du für einen Anstrich?", "§4|l", "33 − 1 = 32 und 32 : 8 = 4", ["Zieh das Fenster von der Wand ab."], (flaeche(H) - 1) / 8],
            ["Ein Rechteck ist 8 cm lang und 6 cm breit. Die Mitten der vier Seiten werden zu einer Raute verbunden. Wie groß ist die Raute?", "§24|cm²", "Die Diagonalen sind 8 cm und 6 cm lang: {1/2} · 8 · 6 = 24", ["Zeichne es auf. Wie lang sind die Diagonalen der Raute?"], 8 * 6 / 2],
        ]),
        A("Umfang und Fläche zugleich", 9, "Schreib beide Formeln auf und überlege, was du schon weißt.", [
            ["Ein Rechteck hat den Umfang 22 cm und den Flächeninhalt 30 cm². Wie lang und wie breit ist es?", "§6;5", "6 + 5 = 11 ist der halbe Umfang, und 6 · 5 = 30", ["Länge und Breite ergeben zusammen 11. Und malgenommen?"], (6, 5)],
            ["Ein gleichseitiges Dreieck mit 10 cm langen Seiten und ein Rechteck haben den gleichen Umfang. Das Rechteck ist 9 cm lang. Wie breit ist es?", "§6|cm", "Umfang 30 cm. Länge und Breite sind zusammen 15 cm, also 15 − 9 = 6", ["Wie groß ist der Umfang vom Dreieck?", "Länge und Breite sind zusammen halb so lang wie der Umfang."], 3 * 10 / 2 - 9],
            ["Eine Raute hat den Umfang 20 cm. Die Diagonalen sind 8 cm und 6 cm lang. Wie groß ist der Flächeninhalt?", "§24|cm²", "{1/2} · 8 · 6 = 24. Den Umfang brauchst du nicht.", ["Welche Angaben stehen in der Formel?"], 8 * 6 / 2],
            ["Ein Parallelogramm hat die Seiten a = 8 cm und b = 5 cm. Die Höhe auf a ist 4 cm. Wie lang ist die Höhe auf b?", "§6,4|cm", "A = 8 · 4 = 32 cm². 5 · h = 32, also h = 32 : 5 = 6,4", ["Rechne zuerst den Flächeninhalt mit a aus.", "Mit b muss dieselbe Fläche herauskommen."], 8 * 4 / 5],
            ["Ein Rechteck ist dreimal so lang wie breit. Sein Umfang ist 32 cm. Wie groß ist sein Flächeninhalt?", "§48|cm²", "Länge und Breite sind zusammen 16 cm: 12 und 4. 12 · 4 = 48", ["Länge und Breite sind zusammen vier gleiche Teile."], 12 * 4],
        ]),
        A("Beet, Zaun und Drachen", 9, "Entscheide zuerst: Umfang oder Flächeninhalt?", [
            [be + "Für das Beet sind 17 m Zaun da. An der Hauswand braucht man keinen. Wie breit wird das Beet, von der Wand aus gemessen?", "§5|m", "17 − 7 = 10 m bleiben für die beiden gleichen Seiten: 10 : 2 = 5", ["Die lange Seite gegenüber der Wand braucht 7 m Zaun.", "Der Rest verteilt sich auf zwei gleich lange Seiten."], (17 - 7) / 2],
            [be + "Wie groß ist das Beet, wenn es 7 m lang und 5 m breit ist?", "§35|m²", "7 · 5 = 35", ["Länge mal Breite"], 7 * 5],
            [be + "Herr Huber will mit denselben 17 m Zaun ein Beet, das an der Wand 9 m lang ist. Wie viel Quadratmeter hat es dann?", "§36|m²", "17 − 9 = 8, also zwei Seiten mit 4 m. 9 · 4 = 36", ["Wie viel Zaun bleibt für die zwei anderen Seiten?"], 9 * (17 - 9) / 2],
            ["Ein Papierdrachen hat zwei Leisten, die sich im rechten Winkel kreuzen. Sie sind 80 cm und 60 cm lang. Wie viel Papier braucht man ohne den Rand?", "§2400|cm²", "{1/2} · 80 · 60 = 2400", ["Die Leisten sind die Diagonalen von einem Drachenviereck."], 80 * 60 / 2],
            ["Ein dreieckiges Segel ist unten 3 m breit und 5 m hoch. 1 m² Stoff kostet 24 €. Was kostet der Stoff für das Segel?", "§180|€", "{1/2} · 3 · 5 = 7,5 m² und 7,5 · 24 = 180", ["Wie groß ist das Segel?"], 3 * 5 / 2 * 24],
        ]),
    ],
)

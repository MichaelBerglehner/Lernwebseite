# Grundwissentest Mathematik 9, Kachel 7: Raum (Schrägbilder, Körper, Volumen)
from grund import *

GELB_, GRUEN_ = "#fff3b8", "#dff0d0"


# ---------- Bilder ----------
def hinten(f):
    "Unsichtbare Kanten und der Winkel nach hinten"
    k_ = 4 * 0.5 * cos(45)
    f.s((0, 0), (k_, k_), (k_, 3 + k_), w=2.2, e=STRICH).s((k_, k_), (6 + k_, k_), w=2.2, e=STRICH)
    f.s((6, 0), (7.35, 0), w=2.2, e=STRICH).winkel((6, 0), 0, 45, r=0.95)
    f.t(7.5, 0.26, "45°", 19, ORANGE)


qa = prisma("g9-7a", [(0, 0), (6, 0), (6, 3), (0, 3)], 4, [(3, -0.55, "6 cm"), (-0.95, 1.5, "3 cm"), (8.2, 1.15, "2 cm")], "Schrägbild eines Quaders. Vorne sind im Bild 6 cm und 3 cm gezeichnet, die Kante nach hinten ist im Bild 2 cm lang. Sie geht im Winkel von 45° nach hinten.", extra=hinten)


def schraegtafel(l, h, t, w):
    "Quader auf Karopapier, t: gezeichnete Länge nach hinten, w: Winkel"
    u, x0, y0 = 24, 53, 164
    o = "".join(P(f"M{i} 0V190", "none", 1.1, "#c7d9ea") for i in range(5, 250, u)) + "".join(P(f"M0 {i}H250", "none", 1.1, "#c7d9ea") for i in range(y0 - 7 * u, 191, u))
    dx, dy = t * u * cos(w), -t * u * sin(w)
    A_, B_, C, D = (x0, y0), (x0 + l * u, y0), (x0 + l * u, y0 - h * u), (x0, y0 - h * u)
    v = lambda p: (p[0] + dx, p[1] + dy)  # noqa: E731
    weg = lambda *p: "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in p)  # noqa: E731
    o += P(weg(A_, B_, v(B_), v(C), v(D), D) + "Z", "#d3e9f1", 3.4) + P(weg(D, C, v(C)), "none", 3.4) + P(weg(B_, C), "none", 3.4)
    return o + P(weg(A_, v(A_), v(D)), "none", 2, e=STRICH) + P(weg(v(A_), v(B_)), "none", 2, e=STRICH)


v4 = tafeln("g9-7b", [schraegtafel(4, 2, 2, 45), schraegtafel(4, 2, 4, 45), schraegtafel(2, 4, 2, 45), schraegtafel(4, 2, 2, 15)],
            "Vier Schrägbilder auf Karopapier. A: vorne 4 breit und 2 hoch, nach hinten 2 lang unter 45°. B: vorne 4 breit und 2 hoch, nach hinten 4 lang unter 45°. C: vorne 2 breit und 4 hoch, nach hinten 2 lang unter 45°. D: vorne 4 breit und 2 hoch, nach hinten 2 lang, aber viel flacher.")

py = pyr("g9-7c", AC=10, BD=8, h=8, AM=5, u=30, alt="Schrägbild einer Pyramide. Die Grundfläche ist die Raute ABCD mit den Diagonalen AC, 10 cm lang und waagrecht, und BD, 8 cm lang. Die Diagonalen schneiden sich in M. Die Spitze S liegt 8 cm über M.",
         mehr=lambda f, A_, B_, C, D, M, S: f.t(2.84, -0.56, "10 cm", 18).t(5.95, 3.4, "8 cm", 18, ROT))


def koerper4():
    "Zylinder, Kegel, Pyramide, Prisma"
    zyl = P("M75 62V146A50 16 0 0 0 175 146V62", "#d3e9f1", 3.4) + f'<ellipse cx="125" cy="62" rx="50" ry="16" fill="#eaf5fa" stroke="{INK}" stroke-width="3.4"/>' + P("M75 146A50 16 0 0 1 175 146", "none", 2, e=STRICH)
    keg = P("M70 146A55 17 0 0 0 180 146L125 34Z", GELB_, 3.4) + P("M70 146A55 17 0 0 1 180 146", "none", 2, e=STRICH)
    pyra = P("M58 158H154L198 122L124 32Z", GRUEN_, 3.4) + P("M154 158L124 32", "none", 3.4) + P("M58 158L102 122H198M102 122L124 32", "none", 2, e=STRICH)
    pri = P("M46 160H132L206 118L163 46L89 88Z", "#f8d5d0", 0) + P("M46 160H132L89 88Z", "#fbe6e3", 3.4) + P("M132 160L206 118L163 46L89 88", "none", 3.4) + P("M46 160L120 118H206M120 118L163 46", "none", 2, e=STRICH)
    return tafeln("g9-7d", [zyl, keg, pyra, pri], "Vier Körper. A: ein Zylinder. B: ein Kegel. C: eine Pyramide mit viereckiger Grundfläche. D: ein Prisma mit dreieckiger Grundfläche.")


kp = koerper4()
RINNE = [(0, 0), (6, 0), (6, 4), (4, 4), (4, 2), (2, 2), (2, 4), (0, 4)]


def dicke(f):
    "Maßlinien für die Wände und den Boden der Rinne"
    for p, q in (((0, 2.55), (2, 2.55)), ((4, 2.55), (6, 2.55)), ((2.55, 0), (2.55, 2))):
        a = richtung(p, q) + 90
        f.s(p, q, w=2, c=ROT)
        for z in (p, q):
            f.s(strahl_ab(z, a, 0.16), strahl_ab(z, a, -0.16), w=3, c=ROT)
    f.t(1, 2.78, "2 cm", 19, ROT).t(5, 2.78, "2 cm", 19, ROT).t(3.3, 0.83, "2 cm", 19, ROT)


ri = prisma("g9-7e", RINNE, 5, [(3, -0.55, "6 cm"), (-0.95, 2, "4 cm"), (7.75, 0.6, "5 cm")], "Rinne, von vorne ein U. Sie ist 6 cm breit, 4 cm hoch und 5 cm tief. Die beiden Wände sind je 2 cm dick, der Boden ist 2 cm hoch.", extra=dicke)


def gefaesse():
    "Vier Gefäße von der Seite"
    g = lambda d: P(d, "#eaf5fa", 3.6)  # noqa: E731
    return tafeln("g9-7f", [
        g("M90 32V168H160V32"),
        g("M102 32V96H62V168H188V96H148V32"),
        g("M62 32V96H102V168H148V96H188V32"),
        g("M98 32L60 168H190L152 32"),
    ], "Vier Gefäße von der Seite. A: überall gleich breit. B: unten breit, ab der halben Höhe schmal. C: unten schmal, ab der halben Höhe breit. D: unten breit, nach oben gleichmäßig schmaler.")


ge = gefaesse()
fg = diagramm("g9-7g", "Diagramm: Waagrecht die Zeit in Minuten bis 8, senkrecht die Wasserhöhe in Zentimetern bis 20. Die Linie steigt zuerst langsam bis (6 | 10), dann steil bis (8 | 20).", 8, 20, 1, 5, "Zeit in min", "Wasserhöhe in cm",
              kurven=((lambda x: 5 * x / 3 if x <= 6 else 10 + 5 * (x - 6), BLAU, 0, 8, "", 1, 0, 0),), b=350, h=270, links=46)

kachel(
    "gwt-9/7-raum",
    titel="Raum",
    bild="bilder/mathe/rau7.svg",
    info="Schrägbild, wahre Größe, Volumen",
    material=GEO,
    start="Ein Schrägbild zeigt nicht alles in wahrer Größe. Überlege immer zuerst, was nach hinten geht.",
    videos=[
        ["Schrägbilder", "dV6wGUgoqT0", "7:28"],
        ["Wahre Größe", "BhUI23PbKK4", "4:51"],
        ["Volumen: Wiederholung", "CPM1GWOrX8o", "4:42"],
        ["Volumen berechnen", "R9d0BW1FgVY", "4:13"],
    ],
    wissen=dict(
        text=[
            "<b>Schrägbild:</b> Alles, was parallel zur Vorderseite liegt, zeichnest du in wahrer Länge. Was nach hinten geht, zeichnest du mit q = {1/2} halb so lang und unter ω = 45°.",
            "<b>Wahre Größe:</b> Rechne mit den echten Längen, nicht mit den gezeichneten. Ein rechter Winkel sieht im Schrägbild oft schief aus.",
            "<b>Quader:</b> V = Länge · Breite · Höhe. <b>Prisma:</b> V = Grundfläche · Höhe",
            "<b>Umrechnen:</b> 1 Liter = 1 dm³, 1 m³ = 1000 Liter",
            "<b>Zusammengesetzte Körper:</b> Zerlege sie in Quader oder rechne mit der Vorderfläche mal der Tiefe.",
        ],
    ),
    reihen=[
        A("Schrägbild lesen", 6, "Im Bild stehen die gezeichneten Längen. Kanten nach hinten sind halb so lang gezeichnet (q = 0,5).", [
            [qa + "Wie tief ist der Quader in Wirklichkeit?", "§4|cm", "Gezeichnet sind 2 cm, in Wirklichkeit ist es doppelt so viel: 4 cm", ["Nach hinten ist alles nur halb so lang gezeichnet."], 2 / 0.5],
            [qa + "Wie groß ist die Vorderseite?", "§18|cm²", "Vorne stimmen die Längen: 6 · 3 = 18", ["Die Vorderseite ist in wahrer Größe gezeichnet."], 6 * 3],
            [qa + "Wie groß ist die Grundfläche?", "§24|cm²", "6 · 4 = 24", ["Die Grundfläche ist 6 cm breit. Wie tief ist sie in Wirklichkeit?"], 6 * 4],
            [qa + "Wie groß ist das Volumen?", "§72|cm³", "6 · 4 · 3 = 72", ["Grundfläche mal Höhe"], 6 * 4 * 3],
        ]),
        A("Schrägbild zeichnen", 6, "Ein Quader ist 4 cm breit, 4 cm tief und 2 cm hoch. Gezeichnet wird mit q = 0,5 und ω = 45°, ein Kästchen ist 1 cm.", [
            [v4 + "Welches Schrägbild ist richtig?", ["*A", "B", "C", "D"], "Vorne 4 cm und 2 cm, nach hinten 4 cm · 0,5 = 2 cm unter 45°", ["Wie lang ist die Kante nach hinten im Bild?"], 4 * 0.5 == 2],
            [v4 + "Was ist bei B falsch?", ["*Die Kanten nach hinten sind nicht halbiert.", "Der Winkel nach hinten stimmt nicht.", "Breite und Höhe sind vertauscht."], "Nach hinten sind 4 cm gezeichnet statt 2 cm.", ["Miss in Gedanken die Kante nach hinten."], True],
            [v4 + "Was ist bei D falsch?", ["Die Kanten nach hinten sind nicht halbiert.", "*Der Winkel nach hinten stimmt nicht.", "Breite und Höhe sind vertauscht."], "Die Kanten gehen viel flacher nach hinten als 45°.", ["Bei 45° geht es gleich weit nach rechts und nach oben."], True],
            ["Eine Kante geht nach hinten und ist 7 cm lang. Wie lang zeichnest du sie mit q = 0,5?", "§3,5|cm", "7 · 0,5 = 3,5", ["q = 0,5 heißt: halb so lang"], 7 * 0.5],
            ["Welche Kanten zeichnest du immer in wahrer Länge?", ["*alle, die parallel zur Vorderseite liegen", "alle, die man sehen kann", "nur die senkrechten", "nur die ganz vorne"], "Auch die Kanten der Rückseite sind in wahrer Länge gezeichnet.", ["Vergleiche Vorderseite und Rückseite eines Quaders."], True],
        ]),
        A("Volumen", 6, "Bring zuerst alles auf dieselbe Einheit.", [
            ["Ein Quader ist 5 cm lang, 4 cm breit und 6 cm hoch. Wie groß ist sein Volumen?", "§120|cm³", "5 · 4 · 6 = 120", ["Länge mal Breite mal Höhe"], 5 * 4 * 6],
            ["Ein Würfel hat das Volumen 27 cm³. Wie lang ist eine Kante?", "§3|cm", "3 · 3 · 3 = 27", ["Welche Zahl ergibt dreimal mit sich malgenommen 27?"], round(27 ** (1 / 3), 9)],
            ["Ein Quader hat das Volumen 60 cm³ und die Grundfläche 12 cm². Wie hoch ist er?", "§5|cm", "60 : 12 = 5", ["Grundfläche mal Höhe ergibt das Volumen."], 60 / 12],
            ["Wie viele Liter passen in einen Kubikmeter?", "§1000|l", "1 m³ = 1000 dm³ = 1000 l", ["1 Liter ist ein Würfel mit 10 cm Kantenlänge."], 10 * 10 * 10],
            ["Ein Würfel hat 3 cm lange Kanten. Wie groß ist seine Oberfläche?", "§54|cm²", "6 · 3 · 3 = 54", ["Ein Würfel hat 6 gleiche Flächen."], 6 * 3 * 3],
        ]),
        A("Becken und Räume", 7, "Rechne in Kubikmetern.", [
            ["Ein Becken ist 12 m lang, 5 m breit und 2 m tief. Wie viel Wasser passt hinein?", "§120|m³", "12 · 5 · 2 = 120", ["Länge mal Breite mal Tiefe"], 12 * 5 * 2],
            ["In das leere Becken mit 120 m³ laufen in jeder Stunde 5 m³ Wasser. Nach wie vielen Stunden ist es voll?", "§24|h", "120 : 5 = 24", ["Wie oft passen 5 m³ hinein?"], 120 / 5],
            ["Wie viel Prozent des Beckens sind nach 6 Stunden gefüllt? Es fasst 120 m³, in jeder Stunde kommen 5 m³ dazu.", "§25|%", "6 · 5 = 30 m³ und {30/120} = {1/4} = 25 %", ["Wie viel Wasser ist nach 6 Stunden da?"], 6 * 5 / 120 * 100],
            ["Ein Becken ist 10 m lang und 6 m breit. Es sind 90 m³ Wasser darin. Wie hoch steht das Wasser?", "§1,5|m", "Grundfläche 60 m², also 90 : 60 = 1,5", ["Teile das Volumen durch die Grundfläche."], 90 / (10 * 6)],
            ["Ein Zimmer ist 6 m lang, 5 m breit und 2,5 m hoch. 1 m³ Luft wiegt etwa 1,2 kg. Wie schwer ist die Luft im Zimmer ungefähr?", "§90|kg", "6 · 5 · 2,5 = 75 m³ und 75 · 1,2 = 90", ["Rechne zuerst das Volumen aus: 30 · 2,5"], 6 * 5 * 2.5 * 1.2],
        ]),
        A("Wahre Größe", 8, "Die Grundfläche ist eine Raute. [AC] ist 10 cm lang, [BD] 8 cm. [AC] liegt auf der Schrägbildachse, q = 0,5.", [
            [py + "Wie lang ist [BD] im Schrägbild gezeichnet?", "§4|cm", "[BD] geht nach hinten: 8 · 0,5 = 4", ["Was nach hinten geht, ist nur halb so lang gezeichnet."], 8 * 0.5],
            [py + "Wie groß ist der Winkel bei M zwischen [MB] und [MC] in Wirklichkeit?", "§90|°", "In der Raute stehen die Diagonalen senkrecht aufeinander: 90°. Im Bild sieht es nur schief aus.", ["Was weißt du über die Diagonalen einer Raute?"], 90],
            [py + "Wie groß ist das Dreieck ACS?", "§40|cm²", "{1/2} · 10 · 8 = 40", ["Grundseite [AC], Höhe [MS]"], 10 * 8 / 2],
            [py + "Wie groß ist das Dreieck BDS in Wirklichkeit?", "§32|cm²", "{1/2} · 8 · 8 = 32", ["Nimm die echte Länge von [BD]."], 8 * 8 / 2],
            [py + "Welche Strecke ist im Schrägbild nicht in wahrer Länge zu sehen?", ["[AC]", "[MS]", "[AS]", "*[BS]"], "A, C, M und S liegen in einer Ebene parallel zur Vorderseite. B liegt davor.", ["Welcher Punkt liegt nicht in der Ebene mit A, C und S?"], True],
        ]),
        A("Körper erkennen", 7, "Gestrichelt sind Kanten, die man von vorne nicht sieht.", [
            [kp + "Welcher Körper hat eine Spitze und einen Kreis als Grundfläche?", ["A", "*B", "C", "D"], "Das ist der Kegel.", ["Zwei Körper haben eine Spitze. Welcher davon ist unten rund?"], True],
            [kp + "Wie viele Kanten hat Körper D?", "§9", "3 vorne, 3 hinten und 3 dazwischen: 9", ["Zähle auch die gestrichelten Kanten."], 3 * 3],
            [kp + "Wie viele Flächen hat Körper C?", "§5", "Ein Viereck unten und 4 Dreiecke: 5", ["Vergiss die Grundfläche nicht."], 1 + 4],
            [kp + "Ein Rechteck dreht sich ganz schnell um eine seiner Seiten. Welcher Körper entsteht?", ["*A", "B", "C", "D"], "Die gegenüberliegende Seite läuft im Kreis herum: ein Zylinder.", ["Denk an eine Fahne, die sich um die Stange dreht."], True],
            [kp + "Ein rechtwinkliges Dreieck dreht sich um eine der kurzen Seiten. Welcher Körper entsteht?", ["A", "*B", "C", "D"], "Unten entsteht ein Kreis, oben bleibt eine Spitze: ein Kegel.", ["Ein Eckpunkt bleibt oben stehen."], True],
        ]),
        A("Würfel und Schachteln", 8, "", schritte=[
            S("tabelle", "Würfel vergleichen", "Fülle die Tabelle aus.", ["Volumen: Kante · Kante · Kante. Oberfläche: 6 · Kante · Kante"], kopf=["Kante in cm", "Volumen in cm³", "Oberfläche in cm²"], zeilen=[["2", "[[8]]", "[[24]]"], ["4", "[[64]]", "[[96]]"], ["10", "[[1000]]", "[[600]]"]]),
            T("Stell dir vor, du schichtest Würfel in die Schachtel.", [
                ["Du verdoppelst die Kante eines Würfels. Wievielmal so groß wird sein Volumen?", "§8", "2 · 2 · 2 = 8", ["Vergleiche in der Tabelle die Würfel mit 2 cm und 4 cm."], 4**3 / 2**3],
                ["Eine Schachtel ist innen 12 cm lang, 8 cm breit und 4 cm hoch. Wie viele Würfel mit 2 cm Kante passen hinein?", "§48", "6 · 4 · 2 = 48", ["Wie viele passen in die Länge, die Breite und die Höhe?"], (12 // 2) * (8 // 2) * (4 // 2)],
                ["Dieselbe Schachtel: 12 cm lang, 8 cm breit, 4 cm hoch. Wie viele Würfel mit 3 cm Kante passen höchstens hinein?", "§8", "4 in die Länge, 2 in die Breite, 1 in die Höhe: 4 · 2 · 1 = 8", ["Halbe Würfel gibt es nicht. In die Höhe passt nur eine Schicht."], (12 // 3) * (8 // 3) * (4 // 3)],
            ]),
        ]),
        A("Zusammengesetzte Körper", 8, "Vorderfläche mal Tiefe ergibt das Volumen.", [
            [ri + "Wie groß ist die Vorderfläche?", "§20|cm²", "6 · 4 − 2 · 2 = 24 − 4 = 20", ["Nimm das ganze Rechteck und zieh die Lücke ab."], 6 * 4 - 2 * 2],
            [ri + "Wie groß ist das Volumen?", "§100|cm³", "20 · 5 = 100", ["Vorderfläche mal Tiefe"], 20 * 5],
            [ri + "Wie viel Wasser passt in die Rinne, wenn sie vorne und hinten verschlossen ist?", "§20|cm³", "Die Lücke ist 2 cm breit, 2 cm hoch und 5 cm tief: 2 · 2 · 5 = 20", ["Wie groß ist die Lücke?"], 2 * 2 * 5],
            ["Ein Träger aus Stahl hat überall die gleiche Vorderfläche von 12 cm². Sein Volumen ist 960 cm³. Wie lang ist er?", "§80|cm", "960 : 12 = 80", ["Vorderfläche mal Länge ergibt das Volumen."], 960 / 12],
            ["Eine Wand ist 5 m lang und 3 m hoch. Darin ist ein Fenster mit 2 m². Eine Dose Farbe reicht für 6 m². Wie viele Dosen brauchst du?", "§3", "5 · 3 − 2 = 13 m² und 13 : 6 ist etwas mehr als 2. Du brauchst 3 Dosen.", ["Rechne zuerst die Fläche aus. Halbe Dosen gibt es nicht."], math.ceil((5 * 3 - 2) / 6)],
        ]),
        A("Gefäße füllen", 9, "In jedes Gefäß läuft gleichmäßig Wasser.", [
            [fg + "Wie hoch steht das Wasser nach 6 Minuten?", "§10|cm", "Bei 6 Minuten zeigt die Linie 10 cm.", ["Geh bei 6 senkrecht nach oben bis zur Linie."], 10],
            [fg + "Wann steigt das Wasser schneller?", ["in den ersten 6 Minuten", "*in den letzten 2 Minuten", "immer gleich schnell"], "Zuletzt steigt die Linie viel steiler: 10 cm in 2 Minuten.", ["Wo ist die Linie steiler?"], 10 / 2 > 10 / 6],
            [ge + "Das Wasser steigt zuerst langsam und gleichmäßig, ab der halben Höhe viel schneller, aber wieder gleichmäßig. Welches Gefäß ist es?", ["A", "*B", "C", "D"], "Unten ist viel Platz, oben wenig. Bei D würde das Wasser immer schneller steigen, ohne Knick.", ["Wo muss das Gefäß breit sein, damit das Wasser langsam steigt?"], True],
            [ge + "Zu welchem Gefäß gehört eine gerade Linie im Diagramm?", ["*A", "B", "C", "D"], "A ist überall gleich breit. Das Wasser steigt immer gleich schnell.", ["Bei welchem Gefäß ändert sich die Breite nie?"], True],
            [ge + "Welches Gefäß füllt sich in der oberen Hälfte am langsamsten?", ["A", "B", "*C", "D"], "C ist oben am breitesten.", ["Wo ist oben am meisten Platz?"], True],
        ]),
        A("Knobeln im Raum", 9, "Eine Skizze hilft, auch wenn sie nicht schön wird.", [
            ["Von einem Würfel mit 10 cm Kante sägst du an zwei Ecken kleine Würfel mit der Kante x ab. Wie groß ist das Volumen jetzt?", ["*1000 − 2x^3", "1000 − x^3", "1000 − 2x^2", "(10 − 2x)^3"], "10 · 10 · 10 = 1000. Zweimal geht x^3 weg.", ["Wie groß ist ein kleiner Würfel?"], True],
            ["Eine Pyramide hat ein Quadrat als Grundfläche, und alle 8 Kanten sind gleich lang. Wie groß ist jeder Winkel in den Seitenflächen?", "§60|°", "Jede Seitenfläche ist ein gleichseitiges Dreieck: 180° : 3 = 60°", ["Was für Dreiecke sind die Seitenflächen?"], 180 / 3],
            ["Ein Quader aus Holz ist 5 cm lang, 4 cm breit und 3 cm hoch. Er wird rot angemalt und in Zentimeterwürfel zersägt. Wie viele davon haben keine rote Seite?", "§6", "Innen bleiben 3 · 2 · 1 = 6 Würfel.", ["Nimm außen überall eine Schicht weg."], (5 - 2) * (4 - 2) * (3 - 2)],
            ["Wie viele der Zentimeterwürfel haben drei rote Seiten? Der Quader war 5 cm lang, 4 cm breit und 3 cm hoch.", "§8", "Das sind genau die 8 Ecken.", ["Wo treffen sich drei Flächen?"], 8],
            ["1 m³ Beton wiegt 2,4 t. Wie schwer ist ein Würfel aus Beton mit 2 m Kante?", "§19,2|t", "2 · 2 · 2 = 8 m³ und 8 · 2,4 = 19,2", ["Rechne zuerst das Volumen aus."], 2**3 * 2.4],
        ]),
    ],
)

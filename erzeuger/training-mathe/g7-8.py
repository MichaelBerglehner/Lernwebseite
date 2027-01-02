# Grundwissentest Mathematik 7, Kachel 8: Körper und Größen
from grund import *


# ---------- Bilder ----------
def prisma(name, E, t, masse, alt, u=38, extra=None):
    """Schrägbild eines Körpers, vorne das Vieleck E aus waagrechten und senkrechten Kanten (gegen den Uhrzeigersinn), t: Tiefe.
    masse: [(x, y, Text)] in cm"""
    k = t * 0.5 * cos(45)
    xs = [p[0] for p in E] + [m[0] + d * breite(m[2], 20) / 2 / u for m in masse for d in (-1, 1)]
    ys = [p[1] for p in E] + [m[1] for m in masse]
    f = Winkelbild(min(xs) - 0.2, max(max(xs), max(p[0] for p in E) + k) + 0.2, min(ys) - 0.1, max(ys) + k, u=u, rand=18)
    v = lambda p: (p[0] + k, p[1] + k)  # noqa: E731
    for p, q in zip(E, E[1:] + E[:1]):
        if q[0] < p[0]:  # Kante oben
            f.s(p, q, v(q), v(p), zu=True, fill="#eaf5fa", w=3.4)
        elif q[1] > p[1]:  # Kante rechts
            f.s(p, q, v(q), v(p), zu=True, fill="#8fc4dc", w=3.4)
    f.s(*E, zu=True, fill=HELL, w=3.8)
    for x, y, s in masse:
        f.o += text(f.X(x), f.Y(y) + 7, s, 20)
    if extra:
        extra(f)
    return f.bild(name, alt)


qa = prisma("g7-8a", [(0, 0), (5, 0), (5, 4), (0, 4)], 3, [(2.5, -0.55, "5 cm"), (-0.95, 2, "4 cm"), (6.5, 0.25, "3 cm")], "Quader, 5 cm breit, 4 cm hoch und 3 cm tief")
LF = [(0, 0), (6, 0), (6, 2), (2, 2), (2, 5), (0, 5)]
lk = prisma("g7-8b", LF, 3, [(3, -0.55, "6 cm"), (-0.95, 2.5, "5 cm"), (7.5, 0.25, "3 cm"), (5.15, 1, "2 cm"), (1, 4.4, "2 cm")], "Körper in L-Form: unten ein Quader, 6 cm breit, 2 cm hoch und 3 cm tief. Links darauf steht ein zweiter, 2 cm breit und genauso tief. Zusammen sind sie 5 cm hoch.")


def becken():
    "Aquarium mit Wasser"
    f = Winkelbild(-1.4, 7.4, -0.7, 5.6, u=42, rand=14)
    l, h, k, w = 5, 4, 1.06, 2.6
    v = lambda x, y: (x + k, y + k)  # noqa: E731
    f.s((0, 0), (l, 0), v(l, 0), v(l, w), v(0, w), (0, w), zu=True, c="#3c8dc4", w=2, fill="#8ed6f8aa")
    f.s((0, w), (l, w), v(l, w), c="#3c8dc4", w=2.6).s((l, 0), (l, w), c="#3c8dc4", w=2)
    f.s((0, 0), (l, 0), (l, h), (0, h), zu=True, w=3.8).s((0, h), v(0, h), v(l, h), (l, h), w=3.8).s((l, 0), v(l, 0), v(l, h), w=3.8)
    f.s((0, 0), v(0, 0), v(l, 0), w=2, e=STRICH).s(v(0, 0), v(0, h), w=2, e=STRICH)
    for x, y, s in ((2.5, -0.45, "50 cm"), (-0.85, 2, "40 cm"), (6.6, 0.25, "30 cm")):
        f.o += text(f.X(x), f.Y(y) + 7, s, 20)
    return f.bild("g7-8c", "Becken in Form eines Quaders, 50 cm lang, 30 cm breit und 40 cm hoch. Es ist zum Teil mit Wasser gefüllt.")


bk = becken()
H1 = [[3, 2, 1], [2, 1, 1]]
wb = bauten("g7-8d", H1, "Gebäude aus Würfeln auf 3 mal 2 Feldern. Hinten stehen von links nach rechts 3, 2 und 1 Würfel übereinander, vorne 2, 1 und 1.", u=46)
W1 = sum(map(sum, H1))
nz = quadernetz("g7-8e", 5, 4, 2, "Netz eines Quaders. Der Boden in der Mitte ist 5 cm breit und 4 cm hoch. Links und rechts daneben liegen 2 cm breite Flächen, ganz rechts noch eine mit 5 cm. Oben und unten am Boden hängen 2 cm hohe Flächen.", u=26, masse=[(4.5, -0.55, "5 cm"), (3.1, 4, "4 cm"), (1, 6.6, "2 cm")])


def container():
    "Mann neben einem Container: 1,80 m groß, der Container ist 1,3-mal so hoch und 3,3-mal so lang"
    m = 74  # so groß ist der Mann im Bild
    h, l, k = round(1.33 * m), round(3.3 * m), 46
    o = P("M8 190H440", "none", 3.4)
    x0, y0 = 96, 190
    o += P(f"M{x0} {y0 - h}l{k} {-k * 0.6:.0f}h{l}l{-k} {k * 0.6:.0f}z", "#f0b79f", 3) + P(f"M{x0 + l} {y0}v{-h}l{k} {-k * 0.6:.0f}v{h}z", "#b5573c", 3)
    o += P(f"M{x0} {y0}h{l}v{-h}h{-l}z", "#d97b5c", 3.4) + "".join(P(f"M{x0 + 14 + i * 16} {y0 - 8}v{-h + 16}", "none", 1.6) for i in range(int((l - 14) / 16)))
    x = 54
    o += kreis(x, y0 - m + 9, 9, "#f3c9a0", 2.8) + P(f"M{x} {y0 - m + 18}V{y0 - 30}M{x} {y0 - 30}L{x - 10} {y0}M{x} {y0 - 30}L{x + 10} {y0}M{x - 15} {y0 - m + 32}H{x + 15}", "none", 4.4)
    return speicher("g7-8f", 450, 204, o, "Ein Mann steht neben einem Container. Der Container ist etwas höher als der Mann und mehr als dreimal so lang, wie der Mann groß ist.")


ct = container()

kachel(
    "gwt-7/8-koerper",
    titel="Körper und Größen",
    bild="bilder/mathe/raum6.svg",
    info="Volumen, Einheiten, Zeit",
    material=OHNE,
    start="Schau bei jeder Aufgabe zuerst auf die Einheiten. Passen sie nicht zusammen, wandelst du um, bevor du rechnest.",
    videos=[
        ["Volumen vergleichen", "CPM1GWOrX8o", "4:42"],
        ["Volumeneinheiten", "R9d0BW1FgVY", "4:13"],
        ["Oberfläche von Würfel und Quader", "TKpHMhsd-VI", "4:17"],
        ["Zeit", "y1kr3J4cUcQ", "4:28"],
        ["Längen", "S6grrFYPJx0", "4:26"],
        ["Masse", "lqH4_RyB5eU", "4:06"],
    ],
    wissen=dict(
        text=[
            "<b>Quader:</b> V = l · b · h. <b>Würfel:</b> V = a · a · a = a^3",
            "<b>Volumeneinheiten:</b> Von mm³ zu cm³ zu dm³ zu m³ ist es immer der Faktor 1000.",
            "<b>Liter:</b> 1 l = 1 dm³ und 1 ml = 1 cm³. In 1 m³ passen 1000 l.",
            "<b>Flächen:</b> Faktor 100. <b>Längen:</b> Faktor 10, aber 1 km = 1000 m.",
            "<b>Zeit:</b> 1 h = 60 min, 1 min = 60 s. Vorsicht: 1,5 h sind 90 min und nicht 150.",
            "<b>Zusammengesetzte Körper:</b> Zerlege sie in Quader, oder ergänze sie zu einem großen und zieh ab.",
        ],
    ),
    reihen=[
        A("Längen, Gewichte, Liter", 6, "Überlege zuerst: Wird die Zahl größer oder kleiner?", [
            ["Wandle um: $0,35 kg = ☐ g$", "§350", "0,35 · 1000 = 350", ["1 kg = 1000 g"], 0.35 * 1000],
            ["Wandle um: $2,4 km = ☐ m$", "§2400", "2,4 · 1000 = 2400", ["1 km = 1000 m"], 2.4 * 1000],
            ["Wandle um: $7 mm = ☐ cm$", "§0,7", "7 : 10 = 0,7", ["1 cm = 10 mm. Ist 7 mm mehr oder weniger als 1 cm?"], 7 / 10],
            ["Wandle um: $1{1/4} t = ☐ kg$", "§1250", "1000 + 250 = 1250", ["1 t = 1000 kg, und ein Viertel davon sind 250 kg."], 1.25 * 1000],
            ["Wandle um: ${3/4} l = ☐ ml$", "§750", "1000 : 4 · 3 = 750", ["1 l = 1000 ml"], 1000 * 3 / 4],
            ["Ein Nagel ist 4,8 cm lang. Davon stecken 9 mm im Brett. Wie viele Zentimeter schauen heraus?", "§3,9|cm", "9 mm = 0,9 cm und 4,8 − 0,9 = 3,9", ["Wandle 9 mm in cm um."], 4.8 - 0.9],
        ]),
        A("Zeit", 7, "Eine Stunde hat 60 Minuten, nicht 100.", [
            ["Wie viele Minuten sind 2,5 Stunden?", "§150|min", "2 · 60 + 30 = 150", ["Eine halbe Stunde sind 30 Minuten."], 2.5 * 60],
            ["Wie viele Sekunden sind 3 min 20 s?", "§200|s", "3 · 60 + 20 = 200", ["3 Minuten sind 180 Sekunden."], 3 * 60 + 20],
            ["Ein Ausflug dauert von 7:48 Uhr bis 13:05 Uhr. Wie viele Minuten sind das?", "§317|min", "Von 7:48 bis 12:48 sind es 5 h = 300 min, bis 13:05 noch 17, zusammen 317", ["Zähle zuerst die ganzen Stunden: 7:48, 8:48, …"], (13 * 60 + 5) - (7 * 60 + 48)],
            ["Welche Zeit ist am längsten?", ["*100 min", "1,5 h", "5000 s", "1 h 35 min"], "1,5 h sind 90 min, 5000 s sind etwa 83 min und 1 h 35 min sind 95 min.", ["Wandle alles in Minuten um."], 100 > max(90, 5000 / 60, 95)],
            ["Ein Film dauert 1 h 50 min. Mit Werbung sind es 2{1/4} Stunden. Wie lange dauert die Werbung?", "§25|min", "2{1/4} h sind 135 min, der Film hat 110 min: 135 − 110 = 25", ["Ein Viertel von einer Stunde sind 15 Minuten."], 135 - 110],
        ]),
        A("Quader und Würfel", 6, "Länge mal Breite mal Höhe. Alle drei brauchen dieselbe Einheit.", [
            [qa + "Wie groß ist das Volumen?", "§60|cm³", "5 · 3 · 4 = 60", ["Nimm alle drei Kanten mal."], 5 * 3 * 4],
            ["Ein Würfel hat 6 cm lange Kanten. Wie groß ist sein Volumen?", "§216|cm³", "6 · 6 · 6 = 36 · 6 = 216", ["6 · 6 = 36. Und noch einmal mal 6?"], 6**3],
            ["Ein Quader hat das Volumen 72 cm³. Er ist 6 cm lang und 4 cm breit. Wie hoch ist er?", "§3|cm", "6 · 4 = 24 und 72 : 24 = 3", ["Rechne zuerst 6 · 4."], 72 / (6 * 4)],
            ["Ein Würfel hat das Volumen 64 cm³. Wie lang ist eine Kante?", "§4|cm", "4 · 4 · 4 = 64", ["Probiere 3 · 3 · 3 und 4 · 4 · 4."], 4],
            ["Ein Quader ist 20 cm lang, 5 cm breit und 30 mm hoch. Wie groß ist sein Volumen?", "§300|cm³", "30 mm = 3 cm, also 20 · 5 · 3 = 300", ["Wandle 30 mm in cm um."], 20 * 5 * 3],
        ]),
        A("Einheiten für Flächen und Volumen", 8, "Zähle, wie oft du zur nächsten Einheit gehst.", [
            ["Wandle um: $3 dm³ = ☐ cm³$", "§3000", "3 · 1000 = 3000", ["Bei Volumen ist es der Faktor 1000."], 3 * 1000],
            ["Wandle um: $4500 cm³ = ☐ l$", "§4,5", "4500 : 1000 = 4,5 dm³, und 1 dm³ ist 1 l", ["1 l = 1 dm³ = 1000 cm³"], 4500 / 1000],
            ["Wandle um: $2,5 m³ = ☐ l$", "§2500", "2,5 · 1000 = 2500", ["In 1 m³ passen 1000 l."], 2.5 * 1000],
            ["Wandle um: $12 cm² = ☐ mm²$", "§1200", "12 · 100 = 1200", ["Das ist eine Fläche. Hier ist es der Faktor 100."], 12 * 100],
            ["Wandle um: $0,006 km = ☐ m$", "§6", "0,006 · 1000 = 6", ["1 km = 1000 m"], 0.006 * 1000],
            ["Was passt ungefähr in einen Würfel mit 10 cm langen Kanten?", ["*1 Liter Milch", "ein Fingerhut voll Wasser", "100 Liter Wasser", "ein Eimer voll Sand"], "10 cm · 10 cm · 10 cm = 1000 cm³ = 1 dm³ = 1 l", ["Wie viel sind 10 · 10 · 10 Kubikzentimeter?"], 10**3 == 1000],
        ]),
        A("Wasser im Becken", 8, "1 Liter sind 1000 cm³.", [
            [bk + "Wie viele Liter passen in das ganze Becken?", "§60|l", "50 · 30 · 40 = 60 000 cm³ = 60 l", ["Rechne zuerst das Volumen in cm³ aus.", "1000 cm³ sind 1 l."], 50 * 30 * 40 / 1000],
            [bk + "Du füllst 45 Liter hinein. Wie hoch steht das Wasser?", "§30|cm", "45 l = 45 000 cm³. Der Boden hat 50 · 30 = 1500 cm². 45 000 : 1500 = 30", ["Wie groß ist der Boden?", "45 l sind 45 000 cm³."], 45000 / (50 * 30)],
            [bk + "Du legst einen Stein ins Wasser. Das Wasser steigt um 2 cm. Wie groß ist das Volumen vom Stein?", "§3000|cm³", "50 · 30 · 2 = 3000", ["Der Stein verdrängt so viel Wasser, wie er selbst groß ist.", "Denk dir eine 2 cm hohe Schicht Wasser."], 50 * 30 * 2],
            ["In eine Kiste mit 6 dm Länge und 4 dm Breite kommen 60 dm³ Sand. Wie hoch liegt der Sand, wenn er glatt gestrichen ist?", "§2,5|dm", "6 · 4 = 24 und 60 : 24 = 2,5", ["Wie groß ist der Boden?"], 60 / (6 * 4)],
        ]),
        A("Zusammengesetzte Körper", 8, "Zerlege in Quader oder ergänze zu einem großen Quader.", [
            [lk + "Wie groß ist das Volumen vom unteren Quader? Er ist 6 cm breit.", "§36|cm³", "6 · 3 · 2 = 36", ["6 cm breit, 3 cm tief, 2 cm hoch"], 6 * 3 * 2],
            [lk + "Wie hoch ist der Quader, der links darauf steht?", "§3|cm", "5 − 2 = 3", ["Zusammen sind beide 5 cm hoch."], 5 - 2],
            [lk + "Wie groß ist das Volumen vom ganzen Körper?", "§54|cm³", "36 + 2 · 3 · 3 = 36 + 18 = 54", ["Der obere Quader ist 2 cm breit, 3 cm tief und 3 cm hoch."], flaeche(LF) * 3],
            [lk + "Lisa denkt sich einen großen Quader mit 6 cm, 3 cm und 5 cm. Wie viel muss sie davon abziehen?", "§36|cm³", "Rechts oben fehlt ein Quader mit 4 · 3 · 3 = 36", ["Was fehlt rechts oben? Wie breit und wie hoch ist das Stück?"], 6 * 3 * 5 - flaeche(LF) * 3],
            ["Ein Schwimmbecken ist 10 m lang und 4 m breit. Auf der einen Hälfte ist es 1 m tief, auf der anderen 2 m. Wie viel Wasser passt hinein?", "§60|m³", "5 · 4 · 1 + 5 · 4 · 2 = 20 + 40 = 60", ["Teile das Becken in zwei Quader, jeder ist 5 m lang."], 5 * 4 * 1 + 5 * 4 * 2],
        ]),
        A("Bauen mit Würfeln", 7, "Schau dir jeden Turm einzeln an, auch die hinten.", [
            [wb + "Aus wie vielen Würfeln besteht das Gebäude?", "§10", "Hinten 3 + 2 + 1 = 6, vorne 2 + 1 + 1 = 4, zusammen 10", ["Zähle die hintere und die vordere Reihe getrennt."], W1],
            [wb + "Das Gebäude soll zu einem Quader werden: 3 breit, 2 tief und 3 hoch. Wie viele Würfel fehlen?", "§8", "Der Quader hat 3 · 2 · 3 = 18 Würfel. 18 − 10 = 8", ["Aus wie vielen Würfeln besteht der fertige Quader?"], 3 * 2 * 3 - W1],
            [wb + "Jeder Würfel hat 2 cm lange Kanten. Wie groß ist das Volumen vom Gebäude?", "§80|cm³", "Ein Würfel hat 2 · 2 · 2 = 8 cm³. 10 · 8 = 80", ["Wie groß ist ein einzelner Würfel?"], W1 * 2**3],
            ["Aus 27 kleinen Würfeln wird ein großer gebaut. Wie viele kleine Würfel sieht man von außen gar nicht?", "§1", "Der große Würfel ist 3 breit, 3 tief und 3 hoch. Nur der 1 in der Mitte ist ganz verdeckt.", ["3 · 3 · 3 = 27. Welcher Würfel liegt ganz innen?"], (3 - 2) ** 3],
        ]),
        A("Kisten packen", 9, "Überlege für jede Richtung: Wie viele passen nebeneinander?", [
            ["Ein Karton ist 12 cm lang, 9 cm breit und 6 cm hoch. Wie viele Würfel mit 3 cm langen Kanten passen hinein?", "§24", "4 in die Länge, 3 in die Breite, 2 in die Höhe: 4 · 3 · 2 = 24", ["12 : 3 = 4. Und in den anderen Richtungen?"], (12 // 3) * (9 // 3) * (6 // 3)],
            ["Eine Schachtel ist 14 cm lang, 8 cm breit und 9 cm hoch. Es kommen Würfel mit 4 cm langen Kanten hinein. Wie viele ganze Würfel passen?", "§12", "3 in die Länge, 2 in die Breite, 2 in die Höhe: 3 · 2 · 2 = 12", ["14 : 4 ist nicht ganz 4. Es passen also nur 3 ganze Würfel."], (14 // 4) * (8 // 4) * (9 // 4)],
            ["Die Schachtel aus der letzten Aufgabe hat ein Volumen von 1008 cm³. Wie viel Platz bleibt neben den 12 Würfeln frei?", "§240|cm³", "Ein Würfel hat 64 cm³. 12 · 64 = 768 und 1008 − 768 = 240", ["Wie groß sind alle 12 Würfel zusammen?"], 14 * 8 * 9 - 12 * 4**3],
            ["Eine Firma packt Päckchen mit 5 cm, 5 cm und 4 cm in Kartons mit 20 cm, 15 cm und 12 cm. Wie viele passen höchstens hinein?", "§36", "20 : 5 = 4, 15 : 5 = 3 und 12 : 4 = 3. 4 · 3 · 3 = 36", ["Stell die Päckchen so, dass die 4 cm in die Höhe gehen."], 4 * 3 * 3],
        ]),
        A("Füllen und schätzen", 9, "Schreib auf, was in einer Stunde, in einer Minute oder an einem Tag passiert.", [
            ["Ein Becken ist 8 m lang, 5 m breit und 1,5 m tief. In jeder Stunde laufen 4 m³ Wasser hinein. Nach wie vielen Stunden ist es voll?", "§15|h", "8 · 5 · 1,5 = 60 m³ und 60 : 4 = 15", ["Wie viel passt in das ganze Becken?"], 8 * 5 * 1.5 / 4],
            ["In einer Regentonne sind 30 Liter. Das ist {1/4} von dem, was hineinpasst. Jede Minute kommen 3 Liter dazu. Nach wie vielen Minuten ist sie voll?", "§30|min", "Voll sind es 120 l. Es fehlen 90 l, und 90 : 3 = 30", ["Wie viel passt insgesamt hinein?", "Wie viel fehlt noch?"], (30 * 4 - 30) / 3],
            ["Ein Wasserhahn tropft. In jeder Minute sind das 5 ml. Wie viele Liter sind es an einem Tag?", "§7,2|l", "24 · 60 = 1440 Minuten, 1440 · 5 = 7200 ml = 7,2 l", ["Wie viele Minuten hat ein Tag?"], 24 * 60 * 5 / 1000],
            ["Eine Uhr geht jeden Tag 15 Sekunden vor. Um wie viele Minuten geht sie nach 4 Wochen falsch?", "§7|min", "28 · 15 = 420 s und 420 : 60 = 7", ["4 Wochen sind 28 Tage."], 28 * 15 / 60],
            [ct + "Der Mann ist ungefähr 1,80 m groß, der Container etwa so tief wie hoch. Wie viel passt ungefähr hinein?", ["*35 m³", "3,5 m³", "350 m³", "3500 m³"], "Der Container ist ungefähr 6 m lang, 2,4 m breit und 2,4 m hoch: 6 · 2,4 · 2,4 ist etwa 35 m³.", ["Wie oft passt der Mann in die Länge vom Container? Wie hoch ist der Container?"], abs(6 * 2.4 * 2.4 - 35) < 1],
        ]),
        A("Netz und Oberfläche", 9, "Die Oberfläche besteht aus sechs Flächen. Je zwei davon sind gleich.", [
            [nz + "Das ist das Netz von einem Quader. Wie groß ist sein Volumen?", "§40|cm³", "Der Quader ist 5 cm lang, 4 cm breit und 2 cm hoch: 5 · 4 · 2 = 40", ["Falte das Netz in Gedanken zusammen. Wie hoch wird der Quader?"], 5 * 4 * 2],
            [nz + "Wie groß ist seine Oberfläche?", "§76|cm²", "2 · (5 · 4 + 5 · 2 + 4 · 2) = 2 · 38 = 76", ["Es gibt zwei Flächen mit 5 · 4, zwei mit 5 · 2 und zwei mit 4 · 2."], 2 * (5 * 4 + 5 * 2 + 4 * 2)],
            ["Ein Würfel hat die Oberfläche 54 cm². Wie groß ist sein Volumen?", "§27|cm³", "Eine Fläche hat 54 : 6 = 9 cm², also ist die Kante 3 cm lang. 3 · 3 · 3 = 27", ["Ein Würfel hat sechs gleiche Flächen. Wie groß ist eine?"], 3**3],
            ["Alle Kanten von einem Würfel werden doppelt so lang. Was passiert mit dem Volumen?", ["*Es wird achtmal so groß.", "Es wird doppelt so groß.", "Es wird viermal so groß.", "Es wird sechsmal so groß."], "Zum Beispiel 1 · 1 · 1 = 1 und 2 · 2 · 2 = 8", ["Probiere es mit 1 cm und 2 cm aus."], 2**3 == 8],
            ["Ein Würfel mit 6 cm langen Kanten und ein Quader haben das gleiche Volumen. Der Quader ist 9 cm lang und 8 cm breit. Wie hoch ist er?", "§3|cm", "6 · 6 · 6 = 216 und 9 · 8 = 72. 216 : 72 = 3", ["Wie groß ist der Würfel?"], 6**3 / (9 * 8)],
        ]),
    ],
)

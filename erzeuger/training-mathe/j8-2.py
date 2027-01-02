# Jahrgangsstufentest Mathematik 8 II/III, Kachel 2: Terme
from jst import *

HELL, GELB_, GRUEN_ = "#d3e9f1", "#fff3b8", "#dff0d0"

# ---------- Bilder ----------
f = Figur(-0.3, 6.3, -0.45, 5.2, u=46)
f.s((0, 0), (6, 0), (3, 5.2), zu=True, fill=GELB_)
f.t(0.85, 2.75, "2x", 25).t(5.15, 2.75, "2x", 25).t(3, -0.68, "x + 4", 25)
dreieck = f.bild("j8-2a", "Gleichschenkliges Dreieck: zwei Seiten sind 2x lang, die dritte x + 4")

f = Figur(-0.5, 7, -0.45, 3, u=46)
f.s((0, 0), (7, 0), (7, 3), (0, 3), zu=True, fill=HELL).t(3.5, -0.68, "3x", 25).t(-0.45, 1.35, "4", 25)
for S_, a in (((0, 0), 0), ((7, 0), 90), ((7, 3), 180), ((0, 3), 270)):
    f.recht(S_, a)
rechteck = f.bild("j8-2b", "Rechteck mit den Seitenlängen 3x und 4")

f = Figur(0, 4, -0.5, 4, u=46)
f.s((0, 0), (4, 0), (4, 4), (0, 4), zu=True, fill=GRUEN_).t(2, -0.72, "x + 2", 25)
for S_, a in (((0, 0), 0), ((4, 0), 90), ((4, 4), 180), ((0, 4), 270)):
    f.recht(S_, a)
for p, q in (((2, -0.12), (2, 0.12)), ((2, 3.88), (2, 4.12)), ((-0.12, 2), (0.12, 2)), ((3.88, 2), (4.12, 2))):
    f.s(p, q, w=3)
quadrat = f.bild("j8-2c", "Quadrat mit der Seitenlänge x + 2")

Q = lambda x, y, z: schraeg(x, y, z)  # noqa: E731
f = Figur(0, 8, 0, 5, u=40, rand=34)
E = [(0, 0, 0), (6, 0, 0), (6, 3, 0), (0, 3, 0), (0, 0, 3.6), (6, 0, 3.6), (6, 3, 3.6), (0, 3, 3.6)]
e = [Q(*p) for p in E]
f.s(e[0], e[1], e[5], e[4], zu=True, fill="#fff3b8").s(e[1], e[2], e[6], e[5], zu=True, fill="#f4dc8a").s(e[4], e[5], e[6], e[7], zu=True, fill="#fffbe6")
f.s(e[0], e[3], e[2], w=2.4, e=STRICH).s(e[3], e[7], w=2.4, e=STRICH)
f.t(3, -0.68, "2x", 25).t(7.05, 0.2, "x", 25).t(-0.45, 1.6, "5", 25)
quader = f.bild("j8-2d", "Quader mit den Kantenlängen 2x, x und 5")

t1 = wertetafel("j8-2e", [0, 1, 2, 3], [5, 7, 9, 11], "Wertetabelle: Für x gleich 0, 1, 2, 3 hat der Term die Werte 5, 7, 9, 11")
t2 = wertetafel("j8-2f", [-1, 0, 1, 2], [-4, -1, 2, 5], "Wertetabelle: Für x gleich −1, 0, 1, 2 hat der Term die Werte −4, −1, 2, 5")
t3 = wertetafel("j8-2g", [-2, -1, 0, 1, 2], [4, 1, 0, 1, 4], "Wertetabelle: Für x gleich −2, −1, 0, 1, 2 hat der Term die Werte 4, 1, 0, 1, 4")
t4 = wertetafel("j8-2h", [1, 2, 3, 4], [9, 8, 7, 6], "Wertetabelle: Für x gleich 1, 2, 3, 4 hat der Term die Werte 9, 8, 7, 6")
T1, T2 = lambda x: 2 * x + 5, lambda x: 3 * x - 1
assert [T1(x) for x in range(4)] == [5, 7, 9, 11] and [T2(x) for x in (-1, 0, 1, 2)] == [-4, -1, 2, 5]
assert [10 - x for x in (1, 2, 3, 4)] == [9, 8, 7, 6]


def schild():
    "Preistafel der Trampolinhalle"
    o = P("M92 250V300M308 250V300", "none", 12, "#8a5a34") + P("M26 24H374V252H26Z", "#1a6f8f", 4)
    o += P("M26 24H374V86H26Z", "#11181b", 4) + text(200, 64, "Trampolinhalle", 27, "#fff", halo="")
    for y, a, b in ((140, "Eintritt", "9 €"), (206, "jede Stunde", "4 €")):
        o += text(48, y, a, 25, "#fff", anchor=0, halo="") + text(352, y, b, 29, "#ffd21f", anchor=1, halo="")
    o += P("M48 162H352", "none", 2, "#ffffff88")
    return speicher("j8-2i", 400, 304, o, "Preistafel der Trampolinhalle: Eintritt 9 Euro, jede Stunde 4 Euro")


def kerze():
    "Kerze mit Maßpfeil 12 cm"
    o = P("M70 292H250V306H70Z", "#8a5a34", 3.5) + P("M112 74H208V292H112Z", "#ffe9a8", 4) + P("M112 88Q124 104 132 90T158 92T182 90T208 88", "none", 3, "#e3b84a")
    o += P("M160 74V56", "none", 4) + P("M160 14Q184 40 160 60Q136 40 160 14Z", "#ffb01f", 3.5) + P("M160 34Q170 46 160 56Q150 46 160 34Z", "#fff3b8", 0)
    o += P("M274 74V292M266 74H282M266 292H282", "none", 3) + text(292, 190, "12 cm", 21, anchor=0)
    return speicher("j8-2j", 380, 316, o, "Brennende Kerze, 12 cm hoch")


preise, kerzenbild = schild(), kerze()

kachel(
    "2-terme",
    titel="Terme",
    bild="bilder/mathe/ter7.svg",
    info="Zusammenfassen, einsetzen, aufstellen",
    material=OHNE,
    start="Terme zusammenfassen bringt im Test schnelle Punkte. Übe auch, Terme zu einer Tabelle oder einem Text zu finden.",
    videos=[
        ["Terme: Wiederholung", "Q0JpwJObtWA", "4:55"],
        ["Terme aufstellen", "vjOhmk8EYT0", "6:25"],
        ["Terme addieren und subtrahieren", "j7yC_zaCmLs", "4:52"],
        ["Terme multiplizieren", "OMsYpNfbvB4", "3:57"],
    ],
    wissen=dict(
        text=[
            "<b>Plus und Minus:</b> Nur Gleichartiges darfst du zusammenfassen. 7x + 2x = 9x, aber 7x + 2 bleibt stehen.",
            "<b>Achtung:</b> x ist dasselbe wie 1x. Also 6x − x = 5x.",
            "<b>Mal und Geteilt:</b> Rechne mit den Zahlen und mit den Variablen getrennt. 2x · 5x = 10x^2 und 12x^3 : (4x) = 3x^2",
            "<b>Punkt vor Strich</b> gilt auch bei Termen. 10x − x · 3 = 10x − 3x = 7x",
            "<b>Klammer auflösen:</b> Jedes Glied in der Klammer wird multipliziert. 2 · (x + 6) = 2x + 12",
            "<b>Gleichwertig</b> sind zwei Terme, wenn sie für jede Zahl denselben Wert haben. Mit einer einzigen Zahl kannst du zeigen, dass sie es nicht sind.",
        ],
    ),
    reihen=[
        A("Zusammenfassen", 7, "", schritte=[
            S("ordnen", "Was ist gleichartig?", "Nur gleichartige Glieder darfst du zusammenfassen. Sortiere zuerst.", ["Rechne aus, wenn zwei Dinge malgenommen werden: 2 · 3x = 6x"], gruppen=["x", "x^2", "Zahl"], dinge=[["5x", 0], ["0,5x^2", 1], ["−x", 0], ["7", 2], ["2 · 3x", 0], ["x · x", 1]]),
            T("Fasse so weit wie möglich zusammen.", [
                ["$7x + 4 + 2x$", "§term:9x+4", "7x + 2x = 9x. Die 4 bleibt stehen: 9x + 4", ["Welche Glieder haben ein x?"], lambda x: 7 * x + 4 + 2 * x],
                ["$8x − 3 − 3x + 7$", "§term:5x+4", "8x − 3x = 5x und −3 + 7 = 4, also 5x + 4", ["Das Zeichen vor dem Glied gehört dazu.", "8x − 3x und −3 + 7"], lambda x: 8 * x - 3 - 3 * x + 7],
                ["$5x^2 + 8x + 3x^2$", "§term:8x²+8x", "5x^2 + 3x^2 = 8x^2. Mit 8x geht es nicht weiter: 8x^2 + 8x", ["x und x^2 sind nicht gleichartig."], lambda x: 5 * x * x + 8 * x + 3 * x * x],
                ["$6x − x − 2x$", "§term:3x", "6x − 1x − 2x = 3x", ["x ist dasselbe wie 1x."], lambda x: 6 * x - x - 2 * x],
                ["$3x + 10 − 7x$", "§term:-4x+10", "3x − 7x = −4x, also −4x + 10", ["3 − 7 ist negativ."], lambda x: 3 * x + 10 - 7 * x],
            ]),
        ]),
        A("Malnehmen und teilen", 6, "Rechne mit den Zahlen und mit den Variablen getrennt.", [
            ["Vereinfache: $4 · 3x$", "§term:12x", "4 · 3 = 12, also 12x", ["Multipliziere nur die Zahlen."], lambda x: 4 * 3 * x],
            ["Vereinfache: $2x · 5x$", "§term:10x²", "2 · 5 = 10 und x · x = x^2, also 10x^2", ["Was ist x · x?"], lambda x: 2 * x * 5 * x],
            ["Vereinfache: $18x : 6$", "§term:3x", "18 : 6 = 3, also 3x", ["Teile nur die Zahl vor dem x."], lambda x: 18 * x / 6],
            ["Welcher Exponent fehlt? $x^2 · x^3 = x^☐$", "§5", "Gleiche Basis: 2 + 3 = 5, also x^5", ["x · x mal x · x · x"], 2 + 3],
            ["Vereinfache: $12x^3 : (4x)$", "§term:3x²", "12 : 4 = 3 und x^3 : x = x^2, also 3x^2", ["12 : 4 und x^3 : x"], lambda x: 12 * x**3 / (4 * x)],
        ]),
        A("Zahlen einsetzen", 7, "Schreib die Zahl an die Stelle von x. Negative Zahlen bekommen eine Klammer.", [
            ["Berechne den Wert für x = 5: $4x − 3$", "§17", "4 · 5 − 3 = 20 − 3 = 17", ["4x heißt 4 · x."], 4 * 5 - 3],
            ["Berechne den Wert für x = −4: $2x + 9$", "§1", "2 · (−4) + 9 = −8 + 9 = 1", ["2 · (−4) = −8"], 2 * -4 + 9],
            ["Berechne den Wert für x = 3: $x^2 + x$", "§12", "3^2 + 3 = 9 + 3 = 12", ["Setz für beide x die 3 ein."], 3**2 + 3],
            ["Berechne den Wert für x = −6: $7x − 2x$", "§-30", "Zuerst zusammenfassen: 7x − 2x = 5x. Dann 5 · (−6) = −30", ["Fasse den Term zuerst zusammen, dann rechnest du nur einmal."], 7 * -6 - 2 * -6],
            [quader + "Alle Längen sind in cm angegeben. Wie groß ist das Volumen für x = 3?", "§90|cm³", "Die Kanten sind 6 cm, 3 cm und 5 cm lang: 6 · 3 · 5 = 90", ["Rechne zuerst die Länge 2x aus.", "Volumen = Länge mal Breite mal Höhe"], 2 * 3 * 3 * 5],
        ]),
        A("Umfang und Flächeninhalt", 8, "Stell den Term auf und fasse ihn so weit wie möglich zusammen.", [
            [dreieck + "Gib einen Term für den Umfang an.", "§term:5x+4", "2x + 2x + x + 4 = 5x + 4", ["Umfang: alle Seiten zusammenzählen"], lambda x: 2 * x + 2 * x + x + 4],
            [dreieck + "Wie lang ist der Umfang für x = 6 cm?", "§34|cm", "5 · 6 + 4 = 34", ["Setz 6 in deinen Term 5x + 4 ein."], 5 * 6 + 4],
            [rechteck + "Gib einen Term für den Flächeninhalt an.", "§term:12x", "Länge mal Breite: 3x · 4 = 12x", ["Flächeninhalt vom Rechteck: Länge mal Breite"], lambda x: 3 * x * 4],
            [rechteck + "Gib einen Term für den Umfang an.", "§term:6x+8", "2 · 3x + 2 · 4 = 6x + 8", ["Jede Seite kommt zweimal vor."], lambda x: 2 * 3 * x + 2 * 4],
            [quadrat + "Gib einen Term für den Umfang an. Löse die Klammer auf.", "§term:4x+8", "4 · (x + 2) = 4x + 8", ["Alle vier Seiten sind gleich lang: 4 · (x + 2)"], lambda x: 4 * (x + 2)],
        ]),
        A("Terme und Tabellen", 9, "", schritte=[
            T("Welcher Term passt zur Wertetabelle? Setz zur Probe zwei Zahlen ein.", [
                [t1 + "Gib den Term an.", "§term:2x+5", "Für x = 0 ist der Wert 5. Wird x um 1 größer, wird der Wert um 2 größer: 2x + 5", ["Der Wert für x = 0 ist die Zahl ohne x.", "Um wie viel wächst der Wert von Spalte zu Spalte?"], lambda x: 2 * x + 5],
                [t2 + "Gib den Term an.", "§term:3x-1", "Für x = 0 ist der Wert −1. Von Spalte zu Spalte kommen 3 dazu: 3x − 1", ["Such zuerst die Spalte mit x = 0."], lambda x: 3 * x - 1],
                [t3 + "Welcher Term passt?", ["*x^2", "2x", "x + 2", "−2x"], "(−2)^2 = 4, (−1)^2 = 1, 0^2 = 0, 1^2 = 1, 2^2 = 4", ["−2 und 2 haben denselben Wert. Bei welchem Term fällt das Minus weg?"], [x * x for x in (-2, -1, 0, 1, 2)] == [4, 1, 0, 1, 4]],
                [t4 + "Gib den Term an.", "§term:10-x", "x und der Wert ergeben zusammen immer 10, also 10 − x", ["Zähle x und den Wert darunter zusammen."], lambda x: 10 - x],
            ]),
            S("tabelle", "Tabelle ausfüllen", "Setz die Zahlen für x ein und rechne aus.", ["x = −1: (−1)^2 − 2 · (−1) = 1 + 2"], kopf=["x", "−1", "0", "1", "4"], zeilen=[["x^2 − 2x", "[[3]]", "[[0]]", "[[−1]]", "[[8]]"]]),
        ]),
        A("Klammern auflösen", 7, "Die Zahl vor der Klammer gehört zu jedem Glied in der Klammer.", [
            ["Löse die Klammer auf: $3 · (x + 5)$", "§term:3x+15", "3 · x + 3 · 5 = 3x + 15", ["3 · x und 3 · 5"], lambda x: 3 * (x + 5)],
            ["Vereinfache: $3 · (2 − x) + 5x$", "§term:2x+6", "6 − 3x + 5x = 2x + 6", ["Zuerst die Klammer: 3 · 2 − 3 · x", "Dann zusammenfassen: −3x + 5x"], lambda x: 3 * (2 - x) + 5 * x],
            ["Vereinfache: $4 · (x − 2) + x$", "§term:5x-8", "4x − 8 + x = 5x − 8", ["4 · x und 4 · 2"], lambda x: 4 * (x - 2) + x],
            ["Löse die Klammer auf: $5 · (2a + 3b)$", "§term:10a+15b", "5 · 2a + 5 · 3b = 10a + 15b", ["a und b sind nicht gleichartig. Beide bleiben stehen."], lambda a, b: 5 * (2 * a + 3 * b)],
            ["Löse die Klammer auf: $6 · ({1/2}x + 1)$", "§term:3x+6", "6 · {1/2}x = 3x und 6 · 1 = 6, also 3x + 6", ["Die Hälfte von 6x ist 3x."], lambda x: 6 * (x / 2 + 1)],
        ]),
        A("Terme mit Potenzen", 7, "Zuerst Mal und Geteilt, dann Plus und Minus. Auf der Tastatur schreibst du x^2 als x&#94;2 und x^3 als x&#94;3.", [
            ["Vereinfache: $10x^2 − 3x^2$", "§term:7x²", "10 − 3 = 7, also 7x^2", ["Beide Glieder haben x^2. Sie sind gleichartig."], lambda x: 7 * x * x],
            ["Vereinfache: $x^2 · x + 4x^3$", "§term:5x³", "x^2 · x = x^3, dann 1x^3 + 4x^3 = 5x^3", ["Punkt vor Strich: Was ist x^2 · x?"], lambda x: x * x * x + 4 * x**3],
            ["Vereinfache: $3x · 2x + x^2$", "§term:7x²", "3x · 2x = 6x^2, dann 6x^2 + 1x^2 = 7x^2", ["3x · 2x = 6x^2"], lambda x: 3 * x * 2 * x + x * x],
            ["Vereinfache: $5x^2 · 2x : x$", "§term:10x²", "5x^2 · 2x = 10x^3 und 10x^3 : x = 10x^2", ["Rechne von links nach rechts.", "x^2 · x : x = x^2"], lambda x: 5 * x * x * 2 * x / x],
            ["Vereinfache: $x · x^2 + 2$", "§term:x³+2", "x · x^2 = x^3. Die 2 bleibt stehen: x^3 + 2", ["x^3 und 2 sind nicht gleichartig."], lambda x: x * x * x + 2],
        ]),
        A("Fehler finden", 8, "Hier hat jeder einen Fehler gemacht.", [
            ["So rechnet Paul. Was hat er übersehen? $10x − x · 3 = 9x · 3 = 27x$", ["*Punkt vor Strich: Zuerst kommt x · 3.", "x · 3 ist dasselbe wie x^3.", "10x − x ist 10 und nicht 9x."], "Zuerst x · 3 = 3x, dann erst die Subtraktion.", ["Was kommt zuerst: Minus oder Mal?"], True],
            ["Wie heißt das richtige Ergebnis? $10x − x · 3$", "§term:7x", "10x − 3x = 7x", ["x · 3 = 3x"], lambda x: 10 * x - x * 3],
            ["Ella behauptet: 4x + 3 ist dasselbe wie 7x. Prüfe mit x = 2. Welchen Wert hat 4x + 3?", "§11", "4 · 2 + 3 = 11. Aber 7 · 2 = 14. Die Terme sind also nicht gleichwertig.", ["Setz 2 ein: 4 · 2 + 3"], 4 * 2 + 3],
            ["So rechnet Can. Wie heißt das richtige Ergebnis? $2 · (x + 6) = 2x + 6$", "§term:2x+12", "Auch die 6 wird verdoppelt: 2x + 12", ["Was passiert mit der 6?"], lambda x: 2 * (x + 6)],
            ["So rechnet Ida. Wie heißt das richtige Ergebnis? $3x · 2x = 6x$", "§term:6x²", "x · x = x^2, also 6x^2", ["Wie oft steht x in der Rechnung?"], lambda x: 3 * x * 2 * x],
        ]),
        A("Was gilt immer?", 9, "Hier geht es nicht um eine bestimmte Zahl. Überlege, was für alle Zahlen gilt.", [
            ["Welcher Term hat nie einen negativen Wert?", ["*(x − 5)^2", "x^2 − 5", "x − 5", "−x^2"], "Ein Quadrat ist nie negativ. Es ist 0 oder größer.", ["Setz 0 und 1 ein. Welche Terme fallen weg?"], all((x / 10 - 5) ** 2 >= 0 for x in range(-200, 200))],
            ["Welchen kleinsten Wert kann der Term haben? $(x − 3)^2 + 2$", "§2", "Das Quadrat ist mindestens 0, nämlich für x = 3. Dann ist der Wert 0 + 2 = 2", ["Welchen kleinsten Wert hat ein Quadrat?"], min((x / 10 - 3) ** 2 + 2 for x in range(-100, 100))],
            ["Für welche Zahl x hat der Term den Wert 0? $(x + 4)^2$", "§-4", "Die Klammer muss 0 sein: −4 + 4 = 0, also x = −4", ["Wann ist x + 4 = 0?"], -4],
            ["Welcher Term ist gleichwertig zu 6x?", ["*x + 2x + 3x", "x · 2 · 3x", "x + 6", "x^6"], "x + 2x + 3x = 6x. Dagegen ist x · 2 · 3x = 6x^2.", ["Fasse jeden Term zusammen."], all(x + 2 * x + 3 * x == 6 * x and x * 2 * 3 * x != 6 * x for x in (2, 5, -3))],
            ["Warum sind diese Terme gleichwertig? $2 · (x + 3)$ $2x + 6$", ["*Sie haben für jede Zahl denselben Wert.", "Sie haben für x = 0 denselben Wert.", "In beiden kommen x und 2 vor."], "Löst du die Klammer auf, steht beide Male 2x + 6 da. Deshalb stimmt der Wert für jede Zahl überein. Eine einzige Zahl reicht als Begründung nicht.", ["x + 6 und 6 haben für x = 0 auch denselben Wert. Sind sie gleichwertig?"], True],
        ]),
        A("Terme aufstellen", 9, "Überlege zuerst: Was kommt nur einmal vor? Was kommt x-mal vor?", [
            [preise + "Gib einen Term an: Wie viel Euro kosten x Stunden mit Eintritt?", "§term:4x+9", "x-mal 4 € und einmal 9 €: 4x + 9", ["Was kosten 2 Stunden? 2 · 4 + 9"], lambda x: 4 * x + 9],
            [kerzenbild + "Jede Stunde brennt die Kerze 2 cm ab. Gib einen Term an: Wie viele Zentimeter hoch ist sie nach x Stunden?", "§term:12-2x", "Nach x Stunden fehlen 2x cm: 12 − 2x", ["Wie hoch ist sie nach 1 Stunde? Und nach 2 Stunden?"], lambda x: 12 - 2 * x],
            ["Schreib als Term: Multipliziere eine Zahl x mit 5 und subtrahiere dann 4.", "§term:5x-4", "Das Fünffache von x ist 5x. Dann 4 abziehen: 5x − 4", ["Geh der Reihe nach: zuerst mal 5, dann minus 4."], lambda x: 5 * x - 4],
            ["Ein Handyvertrag kostet einmalig 25 € und dann 10 € im Monat. Gib einen Term an: Wie viel Euro sind das nach x Monaten?", "§term:10x+25", "x-mal 10 € und einmal 25 €: 10x + 25", ["Was zahlst du nur einmal?"], lambda x: 10 * x + 25],
            ["Ein Handyvertrag kostet einmalig 25 € und dann 10 € im Monat. Wie viel Euro sind das nach einem Jahr?", "§145|€", "10 · 12 + 25 = 120 + 25 = 145", ["Ein Jahr hat 12 Monate. Setz 12 in 10x + 25 ein."], 10 * 12 + 25],
        ]),
    ],
)

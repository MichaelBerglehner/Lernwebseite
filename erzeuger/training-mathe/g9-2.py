# Grundwissentest Mathematik 9, Kachel 2: Terme und Extremwerte
from grund import *

HELL, GELB_, GRUEN_, ROT_ = "#d3e9f1", "#fff3b8", "#dff0d0", "#f8d5d0"


# ---------- Bilder ----------
def felder(name, breit, hoch, namen_x, namen_y, innen, alt, u=46):
    "Rechteck aus vier Feldern. breit, hoch: Maße der Teile in cm, innen: Namen in den Feldern [oben links, oben rechts, unten links, unten rechts]"
    (a, b), (c, d) = breit, hoch
    f = Figur(-0.55, a + b, 0, c + d + 0.35, u=u)
    for x, y, w, h, farbe in ((0, d, a, c, HELL), (a, d, b, c, GELB_), (0, 0, a, d, GRUEN_), (a, 0, b, d, ROT_)):
        f.s((x, y), (x + w, y), (x + w, y + h), (x, y + h), zu=True, fill=farbe)
    f.t(a / 2, c + d + 0.17, namen_x[0], 25).t(a + b / 2, c + d + 0.17, namen_x[1], 25).t(-0.35, d + c / 2 - 0.16, namen_y[0], 25).t(-0.35, d / 2 - 0.16, namen_y[1], 25)
    for t_, x, y in zip(innen, (a / 2, a + b / 2, a / 2, a + b / 2), (d + c / 2, d + c / 2, d / 2, d / 2)):
        f.t(x, y - 0.18, t_, 26)
    return f.bild(name, alt)


r1 = felder("g9-2a", (3.2, 1.9), (2.6, 1.5), ("x", "5"), ("x", "3"), ("A", "B", "C", "D"), "Großes Rechteck aus vier Feldern. Oben stehen die Längen x und 5, links x und 3. Feld A: x mal x, Feld B: 5 mal x, Feld C: x mal 3, Feld D: 5 mal 3.")

# Winkelform: großes Rechteck ohne Ecke, maßstäblich für x = 3
f = Figur(-0.9, 9.9, -0.9, 6.9, u=33)
f.s((0, 0), (9, 0), (9, 4), (3, 4), (3, 6), (0, 6), zu=True, fill=HELL)
f.t(4.5, -0.95, "3x", 25).t(-0.62, 2.75, "2x", 25).t(9.5, 1.75, "4", 25).t(1.5, 6.25, "x", 25)
l1 = f.bild("g9-2b", "Fläche in L-Form. Unten ist sie 3x lang, links 2x hoch, rechts 4 hoch, oben x breit.")

# Quadratische Wiese mit Weg
f = Figur(-0.2, 5, -0.5, 4, u=46)
f.s((0, 0), (4, 0), (4, 4), (0, 4), zu=True, fill="#e6d9bf").s((0.6, 0.6), (3.4, 0.6), (3.4, 3.4), (0.6, 3.4), zu=True, fill="#cfe8b4")
f.t(2, 1.85, "Wiese", 23).t(2, 0.19, "Weg", 19).t(2, -0.66, "x", 25)
f.s((3.4, 2), (4, 2), w=3, c=ROT).t(4.58, 1.85, "1 m", 22, ROT)
w1 = f.bild("g9-2c", "Quadratische Wiese, rundherum ein Weg. Der Weg gehört zum großen Quadrat mit der Seitenlänge x. Er ist überall 1 m breit.")


def zaun():
    "Rechteckiges Beet an einer Hauswand, von oben"
    o = P("M20 20H420V62H20Z", "#c98f6b", 4) + text(220, 49, "Hauswand", 22, "#fff", halo="")
    o += P("M92 62H348V206H92Z", "#cfe8b4", 0) + P("M92 62V206H348V62", "none", 6, "#8a5a34")
    o += text(220, 142, "Hühner", 25) + text(70, 142, "x", 27) + text(370, 142, "x", 27) + text(220, 236, "20 − 2x", 27)
    return speicher("g9-2d", 440, 252, o, "Auslauf an einer Hauswand, von oben gesehen. Zwei Seiten sind x lang, die Seite gegenüber der Wand ist 20 − 2x lang. An der Wand steht kein Zaun.")


z1 = zaun()
t1 = wertetafel("g9-2e", [1, 2, 3, 4, 5], [13, 7, 5, 7, 13], "Wertetabelle: Für x gleich 1, 2, 3, 4, 5 hat der Term die Werte 13, 7, 5, 7, 13")
assert [2 * (x - 3) ** 2 + 5 for x in (1, 2, 3, 4, 5)] == [13, 7, 5, 7, 13]

X = (-3, -1, 0, 1, 2, 5, 7.5)


def gl(f, g):
    "Sind zwei Terme gleichwertig? Probe mit mehreren Zahlen"
    return all(abs(f(x) - g(x)) < 1e-9 for x in X)


def gl2(f, g):
    return all(abs(f(x, y) - g(x, y)) < 1e-9 for x in X for y in (-2, 1, 4))


kachel(
    "gwt-9/2-terme",
    titel="Terme und Extremwerte",
    bild="bilder/mathe/ter8.svg",
    info="Klammern, Binome, größter Wert",
    material=OHNE,
    start="Aus diesem Thema kommen in jedem Test vier bis fünf Punkte. Mit den binomischen Formeln bist du besonders schnell.",
    videos=[
        ["Terme: Wiederholung", "LikaYYAX7BY", "4:42"],
        ["Terme mit Klammern", "XhlLANcFwqE", "5:18"],
        ["Ausmultiplizieren und Ausklammern", "0E96VJIt40U", "6:08"],
        ["Summe mal Summe", "_58pOe_vIv4", "3:56"],
        ["Binomische Formeln", "Y60_MhDVxfo", "4:50"],
        ["Binomische Formeln rückwärts", "n7lS8dzP-0w", "3:46"],
        ["Extremwerte", "hOg17k8VrQ8", "6:56"],
    ],
    wissen=dict(
        text=[
            "<b>Ausmultiplizieren:</b> Jedes Glied in der Klammer wird multipliziert. Steht ein Minus davor, drehen sich alle Zeichen um: −2 · (x − 3) = −2x + 6",
            "<b>Ausklammern:</b> Such, was in jedem Glied steckt: 6x^2 + 9x = 3x · (2x + 3). Mach die Probe durch Ausmultiplizieren.",
            "<b>Summe mal Summe:</b> jedes mit jedem. (x + 2) · (x + 5) = x^2 + 5x + 2x + 10 = x^2 + 7x + 10",
            "<b>Binomische Formeln:</b> (a + b)^2 = a^2 + 2ab + b^2, (a − b)^2 = a^2 − 2ab + b^2 und (a + b) · (a − b) = a^2 − b^2",
            "<b>Extremwert ablesen:</b> T(x) = 3(x − 4)^2 + 7. Die Klammer wird 0 für x = 4. Dort ist der Extremwert 7.",
            "<b>Kleinster oder größter Wert?</b> Steht Plus vor der Klammer, ist es ein Minimum. Steht Minus davor, ist es ein Maximum.",
        ],
    ),
    reihen=[
        A("Klammern auflösen", 6, "Multipliziere jedes Glied in der Klammer. Achte auf ein Minus davor.", [
            ["Löse die Klammer auf. $4 · (x + 3)$", "§term:4x+12", "4 · x + 4 · 3 = 4x + 12", ["Nimm beide Glieder in der Klammer mit 4 mal."], lambda x: 4 * (x + 3)],
            ["Löse die Klammer auf. $−2 · (x − 7)$", "§term:-2x+14", "−2 · x − 2 · (−7) = −2x + 14", ["Minus mal Minus ergibt Plus."], lambda x: -2 * (x - 7)],
            ["Löse die Klammer auf. $3x · (x − 2)$", "§term:3x²-6x", "3x · x − 3x · 2 = 3x^2 − 6x", ["x · x = x^2"], lambda x: 3 * x * (x - 2)],
            ["Löse auf und fasse zusammen. $9x − (4x − 5)$", "§term:5x+5", "9x − 4x + 5 = 5x + 5", ["Das Minus dreht beide Zeichen in der Klammer um."], lambda x: 9 * x - (4 * x - 5)],
            ["Löse auf und fasse zusammen. $2x · (x + 3) − 6x$", "§term:2x²", "2x^2 + 6x − 6x = 2x^2", ["Löse zuerst die Klammer auf: 2x · x und 2x · 3"], lambda x: 2 * x * (x + 3) - 6 * x],
        ]),
        A("Ausklammern", 7, "Such die größte Zahl und die Variablen, die in jedem Glied stecken.", [
            ["Was gehört in das Kästchen? $8x + 12 = 4 · (2x + ☐)$", "§3", "12 : 4 = 3", ["Womit musst du 4 malnehmen, damit 12 herauskommt?"], 12 / 4],
            ["Was gehört in die Klammer? $5x^2 − 15x = 5x · (☐)$", "§term:x-3", "5x^2 : 5x = x und 15x : 5x = 3, also x − 3", ["Teile jedes Glied durch 5x."], lambda x: (5 * x * x - 15 * x) / (5 * x)],
            ["Klammere so viel wie möglich aus. $6a^{2}b − 9ab^2$", ["*3ab · (2a − 3b)", "3a · (2ab − 3b^2)", "ab · (6a − 9b)", "3ab · (2a − 9b)"], "3ab · 2a = 6a^{2}b und 3ab · 3b = 9ab^2. In der Klammer steckt nichts Gemeinsames mehr.", ["6 und 9 haben den Teiler 3. Welche Variablen stecken in beiden Gliedern?"], gl2(lambda a, b: 6 * a * a * b - 9 * a * b * b, lambda a, b: 3 * a * b * (2 * a - 3 * b))],
            ["Was gehört in die Klammer? $4x^3 − 2x^2 + 2x = 2x · (☐)$", "§term:2x²-x+1", "4x^3 : 2x = 2x^2, 2x^2 : 2x = x und 2x : 2x = 1", ["Auch das letzte Glied lässt etwas zurück: 2x : 2x = 1"], lambda x: (4 * x**3 - 2 * x * x + 2 * x) / (2 * x)],
            ["Klammere −3 aus. $−3x^2 + 6x − 12$", ["*−3 · (x^2 − 2x + 4)", "−3 · (x^2 + 2x − 4)", "−3 · (x^2 − 2x − 4)", "−3 · (x^2 + 2x + 4)"], "−3 · x^2 = −3x^2, −3 · (−2x) = 6x und −3 · 4 = −12", ["Beim Ausklammern von −3 dreht sich jedes Vorzeichen um."], gl(lambda x: -3 * x * x + 6 * x - 12, lambda x: -3 * (x * x - 2 * x + 4))],
        ]),
        A("Summe mal Summe", 7, "Jedes Glied der ersten Klammer mal jedes Glied der zweiten.", [
            [r1 + "Welches Feld hat den Flächeninhalt 15?", ["A", "B", "C", "*D"], "Feld D ist 5 lang und 3 breit: 5 · 3 = 15", ["Welches Feld hat nur Zahlen an beiden Seiten?"], 5 * 3 == 15],
            [r1 + "Wie groß ist die ganze Fläche? Fasse zusammen.", "§term:x²+8x+15", "x^2 + 5x + 3x + 15 = x^2 + 8x + 15", ["Zähle die vier Felder zusammen: x · x, 5 · x, x · 3 und 5 · 3"], lambda x: (x + 5) * (x + 3)],
            ["Multipliziere aus. $(x + 4) · (x − 2)$", "§term:x²+2x-8", "x^2 − 2x + 4x − 8 = x^2 + 2x − 8", ["Vier Produkte: x · x, x · (−2), 4 · x und 4 · (−2)"], lambda x: (x + 4) * (x - 2)],
            ["Multipliziere aus. $(2x − 1) · (x + 6)$", "§term:2x²+11x-6", "2x^2 + 12x − x − 6 = 2x^2 + 11x − 6", ["2x · x, 2x · 6, −1 · x und −1 · 6"], lambda x: (2 * x - 1) * (x + 6)],
            ["Multipliziere aus. $(3 − x) · (x − 5)$", "§term:-x²+8x-15", "3x − 15 − x^2 + 5x = −x^2 + 8x − 15", ["−x · (−5) = 5x"], lambda x: (3 - x) * (x - 5)],
        ]),
        A("Binomische Formeln", 7, "", schritte=[
            S("paare", "Welche Terme sind gleich?", "Wähle zu jeder Klammer den passenden Term.", ["Plus in der Mitte: 1. Formel. Minus in der Mitte: 2. Formel. Kein Glied in der Mitte: 3. Formel."], paare=[["(x + 6)^2", "x² + 12x + 36"], ["(x − 6)^2", "x² − 12x + 36"], ["(x + 6) · (x − 6)", "x² − 36"]]),
            T("Rechne mit den binomischen Formeln.", [
                ["Multipliziere aus. $(x + 9)^2$", "§term:x²+18x+81", "x^2 + 2 · 9 · x + 81 = x^2 + 18x + 81", ["Vergiss das mittlere Glied nicht: 2 · x · 9"], lambda x: (x + 9) ** 2],
                ["Multipliziere aus. $(2x − 5)^2$", "§term:4x²-20x+25", "4x^2 − 2 · 2x · 5 + 25 = 4x^2 − 20x + 25", ["(2x)^2 = 4x^2", "Mitte: 2 · 2x · 5 = 20x"], lambda x: (2 * x - 5) ** 2],
                ["Multipliziere aus. $(3x + 4) · (3x − 4)$", "§term:9x²-16", "(3x)^2 − 4^2 = 9x^2 − 16", ["3. Formel: Das mittlere Glied fällt weg."], lambda x: (3 * x + 4) * (3 * x - 4)],
                ["Was fehlt? $(x − ☐)^2 = x^2 − 14x + 49$", "§7", "7 · 7 = 49 und 2 · 7 = 14", ["Welche Zahl ergibt mit sich selbst malgenommen 49?"], 7],
            ]),
        ]),
        A("Binome in langen Termen", 9, "Löse zuerst die Binome auf und setze sie in Klammern. Fasse dann zusammen.", [
            ["Fasse zusammen. $(x + 4)^2 − 8x$", "§term:x²+16", "x^2 + 8x + 16 − 8x = x^2 + 16", ["(x + 4)^2 = x^2 + 8x + 16"], lambda x: (x + 4) ** 2 - 8 * x],
            ["Fasse zusammen. $(3x − 1)^2 + 10x$", "§term:9x²+4x+1", "9x^2 − 6x + 1 + 10x = 9x^2 + 4x + 1", ["(3x − 1)^2 = 9x^2 − 6x + 1"], lambda x: (3 * x - 1) ** 2 + 10 * x],
            ["Fasse zusammen. $(x + 5)^2 + (x − 5) · (x + 5)$", "§term:2x²+10x", "x^2 + 10x + 25 + x^2 − 25 = 2x^2 + 10x", ["Zweimal binomisch: 1. Formel und 3. Formel"], lambda x: (x + 5) ** 2 + (x - 5) * (x + 5)],
            ["Fasse zusammen. $(2y + x) · (2y − x) + 3x^2$", ["*4y^2 + 2x^2", "4y^2 + 4x^2", "2y^2 + 2x^2", "4y^2 − 4x^2"], "4y^2 − x^2 + 3x^2 = 4y^2 + 2x^2", ["(2y)^2 = 4y^2"], gl2(lambda x, y: (2 * y + x) * (2 * y - x) + 3 * x * x, lambda x, y: 4 * y * y + 2 * x * x)],
            ["Fasse zusammen. $20 − (x − 4)^2$", "§term:-x²+8x+4", "20 − (x^2 − 8x + 16) = 20 − x^2 + 8x − 16 = −x^2 + 8x + 4", ["Setz das Binom zuerst in eine Klammer.", "Das Minus dreht alle drei Zeichen um."], lambda x: 20 - (x - 4) ** 2],
        ]),
        A("Extremwerte ablesen", 7, "Für welches x wird die Klammer 0? Dort ist der Extremwert.", [
            ["Wie groß ist der kleinste Wert dieses Terms? $T(x) = 2(x − 3)^2 + 5$", "§5", "Das Quadrat ist mindestens 0. Dann bleibt 5 übrig.", ["Wie groß ist (x − 3)^2 mindestens?"], min(2 * (x - 3) ** 2 + 5 for x in range(-20, 20))],
            ["Für welches x hat dieser Term den kleinsten Wert? $T(x) = 2(x − 3)^2 + 5$", "§3", "x − 3 = 0, also x = 3", ["Wann ist die Klammer 0?"], min(range(-20, 20), key=lambda x: 2 * (x - 3) ** 2 + 5)],
            ["Für welches x hat dieser Term den größten Wert? $T(x) = −(x + 4)^2 + 9$", "§-4", "x + 4 = 0, also x = −4", ["Achte auf das Plus in der Klammer."], max(range(-20, 20), key=lambda x: -((x + 4) ** 2) + 9)],
            ["Welcher Extremwert gehört dazu? $T(x) = −0,5(x − 8)^2 − 3$", ["*Maximum −3 für x = 8", "Minimum −3 für x = 8", "Maximum 8 für x = −3", "Maximum −3 für x = −8"], "Vor der Klammer steht Minus, also ein Maximum. Der Wert ist −3, und zwar bei x = 8.", ["Welches Zeichen steht vor der Klammer?"], max(-0.5 * (x - 8) ** 2 - 3 for x in range(-20, 20)) == -3],
            ["Wie groß ist der kleinste Wert dieses Terms? $T(x) = x^2 − 12$", "§-12", "x^2 ist mindestens 0, und zwar für x = 0. Dann ist T = −12.", ["Setz x = 0 ein."], min(x * x - 12 for x in range(-20, 20))],
        ]),
        A("Term und Extremwert", 8, "", schritte=[
            S("ordnen", "Minimum oder Maximum?", "Schau auf das Zeichen vor dem Quadrat.", ["Ein Quadrat ist nie negativ. Steht Minus davor, kann der Term nur kleiner werden."], gruppen=["Minimum", "Maximum"], dinge=[["3(x − 1)^2 + 4", 0], ["−2(x + 5)^2 + 1", 1], ["8 − (x − 2)^2", 1], ["x^2 + 7", 0], ["−x^2", 1], ["(x + 9)^2 − 6", 0]]),
            T("Jetzt geht es rückwärts: vom Extremwert zum Term.", [
                ["Welcher Term hat das Minimum 2 für x = −1?", ["*5(x + 1)^2 + 2", "5(x − 1)^2 + 2", "−5(x + 1)^2 + 2", "5(x + 2)^2 − 1"], "Klammer 0 bei x = −1: (x + 1). Plus davor heißt Minimum, und die 2 steht hinten.", ["Welche Klammer wird für x = −1 null?"], min((5 * (x + 1) ** 2 + 2, x) for x in range(-20, 20)) == (2, -1)],
                [t1 + "Der Term hat die Form T(x) = 2(x − a)^2 + b. Wie groß ist a?", "§3", "Der kleinste Wert steht bei x = 3, also a = 3.", ["Wo steht in der Tabelle der kleinste Wert?"], 3],
                [t1 + "Der Term hat die Form T(x) = 2(x − a)^2 + b. Wie groß ist b?", "§5", "Der kleinste Wert ist 5, also b = 5.", ["b ist der kleinste Wert selbst."], 5],
                ["Welche Aussage ist falsch? $T(x) = (x − 6)^2 + 1$", ["T(6) = 1", "T(x) ist immer positiv.", "*T hat bei x = 1 den Wert 6.", "T(5) = T(7)"], "T(1) = (−5)^2 + 1 = 26", ["Setz in jede Aussage ein."], (1 - 6) ** 2 + 1 == 26],
            ]),
        ]),
        A("Terme zu Flächen", 9, "Zerlege die Figur oder ergänze sie. Beides führt zum Ziel.", [
            [l1 + "Wie lang ist die waagrechte Kante innen, die nicht beschriftet ist?", "§term:2x", "3x − x = 2x", ["Unten sind es 3x, oben x."], lambda x: 3 * x - x],
            [l1 + "Welcher Term gibt den Flächeninhalt nicht richtig an?", ["x · 2x + 2x · 4", "3x · 4 + x · (2x − 4)", "3x · 2x − 2x · (2x − 4)", "*3x · 2x − 4 · x"], "Oben rechts fehlt ein Rechteck mit den Seiten 2x und 2x − 4. Im letzten Term wird 4 · x abgezogen, das ist etwas anderes.", ["Rechne mit x = 5 nach: Die Fläche ist dann 90 groß."], [5 * 10 + 10 * 4, 15 * 4 + 5 * 6, 15 * 10 - 10 * 6, 15 * 10 - 4 * 5] == [90, 90, 90, 130]],
            [l1 + "Wie groß ist der Flächeninhalt? Fasse so weit wie möglich zusammen.", "§term:2x²+8x", "Links x · 2x = 2x^2, rechts 2x · 4 = 8x", ["Zerlege in zwei Rechtecke: links x breit und 2x hoch, rechts 2x breit und 4 hoch."], lambda x: x * 2 * x + 2 * x * 4],
            [w1 + "Welcher Term gibt die Fläche des Weges an?", ["*x^2 − (x − 2)^2", "x^2 − (x − 1)^2", "(x + 2)^2 − x^2", "4 · x"], "Die Wiese ist auf jeder Seite 1 m kürzer, also x − 2 lang.", ["Der Weg liegt links und rechts. Wie lang ist dann die Wiese?"], 10**2 - 8**2 == 2 * 10 * 1 + 2 * 8 * 1],
            [w1 + "Fasse zusammen: x^2 − (x − 2)^2", "§term:4x-4", "x^2 − (x^2 − 4x + 4) = 4x − 4", ["Löse (x − 2)^2 zuerst in einer Klammer auf."], lambda x: x * x - (x - 2) ** 2],
        ]),
        A("Größter Auslauf", 10, "20 m Zaun sind da, die Hauswand ist die vierte Seite.", [
            [z1 + "Welcher Term gibt die Fläche in m² an?", ["*x · (20 − 2x)", "x · (20 − x)", "2x · (20 − 2x)", "20 · x"], "Breite mal Länge: x · (20 − 2x)", ["Das Rechteck ist x breit und 20 − 2x lang."], True],
            [z1 + "Wie groß ist die Fläche für x = 3?", "§42|m²", "3 · (20 − 6) = 3 · 14 = 42", ["Rechne zuerst die lange Seite aus."], 3 * (20 - 2 * 3)],
            [z1 + "Umgeformt heißt der Term −2(x − 5)^2 + 50. Wie groß ist die größte Fläche?", "§50|m²", "Die Klammer ist 0 für x = 5, dann sind es 50 m².", ["Wann wird am wenigsten von 50 abgezogen?"], max(x * (20 - 2 * x) for x in range(1, 10))],
            [z1 + "Wie lang ist bei der größten Fläche die Seite gegenüber der Wand?", "§10|m", "x = 5, also 20 − 2 · 5 = 10", ["Setz x = 5 in 20 − 2x ein."], 20 - 2 * 5],
            ["Der Term gibt an, wie hoch ein Ball in x Metern Entfernung fliegt. Wie hoch fliegt er höchstens? $−0,1(x − 6)^2 + 4,5$", "§4,5|m", "Das Maximum ist 4,5, und zwar bei x = 6.", ["Was wird von 4,5 abgezogen, wenn x = 6 ist?"], max(-0.1 * (x - 6) ** 2 + 4.5 for x in range(0, 13))],
        ]),
        A("Fehler und Tricks", 9, "", schritte=[
            S("ordnen", "Stimmt das für jede Zahl?", "Mach die Probe mit einer Zahl, zum Beispiel x = 2.", ["Ein einziges Gegenbeispiel genügt für „falsch“."], gruppen=["immer wahr", "falsch"], dinge=[["(x + 3)^2 = x^2 + 9", 1], ["5x − x = 4x", 0], ["x^2 · x^3 = x^6", 1], ["(−x)^2 = x^2", 0], ["2 · (3x)^2 = 18x^2", 0], ["−(x − 4) = −x − 4", 1]]),
            T("Im Test sollst du Fehler nicht nur finden, sondern auch beschreiben.", [
                ["Mia rechnet: (x + 5)^2 = x^2 + 25. Was hat sie vergessen?", ["*das Glied 10x in der Mitte", "das Minus vor der 25", "die 5 mit 2 malzunehmen"], "(x + 5)^2 = x^2 + 10x + 25", ["Schreib (x + 5) · (x + 5) hin und rechne jedes mal jedes."], gl(lambda x: (x + 5) ** 2, lambda x: x * x + 10 * x + 25)],
                ["Noah rechnet: 7x − (2x − 3) = 5x − 3. Was ist falsch?", ["*Das Minus gilt auch für die −3.", "7x − 2x ist nicht 5x.", "Er hätte ausklammern müssen."], "7x − 2x + 3 = 5x + 3", ["Was macht ein Minus vor der Klammer?"], gl(lambda x: 7 * x - (2 * x - 3), lambda x: 5 * x + 3)],
                ["Mit den binomischen Formeln rechnest du 99 · 101 im Kopf. Was kommt heraus?", "§9999", "(100 − 1) · (100 + 1) = 10000 − 1 = 9999", ["Schreib 99 als 100 − 1 und 101 als 100 + 1."], 99 * 101],
                ["Klammere aus und rechne im Kopf: 17 · 8 + 17 · 2", "§170", "17 · (8 + 2) = 17 · 10 = 170", ["17 steckt in beiden Gliedern."], 17 * 8 + 17 * 2],
            ]),
        ]),
    ],
)

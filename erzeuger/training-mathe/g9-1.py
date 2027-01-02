# Grundwissentest Mathematik 9, Kachel 1: Geraden. Zweig II und III kennen nur Ursprungsgeraden (y = mx), Zweig I auch y = mx + t.
from fractions import Fraction as F

from grund import *


# ---------- Bilder ----------
def im_rahmen(m, t, x0, x1, y0, y1):
    "Anfang und Ende der Geraden y = mx + t in einem Rechteck"
    P_ = [(x, m * x + t) for x in (x0, x1)] + ([((y - t) / m, y) for y in (y0, y1)] if m else [])
    P_ = sorted({(round(float(x), 6), round(float(y), 6)) for x, y in P_ if x0 - 1e-9 <= x <= x1 + 1e-9 and y0 - 1e-9 <= y <= y1 + 1e-9})
    return P_[0], P_[-1]


def graph(name, L, alt, x0=-4, x1=5, y0=-4, y1=5, u=40, punkte=(), **k_):
    "Koordinatensystem mit Geraden. L: [(m, t, Name, Farbe, x des Namens, Versatz x, Versatz y), ...]"
    k = Gitter(x0, x1, y0, y1, u=u, vorn=True, **k_)
    for m, t, n, c, x, dx, dy in L:
        k.s(*im_rahmen(m, t, x0, x1, y0, y1), c=c, w=4.5)
        if n:
            k.v += text(k.X(x) + dx, k.Y(m * x + t) + dy, n, 24, c)
    for x, y, n, dx, dy in punkte:
        k.p(x, y, n, dx, dy)
    return k.bild(name, alt)


def mini(m, t=0, c=BLAU, u=22):
    "Gerade in einer der vier Tafeln, Mitte des Koordinatensystems in der Mitte der Tafel"
    X, Y = lambda x: 130 + x * u, lambda y: 100 - y * u  # noqa: E731
    o = P("".join(f"M{X(i)} {Y(-3.5)}V{Y(3.5)}" for i in range(-4, 6)) + "".join(f"M{X(-4.5)} {Y(i)}H{X(5.4)}" for i in range(-3, 4)), "none", 1.1, "#c7d9ea")
    o += P(f"M{X(-4.5)} {Y(0)}H{X(5.3)}M{X(5)} {Y(0.25)}L{X(5.35)} {Y(0)} {X(5)} {Y(-0.25)}M{X(0)} {Y(-3.5)}V{Y(3.5)}M{X(-0.25)} {Y(3.15)}L{X(0)} {Y(3.5)} {X(0.25)} {Y(3.15)}", "none", 2.6)
    o += P(f"M{X(3)} {Y(0) - 4}v8M{X(0) - 4} {Y(2)}h8", "none", 2.4)
    (a, b), (d, e) = im_rahmen(m, t, -4.4, 5.3, -3.5, 3.5)
    o += P(f"M{X(a):.1f} {Y(b):.1f}L{X(d):.1f} {Y(e):.1f}", "none", 4.5, c)
    # Die Zahlen an den Achsen (3 und 2) stehen dort, wo die Gerade nicht hindurchgeht
    weg = lambda p: abs(m * p[0] + t - p[1]) / math.sqrt(1 + m * m)  # noqa: E731
    for n, *stellen in (("3", (3, -0.68), (3, 0.68)), ("2", (-0.5, 2), (0.5, 2))):
        x, y = next((p for p in stellen if weg(p) > 0.75), max(stellen, key=weg))
        o += text(X(x), Y(y) + 5.5, n, 17)
    return o


def q_(p):
    "Liegt der Punkt auf der Geraden?"
    m, t, x, y = p
    return abs(m * x + t - y) < 1e-9


# ---------- Zweig II und III ----------
a1 = graph("g9-1a", [(F(3, 1), 0, "g", BLAU, 1.3, 22, 0), (F(-1, 2), 0, "h", ROT, 4, 0, -16)], "Koordinatensystem mit zwei Geraden durch den Ursprung. g geht durch (1 | 3). h geht durch (2 | −1) und (−2 | 1).")
a2 = graph("g9-1b", [(F(2, 3), 0, "g", BLAU, 4, -4, -16)], "Koordinatensystem mit einer Geraden g durch den Ursprung und die Punkte (3 | 2) und (−3 | −2)")
a3 = tafeln("g9-1c", [mini(F(3, 2)), mini(F(2, 3)), mini(F(-3, 2)), mini(F(-2, 3))], "Vier Koordinatensysteme mit je einer Geraden durch den Ursprung. A: steigt, geht durch (2 | 3). B: steigt, geht durch (3 | 2). C: fällt, geht durch (2 | −3). D: fällt, geht durch (3 | −2).")
a4 = diagramm("g9-1d", "Diagramm: Waagrecht die Zeit in Minuten bis 6, senkrecht das Wasser in Litern bis 30. Die Gerade beginnt im Ursprung und geht durch (2 | 10) und (6 | 30).", 6, 30, 1, 5, "Zeit in min", "Wasser in l", kurven=((lambda x: 5 * x, BLAU, 0, 6, "", 1, 0, 0),), b=340, h=300, links=46)

WISSEN_2 = [
    "<b>Ursprungsgerade:</b> y = m · x. Sie geht immer durch (0 | 0).",
    "<b>Steigung m:</b> Geh von einem Punkt der Geraden nach rechts und dann nach oben oder unten. m ist „hoch“ geteilt durch „rechts“. Nach unten heißt Minus.",
    "<b>Aus einem Punkt:</b> Liegt P(4 | 6) auf der Geraden, dann ist m = {6/4} = 1,5.",
    "<b>Liegt P auf g?</b> Setz x ein. Kommt der y-Wert von P heraus, liegt P auf der Geraden.",
    "<b>Parallel:</b> gleiche Steigung. <b>Senkrecht:</b> Beide Steigungen ergeben malgenommen −1, zum Beispiel {2/3} und −{3/2}.",
    "<b>Nullstelle:</b> Setz y = 0 und löse nach x auf.",
]
REIHEN_2 = [
    A("Steigung ablesen", 6, "Such einen Punkt, an dem die Gerade genau durch eine Gitterkreuzung geht.", [
        [a1 + "Wie groß ist die Steigung von g?", "§3", "Vom Ursprung geht es 1 nach rechts und 3 nach oben: m = {3/1} = 3", ["Wie weit geht es von (0 | 0) bis (1 | 3) nach oben?"], 3],
        [a1 + "Wie groß ist die Steigung von h?", "§-0,5", "Vom Ursprung geht es 2 nach rechts und 1 nach unten: m = −{1/2} = −0,5", ["h fällt. Welches Vorzeichen hat die Steigung dann?"], -0.5],
        [a2 + "Wie groß ist die Steigung von g? Schreib sie als Bruch.", "§2/3", "Vom Ursprung geht es 3 nach rechts und 2 nach oben: m = {2/3}", ["Geh 3 nach rechts. Wie weit geht es dann nach oben?"], F(2, 3)],
        [a2 + "Welche Gleichung hat g?", ["*y = 2/3 x", "y = 3/2 x", "y = −2/3 x", "y = 2x + 3"], "m = {2/3}, und die Gerade geht durch den Ursprung: y = {2/3}x", ["Setz die Steigung für m ein: y = m · x"], F(2, 3) * 3 == 2],
        ["Eine Ursprungsgerade fällt ganz steil. Welche Gleichung passt?", ["*y = −5x", "y = 5x", "y = −0,2x", "y = 0,2x"], "Fällt heißt: m ist negativ. Steil heißt: Der Betrag von m ist groß.", ["Fällt oder steigt sie? Das sagt dir das Vorzeichen."], True],
    ]),
    A("Punkte einsetzen", 6, "Setz ein, was du kennst. Dann bleibt nur eine Zahl übrig.", [
        ["Die Gerade g hat die Gleichung y = 3x. Welchen y-Wert hat sie bei x = 4?", "§12", "3 · 4 = 12", ["Setz x = 4 ein."], 3 * 4],
        ["Die Gerade g hat die Gleichung y = −0,5x. Welchen y-Wert hat sie bei x = −6?", "§3", "−0,5 · (−6) = 3", ["Minus mal Minus ergibt Plus."], -0.5 * -6],
        ["P(x | 7) liegt auf der Geraden y = 2x. Wie groß ist x?", "§3,5", "7 = 2x, also x = 3,5", ["Setz y = 7 ein."], 7 / 2],
        ["Liegt P(−2 | 8) auf der Geraden y = −4x?", ["*ja", "nein"], "−4 · (−2) = 8. Das ist der y-Wert von P.", ["Setz x = −2 ein."], q_((-4, 0, -2, 8))],
        ["Liegt P(6 | −9) auf der Geraden y = −{2/3}x?", ["ja", "*nein"], "−{2/3} · 6 = −4, der Punkt P hat aber y = −9.", ["Setz x = 6 ein und vergleiche mit −9."], not q_((F(-2, 3), 0, 6, -9))],
    ]),
    A("Gleichung finden", 7, "Die Steigung ist y geteilt durch x.", [
        ["Eine Ursprungsgerade geht durch P(2 | 6). Wie groß ist m?", "§3", "6 : 2 = 3", ["m = y : x"], 6 / 2],
        ["Eine Ursprungsgerade geht durch P(4 | −2). Wie groß ist m?", "§-0,5", "−2 : 4 = −0,5", ["Der Punkt liegt rechts unten. Also fällt die Gerade."], -2 / 4],
        ["Eine Ursprungsgerade geht durch P(−3 | 2). Wie groß ist m? Schreib m als Bruch.", "§-2/3", "2 : (−3) = −{2/3}", ["Plus geteilt durch Minus ist Minus."], F(2, -3)],
        ["Eine Ursprungsgerade geht durch P(−5 | −4). Welche Gleichung hat sie?", ["*y = 0,8x", "y = −0,8x", "y = 1,25x", "y = −1,25x"], "−4 : (−5) = 0,8", ["Minus geteilt durch Minus ist Plus."], -4 / -5 == 0.8],
        ["Zwei Punkte liegen auf derselben Ursprungsgeraden: A(3 | 4,5) und B(8 | y). Wie groß ist y?", "§12", "m = 4,5 : 3 = 1,5 und 1,5 · 8 = 12", ["Rechne mit A zuerst die Steigung aus."], 4.5 / 3 * 8],
    ]),
    A("Welcher Graph passt?", 7, "Lies aus der Gleichung: Wie weit nach rechts, und wie weit nach oben oder unten?", [
        [a3 + "Welcher Graph gehört zu y = 1,5x?", ["*A", "B", "C", "D"], "1,5 = {3/2}: 2 nach rechts, 3 nach oben. Das ist A.", ["Schreib 1,5 als Bruch: {3/2}"], True],
        [a3 + "Welcher Graph gehört zu y = −{2/3}x?", ["A", "B", "C", "*D"], "3 nach rechts und 2 nach unten. Das ist D.", ["Das Minus sagt dir: nach unten. Der Nenner sagt dir: nach rechts."], True],
        [a3 + "Welche zwei Geraden stehen senkrecht aufeinander?", ["*A und D", "A und B", "A und C", "B und D"], "{3/2} · (−{2/3}) = −1", ["Die Steigungen müssen malgenommen −1 ergeben."], F(3, 2) * F(-2, 3) == -1],
        ["Du willst y = −1,25x zeichnen und gehst 4 nach rechts. Wie viele Kästchen gehst du nach unten? 1 Kästchen ist 1 Einheit.", "§5", "−1,25 = −{5/4}: 4 nach rechts, 5 nach unten", ["Rechne 1,25 · 4."], 1.25 * 4],
    ]),
    A("Parallel und senkrecht", 8, "Senkrecht: Kehrbruch bilden und das Vorzeichen ändern.", [
        ["g hat die Steigung 4. h steht senkrecht auf g. Welche Steigung hat h?", "§-1/4", "Kehrbruch von 4 ist {1/4}, mit dem anderen Vorzeichen −{1/4}", ["Die Steigungen ergeben malgenommen −1."], F(-1, 4)],
        ["g hat die Gleichung y = −{2/3}x. h steht senkrecht auf g. Welche Steigung hat h?", "§3/2", "Kehrbruch von {2/3} ist {3/2}, mit dem anderen Vorzeichen {3/2}", ["Dreh den Bruch um. Aus Minus wird Plus."], F(3, 2)],
        ["Welche zwei Geraden stehen senkrecht aufeinander?", ["*y = 0,2x und y = −5x", "y = 2x und y = −2x", "y = 3x und y = 1/3 x", "y = 0,5x und y = 2x"], "0,2 · (−5) = −1. Bei den anderen kommt −4, 1 und 1 heraus.", ["Nimm bei jedem Paar die Steigungen mal."], abs(0.2 * -5 + 1) < 1e-9],
        ["Was weißt du über zwei verschiedene parallele Geraden?", ["*Sie haben dieselbe Steigung.", "Ihre Steigungen ergeben malgenommen −1.", "Beide gehen durch den Ursprung."], "Parallele Geraden sind gleich steil. Zwei verschiedene können nicht beide durch den Ursprung gehen.", ["Was bedeutet parallel für die Steilheit?"], True],
        ["g geht durch den Ursprung und A(3 | 6). h geht auch durch den Ursprung und steht senkrecht auf g. Welcher Punkt liegt auf h?", ["*B(4 | −2)", "B(4 | 2)", "B(2 | −4)", "B(−2 | 4)"], "g hat m = 2, also hat h m = −{1/2}. Und −{1/2} · 4 = −2", ["Rechne zuerst die Steigung von g aus."], F(-1, 2) * 4 == -2],
    ]),
    A("Nullstelle", 7, "Bei der Nullstelle schneidet der Graph die x-Achse. Dort ist y = 0.", [
        ["Wie groß ist die Nullstelle von y = x − 7?", "§7", "0 = x − 7, also x = 7", ["Setz y = 0."], 7],
        ["Wie groß ist die Nullstelle von y = 2x − 10?", "§5", "2x = 10, also x = 5", ["0 = 2x − 10"], 10 / 2],
        ["Wie groß ist die Nullstelle von y = −3x + 12?", "§4", "3x = 12, also x = 4", ["0 = −3x + 12. Bring 3x auf die andere Seite."], 12 / 3],
        ["Wie groß ist die Nullstelle von y = 0,5x + 3?", "§-6", "0,5x = −3, also x = −6", ["0 = 0,5x + 3"], -3 / 0.5],
        ["Wo schneidet jede Ursprungsgerade y = mx (mit m ≠ 0) die x-Achse?", ["*bei x = 0", "bei x = m", "bei x = 1", "nirgends"], "Sie geht durch (0 | 0), also ist die Nullstelle 0.", ["Durch welchen Punkt geht jede Ursprungsgerade?"], True],
    ]),
    A("Tabelle und Gleichung", 7, "", schritte=[
        S("tabelle", "Tabelle ausfüllen", "Die Gerade hat die Gleichung y = −1,5x.", ["Für x = −2 rechnest du −1,5 · (−2)."], kopf=["x", "y"], zeilen=[["−2", "[[3]]"], ["0", "[[0]]"], ["4", "[[-6]]"]]),
        T("Teile y durch x. Bei einer Ursprungsgeraden kommt immer dasselbe heraus.", [
            ["Die Punkte (2 | 5), (4 | 10) und (−6 | −15) liegen auf einer Ursprungsgeraden. Wie groß ist m?", "§2,5", "5 : 2 = 2,5 und 10 : 4 = 2,5", ["Rechne y : x für einen der Punkte."], 5 / 2],
            ["Ein Punkt passt nicht zu den anderen. Welcher?", ["(1 | 0,6)", "(5 | 3)", "*(3 | 2)", "(10 | 6)"], "Bei den anderen ist y : x = 0,6. Bei (3 | 2) ist es {2/3}.", ["Rechne bei allen vier Punkten y : x."], [y / x == 0.6 for x, y in ((1, 0.6), (5, 3), (3, 2), (10, 6))] == [True, True, False, True]],
            ["Welcher Punkt liegt auf y = −{3/4}x?", ["*(8 | −6)", "(8 | 6)", "(−6 | 8)", "(6 | −8)"], "−{3/4} · 8 = −6", ["Setz die x-Werte ein."], F(-3, 4) * 8 == -6],
        ]),
    ]),
    A("Fehler finden", 8, "Im Test sollst du Fehler nicht nur finden, sondern auch beschreiben.", [
        ["Tom soll y = {2/3}x zeichnen. Er geht vom Ursprung 2 nach rechts und 3 nach oben. Was hat er falsch gemacht?", ["*Er hat Zähler und Nenner vertauscht.", "Er hat das Vorzeichen vergessen.", "Er hätte nicht im Ursprung beginnen dürfen."], "Der Nenner sagt, wie weit es nach rechts geht: 3 nach rechts, 2 nach oben. Gezeichnet hat er y = 1,5x.", ["Welche Steigung hat die Gerade, die er gezeichnet hat?"], True],
        ["Lea soll y = −2x zeichnen. Ihre Gerade geht durch (1 | 2). Was ist falsch?", ["*Das Vorzeichen der Steigung stimmt nicht.", "Die Gerade geht nicht durch den Ursprung.", "Sie hat x und y vertauscht."], "Bei x = 1 muss y = −2 sein. Ihre Gerade steigt, sie müsste aber fallen.", ["Setz x = 1 in die Gleichung ein."], -2 * 1 == -2],
        ["Jan sagt: „Zu y = 3x ist y = −3x senkrecht.“ Was hat er vergessen?", ["*den Kehrbruch", "das Minus", "den Achsenabschnitt"], "Senkrecht ist y = −{1/3}x, denn 3 · (−{1/3}) = −1. Bei Jan kommt −9 heraus.", ["Nimm beide Steigungen mal. Kommt −1 heraus?"], 3 * -3 == -9],
        ["Mila rechnet für P(6 | 3): „m = 6 : 3 = 2.“ Was ist falsch?", ["*Sie hat x durch y geteilt.", "Sie hat falsch geteilt.", "Der Punkt liegt auf keiner Ursprungsgeraden."], "m = y : x = 3 : 6 = 0,5", ["Wie weit geht es nach oben, wie weit nach rechts?"], 3 / 6 == 0.5],
    ]),
    A("Geraden im Alltag", 9, "Jede direkte Proportionalität hat als Graph ein Stück einer Ursprungsgeraden.", [
        [a4 + "Aus einem Hahn läuft Wasser. Wie viele Liter sind es in jeder Minute?", "§5|l", "In 2 Minuten sind es 10 Liter, in einer Minute also 5.", ["Lies bei 2 Minuten ab."], 10 / 2],
        [a4 + "Welche Gleichung passt? x sind die Minuten, y die Liter.", ["*y = 5x", "y = x + 5", "y = 0,2x", "y = 5"], "In jeder Minute kommen 5 Liter dazu: y = 5x", ["Die Steigung sagt, wie viel in einer Minute dazukommt."], True],
        [a4 + "Nach wie vielen Minuten ist eine Wanne mit 140 Litern voll?", "§28|min", "140 = 5x, also x = 28", ["Setz y = 140 in y = 5x ein."], 140 / 5],
        ["Ein zweiter Hahn ist weniger weit offen. Wie verläuft seine Gerade?", ["*flacher, aber auch durch den Ursprung", "steiler, aber auch durch den Ursprung", "parallel zur ersten Geraden"], "Es kommt weniger Wasser in der gleichen Zeit, also ist die Steigung kleiner. Nach 0 Minuten sind es immer 0 Liter.", ["Wie viel Wasser ist nach 0 Minuten da?"], True],
        ["Für 1 Euro bekommst du 1,1 US-Dollar. Wie viel Dollar bekommst du für 250 Euro?", "§275", "y = 1,1x, also 1,1 · 250 = 275", ["Die Steigung ist 1,1."], 1.1 * 250],
    ]),
    A("Knobeln mit Geraden", 9, "Schreib zuerst die Gleichung auf. Eine Skizze hilft dir.", [
        ["P(x | −3) liegt auf der Geraden y = 0,75x. Wie groß ist x?", "§-4", "−3 = {3/4}x, also x = −3 · {4/3} = −4", ["Setz y = −3 ein. 0,75 ist {3/4}."], -3 / 0.75],
        ["Die Gerade x = 3 geht senkrecht nach oben. Wo schneidet sie y = −2x? Gib den Punkt an.", "§(3|-6)", "Bei x = 3 ist y = −2 · 3 = −6, also (3 | −6)", ["Der Schnittpunkt hat x = 3. Setz das ein."], (3, -6)],
        ["Die Gerade y = 1,5x, die x-Achse und die Gerade x = 4 schließen ein Dreieck ein. Wie groß ist es in Flächeneinheiten?", "§12", "Bei x = 4 ist y = 6. Das Dreieck ist rechtwinklig: {1/2} · 4 · 6 = 12", ["Wie hoch ist die Gerade bei x = 4?", "Das Dreieck hat bei (4 | 0) einen rechten Winkel."], 4 * 6 / 2],
        ["g geht durch den Ursprung und P(a | 2a). Wie groß ist die Steigung von g?", "§2", "2a : a = 2", ["Setz zum Beispiel a = 3 ein."], 2],
        ["Auf der Geraden y = {3/5}x liegt ein Punkt, bei dem y um 4 kleiner ist als x. Wie heißt er?", "§(10|6)", "x − {3/5}x = {2/5}x = 4, also x = 10 und y = 6", ["Der Unterschied zwischen x und y ist {2/5} von x.", "{2/5}x = 4"], (10, 6)],
    ]),
]
V = dict(
    linear=["Lineare Funktion", "QUjYOBD2z_k", "4:46"],
    steigung=["Steigung", "orBOmBFHd-w", "6:20"],
    senkrecht=["Senkrechte Ursprungsgeraden", "ro-UF-Hsyhw", "4:31"],
    null=["Nullstelle", "tk9lcM7lPgk", "3:43"],
)
kachel(
    "gwt-9/1-geraden-ii",
    titel="Geraden",
    bild="bilder/mathe/fun8.svg",
    info="Steigung, Punkte, senkrecht",
    material=GEO,
    start="Mit Geraden beginnt jeder Test. Wenn du die Steigung sicher ablesen und zeichnen kannst, hast du die ersten Punkte schon.",
    videos=[V["linear"], V["steigung"], V["senkrecht"], V["null"]],
    wissen=dict(text=list(WISSEN_2)),
    reihen=REIHEN_2,
)

# ---------- Zweig I ----------
b1 = graph("g9-1e", [(F(1, 2), 2, "g", BLAU, 4, 0, -16), (F(-2, 1), 3, "h", ROT, 3, 20, 4)], "Koordinatensystem mit zwei Geraden. g schneidet die y-Achse bei 2 und geht durch (2 | 3). h schneidet die y-Achse bei 3 und geht durch (1 | 1) und (2 | −1).", x0=-3, x1=5, y0=-4, y1=5)
b2 = graph("g9-1f", [(F(-3, 4), -1, "g", BLAU, 3.4, 4, -16)], "Koordinatensystem mit der Geraden g. Sie schneidet die y-Achse bei −1 und geht durch (4 | −4) und (−4 | 2).", x0=-5, x1=5, y0=-5, y1=4)
b3 = tafeln("g9-1g", [mini(F(1, 2), 1), mini(F(-1, 2), 1), mini(2, -1), mini(F(1, 2), -1)], "Vier Koordinatensysteme mit je einer Geraden. A: y-Achse bei 1, steigt flach. B: y-Achse bei 1, fällt flach. C: y-Achse bei −1, steigt steil. D: y-Achse bei −1, steigt flach.")


def besondere():
    k = Gitter(-5, 5, -3, 5, u=40, ohne_y=(2,), vorn=True)
    k.s((-5, 2), (5, 2), c=BLAU, w=4.5).s((-3, -3), (-3, 5), c=ROT, w=4.5).s((-3, -3), (5, 5), c=GRUEN, w=4.5)
    k.v += text(k.X(4.4), k.Y(2) + 28, "a", 24, BLAU) + text(k.X(-3) + 16, k.Y(4.2), "b", 24, ROT) + text(k.X(3.6) - 18, k.Y(3.6) - 10, "c", 24, GRUEN)
    k.v += text(k.X(0) - 10, k.Y(2) - 8, "2", 17.5, anchor=1)
    return k.bild("g9-1h", "Koordinatensystem mit drei besonderen Geraden. a: waagrecht durch (0 | 2). b: senkrecht durch (−3 | 0). c: durch den Ursprung, (1 | 1) und (2 | 2).")


b4 = besondere()
b5 = diagramm("g9-1i", "Diagramm: Waagrecht die Strecke in 100 km bis 8, senkrecht das Benzin im Tank in Litern bis 60. Die Gerade beginnt bei 50 Litern, fällt gleichmäßig und geht durch (5 | 20).", 8, 60, 1, 10, "Strecke in 100 km", "Tank in l", kurven=((lambda x: 50 - 6 * x, BLAU, 0, 8, "", 1, 0, 0),), b=360, h=300, links=46)

kachel(
    "gwt-9/1-geraden-i",
    titel="Geraden",
    bild="bilder/mathe/fun8.svg",
    info="y = mx + t, parallel, senkrecht",
    material=GEO,
    start="Mit Geraden beginnt jeder Test, oft sind es gleich drei Punkte. Lies immer zuerst t an der y-Achse ab, dann m.",
    videos=[
        ["Geraden mit y = mx + t", "rt92mhZvDzw", "7:24"],
        ["Punkte auf Geraden", "EfcdVCU7di0", "6:42"],
        ["Gleichung einer Geraden", "tnQ4qMwWKyI", "7:13"],
        ["Parallele Geraden", "KR4GKlh7TCA", "4:32"],
        ["Senkrechte Geraden", "sKB65B0qoyo", "4:39"],
        ["Besondere Geraden", "xXOsjzxPAiE", "4:38"],
    ],
    wissen=dict(
        text=[
            "<b>Gleichung:</b> y = mx + t. m ist die Steigung, t der y-Achsenabschnitt: Dort schneidet die Gerade die y-Achse.",
            "<b>Ablesen und zeichnen:</b> Beginne bei t auf der y-Achse. Geh dann so weit nach rechts, wie der Nenner von m sagt, und so weit hoch oder runter wie der Zähler.",
            "<b>t ausrechnen:</b> Setz m und einen Punkt in y = mx + t ein und löse nach t auf.",
            "<b>m aus zwei Punkten:</b> Unterschied der y-Werte geteilt durch Unterschied der x-Werte",
            "<b>Parallel:</b> gleiche Steigung. <b>Senkrecht:</b> m · m′ = −1, also Kehrbruch mit anderem Vorzeichen",
            "<b>Besonders:</b> y = 2 ist waagrecht, x = 3 ist senkrecht, y = x halbiert den I. und III. Quadranten.",
        ],
    ),
    reihen=[
        A("Steigung und Achsenabschnitt", 6, "Zuerst t an der y-Achse, dann m mit dem Steigungsdreieck.", [
            [b1 + "Wo schneidet g die y-Achse?", "§2", "g schneidet die y-Achse bei 2, also t = 2", ["Such den Punkt auf der y-Achse."], 2],
            [b1 + "Wie groß ist die Steigung von g?", "§0,5", "Von (0 | 2) geht es 2 nach rechts und 1 nach oben: m = {1/2} = 0,5", ["Geh von (0 | 2) nach rechts bis zur nächsten Gitterkreuzung."], 0.5],
            [b1 + "Welche Gleichung hat h?", ["*y = −2x + 3", "y = 2x + 3", "y = 3x − 2", "y = −0,5x + 3"], "h schneidet die y-Achse bei 3. Von dort geht es 1 nach rechts und 2 nach unten.", ["Lies t ab und dann m. Steigt oder fällt h?"], -2 * 1 + 3 == 1],
            [b2 + "Welche Gleichung hat g?", ["*y = −0,75x − 1", "y = −0,75x + 1", "y = 0,75x − 1", "y = −4/3 x − 1"], "t = −1, und von dort geht es 4 nach rechts und 3 nach unten: m = −{3/4}", ["Von (0 | −1) bis (4 | −4): Wie weit nach unten?"], F(-3, 4) * 4 - 1 == -4],
            ["Eine Gerade hat die Gleichung y = 7 − 2x. Wie groß ist ihre Steigung?", "§-2", "y = −2x + 7, also m = −2", ["Die Steigung ist die Zahl vor dem x."], -2],
        ]),
        A("Punkte einsetzen", 6, "Setz ein, was du kennst. Dann bleibt nur eine Zahl übrig.", [
            ["Die Gerade g hat die Gleichung y = 2x − 5. Welchen y-Wert hat sie bei x = 4?", "§3", "2 · 4 − 5 = 3", ["Setz x = 4 ein."], 2 * 4 - 5],
            ["P(x | 1) liegt auf der Geraden y = 3x − 8. Wie groß ist x?", "§3", "1 = 3x − 8, also 3x = 9 und x = 3", ["Setz y = 1 ein."], 9 / 3],
            ["Liegt P(−4 | 4) auf der Geraden y = −0,5x + 2?", ["*ja", "nein"], "−0,5 · (−4) + 2 = 2 + 2 = 4", ["Setz x = −4 ein."], q_((-0.5, 2, -4, 4))],
            ["Liegt P(6 | 9) auf der Geraden y = {2/3}x + 4?", ["ja", "*nein"], "{2/3} · 6 + 4 = 8, P hat aber y = 9.", ["Setz x = 6 ein und vergleiche mit 9."], not q_((F(2, 3), 4, 6, 9))],
            ["Q(−2 | y) liegt auf der Geraden y = −4x − 3. Wie groß ist y?", "§5", "−4 · (−2) − 3 = 8 − 3 = 5", ["Minus mal Minus ergibt Plus."], -4 * -2 - 3],
        ]),
        A("Welcher Graph passt?", 6, "Schau zuerst auf die y-Achse, dann auf die Steigung.", [
            [b3 + "Welcher Graph gehört zu y = −0,5x + 1?", ["A", "*B", "C", "D"], "Die Gerade beginnt bei 1 und fällt. Das ist B.", ["Zwei Graphen schneiden die y-Achse bei 1. Welcher davon fällt?"], True],
            [b3 + "Welcher Graph gehört zu y = 2x − 1?", ["A", "B", "*C", "D"], "Die Gerade beginnt bei −1 und steigt steil. Das ist C.", ["Zwei Graphen schneiden die y-Achse bei −1. Welcher ist steiler?"], True],
            [b3 + "Welche zwei Geraden sind parallel?", ["*A und D", "A und B", "C und D", "B und D"], "A und D haben beide die Steigung {1/2}.", ["Welche zwei sind gleich steil und steigen beide?"], F(1, 2) == F(1, 2)],
            [b3 + "Welche zwei Geraden stehen senkrecht aufeinander?", ["*B und C", "A und B", "A und C", "A und D"], "−{1/2} · 2 = −1", ["Die Steigungen ergeben malgenommen −1."], F(-1, 2) * 2 == -1],
            ["Du zeichnest y = −{2/5}x + 3. Welcher Punkt liegt auf deiner Geraden?", ["*(5 | 1)", "(2 | −2)", "(5 | 5)", "(0 | −3)"], "Von (0 | 3) geht es 5 nach rechts und 2 nach unten: (5 | 1)", ["Beginne bei (0 | 3)."], F(-2, 5) * 5 + 3 == 1],
        ]),
        A("Schnitt mit den Achsen", 7, "Auf der x-Achse ist y = 0. Auf der y-Achse ist x = 0.", [
            ["Wie groß ist die Nullstelle von y = 2x − 6?", "§3", "0 = 2x − 6, also x = 3", ["Setz y = 0."], 6 / 2],
            ["Wie groß ist die Nullstelle von y = −{1/3}x + 2?", "§6", "{1/3}x = 2, also x = 6", ["0 = −{1/3}x + 2. Bring {1/3}x auf die andere Seite."], 2 * 3],
            ["Wo schneidet die Gerade y = 4x − 7 die y-Achse? Gib den Punkt an.", "§(0|-7)", "Auf der y-Achse ist x = 0, also y = −7: (0 | −7)", ["Welcher x-Wert gilt auf der ganzen y-Achse?"], (0, -7)],
            ["Eine Gerade schneidet die x-Achse bei 4 und die y-Achse bei −2. Wie groß ist ihre Steigung?", "§0,5", "Von (0 | −2) nach (4 | 0) geht es 4 nach rechts und 2 nach oben: m = 0,5", ["Zeichne beide Punkte ein."], 2 / 4],
            ["Die Gerade y = −1,5x + t hat die Nullstelle 2. Wie groß ist t?", "§3", "0 = −1,5 · 2 + t, also t = 3", ["Setz x = 2 und y = 0 ein."], 1.5 * 2],
        ]),
        A("Parallel und senkrecht", 8, "Parallel: m bleibt. Senkrecht: Kehrbruch und anderes Vorzeichen.", [
            ["h ist parallel zu y = 3x − 2 und schneidet die y-Achse bei 5. Welche Gleichung hat h?", ["*y = 3x + 5", "y = −3x + 5", "y = 5x − 2", "y = −1/3 x + 5"], "Die Steigung bleibt 3, und t ist 5.", ["Was haben parallele Geraden gemeinsam?"], True],
            ["h steht senkrecht auf y = −{3/4}x + 1. Welche Steigung hat h?", "§4/3", "Kehrbruch von {3/4} ist {4/3}, mit dem anderen Vorzeichen {4/3}", ["Dreh den Bruch um. Aus Minus wird Plus."], F(4, 3)],
            ["h steht senkrecht auf y = 2x + 6 und geht durch P(0 | −1). Welche Gleichung hat h?", ["*y = −0,5x − 1", "y = 0,5x − 1", "y = −2x − 1", "y = −0,5x + 6"], "Senkrecht zu 2 ist −{1/2}. P liegt auf der y-Achse, also t = −1.", ["Rechne zuerst die neue Steigung aus."], 2 * -0.5 == -1],
            ["h ist parallel zu y = −2x + 3 und geht durch P(1 | 4). Wie groß ist t bei h?", "§6", "4 = −2 · 1 + t, also t = 6", ["Die Steigung ist auch −2. Setz P ein."], 4 + 2],
            ["h steht senkrecht auf y = {1/3}x und geht durch P(2 | 1). Wie groß ist t bei h?", "§7", "m = −3 und 1 = −3 · 2 + t, also t = 7", ["Welche Steigung ist zu {1/3} senkrecht?", "Setz dann P ein."], 1 + 6],
        ]),
        A("Gleichung aus zwei Punkten", 8, "Zuerst m aus beiden Punkten, dann t mit einem davon.", [
            ["Eine Gerade geht durch R(0 | 3) und S(2 | 7). Wie groß ist ihre Steigung?", "§2", "(7 − 3) : (2 − 0) = 4 : 2 = 2", ["Von 3 bis 7 und von 0 bis 2"], (7 - 3) / 2],
            ["Eine Gerade geht durch R(0 | 3) und S(2 | 7). Welche Gleichung hat sie?", ["*y = 2x + 3", "y = 3x + 2", "y = 2x + 7", "y = 0,5x + 3"], "m = 2, und R liegt auf der y-Achse, also t = 3.", ["Welcher Punkt verrät dir t?"], 2 * 2 + 3 == 7],
            ["Eine Gerade geht durch A(1 | 5) und B(4 | −1). Wie groß ist ihre Steigung?", "§-2", "(−1 − 5) : (4 − 1) = −6 : 3 = −2", ["Der y-Wert sinkt von 5 auf −1."], (-1 - 5) / (4 - 1)],
            ["Eine Gerade geht durch A(1 | 5) und B(4 | −1). Wie groß ist t?", "§7", "m = −2. Mit A: 5 = −2 · 1 + t, also t = 7", ["Setz m = −2 und A ein."], 5 + 2],
            ["Eine Gerade geht durch A(−3 | 2) und B(3 | 4). Wo schneidet sie die y-Achse?", "§3", "m = 2 : 6 = {1/3}. Mit B: 4 = {1/3} · 3 + t, also t = 3", ["Rechne zuerst m aus. Oder: Die y-Achse liegt genau in der Mitte zwischen A und B."], (2 + 4) / 2],
        ]),
        A("Besondere Geraden", 7, "Nicht jede Gerade hat die Form y = mx + t.", [
            [b4 + "Welche Gleichung hat a?", ["*y = 2", "x = 2", "y = 2x", "y = x + 2"], "Alle Punkte auf a haben den y-Wert 2.", ["Welche Koordinate ist bei allen Punkten auf a gleich?"], True],
            [b4 + "Welche Gleichung hat b?", ["*x = −3", "y = −3", "y = −3x", "y = x − 3"], "Alle Punkte auf b haben den x-Wert −3.", ["Welche Koordinate ist bei allen Punkten auf b gleich?"], True],
            [b4 + "c halbiert den I. und den III. Quadranten. Welche Gleichung hat c?", ["*y = x", "y = −x", "y = 1", "x = 1"], "Bei jedem Punkt auf c sind x und y gleich, also m = 1 und t = 0.", ["Lies zwei Punkte ab."], True],
            ["Welche Gerade hat keinen gemeinsamen Punkt mit der x-Achse?", ["*y = −5", "x = −5", "y = −5x", "y = x − 5"], "y = −5 liegt waagrecht unter der x-Achse, also parallel dazu.", ["Welche Gerade ist parallel zur x-Achse?"], True],
            ["Welche Gerade verläuft nicht durch den II. Quadranten? Dort ist x negativ und y positiv.", ["*y = 2x − 3", "y = −x + 1", "y = 4", "x = −2"], "y = 2x − 3 ist für negative x immer negativ. Die anderen drei laufen oben links durch.", ["Zeichne jede Gerade kurz auf."], all(2 * x - 3 < 0 for x in (-0.1, -5, -50))],
        ]),
        A("Fehler finden", 8, "Im Test sollst du Fehler nicht nur finden, sondern auch beschreiben.", [
            ["Tom soll y = −{3/4}x + 2 zeichnen. Er geht von (0 | 2) aus 3 nach rechts und 4 nach unten. Was ist falsch?", ["*Er hat Zähler und Nenner vertauscht.", "Er hat t und m vertauscht.", "Er hätte nach oben gehen müssen."], "Der Nenner sagt, wie weit es nach rechts geht: 4 nach rechts, 3 nach unten.", ["Welche Steigung hat seine Gerade?"], True],
            ["Lea soll y = 2x − 1 zeichnen. Ihre Gerade schneidet die x-Achse bei −1 und hat die Steigung 2. Was ist falsch?", ["*Sie hat t an der x-Achse eingetragen.", "Sie hat das Vorzeichen von m nicht beachtet.", "Sie hat m und t vertauscht."], "t = −1 gehört an die y-Achse: Die Gerade muss durch (0 | −1) gehen.", ["Auf welcher Achse liest man t ab?"], True],
            ["Jan sagt: „Die Gerade 2y = 6x + 8 hat die Steigung 6.“ Was hat er vergessen?", ["*durch 2 zu teilen", "das Minus", "8 abzuziehen"], "Geteilt durch 2 wird daraus y = 3x + 4. Die Steigung ist 3.", ["Links muss y allein stehen."], 6 / 2 == 3],
            ["Mila rechnet m aus A(2 | 1) und B(5 | 7): „m = (5 − 2) : (7 − 1) = 0,5.“ Was ist falsch?", ["*Sie hat x durch y geteilt.", "Sie hat falsch abgezogen.", "Sie hat A und B vertauscht."], "m = (7 − 1) : (5 − 2) = 6 : 3 = 2", ["Hoch geteilt durch rechts"], (7 - 1) / (5 - 2) == 2],
            ["Die Gerade g hat die Gleichung y = −4x + 1. Ben sagt: „y = {1/4}x + 1 ist senkrecht dazu.“ Stimmt das?", ["*ja", "nein"], "−4 · {1/4} = −1. Dass t gleich ist, stört nicht.", ["Nimm beide Steigungen mal."], -4 * 0.25 == -1],
        ]),
        A("Geraden im Alltag", 9, "t ist der Wert am Anfang, m die Änderung bei jedem Schritt.", [
            [b5 + "Ein Auto fährt mit vollem Tank los. Wie viel Liter sind am Anfang im Tank?", "§50|l", "Die Gerade beginnt bei 50.", ["Lies an der y-Achse ab."], 50],
            [b5 + "Wie viel Liter braucht das Auto auf 100 km?", "§6|l", "Bei 500 km sind noch 20 l da. 30 l für 500 km, also 6 l für 100 km", ["Lies bei 5 ab, das sind 500 km.", "Wie viel ist bis dahin verbraucht?"], (50 - 20) / 5],
            [b5 + "Welche Gleichung passt? x ist die Strecke in 100 km, y das Benzin in Litern.", ["*y = −6x + 50", "y = 6x + 50", "y = 50x − 6", "y = −50x + 6"], "Am Anfang 50, je 100 km 6 weniger", ["Wird es mehr oder weniger?"], -6 * 5 + 50 == 20],
            ["Lina hat 45 € und spart jede Woche 7,50 €. Nach wie vielen Wochen hat sie 120 €?", "§10", "120 = 7,5x + 45, also 7,5x = 75 und x = 10", ["Stell die Gleichung auf: y = 7,5x + 45"], (120 - 45) / 7.5],
            ["Eine Kerze ist 24 cm hoch und wird jede Stunde 3 cm kürzer. Nach wie vielen Stunden ist sie abgebrannt?", "§8|h", "y = −3x + 24. Die Nullstelle ist 24 : 3 = 8", ["Abgebrannt heißt: y = 0"], 24 / 3],
        ]),
        A("Umformen und knobeln", 9, "Bring jede Gleichung zuerst auf die Form y = mx + t.", [
            ["Wie groß ist die Steigung? $−6x + 2y + 8 = 0$", "§3", "2y = 6x − 8, also y = 3x − 4 und m = 3", ["Bring −6x und 8 auf die andere Seite. Dann teilst du durch 2."], 6 / 2],
            ["Wo schneidet diese Gerade die y-Achse? $4x + 5y − 15 = 0$", "§3", "x = 0: 5y = 15, also y = 3", ["Setz x = 0."], 15 / 5],
            ["Die Geraden y = 2x − 1 und x = 4 schneiden sich. In welchem Punkt?", "§(4|7)", "2 · 4 − 1 = 7, also (4 | 7)", ["Der Schnittpunkt hat x = 4."], (4, 7)],
            ["Die Gerade y = −{2/3}x + 4 und die beiden Achsen schließen ein Dreieck ein. Wie groß ist es in Flächeneinheiten?", "§12", "Nullstelle 6 und t = 4. Das Dreieck ist rechtwinklig: {1/2} · 6 · 4 = 12", ["Wo schneidet die Gerade beide Achsen?"], 6 * 4 / 2],
            ["Für welches a sind die Geraden y = 3x + 1 und 2y = ax − 5 parallel?", "§6", "y = {a/2}x − 2,5. Aus {a/2} = 3 folgt a = 6", ["Teile die zweite Gleichung durch 2."], 3 * 2],
        ]),
    ],
)

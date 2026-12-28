# Mathematik I, Kachel 2: Exponential- und Logarithmusfunktionen
from gemeinsam import *

lg = lambda x: log(2, x)  # noqa: E731

# ---------- Bilder ----------
k = Koord(-4, 6, -4, 6, u=32)
k.s((-3.8, -3.8), (5.8, 5.8), c="#8b969b", w=2, e=STRICH).f(lambda x: 2 ** x, name="y = 2ˣ", bei=1.2, dx=-96, dy=-14).f(lg, ROT, a=0.0665, name="y = log_2 x", bei=4.2, dx=10, dy=30).t(4.9, 5.5, "y = x", 14, "#5b6469")
k.bild("m1-2a")
k = Koord(-6, 6, -5, 6, u=30)
k.f(lambda x: 2 ** (x - 1) - 3, name="f", bei=3.6, dx=-14).f(lambda x: lg(x + 4) - 1, ROT, a=-3.94, name="g", bei=5.2, dy=-14).s((-6, -3), (6, -3), c=BLAU, w=2, e=STRICH).s((-4, -5), (-4, 6), c=ROT, w=2, e=STRICH)
b_graphen = k.bild("m1-2b", "Koordinatensystem mit den Graphen f und g. f nähert sich der waagrechten Geraden y = −3, g nähert sich der senkrechten Geraden x = −4.")
b_video = diagramm("m1-2c", "Steigende Kurve: Die Aufrufe beginnen bei 1200 und nehmen immer schneller zu.", 10, 25000, 1, 5000, "Tage", "Aufrufe", [(lambda x: 1200 * 1.35 ** x, ROT, 0, 10, "", 0, 0, 0)], links=68)
b_tee = diagramm("m1-2d", "Fallende Kurve: Der Tee beginnt bei 90 Grad und nähert sich langsam der gestrichelten Linie bei 22 Grad.", 40, 100, 10, 20, "Minuten", "Temperatur in °C", [(lambda x: 68 * 0.93 ** x + 22, "#8a5a2b", 0, 40, "", 0, 0, 0)], linien=[((40, 22), (0, 22), BLAU, "22 °C")], xfein=5)
b_stadt = diagramm("m1-2e", "Zwei Kurven: Stadt A beginnt bei 50 000 und wächst, Stadt B beginnt bei 72 000 und schrumpft. Nach etwa 12 Jahren schneiden sie sich.", 20, 80000, 5, 10000, "Jahre", "Einwohner", [(lambda x: 50000 * 1.018 ** x, BLAU, 0, 20, "A", 3, 0, 24), (lambda x: 72000 * 0.988 ** x, ROT, 0, 20, "B", 3, 0, -10)], links=68, xfein=1)
xs = -2 + W(33)
k = Koord(-4, 7, -3, 6, u=33)
k.f(lambda x: lg(x + 3) - 1, ROT, a=-2.74, name="f", bei=6.1, dy=-13).f(lambda x: -lg(x + 1) + 4, a=-0.75, name="h", bei=0.55, dx=15, dy=-4).s((-1, -3), (-1, 6), c=BLAU, w=2, e=STRICH).p(xs, lg(xs + 3) - 1, "T", 2, -12)
b_spiegel = k.bild("m1-2f", "Der steigende Graph zu f und der fallende Graph zu h schneiden sich im Punkt T. h nähert sich der senkrechten Geraden x = −1.")
k = Koord(-3, 6, -2, 7, u=34)
k.f(lambda x: 3 * 0.5 ** x + 1, name="f", bei=-0.9, dx=-17).s((-3, 1), (6, 1), c=BLAU, w=2, e=STRICH).p(0, 4, "(0 | 4)", 32, -4).p(2, 1.75, "(2 | 1,75)", 34, -10)
b_gesucht = k.bild("m1-2g", "Fallender Graph f durch die Punkte (0 | 4) und (2 | 1,75). Er nähert sich der gestrichelten Geraden y = 1.")

# ---------- Rechnen ----------
z_ = lambda t: 50 * 0.5 ** (t / 8)  # noqa: E731
gl(lg(xs + 3) - 1, -lg(xs + 1) + 4)
v7, v100, v2 = 1200 * 1.35 ** 7, log(1.35, 100000 / 1200), log(1.35, 2)
assert 14 < v100 < 15
t10, t50 = 68 * 0.93 ** 10 + 22, log(0.93, 28 / 68)
gl(68 * 0.93 ** t50 + 22, 50)
sA, sB = 50000 * 1.018 ** 5, 72000 * 0.988 ** 5
gleich = log(1.018 / 0.988, 1.44)
gl(50000 * 1.018 ** gleich, 72000 * 0.988 ** gleich, 1e-6)
q9 = 1.3 ** (1 / 9)
gl(3 * 0.5 ** 2 + 1, 1.75), gl(lg(4) + 3, 5), gl(2 ** 3 + 2 ** 4, 24), gl(5 ** log(2.5, 3), 3 * 2 ** log(2.5, 3)), gl(lg(8) - lg(2), 2)

kachel(
    "mathe-1/2-exponential-und-logarithmus",
    titel="Exponential und Logarithmus",
    bild="bilder/pruefung/k-m1-2.svg",
    info="Graphen, Gleichungen, Umkehrfunktion, Wachstum",
    material=TR,
    start="Diese Funktionen gehören zusammen wie zwei Seiten einer Münze. Du liest Graphen, löst Gleichungen, bildest Umkehrfunktionen und rechnest mit Wachstum.",
    wissen=dict(
        bild="m1-2a.svg",
        alt="Die Graphen von y = 2 hoch x und y = log zur Basis 2 von x. Sie liegen spiegelbildlich zur Geraden y = x.",
        text=[
            "<b>y = a · b<sup>x + c</sup> + d</b> nähert sich der waagrechten Geraden y = d. Für x darf man alles einsetzen.",
            "<b>y = log<sub>b</sub> (x + c) + d</b> nähert sich der senkrechten Geraden x = −c. Die Klammer muss größer als 0 sein.",
            "<b>Umkehrfunktion:</b> x und y vertauschen, dann nach y auflösen. Aus 2<sup>y</sup> = x wird y = log₂ x.",
            "<b>Zusammenfassen:</b> log₂ a + log₂ b = log₂ (a · b) und log₂ a − log₂ b = log₂ (a : b)",
            "<b>Wachstum:</b> Bei 5 % Zunahme ist der Faktor 1,05, bei 5 % Abnahme 0,95.",
        ],
    ),
    reihen=[
        A("Gleichungen lösen", 9, "Bring zuerst die Potenz oder den Logarithmus allein auf eine Seite. Runde auf zwei Stellen nach dem Komma.", [
            ["Löse 3<sup>x + 2</sup> − 5 = 40.", ca(log(3, 45) - 2), f"3<sup>x + 2</sup> = 45, also x + 2 = log₃ 45 und x = {g2(log(3, 45) - 2)}", ["Zuerst + 5 auf beiden Seiten.", "x + 2 = log₃ 45"]],
            ["Löse 2 · 1,5<sup>x − 1</sup> = 20.", ca(1 + log(1.5, 10)), f"1,5<sup>x − 1</sup> = 10, also x − 1 = log<sub>1,5</sub> 10 und x = {g2(1 + log(1.5, 10))}", ["Teile zuerst durch 2."]],
            ["Löse log₄ (x + 6) + 1 = 3.", "§10", "log₄ (x + 6) = 2, also x + 6 = 4² = 16 und x = 10", ["Zuerst − 1. Dann als Potenz schreiben: x + 6 = 4²"]],
            ["Löse 3 · log₂ (3x − 1) = 9.", "§3", "log₂ (3x − 1) = 3, also 3x − 1 = 8 und x = 3", ["Teile zuerst durch 3."]],
            ["Löse log₂ x + log₂ (x − 2) = 3.", "§4", "log₂ (x · (x − 2)) = 3, also x² − 2x = 8 und x = 4 oder x = −2. Für x = −2 gibt es log₂ x nicht. Also x = 4", ["Fasse zusammen: log₂ (x · (x − 2)) = 3", "x² − 2x = 8 hat zwei Lösungen. Eine davon darf man nicht einsetzen."]],
        ]),
        A("Graphen und Gleichungen", 8, "<b>Angabe:</b> f: y = 2<sup>x − 1</sup> − 3 und g: y = log₂ (x + 4) − 1", [
            ["Welche Gerade ist die Asymptote des Graphen zu f?", ["*y = −3", "x = −3", "y = 1", "x = 1"], "2<sup>x − 1</sup> wird für kleine x fast 0. Dann bleibt y = −3 übrig.", ["Welcher Geraden kommt der blaue Graph links immer näher?"]],
            ["Welche Wertemenge hat f?", ["*y > −3", "y ≥ −3", "y < −3", "alle reellen Zahlen"], "2<sup>x − 1</sup> ist immer größer als 0, also ist y immer größer als −3.", ["Wird die Asymptote jemals erreicht?"]],
            ["Der Punkt P(4 | y) liegt auf dem Graphen zu f. Wie groß ist y?", "§5", "y = 2³ − 3 = 8 − 3 = 5", ["Setz x = 4 ein."]],
            ["Wo schneidet der Graph zu f die x-Achse?", ca(1 + lg(3)), f"2<sup>x − 1</sup> = 3, also x − 1 = log₂ 3 und x = {g2(1 + lg(3))}", ["Setz y = 0 und bring die 3 auf die andere Seite.", "2<sup>x − 1</sup> = 3. Jetzt hilft der Logarithmus."]],
            ["Welche Definitionsmenge hat g?", ["*x > −4", "x ≥ −4", "x > 4", "x < −4"], "x + 4 muss größer als 0 sein, also x > −4.", ["Den Logarithmus gibt es nur von positiven Zahlen."]],
            ["Wo schneidet der Graph zu g die x-Achse?", "§-2", "log₂ (x + 4) = 1, also x + 4 = 2 und x = −2", ["Setz y = 0: log₂ (x + 4) = 1"]],
        ], b_graphen),
        A("Ein Video geht durch die Decke", 9, "<b>Angabe:</b> Ein Video hat 1200 Aufrufe. Jeden Tag kommen 35 % dazu. x ist die Zahl der Tage, y die Zahl der Aufrufe.", [
            ["Gib die Gleichung der Funktion an.", "§y=1200·1,35^x", "Anfangswert mal Faktor hoch x: y = 1200 · 1,35<sup>x</sup>", ["35 % dazu heißt: mal 1,35"]],
            ["Wie viele Aufrufe sind es nach 7 Tagen? Runde auf ganze Aufrufe.", f"§≈{v7:.0f}", f"1200 · 1,35⁷ = {g2(v7)}, also rund {de(v7, 0)}", ["Setz x = 7 ein."]],
            ["Nach wie vielen Tagen hat sich die Zahl der Aufrufe verdoppelt?", ca(v2, "Tage"), f"1,35<sup>x</sup> = 2, also x = log<sub>1,35</sub> 2 = {g2(v2)}", ["Der Anfangswert ist egal: 1,35<sup>x</sup> = 2"]],
            ["Nach wie vielen vollen Tagen sind es zum ersten Mal mehr als 100 000 Aufrufe?", "§15|Tage", f"1,35<sup>x</sup> = 100 000 : 1200, also x = log<sub>1,35</sub> {g2(100000 / 1200)} = {g2(v100)}. Aufgerundet: 15 Tage", ["Teile zuerst durch 1200.", "Überleg am Ende, ob du auf- oder abrunden musst."]],
            ["Um wie viel Prozent nimmt die Zahl in 2 Tagen zu?", ca(100 * (1.35 ** 2 - 1), "%"), "1,35² = 1,8225. Das sind 82,25 % mehr, nicht 70 %.", ["Zweimal mal 1,35. Zieh dann 1 ab."]],
        ], b_video),
        A("Umkehrfunktionen", 9, "Vertausche x und y und löse dann nach y auf.", [
            ["Welche Umkehrfunktion hat f: y = 2<sup>x</sup> − 3?", ["*y = log₂ (x + 3)", "y = log₂ x + 3", "y = log₂ (x − 3)", "y = 2^(−x) + 3"], "x = 2<sup>y</sup> − 3, also 2<sup>y</sup> = x + 3 und y = log₂ (x + 3)", ["x = 2<sup>y</sup> − 3. Bring zuerst die 3 auf die andere Seite."]],
            ["Welche Definitionsmenge hat diese Umkehrfunktion?", ["*x > −3", "x > 3", "x > 0", "alle reellen Zahlen"], "f hat die Wertemenge y > −3. Beim Umkehren tauschen Wertemenge und Definitionsmenge die Plätze: x > −3", ["Was darf in der Klammer eines Logarithmus stehen?"]],
            ["P(3 | 5) liegt auf dem Graphen von f: y = 2<sup>x</sup> − 3. Welcher Punkt liegt dann auf dem Graphen der Umkehrfunktion?", "§(5|3)", "Beim Umkehren werden die Koordinaten vertauscht: (5 | 3)", ["x und y tauschen ihre Plätze."]],
            ["Welche Umkehrfunktion hat g: y = log₂ (x − 1)?", "§y=2^x+1", "x = log₂ (y − 1), also y − 1 = 2<sup>x</sup> und y = 2<sup>x</sup> + 1", ["x = log₂ (y − 1). Schreib das als Potenz: 2<sup>x</sup> = …"]],
            ["Welche Umkehrfunktion hat h: y = 2<sup>x − 1</sup> + 4?", "§y=log2(x-4)+1", "x = 2<sup>y − 1</sup> + 4, also y − 1 = log₂ (x − 4) und y = log₂ (x − 4) + 1", ["x − 4 = 2<sup>y − 1</sup>", "y − 1 = log₂ (x − 4)"]],
        ]),
        A("Jod im Körper", 9, "<b>Angabe:</b> Jod-131 hat eine Halbwertszeit von 8 Tagen. Am Anfang sind es 50 mg. Nach t Tagen sind noch m = 50 · 0,5<sup>t : 8</sup> mg übrig.", [
            ["Wie viel Jod ist nach 24 Tagen noch da?", "§6,25|mg", "24 Tage sind drei Halbwertszeiten: 50 → 25 → 12,5 → 6,25 mg", ["Wie viele Halbwertszeiten sind 24 Tage?"]],
            ["Wie viel Jod ist nach 30 Tagen noch da?", ca(z_(30), "mg"), f"50 · 0,5<sup>30 : 8</sup> = {g2(z_(30))} mg", ["Setz t = 30 ein. Der ganze Bruch 30 : 8 gehört in den Exponenten."]],
            ["Nach wie vielen Tagen sind es nur noch 10 mg?", ca(8 * lg(5), "Tage"), f"0,5<sup>t : 8</sup> = 0,2, also t : 8 = log<sub>0,5</sub> 0,2 und t = {g2(8 * lg(5))} Tage", ["Teile zuerst durch 50.", "t : 8 = log<sub>0,5</sub> 0,2"]],
            ["Um wie viel Prozent wird es jeden Tag weniger?", ca((1 - 0.5 ** (1 / 8)) * 100, "%"), f"0,5<sup>1 : 8</sup> = {g4(0.5 ** (1 / 8))}. Es bleiben also {g2(0.5 ** (1 / 8) * 100)} %, weg sind {g2((1 - 0.5 ** (1 / 8)) * 100)} %", ["Mit welcher Zahl wird jeden Tag malgenommen? Setz t = 1 ein."]],
            ["Nach einer Messung sind noch 1/16 der Menge da. Wie viele Tage sind vergangen?", "§32|Tage", "1/16 = 0,5⁴, also vier Halbwertszeiten: 4 · 8 = 32 Tage", ["Wie oft musst du halbieren, bis 1/16 übrig ist?"]],
        ]),
        A("Der Tee kühlt ab", 11, "<b>Angabe:</b> Heißer Tee kühlt ab. Nach x Minuten hat er die Temperatur y = 68 · 0,93<sup>x</sup> + 22 (in °C).", [
            ["Wie heiß ist der Tee am Anfang?", "§90|°C", "x = 0: 68 · 1 + 22 = 90", ["0,93⁰ = 1"]],
            ["Wie warm ist er nach 10 Minuten?", ca(t10, "°C"), f"68 · 0,93¹⁰ + 22 = {g2(t10)}", ["Setz x = 10 ein. Zuerst die Potenz, dann mal 68, dann + 22."]],
            ["Welcher Temperatur nähert sich der Tee auf Dauer?", "§22|°C", "0,93<sup>x</sup> geht gegen 0, also bleibt y = 22. Das ist die Temperatur im Zimmer.", ["Was passiert mit 0,93<sup>x</sup>, wenn x sehr groß wird?"]],
            ["Nach wie vielen Minuten hat er 50 °C?", ca(t50, "Minuten"), f"68 · 0,93<sup>x</sup> = 28, also 0,93<sup>x</sup> = 28 : 68 und x = {g2(t50)}", ["Zieh zuerst 22 ab, dann teile durch 68.", "x = log<sub>0,93</sub> (28 : 68)"]],
            ["Um wie viel Prozent wird der Unterschied zur Zimmertemperatur jede Minute kleiner?", "§7|%", "Der Unterschied ist 68 · 0,93<sup>x</sup>. Er wird jede Minute mit 0,93 multipliziert, also um 7 % kleiner.", ["Schau auf den Faktor 0,93."]],
            ["Wann hat der Tee 20 °C?", ["nach etwa 48 Minuten", "nach etwa 2 Stunden", "*nie, das Zimmer hat 22 °C"], "68 · 0,93<sup>x</sup> ist immer größer als 0, also ist y immer größer als 22.", ["Schau auf die Asymptote im Bild."]],
        ], b_tee),
        A("Verschieben und spiegeln", 10, "<b>Angabe:</b> Der Graph zu f: y = log₂ (x + 3) − 1 wird an der x-Achse gespiegelt und dann mit dem Vektor (2 | 3) verschoben. So entsteht der Graph zu h.", [
            ["Welche Gleichung hat der gespiegelte Graph?", ["*y = −log₂ (x + 3) + 1", "y = −log₂ (x + 3) − 1", "y = log₂ (−x + 3) − 1", "y = log₂ (x + 3) + 1"], "Beim Spiegeln an der x-Achse wechselt der ganze Term das Vorzeichen: −(log₂ (x + 3) − 1)", ["y wird zu −y. Setz eine Klammer um den ganzen Term."]],
            ["Welche Gleichung hat h?", ["y = −log₂ (x + 5) + 4", "*y = −log₂ (x + 1) + 4", "y = −log₂ (x + 1) − 2", "y = log₂ (x + 1) + 4"], "Um 2 nach rechts: x wird zu x − 2, also x − 2 + 3 = x + 1. Um 3 nach oben: 1 + 3 = 4", ["Nach rechts verschieben heißt: x durch x − 2 ersetzen."]],
            ["Welche Definitionsmenge hat h?", ["*x > −1", "x > −3", "x > 1", "x < −1"], "x + 1 > 0, also x > −1", ["Was darf in der Klammer eines Logarithmus stehen?"]],
            ["Die Graphen zu f und h schneiden sich in T. Berechne die x-Koordinate von T.", ca(xs), f"log₂ (x + 3) − 1 = −log₂ (x + 1) + 4 führt zu log₂ ((x + 3)(x + 1)) = 5 und x² + 4x − 29 = 0. Größer als −1 ist nur x = {g2(xs)}", ["Bring beide Logarithmen auf eine Seite und fasse zusammen.", "(x + 3)(x + 1) = 2⁵ = 32"]],
            ["Berechne die y-Koordinate von T.", ca(lg(xs + 3) - 1), f"y = log₂ ({g2(xs)} + 3) − 1 = {g2(lg(xs + 3) - 1)}", ["Setz x in f ein."]],
        ], b_spiegel),
        A("Zwei Städte", 13, "<b>Angabe:</b> Stadt A hat 50 000 Einwohner und wächst jedes Jahr um 1,8 %. Stadt B hat 72 000 Einwohner und schrumpft jedes Jahr um 1,2 %.", [
            ["Wie viele Einwohner hat Stadt A nach 5 Jahren? Runde auf ganze Einwohner.", f"§≈{sA:.0f}", f"50 000 · 1,018⁵ = {g2(sA)}, also rund {de(sA, 0)}", ["1,8 % mehr heißt: mal 1,018"]],
            ["Welche Gleichung gehört zu Stadt B?", ["*y = 72 000 · 0,988^x", "y = 72 000 · 1,012^x", "y = 72 000 · 0,88^x", "y = 72 000 − 1,2 · x"], "1,2 % weniger heißt: mal 1 − 0,012 = 0,988", ["Wie viel Prozent bleiben nach einem Jahr übrig?"]],
            ["Nach wie vielen Jahren haben beide Städte gleich viele Einwohner?", ca(gleich, "Jahre"), f"50 000 · 1,018<sup>x</sup> = 72 000 · 0,988<sup>x</sup>, also (1,018 : 0,988)<sup>x</sup> = 1,44 und x = {g2(gleich)}", ["Setz die beiden Terme gleich.", "Teile durch 50 000 und durch 0,988<sup>x</sup>: (1,018 : 0,988)<sup>x</sup> = 1,44"]],
            ["Um wie viel Prozent wächst Stadt A in 10 Jahren insgesamt?", ca(100 * (1.018 ** 10 - 1), "%"), f"1,018¹⁰ = {g4(1.018 ** 10)}, also {g2(100 * (1.018 ** 10 - 1))} % mehr", ["Berechne 1,018¹⁰ und zieh 1 ab."]],
            ["Stadt C ist in 9 Jahren von 40 000 auf 52 000 Einwohner gewachsen. Wie viel Prozent sind das pro Jahr?", ca(100 * (q9 - 1), "%"), f"q⁹ = 52 000 : 40 000 = 1,3, also q = ⁹√1,3 = {g4(q9)}. Das sind {g2(100 * (q9 - 1))} % pro Jahr.", ["40 000 · q⁹ = 52 000. Löse nach q⁹ auf.", "Zieh die neunte Wurzel."]],
        ], b_stadt),
        A("Welche Gleichung passt?", 13, "", [], schritte=[
            T("<b>Angabe:</b> Der Graph zu f: y = a · b<sup>x</sup> + d geht durch (0 | 4) und (2 | 1,75). Seine Asymptote ist y = 1.", [
                ["Wie groß ist d?", "§1", "Die Asymptote ist y = d, also d = 1", ["Welche Zahl in der Gleichung gibt die waagrechte Asymptote an?"]],
                ["Wie groß ist a?", "§3", "(0 | 4) einsetzen: 4 = a · b⁰ + 1 = a + 1, also a = 3", ["Setz den Punkt (0 | 4) ein. b⁰ = 1"]],
                ["Wie groß ist b?", "§0,5", "(2 | 1,75) einsetzen: 1,75 = 3 · b² + 1, also b² = 0,25 und b = 0,5", ["Setz a, d und den Punkt (2 | 1,75) ein."]],
                ["Welche Umkehrfunktion hat f?", ["*y = log₀,₅ ((x − 1) : 3)", "y = log₀,₅ (3x − 1)", "y = log₀,₅ (x − 1) + 3", "y = log₃ ((x − 1) : 0,5)"], "x = 3 · 0,5<sup>y</sup> + 1, also 0,5<sup>y</sup> = (x − 1) : 3 und y = log<sub>0,5</sub> ((x − 1) : 3)", ["x und y vertauschen. Dann zuerst − 1, danach durch 3."]],
            ], b_gesucht),
            T("<b>Angabe:</b> Der Graph zu g: y = log₂ (x + c) + d hat die Asymptote x = −3 und geht durch (−2 | 3).", [
                ["Gib die Gleichung von g an.", "§y=log2(x+3)+3", "Asymptote x = −3 heißt c = 3. Punkt einsetzen: 3 = log₂ 1 + d = 0 + d, also d = 3 und y = log₂ (x + 3) + 3", ["Bei der Asymptote wird die Klammer 0. Welches c passt?", "Setz den Punkt (−2 | 3) ein: log₂ 1 = 0"]],
                ["In welcher Höhe schneidet der Graph zu g die y-Achse?", ca(lg(3) + 3), f"y = log₂ 3 + 3 = {g2(lg(3) + 3)}", ["Setz x = 0 ein."]],
            ]),
        ]),
        A("Knifflige Gleichungen", 14, "Manchmal hilft ein Ersatz, manchmal ein Rechengesetz.", [
            ["Löse 4<sup>x</sup> − 6 · 2<sup>x</sup> + 8 = 0. Es gibt zwei Lösungen.", "§1;2", "Mit u = 2<sup>x</sup> ist u² − 6u + 8 = 0, also u = 2 oder u = 4 und x = 1 oder x = 2.", ["Setz u = 2<sup>x</sup>. Dann ist 4<sup>x</sup> = (2<sup>x</sup>)² = u²."]],
            ["Löse 2<sup>x</sup> + 2<sup>x + 1</sup> = 24.", "§3", "2<sup>x + 1</sup> = 2 · 2<sup>x</sup>, also 3 · 2<sup>x</sup> = 24. Damit 2<sup>x</sup> = 8 und x = 3", ["Schreib 2<sup>x + 1</sup> als 2 · 2<sup>x</sup> und fasse zusammen."]],
            ["Löse 5<sup>x</sup> = 3 · 2<sup>x</sup>.", ca(log(2.5, 3)), f"Teile durch 2<sup>x</sup>: 2,5<sup>x</sup> = 3, also x = log<sub>2,5</sub> 3 = {g2(log(2.5, 3))}", ["Teile beide Seiten durch 2<sup>x</sup>: 5<sup>x</sup> : 2<sup>x</sup> = 2,5<sup>x</sup>"]],
            ["Löse log₂ (x − 1) − log₂ (x − 7) = 2.", "§9", "(x − 1) : (x − 7) = 4, also x − 1 = 4x − 28 und x = 9", ["Fasse zusammen: log₂ ((x − 1) : (x − 7)) = 2", "x − 1 = 4 · (x − 7)"]],
            ["Ein Kapital wächst jedes Jahr um 3 %. Nach wie vielen Jahren hat es sich verdoppelt?", ca(log(1.03, 2), "Jahre"), f"1,03<sup>n</sup> = 2, also n = log<sub>1,03</sub> 2 = {g2(log(1.03, 2))} Jahre", ["Das Startkapital ist egal: 1,03<sup>n</sup> = 2"]],
            ["Wie viel Prozent müsste es jedes Jahr sein, damit es sich in 10 Jahren verdoppelt?", ca(100 * (2 ** 0.1 - 1), "%"), f"q¹⁰ = 2, also q = ¹⁰√2 = {g4(2 ** 0.1)}. Das sind {g2(100 * (2 ** 0.1 - 1))} %.", ["q¹⁰ = 2. Zieh die zehnte Wurzel."]],
        ]),
    ],
)

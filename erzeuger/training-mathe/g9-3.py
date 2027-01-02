# Grundwissentest Mathematik 9, Kachel 3: Gleichungen (mit Bruchgleichungen)
from fractions import Fraction as F

from grund import *

HELL, GRUEN_ = "#d3e9f1", "#dff0d0"


# ---------- Bilder ----------
f = Figur(-0.2, 7.3, -0.9, 3.7, u=42)
f.s((0, 0), (6.5, 0), (6.5, 3.5), (0, 3.5), zu=True, fill=GRUEN_).t(3.25, -0.75, "x + 6", 25).t(7.0, 1.6, "x", 25)
for S_, a in (((0, 0), 0), ((6.5, 0), 90), ((6.5, 3.5), 180), ((0, 3.5), 270)):
    f.recht(S_, a)
garten = f.bild("g9-3a", "Rechteck mit den Seitenlängen x + 6 und x")


def sparplan():
    "Angebot eines Ladens auf Raten"
    o = P("M24 20H396V246H24Z", "#1a6f8f", 4) + P("M24 20H396V82H24Z", "#11181b", 4) + text(210, 60, "Fahrrad auf Raten", 26, "#fff", halo="")
    for y, a, b in ((134, "Anzahlung", "150 €"), (200, "jeden Monat", "45 €")):
        o += text(46, y, a, 25, "#fff", anchor=0, halo="") + text(374, y, b, 29, "#ffd21f", anchor=1, halo="")
    o += P("M46 156H374", "none", 2, "#ffffff88")
    return speicher("g9-3b", 420, 264, o, "Schild: Fahrrad auf Raten. Anzahlung 150 Euro, jeden Monat 45 Euro")


raten = sparplan()


def loese(l, r):
    "Löst l(x) = r(x), wenn beide Seiten höchstens linear voneinander abweichen"
    d = lambda x: F(l(F(x))) - F(r(F(x)))  # noqa: E731
    d0, d1 = d(0), d(1)
    x = -d0 / (d1 - d0)
    assert d(x) == 0 and d(7) == d0 + 7 * (d1 - d0), "nicht linear"
    return float(x)


def bruch(l, r, kand=None):
    "Alle Lösungen einer Bruchgleichung unter den Vielfachen von 1/20"
    L = []
    for i in range(-1200, 1201):
        x = F(i, 20)
        try:
            if l(x) == r(x):
                L.append(float(x))
        except ZeroDivisionError:
            pass
    assert len(L) == 1, L
    return L[0]


def verboten(n):
    "Zahlen, für die der Nenner 0 wird"
    return [float(F(i, 20)) for i in range(-1200, 1201) if n(F(i, 20)) == 0]


kachel(
    "gwt-9/3-gleichungen",
    titel="Gleichungen",
    bild="bilder/mathe/bru8.svg",
    info="Klammern, Brüche, Definitionsmenge",
    material=OHNE,
    start="In jedem Test löst du zwei Gleichungen, eine davon mit x im Nenner. Mit der Probe merkst du sofort, ob dein Ergebnis stimmt.",
    videos=[
        ["Gleichungen lösen", "NSa6nzg8HyQ", "5:30"],
        ["Gleichungen mit Klammern", "Kixtlt-j3Vw", "5:14"],
        ["Definitionsmenge", "VwwlK5zH1WY", "5:45"],
        ["Bruchgleichungen", "NfVgXs5mdTc", "6:22"],
    ],
    wissen=dict(
        text=[
            "<b>Mit Klammern:</b> 1. Klammern auflösen. 2. Jede Seite zusammenfassen. 3. Glieder mit x nach links, Zahlen nach rechts. 4. Durch die Zahl vor dem x teilen.",
            "<b>x^2 auf beiden Seiten:</b> Meist fällt es weg. Zieh es auf beiden Seiten ab.",
            "<b>Definitionsmenge:</b> Durch 0 darfst du nicht teilen. Alle Zahlen, für die ein Nenner 0 wird, sind verboten: D = ℚ \\ {0; 3}",
            "<b>Bruchgleichung:</b> Steht auf beiden Seiten nur ein Bruch, multiplizierst du über Kreuz: Aus {2/x} = {3/(x + 1)} wird 2 · (x + 1) = 3 · x",
            "<b>Am Ende prüfen:</b> Gehört die Lösung zur Definitionsmenge? Stimmt die Probe?",
        ],
    ),
    reihen=[
        A("Aufwärmen", 6, "Wie heißt x? Setz dein Ergebnis zur Probe ein.", [
            ["$4x − 9 = 15$", "§6", "4x = 24, also x = 6. Probe: 4 · 6 − 9 = 15", ["Addiere zuerst 9 auf beiden Seiten."], loese(lambda x: 4 * x - 9, lambda x: 15)],
            ["$7x + 2 = 3x + 14$", "§3", "4x = 12, also x = 3", ["Zieh 3x und 2 auf beiden Seiten ab."], loese(lambda x: 7 * x + 2, lambda x: 3 * x + 14)],
            ["$5 − 2x = 11$", "§-3", "−2x = 6, also x = −3", ["Zieh zuerst 5 ab.", "6 : (−2)"], loese(lambda x: 5 - 2 * x, lambda x: 11)],
            ["$x − 8 = 4x + 1$", "§-3", "−9 = 3x, also x = −3", ["Bring x nach rechts und die 1 nach links."], loese(lambda x: x - 8, lambda x: 4 * x + 1)],
            ["${3/4}x = 9$", "§12", "x = 9 : {3/4} = 9 · {4/3} = 12", ["Multipliziere mit 4 und teile dann durch 3."], loese(lambda x: F(3, 4) * x, lambda x: 9)],
        ]),
        A("Mit Klammern", 7, "Löse zuerst die Klammern auf. Achte auf ein Minus davor.", [
            ["$4x − 3 = 2 · (x + 5)$", "§6,5", "4x − 3 = 2x + 10, also 2x = 13 und x = 6,5", ["2 · (x + 5) = 2x + 10"], loese(lambda x: 4 * x - 3, lambda x: 2 * (x + 5))],
            ["$3 · (x − 4) = −(x − 8)$", "§5", "3x − 12 = −x + 8, also 4x = 20 und x = 5", ["Das Minus dreht beide Zeichen um: −x + 8"], loese(lambda x: 3 * (x - 4), lambda x: -(x - 8))],
            ["$5x − (2x + 7) = 8$", "§5", "5x − 2x − 7 = 8, also 3x = 15 und x = 5", ["−(2x + 7) = −2x − 7"], loese(lambda x: 5 * x - (2 * x + 7), lambda x: 8)],
            ["$−2 · (3 − x) = 4x + 2$", "§-4", "−6 + 2x = 4x + 2, also −8 = 2x und x = −4", ["−2 · (−x) = 2x"], loese(lambda x: -2 * (3 - x), lambda x: 4 * x + 2)],
            ["$0,5 · (4x − 6) = x + 1$", "§4", "2x − 3 = x + 1, also x = 4", ["Die Hälfte von 4x ist 2x, die Hälfte von 6 ist 3."], loese(lambda x: F(1, 2) * (4 * x - 6), lambda x: x + 1)],
        ]),
        A("Wenn x² wegfällt", 8, "Auf beiden Seiten steht gleich viel x^2. Zieh es ab, dann bleibt eine einfache Gleichung.", [
            ["$x^2 + 3x = x^2 + 12$", "§4", "x^2 fällt weg: 3x = 12, also x = 4", ["Zieh x^2 auf beiden Seiten ab."], loese(lambda x: x * x + 3 * x, lambda x: x * x + 12)],
            ["$x · (x + 5) = x^2 − 10$", "§-2", "x^2 + 5x = x^2 − 10, also 5x = −10 und x = −2", ["x · (x + 5) = x^2 + 5x"], loese(lambda x: x * (x + 5), lambda x: x * x - 10)],
            ["$(x + 2) · (x + 3) = x^2 + 1$", "§-1", "x^2 + 5x + 6 = x^2 + 1, also 5x = −5 und x = −1", ["Jedes mal jedes: x^2 + 3x + 2x + 6"], loese(lambda x: (x + 2) * (x + 3), lambda x: x * x + 1)],
            ["$(4 − x) · (4 + x) = x · (8 − x)$", "§2", "16 − x^2 = 8x − x^2, also 16 = 8x und x = 2", ["Links hilft die dritte binomische Formel: 16 − x^2"], loese(lambda x: (4 - x) * (4 + x), lambda x: x * (8 - x))],
            ["$3 · (x^2 − x) − 3x^2 = 2x + 20$", "§-4", "3x^2 − 3x − 3x^2 = −3x. Aus −3x = 2x + 20 folgt −5x = 20, also x = −4", ["Löse die Klammer auf. Was passiert mit 3x^2?"], loese(lambda x: 3 * (x * x - x) - 3 * x * x, lambda x: 2 * x + 20)],
        ]),
        A("Definitionsmenge", 8, "Welche Zahlen machen den Nenner zu 0? Diese Zahlen sind verboten.", [
            ["Welche Zahl darfst du nicht einsetzen? ${5/(x − 7)}$", "§7", "x − 7 = 0 für x = 7", ["Wann ist der Nenner 0?"], verboten(lambda x: x - 7)[0]],
            ["Welche Zahl darfst du nicht einsetzen? ${x + 1/(2x + 8)}$", "§-4", "2x + 8 = 0, also 2x = −8 und x = −4. Der Zähler ist egal.", ["Löse 2x + 8 = 0."], verboten(lambda x: 2 * x + 8)[0]],
            ["Welche beiden Zahlen darfst du nicht einsetzen? ${3/(x · (x + 5))}$", "§-5;0", "Ein Produkt ist 0, wenn ein Faktor 0 ist: x = 0 oder x = −5", ["Der Nenner besteht aus zwei Faktoren: x und x + 5"], verboten(lambda x: x * (x + 5))],
            ["Welche Definitionsmenge passt zu dieser Gleichung? ${2/(x − 1)} = {7/(3x)}$", ["*D = ℚ \\ {0; 1}", "D = ℚ \\ {1; 3}", "D = ℚ \\ {−1; 0}", "D = ℚ \\ {1}"], "x − 1 = 0 für x = 1, und 3x = 0 für x = 0", ["Schau dir beide Nenner an."], verboten(lambda x: (x - 1) * 3 * x) == [0, 1]],
            ["Zu welchem Nenner passt D = ℚ \\ {−2; 0}?", ["*3x · (x + 2)", "x · (x − 2)", "x + 2", "2x"], "3x · (x + 2) ist 0 für x = 0 und für x = −2.", ["Setz −2 und 0 in die Nenner ein. Beide Male muss 0 herauskommen."], verboten(lambda x: 3 * x * (x + 2)) == [-2, 0]],
        ]),
        A("Erste Bruchgleichungen", 8, "Multipliziere über Kreuz. Danach ist es eine ganz normale Gleichung.", [
            ["${12/x} = 3$", "§4", "12 = 3x, also x = 4", ["Multipliziere beide Seiten mit x."], bruch(lambda x: 12 / x, lambda x: 3)],
            ["${1/3} = {5/(x + 4)}$", "§11", "x + 4 = 15, also x = 11", ["Über Kreuz: 1 · (x + 4) = 3 · 5"], bruch(lambda x: F(1, 3), lambda x: 5 / (x + 4))],
            ["${3/x} = {5/(x + 2)}$", "§3", "3 · (x + 2) = 5x, also 3x + 6 = 5x und x = 3", ["Über Kreuz: 3 · (x + 2) = 5 · x"], bruch(lambda x: 3 / x, lambda x: 5 / (x + 2))],
            ["${1/x} = {1/(8 − x)}$", "§4", "8 − x = x, also 2x = 8 und x = 4", ["Gleiche Zähler: Dann müssen auch die Nenner gleich sein."], bruch(lambda x: 1 / x, lambda x: 1 / (8 - x))],
            ["${x/(x + 6)} = {1/4}$", "§2", "4x = x + 6, also 3x = 6 und x = 2", ["Über Kreuz: 4 · x = 1 · (x + 6)"], bruch(lambda x: x / (x + 6), lambda x: F(1, 4))],
        ]),
        A("Lösung und Probe", 7, "", schritte=[
            S("ordnen", "Ist 2 eine Lösung?", "Setz 2 für x ein und rechne beide Seiten aus.", ["Kommt links und rechts dasselbe heraus, ist 2 eine Lösung."], gruppen=["2 ist Lösung", "2 ist keine Lösung"], dinge=[["3x + 1 = 7", 0], ["x^2 = 8 − x", 1], ["{6/x} = x + 1", 0], ["5 − x = x + 2", 1], ["(x − 2) · (x + 4) = 0", 0], ["{x/(x − 2)} = 0", 1]]),
            T("Mit der Probe prüfst du dein Ergebnis und auch das von anderen.", [
                ["Sina hat L = {−1} heraus. Stimmt das? $2 · (x + 3) = −5x − 1$", ["*ja", "nein"], "Links 2 · 2 = 4, rechts 5 − 1 = 4", ["Setz −1 auf beiden Seiten ein."], 2 * (-1 + 3) == -5 * -1 - 1],
                ["Emil hat L = {3} heraus. Warum kann das nicht stimmen? ${4/(x − 3)} = {1/x}$", ["*Für x = 3 wird ein Nenner 0.", "3 ist keine rationale Zahl.", "Der Zähler 4 ist größer als 1."], "3 gehört nicht zur Definitionsmenge D = ℚ \\ {0; 3}.", ["Setz 3 in die Nenner ein."], verboten(lambda x: x * (x - 3)) == [0, 3]],
                ["Wie heißt die Lösung wirklich? ${4/(x − 3)} = {1/x}$", "§-1", "4x = x − 3, also 3x = −3 und x = −1", ["Über Kreuz: 4 · x = 1 · (x − 3)"], bruch(lambda x: 4 / (x - 3), lambda x: 1 / x)],
                ["Welche Gleichung hat die Lösung −2?", ["*x^2 + x = 2", "x^2 − x = 2", "3x = 6", "8 : x = 4"], "(−2)^2 + (−2) = 4 − 2 = 2", ["Setz −2 überall ein. (−2)^2 = 4"], (-2) ** 2 + (-2) == 2],
            ]),
        ]),
        A("Schwierige Bruchgleichungen", 9, "Setz beim Multiplizieren über Kreuz immer Klammern.", [
            ["${3/(x + 5)} = {2/(x + 2)}$", "§4", "3 · (x + 2) = 2 · (x + 5), also 3x + 6 = 2x + 10 und x = 4", ["Über Kreuz: 3 · (x + 2) = 2 · (x + 5)"], bruch(lambda x: 3 / (x + 5), lambda x: 2 / (x + 2))],
            ["${4/(3x + 6)} = {1/(2x)}$", "§1,2", "8x = 3x + 6, also 5x = 6 und x = 1,2", ["Über Kreuz: 4 · 2x = 1 · (3x + 6)"], bruch(lambda x: 4 / (3 * x + 6), lambda x: 1 / (2 * x))],
            ["$3 = {x/(x + 4)}$", "§-6", "3 · (x + 4) = x, also 3x + 12 = x und x = −6", ["Multipliziere beide Seiten mit x + 4."], bruch(lambda x: 3, lambda x: x / (x + 4))],
            ["${5/(2x)} = {2/(x − 1)}$", "§5", "5 · (x − 1) = 4x, also 5x − 5 = 4x und x = 5", ["Über Kreuz: 5 · (x − 1) = 2 · 2x"], bruch(lambda x: 5 / (2 * x), lambda x: 2 / (x - 1))],
            ["${2x/(3x − 1)} = {3/4}$", "§3", "8x = 9x − 3, also x = 3", ["Über Kreuz: 4 · 2x = 3 · (3x − 1)"], bruch(lambda x: 2 * x / (3 * x - 1), lambda x: F(3, 4))],
        ]),
        A("Gleichungen im Alltag", 9, "Überlege zuerst, wofür x steht. Stell dann die Gleichung auf.", [
            [raten + "Ein Fahrrad kostet 690 €. x ist die Zahl der Monate. Welche Gleichung passt?", ["*690 = 150 + 45x", "690 = 45 + 150x", "690 = 195x", "690 = 45x − 150"], "Die Anzahlung kommt einmal dazu, die 45 € kommen x-mal.", ["Wie viel ist nach 2 Monaten bezahlt?"], 150 + 45 * 12 == 690],
            [raten + "Ein Fahrrad kostet 690 €. Nach wie vielen Monaten ist es bezahlt?", "§12", "45x = 540, also x = 12", ["Zieh zuerst die Anzahlung ab."], (690 - 150) / 45],
            ["Zwei Busse bringen 92 Kinder ins Schullandheim. Im großen Bus sitzen 18 Kinder mehr als im kleinen. Wie viele sitzen im kleinen?", "§37", "x + x + 18 = 92, also 2x = 74 und x = 37", ["Im kleinen Bus sitzen x Kinder, im großen x + 18."], (92 - 18) / 2],
            [garten + "Der Umfang ist 40 m. Wie groß ist x?", "§7|m", "2 · (x + 6) + 2 · x = 40, also 4x + 12 = 40 und x = 7", ["Umfang: beide Seiten doppelt"], (40 - 12) / 4],
            ["Lisa ist heute x Jahre alt, ihre Mutter viermal so alt. In 6 Jahren ist die Mutter dreimal so alt wie Lisa. Wie alt ist Lisa heute?", "§12", "4x + 6 = 3 · (x + 6), also 4x + 6 = 3x + 18 und x = 12", ["In 6 Jahren sind beide 6 Jahre älter: x + 6 und 4x + 6"], loese(lambda x: 4 * x + 6, lambda x: 3 * (x + 6))],
        ]),
        A("Zahlen und Brüche gesucht", 9, "Nenn die gesuchte Zahl x und schreib die Geschichte als Gleichung.", [
            ["Addierst du zum Zähler und zum Nenner von {1/5} dieselbe Zahl, bekommst du {1/2}. Welche Zahl ist es?", "§3", "{1 + x/5 + x} = {1/2}, also 2 + 2x = 5 + x und x = 3. Probe: {4/8} = {1/2}", ["Aus 1 und 5 wird 1 + x und 5 + x."], bruch(lambda x: (1 + x) / (5 + x), lambda x: F(1, 2))],
            ["Das Dreifache einer Zahl ist so groß wie die Summe aus der Zahl und 9. Wie heißt sie?", "§4,5", "3x = x + 9, also 2x = 9 und x = 4,5", ["Schreib: 3x = x + 9"], loese(lambda x: 3 * x, lambda x: x + 9)],
            ["Teilst du 60 durch eine Zahl, kommt dasselbe heraus, wie wenn du 84 durch die um 2 größere Zahl teilst. Wie heißt die kleinere Zahl?", "§5", "{60/x} = {84/(x + 2)}, also 60x + 120 = 84x und x = 5", ["Schreib beide Seiten als Bruch."], bruch(lambda x: 60 / x, lambda x: 84 / (x + 2))],
            ["Das Produkt zweier aufeinanderfolgender ganzer Zahlen ist um 7 größer als das Quadrat der kleineren. Wie heißt die kleinere?", "§7", "x · (x + 1) = x^2 + 7, also x = 7. Probe: 7 · 8 = 56 und 49 + 7 = 56", ["Die Zahlen heißen x und x + 1.", "x^2 fällt weg."], loese(lambda x: x * (x + 1), lambda x: x * x + 7)],
            ["Verlängerst du die Seiten eines Quadrats um 3 cm, wächst die Fläche um 51 cm². Wie lang war eine Seite?", "§7|cm", "(x + 3)^2 = x^2 + 51, also 6x + 9 = 51 und x = 7", ["Neue Fläche: (x + 3)^2, alte Fläche: x^2"], loese(lambda x: (x + 3) ** 2, lambda x: x * x + 51)],
        ]),
        A("Fehler finden", 8, "Im Test sollst du Fehler nicht nur finden, sondern auch beschreiben.", [
            ["Paul rechnet: 3 · (x − 2) = 9, also 3x − 2 = 9. Was ist falsch?", ["*Er hat die 2 nicht mit 3 malgenommen.", "Er hat das Vorzeichen vertauscht.", "Er hätte zuerst 9 abziehen müssen."], "3 · (x − 2) = 3x − 6", ["Löse die Klammer selbst auf."], True],
            ["Zoe rechnet: 7 − 2x = 1, also 2x = −6. Was ist falsch?", ["*Ein Vorzeichen stimmt nicht.", "Sie hat falsch geteilt.", "Sie hätte durch 7 teilen müssen."], "−2x = 1 − 7 = −6, also 2x = 6 und x = 3", ["Zieh auf beiden Seiten 7 ab. Was steht dann links?"], loese(lambda x: 7 - 2 * x, lambda x: 1) == 3],
            ["Warum muss bei {x/(x − 5)} eine Definitionsmenge dabeistehen?", ["*Für x = 5 würdest du durch 0 teilen.", "Für x = 0 wird der Zähler 0.", "x steht zweimal im Bruch."], "Der Nenner x − 5 ist für x = 5 null. Durch 0 kann man nicht teilen.", ["Was darf bei einem Bruch nie unten stehen?"], verboten(lambda x: x - 5) == [5]],
            ["Ida löst {2/x} = {3/(x + 4)} und schreibt 2x + 4 = 3x. Was hat sie vergessen?", ["*die Klammer um x + 4", "die Definitionsmenge", "das x im Nenner"], "2 · (x + 4) = 2x + 8 = 3x, also x = 8", ["Was wird mit 2 malgenommen?"], bruch(lambda x: 2 / x, lambda x: 3 / (x + 4)) == 8],
            ["Was kommt heraus? $5 · (x + 1) = 5x + 2$", ["*Es gibt keine Lösung.", "x = 1", "x = 0", "Jede Zahl ist Lösung."], "5x + 5 = 5x + 2, also 5 = 2. Das ist nie wahr.", ["Löse die Klammer auf und zieh 5x ab."], all(5 * (x + 1) != 5 * x + 2 for x in range(-9, 9))],
        ]),
    ],
)

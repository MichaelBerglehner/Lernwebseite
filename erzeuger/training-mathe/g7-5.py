# Grundwissentest Mathematik 7, Kachel 5: Terme und Gleichungen
from grund import *

# ---------- Bilder ----------
w1 = wertetafel("g7-5a", [-2, -1, 0, 3], [2, -1, -2, 6], "Wertetabelle. x: −2, −1, 0, 3. T(x): 2, −1, −2, 6")
w2 = wertetafel("g7-5b", [0, 1, 2, 5], [-4, -1, 2, 11], "Wertetabelle. x: 0, 1, 2, 5. T(x): −4, −1, 2, 11")
assert all(3 * x - 4 == t for x, t in zip((0, 1, 2, 5), (-4, -1, 2, 11)))


def hoelzchen():
    "Drei Figuren aus Hölzchen: 1, 2 und 3 Quadrate in einer Reihe"
    u, o, x0 = 42, "", 18
    for n in (1, 2, 3):
        for i in range(n + 1):
            o += P(f"M{x0 + i * u} {24 + 5}V{24 + u - 5}", "none", 6.5, "#b9814a")
        for i in range(n):
            o += P(f"M{x0 + i * u + 5} 24h{u - 10}M{x0 + i * u + 5} {24 + u}h{u - 10}", "none", 6.5, "#b9814a")
        o += text(x0 + n * u / 2, 24 + u + 34, f"{n}. Figur", 19)
        x0 += n * u + 50
    return speicher("g7-5c", x0 - 30, 112, o, "Drei Figuren aus Hölzchen: ein Quadrat, zwei Quadrate nebeneinander und drei Quadrate nebeneinander. Benachbarte Quadrate teilen sich ein Hölzchen.")


hz = hoelzchen()


def tische():
    "Zwei Reihen aus Tischen: ein Tisch mit 4 Stühlen, drei Tische mit 8 Stühlen"
    u, o, x0 = 52, "", 40
    for n in (1, 3):
        o += P(f"M{x0} 40h{n * u}v{u}h-{n * u}z", "#e9cfa4", 3) + "".join(P(f"M{x0 + i * u} 40v{u}", "none", 2.4) for i in range(1, n))
        for i in range(n):
            o += kreis(x0 + (i + 0.5) * u, 25, 10, "#3c8dc4", 2.6) + kreis(x0 + (i + 0.5) * u, 55 + u, 10, "#3c8dc4", 2.6)
        o += kreis(x0 - 15, 40 + u / 2, 10, "#3c8dc4", 2.6) + kreis(x0 + n * u + 15, 40 + u / 2, 10, "#3c8dc4", 2.6)
        x0 += n * u + 76
    return speicher("g7-5d", x0 - 36, 132, o, "Von oben gesehen: Um einen quadratischen Tisch sitzen 4 Personen. Um drei Tische in einer Reihe sitzen 8 Personen, oben und unten je drei und an den Enden je eine.")


ti = tische()
k = Gitter(-2, 4, -3, 5, u=40)
for x in (-1, 0, 1, 2):
    k.p(x, 2 * x - 1, "", c=ROT, r=6.5)
pk = k.bild("g7-5e", "Koordinatensystem mit vier roten Punkten bei (−1 | −3), (0 | −1), (1 | 1) und (2 | 3)")

kachel(
    "gwt-7/5-terme",
    titel="Terme und Gleichungen",
    bild="bilder/mathe/jst-gleichungen.svg",
    info="Einsetzen, Lösen, Muster",
    material=OHNE,
    start="Mach nach jeder Gleichung die Probe: Setz deine Zahl ein und schau, ob links und rechts dasselbe herauskommt.",
    videos=[
        ["Was ist ein Term?", "rdktq4yjTZ4", "5:06"],
        ["Terme zusammenfassen", "oOD9JnBbHDE", "5:56"],
        ["Was ist eine Gleichung?", "00mfrzXdQm0", "3:52"],
        ["Gleichungen lösen", "_pJnBA2UFcU", "5:57"],
        ["Gibt es eine Lösung?", "-OJdbIzmLQs", "2:58"],
    ],
    wissen=dict(
        text=[
            "<b>Einsetzen:</b> Schreib statt x die Zahl hin. Bei Minuszahlen gehört eine Klammer dazu: T(−2) = (−2)^2 + 1 = 5",
            "<b>Zusammenfassen:</b> Nur Gleiches gehört zusammen: 3x + 5 + 2x = 5x + 5",
            "<b>Gleichung lösen:</b> Mach auf beiden Seiten dasselbe, bis x allein steht. Plus wird mit minus rückgängig gemacht, mal mit geteilt.",
            "<b>Zuerst aufräumen:</b> x − (−2) ist x + 2, und 3 − 9 ist −6.",
            "<b>Lösungsmenge:</b> x = 4 schreibst du als L = {4}. Gibt es keine Lösung, bleibt sie leer: L = { }",
            "<b>Grundmenge:</b> Sie sagt dir, welche Zahlen du einsetzen darfst. ℕ: 1, 2, 3, … · ℤ: auch 0 und −1, −2, … · ℚ: auch Brüche",
        ],
    ),
    reihen=[
        A("Zahlen einsetzen", 6, "Schreib den Term zuerst mit der eingesetzten Zahl auf.", [
            ["Berechne T(5). $T(x) = 3x − 4$", "§11", "3 · 5 − 4 = 15 − 4 = 11", ["3x heißt 3 · x."], 3 * 5 - 4],
            ["Berechne T(6). $T(x) = 10 − x : 2$", "§7", "10 − 6 : 2 = 10 − 3 = 7", ["Punkt vor Strich"], 10 - 6 / 2],
            ["Berechne T(3). $T(x) = x^2 − x$", "§6", "3 · 3 − 3 = 9 − 3 = 6", ["x^2 heißt x · x."], 3**2 - 3],
            ["Berechne T(−1). $T(x) = 2 · (x + 3)$", "§4", "2 · (−1 + 3) = 2 · 2 = 4", ["In der Klammer steht −1 + 3."], 2 * (-1 + 3)],
            ["Berechne T(−2). $T(x) = x^2 + 1$", "§5", "(−2)^2 + 1 = 4 + 1 = 5", ["Setz die Zahl mit Klammer ein: (−2)^2"], (-2) ** 2 + 1],
        ]),
        A("Gleichungen mit plus und minus", 6, "Was steht bei x? Mach auf beiden Seiten das Gegenteil davon.", [
            ["Löse die Gleichung: $x + 7 = 12$", "§5", "Auf beiden Seiten − 7: x = 5", ["Das Gegenteil von + 7 ist − 7."], 12 - 7],
            ["Löse die Gleichung: $x − 4 = −9$", "§-5", "Auf beiden Seiten + 4: x = −9 + 4 = −5", ["Das Gegenteil von − 4 ist + 4."], -9 + 4],
            ["Löse die Gleichung: $8 + x = 3$", "§-5", "Auf beiden Seiten − 8: x = 3 − 8 = −5", ["Zieh auf beiden Seiten 8 ab."], 3 - 8],
            ["Löse die Gleichung: $x − 2,5 = 4$", "§6,5", "Auf beiden Seiten + 2,5: x = 6,5", ["Das Gegenteil von − 2,5 ist + 2,5."], 4 + 2.5],
            ["Was machst du hier auf beiden Seiten? $x + 6 = 2$", ["*− 6", "+ 6", "− 2", ": 6"], "Das + 6 soll weg, also − 6. Dann steht x = −4 da.", ["Was muss links verschwinden?"], 2 - 6 == -4],
        ]),
        A("Gleichungen mit mal und geteilt", 6, "Das Gegenteil von mal ist geteilt, und umgekehrt.", [
            ["Löse die Gleichung: $6x = 42$", "§7", "Auf beiden Seiten durch 6: x = 7", ["6x heißt 6 · x."], 42 / 6],
            ["Löse die Gleichung: $−4x = 20$", "§-5", "Auf beiden Seiten durch −4: x = −5", ["Du teilst durch −4. Achte auf das Vorzeichen."], 20 / -4],
            ["Löse die Gleichung: $x : 3 = −5$", "§-15", "Auf beiden Seiten mal 3: x = −15", ["Das Gegenteil von : 3 ist · 3."], -5 * 3],
            ["Löse die Gleichung: $0,5x = 8$", "§16", "Auf beiden Seiten durch 0,5: x = 16", ["Die Hälfte von x ist 8."], 8 / 0.5],
            ["Löse die Gleichung: $5x = 2$", "§0,4", "Auf beiden Seiten durch 5: x = {2/5} = 0,4", ["Die Lösung muss keine ganze Zahl sein."], 2 / 5],
        ]),
        A("Wertetabellen", 8, "", schritte=[
            S("tabelle", "Tabelle ausfüllen", "Setz jede Zahl in den Term ein: T(x) = 2x − 3", ["Für x = 4 rechnest du 2 · 4 − 3."], kopf=["x", "T(x)"], zeilen=[["−1", "[[-5]]"], ["0", "[[-3]]"], ["4", "[[5]]"]]),
            T("Die Tabelle gehört zum Term T(x) = x^2 − 2. Ein Wert darin stimmt nicht.", [
                [w1 + "Bei welcher Zahl für x ist der Fehler?", ["−2", "−1", "0", "*3"], "3 · 3 − 2 = 7, in der Tabelle steht aber 6. Die anderen drei stimmen.", ["Setz alle vier Zahlen ein.", "(−2)^2 = 4"], [x * x - 2 == t for x, t in zip((-2, -1, 0, 3), (2, -1, -2, 6))] == [True, True, True, False]],
                [w1 + "Welcher Wert gehört an diese Stelle?", "§7", "3^2 − 2 = 9 − 2 = 7", ["Setz x = 3 ein."], 3**2 - 2],
                ["Für welche zwei Zahlen hat T(x) = x^2 − 2 den Wert 23?", "§5;-5", "x^2 = 25, also x = 5 oder x = −5", ["Welche Zahlen ergeben mit sich selbst malgenommen 25?"], (5, -5)],
            ]),
        ]),
        A("Zuerst aufräumen", 8, "Rechne auf jeder Seite aus, was geht. Dann löst du die Gleichung.", [
            ["Löse die Gleichung: $x − (−3) = 1,5$", "§-1,5", "x + 3 = 1,5, also x = 1,5 − 3 = −1,5", ["Aus − (−3) wird + 3."], 1.5 - 3],
            ["Löse die Gleichung: $−2x = 10 − 4$", "§-3", "−2x = 6, also x = 6 : (−2) = −3", ["Rechne zuerst 10 − 4."], (10 - 4) / -2],
            ["Löse die Gleichung: $x : 2 = 3 − 8$", "§-10", "x : 2 = −5, also x = −5 · 2 = −10", ["Rechts steht −5."], (3 - 8) * 2],
            ["Löse die Gleichung: $7 = x + (−5)$", "§12", "7 = x − 5, also x = 7 + 5 = 12", ["+ (−5) ist dasselbe wie − 5. Und x darf auch rechts stehen."], 7 + 5],
            ["Löse die Gleichung: $3^3 = x + 20$", "§7", "27 = x + 20, also x = 7", ["3^3 = 3 · 3 · 3"], 3**3 - 20],
            ["Löse die Gleichung: $−x = 8$", "§-8", "−x ist die Gegenzahl von x. Wenn sie 8 ist, dann ist x = −8.", ["−x ist dasselbe wie −1 · x."], -8],
        ]),
        A("Terme zusammenfassen", 7, "Schreib ohne Leerzeichen, zum Beispiel 4x+7.", [
            ["Fasse zusammen: $3x + 5 + 2x$", "§term:5x+5", "3x + 2x = 5x, die 5 bleibt stehen: 5x + 5", ["Was hat ein x und was nicht?"], lambda x: 3 * x + 5 + 2 * x],
            ["Fasse zusammen: $7x − 10x$", "§term:-3x", "7 − 10 = −3, also −3x", ["Rechne nur mit den Zahlen vor dem x."], lambda x: 7 * x - 10 * x],
            ["Fasse zusammen: $2 · x · 6$", "§term:12x", "2 · 6 = 12, also 12x", ["Bei mal darfst du vertauschen."], lambda x: 2 * x * 6],
            ["Fasse zusammen: $−8 + 4x + 3^2$", "§term:4x+1", "3^2 = 9 und −8 + 9 = 1, also 4x + 1", ["Rechne zuerst die Potenz aus."], lambda x: -8 + 4 * x + 3**2],
            ["Fasse zusammen: $9 − x + 3 − 2x$", "§term:12-3x", "9 + 3 = 12 und −x − 2x = −3x, also 12 − 3x", ["−x ist dasselbe wie −1x."], lambda x: 9 - x + 3 - 2 * x],
            ["Welcher Term ist dasselbe wie x + x + x + 4?", ["*3x + 4", "x^3 + 4", "7x", "3x · 4"], "Dreimal x ist 3x. Die 4 hat kein x und bleibt stehen.", ["Setz zum Vergleich x = 2 ein."], 2 + 2 + 2 + 4 == 3 * 2 + 4],
        ]),
        A("Muster fortsetzen", 8, "Überlege, was bei jeder neuen Figur dazukommt.", [
            [hz + "Wie viele Hölzchen brauchst du für die 4. Figur?", "§13", "4, 7, 10: Es kommen immer 3 dazu, also 13", ["Zähle die Hölzchen der ersten drei Figuren."], 3 * 4 + 1],
            [hz + "Welcher Term sagt dir, wie viele Hölzchen du für x Quadrate brauchst?", ["*3x + 1", "4x", "x + 3", "4x + 3"], "Jedes Quadrat braucht 3 Hölzchen, dazu kommt ganz am Anfang noch eines.", ["Prüfe mit x = 1 und mit x = 3."], [3 * x + 1 for x in (1, 2, 3)] == [4, 7, 10]],
            [hz + "Wie viele Hölzchen brauchst du für 20 Quadrate?", "§61", "3 · 20 + 1 = 61", ["Setz x = 20 in den Term 3x + 1 ein."], 3 * 20 + 1],
            [hz + "Du hast 40 Hölzchen. Wie viele Quadrate kannst du damit in einer Reihe legen?", "§13", "40 − 1 = 39 und 39 : 3 = 13", ["Leg das erste Hölzchen beiseite. Wie oft reichen die übrigen für je 3?"], (40 - 1) / 3],
            [ti + "So sitzen Gäste an Tischen, die in einer Reihe stehen. Wie viele haben an 6 Tischen Platz?", "§14", "An jedem Tisch sitzen oben und unten zwei, dazu zwei an den Enden: 6 · 2 + 2 = 14", ["Wie viele kommen mit jedem neuen Tisch dazu?"], 2 * 6 + 2],
        ]),
        A("Welcher Term passt?", 9, "Bei Tabellen und Punkten hilft oft x = 0 am schnellsten.", [
            [w2 + "Welcher Term gehört zu dieser Tabelle?", ["*3x − 4", "x − 4", "2x − 4", "−4x"], "Bei x = 0 kommt −4 heraus. Und bei jedem Schritt werden es 3 mehr.", ["Alle vier Terme prüfst du mit x = 1."], 3 * 1 - 4 == -1],
            [pk + "Welcher Term gehört zu den roten Punkten? Die Werte von T(x) stehen an der y-Achse.", ["*2x − 1", "x − 1", "−2x − 1", "2x + 1"], "Bei x = 0 ist der Wert −1, bei x = 1 ist er 1 und bei x = 2 ist er 3.", ["Lies den Wert bei x = 0 und bei x = 1 ab."], [2 * x - 1 for x in (-1, 0, 1, 2)] == [-3, -1, 1, 3]],
            [pk + "Der Punkt für x = 6 liegt nicht mehr im Bild. Welchen Wert hat T(6)?", "§11", "2 · 6 − 1 = 11", ["Setz x = 6 in den Term 2x − 1 ein."], 2 * 6 - 1],
            ["Eine Fahrt mit dem Taxi kostet 4 € und dazu 2 € für jeden Kilometer. Welcher Term passt für x Kilometer?", ["*2x + 4", "4x + 2", "6x", "2 · (x + 4)"], "Die 4 € zahlt man nur einmal, die 2 € für jeden Kilometer.", ["Wie viel kosten 3 Kilometer? Prüfe damit alle vier Terme."], 2 * 3 + 4 == 10],
            ["Welcher Term passt zu „das Dreifache der Differenz aus x und 5“?", ["*3 · (x − 5)", "3x − 5", "3 · x + 5", "x − 5 · 3"], "Zuerst wird die Differenz gerechnet, deshalb braucht sie eine Klammer.", ["Was wird verdreifacht: x oder die ganze Differenz?"], True],
        ]),
        A("Gibt es eine Lösung?", 8, "Löse die Gleichung und schau dann nach: Gehört deine Zahl zur Grundmenge?", [
            ["Welche Lösungsmenge ist richtig? G = ℕ $x + 9 = 4$", ["*L = { }", "L = {−5}", "L = {5}", "L = {13}"], "x wäre −5. Das ist keine natürliche Zahl, also gibt es hier keine Lösung.", ["Löse die Gleichung. Ist deine Zahl eine natürliche Zahl?"], 4 - 9 == -5],
            ["Welche Lösungsmenge ist richtig? G = ℤ $2x = −16$", ["*L = {−8}", "L = { }", "L = {8}", "L = {−14}"], "−16 : 2 = −8, und −8 ist eine ganze Zahl.", ["Zu den ganzen Zahlen gehören auch negative."], -16 / 2 == -8],
            ["In welcher Grundmenge hat diese Gleichung eine Lösung? $4x = 6$", ["ℕ", "ℤ", "*ℚ"], "x = 6 : 4 = 1,5. Brüche und Kommazahlen gibt es nur in ℚ.", ["Löse die Gleichung. Was für eine Zahl kommt heraus?"], 6 / 4 == 1.5],
            ["Wie viele Lösungen hat diese Gleichung? $x + 5 = x$", ["*keine", "eine", "unendlich viele"], "Wenn du zu einer Zahl 5 dazuzählst, kommt nie dieselbe Zahl heraus.", ["Probiere ein paar Zahlen aus."], True],
            ["Wie viele Lösungen hat diese Gleichung? G = ℚ $2 · x = x + x$", ["keine", "eine", "*unendlich viele"], "Links und rechts steht dasselbe. Jede Zahl ist eine Lösung.", ["Probiere es mit 1, mit 10 und mit −3."], all(2 * x == x + x for x in (1, 10, -3))],
        ]),
        A("Gleichungen aus Texten", 9, "Schreib zuerst auf, wofür x steht.", [
            ["Fünf gleiche Hefte kosten zusammen 6,50 €. Wie viel kostet eines?", "§1,3|€", "5x = 6,5, also x = 6,5 : 5 = 1,3", ["5 · x = 6,50"], 6.5 / 5],
            ["Drei Freunde teilen sich einen Gewinn gleichmäßig. Jeder bekommt 12,40 €. Wie hoch war der Gewinn?", "§37,2|€", "x : 3 = 12,4, also x = 12,4 · 3 = 37,2", ["x : 3 = 12,40"], 12.4 * 3],
            ["Ich denke mir eine Zahl und ziehe −8 davon ab. Dann habe ich 3. Wie heißt meine Zahl?", "§-5", "x − (−8) = 3, also x + 8 = 3 und x = −5", ["Schreib die Gleichung auf: x − (−8) = 3"], 3 - 8],
            ["Zwei Zahlen haben die Summe 21. Die eine ist doppelt so groß wie die andere. Wie heißt die kleinere?", "§7", "x + 2x = 3x = 21, also x = 7", ["Nenn die kleinere x. Dann ist die andere 2x."], 21 / 3],
            ["Zwei Zahlen haben die Summe 30. Die eine ist um 4 größer als die andere. Wie heißen beide?", "§13;17", "Ohne die 4 sind es 26, also zweimal 13. Die größere ist 13 + 4 = 17.", ["Zieh die 4 zuerst ab. Dann sind beide gleich groß."], (13, 17)],
            ["Ein Rechteck ist 30 cm² groß und 4 cm breit. Wie lang ist es?", "§7,5|cm", "4x = 30, also x = 30 : 4 = 7,5", ["Länge mal Breite ist der Flächeninhalt: 4 · x = 30"], 30 / 4],
        ]),
    ],
)

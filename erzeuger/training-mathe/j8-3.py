# Jahrgangsstufentest Mathematik 8 II/III, Kachel 3: Gleichungen und Ungleichungen
from jst import *

# ---------- Bilder ----------
s1 = strahl("j8-3a", -4, 2, -2, True, True, "Zahlenstrahl: Die Zahlen ab −2 nach rechts sind rot. Der Punkt bei −2 ist ausgefüllt.")
s2 = strahl("j8-3b", -1, 5, 3, False, False, "Zahlenstrahl: Die Zahlen links von 3 sind rot. Der Kreis bei 3 ist leer.")
s3 = strahl("j8-3c", -3, 3, -1, True, False, "Zahlenstrahl: Die Zahlen rechts von −1 sind rot. Der Kreis bei −1 ist leer.")

f = Figur(-0.4, 7.3, -0.4, 5, u=46)
E = [(0, 0), (6.6, 0), (5.6, 4.2), (1, 4.9)]
f.s(*E, zu=True, fill="#dff0d0")
for p in E:
    f.p(*p, r=6)
f.t(3.3, -0.66, "x + 5", 25).t(6.75, 2.1, "15", 25).t(3.5, 4.95, "x", 25).t(-0.15, 2.5, "20", 25)
beet = f.bild("j8-3d", "Viereckiger Garten mit den Seiten x + 5, 15, x und 20, alle Angaben in Meter")

f = Figur(-0.5, 7, -0.45, 3, u=46)
f.s((0, 0), (7, 0), (7, 3), (0, 3), zu=True, fill="#d3e9f1").t(3.5, -0.68, "2x", 25).t(-0.45, 1.35, "6", 25)
for S_, a in (((0, 0), 0), ((7, 0), 90), ((7, 3), 180), ((0, 3), 270)):
    f.recht(S_, a)
rechteck = f.bild("j8-3e", "Rechteck mit den Seitenlängen 2x und 6")


def golf():
    "Minigolfbahn mit Preisen"
    o = P("M0 236H400V300H0Z", "#cfe6c2", 0) + P("M36 262L120 214H364L322 262Z", "#3f9c55", 4) + kreis(292, 238, 8, "#11181b") + P("M292 238V150L340 166 292 182", "#d8342a", 4) + kreis(106, 242, 9, "#fff", 3)
    o += P("M40 24H360V132H40Z", "#11181b", 4) + text(200, 66, "Eintritt 6 €", 27, "#fff", halo="") + text(200, 108, "jede Runde 4 €", 27, "#ffd21f", halo="")
    return speicher("j8-3f", 400, 300, o, "Minigolfbahn mit Preistafel: Eintritt 6 Euro, jede Runde 4 Euro")


minigolf = golf()

kachel(
    "3-gleichungen",
    titel="Gleichungen",
    bild="bilder/mathe/jst-gleichungen.svg",
    info="Gleichungen und Ungleichungen",
    material=OHNE,
    start="Gleichungen und Ungleichungen bringen im Test besonders viele Punkte. Mach am Schluss immer die Probe.",
    videos=[
        ["Gleichungen lösen", "CJfGugMY1WQ", "5:30"],
        ["Gleichungstypen", "jjzv3NTTnA0", "4:39"],
        ["Besondere Lösungsmengen", "N69wW8Q1H8w", "4:31"],
        ["Einfache Ungleichungen", "se7l3IDJx7s", "3:24"],
        ["Ungleichungen: Zeichen umdrehen", "GUmcyMHyOkQ", "3:29"],
        ["Ungleichungen: Lösungsmengen", "58luddcNuRo", "4:16"],
    ],
    wissen=dict(
        text=[
            "<b>So gehst du vor:</b> 1. Zusammenfassen. 2. Zahlen ohne x auf die andere Seite. 3. Durch die Zahl vor dem x teilen.",
            "<b>Waage:</b> Was du links machst, machst du auch rechts. 2x + 6 = 16, also 2x = 10, also x = 5.",
            "<b>Ungleichung:</b> Alles geht genauso. Nur wenn du mit einer negativen Zahl malnimmst oder durch sie teilst, drehst du das Zeichen um: −3x < 12, also x > −4.",
            "<b>Intervall:</b> [−2; ∞[ heißt: ab −2, und −2 gehört dazu. ]−2; ∞[ heißt: −2 gehört nicht dazu.",
            "<b>Grundmenge G:</b> Nur Zahlen daraus dürfen Lösung sein. ℕ = {1; 2; 3; …}, ℤ sind alle ganzen Zahlen, ℚ sind alle rationalen Zahlen.",
            "<b>x fällt weg:</b> Bleibt etwas Wahres stehen (3 < 8), sind alle Zahlen Lösung. Bleibt etwas Falsches stehen (7 = 4), ist die Lösungsmenge leer: L = { }",
        ],
    ),
    reihen=[
        A("Gleichungen lösen", 6, "Wie heißt x? Setz dein Ergebnis zur Probe ein.", [
            ["$x + 8 = 14$", "§6", "x = 14 − 8 = 6. Probe: 6 + 8 = 14", ["Ziehe auf beiden Seiten 8 ab."], 14 - 8],
            ["$5x = 20$", "§4", "x = 20 : 5 = 4. Probe: 5 · 4 = 20", ["Teile beide Seiten durch 5."], 20 / 5],
            ["$3x − 1 = 20$", "§7", "3x = 21, also x = 7. Probe: 3 · 7 − 1 = 20", ["Addiere zuerst 1 auf beiden Seiten."], 21 / 3],
            ["$10 − x = 12$", "§-2", "Von 10 muss man −2 abziehen, damit 12 herauskommt: x = −2. Probe: 10 − (−2) = 12", ["Das Ergebnis ist größer als 10. Welches Vorzeichen hat x also?"], 10 - 12],
            ["${1/4}x = 3$", "§12", "x = 3 · 4 = 12. Probe: Ein Viertel von 12 ist 3.", ["Multipliziere beide Seiten mit 4."], 3 * 4],
        ]),
        A("Erst zusammenfassen", 8, "Fasse zuerst jede Seite zusammen. Danach löst du die Gleichung wie gewohnt.", [
            ["$2x + 6 + 3x = 31$", "§5", "5x + 6 = 31, also 5x = 25 und x = 5", ["2x + 3x = 5x"], (31 - 6) / 5],
            ["$8x − 5 − 2x = 13$", "§3", "6x − 5 = 13, also 6x = 18 und x = 3", ["8x − 2x = 6x", "Addiere dann 5 auf beiden Seiten."], (13 + 5) / 6],
            ["$7x − 4 − 7 + x = 5$", "§2", "8x − 11 = 5, also 8x = 16 und x = 2", ["7x + x = 8x und −4 − 7 = −11"], (5 + 11) / 8],
            ["$12 = 5x − 3 − 2x$", "§5", "12 = 3x − 3, also 3x = 15 und x = 5", ["x darf auch rechts stehen. Fasse dort zusammen."], (12 + 3) / 3],
            ["$4,5x + 3 − 6,5x = 15$", "§-6", "−2x + 3 = 15, also −2x = 12 und x = −6", ["4,5 − 6,5 = −2"], (15 - 3) / (4.5 - 6.5)],
        ]),
        A("Ungleichungen verstehen", 7, "", schritte=[
            S("paare", "Was bedeutet das Zeichen?", "Wähle zu jeder Ungleichung die passenden Wörter.", ["Ein Strich unter dem Zeichen heißt: Die Zahl selbst gehört dazu."], paare=[["x < 5", "kleiner als 5"], ["x ≤ 5", "höchstens 5"], ["x > 5", "größer als 5"], ["x ≥ 5", "mindestens 5"]]),
            T("Ein voller Punkt heißt: Die Zahl gehört dazu. Ein leerer Kreis heißt: Sie gehört nicht dazu.", [
                [s1 + "Welche Ungleichung passt?", ["*x ≥ −2", "x > −2", "x ≤ −2", "x < −2"], "Die Zahlen rechts von −2 sind rot, und der Punkt ist voll: x ≥ −2", ["Sind die roten Zahlen größer oder kleiner als −2?"], True],
                [s2 + "Welche Ungleichung passt?", ["*x < 3", "x ≤ 3", "x > 3", "x ≥ 3"], "Die Zahlen links von 3 sind rot, und der Kreis ist leer: x < 3", ["Gehört die 3 dazu?"], True],
                ["Welche Zahl ist keine Lösung von x > 3?", ["*3", "3,1", "7", "100"], "3 ist nicht größer als 3.", ["Setz jede Zahl für x ein."], not 3 > 3 and all(z > 3 for z in (3.1, 7, 100))],
                ["Ein Aufzug trägt höchstens 600 kg. Welche Ungleichung passt zum Gewicht x?", ["*x ≤ 600", "x < 600", "x ≥ 600", "x > 600"], "Höchstens 600 heißt: 600 oder weniger.", ["Dürfen es genau 600 kg sein?"], True],
            ]),
        ]),
        A("Ungleichungen lösen", 9, "Rechne wie bei einer Gleichung. Nur beim Teilen durch eine negative Zahl drehst du das Zeichen um.", [
            ["Welche Zahl gehört in das Kästchen? $6x − 2x + 5 > 17$ $x > ☐$", "§3", "4x + 5 > 17, also 4x > 12 und x > 3", ["Fasse zuerst zusammen: 6x − 2x"], (17 - 5) / 4],
            ["Wie heißt die Lösung? $−3x < 12$", ["*x > −4", "x < −4", "x > 4", "x < 4"], "Beim Teilen durch −3 dreht sich das Zeichen um: x > −4. Probe mit 0: −3 · 0 = 0 < 12", ["12 : (−3) = −4", "Mach die Probe mit x = 0. Muss 0 eine Lösung sein?"], all((-3 * x < 12) == (x > -4) for x in range(-9, 9))],
            ["Wie heißt die Lösung? $8 − 2x ≥ 2$", ["*x ≤ 3", "x ≥ 3", "x ≤ 5", "x ≥ −3"], "−2x ≥ −6. Beim Teilen durch −2 dreht sich das Zeichen um: x ≤ 3", ["Ziehe zuerst 8 ab: −2x ≥ −6"], all((8 - 2 * x >= 2) == (x <= 3) for x in range(-9, 9))],
            ["Wie heißt die kleinste ganze Zahl, die Lösung ist? $5x + 4 > 20$", "§4", "5x > 16, also x > 3,2. Die nächste ganze Zahl ist 4.", ["Löse zuerst nach x auf.", "x > 3,2. Welche ganze Zahl kommt danach?"], min(x for x in range(-50, 50) if 5 * x + 4 > 20)],
            ["Wie viele natürliche Zahlen sind Lösung? ℕ = {1; 2; 3; …} $2x + 1 < 9$", "§3", "2x < 8, also x < 4. Das sind 1, 2 und 3, also 3 Zahlen.", ["Löse zuerst nach x auf. Zähle dann ab."], len([x for x in range(1, 50) if 2 * x + 1 < 9])],
        ]),
        A("Lösungsmengen", 8, "", schritte=[
            S("paare", "Ungleichung und Intervall", "Zeigt die Klammer zur Zahl, gehört die Zahl dazu: [3; ∞[. Zeigt sie weg, gehört sie nicht dazu: ]3; ∞[.", ["∞ bedeutet unendlich. Die Klammer bei ∞ zeigt immer nach außen."], paare=[["x > 3", "]3; ∞["], ["x ≥ 3", "[3; ∞["], ["x < 3", "]−∞; 3["], ["x ≤ 3", "]−∞; 3]"]]),
            T("Achte auf die Grundmenge G. Nur Zahlen aus G dürfen Lösung sein.", [
                [s3 + "Welches Intervall ist rot?", ["*]−1; ∞[", "[−1; ∞[", "]−∞; −1[", "]−∞; −1]"], "Rechts von −1, der Kreis ist leer. −1 gehört nicht dazu, die Klammer zeigt weg: ]−1; ∞[", ["Ist der Kreis bei −1 voll oder leer?"], True],
                ["Welche Lösungsmenge ist richtig? G = ℕ $x < 4$", ["*L = {1; 2; 3}", "L = {1; 2; 3; 4}", "L = ]−∞; 4[", "L = {3}"], "Natürliche Zahlen kleiner als 4: 1, 2 und 3", ["Zähle alle natürlichen Zahlen auf, die kleiner als 4 sind."], [x for x in range(1, 20) if x < 4] == [1, 2, 3]],
                ["Welche Lösungsmenge ist richtig? G = ℤ $4x + 6 = 16$", ["*L = { }", "L = {2,5}", "L = {2}", "L = ℤ"], "4x = 10, also x = 2,5. Das ist keine ganze Zahl, deshalb ist die Lösungsmenge leer.", ["Löse die Gleichung. Ist das Ergebnis eine ganze Zahl?"], (16 - 6) / 4 == 2.5],
                ["Warum ist die Lösungsmenge leer? G = ℕ $2x = −6$", ["*−3 ist keine natürliche Zahl.", "−6 kann man nicht durch 2 teilen.", "Links steht kein Minus."], "Die Gleichung ergibt x = −3. Diese Zahl gehört nicht zur Grundmenge.", ["Löse die Gleichung und schau dann auf G."], -6 / 2 == -3],
            ]),
        ]),
        A("Gleichungen zu Texten", 9, "Überlege zuerst, wofür x steht. Stell dann die Gleichung auf.", [
            [minigolf + "Lena zahlt 22 €. Welche Gleichung passt, wenn sie x Runden spielt?", ["*6 + 4x = 22", "4 + 6x = 22", "10x = 22", "4x − 6 = 22"], "Der Eintritt kommt einmal dazu, die 4 € kommen x-mal.", ["Was zahlt sie für 2 Runden?"], 6 + 4 * 4 == 22],
            [minigolf + "Wie viele Runden spielt Lena?", "§4", "6 + 4x = 22, also 4x = 16 und x = 4", ["Ziehe zuerst den Eintritt ab."], (22 - 6) / 4],
            ["Subtrahierst du vom Dreifachen einer Zahl 5, erhältst du die Summe aus 4 und 6. Wie heißt die Zahl?", "§5", "3x − 5 = 4 + 6, also 3x = 15 und x = 5", ["Das Dreifache einer Zahl ist 3x.", "3x − 5 = 10"], (4 + 6 + 5) / 3],
            ["Strom kostet 12 € im Monat und 0,30 € für jede Kilowattstunde. Familie Kaya will unter 60 € bleiben. Welche Ungleichung passt?", ["*12 + 0,30x < 60", "12 + 0,30x > 60", "12x + 0,30 < 60", "12,30x < 60"], "12 € einmal und x-mal 0,30 €. Zusammen muss es kleiner als 60 sein.", ["Was kommt einmal vor, was x-mal?"], True],
            ["Strom kostet 12 € im Monat und 0,30 € für jede Kilowattstunde. Bei welchem Verbrauch sind es genau 60 €?", "§160|kWh", "12 + 0,30x = 60, also 0,30x = 48 und x = 160", ["0,30x = 48", "48 : 0,3 ist dasselbe wie 480 : 3."], 480 / 3],
        ]),
        A("Gleichungen zu Figuren", 8, "Alle Längen sind in Metern angegeben.", [
            [beet + "Um den Garten kommt ein 80 m langer Zaun. Welche Gleichung passt?", ["*2x + 40 = 80", "2x + 35 = 80", "x + 40 = 80", "4x + 40 = 80"], "x + 5 + 15 + x + 20 = 2x + 40", ["Zähle alle vier Seiten zusammen und fasse zusammen."], 20 + 25 + 15 + 20 == 80],
            [beet + "Der Zaun ist 80 m lang. Wie groß ist x?", "§20|m", "2x + 40 = 80, also 2x = 40 und x = 20", ["Ziehe 40 auf beiden Seiten ab."], (80 - 40) / 2],
            [beet + "Der Zaun ist 80 m lang. Wie lang ist die längste Seite?", "§25|m", "x + 5 = 20 + 5 = 25", ["Setz x = 20 in alle Seiten ein und vergleiche."], max(20, 25, 15)],
            [rechteck + "Der Flächeninhalt beträgt 84 m². Wie groß ist x?", "§7|m", "2x · 6 = 84, also 12x = 84 und x = 7", ["Länge mal Breite: 2x · 6 = 12x"], 84 / 12],
            ["Ein Rechteck ist 12 m lang und x m breit. Sein Flächeninhalt ist kleiner als 60 m². Was gilt für x?", ["*x < 5", "x < 48", "x > 5", "x < 18"], "12 · x < 60, also x < 5", ["Länge mal Breite ist kleiner als 60."], 60 / 12 == 5],
        ]),
        A("Lücken füllen", 8, "Hier kennst du die Lösung schon. Setz sie ein und rechne das Kästchen aus.", [
            ["Die Lösung ist 4. Welche Zahl fehlt? $x + ☐ = 14$", "§10", "4 + 10 = 14", ["Setz 4 für x ein."], 14 - 4],
            ["Die Lösung ist 5. Welche Zahl fehlt? $2x + ☐ = −3$", "§-13", "2 · 5 = 10 und 10 + (−13) = −3", ["2 · 5 = 10. Wie kommst du von 10 zu −3?"], -3 - 2 * 5],
            ["Die Lösung ist 2,5. Welche Zahl fehlt? $4x − 1 = ☐$", "§9", "4 · 2,5 − 1 = 10 − 1 = 9", ["Rechne nur die linke Seite aus."], 4 * 2.5 - 1],
            ["Die Lösung ist −3. Welche Zahl fehlt? $☐ · x = −24$", "§8", "8 · (−3) = −24", ["Wie oft steckt −3 in −24?"], -24 / -3],
            ["Die Lösung ist x > 16. Welche Zahl fehlt? $x − 10 > ☐$", "§6", "x − 10 > 6 ergibt x > 16", ["Addierst du 10 zu der Zahl im Kästchen, kommt 16 heraus."], 16 - 10],
        ]),
        A("Alle Zahlen oder keine?", 9, "Manchmal fällt x beim Zusammenfassen weg. Dann zählt nur, ob der Rest stimmt.", [
            ["Welche Zahlen sind Lösung? G = ℚ $5x − 5x + 3 < 8$", ["*alle Zahlen", "keine Zahl", "nur x = 0", "nur x < 1"], "x fällt weg, es bleibt 3 < 8. Das ist immer wahr.", ["5x − 5x = 0. Was bleibt übrig?"], all(5 * x - 5 * x + 3 < 8 for x in (-7, 0, 9))],
            ["Welche Zahlen sind Lösung? G = ℚ $2x + 7 − 2x = 4$", ["*keine Zahl", "alle Zahlen", "nur x = −3", "nur x = 0"], "x fällt weg, es bleibt 7 = 4. Das ist immer falsch.", ["2x − 2x = 0. Stimmt das, was übrig bleibt?"], all(2 * x + 7 - 2 * x != 4 for x in (-7, -3, 0, 9))],
            ["Welche Zahl ist eine Lösung? $−6x > 18$", ["*−5", "−3", "0", "5"], "x < −3, und −5 ist kleiner als −3. Probe: −6 · (−5) = 30 > 18", ["Setz jede Zahl ein und rechne aus."], [x for x in (-5, -3, 0, 5) if -6 * x > 18] == [-5]],
            ["So löst Finn eine Ungleichung. Was ist falsch? $−2x < 8$ $x < −4$", ["*Er hätte das Zeichen umdrehen müssen.", "Er hätte 8 · (−2) rechnen müssen.", "Er hätte auf beiden Seiten 2 addieren müssen."], "Er teilt durch −2, also durch eine negative Zahl. Richtig ist x > −4.", ["Mach die Probe mit x = 0: Stimmt −2 · 0 < 8?"], all((-2 * x < 8) == (x > -4) for x in range(-9, 9))],
            ["Warum ist die Lösungsmenge leer? G = ℕ $10 − 4x > 14$", ["*Zahlen kleiner als −1 gibt es in ℕ nicht.", "10 − 4x kann man nicht ausrechnen.", "Die Lösung x = −1 ist eine Dezimalzahl."], "−4x > 4, also x < −1. So kleine Zahlen gibt es in ℕ nicht.", ["Löse die Ungleichung. Denk an das Umdrehen."], [x for x in range(1, 99) if 10 - 4 * x > 14] == []],
        ]),
        A("Rätsel", 10, "Stell eine Gleichung auf. Schreib zuerst hin, was x bedeutet.", [
            ["Ich multipliziere meine Zahl mit 3, addiere 4 und erhalte 34. Wie heißt meine Zahl?", "§10", "3x + 4 = 34, also 3x = 30 und x = 10", ["Oder rückwärts: 34 − 4, dann durch 3."], (34 - 4) / 3],
            ["Mias Onkel ist doppelt so alt wie Mia. Zusammen sind sie 54 Jahre alt. Wie alt ist Mia?", "§18", "x + 2x = 54, also 3x = 54 und x = 18", ["Mia ist x Jahre alt, ihr Onkel 2x."], 54 / 3],
            ["Drei ganze Zahlen folgen direkt aufeinander. Ihre Summe ist 72. Wie heißt die kleinste?", "§23", "x + (x + 1) + (x + 2) = 3x + 3 = 72, also 3x = 69 und x = 23", ["Die Zahlen sind x, x + 1 und x + 2.", "Die mittlere Zahl ist ein Drittel von 72."], (72 - 3) / 3],
            ["Eine 50 cm lange Schnur wird zerschnitten. Ein Stück ist 26 cm länger als das andere. Wie lang ist das kürzere Stück?", "§12|cm", "x + x + 26 = 50, also 2x = 24 und x = 12", ["Das kürzere Stück ist x cm lang, das andere x + 26."], (50 - 26) / 2],
            ["In einem Tank sind 72 Liter. Jede Minute laufen 4 Liter heraus. Nach wie vielen Minuten sind noch 40 Liter im Tank?", "§8|min", "72 − 4x = 40, also 4x = 32 und x = 8", ["Wie viele Liter müssen herauslaufen?"], (72 - 40) / 4],
        ]),
    ],
)

# Grundwissentest Mathematik 7, Kachel 2: Minus, Klammern, Potenzen
from grund import *

# ---------- Bilder ----------
g1 = gerade("g7-2a", -8, 6, 1, "Zahlengerade von −8 bis 6 mit einem Strich für jede ganze Zahl", zahlen=(-8, -6, -4, -2, 0, 2, 4, 6))


def haus():
    "Aufzug in einem Haus mit Tiefgarage"
    o, h = "", 34
    for i, n in enumerate(range(6, -4, -1)):
        y = 12 + i * h
        o += P(f"M70 {y}h150v{h}h-150z", "#efe3c8" if n > 0 else "#fff3b8" if n == 0 else "#c9cdd1", 3)
        o += text(58, y + 24, str(n).replace("-", "−"), 20, anchor=1)
        if n >= 0:
            o += "".join(P(f"M{84 + k * 30} {y + 8}h16v17h-16z", "#8ec9ea", 2) for k in range(3))
    o += P(f"M184 12h28v{10 * h}h-28z", "#fff", 2.6) + P(f"M186 {12 + 8 * h + 4}h24v{h - 8}h-24z", "#3c8dc4", 2.6)
    o += P(f"M10 {12 + 7 * h}H70M220 {12 + 7 * h}H280", "none", 4, "#5d9b3a")
    return speicher("g7-2b", 290, 24 + 10 * h, o, "Haus mit Aufzug. Die Stockwerke gehen von 6 ganz oben bis −3 in der Tiefgarage. Der Aufzug steht im Stockwerk −2.")


hs = haus()

kachel(
    "gwt-7/2-minus",
    titel="Minus, Klammern, Potenzen",
    bild="bilder/mathe/gw7.svg",
    info="Vorzeichen und Reihenfolge",
    material=OHNE,
    start="Hier gehen die meisten Punkte durch ein vergessenes Minus verloren. Schreib jeden Schritt auf, auch wenn du ihn im Kopf kannst.",
    videos=[
        ["Alles auf einmal mit Minuszahlen", "0cgruufbGJ8", "4:34"],
        ["Plus und minus mit Minuszahlen", "4UJL1Epg9Nc", "5:36"],
        ["Mal mit Minuszahlen", "YkZbOV8IDr0", "3:51"],
        ["Geteilt mit Minuszahlen", "U9f1D3JuyDs", "3:23"],
        ["Potenzen", "zVgpglih04c", "5:14"],
    ],
    wissen=dict(
        text=[
            "<b>Zwei Zeichen hintereinander:</b> + (−3) wird zu − 3, und − (−3) wird zu + 3.",
            "<b>Mal und geteilt:</b> Gleiche Vorzeichen ergeben Plus, verschiedene ergeben Minus.",
            "<b>Reihenfolge:</b> Potenz, Klammer, Punkt, Strich. Sonst von links nach rechts.",
            "<b>Mit Klammer:</b> (−3)^2 = (−3) · (−3) = 9",
            "<b>Ohne Klammer:</b> −3^2 = −(3 · 3) = −9. Das Minus gehört nicht zur Potenz.",
            "<b>Gerade oder ungerade:</b> (−2)^4 = 16, aber (−2)^3 = −8. Bei einem ungeraden Exponenten bleibt das Minus.",
        ],
    ),
    reihen=[
        A("Plus und minus", 6, "Stell dir die Zahlengerade vor: Plus geht nach rechts, minus nach links.", [
            [g1 + "Berechne: $−7 + 4$", "§-3", "Von −7 gehst du 4 nach rechts und landest bei −3.", ["Starte bei −7. In welche Richtung geht es?"], -7 + 4],
            [g1 + "Berechne: $5 − 9$", "§-4", "Von 5 gehst du 9 nach links und landest bei −4.", ["Starte bei 5 und geh nach links."], 5 - 9],
            ["Berechne: $−3 − 6$", "§-9", "Von −3 noch 6 nach links: −9", ["Beide Zahlen gehen nach links. Es wird also noch kleiner."], -3 - 6],
            ["Berechne: $4 + (−7)$", "§-3", "4 − 7 = −3", ["+ (−7) ist dasselbe wie − 7."], 4 + (-7)],
            ["Berechne: $−2 − (−8)$", "§6", "−2 + 8 = 6", ["Minus minus wird zu plus."], -2 - (-8)],
            ["Berechne: $−10 − (−3) + 5$", "§-2", "−10 + 3 + 5 = −2", ["Schreib die Aufgabe zuerst ohne Klammern auf."], -10 - (-3) + 5],
        ]),
        A("Mal und geteilt", 6, "Überlege zuerst das Vorzeichen, dann die Zahl.", [
            ["Berechne: $−6 · 7$", "§-42", "6 · 7 = 42. Verschiedene Vorzeichen: −42", ["Minus mal Plus ist Minus."], -6 * 7],
            ["Berechne: $(−4) · (−9)$", "§36", "4 · 9 = 36. Gleiche Vorzeichen: 36", ["Minus mal Minus ist Plus."], -4 * -9],
            ["Berechne: $45 : (−5)$", "§-9", "45 : 5 = 9. Verschiedene Vorzeichen: −9", ["Bei geteilt gilt dieselbe Regel wie bei mal."], 45 / -5],
            ["Berechne: $(−72) : (−8)$", "§9", "72 : 8 = 9. Gleiche Vorzeichen: 9", ["Gleiche Vorzeichen ergeben Plus."], -72 / -8],
            ["Berechne: $(−2) · 5 · (−3)$", "§30", "(−2) · 5 = −10 und −10 · (−3) = 30", ["Geh von links nach rechts vor."], -2 * 5 * -3],
            ["Welches Ergebnis ist negativ?", ["(−3) · (−8)", "*(−3) · 8", "(−24) : (−3)", "0 · (−8)"], "Nur bei (−3) · 8 sind die Vorzeichen verschieden. 0 mal etwas ist immer 0.", ["Wo sind die Vorzeichen verschieden?"], (-3) * 8 < 0 and (-3) * (-8) > 0 and (-24) / (-3) > 0],
        ]),
        A("Punkt vor Strich", 6, "Unterstreiche zuerst, was mal oder geteilt ist.", [
            ["Berechne: $8 + 12 : 4$", "§11", "12 : 4 = 3, dann 8 + 3 = 11", ["Zuerst geteilt, dann plus."], 8 + 12 / 4],
            ["Berechne: $3 − 2 · 6$", "§-9", "2 · 6 = 12, dann 3 − 12 = −9", ["Zuerst 2 · 6"], 3 - 2 * 6],
            ["Berechne: $−4 + 3 · (−2)$", "§-10", "3 · (−2) = −6, dann −4 − 6 = −10", ["Was ist 3 · (−2)?"], -4 + 3 * -2],
            ["Berechne: $18 : (−3) − 1$", "§-7", "18 : (−3) = −6, dann −6 − 1 = −7", ["Das Teilen kommt zuerst. Welches Vorzeichen hat das Ergebnis?"], 18 / -3 - 1],
            ["Berechne: $5 · (−2) + 4 · 3$", "§2", "−10 + 12 = 2", ["Rechne beide Malaufgaben getrennt aus."], 5 * -2 + 4 * 3],
        ]),
        A("Klammern zuerst", 7, "Rechne die Klammer aus und schreib den Rest noch einmal ab.", [
            ["Berechne: $5 + 4 · (3 − 8)$", "§-15", "3 − 8 = −5, dann 4 · (−5) = −20 und 5 − 20 = −15", ["In der Klammer kommt −5 heraus.", "Danach kommt mal, erst am Schluss plus."], 5 + 4 * (3 - 8)],
            ["Berechne: $−9 − (7 − 2)$", "§-14", "7 − 2 = 5, dann −9 − 5 = −14", ["In der Klammer kommt 5 heraus."], -9 - (7 - 2)],
            ["Berechne: $−(6 − 9) + 4$", "§7", "6 − 9 = −3, dann −(−3) = 3 und 3 + 4 = 7", ["In der Klammer kommt −3 heraus.", "Das Minus vor der Klammer macht daraus + 3."], -(6 - 9) + 4],
            ["Berechne: $(2 − 7) · (−3)$", "§15", "−5 · (−3) = 15", ["2 − 7 = −5"], (2 - 7) * -3],
            ["Berechne: $30 : (4 − 10)$", "§-5", "4 − 10 = −6, dann 30 : (−6) = −5", ["4 − 10 = −6"], 30 / (4 - 10)],
            ["Berechne: $2 · [1 − (5 + 3)]$", "§-14", "Innen: 8. Dann 1 − 8 = −7 und 2 · (−7) = −14", ["Rechne von innen nach außen."], 2 * (1 - (5 + 3))],
        ]),
        A("Potenzen mit Minus", 7, "Schau genau hin: Steht das Minus in der Klammer oder davor?", [
            ["Berechne: $(−5)^2$", "§25", "(−5) · (−5) = 25", ["Schreib zweimal (−5) auf."], (-5) ** 2],
            ["Berechne: $−5^2$", "§-25", "−(5 · 5) = −25", ["Ohne Klammer gehört das Minus nicht zur Potenz."], -(5**2)],
            ["Berechne: $(−4)^3$", "§-64", "(−4) · (−4) = 16 und 16 · (−4) = −64", ["Nimm zuerst zwei davon mal."], (-4) ** 3],
            ["Berechne: $(−1)^{10}$", "§1", "Immer zwei ergeben zusammen 1. Bei zehn geht es genau auf: 1", ["10 ist eine gerade Zahl."], (-1) ** 10],
            ["Berechne: $−2^4$", "§-16", "2 · 2 · 2 · 2 = 16, davor das Minus: −16", ["Ohne Klammer gehört das Minus nicht zur Potenz."], -(2**4)],
            ["Berechne: $−3 + (−3)^2$", "§6", "(−3)^2 = 9, dann −3 + 9 = 6", ["Die Potenz kommt zuerst."], -3 + (-3) ** 2],
        ]),
        A("Was stimmt?", 7, "Rechne die Potenzen aus, bevor du dich entscheidest.", [
            ["Was weißt du über 2^5?", ["*Es ist eine gerade Zahl.", "Es ist dasselbe wie 5^2.", "Es ist dasselbe wie 2 · 5.", "Es ist größer als 50."], "2^5 = 32. Das ist gerade, 5^2 ist 25 und 2 · 5 ist 10.", ["2 · 2 · 2 · 2 · 2"], 2**5 == 32],
            ["Welche Potenz ist am größten?", ["4^3", "*3^4", "2^6", "6^2"], "4^3 = 64, 3^4 = 81, 2^6 = 64 und 6^2 = 36", ["Rechne alle vier aus."], 3**4 > max(4**3, 2**6, 6**2)],
            ["Welche Zahl ist negativ?", ["(−6)^2", "*−6^2", "(−1)^8", "(−2)^4"], "−6^2 = −36. Bei den anderen steht das Minus in der Klammer, und der Exponent ist gerade.", ["Bei welcher Zahl steht das Minus nicht in der Klammer?"], -(6**2) < 0],
            ["Welche Zahl muss man quadrieren, damit 144 herauskommt? Es gibt zwei davon.", "§12;-12", "12 · 12 = 144 und (−12) · (−12) = 144", ["12 · 12 = 144", "Auch Minus mal Minus ergibt Plus."], (12, -12)],
            ["Setz das richtige Zeichen ein: $(−2)^3 ☐ −2^3$", ["<", "*=", ">"], "(−2)^3 = −8 und −2^3 = −8. Bei einem ungeraden Exponenten ist beides gleich.", ["Rechne beide Seiten aus."], (-2) ** 3 == -(2**3)],
        ]),
        A("Klammern setzen", 7, "Ohne Klammer stimmt die Rechnung nicht. Wo muss sie hin?", [
            ["$3 · 7 − 2 = 15$", ["*3 · (7 − 2)", "(3 · 7) − 2", "(3 · 7 − 2)"], "3 · (7 − 2) = 3 · 5 = 15", ["15 ist 3 mal wie viel?"], 3 * (7 - 2) == 15],
            ["$20 − 8 − 5 = 17$", ["*20 − (8 − 5)", "(20 − 8) − 5", "(20 − 8 − 5)"], "20 − (8 − 5) = 20 − 3 = 17", ["Wie viel musst du von 20 abziehen, damit 17 bleibt?"], 20 - (8 - 5) == 17],
            ["$2 · 5 + 3 · 4 = 64$", ["*2 · (5 + 3) · 4", "(2 · 5 + 3) · 4", "2 · (5 + 3 · 4)"], "2 · 8 · 4 = 64. Die anderen ergeben 52 und 34.", ["64 = 2 · 8 · 4"], 2 * (5 + 3) * 4 == 64 and (2 * 5 + 3) * 4 == 52 and 2 * (5 + 3 * 4) == 34],
            ["$4 − 10 : 2 = −3$", ["*(4 − 10) : 2", "4 − (10 : 2)", "(4 − 10 : 2)"], "(4 − 10) : 2 = −6 : 2 = −3", ["−3 ist die Hälfte von welcher Zahl?"], (4 - 10) / 2 == -3],
            ["$5 − 3 · 2 + 1 = 6$", ["*(5 − 3) · (2 + 1)", "(5 − 3) · 2 + 1", "5 − 3 · (2 + 1)"], "2 · 3 = 6. Die anderen ergeben 5 und −4.", ["6 = 2 · 3"], (5 - 3) * (2 + 1) == 6 and (5 - 3) * 2 + 1 == 5 and 5 - 3 * (2 + 1) == -4],
        ]),
        A("Alles auf einmal", 9, "Potenz, Klammer, Punkt, Strich. Schreib nach jedem Schritt alles Übrige noch einmal ab.", [
            ["Berechne: $−2 + 3^2 − (−4)$", "§11", "−2 + 9 + 4 = 11", ["3^2 = 9, und − (−4) ist + 4."], -2 + 3**2 - (-4)],
            ["Berechne: $(−2)^3 + 5 · (−1)$", "§-13", "−8 + (−5) = −13", ["(−2)^3 = −8"], (-2) ** 3 + 5 * -1],
            ["Berechne: $6 − (−3)^2 · 2$", "§-12", "(−3)^2 = 9, dann 9 · 2 = 18 und 6 − 18 = −12", ["Zuerst die Potenz, dann mal, dann minus."], 6 - (-3) ** 2 * 2],
            ["Berechne: $−(4 − 7) · (−2)$", "§-6", "4 − 7 = −3, also −(−3) = 3 und 3 · (−2) = −6", ["In der Klammer kommt −3 heraus. Davor steht noch ein Minus."], -(4 - 7) * -2],
            ["Berechne: $(−6)^2 : (2 − 11)$", "§-4", "36 : (−9) = −4", ["(−6)^2 = 36 und 2 − 11 = −9"], (-6) ** 2 / (2 - 11)],
            ["Berechne: $−4^2 + (5 − 8)^2$", "§-7", "−16 + 9 = −7", ["−4^2 = −16, aber (−3)^2 = 9"], -(4**2) + (5 - 8) ** 2],
        ]),
        A("Fehler finden", 8, "Jede Rechnung enthält genau einen Fehler. Wo steckt er?", [
            ["Tom rechnet: $2 + 3 · (−4) = 5 · (−4) = −20$", ["*Er hat Strich vor Punkt gerechnet.", "Er hat das Vorzeichen vergessen.", "Er hat falsch malgenommen."], "Richtig: 3 · (−4) = −12, dann 2 − 12 = −10.", ["Was kommt zuerst: plus oder mal?"], 2 + 3 * -4 == -10],
            ["Lea rechnet: $5 − (−3) = 5 − 3 = 2$", ["*Aus minus minus muss plus werden.", "Sie hätte zuerst malnehmen müssen.", "Sie hat falsch abgezogen."], "Richtig: 5 + 3 = 8", ["Was passiert mit zwei Minuszeichen hintereinander?"], 5 - (-3) == 8],
            ["Jan rechnet: $−6^2 = 36$", ["*Das Minus gehört nicht zur Potenz.", "6^2 ist 12.", "Das Ergebnis muss gerade sein."], "Ohne Klammer wird nur die 6 quadriert: −36", ["Steht das Minus in einer Klammer?"], -(6**2) == -36],
            ["Mila rechnet: $10 − 2 · (3 − 5) = 10 − 2 · 2 = 6$", ["*In der Klammer kommt −2 heraus.", "Sie hätte zuerst 10 − 2 rechnen müssen.", "2 · 2 ist falsch."], "Richtig: 10 − 2 · (−2) = 10 + 4 = 14", ["Rechne die Klammer nach."], 10 - 2 * (3 - 5) == 14],
            ["Ben rechnet: $(−1)^5 = −5$", ["*Er hat −1 · 5 gerechnet.", "Das Ergebnis muss positiv sein.", "Er hat eine Klammer vergessen."], "(−1) · (−1) · (−1) · (−1) · (−1) = −1", ["Was bedeutet der Exponent 5?"], (-1) ** 5 == -1],
        ]),
        A("Temperatur, Konto, Aufzug", 8, "Schreib zu jeder Aufgabe zuerst die Rechnung auf.", [
            [hs + "Der Aufzug steht im Stockwerk −2. Er fährt 7 Stockwerke nach oben und dann 3 nach unten. Wo ist er jetzt?", "§2", "−2 + 7 − 3 = 2", ["Nach oben heißt plus, nach unten heißt minus."], -2 + 7 - 3],
            [hs + "Wie viele Stockwerke fährt der Aufzug vom untersten bis zum obersten?", "§9", "Von −3 bis 0 sind es 3, von 0 bis 6 noch 6: 6 − (−3) = 9", ["Zähl von −3 bis 0 und von 0 bis 6."], 6 - (-3)],
            ["Am Morgen hat es −6 °C. Bis Mittag steigt die Temperatur um 9 Grad, bis zum Abend fällt sie um 5 Grad. Wie viel Grad hat es dann?", "§-2|°C", "−6 + 9 − 5 = −2", ["Wie warm ist es am Mittag?"], -6 + 9 - 5],
            ["In fünf Nächten hatte es −4 °C, −1 °C, 2 °C, −5 °C und −2 °C. Wie hoch war die Temperatur im Durchschnitt?", "§-2|°C", "Die Summe ist −4 − 1 + 2 − 5 − 2 = −10. Geteilt durch 5 sind es −2.", ["Zähle alle fünf zusammen und teile durch 5."], (-4 - 1 + 2 - 5 - 2) / 5],
            ["Auf Lenas Konto sind 35 €. Sie bezahlt damit dreimal 15 €. Wie viel Geld steht danach auf dem Konto?", "§-10|€", "35 − 3 · 15 = 35 − 45 = −10", ["Wie viel bezahlt sie insgesamt?"], 35 - 3 * 15],
            ["Ein Taucher ist 18 m unter der Wasseroberfläche. Er steigt in jeder Minute 4 m nach oben. Wo ist er nach 3 Minuten? Schreib die Höhe mit Vorzeichen.", "§-6|m", "−18 + 3 · 4 = −18 + 12 = −6", ["Unter Wasser sind die Höhen negativ. Er startet bei −18."], -18 + 3 * 4],
        ]),
    ],
)

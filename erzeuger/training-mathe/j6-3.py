# Jahrgangsstufentest Mathematik 6, Kachel 3: Ganze Zahlen
from grund import *

# ---------- Bilder ----------
z1 = gerade("j6-3a", -10, 6, 1, "Zahlengerade mit einem Strich für jede ganze Zahl. Beschriftet sind −5, 0 und 5. Der Pfeil A zeigt auf den dritten Strich links von −5, der Pfeil B auf den zweiten Strich links von der 0.",
            zahlen=(-5, 0, 5), pfeile=((-8, "A"), (-2, "B")))
z2 = gerade("j6-3b", -300, 150, 25, "Zahlengerade, beschriftet sind −300, −200 und −100. Dazwischen liegen immer vier Abschnitte. Der Pfeil C zeigt auf den zweiten Strich rechts von −200, der Pfeil D auf den vierten Strich rechts von −100, der Pfeil E auf den sechsten Strich rechts von −100.",
            zahlen=(-300, -200, -100), pfeile=((-150, "C"), (0, "D"), (50, "E")))
ZAHLEN = (-7, -4, 3, 6)
paare = [a * b for i, a in enumerate(ZAHLEN) for b in ZAHLEN[i + 1:]]

kachel(
    "jst-6/3-ganze-zahlen",
    titel="Ganze Zahlen",
    bild="bilder/mathe/ganz.svg",
    info="Rechnen mit Plus und Minus",
    material=OHNE,
    start="Zeichne dir bei plus und minus eine Zahlengerade an den Rand. Plus geht nach rechts, minus geht nach links.",
    videos=[
        ["Ganze Zahlen anordnen", "ly9XOMn5p_k", "2:48"],
        ["Addieren", "RMJgqtiyQ0A", "4:50"],
        ["Subtrahieren", "SaUOfRDRk60", "4:42"],
        ["Kurz geschrieben: Beispiele", "4UJL1Epg9Nc", "5:36"],
        ["Multiplizieren", "YkZbOV8IDr0", "3:51"],
        ["Dividieren", "U9f1D3JuyDs", "3:23"],
    ],
    wissen=dict(
        text=[
            "<b>Zahlengerade:</b> Weiter links ist kleiner: −9 < −4. Der Betrag ist der Abstand zur 0: |−9| = 9",
            "<b>Plus und minus:</b> Starte bei der ersten Zahl. Plus geht nach rechts, minus nach links: −8 + 13 = 5 und −8 − 3 = −11",
            "<b>Zwei Zeichen hintereinander:</b> + (−3) wird − 3, und − (−3) wird + 3",
            "<b>Mal und geteilt:</b> Gleiche Vorzeichen ergeben plus, verschiedene ergeben minus: −6 · (−7) = 42, aber −6 · 7 = −42",
            "<b>Minus und Quadrat:</b> −5^2 = −25, aber (−5)^2 = 25",
            "<b>Mitte zwischen zwei Zahlen:</b> Nimm den halben Abstand und geh damit von einer Zahl zur anderen.",
        ],
    ),
    reihen=[
        A("Auf der Zahlengeraden", 6, "Schau zuerst, wie viel ein Abschnitt wert ist.", [
            [z1 + "Welche Zahl gehört zu A?", "§-8", "Drei Schritte links von −5: −8", ["Von −5 aus sind es drei Schritte nach links."], -5 - 3],
            [z1 + "Welche Zahl gehört zu B?", "§-2", "Zwei Schritte links von der 0: −2", ["Zähle von der 0 aus nach links."], -2],
            ["Welche Zahl ist am kleinsten?", ["*−12", "−3", "0", "5"], "−12 liegt am weitesten links.", ["Welche Zahl liegt auf der Zahlengeraden ganz links?"], min(-12, -3, 0, 5) == -12],
            ["Wie heißt der Nachfolger von −40?", "§-39", "Eins weiter rechts: −40 + 1 = −39", ["Der Nachfolger steht eins weiter rechts."], -40 + 1],
            ["Wie heißt der Vorgänger von −99?", "§-100", "Eins weiter links: −99 − 1 = −100", ["Der Vorgänger steht eins weiter links."], -99 - 1],
        ]),
        A("Plus und minus", 7, "Plus geht nach rechts, minus geht nach links.", [
            ["Berechne: $−8 + 13$", "§5", "Von −8 acht Schritte bis zur 0, dann noch 5 weiter: 5", ["Von −8 gehst du 13 Schritte nach rechts."], -8 + 13],
            ["Berechne: $6 − 15$", "§-9", "Von 6 sechs Schritte bis zur 0, dann noch 9 weiter: −9", ["Du ziehst mehr ab, als da ist."], 6 - 15],
            ["Berechne: $−12 − 9$", "§-21", "Beide führen nach links: 12 + 9 = 21, also −21", ["Von −12 gehst du noch weiter nach links."], -12 - 9],
            ["Berechne: $−30 + 12$", "§-18", "30 − 12 = 18, und die 30 hat den größeren Betrag: −18", ["Du kommst nicht bis zur 0."], -30 + 12],
            ["Berechne: $24 − 50$", "§-26", "50 − 24 = 26, also −26", ["Ist das Ergebnis positiv oder negativ?"], 24 - 50],
            ["Berechne: $−2450 + 1450$", "§-1000", "2450 − 1450 = 1000, also −1000", ["Rechne zuerst ohne Vorzeichen: 2450 − 1450"], -2450 + 1450],
        ]),
        A("Mal und geteilt", 6, "Rechne zuerst ohne Vorzeichen. Dann überlegst du: plus oder minus?", [
            ["Berechne: $−6 · 7$", "§-42", "6 · 7 = 42, verschiedene Vorzeichen: −42", ["Eine Zahl ist negativ, eine positiv."], -6 * 7],
            ["Berechne: $(−9) · (−5)$", "§45", "9 · 5 = 45, gleiche Vorzeichen: 45", ["Minus mal Minus ergibt Plus."], (-9) * (-5)],
            ["Berechne: $56 : (−8)$", "§-7", "56 : 8 = 7, verschiedene Vorzeichen: −7", ["Bei geteilt gilt dieselbe Regel wie bei mal."], 56 / (-8)],
            ["Berechne: $−100 : (−4)$", "§25", "100 : 4 = 25, gleiche Vorzeichen: 25", ["Beide Zahlen sind negativ."], -100 / -4],
            ["Berechne: $−5 · 4 · 20$", "§-400", "5 · 20 = 100 und 100 · 4 = 400. Ein Minuszeichen bleibt: −400", ["Rechne zuerst 5 · 20."], -5 * 4 * 20],
            ["Berechne: $(−2) · (−2) · (−2)$", "§-8", "(−2) · (−2) = 4 und 4 · (−2) = −8", ["Immer zwei Minuszeichen heben sich auf. Eines bleibt übrig."], (-2) ** 3],
        ]),
        A("Temperatur und Konto", 7, "Mach dir eine Skizze: eine Zahlengerade, die nach oben geht.", [
            ["Am Morgen hat es −7 °C, am Mittag 5 °C. Um wie viel Grad ist es wärmer geworden?", "§12", "Von −7 bis 0 sind es 7, dann noch 5: 12", ["Geh zuerst bis zur 0."], 5 - (-7)],
            ["In einer Eishalle hat es −4 °C. Draußen ist es 21 Grad wärmer. Wie warm ist es draußen?", "§17|°C", "−4 + 21 = 17", ["Wärmer heißt: nach oben, also plus."], -4 + 21],
            ["Eine Tiefkühltruhe hat −20 °C. Der Strom fällt aus, und alle 10 Minuten wird es 4 Grad wärmer. Welche Temperatur hat sie nach 30 Minuten?", "§-8|°C", "30 Minuten sind dreimal 10 Minuten: 3 · 4 = 12. Dann −20 + 12 = −8", ["Wie oft wird es in 30 Minuten um 4 Grad wärmer?"], -20 + 3 * 4],
            ["Auf einem Konto sind −45 €. Dann werden 60 € eingezahlt. Wie viel Geld ist jetzt auf dem Konto?", "§15|€", "−45 + 60 = 15", ["Zuerst werden die Schulden ausgeglichen."], -45 + 60],
            ["Ein Taucher ist 18 m unter der Wasseroberfläche. Über ihm fliegt eine Möwe 7 m über dem Wasser. Wie viele Meter liegen zwischen den beiden?", "§25|m", "Von −18 bis 0 sind es 18 m, bis zur Möwe noch 7 m: 25", ["Der Taucher ist bei −18, die Möwe bei 7."], 7 - (-18)],
        ]),
        A("Klammern weg", 7, "Aus − (−3) wird + 3, aus + (−3) wird − 3.", [
            ["Berechne: $5 − (−3)$", "§8", "5 + 3 = 8", ["Zwei Minuszeichen hintereinander werden zu Plus."], 5 - (-3)],
            ["Berechne: $−4 + (−6)$", "§-10", "−4 − 6 = −10", ["Aus + (−6) wird − 6."], -4 + (-6)],
            ["Berechne: $−10 − (−15)$", "§5", "−10 + 15 = 5", ["Aus − (−15) wird + 15."], -10 - (-15)],
            ["Berechne: $8 + (−12) − (−1)$", "§-3", "8 − 12 + 1 = −3", ["Schreib zuerst alles ohne Klammern auf."], 8 + (-12) - (-1)],
            ["Welche Rechnung hat ein anderes Ergebnis als die anderen drei?", ["*−7 − (−3)", "−7 + (−3)", "−7 − 3", "−3 − 7"], "−7 − (−3) = −7 + 3 = −4. Die anderen drei ergeben −10.", ["Schreib alle Rechnungen ohne Klammern."], (-7 - (-3), -7 + (-3), -7 - 3, -3 - 7) == (-4, -10, -10, -10)],
        ]),
        A("Alles gemischt", 8, "Auch mit negativen Zahlen gilt PoKlaPS: Potenz, Klammer, Punkt, Strich.", [
            ["Berechne: $−4 · 5 + 12$", "§-8", "−20 + 12 = −8", ["Punkt vor Strich: zuerst −4 · 5"], -4 * 5 + 12],
            ["Berechne: $3 − 5 · 4$", "§-17", "3 − 20 = −17", ["Zuerst 5 · 4 = 20."], 3 - 5 * 4],
            ["Berechne: $(4 − 9) · 3$", "§-15", "−5 · 3 = −15", ["Die Klammer zuerst: 4 − 9"], (4 - 9) * 3],
            ["Berechne. Achtung, hier steht keine Klammer. $−6^2$", "§-36", "Nur die 6 wird quadriert: −(6 · 6) = −36", ["Rechne zuerst 6^2, dann kommt das Minus davor."], -(6**2)],
            ["Berechne: $(−6)^2$", "§36", "(−6) · (−6) = 36", ["Jetzt gehört das Minus mit in die Potenz."], (-6) ** 2],
            ["Berechne: $−2 · (3 − 8) − 1$", "§9", "−2 · (−5) = 10 und 10 − 1 = 9", ["In der Klammer kommt −5 heraus."], -2 * (3 - 8) - 1],
        ]),
        A("Zahlengerade mit großen Schritten", 8, "Zähle zuerst, wie viele Abschnitte zwischen zwei beschrifteten Strichen liegen.", [
            [z2 + "Wie viel ist ein Abschnitt wert?", "§25", "Zwischen −300 und −200 liegen 4 Abschnitte: 100 : 4 = 25", ["Von −300 bis −200 sind es 100."], 100 / 4],
            [z2 + "Welche Zahl gehört zu C?", "§-150", "Zwei Abschnitte rechts von −200: −200 + 50 = −150", ["Ein Abschnitt ist 25 wert."], -200 + 2 * 25],
            [z2 + "Welche Zahl gehört zu D?", "§0", "Vier Abschnitte rechts von −100: −100 + 100 = 0", ["Wie viele Abschnitte sind es von −100 bis D?"], -100 + 4 * 25],
            [z2 + "Welche Zahl gehört zu E?", "§50", "Sechs Abschnitte rechts von −100: −100 + 150 = 50", ["E liegt rechts von der 0."], -100 + 6 * 25],
            ["Auf einer Zahlengeraden sind −1800 und −600 genau 6 Abschnitte auseinander. Wie viele Abschnitte sind es von −600 bis zur 0?", "§3", "1200 : 6 = 200 je Abschnitt, und 600 : 200 = 3", ["Wie viel ist ein Abschnitt wert?"], 600 / (1200 / 6)],
        ]),
        A("Lücken füllen", 9, "Rechne rückwärts oder probiere auf der Zahlengeraden.", [
            ["$−17 + ☐ = −5$", "§12", "Von −17 bis −5 sind es 12 Schritte nach rechts.", ["Wie viele Schritte sind es von −17 bis −5?"], -5 - (-17)],
            ["$6 − ☐ = −10$", "§16", "Von 6 bis −10 sind es 16 Schritte nach links.", ["Zuerst 6 Schritte bis zur 0. Und dann?"], 6 - (-10)],
            ["$☐ · (−4) = 36$", "§-9", "36 : (−4) = −9", ["Welches Vorzeichen muss die Zahl haben, damit Plus herauskommt?"], 36 / -4],
            ["$☐ : (−3) = −12$", "§36", "−12 · (−3) = 36", ["Das Gegenteil von geteilt ist mal."], -12 * -3],
            ["$−50 · ☐ + 200 = 50$", "§3", "Vor dem Addieren müssen es −150 sein. −50 · 3 = −150, also 3", ["Was muss bei −50 · ☐ herauskommen, damit mit + 200 noch 50 übrig sind?"], (50 - 200) / -50],
        ]),
        A("Mitte und Abstand", 9, "Der Abstand ist immer positiv.", [
            ["Wie weit sind −35 und 48 voneinander entfernt?", "§83", "35 + 48 = 83", ["Geh zuerst von −35 bis zur 0, dann weiter bis 48."], 48 - (-35)],
            ["Welche Zahl liegt genau in der Mitte zwischen −9 und 3?", "§-3", "Der Abstand ist 12, die Hälfte 6: −9 + 6 = −3", ["Wie groß ist der Abstand? Nimm die Hälfte."], (-9 + 3) / 2],
            ["Welche Zahl liegt genau in der Mitte zwischen −20 und −4?", "§-12", "Der Abstand ist 16, die Hälfte 8: −20 + 8 = −12", ["Der Abstand ist 16."], (-20 - 4) / 2],
            ["Die Mitte zwischen zwei Zahlen ist −2. Die eine Zahl ist 5. Wie heißt die andere?", "§-9", "Von 5 bis −2 sind es 7 Schritte nach links. Noch einmal 7 Schritte: −9", ["Auf der anderen Seite der Mitte ist es genauso weit."], -2 - 7],
            ["Auf dem Merkur sind es am Tag bis zu 430 °C, in der Nacht −180 °C. Wie groß ist der Unterschied?", "§610", "180 + 430 = 610", ["Geh zuerst von −180 bis zur 0."], 430 + 180],
        ]),
        A("Vorzeichen knobeln", 9, "Achte darauf, wie viele Minuszeichen zusammenkommen.", [
            ["Setz ein einziges Minuszeichen, damit die Rechnung stimmt. $8 · 4 + 50 = 18$", ["*−8 · 4 + 50 = 18", "8 · 4 + (−50) = 18", "−(8 · 4 + 50) = 18"], "−8 · 4 = −32 und −32 + 50 = 18", ["Rechne alle drei aus."], -8 * 4 + 50 == 18 and 8 * 4 - 50 == -18],
            ["Du hast die Zahlen −7, −4, 3 und 6. Nimm zwei davon mal. Wie heißt das größte Ergebnis?", "§28", "−7 · (−4) = 28, aber 3 · 6 ist nur 18", ["Vergleiche auch das Produkt der beiden negativen Zahlen."], max(paare)],
            ["Du hast die Zahlen −7, −4, 3 und 6. Nimm zwei davon mal. Wie heißt das kleinste Ergebnis?", "§-42", "−7 · 6 = −42", ["Das Ergebnis soll negativ sein, aber ohne Vorzeichen möglichst groß."], min(paare)],
            ["Fünf negative Zahlen werden miteinander malgenommen. Wie ist das Ergebnis?", ["*negativ", "positiv", "0", "Das kann man nicht sagen."], "Zwei Minuszeichen heben sich auf, noch zwei heben sich auf, eines bleibt übrig.", ["Probiere es mit fünfmal −1."], (-1) ** 5 == -1],
            ["Zwei ganze Zahlen haben die Summe −1 und das Produkt −12. Wie heißen sie?", "§-4;3", "−4 + 3 = −1 und −4 · 3 = −12", ["Eine Zahl ist positiv, eine negativ.", "Welche zwei Zahlen ergeben malgenommen 12? Der Unterschied ist 1."], (-4, 3)],
        ]),
    ],
)

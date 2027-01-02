# Grundwissentest Mathematik 9, Kachel 9: Daten und Häufigkeit
from statistics import mean, median

from grund import *

GRUEN2, WEISS, ROT2, GELB2, BLAU2 = "#7cc46a", "#ffffff", "#e8655b", "#ffd21f", "#5aaee0"

# ---------- Bilder ----------
WURF = [4, 6, 5, 3, 7, 5]
wurf = saeulen("g9-9a", WURF, ["1", "2", "3", "4", "5", "6"], 1, "Säulendiagramm zu Würfelergebnissen. Die 1 kam 4-mal, die 2 6-mal, die 3 5-mal, die 4 3-mal, die 5 7-mal und die 6 5-mal.", bis=8, einheit="Anzahl", b=440, h=310)
WAHL = {"Ali": 12, "Bea": 8, "Cem": 5, "Dana": 15}
wahl = balken("g9-9b", list(WAHL.values()), list(WAHL), 5, "Balkendiagramm zu einer Wahl: Ali 12 Stimmen, Bea 8, Cem 5, Dana 15", bis=15, links=74, b=440, einheit="Stimmen")
kreis4 = kreisteile("g9-9c", [40, 25, 20, 15], ["Pizza/40 %", "Nudeln/25 %", "Salat/20 %", "Burger/15 %"], ["#ffe38a", "#8ec9ea", "#bfe3a8", "#f6b5ae"], "Kreisdiagramm zum Essen bei einem Schulfest: Pizza 40 Prozent, Nudeln 25 Prozent, Salat 20 Prozent, Burger 15 Prozent")

BAUM = (("grün", ("weiß", "rot")), ("weiß", ("grün", "weiß", "rot")), ("rot", ("grün", "weiß")))


def baum2():
    "Baumdiagramm zum zweimaligen Ziehen ohne Zurücklegen"
    F_ = {"grün": GRUEN2, "weiß": WEISS, "rot": ROT2}
    dy, o, k_ = 46, "", ""
    y, n = 54, 0
    enden = []
    for _, K in BAUM:
        ys = [y + dy * (n + i) for i in range(len(K))]
        n += len(K)
        enden.append((sum(ys) / len(ys), ys))
    y0 = sum(m for m, _ in enden) / 3
    for (f1, K), (ym, ys) in zip(BAUM, enden):
        o += P(f"M36 {y0:.1f}L182 {ym:.1f}", "none", 3)
        k_ += f'<circle cx="182" cy="{ym:.1f}" r="17" fill="{F_[f1]}" stroke="{INK}" stroke-width="3"/>' + text(182, ym - 24 if f1 != "rot" else ym + 36, f1, 19)
        for f2, yy in zip(K, ys):
            o += P(f"M182 {ym:.1f}L336 {yy:.1f}", "none", 3)
            k_ += f'<circle cx="336" cy="{yy:.1f}" r="17" fill="{F_[f2]}" stroke="{INK}" stroke-width="3"/>' + text(364, yy + 7, f2, 20, anchor=0)
    k_ += kreis(36, round(y0, 1), 6) + text(182, 26, "1. Kugel", 19) + text(336, 26, "2. Kugel", 19)
    return speicher("g9-9d", 430, y + dy * (n - 1) + 30, o + k_, "Baumdiagramm zum Ziehen von zwei Kugeln. Nach Grün kommt Weiß oder Rot. Nach Weiß kommt Grün, Weiß oder Rot. Nach Rot kommt Grün oder Weiß.")


bd = baum2()
# Der Beutel mit 4 Kugeln, der zu diesem Baum passt
BEUTEL = [b for b in ({"grün": g, "weiß": w, "rot": 4 - g - w} for g in range(1, 4) for w in range(1, 4 - g))
          if all(set(K) == {f for f in b if b[f] - (f == f1) > 0} for f1, K in BAUM)]
assert BEUTEL == [{"grün": 1, "weiß": 2, "rot": 1}], BEUTEL

KINO = [100, 110, 120]
kino = saeulen("g9-9e", KINO, ["Mai", "Juni", "Juli"], 10, "Säulendiagramm zu Besuchern im Kino. Die Achse beginnt bei 90. Mai: 100, Juni: 110, Juli: 120.", bis=130, ab=90, einheit="Besucher", b=420, h=310)
TORE = [20, 25, 15, 24]
tore = saeulen("g9-9f", TORE, ["1. Spiel", "2. Spiel", "3. Spiel", "4. Spiel"], 5, "Säulendiagramm zu Toren in vier Handballspielen: 20, 25, 15 und 24 Tore", bis=30, einheit="Tore", zahlen=True, b=470, h=310)


def rad():
    "Glücksrad mit 8 gleichen Feldern"
    F_ = [GELB2, BLAU2, GELB2, ROT2, GELB2, BLAU2, GELB2, BLAU2]
    M, r = 160, 136
    o = ""
    for i, f in enumerate(F_):
        a, b = 90 - 45 * i, 45 - 45 * i
        o += P(f"M{M} {M + 16}L{M + r * cos(a):.1f} {M + 16 - r * sin(a):.1f}A{r} {r} 0 0 1 {M + r * cos(b):.1f} {M + 16 - r * sin(b):.1f}Z", f, 3.4)
    o += kreis(M, M + 16, 10) + P(f"M{M} 48L{M - 15} 12H{M + 15}Z", INK, 2)
    return speicher("g9-9g", 2 * M, 2 * M + 16, o, "Glücksrad mit 8 gleich großen Feldern: 4 gelbe, 3 blaue und 1 rotes"), F_


glueck, FELDER = rad()
assert [FELDER.count(f) for f in (GELB2, BLAU2, ROT2)] == [4, 3, 1]
REIHE = [3, 5, 5, 7, 10]
assert (mean(REIHE), median(REIHE), max(REIHE) - min(REIHE)) == (6, 5, 7)

kachel(
    "gwt-9/9-daten",
    titel="Daten und Häufigkeit",
    bild="bilder/mathe/dat8.svg",
    info="Diagramme, Mittelwert, Zufall",
    material=GEO,
    start="Hier geht es oft um genaues Lesen: Was steht an der Achse, und wo beginnt sie? Dann sind die Punkte schnell geholt.",
    videos=[
        ["Absolute und relative Häufigkeit", "2BW805pJM4g", "3:15"],
        ["Zufallsexperimente", "ks9coYtYLFU", "2:35"],
        ["Diagramme", "gta_tU39_FE", "4:52"],
        ["Kenngrößen", "mg2GHiBqApk", "2:47"],
        ["Diagramme, die täuschen", "E5ObjfLN4R4", "3:17"],
    ],
    wissen=dict(
        text=[
            "<b>Absolute Häufigkeit:</b> wie oft etwas vorkommt. <b>Relative Häufigkeit:</b> dieser Wert geteilt durch die Gesamtzahl, oft in Prozent",
            "<b>Mittelwert:</b> alle Werte zusammenzählen und durch ihre Anzahl teilen",
            "<b>Median:</b> Ordne die Werte der Größe nach. Der Median steht in der Mitte. Bei einer geraden Anzahl nimmst du den Mittelwert der beiden mittleren.",
            "<b>Spannweite:</b> größter Wert minus kleinster Wert. <b>Modalwert:</b> der Wert, der am häufigsten vorkommt",
            "<b>Kreisdiagramm:</b> 100 % sind 360°, 1 % sind 3,6°, 10 % sind 36°.",
            "<b>Baumdiagramm:</b> Jeder Weg von links nach rechts ist ein Ergebnis.",
        ],
    ),
    reihen=[
        A("Häufigkeiten", 6, "Absolut: wie oft? Relativ: welcher Anteil?", [
            [wurf + "Ein Würfel wurde mehrmals geworfen. Wie viele Würfe waren es insgesamt?", "§30", "4 + 6 + 5 + 3 + 7 + 5 = 30", ["Zähle alle Säulen zusammen."], sum(WURF)],
            [wurf + "Wie groß ist die absolute Häufigkeit der 5?", "§7", "Die Säule bei 5 ist 7 hoch.", ["Absolut heißt: Wie oft kam die 5?"], WURF[4]],
            [wurf + "Insgesamt wurde 30-mal gewürfelt. Wie groß ist die relative Häufigkeit der 2 in Prozent?", "§20|%", "{6/30} = {1/5} = 20 %", ["Die 2 kam 6-mal."], WURF[1] / sum(WURF) * 100],
            [wurf + "Wie oft kam eine gerade Zahl?", "§14", "2, 4 und 6: 6 + 3 + 5 = 14", ["Gerade Zahlen auf dem Würfel sind 2, 4 und 6."], WURF[1] + WURF[3] + WURF[5]],
            ["8 von 25 Kindern haben ein Haustier. Wie groß ist die relative Häufigkeit in Prozent?", "§32|%", "{8/25} = {32/100} = 32 %", ["Erweitere auf Hundertstel."], 8 / 25 * 100],
        ]),
        A("Mittelwert und Median", 6, "Beim Median ordnest du die Werte zuerst.", [
            ["Wie groß ist der Mittelwert von 2, 3, 1, 4 und 5?", "§3", "15 : 5 = 3", ["Zähle zusammen und teile durch 5."], mean([2, 3, 1, 4, 5])],
            ["Wie groß ist der Median von 7, 3, 12, 5 und 8?", "§7", "Geordnet: 3, 5, 7, 8, 12. In der Mitte steht 7.", ["Ordne zuerst der Größe nach."], median([7, 3, 12, 5, 8])],
            ["Wie groß ist die Spannweite von 18, 25, 11 und 30?", "§19", "30 − 11 = 19", ["Größter Wert minus kleinster Wert"], 30 - 11],
            ["Welcher Wert ist der Modalwert von 4, 6, 6, 7, 9 und 6?", "§6", "Die 6 kommt dreimal vor, öfter als alle anderen.", ["Welcher Wert kommt am häufigsten vor?"], 6],
            ["Wie groß ist der Median von 2, 5, 9 und 30?", "§7", "In der Mitte stehen 5 und 9: (5 + 9) : 2 = 7", ["Bei vier Werten gibt es zwei mittlere."], median([2, 5, 9, 30])],
        ]),
        A("Diagramm lesen", 6, "Bei dieser Wahl hatte jedes Kind eine Stimme.", [
            [wahl + "Wie viele Stimmen wurden abgegeben?", "§40", "12 + 8 + 5 + 15 = 40", ["Zähle alle Balken zusammen."], sum(WAHL.values())],
            [wahl + "Wie viele Stimmen bekam Ali mehr als Cem?", "§7", "12 − 5 = 7", ["Lies beide Balken ab."], WAHL["Ali"] - WAHL["Cem"]],
            [wahl + "Insgesamt gab es 40 Stimmen. Wie viel Prozent davon bekam Bea?", "§20|%", "{8/40} = {1/5} = 20 %", ["Bea bekam 8 Stimmen."], WAHL["Bea"] / 40 * 100],
            [wahl + "Hat jemand mehr als die Hälfte aller Stimmen bekommen?", ["ja", "*nein"], "Dana hat 15 von 40. Die Hälfte wären 20.", ["Wie viele Stimmen sind die Hälfte?"], max(WAHL.values()) <= 20],
            [wahl + "Welche Aussage stimmt?", ["*Dana hat dreimal so viele Stimmen wie Cem.", "Ali und Bea haben zusammen mehr als die Hälfte.", "Bea hat halb so viele Stimmen wie Dana."], "15 = 3 · 5. Ali und Bea haben zusammen 20, das ist genau die Hälfte von 40.", ["Rechne jede Aussage nach."], WAHL["Dana"] == 3 * WAHL["Cem"] and WAHL["Ali"] + WAHL["Bea"] == 20 and 2 * WAHL["Bea"] != WAHL["Dana"]],
        ]),
        A("Kreisdiagramm", 7, "Der ganze Kreis hat 360° und steht für 100 %.", [
            [kreis4 + "Wie groß ist der Winkel bei den Nudeln?", "§90|°", "25 % = {1/4}, also 360° : 4 = 90°", ["25 % sind ein Viertel vom Kreis."], 360 * 0.25],
            [kreis4 + "Wie groß ist der Winkel beim Salat?", "§72|°", "10 % sind 36°, also sind 20 % 72°", ["Rechne zuerst 10 % von 360°."], 360 * 0.2],
            [kreis4 + "Es waren 200 Gäste da. Wie viele haben Pizza gegessen?", "§80", "40 % von 200 sind 80", ["10 % sind 20 Gäste."], 200 * 0.4],
            ["Ein Feld im Kreisdiagramm hat 120°. Welcher Anteil ist das? Schreib ihn als Bruch.", "§1/3", "{120/360} = {1/3}", ["Kürze {120/360}."], 120 / 360],
            ["60 von 400 Jugendlichen kommen zu Fuß zur Schule. Wie groß ist ihr Winkel im Kreisdiagramm?", "§54|°", "{60/400} = 15 % und 15 · 3,6° = 54°", ["Rechne zuerst den Anteil in Prozent aus."], 60 / 400 * 360],
        ]),
        A("Mittelwert rückwärts", 7, "Mittelwert mal Anzahl ergibt die Summe aller Werte.", [
            ["Nele lernt an 5 Tagen durchschnittlich 3 Stunden. Von Montag bis Donnerstag waren es 4, 2, 5 und 1 Stunde. Wie lange lernt sie am Freitag?", "§3|h", "5 · 3 = 15 Stunden insgesamt. 15 − 4 − 2 − 5 − 1 = 3", ["Wie viele Stunden sind es in der ganzen Woche?"], 5 * 3 - (4 + 2 + 5 + 1)],
            ["Drei Pakete wiegen im Mittel 6 kg. Zwei davon wiegen 5 kg und 4 kg. Wie schwer ist das dritte?", "§9|kg", "3 · 6 = 18 und 18 − 5 − 4 = 9", ["Zusammen wiegen sie 18 kg."], 3 * 6 - 5 - 4],
            ["Vier Zahlen haben den Mittelwert 10. Es kommt die Zahl 20 dazu. Wie groß ist der Mittelwert jetzt?", "§12", "4 · 10 + 20 = 60 und 60 : 5 = 12", ["Jetzt sind es fünf Zahlen."], (4 * 10 + 20) / 5],
            ["Die Zahlen x, 8 und 10 haben den Mittelwert 7. Wie groß ist x?", "§3", "3 · 7 = 21 und 21 − 8 − 10 = 3", ["Die Summe ist 21."], 3 * 7 - 18],
            ["Jede Zahl einer Liste wird um 2 größer. Was passiert mit dem Mittelwert?", ["*Er wird um 2 größer.", "Er wird doppelt so groß.", "Er bleibt gleich.", "Das hängt von der Anzahl ab."], "Die Summe wächst für jede Zahl um 2. Geteilt durch die Anzahl bleibt genau 2 übrig.", ["Probiere es mit 1, 2 und 6 aus."], mean([3, 4, 8]) - mean([1, 2, 6]) == 2],
        ]),
        A("Zweimal ziehen", 8, "In einem Beutel sind 4 Kugeln. Du ziehst zwei nacheinander, ohne die erste zurückzulegen.", [
            [bd + "Das Baumdiagramm zeigt alle Möglichkeiten. Wie viele weiße Kugeln sind im Beutel?", "§2", "Grün und Rot kommen nach sich selbst nicht mehr vor, es gibt sie nur einmal. Von den 4 Kugeln bleiben 2 weiße.", ["Welche Farbe kann zweimal hintereinander kommen?"], BEUTEL[0]["weiß"]],
            [bd + "Warum steht nach Grün nicht noch einmal Grün?", ["*Es gibt nur eine grüne Kugel.", "Grün wurde beim Zeichnen vergessen.", "Nach Grün muss immer Weiß kommen."], "Die grüne Kugel liegt schon draußen, und eine zweite gibt es nicht.", ["Die erste Kugel wird nicht zurückgelegt."], BEUTEL[0]["grün"] == 1],
            [bd + "Wie viele verschiedene Ergebnisse gibt es?", "§7", "Jeder Weg ist ein Ergebnis: 2 + 3 + 2 = 7", ["Zähle die Enden auf der rechten Seite."], sum(len(K) for _, K in BAUM)],
            ["Du wirfst eine Münze dreimal hintereinander. Wie viele verschiedene Ergebnisse gibt es?", "§8", "2 · 2 · 2 = 8", ["Bei jedem Wurf verdoppelt sich die Zahl der Wege."], 2**3],
            ["Maja hat 4 Hosen und 3 T-Shirts. Wie viele verschiedene Paare aus Hose und T-Shirt kann sie anziehen?", "§12", "4 · 3 = 12", ["Zu jeder Hose passen 3 T-Shirts."], 4 * 3],
        ]),
        A("Glücksrad", 7, "Alle 8 Felder sind gleich groß.", [
            [glueck + "Wie viel Prozent der Felder sind blau?", "§37,5|%", "{3/8} = 0,375 = 37,5 %", ["{1/8} sind 12,5 %."], 3 / 8 * 100],
            [glueck + "Du drehst 80-mal. Wie oft erwartest du ungefähr Rot?", "§10", "Ein Achtel von 80 ist 10", ["Nur ein Feld von 8 ist rot."], 80 / 8],
            [glueck + "Bei 50 Drehungen kam 26-mal Gelb. Wie groß ist die relative Häufigkeit in Prozent?", "§52|%", "{26/50} = {52/100} = 52 %", ["Erweitere auf Hundertstel."], 26 / 50 * 100],
            [glueck + "Lea dreht 10-mal und bekommt 7-mal Gelb. Ist das Rad deshalb falsch gebaut?", ["ja", "*nein"], "Bei nur 10 Drehungen schwankt das Ergebnis stark. Erst bei sehr vielen Drehungen wäre das auffällig.", ["Wirf in Gedanken 4-mal eine Münze. Kommt immer genau 2-mal Kopf?"], True],
            [glueck + "Du drehst viele Tausend Mal. Welchem Wert nähert sich die relative Häufigkeit von Gelb?", "§50|%", "4 von 8 Feldern sind gelb, das sind 50 %.", ["Wie groß ist der Anteil der gelben Felder?"], 4 / 8 * 100],
        ]),
        A("Diagramme, die täuschen", 8, "Schau genau, wo die Achse beginnt.", [
            [kino + "Wie viele Besucher kamen im Juli?", "§120", "Die Säule reicht bis 120.", ["Lies an der Achse links ab."], KINO[2]],
            [kino + "Die Säule im Juni ist doppelt so hoch wie die im Mai. Kamen auch doppelt so viele Besucher?", ["ja", "*nein"], "Im Mai waren es 100, im Juni 110.", ["Lies beide Zahlen ab."], KINO[1] != 2 * KINO[0]],
            [kino + "Warum täuscht das Diagramm?", ["*Die Achse beginnt nicht bei 0.", "Die Säulen sind zu schmal.", "Es fehlen neun Monate."], "Die Achse beginnt bei 90. Kleine Unterschiede sehen dadurch riesig aus.", ["Welche Zahl steht links ganz unten?"], True],
            [kino + "Um wie viel Prozent stieg die Zahl der Besucher von Mai auf Juni?", "§10|%", "10 mehr bei 100, also 10 %", ["Wie viele Besucher kamen dazu?"], (KINO[1] - KINO[0]) / KINO[0] * 100],
            [kino + "Die Werbung sagt: „Dreimal so viele Besucher im Juli!“ Was stimmt?", ["*Es waren 20 % mehr als im Mai.", "Es waren 200 % mehr als im Mai.", "Es waren 20 % mehr als im Juni."], "Von 100 auf 120 sind es 20 % mehr.", ["Vergleiche 100 und 120."], KINO[2] / KINO[0] == 1.2],
        ]),
        A("Stimmt das?", 9, "", schritte=[
            S("ordnen", "Aussagen zu einer Liste", "Die Liste heißt: 3, 5, 5, 7, 10.", ["Die Summe ist 30."], gruppen=["wahr", "falsch"], dinge=[["Der Mittelwert ist 6.", 0], ["Der Median ist 6.", 1], ["Die Spannweite ist 10.", 1], ["Der Modalwert ist 5.", 0], ["Kommt eine 6 dazu, bleibt der Mittelwert 6.", 0], ["Die Hälfte der Werte ist größer als 6.", 1]]),
            T("Eine Mannschaft zählt ihre Tore.", [
                [tore + "Wie viele Tore waren es durchschnittlich in einem Spiel?", "§21", "20 + 25 + 15 + 24 = 84 und 84 : 4 = 21", ["Zähle alle vier Werte zusammen."], mean(TORE)],
                [tore + "Im 5. Spiel schießt die Mannschaft 31 Tore. Wie groß ist der Durchschnitt jetzt?", "§23", "84 + 31 = 115 und 115 : 5 = 23", ["Die ersten vier Spiele ergeben zusammen 84 Tore."], mean([*TORE, 31])],
                [tore + "Welche Aussage ist falsch?", ["Im 2. Spiel waren es die meisten Tore.", "Im 3. Spiel waren es 10 Tore weniger als im 2.", "*Im 4. Spiel waren es doppelt so viele wie im 3.", "Im 1. Spiel waren es weniger als im 4."], "15 · 2 = 30, im 4. Spiel waren es aber 24.", ["Prüfe jede Aussage am Diagramm."], TORE[3] != 2 * TORE[2] and TORE[1] - TORE[2] == 10],
            ]),
        ]),
        A("Knobeln mit Daten", 9, "Schreib dir auf, was du schon weißt.", [
            ["Von 120 Kindern gehen 45 % in den Fußballverein und ein Drittel in den Turnverein. Kein Kind ist in beiden. Wie viele sind in keinem der beiden?", "§26", "45 % von 120 sind 54, ein Drittel sind 40. 120 − 54 − 40 = 26", ["Rechne beide Anzahlen aus."], 120 - 54 - 40],
            ["10 Mädchen sind im Mittel 150 cm groß, 15 Jungen im Mittel 160 cm. Wie groß sind alle 25 Kinder im Mittel?", "§156|cm", "10 · 150 + 15 · 160 = 3900 und 3900 : 25 = 156", ["Die Mitte 155 stimmt nicht, denn es sind mehr Jungen als Mädchen."], (10 * 150 + 15 * 160) / 25],
            ["Drei Zahlen haben den Mittelwert 5 und den Median 4. Die kleinste ist 2. Wie heißt die größte?", "§9", "Summe 15. 15 − 2 − 4 = 9", ["Der Median ist die mittlere der drei Zahlen."], 15 - 2 - 4],
            ["Bei 200 Würfen mit einer Heftzwecke war die relative Häufigkeit für „Spitze nach oben“ 0,35. Wie oft lag sie so?", "§70", "0,35 · 200 = 70", ["35 von 100, und das zweimal"], 0.35 * 200],
            ["Du bildest zweistellige Zahlen aus den Ziffern 1, 2, 3 und 4. Keine Ziffer darf doppelt vorkommen. Wie viele Zahlen gibt es?", "§12", "4 · 3 = 12", ["Für den Zehner hast du 4 Möglichkeiten. Und für den Einer?"], 4 * 3],
        ]),
    ],
)

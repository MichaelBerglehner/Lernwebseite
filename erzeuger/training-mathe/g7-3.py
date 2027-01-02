# Grundwissentest Mathematik 7, Kachel 3: Bruchteile und Prozent
from fractions import Fraction as F

from grund import *


# ---------- Bilder ----------
def feld(name, b, h, farbig, alt, farbe="#3c8dc4", u=38):
    "Rechteck aus b mal h Kästchen. farbig: [(Spalte, Zeile), ...], Zeile 0 oben"
    o = "".join(P(f"M{12 + s * u} {12 + z * u}h{u}v{u}h-{u}z", farbe if (s, z) in farbig else "#fff", 2.6) for z in range(h) for s in range(b))
    return speicher(name, 24 + b * u, 24 + h * u, o + P(f"M12 12h{b * u}v{h * u}h-{b * u}z", "none", 4), alt)


def ecken(name, n, farbig, alt, r=92, farbe="#ffd21f", drehung=0, rund=False):
    "Regelmäßiges n-Eck oder Kreis (rund), vom Mittelpunkt aus in n gleiche Teile geteilt"
    M = r + 12
    q = lambda i: (M + r * cos(drehung + i * 360 / n), M - r * sin(drehung + i * 360 / n))  # noqa: E731
    o = ""
    for i in range(n):
        (x1, y1), (x2, y2) = q(i), q(i + 1)
        kante = f"A{r} {r} 0 0 0 {x2:.1f} {y2:.1f}" if rund else f"L{x2:.1f} {y2:.1f}"
        o += P(f"M{M} {M}L{x1:.1f} {y1:.1f}{kante}Z", farbe if i in farbig else "#fff", 3)
    return speicher(name, 2 * M, 2 * M, o, alt)


F20 = [(0, 0), (1, 0), (2, 0), (3, 0), (4, 0), (0, 1), (1, 1)]
f20 = feld("g7-3a", 5, 4, F20, "Rechteck aus 20 gleichen Kästchen, 5 nebeneinander und 4 übereinander. 7 davon sind blau.")
s6 = ecken("g7-3b", 6, [0, 1], "Sechseck aus 6 gleichen Dreiecken, 2 davon sind gelb")
k8 = ecken("g7-3c", 8, [1, 2, 3], "Kreis mit 8 gleichen Teilen, 3 davon sind gelb", rund=True, drehung=22.5)
F12 = [(0, 0), (1, 0), (2, 0), (3, 0), (0, 1), (1, 1), (2, 1), (3, 1)]
f12 = feld("g7-3d", 4, 3, F12, "Rechteck aus 12 gleichen Kästchen, 4 nebeneinander und 3 übereinander. 8 davon sind blau.")
zg = gerade("g7-3e", 0, 2, F(1, 6), "Zahlengerade von 0 bis 2, zwischen 0 und 1 und zwischen 1 und 2 liegen je 5 kleine Striche. A zeigt auf den vierten Strich nach 0, B auf den ersten nach 1, C auf den dritten nach 1.", zahlen=(0, 1, 2), pfeile=((F(4, 6), "A"), (F(7, 6), "B"), (F(9, 6), "C")))
DREI = [(1, 1), (4, 1), (1, 5)]
RECHT = [(1, 1), (7, 1), (7, 5), (1, 5)]
dr = kaestchen("g7-3f", [(RECHT, "#ffffff"), (DREI, "#3c8dc4")], 8, 6, "Rechteck auf Kästchenpapier, 6 breit und 4 hoch. In der linken unteren Ecke ist ein Dreieck blau: 3 Kästchen breit und 4 hoch.")
strei = streifen("g7-3g", [(30, "#3c8dc4"), (70, "#fff")], [(30, "30 %"), (100, "100 %")], [(30, "12 €"), (100, "?")], "Prozentstreifen: 30 Prozent gehören zu 12 Euro, gesucht ist der Betrag bei 100 Prozent")

kachel(
    "gwt-7/3-prozent",
    titel="Bruchteile und Prozent",
    bild="bilder/mathe/jst-prozent.svg",
    info="Anteile, Vergleichen, Prozentwert",
    material=OHNE,
    start="Kein anderes Thema bringt im Test so viele Punkte. Fast immer hilft dieselbe Frage: Wie viel ist ein einzelner Teil?",
    videos=[
        ["Bruchteile", "HYdjV8nhxtg", "3:53"],
        ["Bruchteile von Größen", "-AiYazA8YZ8", "4:21"],
        ["Vom Teil zum Ganzen", "DETxU7zdyAk", "2:58"],
        ["Erweitern und kürzen", "ljTsm-i5Uow", "3:16"],
        ["Brüche vergleichen", "aW5RMT-vcoM", "3:39"],
        ["Prozent", "zJkDKLRTZcw", "2:59"],
        ["Prozent mit Dreisatz", "v9Ickw_EHxQ", "4:58"],
    ],
    wissen=dict(
        text=[
            "<b>Bruchteil:</b> {3/4} von 20 € heißt: durch 4, dann mal 3. Also 20 € : 4 · 3 = 15 €.",
            "<b>Vom Teil zum Ganzen:</b> {3/4} sind 15 €. Dann ist {1/4} gleich 5 €, und das Ganze sind 4 · 5 € = 20 €.",
            "<b>Auswendig:</b> 50 % = {1/2}, 25 % = {1/4}, 75 % = {3/4}, 20 % = {1/5}, 10 % = {1/10}, 1 % = {1/100}",
            "<b>Prozent im Kopf:</b> Rechne zuerst 10 % aus. 30 % sind dreimal so viel, 5 % halb so viel.",
            "<b>Erweitern und kürzen:</b> Zähler und Nenner mit derselben Zahl malnehmen oder teilen. Der Wert bleibt gleich.",
            "<b>Vergleichen:</b> Bei gleichem Nenner zählt der Zähler. Bei gleichem Zähler ist der Bruch mit dem größeren Nenner kleiner.",
        ],
    ),
    reihen=[
        A("Anteile ablesen", 6, "Der Nenner sagt, wie viele gleiche Teile es sind. Der Zähler sagt, wie viele davon gemeint sind.", [
            [f20 + "Welcher Bruchteil ist blau?", "§7/20", "7 von 20 Kästchen: {7/20}", ["Zähle alle Kästchen. Dann zähle die blauen."], F(len(F20), 20)],
            [f20 + "Wie viel Prozent sind das?", "§35|%", "{7/20} = {35/100} = 35 %", ["Erweitere {7/20} auf Hundertstel."], 100 * len(F20) / 20],
            [f20 + "Wie viele Kästchen musst du noch färben, damit genau die Hälfte blau ist?", "§3", "Die Hälfte sind 10 Kästchen. 10 − 7 = 3", ["Wie viele Kästchen sind die Hälfte?"], 10 - len(F20)],
            [s6 + "Welcher Bruchteil ist gelb? Kürze, so weit es geht.", "§1/3", "{2/6} = {1/3}", ["2 von 6 Dreiecken. Das kannst du noch kürzen."], F(2, 6)],
            [k8 + "Welcher Bruchteil ist weiß?", "§5/8", "3 von 8 Teilen sind gelb, also bleiben {5/8}.", ["Zähle die weißen Teile."], F(5, 8)],
        ]),
        A("Bruch, Dezimalzahl, Prozent", 7, "", schritte=[
            S("paare", "Was gehört zusammen?", "Wähle zu jedem Bruch die passende Prozentzahl aus.", ["{1/2} ist die Hälfte von 100 %.", "{1/5} von 100 % sind 20 %."], paare=[["{1/2}", "50 %"], ["{1/4}", "25 %"], ["{3/4}", "75 %"], ["{1/5}", "20 %"], ["{3/5}", "60 %"], ["{1/10}", "10 %"]]),
            T("Der Weg geht immer über Hundertstel.", [
                ["Schreib {9/20} als Dezimalzahl.", "§0,45", "{9/20} = {45/100} = 0,45", ["Erweitere auf Hundertstel. 20 · 5 = 100"], 9 / 20],
                ["Schreib 0,08 in Prozent.", "§8|%", "0,08 = {8/100} = 8 %", ["8 Hundertstel sind wie viel Prozent?"], 0.08 * 100],
                ["Schreib 45 % als Bruch und kürze, so weit es geht.", "§9/20", "{45/100} = {9/20}", ["45 und 100 sind beide durch 5 teilbar."], F(45, 100)],
                ["Schreib 1{1/4} als Dezimalzahl.", "§1,25", "{1/4} = 0,25, also 1,25", ["Ein Viertel ist 0,25."], 1.25],
            ]),
        ]),
        A("Teile von Größen", 7, "Zuerst durch den Nenner teilen, dann mit dem Zähler malnehmen.", [
            ["Wie viel sind {3/4} von 20 €?", "§15|€", "20 : 4 = 5 und 3 · 5 = 15", ["Wie viel ist ein Viertel von 20 €?"], F(3, 4) * 20],
            ["Wie viele Zentimeter sind {2/5} von 1 m?", "§40|cm", "100 : 5 = 20 und 2 · 20 = 40", ["1 m = 100 cm"], F(2, 5) * 100],
            ["Wie viele Minuten sind {5/6} von einer Stunde?", "§50|min", "60 : 6 = 10 und 5 · 10 = 50", ["1 Stunde = 60 Minuten"], F(5, 6) * 60],
            ["Wie viele Gramm sind {3/8} von 1 kg?", "§375|g", "1000 : 8 = 125 und 3 · 125 = 375", ["1 kg = 1000 g, und ein Achtel davon sind 125 g."], F(3, 8) * 1000],
            ["Wie viele Liter sind {2/3} von 1,2 Litern?", "§0,8|l", "1,2 : 3 = 0,4 und 2 · 0,4 = 0,8", ["Rechne 12 : 3. Dann setzt du das Komma."], 1.2 / 3 * 2],
        ]),
        A("Prozent im Kopf", 7, "Rechne zuerst 10 % oder 1 % aus.", [
            ["Wie viel sind 10 % von 80 €?", "§8|€", "80 : 10 = 8", ["10 % ist ein Zehntel."], 80 / 10],
            ["Wie viel sind 30 % von 250 g?", "§75|g", "10 % sind 25 g. 3 · 25 = 75", ["Wie viel sind 10 % von 250 g?"], 0.3 * 250],
            ["Wie viel sind 15 % von 40 m?", "§6|m", "10 % sind 4 m, 5 % sind 2 m, zusammen 6", ["15 % sind 10 % und noch einmal die Hälfte davon."], 0.15 * 40],
            ["Wie viel sind 80 % von 35 €?", "§28|€", "10 % sind 3,50 €. 8 · 3,5 = 28", ["Oder anders: 20 % sind 7 €. Die ziehst du ab."], 0.8 * 35],
            ["Bei 6000 Flaschen sind 0,5 % nicht richtig verschlossen. Wie viele Flaschen sind das?", "§30", "1 % sind 60 Flaschen, 0,5 % sind 30.", ["Rechne zuerst 1 % aus."], 6000 * 0.005],
            ["Was ist mehr: 20 % von 60 € oder 60 % von 20 €?", ["20 % von 60 €", "60 % von 20 €", "*beides ist gleich viel"], "20 % von 60 € sind 12 €, und 60 % von 20 € sind auch 12 €.", ["Rechne beides aus."], 0.2 * 60 == 0.6 * 20],
        ]),
        A("Vom Teil zum Ganzen", 8, "Rechne zuerst einen Teil aus. Dann weißt du, wie viel alle zusammen sind.", [
            ["25 % sind 45 €. Wie viel sind 100 %?", "§180|€", "25 % passt viermal in 100 %: 4 · 45 = 180", ["Wie oft passen 25 % in 100 %?"], 45 * 4],
            [strei + "30 % sind 12 €. Wie viel sind 100 %?", "§40|€", "10 % sind 12 : 3 = 4 €, also sind 100 % zehnmal so viel: 40", ["Wie viel sind 10 %?"], 12 / 0.3],
            ["Jonas ist 8 km gelaufen. Das sind {2/3} der Strecke. Wie lang ist die ganze Strecke?", "§12|km", "{1/3} sind 8 : 2 = 4 km, {3/3} sind 3 · 4 = 12", ["Wie lang ist ein Drittel?"], F(8) / F(2, 3)],
            ["In der 7b spielen 9 Kinder ein Instrument. Das sind 36 %. Wie viele Kinder sind in der Klasse?", "§25", "4 % sind 9 : 9 = 1 Kind. 100 % sind 25-mal so viel: 25", ["36 % geteilt durch 9 sind 4 %. Wie viele Kinder sind das?"], 9 / 0.36],
            ["Eine Jacke ist um 20 % billiger. Man spart 18 €. Wie viel hat sie vorher gekostet?", "§90|€", "20 % sind 18 €. 100 % sind fünfmal so viel: 90", ["Wie oft passen 20 % in 100 %?"], 18 * 5],
        ]),
        A("Vergleichen und ordnen", 8, "", schritte=[
            S("ordnen", "Mehr oder weniger als ein Halbes?", "Verdopple in Gedanken den Zähler und vergleiche ihn mit dem Nenner.", ["Bei {3/7} ist das Doppelte von 3 gleich 6. Das ist weniger als 7."], gruppen=["weniger als 1/2", "genau 1/2", "mehr als 1/2"], dinge=[["{3/7}", 0], ["{6/12}", 1], ["{5/9}", 2], ["0,49", 0], ["{7/13}", 2], ["50 %", 1], ["{4/9}", 0], ["0,6", 2]]),
            T("Mach die Brüche gleichnamig, oder nutze einen Trick.", [
                ["Setz das richtige Zeichen ein: ${3/7} ☐ {3/5}$", ["*<", "=", ">"], "Gleiche Zähler: Siebtel sind kleiner als Fünftel.", ["Was ist größer: ein Siebtel oder ein Fünftel?"], F(3, 7) < F(3, 5)],
                ["Setz das richtige Zeichen ein: $−{2/3} ☐ −{1/2}$", ["*<", "=", ">"], "−{2/3} liegt auf der Zahlengeraden weiter links.", ["Bei Minuszahlen ist es umgekehrt."], F(-2, 3) < F(-1, 2)],
                ["Welcher Bruch ist am größten?", ["2/3", "*3/4", "5/8", "7/12"], "Mit dem Nenner 24 sind es {16/24}, {18/24}, {15/24} und {14/24}.", ["24 ist durch 3, 4, 8 und 12 teilbar."], F(3, 4) == max(F(2, 3), F(3, 4), F(5, 8), F(7, 12))],
                ["Welche natürlichen Zahlen passen in den Nenner? Es gibt zwei. ${1/2} < {3/☐} < 1$", "§4;5", "{3/4} und {3/5} liegen zwischen {1/2} und 1. {3/3} ist genau 1 und {3/6} genau {1/2}.", ["Bei welchem Nenner kommt genau 1 heraus? Und bei welchem genau {1/2}?"], [n for n in range(1, 50) if F(1, 2) < F(3, n) < 1]],
            ]),
        ]),
        A("Erweitern und kürzen", 7, "Oben und unten immer mit derselben Zahl.", [
            ["Kürze so weit wie möglich: ${48/72}$", "§2/3", "Durch 24 gekürzt: {2/3}", ["Beide Zahlen sind durch 12 teilbar. Geht danach noch etwas?"], F(48, 72)],
            ["Welche Zahl gehört in das Kästchen? ${3/8} = {☐/40}$", "§15", "8 · 5 = 40, also auch 3 · 5 = 15", ["Womit wurde der Nenner malgenommen?"], F(3, 8) * 40],
            ["Welche Zahl gehört in das Kästchen? $0,75 = {☐/12}$", "§9", "0,75 = {3/4} = {9/12}", ["0,75 ist {3/4}."], 0.75 * 12],
            ["Welche Zahl gehört in das Kästchen? ${7/☐} = 0,5$", "§14", "0,5 = {1/2}, also ist der Nenner doppelt so groß wie der Zähler: 14", ["0,5 ist die Hälfte."], 7 / 0.5],
            ["Ein Bruch hat den Nenner 30 und den Wert 0,4. Wie heißt sein Zähler?", "§12", "0,4 = {4/10} = {12/30}", ["Schreib 0,4 als Zehntel und erweitere."], 0.4 * 30],
            ["Welcher Bruch hat denselben Wert wie 1,2?", ["*6/5", "12/100", "1/2", "5/6"], "1,2 = {12/10} = {6/5}", ["1,2 sind 12 Zehntel. Kürze."], F(6, 5) == F(12, 10)],
        ]),
        A("Wie viel Prozent?", 9, "Schreib zuerst einen Bruch: Teil durch Ganzes. Dann mach Hundertstel daraus.", [
            ["6 von 24 Kindern kommen mit dem Rad. Wie viel Prozent sind das?", "§25|%", "{6/24} = {1/4} = 25 %", ["Kürze {6/24}."], 100 * 6 / 24],
            ["Im Training trifft Lara 18 von 25 Würfen. Wie viel Prozent sind das?", "§72|%", "{18/25} = {72/100} = 72 %", ["Erweitere auf Hundertstel. 25 · 4 = 100"], 100 * 18 / 25],
            ["Eine Kinokarte kostet statt 8 € jetzt 10 €. Um wie viel Prozent ist sie teurer geworden?", "§25|%", "Sie kostet 2 € mehr. {2/8} = {1/4} = 25 %", ["Wie viel Euro mehr sind es?", "Vergleiche mit dem alten Preis."], 100 * (10 - 8) / 8],
            ["Ein Ball kostet statt 20 € nur noch 17 €. Um wie viel Prozent ist er billiger?", "§15|%", "Er kostet 3 € weniger. {3/20} = {15/100} = 15 %", ["Wie viel Euro weniger sind es? Vergleiche mit 20 €."], 100 * 3 / 20],
            ["Von 400 Losen sind 32 Gewinne. Wie viel Prozent sind das?", "§8|%", "{32/400} = {8/100} = 8 %", ["1 % von 400 sind 4."], 100 * 32 / 400],
        ]),
        A("Schritt für Schritt", 9, "Achte immer darauf, wovon der Bruchteil ist: vom Ganzen oder vom Rest?", [
            ["In einer Tüte sind 240 g Nüsse. Tim isst {1/3} davon, Emma {1/4} vom Rest. Wie viel Gramm bleiben übrig?", "§120|g", "Tim 80 g, es bleiben 160 g. Emma 40 g, es bleiben 120", ["Wie viel ist noch da, wenn Tim fertig ist?", "Emma nimmt ein Viertel von 160 g."], 240 * F(2, 3) * F(3, 4)],
            ["In einer Flasche sind 750 ml Saft. Du füllst ein Glas mit 250 ml und trinkst dann {3/5} vom Rest direkt aus der Flasche. Wie viel Saft ist noch in der Flasche?", "§200|ml", "750 − 250 = 500. {3/5} davon sind 300, es bleiben 200", ["Wie viel ist nach dem Glas noch in der Flasche?"], (750 - 250) * F(2, 5)],
            ["Ein Fahrrad kostet 400 €. Der Preis sinkt um 10 %. Ein paar Wochen später steigt er wieder um 10 %. Wie viel kostet das Rad jetzt?", "§396|€", "400 − 40 = 360. 10 % davon sind 36, also 360 + 36 = 396", ["Wie viel kostet das Rad nach der ersten Änderung?", "Die zweiten 10 % rechnest du vom neuen Preis."], 400 * F(9, 10) * F(11, 10)],
            ["Von 60 Minuten Training sind 20 % Aufwärmen. Die Hälfte vom Rest wird gespielt. Wie viele Minuten wird gespielt?", "§24|min", "Aufwärmen: 12 Minuten. Es bleiben 48, die Hälfte davon sind 24", ["Wie lange dauert das Aufwärmen?"], (60 - 12) / 2],
            ["Eine Familie macht eine Radtour mit 50 km. Am Vormittag schafft sie {2/5}, am Nachmittag 18 km. Wie viele Kilometer fehlen noch?", "§12|km", "{2/5} von 50 km sind 20 km. 50 − 20 − 18 = 12", ["Wie viele Kilometer waren es am Vormittag?"], 50 - 20 - 18],
        ]),
        A("Figuren und Zahlengerade", 9, "Hier musst du zuerst etwas ablesen.", [
            [f12 + "Welcher Bruchteil ist blau? Kürze, so weit es geht.", "§2/3", "{8/12} = {2/3}", ["8 von 12 Kästchen. Beide Zahlen sind durch 4 teilbar."], F(len(F12), 12)],
            [s6 + "Hier soll derselbe Bruchteil gelb sein wie bei einem Rechteck, von dem {2/3} blau sind. Wie viele Dreiecke musst du noch färben?", "§2", "{2/3} von 6 sind 4 Dreiecke. Zwei sind es schon, also fehlen noch 2.", ["Wie viel sind {2/3} von 6?"], 4 - 2],
            [dr + "Welcher Bruchteil vom Rechteck ist blau?", "§1/4", "Das Rechteck hat 6 · 4 = 24 Kästchen, das Dreieck 3 · 4 : 2 = 6. {6/24} = {1/4}", ["Das Dreieck ist die Hälfte von einem Rechteck mit 3 mal 4 Kästchen."], F(flaeche(DREI)) / F(flaeche(RECHT))],
            [zg + "Welcher Buchstabe zeigt auf {7/6}?", ["A", "*B", "C"], "Zwischen 0 und 1 sind es 6 Schritte, ein Schritt ist also {1/6}. {7/6} ist ein Schritt hinter der 1.", ["In wie viele gleiche Teile ist die Strecke von 0 bis 1 geteilt?"], True],
            [zg + "Welche Zahl gehört zu A? Kürze, so weit es geht.", "§2/3", "Vier Schritte mit {1/6}: {4/6} = {2/3}", ["Ein Schritt ist {1/6}."], F(4, 6)],
            ["Eine Strecke ist 7 cm lang. Sie soll um 20 % kürzer werden. Wie lang ist sie dann?", "§5,6|cm", "10 % sind 0,7 cm, 20 % sind 1,4 cm. 7 − 1,4 = 5,6", ["Wie viel sind 10 % von 7 cm?"], 7 * 0.8],
        ]),
    ],
)

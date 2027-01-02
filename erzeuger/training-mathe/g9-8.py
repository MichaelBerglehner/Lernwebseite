# Grundwissentest Mathematik 9, Kachel 8: Prozent und Zuordnungen
from grund import *


# ---------- Bilder ----------
def minigraph(kurve):
    "Kleines Diagramm für eine Tafel, kurve: Pfad in einem Feld von 0 bis 170 und 0 bis 110"
    o = P("M58 164H224M216 158L226 164 216 170M58 170V44M52 52L58 42 64 52", "none", 3)
    return o + f'<g transform="translate(58 164) scale(1 -1)">{P(kurve, "none", 4.4, BLAU)}</g>'


gr = tafeln("g9-8a", [
    minigraph("M0 0L150 104"),
    minigraph("M12 108C24 52 56 24 150 14"),
    minigraph("M0 100L150 14"),
    minigraph("M0 30L150 104"),
], "Vier Diagramme. A: Gerade, die im Ursprung beginnt und steigt. B: gebogene Linie, die zuerst steil und dann immer flacher fällt. C: Gerade, die fällt. D: Gerade, die oberhalb vom Ursprung beginnt und steigt.")


def schild(name, zeilen, alt, kopf=""):
    "Schild mit Zeilen (links, rechts)"
    h = 66 * len(zeilen) + (62 if kopf else 20)
    o = P(f"M20 16H400V{16 + h}H20Z", "#1a6f8f", 4)
    y = 16
    if kopf:
        o += P("M20 16H400V72H20Z", "#11181b", 4) + text(210, 54, kopf, 26, "#fff", halo="")
        y = 72
    for i, (a, b) in enumerate(zeilen):
        o += text(42, y + 46 + i * 66, a, 24, "#fff", anchor=0, halo="") + text(378, y + 46 + i * 66, b, 27, "#ffd21f", anchor=1, halo="")
        if i:
            o += P(f"M42 {y + 4 + i * 66}H378", "none", 2, "#ffffff88")
    return speicher(name, 420, h + 32, o, alt)


s1 = schild("g9-8b", [("alter Preis", "80 €"), ("neuer Preis", "60 €")], "Schild: Kopfhörer, alter Preis 80 Euro, neuer Preis 60 Euro", "Kopfhörer")
s2 = schild("g9-8c", [("350 g", "2,80 €"), ("500 g", "3,50 €")], "Schild: Müsli. 350 Gramm kosten 2,80 Euro, 500 Gramm kosten 3,50 Euro", "Müsli")


def tabelle_(name, kopf, zeilen, alt):
    "Zweizeilige Wertetabelle mit Wörtern davor"
    n, l, b, h = len(zeilen[0]), 150, 62, 50
    o = ""
    for i in range(2):
        o += P(f"M12 {12 + i * h}H{12 + l}V{12 + (i + 1) * h}H12Z", "#eaf5fa", 2.6) + text(12 + l / 2, 12 + i * h + 33, kopf[i], 21, halo="")
        for j, w in enumerate(zeilen[i]):
            x = 12 + l + j * b
            o += P(f"M{x} {12 + i * h}H{x + b}V{12 + (i + 1) * h}H{x}Z", "#fff" if i else "#d3e9f1", 2.6) + text(x + b / 2, 12 + i * h + 33, w, 22, halo="")
    return speicher(name, l + n * b + 24, 2 * h + 24, o, alt)


t1 = tabelle_("g9-8d", ["Pumpen", "Stunden"], [["1", "2", "3", "4"], ["24", "12", "6", "6"]], "Tabelle: 1 Pumpe 24 Stunden, 2 Pumpen 12 Stunden, 3 Pumpen 6 Stunden, 4 Pumpen 6 Stunden")
assert [1 * 24, 2 * 12, 3 * 6, 4 * 6] == [24, 24, 18, 24]

kachel(
    "gwt-9/8-prozent",
    titel="Prozent und Zuordnungen",
    bild="bilder/mathe/pro7.svg",
    info="Prozent, Dreisatz, je mehr desto weniger",
    material=OHNE,
    start="Ohne Taschenrechner rechnest du am besten mit 1 %, 10 % und 25 %. Überlege bei jedem Dreisatz zuerst: mehr oder weniger?",
    videos=[
        ["Prozentrechnung: Wiederholung", "v9Ickw_EHxQ", "4:58"],
        ["Vermehrter und verminderter Grundwert", "yx993zKwwKE", "5:39"],
        ["Dreisatz", "DmrS4rhyAD4", "5:05"],
        ["Indirekte Proportionalität", "z3Sw29fAQaw", "4:58"],
        ["Indirekt proportional: Übungen", "vqfsOk8-m-M", "4:39"],
        ["Maßstab", "YhWlm8_732M", "4:35"],
    ],
    wissen=dict(
        text=[
            "<b>Prozent:</b> 1 % ist ein Hundertstel. 10 % = {1/10}, 20 % = {1/5}, 25 % = {1/4}, 50 % = {1/2}",
            "<b>Mehr und weniger:</b> 20 % mehr heißt 120 % vom alten Wert. 20 % weniger heißt 80 % vom alten Wert.",
            "<b>Achtung:</b> Erst 10 % mehr, dann 10 % weniger ergibt nicht den alten Wert, denn der Grundwert ist beim zweiten Mal größer.",
            "<b>Direkt proportional:</b> doppelt so viel, doppelt so teuer. Der Graph ist eine Gerade durch den Ursprung.",
            "<b>Indirekt proportional:</b> doppelt so viele Helfer, halbe Zeit. Das Produkt bleibt gleich, der Graph ist eine gebogene Linie (Hyperbel).",
            "<b>Maßstab 1 : 500:</b> 1 cm im Plan sind 500 cm in Wirklichkeit, also 5 m.",
        ],
    ),
    reihen=[
        A("Prozent im Kopf", 6, "Rechne über 1 %, 10 % oder mit einem Bruch.", [
            ["Wie viel sind 25 % von 60 €?", "§15|€", "25 % = {1/4}, also 60 : 4 = 15", ["25 % ist ein Viertel."], 60 * 0.25],
            ["Wie viel Prozent sind 12 von 40?", "§30|%", "{12/40} = {3/10} = 30 %", ["Kürze den Bruch mit 4."], 12 / 40 * 100],
            ["20 % einer Zahl sind 13. Wie heißt die Zahl?", "§65", "20 % = {1/5}, also 5 · 13 = 65", ["Wie oft passen 20 % in 100 %?"], 13 / 0.2],
            ["Wie viel sind 15 % von 80 kg?", "§12|kg", "10 % sind 8 kg, 5 % sind 4 kg, zusammen 12 kg", ["Rechne 10 % und 5 % getrennt."], 80 * 0.15],
            ["Jede achte Schülerin spielt Handball. Wie viel Prozent sind das?", "§12,5|%", "{1/8} = 0,125 = 12,5 %", ["Die Hälfte von einem Viertel"], 100 / 8],
        ]),
        A("Direkt oder indirekt?", 6, "", schritte=[
            S("ordnen", "Je mehr, desto …", "Was passiert, wenn du die erste Größe verdoppelst?", ["Direkt: beides verdoppelt sich. Indirekt: Das eine verdoppelt sich, das andere halbiert sich."], gruppen=["direkt", "indirekt"], dinge=[["Brötchen und Preis", 0], ["Maler und Arbeitszeit", 1], ["Liter Benzin und Kilometer", 0], ["Geschwindigkeit und Fahrzeit", 1], ["Gäste und Größe der Tortenstücke", 1], ["Stunden und Lohn", 0]]),
            T("Die Form der Linie verrät dir die Art der Zuordnung.", [
                [gr + "Welches Diagramm zeigt eine direkte Proportionalität?", ["*A", "B", "C", "D"], "Eine Gerade durch den Ursprung", ["Bei 0 Brötchen zahlst du 0 €."], True],
                [gr + "Welches Diagramm zeigt eine indirekte Proportionalität?", ["A", "*B", "C", "D"], "Die Linie ist gebogen und berührt die Achsen nie. Man nennt sie Hyperbel.", ["Eine Gerade ist es nicht."], True],
                [gr + "Welches Diagramm passt zu einem Handytarif mit Grundgebühr und einem festen Preis je Gigabyte?", ["A", "B", "C", "*D"], "Die Grundgebühr zahlst du auch bei 0 GB. Die Linie beginnt also weiter oben.", ["Was zahlst du, wenn du gar nichts verbrauchst?"], True],
            ]),
        ]),
        A("Dreisatz", 6, "Rechne zuerst auf 1 zurück.", [
            ["4 kg Äpfel kosten 10 €. Was kosten 7 kg?", "§17,50|€", "1 kg kostet 10 : 4 = 2,50 €. 7 · 2,50 = 17,50", ["Was kostet 1 kg?"], 10 / 4 * 7],
            ["Ein Auto braucht für 300 km 18 Liter. Wie viel braucht es für 500 km?", "§30|l", "Für 100 km sind es 6 Liter, also 5 · 6 = 30", ["Rechne zuerst für 100 km."], 18 / 3 * 5],
            ["3 Maler brauchen für ein Haus 8 Tage. Wie lange brauchen 4 Maler?", "§6", "1 Maler braucht 3 · 8 = 24 Tage, 4 Maler also 24 : 4 = 6", ["Mehr Maler, weniger Tage. Wie lange braucht einer allein?"], 3 * 8 / 4],
            ["Mit 60 km/h dauert eine Fahrt 40 Minuten. Wie lange dauert sie mit 80 km/h?", "§30|min", "60 · 40 = 2400 und 2400 : 80 = 30", ["Schneller heißt kürzer. Das Produkt bleibt gleich."], 60 * 40 / 80],
            ["Für 200 m² Spielplatz braucht man 8 kg Rasensamen. Wie viel für 350 m²?", "§14|kg", "Für 50 m² sind es 2 kg, also 7 · 2 = 14", ["Rechne mit 50 m²."], 8 / 200 * 350],
        ]),
        A("Rabatt und Aufschlag", 7, "Überlege immer: Wie viel Prozent vom alten Preis sind das jetzt?", [
            [s1 + "Um wie viel Prozent ist der Kopfhörer billiger geworden?", "§25|%", "20 € weniger, {20/80} = {1/4} = 25 %", ["Vergleiche die 20 € mit dem alten Preis."], (80 - 60) / 80 * 100],
            ["Ein Pulli kostet 45 €. Du bekommst 20 % Rabatt. Was zahlst du?", "§36|€", "80 % von 45 €: 45 : 5 · 4 = 36", ["20 % sind ein Fünftel."], 45 * 0.8],
            ["Nach einer Erhöhung um 10 % kostet eine Fahrkarte 66 €. Was hat sie vorher gekostet?", "§60|€", "66 € sind 110 %. 10 % sind 6 €, also 100 % = 60 €", ["66 € sind nicht 100 %, sondern 110 %."], 66 / 1.1],
            ["Eine Packung enthält jetzt 25 % mehr, das sind 500 g. Wie viel war vorher drin?", "§400|g", "500 g sind 125 %. 25 % sind 100 g, also 100 % = 400 g", ["Teile durch 5. Wie viel Prozent hast du dann?"], 500 / 1.25],
            ["Ein Rucksack für 50 € wird um 20 % teurer und später um 20 % billiger. Was kostet er am Ende?", "§48|€", "50 · 1,2 = 60 und 60 · 0,8 = 48", ["Der zweite Schritt rechnet mit dem neuen Preis."], 50 * 1.2 * 0.8],
        ]),
        A("Tabellen prüfen", 7, "Direkt: Der Quotient bleibt gleich. Indirekt: Das Produkt bleibt gleich.", [
            [t1 + "Die Zuordnung ist indirekt proportional. Bei wie vielen Pumpen steht ein falscher Wert?", "§3", "3 · 6 = 18, sonst kommt immer 24 heraus.", ["Nimm in jeder Spalte die beiden Zahlen mal."], 3],
            [t1 + "Welche Zahl müsste dort stehen?", "§8", "24 : 3 = 8", ["3 mal welche Zahl ergibt 24?"], 24 / 3],
            ["Welche Wertepaare gehören zu einer direkten Proportionalität?", ["*(2 | 5), (4 | 10), (6 | 15)", "(2 | 5), (4 | 7), (6 | 9)", "(2 | 12), (4 | 6), (6 | 4)", "(2 | 4), (4 | 16), (6 | 36)"], "5 : 2 = 10 : 4 = 15 : 6 = 2,5", ["Teile immer die zweite Zahl durch die erste."], 5 / 2 == 10 / 4 == 15 / 6],
            ["Welche Wertepaare gehören zu einer indirekten Proportionalität?", ["(2 | 5), (4 | 10), (6 | 15)", "(2 | 9), (4 | 7), (6 | 5)", "*(2 | 12), (4 | 6), (6 | 4)", "(2 | 20), (4 | 10), (6 | 5)"], "2 · 12 = 4 · 6 = 6 · 4 = 24", ["Nimm die beiden Zahlen mal."], 2 * 12 == 4 * 6 == 6 * 4 and 6 * 5 != 40],
            ["Die Punkte (3 | 10) und (x | 6) gehören zu einer indirekten Proportionalität. Wie groß ist x?", "§5", "3 · 10 = 30 und 30 : 6 = 5", ["Das Produkt ist bei beiden gleich."], 3 * 10 / 6],
        ]),
        A("Maßstab", 7, "1 : 500 heißt: In Wirklichkeit ist alles 500-mal so lang.", [
            ["Maßstab 1 : 500: Ein Haus ist im Plan 4 cm lang. Wie lang ist es in Wirklichkeit?", "§20|m", "4 · 500 = 2000 cm = 20 m", ["Rechne zuerst in Zentimetern."], 4 * 500 / 100],
            ["Maßstab 1 : 25 000: Wie viele Kilometer sind 12 cm auf der Karte?", "§3|km", "12 · 25 000 = 300 000 cm = 3000 m = 3 km", ["4 cm sind 1 km."], 12 * 25000 / 100000],
            ["Ein Zimmer ist 6 m lang. Wie lang zeichnest du es im Maßstab 1 : 50?", "§12|cm", "600 cm : 50 = 12 cm", ["Verwandle 6 m in Zentimeter."], 600 / 50],
            ["Auf einer Karte ist ein 3 km langer See 6 cm lang. Welchen Maßstab hat die Karte?", ["*1 : 50 000", "1 : 5000", "1 : 2000", "1 : 500 000"], "3 km = 300 000 cm und 300 000 : 6 = 50 000", ["Verwandle 3 km in Zentimeter."], 300000 / 6 == 50000],
            ["Ein Modellauto im Maßstab 1 : 40 ist 11 cm lang. Wie lang ist das echte Auto?", "§4,4|m", "11 · 40 = 440 cm = 4,4 m", ["Rechne zuerst in Zentimetern."], 11 * 40 / 100],
        ]),
        A("Vergleichen und entscheiden", 8, "Rechne beides auf dieselbe Menge um.", [
            [s2 + "Was kosten 100 g in der kleinen Packung?", "§0,80|€", "2,80 : 3,5 = 0,80", ["Für 50 g sind es 2,80 : 7 = 0,40 €."], 2.8 / 3.5],
            [s2 + "Welche Packung ist günstiger?", ["die kleine", "*die große", "beide gleich"], "Groß: 3,50 : 5 = 0,70 € für 100 g. Klein: 0,80 €", ["Rechne auch bei der großen Packung den Preis für 100 g aus."], 3.5 / 5 < 2.8 / 3.5],
            ["Tim trifft 12 von 30 Würfen, Ali 14 von 35. Wer trifft besser?", ["Tim", "Ali", "*beide gleich gut"], "{12/30} = {2/5} und {14/35} = {2/5}, also beide 40 %", ["Kürze beide Brüche."], 12 / 30 == 14 / 35],
            ["In der 9a fahren 18 von 24 Kindern mit dem Bus, in der 9b 20 von 25. In welcher Klasse ist der Anteil größer?", ["9a", "*9b", "in beiden gleich"], "{18/24} = 75 % und {20/25} = 80 %", ["Kürze den ersten Bruch und erweitere den zweiten auf Hundertstel."], 20 / 25 > 18 / 24],
            ["Welches Angebot ist für ein Spiel zu 40 € das beste?", ["10 % Rabatt", "*6 € weniger", "zahl 4, nimm 5, wenn du nur eines brauchst"], "10 % von 40 € sind nur 4 €. Das dritte Angebot hilft dir bei einem Spiel nicht.", ["Wie viel Euro sind 10 % von 40 €?"], 6 > 40 * 0.1],
        ]),
        A("Prozent hintereinander", 9, "Nimm als Startwert 100 €, wenn keiner dasteht.", [
            ["Eine Aktie steigt zuerst um 10 % und fällt dann um 10 %. Wo steht sie im Vergleich zum Anfang?", ["*etwas niedriger", "genau gleich", "etwas höher"], "100 → 110 → 99. Die zweiten 10 % rechnest du vom größeren Wert.", ["Rechne mit 100 €."], round(100 * 1.1 * 0.9, 6) == 99],
            ["Ein Preis wird zweimal hintereinander halbiert. Um wie viel Prozent ist er insgesamt gesunken?", "§75|%", "100 → 50 → 25. Es bleiben 25 %, also sind es 75 % weniger.", ["Rechne mit 100 €."], 100 - 25],
            ["Ein Verein hatte 200 Mitglieder und hat jetzt 50 % mehr. Wie viele sind es?", "§300", "200 + 100 = 300", ["50 % von 200 kommen dazu."], 200 * 1.5],
            ["„Die Zahl der Besucher ist um 300 % gestiegen.“ Vorher waren es 200. Wie viele sind es jetzt?", "§800", "300 % von 200 sind 600. Dazu kommen die alten 200: 800", ["Um 300 % mehr heißt: 300 % kommen noch dazu."], 200 * 4],
            ["30 % der 120 Kinder im Zeltlager sind krank. Davon haben 50 % Fieber. Wie viele Kinder haben Fieber?", "§18", "30 % von 120 sind 36, die Hälfte davon ist 18", ["Die zweite Prozentangabe bezieht sich nur auf die kranken Kinder."], 120 * 0.3 * 0.5],
        ]),
        A("Dreisatz mit Haken", 9, "Lies genau: Was bleibt gleich, was ändert sich?", [
            ["6 Pumpen leeren ein Becken in 10 Stunden. Nach 5 Stunden fallen 3 Pumpen aus. Wie lange dauert es dann noch?", "§10|h", "Nach 5 Stunden ist die Hälfte weg. 6 Pumpen bräuchten noch 5 Stunden, 3 Pumpen doppelt so lange: 10", ["Wie lange hätten alle 6 Pumpen noch gebraucht?"], 5 * 6 / 3],
            ["Ein Flug dauert normalerweise 4 Stunden. Wegen Gegenwind dauert er 15 % länger. Wie viele Minuten sind das mehr?", "§36|min", "4 h = 240 min. 10 % sind 24 min, 5 % sind 12 min, zusammen 36", ["Verwandle 4 Stunden in Minuten."], 240 * 0.15],
            ["Ein Chor mit 20 Kindern singt ein Lied in 3 Minuten. Wie lange brauchen 40 Kinder?", "§3|min", "Das Lied wird nicht kürzer: 3 Minuten", ["Singen 40 Kinder schneller als 20?"], 3],
            ["8 Kinder reicht ein Sack Äpfel 6 Tage. Es kommen 4 Kinder dazu. Wie viele Tage reicht er jetzt?", "§4", "8 · 6 = 48 und 48 : 12 = 4", ["Wie viele Kinder sind es jetzt insgesamt?"], 8 * 6 / 12],
            ["Ein Schiff fährt 9 km in 45 Minuten. Wie schnell ist es in km/h?", "§12|km/h", "In 15 Minuten sind es 3 km, in 60 Minuten also 12 km", ["Rechne zuerst für 15 Minuten."], 9 / 0.75],
        ]),
        A("Fehler finden", 8, "Im Test sollst du Fehler nicht nur finden, sondern auch beschreiben.", [
            ["Eine Jacke für 200 € kostet nach 25 % Rabatt 175 €, sagt Lara. Was hat sie falsch gemacht?", ["*Sie hat 25 € statt 25 % abgezogen.", "Sie hat mit dem neuen Preis gerechnet.", "Sie hat falsch subtrahiert."], "25 % von 200 € sind 50 €. Die Jacke kostet 150 €.", ["Wie viel sind 25 % von 200 €?"], 200 * 0.75 == 150],
            ["2 Bagger brauchen 6 Stunden. Ole rechnet für 4 Bagger 12 Stunden aus. Was ist falsch?", ["*Mehr Bagger brauchen weniger Zeit, nicht mehr.", "Er hätte durch 6 teilen müssen.", "Er hat die Bagger addiert."], "Doppelt so viele Bagger, halbe Zeit: 3 Stunden", ["Direkt oder indirekt proportional?"], 2 * 6 / 4 == 3],
            ["Ein Preis steigt von 50 € auf 60 €. Jonas sagt: „Das sind 10 % mehr.“ Was stimmt?", ["*Es sind 20 % mehr.", "Es sind 10 % mehr.", "Es sind 60 % mehr."], "{10/50} = {1/5} = 20 %", ["10 € sind es. Wie viel Prozent von 50 € sind das?"], 10 / 50 * 100 == 20],
            ["Von 1000 Losen gewinnen 50. Emma sagt: „Jedes fünfte Los gewinnt.“ Was stimmt?", ["*Jedes zwanzigste Los gewinnt.", "Jedes fünfte Los gewinnt.", "Jedes fünfzigste Los gewinnt."], "{50/1000} = {1/20}, das sind 5 %", ["Kürze {50/1000}."], 1000 / 50 == 20],
        ]),
    ],
)

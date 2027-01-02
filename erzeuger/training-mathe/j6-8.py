# Jahrgangsstufentest Mathematik 6, Kachel 8: Größen und Maßstab
from grund import *

# ---------- Bilder ----------


def karte():
    "Kleine Wanderkarte mit Maßstabsleiste: 1 cm sind 2 km"
    u = 44
    X = lambda x: 20 + x * u  # noqa: E731
    Y = lambda y: 20 + (6 - y) * u  # noqa: E731
    o = P(f"M14 14H{X(9) + 6}V{Y(0) + 6}H14Z", "#eaf3dc", 3) + P(f"M{X(6.2)} {Y(6) - 6}Q{X(7.4)} {Y(4.2)} {X(6.6)} {Y(2.6)}T{X(8)} {Y(0) + 6}H{X(9) + 6}V{Y(6) - 6}Z", "#bfe3f5", 2.4)
    o += "".join(P(f"M{X(x)} {Y(y)}l-11 20h22z", "#7db36b", 2) for x, y in ((2.1, 5.5), (2.7, 5.2), (3.3, 5.55), (1.0, 2.8), (1.55, 2.45)))
    for (p, n), (q_, m) in ((((2.75, 3.6), "Hütte"), ((6.75, 3.6), "See")),):
        o += P(f"M{X(p[0])} {Y(p[1])}H{X(q_[0])}", "none", 4, ROT, STRICH)
        for (x, y), t in ((p, n), (q_, m)):
            o += kreis(X(x), Y(y), 7, ROT) + text(X(x), Y(y) - 14, t, 21)
    o += text(X(4.75), Y(3.6) + 27, "4 cm", 20, ROT)
    o += P(f"M{X(0.4)} {Y(0.55)}h{u}m{-u} -8v16m{u} -16v16", "none", 3.4) + text(X(0.4), Y(0.55) - 15, "0", 17) + text(X(1.4), Y(0.55) - 15, "2 km", 17)
    return speicher("j6-8a", X(9) + 20, Y(0) + 20, o, "Karte mit einer Hütte und einem See. Auf der Karte sind sie 4 cm voneinander entfernt. Die Maßstabsleiste zeigt: 1 cm auf der Karte sind 2 km.")


ka = karte()

kachel(
    "jst-6/8-groessen",
    titel="Größen und Maßstab",
    bild="bilder/mathe/groe.svg",
    info="Einheiten umwandeln, Karten",
    material="Papier, Lineal und Stift. Kein Taschenrechner!",
    start="Bei Größen zählt die Einheit. Bevor du rechnest, bringst du alles auf dieselbe.",
    videos=[
        ["Längen", "S6grrFYPJx0", "4:26"],
        ["Masse", "lqH4_RyB5eU", "4:06"],
        ["Zeit", "y1kr3J4cUcQ", "4:28"],
        ["Liter und Milliliter", "Rnuxisdl6R4", "2:57"],
        ["Maßstab", "YhWlm8_732M", "4:35"],
        ["Maßstab: Vergrößerung", "PwES67SiYdw", "3:30"],
    ],
    wissen=dict(
        text=[
            "<b>Längen:</b> 1 km = 1000 m, 1 m = 10 dm = 100 cm, 1 cm = 10 mm",
            "<b>Masse:</b> 1 t = 1000 kg, 1 kg = 1000 g, 1 g = 1000 mg",
            "<b>Zeit:</b> 1 Tag = 24 h, 1 h = 60 min, 1 min = 60 s. Hier ist es nie der Faktor 100!",
            "<b>Flüssigkeiten:</b> 1 Liter = 1000 ml",
            "<b>Maßstab 1 : 50 000:</b> 1 cm auf der Karte sind in Wirklichkeit 50 000 cm = 500 m.",
            "<b>Vergrößerung 10 : 1:</b> Auf dem Bild ist alles 10-mal so groß wie in Wirklichkeit.",
        ],
    ),
    reihen=[
        A("Längen", 6, "Große Einheit in kleine: malnehmen. Kleine in große: teilen.", [
            ["Wandle um: $4 m 5 cm = ☐ cm$", "§405", "4 m = 400 cm, dazu 5 cm: 405", ["1 m = 100 cm. Achte auf die 0 in der Mitte."], 4 * 100 + 5],
            ["Wandle um: $45 dm = ☐ mm$", "§4500", "1 dm = 100 mm, also 45 · 100 = 4500", ["Von dm zu cm mal 10, von cm zu mm noch einmal mal 10."], 45 * 100],
            ["Wandle um: $7 km 80 m = ☐ m$", "§7080", "7 km = 7000 m, dazu 80 m: 7080", ["1 km = 1000 m"], 7 * 1000 + 80],
            ["Wandle um: $3200 m = ☐ km$", "§3,2", "3200 : 1000 = 3,2", ["Das Komma wandert drei Stellen nach links."], 3200 / 1000],
            ["Welche Länge ist am größten?", ["*3,05 m", "29 dm", "300 cm", "3000 mm"], "3,05 m = 305 cm. 29 dm sind 290 cm, und 3000 mm sind 300 cm.", ["Wandle alles in cm um."], 305 == max(305, 290, 300, 300)],
        ]),
        A("Gewicht und Geld", 6, "Zwischen mg, g, kg und t ist es immer der Faktor 1000.", [
            ["Wandle um: $3 kg 50 g = ☐ g$", "§3050", "3 kg = 3000 g, dazu 50 g: 3050", ["1 kg = 1000 g"], 3 * 1000 + 50],
            ["Wandle um: $4,2 t = ☐ kg$", "§4200", "4,2 · 1000 = 4200", ["1 t = 1000 kg"], 4.2 * 1000],
            ["Wandle um: $2500 mg = ☐ g$", "§2,5", "2500 : 1000 = 2,5", ["1 g = 1000 mg"], 2500 / 1000],
            ["Wandle um: $12 € 5 ct = ☐ ct$", "§1205", "12 € = 1200 ct, dazu 5 ct: 1205", ["1 € = 100 ct"], 12 * 100 + 5],
            ["Welche Reihenfolge stimmt, vom Leichtesten zum Schwersten?", ["*900 g, 1 kg 50 g, 1,5 kg, 0,1 t", "1 kg 50 g, 900 g, 1,5 kg, 0,1 t", "0,1 t, 900 g, 1 kg 50 g, 1,5 kg"], "In Gramm: 900, 1050, 1500 und 100 000", ["Wandle alles in Gramm um. 0,1 t sind 100 kg."], 900 < 1050 < 1500 < 100_000],
        ]),
        A("Zeit", 7, "Eine Stunde hat 60 Minuten, nicht 100.", [
            ["Wandle um: $2 h 45 min = ☐ min$", "§165", "2 · 60 = 120, dazu 45: 165", ["1 h = 60 min"], 2 * 60 + 45],
            ["Wandle um: $320 s = 5 min ☐ s$", "§20", "5 · 60 = 300 und 320 − 300 = 20", ["Wie viele Sekunden sind 5 Minuten?"], 320 - 5 * 60],
            ["Die Pause beginnt um 9:30 Uhr und endet um 9:50 Uhr. Die Schule beginnt um 7:45 Uhr. Wie viele Minuten sind es vom Schulbeginn bis zur Pause?", "§105|min", "Von 7:45 bis 8:00 sind es 15 min, bis 9:30 noch 90 min: 105", ["Geh zuerst bis zur vollen Stunde.", "Die 9:50 Uhr brauchst du nicht."], 9 * 60 + 30 - (7 * 60 + 45)],
            ["Ein Zug fährt um 8:35 Uhr ab und kommt um 10:10 Uhr an. Wie viele Minuten dauert die Fahrt?", "§95|min", "Bis 9:00 sind es 25 min, bis 10:00 noch 60, dann 10: 95", ["Geh in Schritten: bis 9 Uhr, bis 10 Uhr, bis 10:10 Uhr."], 10 * 60 + 10 - (8 * 60 + 35)],
            ["Wie viele Stunden hat eine Woche?", "§168|h", "7 · 24 = 168", ["Ein Tag hat 24 Stunden."], 7 * 24],
        ]),
        A("Liter und Milliliter", 7, "Ein Liter hat 1000 Milliliter.", [
            ["Wandle um: $0,75 l = ☐ ml$", "§750", "0,75 · 1000 = 750", ["Ein halber Liter sind 500 ml, ein viertel Liter sind 250 ml."], 0.75 * 1000],
            ["Wie viele Gläser mit 250 ml kannst du aus einer Flasche mit 1,5 Litern füllen?", "§6", "1500 : 250 = 6", ["Wandle 1,5 Liter in ml um."], 1500 / 250],
            ["Aus 4 Litern Saft werden Gläser mit je 300 ml gefüllt. Wie viele werden ganz voll?", "§13", "4000 : 300 = 13 Rest 100, also 13", ["13 · 300 = 3900"], 4000 // 300],
            ["Ein Messbecher zeigt zwischen 0 und 1 Liter genau 5 gleiche Abschnitte. Der Saft steht am dritten Strich. Wie viele Milliliter sind es?", "§600|ml", "Ein Abschnitt ist 1000 : 5 = 200 ml. 3 · 200 = 600", ["Wie viel ist ein Abschnitt wert?"], 3 * 1000 / 5],
            ["Ein Wasserhahn tropft. In einer Stunde sind es 20 ml. Wie viele Liter sind das in 100 Stunden?", "§2|l", "100 · 20 ml = 2000 ml = 2 Liter", ["Rechne zuerst in Millilitern."], 100 * 20 / 1000],
        ]),
        A("Passt das?", 7, "", schritte=[
            S("paare", "Was ist ungefähr so groß?", "Wähle zu jedem Ding die passende Größe aus.", ["Eine Tür ist etwas höher als ein Erwachsener."], paare=[["Höhe einer Tür", "2 m"], ["Gewicht einer Katze", "4 kg"], ["Dicke eines Schulbuchs", "15 mm"], ["Dauer einer Schulstunde", "45 min"], ["Gewicht eines Autos", "1,5 t"]]),
            T("Schätze zuerst, dann rechnest du nach.", [
                ["Welche Angabe stimmt?", ["*Ein Tag hat 1440 Minuten.", "Ein Tag hat 2400 Minuten.", "Eine Stunde hat 360 Sekunden.", "Ein Jahr hat 1000 Tage."], "24 · 60 = 1440. Eine Stunde hat 60 · 60 = 3600 Sekunden.", ["Rechne 24 · 60."], 24 * 60 == 1440 and 60 * 60 == 3600],
                ["Was ist falsch? Tom sagt: „Meine Schwester ist 1 m 8 cm groß, also 18 dm.“", ["*1 m 8 cm sind 108 cm, also 10,8 dm.", "1 m 8 cm sind 180 cm, das stimmt also.", "1 m 8 cm sind 1,8 cm."], "1 m = 100 cm, dazu 8 cm: 108 cm", ["Wie viele Zentimeter sind 1 m 8 cm?"], 100 + 8 == 108],
                ["Ein Blatt Papier ist 0,1 mm dick. Wie hoch ist ein Stapel aus 500 Blättern?", ["*5 cm", "5 mm", "50 cm", "5 m"], "500 · 0,1 mm = 50 mm = 5 cm", ["10 Blätter sind 1 mm dick."], 500 * 0.1 / 10 == 5],
            ]),
        ]),
        A("Karte und Wirklichkeit", 8, "Maßstab 1 : 100 heißt: 1 cm auf dem Plan sind 100 cm in Wirklichkeit.", [
            ["Auf einem Plan im Maßstab 1 : 100 ist ein Zimmer 5 cm lang. Wie lang ist es in Wirklichkeit?", "§5|m", "5 · 100 cm = 500 cm = 5 m", ["Nimm mal 100 und wandle dann in m um."], 5 * 100 / 100],
            [ka + "1 cm auf der Karte sind 2 km. Wie weit ist es von der Hütte zum See?", "§8|km", "4 · 2 km = 8 km", ["Auf der Karte sind es 4 cm."], 4 * 2],
            ["Auf einer Wanderkarte im Maßstab 1 : 50 000 ist ein Weg 6 cm lang. Wie lang ist er in Wirklichkeit?", "§3|km", "6 · 50 000 cm = 300 000 cm = 3000 m = 3 km", ["1 cm sind 500 m."], 6 * 50_000 / 100_000],
            ["Ein Schrank ist 2 m hoch. Wie hoch zeichnest du ihn im Maßstab 1 : 20?", "§10|cm", "200 cm : 20 = 10 cm", ["Auf dem Plan ist alles 20-mal kleiner."], 200 / 20],
            ["Ein Modellauto im Maßstab 1 : 50 ist 9 cm lang. Wie lang ist das echte Auto?", "§4,5|m", "9 · 50 cm = 450 cm = 4,5 m", ["Das echte Auto ist 50-mal so lang."], 9 * 50 / 100],
        ]),
        A("Maßstab gesucht", 8, "Bring beide Längen auf dieselbe Einheit. Dann teilst du.", [
            ["Ein Haus ist 12 m hoch, auf dem Plan 6 cm. Welcher Maßstab ist das? $1 : ☐$", "§200", "1200 cm : 6 cm = 200", ["12 m = 1200 cm"], 1200 / 6],
            ["Ein Turm ist 60 m hoch, sein Modell 15 cm. Welcher Maßstab ist das? $1 : ☐$", "§400", "6000 cm : 15 cm = 400", ["60 m = 6000 cm"], 6000 / 15],
            ["Eine Ameise ist 5 mm lang, auf einem Bild im Buch 5 cm. Welcher Maßstab ist das?", ["*10 : 1", "1 : 10", "1 : 1", "100 : 1"], "5 cm = 50 mm, das ist 10-mal so viel. Das Bild ist eine Vergrößerung.", ["Ist das Bild größer oder kleiner als das Tier?"], 50 / 5 == 10],
            ["Auf welcher Karte ist ein Weg von 3 km am längsten?", ["*1 : 25 000", "1 : 50 000", "1 : 100 000"], "300 000 cm : 25 000 = 12 cm. Auf den anderen Karten sind es nur 6 cm und 3 cm.", ["Rechne für jede Karte aus, wie lang der Weg gezeichnet ist."], [300_000 / m for m in (25_000, 50_000, 100_000)] == [12, 6, 3]],
        ]),
        A("Rechnen mit Größen", 8, "Rechne in der kleineren Einheit. Am Schluss wandelst du zurück.", [
            ["Berechne: $5 · 2 m 30 cm = ☐ m$", "§11,5", "5 · 230 cm = 1150 cm = 11,5 m", ["2 m 30 cm = 230 cm"], 5 * 230 / 100],
            ["Berechne: $3 kg : 8 = ☐ g$", "§375", "3000 g : 8 = 375 g", ["3 kg = 3000 g"], 3000 / 8],
            ["Eine Blindschleiche ist 42 cm lang, eine Waldmaus 7 cm. Wie oft passt die Waldmaus neben die Blindschleiche?", "§6", "42 : 7 = 6", ["Beide Längen sind schon in cm."], 42 / 7],
            ["Ein Radweg ist 4,8 km lang. Alle 300 m steht eine Bank, die erste nach 300 m. Wie viele Bänke sind es?", "§16", "4800 m : 300 m = 16", ["4,8 km = 4800 m"], 4800 / 300],
            ["Die Hälfte von einer Strecke sind 1 km 450 m. Wie lang ist die ganze Strecke?", "§2900|m", "2 · 1450 m = 2900 m", ["1 km 450 m = 1450 m"], 2 * 1450],
        ]),
        A("Uhrzeiten und Fahrpläne", 9, "Zeichne dir einen Zeitstrahl und geh in Schritten.", [
            ["Ein Film beginnt um 19:45 Uhr und dauert 128 Minuten. Um 21 Uhr und wie vielen Minuten ist er zu Ende?", "§53|min", "128 min = 2 h 8 min. 19:45 + 2 h = 21:45, dann noch 8 min: 21:53 Uhr", ["128 Minuten sind 2 Stunden und wie viele Minuten?"], (19 * 60 + 45 + 128) % 60],
            ["Anna braucht für 1 km zu Fuß 12 Minuten. Die Schule ist 2,5 km entfernt. Wie lange ist sie unterwegs?", "§30|min", "2 · 12 = 24 und für den halben Kilometer 6: 30", ["Wie lange braucht sie für einen halben Kilometer?"], 12 * 2.5],
            ["Ein Läufer braucht für die erste Runde 2 min 50 s, für die zweite 3 min 15 s. Wie viele Sekunden ist er insgesamt gelaufen?", "§365|s", "170 s + 195 s = 365 s", ["2 min 50 s = 170 s"], 170 + 195],
            ["Eine Sanduhr läuft in 3 min 30 s durch. Du drehst sie viermal nacheinander um. Wie viele Minuten sind das zusammen?", "§14|min", "4 · 3 min 30 s = 12 min 120 s = 14 min", ["4 · 3 min und 4 · 30 s"], 4 * 3.5],
        ]),
        A("Knobeln mit Größen", 9, "Hier musst du genau lesen und mehrere Schritte rechnen.", [
            ["Ein Hamster läuft in seinem Rad 65 cm pro Umdrehung. Er schafft 200 Umdrehungen. Wie viele Meter sind das?", "§130|m", "200 · 65 cm = 13 000 cm = 130 m", ["Rechne zuerst in cm."], 200 * 65 / 100],
            ["Auf einer Waage liegen 3 gleiche Dosen und 200 g. Auf der anderen Seite liegt 1,7 kg. Die Waage ist im Gleichgewicht. Wie schwer ist eine Dose?", "§500|g", "1700 − 200 = 1500 und 1500 : 3 = 500", ["Nimm auf beiden Seiten 200 g weg."], (1700 - 200) / 3],
            ["Eine Uhr geht in jeder Stunde 5 Sekunden vor. Um wie viele Minuten geht sie nach einem Tag vor?", "§2|min", "24 · 5 s = 120 s = 2 min", ["Ein Tag hat 24 Stunden."], 24 * 5 / 60],
            ["Ein Rechteck ist auf einem Plan im Maßstab 1 : 100 genau 4 cm lang und 3 cm breit. Wie groß ist die Fläche in Wirklichkeit?", "§12|m²", "In Wirklichkeit ist es 4 m lang und 3 m breit: 4 · 3 = 12", ["Wie lang und wie breit ist es in Wirklichkeit?"], 4 * 3],
        ]),
    ],
)

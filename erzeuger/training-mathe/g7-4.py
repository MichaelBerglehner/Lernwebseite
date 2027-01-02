# Grundwissentest Mathematik 7, Kachel 4: Runden und Teiler
from decimal import Decimal as D
from itertools import permutations

from grund import *


def q(n):
    "Quersumme"
    return sum(int(z) for z in str(n) if z.isdigit())


def runde(x, stelle):
    "x: Text einer Zahl, stelle: 2 für Hunderter, −1 für Zehntel"
    e = D(1).scaleb(stelle)
    return float((D(x) / e).quantize(D(1), ROUND_HALF_UP) * e)


teiler = lambda n: [t for t in range(1, n + 1) if n % t == 0]  # noqa: E731


# ---------- Bilder ----------
def karten(name, ziffern, alt, farben=None, u=62):
    "Ziffernkarten nebeneinander, leere Karten mit ☐"
    o = ""
    for i, z in enumerate(ziffern):
        x = 14 + i * (u + 12)
        leer = z == " "
        o += f'<rect x="{x}" y="14" width="{u}" height="{u * 1.3:.0f}" rx="9" fill="{"#fff" if leer else (farben or {}).get(i, GELBL)}" stroke="{INK}" stroke-width="3.4"{" " + STRICH if leer else ""}/>'
        o += text(x + u / 2, 14 + u * 0.65 + 14, z, 40, halo="")
    return speicher(name, 28 + len(ziffern) * (u + 12) - 12, round(28 + u * 1.3), o, alt)


k4 = karten("g7-4a", "1468", "Vier Karten mit den Ziffern 1, 4, 6 und 8")
kl = karten("g7-4b", "7 4 ", "Vier Karten nebeneinander: 7, eine leere, 4, eine leere")
kr = karten("g7-4c", "35816", "Fünf Karten mit den Ziffern 3, 5, 8, 1 und 6")
rg = gerade("g7-4d", 3.6, 3.8, 0.01, "Zahlengerade von 3,6 bis 3,8 mit einem Strich für jedes Hundertstel. A zeigt auf den vierten Strich nach 3,6, B auf den sechsten nach 3,7.", zahlen=((3.6, "3,6"), (3.7, "3,7"), (3.8, "3,8")), pfeile=((3.64, "A"), (3.76, "B")))

kachel(
    "gwt-7/4-runden",
    titel="Runden und Teiler",
    bild="bilder/mathe/nat.svg",
    info="Stellen, Teilbarkeit, Ziffernkarten",
    material=OHNE,
    start="Beim Runden entscheidet immer nur eine einzige Ziffer. Bei den Teilern helfen dir die letzte Ziffer und die Quersumme.",
    videos=[
        ["Dezimalzahlen runden", "kh6pughqUxs", "2:01"],
        ["Runden", "VcIl43Z6ByE", "2:52"],
        ["Teilbar durch 2, 5, 10, 4 und 25", "G3QC0J_EDB4", "5:13"],
        ["Teilbar durch 3, 6 und 9", "SYXQCUZH97s", "3:57"],
        ["ggT und kgV", "XoeYU_wdyCQ", "5:09"],
    ],
    wissen=dict(
        text=[
            "<b>Runden:</b> Such die Stelle, auf die du runden sollst. Entscheidend ist die Ziffer rechts daneben. Bei 0 bis 4 abrunden, bei 5 bis 9 aufrunden.",
            "<b>Stellen nach dem Komma:</b> Zehntel, Hundertstel, Tausendstel",
            "<b>Durch 2:</b> letzte Ziffer gerade. <b>Durch 5:</b> letzte Ziffer 0 oder 5. <b>Durch 10:</b> letzte Ziffer 0.",
            "<b>Durch 3 und durch 9:</b> Die Quersumme muss durch 3 oder durch 9 teilbar sein.",
            "<b>Durch zwei Zahlen zugleich:</b> Prüfe beide Regeln, zum Beispiel durch 2 und durch 3.",
            "<b>Rückwärts:</b> Auf 0,4 gerundet wird alles von 0,35 bis kurz vor 0,45.",
        ],
    ),
    reihen=[
        A("Kommazahlen runden", 6, "Schau nur auf die Ziffer rechts neben der gesuchten Stelle.", [
            ["Runde auf Zehntel: $4,37$", "§4,4", "Rechts neben der 3 steht eine 7, also aufrunden: 4,4", ["Die Zehntel sind die erste Stelle nach dem Komma."], runde("4.37", -1)],
            ["Runde auf Hundertstel: $0,6142$", "§0,61", "Rechts neben der 1 steht eine 4, also abrunden: 0,61", ["Die Hundertstel sind die zweite Stelle nach dem Komma."], runde("0.6142", -2)],
            ["Runde auf Ganze: $18,5$", "§19", "Bei 5 wird aufgerundet: 19", ["Welche Ziffer steht rechts neben dem Komma?"], runde("18.5", 0)],
            ["Runde auf zwei Stellen nach dem Komma: $7,095$", "§7,1", "Die dritte Stelle ist eine 5, also aufrunden: aus 9 wird 10, das ergibt 7,10 = 7,1", ["Aus 7,09 wird beim Aufrunden die nächste Zahl mit zwei Stellen."], runde("7.095", -2)],
            ["Runde auf Zehner: $36,82$", "§40", "An der Einerstelle steht eine 6, also aufrunden: 40", ["Die Zehner stehen vor den Einern. Das Komma ist hier unwichtig."], runde("36.82", 1)],
        ]),
        A("Große Zahlen runden", 6, "Ab der Stelle rechts daneben werden alle Ziffern zu Nullen.", [
            ["Runde auf Hunderter: $7348$", "§7300", "Rechts neben der 3 steht eine 4: abrunden auf 7300", ["Die Hunderter sind die dritte Stelle von hinten."], runde("7348", 2)],
            ["Runde auf Tausender: $59 712$", "§60000", "Rechts neben der 9 steht eine 7: Aus 59 Tausendern werden 60, also 60 000", ["Es sind 59 Tausender. Wird auf- oder abgerundet?"], runde("59712", 3)],
            ["Runde auf Millionen: $2 480 000$", "§2000000", "Rechts neben der 2 steht eine 4: abrunden auf 2 000 000", ["Welche Ziffer steht bei den Hunderttausendern?"], runde("2480000", 6)],
            ["Eine Zeitung schreibt: „Rund 13 000 Menschen waren im Stadion.“ Welche Zahl kann es genau gewesen sein?", ["*12 614", "12 489", "13 508", "12 099"], "12 614 wird auf 13 000 aufgerundet. Die anderen ergeben 12 000, 14 000 und 12 000.", ["Runde alle vier Zahlen auf Tausender."], [runde(x, 3) for x in ("12614", "12489", "13508", "12099")] == [13000, 12000, 14000, 12000]],
            ["Mia rundet 3449 auf Hunderter und bekommt 3500. Was hat sie falsch gemacht?", ["*Sie hat zuerst auf 3450 gerundet und dann noch einmal.", "Sie hat auf Tausender gerundet.", "Sie hat die Quersumme verwendet."], "Man rundet nur einmal. Rechts neben den Hundertern steht eine 4: 3400", ["Welche Ziffer entscheidet beim Runden auf Hunderter?"], runde("3449", 2) == 3400],
        ]),
        A("Teilbar oder nicht?", 7, "", schritte=[
            S("ordnen", "Durch 3, durch 5 oder durch beides?", "Für die 5 zählt die letzte Ziffer, für die 3 die Quersumme.", ["Rechne zu jeder Zahl die Quersumme aus."], gruppen=["nur durch 3", "nur durch 5", "durch 3 und 5"], dinge=[["471", 0], ["620", 1], ["735", 2], ["1 002", 0], ["2 350", 1], ["4 110", 2]]),
            T("Schreib die Quersumme auf, bevor du antwortest.", [
                ["Wie groß ist die Quersumme von 80 715?", "§21", "8 + 0 + 7 + 1 + 5 = 21", ["Zähle alle fünf Ziffern zusammen."], q(80715)],
                ["Ist 80 715 durch 9 teilbar?", ["ja", "*nein"], "Die Quersumme 21 ist nicht durch 9 teilbar.", ["Ist 21 durch 9 teilbar?"], 80715 % 9 != 0],
                ["Wodurch ist 80 715 teilbar?", ["*durch 15", "durch 10", "durch 6", "durch 2"], "Die Quersumme 21 ist durch 3 teilbar, und die letzte Ziffer ist eine 5. 3 · 5 = 15", ["Durch 3? Durch 5? Und durch beides zugleich?"], 80715 % 15 == 0],
            ]),
        ]),
        A("Teiler in Paaren", 7, "Schreib die Teiler immer in Paaren auf. Dann vergisst du keinen.", [
            ["Zwei natürliche Zahlen haben das Produkt 30. Eine davon ist 6. Wie heißt die andere?", "§5", "30 : 6 = 5", ["6 mal wie viel ist 30?"], 30 / 6],
            ["Zwei natürliche Zahlen haben das Produkt 30 und die Summe 13. Wie heißen sie?", "§3;10", "3 · 10 = 30 und 3 + 10 = 13", ["Die Paare sind 1 · 30, 2 · 15, 3 · 10 und 5 · 6."], (3, 10)],
            ["Zwei natürliche Zahlen haben das Produkt 40. Wie groß ist ihre Summe höchstens?", "§41", "1 · 40 hat die größte Summe: 1 + 40 = 41", ["Die Paare sind 1 · 40, 2 · 20, 4 · 10 und 5 · 8."], max(t + 40 // t for t in teiler(40))],
            ["Wie viele Teiler hat die 36?", "§9", "1, 2, 3, 4, 6, 9, 12, 18 und 36, das sind 9", ["6 · 6 = 36. Die 6 zählst du nur einmal."], len(teiler(36))],
            ["Welche Zahl zwischen 50 und 60 hat nur zwei Teiler und endet mit 3?", "§53", "53 ist eine Primzahl. Ihre Teiler sind 1 und 53", ["Zahlen mit genau zwei Teilern heißen Primzahlen."], next(n for n in range(51, 60) if len(teiler(n)) == 2 and n % 10 == 3)],
        ]),
        A("Zahlen mit Bedingungen", 8, "Schreib zuerst alle Zahlen auf, die zur ersten Bedingung passen.", [
            ["Welche Zahl zwischen 40 und 50 ist durch 3 und durch 5 teilbar?", "§45", "Durch 5 teilbar ist nur 45. Die Quersumme 9 passt auch.", ["Welche Zahlen dazwischen enden mit 0 oder 5?"], next(n for n in range(41, 50) if n % 15 == 0)],
            ["Welche Zahlen zwischen 100 und 130 sind durch 4 und durch 3 teilbar? Es sind zwei.", "§108;120", "Durch 12 teilbar sind 108 und 120.", ["Durch 4 und durch 3 teilbar heißt: durch 12 teilbar. 9 · 12 = 108"], [n for n in range(101, 130) if n % 12 == 0]],
            ["Wie heißt die kleinste dreistellige Zahl, die durch 9 teilbar ist?", "§108", "Die Quersumme muss 9 sein. 100 bis 107 haben kleinere, 108 passt", ["Die Zahl beginnt mit 10. Welche Ziffer macht die Quersumme 9?"], next(n for n in range(100, 1000) if n % 9 == 0)],
            ["Wie heißt die größte zweistellige ungerade Zahl, die durch 3 teilbar ist?", "§99", "99 ist ungerade, und die Quersumme 18 ist durch 3 teilbar.", ["Beginne ganz oben bei 99."], max(n for n in range(10, 100) if n % 3 == 0 and n % 2)],
            ["Ich bin die kleinste dreistellige Zahl mit der Quersumme 12. Wie heiße ich?", "§129", "Vorne steht die 1. Es fehlen 11, und hinten passt höchstens die 9. In der Mitte bleibt die 2, also 129", ["Die erste Ziffer soll möglichst klein sein, also 1.", "Mach die letzte Ziffer möglichst groß."], next(n for n in range(100, 1000) if q(n) == 12)],
        ]),
        A("Runden rückwärts", 8, "Frag dich: Ab wann wird auf diese Zahl aufgerundet? Und bis wann noch abgerundet?", [
            ["Welche ist die kleinste natürliche Zahl, die auf Hunderter gerundet 5300 ergibt?", "§5250", "Ab 5250 wird aufgerundet.", ["Die Mitte zwischen 5200 und 5300 ist 5250."], min(n for n in range(5000, 5600) if runde(str(n), 2) == 5300)],
            ["Welche ist die größte natürliche Zahl, die auf Hunderter gerundet 5300 ergibt?", "§5349", "Bei 5350 würde schon aufgerundet, also 5349.", ["Die Mitte zwischen 5300 und 5400 ist 5350. Zählt die noch dazu?"], max(n for n in range(5000, 5600) if runde(str(n), 2) == 5300)],
            ["Welche ist die kleinste Zahl mit zwei Stellen nach dem Komma, die auf Zehntel gerundet 2,8 ergibt?", "§2,75", "Ab 2,75 wird auf 2,8 aufgerundet.", ["Die Mitte zwischen 2,7 und 2,8"], min(n / 100 for n in range(200, 300) if runde(f"{n / 100:.2f}", -1) == 2.8)],
            ["Welche ist die größte Zahl mit drei Stellen nach dem Komma, die auf Hundertstel gerundet 6,54 ergibt?", "§6,544", "Bei 6,545 würde schon aufgerundet, also 6,544.", ["Hinter 6,54 kommt noch eine Ziffer. Welche ist die größte, bei der du abrundest?"], max(n / 1000 for n in range(6500, 6600) if runde(f"{n / 1000:.3f}", -2) == 6.54)],
            [rg + "Welche Zahl gehört zu A? Runde sie auf Zehntel.", "§3,6", "A gehört zu 3,64. Die 4 wird abgerundet: 3,6", ["A liegt 4 Hundertstel hinter 3,6.", "Liegt A näher bei 3,6 oder bei 3,7?"], runde("3.64", -1)],
            [rg + "Welche Zahl gehört zu B? Runde sie auf Zehntel.", "§3,8", "B gehört zu 3,76. Die 6 wird aufgerundet: 3,8", ["B liegt 6 Hundertstel hinter 3,7."], runde("3.76", -1)],
        ]),
        A("Ziffernkarten", 8, "Probiere immer zuerst die letzte Stelle aus.", [
            [k4 + "Lege mit allen vier Karten die größte Zahl, die ungerade ist.", "§8641", "Hinten muss die 1 stehen. Davor der Größe nach: 8641", ["Welche Karte muss hinten stehen?"], 8641],
            [k4 + "Lege mit drei von den Karten die größte Zahl, die durch 4 teilbar ist. Die letzten beiden Ziffern entscheiden.", "§864", "Vorne 8. Hinten sind 64 oder 16 durch 4 teilbar, 864 ist am größten.", ["Beginne mit der 8.", "Welche der Zahlen 14, 16, 41, 46, 61 und 64 sind durch 4 teilbar?"], max(int(a + b + c) for a in "1468" for b in "1468" for c in "1468" if len({a, b, c}) == 3 and int(a + b + c) % 4 == 0)],
            [kl + "Lege zwei der Karten 2, 3, 5 und 8 auf die leeren Plätze, sodass die Zahl durch 5 und durch 3 teilbar ist. Wie heißt die Zahl?", "§7245", "Hinten die 5. 7 + 4 + 5 = 16, mit der 2 sind es 18: 7245", ["Welche Karte muss hinten liegen?", "7 + 4 + 5 = 16. Welche Karte macht daraus eine Zahl, die durch 3 teilbar ist?"], next(int(f"7{a}4{b}") for a in "2358" for b in "2358" if a != b and int(f"7{a}4{b}") % 15 == 0)],
            [kl + "Jetzt soll die Zahl gerade und durch 9 teilbar sein. Du hast wieder die Karten 2, 3, 5 und 8. Wie heißt sie?", "§7542", "Hinten 2 oder 8. 7 + 4 + 2 = 13, mit der 5 sind es 18: 7542. Mit der 8 hinten fehlt die passende Karte.", ["Hinten passen nur 2 oder 8.", "Die Quersumme soll 18 sein."], next(int(f"7{a}4{b}") for a in "2358" for b in "28" if a != b and int(f"7{a}4{b}") % 9 == 0)],
            ["Du hast die Karten 0, 1, 2, 7, 8 und 9. Welche vierstellige Zahl kannst du damit legen, die möglichst nah an 2000 liegt?", "§1987", "Mit der 1 vorne kommst du bis 1987, das ist 13 weg. Mit der 2 vorne geht es erst bei 2017 los, das ist 17 weg.", ["Lege eine Zahl knapp unter 2000 und eine knapp darüber.", "Welche der beiden ist näher dran?"], min((int("".join(z)) for z in permutations("012789", 4)), key=lambda n: abs(n - 2000))],
        ]),
        A("Ziffern wegnehmen", 9, "Hier kommt es auf die Quersumme und auf die letzte Ziffer an.", [
            [kr + "Nimm eine Karte weg. Dann soll eine gerade Zahl übrig bleiben, die durch 3 teilbar ist. Welche Ziffer nimmst du weg?", "§5", "Die Quersumme ist 23. Ohne die 5 sind es 18, und 3816 ist gerade.", ["Rechne die Quersumme aller fünf Karten aus.", "Welche Ziffer musst du von 23 abziehen, damit es durch 3 teilbar ist? Die 6 muss hinten stehen bleiben."], next(int(z) for i, z in enumerate("35816") if int("35816"[:i] + "35816"[i + 1:]) % 6 == 0)],
            ["Streiche bei 74 295 eine Ziffer, sodass die neue Zahl durch 5 und durch 9 teilbar ist. Wie heißt die neue Zahl?", "§7425", "Die Quersumme ist 27. Ohne die 9 sind es 18: 7425", ["Die 5 am Ende muss stehen bleiben.", "Die Quersumme ist 27. Was darfst du wegnehmen?"], next(int("74295"[:i] + "74295"[i + 1:]) for i in range(5) if int("74295"[:i] + "74295"[i + 1:]) % 45 == 0)],
            ["Streiche bei 9 182 733 zwei Ziffern, sodass die größte Zahl übrig bleibt. Wie heißt sie?", "§98733", "Die 9 bleibt vorne. Streichst du 1 und 2, steht dahinter gleich die 8: 98 733", ["Vorne bleibt die 9. Welche Ziffer soll als Nächstes kommen?"], max(int("".join(z for k, z in enumerate("9182733") if k not in (a, b))) for a in range(7) for b in range(a))],
            ["Häng an 358 hinten eine Ziffer an, sodass eine Zahl entsteht, die durch 6 teilbar ist. Welche Ziffer passt?", "§2", "Die Ziffer muss gerade sein. 3 + 5 + 8 = 16, mit der 2 sind es 18.", ["Durch 6 teilbar heißt: durch 2 und durch 3 teilbar."], next(z for z in range(10) if (3580 + z) % 6 == 0)],
        ]),
        A("Gerundet im Alltag", 8, "Gerundete Zahlen können in Wirklichkeit etwas größer oder kleiner sein.", [
            ["Ein Ort hat auf Tausender gerundet 24 000 Einwohner. Wie viele sind es mindestens?", "§23500", "Ab 23 500 wird auf 24 000 aufgerundet.", ["Die Mitte zwischen 23 000 und 24 000"], min(n for n in range(23000, 25000) if runde(str(n), 3) == 24000)],
            ["Ein Ort hat auf Tausender gerundet 24 000 Einwohner. Wie viele sind es höchstens?", "§24499", "Bei 24 500 würde schon auf 25 000 aufgerundet, also 24 499.", ["Ab 24 500 rundet man auf."], max(n for n in range(23000, 25000) if runde(str(n), 3) == 24000)],
            ["An der Kasse im Supermarkt in Finnland wird der Betrag auf 5 Cent gerundet, wenn man bar bezahlt. Was zahlst du für 7,98 €?", "§8|€", "7,98 liegt zwischen 7,95 und 8,00. Näher dran ist 8,00.", ["Zwischen welchen Beträgen mit 5 oder 0 am Ende liegt 7,98?"], round(798 / 5) * 5 / 100],
            ["Der Taschenrechner zeigt für 2 : 7 die Zahl 0,285714… Runde auf Tausendstel.", "§0,286", "An der vierten Stelle steht eine 7, also aufrunden: 0,286", ["Tausendstel sind drei Stellen nach dem Komma."], runde(repr(2 / 7), -3)],
            ["31 Kinder fahren mit Taxis. In jedes passen 4 Kinder. 31 : 4 = 7,75. Wie viele Taxis braucht ihr?", "§8", "Mit 7 Taxis kommen nur 28 Kinder mit, also braucht ihr 8.", ["Was passiert mit den Kindern, die übrig bleiben?"], -(-31 // 4)],
            ["Aus 50 cm Draht werden Stücke mit 8 cm Länge geschnitten. 50 : 8 = 6,25. Wie viele ganze Stücke gibt es?", "§6", "6 · 8 = 48. Für ein siebtes Stück reicht der Draht nicht, also 6.", ["Reicht der Rest noch für ein ganzes Stück?"], 50 // 8],
        ]),
        A("Gleich große Stücke", 9, "Gleiche Stücke ohne Rest: Dafür brauchst du einen Teiler. Wann trifft es sich wieder? Dafür brauchst du ein Vielfaches.", [
            ["Eine Platte ist 60 cm lang und 48 cm breit. Sie soll ohne Rest in möglichst große Quadrate zersägt werden. Wie lang ist eine Seite?", "§12|cm", "60 = 5 · 12 und 48 = 4 · 12. Größer geht es nicht.", ["Welche Zahl teilt 60 und 48?", "Probiere 6 und 12."], math.gcd(60, 48)],
            ["Wie viele solche Quadrate bekommst du aus der Platte mit 60 cm und 48 cm?", "§20", "5 nebeneinander und 4 übereinander: 5 · 4 = 20", ["Wie viele passen in die Länge, wie viele in die Breite?"], (60 // 12) * (48 // 12)],
            ["Ein Quader ist 24 cm lang, 16 cm breit und 8 cm hoch. Er soll ohne Rest in möglichst große Würfel zerlegt werden. Wie lang ist eine Kante?", "§8|cm", "24, 16 und 8 sind alle durch 8 teilbar.", ["Die Kante muss Länge, Breite und Höhe teilen."], math.gcd(math.gcd(24, 16), 8)],
            ["Ein Signal blinkt alle 8 Sekunden, ein anderes alle 12 Sekunden. Gerade haben beide gleichzeitig geblinkt. Nach wie vielen Sekunden passiert das wieder?", "§24|s", "8, 16, 24 und 12, 24: nach 24 Sekunden", ["Welche Zahl steht in der Achterreihe und in der Zwölferreihe?"], math.lcm(8, 12)],
            ["Die 7a hat mehr als 20 und weniger als 30 Kinder. Bei Vierergruppen und bei Sechsergruppen bleibt niemand übrig. Wie viele Kinder sind es?", "§24", "Durch 4 und durch 6 teilbar sind 12, 24, 36. Dazwischen liegt nur die 24.", ["Die Zahl muss durch 4 und durch 6 teilbar sein."], next(n for n in range(21, 30) if n % 12 == 0)],
        ]),
    ],
)

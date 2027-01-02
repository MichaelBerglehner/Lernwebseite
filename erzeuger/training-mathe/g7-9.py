# Grundwissentest Mathematik 7, Kachel 9: Sachaufgaben und Diagramme
from grund import *

# ---------- Bilder ----------
LIED = [3, 5, 2, 0]
li = saeulen("g7-9a", LIED, ["Lied 1", "Lied 2", "Lied 3", "Lied 4"], 1, "Säulendiagramm. An der Achse steht: gehört in 10 000. Lied 1: 3, Lied 2: 5, Lied 3: 2. Die Säule für Lied 4 fehlt.", bis=6, einheit="gehört, in 10 000")
preis = diagramm("g7-9b", "Diagramm zum Preis von Kirschen. Waagrecht die Menge in kg bis 5, senkrecht der Preis in Euro bis 24. Die Linie beginnt bei 0 und geht gerade durch (1 | 4) und (5 | 20).", 5, 24, 1, 4, "Menge in kg", "Preis in €", kurven=((lambda x: 4 * x, BLAU, 0, 5, "", 1, 0, 0),), b=340, h=300, links=46)


def achsen(kurve, punkt0=False):
    "Kleines Diagramm für eine Tafel, kurve: Pfad in einem Feld von 0 bis 170 und 0 bis 110"
    o = P("M58 164H224M216 158L226 164 216 170M58 170V44M52 52L58 42 64 52", "none", 3)
    return o + f'<g transform="translate(58 164) scale(1 -1)">{P(kurve, "none", 4.4, BLAU)}</g>'


gr = tafeln("g7-9c", [achsen("M0 0L150 100"), achsen("M0 60H150"), achsen("M0 34L150 100"), achsen("M14 108C26 40 70 22 150 14")],
    "Vier Diagramme. A: gerade Linie, die im Ursprung beginnt und steigt. B: waagrechte Linie. C: steigende gerade Linie, die oberhalb vom Ursprung beginnt. D: gebogene Linie, die fällt.")
AG = [50, 25, 15, 10]
kd = kreisteile("g7-9d", AG, ["Fußball", "Tanzen", "Turnen", "Judo"], ["#8ec9ea", "#ffe38a", "#f6b5ae", "#dff0d0"], "Kreisdiagramm zu einem Sportverein: Fußball ein halber Kreis, Tanzen ein Viertel. Turnen und Judo teilen sich das letzte Viertel, Turnen hat etwas mehr.")
HANDY = {"A": (150, 20), "B": (250, 30), "C": (250, 15), "D": (400, 25), "E": (450, 35)}
pd = diagramm("g7-9e", "Punktdiagramm zu fünf Handys. Waagrecht der Preis in Euro, senkrecht wie viele Stunden der Akku hält. A: 150 Euro, 20 Stunden. B: 250 Euro, 30 Stunden. C: 250 Euro, 15 Stunden. D: 400 Euro, 25 Stunden. E: 450 Euro, 35 Stunden.", 500, 40, 100, 5, "Preis in €", "Akku in h", punkte=[(x, y, n, 15, 6) for n, (x, y) in HANDY.items()], xfein=50, b=340, h=300, links=46)


def bruecke():
    "Bus auf einer Brücke, die Brücke ist siebenmal so lang wie der Bus"
    b = 58
    l = 7 * b
    o = P(f"M0 196H{l + 60}V228H0Z", "#bfe3f5", 0) + P(f"M0 92H30V228H0ZM{l + 30} 92H{l + 60}V228H{l + 30}Z", "#cdb58c", 0)
    o += P(f"M30 92H{l + 30}V106H30Z", "#9aa4a8", 3)
    for i in range(1, 4):
        o += P(f"M{30 + i * l / 4 - 8:.0f} 106h16V212h-16z", "#b9c1c4", 3)
    x = 30 + 2.2 * b
    o += f'<rect x="{x:.0f}" y="62" width="{b}" height="24" rx="5" fill="#ffd21f" stroke="{INK}" stroke-width="2.8"/>' + "".join(P(f"M{x + 6 + i * 12.5:.1f} 67h8.5v8h-8.5z", "#8ec9ea", 1.6) for i in range(4))
    o += kreis(x + 13, 87, 5.5) + kreis(x + b - 13, 87, 5.5)
    o += P("M30 46V84M" + f"{l + 30} 46V84M30 46H{l + 30}", "none", 0)
    return speicher("g7-9f", l + 60, 228, o, "Ein gelber Bus fährt über eine lange Brücke mit drei Pfeilern. Die Brücke ist ungefähr siebenmal so lang wie der Bus.")


br = bruecke()


def treppen():
    "Drei Figuren aus Quadraten: 1, 3 und 6 Quadrate als Treppe"
    u, o, x0 = 34, "", 36
    for n in (1, 2, 3):
        for s in range(n):
            for y in range(n - s):
                o += P(f"M{x0 + s * u} {126 - (y + 1) * u}h{u}v{u}h-{u}z", GELBL, 3)
        o += text(x0 + n * u / 2, 156, f"{n}. Figur", 19)
        x0 += max(n * u, 78) + 46
    return speicher("g7-9g", x0 - 26, 168, o, "Drei Treppen aus Quadraten. Die 1. Figur hat ein Quadrat, die 2. Figur drei, die 3. Figur sechs.")


tp = treppen()

kachel(
    "gwt-7/9-sachaufgaben",
    titel="Sachaufgaben und Diagramme",
    bild="bilder/mathe/pro6.svg",
    info="Dreisatz, Ablesen, Schätzen",
    material=OHNE,
    start="Bei diesen Aufgaben steht die Rechnung nicht da. Schreib auf, was du weißt und was gesucht ist. Dann fängst du an.",
    videos=[
        ["Zuordnungen", "a022Qzt7riU", "3:13"],
        ["Direkt proportional", "gh0ZyykppCg", "4:08"],
        ["Dreisatz", "DmrS4rhyAD4", "5:05"],
        ["Diagramme lesen", "plbNH1wWweA", "3:38"],
        ["Diagramme, die täuschen", "E5ObjfLN4R4", "3:17"],
        ["Maßstab", "YhWlm8_732M", "4:35"],
    ],
    wissen=dict(
        text=[
            "<b>Direkt proportional:</b> Doppelt so viel Menge kostet doppelt so viel Geld, halb so viel Menge die Hälfte.",
            "<b>Graph dazu:</b> eine gerade Linie, die im Ursprung (0 | 0) beginnt",
            "<b>Dreisatz:</b> Rechne zuerst aus, wie viel es für eines ist. Oder nimm eine Zahl, die in beide passt.",
            "<b>Achsen:</b> Lies zuerst, was dort steht. Bei „in 10 000“ bedeutet eine 3 in Wirklichkeit 30 000.",
            "<b>Kreisdiagramm:</b> Der ganze Kreis sind 100 %, ein Viertel sind 25 %.",
            "<b>Schätzen:</b> Nimm etwas im Bild, dessen Größe du kennst. Wie oft passt es hinein?",
        ],
    ),
    reihen=[
        A("Direkt proportional", 7, "", schritte=[
            S("tabelle", "Beim Bäcker", "4 Brezen kosten 3 €. Wie viel kosten 10 Brezen?", ["Teile beide Seiten durch 4.", "Dann beide Seiten mal 10."], kopf=["Brezen", "Preis in €"], zeilen=[["4", "3"], ["1", "[[0,75]]"], ["10", "[[7,5]]"]]),
            T("Rechne zuerst aus, wie viel es für eines ist.", [
                ["3 kg Äpfel kosten 7,50 €. Wie viel kosten 5 kg?", "§12,5|€", "1 kg kostet 2,50 €. 5 · 2,5 = 12,5", ["Wie viel kostet 1 kg?"], 7.5 / 3 * 5],
                ["Ein Auto braucht auf 100 km 6 Liter Benzin. Wie viel braucht es auf 350 km?", "§21|l", "350 km sind 3,5-mal 100 km. 3,5 · 6 = 21", ["Wie viel sind es auf 50 km?"], 6 * 3.5],
                ["Ein Drucker schafft in 2 Minuten 30 Seiten. Wie viele Minuten braucht er für 75 Seiten?", "§5|min", "In 1 Minute sind es 15 Seiten. 75 : 15 = 5", ["Wie viele Seiten sind es in einer Minute?"], 75 / 15],
            ]),
        ]),
        A("Säulen lesen", 7, "Schau genau auf die Achse: Was steht dort oben?", [
            [li + "Wie oft wurde Lied 1 gehört?", ["*30 000-mal", "3-mal", "3000-mal", "300 000-mal"], "Die Säule endet bei 3, und gezählt wird in 10 000: 3 · 10 000 = 30 000", ["An der Achse steht „in 10 000“."], LIED[0] * 10_000 == 30_000],
            [li + "Wie viel öfter wurde Lied 2 gehört als Lied 3?", "§30000", "50 000 − 20 000 = 30 000", ["Der Unterschied sind 3 Striche an der Achse."], (LIED[1] - LIED[2]) * 10_000],
            [li + "Lied 4 wurde 45 000-mal gehört. Wie hoch muss die Säule werden?", "§4,5", "45 000 : 10 000 = 4,5", ["Wie oft passen 10 000 in 45 000?"], 45_000 / 10_000],
            [li + "Mia sagt: „Lied 2 wurde so oft gehört wie Lied 1 und Lied 3 zusammen.“ Stimmt das?", ["*ja", "nein"], "3 + 2 = 5, also 30 000 + 20 000 = 50 000", ["Zähle die Höhen von Lied 1 und Lied 3 zusammen."], LIED[1] == LIED[0] + LIED[2]],
        ]),
        A("Proportional oder nicht?", 7, "", schritte=[
            S("ordnen", "Was wird immer doppelt so viel?", "Frag dich: Wenn ich die erste Größe verdopple, verdoppelt sich dann auch die zweite?", ["Zwei Liter Milch kosten doppelt so viel wie einer.", "Mit 20 Jahren bist du nicht doppelt so groß wie mit 10."], gruppen=["direkt proportional", "nicht direkt proportional"], dinge=[["Liter Benzin und Preis", 0], ["Alter und Körpergröße", 1], ["Anzahl der Stufen und Höhe", 0], ["Seitenzahl und Lesespaß", 1], ["Länge vom Stoff und Preis", 0], ["Größe der Schuhe und Preis", 1]]),
            T("So sehen die Graphen dazu aus.", [
                [gr + "Welcher Graph gehört zu einer direkten Proportionalität?", ["*A", "B", "C", "D"], "Nur A ist eine gerade Linie, die im Ursprung beginnt.", ["Für 0 kg zahlt man 0 €. Wo muss der Graph also beginnen?"], True],
                [gr + "Eine Fahrt mit dem Taxi kostet 4 € und dazu 2 € für jeden Kilometer. Welcher Graph passt?", ["A", "B", "*C", "D"], "Schon bei 0 km zahlt man 4 €. Danach steigt der Preis gleichmäßig.", ["Wie viel zahlt man bei 0 km?"], True],
                [gr + "Ein Monatsticket kostet immer gleich viel, egal wie oft du fährst. Welcher Graph passt?", ["A", "*B", "C", "D"], "Der Preis ändert sich nicht, also ist die Linie waagrecht.", ["Steigt der Preis, wenn du öfter fährst?"], True],
            ]),
        ]),
        A("Preise ablesen", 7, "Geh von der Menge senkrecht nach oben bis zur Linie und dann waagrecht zum Preis.", [
            [preis + "Wie viel kosten 2 kg Kirschen?", "§8|€", "Bei 2 kg ist die Linie auf der Höhe 8.", ["Such die 2 auf der waagrechten Achse."], 4 * 2],
            [preis + "Wie viel Kilogramm bekommst du für 16 €?", "§4|kg", "Bei 16 € ist die Linie über der 4.", ["Geh diesmal von 16 € waagrecht zur Linie und dann nach unten."], 16 / 4],
            [preis + "Wie viel kosten 1,5 kg?", "§6|€", "1 kg kostet 4 €, 0,5 kg kosten 2 €, zusammen 6", ["Die Stelle liegt genau in der Mitte zwischen 1 und 2."], 4 * 1.5],
            [preis + "Am Abend kosten die Kirschen nur noch die Hälfte. Durch welchen Punkt geht die neue Linie?", ["*(4 | 8)", "(4 | 16)", "(2 | 8)", "(4 | 4)"], "4 kg kosten jetzt 8 € statt 16 €.", ["Wie viel kosten 4 kg vorher? Und die Hälfte davon?"], 4 * 4 / 2 == 8],
            [preis + "Ein Händler am Stand daneben verlangt 9 € für 2 kg. Wie viel zahlst du dort für 1 kg mehr als hier?", "§0,5|€", "9 : 2 = 4,50 € für 1 kg. Hier sind es 4 €. 4,5 − 4 = 0,5", ["Was kostet 1 kg am anderen Stand?"], 9 / 2 - 4],
        ]),
        A("Kreisdiagramm", 8, "Der Verein hat 240 Mitglieder. Jedes macht genau eine Sportart.", [
            [kd + "Wie viele spielen Fußball?", "§120", "Das ist ein halber Kreis: 240 : 2 = 120", ["Welcher Teil vom Kreis ist das?"], 240 * AG[0] / 100],
            [kd + "10 % machen Judo. Wie viele sind das?", "§24", "240 : 10 = 24", ["10 % ist ein Zehntel."], 240 * AG[3] / 100],
            [kd + "Wie viel Prozent turnen?", "§15|%", "100 − 50 − 25 − 10 = 15", ["Alle Teile zusammen sind 100 %. Fußball sind 50 %, Tanzen 25 % und Judo 10 %."], AG[2]],
            [kd + "Welche Aussage stimmt?", ["*Beim Fußball sind doppelt so viele wie beim Tanzen.", "Beim Judo sind mehr als beim Turnen.", "Mehr als ein Viertel turnt.", "Tanzen und Turnen sind zusammen die Hälfte."], "Fußball ist ein halber Kreis, Tanzen ein Viertel.", ["Vergleiche jedes Feld mit einem Viertelkreis."], AG[0] == 2 * AG[1] and AG[1] + AG[2] < 50],
            [kd + "Der Teil für Tanzen hat am Mittelpunkt wie viel Grad?", "§90|°", "Ein Viertel von 360° sind 90°.", ["Der ganze Kreis hat 360°."], 360 * AG[1] / 100],
        ]),
        A("Dreisatz mit Tempo", 8, "Such eine Zahl, die in beide Angaben passt. Dann geht es oft schneller als mit der Eins.", [
            ["Eine Maschine füllt in 4 Sekunden 6 Flaschen. Wie viele Sekunden braucht sie für 90 Flaschen?", "§60|s", "90 : 6 = 15 und 15 · 4 = 60", ["Wie oft passen 6 Flaschen in 90?"], 90 / 6 * 4],
            ["Lena ist mit dem Rad in 20 Minuten 6 km weit gekommen. Wie weit kommt sie in einer Stunde, wenn sie gleich schnell bleibt?", "§18|km", "Eine Stunde sind dreimal 20 Minuten: 3 · 6 = 18", ["Wie oft passen 20 Minuten in eine Stunde?"], 6 * 60 / 20],
            ["Ein Zug fährt 120 km in einer Stunde. Wie lange braucht er für 50 km?", "§25|min", "In 1 Minute fährt er 2 km. 50 : 2 = 25", ["Wie weit kommt er in einer Minute?"], 50 / (120 / 60)],
            ["Eine Treppe mit 120 Stufen ist 24 m hoch. Auf einen Turm führen 400 solche Stufen. Wie hoch ist er?", "§80|m", "10 Stufen sind 2 m. 40 · 2 = 80", ["Wie hoch sind 10 Stufen?"], 24 / 120 * 400],
            ["Auf einer Karte mit dem Maßstab 1 : 25 000 sind zwei Orte 8 cm voneinander entfernt. Wie viele Kilometer sind das in Wirklichkeit?", "§2|km", "8 · 25 000 cm = 200 000 cm = 2000 m = 2 km", ["1 cm auf der Karte sind 25 000 cm, also 250 m."], 8 * 25_000 / 100_000],
        ]),
        A("Punkte im Diagramm", 8, "Jeder Punkt ist ein Handy. Nach rechts wird es teurer, nach oben hält der Akku länger.", [
            [pd + "Welche zwei Handys kosten gleich viel?", ["*B und C", "A und C", "D und E", "B und D"], "B und C liegen genau übereinander, beide kosten 250 €.", ["Gleicher Preis heißt: gleich weit rechts."], HANDY["B"][0] == HANDY["C"][0]],
            [pd + "Wie viele Stunden hält der Akku von Handy D?", "§25|h", "D liegt auf der Höhe 25.", ["Geh von D waagrecht zur Achse links."], HANDY["D"][1]],
            [pd + "Jan sagt: „Je teurer, desto länger hält der Akku.“ Welche zwei Handys zeigen, dass das nicht immer stimmt?", ["*B und D", "A und B", "C und E", "A und E"], "D kostet mehr als B, aber der Akku hält kürzer.", ["Such ein teureres Handy, das tiefer liegt."], HANDY["D"][0] > HANDY["B"][0] and HANDY["D"][1] < HANDY["B"][1]],
            [pd + "Ein neues Handy F kostet doppelt so viel wie A. Der Akku hält so lange wie bei B. Welche Koordinaten hat der Punkt F?", "§(300|30)", "2 · 150 = 300 und 30 Stunden: F(300 | 30)", ["Der Preis steht an erster Stelle."], (2 * HANDY["A"][0], HANDY["B"][1])],
        ]),
        A("Schätzen", 9, "Beim Schätzen zählt dein Weg. Im Test musst du ihn aufschreiben.", [
            [br + "Der Bus ist 12 m lang. Wie lang ist die Brücke ungefähr?", ["*85 m", "30 m", "250 m", "500 m"], "Der Bus passt etwa 7-mal auf die Brücke: 7 · 12 = 84", ["Miss den Bus mit zwei Fingern ab. Wie oft passt er auf die Brücke?"], abs(7 * 12 - 85) < 3],
            ["Vor einer Kasse steht eine 30 m lange Schlange. Wie viele Menschen sind das ungefähr?", ["*60", "10", "300", "1000"], "Jeder braucht etwa 50 cm: 30 m : 0,5 m = 60", ["Wie viel Platz braucht ein Mensch in der Schlange?"], 30 / 0.5 == 60],
            ["Wie weit kommst du ungefähr, wenn du 10 Minuten zu Fuß gehst?", ["*800 m", "80 m", "8 km", "80 km"], "Zu Fuß schaffst du etwa 5 km in einer Stunde. In 10 Minuten ist es ein Sechstel davon, also gut 800 m.", ["Wie weit kommst du in einer Stunde?"], 750 < 5000 / 6 < 900],
            ["Ein Erwachsener sollte am Tag etwa 1,5 Liter trinken. Wie viele Gläser mit 250 ml sind das?", "§6", "1500 : 250 = 6", ["1,5 Liter = 1500 ml"], 1500 / 250],
            ["Ein Wasserfall ist auf einem Foto 9 cm hoch. Davor steht eine Frau, die auf dem Foto 0,5 cm groß ist. Wie hoch ist der Wasserfall ungefähr?", ["*30 m", "9 m", "90 m", "300 m"], "9 : 0,5 = 18. Die Frau ist etwa 1,70 m groß: 18 · 1,7 ist ungefähr 30.", ["Wie oft passt die Frau in den Wasserfall?"], abs(18 * 1.7 - 30) < 1],
        ]),
        A("Muster und Anzahlen", 9, "Zeichne die nächste Figur dazu. Dann siehst du, was neu ist.", [
            [tp + "Wie viele Quadrate hat die 4. Figur?", "§10", "1, 3, 6: Es kommen 2, dann 3, dann 4 dazu. 6 + 4 = 10", ["Wie viele Quadrate kommen von Figur zu Figur dazu?"], 4 * 5 / 2],
            [tp + "Wie viele Quadrate hat die 6. Figur?", "§21", "10 + 5 + 6 = 21", ["Von der 4. zur 5. Figur kommen 5 dazu."], 6 * 7 / 2],
            [tp + "Du hast 30 Quadrate. Reichen sie für die Figuren 1 bis 5 nebeneinander?", ["ja", "*nein"], "1 + 3 + 6 + 10 + 15 = 35. Es fehlen 5.", ["Zähle alle fünf Figuren zusammen."], sum(n * (n + 1) // 2 for n in range(1, 6)) > 30],
            ["Im Kino hat die erste Reihe 14 Plätze. Jede Reihe dahinter hat 2 Plätze mehr. Wie viele Plätze haben die ersten fünf Reihen zusammen?", "§90", "14 + 16 + 18 + 20 + 22 = 90", ["Schreib die Plätze aller fünf Reihen auf."], sum(14 + 2 * i for i in range(5))],
            ["In einem Waggon sind 12 Reihen mit je 4 Plätzen. Ein Zug hat 7 solche Waggons. In zwei davon ist jeder zweite Platz besetzt, alle anderen sind voll. Wie viele Menschen sitzen im Zug?", "§288", "Ein Waggon hat 48 Plätze. 5 · 48 + 2 · 24 = 240 + 48 = 288", ["Wie viele Plätze hat ein Waggon?", "Fünf Waggons sind voll, zwei halb voll."], 5 * 48 + 2 * 24],
        ]),
        A("Rechnen und begründen", 9, "Rechne zuerst beide Seiten aus. Dann kannst du vergleichen.", [
            ["Zwei Erwachsene und drei Kinder zahlen im Freizeitpark 84 €. Kinder zahlen die Hälfte. Wie viel kostet eine Karte für Erwachsene?", "§24|€", "Drei Kinder kosten so viel wie 1,5 Erwachsene. Also 3,5 Karten: 84 : 3,5 = 24", ["Wie vielen Karten für Erwachsene entsprechen drei Kinderkarten?"], 84 / 3.5],
            ["Tarif A kostet 5 € im Monat und dazu 20 Cent für jede Minute. Tarif B kostet nur 40 Cent für jede Minute. Bei wie vielen Minuten sind beide gleich teuer?", "§25", "B ist je Minute 20 Cent teurer. 5 € : 0,20 € = 25", ["Um wie viel ist B bei jeder Minute teurer?", "Wann sind die 5 € von Tarif A wieder aufgeholt?"], 5 / 0.2],
            ["Tom hat dreimal so viele Sammelkarten wie Ben. Gibt er Ben 6 Stück, haben beide gleich viele. Wie viele hat Ben am Anfang?", "§6", "Tom hat 12 mehr als Ben, das sind zwei gleiche Teile: 12 : 2 = 6", ["Gibt Tom 6 ab, wird der Unterschied um 12 kleiner.", "Der Unterschied ist zweimal so groß wie das, was Ben hat."], next(b for b in range(1, 50) if 3 * b - 6 == b + 6)],
            ["In Ort A leben 2000 Kinder, 500 sind in einem Sportverein. In Ort B leben 800 Kinder, 320 sind in einem Verein. Wo ist der Anteil größer?", ["in Ort A", "*in Ort B", "Er ist gleich groß."], "A: 500 von 2000 sind 25 %. B: 320 von 800 sind 40 %.", ["Rechne beide Anteile in Prozent aus."], 320 / 800 > 500 / 2000],
            ["Beim Kauf von 3 T-Shirts ist das billigste umsonst. Lea nimmt welche für 15 €, 12 € und 9 €. Wie viel Prozent spart sie?", "§25|%", "Ohne Angebot sind es 36 €. Sie spart 9 €, das ist {9/36} = {1/4} = 25 %", ["Wie viel würden alle drei zusammen kosten?"], 100 * 9 / 36],
        ]),
    ],
)

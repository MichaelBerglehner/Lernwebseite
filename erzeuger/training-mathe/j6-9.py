# Jahrgangsstufentest Mathematik 6, Kachel 9: Sachaufgaben und Diagramme
from grund import *

# ---------- Bilder ----------
ZOO = [60, 45, 75, 90, 30]
zoo = saeulen("j6-9a", ZOO, ["Mo", "Di", "Mi", "Do", "Fr"], 15, "Säulendiagramm mit den Kindern im Schulzoo: Montag 60, Dienstag 45, Mittwoch 75, Donnerstag 90, Freitag 30", einheit="Kinder")
WEG = [30, 45, 15, 0]
weg = balken("j6-9b", WEG, ["Bus", "Rad", "zu Fuß", "Auto"], 10, "Balkendiagramm zum Schulweg: Bus 30 Kinder, Rad 45 Kinder, zu Fuß 15 Kinder. Der Balken für das Auto fehlt.", bis=50, einheit="Kinder")
tiere = kreisteile("j6-9c", [50, 25, 12.5, 12.5], ["Katze", "Hund", "Hase", "andere"], ["#8ec9ea", "#ffe38a", "#f6b5ae", "#dff0d0"], "Kreisdiagramm zum Lieblingstier: Katze ein halber Kreis, Hund ein Viertel, Hase und andere je ein Achtel")
trick = saeulen("j6-9d", [1020, 1040, 1080], ["2024", "2025", "2026"], 20, "Säulendiagramm mit Besuchern am Schulfest. Die Achse beginnt erst bei 1000. 2024 waren es 1020, 2025 waren es 1040, 2026 waren es 1080.", bis=1080, ab=1000, einheit="Besucher")


def punkte():
    "Viele Punkte in einem Raster aus 4 mal 3 Feldern"
    import random
    z = random.Random(7)
    u, o, anzahl = 92, "", []
    o += P("".join(f"M{14 + i * u} 14V{14 + 3 * u}" for i in range(5)) + "".join(f"M14 {14 + j * u}H{14 + 4 * u}" for j in range(4)), "none", 3)
    for f in range(12):
        n = [19, 21, 20, 18, 20, 22, 19, 21, 20, 4, 19, 21][f]
        L = []
        while len(L) < n:
            p = (z.uniform(9, u - 9), z.uniform(9, u - 9))
            if all(math.dist(p, q_) > 13.5 for q_ in L) and (f not in (4, 9) or max(p) > 34):
                L.append(p)
        x0, y0 = 14 + (f % 4) * u, 14 + (f // 4) * u
        o += "".join(kreis(x0 + x, y0 + y, 5.5, "#7a4b1e") for x, y in L)
        anzahl.append(n)
    for f, n in ((4, "A"), (9, "B")):
        x0, y0 = 14 + (f % 4) * u, 14 + (f // 4) * u
        o += P(f"M{x0} {y0}h27v27h-27z", INK, 0) + text(x0 + 13.5, y0 + 21, n, 20, "#fff", halo="")
    return speicher("j6-9e", 28 + 4 * u, 28 + 3 * u, o, "Bohnen auf einem Raster mit 12 Feldern. In fast allen Feldern liegen ungefähr 20 Bohnen, im Feld B nur 4."), anzahl


bohnen, B_N = punkte()


def turm():
    "Mann neben einem Turm, der Turm ist achtmal so hoch"
    h = 34
    o = P("M10 306H290", "none", 4) + P(f"M130 306V{306 - 8 * h}H210V306Z", "#e9dcc3", 3.5) + P(f"M122 {306 - 8 * h}H218L170 {306 - 8 * h - 2}Z", "#b5573c", 3)
    o += "".join(P(f"M158 {306 - 8 * h + 34 + i * 62}h24v26h-24z", "#8ec9ea", 2.6) for i in range(4))
    o += kreis(80, 306 - h + 6, 6, "#f3c9a0", 2.4) + P(f"M80 {306 - h + 12}V{306 - 11}M80 {306 - 11}L74 306M80 {306 - 11}L86 306M70 {306 - h + 19}H90", "none", 3.2)
    return speicher("j6-9f", 300, 322, o, "Ein Mann steht neben einem Turm. Der Turm ist achtmal so hoch wie der Mann.")


tu = turm()

kachel(
    "jst-6/9-sachaufgaben",
    titel="Sachaufgaben und Diagramme",
    bild="bilder/mathe/dat5.svg",
    info="Dreisatz, Zählen, Schätzen",
    material=OHNE,
    start="Lies jede Aufgabe zweimal. Beim zweiten Mal unterstreichst du nur, was du zum Rechnen brauchst.",
    videos=[
        ["Dreisatz", "DmrS4rhyAD4", "5:05"],
        ["Baumdiagramm", "iO9BrA1K6H4", "4:10"],
        ["Möglichkeiten berechnen", "CTj6lPzPCXQ", "3:47"],
        ["Diagramme lesen", "plbNH1wWweA", "3:38"],
        ["Diagramme, die täuschen", "E5ObjfLN4R4", "3:17"],
    ],
    wissen=dict(
        text=[
            "<b>Dreisatz:</b> Rechne zuerst aus, wie viel es für eines ist. 4 Hefte kosten 6 €, 1 Heft kostet 1,50 €, 7 Hefte kosten 10,50 €.",
            "<b>Möglichkeiten zählen:</b> Nimm die Anzahl für jede Auswahl mal. 3 Hosen und 4 Shirts ergeben 3 · 4 = 12 Möglichkeiten.",
            "<b>Reihenfolgen:</b> 4 Kinder in einer Reihe: 4 · 3 · 2 · 1 = 24 Möglichkeiten",
            "<b>Schätzen:</b> Nimm etwas, dessen Größe du kennst, zum Beispiel einen Menschen. Wie oft passt es hinein?",
            "<b>Diagramme:</b> Schau zuerst auf die Achse. Wie groß ist ein Schritt, und beginnt sie bei 0?",
        ],
    ),
    reihen=[
        A("Dreisatz", 7, "", schritte=[
            S("tabelle", "Im Schreibwarenladen", "5 Stifte kosten 4 €. Wie viel kosten 8 Stifte?", ["Teile beide Seiten durch 5.", "Dann beide Seiten mal 8."], kopf=["Stifte", "Preis in €"], zeilen=[["5", "4"], ["1", "[[0,8]]"], ["8", "[[6,4]]"]]),
            T("Rechne zuerst aus, wie viel es für eines ist.", [
                ["6 Eintrittskarten kosten 42 €. Wie viel kosten 9 Karten?", "§63|€", "Eine Karte kostet 42 : 6 = 7 €. 9 · 7 = 63", ["Wie viel kostet eine Karte?"], 42 / 6 * 9],
                ["Ein Hund frisst in 7 Tagen 2100 g Futter. Wie viel frisst er in 10 Tagen?", "§3000|g", "An einem Tag 2100 : 7 = 300 g. 10 · 300 = 3000", ["Wie viel frisst er an einem Tag?"], 2100 / 7 * 10],
                ["20 Wagen von einem Zug sind zusammen 260 m lang. Wie lang sind 15 Wagen?", "§195|m", "Ein Wagen ist 260 : 20 = 13 m lang. 15 · 13 = 195", ["Wie lang ist ein Wagen?"], 260 / 20 * 15],
            ]),
        ]),
        A("Säulen lesen", 7, "Das Diagramm zeigt, wie viele Kinder in einer Woche im Schulzoo waren.", [
            [zoo + "Wie viele Kinder waren am Mittwoch da?", "§75", "Die Säule endet bei 75.", ["Geh vom oberen Rand der Säule waagrecht zur Achse."], ZOO[2]],
            [zoo + "An welchem Tag waren doppelt so viele Kinder da wie am Dienstag?", ["Montag", "Mittwoch", "*Donnerstag", "Freitag"], "Am Dienstag waren es 45, am Donnerstag 90.", ["2 · 45 = 90"], ZOO[3] == 2 * ZOO[1]],
            [zoo + "Wie viele Kinder waren es in der ganzen Woche?", "§300", "60 + 45 + 75 + 90 + 30 = 300", ["Rechne geschickt: 60 + 90, 45 + 75 und 30"], sum(ZOO)],
            [zoo + "In der Woche davor waren es zusammen 280 Kinder. Von Montag bis Donnerstag waren es 235. Wie hoch wird die Säule für Freitag?", "§45", "280 − 235 = 45", ["Zieh ab, was du schon kennst."], 280 - 235],
        ]),
        A("Möglichkeiten zählen", 7, "Nimm die Anzahl für jede Auswahl mal.", [
            ["Lina hat 4 Shirts und 3 Hosen. Wie viele verschiedene Kombinationen sind möglich?", "§12", "4 · 3 = 12", ["Zu jedem Shirt passen 3 Hosen."], 4 * 3],
            ["In der Eisdiele gibt es 8 Sorten, 3 Soßen und 2 Arten von Streuseln. Du nimmst eine Kugel, eine Soße und eine Art Streusel. Wie viele Möglichkeiten hast du?", "§48", "8 · 3 · 2 = 48", ["Nimm alle drei Zahlen mal."], 8 * 3 * 2],
            ["Ein Lokal wirbt mit 120 verschiedenen Menüs aus Vorspeise, Hauptgericht und Nachspeise. Es gibt 4 Vorspeisen und 5 Nachspeisen. Wie viele Hauptgerichte stehen auf der Karte?", "§6", "4 · 5 = 20 und 120 : 20 = 6", ["Wie viele Möglichkeiten gibt es ohne Hauptgericht?"], 120 / (4 * 5)],
            ["Ein Hochhaus hat 12 Stockwerke. In jedem sind 5 Wohnungen mit je 6 Fenstern. Wie viele Fenster hat das Haus?", "§360", "12 · 5 · 6 = 12 · 30 = 360", ["Rechne zuerst 5 · 6."], 12 * 5 * 6],
        ]),
        A("Dreisatz in Schritten", 8, "Manchmal geht es ohne die Eins schneller. Such eine Zahl, die in beide passt.", [
            ["Ein Skilift bringt in 15 Minuten 300 Personen auf den Berg. Wie viele Minuten braucht er für 800 Personen?", "§40|min", "100 Personen in 5 Minuten. 800 Personen in 8 · 5 = 40", ["Wie lange dauert es für 100 Personen?"], 800 / (300 / 15)],
            ["Ein Flugzeug fliegt in einer Stunde 840 km. Wie weit kommt es in 10 Minuten?", "§140|km", "10 Minuten sind ein Sechstel von einer Stunde: 840 : 6 = 140", ["Wie oft passen 10 Minuten in eine Stunde?"], 840 / 6],
            ["400 ml Saft reichen für 5 Gläser. Wie viele Gläser kannst du mit 1,2 Litern füllen?", "§15", "1200 ml sind dreimal 400 ml. 3 · 5 = 15", ["1,2 Liter = 1200 ml"], 1200 / 400 * 5],
            ["Der Schall ist in 3 Sekunden etwa 1020 m weit. Du siehst einen Blitz und hörst den Donner 7 Sekunden später. Wie weit ist das Gewitter weg?", "§2380|m", "In einer Sekunde 1020 : 3 = 340 m. 7 · 340 = 2380", ["Wie weit kommt der Schall in einer Sekunde?"], 1020 / 3 * 7],
        ]),
        A("Schätzen", 8, "Beim Schätzen kommt es nicht auf die genaue Zahl an, sondern auf den Weg.", [
            [bohnen + "Im Feld A liegen 20 Bohnen. Wie viele Bohnen sind es ungefähr insgesamt?", ["*240", "20", "120", "2400"], "Es sind 12 Felder mit ungefähr 20 Bohnen: 12 · 20 = 240", ["Wie viele Felder hat das Raster?"], 12 * B_N[4] == 240 and 200 < sum(B_N) < 260],
            [bohnen + "Felix zählt nur das Feld B und nimmt mal 12. Warum ist das keine gute Idee?", ["*In B liegen viel weniger Bohnen als in den anderen Feldern.", "B liegt zu weit unten.", "Man muss immer alle Bohnen zählen."], "Das Feld, das man zählt, muss typisch sein. Mit B käme man nur auf 12 · 4 = 48.", ["Vergleiche B mit den anderen Feldern."], B_N[9] * 12 == 48],
            [tu + "Der Mann ist etwa 1,80 m groß. Wie hoch ist der Turm ungefähr?", ["*14 m", "5 m", "30 m", "80 m"], "Der Mann passt etwa 8-mal in den Turm: 8 · 1,80 m = 14,40 m", ["Wie oft passt der Mann in den Turm? Nimm einen Finger oder ein Lineal."], abs(8 * 1.8 - 14) < 1],
            ["Wie viele Kinder passen ungefähr nebeneinander in eine 10 m lange Reihe, wenn sie sich an den Händen halten?", ["*8", "2", "40", "100"], "Mit ausgestreckten Armen ist ein Kind etwa 1,20 m bis 1,40 m breit. 10 : 1,3 ist ungefähr 8.", ["Wie breit bist du, wenn du die Arme ausstreckst?"], 7 < 10 / 1.3 < 9],
        ]),
        A("Balken und Kreise", 8, "Achte darauf, was das Ganze ist.", [
            [weg + "Insgesamt wurden 100 Kinder gefragt, und jedes hat eine Antwort gegeben. Wie lang muss der Balken für das Auto werden?", "§10", "30 + 45 + 15 = 90 und 100 − 90 = 10", ["Zähle die drei Balken zusammen."], 100 - sum(WEG)],
            [weg + "Wie viele Kinder mehr kommen mit dem Rad als zu Fuß?", "§30", "45 − 15 = 30", ["Lies beide Balken ab und zieh ab."], WEG[1] - WEG[2]],
            [tiere + "Für das Diagramm wurden 80 Kinder gefragt. Wie viele haben „Katze“ gesagt?", "§40", "Das Feld ist ein halber Kreis: 80 : 2 = 40", ["Welcher Teil vom Kreis ist das?"], 80 / 2],
            [tiere + "Wie viele der 80 Kinder haben „Hund“ gesagt?", "§20", "Das Feld ist ein Viertel: 80 : 4 = 20", ["Wie oft passt das Feld in den ganzen Kreis?"], 80 / 4],
            [tiere + "In einer anderen Schule sieht das Diagramm genauso aus. Dort haben 15 Kinder „Hase“ gesagt. Wie viele wurden gefragt?", "§120", "„Hase“ ist ein Achtel vom Kreis: 8 · 15 = 120", ["Der Hase hat die Hälfte von einem Viertel."], 8 * 15],
        ]),
        A("Zu viel und zu wenig", 8, "Nicht jede Zahl im Text brauchst du. Und manchmal fehlt eine.", [
            ["Ein Blauwal wird etwa 90 Jahre alt und 27 m lang. Sein Kalb wiegt bei der Geburt 2500 kg, ausgewachsen wiegt es 50-mal so viel. Wie schwer ist ein ausgewachsener Blauwal?", "§125000|kg", "2500 · 50 = 125 000", ["Welche zwei Zahlen brauchst du für das Gewicht?"], 2500 * 50],
            ["Welche Angabe fehlt? „Mia kauft 3 Hefte und einen Stift für 1,20 €. Wie viel muss sie bezahlen?“", ["*der Preis für ein Heft", "der Preis für den Stift", "die Anzahl der Hefte", "es fehlt nichts"], "Den Stift kennt man, die Hefte nicht.", ["Schreib die Rechnung auf. Was kannst du nicht einsetzen?"], True],
            ["Im Bus sitzen 24 Kinder. An der ersten Haltestelle steigen 7 aus und 11 ein, an der zweiten steigen 5 ein. Der Fahrer ist 42 Jahre alt. Wie viele Kinder sind jetzt im Bus?", "§33", "24 − 7 + 11 + 5 = 33", ["Aussteigen heißt minus, einsteigen heißt plus."], 24 - 7 + 11 + 5],
            ["Eine Familienkarte kostet 32 €. Einzeln zahlen Erwachsene 11 € und Kinder 6 €. Frau Huber geht mit ihren drei Kindern. Wie viel spart sie, wenn sie richtig wählt?", "§3|€", "Einzeln: 11 + 3 · 6 = 29 €. Das sind 32 − 29 = 3 € weniger als die Familienkarte.", ["Wie viel kosten die Karten einzeln?"], 32 - (11 + 3 * 6)],
        ]),
        A("Vorsicht, Diagramm!", 8, "Dieses Diagramm zeigt die Besucher am Schulfest.", [
            [trick + "Wie viele Besucher waren es 2026?", "§1080", "Die Säule endet bei 1080.", ["Lies an der Achse links ab."], 1080],
            [trick + "Die Säule für 2026 ist viermal so hoch wie die für 2024. Waren auch viermal so viele Besucher da?", ["ja", "*nein"], "2024 waren es 1020, 2026 waren es 1080. Das sind nur 60 mehr.", ["Lies beide Zahlen ab."], 1080 - 1020 == 60 and (1080 - 1000) == 4 * (1020 - 1000)],
            [trick + "Warum sieht der Unterschied so groß aus?", ["*Die Achse beginnt erst bei 1000.", "Die Säulen sind zu breit.", "Es fehlen die Jahre davor."], "Der größte Teil der Säulen ist abgeschnitten.", ["Wo beginnt die Achse?"], True],
            ["Im Jahr 2023 kamen 980 Besucher. Was sieht man davon in diesem Diagramm?", ["*gar nichts", "eine kleine Säule", "eine ganz hohe Säule"], "980 liegt unter 1000, und dort beginnt die Achse erst.", ["Ist 980 größer oder kleiner als 1000?"], 980 < 1000],
        ]),
        A("Reihenfolgen und Zahlenschlösser", 9, "Zeichne den Anfang von einem Baumdiagramm. Meist siehst du dann schon die Regel.", [
            ["Wie viele verschiedene dreistellige Zahlen kannst du aus den Ziffern 2, 5 und 8 legen, wenn jede genau einmal vorkommt?", "§6", "3 · 2 · 1 = 6", ["Für die erste Stelle gibt es 3 Möglichkeiten, dann noch 2."], math.factorial(3)],
            ["5 Kinder stellen sich nebeneinander für ein Foto auf. Wie viele Reihenfolgen gibt es?", "§120", "5 · 4 · 3 · 2 · 1 = 120", ["Für den ersten Platz gibt es 5 Möglichkeiten, für den zweiten noch 4."], math.factorial(5)],
            ["Ein Zahlenschloss hat 3 Rädchen mit den Ziffern 0 bis 9. Wie viele Kombinationen gibt es?", "§1000", "10 · 10 · 10 = 1000", ["Auf jedem Rädchen sind 10 Ziffern. Sie dürfen sich wiederholen."], 10**3],
            ["Jana weiß nur noch: Der Code hat 3 Stellen, die erste Ziffer ist gerade, die zweite ist eine 7. Die Ziffern 0 bis 9 sind erlaubt. Wie viele Codes muss sie höchstens ausprobieren?", "§50", "Erste Stelle 0, 2, 4, 6 oder 8: 5 Möglichkeiten. Zweite: 1. Dritte: 10. Zusammen 5 · 1 · 10 = 50", ["Wie viele gerade Ziffern gibt es?"], 5 * 1 * 10],
            ["Zum Start geben sich 6 Spieler alle gegenseitig die Hand. Wie oft werden Hände geschüttelt?", "§15", "5 + 4 + 3 + 2 + 1 = 15", ["Der erste gibt 5 anderen die Hand, der zweite noch 4 neuen."], math.comb(6, 2)],
        ]),
        A("Schritt für Schritt", 9, "Schreib zu jedem Zwischenergebnis auf, was es bedeutet.", [
            ["3 Kinder bestellen je eine Pizza für 7,50 €. Sie haben zusammen 32 €. Wie viele Getränke für 2,50 € können sie noch kaufen?", "§3", "3 · 7,50 = 22,50 und 32 − 22,50 = 9,50. Davon 3 Getränke für 7,50 €", ["Wie viel Geld bleibt nach den Pizzen?"], (32 - 3 * 7.5) // 2.5],
            ["Bakterien verdoppeln sich alle 3 Stunden. Am Anfang sind es 200. Wie viele sind es nach 12 Stunden?", "§3200", "12 : 3 = 4-mal verdoppeln: 400, 800, 1600, 3200", ["Wie oft verdoppeln sie sich in 12 Stunden?"], 200 * 2**4],
            ["Zu einem Turnier kommen 9 Mannschaften mit je 14 Spielerinnen. Die Startnummern beginnen bei 1. Danach meldet sich noch ein Mädchen an. Welche Nummer bekommt es?", "§127", "9 · 14 = 126, also bekommt es die 127", ["Wie viele Nummern sind schon vergeben?"], 9 * 14 + 1],
            ["Lena bezahlt 17,40 € mit einem 20-Euro-Schein. Die Kassiererin fragt: „Hast du noch 40 Cent?“ Wie viel Geld bekommt Lena dann zurück?", "§3|€", "20,40 − 17,40 = 3. So gibt es nur Münzen mit ganzen Euros zurück.", ["Lena gibt jetzt 20,40 €."], 20.4 - 17.4],
            ["In der 6a sind 27 Kinder. Es sind 5 Mädchen mehr als Jungen. Wie viele Jungen sind es?", "§11", "Ohne die 5 Mädchen sind es 22, also gleich viele von beiden: 22 : 2 = 11", ["Nimm die 5 zusätzlichen Mädchen weg."], (27 - 5) / 2],
        ]),
    ],
)

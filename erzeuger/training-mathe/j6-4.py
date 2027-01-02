# Jahrgangsstufentest Mathematik 6, Kachel 4: Teiler und Primzahlen
from grund import *

teiler = lambda n: [t for t in range(1, n + 1) if n % t == 0]  # noqa: E731
prim = lambda n: len(teiler(n)) == 2  # noqa: E731
q = lambda n: sum(map(int, str(n)))  # noqa: E731

kachel(
    "jst-6/4-teiler",
    titel="Teiler und Primzahlen",
    bild="bilder/mathe/nat-38.svg",
    info="Endziffern, Quersumme, Primzahlen",
    material=OHNE,
    start="Mit zwei Regeln kommst du weit: Die Endziffer verrät dir 2, 5 und 10, die Quersumme verrät dir 3 und 9.",
    videos=[
        ["Teiler und Vielfache", "jMuNVieirnY", "4:27"],
        ["Teilbar durch 2, 5, 10, 4, 25, 100", "G3QC0J_EDB4", "5:13"],
        ["Teilbar durch 3, 6 und 9", "SYXQCUZH97s", "3:57"],
        ["Primzahlen", "X6sT2SpCDYI", "6:25"],
        ["ggT und kgV", "XoeYU_wdyCQ", "5:09"],
    ],
    wissen=dict(
        text=[
            "<b>Durch 2:</b> Die letzte Ziffer ist 0, 2, 4, 6 oder 8. <b>Durch 5:</b> 0 oder 5. <b>Durch 10:</b> 0",
            "<b>Durch 4:</b> Die letzten beiden Ziffern bilden eine Zahl, die durch 4 teilbar ist. <b>Durch 25:</b> Am Ende steht 00, 25, 50 oder 75.",
            "<b>Durch 3:</b> Die Quersumme ist durch 3 teilbar. <b>Durch 9:</b> Die Quersumme ist durch 9 teilbar.",
            "<b>Primzahlen</b> haben genau zwei Teiler: die 1 und sich selbst. 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, … Die 1 gehört nicht dazu.",
            "<b>ggT:</b> größter gemeinsamer Teiler, ggT(18; 24) = 6",
            "<b>kgV:</b> kleinstes gemeinsames Vielfaches, kgV(6; 8) = 24",
        ],
    ),
    reihen=[
        A("Teiler und Vielfache", 6, "Teiler findest du am schnellsten in Paaren: 36 = 1 · 36 = 2 · 18 = 3 · 12 = …", [
            ["Welcher Teiler von 36 fehlt? $1, 2, 3, 4, 6, 9, 12, ☐, 36$", "§18", "2 · 18 = 36, also fehlt die 18", ["Welcher Partner gehört zur 2?"], next(t for t in teiler(36) if t not in (1, 2, 3, 4, 6, 9, 12, 36))],
            ["Wie viele Teiler hat 24?", "§8", "1, 2, 3, 4, 6, 8, 12 und 24, das sind 8", ["Schreib Paare auf: 1 und 24, 2 und 12, …"], len(teiler(24))],
            ["Ist 7 ein Teiler von 91?", ["*ja", "nein"], "13 · 7 = 91", ["10 · 7 = 70. Wie viel fehlt noch bis 91?"], 91 % 7 == 0],
            ["Welches ist das kleinste Vielfache von 15, das größer als 100 ist?", "§105", "15 · 6 = 90 und 15 · 7 = 105", ["Zähle in Fünfzehnerschritten weiter: 60, 75, 90, …"], 15 * 7],
            ["Welche Zahl ist kein Teiler von 60?", ["*8", "4", "12", "15"], "60 : 8 = 7 Rest 4", ["Teile 60 durch jede der vier Zahlen."], [60 % t for t in (8, 4, 12, 15)] == [4, 0, 0, 0]],
        ]),
        A("Auf die Endziffer schauen", 7, "", schritte=[
            S("ordnen", "Durch 2, durch 5 oder durch beides?", "Du musst nur auf die letzte Ziffer schauen.", ["Durch 2: 0, 2, 4, 6, 8. Durch 5: 0, 5."], gruppen=["nur durch 2", "nur durch 5", "durch 2 und 5"], dinge=[["3 748", 0], ["9 015", 1], ["6 120", 2], ["4 586", 0], ["77 775", 1]]),
            T("Für 4 und für 25 schaust du auf die letzten beiden Ziffern.", [
                ["Welche Zahl ist durch 4 teilbar?", ["*7316", "7314", "7318", "7342"], "16 ist durch 4 teilbar, 14, 18 und 42 nicht.", ["Prüfe nur die letzten beiden Ziffern."], [n % 4 == 0 for n in (7316, 7314, 7318, 7342)] == [True, False, False, False]],
                ["Welche Zahl ist durch 25 teilbar?", ["*8450", "8455", "8420", "8405"], "Am Ende steht 50.", ["Am Ende muss 00, 25, 50 oder 75 stehen."], [n % 25 == 0 for n in (8450, 8455, 8420, 8405)] == [True, False, False, False]],
                ["Eine Zahl endet mit 00. Wodurch ist sie sicher teilbar?", ["*durch 100", "durch 3", "durch 9", "durch 1000"], "Zwei Nullen am Ende heißt: durch 100 teilbar.", ["Denk an 100, 200, 300, …"], True],
            ]),
        ]),
        A("Quersumme", 7, "Zähle alle Ziffern zusammen.", [
            ["Wie groß ist die Quersumme? $5274$", "§18", "5 + 2 + 7 + 4 = 18", ["Zähle alle vier Ziffern zusammen."], q(5274)],
            ["Ist 5274 durch 9 teilbar?", ["*ja", "nein"], "Die Quersumme 18 ist durch 9 teilbar.", ["Die Quersumme ist 18."], 5274 % 9 == 0],
            ["Welche Zahl ist durch 3 teilbar, aber nicht durch 9?", ["*4215", "4212", "4216", "4211"], "Quersummen: 4215 hat 12, 4212 hat 9, 4216 hat 13 und 4211 hat 8. Nur 12 ist durch 3, aber nicht durch 9 teilbar.", ["Rechne alle vier Quersummen aus."], [(n % 3 == 0, n % 9 == 0) for n in (4215, 4212, 4216, 4211)] == [(True, False), (True, True), (False, False), (False, False)]],
            ["Eine Zahl ist durch 9 teilbar. Was weißt du dann sicher?", ["*Sie ist auch durch 3 teilbar.", "Sie ist auch durch 6 teilbar.", "Ihre letzte Ziffer ist eine 9."], "9 = 3 · 3, also steckt die 3 immer mit drin. 27 ist ungerade, also nicht durch 6 teilbar.", ["Probiere es mit 27 aus."], 27 % 9 == 0 and 27 % 6 != 0],
            ["Wann ist eine Zahl durch 6 teilbar?", ["*Wenn sie gerade und durch 3 teilbar ist.", "Wenn ihre letzte Ziffer eine 6 ist.", "Wenn ihre Quersumme 6 ist."], "6 = 2 · 3. Die 26 endet mit 6, und die 15 hat die Quersumme 6. Beide sind aber nicht durch 6 teilbar.", ["6 = 2 · 3"], 26 % 6 != 0 and 15 % 6 != 0],
        ]),
        A("Ziffer gesucht", 8, "Rechne zuerst die Quersumme der Ziffern aus, die du schon kennst.", [
            ["Welche Ziffer fehlt, damit die Zahl durch 9 teilbar ist? $47☐$", "§7", "4 + 7 = 11. Bis 18 fehlen noch 7", ["Die Quersumme muss 9 oder 18 sein."], next(z for z in range(10) if (470 + z) % 9 == 0)],
            ["Welche Ziffer fehlt, damit die Zahl durch 2 und durch 3 teilbar ist? $53☐$", "§4", "5 + 3 = 8. Für die 3 passen 1, 4 und 7. Gerade ist davon nur die 4", ["Für die 3: Welche Ziffern passen zur Quersumme?", "Für die 2: Welche davon ist gerade?"], next(z for z in range(10) if (530 + z) % 6 == 0)],
            ["Welche vier Ziffern passen, damit die Zahl durch 3 teilbar ist? $1☐26$", "§0;3;6;9", "1 + 2 + 6 = 9. Dazu passen 0, 3, 6 und 9", ["Ohne das Kästchen ist die Quersumme 9."], [z for z in range(10) if (1026 + 100 * z) % 3 == 0]],
            ["Die letzten beiden Ziffern fehlen. Die Zahl soll durch 3 und durch 25 teilbar sein. Wie heißt sie? $61☐☐$", "§6150", "Am Ende steht 00, 25, 50 oder 75. Die Quersummen sind 7, 14, 12 und 19. Nur 12 passt: 6150", ["Welche Endungen gibt es bei der 25?", "Rechne für jede Endung die Quersumme aus."], next(n for n in range(6100, 6200) if n % 75 == 0)],
            ["Welche ist die kleinste Ziffer, die passt, damit die Zahl durch 4 teilbar ist? $93☐6$", "§1", "16 ist durch 4 teilbar, 06 nicht. Also 1", ["Prüfe 06, 16, 26, …"], next(z for z in range(10) if (9306 + 10 * z) % 4 == 0)],
        ]),
        A("Primzahlen", 8, "", schritte=[
            S("ordnen", "Primzahl oder nicht?", "Such nach einem Teiler, der nicht 1 und nicht die Zahl selbst ist.", ["Probiere es mit 2, 3, 5 und 7."], gruppen=["Primzahl", "keine Primzahl"], dinge=[["17", 0], ["21", 1], ["29", 0], ["39", 1], ["51", 1], ["2", 0]]),
            T("Bei Zahlen bis 120 musst du nur 2, 3, 5 und 7 ausprobieren.", [
                ["Wie viele Primzahlen gibt es zwischen 20 und 40?", "§4", "23, 29, 31 und 37, also 4", ["Gerade Zahlen und Zahlen mit einer 5 am Ende fallen gleich weg."], len([n for n in range(21, 40) if prim(n)])],
                ["Wie heißt die kleinste zweistellige Primzahl?", "§11", "10 ist gerade, 11 hat nur die Teiler 1 und 11", ["10 ist es nicht."], next(n for n in range(10, 100) if prim(n))],
                ["Wie heißt die größte zweistellige Primzahl?", "§97", "99 = 9 · 11 und 98 ist gerade. 97 ist durch 2, 3, 5 und 7 nicht teilbar.", ["Prüfe 99, 98, 97, … der Reihe nach."], max(n for n in range(10, 100) if prim(n))],
                ["Warum ist die 1 keine Primzahl?", ["*Sie hat nur einen Teiler.", "Sie ist zu klein.", "Sie ist ungerade."], "Eine Primzahl hat genau zwei Teiler. Die 1 hat nur sich selbst.", ["Zähle die Teiler der 1."], len(teiler(1)) == 1],
            ]),
        ]),
        A("In Primzahlen zerlegen", 7, "Jede Zahl lässt sich als Produkt aus Primzahlen schreiben.", [
            ["Welche Primzahl fehlt? $60 = 2 · 2 · 3 · ☐$", "§5", "2 · 2 · 3 = 12 und 60 : 12 = 5", ["Rechne 2 · 2 · 3 aus."], 60 / 12],
            ["Welche Primzahl fehlt? $84 = 2 · 2 · ☐ · 7$", "§3", "2 · 2 · 7 = 28 und 84 : 28 = 3", ["84 : 4 = 21. Und 21 : 7?"], 84 / 28],
            ["Welche Zahl ist das? $2^3 · 3^2$", "§72", "8 · 9 = 72", ["2^3 = 8 und 3^2 = 9"], 2**3 * 3**2],
            ["Welche Zerlegung in Primzahlen ist richtig? $90$", ["*2 · 3 · 3 · 5", "2 · 5 · 9", "9 · 10", "2 · 3 · 5"], "2 · 3 · 3 · 5 = 90, und alle Faktoren sind Primzahlen. Die 9 und die 10 sind keine.", ["Alle Faktoren müssen Primzahlen sein."], 2 * 3 * 3 * 5 == 90],
            ["Wie heißt der größte Primfaktor von 110?", "§11", "110 = 2 · 5 · 11", ["110 = 11 · 10"], max(p for p in teiler(110) if prim(p))],
        ]),
        A("Gemeinsame Teiler und Vielfache", 8, "ggT: Was teilt beide Zahlen? kgV: Welche Zahl kommt in beiden Reihen vor?", [
            ["Berechne: $ggT(18; 24)$", "§6", "Gemeinsame Teiler sind 1, 2, 3 und 6. Der größte ist 6", ["Die Teiler von 18 sind 1, 2, 3, 6, 9 und 18."], math.gcd(18, 24)],
            ["Berechne: $kgV(6; 8)$", "§24", "Vielfache von 8: 8, 16, 24. Die 24 ist auch in der Sechserreihe", ["Geh die Achterreihe durch: Welche Zahl teilt auch 6?"], math.lcm(6, 8)],
            ["Berechne: $ggT(45; 60)$", "§15", "45 = 3 · 15 und 60 = 4 · 15, also 15", ["Die Teiler von 45 sind 1, 3, 5, 9, 15 und 45."], math.gcd(45, 60)],
            ["Berechne: $kgV(10; 12)$", "§60", "Vielfache von 12: 12, 24, 36, 48, 60. Die 60 endet mit 0", ["Geh die Zwölferreihe durch. Welche Zahl endet mit 0?"], math.lcm(10, 12)],
            ["Was ist der ggT von zwei verschiedenen Primzahlen?", "§1", "Sie haben nur die 1 gemeinsam.", ["Probiere es mit 5 und 7."], math.gcd(5, 7)],
        ]),
        A("Es soll genau aufgehen", 9, "Überlege zuerst: Brauchst du einen Teiler oder ein Vielfaches?", [
            ["Eine Wand ist 216 cm breit. Sie soll mit gleich breiten Brettern verkleidet werden, ohne eines zu zersägen. Welche Breite passt?", ["*18 cm", "14 cm", "16 cm", "20 cm"], "216 : 18 = 12 geht auf. Bei den anderen bleibt ein Rest.", ["Teile 216 durch jede Breite."], [216 % b == 0 for b in (18, 14, 16, 20)] == [True, False, False, False]],
            ["24 Äpfel und 36 Birnen sollen auf möglichst viele Körbe verteilt werden. In jedem Korb soll das Gleiche liegen. Wie viele Körbe sind das?", "§12", "ggT(24; 36) = 12. In jedem Korb liegen 2 Äpfel und 3 Birnen", ["Die Zahl der Körbe teilt 24 und 36."], math.gcd(24, 36)],
            ["Bus A fährt alle 12 Minuten, Bus B alle 15 Minuten. Um 8 Uhr fahren beide gleichzeitig ab. Nach wie vielen Minuten passiert das wieder?", "§60|min", "kgV(12; 15) = 60", ["Welche Zahl kommt in der Zwölferreihe und in der Fünfzehnerreihe vor?"], math.lcm(12, 15)],
            ["Würstchen gibt es in Packungen zu 10 Stück, Semmeln in Packungen zu 8 Stück. Du willst gleich viele von beidem. Wie viele Packungen Semmeln musst du mindestens kaufen?", "§5", "kgV(10; 8) = 40, und 40 : 8 = 5", ["Wie viele Semmeln sind es mindestens?", "Es müssen 40 Semmeln sein."], math.lcm(10, 8) / 8],
        ]),
        A("Begründen", 8, "Im Test sollst du manchmal erklären, warum etwas stimmt.", [
            ["Du legst mit den Karten 2, 3 und 4 eine dreistellige Zahl. Warum ist sie immer durch 3 teilbar?", ["*Die Quersumme ist immer 9.", "Eine der Karten ist eine 3.", "Die Zahl ist immer kleiner als 500."], "2 + 3 + 4 = 9, egal in welcher Reihenfolge. 9 ist durch 3 teilbar.", ["Was ändert sich, wenn du die Karten vertauschst?"], (2 + 3 + 4) % 3 == 0],
            ["Warum ist die Summe von zwei ungeraden Zahlen immer gerade?", ["*Die beiden übrigen Einer ergeben zusammen 2.", "Ungerade Zahlen sind größer als gerade.", "Man kann jede Summe halbieren."], "Bei beiden Zahlen bleibt beim Teilen durch 2 ein Rest von 1. Zusammen ist das noch einmal 2.", ["Lege 5 und 7 als Zweierpaare. Was bleibt jeweils übrig?"], (5 + 7) % 2 == 0],
            ["Tim sagt: „Alle Primzahlen sind ungerade.“ Welche Zahl zeigt, dass das nicht stimmt?", "§2", "Die 2 ist gerade und hat genau zwei Teiler: 1 und 2", ["Welche gerade Zahl hat nur zwei Teiler?"], 2],
            ["Ist 1 234 567 890 durch 9 teilbar?", ["*Ja, die Quersumme ist 45.", "Nein, sie endet mit 0.", "Nein, sie ist nur durch 10 teilbar."], "1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 + 0 = 45, und 45 = 5 · 9", ["Rechne die Quersumme geschickt aus: 1 + 9, 2 + 8, …"], 1234567890 % 9 == 0 and q(1234567890) == 45],
        ]),
        A("Steckbriefe", 9, "Alle Hinweise müssen gleichzeitig stimmen.", [
            ["Ich bin die kleinste dreistellige Zahl, die durch 2, 3 und 5 teilbar ist.", "§120", "Durch 2 und 5 heißt: Endziffer 0. 100 und 110 haben keine passende Quersumme, 120 schon.", ["Die letzte Ziffer muss 0 sein."], next(n for n in range(100, 1000) if n % 30 == 0)],
            ["Ich liege zwischen 50 und 90. Ich bin gerade und durch 7 teilbar. Teilst du mich durch 5, bleibt der Rest 1.", "§56", "Vielfache von 7: 56, 63, 70, 77, 84. Gerade sind 56, 70 und 84. Nur bei 56 bleibt der Rest 1", ["Schreib die Siebenerreihe von 50 bis 90 auf."], next(n for n in range(51, 90) if n % 14 == 0 and n % 5 == 1)],
            ["Ich bin eine zweistellige Primzahl zwischen 30 und 70. Vertauschst du meine Ziffern, kommt wieder eine Primzahl heraus, und zwar eine größere.", "§37", "Primzahlen dazwischen: 31, 37, 41, 43, 47, 53, 59, 61 und 67. Vertauscht sind nur 13 und 73 wieder Primzahlen. Größer wird die Zahl nur bei 37.", ["Schreib die Primzahlen zwischen 30 und 70 auf und vertausche die Ziffern."], next(n for n in range(31, 70) if prim(n) and prim(int(str(n)[::-1])) and int(str(n)[::-1]) > n)],
            ["Ich bin die größte vierstellige Zahl mit vier verschiedenen Ziffern, die durch 9 teilbar ist.", "§9873", "98 vorne, dann 7: Die Quersumme ist bis jetzt 24. Bis 27 fehlen 3, also 9873", ["Beginne mit 987. Welche Ziffer fehlt dann noch?"], max(n for n in range(1000, 10000) if n % 9 == 0 and len(set(str(n))) == 4)],
        ]),
    ],
)

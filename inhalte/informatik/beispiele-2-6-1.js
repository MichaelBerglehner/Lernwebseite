/* Beispielprogramme für die freie Python-Werkstatt (pythonwerkstatt.html). Alle sind selbst geschrieben.
   [Gruppe, [[Name, ein Satz dazu, Programm], …]]
   tests/python-werkstatt.py startet jedes einmal. */
const BEISPIELE_261 = [
  [
    "Text und Zahlen",
    [
      [
        "Steckbrief",
        "Fragen stellen und die Antworten in einen Satz packen",
        `# Steckbrief
name = input("Wie heißt du? ")
tier = input("Dein Lieblingstier? ")
alter = int(input("Wie alt bist du? "))

print(f"{name} ist {alter} Jahre alt und mag am liebsten {tier}.")
print(f"Bis zum 100. Geburtstag dauert es noch {100 - alter} Jahre.")
`,
      ],
      [
        "Würfelbecher",
        "Zwei Würfel, bis ein Pasch kommt",
        `# Würfeln, bis beide Würfel gleich sind
from random import randint

wuerfe = 0
a = 1
b = 2
while a != b:
    a = randint(1, 6)
    b = randint(1, 6)
    wuerfe += 1
    print(a, b)

print("Pasch nach", wuerfe, "Würfen!")
`,
      ],
      [
        "Schere, Stein, Papier",
        "Gegen Pythia, wer zuerst zwei Punkte hat",
        `# Schere, Stein, Papier gegen Pythia
from random import choice

SCHLAEGT = {"Schere": "Papier", "Stein": "Schere", "Papier": "Stein"}
du = 0
pythia = 0

while du < 2 and pythia < 2:
    wahl = input("Schere, Stein oder Papier? ").capitalize()
    if wahl not in SCHLAEGT:
        print("Das gibt es hier nicht.")
        continue
    gegner = choice(list(SCHLAEGT))
    print("Pythia nimmt", gegner)
    if wahl == gegner:
        print("Unentschieden.")
    elif SCHLAEGT[wahl] == gegner:
        du += 1
        print("Punkt für dich!")
    else:
        pythia += 1
        print("Punkt für Pythia. Zisch!")

print(f"Endstand {du} zu {pythia}")
`,
      ],
      [
        "Vokabeltrainer",
        "Zwei Listen, die zusammengehören",
        `# Vokabeltrainer: Trag deine eigenen Vokabeln ein
deutsch = ["Schlange", "Schildkröte", "Eidechse", "Frosch"]
englisch = ["snake", "tortoise", "lizard", "frog"]

richtig = 0
for i in range(len(deutsch)):
    antwort = input(deutsch[i] + "? ")
    if antwort.lower() == englisch[i]:
        print("Stimmt!")
        richtig += 1
    else:
        print("Leider nein:", englisch[i])

print(f"{richtig} von {len(deutsch)} richtig")
`,
      ],
      [
        "Geheimschrift",
        "Jeder Buchstabe rutscht im Alphabet ein Stück weiter",
        `# Geheimschrift: Jeder Buchstabe rutscht drei Stellen weiter
def geheim(text, schritt):
    neu = ""
    for z in text.upper():
        if "A" <= z <= "Z":
            stelle = (ord(z) - ord("A") + schritt) % 26
            neu += chr(ord("A") + stelle)
        else:
            neu += z
    return neu

nachricht = input("Nachricht: ")
versteckt = geheim(nachricht, 3)
print("Verschlüsselt:", versteckt)
print("Wieder lesbar:", geheim(versteckt, -3))
`,
      ],
    ],
  ],
  [
    "Mathe",
    [
      [
        "Primzahlen",
        "Alle Primzahlen bis 100",
        `# Eine Primzahl hat genau zwei Teiler: 1 und sich selbst
def ist_prim(zahl):
    if zahl < 2:
        return False
    for t in range(2, zahl):
        if zahl % t == 0:
            return False
    return True

for n in range(1, 101):
    if ist_prim(n):
        print(n, end=" ")
print()
`,
      ],
      [
        "Wurzeln ziehen",
        "Das Verfahren von Heron: raten und immer besser werden",
        `# Wurzelziehen nach Heron: Das Rechteck wird langsam zum Quadrat
flaeche = float(input("Wurzel aus? "))
a = flaeche

while abs(a * a - flaeche) > 0.000001:
    b = flaeche / a
    print(f"a = {a:.6f}   b = {b:.6f}")
    a = (a + b) / 2

print(f"Die Wurzel ist ungefähr {a:.6f}")
`,
      ],
      [
        "Sparschwein",
        "Wie lange dauert es, bis sich das Geld verdoppelt?",
        `# Wann hat sich das Geld verdoppelt?
start = float(input("Wie viel Euro? "))
zins = float(input("Wie viel Prozent im Jahr? "))

if zins <= 0:
    print("Dann wird es leider nie mehr.")
else:
    geld = start
    jahr = 0
    while geld < 2 * start:
        geld = geld * (1 + zins / 100)
        jahr += 1
        print(f"Nach {jahr} Jahren: {geld:.2f} Euro")
`,
      ],
    ],
  ],
  [
    "Hilde zeichnet",
    [
      [
        "Sternenhimmel",
        "Eine Funktion, viele zufällige Sterne",
        `# Sternenhimmel
from turtle import *
from random import randint

def stern(x, y, groesse):
    penup()
    goto(x, y)
    pendown()
    begin_fill()
    for i in range(5):
        forward(groesse)
        left(144)
    end_fill()

speed(0)
bgcolor("midnightblue")
color("gold")
for i in range(25):
    stern(randint(-190, 170), randint(-130, 130), randint(8, 34))
hideturtle()
`,
      ],
      [
        "Spirale",
        "Nur drei Zeilen in der Schleife. Ändere den Winkel!",
        `# Spirale: Probier andere Winkel, zum Beispiel 91, 121 oder 144
from turtle import *

FARBEN = ["crimson", "orange", "teal"]
WINKEL = 119

speed(0)
pensize(2)
for i in range(120):
    pencolor(FARBEN[i % 3])
    forward(i * 2)
    left(WINKEL)
`,
      ],
      [
        "Häuserzeile",
        "Funktion mit Parametern: jedes Haus ein bisschen anders",
        `# Häuserzeile
from turtle import *
from random import choice, randint

def rechteck(x, y, breite, hoehe, farbe):
    penup()
    goto(x, y)
    pendown()
    fillcolor(farbe)
    begin_fill()
    for i in range(2):
        forward(breite)
        left(90)
        forward(hoehe)
        left(90)
    end_fill()

def haus(x, breite, hoehe, farbe):
    rechteck(x, -100, breite, hoehe, farbe)
    for stock in range(hoehe // 40):
        for fenster in range(2):
            rechteck(x + 10 + fenster * 26, -88 + stock * 40, 14, 20, "lightyellow")

speed(0)
bgcolor("skyblue")
for i in range(6):
    haus(-190 + i * 64, 60, randint(2, 5) * 40, choice(["tan", "salmon", "khaki", "lightblue"]))
hideturtle()
`,
      ],
      [
        "Schneeflocke",
        "Rekursion: Jede Linie wird durch vier kleinere ersetzt",
        `# Schneeflocke: Die Funktion ruft sich selbst auf
from turtle import *

def linie(laenge, tiefe):
    if tiefe == 0:
        forward(laenge)
        return
    for winkel in [60, -120, 60, 0]:
        linie(laenge / 3, tiefe - 1)
        left(winkel)

speed(0)
pencolor("steelblue")
penup()
goto(-110, 64)
pendown()
for i in range(3):
    linie(220, 3)
    right(120)
hideturtle()
`,
      ],
    ],
  ],
  [
    "Happs und Bärbel",
    [
      [
        "Irrgarten",
        "Happs findet mit der rechten Hand an der Wand hinaus",
        `# Bau deine eigene Karte: # Stein, . Weg, > Start, F Ziel, h hungrig, s schläft
from happs import *

karte("""
###########
#>..#..h.F#
###.#.#####
#...#.....#
#.#####.#.#
#...h...#s#
###########
""")

while not am_ziel():
    if hungrig():
        fuettern()
    if rechts_frei():
        rechts()
        vor()
    elif frei():
        vor()
    else:
        links()
print("Ladestation erreicht!")
`,
      ],
      [
        "Sparsame Lampe",
        "Bärbels Wärmelampe schaltet so selten wie möglich",
        `# Bärbels Lampe: so selten schalten wie möglich
from terrarium import *

geschaltet = 0
an = False
for i in range(96):
    if temperatur() < 29 and not an:
        lampe_an()
        an = True
        geschaltet += 1
    if temperatur() > 32 and an:
        lampe_aus()
        an = False
        geschaltet += 1
    warten()
print("Geschaltet:", geschaltet, "Mal")
`,
      ],
    ],
  ],
];

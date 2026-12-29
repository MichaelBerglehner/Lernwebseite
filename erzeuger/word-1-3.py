"""Word-Dateien für Modul 1.3 (Studio GBR): Startdateien für die Schüler und fertige Muster.

python3 erzeuger/word-1-3.py            Startdateien nach word/, Muster nach /tmp/studio-gbr, Bilder „So kann es aussehen“
python3 erzeuger/word-1-3.py 6 7        nur diese Stunden

Die Bilder in den Dokumenten zeichnet bilder-1-3.py. Die Muster kommen nicht auf die Webseite. Aus ihnen macht
druckstuecke-1-3.py die Bilder „So kann es aussehen“ und die kleinen Bilder für den Schaukasten.
Der Test tests/modul-1-3.py prüft mit ihnen den Word-Check.
Termine, Preise und Namen sind ausgedacht.
"""

import subprocess
import sys
from pathlib import Path

from docx_bau import BLAU, GOLD, GRUEN, ROT, SEITE, Dokument

MUSTER = Path("/tmp/studio-gbr")
NB = "\u00a0"  # geschütztes Leerzeichen
B = "bilder/studio/"
START, FERTIG = {}, {}


def start(nr, name):
    def merke(f):
        START[nr] = (name, f)
        return f

    return merke


def fertig(nr):
    def merke(f):
        FERTIG[nr] = f
        return f

    return merke


# ---------- 1: Helfer gesucht (Tastenkombinationen) ----------
BAZAR = "Beim Weihnachtsbazar am 10. Dezember verkauft die SMV Waffeln, Würstchen und Punsch. Allein schaffen wir das nicht. Wir suchen Helfer für diese Aufgaben:"
MELDET = "Meldet euch bis zum 3. Dezember im SMV-Zimmer."
ZEILE = "Name und Klasse: ________________________________"


@start(1, "studio-01-helfer")
def helfer_start():
    d = Dokument("Helfer gesucht")
    for t in (
        "Helfer gesucht!",
        BAZAR,
        MELDET,
        "Waffeln backen",
        "Punsch ausschenken",
        "An der Kasse stehen",
        "Tragt euch hier ein:",
        ZEILE,
        "Eure SMV",
        BAZAR,
    ):
        d.absatz(t)
    return d


@fertig(1)
def helfer_fertig():
    d = Dokument("Helfer gesucht")
    for t in (
        "Helfer gesucht!",
        BAZAR,
        "Waffeln backen",
        "Punsch ausschenken",
        "An der Kasse stehen",
        "Tassen spülen",
        "Müll einsammeln",
        "Tragt euch hier ein:",
        *[ZEILE] * 8,
        MELDET,
        "Eure SMV",
    ):
        d.absatz(t)
    return d


# ---------- 2: Einladung (Zeichen) ----------
EINLADUNG = [
    "Einladung",
    "zum Weihnachtsbazar",
    "Freitag, 10. Dezember",
    "16:00 Uhr bis 19:00 Uhr",
    "Georg-Büchner-Realschule München",
    "Die 5. Klassen verkaufen Geschenke, die sie selbst gebastelt haben. Bei der SMV gibt es warme Speisen und Getränke. Das Technikteam sorgt auf der Bühne für guten Ton.",
    "Wir freuen uns auf Sie!",
]


@start(2, "studio-02-einladung")
def einladung_start():
    d = Dokument("Einladung zum Weihnachtsbazar", design="office")
    for t in EINLADUNG:
        d.absatz(t)
    return d


@fertig(2)
def einladung_fertig():
    d = Dokument("Einladung zum Weihnachtsbazar", design="office")
    g = dict(schrift="Georgia")
    d.absatz(EINLADUNG[0], **g, groesse=54, farbe=ROT, fett=True)
    d.absatz(EINLADUNG[1], **g, groesse=28, farbe=ROT)
    for t in EINLADUNG[2:4]:
        d.absatz(t, groesse=20, fett=True)
    d.absatz(EINLADUNG[4])
    d.absatz(EINLADUNG[5])
    d.absatz(EINLADUNG[6], groesse=16, kursiv=True)
    return d


# ---------- 3: Elternbrief (Absätze) ----------
BRIEF = [
    "München, 22. November",
    "Basteltag für den Weihnachtsbazar",
    "Liebe Eltern,",
    "am Dienstag, 30. November, basteln alle 5. Klassen für den Weihnachtsbazar. Damit viele schöne Geschenke entstehen, brauchen wir Material von zu Hause. Bitte geben Sie Ihrem Kind mit:",
    "leere Marmeladengläser mit Deckel",
    "Tannenzapfen",
    "Stoffreste und Bänder",
    "Wir suchen noch drei Erwachsene, die beim Basteln helfen. Schreiben Sie uns, wenn Sie Zeit haben.",
    "Viele Grüße",
    "Ihre Klasse 5b",
]


@start(3, "studio-03-elternbrief")
def brief_start():
    return Dokument("Elternbrief").absatz(" ".join(BRIEF))


@fertig(3)
def brief_fertig():
    d = Dokument("Elternbrief")
    d.absatz(BRIEF[0], ausrichtung="rechts")
    d.absatz(BRIEF[1], ausrichtung="mitte", nach=18, groesse=18, fett=True, farbe=ROT)
    d.absatz(BRIEF[2])
    d.absatz(BRIEF[3], zeile=1.5)
    for t in BRIEF[4:7]:
        d.absatz(t, liste="punkt", nach=2)
    d.absatz(BRIEF[7], zeile=1.5, vor=18, rahmen=(ROT, 1))
    d.absatz(BRIEF[8], vor=24)
    d.absatz(BRIEF[9])
    return d


# ---------- 4: Bastelanleitung (DIN 5008, Satzzeichen) ----------
STERN = [
    "Papierstern aus Butterbrottüten",
    "Der Stern sieht schwierig aus – und ist in zehn Minuten fertig!",
    "Das brauchst du:",
    "9 Butterbrottüten (weiß oder rot)",
    "Klebestift, Schere und Locher",
    f"ca.{NB}50{NB}cm Faden",
    "So geht es:",
    "Streiche auf jede Tüte ein „T“ aus Kleber und leg die nächste Tüte genau darauf.",
    f"Schneide die offene Seite zu einer Spitze, z.{NB}B. wie bei einem Hausdach.",
    "Falte den Stern auf und klebe Vorder- und Rückseite zusammen.",
    "Stanze ein Loch in eine Spitze und zieh den Faden durch.",
    "Tipp: Mit einer LED-Lichterkette leuchtet der Stern am Fenster.",
]
STERN_FALSCH = [
    STERN[0],
    "Der Stern sieht schwierig aus - und ist in zehn Minuten fertig !",
    STERN[2],
    "9 Butterbrottüten( weiß oder rot )",
    "Klebestift ,Schere und Locher",
    "ca.50cm Faden",
    STERN[6],
    "Streiche auf jede Tüte ein „ T “ aus Kleber und leg die nächste Tüte genau darauf.",
    "Schneide die offene Seite zu einer Spitze, z.B. wie bei einem Hausdach.",
    "Falte den Stern auf und klebe Vorder-und Rückseite zusammen.",
    STERN[10],
    "Tipp: Mit einer LED - Lichterkette leuchtet der Stern am Fenster.",
]


@start(4, "studio-04-bastelanleitung")
def stern_start():
    d = Dokument("Bastelanleitung")
    for t in STERN_FALSCH:
        d.absatz(t)
    return d


@fertig(4)
def stern_fertig():
    d = Dokument("Bastelanleitung", groesse=13)
    d.absatz(STERN[0], schrift="Georgia", groesse=30, fett=True, farbe=ROT, nach=10)
    d.absatz(STERN[1], groesse=15)
    for i, t in enumerate(STERN[2:11], 2):
        if i in (2, 6):
            d.absatz(t, fett=True, farbe=ROT, groesse=16, vor=14, nach=4)
        else:
            d.absatz(t, liste="punkt" if i < 6 else "nummer", nach=5)
    d.absatz(STERN[11], vor=16, rahmen=(ROT, 1.5))
    return d


# ---------- 5: Speisekarte (DIN 5008, Zahlen, Datum, Uhrzeit) ----------
SPEISEN = [
    ("Waffel mit Puderzucker", "2,00"),
    ("Waffel mit heißen Kirschen", "2,50"),
    ("Wiener Würstchen mit Semmel", "3,00"),
    (f"Kinderpunsch (0,2{NB}l)", "1,50"),
    (f"Glühwein (0,2{NB}l), nur für Erwachsene", "3,00"),
]


@start(5, "studio-05-speisekarte")
def karte_start():
    d = Dokument("Speisekarte der SMV", groesse=14)
    d.absatz("Speisekarte der SMV", groesse=28)
    d.absatz("Weihnachtsbazar am")
    d.absatz("Geöffnet von")
    d.tabelle(
        [[("Speisen und Getränke", dict(fett=True)), ("Preis", dict(fett=True))], *[["", ""]] * 5],
        [11.5, 4],
        hoehe=0.9,
        vaus="center",
        nach=0,
    )
    d.absatz("Pfand für jede Tasse:", vor=12)
    return d


@fertig(5)
def karte_fertig():
    d = Dokument("Speisekarte der SMV", groesse=15)
    d.absatz("Speisekarte der SMV", schrift="Georgia", groesse=36, fett=True, farbe=ROT, ausrichtung="mitte", nach=6)
    d.absatz(f"Weihnachtsbazar am 10.{NB}Dezember", ausrichtung="mitte", nach=2)
    d.absatz(f"Geöffnet von 16:00{NB}Uhr bis 19:00{NB}Uhr", ausrichtung="mitte", nach=18)
    w = dict(fett=True, farbe="FFFFFF", fuellung=ROT)
    d.tabelle(
        [[("Speisen und Getränke", w), ("Preis", {**w, "ausrichtung": "rechts"})]]
        + [[a, (f"{p}{NB}€", dict(ausrichtung="rechts"))] for a, p in SPEISEN],
        [12, 4],
        hoehe=1.15,
        vaus="center",
        nach=0,
    )
    d.absatz(f"Pfand für jede Tasse: 2,00{NB}€", vor=16, ausrichtung="mitte")
    return d


# ---------- 6: Standplan (Tabelle erstellen) ----------
STAENDE = [
    ("1", "5a", "Dosenwerfen", "Pausenhof"),
    ("2", "6b", "Sackhüpfen", "Wiese"),
    ("3", "7c", "Torwandschießen", "Wiese"),
    ("4", "8a", "Fotobox", "Aula"),
    ("5", "9b", "Obstspieße", "Pausenhof"),
    ("6", "6d", "Glücksrad", "Aula"),
]


@start(6, "studio-06-standplan")
def plan_start():
    d = Dokument("Standplan für das Sommerfest", groesse=14)
    d.absatz("Standplan für das Sommerfest", groesse=26, farbe=GRUEN, fett=True, nach=4)
    d.absatz(f"Freitag, 16.{NB}Juli, 14:00{NB}Uhr bis 18:00{NB}Uhr")
    d.absatz("")
    return d


@fertig(6)
def plan_fertig():
    d = Dokument("Standplan für das Sommerfest", groesse=14)
    d.absatz("Standplan für das Sommerfest", groesse=26, farbe=GRUEN, fett=True, nach=4)
    d.absatz(f"Freitag, 16.{NB}Juli, 14:00{NB}Uhr bis 18:00{NB}Uhr", nach=16)
    d.tabelle(
        [[(t, dict(fett=True)) for t in ("Stand", "Klasse", "Angebot", "Ort")], *map(list, STAENDE)],
        [2, 2.4, 6.8, 4.8],
        nach=0,
    )
    d.absatz("")
    return d


# ---------- 7: Schichtplan (Tabelle gestalten) ----------
SCHICHT = [
    ["Uhrzeit", "Torwand", "Kasse", "Preise"],
    ["14:00 bis 15:00", "Emre und Lina", "Paul", "Sofia"],
    ["15:00 bis 16:00", "Jonas und Mia", "Amira", "Ben"],
    ["16:00 bis 16:30", "Pause: Alle schauen das Programm auf der Bühne an", "", ""],
    ["16:30 bis 17:30", "Luis und Elif", "Hannah", "David"],
    ["17:30 bis 18:00", "Abbauen und aufräumen: alle", "", ""],
]


@start(7, "studio-07-schichtplan")
def schicht_start():
    d = Dokument("Schichtplan der Klasse 7c", groesse=12)
    d.tabelle([list(z) for z in SCHICHT], [4, 4, 4, 4], nach=0)
    d.absatz("")
    return d


@fertig(7)
def schicht_fertig():
    d = Dokument("Schichtplan der Klasse 7c", groesse=13)
    w = dict(fett=True, farbe="FFFFFF", fuellung=GRUEN, ausrichtung="mitte")
    h = dict(spannt=3, fuellung="DCEFD5")
    Z = [
        [("Torwandschießen, Klasse 7c", dict(spannt=4, fett=True, groesse=22, ausrichtung="mitte"))],
        [(t, w) for t in SCHICHT[0]],
        *[[(t, dict(fett=not i)) for i, t in enumerate(z)] for z in SCHICHT[1:3]],
        [(SCHICHT[3][0], dict(fett=True, fuellung="DCEFD5")), (SCHICHT[3][1], h)],
        [(t, dict(fett=not i)) for i, t in enumerate(SCHICHT[4])],
        [(SCHICHT[5][0], dict(fett=True, fuellung="DCEFD5")), (SCHICHT[5][1], h)],
    ]
    d.tabelle(Z, [4, 4.6, 3.7, 3.7], hoehe=1.3, aussen=2.25, vaus="center", nach=0)
    d.absatz("")
    return d


# ---------- 8: Standplakat (Bilder) ----------
PLAKAT = [
    "Torwandschießen",
    "Drei Schüsse unten, drei Schüsse oben: Wie oft triffst du?",
    "Ab zwei Treffern darfst du dir einen Preis aussuchen.",
    f"6{NB}Schüsse kosten 1,00{NB}€.",
    "Stand 3 auf der Wiese",
    "Klasse 7c",
]


@start(8, "studio-08-plakat")
def plakat_start():
    d = Dokument("Plakat Torwandschießen", groesse=20)
    for t in PLAKAT:
        d.absatz(t)
    return d


@fertig(8)
def plakat_fertig():
    d = Dokument("Plakat Torwandschießen", groesse=22, raender=(1.5, 2, 1.5, 2))
    d.absatz(d.bild_xml(B + "wimpel.png", 17, umbruch="obenunten", alt="Wimpelkette in Grün, Blau und Rot"), nach=0)
    d.absatz(PLAKAT[0], groesse=56, fett=True, farbe=GRUEN, ausrichtung="mitte", nach=18)
    d.absatz(
        d.bild_xml(
            B + "torwand-mit-rand.jpg",
            9.6,
            umbruch="quadrat",
            x=7.4,
            y=0.2,
            schnitt=(8.4, 13.4, 8.4, 13.4),
            alt="Torwand mit zwei Löchern, ein Fußball fliegt darauf zu",
        ),
        PLAKAT[1],
        nach=16,
    )
    d.absatz(PLAKAT[2], nach=16)
    d.absatz(PLAKAT[3], fett=True, nach=30)
    d.absatz(PLAKAT[4], groesse=36, fett=True, farbe=GRUEN, ausrichtung="mitte", vor=30, nach=4)
    d.absatz(PLAKAT[5], groesse=26, ausrichtung="mitte")
    return d


# ---------- 9: Lageplan (Formen) ----------
def gebaeude(d):
    g = dict(farbe="C9CDD1", textfarbe=None)
    return [
        d.form_xml(
            "rect", 16, 3.2, x=4.2, y=0.5, farbe="C9CDD1", linie="5A6672", text="Schulhaus", groesse=16, schrift=None
        ),
        d.form_xml("rect", 4.6, 8.4, x=0, y=5, farbe="C9CDD1", linie="5A6672", text="Turnhalle", groesse=16),
    ]


@start(9, "studio-09-lageplan")
def lage_start():
    d = Dokument("Lageplan für das Sommerfest", quer=True, raender=(2, 2, 1.5, 2))
    d.absatz("Lageplan für das Sommerfest", groesse=26, farbe=GRUEN, fett=True, nach=6)
    d.formen(*gebaeude(d))
    return d


@fertig(9)
def lage_fertig():
    d = Dokument("Lageplan für das Sommerfest", quer=True, raender=(2, 2, 1.5, 2))
    d.absatz("Lageplan für das Sommerfest", groesse=26, farbe=GRUEN, fett=True, nach=6)
    F = gebaeude(d)
    w = dict(textfarbe="FFFFFF")
    F.append(
        d.form_xml(
            "rect",
            6,
            3.6,
            x=5.6,
            y=7.4,
            farbe=BLAU,
            text=[("Bühne", dict(groesse=22, farbe="FFFFFF", fett=True))],
            vaus="b",
        )
    )
    F.append(d.form_xml("star5", 1.7, 1.7, x=7.75, y=7.7, farbe="FFC000"))
    for i in range(6):
        F.append(
            d.form_xml(
                "rect",
                1.8,
                1.8,
                x=13.4 + (i % 3) * 2.6,
                y=6.2 + (i // 3) * 4,
                farbe=GRUEN,
                text=[(str(i + 1), dict(groesse=20, farbe="FFFFFF", fett=True))],
            )
        )
    F.append(d.form_xml("mathPlus", 2.1, 2.1, x=21.9, y=1.1, farbe=ROT))
    F.append(d.form_xml("upArrow", 1.6, 2.4, x=11.4, y=12.2, farbe="17212B"))
    F.append(
        d.form_xml(
            "rect", 3, 1, x=13.1, y=12.9, text=[("Eingang", dict(groesse=16, ausrichtung="links"))], textfeld=True
        )
    )
    F.append(
        d.form_xml(
            "rect",
            4.9,
            4.6,
            x=20.8,
            y=6.1,
            text=[
                (t, dict(groesse=13, ausrichtung="links", nach=3, fett=not i))
                for i, t in enumerate(
                    ("Legende", "Blau: Bühne", "Grün: Stände 1 bis 6", "Rotes Kreuz: Erste Hilfe", "Pfeil: Eingang")
                )
            ],
            textfeld=True,
            vaus="t",
        )
    )
    d.formen(*F)
    return d


# ---------- 10: Programmheft (Kopf- und Fußzeile) ----------
HEFT = [
    ("Sommerfest", "Programmheft"),
    (
        "Willkommen",
        [
            "Wir laden Sie herzlich zu unserem Sommerfest ein. Alle Klassen von der 5. bis zur 9. Jahrgangsstufe haben einen Stand aufgebaut. Es gibt Spiele, Musik, Kunst und viel zu essen.",
            "Auf den nächsten Seiten finden Sie das Bühnenprogramm, eine Liste der Stände und wichtige Hinweise. Wir wünschen Ihnen einen schönen Nachmittag!",
        ],
    ),
    (
        "Auf der Bühne",
        [
            f"14:00{NB}Uhr Begrüßung durch die Schulleitung",
            f"14:30{NB}Uhr Tanzgruppe der 6.{NB}Klassen",
            f"15:15{NB}Uhr Modenschau der Textilgruppe",
            f"16:00{NB}Uhr Schulband",
            f"17:30{NB}Uhr Preisverleihung: Welcher Stand war der beste?",
            "Um Bühne, Licht und Ton kümmert sich das Technikteam mit Herrn Berglehner.",
        ],
    ),
    (
        "Gut zu wissen",
        [
            "Erste Hilfe: Die Schulsanitäter sind im Zimmer neben dem Sekretariat.",
            "Müll: Bitte trennen Sie Papier, Plastik und Restmüll. An jedem Stand stehen drei Behälter.",
            "Fotos: Bitte fragen Sie, bevor Sie andere Personen fotografieren oder Bilder weitergeben.",
            "Verkehrsmittel: Bitte kommen Sie möglichst zu Fuß, mit dem Fahrrad oder mit öffentlichen Verkehrsmitteln. Vor der Schule gibt es nur wenige Parkplätze.",
        ],
    ),
]


@start(10, "studio-10-programmheft")
def heft_start():
    d = Dokument("Programmheft Sommerfest", groesse=14)
    d.absatz(HEFT[0][0], groesse=48, fett=True, farbe=GRUEN, ausrichtung="mitte", vor=60, nach=6)
    d.absatz(HEFT[0][1], groesse=24, ausrichtung="mitte", nach=30)
    d.bild(B + "buehne.jpg", 14, ausrichtung="mitte", alt="Bühne mit bunten Scheinwerfern", nach=30)
    for titel, T in HEFT[1:]:
        d.absatz(titel, groesse=24, fett=True, farbe=GRUEN, nach=10, zusammen=True)
        for t in T:
            d.absatz(t)
    return d


@fertig(10)
def heft_fertig():
    d = Dokument("Programmheft Sommerfest", groesse=14, raender=(2.5, 2, 2, 2))
    d.absatz(HEFT[0][0], groesse=48, fett=True, farbe=GRUEN, ausrichtung="mitte", vor=60, nach=6)
    d.absatz(HEFT[0][1], groesse=24, ausrichtung="mitte", nach=30)
    d.bild(B + "buehne.jpg", 14, ausrichtung="mitte", alt="Bühne mit bunten Scheinwerfern", nach=30)
    for titel, T in HEFT[1:]:
        d.absatz("\f")
        d.absatz(titel, groesse=24, fett=True, farbe=GRUEN, nach=10, zusammen=True)
        for t in T:
            d.absatz(t)
    d.erste_anders = d.silben = True
    d.kopf("Sommerfest der Georg-Büchner-Realschule", ausrichtung="rechts", farbe=GRUEN)
    d.fuss(["Studio GBR, Mia\t\tSeite ", SEITE])
    d.kopf("", erste=True)
    d.fuss("", erste=True)
    return d


# ---------- 11: Plakat retten (Layout) ----------
FEST = [
    "Abschlussfest",
    "der 10. Klassen",
    f"Freitag, 23.{NB}Juli",
    f"Beginn: 17:00{NB}Uhr in der Aula",
    "Wir verleihen die Abschlussurkunden. Danach gibt es einen Sektempfang und Snacks. Das Technikteam baut dafür unsere größte Bühne auf.",
    "Eltern, Geschwister und Freunde sind herzlich eingeladen!",
]


@start(11, "studio-11-plakat")
def rettung_start():
    d = Dokument("Plakat Abschlussfest", raender=(1.5, 1.5, 1.5, 1.5))
    m = dict(ausrichtung="mitte")
    d.absatz("ABSCHLUSSFEST!!!!!!!", schrift="Comic Sans MS", groesse=30, farbe="FFFF00", unter=True, **m)
    d.absatz("der 10. Klassen", schrift="Courier New", groesse=30, farbe="FF00FF", **m)
    d.absatz("")
    d.absatz("")
    d.absatz(f"Freitag, 23.{NB}Juli", schrift="Times New Roman", groesse=10, farbe="808080", **m)
    d.absatz(f"Beginn: 17:00{NB}Uhr in der Aula", schrift="Arial", groesse=10, farbe="A6A6A6", **m)
    d.absatz("")
    d.absatz(d.bild_xml(B + "glaeser-pixel.jpg", 17, hoehe=4.2, alt="Zwei Gläser"), **m)
    d.absatz("")
    d.absatz(FEST[4].upper(), schrift="Impact", groesse=16, farbe="FF0000", kursiv=True, **m)
    d.absatz("")
    d.absatz(
        "Eltern, Geschwister und Freunde sind herzlich eingeladen!!!!!",
        schrift="Comic Sans MS",
        groesse=12,
        farbe="00FF00",
        unter=True,
        **m,
    )
    return d


@fertig(11)
def rettung_fertig():
    d = Dokument("Plakat Abschlussfest", raender=(2, 2, 2, 2), groesse=18)
    d.absatz(FEST[0], schrift="Georgia", groesse=62, fett=True, farbe=BLAU, nach=0)
    d.absatz(FEST[1], schrift="Georgia", groesse=34, farbe=BLAU, nach=20)
    d.bild(B + "glaeser.jpg", 17, alt="Zwei Gläser stoßen an", nach=20)
    d.absatz(FEST[2], schrift="Georgia", groesse=34, fett=True, nach=0)
    d.absatz(FEST[3], groesse=24, nach=16)
    d.absatz(FEST[4], nach=12, farbe="17212B")
    d.absatz(FEST[5], fett=True, farbe="17212B")
    return d


# ---------- 12: Festschrift (Korrekturhilfen) ----------
RUECKBLICK = [
    "Ein Schuljahr, drei Feste",
    "Rückblick für die Festschrift zum Abschlussfest",
    "Unser Schuljahr hatte drei Höhepunkte: den Weihnachtsbazar, das Sommerfest und das Abschlussfest. Zu jedem Fest hat das Studio GBR alles gestaltet, was gedruckt wurde.",
    "Beim Weihnachtsbazar verkauften die 5. Klassen selbst gebastelte Geschenke. Die SMV backte Waffeln, bis der Teig leer war. Der Duft zog durch das ganze Schulhaus.",
    "Zum Sommerfest bauten fast alle Klassen einen Stand auf. Am Torwandstand bildete sich eine lange Schlange. Auf der Bühne spielte die Schulband, und niemand wollte nach Hause gehen.",
    "Das größte Fest kommt zum Schluss. Beim Abschlussfest bekommen die 10. Klassen ihre Urkunden. Das Technikteam baut dafür die größte Bühne des Jahres auf. Wir wissen schon jetzt, dass wir das Abschlussfest nie vergessen werden.",
]
RUECKBLICK_FALSCH = [
    RUECKBLICK[0],
    "Rückblick für die Festschrift zum Abschlußfest",
    "Unser Schuljahr hatte drei Höhepunckte: den Weihnachtsbazar, das Sommerfest und das Abschlußfest. Zu jedem Fest hat das Studio GBR ales gestaltet, was gedruckt wurde.",
    "Beim Weihnachtsbazar verkauften die 5. Klassen selbst gebastelte Geschenke. Die SMV backte Wafeln, bis der Teig lehr war. Der Duft zog durch das ganze Schulhaus.",
    "Zum Sommerfest bauten fast alle Klassen einen Stand auf. Am Torwandstand bildete sich eine lange Schlange. Auf der Büne spielte die Schulband, und niemand wolte nach Hause gehen.",
    "Das größte Fest kommt zum Schluss. Beim Abschlußfest bekommen die 10. Klassen ihre Uhrkunden. Das Technikteam baut dafür die größte Bühne des Jahres auf. Wir wissen schon jetzt, das wir das Abschlußfest nie vergessen werden.",
]


@start(12, "studio-12-rueckblick")
def rueck_start():
    d = Dokument("Rückblick", groesse=13)
    for i, t in enumerate(RUECKBLICK_FALSCH):
        d.absatz(
            t,
            **(
                dict(groesse=24, fett=True, farbe=BLAU, nach=2)
                if not i
                else dict(kursiv=True, nach=14) if i == 1 else {}
            ),
        )
    return d


@fertig(12)
def rueck_fertig():
    d = Dokument("Rückblick", groesse=13)
    for i, t in enumerate(RUECKBLICK):
        d.absatz(
            t,
            **(
                dict(groesse=24, fett=True, farbe=BLAU, nach=2)
                if not i
                else dict(kursiv=True, nach=14) if i == 1 else {}
            ),
        )
    return d


# ---------- 13 und 14: Meisterstück Festprogramm ----------
ABLAUF = [
    ("16:30", "Einlass, Musik vom Technikteam", "Foyer"),
    ("17:00", "Begrüßung durch die Schulleitung", "Aula"),
    ("17:15", "Verleihung der Abschlussurkunden", "Aula"),
    ("18:30", "Pause: Gruppenfoto auf der Treppe", None),
    ("19:00", "Sektempfang und Snacks", "Pausenhof"),
    ("20:00", "Musik auf der großen Bühne", "Pausenhof"),
]


def programm(ganz):
    d = Dokument("Festprogramm", groesse=14, raender=(2.5, 2, 2, 2))
    d.absatz("Unser Abschlussfest", schrift="Georgia", groesse=40, fett=True, farbe=BLAU, ausrichtung="mitte", nach=4)
    d.absatz(f"Freitag, 23.{NB}Juli, ab 16:30{NB}Uhr", groesse=18, ausrichtung="mitte", nach=14)
    if ganz:
        d.bild(
            B + "schule.jpg",
            12.5,
            ausrichtung="mitte",
            nach=14,
            schnitt=(0, 12, 0, 8),
            alt="Unsere Schule mit dem roten Ahorn",
        )
    d.absatz(
        "Sechs Jahre sind geschafft! Wir feiern unsere Absolventinnen und Absolventen und laden alle Familien herzlich ein.",
        ausrichtung="mitte",
        nach=14,
    )
    w = dict(fett=True, farbe="FFFFFF", fuellung=BLAU, ausrichtung="mitte")
    Z = [
        [("So läuft der Abend ab", dict(spannt=3, fett=True, groesse=18, ausrichtung="mitte"))],
        [(t, w) for t in ("Uhrzeit", "Programm", "Ort")],
    ]
    for u, p, o in ABLAUF:
        hell = {} if o else dict(fuellung="DCEAF0")
        Z.append([(f"{u}{NB}Uhr", dict(fett=True, **hell))] + ([p, o] if o else [(p, dict(spannt=2, **hell))]))
    d.tabelle(Z, [3.4, 9.6, 4], hoehe=1, aussen=2.25, vaus="center", nach=0)
    if ganz:
        d.absatz(
            d.form_xml("star5", 3.4, 3.4, x=13.4, y=0.2, farbe=GOLD),
            "Eintritt frei!",
            groesse=20,
            fett=True,
            farbe=ROT,
            vor=22,
            ausrichtung="mitte",
        )
        d.kopf("Georg-Büchner-Realschule München", ausrichtung="mitte", groesse=16, farbe=BLAU, fett=True)
        d.fuss("Gestaltet im Studio GBR von Mia", ausrichtung="rechts")
    return d


@start(13, "studio-13-festprogramm")
def programm_start():
    d = Dokument("Festprogramm", groesse=14)
    d.absatz("Unser Abschlussfest")
    d.absatz("Freitag, 23.Juli, ab 16.30 Uhr")
    d.absatz(
        "Sechs Jahre sind geschafft ! Wir feiern unsere Absolventinnen und Absolventen und laden alle Familien herzlich ein."
    )
    return d


@fertig(13)
def programm_halb():
    return programm(False)


@start(14, "studio-14-festprogramm")
def programm_zwischen():
    return programm(False)


@fertig(14)
def programm_fertig():
    return programm(True)


# ---------- Umwandeln in Bilder ----------
def zu_bild(docx, ziel, breite=1000, seite=1):
    """Über LibreOffice zu PDF und dann zu JPG. Schriften wie Calibri werden durch gleich breite ersetzt."""
    buero = next(Path("/root/.claude/skills/synced").glob("*/docx/scripts/office/soffice.py"), None)
    befehl = [sys.executable, str(buero)] if buero else ["soffice"]
    subprocess.run(
        [*befehl, "--headless", "--convert-to", "pdf", "--outdir", str(docx.parent), str(docx)],
        check=True,
        capture_output=True,
    )
    pdf = docx.with_suffix(".pdf")
    subprocess.run(
        ["pdftoppm", "-jpeg", "-jpegopt", "quality=88", "-r", str(round(breite / 8.27)), str(pdf), str(ziel)],
        check=True,
    )


def main():
    nur = [int(x) for x in sys.argv[1:]] or sorted(FERTIG)
    MUSTER.mkdir(exist_ok=True)
    for n in nur:
        if n in START:
            name, bau = START[n]
            bau().speichere(f"word/{name}.docx")
        p = FERTIG[n]().speichere(MUSTER / f"fertig-{n:02}.docx")
        for alt in MUSTER.glob(f"seite-{n:02}-*.jpg"):
            alt.unlink()
        zu_bild(p, MUSTER / f"seite-{n:02}")
        S = sorted(MUSTER.glob(f"seite-{n:02}-*.jpg"))
        print(f"Stunde {n}: {len(S)} Seite{'n' if len(S) > 1 else ''}")


if __name__ == "__main__":
    main()

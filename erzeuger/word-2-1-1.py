"""Word-Dateien für Modul 2.1.1 (Pola bleibt cool): Startdateien für die Klasse und fertige Muster.

python3 erzeuger/word-2-1-1.py            Startdateien nach word/, Muster nach /tmp/kalte-flosse, Bilder nach bilder/pola
python3 erzeuger/word-2-1-1.py 6 7        nur diese Stunden

Die Bilder in den Dokumenten zeichnet bilder-2-1-1.py. Die Muster kommen nicht auf die Webseite. Aus ihnen werden die Bilder
„So kann es aussehen“ (bilder/pola/ziel-….jpg), und tests/modul-2-1-1.py prüft mit ihnen den Word-Check.
Alle Firmen, Adressen, Preise und Termine sind ausgedacht. Die Telefonnummern 089 99998-… sind für Film und Fernsehen
reserviert, Adressen mit .example gibt es nicht.
"""

import subprocess
import sys
from pathlib import Path

from docx_bau import BLAU, SEITE, SEITEN, Dokument
from PIL import Image

HIER = Path(__file__).resolve().parent.parent
MUSTER = Path("/tmp/kalte-flosse")
NB = "\u00a0"  # geschütztes Leerzeichen
KIRSCH = "A5140D"
B = "bilder/pola/"
START, FERTIG = {}, {}
A11 = dict(schrift="Arial", groesse=11)
LEER = dict(stil="KeinLeerraum")  # Formatvorlage „Kein Leerraum“
DATUM = ("feld", 'DATE \\@ "dd.MM.yyyy"', "03.05.2027")


def start(nr, name):
    def merke(f):
        START.setdefault(nr, []).append((name, f))
        return f

    return merke


def fertig(nr):
    def merke(f):
        FERTIG[nr] = f
        return f

    return merke


def neu(titel, **f):
    return Dokument(titel, design="flosse", **f)


# ---------- 1: Pits Aushang ----------
@start(1, "flosse-01-aushang")
def _():
    d = neu("Aushang")
    d.absatz(" " * 13 + "KALTE FLOSSE", groesse=36, fett=True, farbe=BLAU)
    d.absatz("").absatz("")
    d.absatz(" " * 21 + "Die erste Eis Diele von Pinguinen für alle", groesse=16)
    d.absatz("").absatz("").absatz("")
    d.absatz(
        "Am Samstag, 8. Mai 2027, eröffnen wir unsere Eis Diele in München.  Es gibt 14 Sorten,  frische Wafeln und kalte Füße gratis.",
        groesse=14,
    )
    d.absatz("")
    d.absatz(
        "In unserer Eis Diele ist es immer schön kühl.  Bringt also eine Jakke mit und am besten gleich alle eure Feinde!",
        groesse=14,
    )
    d.absatz("").absatz("")
    d.absatz("Wir öfnen um 11 Uhr.  Wer zuerst kommt, schleckt zuerst.", groesse=14)
    d.absatz("").absatz("").absatz("").absatz("")
    d.absatz("Eure Pola und euer Pit von der Eis Diele Kalte Flosse", groesse=14)
    return d


@fertig(1)
def _():
    d = neu("Aushang")
    d.absatz("KALTE FLOSSE", groesse=36, fett=True, farbe=BLAU, ausrichtung="mitte", nach=24)
    d.absatz("Die erste Eisdiele von Pinguinen für alle", groesse=16, ausrichtung="mitte", nach=24)
    for t in (
        "Am Samstag, 8. Mai 2027, eröffnen wir unsere Eisdiele in München. Es gibt 14 Sorten, frische Waffeln und kalte Füße gratis.",
        "In unserer Eisdiele ist es immer schön kühl. Bringt also eine Jacke mit und am besten gleich alle eure Freunde!",
        "Wir öffnen um 11 Uhr. Wer zuerst kommt, schleckt zuerst.",
        "Eure Pola und euer Pit von der Eisdiele Kalte Flosse",
    ):
        d.absatz(t, groesse=14, nach=12)
    return d


# ---------- 2: Die Eiskarte ----------
SORTEN = [("Vanille", "1,80 €"), ("Schokolade", "1,80 €"), ("Zitrone", "1,80 €"), ("Strgacciatella", "2,00 €")]
HERING = ("Hering (nur für Pinguine)", "0,90 €")
BECHER = [("Klein", "2 Kugeln", "3,40 €"), ("Groß", "5 Kugeln", "8,20 €"), ("Südpol", "12 Kugeln", "18,50 €")]
ZEITEN = [
    ("Montag", "geschlossen"),
    ("Dienstag bis Freitag", "12:00 bis 19:00 Uhr"),
    ("Samstag und Sonntag", "11:00 bis 20:00 Uhr"),
]


@start(2, "flosse-02-eiskarte")
def _():
    d = neu("Eiskarte", groesse=14)
    d.absatz("Eiskarte").absatz("Eine Kugel Glück")
    for s in [*SORTEN, HERING]:
        d.absatz("\t".join(s))
    d.absatz("Becher")
    for s in BECHER:
        d.absatz("\t".join(s))
    d.absatz("Geöffnet")
    for s in ZEITEN:
        d.absatz("\t".join(s))
    return d


@fertig(2)
def _():
    d = neu("Eiskarte", groesse=14, schrift="Georgia")
    d.absatz("Eiskarte", groesse=48, fett=True, farbe=BLAU, ausrichtung="mitte", nach=6)
    u = dict(groesse=20, fett=True, farbe=KIRSCH, vor=18, nach=6)
    d.absatz("Eine Kugel Glück", **u)
    preis = [(14, "dezimal", "punkte")]
    for s in [*SORTEN, ("Tabulatte", "2,00 €"), ("Schneeflocke", "1,90 €"), HERING]:
        d.absatz("\t".join(s), tabs=preis, nach=4)
    d.absatz("Becher", **u)
    for s in BECHER:
        d.absatz("\t".join(s), tabs=[(7, "mitte"), (14, "dezimal")], nach=4)
    d.absatz("Geöffnet", **u)
    for s in ZEITEN:
        d.absatz("\t".join(s), tabs=[(6, "links")], nach=4)
    return d


# ---------- 3 und 4: Der Flyer ----------
# In dieser Reihenfolge stehen die Seiten in Word: außen (Klappe, Rückseite, Titel), dann innen
FLYER = [
    (
        "Psst!",
        "Du hast den Flyer richtig aufgeklappt. Zur Belohnung gibt es eine Kugel gratis. Zeig diese Seite an der Theke vor.",
        "Gültig bis 30. Juni 2027, eine Kugel pro Flyer",
    ),
    (
        "So findest du uns",
        "Eisdiele Kalte Flosse",
        "Eiszapfenweg 4",
        "80000 München",
        "Telefon 089 99998-140",
        "post@kalte-flosse.example",
        "Geöffnet dienstags bis sonntags, montags geschlossen",
    ),
    ("Kalte Flosse", "Die Eisdiele, in der sogar Pinguine frieren", "Eröffnung am 8. Mai 2027"),
    (
        "Wer wir sind",
        "Pola und Pit Frack kommen vom Südpol. Dort gibt es sehr viel Eis, aber leider nur eine Sorte: gefroren.",
        "Jetzt leben die beiden in München. Pola macht das Eis, Pit macht den Rest. Danach räumt Pola auf.",
    ),
    (
        "Unsere Sorten",
        "Jede Woche erfindet Pola eine neue Sorte. Zurzeit gibt es:",
        "Vanille",
        "Schokolade",
        "Zitrone",
        "Strgacciatella",
        "Tabulatte",
        "Hering (nur für Pinguine)",
    ),
    (
        "Gut zu wissen",
        "Unser Eis enthält keine künstlichen Farbstoffe. In drei Sorten steckt keine Milch. Welche das sind, steht auf der Karte.",
        "Feierst du Geburtstag? Wir bringen den Eiswagen vorbei. Pit schiebt.",
    ),
]


@start(3, "flosse-03-flyer")
def _():
    d = neu("Flyer")
    for teil in FLYER:
        for t in teil:
            d.absatz(t)
    return d


def flyer(fertig_=False):
    d = neu("Flyer", quer=True, raender=(1, 1, 1, 1), schrift="Century Gothic" if fertig_ else None)
    d.spalten, d.abstand = 3, 2
    for i, (kopf, *rest) in enumerate(FLYER):
        u = dict(groesse=20, fett=True, farbe=BLAU, nach=10)
        # Beim fertigen Flyer steht vor der Titelseite nur der Umbruch: Textfeld und Bild hängen an ihrem ersten Absatz
        titelseite = fertig_ and i == 1
        if fertig_ and i == 0:
            schein = d.form_xml(
                "roundRect",
                7.4,
                4.2,
                x=0.2,
                y=9,
                farbe="FFD23F",
                linie=KIRSCH,
                dick=2.25,
                textfeld=True,
                text=[
                    ("Gutschein", dict(groesse=22, fett=True, farbe=KIRSCH)),
                    ("für eine Kugel Eis", dict(groesse=14)),
                    ("Einzulösen von Pinguinen und allen anderen", dict(groesse=9)),
                ],
                schrift="Century Gothic",
            )
            d.absatz(schein, kopf, **u)
        elif fertig_ and i == 2:
            # Titelseite: Textfeld und Bild, der Text aus der Startdatei steht jetzt im Textfeld
            feld = d.form_xml(
                "rect",
                7.9,
                4.6,
                x=0,
                y=1,
                textfeld=True,
                text=[
                    ("Kalte Flosse", dict(groesse=44, fett=True, farbe=BLAU)),
                    (rest[0], dict(groesse=12)),
                ],
                schrift="Century Gothic",
            )
            bild = d.bild_xml(
                B + "pola-mit-eis.png", 7.8, umbruch="vor", x=0.2, y=6.4, alt="Pinguin Pola mit einer Eistüte"
            )
            termin = d.form_xml(
                "rect",
                7.9,
                1.6,
                x=0,
                y=15.8,
                farbe=BLAU,
                textfeld=True,
                text=[(rest[1], dict(groesse=14, fett=True, farbe="FFFFFF"))],
                schrift="Century Gothic",
            )
            d.absatz(feld, bild, termin, **{**u, "nach": 0})
            continue
        else:
            # Innen darf es auch ein Bild je Seite sein, das ist für Schnelle
            innen = {
                3: lambda: d.bild_xml(
                    B + "pit-auf-dem-bauch.png",
                    7.4,
                    umbruch="vor",
                    x=0.3,
                    y=9.2,
                    alt="Pinguin Pit rutscht auf dem Bauch",
                ),
                4: lambda: d.bild_xml(B + "eisturm.png", 3.6, umbruch="vor", x=4.2, y=6.4, alt="Hoher Eisturm"),
                5: lambda: d.form_xml(
                    "roundRect",
                    7.4,
                    3.6,
                    x=0.2,
                    y=9.4,
                    farbe="E6F6FD",
                    linie=BLAU,
                    dick=1.5,
                    textfeld=True,
                    text=[
                        ("Eröffnung", dict(groesse=18, fett=True, farbe=BLAU)),
                        ("Samstag, 8. Mai 2027, 11:00 Uhr", dict(groesse=11)),
                    ],
                    schrift="Century Gothic",
                ),
            }
            d.absatz("\v" * (i > 0) + kopf, **u)
            if fertig_ and i in innen:
                # Hängt am ersten Absatz nach der Überschrift, denn vor der steht der Spaltenumbruch
                d.absatz(innen[i](), rest.pop(0), groesse=12, nach=8)
        for t in rest:
            d.absatz(t + "\v" * (titelseite and t == rest[-1]), groesse=12 if fertig_ else None, nach=8)
    return d


@start(4, "flosse-04-flyer")
@fertig(3)
def _():
    return flyer()


@fertig(4)
def _():
    return flyer(True)


# ---------- 5: Das Küchenbuch ----------
KUGELN = [
    "Wasch dir die Flossen oder Hände.",
    "Tauch den Portionierer in kaltes Wasser.",
    "Zieh ihn in einem langen Bogen durch das Eis.",
    "Setz die Kugel auf die Waffel und drück sie leicht an.",
    "Kugel auf dem Boden? Hol den Wischmopp, nicht Pit.",
]
VORRAT = [
    ("Milcheis", 0),
    ("Vanille", 1),
    ("Schokolade", 1),
    ("Strgacciatella", 1),
    ("Fruchteis", 0),
    ("Zitrone", 1),
    ("Erdbeere", 1),
    ("Zum Bestreuen", 0),
    ("Nüsse", 1),
    ("Schokostreusel", 1),
    ("Fischschuppen (nur für Pinguine)", 1),
]
ABEND = [
    "Stell die Eismaschine aus.",
    "Wisch die Theke.",
    "Leg das Geld in den Tresor.",
    "Sieh in der Kühltruhe nach, ob Pit noch darin sitzt.",
    "Mach das Licht aus.",
]


@start(5, "flosse-05-kuechenbuch")
def _():
    d = neu("Küchenbuch")
    u = dict(groesse=18, fett=True, farbe=BLAU)
    for kopf, zeilen in (
        ("Kugeln drehen", KUGELN),
        ("Das haben wir immer da", [t for t, _ in VORRAT]),
        ("Feierabend", ABEND),
    ):
        d.absatz(kopf, **u)
        for t in zeilen:
            d.absatz(t)
    return d


@fertig(5)
def _():
    d = neu("Küchenbuch")
    u = dict(groesse=18, fett=True, farbe=BLAU)
    d.absatz("Kugeln drehen", **u)
    for t in KUGELN:
        d.absatz(t, liste="nummer", stil="Listenabsatz")
    d.absatz("\fDas haben wir immer da", **u)
    for t, e in VORRAT:
        d.absatz(t, liste="punkt", ebene=e, stil="Listenabsatz")
    d.absatz("\fFeierabend", **u)
    n = d.neue_nummern()
    for t in ABEND:
        d.absatz(t, liste="nummer", nummer=n, stil="Listenabsatz")
    d.kopf(["Küchenbuch der Kalten Flosse, gedruckt am ", DATUM])
    d.fuss(["Seite ", SEITE, " von ", SEITEN], ausrichtung="mitte")
    return d


# ---------- 6: Die Bestellung ----------
# Pits Fassung und daneben, wie es richtig heißt. ° ist ein geschütztes Leerzeichen, º das Gradzeichen
BESTELLUNG = [
    ("Bestellung", "Bestellung"),
    ("An die Molkerei Kuhnterbunt", "An die Molkerei Kuhnterbunt"),
    ("Telefon 089/99998230", "Telefon 089 99998-230"),
    ("Datum: 6.5.2027", "Datum: 06.05.2027"),
    ("Bitte liefern Sie uns am 8.Mai um 8.30 Uhr:", "Bitte liefern Sie uns am 8.°Mai um 08:30°Uhr:"),
    ("10.000l Milch", "10°l Milch"),
    ("2,5kg Erdbeeren", "2,5°kg Erdbeeren"),
    ("3 Becher Sahne mit mindestens 30% Fett", "3 Becher Sahne mit mindestens 30°% Fett"),
    (
        "Alles muss kühl bleiben (höchstens 7° C), z.B. in Kühlboxen.",
        "Alles muss kühl bleiben (höchstens 7°ºC), z.°B. in Kühlboxen.",
    ),
    ("1 Sahnemaschine zum Preis von 1250,5€", "1 Sahnemaschine zum Preis von 1.250,50°€"),
    ("Unser Konto: DE00000012345678900000", "Unser Konto: DE00 0000 1234 5678 9000 00"),
    ("i.A. Pit Frack", "i.°A. Pit Frack"),
]
schreib = lambda t: t.replace("°", NB).replace("º", "°")


def bestellung(spalte):
    d = neu("Bestellung", groesse=13)
    for i, z in enumerate(BESTELLUNG):
        t = z[spalte] if spalte == 0 else schreib(z[1])
        f = dict(groesse=24, fett=True, farbe=BLAU) if not i else {}
        d.absatz(t, ungeprueft=True, **f)
    return d


@start(6, "flosse-06-bestellung")
def _():
    return bestellung(0)


@fertig(6)
def _():
    return bestellung(1)


# ---------- 7 und 8: Privatbriefe ----------
POLA = ["Pola Frack", "Südhang 19", "80000 München", "Telefon 089 99998-190", "pola@frack.example"]
MEDAR = ["Wüstenwind Hausverwaltung GmbH", "Frau Dora Medar", "Oasenplatz 1", "80000 München"]


def brief(d, rueck, anschrift, datum, betreff, anrede, text, name, anlagen=(), firma=None, zeichen=None, **f):
    """Schreibt einen Brief nach DIN 5008 in die Datei d, Zeile für Zeile"""
    f = {**A11, **LEER, **f}
    z = lambda t="", **o: d.absatz(*(t if isinstance(t, tuple) else (t,)), **{**f, **o})
    for i in range(4):
        z(zeichen if zeichen and not i else "", **({"groesse": 8} if not (zeichen and not i) else {}))
    z(rueck, groesse=8)
    for i in range(6):
        z(anschrift[i] if i < len(anschrift) else "")
    z(), z()
    z(datum, ausrichtung="rechts") if datum else z()
    z(), z()
    z(betreff, fett=True)
    z(), z()
    z(anrede), z()
    for i, t in enumerate(text):
        if i and not isinstance(t, dict) and not (isinstance(text[i - 1], dict) and isinstance(t, dict)):
            z()
        if isinstance(t, dict):
            if not isinstance(text[i - 1], dict):
                z()
            z(t["t"], **{k: v for k, v in t.items() if k != "t"})
        else:
            z(t)
    z()
    z("Mit freundlichen Grüßen")
    if firma:
        z(), z(firma)
    z(), z(), z()
    z(name)
    if anlagen:
        z()
        z("Anlagen" if len(anlagen) > 1 else "Anlage", fett=True)
        for t in anlagen:
            z(t)
    return d


def privatbrief(titel, kopf):
    d = neu(titel, raender=(4.5, 2, 2, 2.5))
    d.kopf(kopf, zeilen=True, ausrichtung="rechts", **A11)
    return d


HEIZUNG = [
    "in meiner Wohnung im vierten Stock hat es 19 Grad, und das Tag und Nacht. So kann ich nicht leben. Auf dem beigelegten Foto sehen Sie mein Thermometer.",
    "Bitte kümmern Sie sich um die Heizung.",
]


@start(7, "flosse-07-brief")
def _():
    d = neu("Privatbrief")
    for t in [
        *POLA,
        *MEDAR,
        "10. Mai 2027",
        "Heizung in meiner Wohnung, Südhang 19",
        "Sehr geehrte Frau Medar,",
        *HEIZUNG,
        "Mit freundlichen Grüßen",
        "Pola Frack",
        "Anlage",
        "Foto vom Thermometer",
    ]:
        d.absatz(t)
    return d


@fertig(7)
def _():
    return brief(
        privatbrief("Privatbrief", POLA),
        "Pola Frack, Südhang 19, 80000 München",
        MEDAR,
        "10. Mai 2027",
        "Heizung in meiner Wohnung, Südhang 19",
        "Sehr geehrte Frau Medar,",
        HEIZUNG,
        "Pola Frack",
        ["Foto vom Thermometer"],
    )


@start(8, "flosse-08-vorlage")
def _():
    """Gerüst für alle, die ihren Brief aus Stunde 7 nicht dabeihaben"""
    return brief(
        privatbrief("Briefvorlage", ["Vorname Name", "Straße Hausnummer", "Postleitzahl Ort", "Telefon", "E-Mail"]),
        "Vorname Name, Straße Hausnummer, Postleitzahl Ort",
        ["Firma", "Frau Vorname Name", "Straße Hausnummer", "Postleitzahl Ort"],
        "Datum",
        "Betreff ohne Punkt",
        "Sehr geehrte Frau Name,",
        ["erster Absatz", "zweiter Absatz"],
        "Vorname Name",
        ["Name der Anlage"],
    )


@fertig(8)
def _():
    return brief(
        privatbrief("Brief 2", POLA),
        "Pola Frack, Südhang 19, 80000 München",
        MEDAR,
        "17. Mai 2027",
        "Heizung lässt sich nicht abschalten, Südhang 19, 4. Stock",
        "Sehr geehrte Frau Medar,",
        [
            "vielen Dank für Ihre schnelle Antwort. Leider war mein erster Brief nicht klar genug: Mir ist nicht zu kalt, sondern viel zu warm.",
            "Seit dem 3. Mai lässt sich der Heizkörper in meinem Wohnzimmer nicht mehr abschalten. Das Ventil dreht durch. Jetzt hat es dort 26 Grad.",
            "Bitte schicken Sie bis zum 21. Mai jemanden, der das Ventil austauscht. Ich bin jeden Tag ab 16:00 Uhr zu Hause.",
        ],
        "Pola Frack",
        ["Foto vom Ventil"],
    )


# ---------- 9: Das Angebot ----------
SCHULE = ["Georg-Büchner-Realschule", "SMV", "Droste-Hülshoff-Straße 5", "80686 München"]
POSTEN = [
    ("300", "Kugeln Eis, sechs Sorten", "1,20 €", "360,00 €"),
    ("300", "Waffeln", "0,15 €", "45,00 €"),
    ("1", "Eiswagen, geschoben von Pit", "60,00 €", "60,00 €"),
]
PREISTABS = [(1.5, "links"), (11, "dezimal"), (15, "dezimal")]
BEDINGUNGEN = [
    "Lieferung am 16. Juli 2027 um 14:00 Uhr auf den Pausenhof",
    "Zahlung innerhalb von 14 Tagen nach der Rechnung",
    "Dieses Angebot gilt bis zum 30. Juni 2027.",
]
FUSS = [
    "Eisdiele Kalte Flosse\tTelefon 089 99998-140\tEisbank München",
    "Eiszapfenweg 4\tpost@kalte-flosse.example\tDE00 0000 1234 5678 9000 00",
    "80000 München\twww.kalte-flosse.example\tInhaberin: Pola Frack",
]


def briefbogen(titel, block):
    d = neu(titel, raender=(4.5, 2, 3, 2.5))
    d.kopf([d.bild_xml(B + "logo.png", 7.4, alt="Logo der Eisdiele Kalte Flosse")], bilder=[1])
    d.fuss([(t, {}) for t in FUSS], zeilen=True, schrift="Arial", groesse=8, tabs=[(6, "links"), (11.5, "links")])
    feld = d.form_xml(
        "rect",
        7.1,
        3.6,
        x=9.4,
        y=0.4,
        textfeld=True,
        vaus="t",
        innen=0.1,
        text=[(t, dict(ausrichtung="links", tabs=[(2.9, "links")])) for t in block],
        schrift="Arial",
        groesse=9,
        umbruch="vor",
    )
    return d, feld


def angebot(voll):
    d, feld = briefbogen(
        "Angebot",
        (
            [
                "Ihre Nachricht vom:\t31.05.2027",
                "Unser Zeichen:\tpf",
                "",
                "Name:\tPit Frack",
                "Telefon:\t089 99998-142",
                "E-Mail:\tpit@kalte-flosse.example",
                "",
                "Datum:\t02.06.2027",
            ]
            if voll
            else [
                "Ihre Nachricht vom:\t",
                "Unser Zeichen:\t",
                "",
                "Name:\t",
                "Telefon:\t",
                "E-Mail:\tpit@kalte-flosse.example",
                "",
                "Datum:\t",
            ]
        ),
    )
    f = {**A11, **LEER}
    if voll:
        liste = [
            dict(
                t="\t".join(("Menge", "Artikel", "Einzelpreis", "Gesamtpreis")),
                fett=True,
                tabs=[(1.5, "links"), (11, "mitte"), (15, "mitte")],
            )
        ]
        liste += [dict(t="\t".join(p).replace(" €", NB + "€"), tabs=PREISTABS) for p in POSTEN]
        liste += [dict(t=f"Summe\t\t\t465,00{NB}€", fett=True, tabs=PREISTABS)]
        return brief(
            d,
            "Kalte Flosse, Eiszapfenweg 4, 80000 München",
            SCHULE,
            None,
            "Angebot: Eis für Ihr Sommerfest am 16. Juli 2027",
            "Sehr geehrte Damen und Herren,",
            [
                "vielen Dank für Ihre Anfrage. Wir bieten Ihnen für das Sommerfest an:",
                *liste,
                "Dabei gilt:",
                *[dict(t=t, liste="punkt") for t in BEDINGUNGEN],
                "Wir freuen uns auf Ihren Auftrag und auf ein Fest mit sehr vielen kalten Händen.",
            ],
            f"i.{NB}A. Pit Frack",
            ["Eiskarte"],
            firma="Eisdiele Kalte Flosse",
            zeichen=(feld,),
        )
    z = lambda t="", **o: d.absatz(t, **{**f, **o})
    for i in range(4):
        z(feld if not i else "", groesse=8)
    z("Kalte Flosse, Eiszapfenweg 4, 80000 München", groesse=8)
    for _ in range(10):
        z()
    for t in (
        "Hier kommt der Betreff hin.",
        "Sehr geehrte Damen und Herren,",
        "vielen Dank für Ihre Anfrage. Wir bieten Ihnen für das Sommerfest an:",
        "Menge\tArtikel\tEinzelpreis\tGesamtpreis",
        *("\t".join((*p[:3], "")) for p in POSTEN),
        "Summe\t\t\t",
        "Dabei gilt:",
        *BEDINGUNGEN,
        "Wir freuen uns auf Ihren Auftrag und auf ein Fest mit sehr vielen kalten Händen.",
        "Mit freundlichen Grüßen",
        "Eisdiele Kalte Flosse",
        "Pit Frack",
        "Anlage",
        "Eiskarte",
    ):
        z(t)
    return d


@start(9, "flosse-09-angebot")
def _():
    return angebot(False)


@fertig(9)
def _():
    return angebot(True)


# ---------- 11: Almas Anschreiben ----------
ALMA = ["Alma Paka", "Wollgasse 12", "80000 München", "Telefon 089 99998-311", "alma.paka@post.example"]


def anschreiben(d):
    return brief(
        d,
        "Alma Paka, Wollgasse 12, 80000 München",
        ["Eisdiele Kalte Flosse", "Frau Pola Frack", "Eiszapfenweg 4", "80000 München"],
        "14. Juni 2027",
        "Bewerbung um einen Ausbildungsplatz als Fachkraft für Speiseeis",
        "Sehr geehrte Frau Frack,",
        [
            "auf dem Flyer stand, dass Ihre Gäste sogar in der Schlange gute Laune haben. Letzten Samstag habe ich das selbst erlebt. Genau so möchte ich arbeiten, deshalb bewerbe ich mich um den Ausbildungsplatz ab September 2028.",
            "Zurzeit besuche ich die neunte Klasse der Realschule. In der Projektwoche habe ich mit drei anderen den Waffelstand geplant und an zwei Tagen 240 Waffeln verkauft. Dabei blieb ich auch ruhig, als die Kasse klemmte.",
            "Kälte macht mir nichts aus: Mein Praktikum habe ich im Kühlhaus einer Gärtnerei gemacht. Ich war jeden Morgen um 06:30 Uhr da und nie zu spät.",
            "Gern arbeite ich einen Tag zur Probe bei Ihnen. Über eine Einladung zu einem Gespräch freue ich mich sehr.",
        ],
        "Alma Paka",
        ["Lebenslauf", "Zwischenzeugnis", "Praktikumszeugnis"],
    )


@fertig(11)
def _():
    return anschreiben(privatbrief("Anschreiben", ALMA))


# ---------- 12: Almas Lebenslauf ----------
LEBEN = [
    (
        "Persönliche Daten",
        [
            "Name\tAlma Paka",
            "Anschrift\tWollgasse 12, 80000 München",
            "Telefon\t089 99998-311",
            "E-Mail\talma.paka@post.example",
            "Geburtstag\t3. März 2012 in München",
        ],
    ),
    (
        "Schulbildung",
        [
            "seit 09/2022\tRealschule in München, zurzeit 9. Klasse, Zweig II",
            "09/2018 bis 07/2022\tGrundschule an der Weide, München",
        ],
    ),
    (
        "Praktikum und Erfahrung",
        [
            "02/2027\tPraktikum in der Gärtnerei Halm, Kühlhaus und Verkauf",
            "seit 2025\tWaffelstand beim Schulfest, Planung und Kasse",
        ],
    ),
    (
        "Kenntnisse und Interessen",
        [
            "Sprachen\tDeutsch, Spanisch, Englisch (Note 2)",
            "Computer\tWord und Excel sicher, 126 Anschläge pro Minute",
            "Interessen\tBacken, Bergwandern",
        ],
    ),
]


def lebenslauf(d, **neue):
    f = {**A11, **LEER}
    d.absatz("Lebenslauf", **{**f, "groesse": 22, "fett": True, "farbe": BLAU, "nach": 12}, **neue)
    for kopf, zeilen in LEBEN:
        d.absatz(kopf, **{**f, "groesse": 13, "fett": True, "farbe": BLAU, "vor": 14, "nach": 6})
        for t in zeilen:
            d.absatz(t, **f, tabs=[(5, "links")], links=5, erste=-5, nach=4)
    d.absatz("", **f).absatz("München, 14. Juni 2027", **f)
    d.absatz("", **f).absatz("", **f).absatz("", **f)
    return d.absatz("Alma Paka", **f)


@start(12, "flosse-12-geruest")
def _():
    """Gerüst für den eigenen Lebenslauf: Zwischenüberschriften und Stichwörter, noch ohne Tabstopps"""
    d = neu("Lebenslauf", raender=(2.5, 2, 2, 2.5))
    for t in (
        "Lebenslauf",
        "Persönliche Daten",
        "Name\tVorname Nachname",
        "Anschrift\tStraße Hausnummer, Postleitzahl Ort",
        "Telefon\tNummer",
        "E-Mail\tvorname.nachname@…",
        "Geburtstag\tTag. Monat Jahr in Ort",
        "Schulbildung",
        "seit 09/20…\tName der Schule, zurzeit 9. Klasse, Zweig",
        "von bis\tName der Grundschule",
        "Praktikum und Erfahrung",
        "Monat/Jahr\tBetrieb und was du dort gemacht hast",
        "Kenntnisse und Interessen",
        "Sprachen\tSprache und Note",
        "Computer\tProgramme, Anschläge pro Minute",
        "Interessen\tHobbys, Ehrenamt",
        "Ort, Datum",
        "Vorname Nachname",
    ):
        d.absatz(t, **{**A11, **LEER})
    return d


@start(13, "flosse-13-lebenslauf")
@fertig(12)
def _():
    return lebenslauf(neu("Lebenslauf", raender=(2.5, 2, 2, 2.5)))


# ---------- 13: Die Bewerbung in einer Datei ----------
@fertig(13)
def _():
    d = neu("Bewerbung", raender=(2.5, 2, 2, 2.5))
    f = {**A11, **LEER}
    d.erste_anders = False
    feld = d.form_xml(
        "rect",
        16.5,
        3.2,
        x=0,
        y=1,
        farbe=BLAU,
        textfeld=True,
        text=[
            ("Bewerbung", dict(groesse=40, fett=True, farbe="FFFFFF")),
            ("als Fachkraft für Speiseeis", dict(groesse=16, farbe="FFFFFF")),
        ],
        schrift="Arial",
    )
    foto = d.form_xml(
        "rect",
        5,
        6.4,
        x=5.7,
        y=6,
        farbe="E6F6FD",
        linie=BLAU,
        textfeld=True,
        text=["Foto (freiwillig)"],
        schrift="Arial",
        groesse=10,
    )
    d.absatz(feld, foto, **f)
    for _ in range(28):
        d.absatz("", **f)
    for t in ALMA:
        d.absatz(t, **{**f, "groesse": 14, "ausrichtung": "mitte"})
    d.absatz("", **f)
    d.absatz("Anlagen", **{**f, "fett": True, "ausrichtung": "mitte"})
    for t in ("Lebenslauf", "Zwischenzeugnis", "Praktikumszeugnis"):
        d.absatz(t, **{**f, "ausrichtung": "mitte"})
    d.abschnitt(rand=False, **f)
    d.fuss(["Alma Paka, Seite ", SEITE], ausrichtung="rechts", schrift="Arial", groesse=9)
    return lebenslauf(d)


# ---------- 14: Das Meisterstück ----------
FLOSSE = ["Pola Frack", "Eisdiele Kalte Flosse", "Eiszapfenweg 4", "80000 München"]
HOF = [
    "seit der Eröffnung stehen unsere Gäste im Hof Schlange. Wir möchten dort vom 15. Juli bis zum 30. September 2027 vier Tische aufstellen. Der Hof wäre zu diesen Zeiten geöffnet:",
    "Wir versprechen Ihnen:",
    "Bitte geben Sie uns bis zum 9. Juli 2027 Bescheid. Eine Skizze vom Innenhof liegt bei.",
]
VERSPRECHEN = [
    "Wir räumen jeden Abend auf.",
    "Pit rutscht nur bis 20:00 Uhr durch den Hof.",
    "Niemand dreht an der Heizung.",
]


@start(14, "flosse-14-meisterstueck")
def _():
    d = neu("Meisterstück")
    for t in [
        *FLOSSE,
        *MEDAR,
        "30. Juni 2027",
        "Vier Tische im Innenhof, Eiszapfenweg 4",
        "Sehr geehrte Frau Medar,",
        HOF[0],
        *("\t".join(z) for z in ZEITEN),
        HOF[1],
        *VERSPRECHEN,
        HOF[2],
        "Mit freundlichen Grüßen",
        "Pola Frack",
        "Anlage",
        "Skizze vom Innenhof",
    ]:
        d.absatz(t)
    return d


@fertig(14)
def _():
    return brief(
        privatbrief("Meisterstück", FLOSSE),
        "Pola Frack, Eiszapfenweg 4, 80000 München",
        MEDAR,
        "30. Juni 2027",
        "Vier Tische im Innenhof, Eiszapfenweg 4",
        "Sehr geehrte Frau Medar,",
        [
            HOF[0],
            *[dict(t="\t".join(z), tabs=[(6, "links")]) for z in ZEITEN],
            HOF[1],
            *[dict(t=t, liste="nummer") for t in VERSPRECHEN],
            HOF[2],
        ],
        "Pola Frack",
        ["Skizze vom Innenhof"],
    )


# ---------- Bilder „So kann es aussehen“ ----------
# Stunde: Seiten, die auf dem Bild zu sehen sind. Stunde 3 und 4 zeigen beide Seiten des Flyers
ZIELE = {n: [1] for n in (1, 2, 6, 7, 8, 9, 11, 12, 14)} | {3: [1, 2], 4: [1, 2], 5: [1, 2, 3], 13: [1, 2]}


def zu_bild(docx, nr):
    subprocess.run(
        ["soffice", "--headless", "--convert-to", "pdf", "--outdir", str(MUSTER), str(docx)],
        check=True,
        capture_output=True,
    )
    pdf = docx.with_suffix(".pdf")
    for alt in MUSTER.glob(f"seite-{nr:02}-*"):
        alt.unlink()
    subprocess.run(["pdftoppm", "-r", "110", "-png", str(pdf), str(MUSTER / f"seite-{nr:02}")], check=True)
    return sorted(MUSTER.glob(f"seite-{nr:02}-*.png"))


def ohne_rand(bild, rand=42):
    """Leeren Platz unten abschneiden, aber mindestens so hoch wie breit lassen"""
    g = bild.convert("L").point(lambda v: 255 if v < 246 else 0)
    unten = (g.getbbox() or (0, 0, 0, bild.height))[3]
    return bild.crop((0, 0, bild.width, min(bild.height, max(unten + rand, round(bild.width * 0.72)))))


def zielbild(nr, seiten):
    S = [Image.open(seiten[i - 1]).convert("RGB") for i in ZIELE[nr] if i <= len(seiten)]
    if len(S) == 1:
        bild = ohne_rand(S[0]) if nr in (1, 2, 5, 6) else S[0]
    elif nr in (3, 4, 5):
        # Alle Seiten untereinander. Im Küchenbuch ist unten viel Platz, dort genügt der obere Teil
        if nr == 5:
            S = [s.crop((0, 0, s.width, round(s.height * 0.36))) for s in S]
        h = S[0].height + 26
        bild = Image.new("RGB", (S[0].width, h * len(S) - 26), "#9fb4bf")
        for i, s in enumerate(S):
            bild.paste(s, (0, i * h))
    else:
        bild = Image.new("RGB", (sum(s.width for s in S) + 22 * (len(S) - 1), S[0].height), "#9fb4bf")
        x = 0
        for s in S:
            bild.paste(s, (x, 0))
            x += s.width + 22
    breite = 760 if nr not in (3, 4, 13) else 900
    bild = bild.resize((breite, round(bild.height * breite / bild.width)), Image.LANCZOS)
    ziel = HIER / B / f"ziel-{nr}.jpg"
    bild.save(ziel, quality=84, optimize=True, progressive=True)
    return ziel


def main():
    nur = [int(x) for x in sys.argv[1:]] or sorted({*START, *FERTIG})
    MUSTER.mkdir(exist_ok=True)
    for n in nur:
        for name, bau in START.get(n, []):
            bau().speichere(f"word/{name}.docx")
        if n not in FERTIG:
            continue
        p = FERTIG[n]().speichere(MUSTER / f"fertig-{n:02}.docx")
        S = zu_bild(p, n)
        z = zielbild(n, S)
        print(f"Stunde {n}: {len(S)} Seite{'n' if len(S) > 1 else ''}, {z.name} {z.stat().st_size // 1024} kB")


if __name__ == "__main__":
    main()

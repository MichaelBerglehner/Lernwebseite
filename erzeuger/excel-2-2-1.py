"""Excel-Dateien für Modul 2.2.1 (Wiebke ist unschuldig).

Aufruf im Ordner der Webseite: python3 erzeuger/excel-2-2-1.py           alle Dateien
                               python3 erzeuger/excel-2-2-1.py 04 09     nur diese Stunden

Startdateien: excel/wiebke-01-buffet.xlsx bis excel/wiebke-14-himbeereis.xlsx
Lösungen:     /tmp/wiebke/, nur für die Bilder (excelbilder-2-2-1.py) und die Tests (tests/modul-2-2-1.py)

Wer hier eine Zahl oder eine Zelle ändert, passt auch den Auftrag in inhalte/informatik/modul-2-2-1.js an.
"""

# ruff: noqa: E701
import datetime as dt
import os
import sys

from openpyxl.chart import BarChart, LineChart, PieChart, Reference
from openpyxl.formatting.rule import ColorScaleRule, FormulaRule, Rule
from openpyxl.styles.differential import DifferentialStyle

from excel_bau import *
from ort import SEITE

os.chdir(SEITE)
ORT = "/tmp/wiebke"
T = dt.time
wb_datei = lambda nr, name: datei(f"wiebke-{nr}-{name}", ORT)
HIN = "Gelbe Felder: Hier rechnest du."

GRUEN_F, ROT_F, GELB_F, BLAU_F = "C6EFCE", "FFC7CE", "FFEB9C", "BDD7EE"
regel = lambda f: DifferentialStyle(fill=fuell(f))


def diagramm(w, art, ziel, titel, werte, namen, x=None, y=None, legende=False, breite=15, hoehe=8):
    """art: saeule, balken, linie oder kreis. werte und namen: (Spalte, erste Zeile, letzte Zeile), die Überschrift liegt darüber"""
    c = {"saeule": BarChart, "balken": BarChart, "linie": LineChart, "kreis": PieChart}[art]()
    if art in ("saeule", "balken"):
        c.type = "col" if art == "saeule" else "bar"
    c.add_data(Reference(w, min_col=werte[0], min_row=werte[1] - 1, max_row=werte[2]), titles_from_data=True)
    c.set_categories(Reference(w, min_col=namen[0], min_row=namen[1], max_row=namen[2]))
    c.title = titel
    c.title.overlay = False
    c.roundedCorners = False
    c.width, c.height = breite, hoehe
    if not legende:
        c.legend = None
    if art != "kreis":
        c.x_axis.title, c.y_axis.title = x, y
        for a in (c.x_axis, c.y_axis):
            a.delete = False
            if a.title:
                a.title.overlay = False
        c.y_axis.scaling.min = 0
    w.add_chart(c, ziel)
    return c


# ---------------------------------------------------------------- Stunde 1
SPEISEN = [
    ("Schinkensemmel", 80, 71, 8, 2.5),
    ("Käsesemmel", 60, 48, 12, 2.2),
    ("Breze", 150, 143, 7, 1.2),
    ("Obstspieß", 90, 90, 0, 1.5),
    ("Kuchenstück", 120, 104, 16, 1.8),
    ("Kugel Eis", 300, 296, 4, 1.5),
    ("Limonade", 200, 176, 24, 2.0),
]


@wb_datei("01", "buffet")
def bau(d):
    b = d.blatt(
        "Buffet",
        "Beweisstück 1: Die Buffetliste",
        f"Sommerfest, 16. Juli 2027, Stand um 17 Uhr. {HIN}",
        [20, 12, 12, 12, 12, 12, 15],
    )
    b.kopf(4, ["Speise", "geliefert", "verkauft", "übrig", "fehlt", "Preis", "Einnahme"], hoch=24)
    for z, (n, g, v, u, p) in enumerate(SPEISEN, 5):
        b.zeile(z, [n, g, v, u, X(f"=B{z}-C{z}-D{z}")])
        b.zelle((z, 6), p, EURO)
        b.zelle((z, 7), X(f"=C{z}*F{z}"), EURO)
    b.zelle("A12", "Summe", fett=True)
    for s in "BCDE":
        b.zelle(f"{s}12", X(f"=SUM({s}5:{s}11)"), fett=True)
    b.zelle("G12", X("=SUM(G5:G11)"), EURO, fett=True)
    b.zelle("A14", "fehlt in Prozent")
    b.zelle("B14", X("=E12/B12", "0.0%"), "General")
    if d.fertig:
        diagramm(
            b.w,
            "saeule",
            "I4",
            "Mit Kugeln Eis wurde am meisten verdient",
            (7, 5, 11),
            (1, 5, 11),
            "Speise",
            "Einnahme",
        )
    b = d.blatt("Helferpreise", "Wer am Stand hilft, zahlt weniger", HIN, [20, 12, 14, 16])
    b.zelle("A3", "Rabatt für Helfer")
    b.zelle("B3", 0.2, "0%", BLAU)
    b.kopf(5, ["Speise", "Preis", "Ersparnis", "Helferpreis"], hoch=24)
    for z, (n, _, _, _, p) in enumerate(SPEISEN, 6):
        b.zelle((z, 1), n)
        b.zelle((z, 2), p, EURO)
        b.zelle((z, 3), X(f"=B{z}*$B$3"), EURO)
        b.zelle((z, 4), X(f"=B{z}-C{z}"), EURO)


# ---------------------------------------------------------------- Stunde 2
@wb_datei("02", "flugrechner")
def bau(d):
    b = d.blatt("Flugrechner", "Beweisstück 2: Der Flugrechner", f"Blaue Felder: Angaben. {HIN}", [38, 16, 30])
    b.kopf(4, ["Angaben", "Wert", "Einheit"], hoch=24)
    for z, L in enumerate(
        [
            ("Schinken auf der Semmel", 35, "g"),
            ("Wiebke trägt höchstens", 74, "mg je Flug"),
            ("Ein Flug dauert", 4, "Minuten, hin und zurück"),
        ],
        5,
    ):
        b.zeile(z, L)
    b.farbe("B5:B7", BLAU)
    b.kopf(9, ["Rechnung", "Ergebnis", "Einheit"], hoch=24)
    for z, (n, f, e) in enumerate(
        [
            ("Schinken in Milligramm", "=B5*1000", "mg"),
            ("Flüge, genau gerechnet", "=B10/B6", "Flüge"),
            ("Flüge, aufgerundet", "=ROUNDUP(B11,0)", "Flüge"),
            ("Dauer", "=B12*B7", "Minuten"),
            ("Dauer", "=B13/60", "Stunden"),
        ],
        10,
    ):
        b.zeile(z, [n, X(f), e])
    b.format("B11", "0.00").format("B14", "0.0")
    b.zelle("A16", "Flüge, alles in einer Formel")
    b.zelle("B16", X("=ROUNDUP(B5*1000/B6,0)"))
    b.zelle("C16", "Flüge")
    b = d.blatt("Andere Beute", "Wie oft müsste Wiebke fliegen?", HIN, [26, 18, 14])
    b.zelle("A3", "Wiebke trägt höchstens")
    b.zelle("B3", 74, '0\\ "mg"', BLAU)
    b.kopf(5, ["Beute", "Gewicht in mg", "Flüge"], hoch=24)
    for z, (n, g) in enumerate(
        [
            ("Stubenfliege", 12),
            ("Raupe", 60),
            ("Käsewürfel", 5000),
            ("Semmel ohne Schinken", 60000),
            ("Maßkrug", 1300000),
            ("Bierbank", 12000000),
        ],
        6,
    ):
        b.zelle((z, 1), n)
        b.zelle((z, 2), g, "#,##0")
        b.zelle((z, 3), X(f"=ROUNDUP(B{z}/$B$3,0)"), "#,##0")


# ---------------------------------------------------------------- Stunde 3
PROBEN = [
    ("Teller", 412.4), ("Teller", 388.75), ("Serviette", 96.2), ("Tischkante", 141.35), ("Bank links", 57.9), ("Bank rechts", "verweht"), ("Boden", 230.6),
    ("Boden", 187.15), ("Kies", "verweht"), ("Kies", 318.05), ("Kies", 276.4), ("Wiese", 164.8), ("Wiese", "verweht"), ("Hundedecke", None),
]  # fmt: skip


@wb_datei("03", "kruemel")
def bau(d):
    b = d.blatt(
        "Krümelwaage",
        "Beweisstück 3: Das Krümel-Gutachten",
        f"Alle Gewichte in Milligramm. {HIN}",
        [9, 18, 14, 4, 38, 14],
    )
    b.kopf(4, ["Probe", "Fundort", "Gewicht"], hoch=24)
    for z, (o, g) in enumerate(PROBEN, 5):
        b.zeile(z, [z - 4, o])
        b.zelle((z, 3), g)
    b.kopf(4, ["Auswertung", "Ergebnis"], 5)
    for z, (n, f) in enumerate(
        [
            ("Proben auf der Liste", "=COUNTA(B5:B18)"),
            ("Felder mit Eintrag beim Gewicht", "=COUNTA(C5:C18)"),
            ("davon wirklich gewogen", "=COUNT(C5:C18)"),
            ("vom Wind verweht", "=F6-F7"),
            ("schwerste Probe", "=MAX(C5:C18)"),
            ("leichteste Probe", "=MIN(C5:C18)"),
            ("Durchschnitt", "=AVERAGE(C5:C18)"),
            ("Durchschnitt, auf ganze mg gerundet", "=ROUND(AVERAGE(C5:C18),0)"),
            ("alle Krümel in g, eine Kommastelle", "=ROUND(SUM(C5:C18)/1000,1)"),
        ],
        5,
    ):
        b.zelle((z, 5), n)
        b.zelle((z, 6), X(f))


# ---------------------------------------------------------------- Stunde 4
ZEUGEN = [
    ("Mia, 5a", "Grillstand", "Hund", 12, 4), ("Jonas, 7b", "Torwand", "Wespe", 35, 1), ("Pola", "Eisstand", "Hund", 8, 5), ("Pit", "Eisstand", "nichts", 8, 1),
    ("Emre, 9d", "Bühne", "Hund", 20, 3), ("Lena, 6c", "Grillstand", "Krähe", 14, 2), ("Karl", "Bank", "nichts", 5, 2), ("Frieda", "Apfelbaum", "Hund", 6, 5),
    ("Ali, 8a", "Torwand", "Wespe", 32, 2), ("Nora, 10b", "Bühne", "nichts", 22, 3), ("Heinz", "Café", "Hund", 15, 4), ("Tom, 5c", "Grillstand", "Wespe", 11, 2),
    ("Sina, 7a", "Bühne", "Krähe", 24, 2), ("Gurrtrud", "Apfelbaum", "Hund", 7, 5), ("Luis, 9b", "Torwand", "Wespe", 30, 1), ("Ella", "Café", "nichts", 18, 4),
    ("Zoe, 6a", "Grillstand", "Hund", 13, 3), ("Paul, 8d", "Bühne", "Wespe", 26, 2), ("Amira, 10a", "Café", "Hund", 16, 4), ("Hari", "Apfelbaum", "Krähe", 9, 1),
    ("Edi", "Torwand", "nichts", 33, 3), ("Ida, 5b", "Grillstand", "Hund", 10, 4), ("Max, 7d", "Torwand", "Wespe", 29, 1), ("Pythia", "Bank", "Hund", 6, 5),
]  # fmt: skip


def zeugenliste(b, L=ZEUGEN, ab=5):
    b.kopf(ab - 1, ["Zeuge", "stand bei", "sah", "Abstand in m", "Punkte"], hoch=24)
    for z, r in enumerate(L, ab):
        b.zeile(z, r)


@wb_datei("04", "zeugen")
def bau(d):
    b = d.blatt(
        "Zeugen",
        "Beweisstück 4: 24 Zeugen",
        f"Punkte: So glaubwürdig ist die Aussage, 5 ist am besten. {HIN}",
        [14, 14, 12, 14, 10, 4, 24, 12, 12, 18],
    )
    zeugenliste(b)
    b.kopf(4, ["sah", "Zeugen", "Punkte", "Punkte je Zeuge"], 7)
    for z, n in enumerate(["Hund", "Wespe", "Krähe", "nichts"], 5):
        b.zelle((z, 7), n)
        b.zelle((z, 8), X(f"=COUNTIF($C$5:$C$28,G{z})"))
        b.zelle((z, 9), X(f"=SUMIF($C$5:$C$28,G{z},$E$5:$E$28)"))
        b.zelle((z, 10), X(f"=I{z}/H{z}"), "0.0")
    b.zelle("G9", "alle", fett=True)
    b.zelle("H9", X("=SUM(H5:H8)"), fett=True)
    b.zelle("I9", X("=SUM(I5:I8)"), fett=True)
    b.zelle("G11", "näher als 10 m")
    b.zelle("H11", X('=COUNTIF(D5:D28,"<10")'))
    b.zelle("G12", "mindestens 4 Punkte")
    b.zelle("H12", X('=COUNTIF(E5:E28,">=4")'))


# ---------------------------------------------------------------- Stunde 5
@wb_datei("05", "wenn")
def bau(d):
    b = d.blatt("Fundstücke", "Beweisstück 5: Was kann Wiebke tragen?", HIN, [26, 16, 16])
    b.zelle("A3", "Wiebke trägt höchstens")
    b.zelle("B3", 74, '0\\ "mg"', BLAU)
    b.kopf(5, ["Fundstück", "Gewicht in mg", "Urteil"], hoch=24)
    for z, (n, g) in enumerate(
        [
            ("Zuckerkorn", 1),
            ("Stubenfliege", 12),
            ("Brotkrümel", 18),
            ("Schinkenfaser", 42),
            ("Käsekrümel", 74),
            ("Kirschkern", 300),
            ("Serviette", 2500),
            ("Schinken", 35000),
            ("ganze Semmel", 95000),
        ],
        6,
    ):
        b.zelle((z, 1), n)
        b.zelle((z, 2), g, "#,##0")
        b.zelle((z, 3), X(f'=IF(B{z}<=$B$3,"tragbar","zu schwer")'))
    b = d.blatt("Steckbrief", "Welche Wespe ist Wiebke?", HIN, [26, 22, 22, 22, 20])
    b.kopf(4, ["Merkmal", "Feldwespe", "Deutsche Wespe", "Wiebke", "Wiebke ist wie die"], hoch=24)
    for z, L in enumerate(
        [
            ("Fühler", "orange", "schwarz", "orange"),
            ("Beine im Flug", "hängen herunter", "angezogen", "hängen herunter"),
            ("Körper", "schlank", "kräftig", "schlank"),
            ("Nest", "offen", "mit Hülle", "offen"),
            ("Volk", "klein", "sehr groß", "klein"),
            ("kommt an den Tisch", "nein", "ja", "nein"),
        ],
        5,
    ):
        b.zeile(z, [*L, X(f'=IF(D{z}=B{z},"Feldwespe","Deutsche Wespe")')])
    b.zelle("A12", "Treffer Feldwespe")
    b.zelle("B12", X('=COUNTIF(E5:E10,"Feldwespe")'))
    b.zelle("A13", "Ergebnis")
    b.zelle("B13", X('=IF(B12=6,"Feldwespe","unklar")'))


# ---------------------------------------------------------------- Stunde 6
BEUTE = [
    (22, 15),
    (31, 14),
    (18, 9),
    (25, 15),
    (34, 21),
    (12, 6),
    (29, 17),
    (38, 25),
    (21, 16),
    (27, 13),
    (33, 18),
    (30, 22),
]


@wb_datei("06", "beutebuch")
def bau(d):
    b = d.blatt("Beutebuch", "Beweisstück 6: Das Beutebuch", HIN, [16, 12, 12, 12, 14, 18, 14])
    b.zelle("A3", "Soll am Tag")
    b.zelle("B3", 40, '0\\ "Tiere"', BLAU)
    b.zelle("D3", "Nektar je Tier")
    b.zelle("E3", 0.5, '0.0\\ "Tropfen"', BLAU)
    b.kopf(
        5, ["Tag", "Fliegen", "Raupen", "Beute", "Soll geschafft?", "Nektar für alles über dem Soll", "Rekord"], hoch=40
    )
    for z, (f, r) in enumerate(BEUTE, 6):
        b.zelle((z, 1), dt.date(2027, 7, z - 5), "dd/mm/yyyy")
        b.zelle((z, 2), f)
        b.zelle((z, 3), r)
        b.zelle((z, 4), X(f"=B{z}+C{z}"))
        b.zelle((z, 5), X(f'=IF(D{z}>=$B$3,"ja","nein")'))
        b.zelle((z, 6), X(f"=IF(D{z}>$B$3,(D{z}-$B$3)*$E$3,0)"))
        b.zelle((z, 7), X(f'=IF(D{z}=MAX($D$6:$D$17),"Rekord","")'))
    b.zelle("A18", "Summe", fett=True)
    for s in "BCDF":
        b.zelle(f"{s}18", X(f"=SUM({s}6:{s}17)"), fett=True)


# ---------------------------------------------------------------- Stunde 7
FLUEGE = [
    ((11, 20), (11, 58)),
    ((12, 10), (12, 41)),
    ((13, 2), (14, 10)),
    ((14, 25), (14, 52)),
    ((15, 3), (15, 41)),
    ((15, 50), (16, 12)),
    ((16, 18), (16, 44)),
    ((16, 52), (17, 9)),
]


@wb_datei("07", "alibi")
def bau(d):
    b = d.blatt(
        "Flugbuch",
        "Beweisstück 7: Das Flugbuch",
        f"Schreibt die Wächterin am Nest. {HIN}",
        [16, 11, 11, 11, 14, 12, 12, 16],
    )
    b.zelle("A3", "Tatzeit")
    b.zelle("B3", T(16, 47), "hh:mm", BLAU)
    b.kopf(5, ["Flug", "ab", "zurück", "Dauer", "Dauer in Minuten", "schon weg?", "noch weg?", "um 16:47"], hoch=40)
    for z, (a, e) in enumerate(FLUEGE, 6):
        b.zelle((z, 1), z - 5)
        b.zelle((z, 2), T(*a), "hh:mm")
        b.zelle((z, 3), T(*e), "hh:mm")
        b.zelle((z, 4), X(f"=C{z}-B{z}"), "hh:mm")
        b.zelle((z, 5), X(f"=HOUR(D{z})*60+MINUTE(D{z})", "0"))
        b.zelle((z, 6), X(f"=IF(B{z}<=$B$3,1,0)"))
        b.zelle((z, 7), X(f"=IF(C{z}>$B$3,1,0)"))
        b.zelle((z, 8), X(f'=IF(F{z}+G{z}=2,"unterwegs","im Nest")'))
    b.zelle("A15", "Flugzeit am Tag", fett=True)
    b.zelle("D15", X("=SUM(D6:D13)"), "[h]:mm", fett=True)
    b.zelle("A16", "Alibi?", fett=True)
    b.zelle("D16", X('=IF(COUNTIF(H6:H13,"unterwegs")=0,"Alibi","kein Alibi")'), fett=True)


# ---------------------------------------------------------------- Stunde 8
ARTEN = [
    ("Rote Wespe", 14, 200, "im Boden", "nein"), ("Deutsche Wespe", 16, 7000, "in dunklen Höhlen", "ja"), ("Feldwespe", 15, 30, "offen, ohne Hülle", "nein"),
    ("Mittlere Wespe", 19, 200, "frei im Gebüsch", "nein"), ("Hornisse", 25, 700, "in Baumhöhlen", "nein"), ("Waldwespe", 15, 300, "frei, auch unterm Dach", "nein"),
    ("Gemeine Wespe", 14, 5000, "in dunklen Höhlen", "ja"), ("Norwegische Wespe", 15, 300, "frei im Gebüsch", "nein"), ("Sächsische Wespe", 15, 300, "frei, auch unterm Dach", "nein"),
]  # fmt: skip


@wb_datei("08", "kartei")
def bau(d):
    b = d.blatt(
        "Arten",
        "Beweisstück 8: Die Arten-Kartei",
        "Wespen, die in Völkern leben. Quellen: BUND, NABU",
        [22, 16, 16, 26, 16],
    )
    b.kopf(4, ["Art", "Größe bis (mm)", "Volk bis (Tiere)", "Nest", "am Kaffeetisch"], hoch=24)
    L = sorted(ARTEN, key=lambda r: (-r[2], r[0])) if d.fertig else ARTEN
    for z, r in enumerate(L, 5):
        b.zeile(z, r)
    b.format("C5:C13", "#,##0")
    b = d.blatt(
        "Zeugen", "Die Zeugen, neu geordnet", "Zuerst nach dem, was sie sahen. Dann nach Punkten.", [14, 14, 12, 14, 10]
    )
    zeugenliste(b, sorted(ZEUGEN, key=lambda r: (r[2].lower().replace("ä", "a"), -r[4])) if d.fertig else ZEUGEN)
    b = d.blatt(
        "Bücherkiste",
        "Amei räumt die Gerichtsbücherei auf",
        "Nach Regal, dann nach Autor, dann nach Jahr. Alles aufsteigend.",
        [30, 20, 10, 10],
    )
    b.kopf(4, ["Titel", "Autor", "Regal", "Jahr"], hoch=24)
    B = [
        ("Recht für Insekten", "Käfer, Hans", "B", 2019), ("Streifen im Wandel der Zeit", "Hummel, Ute", "A", 2021), ("Mein Leben als Zeuge", "Assel, Kurt", "C", 2016), ("Stachel und Strafe", "Käfer, Hans", "B", 2008),
        ("Wer zirpt, der lügt", "Grille, Gerti", "A", 2018), ("Spuren lesen für Anfänger", "Assel, Kurt", "B", 2012), ("Die Semmel in der Geschichte", "Motte, Rosa", "C", 2020), ("Kleines Flug-Einmaleins", "Hummel, Ute", "A", 2014),
    ]  # fmt: skip
    for z, r in enumerate(sorted(B, key=lambda r: (r[2], r[1], r[3])) if d.fertig else B, 5):
        b.zeile(z, r)


# ---------------------------------------------------------------- Stunde 9
SPUR = {
    "C5": 38,
    "D5": 26,
    "D6": 21,
    "E6": 24,
    "E7": 19,
    "F7": 22,
    "G7": 18,
    "G8": 17,
    "H8": 21,
    "H9": 16,
    "I9": 19,
    "I10": 15,
    "J10": 18,
    "J11": 20,
    "K11": 17,
    "K12": 19,
    "L12": 22,
    "L13": 27,
    "L14": 41,
}


def hofplan():
    import random

    z = random.Random(221)
    return {
        (r, s): SPUR.get(f"{'BCDEFGHIJKLM'[s - 2]}{r}", z.choice([0, 0, 0, 1, 1, 2, 3]))
        for r in range(4, 16)
        for s in range(2, 14)
    }


@wb_datei("09", "spur")
def bau(d):
    b = d.blatt(
        "Hofplan",
        "Beweisstück 9: Die Krümelspur",
        "Der Pausenhof in Quadratmetern. In jeder Zelle: Krümel auf dieser Fläche.",
        [4, *[6] * 12, 4, 26, 12],
    )
    for (r, s), v in hofplan().items():
        b.zelle((r, s), v, mitte=True)
    b.zelle("O5", "Beginn der Spur (Biertisch 7)")
    b.zelle("P5", "C5", mitte=True)
    b.zelle("O6", "Ende der Spur")
    b.zelle("P6", X("L14"), mitte=True)
    b.zelle("O7", "meiste Krümel in einer Zelle")
    b.zelle("P7", X("=MAX(B4:M15)"), mitte=True)
    b.w.column_dimensions["O"].width = 30
    if d.fertig:
        b.w.conditional_formatting.add(
            "B4:M15", ColorScaleRule(start_type="min", start_color="FFFFFF", end_type="max", end_color="F8696B")
        )
    b = d.blatt(
        "Ampel",
        "Wem glaubt das Gericht?",
        "Punkte ab 4 grün, bis 2 rot. Wer einen Hund sah, wird gelb.",
        [14, 14, 12, 14, 10],
    )
    zeugenliste(b)
    if d.fertig:
        w = b.w
        w.conditional_formatting.add(
            "E5:E28", Rule(type="cellIs", operator="greaterThanOrEqual", formula=["4"], dxf=regel(GRUEN_F))
        )
        w.conditional_formatting.add(
            "E5:E28", Rule(type="cellIs", operator="lessThanOrEqual", formula=["2"], dxf=regel(ROT_F))
        )
        w.conditional_formatting.add(
            "C5:C28", Rule(type="cellIs", operator="equal", formula=['"Hund"'], dxf=regel(GELB_F))
        )
    b = d.blatt(
        "Ganze Zeile",
        "Für Schnelle: Die ganze Zeile färben",
        "Alle Zeugen, die näher als 10 m standen, bekommen eine blaue Zeile.",
        [14, 14, 12, 14, 10],
    )
    zeugenliste(b)
    if d.fertig:
        b.w.conditional_formatting.add("A5:E28", FormulaRule(formula=["$D5<10"], fill=fuell(BLAU_F)))


# ---------------------------------------------------------------- Stunde 10
LABOR = [
    (1, dt.date(2027, 7, 16), T(16, 49), 2273.6, 0.4, 473, 3), (2, dt.date(2027, 7, 16), T(16, 55), 95000, -1.2, 12, -2), (3, dt.date(2027, 7, 17), T(9, 5), 74.1, 2.5, 1284, 5),
    (4, dt.date(2027, 7, 17), T(9, 30), 18.25, -0.3, 1, 0), (5, dt.date(2027, 7, 19), T(8, 10), 412.4, 1, 6, -4), (6, dt.date(2027, 7, 20), T(11, 45), 35000, 0, 10250, 4),
]  # fmt: skip
CODES = [
    '"Beweis "000',
    "ddd\\, dd/mm/",
    'hh:mm\\ "Uhr"',
    '#,##0.00\\ "mg"',
    '\\+0.0\\ "°C";\\-0.0\\ "°C";0.0\\ "°C"',
    '#,##0\\ "Flüge"',
    '0\\ "Punkte";[Red]\\-0\\ "Punkte"',
]


@wb_datei("10", "labor")
def bau(d):
    b = d.blatt(
        "Labor",
        "Beweisstück 10: Das Laborblatt",
        "Die Zahlen bleiben Zahlen. Nur ihr Aussehen ändert sich.",
        [15, 15, 14, 18, 16, 16, 16],
    )
    b.kopf(4, ["Nummer", "Tag", "Uhrzeit", "Gewicht", "Temperatur", "Flüge", "Punkte"], hoch=24)
    roh = ["General", "dd/mm/yyyy", "hh:mm", "General", "General", "General", "General"]
    for z, r in enumerate(LABOR, 5):
        for s, x in enumerate(r, 1):
            b.zelle((z, s), x, CODES[s - 1] if d.fertig else roh[s - 1], GELB)
    b = d.blatt("Versuch", "Warum nicht einfach dazutippen?", HIN, [24, 16, 16])
    b.kopf(4, ["", "Zahl mit Format", "alles getippt"], hoch=24)
    for z, n in enumerate(["Krümel 1", "Krümel 2"], 5):
        b.zelle((z, 1), n)
        b.zelle((z, 2), [18, 42][z - 5], '0\\ "mg"')
        b.zelle((z, 3), ["18 mg", "42 mg"][z - 5])
    b.zelle("A7", "zusammen")
    b.zelle("B7", X("=B5+B6"), '0\\ "mg"')
    b.zelle("C7", X("=C5+C6"))


# ---------------------------------------------------------------- Stunde 11
@wb_datei("11", "akte")
def bau(d):
    b = d.blatt(
        "Deckblatt" if d.fertig else "Tabelle1",
        "Beweisstück 11: Die Akte Wiebke",
        f"Das Deckblatt holt alles aus den anderen Blättern. {HIN}",
        [40, 16, 18, 18],
    )
    b.kopf(4, ["Ergebnis", "Wert"], hoch=24)
    for z, (n, f, o) in enumerate(
        [
            ("Flüge für den Schinken", "=Flüge!B8", "General"),
            ("Zeugen, die einen Hund sahen", "=Zeugen!B5", "General"),
            ("Zeugen, die eine Wespe sahen", "=Zeugen!B6", "General"),
            ("Krümel in g", "='Krümel Labor'!B9", "0.0"),
        ],
        5,
    ):
        b.zelle((z, 1), n)
        b.zelle((z, 2), X(f), o)
    b.kopf(10, ["Gerichtskosten", "Seiten", "Kopien", "Kosten"], hoch=24)
    for z, (n, s) in enumerate([("Flüge", 2), ("Zeugen", 9), ("Krümel Labor", 4), ("Fotos", 12)], 11):
        b.zelle((z, 1), n)
        b.zelle((z, 2), s)
        b.zelle((z, 3), X(f"=B{z}*Konstanten!$B$4"))
        b.zelle((z, 4), X(f"=C{z}*Konstanten!$B$5"), EURO)
    b.zelle("A15", "Summe", fett=True)
    b.zelle("D15", X("=SUM(D11:D14)"), EURO, fett=True)
    b = d.blatt("Flüge", "Flüge", None, [32, 14])
    for z, (n, f) in enumerate(
        [
            ("Schinken in mg", 35000),
            ("Wiebke trägt in mg", 74),
            ("Flüge, genau", "=B5/B6"),
            ("Flüge, aufgerundet", "=ROUNDUP(B7,0)"),
        ],
        5,
    ):
        b.zeile(z, [n, f])
    b.kopf(4, ["Rechnung", "Wert"])
    b.format("B5", "#,##0").format("B7", "0.00")
    b = d.blatt("Zeugen", "Zeugen", None, [20, 14, 14])
    b.kopf(4, ["sah", "Zeugen", "Punkte"])
    for z, r in enumerate([("Hund", 10, 42), ("Wespe", 6, 9), ("Krähe", 3, 5), ("nichts", 5, 13)], 5):
        b.zeile(z, r)
    b = d.blatt("Krümel Labor", "Krümel", None, [32, 14])
    b.kopf(4, ["Auswertung", "Wert"])
    for z, r in enumerate(
        [
            ("gewogene Proben", 10),
            ("schwerste Probe in mg", 412.4),
            ("leichteste Probe in mg", 57.9),
            ("alle Krümel in mg", 2273.6),
            ("alle Krümel in g", "=ROUND(B8/1000,1)"),
        ],
        5,
    ):
        b.zeile(z, r)
    b = d.blatt("Konstanten", "Konstanten", "Was hier steht, gilt für alle Blätter.", [32, 14])
    b.zelle("A4", "Kopien von jeder Seite")
    b.zelle("B4", 5, farbe=BLAU)
    b.zelle("A5", "Preis für eine Kopie")
    b.zelle("B5", 0.15, EURO, BLAU)


# ---------------------------------------------------------------- Stunde 12
@wb_datei("12", "bilder")
def bau(d):
    b = d.blatt(
        "Aussagen",
        "Beweisstück 12: Was sahen die Zeugen?",
        "Baue hier ein Säulendiagramm.",
        [18, 14, 4, 14, 14, 14, 14, 14],
    )
    b.kopf(4, ["sah", "Zeugen"], hoch=24)
    for z, r in enumerate([("Hund", 10), ("Wespe", 6), ("nichts", 5), ("Krähe", 3)], 5):
        b.zeile(z, r)
    if d.fertig:
        diagramm(
            b.w,
            "saeule",
            "D4",
            "Zehn von 24 Zeugen sahen einen Hund",
            (2, 5, 8),
            (1, 5, 8),
            "gesehen wurde",
            "Anzahl der Zeugen",
        )
    b = d.blatt(
        "Betrieb",
        "Wann war am Kuchentisch etwas los?",
        "Gezählt: Wespen in einer Minute. Baue hier ein Liniendiagramm.",
        [18, 14, 4, 14, 14, 14, 14, 14],
    )
    b.kopf(4, ["Uhrzeit", "Wespen"], hoch=24)
    for z, (h, n) in enumerate([(12, 2), (13, 3), (14, 6), (15, 9), (16, 11), (17, 8), (18, 4)], 5):
        b.zelle((z, 1), T(h, 0), "hh:mm")
        b.zelle((z, 2), n)
    if d.fertig:
        diagramm(
            b.w, "linie", "D4", "Am meisten los ist um 16 Uhr", (2, 5, 11), (1, 5, 11), "Uhrzeit", "Wespen pro Minute"
        )
    b = d.blatt(
        "Nahrung",
        "Was bekommen die Larven zu fressen?",
        "Für Schnelle: Baue ein Kreisdiagramm mit Prozentzahlen.",
        [18, 14, 4, 14, 14, 14, 14, 14],
    )
    b.kopf(4, ["Beute", "Tiere"], hoch=24)
    b.zeile(5, ("Fliegen", 320)).zeile(6, ("Raupen", 191))
    if d.fertig:
        diagramm(b.w, "kreis", "D4", "Fast zwei Drittel sind Fliegen", (2, 5, 6), (1, 5, 6), legende=True)


# ---------------------------------------------------------------- Stunde 13
VERDACHT = [
    ("Wiebke", "Feldwespe", 0.074, 3, "nein", "nein"), ("Zenzi", "Krähe", 60, 10, "ja", "ja"), ("Frieda", "Eichhörnchen", 150, 4, "nein", "ja"), ("Fritz", "Fuchs", 3000, 8, "ja", "nein"),
    ("Susi", "Schnecke", 5, 0.002, "nein", "ja"), ("Wastl", "Dackel", 900, 5, "ja", "ja"), ("Karl", "Murmeltier", 400, 2, "nein", "ja"), ("Pit", "Pinguin", 1500, 1.5, "nein", "ja"),
]  # fmt: skip


@wb_datei("13", "verdacht")
def bau(d):
    b = d.blatt(
        "Verdächtige",
        "Wer war es?",
        f"Jedes Kriterium gibt einen Punkt oder keinen. {HIN}",
        [12, 16, 13, 12, 12, 13, 11, 11, 11, 11, 10, 24],
    )
    b.kopf(
        4,
        [
            "Name",
            "Tier",
            "trägt (g)",
            "Tempo (m/s)",
            "mag Schinken",
            "war am Hof",
            "trägt es?",
            "schafft es?",
            "mag es?",
            "war da?",
            "Punkte",
            "Urteil",
        ],
        hoch=40,
    )
    L = VERDACHT
    punkte = lambda r: (r[2] >= 95) + (r[3] * 120 >= 18) + (r[4] == "ja") + (r[5] == "ja")
    if d.fertig:
        L = sorted(VERDACHT, key=lambda r: -punkte(r))
    for z, r in enumerate(L, 5):
        b.zeile(z, r)
        b.zelle((z, 7), X(f"=IF(C{z}>=Tat!$B$4,1,0)"), mitte=True)
        b.zelle((z, 8), X(f"=IF(D{z}*Tat!$B$5>=Tat!$B$6,1,0)"), mitte=True)
        b.zelle((z, 9), X(f'=IF(E{z}="ja",1,0)'), mitte=True)
        b.zelle((z, 10), X(f'=IF(F{z}="ja",1,0)'), mitte=True)
        b.zelle((z, 11), X(f"=SUM(G{z}:J{z})"), mitte=True, fett=True)
        b.zelle((z, 12), X(f'=IF(K{z}=4,"dringend verdächtig","frei")'))
    if d.fertig:
        b.w.conditional_formatting.add(
            "L5:L12", Rule(type="cellIs", operator="equal", formula=['"dringend verdächtig"'], dxf=regel(ROT_F))
        )
    b = d.blatt("Tat", "Was über die Tat bekannt ist", "Diese Werte gelten für alle Verdächtigen.", [38, 14, 14])
    for z, r in enumerate(
        [
            ("Semmel mit Schinken", 95, "g"),
            ("Zeit, bis es jemand merkte", 120, "s"),
            ("Weg bis hinter die Hecke", 18, "m"),
        ],
        4,
    ):
        b.zeile(z, r)
    b.farbe("B4:B6", BLAU)


# ---------------------------------------------------------------- Stunde 14
EIS = [
    ("Mia, 5a", "Himbeere", 2, T(14, 20), "ja"), ("Jonas, 7b", "Schoko", 1, T(14, 35), "ja"), ("Emre, 9d", "Himbeere", 3, T(14, 50), "nein"), ("Lena, 6c", "Zitrone", 2, T(15, 5), "ja"),
    ("Ali, 8a", "Himbeere", 1, T(15, 10), "ja"), ("Nora, 10b", "Schoko", 2, T(15, 25), "ja"), ("Tom, 5c", "Himbeere", 2, T(15, 40), "nein"), ("Sina, 7a", "Zitrone", 1, T(15, 45), "ja"),
    ("Luis, 9b", "Schoko", 3, T(16, 0), "ja"), ("Zoe, 6a", "Himbeere", 2, T(16, 15), "ja"), ("Paul, 8d", "Zitrone", 2, T(16, 30), "nein"), ("Amira, 10a", "Himbeere", 1, T(16, 40), "ja"),
]  # fmt: skip


@wb_datei("14", "himbeereis")
def bau(d):
    b = d.blatt("Verkauf", "Der Fall Himbeereis", f"Polas Liste vom Eisstand. {HIN}", [14, 14, 10, 12, 12, 14, 16])
    b.kopf(4, ["Gast", "Sorte", "Kugeln", "Uhrzeit", "bezahlt", "Preis", "offen"], hoch=24)
    L = sorted(EIS, key=lambda r: (r[1], -r[2])) if d.fertig else EIS
    for z, r in enumerate(L, 5):
        b.zeile(z, r)
        b.w.cell(z, 4).number_format = 'hh:mm\\ "Uhr"' if d.fertig else "hh:mm"
        b.zelle((z, 6), X(f"=C{z}*Angaben!$B$4"), EURO)
        b.zelle((z, 7), X(f'=IF(E{z}="ja",0,F{z})'), EURO)
    b.zelle("A17", "Summe", fett=True)
    b.zelle("F17", X("=SUM(F5:F16)"), EURO, fett=True)
    b.zelle("G17", X("=SUM(G5:G16)"), EURO, fett=True)
    if d.fertig:
        b.w.conditional_formatting.add(
            "E5:E16", Rule(type="cellIs", operator="equal", formula=['"nein"'], dxf=regel(ROT_F))
        )
    b = d.blatt("Auswertung" if d.fertig else "Tabelle2", "Was fehlt?", HIN, [18, 14, 16, 14, 18, 4, 12])
    b.kopf(4, ["Sorte", "verkauft", "aus der Wanne", "fehlt", "Urteil"], hoch=24)
    for z, (n, w) in enumerate([("Himbeere", 15), ("Schoko", 6), ("Zitrone", 5)], 5):
        b.zelle((z, 1), n)
        b.zelle((z, 2), X(f"=SUMIF(Verkauf!$B$5:$B$16,A{z},Verkauf!$C$5:$C$16)"))
        b.zelle((z, 3), w)
        b.zelle((z, 4), X(f"=C{z}-B{z}"))
        b.zelle((z, 5), X(f'=IF(D{z}>Angaben!$B$5,"Diebstahl","alles gut")'))
    if d.fertig:
        diagramm(b.w, "saeule", "A10", "Es fehlen vier Kugeln Himbeere", (4, 5, 7), (1, 5, 7), "Sorte", "Kugeln")
    b = d.blatt("Angaben", "Angaben", None, [36, 14])
    b.zelle("A4", "Preis für eine Kugel")
    b.zelle("B4", 1.5, EURO, BLAU)
    b.zelle("A5", "So viel darf beim Portionieren fehlen")
    b.zelle("B5", 1, '0\\ "Kugel"', BLAU)


if __name__ == "__main__":
    for p in schreibe(sys.argv[1:]):
        print(p)

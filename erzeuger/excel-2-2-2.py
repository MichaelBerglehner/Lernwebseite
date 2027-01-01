"""Excel-Dateien für Modul 2.2.2 (Hulda passt auf).

Aufruf im Ordner der Webseite: python3 erzeuger/excel-2-2-2.py           alle Dateien
                               python3 erzeuger/excel-2-2-2.py 04 09     nur diese Stunden

Startdateien: excel/hulda-01-material.xlsx bis excel/hulda-14-pruefung.xlsx
Lösungen:     /tmp/hulda/, nur für die Bilder (excelbilder.py) und die Tests (tests/modul-2-2-2.py)

Wer hier eine Zahl oder eine Zelle ändert, passt auch den Auftrag in inhalte/informatik/modul-2-2-2.js an.
"""

# ruff: noqa: E701
import datetime as dt
import os
import sys

from openpyxl.formatting.rule import FormulaRule
from openpyxl.worksheet.datavalidation import DataValidation

from excel_bau import *
from ort import SEITE

os.chdir(SEITE)
ORT = "/tmp/hulda"
T = lambda t: dt.time(*map(int, t.split(":")))
D = lambda t: dt.date(*reversed([int(x) for x in t.split(".")]))
nacht = lambda nr, name: datei(f"hulda-{nr}-{name}", ORT, farbe="F08A24", kopffarbe="FFD08A")
HIN = "Gelbe Felder: Hier rechnest du."
EIN = "FFFFFF"

GRUEN_F, ROT_F, GELB_F, ORANGE_F = "C6EFCE", "FFC7CE", "FFEB9C", "F8CBAD"


def bedingt(b, bereich, formel, farbe):
    b.w.conditional_formatting.add(bereich, FormulaRule(formula=[formel], fill=fuell(farbe)))


def pruefung(b, bereich, art, op=None, f1=None, f2=None, meldung=None, fehler=None, stil="stop"):
    """Datenüberprüfung. meldung und fehler: (Titel, Text)"""
    v = DataValidation(type=art, operator=op, formula1=f1, formula2=f2, allow_blank=True)
    if meldung:
        v.promptTitle, v.prompt, v.showInputMessage = *meldung, True
    v.showErrorMessage = True
    v.errorStyle = stil
    if fehler:
        v.errorTitle, v.error = fehler
    v.add(bereich)
    b.w.add_data_validation(v)


# ---------------------------------------------------------------- Stunde 1
MATERIAL = [
    ("Funkgerät", "Einlass", 6, 6, 24.9),
    ("Taschenlampe", "Einlass", 8, 5, 6.5),
    ("Stempelkissen", "Einlass", 2, 1, 3.2),
    ("Bändchen", "Einlass", 400, 360, 0.15),
    ("Warnweste", "Team", 6, 8, 5.9),
    ("Kanne Baumsaft", "Team", 4, 1, 4.8),
    ("Stuhl für Hulda", "Team", 1, 1, 19.0),
    ("Paar Ohrstöpsel", "Bühne", 300, 120, 0.1),
    ("Mikrofon", "Bühne", 3, 3, 39.0),
    ("Notenständer", "Bühne", 3, 2, 8.4),
]


@nacht("01", "material")
def bau(d):
    b = d.blatt(
        "Material",
        "Materialliste für das Leuchtfest",
        f"Samstag, 26. Juni 2027, 18:00 Uhr. {HIN}",
        [20, 12, 11, 11, 11, 13, 12, 13],
    )
    b.kopf(4, ["Gegenstand", "Bereich", "braucht", "da", "fehlt", "Meldung", "Preis", "Kosten"], hoch=24)
    for z, (n, o, s, i, p) in enumerate(MATERIAL, 5):
        b.zeile(z, [n, o, s, i, X(f"=IF(C{z}>D{z},C{z}-D{z},0)"), X(f'=IF(E{z}>0,"holen","ok")')])
        b.zelle((z, 7), p, EURO)
        b.zelle((z, 8), X(f"=E{z}*G{z}"), EURO)
    b.zelle("A15", "Summe", fett=True)
    b.zelle("H15", X("=SUM(H5:H14)"), EURO, fett=True)
    b.zelle("A17", "Wie oft „holen“?")
    b.zelle("B17", X('=COUNTIF(F5:F14,"holen")'))
    b.kopf(19, ["Bereich", "Kosten"])
    for z, n in enumerate(["Einlass", "Team", "Bühne"], 20):
        b.zelle((z, 1), n)
        b.zelle((z, 2), X(f"=SUMIF($B$5:$B$14,A{z},$H$5:$H$14)"), EURO)


# ---------------------------------------------------------------- Stunde 2
PROBE = [
    ("mit Hut", "ja", "ja", 12),
    ("mit Bart", "ja", "nein", 34),
    ("mit Hut und Bart", "nein", "ja", 8),
    ("als Falter", "ja", "ja", 40),
    ("als Zimmerpflanze", "nein", "nein", 55),
    ("als zwei Käfer", "ja", "ja", 31),
    ("rückwärts", "nein", "ja", 20),
    ("als Hannes", "ja", "ja", 30),
]


@nacht("02", "probe")
def bau(d):
    b = d.blatt(
        "Probe",
        "Einlassprobe: Hannes spielt alle Gäste",
        f"18:45 Uhr, das Tor ist noch zu. {HIN}",
        [22, 11, 16, 12, 14, 18, 13, 16, 17],
    )
    b.kopf(
        4,
        [
            "Hannes …",
            "Karte",
            "unterschrieben",
            "Länge in mm",
            "hat eine Karte",
            "hat unterschrieben",
            "darf rein",
            "bleibt draußen",
            "zur Kontrolle",
        ],
        hoch=40,
    )
    for z, (n, k, u, l) in enumerate(PROBE, 5):
        b.zeile(
            z,
            [
                n,
                k,
                u,
                l,
                X(f'=B{z}="ja"'),
                X(f'=C{z}="ja"'),
                X(f'=AND(B{z}="ja",C{z}="ja")'),
                X(f"=NOT(G{z})"),
                X(f'=OR(B{z}="nein",D{z}>30)'),
            ],
        )
        for s in range(5, 10):
            b.w.cell(z, s).alignment = Alignment(horizontal="center", vertical="center")
    b.zelle("A14", "Wie oft WAHR?", fett=True)
    for s in "EFGHI":
        b.zelle(f"{s}14", X(f"=COUNTIF({s}5:{s}12,TRUE)"), fett=True, mitte=True)


# ---------------------------------------------------------------- Stunde 3
SCHLANGE = [
    (1, "Leuchtgard", "Glühwürmchen", "ja", "ja", "Gast"),
    (2, "Falter Ego", "Falter", "ja", "nein", "VIP"),
    (3, "Grillhild", "Grille", "ja", "ja", "Band"),
    (4, "Pia Piek", "Mücke", "nein", "ja", "Gast"),
    (5, "Fiona", "Fledermaus", "ja", "nein", "Gast"),
    (6, "Blinkbert", "Glühwürmchen", "ja", "ja", "Gast"),
    (7, "Graf Ego", "Falter", "nein", "ja", "VIP"),
    (8, "Zirpelin", "Grille", "ja", "ja", "Band"),
    (9, "Unkas", "Kröte", "ja", "nein", "Gast"),
    (10, "Motte Karl-Otto", "Falter", "nein", "nein", "Gast"),
    (11, "Wiebke", "Wespe", "ja", "ja", "Gast"),
    (12, "Siegfried", "Siebenschläfer", "ja", "ja", "Gast"),
    (13, "Kröte Knete", "Kröte", "ja", "ja", "Team"),
    (14, "Egos Zwilling", "Falter", "ja", "ja", "VIP"),
]


@nacht("03", "einlass")
def bau(d):
    b = d.blatt(
        "Einlass",
        "Die Schlange am Tor",
        f"19:30 Uhr, das Tor geht auf. {HIN}",
        [8, 20, 18, 10, 17, 12, 13, 13, 18],
    )
    b.kopf(4, ["Platz", "Name", "Art", "Karte", "unterschrieben", "Liste", "Einlass", "Bereich", "Hinweis"], hoch=24)
    for z, L in enumerate(SCHLANGE, 5):
        b.zeile(
            z,
            [
                *L,
                X(f'=IF(AND(D{z}="ja",E{z}="ja"),"rein","draußen")'),
                X(f'=IF(OR(F{z}="Band",F{z}="VIP"),"Zelt","Wiese")'),
                X(f'=IF(AND(OR(C{z}="Fledermaus",C{z}="Kröte"),E{z}="nein"),"Hulda rufen!","")'),
            ],
        )
    b.zelle("B20", "dürfen rein")
    b.zelle("C20", X('=COUNTIF(G5:G18,"rein")'))
    b.zelle("B21", "bleiben draußen")
    b.zelle("C21", X('=COUNTIF(G5:G18,"draußen")'))
    if d.fertig:
        bedingt(b, "G5:G18", 'G5="rein"', GRUEN_F)
        bedingt(b, "G5:G18", 'G5="draußen"', ROT_F)


# ---------------------------------------------------------------- Stunde 4
TAGE = [
    ("Hulda", "Hornisse", 24),
    ("Hannes", "Hornisse", 9),
    ("Falter Ego", "Falter", 10),
    ("Leuchtgard", "Glühwürmchen", 6),
    ("Grillhild", "Grille", 31),
    ("Pia Piek", "Mücke", 3),
    ("Wiebke", "Wespe", 25),
    ("Zirpelin", "Grille", 28),
    ("Kuno", "Ohrwurm", 47),
    ("Amei", "Ameise", 19),
    ("Lampert", "Glühwürmchen", 4),
    ("Motte Karl-Otto", "Falter", 14),
    ("Unkas", "Kröte", 730),
    ("Kröte Knete", "Kröte", 2190),
]


@nacht("04", "baendchen")
def bau(d):
    b = d.blatt("Bändchen", "Wer darf wie lange bleiben?", f"Blaue Felder: die Regeln. {HIN}", [20, 18, 14, 14, 16])
    b.kopf(4, ["Regel", "Alter in Tagen", "Bändchen", "bleibt bis"])
    for z, L in enumerate(
        [
            ("jung: unter", 10, "gelb", "22 Uhr"),
            ("mittel: unter", 25, "orange", "0 Uhr"),
            ("sonst", None, "grün", "Schluss"),
        ],
        5,
    ):
        b.zeile(z, [x if x is not None else "" for x in L])
    b.farbe("B5:B6", BLAU)
    if d.fertig:
        b.w["B6"] = 24
    b.kopf(10, ["Name", "Art", "Tage alt", "Bändchen", "bleibt bis"], hoch=24)
    for z, L in enumerate(TAGE, 11):
        b.zeile(
            z,
            [
                *L,
                X(f'=IF(C{z}<$B$5,"gelb",IF(C{z}<$B$6,"orange","grün"))'),
                X(f'=IF(D{z}="gelb","22 Uhr",IF(D{z}="orange","0 Uhr","Schluss"))'),
            ],
        )
    b.kopf(26, ["Bändchen", "Anzahl"])
    for z, n in enumerate(["gelb", "orange", "grün"], 27):
        b.zelle((z, 1), n)
        b.zelle((z, 2), X(f"=COUNTIF($D$11:$D$24,A{z})"))
    if d.fertig:
        for w, f in (("gelb", GELB_F), ("orange", ORANGE_F), ("grün", GRUEN_F)):
            bedingt(b, "D11:D24", f'D11="{w}"', f)


# ---------------------------------------------------------------- Stunde 5
HUNGER = [
    ("Falter Ego", "Falter"),
    ("Grillhild", "Grille"),
    ("Pia Piek", "Mücke"),
    ("Leuchtgard", "Glühwürmchen"),
    ("Hedwig", "Hornisse"),
    ("Motte Karl-Otto", "Falter"),
    ("Zirpelin", "Grille"),
    ("Hannes", "Hornisse"),
    ("Blinkbert", "Glühwürmchen"),
    ("Siegfried", "Siebenschläfer"),
    ("Hertha", "Hornisse"),
    ("Mückolaus", "Mücke"),
]
ZETTEL = [(1, "N"), (2, "S"), (3, "N"), (4, "B"), (5, "O"), (6, "X"), (7, "S"), (8, "O"), (9, "B"), (10, "N")]


@nacht("05", "essen")
def bau(d):
    b = d.blatt("Theke", "Wer bekommt was?", f"21:00 Uhr, alle haben Hunger. {HIN}", [20, 18, 16, 4, 16, 14])
    b.kopf(4, ["Gast", "Art", "Essen"], hoch=24)
    for z, (n, a) in enumerate(HUNGER, 5):
        b.zeile(
            z,
            [
                n,
                a,
                X(
                    f'=IF(B{z}="Falter","Nektar",IF(B{z}="Grille","Salat",IF(B{z}="Mücke","Obstsaft",'
                    f'IF(B{z}="Hornisse","Baumsaft","Wasser"))))'
                ),
            ],
        )
    b.kopf(4, ["Essen", "Portionen"], s=5)
    for z, n in enumerate(["Nektar", "Salat", "Obstsaft", "Baumsaft", "Wasser"], 5):
        b.zelle((z, 5), n)
        b.zelle((z, 6), X(f"=COUNTIF($C$5:$C$16,E{z})"))
    b = d.blatt("Kürzel", "Hannes schreibt nur Buchstaben auf", f"N, S, O oder B. {HIN}", [14, 12, 18])
    b.kopf(4, ["Bestellung", "Zettel", "heißt"], hoch=24)
    for z, (n, k) in enumerate(ZETTEL, 5):
        b.zelle((z, 1), n)
        b.zelle((z, 2), k, mitte=True)
        b.zelle(
            (z, 3),
            X(
                f'=_xlfn.IFS(B{z}="N","Nektar",B{z}="S","Salat",B{z}="O","Obstsaft",B{z}="B","Baumsaft",TRUE,"nachfragen")'
            ),
            mitte=True,
        )


# ---------------------------------------------------------------- Stunde 6: dieselbe Kartei brauchen auch 13 und 14
KARTEI = [
    (101, "Leuchtgard", "Glühwürmchen", 6, 1),
    (102, "Falter Ego", "Falter", 10, 9),
    (103, "Grillhild", "Grille", 31, 9),
    (105, "Fiona", "Fledermaus", 900, 4),
    (106, "Blinkbert", "Glühwürmchen", 7, 1),
    (108, "Zirpelin", "Grille", 28, 9),
    (109, "Unkas", "Kröte", 730, 5),
    (111, "Wiebke", "Wespe", 25, 3),
    (112, "Siegfried", "Siebenschläfer", 400, 7),
    (114, "Motte Karl-Otto", "Falter", 14, 2),
    (115, "Pia Piek", "Mücke", 3, 6),
    (117, "Mückolaus", "Mücke", 5, 6),
    (118, "Flo", "Faultier", 5475, 8),
    (119, "Kuno", "Ohrwurm", 47, 3),
    (121, "Amei", "Ameise", 19, 3),
    (122, "Glanziska", "Glühwürmchen", 5, 1),
    (124, "Lampert", "Glühwürmchen", 4, 1),
    (125, "Kaspar Kauz", "Waldkauz", 1100, 7),
    (126, "Stachelhans", "Igel", 820, 5),
    (128, "Brummhilde", "Maikäfer", 21, 2),
    (129, "Neonhard", "Glühwürmchen", 8, 1),
    (131, "Zenzi", "Wespe", 18, 3),
    (132, "Libby Bell", "Libelle", 33, 4),
    (133, "Flatterina", "Falter", 9, 2),
    (135, "Scheinrich", "Glühwürmchen", 6, 1),
    (136, "Hopsbert", "Heuschrecke", 29, 2),
    (138, "Mats Marder", "Marder", 640, 7),
    (139, "Wattilda", "Glühwürmchen", 7, 1),
    (140, "Karla Kröte", "Kröte", 1500, 5),
    (142, "Sirrena", "Mücke", 4, 6),
]


def kartei(d, name="Kartei"):
    b = d.blatt(name, "Die Gästekartei", "Nicht ändern. Hier schlägt Excel nach.", [8, 20, 18, 12, 9])
    b.kopf(4, ["Nr.", "Name", "Art", "Tage alt", "Tisch"], hoch=24)
    for z, L in enumerate(KARTEI, 5):
        b.zeile(z, L)
    return b


WARTE = [132, 105, 177, 126, 101, 190, 138]


@nacht("06", "kartei")
def bau(d):
    b = d.blatt("Schalter", "Der Schalter: Nummer rein, Name raus", HIN, [20, 20, 18, 12, 18])
    b.zelle("A4", "Kartennummer", fett=True)
    b.zelle("B4", 118 if d.fertig else 101, farbe=BLAU, fett=True)
    for z, (n, s) in enumerate([("Name", 2), ("Art", 3), ("Tisch", 5)], 5):
        b.zelle((z, 1), n)
        b.zelle((z, 2), X(f"=VLOOKUP($B$4,Kartei!$A$5:$E$34,{s},FALSE)"))
    b.text("A10", "Die Schlange vor dem Tor", 13, "11181B", True)
    b.kopf(11, ["Nummer", "Name", "Art", "Tisch"], hoch=24)
    for z, n in enumerate(WARTE, 12):
        b.zelle((z, 1), n)
        b.zelle((z, 2), X(f'=IFERROR(VLOOKUP(A{z},Kartei!$A$5:$E$34,2,FALSE),"gefälscht!")'))
        b.zelle((z, 3), X(f'=IFERROR(VLOOKUP(A{z},Kartei!$A$5:$E$34,3,FALSE),"")'))
        b.zelle((z, 4), X(f'=IFERROR(VLOOKUP(A{z},Kartei!$A$5:$E$34,5,FALSE),"")'))
    kartei(d)
    b = d.blatt(
        "Bändchen", "Bändchen ohne WENN", f"Die kleine Tabelle ersetzt das WENN von Stunde 4. {HIN}", [20, 14, 14]
    )
    b.kopf(4, ["ab … Tagen", "Bändchen"])
    for z, L in enumerate([(0, "gelb"), (10, "orange"), (25, "grün")], 5):
        b.zeile(z, L)
    b.farbe("A5:B7", BLAU)
    b.kopf(10, ["Name", "Tage alt", "Bändchen"], hoch=24)
    for z, (n, _, t) in enumerate(TAGE[:9], 11):
        b.zeile(z, [n, t, X(f"=VLOOKUP(B{z},$A$5:$B$7,2,TRUE)")])


# ---------------------------------------------------------------- Stunde 7
@nacht("07", "anmeldung")
def bau(d):
    b = d.blatt(
        "Anmeldung",
        "Anmeldung für die Gruppen",
        "Weiße Felder: Hier tippt Hannes. Leider.",
        [22, 18, 13, 13, 15, 13, 4, 18],
    )
    b.kopf(4, ["Gruppe", "Art", "Gäste", "Ankunft", "Kartencode", "bezahlt"], hoch=24)
    L = {5: ["Zirp Hop", "Grille", 5, T("19:40"), "LF103", 12.5]}
    if d.fertig:
        L[6] = ["Die Brummer", "Käfer", 4, T("22:50"), "LF147", 10]
    for z in range(5, 15):
        for s in range(1, 7):
            b.zelle((z, s), L[z][s - 1] if z in L else None)
        b.format(f"D{z}", "hh:mm").format(f"F{z}", EURO)
        for s in "ABE":
            b.w[f"{s}{z}"].alignment = Alignment(horizontal="left", vertical="center", indent=1)
    b.kopf(4, ["Arten"], s=8)
    for z, n in enumerate(["Falter", "Glühwürmchen", "Grille", "Käfer", "Kröte", "Mücke"], 5):
        b.zelle((z, 8), n)
    b.farbe("H5:H10", BLAU)
    if d.fertig:
        pruefung(
            b,
            "C5:C14",
            "whole",
            "between",
            "1",
            "6",
            ("Gäste", "Eine ganze Zahl von 1 bis 6."),
            ("Halt!", "Eine Gruppe hat 1 bis 6 Gäste. Tippe eine ganze Zahl."),
        )
        pruefung(b, "B5:B14", "list", None, "$H$5:$H$10")
        pruefung(b, "D5:D14", "time", "between", "0.75", str(1439 / 1440))
        pruefung(b, "E5:E14", "textLength", "equal", "5")
        pruefung(b, "A5:A14", "custom", None, "COUNTIF($A$5:$A$14,A5)=1")
        pruefung(
            b,
            "F5:F14",
            "decimal",
            "greaterThanOrEqual",
            "0",
            fehler=("Moment!", "Weniger als 0 €? Bitte prüfen."),
            stil="warning",
        )


# ---------------------------------------------------------------- Stunde 8
@nacht("08", "kasse")
def bau(d):
    b = d.blatt(
        "Kasse", "Kasse am Tor", "Gelbe Felder: Hier tippt Hannes. Alles andere geht ihn nichts an.", [22, 14, 14, 16]
    )
    b.kopf(4, ["Bändchen", "Anzahl", "Preis", "Betrag"], hoch=24)
    for z, (n, a, p) in enumerate([("gelb", 4, 1.5), ("orange", 2, 2.5), ("grün", 5 if d.fertig else 3, 4.0)], 5):
        b.zelle((z, 1), n)
        b.zelle((z, 2), a, farbe=GELB)
        b.zelle((z, 3), p, EURO)
        b.zelle((z, 4), f"=B{z}*C{z}", EURO)
    b.zelle("A8", "Gruppe ab 8 Gästen")
    b.zelle("C8", 0.1, "0%")
    b.zelle("D8", "=IF(SUM(B5:B7)>=8,-SUM(D5:D7)*C8,0)", EURO)
    b.zelle("A9", "zu zahlen", fett=True)
    b.zelle("D9", "=SUM(D5:D8)", EURO, fett=True)
    b.zelle("A11", "gegeben")
    b.zelle("D11", 30, EURO, farbe=GELB)
    b.zelle("A12", "zurück", fett=True)
    b.zelle("D12", '=IF(D11<D9,"zu wenig",D11-D9)', EURO, fett=True, mitte=False)
    if d.fertig:
        b.frei("B5:B7").frei("D11")
        for a in ("D5", "D6", "D7", "D8", "D9", "D12"):
            b.w[a].protection = Protection(locked=True, hidden=True)
        b.w.protection.sheet = True
        d.wb.security.lockStructure = True
    b = d.blatt("Preise", "Preisliste", "Huldas Blatt. Finger weg!", [22, 14])
    b.kopf(4, ["Bändchen", "Preis"])
    for z, (n, p) in enumerate([("gelb", 1.5), ("orange", 2.5), ("grün", 4.0)], 5):
        b.zelle((z, 1), n)
        b.zelle((z, 2), p, EURO)


# ---------------------------------------------------------------- Stunde 9
FLUEGE = [
    ("Hulda", "21:40", "22:05"),
    ("Hannes", "22:10", "23:20"),
    ("Hertha", "22:45", "0:05"),
    ("Hedwig", "23:30", "0:15"),
    ("Hannes", "23:50", "1:35"),
    ("Hulda", "0:20", "0:50"),
    ("Hertha", "0:40", "1:25"),
    ("Hedwig", "1:15", "1:45"),
]
TERMINE = [
    ("Leuchtfest an der Isar", "26.6.2027"),
    ("Erster Ferientag", "2.8.2027"),
    ("Nikolaus", "6.12.2027"),
    ("Silvester", "31.12.2027"),
]


@nacht("09", "nacht")
def bau(d):
    b = d.blatt("Flugbuch", "Flugbuch der Nachtschicht", f"Kontrollflüge am Zaun. {HIN}", [14, 12, 12, 14, 14, 16])
    b.kopf(4, ["Wache", "Start", "Ende", "Dauer", "Minuten", "Meldung"], hoch=24)
    for z, (n, a, e) in enumerate(FLUEGE, 5):
        b.zelle((z, 1), n)
        b.zelle((z, 2), T(a), "hh:mm")
        b.zelle((z, 3), T(e), "hh:mm")
        b.zelle((z, 4), X(f"=MOD(C{z}-B{z},1)"), "h:mm")
        b.zelle((z, 5), X(f"=HOUR(D{z})*60+MINUTE(D{z})"))
        b.zelle((z, 6), X(f'=IF(E{z}>60,"zu lang","ok")'))
    b.zelle("A13", "Summe", fett=True)
    b.zelle("D13", X("=SUM(D5:D12)", "[h]:mm"), "General", fett=True)
    b.zelle("E13", X("=SUM(E5:E12)"), fett=True)
    b = d.blatt("Kalender", "Wie lange noch?", f"Dieses Blatt rechnet jeden Tag neu. {HIN}", [26, 16, 16, 16])
    b.zelle("A4", "Heute", fett=True)
    b.zelle("B4", X("=TODAY()"), "dd.mm.yyyy", fett=True)
    b.kopf(6, ["Termin", "Datum", "Wochentag", "noch … Tage"], hoch=24)
    for z, (n, t) in enumerate(TERMINE, 7):
        b.zelle((z, 1), n)
        b.zelle((z, 2), D(t), "dd.mm.yyyy")
        b.zelle((z, 3), X(f"=B{z}", "dddd"), "General", mitte=True)
        b.zelle((z, 4), X(f'=IF(B{z}<$B$4,"vorbei",B{z}-$B$4)'), "0", mitte=True)
    b.zelle("A13", "Dein Geburtsdatum")
    b.zelle("B13", X(D("17.5.2012")), "dd.mm.yyyy")
    b.zelle("A14", "Dein Alter in Tagen")
    b.zelle("B14", X("=B4-B13"), "#,##0")
    b.zelle("A15", "Dein Alter in Jahren")
    b.zelle("B15", X("=INT(YEARFRAC(B13,B4))"), "0")


# ---------------------------------------------------------------- Stunde 10
# Die ersten 30 Gäste stehen mit denselben Nummern in der Kartei. Alle fünf Hinweise zusammen passen nur auf Graf Alter (158),
# und der ist Falter Ego mit einer zweiten Karte. Nr. | Name | Art | Flügel | mm | Ankunft | Bändchen | Getränk
GAESTE60 = """
101|Leuchtgard|Glühwürmchen|nein|10|18:05|gelb|Wasser
102|Falter Ego|Falter|ja|41|19:35|orange|Nektar
103|Grillhild|Grille|ja|21|18:30|grün|Salat
105|Fiona|Fledermaus|ja|48|23:25|grün|Wasser
106|Blinkbert|Glühwürmchen|ja|9|18:05|gelb|Wasser
108|Zirpelin|Grille|ja|19|18:30|grün|Salat
109|Unkas|Kröte|nein|90|19:50|grün|Wasser
111|Wiebke|Wespe|ja|15|20:40|grün|Nektar
112|Siegfried|Siebenschläfer|nein|150|21:30|grün|Obstsaft
114|Motte Karl-Otto|Falter|ja|24|20:10|orange|Nektar
115|Pia Piek|Mücke|ja|7|19:15|gelb|Obstsaft
117|Mückolaus|Mücke|ja|8|19:20|gelb|Obstsaft
118|Flo|Faultier|nein|600|18:00|grün|Salat
119|Kuno|Ohrwurm|ja|16|20:40|grün|Obstsaft
121|Amei|Ameise|nein|8|20:10|orange|Obstsaft
122|Glanziska|Glühwürmchen|nein|10|18:05|gelb|Wasser
124|Lampert|Glühwürmchen|ja|9|18:10|gelb|Wasser
125|Kaspar Kauz|Waldkauz|ja|380|23:10|grün|Wasser
126|Stachelhans|Igel|nein|250|21:15|grün|Obstsaft
128|Brummhilde|Maikäfer|ja|27|20:55|orange|Baumsaft
129|Neonhard|Glühwürmchen|ja|11|18:10|gelb|Wasser
131|Zenzi|Wespe|ja|14|21:05|orange|Obstsaft
132|Libby Bell|Libelle|ja|60|20:45|grün|Obstsaft
133|Flatterina|Falter|ja|38|19:05|gelb|Nektar
135|Scheinrich|Glühwürmchen|ja|9|18:10|gelb|Wasser
136|Hopsbert|Heuschrecke|ja|36|22:15|grün|Salat
138|Mats Marder|Marder|nein|450|23:05|grün|Obstsaft
139|Wattilda|Glühwürmchen|nein|11|18:15|gelb|Wasser
140|Karla Kröte|Kröte|nein|102|22:40|grün|Wasser
142|Sirrena|Mücke|ja|6|19:45|gelb|Nektar
143|Sir Summalot|Mücke|ja|8|20:30|orange|Nektar
144|Ida|Grille|ja|24|19:10|grün|Salat
145|Mottilda|Falter|ja|28|23:35|grün|Nektar
146|Quakob|Kröte|nein|88|21:20|grün|Wasser
147|Schorsch|Käfer|ja|31|20:15|grün|Baumsaft
148|Susi|Schnecke|nein|70|23:50|grün|Salat
149|Lotte Motte|Falter|ja|36|21:30|grün|Nektar
150|Funkhild|Glühwürmchen|nein|10|18:15|orange|Wasser
151|Theo|Käfer|ja|34|20:25|orange|Baumsaft
152|Stechfried|Mücke|ja|7|21:10|orange|Obstsaft
153|Krötilde|Kröte|nein|95|20:05|grün|Wasser
154|Hugo|Uhu|ja|650|22:50|grün|Wasser
155|Zirpold|Grille|ja|20|18:45|grün|Salat
156|Käferina|Käfer|ja|26|23:15|grün|Obstsaft
157|Flatter Franz|Falter|ja|29|22:20|orange|Obstsaft
158|Graf Alter|Falter|ja|41|23:40|grün|Nektar
159|Surri|Mücke|ja|6|20:55|gelb|Obstsaft
160|Dr. Dachs|Dachs|nein|700|22:30|grün|Obstsaft
161|Gundula|Grille|ja|22|22:00|grün|Salat
162|Nina Nacht|Falter|ja|42|23:20|orange|Nektar
163|Brummbert|Käfer|ja|33|23:45|grün|Baumsaft
164|Flackerl|Glühwürmchen|ja|9|18:20|orange|Wasser
165|Unkerich|Kröte|nein|108|19:25|grün|Wasser
166|Ludwig Lux|Glühwürmchen|ja|10|18:20|orange|Wasser
167|Filomena|Spinne|nein|18|23:30|grün|Wasser
168|Fidelius|Grille|ja|23|19:40|grün|Salat
169|Falk|Falter|ja|33|22:50|grün|Nektar
170|Resl|Käfer|ja|24|21:45|orange|Obstsaft
171|Samtrude|Falter|ja|30|23:00|grün|Nektar
172|Volta|Glühwürmchen|nein|11|18:20|orange|Wasser
"""


def sechzig():
    L = [x.split("|") for x in GAESTE60.strip().split("\n")]
    L = [[int(n), name, a, f, int(mm), t, b, g] for n, name, a, f, mm, t, b, g in L]
    assert [x[1] for x in L if taeter(x)] == ["Graf Alter"] and len(L) == 60
    assert all(k[:3] == tuple(x[:3]) for k, x in zip(KARTEI, L))
    return L


def taeter(x):
    return x[3] == "ja" and x[4] > 30 and x[5] > "23:00" and x[6] == "grün" and x[7] in ("Nektar", "Obstsaft")


SECHZIG = sechzig()


@nacht("10", "licht")
def bau(d):
    b = d.blatt(
        "Gäste",
        "60 Gäste, eine dunkle Laterne",
        "Filtere, bis nur noch eine Zeile übrig ist.",
        [8, 18, 18, 11, 14, 12, 13, 14],
        zoom=110,
    )
    b.zelle("F1", "sichtbar", rahmen=False, mitte=False)
    b.zelle("G1", X("=SUBTOTAL(3,B5:B64)"), fett=True)
    b.kopf(4, ["Nr.", "Name", "Art", "Flügel", "Länge in mm", "Ankunft", "Bändchen", "Getränk"], hoch=24)
    for z, L in enumerate(SECHZIG, 5):
        b.zeile(z, [*L[:5], T(L[5]), *L[6:]])
        b.format(f"F{z}", "hh:mm")
    b.w.freeze_panes = "A5"
    if d.fertig:
        w = b.w
        w.auto_filter.ref = "A4:H64"
        w.auto_filter.add_filter_column(3, ["ja"])
        w.auto_filter.add_filter_column(6, ["grün"])
        w.auto_filter.add_filter_column(7, ["Nektar", "Obstsaft"])
        for z, L in enumerate(SECHZIG, 5):
            if not taeter(L):
                w.row_dimensions[z].hidden = True
    n = lambda f: sum(1 for x in SECHZIG if f(x))
    b = d.blatt(
        "Notizen", "Notizen der Nachtwache", "Filtern, zählen, aufschreiben. Gelbe Felder: eintippen.", [52, 18]
    )
    b.kopf(4, ["Frage", "Antwort"], hoch=24)
    for z, (t, a) in enumerate(
        [
            ("Wie viele Gäste sind Falter?", n(lambda x: x[2] == "Falter")),
            ("Wie viele Falter haben ein grünes Bändchen?", n(lambda x: x[2] == "Falter" and x[6] == "grün")),
            ("Wie viele trinken Nektar oder Obstsaft?", n(lambda x: x[7] in ("Nektar", "Obstsaft"))),
            ("Wie viele sind länger als 30 mm?", n(lambda x: x[4] > 30)),
            ("Wer hat das Licht ausgemacht?", "Graf Alter"),
        ],
        5,
    ):
        b.zeile(z, [t, X(a)])


# ---------------------------------------------------------------- Stunde 11
LEUCHTEN = [
    (1, "Leuchtgard", 31, 8, 7, 9),
    (2, "Blinkbert", 24, 6, 8, 5),
    (3, "Glanziska", 36, 9, 9, 8),
    (4, "Lampert", 19, 5, 4, 6),
    (5, "Neonhard", 28, 7, 8, 6),
    (6, "Wattilda", 33, 9, 8, 10),
    (7, "Scheinrich", 22, 6, 5, 7),
    (8, "Funkhild", 27, 8, 6, 7),
    (9, "Flackerl", 15, 3, 7, 4),
    (10, "Hannes", 985, 1, 2, 0),
]


@nacht("11", "leuchten")
def bau(d):
    b = d.blatt(
        "Wettbewerb",
        "Wer leuchtet am schönsten?",
        f"Helligkeit in Glimm, Jury von 0 bis 10 Punkten. {HIN}",
        [8, 18, 13, 11, 11, 11, 11, 11, 4, 26, 13],
    )
    b.kopf(4, ["Nr.", "Name", "Helligkeit", "Lumi", "Ego", "Knete", "Summe", "Platz"], hoch=24)
    for z, L in enumerate(LEUCHTEN, 5):
        b.zeile(z, [*L, X(f"=SUM(D{z}:F{z})"), X(f"=RANK(G{z},$G$5:$G$14)")])
    b.kopf(4, ["Auswertung", "Ergebnis"], s=10)
    for z, (n, f) in enumerate(
        [
            ("beste Summe", "=LARGE(G5:G14,1)"),
            ("zweitbeste Summe", "=LARGE(G5:G14,2)"),
            ("drittbeste Summe", "=LARGE(G5:G14,3)"),
            ("schwächste Summe", "=SMALL(G5:G14,1)"),
            ("Helligkeit, Mittelwert", "=AVERAGE(C5:C14)"),
            ("Helligkeit, Median", "=MEDIAN(C5:C14)"),
            ("Lumi und Ego ab 8", '=COUNTIFS(D5:D14,">=8",E5:E14,">=8")'),
        ],
        5,
    ):
        b.zelle((z, 10), n)
        b.zelle((z, 11), X(f))
    b.format("K9", "0.0").format("K10", "0.0")
    b.kopf(12, ["Treppchen", "Name"], s=10)
    for z in (13, 14, 15):
        b.zelle((z, 10), X(z - 12, gelb=False))
        b.zelle((z, 11), X(f"=INDEX($B$5:$B$14,MATCH(J{z},$H$5:$H$14,0))", gelb=False))


# ---------------------------------------------------------------- Stunde 12
MUENZEN = [
    (2, 137, 25),
    (1, 86, 25),
    (0.5, 203, 40),
    (0.2, 158, 40),
    (0.1, 97, 40),
    (0.05, 64, 50),
    (0.02, 38, 50),
    (0.01, 212, 50),
]


@nacht("12", "kasse")
def bau(d):
    b = d.blatt(
        "Kröten", "Kassensturz bei Kröte Knete", f"2:15 Uhr, der Eimer ist voll. {HIN}", [13, 13, 16, 15, 13, 15]
    )
    b.kopf(4, ["Münze", "Anzahl", "Münzen je Rolle", "volle Rollen", "einzeln", "Wert"], hoch=24)
    for z, (m, n, r) in enumerate(MUENZEN, 5):
        b.zelle((z, 1), m, EURO)
        b.zelle((z, 2), n)
        b.zelle((z, 3), r)
        b.zelle((z, 4), X(f"=INT(B{z}/C{z})"))
        b.zelle((z, 5), X(f"=MOD(B{z},C{z})"))
        b.zelle((z, 6), X(f"=A{z}*B{z}"), EURO)
    b.zelle("A13", "Summe", fett=True)
    b.zelle("D13", X("=SUM(D5:D12)"), fett=True)
    b.zelle("E13", X("=SUM(E5:E12)"), fett=True)
    b.zelle("F13", X("=SUM(F5:F12)"), EURO, fett=True)
    b = d.blatt("Scheinwerfer", "Kaufen auf Raten?", f"Blaue Felder: das Angebot. {HIN}", [20, 15, 17, 15])
    b.zelle("A4", "Preis")
    b.zelle("B4", 1200, EURO, BLAU)
    b.zelle("A5", "Zinssatz im Jahr")
    b.zelle("B5", 0.12 if d.fertig else 0.06, "0.0%", BLAU)
    b.kopf(7, ["Monate", "Rate", "zusammen", "Zinsen"], hoch=24)
    for z, m in enumerate([6, 12, 24, 36], 8):
        b.zelle((z, 1), m)
        b.zelle((z, 2), X(f"=PMT($B$5/12,A{z},-$B$4)"), EURO)
        b.zelle((z, 3), X(f"=A{z}*B{z}"), EURO)
        b.zelle((z, 4), X(f"=C{z}-$B$4"), EURO)
    b = d.blatt("Tombola", "Fünf Gewinner, 200 Lose", f"Mit F9 wird neu gezogen. {HIN}", [26, 14, 14])
    b.kopf(4, ["Preis", "Ziehung", "Gewinner"], hoch=24)
    for z, n in enumerate(
        ["Rundflug mit Hedwig", "Glas Baumsaft", "Autogramm von Ego", "Ohrstöpsel, gebraucht", "Ohrstöpsel, neu"], 5
    ):
        b.zelle((z, 1), n)
        b.zelle((z, 2), X("=RANDBETWEEN(1,200)"))
        b.zelle((z, 3), X((37, 112, 8, 175, 64)[z - 5]))


# ---------------------------------------------------------------- Stunde 13
VORFAELLE = [
    ("Musik zu laut", 1),
    ("Gast verlaufen", 1),
    ("Streit um den Nektar", 2),
    ("Laterne aus", 2),
    ("Jemand leckt sich die Lippen", 3),
]
EINSAETZE = [
    ("19:55", "20:05", "Tor", 1),
    ("20:30", "20:48", "Bar", 2),
    ("21:10", "21:15", "Bar", 3),
    ("21:50", "22:20", "Bühne", 1),
    ("22:05", "22:11", "Ufer", 2),
    ("22:40", "22:58", "Bar", 3),
    ("23:15", "23:22", "Bühne", 1),
    ("23:52", "0:03", "Ufer", 3),
    ("0:41", "1:09", "Tor", 2),
    ("1:20", "1:26", "Bar", 2),
    ("1:45", "1:51", "Ufer", 3),
    ("2:30", "2:44", "Bühne", 1),
]


@nacht("13", "zentrale")
def bau(d):
    b = d.blatt(
        "Notruf", "Notruf der Nachtwache", "Blaue Felder: eingeben. Gelbe Felder: Excel antwortet.", [22, 32, 4, 32, 9]
    )
    b.zelle("A4", "Kartennummer", fett=True)
    b.zelle("B4", 105, farbe=BLAU)
    b.zelle("A5", "Vorfall", fett=True)
    b.zelle("B5", "Jemand leckt sich die Lippen", farbe=BLAU)
    b.w["B4"].alignment = Alignment(horizontal="left", vertical="center", indent=1)
    for z, (n, f) in enumerate(
        [
            ("Name", '=IFERROR(VLOOKUP(B4,Kartei!$A$5:$E$34,2,FALSE),"unbekannt")'),
            ("Tisch", '=IFERROR(VLOOKUP(B4,Kartei!$A$5:$E$34,5,FALSE),"")'),
            ("Stufe", "=VLOOKUP(B5,$D$5:$E$9,2,FALSE)"),
            ("Es kommt", '=IF(B9=3,"Hulda",IF(B9=2,"Hedwig und Hertha","Hannes"))'),
        ],
        7,
    ):
        b.zelle((z, 1), n, fett=True)
        b.zelle((z, 2), X(f), mitte=False)
        b.w.cell(z, 2).alignment = Alignment(horizontal="left", vertical="center", indent=1)
    b.kopf(4, ["Vorfall", "Stufe"], s=4)
    for z, L in enumerate(VORFAELLE, 5):
        b.zeile(z, L, s=4)
    if d.fertig:
        pruefung(
            b,
            "B4",
            "whole",
            "between",
            "101",
            "142",
            ("Karte", "Nummer von 101 bis 142"),
            ("Halt!", "Die Nummer geht von 101 bis 142."),
        )
        pruefung(b, "B5", "list", None, "$D$5:$D$9")
        b.frei("B4:B5")
        b.w.protection.sheet = True
    b = d.blatt("Einsätze", "Alle Einsätze dieser Nacht", HIN, [14, 14, 12, 10, 14, 16])
    b.kopf(4, ["gemeldet", "erledigt", "Ort", "Stufe", "Minuten", "Meldung"], hoch=24)
    for z, (g, e, o, s) in enumerate(EINSAETZE, 5):
        b.zelle((z, 1), T(g), "hh:mm")
        b.zelle((z, 2), T(e), "hh:mm")
        b.zelle((z, 3), o)
        b.zelle((z, 4), s)
        b.zelle((z, 5), X(f"=ROUND(MOD(B{z}-A{z},1)*1440,0)"))
        b.zelle((z, 6), X(f'=IF(AND(D{z}=3,E{z}>10),"zu langsam","ok")'))
    b = d.blatt("Bericht", "Bericht für das Ordnungsamt", f"Für Herrn Amtmann Weberknecht. {HIN}", [24, 14, 14, 14])
    b.kopf(4, ["Ort", "Einsätze", "davon Stufe 3", "Platz"], hoch=24)
    for z, n in enumerate(["Tor", "Bühne", "Bar", "Ufer"], 5):
        b.zelle((z, 1), n)
        b.zelle((z, 2), X(f"=COUNTIF(Einsätze!$C$5:$C$16,A{z})"))
        b.zelle((z, 3), X(f"=COUNTIFS(Einsätze!$C$5:$C$16,A{z},Einsätze!$D$5:$D$16,3)"))
        b.zelle((z, 4), X(f"=RANK(B{z},$B$5:$B$8)"))
    for z, (n, f) in enumerate(
        [
            ("längster Einsatz", "=MAX(Einsätze!E5:E16)"),
            ("mittlere Dauer", "=MEDIAN(Einsätze!E5:E16)"),
            ("zu langsam", '=COUNTIF(Einsätze!F5:F16,"zu langsam")'),
        ],
        10,
    ):
        b.zelle((z, 1), n)
        b.zelle((z, 2), X(f))
    b.zelle("A13", "Urteil", fett=True)
    b.zelle("B13", X('=IF(B12=0,"sehr gut",IF(B12<=2,"bestanden","Nachschulung"))'), fett=True, mitte=True)
    kartei(d)


# ---------------------------------------------------------------- Stunde 14
AUSGANG = [
    ("Falter", 64, 64),
    ("Glühwürmchen", 72, 72),
    ("Mücke", 58, 58),
    ("Grille", 33, 33),
    ("Käfer", 41, 41),
    ("Kröte", 12, 12),
    ("Fledermaus", 6, 6),
    ("Faultier", 1, 0),
    ("sonstige", 25, 25),
]
PRUEFLING = [
    ("Türen bewachen", 20, 17, "ja"),
    ("Formeln tippen", 20, 9, "ja"),
    ("Nicht einschlafen", 10, 4, "nein"),
    ("Freundlich sein", 20, 20, "ja"),
    ("Niemanden fressen", 30, 30, "ja"),
]


@nacht("14", "pruefung")
def bau(d):
    b = d.blatt(
        "Ausgang", "Sind alle wieder draußen?", f"3:45 Uhr, das Fest ist gleich vorbei. {HIN}", [18, 11, 11, 11, 16]
    )
    b.kopf(4, ["Art", "rein", "raus", "fehlt", "Meldung"], hoch=24)
    for z, L in enumerate(AUSGANG, 5):
        b.zeile(z, [*L, X(f"=B{z}-C{z}"), X(f'=IF(D{z}=0,"alle da",IF(D{z}>0,"suchen!","verzählt"))')])
    b.zelle("A14", "Summe", fett=True)
    for s in "BCD":
        b.zelle(f"{s}14", X(f"=SUM({s}5:{s}13)"), fett=True)
    b.text("A17", "Die Spur des letzten Gastes", 13, "11181B", True)
    for z, (n, w, f) in enumerate(
        [
            ("los am Zelt", T("1:00"), "hh:mm"),
            ("Weg in Metern", 420, "General"),
            ("Meter je Minute", 2, "General"),
        ],
        18,
    ):
        b.zelle((z, 1), n)
        b.zelle((z, 2), w, f, BLAU)
    b.zelle("A21", "Minuten")
    b.zelle("B21", X("=B19/B20"))
    b.zelle("A22", "am Ausgang um", fett=True)
    b.zelle("B22", X("=B18+B21/1440"), "hh:mm", fett=True)
    b = d.blatt("Hannes", "Gesellenprüfung: Azubi Hannes", HIN, [22, 14, 14, 14, 18, 4, 14, 20])
    b.kopf(4, ["Aufgabe", "möglich", "erreicht", "pünktlich", "zählt"], hoch=24)
    for z, L in enumerate(PRUEFLING, 5):
        b.zeile(z, [*L, X(f'=IF(OR(D{z}="ja",C{z}=B{z}),C{z},C{z}/2)')])
    b.zelle("A10", "Summe", fett=True)
    b.zelle("B10", X("=SUM(B5:B9)"), fett=True)
    b.zelle("E10", X("=SUM(E5:E9)"), fett=True)
    b.zelle("A12", "Anteil")
    b.zelle("B12", X("=E10/B10", "0%"), "General")
    b.zelle("A13", "Ergebnis", fett=True)
    b.zelle("B13", X("=VLOOKUP(B12,$G$5:$H$8,2,TRUE)"), fett=True, mitte=False)
    b.kopf(4, ["ab Anteil", "Ergebnis"], s=7)
    for z, L in enumerate([(0, "noch ein Jahr"), (0.5, "bestanden"), (0.75, "gut"), (0.9, "sehr gut")], 5):
        b.zeile(z, L, s=7)
    b.format("G5:G8", "0%").farbe("G5:H8", BLAU)
    if d.fertig:
        b.frei("C5:D9")
        b.w.protection.sheet = True

    b = d.blatt("Leuchtbild", "Dein eigenes Leuchtbild", "1 heißt Licht an, 0 heißt Licht aus.", [6] + [3.6] * 20)
    for z in range(4, 16):
        b.w.row_dimensions[z].height = 21
        for s in range(2, 22):
            c = b.w.cell(z, s)
            c.fill = fuell("1D2B4F")
            c.number_format = ";;;"
            if d.fertig:
                c.value = "=IF(OR(ROW()=4,ROW()=15,COLUMN()=2,COLUMN()=21),1,0)"
    bedingt(b, "B4:U15", "B4=1", "FFE34D")


if __name__ == "__main__":
    for p in schreibe(sys.argv[1:]):
        print(p)

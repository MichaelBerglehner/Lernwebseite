"""Vorlagen für die Projekte in Modul 2.8.5 (Vier im Bau): Word, Excel und PowerPoint zum Weiterbauen.

Aufruf im Ordner der Webseite: python3 erzeuger/vorlagen-2-8-5.py

Die Dateien sind Gerüste, keine fertigen Lösungen: Alles in eckigen Klammern ersetzt das Team, gelbe Zellen in Excel füllt
es selbst aus. Farben und Schriften sind mit Absicht schlicht, denn gestalten sollen die Kinder.

  word/IT-2-8-5-spielanleitung.docx   Pausenspiel zum Anfassen
  word/IT-2-8-5-fragebogen.docx       So tickt unsere Schule
  word/IT-2-8-5-flyer.docx            Messestand für einen Beruf
  excel/IT-2-8-5-preisrechner.xlsx    Der Alltagsretter
  excel/IT-2-8-5-turnierplan.xlsx     Alles fürs Turnier
  excel/IT-2-8-5-umfrage.xlsx         So tickt unsere Schule
  powerpoint/IT-2-8-5-rundgang.pptx   Rundgang zum Anklicken
  powerpoint/IT-2-8-5-quiz.pptx       Lernspiel für Jüngere, Rätselraum

Welche Vorlage zu welchem Auftrag gehört, steht in inhalte/informatik/auftraege-2-8-5.js.
"""

# ruff: noqa: F821 (die Helfer für PowerPoint kommen aus powerpoint-1-7.py)
import datetime
import os
import re
import zipfile

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

from docx_bau import Dokument
from ort import HIER, SEITE

os.chdir(SEITE)
GRAU, HELL, DUNKEL = "5B676D", "EEF1F2", "17212B"
KASTEN = "☐"


# ================= Word =================
def platz(t, **f):
    """Text zum Ersetzen steht grau in eckigen Klammern"""
    return (f"[{t}]", {"farbe": GRAU, **f})


def hinweis(d, *teile):
    """Kasten mit einem Tipp, den das Team am Ende löscht"""
    d.absatz(*teile, rahmen=("C9A800", 1), fuellung="FFF7D1", groesse=10.5, nach=14, vor=0, links=0.3, rechts=0.3)


def spielanleitung():
    d = Dokument("Spielanleitung", design="office", raender=(2, 2, 1.8, 2), nach=6, zeile=1.1)
    hinweis(
        d,
        "So geht es: Ersetzt alles in eckigen Klammern. Wählt eine Schrift und zwei Farben, die zu eurem Spiel passen. Löscht zum Schluss diesen Kasten.",
    )
    d.absatz(platz("Name eures Spiels", fett=True, farbe=DUNKEL), groesse=30, fett=True, nach=2)
    d.absatz(
        "Für ",
        platz("2 bis 4"),
        " Leute ab ",
        platz("10"),
        " Jahren. Eine Runde dauert etwa ",
        platz("10"),
        " Minuten.",
        groesse=12,
        nach=12,
    )
    U = dict(groesse=15, fett=True, vor=8, nach=3, zusammen=True)
    d.tabelle(
        [
            [
                ("Das Ziel", {"groesse": 15, "fett": True}),
                (
                    [platz("Foto vom Aufbau. Klickt hier hinein, löscht diesen Text und fügt euer Bild ein.")],
                    {"runter": "start", "fuellung": HELL, "vaus": "center", "ausrichtung": "mitte"},
                ),
            ],
            [
                ([platz("Ein Satz: Was muss man schaffen, um zu gewinnen?")], {}),
                ("", {"runter": "weiter", "fuellung": HELL}),
            ],
        ],
        breiten=[9, 8],
        hoehe=[0.9, 4.6],
        linien="FFFFFF",
        nach=4,
    )
    d.absatz("Das liegt in der Schachtel", **U)
    for t in ("1 Spielplan", "4 Spielfiguren", "Zähle alles auf, auch Würfel und Karten"):
        d.absatz(platz(t), liste="punkt", nach=1)
    d.absatz("Aufbau", **U)
    for t in ("Legt den Spielplan in die Mitte.", "Jeder stellt seine Figur auf …", "Wer anfängt, entscheidet …"):
        d.absatz(platz(t), liste="punkt", nach=1)
    d.absatz("So geht ein Zug", **U)
    d.absatz(platz("Zuerst … Danach … Am Ende gibst du den Würfel nach links weiter."), nach=3)
    d.absatz("Besondere Felder und Karten", **U)
    d.tabelle(
        [[("Zeichen", {"fett": True, "fuellung": HELL}), ("Das passiert", {"fett": True, "fuellung": HELL})]]
        + [[platz_zelle("Bild"), platz_zelle("Was tut man hier?")] for _ in range(3)],
        breiten=[4, 13],
        hoehe=0.75,
        linien="9AA7B0",
        nach=0,
    )
    d.absatz("Wer gewinnt?", **U)
    d.absatz(platz("Das Spiel ist aus, wenn … Bei Gleichstand …"), nach=10)
    d.absatz(
        "Erfunden und gebaut von ",
        platz("Vornamen"),
        ", Klasse ",
        platz("8a"),
        ", ",
        platz("Monat und Jahr"),
        groesse=10,
        nach=0,
    )
    d.speichere("word/IT-2-8-5-spielanleitung.docx")


def platz_zelle(t, **f):
    return ([platz(t)], f)


def fragebogen():
    d = Dokument("Fragebogen", design="office", raender=(1.8, 2, 1.6, 2), nach=6, zeile=1.1)
    hinweis(
        d,
        "So geht es: Ersetzt alles in eckigen Klammern. Fünf bis sieben Fragen genügen. Fragt nach nichts Privatem. Bevor ihr den Bogen verteilt, muss die Schulleitung zustimmen. Löscht zum Schluss diesen Kasten.",
    )
    d.absatz(
        platz("Worum geht es? Zum Beispiel: Wie kommst du zur Schule?", fett=True, farbe=DUNKEL),
        groesse=22,
        fett=True,
        nach=6,
    )
    d.absatz(
        "Wir sind das Team ",
        platz("Name"),
        " aus der Klasse ",
        platz("8a"),
        " und machen ein Projekt in Informationstechnologie. Dafür brauchen wir deine Hilfe.",
        nach=4,
    )
    d.absatz(
        ("Mitmachen ist freiwillig. Schreib deinen Namen nicht auf das Blatt.", {"fett": True}),
        " Kreuze bei jeder Frage nur ein Kästchen an.",
        nach=10,
    )
    F = [
        ("In welche Klasse gehst du?", ["5", "6", "7", "8", "9", "10"], False),
        ("Wie kommst du meistens zur Schule?", ["zu Fuß", "Fahrrad", "Bus, Tram oder U-Bahn", "Auto", "anders"], True),
        ("Frage 3", ["sehr oft", "manchmal", "selten", "nie", "weiß nicht"], True),
        ("Frage 4", ["ja", "eher ja", "eher nein", "nein", "weiß nicht"], True),
        ("Frage 5", ["Antwort A", "Antwort B", "Antwort C", "Antwort D", "weiß nicht"], True),
    ]
    for i, (f, A, ersetzen) in enumerate(F, 1):
        d.absatz(
            f"{i}. ",
            platz(f, fett=True, farbe=DUNKEL) if ersetzen else f,
            fett=True,
            groesse=12.5,
            vor=6,
            nach=3,
            zusammen=True,
        )
        d.tabelle(
            [[(f"{KASTEN} {a}", {"schrift": "Segoe UI Symbol", "groesse": 10.5, "vaus": "center"}) for a in A]],
            breiten=[17 / len(A)] * len(A),
            hoehe=0.95,
            linien="9AA7B0",
            nach=0,
            vor=0,
        )
    d.absatz("Danke fürs Mitmachen!", fett=True, vor=14, nach=2)
    d.absatz("Gib das Blatt bitte bis ", platz("Tag"), " bei ", platz("Ort oder Name"), " ab.", nach=0)
    d.fuss(["Diese Umfrage hat die Schulleitung am ", platz("Datum"), " erlaubt."], groesse=9, farbe=GRAU)
    d.speichere("word/IT-2-8-5-fragebogen.docx")


def flyer():
    d = Dokument("Flyer", design="office", quer=True, raender=(1, 1, 0.8, 1), nach=6, zeile=1.1)
    U = lambda t: (t, {"fett": True, "groesse": 17, "nach": 8})
    P = lambda t, **f: ([platz(t, **f)], {"groesse": 12, "nach": 9})
    B = lambda t, h: ([platz(t)], {"groesse": 12, "ausrichtung": "mitte", "fuellung": HELL, "vor": h, "nach": h})

    def seite(S, namen, fuss):
        """S: drei Spalten, jede ist eine Liste mit Absätzen"""
        grau = {"groesse": 9, "farbe": GRAU, "ausrichtung": "mitte", "fuellung": HELL, "nach": 0}
        Z = [[(t, grau) for t in namen], [({"absaetze": s}, {"links": 0.25, "rechts": 0.25}) for s in S]]
        d.tabelle(Z, breiten=[9.23] * 3, hoehe=[0.6, 16.6], linien="C3CCD1")
        d.absatz(fuss, groesse=9, farbe=GRAU, vor=6, nach=0)

    seite(
        [
            [
                U("Hier haben wir nachgesehen"),
                P("BERUFENET der Bundesagentur für Arbeit, berufenet.arbeitsagentur.de, Datum"),
                P("Zweite Quelle, zum Beispiel euer Interview: Wer? Wann?"),
                P("Bilder: selbst fotografiert oder gezeichnet"),
            ],
            [
                U("Besucht unseren Stand!"),
                P("Was kann man dort ausprobieren?"),
                P("Raum, Tag und Uhrzeit"),
                P("Team, Vornamen, Klasse"),
            ],
            [
                ([platz("Name des Berufs", fett=True, farbe=DUNKEL)], {"groesse": 28, "vor": 20, "nach": 14}),
                P("Eine Frage, die neugierig macht, zum Beispiel: Kannst du riechen, ob ein Kabel zu heiß ist?"),
                B("Großes Bild", 85),
            ],
        ],
        ["Diese Seite klappt nach innen", "Rückseite", "Vorderseite"],
        "Die senkrechten Linien sind die Knicke. Druckt beide Seiten auf ein Blatt: beidseitig, an der kurzen Kante spiegeln.",
    )
    d.absatz("", neue_seite=True, nach=0, zeile=0.1, groesse=2)
    seite(
        [
            [
                U("Ein Arbeitstag"),
                P("7 Uhr: …"),
                P("10 Uhr: …"),
                P("14 Uhr: …"),
                B("Bild von einem Werkzeug", 45),
                P("Das macht am meisten Spaß: …"),
                P("Das ist anstrengend: …"),
            ],
            [
                U("Zahlen und Fakten"),
                P("Dauer der Ausbildung: … Jahre"),
                P("Schulabschluss: …"),
                P("Gehalt im 1. Jahr: … Euro im Monat"),
                P("Wo arbeitet man? …"),
                P("So geht es danach weiter: …"),
                P("Drei Dinge, die uns überrascht haben: …"),
            ],
            [
                U("Passt der Beruf zu mir?"),
                P(f"{KASTEN} Ich mag …"),
                P(f"{KASTEN} Ich kann gut …"),
                P(f"{KASTEN} Mich stört es nicht, wenn …"),
                P("Drei Häkchen? Dann mach dort ein Praktikum!"),
                B("Noch ein Bild", 45),
            ],
        ],
        ["Innen links", "Innen in der Mitte", "Innen rechts"],
        "Alles in eckigen Klammern ersetzt ihr. Die graue Zeile ganz oben und diesen Satz löscht ihr zum Schluss.",
    )
    d.speichere("word/IT-2-8-5-flyer.docx")


# ================= Excel =================
FELD, KOPF_, BLAU_ = (PatternFill("solid", start_color=c, end_color=c) for c in ("FFF0A3", "DFE4E8", "E3F1FB"))
_l = Side(style="thin", color="9AA7B0")
RAND = Border(left=_l, right=_l, top=_l, bottom=_l)
EURO = '#,##0.00\\ "€"'


def zelle(w, wo, wert=None, fett=False, fuell=None, rand=False, art=None, mitte=False, farbe=None, groesse=11):
    c = w[wo]
    c.value = wert
    c.font = Font(name="Calibri", bold=fett, color=farbe, size=groesse)
    if fuell:
        c.fill = fuell
    if rand:
        c.border = RAND
    if art:
        c.number_format = art
    c.alignment = Alignment(
        horizontal="center" if mitte else None,
        vertical="center",
        wrap_text=isinstance(wert, str) and len(wert) > 30 and groesse < 16,
    )
    return c


def kasten(w, bereich, zeilen):
    """Blauer Kasten mit der Anleitung"""
    a = bereich.split(":")[0]
    w.merge_cells(bereich)
    c = zelle(w, a, "\n".join(zeilen), fuell=BLAU_, groesse=12)
    c.alignment = Alignment(wrap_text=True, vertical="top")


def breiten(w, **b):
    for k, v in b.items():
        w.column_dimensions[k].width = v


def druck(w, quer=True):
    w.page_setup.orientation = "landscape" if quer else "portrait"
    w.page_setup.paperSize = 9
    w.page_setup.fitToWidth, w.page_setup.fitToHeight = 1, 0
    w.sheet_properties.pageSetUpPr.fitToPage = True


def fertig(wb, name):
    """Speichern, immer mit derselben Uhrzeit, damit sich eine unveränderte Datei nicht ändert"""
    zeit = datetime.datetime(2026, 12, 31, 12)
    wb.properties.creator = "Lernwebseite Herr Berglehner"
    wb.properties.created = wb.properties.modified = zeit
    datei = f"excel/IT-2-8-5-{name}.xlsx"
    wb.save(datei)
    gleiche_zeit(datei)


def gleiche_zeit(datei):
    with zipfile.ZipFile(datei) as z:
        T = [(n, z.read(n)) for n in z.namelist()]
    with zipfile.ZipFile(datei, "w", zipfile.ZIP_DEFLATED) as z:
        for n, b in T:
            if n == "docProps/core.xml":
                b = re.sub(rb"(<dcterms:modified[^>]*>)[^<]*", rb"\g<1>2026-12-31T12:00:00Z", b)
            i = zipfile.ZipInfo(n, (2026, 12, 31, 12, 0, 0))
            i.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(i, b)


def preisrechner():
    wb = Workbook()
    w = wb.active
    w.title = "Preis"
    zelle(w, "A1", "Was kostet unser Teil?", True, groesse=16)
    for s, t in zip("ABC", ("Das tragt ihr ein", "Wert", "Einheit")):
        zelle(w, f"{s}3", t, True, KOPF_, True)
    E = [
        ("Preis für eine Rolle Filament", 20, "€", "0.00"),
        ("So viel Filament ist auf der Rolle", 1000, "g", "0"),
        ("Gewicht von einem Teil", 12, "g", "0.0"),
        ("So viele Teile brauchen wir", 4, "Stück", "0"),
        ("So viele Drucke gehen vermutlich schief", 1, "Stück", "0"),
    ]
    for z, (t, v, e, f) in enumerate(E, 4):
        zelle(w, f"A{z}", t, rand=True)
        zelle(w, f"B{z}", v, rand=True, art=f, farbe=GRAU)
        zelle(w, f"C{z}", e, rand=True)
    for s, t in zip("ABC", ("Das rechnet Excel aus", "Ergebnis", "So geht es")):
        zelle(w, f"{s}10", t, True, KOPF_, True)
    R = [
        ("Preis für 1 g Filament", "=B4/B5", "Preis der Rolle geteilt durch das Gewicht des Filaments"),
        ("Material für ein Teil", "=B11*B6", "Preis für 1 g mal Gewicht von einem Teil"),
        (
            "Material für alle Drucke",
            None,
            "Material für ein Teil mal Anzahl aller Drucke. Die misslungenen zählen mit!",
        ),
        (
            "Kosten für jedes gelungene Teil",
            None,
            "Material für alle Drucke geteilt durch die Zahl der Teile, die ihr braucht",
        ),
    ]
    for z, (t, f, h) in enumerate(R, 11):
        zelle(w, f"A{z}", t, rand=True)
        zelle(w, f"B{z}", f, rand=True, art='0.000\\ "€"' if z == 11 else EURO, fuell=None if f else FELD)
        zelle(w, f"C{z}", h, rand=True)
        w.row_dimensions[z].height = 32
    kasten(
        w,
        "E3:I14",
        [
            "So geht es",
            "1. Die grauen Zahlen sind nur Beispiele. Fragt eure Lehrkraft, was eine Rolle kostet und wie viel Gramm Filament darauf sind. Was euer Teil wiegt, steht in der Projektmappe auf dem Blatt „3D-Druck“.",
            "2. Zwei Formeln stehen schon da. Klickt sie an und schaut, wie sie funktionieren.",
            "3. Die gelben Zellen füllt ihr selbst mit einer Formel. In der Spalte daneben steht, was gerechnet wird.",
            "4. Ändert das Gewicht. Rechnet alles richtig mit?",
            "Für Profis: Was kostet das Teil, wenn ihr noch Verpackung und einen Anhänger dazurechnet?",
        ],
    )
    breiten(w, A=40, B=13, C=44, D=3, E=11, F=11, G=11, H=11, I=11)
    druck(w)
    fertig(wb, "preisrechner")


def turnierplan():
    wb = Workbook()
    w = wb.active
    w.title = "Spielplan"
    zelle(w, "A1", "Spielplan", True, groesse=16)
    for s, t in zip(
        "ABCDEFGH", ("Spiel", "Uhrzeit", "Mannschaft 1", "Mannschaft 2", "Tore 1", "Tore 2", "Punkte 1", "Punkte 2")
    ):
        zelle(w, f"{s}3", t, True, KOPF_, True, mitte=s not in "CD")
    # Jede gegen jede, keine Mannschaft spielt dreimal hintereinander
    S = [(4, 5), (6, 7), (4, 6), (5, 7), (4, 7), (5, 6)]
    for i, (a, b) in enumerate(S):
        z = 4 + i
        zelle(w, f"A{z}", i + 1, rand=True, mitte=True)
        zelle(w, f"B{z}", None, rand=True, art="hh:mm", mitte=True)
        zelle(w, f"C{z}", f"=Tabelle!$A${a}", rand=True)
        zelle(w, f"D{z}", f"=Tabelle!$A${b}", rand=True)
        for s in "EF":
            zelle(w, f"{s}{z}", None, rand=True, mitte=True)
        for s, (x, y) in zip("GH", ("EF", "FE")):
            f = f'=IF(OR({x}{z}="",{y}{z}=""),"",IF({x}{z}>{y}{z},3,IF({x}{z}={y}{z},1,0)))'
            zelle(w, f"{s}{z}", None if i else f, rand=True, mitte=True, fuell=FELD if i else None)
    kasten(
        w,
        "J3:N18",
        [
            "So geht es",
            "1. Wechselt zum Blatt „Tabelle“ und tragt dort die vier Mannschaften ein. Hier erscheinen sie von selbst.",
            "2. In der ersten Zeile stehen die Formeln für die Punkte schon da. Markiert G4 und H4 und zieht sie am kleinen Quadrat nach unten.",
            "3. Tragt erfundene Tore ein. Sieg 3 Punkte, Unentschieden 1 Punkt, Niederlage 0. Stimmt das?",
            "4. Ergänzt die Uhrzeiten. Rechnet Pausen ein!",
            "5. Löscht die erfundenen Tore wieder und gestaltet den Plan in euren Farben.",
        ],
    )
    breiten(w, A=8, B=10, C=20, D=20, E=9, F=9, G=11, H=11, I=3, J=11, K=11, L=11, M=11, N=11)
    druck(w)

    t = wb.create_sheet("Tabelle")
    zelle(t, "A1", "Tabelle", True, groesse=16)
    for s, x in zip("ABCDEF", ("Mannschaft", "Punkte", "Tore", "Gegentore", "Differenz", "Platz")):
        zelle(t, f"{s}3", x, True, KOPF_, True, mitte=s != "A")
    B = lambda s: f"Spielplan!${s}$4:${s}$9"
    paar = lambda z, eins, zwei: f"=SUMIF({B('C')},A{z},{B(eins)})+SUMIF({B('D')},A{z},{B(zwei)})"
    for i, n in enumerate(("Rot", "Blau", "Grün", "Gelb")):
        z = 4 + i
        F = [
            paar(z, "G", "H"),
            paar(z, "E", "F"),
            paar(z, "F", "E"),
            f"=C{z}-D{z}",
            f'=1+COUNTIF(B$4:B$7,">"&B{z})+COUNTIFS(B$4:B$7,B{z},E$4:E$7,">"&E{z})',
        ]
        zelle(t, f"A{z}", n, rand=True, farbe=GRAU)
        for s, f in zip("BCDEF", F):
            zelle(t, f"{s}{z}", None if i else f, rand=True, mitte=True, fuell=FELD if i else None)
    kasten(
        t,
        "H3:L18",
        [
            "So geht es",
            "1. Ersetzt die Farben durch die Namen eurer Mannschaften.",
            "2. Zeile 4 rechnet schon. Markiert B4 bis F4 und zieht sie bis Zeile 7 nach unten.",
            "3. SUMMEWENN addiert nur die Zeilen, in denen der Name der Mannschaft steht. Sie kommt zweimal vor, weil eine Mannschaft links oder rechts im Spielplan stehen kann.",
            "4. Bei gleich vielen Punkten entscheidet die Differenz aus Toren und Gegentoren.",
            "5. Prüft einen Fall von Hand nach. Wer ist Erster?",
        ],
    )
    breiten(t, A=22, B=10, C=10, D=12, E=12, F=10, G=3, H=11, I=11, J=11, K=11, L=11)
    druck(t)
    fertig(wb, "turnierplan")


def umfrage():
    wb = Workbook()
    w = wb.active
    w.title = "Antworten"
    zelle(w, "A1", "Antworten: Jeder Fragebogen ist eine Zeile", True, groesse=16)
    for s, t in zip("ABCDEF", ("Bogen", "Klasse", "Frage 2", "Frage 3", "Frage 4", "Frage 5")):
        zelle(w, f"{s}3", t, True, KOPF_, True)
    BSP = [
        (5, "zu Fuß"),
        (6, "Bus, Tram oder U-Bahn"),
        (6, "Bus, Tram oder U-Bahn"),
        (8, "Fahrrad"),
        (5, "Bus, Tram oder U-Bahn"),
    ]
    for z in range(4, 104):
        i = z - 4
        zelle(w, f"A{z}", i + 1, rand=True, mitte=True)
        for s in "BCDEF":
            zelle(
                w,
                f"{s}{z}",
                BSP[i]["BC".index(s)] if i < len(BSP) and s in "BC" else None,
                rand=True,
                farbe=GRAU if i < len(BSP) else None,
                mitte=s == "B",
            )
    v = DataValidation(type="list", formula1="Auswertung!$A$5:$A$9", allow_blank=True)
    v.error, v.errorTitle, v.showErrorMessage = (
        "Bitte eine Antwort aus der Liste wählen.",
        "Das steht nicht auf dem Fragebogen",
        True,
    )
    w.add_data_validation(v)
    v.add("C4:C103")
    kasten(
        w,
        "H3:L20",
        [
            "So geht es",
            "1. Nummeriert eure Fragebögen mit Bleistift.",
            "2. Die grauen Zeilen sind nur Beispiele. Überschreibt sie.",
            "3. Eine Person liest vor, eine tippt. Nach zehn Bögen tauscht ihr.",
            "4. Bei Frage 2 öffnet sich eine Liste mit den Antworten. Sie kommt vom Blatt „Auswertung“.",
            "5. Schreibt jede Antwort immer genau gleich, sonst zählt Excel falsch.",
            "6. Hat jemand nichts angekreuzt, bleibt die Zelle leer.",
        ],
    )
    breiten(w, A=9, B=10, C=26, D=18, E=18, F=18, G=3, H=11, I=11, J=11, K=11, L=11)
    w.freeze_panes = "B4"
    druck(w)

    a = wb.create_sheet("Auswertung")
    zelle(a, "A1", "Auswertung", True, groesse=16)
    zelle(a, "A3", "Frage 2: Wie kommst du meistens zur Schule?", True, groesse=12)
    a["A3"].alignment = Alignment(wrap_text=False)
    for s, t in zip("ABC", ("Antwort", "Anzahl", "Anteil")):
        zelle(a, f"{s}4", t, True, KOPF_, True, mitte=s != "A")
    for i, t in enumerate(("zu Fuß", "Fahrrad", "Bus, Tram oder U-Bahn", "Auto", "anders")):
        z = 5 + i
        zelle(a, f"A{z}", t, rand=True)
        zelle(
            a,
            f"B{z}",
            None if i else f"=COUNTIF(Antworten!C$4:C$103,A{z})",
            rand=True,
            mitte=True,
            fuell=FELD if i else None,
        )
        zelle(
            a,
            f"C{z}",
            None if i else f'=IF(B$10=0,"",B{z}/B$10)',
            rand=True,
            art="0%",
            mitte=True,
            fuell=FELD if i else None,
        )
    zelle(a, "A10", "zusammen", True, rand=True)
    zelle(a, "B10", "=SUM(B5:B9)", True, rand=True, mitte=True)
    zelle(a, "C10", None, rand=True)
    zelle(a, "A12", "Frage 3: Eure Frage", True, groesse=12)
    for s, t in zip("ABC", ("Antwort", "Anzahl", "Anteil")):
        zelle(a, f"{s}13", t, True, KOPF_, True, mitte=s != "A")
    for z in range(14, 20):
        for s in "ABC":
            zelle(a, f"{s}{z}", None, rand=True, mitte=s != "A", fuell=FELD, art="0%" if s == "C" else None)
    kasten(
        a,
        "E3:I22",
        [
            "So geht es",
            "1. ZÄHLENWENN zählt, wie oft eine Antwort vorkommt. In B5 steht die Formel schon. Zieht sie nach unten.",
            "2. Macht dasselbe mit dem Anteil in C5.",
            "3. Ergibt „zusammen“ genauso viele, wie ihr Bögen habt? Wenn nicht, hat jemand eine Antwort anders geschrieben.",
            "4. Baut darunter die Tabelle für Frage 3. Aus der Spalte C$4:C$103 wird jetzt D$4:D$103.",
            "5. Markiert Antworten und Anzahl und fügt ein Diagramm ein. Säulen passen fast immer.",
            "6. Schreibt zu jedem Diagramm einen Satz: Was ist das Wichtigste daran?",
        ],
    )
    breiten(a, A=32, B=11, C=11, D=3, E=11, F=11, G=11, H=11, I=11)
    druck(a)
    fertig(wb, "umfrage")


# ================= PowerPoint =================
_quelle = open(HIER + "powerpoint-1-7.py", encoding="utf-8").read()
exec(_quelle[: _quelle.index("# ---------- Karl stellt sich vor")])


def knopf(s, t, x, y, w, h, ziel=None, farbe="E3E8EB", rand="17212B", groesse=20, form=None):
    """Schaltfläche mit Link auf eine andere Folie"""
    a = s.shapes.add_shape(form or MSO_SHAPE.ROUNDED_RECTANGLE, cm(x), cm(y), cm(w), cm(h))
    a.fill.solid()
    a.fill.fore_color.rgb = RGBColor.from_string(farbe)
    a.line.color.rgb, a.line.width = RGBColor.from_string(rand), Pt(2)
    a.shadow.inherit = False
    f = a.text_frame
    f.word_wrap = True
    f.text = t
    f.paragraphs[0].alignment, f.vertical_anchor = 2, 3  # in die Mitte
    r = f.paragraphs[0].runs[0].font
    r.size, r.bold, r.color.rgb = Pt(groesse), True, RGBColor.from_string("17212B")
    a.name = f"Knopf {t}"
    if ziel is not None:
        sprung(a, ziel)
    return a


def feld(s, t, x, y, w, h, groesse=20, farbe="17212B", fett=False, grund_=None, mitte=False):
    f = s.shapes.add_textbox(cm(x), cm(y), cm(w), cm(h))
    f.text_frame.word_wrap, f.text_frame.auto_size = True, 0  # Größe bleibt, wie sie ist
    if grund_:
        f.fill.solid()
        f.fill.fore_color.rgb = RGBColor.from_string(grund_)
        f.line.color.rgb = RGBColor.from_string("9AA7B0")
    for i, z in enumerate(t.split("\n")):
        p = f.text_frame.paragraphs[0] if not i else f.text_frame.add_paragraph()
        p.text = z
        if mitte:
            p.alignment = 2
        for r in p.runs:
            r.font.size, r.font.bold, r.font.color.rgb = Pt(groesse), fett, RGBColor.from_string(farbe)
    if mitte:
        f.text_frame.vertical_anchor = 3
    return f


def leere(P, titel_):
    s = P.slides.add_slide(P.slide_layouts[5])
    s.shapes.title.text = titel_
    return s


def nur_mit_knopf(P):
    """Ein Klick daneben blättert nicht mehr weiter"""
    for s in P.slides:
        s._element.append(etree.fromstring(f'<p:transition {NS} advClick="0"/>'))


def notiz(s, t):
    s.notes_slide.notes_text_frame.text = t


SCHLICHT = ("17212B", "33424B", "5B676D", "FFD21F", "1D7CA1", "8ED6F8", "3AA01E")


def rundgang():
    P = basis("Gerüst", SCHLICHT)
    start = leere(P, "[Name eures Rundgangs]")
    N = ("Eingang", "Bücherei", "Pausenhof")
    S = [leere(P, f"[Station {i}: {n}]") for i, n in enumerate(N, 1)]
    q = leere(P, "Quellen")
    # Plan auf der Startfolie: graue Rechtecke, gelbe Punkte zum Anklicken
    for x, y, w, h in (
        (1.3, 4.2, 9, 5.6),
        (10.3, 4.2, 12, 5.6),
        (22.3, 4.2, 10.2, 12.2),
        (1.3, 9.8, 6, 6.6),
        (7.3, 9.8, 15, 6.6),
    ):
        a = s_rechteck(start, x, y, w, h)
        a.name = "Raum"
    for i, (z, (x, y)) in enumerate(zip(S, ((3.6, 11.9), (14.8, 5.8), (26, 9.2))), 1):
        knopf(start, str(i), x, y, 2.2, 2.2, z, "FFD21F", groesse=28, form=MSO_SHAPE.OVAL)
    knopf(start, "Quellen", 27.4, 1.2, 5, 1.6, q, groesse=16)
    feld(
        start,
        "Zeichnet hier euren eigenen Plan und setzt für jede Station einen Punkt hinein.",
        8.2,
        12,
        13.2,
        2.2,
        16,
        "5B676D",
    )
    notiz(
        start,
        "Neuer Punkt: einen gelben Kreis kopieren, Rechtsklick, Link bearbeiten, „Aktuelles Dokument“, passende Folie wählen.",
    )
    for s in S:
        feld(
            s,
            "[Euer Foto. Kein Mensch darf darauf zu erkennen sein.]",
            1.3,
            4.2,
            17.4,
            11.4,
            18,
            "5B676D",
            grund_="EEF1F2",
            mitte=True,
        )
        feld(s, "[Zwei bis drei Sätze: Was passiert hier? Was sieht man auf dem Foto nicht?]", 19.8, 4.2, 12.6, 7, 22)
        knopf(s, "Zurück zum Plan", 24.6, 15.6, 7.8, 1.9, start, "FFD21F")
        notiz(
            s,
            "Baut zuerst eine Station ganz fertig. Kopiert sie dann links in der Übersicht mit Strg + D. Der Knopf „Zurück“ funktioniert in der Kopie sofort.",
        )
    feld(
        q,
        "[Fotos: selbst aufgenommen, Monat und Jahr]\n[Fakten: Name der Seite, Adresse, Datum]\n[Symbole: Name, Lizenz, Fundort]",
        1.3,
        4.2,
        31,
        8,
        22,
    )
    knopf(q, "Zurück zum Plan", 24.6, 15.6, 7.8, 1.9, start, "FFD21F")
    nur_mit_knopf(P)
    speichern(P, "IT-2-8-5-rundgang")


def s_rechteck(s, x, y, w, h):
    a = s.shapes.add_shape(MSO_SHAPE.RECTANGLE, cm(x), cm(y), cm(w), cm(h))
    a.fill.solid()
    a.fill.fore_color.rgb = RGBColor.from_string("EEF1F2")
    a.line.color.rgb, a.line.width = RGBColor.from_string("5B676D"), Pt(3)
    a.shadow.inherit = False
    return a


def quiz():
    P = basis("Gerüst", SCHLICHT)
    namen = (
        "[Name eures Spiels]",
        "[Frage 1]",
        "Richtig!",
        "Fast!",
        "Das Zahlenschloss",
        "Klick, klick, nichts passiert",
        "Offen!",
        "Geschafft!",
    )
    start, frage, ja, tipp, schloss, zu, offen, ende = (leere(P, n) for n in namen)
    feld(start, "[Ein Satz: Worum geht es, und was ist das Ziel?]", 1.3, 4.4, 31, 3, 24)
    knopf(start, "Los geht’s!", 12.4, 10, 9, 2.8, frage, "FFD21F", groesse=28)
    feld(frage, "[Hier steht eure Frage. Ein Bild darf dazu.]", 1.3, 4.2, 31, 3.4, 24)
    for i, (t, z) in enumerate((("[falsche Antwort]", tipp), ("[richtige Antwort]", ja), ("[falsche Antwort]", tipp))):
        knopf(frage, t, 1.3 + i * 10.6, 9.2, 9.8, 3.6, z)
    notiz(
        frage,
        "Drei Folien gehören zusammen: Frage, Richtig, Tipp. Für die nächste Frage alle drei markieren und mit Strg + D kopieren. Danach die Links in den Kopien anpassen: Rechtsklick, Link bearbeiten.",
    )
    feld(ja, "[Ein Satz, der erklärt, warum das stimmt]", 1.3, 4.4, 31, 3, 24)
    knopf(ja, "Weiter", 12.4, 10, 9, 2.8, schloss, "BFE8A8", groesse=28)
    feld(tipp, "[Ein Tipp, der weiterhilft, aber nicht alles verrät]", 1.3, 4.4, 31, 3, 24)
    knopf(tipp, "Noch einmal", 12.4, 10, 9, 2.8, frage, "FFD21F", groesse=28)
    feld(schloss, "[Hier steht das Rätsel, aus dem man die Zahl herausfindet.]", 1.3, 4.2, 31, 2.4, 22)
    for i, c in enumerate(("137", "173", "317", "371", "713", "731")):
        knopf(schloss, c, 4.6 + (i % 3) * 8.6, 7.8 + (i // 3) * 4.4, 7.4, 3.4, offen if c == "371" else zu, groesse=36)
    notiz(
        schloss,
        "Nur die 371 führt weiter, alle anderen Zahlen zur Folie „Klick, klick, nichts passiert“. Ändert die Zahlen und merkt euch, welcher Knopf der richtige ist.",
    )
    feld(zu, "[Tippkarte Nummer 5 hilft euch weiter.]", 1.3, 4.4, 31, 3, 24)
    knopf(zu, "Zurück zum Schloss", 11.4, 10, 11, 2.8, schloss, "FFD21F", groesse=26)
    feld(offen, "[Was liegt hinter der Tür? Und wohin geht es jetzt?]", 1.3, 4.4, 31, 3, 24)
    knopf(offen, "Weiter", 12.4, 10, 9, 2.8, ende, "BFE8A8", groesse=28)
    feld(ende, "[Lob, Name des Teams und eure Quellen]", 1.3, 4.4, 31, 3, 24)
    knopf(ende, "Noch eine Runde", 12.4, 10, 9, 2.8, start, "FFD21F", groesse=26)
    nur_mit_knopf(P)
    speichern(P, "IT-2-8-5-quiz")


if __name__ == "__main__":
    for f in (spielanleitung, fragebogen, flyer, preisrechner, turnierplan, umfrage, rundgang, quiz):
        f()
    for n in ("rundgang", "quiz"):
        gleiche_zeit(f"powerpoint/IT-2-8-5-{n}.pptx")
    print("8 Vorlagen geschrieben")

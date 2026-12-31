"""Excel-Tabelle zu Modul 2.4.6 (Edi erfindet), Stunde 9: Was kostet der Spaß?

Aufruf im Ordner der Webseite: python3 erzeuger/excel-2-4-6.py
Danach steht unter excel/IT-2-4-6-kalkulation.xlsx eine Datei mit drei Blättern:

  Edi           Angaben zum Klemmast (blau) und neun leere Formelfelder (gelb). Stimmt eine Formel, wird das Feld grün,
                sonst rot. Stimmen alle, erscheint unten die Kontrollzahl. Das Blatt ist ohne Passwort geschützt,
                damit niemand aus Versehen die Angaben löscht: Überprüfen, Blattschutz aufheben.
  Mein Produkt  dieselbe Tabelle für das eigene Produkt
  Hilfe         kurze Spickzettel

Die Kontrollzahl steht auch in inhalte/informatik/modul-2-4-6.js. Wer oben die Angaben oder unten KONTROLLE ändert, passt
sie dort an. Das prüft tests/modul-2-4-6.py.
"""

import os
from io import BytesIO

from openpyxl import Workbook
from openpyxl.drawing.image import Image as Bild
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Protection, Side
from playwright.sync_api import sync_playwright

from ort import SEITE

os.chdir(SEITE)
ZIEL = "excel/IT-2-4-6-kalkulation.xlsx"

# Zeile, Name, Wert bei Edi, Vorgabe beim eigenen Produkt, Zahlenformat, Einheit
EURO = '#,##0.00\\ "€"'
ANGABEN = [
    (5, "Filament", 20, 20, EURO, "für 1 kg, also eine Rolle"),
    (6, "Gewicht", 17, None, '0.0\\ "g"', "schätzt der Modell-Check in der Akte"),
    (7, "Druckzeit", 50, None, '0\\ "min"', "schätzt der Modell-Check in der Akte"),
    (8, "Drucker und Strom", 1.2, 1.2, EURO, "für 1 Stunde"),
    (9, "Handarbeit", 10, None, '0\\ "min"', "entgraten, prüfen, einpacken"),
    (10, "Lohn", 15, 15, EURO, "für 1 Stunde Handarbeit"),
    (11, "Verpackung", 0.3, 0.3, EURO, "Tüte oder Schachtel mit Etikett"),
    (12, "Gewinnzuschlag", 0.2, 0.2, "0%", "von den Selbstkosten"),
]
# Zeile, Name, richtige Formel, Tipp
RECHNUNG = [
    (14, "Material", "B5*B6/1000", "Preis für 1 kg mal Gramm, geteilt durch 1000"),
    (15, "Maschine und Strom", "B7/60*B8", "Minuten durch 60, mal Preis für 1 Stunde"),
    (16, "Handarbeit", "B9/60*B10", "genauso, nur mit dem Lohn"),
    (17, "Verpackung", "B11", "einfach von oben übernehmen"),
    (18, "Selbstkosten", "SUM(B14:B17)", "alles darüber zusammen"),
    (19, "Gewinn", "B18*B12", "Selbstkosten mal Gewinnzuschlag"),
    (20, "Nettopreis", "B18+B19", "Selbstkosten plus Gewinn"),
    (21, "Mehrwertsteuer", "B20*0.19", "19 % vom Nettopreis"),
    (22, "Verkaufspreis", "B20+B21", "Nettopreis plus Mehrwertsteuer"),
]
KONTROLLE = "ROUND(B22*199.1,0)"

HILFE = [
    ("Eine Formel schreiben", "Gelbes Feld anklicken, = tippen, Zelle anklicken, Rechenzeichen tippen, nächste Zelle anklicken, Enter.", "=B5*B6"),
    ("Rechenzeichen", "plus +    minus -    mal *    geteilt /\nPunkt vor Strich gilt auch hier.", "=B7/60*B8"),
    ("Minuten in Stunden", "Eine Stunde hat 60 Minuten. Teile deshalb durch 60.", "30 min sind 30/60 = 0,5 Stunden"),
    ("Alles zusammenzählen", "=SUMME( tippen, mit der Maus über die Zahlen ziehen, ) tippen, Enter.", "=SUMME(B14:B17)"),
    ("Prozent", "Grundwert mal Prozentsatz. In einer Formel darfst du das Prozentzeichen mitschreiben.", "=B20*19%"),
    ("Netto und brutto", "Netto ist ohne Steuer, brutto ist mit Steuer. Auf dem Preisschild steht immer brutto.", "4,97 € netto sind 5,91 € brutto"),
    ("Formeln kopieren", "Gelbe Felder markieren, Strg und C, auf dem anderen Blatt B14 anklicken, Strg und V. Excel nimmt von selbst die Zahlen von dort.", ""),
    ("##### in der Zelle", "Die Spalte ist zu schmal. Zieh sie oben zwischen den Buchstaben breiter.", ""),
    ("Fehlermeldungen", "Durch 0 oder ein leeres Feld geteilt: #DIV/0!\nFunktion falsch geschrieben: #NAME?\nMit Text statt mit einer Zahl gerechnet: #WERT!", ""),
]  # fmt: skip

SCHRIFT = "Calibri"
duenn = Side(style="thin", color="9AA7B0")
RAHMEN = Border(left=duenn, right=duenn, top=duenn, bottom=duenn)
fuell = lambda f: PatternFill("solid", start_color=f, end_color=f)
BLAU, GELB, GRAU, GRUEN, ROT = "CFE8F4", "FFF0A3", "DFE4E8", "BFE8A8", "F9C0BA"


def figur(name, breite):
    """Zeichnet eine Figur mit dem Browser als PNG, doppelt so groß, damit sie scharf bleibt"""
    with open(f"bilder/figuren/{name}.svg", encoding="utf-8") as f:
        svg = f.read()
    with sync_playwright() as p:
        b = p.chromium.launch()
        s = b.new_page(viewport={"width": breite, "height": breite}, device_scale_factor=2)
        s.set_content(
            f'<style>*{{margin:0}}svg{{display:block;width:{breite}px;height:auto}}</style><div id="f">{svg}</div>'
        )
        png = s.locator("svg").first.screenshot(omit_background=True)
        b.close()
    bild = Bild(BytesIO(png))
    bild.width, bild.height = bild.width / 2, bild.height / 2
    return bild


def tabelle(w, titel, edi):
    fett = Font(name=SCHRIFT, bold=True, size=12)
    normal = Font(name=SCHRIFT, size=12)
    klein = Font(name=SCHRIFT, size=11, color="5B676D")
    platz = lambda s: Alignment(horizontal="right" if s == 2 else "left", vertical="center", indent=1)
    w["A1"] = titel
    w["A1"].font = Font(name=SCHRIFT, bold=True, size=18)
    w["A2"] = (
        "Blaue Felder: die Angaben. Gelbe Felder: deine Formeln."
        if edi
        else "Zuerst die leeren blauen Felder ausfüllen. Danach die gelben: Du darfst deine Formeln vom Blatt „Edi“ kopieren."
    )
    w["A2"].font = klein
    for z, kopf in ((4, ("Angaben für ein Stück", "Wert", "")), (13, ("Rechnung", "Formel", "So rechnest du"))):
        for s, t in enumerate(kopf, 1):
            c = w.cell(z, s, t)
            c.font, c.fill, c.border, c.alignment = fett, fuell(GRAU), RAHMEN, platz(s)
    for z, name, wert, vorgabe, form, dazu in ANGABEN:
        for s, x in enumerate((name, wert if edi else vorgabe, dazu), 1):
            c = w.cell(z, s, x)
            c.font, c.border, c.alignment = (klein if s == 3 else normal), RAHMEN, platz(s)
        w.cell(z, 2).fill, w.cell(z, 2).number_format = fuell(BLAU), form
    for z, name, formel, tipp in RECHNUNG:
        wichtig = name in ("Selbstkosten", "Verkaufspreis")
        for s, x in enumerate((name, None, tipp), 1):
            c = w.cell(z, s, x)
            c.font, c.border, c.alignment = (klein if s == 3 else fett if wichtig else normal), RAHMEN, platz(s)
        c = w.cell(z, 2)
        c.fill, c.number_format, c.protection = fuell(GELB), EURO, Protection(locked=False)
        # Grün: Ergebnis stimmt. Rot: Es steht etwas da, aber es stimmt nicht.
        da = f"NOT(ISBLANK(B{z}))"
        w.conditional_formatting.add(
            f"B{z}",
            FormulaRule(
                formula=[f"AND({da},ISNUMBER(B{z}),ABS(N(B{z})-({formel}))<0.0005)"], fill=fuell(GRUEN), stopIfTrue=True
            ),
        )
        w.conditional_formatting.add(f"B{z}", FormulaRule(formula=[da], fill=fuell(ROT)))
    for s, b in (("A", 30), ("B", 16), ("C", 46), ("D", 4), ("E", 13), ("F", 13), ("G", 13)):
        w.column_dimensions[s].width = b
    for z in range(4, 23):
        w.row_dimensions[z].height = 20
    w.page_setup.orientation = "landscape"
    w.page_setup.paperSize = 9
    w.page_setup.fitToWidth, w.page_setup.fitToHeight = 1, 1
    w.sheet_properties.pageSetUpPr.fitToPage = True


def kasten(w, oben, unten, zeilen):
    w.merge_cells(f"E{oben}:G{unten}")
    c = w[f"E{oben}"]
    c.value = "\n".join(zeilen)
    c.fill = fuell("E3F6FA")
    c.font = Font(name=SCHRIFT, size=12)
    c.alignment = Alignment(wrap_text=True, vertical="top")


def mappe():
    wb = Workbook()
    e = wb.active
    e.title = "Edi"
    tabelle(e, "Edis Klemmast: Was kostet ein Stück?", True)
    kasten(
        e,
        4,
        14,
        [
            "So geht es",
            "",
            "1. Schreib in jedes gelbe Feld eine Formel. Klick die Zellen an, statt Zahlen abzutippen.",
            "",
            "2. Grün heißt: stimmt. Rot heißt: noch einmal ansehen.",
            "",
            "3. Alles grün? Dann steht unten die Kontrollzahl.",
        ],
    )
    # Alle Formeln da, alle Ergebnisse richtig? Erst dann kommt die Kontrollzahl.
    stimmt = ",".join(f"ABS(B{z}-({f}))<0.0005" for z, _, f, _ in RECHNUNG)
    alle = "B14:B22"
    e["A24"] = "Kontrolle"
    e["A24"].font = Font(name=SCHRIFT, bold=True, size=12)
    e["B24"] = (
        f'=IF(COUNT({alle})<9,"Es fehlen noch Formeln.",'
        f'IF(IFERROR(SUMPRODUCT(--_xlfn.ISFORMULA({alle})),9)<9,"Überall Formeln, keine getippten Zahlen!",'
        f'IF(AND({stimmt}),{KONTROLLE},"Schau dir die roten Felder noch einmal an.")))'
    )
    e["B24"].font = Font(name=SCHRIFT, bold=True, size=14)
    e["B24"].alignment = Alignment(horizontal="left")
    e["B24"].protection = Protection(locked=True, hidden=True)
    e.add_image(figur("edi-rechnet", 190), "E16")
    e.protection.sheet = True
    e.protection.formatColumns = False
    e.protection.formatCells = False

    m = wb.create_sheet("Mein Produkt")
    tabelle(m, "Mein Produkt: Was kostet ein Stück?", False)
    kasten(
        m,
        4,
        11,
        [
            "Danach",
            "",
            "Übertrag die Ergebnisse in deine Produktakte. Speichere die Datei unter deinem Namen.",
        ],
    )
    kasten(
        m,
        13,
        22,
        [
            "Für Schnelle",
            "",
            "Markiere A14 bis B17 und füge ein Kreisdiagramm ein. Was ist am teuersten?",
            "",
            "Was ändert sich, wenn du nur halb so lange zum Einpacken brauchst?",
        ],
    )

    h = wb.create_sheet("Hilfe")
    h["A1"] = "Hilfe"
    h["A1"].font = Font(name=SCHRIFT, bold=True, size=18)
    for s, t in enumerate(("Das willst du tun", "So geht es", "Beispiel"), 1):
        c = h.cell(3, s, t)
        c.font, c.fill, c.border = Font(name=SCHRIFT, bold=True, size=12), fuell(GRAU), RAHMEN
    for z, zeile in enumerate(HILFE, 4):
        for s, t in enumerate(zeile, 1):
            c = h.cell(z, s, t or None)
            c.font, c.border = Font(name=SCHRIFT, size=12, bold=s == 1), RAHMEN
            c.alignment = Alignment(wrap_text=True, vertical="top")
            if t.startswith("="):  # Beispiel zeigen, nicht ausrechnen
                c.data_type, c.quotePrefix = "s", True
        h.row_dimensions[z].height = 17 * sum(1 + len(t) // 64 for t in zeile[1].split("\n")) + 8
    for s, b in (("A", 26), ("B", 66), ("C", 32)):
        h.column_dimensions[s].width = b
    h.page_setup.orientation = "landscape"
    h.page_setup.paperSize = 9
    h.page_setup.fitToWidth, h.page_setup.fitToHeight = 1, 0
    h.sheet_properties.pageSetUpPr.fitToPage = True
    for w, f in ((e, "0D8FA8"), (m, "EE7A1A"), (h, "FFD21F")):
        w.sheet_properties.tabColor = f
        w.sheet_view.showGridLines = False
    wb.properties.title = "Kalkulation zu Modul 2.4.6"
    wb.properties.creator = "Herr Berglehner"
    return wb


if __name__ == "__main__":
    mappe().save(ZIEL)
    print(ZIEL)

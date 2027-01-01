"""Baut Excel-Dateien für die Module 2.2.1 und 2.2.2: eine Startdatei für die Klasse und dazu die fertige Lösung.

Die Lösungen liegen nur in einem Ordner unter /tmp. Aus ihnen entstehen die Bilder „So sieht es fertig aus“, und die Tests
prüfen damit den Excel-Check. Auf die Webseite kommen nur die Startdateien.

    @datei("wiebke-01-buffet", "/tmp/wiebke")                    Name der Datei, Ordner für die Lösung
    def bau(d):                                                  läuft zweimal: d.fertig ist False, dann True
        b = d.blatt("Buffet", "Beweisstück 1: Die Buffetliste", "Stand um 17 Uhr", [22, 11, 11])
        b.kopf(4, ["Speise", "geliefert", "fehlt"])
        b.zeile(5, ["Breze", 150, X("=B5-7")])                   X: fehlt in der Startdatei, das Feld ist dort gelb
        b.format("C5:C9", "0.00")
        if d.fertig: …                                           Schritte, die nur in der Lösung stehen

Formeln stehen hier englisch und mit Komma, so wie in der Datei. Ausgerechnet werden sie von LibreOffice (rechne).
"""

import json
import os
import subprocess
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Protection, Side
from openpyxl.utils import get_column_letter

SCHRIFT = "Calibri"
LINIE = Side(style="thin", color="A9B4BA")
RAHMEN = Border(left=LINIE, right=LINIE, top=LINIE, bottom=LINIE)
BLAU, GELB, GRAU, GRUEN, ROT = "DDEFF8", "FFF2B3", "DFE4E8", "C9EBB8", "F9C8C3"
EURO = '#,##0.00\\ "€"'


def fuell(f):
    return PatternFill("solid", start_color=f, end_color=f)


class X:
    """Lösung: In der Startdatei bleibt das Feld leer und gelb"""

    def __init__(self, wert, form=None, gelb=True):
        self.wert, self.form, self.gelb = wert, form, gelb


class Blatt:
    def __init__(self, datei, w):
        self.d, self.w = datei, w

    def titel(self, t, unter, farbe):
        w = self.w
        w["A1"] = t
        w["A1"].font = Font(name=SCHRIFT, bold=True, size=16)
        if unter:
            w["A2"] = unter
            w["A2"].font = Font(name=SCHRIFT, size=11, color="5B676D")
        w.sheet_properties.tabColor = farbe

    def kopf(self, z, L, s=1, farbe=None, hoch=None):
        for i, t in enumerate(L):
            if t is None:
                continue
            c = self.w.cell(z, s + i, t)
            c.font = Font(name=SCHRIFT, bold=True, size=12)
            c.fill, c.border = fuell(farbe or self.d.kopffarbe), RAHMEN
            c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        if hoch:
            self.w.row_dimensions[z].height = hoch
        return self

    def zelle(self, a, x, form=None, farbe=None, fett=False, rahmen=True, mitte=None):
        c = self.w[a] if isinstance(a, str) else self.w.cell(*a)
        offen = isinstance(x, X)
        if offen:
            form = x.form or form
            if self.d.fertig:
                c.value = x.wert
            if x.gelb:
                farbe = farbe or GELB
        else:
            c.value = x
        c.font = Font(name=SCHRIFT, size=12, bold=fett)
        if rahmen:
            c.border = RAHMEN
        if farbe:
            c.fill = fuell(farbe)
        if form:
            c.number_format = form
        wert = x.wert if offen else x
        links = isinstance(wert, str) and not wert.startswith("=")
        # Kommt bei WENN ein Text heraus, steht er in der Mitte
        mitte = (
            mitte
            if mitte is not None
            else isinstance(wert, str) and wert.startswith("=IF(") and '"' in wert.split(",", 1)[1]
        )
        c.alignment = Alignment(
            horizontal="center" if mitte else ("left" if links else "right"),
            vertical="center",
            indent=0 if mitte else 1,
        )
        return c

    def zeile(self, z, L, s=1, **o):
        for i, x in enumerate(L):
            if x is not None:
                self.zelle((z, s + i), x, **o)
        return self

    def format(self, bereich, form):
        for r in self.w[bereich] if ":" in bereich else ((self.w[bereich],),):
            for c in r:
                c.number_format = form
        return self

    def farbe(self, bereich, f):
        for r in self.w[bereich] if ":" in bereich else ((self.w[bereich],),):
            for c in r:
                c.fill = fuell(f)
        return self

    def text(self, a, t, groesse=11, farbe="5B676D", fett=False):
        c = self.w[a]
        c.value = t
        c.font = Font(name=SCHRIFT, size=groesse, color=farbe, bold=fett)
        c.alignment = Alignment(vertical="center")
        return self

    def frei(self, bereich, ja=True):
        for r in self.w[bereich] if ":" in bereich else ((self.w[bereich],),):
            for c in r:
                c.protection = Protection(locked=not ja)
        return self


class Datei:
    """Baut jede Datei zweimal. Die with-Anweisung ruft den Block nur einmal auf, deshalb gibt es baue()."""

    def __init__(self, name, loesung, farbe="FFD21F", kopffarbe="FFE27A"):
        self.name, self.loesung, self.farbe, self.kopffarbe = name, loesung, farbe, kopffarbe
        self.fertig = False
        self.wb = None

    def blatt(self, name, titel=None, unter=None, breiten=(), zoom=120):
        w = self.wb.create_sheet(name)
        b = Blatt(self, w)
        if titel:
            b.titel(titel, unter, self.farbe)
        for i, x in enumerate(breiten, 1):
            w.column_dimensions[get_column_letter(i)].width = x
        w.sheet_view.zoomScale = zoom
        w.sheet_format.defaultRowHeight = 18
        w.sheet_format.customHeight = True
        w.row_dimensions[1].height = 27
        return b


ALLE = []


def datei(name, loesung, **o):
    """@datei("wiebke-01-buffet", ORT) vor einer Funktion bau(d)"""

    def merk(bau):
        ALLE.append((name, loesung, bau, o))
        return bau

    return merk


def schreibe(nur=()):
    """Alle gemerkten Dateien bauen und ausrechnen lassen"""
    pfade = []
    for name, loesung, bau, o in ALLE:
        if nur and not any(n in name for n in nur):
            continue
        for fertig in (False, True):
            d = Datei(name, loesung, **o)
            d.fertig = fertig
            d.wb = Workbook()
            d.wb.remove(d.wb.active)
            d.wb.properties.creator = "herrberglehner.de"
            d.wb.properties.title = name
            bau(d)
            d.wb.active = 0
            for w in d.wb.worksheets:
                w.sheet_view.tabSelected = w is d.wb.worksheets[0]
                w.page_setup.orientation = "landscape" if w.max_column > 7 else "portrait"
                w.page_setup.paperSize = 9
                w.page_setup.fitToWidth, w.page_setup.fitToHeight = 1, 0
                w.sheet_properties.pageSetUpPr.fitToPage = True
            ziel = Path(loesung) / f"{name}.xlsx" if fertig else Path("excel") / f"{name}.xlsx"
            ziel.parent.mkdir(parents=True, exist_ok=True)
            d.wb.save(ziel)
            pfade.append(ziel)
    rechne(pfade)
    return pfade


def rechne(pfade):
    """LibreOffice trägt die Ergebnisse ein, sonst zeigen manche Programme leere Felder"""
    helfer = next(Path("/root/.claude/skills").rglob("xlsx/scripts/recalc.py"), None) or os.environ.get("RECALC")
    if not helfer:
        print(
            "recalc.py nicht gefunden: Die Dateien enthalten noch keine ausgerechneten Werte. Excel rechnet sie beim Öffnen aus."
        )
        return
    for p in pfade:
        r = subprocess.run(["python3", str(helfer), str(p), "60"], capture_output=True, text=True, check=False)
        try:
            e = json.loads(r.stdout)
        except ValueError:
            print("FEHLER", p, r.stdout[-300:], r.stderr[-300:])
            continue
        if e.get("error") or e.get("total_errors"):
            print("ACHTUNG", p, json.dumps(e, ensure_ascii=False)[:400])

"""Dateien für den Serienbrief in Modul 2.3.1, Kachel 13 (Post für alle).

python3 erzeuger/serienbrief-2-3-1.py

word/abe-13-einladung.docx       Vorlage mit den Stellen [Anschrift], [Name] und [Anreise]
excel/abe-13-empfaenger.xlsx     zehn Empfänger, genau so, wie sie die Datenwerkstatt ausgibt
bilder/daten/ziel-brief.jpg      so sieht der Brief an Falk Turm aus
/tmp/abe-serienbrief             fertiges Muster mit den Seriendruckfeldern. Damit prüft tests/modul-2-3-1.py den Word-Check
"""

import json
import subprocess
from pathlib import Path

from docx_bau import Dokument, rpr
from PIL import Image
from playwright.sync_api import sync_playwright

HIER = Path(__file__).resolve().parent.parent
TMP = Path("/tmp/abe-serienbrief")
A = dict(schrift="Arial", groesse=11, nach=0, zeile=1)
BRAUN = "8A5A2B"
FELDER = ["Vorname", "Nachname", "Strasse", "Hausnr", "PLZ"]
FLIEGT = ("Flieg am besten direkt zum Turm.", "Nimm die S-Bahn bis Marienplatz.")


def kopfbild():
    """Abes Kopf als PNG, Word kann mit SVG nicht überall umgehen"""
    with sync_playwright() as p:
        b = p.chromium.launch()
        s = b.new_page(viewport={"width": 300, "height": 300})
        s.goto((HIER / "bilder/daten/kopf-abe.svg").as_uri())
        s.screenshot(path=TMP / "abe.png", omit_background=True)
        b.close()
    return TMP / "abe.png"


def empfaenger():
    """Dieselbe Datei, die man in Kachel 13 selbst herunterlädt"""
    js = """
      const fs = require("fs"), D = (global.DATEN = require("./js/daten/kern.js"));
      require("./js/daten/sql.js"); require("./js/daten/ausgabe.js");
      const B = require("./inhalte/informatik/daten-2-3-1.js");
      const E = D.sql(new D.Bank(B.danach()), "SELECT Vorname, Nachname, Strasse, Hausnr, PLZ, Fliegt FROM TIERE WHERE Wohnort = 'Altstadt'");
      fs.writeFileSync("excel/abe-13-empfaenger.xlsx", D.xlsx("Empfaenger", E.spalten, E.zeilen));
      console.log(JSON.stringify(E.zeilen));"""
    return json.loads(subprocess.run(["node", "-e", js], cwd=HIER, check=True, capture_output=True, text=True).stdout)


def feld(name, wert):
    return ("feld", f"MERGEFIELD {name}", wert)


def wenn(wert):
    """Word-Feld mit Regel: { IF { MERGEFIELD Fliegt } = "Ja" "…" "…" }"""
    z = rpr(**A)
    marke = lambda art: f'<w:r>{z}<w:fldChar w:fldCharType="{art}"/></w:r>'
    text = lambda t: f'<w:r>{z}<w:instrText xml:space="preserve">{t}</w:instrText></w:r>'
    return (
        marke("begin")
        + text(" IF ")
        + marke("begin")
        + text(" MERGEFIELD Fliegt ")
        + marke("separate")
        + text(wert)
        + marke("end")
        + text(f' = "Ja" "{FLIEGT[0]}" "{FLIEGT[1]}" ')
        + marke("separate")
        + f"<w:r>{z}<w:t>{FLIEGT[wert != 'Ja']}</w:t></w:r>"
        + marke("end")
    )


def brief(bild, anschrift, name, anreise):
    d = Dokument("Einladung", design="abe", raender=(4.2, 2.0, 2.0, 2.5))
    d.kopf(
        [
            d.bild_xml(bild, 2.2, alt="Abe Frage"),
            ("   Detektei Frage & Partner", dict(groesse=20, fett=True, farbe=BRAUN)),
        ],
        bilder=[bild],
    )
    d.fuss("Detektei Frage & Partner, Viktualienmarkt, München. Fragen kostet nichts.", groesse=9, ausrichtung="mitte")
    for z in anschrift:
        d.absatz(*z, **A)
    for _ in range(4 - len(anschrift) + 2):
        d.absatz("", **A)
    d.absatz("München, 18. Juni 2026", **{**A, "ausrichtung": "rechts"})
    d.absatz("", **A).absatz("", **A)
    d.absatz("Wir rufen nach Gustl, ruf mit!", **{**A, "fett": True, "groesse": 14})
    d.absatz("", **A)
    d.absatz("Hallo ", name, ",", **A).absatz("", **A)
    d.absatz(
        "am Samstag, 20. Juni 2026, um 12 Uhr treffen wir uns auf dem Marienplatz. Wir rufen so laut nach Gustl, dass er es bis zum See hört.",
        **A,
    )
    d.absatz("", **A).absatz(anreise, **A).absatz("", **A)
    d.absatz("Bring gute Laune mit und eine laute Stimme. Um 12:15 Uhr gibt es Brezen für alle.", **A)
    d.absatz("", **A).absatz("Bis Samstag!", **A).absatz("", **A)
    d.absatz("Abe Frage", **A)
    return d


TMP.mkdir(exist_ok=True)
BILD = kopfbild()
ZEILEN = empfaenger()
brief(BILD, [["[Anschrift]"]], "[Name]", "[Anreise]").speichere("word/abe-13-einladung.docx")
falk = next(z for z in ZEILEN if z[1] == "Turm")
F = {n: feld(n, w) for n, w in zip(FELDER, falk)}
muster = brief(
    BILD,
    [[F["Vorname"], " ", F["Nachname"]], [F["Strasse"], " ", F["Hausnr"]], [F["PLZ"], " München"]],
    F["Vorname"],
    wenn("Ja" if falk[5] else "Nein"),
).speichere(TMP / "Einladung.docx")
subprocess.run(
    ["soffice", "--headless", "--convert-to", "pdf", "--outdir", str(TMP), str(TMP / "Einladung.docx")],
    check=True,
    capture_output=True,
)
subprocess.run(
    ["pdftoppm", "-r", "110", "-png", "-singlefile", str(TMP / "Einladung.pdf"), str(TMP / "seite")], check=True
)
b = Image.open(TMP / "seite.png").convert("RGB")
b = b.crop((0, 0, b.width, round(b.height * 0.66))).resize((760, round(b.height * 0.66 * 760 / b.width)), Image.LANCZOS)
b.save(HIER / "bilder/daten/ziel-brief.jpg", quality=84, optimize=True, progressive=True)
for f in ("word/abe-13-einladung.docx", "excel/abe-13-empfaenger.xlsx", "bilder/daten/ziel-brief.jpg"):
    print(f, (HIER / f).stat().st_size, "Bytes")
print(len(ZEILEN), "Empfänger")

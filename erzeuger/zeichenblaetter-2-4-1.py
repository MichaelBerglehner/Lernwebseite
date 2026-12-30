"""Zeichenblätter für Modul 2.4.1 (Die Murmelbahn) zum Ausdrucken in Originalgröße, A4 hoch.

Aufruf im Ordner der Webseite: python3 erzeuger/zeichenblaetter-2-4-1.py          alles
                               python3 erzeuger/zeichenblaetter-2-4-1.py 03 08    nur diese Blätter

Ergebnis:
  arbeitsblaetter/IT-2-4-1-01.pdf …          ein PDF je Kapitel, dazu der QR-Code als .svg
  arbeitsblaetter/IT-2-4-1-alle.pdf          alle Blätter in einem PDF, zum Beispiel als Klassensatz
  arbeitsblaetter/IT-2-4-1-loesungen.pdf     Lösungen für das Zeichenbrett, genau an derselben Stelle auf dem Blatt

Was auf den Blättern steht, legt zeichenblaetter-2-4-1.js fest. Die Bilder darauf macht zeichnungen-2-4-1.js, das vorher
laufen muss.
"""

import json
import re
import subprocess
import sys

from playwright.sync_api import sync_playwright
from pypdf import PdfReader

from bauen import qr_code
from ort import HIER, SEITE

CSS = f"""@font-face{{font-family:Pop;src:url(file://{SEITE}schriften/poppins.woff)}}
@font-face{{font-family:Pop;font-weight:700;src:url(file://{SEITE}schriften/poppins-fett.woff)}}
@page{{size:210mm 297mm;margin:0}}
*{{box-sizing:border-box;print-color-adjust:exact;-webkit-print-color-adjust:exact}}
body{{margin:0;font:10.5pt/1.38 Pop,sans-serif;color:#11181b}}
section{{position:relative;width:210mm;height:297mm;overflow:hidden;break-after:page}}
section:last-child{{break-after:auto}}
section>svg{{position:absolute;inset:0;width:210mm;height:297mm}}
.kopf{{position:absolute;left:16mm;right:14mm;top:12.500mm;display:flex;justify-content:space-between;align-items:baseline;flex-direction:row-reverse}}
.kopf p{{margin:0;font-size:9pt;color:#4f5c63}}
h1{{margin:0;font-size:15pt;line-height:1.2}}
.auf{{position:absolute}}
h2{{display:flex;align-items:center;gap:2.200mm;margin:0 0 1.200mm;font-size:12pt;line-height:1.2}}
h2 b{{display:inline-grid;place-items:center;flex:none;width:6.600mm;height:6.600mm;border-radius:50%;background:#11181b;color:#fff;font-size:10pt}}
.auf p{{margin:0 0 1.200mm}}
ol{{margin:0;padding-left:5.500mm}}
.bild{{position:absolute}}
.bild img{{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}}
.klein{{position:absolute;margin:0;font-weight:700}}
.masse{{position:absolute;margin:0;font-size:7.500pt;color:#4f5c63;text-align:center}}"""

nur = sys.argv[1:]
d = json.loads(
    subprocess.run(["node", HIER + "zeichenblaetter-2-4-1.js"], capture_output=True, text=True, check=True).stdout
)

blaetter = dict(sorted(d["blaetter"].items()))  # JavaScript stellt "10" vor "01"

with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox", "--allow-file-access-from-files"])
    g = b.new_page()

    def druck(name, titel, seiten):
        html = (
            f'<!doctype html><html lang="de"><meta charset="utf-8"><title>{titel}</title><style>{CSS}</style>{seiten}'
        )
        open("/tmp/zeichenblatt.html", "w", encoding="utf-8").write(html)
        g.goto("file:///tmp/zeichenblatt.html")
        g.wait_for_timeout(250)
        # Text darf nicht aus dem Rahmen laufen
        zu_tief = g.evaluate(
            "[...document.querySelectorAll('section')].map((s, i) => [i + 1, Math.max(...[...s.querySelectorAll('.auf')].map(a => (a.getBoundingClientRect().bottom - s.getBoundingClientRect().top) / 3.7795))]).filter(x => x[1] > 258)"
        )
        t = g.pdf(prefer_css_page_size=True, print_background=True)
        # Immer dasselbe Datum, damit ein unverändertes Blatt auch als Datei gleich bleibt
        t = re.sub(rb"/(CreationDate|ModDate) \(D:\d{14}", rb"/\1 (D:20261230120000", t)
        ziel = f"{SEITE}arbeitsblaetter/{name}.pdf"
        open(ziel, "wb").write(t)
        n = len(PdfReader(ziel).pages)
        soll = seiten.count("<section>")
        print(
            f"{name}: {n} Seiten"
            + ("" if n == soll and not zu_tief else f"  ACHTUNG: {soll} erwartet, zu tief: {zu_tief}")
        )

    for nr, seiten in blaetter.items():
        if not nur or nr in nur:
            qr_code("IT-2-4-1-" + nr)
            druck("IT-2-4-1-" + nr, f"Zeichenblatt {int(nr)}, Modul 2.4.1", seiten)
    if not nur:
        druck("IT-2-4-1-alle", "Alle Zeichenblätter, Modul 2.4.1", "".join(blaetter.values()))
        druck("IT-2-4-1-loesungen", "Lösungen für das Zeichenbrett, Modul 2.4.1", d["loesungen"])
    b.close()

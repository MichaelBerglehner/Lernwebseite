"""Rennstrecke für den Ardubot zum Ausdrucken (arbeitsblaetter/IT-1-2-strecke.pdf), für Stunde 13 und 14 von Modul 1.2.

Acht Blätter A4 ergeben zusammengeklebt eine Runde von etwa 56 mal 82 cm, Blatt 9 ist eine Haltelinie.
Aufruf: strecke-1-2.py     Er braucht Playwright mit Chrome. Alle Maße in Millimetern.
"""

import os

from playwright.sync_api import sync_playwright

os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ZIEL = "arbeitsblaetter/IT-1-2-strecke.pdf"
RAND = 10  # so viel lassen die meisten Drucker frei
B, H = 190, 277  # bedruckte Fläche je Blatt
UEBER = 5  # so weit überlappen die Blätter beim Kleben
DICK = 25  # Breite der Linie
LINKS, RECHTS, OBEN, UNTEN, RUND = 75, 485, 75, 746, 200
# Die acht Blätter im Uhrzeigersinn, das Feld in der Mitte bleibt leer
BLATT = [(0, 0), (1, 0), (2, 0), (2, 1), (2, 2), (1, 2), (0, 2), (0, 1)]
RING = f"M{LINKS + RUND} {OBEN}H{RECHTS - RUND}a{RUND} {RUND} 0 0 1 {RUND} {RUND}V{UNTEN - RUND}a{RUND} {RUND} 0 0 1-{RUND} {RUND}H{LINKS + RUND}a{RUND} {RUND} 0 0 1-{RUND}-{RUND}V{OBEN + RUND}a{RUND} {RUND} 0 0 1 {RUND}-{RUND}Z"


def text(x, y, t, g=4, anker="start", dick=400):
    return f'<text x="{x}" y="{y}" font-size="{g}" text-anchor="{anker}" font-weight="{dick}">{t}</text>'


def karte(da):
    """Kleine Übersicht: welches Blatt ist das?"""
    return "".join(
        f'<rect x="{x * 7}" y="{y * 10}" width="7" height="10" fill="{"#ffe14d" if i == da else "#fff"}" stroke="#777" stroke-width=".4"/>'
        + text(x * 7 + 3.5, y * 10 + 6.6, i + 1, 4.4, "middle", 700)
        for i, (x, y) in enumerate(BLATT)
    )


def seite(n):
    x, y = BLATT[n]
    dx, dy = x * (B - UEBER), y * (H - UEBER)
    inhalt = f'<g transform="translate({RAND - dx} {RAND - dy})"><path d="{RING}" fill="none" stroke="#000" stroke-width="{DICK}"/></g>'
    if n == 7:
        # Start: Der Sensor steht auf der Innenkante, gefahren wird im Uhrzeigersinn (hier nach oben)
        k = RAND + LINKS + DICK / 2
        inhalt += (
            f'<path d="M{k + 34} {RAND + 150}H{k + 4}m7-6l-7 6 7 6" fill="none" stroke="#333" stroke-width="1.6"/>'
            + text(k + 38, RAND + 148.5, "Start: Setz den", 5, dick=700)
            + text(k + 38, RAND + 155, "Liniensensor auf", 5, dick=700)
            + text(k + 38, RAND + 161.5, "diese Kante.", 5, dick=700)
        )
        inhalt += (
            f'<path d="M{k + 60} {RAND + 132}v-34m-7 9l7-9 7 9" fill="none" stroke="#333" stroke-width="1.6"/>'
            + text(k + 45, RAND + 92, "Fahrtrichtung", 5)
        )
    # Hier wird geklebt: Die Blätter 2, 3, 4, 5 … liegen mit ihrer Kante auf der gestrichelten Linie
    innen = {
        0: (112, 190),
        1: (70, 205),
        2: (16, 190),
        3: (16, 40),
        4: (16, 40),
        5: (70, 36),
        6: (118, 40),
        7: (118, 215),
    }[n]
    hilfe = f'<g transform="translate({RAND + innen[0]} {RAND + innen[1]})">{karte(n)}{text(25, 5, f"Blatt {n + 1}", 7, dick=700)}</g>'
    return blatt(inhalt + hilfe, f"Ardubot-Strecke, Blatt {n + 1} von 8. In Originalgröße drucken (100 %).")


def blatt(inhalt, fuss):
    return (
        f'<svg viewBox="0 0 210 297"><defs><clipPath id="r{abs(hash(fuss))}"><rect x="{RAND}" y="{RAND}" width="{B}" height="{H}"/></clipPath></defs>'
        f'<g clip-path="url(#r{abs(hash(fuss))})">{inhalt}</g>'
        f'<rect x="{RAND}" y="{RAND}" width="{B}" height="{H}" fill="none" stroke="#999" stroke-width=".25" stroke-dasharray="2 2"/>'
        f'<g fill="#333">{text(RAND, 294.4, fuss + " An der Strichlinie schneiden, 5 mm überlappend kleben.", 2.9)}</g></svg>'
    )


halt = blatt(
    f'<rect x="0" y="{RAND + 120}" width="210" height="{DICK}"/>'
    + text(105, 210, "Haltelinie", 9, "middle", 700)
    + text(105, 219, "Für „Stopp an der Linie“ und „Haltestellen“ mehrmals drucken.", 5, "middle"),
    "Haltelinie für den Ardubot. In Originalgröße drucken (100 %).",
).replace("schneiden, 5 mm überlappend kleben.", "schneiden und auf den Boden kleben.")

html = (
    "<!DOCTYPE html><meta charset=utf-8><title>Strecke für den Ardubot</title><style>@page{size:210mm 297mm;margin:0}"
    "body{margin:0}svg{display:block;width:210mm;height:297mm;break-after:page;font-family:Poppins,sans-serif}svg:last-child{break-after:auto}</style>"
    + "".join(seite(n) for n in range(8))
    + halt
)
with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    s = browser.new_page()
    s.set_content(html)
    s.wait_for_timeout(300)
    s.pdf(path=ZIEL, prefer_css_page_size=True, print_background=True)
    browser.close()
print(ZIEL, os.path.getsize(ZIEL) // 1024, "KB")

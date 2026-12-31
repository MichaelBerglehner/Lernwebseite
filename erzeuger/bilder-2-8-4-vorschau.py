"""Modul 2.8.4: kleine Bilder der fertigen Seiten aus der Webwerkstatt, sie stehen neben den Aufträgen.

Aufruf im Ordner der Webseite: python3 erzeuger/bilder-2-8-4-vorschau.py              alle
                               python3 erzeuger/bilder-2-8-4-vorschau.py ag layout1   nur diese

Ergebnis: bilder/informatik/i284-w-….jpg. Welche gebraucht werden, steht in inhalte/informatik/modul-2-8-4.js bei bild, die Seiten
selbst stehen in vorlagen-2-8-4.js.
"""

import io
import os
import re
import sys

from ort import SEITE, server
from PIL import Image
from playwright.sync_api import sync_playwright

ORT = SEITE + "bilder/informatik/i284-w-"
# Diese Seiten brauchen Platz für mehrere Spalten
BREIT = {"layout1", "handy1", "handy2", "galerie1", "beispiel12", "beispiel13", "beispiel14"}
# Bei diesen ist nicht die Startseite zu sehen
SEITEN = {
    "beispiel7": "rezepte",
    "beispiel8": "kontakt",
    "beispiel11": "rezepte",
    "beispiel12": "rezepte",
    "beispiel13": "rezepte",
    "links1": "raketen",
}
AUFRAEUMEN = """() => {
  document.querySelector(".ws").classList.add("vorschau-gross", "zeigt-seite");
  document.querySelectorAll(".br-breite, .br-lupe").forEach(e => (e.style.display = "none"));
}"""


def main():
    text = open(SEITE + "inhalte/informatik/modul-2-8-4.js", encoding="utf-8").read()
    namen = sys.argv[1:] or sorted(set(re.findall(r"i284-w-(\w+)\.jpg", text)))
    gesamt = 0
    with sync_playwright() as p:
        b = p.chromium.launch()
        s = b.new_page()
        s.on("pageerror", lambda e: print("JS", e))
        s.goto(server() + "werkstatt.html")
        s.wait_for_timeout(300)
        for name in namen:
            breite = 900 if name in BREIT else 640
            hoehe = breite * 2 // 3
            s.set_viewport_size({"width": breite, "height": hoehe + 100})
            s.evaluate("n => WERKSTATT.oeffne({ art: 'web', schluessel: 's-' + n, start: n })", name)
            s.wait_for_timeout(700)
            if name in SEITEN:
                s.evaluate("""n => document.querySelector(`[data-k="f-${n}.html"]`).click()""", SEITEN[name])
                s.wait_for_timeout(500)
            s.evaluate(AUFRAEUMEN)
            s.wait_for_timeout(500)
            bild = Image.open(io.BytesIO(s.query_selector(".br-schirm").screenshot())).convert("RGB")
            h = min(bild.height, hoehe)
            bild = bild.crop((0, 0, breite, h)).resize((600, h * 600 // breite), Image.LANCZOS)
            bild.save(f"{ORT}{name}.jpg", quality=80, optimize=True, progressive=True)
            gesamt += os.path.getsize(f"{ORT}{name}.jpg")
        b.close()
    print(len(namen), "Bilder,", gesamt // 1000, "kB")


if __name__ == "__main__":
    main()

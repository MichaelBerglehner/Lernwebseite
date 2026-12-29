"""Bildschirmfoto der Blockwerkstatt für „Entdecke“ in Stunde 2 von Modul 1.2 (bilder/bloecke/fenster.png).

Aufruf: bild-blockwerkstatt.py     Er startet selbst einen kleinen Webserver und braucht Playwright mit Chrome.
Danach stehen die Rahmen der Teile in der Ausgabe. Sie gehören in inhalte/informatik/modul-1-2.js zu „teile“.
"""

import functools
import http.server
import os
import threading

from PIL import Image
from playwright.sync_api import sync_playwright

SEITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ZIEL = os.path.join(SEITE, "bilder/bloecke/fenster.png")
TEILE = {
    "Aufgabe und Welt": (".bw-text", ".bw-tafel"),
    "Startknopf": (".bw-start",),
    "Einzelschritt": (".bw-schritt",),
    "Palette": (".bw-palette",),
    "Programmfeld": (".bw-feld",),
    "Stufen": (".bw-stufen",),
    "Python": (".bw-py",),
}


class Still(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Still, directory=SEITE))
threading.Thread(target=server.serve_forever, daemon=True).start()

with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    seite = browser.new_page(viewport={"width": 1290, "height": 700}, device_scale_factor=1.5)
    seite.goto(f"http://127.0.0.1:{server.server_port}/informatik.html#7-i12-2/4")
    seite.wait_for_selector(".folie:not([hidden]) .bw-palette .bl")
    seite.wait_for_timeout(700)
    vorne = seite.locator(".folie:not([hidden])")
    for i in (0, 0, 3, 0, 0):
        vorne.locator(".bw-stein").nth(i).click()
    seite.mouse.move(5, 5)
    # Hilfe und Zeitangabe lenken im Bild nur ab
    seite.add_style_tag(
        content=".f-bloecke .fuss{visibility:hidden}.bl-weg,.bl-marke{display:none!important}"
        ".wahl>.bl-form path{stroke-width:2.4!important}"
    )
    seite.evaluate("document.activeElement.blur()")
    seite.wait_for_timeout(400)
    r = vorne.bounding_box()
    seite.screenshot(path=ZIEL, clip=r)
    print(f"breite: {round(r['width'])}, hoehe: {round(r['height'])}")
    for name, wahl in TEILE.items():
        b = [vorne.locator(w).first.bounding_box() for w in wahl]
        x, y = min(q["x"] for q in b), min(q["y"] for q in b)
        x2, y2 = max(q["x"] + q["width"] for q in b), max(q["y"] + q["height"] for q in b)
        print(f"  {name}: {round(x - r['x'])}, {round(y - r['y'])}, {round(x2 - x)}, {round(y2 - y)}")
    browser.close()
Image.open(ZIEL).convert("RGB").quantize(128, dither=Image.Dither.NONE).save(ZIEL, optimize=True)
print(os.path.getsize(ZIEL) // 1024, "KB")

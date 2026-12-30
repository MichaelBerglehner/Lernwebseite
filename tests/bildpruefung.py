"""Prüfungsmodus von Vektorwerkstatt und Pixelwerkstatt mit einer kleinen Beispielprüfung.

Geprüft werden alle Arten von Fragen, die Werkstätten ohne Tipps und ohne fremde Dateien, Neuladen, Speichern,
Weiterarbeiten, veränderte Dateien und vier Größen. Aufruf: python3 tests/bildpruefung.py
"""

import base64
import json
import sys

from playwright.sync_api import sync_playwright

from seite import SEITE, server

SKRIPTE = [
    "js/werkstatt/pfade.js",
    "js/werkstatt/werkstatt.js",
    "js/werkstatt/vektor.js",
    "js/werkstatt/pixel.js",
    "js/pruefungen/leistungsnachweis.js",
    "js/werkstatt/pruefung.js",
]
STILE = ["grundlagen", "werkstatt", "blockpruefung", "bildpruefung"]


def bild(datei, art):
    with open(SEITE + datei, "rb") as f:
        return f"data:image/{art};base64," + base64.b64encode(f.read()).decode()


PRUEFUNG = {
    "art": "Bildprüfung",
    "titel": "Beispielprüfung",
    "gruppe": "C",
    "fassung": "1",
    "zeit": 20,
    "regeln": ["Arbeite **allein**."],
    "bild": "logo",
    "bilder": {
        "logo": bild("bilder/pixakothek/logo.svg", "svg+xml"),
        "foto": bild("bilder/pixakothek/loewe.jpg", "jpeg"),
        "klein": bild("bilder/pixakothek/logo-klein.png", "png"),
        "fremd": "https://example.com/bild.png",
    },
    "aufgaben": [
        {
            "titel": "Fragen",
            "punkte": 4,
            "art": "fragen",
            "text": "Lies genau.",
            "gruppen": [
                {
                    "bilder": [["logo", "Bild 1"], ["klein", "Bild 2"]],
                    "fragen": [{"f": "a) Welches Bild ist scharf?", "wahl": ["Bild 1", "Bild 2"]}],
                },
                {
                    "datei": [["Name", "foto.bmp"], ["Farbtiefe", "8 Bit"]],
                    "fragen": [{"f": "b) Wie groß?", "zahl": True, "einheit": "MB"}],
                },
                {"fragen": [{"f": "Ein Foto", "wahl": ["Pixelgrafik", "Vektorgrafik"], "zeile": True}]},
            ],
        },
        {
            "titel": "Stellen und Text",
            "punkte": 2,
            "art": "fragen",
            "layout": "zwei",
            "text": "Schau genau hin.",
            "gruppen": [
                {"fragen": [{"f": "Klicke zwei Stellen an.", "stellen": 2, "foto": "foto", "alt": "Ein Löwe"}]},
                {"fragen": [{"f": "Was fällt dir auf?", "lang": True}]},
            ],
        },
        {
            "titel": "Ein Foto bearbeiten",
            "punkte": 2,
            "art": "pixel",
            "text": "Bearbeite das **Foto**.",
            "schritte": [["Spiegle das Bild.", 1], ["Male einen Punkt.", 1]],
            "start": "foto",
            "nur": ["pinsel", "hand", "r-farbe", "m-bild", "b-spiegeln"],
            "werkzeug": "pinsel",
        },
        {
            "titel": "Eine Zeichnung",
            "punkte": 1,
            "art": "vektor",
            "text": "Zeichne ein Rechteck.",
            "schritte": [["Zeichne es rot.", 1]],
            "ziel": "logo",
            "nur": ["auswahl", "rechteck", "r-farbe"],
            "werkzeug": "rechteck",
        },
    ],
}
BLATT = ".bp-blatt:not([hidden]) "
FEHLER = []


def pr(was, ist, soll=True):
    if ist != soll:
        FEHLER.append(was)
        print("FEHLER", was, "–", str(ist)[:200], "statt", str(soll)[:200])


def seite(pruefung):
    daten = json.dumps(pruefung, ensure_ascii=False).replace("</", "<\\/")
    stile = "".join(f'<link rel="stylesheet" href="css/{n}.css">' for n in STILE)
    skripte = "".join(f'<script src="{n}"></script>' for n in SKRIPTE)
    return (
        f'<!doctype html><html lang="de"><meta charset="utf-8">{stile}<body class="informatik">'
        f'<script type="application/json" id="pruefung">{daten}</script><script>const VORLAGEN={{}},SCHRIFTEN={{}}</script>{skripte}'
        '<script>BILDPRUEFUNG.oeffne(document.querySelector("#pruefung").textContent)</script>'
    )


def werkstatt(s):
    s.click(BLATT + ".bp-k")
    s.wait_for_selector(".ws .pl-schritte")
    s.wait_for_timeout(300)
    return s.locator(".ws-buehne").bounding_box()


def menue(s):
    """Was steht im Menü „Datei“?"""
    s.click('.ws [data-k="m-datei"]')
    t = [x.strip() for x in s.locator(".ws .menue:visible button, .ws [role=menuitem]:visible").all_inner_texts()]
    s.keyboard.press("Escape")
    return t


ADRESSE = server()
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    c = b.new_context(viewport={"width": 1366, "height": 660}, accept_downloads=True)
    c.route("**/pruefung.html", lambda r: r.fulfill(body=seite(PRUEFUNG), content_type="text/html; charset=utf-8"))
    s = c.new_page()
    netz = []
    s.on("pageerror", lambda e: pr("Programmfehler", str(e), ""))
    s.on("dialog", lambda d: d.accept())
    s.on("request", lambda r: "example.com" in r.url and netz.append(r.url))
    s.goto(ADRESSE + "pruefung.html")
    s.fill("#bp-name", "Kim Beispiel")
    s.click(".bp-k.haupt")

    # Fragen neben Bildern und Eigenschaften, Zahl mit Einheit
    pr("Bilder", s.locator(BLATT + ".bi-paar img").count(), 2)
    pr("Eigenschaften", s.inner_text(BLATT + ".bi-datei dd"), "foto.bmp")
    s.click(BLATT + "label:has-text('Bild 1')")
    s.fill(BLATT + ".bp-zahl input", "1,5")
    pr("Einheit", s.inner_text(BLATT + ".bp-zahl i"), "MB")
    s.click(BLATT + ".bp-zeile label:has-text('Pixelgrafik')")
    pr("Aufgabe 1", s.get_attribute(".bp nav button:nth-child(1)", "class"), "voll")
    s.click(".bp-pfeil.vor")

    # Stellen: zwei Marken, die dritte ersetzt die älteste, ein Klick auf eine Marke nimmt sie weg
    r = s.locator(BLATT + ".bp-foto").bounding_box()
    tipp = lambda x, y: s.mouse.click(r["x"] + r["width"] * x, r["y"] + r["height"] * y)
    for x in (0.2, 0.5, 0.8):
        tipp(x, 0.5)
    marken = s.locator(BLATT + ".bp-foto i")
    pr("Marken", [marken.count(), marken.first.evaluate("e => Math.round(parseFloat(e.style.left))")], [2, 50])
    tipp(0.5, 0.5)
    pr("Marke weg", marken.count(), 1)
    pr("halb fertig", s.get_attribute(".bp nav button:nth-child(2)", "class"), "")
    tipp(0.3, 0.3)
    s.fill(BLATT + "textarea", "Der Löwe lacht. <b>Ha!</b>")
    pr("Aufgabe 2", s.get_attribute(".bp nav button:nth-child(2)", "class"), "voll")
    s.click(".bp-pfeil.vor")

    # Pixelwerkstatt: alle Schritte auf einmal, kein Tipp, kein Export, keine fremden Dateien
    pr("Startbild", s.inner_text(BLATT + ".bi-eigen figcaption"), "Das Startbild")
    a = werkstatt(s)
    pr("Schritte", s.locator(".ws .pl-schritte li").count(), 2)
    pr("keine Tipps", s.locator(".ws-auftrag .tp, .ws-auftrag .we").count(), 0)
    t = menue(s)
    pr("Menü Datei", ["Von vorne" in " ".join(t), any("xport" in x or "ffnen" in x for x in t)], [True, False])
    s.keyboard.press("Control+o")
    s.keyboard.press("Control+Shift+E")
    pr("keine Fenster", s.locator(".ws-dialog:visible").count(), 0)
    s.evaluate("""async () => {
      const c = document.createElement("canvas");
      c.width = c.height = 40;
      const f = new File([await new Promise(r => c.toBlob(r))], "fremd.png", { type: "image/png" });
      const d = new DataTransfer();
      d.items.add(f);
      document.body.dispatchEvent(new ClipboardEvent("paste", { clipboardData: d, bubbles: true }));
      document.querySelector(".ws-buehne").dispatchEvent(new DragEvent("drop", { dataTransfer: d, bubbles: true }));
    }""")
    s.wait_for_timeout(300)
    pr("nichts eingefügt", s.evaluate("PIXEL.innen().P.ebenen.length"), 1)
    s.click('.ws [data-k="m-bild"]')
    s.click('.ws [data-k="b-spiegeln"]')
    s.mouse.move(a["x"] + a["width"] / 2, a["y"] + a["height"] / 2)
    s.mouse.down()
    s.mouse.move(a["x"] + a["width"] / 2 + 60, a["y"] + a["height"] / 2, steps=5)
    s.mouse.up()
    s.click(".ws .pl-schritte li:nth-child(1) button")
    pr("nichts gelöst", s.locator(".ws-auftrag.geloest").count(), 0)
    with s.expect_download() as d:
        s.keyboard.press("Control+s")
    pr("Strg + S in der Werkstatt", d.value.suggested_filename, "Abgabe C Kim Beispiel 1.json")
    s.click(".ws .pl-ende button")
    s.wait_for_timeout(300)
    pr("eigenes Bild", s.inner_text(BLATT + ".bi-eigen figcaption"), "So sieht dein Bild gerade aus")
    pr("Aufgabe 3", s.get_attribute(".bp nav button:nth-child(3)", "class"), "voll")

    # Neu geladen: Bild, Haken und Text sind noch da
    s.wait_for_timeout(400)
    s.reload()
    s.wait_for_selector(".bp nav")
    pr("nach dem Neuladen", s.locator(".bp nav .voll").count(), 3)
    werkstatt(s)
    pr("Haken", s.locator('.ws .pl-schritte [aria-pressed="true"]').count(), 1)
    s.click('.ws [data-k="m-datei"]')
    s.click('.ws [data-k="d-start"]')
    s.click(".ws-dialog .haupt")
    s.wait_for_timeout(300)
    s.click(".ws .pl-ende button")
    s.wait_for_timeout(300)
    pr("von vorne", s.get_attribute(".bp nav button:nth-child(3)", "class"), "")
    s.click(".bp-pfeil.vor")

    # Vektorwerkstatt mit Zielbild
    a = werkstatt(s)
    pr("Ziel", s.locator(".ws-ziel:visible").count(), 1)
    s.mouse.move(a["x"] + 200, a["y"] + 150)
    s.mouse.down()
    s.mouse.move(a["x"] + 420, a["y"] + 300, steps=5)
    s.mouse.up()
    s.wait_for_timeout(1400)
    s.click(".ws .pl-ende button")
    s.wait_for_timeout(300)
    pr("Aufgabe 4", s.get_attribute(".bp nav button:nth-child(4)", "class"), "voll")
    s.click(".bp-ab")
    with s.expect_download() as d:
        s.click(".bp-ende .bp-k")
    pr("Dateiname", d.value.suggested_filename, "Abgabe C Kim Beispiel 2.json")
    x = json.load(open(d.value.path(), encoding="utf-8"))
    pr("Antworten", [bool(a) for a in x["antworten"]], [True, True, False, True])
    pr("Rechteck", x["antworten"][3]["v"]["ebenen"][0]["o"][0]["art"], "rechteck")
    pr("Text", x["antworten"][1][1], "Der Löwe lacht. <b>Ha!</b>")

    # Veränderte Dateien: fremde Adressen, unbekannte Formen und falsche Zahlen zählen als leer
    boese = json.loads(json.dumps(x))
    e = {"name": "x", "x": 0, "y": 0, "deck": 1, "bild": "https://example.com/bild.png"}
    boese["antworten"][0] = ["Bild 3", 5, {"a": 1}]
    boese["antworten"][1] = [[[500, 2], [1, "a"]], 7]
    boese["antworten"][2] = {"v": {"b": 10, "h": 10, "akt": 0, "ebenen": [e]}, "haken": ["ja"]}
    boese["antworten"][3]["v"]["ebenen"][0]["o"][0]["art"] = "script"
    s.evaluate("t => BILDPRUEFUNG.oeffne(t)", json.dumps(boese))
    s.wait_for_selector(".bp nav")
    pr("veränderte Datei", s.locator(".bp nav .voll, .bp nav .teil").count(), 1)  # die Zeichnung ist jetzt ohne Form
    s.click(".bp nav button:nth-child(4)")
    s.wait_for_timeout(300)
    pr("unbekannte Form", s.evaluate("t => JSON.parse(t).antworten.length", json.dumps(boese)), 4)
    s.evaluate("t => BILDPRUEFUNG.oeffne(t)", json.dumps(x))
    s.wait_for_selector(".bp nav")
    pr("wieder geöffnet", s.locator(".bp nav .voll").count(), 3)
    pr("fremde Adressen", netz, [])

    # Alles passt auf den Bildschirm
    for breit, hoch in ((1920, 960), (1366, 660), (1280, 600), (1024, 700)):
        s.set_viewport_size({"width": breit, "height": hoch})
        for n in range(1, 5):
            s.click(f".bp nav button:nth-child({n})")
            s.wait_for_timeout(120)
            pr(
                f"{breit} × {hoch}, Aufgabe {n} passt",
                s.evaluate(
                    "() => document.documentElement.scrollHeight <= innerHeight && document.documentElement.scrollWidth <= innerWidth"
                ),
            )
        s.screenshot(path=f"/tmp/w/bildpruefung-{breit}.png")
    b.close()
print("Alles in Ordnung" if not FEHLER else f"{len(FEHLER)} Fehler")
sys.exit(bool(FEHLER))

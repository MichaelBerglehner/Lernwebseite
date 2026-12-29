"""Vorschaubilder für Modul 1.3 (Studio GBR): fertige Beispiele, Schaukasten und die Plakate für den Drei-Sekunden-Test.

Vorher muss erzeuger/word-1-3.py gelaufen sein: Es legt die fertigen Musterseiten in /tmp/studio-gbr ab.
Aufruf im Ordner der Webseite: python3 erzeuger/druckstuecke-1-3.py

Ergebnis in bilder/studio:
  ziel-N.jpg         „So kann es aussehen“ neben den Aufträgen
  s-N.jpg            kleine Bilder für den Schaukasten
  blick-1, blick-2   Plakate für den Drei-Sekunden-Test

Titelbilder, Erklärbilder und die Bilder zum Einfügen in Word zeichnet bilder-1-3.py.
"""

import subprocess
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

SEITE = Path(__file__).resolve().parent.parent
ZIEL = SEITE / "bilder" / "studio"
MUSTER = Path("/tmp/studio-gbr")


def blatt(n, seite=1):
    """Musterseite groß als PNG (200 dpi)"""
    z = MUSTER / f"gross-{n:02}-{seite}.png"
    if not z.exists():
        subprocess.run(
            ["pdftoppm", "-png", "-r", "200", "-f", str(seite), "-l", str(seite), "-singlefile"]
            + [str(MUSTER / f"fertig-{n:02}.pdf"), str(z.with_suffix(""))],
            check=True,
        )
    return z


# ---------- Zielbilder und Schaukasten ----------
def ohne_rand(bild, rand=70):
    """Leeren Platz unten abschneiden, aber mindestens so hoch wie breit lassen"""
    g = bild.convert("L").point(lambda v: 255 if v < 246 else 0)
    unten = (g.getbbox() or (0, 0, 0, bild.height))[3]
    return bild.crop((0, 0, bild.width, min(bild.height, max(unten + rand, round(bild.width * 0.72)))))


def speichere(bild, name, breite, q=84):
    bild = bild.convert("RGB").resize((breite, round(bild.height * breite / bild.width)), Image.LANCZOS)
    z = ZIEL / f"{name}.jpg"
    bild.save(z, quality=q, optimize=True, progressive=True)
    print(z.name, bild.size, z.stat().st_size // 1024, "kB")


def nebeneinander(bilder, spalten, abstand, farbe="#d5dbe0"):
    b, h = bilder[0].size
    z = (len(bilder) + spalten - 1) // spalten
    g = Image.new("RGB", (spalten * b + (spalten - 1) * abstand, z * h + (z - 1) * abstand), farbe)
    for i, x in enumerate(bilder):
        g.paste(x, ((i % spalten) * (b + abstand), (i // spalten) * (h + abstand)))
    return g


def naeher(bild):
    """Für den Schaukasten: Steht unten nichts, wird das Blatt etwas größer gezeigt, damit man mehr erkennt"""
    g = bild.convert("L").point(lambda v: 255 if v < 246 else 0)
    unten = g.getbbox()[3] / bild.height
    if unten > 0.78 or bild.width > bild.height:
        return bild
    b, h = bild.size
    return bild.crop((round(b * 0.09), round(h * 0.015), round(b * 0.91), round(h * 0.835)))


def ziele():
    for n in (1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 14):
        x = Image.open(blatt(n)).convert("RGB")
        speichere(ohne_rand(x) if n != 9 else x, f"ziel-{n}", 1000)
        speichere(naeher(x), f"s-{n}", 256 if n != 9 else 362)
    heft = [Image.open(blatt(10, i)).convert("RGB") for i in (1, 2, 3, 4)]
    speichere(nebeneinander(heft, 2, 40), "ziel-10", 1100)
    speichere(nebeneinander(heft[:2], 2, 14), "s-10", 362)
    speichere(naeher(Image.open(blatt(12)).convert("RGB")), "s-12", 256)


# ---------- Plakate für den Drei-Sekunden-Test ----------
SCHLECHT = """<div style="width:700px;height:990px;background:#fdfbd8;padding:34px 40px;text-align:center;font-size:30px;line-height:1.3">
<p style="font-family:'Comic Relief';color:#d600a8;text-align:left">Die Schulband der GBR spielt für euch und</p>
<p style="font-family:'Liberation Mono';font-size:25px;color:#1a9a1a;text-align:right">alle sind ganz herzlich eingeladen zum</p>
<p style="font-family:Gelasio;color:#e08a00;font-size:33px">Konzert der Schulband</p>
<p style="font-family:'Liberation Serif';font-weight:700;color:#5b2ad0">mit vielen neuen Liedern aus aller Welt</p>
<div style="display:flex;justify-content:space-between;margin:8px 0"><img src="BUEHNE" style="width:190px;height:110px;object-fit:fill"><img src="BUEHNE" style="width:120px;height:150px;object-fit:fill"><img src="BUEHNE" style="width:220px;height:90px;object-fit:fill"></div>
<p style="font-family:Carlito;color:#c01414;text-align:left">Getränke gibt es von Montag bis Freitag</p>
<p style="font-family:'Comic Relief';color:#0a7fd6;text-align:right">an der Theke im Pausenhof um 17 oder 19 Uhr</p>
<p style="font-family:Gelasio;color:#8a8a8a;font-style:italic">Beginn ist am Donnerstag um 18 Uhr</p>
<p style="font-family:'Liberation Mono';font-size:25px;color:#d600a8">Einlass eine halbe Stunde vorher in der</p>
<p style="font-family:'Liberation Serif';font-weight:700;color:#1a9a1a;text-align:left">Aula und bitte nicht zu spät kommen!!!</p>
<div style="display:flex;justify-content:center;gap:40px;margin:8px 0"><img src="BUEHNE" style="width:240px;height:80px;object-fit:fill"><img src="BUEHNE" style="width:90px;height:120px;object-fit:fill"></div>
<p style="font-family:Carlito;color:#e08a00;text-align:right">Der Eintritt ist frei aber wir freuen uns</p>
<p style="font-family:'Comic Relief';color:#c01414">sehr über Spenden für neue Mikrofone</p>
<p style="font-family:Gelasio;color:#5b2ad0;text-align:left">Alle Klassen dürfen kommen auch Eltern</p>
<p style="font-family:'Liberation Mono';font-size:25px;color:#0a7fd6">und Geschwister sind immer willkommen</p>
<p style="font-family:'Liberation Serif';font-weight:700;color:#8a8a8a;text-align:right">Eure Schulband und das Technikteam</p></div>"""

GUT = """<div style="width:700px;height:990px;background:#fff;position:relative;color:#11181b">
<div style="height:480px;background:#8ed6f8;border-bottom:8px solid #11181b;position:relative;overflow:hidden">
<svg viewBox="0 0 700 480" style="position:absolute;inset:0" stroke="#11181b" stroke-width="8" stroke-linejoin="round"><path d="M-10 410H710V490H-10Z" fill="#c98a4b"/>
<rect x="62" y="60" width="250" height="300" rx="6" fill="#ffd21f"/><rect x="88" y="86" width="198" height="248" fill="#fff"/><circle cx="187" cy="182" r="62" fill="#ff9a2e"/><path d="M88 334V270q50-48 99 0t99-6v70z" fill="#d8342a"/><path d="M166 176v10M208 176v10M162 204q25 22 50 0" fill="none" stroke-linecap="round"/>
<rect x="362" y="96" width="282" height="214" rx="6" fill="#ffd21f"/><rect x="388" y="122" width="230" height="162" fill="#cfeefc"/><path d="M388 284l78-106 50 60 36-40 66 86z" fill="#6bbf3a"/><circle cx="566" cy="164" r="22" fill="#fff"/></svg></div>
<div style="padding:44px 56px"><h1 style="font:700 74px/1 Gelasio;margin:0">Ausstellung</h1><p style="font:500 30px/1.3 Poppins;margin:10px 0 40px;color:#46525c">Kunst aus den 8. und 9. Klassen</p>
<p style="font:700 46px/1.25 Poppins;color:#1a6fb8">Mittwoch, 15:00 Uhr</p><p style="font:500 30px/1.4 Poppins">im Foyer der Schule</p></div></div>"""


def blick(p):
    br = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    s = br.new_page(viewport={"width": 700, "height": 990}, device_scale_factor=1.5)
    for i, t in ((1, SCHLECHT.replace("BUEHNE", f"file://{ZIEL}/buehne.jpg")), (2, GUT)):
        html = MUSTER / "blick.html"
        html.write_text(
            f'<!doctype html><meta charset="utf-8"><style>*{{margin:0;box-sizing:border-box}}</style>{t}', "utf-8"
        )
        s.goto(f"file://{html}")
        s.wait_for_timeout(200)
        s.screenshot(path=str(MUSTER / "blick.png"))
        speichere(Image.open(MUSTER / "blick.png"), f"blick-{i}", 700)
    br.close()


def main():
    ziele()
    with sync_playwright() as p:
        blick(p)


if __name__ == "__main__":
    main()

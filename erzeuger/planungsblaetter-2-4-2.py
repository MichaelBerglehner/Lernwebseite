"""Planungsblätter für Modul 2.4.2 (Filomena spinnt) zum Ausdrucken in Originalgröße, A4 hoch.

Aufruf im Ordner der Webseite: python3 erzeuger/planungsblaetter-2-4-2.py

Ergebnis:
  arbeitsblaetter/IT-2-4-2-12.pdf    Anhänger planen, dazu der QR-Code als .svg
  arbeitsblaetter/IT-2-4-2-13.pdf    Bahnteil planen, dazu der QR-Code als .svg

Alle Zahlen in den Zeichnungen sind Millimeter auf dem Papier.
"""

import re

from playwright.sync_api import sync_playwright
from pypdf import PdfReader

from bauen import qr_code
from ort import SEITE

CSS = f"""@font-face{{font-family:Pop;src:url(file://{SEITE}schriften/poppins.woff)}}
@font-face{{font-family:Pop;font-weight:700;src:url(file://{SEITE}schriften/poppins-fett.woff)}}
@page{{size:210mm 297mm;margin:0}}
*{{box-sizing:border-box;print-color-adjust:exact;-webkit-print-color-adjust:exact}}
body{{margin:0;font:10.5pt/1.4 Pop,sans-serif;color:#11181b}}
section{{position:relative;width:210mm;height:297mm;overflow:hidden}}
section>svg{{position:absolute;inset:0;width:210mm;height:297mm}}
section>div,section>p,section>img,section>h1,section>table{{position:absolute;margin:0}}
h1{{left:16mm;top:12mm;font-size:17pt;line-height:1.2}}
h2{{margin:0 0 1mm;font-size:12pt;line-height:1.25}}
p{{margin:0 0 1.200mm}}
ul{{margin:0;padding:0;list-style:none}}
li{{position:relative;margin:0 0 1.100mm;padding-left:6mm}}
li::before{{content:"";position:absolute;left:0;top:.8mm;width:3.400mm;height:3.400mm;border:.4mm solid #11181b;border-radius:.6mm}}
.nr{{font-size:9pt;color:#4f5c63}}
.klein{{font-size:8.500pt}}
.kasten{{padding:3mm 4mm;border:.7mm solid #11181b;border-radius:3mm;background:#fff6d6}}
table{{border-collapse:collapse;font-size:9.500pt}}
th,td{{border:.35mm solid #11181b;padding:1mm 2mm;text-align:left;font-weight:400}}
th{{background:#e3eff6;font-weight:700}}"""

STRICH = 'fill="none" stroke="#11181b" stroke-linecap="round" stroke-linejoin="round"'


def gitter(x, y, b, h, w=5):
    d = "".join(f"M{x + i * w} {y}V{y + h}" for i in range(1, round(b / w))) + "".join(
        f"M{x} {y + i * w}H{x + b}" for i in range(1, round(h / w))
    )
    return f'<path d="{d}" stroke="#bcd3de" stroke-width=".2" fill="none"/>'


def text(x, y, t, g=3.2, an="middle", fett=False, farbe="#11181b", dreh=0):
    d = f' transform="rotate({dreh} {x} {y})"' if dreh else ""
    return f'<text x="{x}" y="{y}" font-family="Pop" font-size="{g}" text-anchor="{an}" fill="{farbe}"{" font-weight=\"700\"" if fett else ""}{d}>{t}</text>'


def mass(x1, y1, x2, y2, t, ab=0):
    """Maßlinie, waagrecht oder senkrecht"""
    s = f'<path d="M{x1} {y1}L{x2} {y2}" {STRICH} stroke-width=".25"/>'
    if y1 == y2:
        for x, r in ((x1, 1), (x2, -1)):
            s += f'<path d="M{x} {y1}l{r * 2.4} -.8v1.600z" fill="#11181b"/>'
        return s + text((x1 + x2) / 2, y1 - 1 + ab, t, 3.4)
    for y, r in ((y1, 1), (y2, -1)):
        s += f'<path d="M{x1} {y}l-.8 {r * 2.4}h1.600z" fill="#11181b"/>'
    return s + text(x1 - 1 + ab, (y1 + y2) / 2, t, 3.4, dreh=-90)


def seite(titel, stunde, svg, inhalt):
    name = (
        '<p class="nr" style="left:16mm;top:21.500mm">Name: ______________________________ &nbsp; Klasse: ________</p>'
    )
    probe = '<p class="nr" style="left:16mm;bottom:8mm">In Originalgröße (100 %) drucken. Kontrolle: Der Balken ist genau 50 mm lang.</p>'
    svg += '<path d="M144 286.500h50" stroke="#11181b" stroke-width="1"/><path d="M144 284.500v4M194 284.500v4" stroke="#11181b" stroke-width=".5"/>'
    return f'<section><svg viewBox="0 0 210 297">{svg}</svg><h1>{titel}</h1><p class="nr" style="right:14mm;top:15mm">Modul 2.4.2, Stunde {stunde}</p>{name}{inhalt}{probe}</section>'


def bauplan(oben, zeilen, erste):
    r = "".join(
        f"<tr><td>{i + 1}</td>" + "".join(f"<td>{w}</td>" for w in (erste if i == 0 else ("", "", "", ""))) + "</tr>"
        for i in range(zeilen)
    )
    return f'<div style="left:16mm;top:{oben}mm;width:180mm"><h2>Mein Bauplan</h2></div><table style="left:16mm;top:{oben + 7}mm;width:180mm"><colgroup><col style="width:9mm"><col style="width:74mm"><col style="width:40mm"><col style="width:24mm"><col></colgroup><tr><th>Nr.</th><th>Skizze: Welche Form?</th><th>Auf welcher Fläche?</th><th>Tiefe</th><th>+ oder −</th></tr>{r.replace("<tr>", "<tr style=height:9mm>")}</table>'


def anhaenger():
    s = ""
    for x, t in ((16, "Erster Versuch"), (84, "Zweiter Versuch")):
        s += f'<rect x="{x}" y="46" width="60" height="40" rx="1" fill="#fbfdfe"/>' + gitter(x, 46, 60, 40)
        s += f'<rect x="{x}" y="46" width="60" height="40" rx="1" {STRICH} stroke-width=".7"/>' + text(
            x + 58.5, 49.6, t, 3, "end", farbe="#4f5c63"
        )
    s += mass(16, 88.6, 76, 88.6, "60", 4.6) + mass(13.4, 46, 13.4, 86, "40")
    # Löcher zum Vergleichen
    for x, d in ((160, 4), (172, 5), (186, 6)):
        s += f'<circle cx="{x}" cy="129" r="{d / 2}" fill="#fff" stroke="#11181b" stroke-width=".5"/>' + text(
            x, 137, f"Ø {d}", 3.4
        )
    # Von der Seite: Höhe fünfmal, Breite zweimal so groß
    x, u = 30, 144
    s += f'<rect x="{x}" y="{u - 30}" width="120" height="30" fill="#fbfdfe"/>' + "".join(
        f'<path d="M{x} {u - 5 * h}h120" stroke="#bcd3de" stroke-width=".2"/>' for h in range(1, 6)
    )
    s += f'<path d="M{x} {u}h120" stroke="#11181b" stroke-width=".9"/><path d="M{x} {u - 30}h120" stroke="#a5140d" stroke-width=".5" stroke-dasharray="3 1.500"/><path d="M{x} {u - 6}h120" stroke="#2f8f17" stroke-width=".5" stroke-dasharray="3 1.500"/>'
    s += "".join(text(x - 2, u - 5 * h + 1.1, f"{h} mm", 3, "end") for h in range(0, 7))
    s += text(x + 119, u - 31.2, "höchstens 6 mm", 3, "end", farbe="#a5140d") + text(
        x + 119, u - 7.1, "mindestens 1,2 mm", 3, "end", farbe="#2f8f17"
    )
    h = '<div style="left:16mm;top:31mm;width:128mm"><h2>1&nbsp; So sieht er von oben aus</h2><p class="klein">Originalgröße, ein Kästchen ist 5 mm breit. Denk an das Loch für den Ring!</p></div>'
    h += '<div style="left:16mm;top:97.500mm;width:128mm"><h2>2&nbsp; Und so dick wird er</h2><p class="klein">Von der Seite, stark vergrößert. Zeichne ein, was erhaben ist und was vertieft.</p></div>'
    h += '<div class="kasten" style="left:150mm;top:46mm;width:46mm"><h2>Regeln</h2><ul class="klein"><li>höchstens 60 × 40 mm, 6 mm dick</li><li>überall mindestens 1,2 mm dick</li><li>Loch ab Ø&nbsp;4</li><li>am Loch 2 mm Rand</li><li>keine Adresse, keine Telefonnummer</li></ul></div>'
    h += '<p class="klein" style="left:154mm;top:110mm;width:42mm">So groß sind Löcher in Wirklichkeit:</p>'
    h += bauplan(152, 5, ("Platte mit Loch", "Ebene Top", "", "Neu"))
    h += '<div style="left:16mm;top:216mm;width:126mm"><h2>Das soll man auf einen Blick erkennen</h2><p>______________________________________________</p><h2 style="margin-top:4mm">Farbe</h2><p>______________________________________________</p></div>'
    h += f'<img src="file://{SEITE}bilder/figuren/filomena-zeigt.svg" style="left:148mm;top:222mm;width:48mm" alt="">'
    return seite("Planungsblatt: Dein Anhänger", 12, s, h)


def rohling(x, y):
    """Rohling von oben, (x, y) ist die Ecke links oben"""
    q = lambda u, v: f"{x + u} {y + 60 - v}"
    weg = lambda *P: "M" + "L".join(q(*p) for p in P) + "Z"
    wand = weg((0, 0), (20, 0), (20, 3), (3, 15), (3, 57), (20, 57), (20, 60), (0, 60)) + weg(
        (60, 0), (40, 0), (40, 3), (57, 15), (57, 57), (40, 57), (40, 60), (60, 60)
    )
    s = f'<rect x="{x}" y="{y}" width="60" height="60" fill="#fbfdfe"/>' + gitter(x, y, 60, 60)
    s += f'<path d="{wand}" fill="#9fc7da" {STRICH.replace(chr(34) + "none" + chr(34), chr(34) + "#9fc7da" + chr(34), 1).replace("fill=" + chr(34) + "#9fc7da" + chr(34) + " ", "")} stroke-width=".5"/>'
    s += f'<rect x="{x}" y="{y}" width="60" height="60" {STRICH} stroke-width=".7"/>'
    pf = (
        lambda u, v: f'<path d="M{x + u} {y + v}v5.500m-1.800 -2l1.800 2.400l1.800 -2.400" {STRICH} stroke-width=".7"/>'
    )
    return s + pf(30, -8) + pf(30, 62)


def bahnteil():
    s = rohling(20, 50) + rohling(92, 50) + rohling(20, 134) + rohling(92, 134)
    s += mass(16.5, 50, 16.5, 110, "60")
    s += text(56, 45.6, "hinein", 3.2, "start") + text(56, 116.6, "hinaus", 3.2, "start")
    # Murmeln zum Ausschneiden
    for i, (x, y, f) in enumerate(
        ((166, 122, "#e8483b"), (186, 122, "#1d7ca1"), (166, 142, "#3aa01e"), (186, 142, "#8a4fc4"))
    ):
        s += f'<circle cx="{x}" cy="{y}" r="8" fill="{f}" stroke="#11181b" stroke-width=".5"/><path d="M{x - 6} {y + 3.4}Q{x - 1.5} {y - 5.5} {x + 6} {y - 3.4}Q{x + 3.4} {y + 4} {x - 6} {y + 3.4}Z" fill="#ffd21f"/>'
    # Lückenlehre, 18 mm breit
    s += (
        f'<rect x="158" y="166" width="36" height="18" fill="#fff6d6" {STRICH.replace("fill=" + chr(34) + "none" + chr(34) + " ", "")} stroke-width=".5"/>'
        + text(176, 174, "Lückenlehre", 3.4, fett=True)
        + text(176, 179.5, "18 mm hoch", 3.2)
    )
    h = '<div style="left:16mm;top:29mm;width:180mm"><p>Der Rohling von oben in Originalgröße. Zeichne deine Hindernisse ein. Du hast vier Versuche.</p></div>'
    h += '<div class="kasten" style="left:158mm;top:46mm;width:40mm"><h2>Regeln</h2><ul class="klein"><li>Lücken ab 18&nbsp;mm</li><li>nichts liegt waagrecht</li><li>Hindernisse mindestens 8&nbsp;mm hoch</li><li>Durchlässe bleiben frei</li></ul></div>'
    h += '<p class="klein" style="left:158mm;top:105mm;width:40mm">Murmeln zum Ausschneiden, Ø 16</p><p class="klein" style="left:158mm;top:154mm;width:40mm">Ausschneiden und in jede Lücke halten:</p>'
    h += bauplan(212, 4, ("mein Rohling", "", "", "")).replace(
        "<td>mein Rohling</td><td></td><td></td><td></td>",
        "<td>erstes Hindernis:</td><td>Oberseite der Platte</td><td></td><td></td>",
    )
    h += f'<img src="file://{SEITE}bilder/figuren/filomena-haengt.svg" style="left:168mm;top:186mm;width:21mm" alt="">'
    return seite("Planungsblatt: Dein Bahnteil", 13, s, h)


with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox", "--allow-file-access-from-files"])
    g = b.new_page()
    for nr, titel, s in ((12, "Planungsblatt Anhänger", anhaenger()), (13, "Planungsblatt Bahnteil", bahnteil())):
        name = f"IT-2-4-2-{nr}"
        qr_code(name)
        open("/tmp/planungsblatt.html", "w", encoding="utf-8").write(
            f'<!doctype html><html lang="de"><meta charset="utf-8"><title>{titel}, Modul 2.4.2</title><style>{CSS}</style>{s}'
        )
        g.goto("file:///tmp/planungsblatt.html")
        g.wait_for_timeout(300)
        t = g.pdf(prefer_css_page_size=True, print_background=True)
        # Immer dasselbe Datum, damit ein unverändertes Blatt auch als Datei gleich bleibt
        t = re.sub(rb"/(CreationDate|ModDate) \(D:\d{14}", rb"/\1 (D:20261231120000", t)
        ziel = f"{SEITE}arbeitsblaetter/{name}.pdf"
        open(ziel, "wb").write(t)
        n = len(PdfReader(ziel).pages)
        print(f"{name}: {n} Seite" + ("" if n == 1 else "n  ACHTUNG: eine erwartet"))
    b.close()

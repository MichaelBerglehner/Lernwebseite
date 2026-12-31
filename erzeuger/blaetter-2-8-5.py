"""Blätter zum Ausdrucken für Modul 2.8.5 (Vier im Bau).

Aufruf im Ordner der Webseite: python3 erzeuger/blaetter-2-8-5.py

Ergebnis:
  arbeitsblaetter/IT-2-8-5-auftraege.pdf   Aushänge fürs Auftragsbrett, ein Auftrag je Seite, A4 hoch
  arbeitsblaetter/IT-2-8-5-entwurf.pdf     sechs Blätter für den Entwurf in Stunde 4, A4 quer, dazu der QR-Code als .svg

Die Texte der Aushänge stehen in inhalte/informatik/auftraege-2-8-5.js. Nach einer Änderung dort muss man dieses Programm
noch einmal starten. Alle Zahlen in den Zeichnungen sind Millimeter auf dem Papier.
"""

import json
import re
import subprocess

import cv2
from playwright.sync_api import sync_playwright
from pypdf import PdfReader

from bauen import qr_code
from ort import SEITE

SCHRIFT = f"""@font-face{{font-family:Pop;src:url(file://{SEITE}schriften/poppins.woff)}}
@font-face{{font-family:Pop;font-weight:700;src:url(file://{SEITE}schriften/poppins-fett.woff)}}
*{{box-sizing:border-box;print-color-adjust:exact;-webkit-print-color-adjust:exact}}
body{{margin:0;font:11pt/1.42 Pop,sans-serif;color:#11181b}}
h1,h2,p,ul{{margin:0;padding:0}}
ul{{list-style:none}}"""

js = "const s=require('fs').readFileSync(0,'utf8');console.log(JSON.stringify(new Function(s+';return AUFTRAEGE')()))"
AUFTRAEGE = json.loads(
    subprocess.run(
        ["node", "-e", js],
        input=open(SEITE + "inhalte/informatik/auftraege-2-8-5.js", encoding="utf-8").read(),
        text=True,
        capture_output=True,
        check=True,
    ).stdout
)

# ================= Aushänge =================
CSS_AUSHANG = f"""{SCHRIFT}
@page{{size:210mm 297mm;margin:0}}
section{{position:relative;display:flex;flex-direction:column;gap:5.5mm;width:210mm;height:297mm;overflow:hidden;padding:18mm 14mm 9mm;break-after:page}}
section:last-child{{break-after:auto}}
.nagel{{position:absolute;top:7mm;left:101mm;width:8mm;height:8mm;border:.8mm solid #11181b;border-radius:50%;background:#d3261b}}
h1{{font-size:33pt;line-height:1.1;text-align:center}}
.oben{{display:grid;grid-template-columns:78mm 1fr;gap:7mm;align-items:center}}
.bild{{display:block;width:100%;border:.9mm solid #11181b;border-radius:4mm}}
.brief{{position:relative;padding:5mm 6mm 4mm;border:.8mm solid #11181b;border-radius:3mm;background:#fff7d1;font-size:12.5pt;line-height:1.42;transform:rotate(-.6deg)}}
.von{{display:flex;gap:4mm;align-items:center;margin-top:2mm;font-weight:700;font-size:12pt}}
.von img{{height:14mm;max-width:20mm}}
.heraus{{padding:3mm 6mm;border:.8mm solid #11181b;border-radius:3mm;background:#d8f3c6;font-size:13.5pt;font-weight:700;line-height:1.35}}
.heraus span{{display:block;font-weight:400;font-size:11pt}}
.zwei{{display:grid;grid-template-columns:1.15fr 1fr;gap:9mm}}
h2{{margin-bottom:1.5mm;font-size:14pt}}
li{{position:relative;margin-bottom:1.7mm;padding-left:7.5mm;font-size:12pt;line-height:1.34}}
li::before{{content:"";position:absolute;left:0;top:.9mm;width:4.2mm;height:4.2mm;border:.6mm solid #11181b;border-radius:1mm;background:#6bbf3a}}
.kann li::before{{border-radius:50%;background:#ffe14d}}
.daten{{display:flex;flex-wrap:wrap;gap:2.5mm 8mm;align-items:center;font-size:11pt}}
.stufe{{display:inline-flex;gap:1.3mm;align-items:flex-end;margin-left:2mm}}
.stufe i{{width:3.4mm;height:4mm;border:.6mm solid #11181b;border-radius:.7mm;background:#fff}}
.stufe i:nth-child(2){{height:6mm}}
.stufe i:nth-child(3){{height:8mm}}
.stufe .v{{background:#ff9d2e}}
.dd{{padding:.6mm 3mm;border:.6mm solid #11181b;border-radius:2.5mm;background:#8ed6f8;font-weight:700}}
.dd.kann{{border-style:dashed;background:#fff}}
.klein{{padding:3mm 5mm;border-radius:3mm;background:#eef2f4;font-size:11pt}}
.unten{{display:grid;grid-template-columns:1fr 26mm;gap:8mm;align-items:end;margin-top:auto}}
.unten p{{font-size:12pt}}
.team{{display:grid;grid-template-columns:1fr 1fr;gap:4mm 8mm;margin-top:1mm}}
.team span{{display:block;height:10mm;border-bottom:.5mm solid #11181b;font-size:11pt}}
.qr{{width:26mm;text-align:center;font-size:8pt;line-height:1.25}}
.qr img{{display:block;width:26mm;height:26mm}}"""

STUFE = ("", "leicht", "mittel", "knifflig")


def bild(pfad):
    return f"file://{SEITE}{pfad}"


def aushang(a, qr):
    n = a["stufe"]
    stufe = "".join(f'<i{" class=v" if i <= n else ""}></i>' for i in (1, 2, 3))
    dd = {
        "ja": '<span class="dd">mit 3D-Drucker</span>',
        "kann": '<span class="dd kann">3D-Drucker, wenn ihr wollt</span>',
    }.get(a["druck"], "")
    liste = lambda k: "".join(f"<li>{t}</li>" for t in a[k])
    return f"""<section><i class="nagel"></i><h1>{a["titel"]}</h1>
<div class="oben"><img class="bild" src="{bild(a["bild"])}" alt=""><div class="brief">{a["brief"]}<p class="von"><img src="{bild(a["figur"])}" alt=""> {a["kunde"]}</p></div></div>
<p class="heraus"><span>Das kommt am Ende heraus:</span>{a["ergebnis"]}</p>
<div class="zwei"><div><h2>Das muss sein</h2><ul>{liste("muss")}</ul></div><div class="kann"><h2>Das wäre schön</h2><ul>{liste("kann")}</ul></div></div>
<p class="klein"><b>Kleine Fassung:</b> {a["klein"]}</p>
<div class="daten"><span><b>Schwierigkeit:</b> {STUFE[n]} <span class="stufe">{stufe}</span></span>{dd}<span><b>Damit arbeitet ihr:</b> {", ".join(a["mit"])}</span></div>
<div class="unten"><div><p><b>Diesen Auftrag übernimmt</b></p><div class="team"><span>Team</span><span>Team</span></div></div><div class="qr"><img src="{qr}" alt="">Alle Aufträge in Stunde 2</div></div></section>"""


# ================= Entwurfsblätter =================
CSS_ENTWURF = f"""{SCHRIFT}
@page{{size:297mm 210mm;margin:0}}
section{{position:relative;width:297mm;height:210mm;overflow:hidden;break-after:page}}
section:last-child{{break-after:auto}}
section>svg{{position:absolute;inset:0;width:297mm;height:210mm}}
section>h1{{position:absolute;left:12mm;top:8mm;font-size:19pt;line-height:1.2}}
section>p,section>ul,section>img{{position:absolute}}
.fuer{{left:12mm;top:17.5mm;font-size:10.5pt;color:#33424b}}
.team{{right:12mm;top:9.5mm;font-size:10pt}}
.muss{{left:12mm;bottom:6.5mm;font-size:10pt}}
.modul{{right:12mm;bottom:6.5mm;font-size:9pt;color:#4f5c63}}"""
TINTE, FEIN, GITTER = "#11181b", "#9aa7b0", "#bcd3de"
STRICH = f'fill="none" stroke="{TINTE}" stroke-linecap="round" stroke-linejoin="round"'


def kasten(x, y, b, h, r=2, w=0.7, f="#fff", c=TINTE, art=""):
    return f'<rect x="{x}" y="{y}" width="{b}" height="{h}" rx="{r}" fill="{f}" stroke="{c}" stroke-width="{w}" {art}/>'


def gitter(x, y, b, h, w=5):
    d = "".join(f"M{x + i * w} {y}v{h}" for i in range(1, round(b / w))) + "".join(
        f"M{x} {y + i * w}h{b}" for i in range(1, round(h / w))
    )
    return f'<path d="{d}" stroke="{GITTER}" stroke-width=".22" fill="none"/>'


def text(x, y, t, g=3.6, fett=False, an="start", farbe=TINTE):
    return f'<text x="{x}" y="{y}" font-family="Pop" font-size="{g}" text-anchor="{an}" fill="{farbe}"{" font-weight=\"700\"" if fett else ""}>{t}</text>'


def linien(x, y, b, n, d=7):
    return f'<path d="{"".join(f"M{x} {y + i * d}h{b}" for i in range(n))}" stroke="{FEIN}" stroke-width=".35" fill="none"/>'


def pfeil(x, y, l):
    return f'<path d="M{x} {y}h{l}m-3.2 -2.6l3.2 2.6l-3.2 2.6" {STRICH} stroke-width="1"/>'


def entwurf(titel, fuer, svg):
    return f"""<section><svg viewBox="0 0 297 210">{svg}</svg><h1>{titel}</h1><p class="fuer">{fuer}</p><p class="team">Team: ______________________ &nbsp; Datum: ____________</p>
<p class="muss">☐ Jedes Muss-Ziel steckt irgendwo in diesem Entwurf. &nbsp; ☐ Ein anderes Team hat ihn ohne Erklärung verstanden.</p><p class="modul">Modul 2.8.5, Stunde 4</p></section>"""


def skizze():
    s = ""
    for x, y, b, h, t in (
        (12, 34, 130, 80, "Von vorn"),
        (155, 34, 130, 80, "Von der Seite"),
        (12, 122, 130, 65, "Von oben"),
    ):
        s += (
            kasten(x, y, b, h, 1)
            + gitter(x, y, b, h)
            + kasten(x, y, b, h, 1, f="none")
            + text(x + 2.5, y + 5.5, t, 4, True)
        )
    s += text(155, 127, "Material, Farbe, Besonderheiten", 4, True) + linien(155, 136, 130, 4, 8)
    s += text(155, 172, "Ein Kästchen ist 5 mm breit. Passt euer Teil nicht hinein?", 3.5, farbe="#33424b") + text(
        155, 177.5, "Dann schreibt dazu: 1 Kästchen = ______ mm", 3.5, farbe="#33424b"
    )
    s += text(155, 185, "Schreibt an jede wichtige Kante ihr Maß in Millimetern.", 3.5, farbe="#33424b")
    return entwurf("Skizze mit Maßen", "Für alles zum Anfassen: Spielfigur, Haken, Medaille, Schlüssel", s)


def storyboard():
    s = ""
    for i in range(8):
        x, y = 12 + (i % 4) * 69.5, 32 + (i // 4) * 81
        s += (
            kasten(x, y, 64.5, 40, 1.5)
            + f'<circle cx="{x + 5.5}" cy="{y + 5.5}" r="3.6" fill="#ffe14d" stroke="{TINTE}" stroke-width=".6"/>'
            + text(x + 5.5, y + 7, str(i + 1), 4, True, "middle")
        )
        s += (
            text(x, y + 47, "Das sieht man:", 3.2, farbe="#33424b")
            + linien(x, y + 54, 64.5, 1)
            + text(x, y + 61, "Das hört oder liest man:", 3.2, farbe="#33424b")
            + linien(x, y + 68, 64.5, 2, 6)
        )
    return entwurf(
        "Storyboard", "Für Film, Vortrag und alles, was nacheinander passiert. Jedes Kästchen ist ein Bild.", s
    )


def wegeplan():
    s = kasten(118, 32, 61, 24, 3, f="#fff3b8") + text(122, 38.5, "Start", 4.2, True) + linien(122, 47, 53, 1)
    for i in range(10):
        x, y = 12 + (i % 5) * 56, 80 + (i // 5) * 52
        s += kasten(x, y, 49, 33, 3) + text(x + 3, y + 6, f"Seite {i + 1}", 3.6, True) + linien(x + 3, y + 14, 43, 3, 7)
    s += (
        text(12, 40, "Zeichnet Pfeile ein:", 4, True)
        + text(12, 47, "Von wo kommt man wohin?", 3.7)
        + text(12, 53, "Vergesst den Rückweg nicht!", 3.7)
    )
    s += (
        text(197, 40, "Beschriftet jeden Pfeil:", 4, True)
        + text(197, 47, "Welchen Knopf klickt man?", 3.7)
        + text(197, 53, "Bei Quizfragen: richtig oder falsch?", 3.7)
    )
    return entwurf("Wegeplan", "Für alles zum Anklicken: Rundgang, Quiz, Webseite", s)


def spielplan():
    s = kasten(12, 32, 185, 155, 1) + gitter(12, 32, 185, 155) + kasten(12, 32, 185, 155, 1, f="none")
    for y, h, t in (
        (32, 46, "Figuren und Würfel"),
        (83, 46, "Karten: Was steht darauf?"),
        (134, 53, "Regeln in Stichwörtern"),
    ):
        s += kasten(205, y, 80, h, 2) + text(209, y + 6.5, t, 4, True) + linien(209, y + 15, 72, 5 if h > 50 else 4, 8)
    return entwurf(
        "Spielplan",
        "Für Brettspiele und alles, was auf einem Tisch liegt. Ein Feld ist mindestens 3 × 3 Kästchen groß.",
        s,
    )


def seitenaufteilung():
    s = ""
    for x, t in ((12, "Erster Versuch"), (125, "Zweiter Versuch")):
        s += (
            kasten(x, 34, 105, 148.5, 1)
            + f'<path d="M{x + 35} 34v148.5M{x + 70} 34v148.5M{x} 83.5h105M{x} 133h105" stroke="{GITTER}" stroke-width=".4" stroke-dasharray="2 2" fill="none"/>'
            + kasten(x, 34, 105, 148.5, 1, f="none")
            + text(x + 102, 187.5, t, 3.4, an="end", farbe="#33424b")
        )
    T = [
        ("Das Wichtigste", "Was liest man von Weitem?"),
        ("Farben", "Zwei Farben mit Nummer"),
        ("Schrift", "Eine für Titel, eine für Text"),
        ("Bilder", "Selbst gemacht? Woher?"),
    ]
    for i, (a, b) in enumerate(T):
        y = 34 + i * 38
        s += text(238, y + 4, a, 4, True) + text(238, y + 9.5, b, 3.3, farbe="#33424b") + linien(238, y + 18, 47, 2, 8)
    return entwurf(
        "Seitenaufteilung", "Für Plakat, Flyer, Urkunde und Anleitung. Zeichnet nur Kästen: Titel, Bild, Text.", s
    )


def raetselkette():
    s = text(12, 36, "Unsere Geschichte: Was ist passiert, und was ist das Ziel?", 4, True) + linien(12, 45, 273, 2, 8)
    for i in range(5):
        x = 12 + i * 56
        s += (
            kasten(x, 64, 47, 108, 3)
            + f'<circle cx="{x + 7}" cy="71.5" r="4.2" fill="#ffe14d" stroke="{TINTE}" stroke-width=".6"/>'
            + text(x + 7, 73.3, str(i + 1), 4.6, True, "middle")
            + text(x + 14, 73.2, "Rätsel", 4, True)
        )
        for y, t, n in (
            (83, "Das braucht man:", 2),
            (109, "Das muss man tun:", 3),
            (141, "Lösung:", 1),
            (156, "Sie führt zu:", 1),
        ):
            s += text(x + 4, y, t, 3.3, farbe="#33424b") + linien(x + 4, y + 8, 39, n, 7.5)
        if i < 4:
            s += pfeil(x + 48.5, 118, 6)
    s += text(
        12,
        184,
        "Womit? Papier, Bildschirm oder 3D-Druck: Schreibt es in jedes Kästchen unten dazu.",
        3.5,
        farbe="#33424b",
    )
    return entwurf(
        "Rätselkette",
        "Für Rätselräume und Schnitzeljagden. Jede Lösung liefert genau eine Sache für das nächste Rätsel.",
        s,
    )


# ================= Schreiben =================
def pdf(g, name, titel, css, seiten, quer=False):
    datei = "/tmp/blatt-2-8-5.html"
    open(datei, "w", encoding="utf-8").write(
        f'<!doctype html><html lang="de"><meta charset="utf-8"><title>{titel}</title><style>{css}</style>{"".join(seiten)}'
    )
    g.goto("file://" + datei)
    g.wait_for_timeout(400)
    # Nichts darf über den Rand laufen
    voll = g.evaluate(
        "[...document.querySelectorAll('section')].map((s, i) => s.scrollHeight - s.clientHeight > 1 ? [i + 1, s.scrollHeight - s.clientHeight] : 0).filter(Boolean)"
    )
    assert not voll, f"{name}: zu viel Text, [Seite, Pixel]: {voll}"
    t = g.pdf(prefer_css_page_size=True, print_background=True)
    # Immer dasselbe Datum, damit ein unverändertes Blatt auch als Datei gleich bleibt
    t = re.sub(rb"/(CreationDate|ModDate) \(D:\d{14}", rb"/\1 (D:20261231120000", t)
    ziel = f"{SEITE}arbeitsblaetter/{name}.pdf"
    open(ziel, "wb").write(t)
    n = len(PdfReader(ziel).pages)
    assert n == len(seiten), f"{name}: {n} Seiten statt {len(seiten)}"
    print(f"{name}.pdf: {n} Seiten")


def qr_adresse(adresse, datei):
    """QR-Code mit einer beliebigen Adresse, gezeichnet wie in bauen.py"""
    m = cv2.QRCodeEncoder.create().encode(adresse)
    h, w = m.shape
    p = "".join(f"M{x} {y}h1v1h-1z" for y in range(h) for x in range(w) if m[y, x] == 0)
    with open(datei, "w", encoding="utf-8") as f:
        f.write(
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" shape-rendering="crispEdges"><path d="{p}"/></svg>'
        )
    return "file://" + datei


if __name__ == "__main__":
    qr_code("IT-2-8-5-entwurf")
    qr = qr_adresse("https://www.herrberglehner.de/informatik.html#8-i-i285-2", "/tmp/qr-2-8-5.svg")
    with sync_playwright() as p:
        b = p.chromium.launch(channel="chrome", args=["--no-sandbox", "--allow-file-access-from-files"])
        g = b.new_page()
        pdf(
            g,
            "IT-2-8-5-auftraege",
            "Auftragsbörse, Modul 2.8.5",
            CSS_AUSHANG,
            [aushang(a, qr) for a in AUFTRAEGE.values()],
        )
        pdf(
            g,
            "IT-2-8-5-entwurf",
            "Entwurfsblätter, Modul 2.8.5",
            CSS_ENTWURF,
            [skizze(), storyboard(), wegeplan(), spielplan(), seitenaufteilung(), raetselkette()],
        )
        b.close()

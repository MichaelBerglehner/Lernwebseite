"""Baut aus den Kacheln eines Moduls die Inhaltsdatei, die QR-Codes und die Arbeitsblätter.

baue("1.4", "Informationsaustausch", K, "vogelpost")

nr, name  Nummer und Name des Moduls
K         Liste der Kacheln aus modul-….py. Steht in einem Schritt ab, kommt er auf das Arbeitsblatt.
ordner    Ordner in bilder/ mit dem Tier der Kachel (d["tier"]). Es steht auf dem Arbeitsblatt und links neben den Aufgaben.
notiz     Überschrift über dem Kästchenpapier, das den Rest der letzten Seite füllt
"""

import re
import sys

import cv2
from ort import SEITE, modul, schritt_text
from playwright.sync_api import sync_playwright
from pypdf import PdfReader

CSS = """@font-face{font-family:Pop;src:url(file://@@SEITE@@schriften/poppins.woff)}@font-face{font-family:Pop;font-weight:700;src:url(file://@@SEITE@@schriften/poppins-fett.woff)}@font-face{font-family:Mono;src:url(file://@@SEITE@@schriften/dejavu-mono.woff)}
@page{size:A4;margin:14mm 14mm 16mm}*{box-sizing:border-box}body{margin:0;font:11.5pt/1.45 Pop,sans-serif;color:#111;-webkit-print-color-adjust:exact}
header{position:relative;border-bottom:1.2mm solid #2c7a16;padding-bottom:3mm;margin-bottom:5mm}header img{position:absolute;right:0;top:-1mm;height:21.5mm}header p{margin:0;font-size:10.5pt;color:#2c7a16;font-weight:700}h1{font-size:19pt;line-height:1.2;margin:0 0 3.5mm}.name{display:flex;gap:6mm;color:#111!important;font-weight:400!important}.name span{flex:1;border-bottom:.3mm solid #111}.name span:first-child{flex:2}
section{margin:0 0 6mm;break-inside:avoid}section.lang{break-inside:auto}h2{font-size:13pt;margin:0 0 2mm;display:flex;align-items:center;gap:2.5mm;break-after:avoid}h2 b{display:inline-grid;place-items:center;width:7.5mm;height:7.5mm;border-radius:50%;background:#2c7a16;color:#fff;font-size:11.5pt}h2 i{margin-left:auto;font:400 9.5pt Pop;color:#555}
p{margin:0 0 2mm}table{border-collapse:collapse;width:100%;margin:0 0 3mm;table-layout:fixed}th,td{border:.3mm solid #444;padding:1mm 1.8mm;text-align:left;vertical-align:middle}th{background:#e3f0dc;font-size:10.5pt}
.zl{margin:0 0 3mm}.zl i{display:block;height:8.5mm;border-bottom:.3mm solid #777}.kasten{border:.4mm solid #444;border-radius:3mm;margin:0 0 3mm;display:grid;place-items:center}.mitte{border:.4mm solid #2c7a16;border-radius:99px;padding:2mm 5mm;font-weight:700}
.lt{line-height:2.25;font-size:12pt}.lt u{display:inline-block;border-bottom:.35mm solid #111;height:6mm;text-decoration:none;vertical-align:baseline}
.raster{width:auto;margin-bottom:4mm}.raster td{padding:0;border-color:#666}.raster th{border:0;background:none;font:400 11pt Mono;padding-left:4mm}
.mz{font:12pt/1.7 Mono;overflow-wrap:anywhere;background:#f3f5f6;padding:1.5mm 3mm;border-radius:2mm}.mo{font-family:Mono}.mtab{display:grid;grid-template-columns:repeat(7,1fr);gap:.6mm 3mm;font-size:10.5pt;margin:0 0 3mm;border:.3mm solid #aaa;border-radius:2mm;padding:2mm 3mm}.mtab b{display:inline-block;width:5mm}.mtab em{font:700 12pt/1 Mono;letter-spacing:.3mm}.l{display:inline-block;border-bottom:.35mm solid #111;text-decoration:none;height:5mm;vertical-align:baseline}.zwei{display:flex;gap:10mm}tr,.raster,.mtab,.zwei{break-inside:avoid}.notiz{border:.4mm solid #aaa;border-radius:2mm;overflow:hidden}.notiz svg{margin:0}.raster th{line-height:1}.raster .l{height:3.5mm}.x{}
.drei{display:grid;grid-template-columns:repeat(3,1fr);gap:5mm}.lampe{display:block;width:7mm;height:7mm;border:.4mm solid #111;border-radius:50%;margin:0 auto}
svg{display:block;margin:0 0 2mm}svg text{font:12px Pop}""".replace(
    "@@SEITE@@", SEITE
)
FUSS = (
    '<div style="font:8px sans-serif;width:100%;padding:0 14mm;color:#555;display:flex;justify-content:space-between">'
    "<span>Lernwebseite von Herrn Berglehner, Georg-Büchner-Realschule München</span>"
    '<span>Seite <span class="pageNumber"></span> von <span class="totalPages"></span></span></div>'
)


EINHEIT = re.compile(r"(?<=\d) (?=(?:[€%]|°C|[kcm]?m\b|[km]?g\b|Uhr\b|\d{3}\b))")
FLIESSTEXT = {
    "text",
    "info",
    "start",
    "stopp",
    "liste",
    "hilfe",
    "loesung",
    "ende",
    "frage",
    "t",
    "danach",
    "warum",
    "nein",
}


def zusammen(wert, schluessel=""):
    """Setzt in Fließtexten ein festes Leerzeichen zwischen Zahl und Einheit, damit „6 €“ nie getrennt wird."""
    if isinstance(wert, str):
        return EINHEIT.sub("\u00a0", wert) if schluessel in FLIESSTEXT else wert
    if isinstance(wert, dict):
        return {k: zusammen(w, k) for k, w in wert.items()}
    if schluessel == "aufgaben" and isinstance(wert[0], (list, tuple)):  # Frage und Erklärung, nicht die Lösung
        return [[zusammen(w, "text" if i in (0, 2) else "") for i, w in enumerate(a)] for a in wert]
    if isinstance(wert, (list, tuple)):
        return [zusammen(w, schluessel) for w in wert]
    return wert


def inhalte(nr, K, ordner):
    """inhalte/informatik/modul-….js. Der Kommentar am Anfang der Datei bleibt stehen."""
    import json

    j = lambda x: json.dumps(x, ensure_ascii=False)
    o = ""
    for d in K:
        o += "  {\n    " + ", ".join(f"{x}: {j(d[x])}" for x in ("titel", "bild", "info")) + ",\n    "
        o += f'arbeitsblatt: {j(d["arbeitsblatt"])}, ' if "arbeitsblatt" in d else ""
        o += f'figur: {j(f"bilder/{ordner}/{d["tier"]}.svg")}, '
        o += f'material: {j(d["material"])},\n    start: {j(zusammen(d["start"], "start"))},\n    schritte: [\n'
        o += "".join(schritt_text(zusammen({a: b for a, b in s.items() if a != "ab"})) for s in d["schritte"])
        o += "    ],\n  },\n"
    modul(nr.replace(".", "-"), o)


def qr_code(name):
    """QR-Code als SVG. Die alte Adresse bleibt, sie leitet auf herrberglehner.de weiter und steht auf alten Ausdrucken."""
    u = f"https://michaelberglehner.github.io/Lernwebseite/arbeitsblaetter/{name}.pdf"
    m = cv2.QRCodeEncoder.create().encode(u)
    h, w = m.shape
    # Rand entfernen, dann 3 Module Ruhezone
    ys = [y for y in range(h) if (m[y] == 0).any()]
    xs = [x for x in range(w) if (m[:, x] == 0).any()]
    m = m[ys[0] : ys[-1] + 1, xs[0] : xs[-1] + 1]
    n = m.shape[0]
    p = "".join(f"M{x+3} {y+3}h1v1h-1z" for y in range(n) for x in range(n) if m[y, x] == 0)
    open(f"{SEITE}arbeitsblaetter/{name}.svg", "w").write(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {n+6} {n+6}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="{p}"/></svg>\n'
    )


def kaestchen(notiz, mm):
    """Kästchenpapier für den Rest der Seite"""
    d = "".join(f"M{x} 0V{mm}" for x in range(5, 182, 5)) + "".join(f"M0 {y}H182" for y in range(5, mm, 5))
    return (
        f'<section><p><b>{notiz}</b></p><div class="notiz" style="height:{mm}mm"><svg width="182mm" height="{mm}mm" '
        f'viewBox="0 0 182 {mm}"><path d="{d}" stroke="#b9c9d6" stroke-width=".2"/></svg></div></section>'
    )


def arbeitsblatt(g, nr, name, i, d, ordner, notiz):
    """Druckt ein Arbeitsblatt. Ergebnis: Seiten und Höhe des Kästchenpapiers in mm"""
    ab = "".join(
        f'<section><h2><b>{s["blatt"]}</b> {s["titel"]}<i>Webseite, Schritt {k+1}</i></h2>{s["ab"]}</section>'
        for k, s in enumerate(d["schritte"])
        if "ab" in s
    )
    ab = re.sub(r"_{4,}", lambda m: f'<u class="l" style="width:{len(m[0])*2.1:.0f}mm"></u>', ab)
    platz = ' style="padding-right:24mm"'
    h = (
        f'<!doctype html><html lang="de"><meta charset="utf-8"><title>{d["titel"]}</title><style>{CSS}</style>'
        f'<header><p>Informationstechnologie, Modul {nr} {name}, Kapitel {i}</p><h1{platz}>{d["titel"]}</h1>'
        f'<img src="file://{SEITE}bilder/{ordner}/{d["tier"]}.svg" alt="">'
        f'<p class="name"{platz}><span>Name:</span><span>Klasse:</span><span>Mein Code:</span></p></header>{ab}'
    )
    ziel = f'{SEITE}arbeitsblaetter/{d["arbeitsblatt"]}.pdf'

    def druck(mm):
        open("/tmp/ab.html", "w").write(h + (kaestchen(notiz, mm) if mm else ""))
        g.goto("file:///tmp/ab.html")
        g.wait_for_timeout(60)
        b = g.pdf(
            prefer_css_page_size=True,
            print_background=True,
            display_header_footer=True,
            header_template="<span></span>",
            footer_template=FUSS,
        )
        # Immer dasselbe Datum, damit ein unverändertes Blatt auch als Datei gleich bleibt
        b = re.sub(rb"/(CreationDate|ModDate) \(D:\d{14}", rb"/\1 (D:20261230120000", b)
        open(ziel, "wb").write(b)
        return len(PdfReader(ziel).pages)

    n = druck(0)
    for mm in range(220, 24, -15):
        if druck(mm) == n:
            return n, mm
    druck(0)
    return n, 0


def baue(nr, name, K, ordner, notiz="Platz für Notizen"):
    """Mit Zahlen hinter dem Aufruf werden nur diese Arbeitsblätter gedruckt, mit 0 gar keines."""
    inhalte(nr, K, ordner)
    nur = [int(a) for a in sys.argv[1:] if a.isdigit()]
    seiten = {}
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--allow-file-access-from-files"]
        )
        g = b.new_page()
        for i, d in enumerate(K, 1):
            if "arbeitsblatt" in d and (not nur or i in nur):
                qr_code(d["arbeitsblatt"])
                seiten[i] = arbeitsblatt(g, nr, name, i, d, ordner, notiz)
        b.close()
    print("Arbeitsblätter (Seiten, Kästchen in mm):", seiten)

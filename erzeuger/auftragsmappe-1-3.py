"""Auftragsmappe zu Modul 1.3 als PDF (zwei Seiten A4): arbeitsblaetter/IT-1-3-auftragsmappe.pdf

Seite 1: die 14 Aufträge zum Abhaken, Felder für den Code und die Tempokurve zum Eintragen
Seite 2: Spickzettel mit Tastenkombinationen, Schreibregeln und Schulfarben
Titel, Dateinamen und Tempo-Checks kommen aus inhalte/informatik/modul-1-3.js.
Aufruf im Ordner der Webseite: python3 erzeuger/auftragsmappe-1-3.py"""

import re

from playwright.sync_api import sync_playwright

from ort import *

U = server()
ZIEL = SEITE + "arbeitsblaetter/IT-1-3-auftragsmappe.pdf"
FESTE = [("rot", "Weihnachtsbazar", 1, 5), ("gruen", "Sommerfest", 6, 10), ("blau", "Abschlussfest", 11, 14)]

TASTEN = [
    (
        "Text umstellen",
        [
            ("Strg + C", "kopieren"),
            ("Strg + X", "ausschneiden"),
            ("Strg + V", "einfügen"),
            ("Strg + Z", "rückgängig"),
            ("Strg + Y", "wiederholen"),
            ("Strg + A", "alles markieren"),
        ],
    ),
    (
        "Datei",
        [
            ("Strg + S", "speichern"),
            ("F12", "unter neuem Namen speichern"),
            ("Strg + P", "drucken"),
            ("F7", "Rechtschreibung prüfen"),
            ("Strg + F", "suchen"),
            ("Strg + H", "suchen und ersetzen"),
        ],
    ),
    (
        "Aussehen",
        [
            ("Strg + Umschalt + F", "fett"),
            ("Strg + Umschalt + K", "kursiv"),
            ("Strg + L", "links"),
            ("Strg + E", "zentriert"),
            ("Strg + R", "rechts"),
            ("Strg + Enter", "neue Seite"),
        ],
    ),
]
REGELN = [
    ("Satzzeichen", "Fertig? Dann los!", "davor kein Leerzeichen, danach eines"),
    ("Klammern", "Papier (rot oder weiß)", "innen kein Leerzeichen"),
    ("Bindestrich", "LED-Lichterkette, Haupt- und Nebeneingang", "kurz, klebt am Wort"),
    ("Gedankenstrich", "Ein Stern – fertig in zehn Minuten", "lang, mit Leerzeichen davor und danach"),
    ("Abkürzung", "z.° B.", "mit geschütztem Leerzeichen"),
    ("Einheit", "50° cm, 20° %, 2,50° €", "mit geschütztem Leerzeichen"),
    ("Datum", "7.° Januar 2027 oder 07.01.2027", "Nullen vorne nur bei reinen Ziffern"),
    ("Uhrzeit", "16:00° Uhr bis 19:00° Uhr", "zweistellig mit Doppelpunkt"),
    ("Große Zahl", "12° 000 Besucher, aber 1.250,00° €", "Dreiergruppen, bei Geld mit Punkt"),
    ("Telefon", "089 123456-7", "Durchwahl mit Bindestrich"),
]
WERTE = [
    ("Zeichen", "Schriftart, Schriftgröße, Schriftfarbe, Schriftschnitt"),
    ("Absatz", "Ausrichtung, Einzug, Abstände, Zeilenabstand, Aufzählung, Rahmen"),
    ("Tabelle", "Zeilen, Spalten und Zellen: Höhe, Breite, Schattierung, Linien"),
    ("Bild und Form", "Größe, Zuschnitt, Textumbruch, Ebene, Füllung, Kontur"),
    ("Seite", "Ränder, Kopfzeile, Fußzeile, Seitenzahl, Silbentrennung"),
]
PRUEFEN = [
    "Worum geht es, wann und wo? Man findet es in drei Sekunden.",
    "Höchstens zwei Schriftarten und zwei bunte Farben",
    "Kein Bild ist verzerrt oder verpixelt.",
    "Leerzeichen, Datum und Uhrzeit folgen der DIN 5008.",
    "F7 gedrückt und den Text selbst gelesen",
]

schutz = lambda t: re.sub("° ?", '<i class="s"></i>', t)
taste = lambda t: "<i>+</i>".join(f"<kbd>{k}</kbd>" for k in t.split(" + "))


def kurve(checks):
    """Leeres Gitter für die Tempokurve, unter jedem Strich steht die Stunde"""
    B, H, L, O, U_ = 186, 66, 9, 4, 7
    y = lambda t: O + (H - O - U_) * (1 - t / 140)
    x = lambda i: L + 14 + (B - L - 28) / 6 * i
    t = "".join(
        f'<path d="M{L} {y(w):.1f}H{B}" stroke="{"#3aa01e" if w == 80 else "#b9c2c7"}" stroke-width="{0.9 if w == 80 else 0.3}"/><text x="{L - 1.5}" y="{y(w) + 1.1:.1f}" text-anchor="end">{w}</text>'
        for w in range(0, 141, 20)
    )
    t += "".join(
        f'<path d="M{x(i):.1f} {O}V{H - U_}" stroke="#b9c2c7" stroke-width=".3"/><text x="{x(i):.1f}" y="{H - 2.6}" text-anchor="middle">Auftrag {n}</text>'
        for i, n in enumerate(checks)
    )
    return f'<svg viewBox="0 0 {B} {H}">{t}<text x="{B - 1}" y="{y(80) - 1.4:.1f}" text-anchor="end" class="ziel">Ziel: 80</text></svg>'


with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    g = b.new_page(viewport={"width": 1366, "height": 768})
    g.route("https://**", lambda r: r.abort())
    g.goto(U + "informatik.html#7-i13")
    K = g.evaluate(
        "THEMEN.i13.kapitel.map(k => ({titel: k.titel, werk: k.schritte.filter(s => s.art == 'word').map(s => s.titel).join(', '), datei: k.schritte.flatMap(s => s.auftraege || []).map(a => a.p?.datei).find(Boolean) || '', check: k.schritte.some(s => s.check)}))"
    )
    checks = [i + 1 for i, k in enumerate(K) if k["check"]]
    code = "".join("<span>" + "<i></i>" * 4 + "</span>" for _ in range(3))
    bloecke = "".join(
        f'<div class="fest"><table class="{f}"><thead><tr><th colspan="2">{name}</th><th>fertig</th><th>Code am Ende der Stunde</th></tr></thead><tbody>'
        + "".join(
            f'<tr><td class="zahl">{i}</td><td><b>{K[i - 1]["titel"]}</b><small>{K[i - 1]["werk"]}</small></td><td class="ok"><i></i></td><td class="code">{code}</td></tr>'
            for i in range(von, bis + 1)
        )
        + "</tbody></table></div>"
        for f, name, von, bis in FESTE
    )
    html = f"""<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>Auftragsmappe Studio GBR</title><base href="{U}"><link rel="stylesheet" href="css/grundlagen.css"><style>
    @page{{size:A4;margin:0}}
    *{{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
    body{{display:block;font-size:10pt;line-height:1.35;color:#11181b}}
    section{{position:relative;width:210mm;height:296.5mm;padding:0 12mm;overflow:hidden;break-after:page}} section:last-child{{break-after:auto}}
    .kopf{{display:flex;align-items:flex-end;justify-content:space-between;height:29mm;margin:0 -12mm 5mm;padding:0 14mm 0 12mm;background:#2c7a16;color:#fff}}
    .kopf div{{align-self:center}} .kopf h1{{font-size:27pt;line-height:1.05}} .kopf p{{font-size:11pt;margin-top:1mm}} .kopf img{{height:25mm;margin-bottom:-.6mm}}
    .g{{background:#3aa01e}} .b_{{background:#1d7ca1}} .r{{background:#860a05}}
    .linien{{display:grid;grid-template-columns:1fr 42mm;gap:8mm;margin-bottom:3.5mm}} .linien span{{border-bottom:.45mm solid #11181b;height:7.5mm;font-weight:700}}
    table{{width:100%;border-collapse:collapse}} th,td{{text-align:left;vertical-align:middle;padding:.62mm 2mm}}
    .fest{{margin-bottom:2.4mm;border:.6mm solid #11181b;border-radius:3mm;overflow:hidden}}
    thead th{{color:#fff;font-size:9.5pt;padding:.9mm 2mm;border-bottom:.6mm solid #11181b}} .rot thead{{background:#a5140d}} .gruen thead{{background:#2f8a17}} .blau thead{{background:#1d7ca1}}
    tbody tr+tr{{border-top:.3mm solid #8b969b}} .zahl{{width:11mm;font-weight:700;font-size:13pt;text-align:center}} td b{{display:block;line-height:1.2;font-size:10pt}} td small{{display:block;font-size:8.4pt;line-height:1.2;color:#46525c}}
    .ok{{width:16mm;text-align:center}} thead th:nth-child(2){{text-align:center}} .ok i{{display:inline-block;width:5.4mm;height:5.4mm;border:.5mm solid #11181b;border-radius:1.2mm;vertical-align:middle}}
    .code{{width:76mm;white-space:nowrap}} .code span{{display:inline-flex;gap:.7mm;margin-right:2.4mm}} .code i{{width:4.9mm;height:6.4mm;border:.4mm solid #11181b;border-radius:.9mm}}
    h2{{font-size:13pt;margin:4.6mm 0 2mm}} .hin{{font-size:9pt}}
    svg{{display:block;width:100%;border:.6mm solid #11181b;border-radius:3mm;background:#f1f9fd}} svg text{{font:700 2.9px Poppins;fill:#46525c}} svg .ziel{{fill:#256f13;font-size:3.3px}}
    .drei{{display:grid;grid-template-columns:1fr 1.12fr 1.12fr;gap:6mm}} .drei h3{{font-size:10pt;margin-bottom:1mm;color:#2c7a16}}
    dl{{margin:0}} dl div{{display:flex;align-items:center;justify-content:space-between;gap:2mm;border-bottom:.3mm solid #b9c2c7;padding:1.25mm 0;font-size:9pt}} dt{{white-space:nowrap}} dd{{margin:0;text-align:right;line-height:1.15}}
    kbd{{display:inline-block;border:.4mm solid #11181b;border-bottom-width:.9mm;border-radius:1.2mm;padding:0 1.2mm;font:700 8.2pt/1.5 Poppins;background:#ffe9a8}} dt i{{font-style:normal;margin:0 .5mm}}
    .kasten{{border:.6mm solid #11181b;border-radius:3mm;overflow:hidden}} .regeln td{{padding:1.3mm 2mm;font-size:9.6pt}} .regeln td:first-child{{width:31mm;font-weight:700;background:#ffe9a8}} .regeln td:nth-child(2){{width:82mm;font-family:Carlito,Calibri,sans-serif;font-size:12pt;line-height:1.15}} .regeln td:last-child{{font-size:8.8pt;color:#46525c}}
    .s{{display:inline-block;width:1.5mm;height:3.4mm;margin:0 .3mm;background:#ff9a2e;vertical-align:-.4mm}}
    .zwei{{display:grid;grid-template-columns:1fr 1fr;gap:8mm}} .werte div{{display:block;padding:1mm 0}} .werte dt{{font-weight:700;white-space:normal}} .werte dd{{text-align:left;font-size:8.8pt}}
    .farben{{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm}} .farben p{{padding:1.6mm 2.4mm;color:#fff;border:.6mm solid #11181b;border-radius:2.5mm;line-height:1.3}} .farben b,.farben small{{display:block}} .farben small{{font-size:7.6pt;font-weight:700}} .farben .g{{color:#11181b}}
    ul{{list-style:none;margin:0;padding:0}} li{{position:relative;padding:0 0 1.4mm 7mm;font-size:9.4pt;line-height:1.3}} li:before{{content:"";position:absolute;left:0;top:.2mm;width:3.8mm;height:3.8mm;border:.45mm solid #11181b;border-radius:.9mm}}
    </style></head><body>
    <section><div class="kopf"><div><h1>Auftragsmappe</h1><p>Studio GBR: Frieda nimmt an, du gestaltest, Karl druckt.</p></div><img src="bilder/studio/frieda.svg" alt=""></div>
    <div class="linien"><span>Name:</span><span>Klasse:</span></div>{bloecke}
    <p class="hin">Der letzte Code zählt. Er enthält alle fertigen Aufträge und deine Tempokurve.</p>
    <h2>Meine Tempokurve <span class="hin">in Anschlägen pro Minute</span></h2>{kurve(checks)}</section>
    <section><div class="kopf"><div><h1>Spickzettel</h1><p>Word, Tasten und Schreibregeln</p></div><img src="bilder/studio/karl.svg" alt=""></div>
    <h2 style="margin-top:0">Tasten statt Maus</h2><div class="drei">{"".join(f'<div><h3>{t}</h3><dl>{"".join(f"<div><dt>{taste(k)}</dt><dd>{w}</dd></div>" for k, w in L)}</dl></div>' for t, L in TASTEN)}</div>
    <h2>So schreibt man es (DIN 5008)</h2><div class="kasten"><table class="regeln"><tbody>{"".join(f"<tr><td>{a}</td><td>{schutz(x)}</td><td>{r}</td></tr>" for a, x, r in REGELN)}</tbody></table></div>
    <p class="hin" style="margin-top:1.6mm"><i class="s"></i> geschütztes Leerzeichen: {taste("Strg + Umschalt + Leertaste")} Hier trennt Word die Zeile nicht.</p>
    <div class="zwei"><div><h2>Welches Objekt hat welche Eigenschaften?</h2><dl class="werte">{"".join(f"<div><dt>{a}</dt><dd>{w}</dd></div>" for a, w in WERTE)}</dl></div>
    <div><h2>Vor dem Drucken</h2><ul>{"".join(f"<li>{x}</li>" for x in PRUEFEN)}</ul><h2>Unsere Schulfarben (RGB)</h2><div class="farben"><p class="g"><b>Grün</b>58, 160, 30<small>Gemeinschaft</small></p><p class="b_"><b>Blau</b>29, 124, 161<small>Begeisterung</small></p><p class="r"><b>Rot</b>134, 10, 5<small>Respekt</small></p></div></div></div></section>
    </body></html>"""
    # Als Seite der Webseite öffnen, damit die Schriften geladen werden
    g.route(U + "auftragsmappe.html", lambda r: r.fulfill(body=html, content_type="text/html; charset=utf-8"))
    g.goto(U + "auftragsmappe.html")
    g.wait_for_timeout(700)
    zu_lang = g.evaluate("[...document.querySelectorAll('section')].map(s => s.scrollHeight - s.clientHeight)")
    g.pdf(path=ZIEL, prefer_css_page_size=True, print_background=True)
    b.close()
print("fertig" if max(zu_lang) <= 0 else f"Achtung, eine Seite ist zu voll: {zu_lang}")

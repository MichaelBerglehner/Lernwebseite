"""Ermittlungsakte zu Modul 1.5 als PDF (zwei Seiten A4): arbeitsblaetter/IT-1-5-ermittlungsakte.pdf

Seite 1: die acht Verdächtigen, dazu je Stunde Platz für die Spur und den Code
Seite 2: Spickzettel mit Vergleich, Formaten, Formeln, Tasten und Prüfliste
Verdächtige und Titel kommen aus js/bilder/pixakothek.js und inhalte/informatik/modul-1-5.js.
Aufruf im Ordner der Webseite: python3 erzeuger/ermittlungsakte-1-5.py"""

from playwright.sync_api import sync_playwright

from ort import *

U = server()
ZIEL = SEITE + "arbeitsblaetter/IT-1-5-ermittlungsakte.pdf"

VERGLEICH = [
    ("Aufbau", "Raster aus vielen Pixeln, jedes hat eine Farbe", "Bauplan aus Formen: Lage, Größe, Farbe"),
    ("Vergrößern", "Kästchen und Treppen am Rand", "bleibt immer glatt"),
    ("Gut für", "Fotos, Scans, Screenshots, Gemaltes", "Logos, Symbole, Schrift, Pläne, Diagramme"),
    ("Dateien", "JPG, PNG, GIF, BMP", "SVG"),
]
FORMATE = [
    ("JPG", "nein", "ja, bei jedem Speichern", "Fotos"),
    ("PNG", "ja, auch weiche Ränder", "nein", "Screenshots, ausgeschnittene Figuren"),
    ("GIF", "ja, mit zackigem Rand", "höchstens 256 Farben", "kleine Animationen"),
    ("SVG", "ja", "nein", "Logos und Symbole"),
]
FORMELN = [
    ("Auflösung", "Breite × Höhe", "4000 × 3000 = 12 000 000 Pixel = 12 Megapixel"),
    ("Dateigröße", "Breite × Höhe × Farbtiefe : 8", "100 · 100 · 24 : 8 = 30 000 Byte = 30 kB"),
    ("Druckbreite in Zoll", "Pixel : ppi", "1500 : 150 = 10 Zoll (1 Zoll = 2,54 cm)"),
    ("Farben", "jedes Bit verdoppelt", "1 Bit: 2, 2 Bit: 4, 4 Bit: 16, 8 Bit: 256"),
]
TASTEN = [
    ("Strg + Z", "rückgängig"),
    ("Strg + Y", "wiederholen"),
    ("Strg + A", "alles auswählen"),
    ("Strg + I", "Auswahl umkehren"),
    ("Strg + D", "duplizieren"),
    ("Strg + G", "gruppieren (Vektor)"),
    ("Entf", "Ausgewähltes löschen"),
    ("1", "echte Größe zeigen"),
    ("5", "ganzes Bild zeigen"),
]
PRUEFEN = [
    "<b>Quelle:</b> Wer zeigt mir das, und was soll ich glauben?",
    "<b>Licht:</b> Passen Schatten und Spiegelungen zusammen?",
    "<b>Ränder und Größen:</b> Saum, Kasten, Riesen?",
    "<b>Wiederholungen:</b> Ist etwas geklont?",
    "<b>Schrift und Zahlen:</b> lesbar? Achse ab 0?",
    "<b>Suche:</b> Zeigen es auch andere, verlässliche Seiten?",
]

taste = lambda t: "<i>+</i>".join(f"<kbd>{k}</kbd>" for k in t.split(" + "))
zeilen = lambda L: "".join("<tr>" + "".join(f"<td>{x}</td>" for x in z) + "</tr>" for z in L)

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    g = b.new_page(viewport={"width": 1366, "height": 768})
    g.route("https://**", lambda r: r.abort())
    g.goto(U + "informatik.html#7-i15")
    leute = g.evaluate("Object.values(PIXAKOTHEK.LEUTE)")
    titel = g.evaluate("THEMEN.i15.kapitel.map(k=>k.titel)")
    ohne = [i + 1 for i in range(14) if i + 1 not in g.evaluate("Object.keys(PIXAKOTHEK.SPUREN).map(Number)")]
    kurz = lambda t: t.replace(" breit", "").replace("Megapixel", "MP")
    verdacht = "".join(
        f'<tr><td class="wer"><img src="{q["bild"]}" alt=""><b>{q["name"]}</b></td>'
        + "".join(f"<td>{kurz(q[m])}</td>" for m in ("breite", "programm", "kamera", "drucker", "stick", "april"))
        + '<td class="aus"></td></tr>'
        for q in leute
    )
    code = "<span>" + "<i></i>" * 3 + "</span><span>" + "<i></i>" * 4 + "</span>"
    stunden = "".join(
        f'<tr><td class="zahl">{i}</td><td class="titel">{t}</td><td class="spur">{"<small>heute ohne Spur</small>" if i in ohne else ""}</td><td class="code">{code}</td></tr>'
        for i, t in enumerate(titel, 1)
    )
    html = f"""<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>Ermittlungsakte Pixakothek</title><base href="{U}"><link rel="stylesheet" href="css/grundlagen.css"><style>
    @page{{size:A4;margin:0}}
    *{{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
    body{{display:block;font-size:9.6pt;line-height:1.35;color:#11181b}}
    section{{position:relative;width:210mm;height:296.5mm;padding:0 12mm;overflow:hidden;break-after:page}} section:last-child{{break-after:auto}}
    .kopf{{display:flex;align-items:flex-end;justify-content:space-between;height:29mm;margin:0 -12mm 5mm;padding:0 12mm;background:#2c7a16;color:#fff}}
    .kopf div{{align-self:center}} .kopf h1{{font-size:27pt;line-height:1.05}} .kopf p{{font-size:11pt;margin-top:1mm}} .kopf img{{height:25mm;margin-bottom:-.6mm}}
    .linien{{display:grid;grid-template-columns:1fr 42mm;gap:8mm;margin-bottom:4mm}} .linien span{{border-bottom:.45mm solid #11181b;height:7.5mm;font-weight:700}}
    h2{{font-size:13pt;margin:4.6mm 0 1.8mm}}
    .kasten{{border:.6mm solid #11181b;border-radius:3mm;overflow:hidden}}
    table{{width:100%;border-collapse:collapse}} th,td{{padding:.8mm 2mm;text-align:left;vertical-align:middle}} tbody tr+tr{{border-top:.3mm solid #8b969b}}
    thead th{{background:#ffe9a8;border-bottom:.6mm solid #11181b;font-size:9pt}} td+td,th+th{{border-left:.3mm solid #c9ced1}}
    .verdacht td{{height:8.9mm;font-size:9.2pt;white-space:nowrap}} .wer img{{width:7.9mm;height:7.9mm;margin-right:2.4mm;object-fit:contain;vertical-align:middle}} .aus{{width:27mm}}
    .stunden td{{height:9.3mm}} .zahl{{width:9mm;font-size:12.5pt;font-weight:700;text-align:center!important}} .titel{{width:53mm;font-weight:700;font-size:9.4pt;line-height:1.2}} .spur small{{color:#6a767c}}
    .code{{width:45mm;white-space:nowrap}} .code span{{display:inline-flex;gap:.6mm}} .code span+span{{margin-left:2.2mm}} .code i{{width:4.8mm;height:6.4mm;border:.4mm solid #11181b;border-radius:.9mm}}
    .hin{{margin-top:1.6mm;font-size:9pt}}
    .regeln td{{padding:1.35mm 2.2mm;font-size:9.4pt;line-height:1.25}} .regeln td:first-child{{font-weight:700;background:#fff6d8;white-space:nowrap}}
    .drei{{display:grid;grid-template-columns:repeat(3,1fr);gap:0 7mm}} dl{{margin:0}} dl div{{display:flex;align-items:center;justify-content:space-between;gap:2mm;border-bottom:.3mm solid #b9c2c7;padding:1.2mm 0;font-size:9pt}} dd{{margin:0;text-align:right;line-height:1.15}}
    kbd{{display:inline-block;border:.4mm solid #11181b;border-bottom-width:.9mm;border-radius:1.2mm;padding:0 1.4mm;font:700 8.4pt/1.5 Poppins;background:#ffe9a8}} dt i{{font-style:normal;margin:0 .5mm}}
    .farben{{display:grid;grid-template-columns:1fr 1fr;gap:6mm}} .farben p{{padding:2.2mm 4mm;border:.6mm solid #11181b;border-radius:3mm;line-height:1.35}} .farben .licht{{background:#11181b;color:#fff}} .farben b{{display:block;font-size:10.5pt}}
    ul{{display:grid;grid-template-columns:1fr 1fr;gap:1.4mm 7mm;list-style:none;margin:0;padding:0}} li{{position:relative;padding-left:7mm;font-size:9.4pt;line-height:1.3}} li:before{{content:"";position:absolute;left:0;top:.3mm;width:3.8mm;height:3.8mm;border:.45mm solid #11181b;border-radius:.9mm}}
    </style></head><body>
    <section><div class="kopf"><div><h1>Ermittlungsakte</h1><p>Die Pixakothek: Wer fälscht hier Bilder?</p></div><img src="bilder/pixakothek/dachs.svg" alt=""></div>
    <div class="linien"><span>Name:</span><span>Klasse:</span></div>
    <div class="kasten"><table class="verdacht"><thead><tr><th>Verdächtig</th><th>Breite</th><th>Programm</th><th>Kamera</th><th>Drucker</th><th>Stick</th><th>12. April</th><th>raus (Spur)</th></tr></thead><tbody>{verdacht}</tbody></table></div>
    <h2>Meine Spuren</h2>
    <div class="kasten"><table class="stunden"><thead><tr><th colspan="2">Stunde</th><th>Was ich herausgefunden habe</th><th>Code am Ende</th></tr></thead><tbody>{stunden}</tbody></table></div>
    <p class="hin">Der letzte Code zählt. Er enthält alle geretteten Bilder und alle Spuren.</p></section>
    <section><div class="kopf"><div><h1>Spickzettel</h1><p>Bilder bearbeiten und Fälschungen erkennen</p></div><img src="bilder/pixakothek/wastl-schlaeft.svg" alt="" style="height:20mm;margin-bottom:2mm"></div>
    <h2 style="margin-top:0">Pixelgrafik oder Vektorgrafik?</h2><div class="kasten"><table class="regeln"><thead><tr><th></th><th>Pixelgrafik</th><th>Vektorgrafik</th></tr></thead><tbody>{zeilen(VERGLEICH)}</tbody></table></div>
    <h2>Welches Dateiformat?</h2><div class="kasten"><table class="regeln"><thead><tr><th></th><th>durchsichtig?</th><th>geht etwas verloren?</th><th>gut für</th></tr></thead><tbody>{zeilen(FORMATE)}</tbody></table></div>
    <h2>Rechnen mit Bildern</h2><div class="kasten"><table class="regeln"><tbody>{zeilen(FORMELN)}</tbody></table></div>
    <h2>Farben mischen</h2><div class="farben"><p class="licht"><b>RGB: Licht (Bildschirm)</b>Rot, Grün, Blau von 0 bis 255. Je mehr, desto heller.</p><p><b>CMYK: Druckfarbe (Papier)</b>Cyan, Magenta, Gelb, Schwarz. Je mehr, desto dunkler.</p></div>
    <h2>Tasten in den Werkstätten</h2><div class="drei">{"".join("<dl>" + "".join(f"<div><dt>{taste(k)}</dt><dd>{w}</dd></div>" for k, w in TASTEN[i : i + 3]) + "</dl>" for i in (0, 3, 6))}</div>
    <h2>Echt oder gefälscht? Die Prüfliste</h2><ul>{"".join(f"<li>{x}</li>" for x in PRUEFEN)}</ul></section>
    </body></html>"""
    # Als Seite der Webseite öffnen, damit die Schriften geladen werden
    g.route(U + "ermittlungsakte.html", lambda r: r.fulfill(body=html, content_type="text/html; charset=utf-8"))
    g.goto(U + "ermittlungsakte.html")
    g.wait_for_timeout(700)
    zu_lang = g.evaluate("[...document.querySelectorAll('section')].map(s => s.scrollHeight - s.clientHeight)")
    frei = g.evaluate(
        "[...document.querySelectorAll('section')].map(s => Math.round((s.getBoundingClientRect().bottom - s.lastElementChild.getBoundingClientRect().bottom) / 3.78))"
    )
    g.pdf(path=ZIEL, prefer_css_page_size=True, print_background=True)
    b.close()
print("fertig" if max(zu_lang) <= 0 else f"Achtung, eine Seite ist zu voll: {zu_lang}", "| unten frei:", frei, "mm")

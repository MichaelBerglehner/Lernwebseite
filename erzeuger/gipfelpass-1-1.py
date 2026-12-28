"""Gipfelpass zu Modul 1.1 als PDF (zwei Seiten A4): arbeitsblaetter/IT-1-1-gipfelpass.pdf"""
import re

from ort import *
from playwright.sync_api import sync_playwright

U = server()
ZIEL = SEITE + "arbeitsblaetter/IT-1-1-gipfelpass.pdf"

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    g = b.new_page(viewport={"width": 1366, "height": 768})
    g.route("https://**", lambda r: r.abort())
    # Stationen, neue Tasten und das Bild vom richtigen Sitzen kommen aus der Webseite
    g.goto(U + "informatik.html#6-i11-1/4")
    g.wait_for_timeout(500)
    punkte = g.evaluate("TIPPBERG.PUNKTE")
    tasten = g.evaluate("TIPPSTAND.TASTEN")
    g.evaluate(
        """() => {const v=[48,0,62,58];document.querySelectorAll('.folie:not([hidden]) .sitz input').forEach((i,n)=>{i.value=v[n];i.oninput()})}"""
    )
    sitz = g.inner_html(".folie:not([hidden]) .sitz-bild")

    zeichen = {" ": "Leertaste", ",": "Komma", ".": "Punkt", "-": "Bindestrich", ":": "Doppelpunkt", "⇧": "Großschreibung"}
    liste = lambda t: ", ".join(zeichen.get(c, c) for c in t) or "alle"
    kreise = "".join(
        f'<i style="left:{x / 12:.2f}%;top:{y / 5.6:.2f}%">{i + 1}</i>' for i, (x, y, _) in enumerate(punkte)
    )
    kasten = '<span class="k"></span>'
    code = "".join(f"<span class='g'>{kasten * 4}</span>" for _ in range(4))
    zeilen = "".join(
        f"<tr><th>{i + 1}</th><td><b>{name}</b><small>{liste(tasten[i])}</small></td><td class='s'>/ 15</td><td class='m'>{kasten}</td><td>{code}</td></tr>"
        for i, (_, _, name) in enumerate(punkte)
    )
    tage = "<tr><td></td><td></td><td></td><td></td></tr>" * 6
    kopf = "<thead><tr><th>Datum</th><th>Minuten</th><th>Level</th><th>gesehen</th></tr></thead>"
    html = f"""<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>Gipfelpass</title><base href="{U}"><link rel="stylesheet" href="css/grundlagen.css"><style>
    @page{{size:A4;margin:0}}
    body{{display:block;font-size:11pt;line-height:1.35}}
    section{{position:relative;width:210mm;height:296.5mm;padding:11mm 12mm;overflow:hidden;break-after:page}}
    section:last-child{{break-after:auto}}
    .kopf{{display:flex;align-items:flex-end;gap:8mm;margin:-11mm -12mm 6mm;padding:8mm 12mm 6mm;background:#2c7a16;color:#fff;-webkit-print-color-adjust:exact}}
    h1{{font-size:34pt;line-height:1}} .kopf p{{font-size:12pt;margin-top:2mm}}
    .linien{{display:grid;grid-template-columns:1fr 45mm;gap:8mm;margin-bottom:6mm}}
    .linien span{{border-bottom:.5mm solid #11181b;height:9mm;font-weight:700}}
    .karte{{position:relative;border:.7mm solid #11181b;border-radius:4mm;overflow:hidden;-webkit-print-color-adjust:exact}} .karte img{{display:block;width:100%}}
    .karte i{{position:absolute;width:7.6mm;height:7.6mm;margin:-3.8mm 0 0 -3.8mm;display:grid;place-items:center;border:.6mm solid #11181b;border-radius:50%;background:#fff;font-style:normal;font-weight:700;font-size:10pt}}
    h2{{font-size:15pt;margin:6mm 0 2mm}}
    .k{{display:inline-block;width:5.5mm;height:7mm;border:.35mm solid #11181b;border-radius:1mm;background:#fff}} .g{{display:inline-flex;gap:.4mm;margin-right:2mm}} td:last-child{{white-space:nowrap}} .g:last-child{{margin-right:0}}
    .wort{{display:flex;gap:1.3mm}} .wort .k{{width:11.6mm;height:12.5mm;border-width:.5mm;border-radius:2mm}}
    .zwei{{display:grid;grid-template-columns:1fr 1fr;gap:9mm;align-items:center}}
    .feld{{border:.5mm solid #11181b;border-radius:3mm;padding:3mm 4mm;margin-bottom:3mm}} .feld b{{display:block}} .feld u{{display:inline-block;width:24mm;border-bottom:.4mm solid #11181b;text-decoration:none;height:8mm;vertical-align:bottom}}
    .haken{{list-style:none;margin:0;padding:0}} .haken li{{padding-left:8mm;position:relative;margin-bottom:2.2mm}} .haken li:before{{content:"";position:absolute;left:0;top:.4mm;width:4.4mm;height:4.4mm;border:.45mm solid #11181b;border-radius:1mm}}
    table{{width:100%;border-collapse:collapse}} th,td{{border-bottom:.3mm solid #9aa7b0;padding:1.05mm 1.5mm;text-align:left;vertical-align:middle}} thead th{{font-size:9.5pt}}
    td b{{display:block;line-height:1.2}} td small{{display:block;font-size:8.6pt;line-height:1.2}} .s{{text-align:right;white-space:nowrap;width:17mm}} .m{{text-align:center;width:20mm}}
    .tage td{{height:7mm}} .tage th,.tage td{{border:.3mm solid #9aa7b0}}
    .notiz p{{display:flex;align-items:flex-end;gap:3mm;margin-bottom:2.6mm}} .notiz span{{flex:1;border-bottom:.4mm solid #11181b;height:7mm}}
    svg{{display:block;width:100%}}
    </style></head><body>
    <section><div class="kopf"><div><h1>Gipfelpass</h1><p>Mit zehn Fingern auf den Tippberg</p></div></div>
    <div class="linien"><span>Name:</span><span>Klasse:</span></div>
    <div class="karte"><img src="bilder/tippen/karte.svg" alt="">{kreise}</div>
    <p style="margin-top:2mm">Etappe geschafft? Mal den Kreis aus.</p>
    <h2>Das Passwort für die Schatztruhe</h2><div class="wort">{kasten * 14}</div>
    <div class="zwei" style="margin-top:6mm"><div><div class="feld"><b>Mein Starttest</b><u></u> Anschläge pro Minute</div><div class="feld"><b>Am Gipfel</b><u></u> Anschläge pro Minute</div>
    <ul class="haken" style="margin-top:5mm"><li>Füße flach auf dem Boden</li><li>Rücken gerade, hinten angelehnt</li><li>Knie und Ellbogen im rechten Winkel</li><li>eine Armlänge Abstand zum Bildschirm</li><li>obere Kante auf Augenhöhe</li></ul></div>
    <div>{sitz}</div></div></section>
    <section><h2 style="margin-top:0">Meine Etappen</h2><table><thead><tr><th></th><th>Etappe und neue Tasten</th><th class="s">Sterne</th><th class="m">Buchstabe</th><th>Code zum Weiterspielen</th></tr></thead><tbody>{zeilen}</tbody></table>
    <h2>Zu Hause geübt</h2><div class="zwei" style="align-items:start"><table class="tage">{kopf}<tbody>{tage}</tbody></table><table class="tage">{kopf}<tbody>{tage}</tbody></table></div>
    <h2>Notizen</h2><div class="notiz"><p>Mein häufigster Tippfehler: <span></span></p><p>Gute Dateinamen: <span></span></p></div></section>
    </body></html>"""
    # Als Seite der Webseite öffnen, damit Schriften und Bilder geladen werden
    g.route(U + "gipfelpass.html", lambda r: r.fulfill(body=html, content_type="text/html; charset=utf-8"))
    g.goto(U + "gipfelpass.html")
    g.wait_for_timeout(900)
    g.pdf(path=ZIEL, prefer_css_page_size=True, print_background=True)
print("fertig")

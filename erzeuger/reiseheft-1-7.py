"""Reiseheft zu Modul 1.7 als PDF (fünf Seiten A4): arbeitsblaetter/IT-1-7-reiseheft.pdf

Seite 1 Fahrschein, Seite 2 Thema und Quellen, Seite 3 Mindmap und Fakten, Seite 4 Vortrag und Feedback,
Seite 5 Stichwortkarten zum Ausschneiden (deshalb ein eigenes Blatt).
"""
import json
import re

from ort import *
from playwright.sync_api import sync_playwright

U = server()
ZIEL = SEITE + "arbeitsblaetter/IT-1-7-reiseheft.pdf"
# An welcher Stelle im Lösungswort steht der Buchstabe einer Haltestelle? Steht in js/praesentation/linie.js
PLATZ = json.loads(re.search(r"const PLATZ = (\[.*?\]);", open(SEITE + "js/praesentation/linie.js", encoding="utf-8").read())[1])

STIL = """
@page{size:A4;margin:0}
body{display:block;font-size:11.5pt;line-height:1.35}
section{position:relative;width:210mm;height:296.5mm;padding:10mm 13mm;overflow:hidden;break-after:page}
section:last-child{break-after:auto}
.kopf{margin:-10mm -13mm 5mm;padding:7mm 13mm 5mm;background:#2c7a16;color:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.kopf p{font-size:12pt;margin-top:1.5mm}
h1{font-size:31pt;line-height:1}
h2{font-size:16pt;margin:5.5mm 0 2mm}
h2:first-child{margin-top:0}
p{margin:0}
.linien{display:grid;grid-template-columns:1fr 45mm;gap:8mm}
.linien span,.strich{display:block;border-bottom:.4mm solid #11181b;height:9mm;font-weight:700}
.karte{position:relative;margin:5mm 0 0;border:.7mm solid #11181b;border-radius:4mm;overflow:hidden}
.karte img{display:block;width:100%}
.karte i{position:absolute;width:8mm;height:8mm;margin:-4mm 0 0 -4mm;display:grid;place-items:center;border:.6mm solid #11181b;border-radius:50%;background:#fff;font-style:normal;font-weight:700;font-size:10.5pt}
.schein{display:grid;grid-template-columns:repeat(7,1fr);gap:2.4mm 2.2mm}
.schein div{display:grid;grid-template-rows:auto 1fr auto;justify-items:center;height:34.5mm;padding:1.5mm .3mm 1.3mm;border:.45mm solid #11181b;border-radius:2.5mm;text-align:center}
.schein b{font-size:10pt} .schein i{width:16mm;height:16mm;border:.5mm dashed #7a868c;border-radius:50%} .schein small{font-size:7.1pt;font-weight:700;line-height:1.15}
.wort{display:flex;gap:1.6mm} .wort span{text-align:center;font-size:9pt;font-weight:700} .wort i{display:block;width:11.6mm;height:13mm;border:.55mm solid #11181b;border-radius:2mm}
table{width:100%;border-collapse:collapse;table-layout:fixed} th,td{border:.35mm solid #6b767b;padding:1.4mm 2mm;text-align:left;vertical-align:top;font-size:10.5pt;line-height:1.25}
thead th{background:#e4f2dc;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.check th{width:47mm} .check td{height:10.6mm} .bild td{height:11mm} .fakt td{height:9.2mm} .feed td{height:17.5mm}
.ampel{display:flex;gap:3mm;align-items:center;height:7mm} .ampel i{width:6.6mm;height:6.6mm;border:.5mm solid #11181b;border-radius:50%}
.mind{position:relative;height:104mm;border:.6mm solid #11181b;border-radius:4mm} .mind span{position:absolute;left:50%;top:50%;width:52mm;height:26mm;margin:-13mm 0 0 -26mm;display:grid;place-items:start center;padding-top:3.5mm;border:.8mm solid #11181b;border-radius:50%;font-size:9pt;font-weight:700}
.haken{list-style:none;margin:0;padding:0} .haken li{position:relative;margin-bottom:2.4mm;padding-left:8mm} .haken li:before{content:"";position:absolute;left:0;top:.5mm;width:4.6mm;height:4.6mm;border:.45mm solid #11181b;border-radius:1mm}
.zwei{display:grid;grid-template-columns:1fr 1fr;gap:3mm 9mm}
.sw{display:grid;grid-template-columns:1fr 1fr;border:.35mm dashed #11181b} .sw div{height:60.5mm;padding:3mm 5mm;border:.35mm dashed #11181b} .sw p{display:flex;gap:2mm;align-items:flex-end;font-size:10pt;font-weight:700} .sw u{flex:1;border-bottom:.35mm solid #11181b;height:6mm} .sw .strich{height:8.4mm;border-bottom:.3mm solid #8b969b;font-weight:500}
"""


def kopf(titel, text):
    return f'<div class="kopf"><h1>{titel}</h1><p>{text}</p></div>'


def striche(n, h=""):
    return f'<span class="strich"{h}></span>' * n


with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    g = b.new_page(viewport={"width": 1366, "height": 768})
    g.route("https://**", lambda r: r.abort())
    g.goto(U + "informatik.html#6-i17")
    g.wait_for_timeout(400)
    halt = g.evaluate("[...document.querySelectorAll('.li-halt')].map(h => [h.style.left, h.style.top, h.querySelector('span').textContent])")
    kreise = "".join(f'<i style="left:{x};top:{y}">{i}</i>' for i, (x, y, _) in enumerate(halt, 1))
    schein = "".join(f"<div><b>{i}</b><i></i><small>{n}</small></div>" for i, (_, _, n) in enumerate(halt, 1))
    wort = "".join(f"<span><i></i>{PLATZ.index(k) + 1}</span>" for k in range(1, 15))

    fragen = ["Name der Seite", "Adresse", "Datum von heute", "Wer hat es geschrieben?", "Wann wurde es geschrieben?", "Warum gibt es die Seite? Informieren oder verkaufen?", "Woher weiß die Person das?", "Sagt eine andere Seite dasselbe?"]
    ampel = '<div class="ampel"><i></i>grün<i></i>gelb<i></i>rot</div>'
    check = "".join(f"<tr><th>{f}</th><td></td><td></td></tr>" for f in fragen) + f"<tr><th>Unser Urteil</th><td>{ampel}</td><td>{ampel}</td></tr>"

    karte = lambda a, text=None: f'<div><p>Karte <u style="flex:0 0 9mm"></u> Folie: <u></u></p>{text or striche(5)}</div>'
    karten = (
        karte(1, '<p style="margin-top:3mm">Mein erster Satz:</p>' + striche(3) + '<p style="margin-top:3mm">Stichwörter:</p>' + striche(1))
        + karte(2) * 6
        + karte(8, '<p style="margin-top:3mm">Mein letzter Satz:</p>' + striche(2) + '<p style="margin-top:4mm;display:block;font-weight:500">Danke fürs Zuhören!<br>Habt ihr noch Fragen?</p>')
    )
    html = f"""<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>Reiseheft zu Modul 1.7</title><base href="{U}"><link rel="stylesheet" href="css/grundlagen.css"><style>{STIL}</style></head><body>
    <section>{kopf("Reiseheft Linie 1.7", "Informationen suchen, Folien gestalten, frei vortragen")}
    <div class="linien"><span>Name:</span><span>Klasse:</span></div>
    <div class="karte"><img src="bilder/muenchen/linie.svg" alt="">{kreise}</div>
    <h2>Mein Fahrschein</h2><p style="margin-bottom:3mm">An jeder Haltestelle bekommst du einen Stempel mit einem Buchstaben. Trag ihn hier ein.</p><div class="schein">{schein}</div>
    <h2>Das Lösungswort</h2><p style="margin-bottom:2.5mm">Unter jedem Feld steht die Nummer der Haltestelle.</p><div class="wort">{wort}</div>
    <p style="margin-top:6mm">Tipp: Auf der Übersicht von Modul 1.7 kannst du deine Buchstaben eintippen. Dann fährt die Straßenbahn dort weiter, wo du aufgehört hast.</p></section>

    <section>{kopf("Thema und Quellen", "für die Haltestellen 7 bis 9")}
    <div class="linien" style="grid-template-columns:1fr 1fr"><span>Unser Thema:</span><span>Wir sind:</span></div>
    <h2>Das wollen wir herausfinden</h2><div class="zwei" style="grid-template-columns:1fr;gap:0">{"".join(f'<span class="strich">{i}.</span>' for i in (1, 2, 3))}</div>
    <h2>Seiten-Check</h2><table class="check"><thead><tr><th>Mal die Ampel am Ende aus.</th><th style="width:auto">Seite 1</th><th style="width:auto">Seite 2</th></tr></thead><tbody>{check}</tbody></table>
    <h2>Bildquellen: Zähl an fünf Fingern ab</h2><table class="bild"><thead><tr><th style="width:38mm">Was? (Titel)</th><th style="width:34mm">Wer? (Name)</th><th>Wo? (Adresse)</th><th style="width:25mm">Wann?</th><th style="width:28mm">Wie frei?</th></tr></thead><tbody>{"<tr><td></td><td></td><td></td><td></td><td></td></tr>" * 4}</tbody></table></section>

    <section>{kopf("Mindmap und Fakten", "für die Haltestellen 10 und 11")}
    <h2 style="margin-top:0">Unsere Mindmap</h2><div class="mind"><span>Unser Thema</span></div>
    <h2>Unsere Fakten</h2><table class="fakt"><thead><tr><th style="width:44mm">Unterthema</th><th>Fakt in Stichpunkten</th><th style="width:27mm">von Seite</th></tr></thead><tbody>{"<tr><td></td><td></td><td></td></tr>" * 12}</tbody></table></section>

    <section>{kopf("Vortrag und Feedback", "für die Haltestellen 13 und 14")}
    <h2 style="margin-top:0">Sind wir bereit?</h2><ul class="haken zwei"><li>Die Datei ist gespeichert, und beide wissen wo.</li><li>Wir wissen, wer zu welcher Folie spricht.</li><li>Der erste Satz sitzt.</li><li>Unsere Stichwortkarten sind nummeriert.</li><li>Wir haben zweimal laut geübt.</li><li>Unser Vortrag dauert ____ Minuten.</li></ul>
    <h2>Ich höre zu: zwei Sterne und ein Wunsch</h2><table class="feed"><thead><tr><th style="width:38mm">Gruppe und Thema</th><th>Stern: Das war gut.</th><th>Stern: Das war auch gut.</th><th>Wunsch</th></tr></thead><tbody>{"<tr><td></td><td></td><td></td><td></td></tr>" * 4}</tbody></table>
    <h2>Das haben andere zu uns gesagt</h2>{striche(3)}
    <h2>Mein Rückblick</h2><span class="strich">Das ist mir gut gelungen:</span>{striche(1)}<span class="strich">Das mache ich beim nächsten Mal anders:</span>{striche(1)}</section>

    <section style="padding-top:13mm"><h2>Stichwortkarten zum Ausschneiden</h2><p style="margin-bottom:4mm">Höchstens fünf Wörter pro Karte, groß und deutlich. Jeder füllt seine eigenen Karten aus.</p><div class="sw">{karten}</div></section>
    </body></html>"""
    # Als Seite der Webseite öffnen, damit Schriften und Bilder geladen werden
    g.route(U + "reiseheft.html", lambda r: r.fulfill(body=html, content_type="text/html; charset=utf-8"))
    g.goto(U + "reiseheft.html")
    g.wait_for_timeout(900)
    zu_lang = g.evaluate("[...document.querySelectorAll('section')].map((s, i) => [i + 1, s.scrollHeight - s.clientHeight]).filter(x => x[1] > 0)")
    if zu_lang:
        print("Zu lang:", zu_lang)
    g.pdf(path=ZIEL, prefer_css_page_size=True, print_background=True)
print("fertig")

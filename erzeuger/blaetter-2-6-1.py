"""Blätter für Modul 2.6.1 (Pythia versteht dich) zum Ausdrucken, A4 hoch.

Aufruf im Ordner der Webseite: python3 erzeuger/blaetter-2-6-1.py

Ergebnis:
  arbeitsblaetter/IT-2-6-1-spickzettel.pdf   Spickzettel mit allen Befehlen. Er liest js/python/spickzettel.js:
                                             Was dort geändert wird, steht nach dem nächsten Aufruf auch auf dem Blatt.
  arbeitsblaetter/IT-2-6-1-projekt.pdf       Planungsblatt für die Stunden 13 und 14, dazu der QR-Code als .svg
"""

import json
import subprocess

from playwright.sync_api import sync_playwright
from pypdf import PdfReader

from bauen import qr_code
from ort import SEITE

CSS = f"""@font-face{{font-family:Pop;src:url(file://{SEITE}schriften/poppins.woff)}}
@font-face{{font-family:Pop;font-weight:700;src:url(file://{SEITE}schriften/poppins-fett.woff)}}
@page{{size:210mm 297mm;margin:0}}
*{{box-sizing:border-box;print-color-adjust:exact;-webkit-print-color-adjust:exact}}
body{{margin:0;font:9.200pt/1.35 Pop,sans-serif;color:#11181b}}
section{{position:relative;width:210mm;height:297mm;padding:11mm 12mm 9mm;overflow:hidden;display:flex;flex-direction:column}}
header{{display:flex;align-items:center;gap:5mm;margin-bottom:4mm;padding-bottom:3mm;border-bottom:.7mm solid #11181b}}
header img{{height:21mm}}
h1{{margin:0;font-size:19pt;line-height:1.15}}
header p{{margin:.8mm 0 0}}
header .r{{margin-left:auto;text-align:right;color:#4f5c63;font-size:8.500pt}}
h2{{margin:0 0 1mm;font-size:10pt;line-height:1.2}}
p{{margin:0}}
.karten{{flex:1;columns:2;column-gap:5mm;column-fill:balance}}
.karte{{break-inside:avoid;margin:0 0 3mm;padding:2mm 2.800mm 2.200mm;border:.45mm solid #11181b;border-radius:2.200mm}}
.karte p{{margin-top:.8mm;font-size:8.200pt;line-height:1.3}}
.eng .karte{{margin-bottom:2.300mm;padding:1.500mm 2.500mm 1.700mm}}.eng pre{{font-size:7.900pt;line-height:1.36}}.eng .karte p{{font-size:7.800pt}}
pre{{margin:0;font:8.600pt/1.42 "DejaVu Sans Mono",monospace;white-space:pre-wrap}}
i{{font-style:normal}}
.pyc-w{{color:#b34700;font-weight:700}}.pyc-s{{color:#13702b}}.pyc-f{{color:#7a1fa2}}.pyc-d{{color:#1447c0;font-weight:700}}.pyc-k{{color:#b3261e}}.pyc-z{{color:#0b5c8a}}
table{{width:100%;border-collapse:collapse}}
th,td{{padding:1mm 2mm;border:.3mm solid #11181b;text-align:left;vertical-align:top}}
th{{background:#e3eff6}}
.plaene{{display:grid;grid-template-columns:1fr 1fr;gap:4mm;align-items:center;justify-items:center}}
.plaene svg{{max-width:100%;height:auto;max-height:50mm}}
text{{fill:#11181b;stroke:none}}
svg.pyplan rect,svg.pyplan path{{stroke:#11181b;stroke-width:2;stroke-linejoin:round}}
.pyp rect,.pyp>path{{fill:#fff}}.pyp path[fill=none]{{fill:none}}
.pyp-wenn>rect,.pyp-wenn>path:not([fill]){{fill:#fff1a8}}.pyp-mal>path,.pyp-solange>path{{fill:#cfe8f8}}
.pyplan-ablauf .pyp-ein>path,.pyplan-ablauf .pyp-aus>path{{fill:#dff3cf}}.pyp-ende rect{{fill:#d9dee1}}
.pyp-rand,.pyp-weg{{fill:none}}.pyp-rand{{stroke-width:3}}.pyp-pfeil{{marker-end:url(#pyp-spitze)}}marker path{{fill:#11181b;stroke:none!important}}.pyp-j{{font-size:13px;font-weight:700}}
.eva{{display:grid;grid-template-columns:repeat(3,1fr);gap:7mm}}
.eva div{{position:relative;height:40mm;padding:2.500mm 3mm;border:.6mm solid #11181b;border-radius:3mm}}
.eva div:nth-child(1){{background:#eef8e6}}.eva div:nth-child(2){{background:#e6f3fb}}.eva div:nth-child(3){{background:#fff8d6}}
.eva div+div::before{{content:"";position:absolute;left:-5.600mm;top:17mm;border:2.400mm solid transparent;border-left:3.600mm solid #11181b;border-right:0}}
.feld{{border:.6mm solid #11181b;border-radius:2mm;background:linear-gradient(#cfdde4 .2mm,transparent .2mm) 0 0/5mm 5mm,linear-gradient(90deg,#cfdde4 .2mm,#fff .2mm) 0 0/5mm 5mm}}
.block{{margin-bottom:5mm}}
.strich{{height:8mm;border-bottom:.3mm solid #4f5c63}}
ul{{margin:0;padding:0;list-style:none}}
li{{position:relative;margin:0 0 1.600mm;padding-left:6mm}}
li::before{{content:"";position:absolute;left:0;top:.5mm;width:3.400mm;height:3.400mm;border:.4mm solid #11181b;border-radius:.6mm}}
footer{{margin-top:auto;padding-top:2mm;font-size:7.500pt;color:#4f5c63}}"""

NODE = r"""
const fs = require("fs"), vm = require("vm");
const u = vm.createContext({ console, performance, setTimeout, clearTimeout, MessageChannel });
["farben", "lesen", "laufen", "wortschatz", "fahren", "pythia", "plan", "spickzettel"].forEach(f =>
  vm.runInContext(fs.readFileSync(`js/python/${f}.js`, "utf8"), u, { filename: f }));
process.stdout.write(vm.runInContext(`(() => {
  const plan = (t, art) => { const T = PLAN.ausPython(PY.lies(t), t); return art == "ablauf" ? PLAN.ablauf(T) : PLAN.struktogramm(T, { breite: 300 }); };
  const wenn = 'x = input()\\nif x > 10:\\n    print("viel")\\nelse:\\n    print("wenig")';
  const mal = 'for i in range(3):\\n    print("Zisch")\\nwhile hunger > 0:\\n    fuettern()';
  return JSON.stringify({
    karten: PYSPICK.E.map(([ab, t, code, text]) => [ab, t, PYFARBEN(code).join("\\n"), text]),
    plaene: [plan(wenn), plan(wenn, "ablauf"), plan(mal), plan('while hunger > 0:\\n    fuettern()\\nprint("satt")', "ablauf")],
  });
})()`, u));
"""

FEHLER = [
    ("SyntaxError", "Der Satzbau stimmt nicht. Klammer, Anführungszeichen, Komma oder Doppelpunkt vergessen?"),
    ("IndentationError", "Die Einrückung stimmt nicht. Nach einem Doppelpunkt vier Leerzeichen."),
    ("NameError", "Diesen Namen gibt es nicht. Vertippt? Oder fehlen die Anführungszeichen?"),
    ("TypeError", "Die Typen passen nicht zusammen, zum Beispiel Text + Zahl."),
    ("ValueError", "Aus diesem Text wird keine Zahl, zum Beispiel int(&quot;drei&quot;)."),
    ("ZeroDivisionError", "Hier wird durch 0 geteilt."),
    ("IndexError", "So viele Fächer hat die Liste nicht. Gezählt wird ab 0."),
    ("ModuleNotFoundError", "Dieses Modul gibt es nicht. Vertippt?"),
]


def kopf(titel, unter, figur, rechts):
    return f'<header><img src="file://{SEITE}bilder/figuren/{figur}.svg" alt=""><div><h1>{titel}</h1><p>{unter}</p></div><p class="r">{rechts}</p></header>'


def spickzettel(d):
    karte = lambda k: f'<div class="karte"><h2>{k[1]}</h2><pre>{k[2]}</pre>{f"<p>{k[3]}</p>" if k[3] else ""}</div>'
    vorn = "".join(karte(k) for k in d["karten"] if k[0] <= 6)
    hinten = "".join(karte(k) for k in d["karten"] if k[0] > 6)
    fehler = "".join(f"<tr><th>{a}</th><td>{b}</td></tr>" for a, b in FEHLER)
    zeichen = f'<div class="plaene">{"".join(d["plaene"])}</div>'
    fuss = "<footer>Modul 2.6.1, Lernwebseite Herr Berglehner. In der Python-Werkstatt setzt ein Klick auf die Karte den Befehl in dein Programm.</footer>"
    return (
        f'<section>{kopf("Pythias Spickzettel", "Teil 1: ausgeben, merken, rechnen, entscheiden", "pythia-redet", "Modul 2.6.1<br>Seite 1 von 3")}<div class="karten">{vorn}</div>{fuss}</section>'
        f'<section>{kopf("Pythias Spickzettel", "Teil 2: wiederholen, zeichnen, Funktionen, Listen", "hilde", "Modul 2.6.1<br>Seite 2 von 3")}<div class="karten eng">{hinten}</div>{fuss}</section>'
        f'<section>{kopf("Pläne und Fehlermeldungen", "So sieht eine Verzweigung aus, so eine Schleife", "ecki", "Modul 2.6.1<br>Seite 3 von 3")}'
        f'<div class="block"><table><tr><th>Struktogramm</th><th>Programmablaufplan</th></tr><tr><td colspan="2" style="padding:4mm">{zeichen}</td></tr></table></div>'
        '<div class="block"><h2>Zeichen im Ablaufplan</h2><table><tr><th style="width:52mm">abgerundet</th><td>Start und Ende</td></tr><tr><th>schräges Viereck</th><td>Eingabe oder Ausgabe</td></tr><tr><th>Raute</th><td>Entscheidung: ja oder nein</td></tr><tr><th>Rechteck</th><td>Anweisung</td></tr></table></div>'
        f'<div class="block"><h2>Was will Pythia mir sagen?</h2><table>{fehler}</table><p style="margin-top:2mm">Lies zuerst die <b>letzte</b> Zeile der Meldung, dann die Zeilennummer. Manchmal sitzt der Fehler eine Zeile weiter oben.</p></div>{fuss}</section>'
    )


def projekt():
    zeilen = "".join(
        f'<tr style="height:14.500mm"><td>{i}</td><td></td><td></td><td></td><td></td></tr>' for i in range(1, 8)
    )
    fuss = "<footer>Modul 2.6.1, Stunden 13 und 14. Auf der Webseite geht das alles auch digital.</footer>"
    name = '<p style="margin-top:2mm">Name: ______________________________ &nbsp; Klasse: ________</p>'
    return (
        f'<section>{kopf("Mein Programm: der Plan", name, "pythia", "Modul 2.6.1<br>Stunde 13")}'
        '<div class="block"><h2>So heißt mein Programm</h2><div class="strich"></div></div>'
        '<div class="block"><h2>Eingabe, Verarbeitung, Ausgabe</h2><div class="eva"><div><b>Was tippt man ein?</b></div><div><b>Was rechnet oder entscheidet es?</b></div><div><b>Was erscheint?</b></div></div></div>'
        '<h2>Mein Struktogramm</h2><p style="margin-bottom:1.500mm">Von oben nach unten. Schleifen und Verzweigungen bekommen einen eigenen Kasten.</p><div class="feld" style="flex:1"></div>'
        f"{fuss}</section>"
        f'<section>{kopf("Mein Programm: der Test", name, "ecki", "Modul 2.6.1<br>Stunde 14")}'
        '<div class="block"><h2>Testprotokoll</h2><p style="margin-bottom:1.500mm">Lass jemand anderen testen. Eine normale Eingabe, eine genau an der Grenze, eine unsinnige.</p>'
        f'<table><tr><th style="width:9mm">Nr.</th><th style="width:42mm">Eingabe</th><th>Das soll kommen</th><th>Das kam heraus</th><th style="width:16mm">Okay?</th></tr>{zeilen}</table></div>'
        '<div class="block"><h2>Schöner Code</h2><ul><li>Die Käfer aus dem Test sind behoben.</li><li>Oben steht ein Kommentar: Was kann das Programm, wer hat es geschrieben?</li><li>Die Variablen haben sprechende Namen.</li><li>Nichts steht doppelt da. Wiederholungen stecken in Schleifen oder Funktionen.</li><li>Wer es benutzt, versteht ohne Hilfe, was einzugeben ist.</li></ul></div>'
        '<div class="block" style="flex:1;display:flex;flex-direction:column"><h2>Das hat anderen gefallen, das würde ich beim nächsten Mal anders machen</h2>'
        + '<div class="strich"></div>' * 8
        + f"</div>{fuss}</section>"
    )


def main():
    d = json.loads(subprocess.run(["node", "-e", NODE], cwd=SEITE, capture_output=True, text=True, check=True).stdout)
    with sync_playwright() as p:
        b = p.chromium.launch()
        s = b.new_page()
        for name, inhalt, seiten in (("spickzettel", spickzettel(d), 3), ("projekt", projekt(), 2)):
            datei = f"{SEITE}arbeitsblaetter/IT-2-6-1-{name}.pdf"
            s.goto(
                "file://" + SEITE + "impressum.html"
            )  # damit Bilder und Schriften aus dem Ordner geladen werden dürfen
            s.set_content(
                f'<!DOCTYPE html><html lang="de"><meta charset="utf-8"><title>Modul 2.6.1: {"Spickzettel" if seiten == 3 else "Planungsblatt"}</title><style>{CSS}</style>{inhalt}'
            )
            s.wait_for_timeout(400)
            zuviel = s.evaluate("[...document.querySelectorAll('section')].map(x=>x.scrollHeight-x.clientHeight)")
            assert max(zuviel) <= 1, (name, "läuft über", zuviel)
            s.pdf(path=datei, prefer_css_page_size=True, print_background=True)
            assert len(PdfReader(datei).pages) == seiten, name
        b.close()
    qr_code("IT-2-6-1-projekt")


if __name__ == "__main__":
    main()

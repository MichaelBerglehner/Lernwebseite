"""Blätter für Modul 2.1.1 (Pola bleibt cool) zum Ausdrucken, A4 hoch, am besten beidseitig.

Aufruf im Ordner der Webseite: python3 erzeuger/blaetter-2-1-1.py

Ergebnis:
  arbeitsblaetter/IT-2-1-1-spickzettel.pdf   Seite 1: der Privatbrief mit Zeilennummern, Rändern und der Merkzahl 222 113
                                             Seite 2: Geschäftsbrief, Tabstopps, Umbrüche, Schreibregeln, Tasten, E-Mail
  arbeitsblaetter/IT-2-1-1-bewerbung.pdf     Planungsblatt für die Stunden 11 und 12: Anschreiben und Lebenslauf,
                                             dazu der QR-Code als .svg
Die Maße im Brief sind dieselben, die der Word-Check prüft (js/textverarbeitung/briefe.js).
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
body{{margin:0;font:9.400pt/1.36 Pop,sans-serif;color:#11181b}}
section{{position:relative;width:210mm;height:297mm;padding:0 12mm 8mm;overflow:hidden;display:flex;flex-direction:column}}
header{{flex:none;display:flex;align-items:flex-end;justify-content:space-between;height:27mm;margin:0 -12mm 4.500mm;padding:0 14mm 0 12mm;background:#1d7ca1;color:#fff}}
header.g{{background:#2c7a16}}header.r{{background:#a5140d}}
header div{{align-self:center}}header h1{{margin:0;font-size:25pt;line-height:1.05}}header p{{margin:1mm 0 0;font-size:11pt}}header img{{height:24mm;margin-bottom:-.500mm}}
h2{{margin:0 0 1.600mm;font-size:12.500pt;line-height:1.2}}h3{{margin:0 0 .600mm;font-size:10pt}}p{{margin:0}}
footer{{margin-top:auto;padding-top:1.500mm;font-size:7.500pt;color:#4f5c63}}
.ta{{white-space:nowrap}}kbd{{display:inline-block;border:.35mm solid #11181b;border-bottom-width:.8mm;border-radius:1.100mm;padding:0 1.100mm;font:700 8pt/1.45 Pop;background:#ffe9a8;white-space:nowrap}}
i.plus{{font-style:normal;margin:0 .4mm}}
.zwei{{display:grid;grid-template-columns:1fr 1fr;gap:6mm}}
.kasten{{border:.5mm solid #11181b;border-radius:2.600mm;overflow:hidden}}
table{{width:100%;border-collapse:collapse}}td,th{{padding:.95mm 2mm;text-align:left;vertical-align:middle}}tr+tr{{border-top:.25mm solid #9aa7ad}}
/* Der Brief steht in echten Maßen da und wird dann auf 128 mm Breite verkleinert */
.a4{{position:relative;width:210mm;height:297mm;zoom:.609524;border:.9mm solid #11181b;background:#fff;font:11pt/4.460mm "Liberation Sans",Arial,sans-serif}}
.a4>*{{position:absolute}}
.kz{{right:20mm;top:12.500mm;text-align:right}}
.zl{{left:25mm;right:20mm;height:4.460mm;white-space:nowrap}}
.zl>small{{position:absolute;left:-10mm;width:7mm;text-align:right;color:#6b7a82;font-size:8.500pt}}
.zl.leer{{background:#d5effb;color:#1d7ca1}}.zl.re{{text-align:right}}
.a11{{left:24mm;width:86mm;border:.5mm solid #1d7ca1}}
.mass{{color:#a5140d;font:700 13pt/1 Pop}}.mass svg{{display:block}}
.tag{{display:inline-grid;place-items:center;width:5.200mm;height:5.200mm;border-radius:50%;background:#1d7ca1;color:#fff;font:700 9pt/1 Pop}}
.a4 .tag{{z-index:1;width:8.800mm;height:8.800mm;font-size:15pt}}
.neben{{display:grid;grid-template-columns:128mm 1fr;gap:5mm}}
.regeln{{display:grid;gap:2.100mm;align-content:start}}.regeln div{{display:grid;grid-template-columns:5.200mm 1fr;gap:2mm}}.regeln h3{{font-size:10.200pt;line-height:5.200mm}}.regeln p{{font-size:8.900pt;line-height:1.32}}
.zahl{{display:flex;gap:1.600mm;align-items:stretch;margin-top:3.600mm}}
.zahl div{{flex:1;padding:1.200mm 1mm 1.400mm;border:.5mm solid #11181b;border-radius:2.400mm;background:#ffe15c;text-align:center;font-size:8pt;line-height:1.2}}.zahl b{{display:block;font-size:19pt;line-height:1.1}}.zahl div:nth-child(3){{margin-right:4mm}}
.start{{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm;margin-top:3.400mm}}.start p{{padding:1.600mm 2.600mm;border:.5mm solid #11181b;border-radius:2.600mm;background:#e6f6fd;font-size:8.900pt;line-height:1.35}}
.norm td{{font-size:9pt}}.norm td:first-child{{width:25mm;font-weight:700;background:#ffe9a8}}.norm td:nth-child(2){{font-family:"Liberation Sans",Arial,sans-serif;font-size:9.600pt}}
.s{{display:inline-block;width:1.400mm;height:3.200mm;margin:0 .250mm;background:#ff9a2e;vertical-align:-.400mm}}
.tasten div{{display:flex;justify-content:space-between;align-items:center;gap:2mm;padding:.85mm 0;border-bottom:.25mm solid #b9c2c7;font-size:8.900pt;line-height:1.2}}.tasten span:last-child{{text-align:right}}
.tabs{{display:grid;grid-template-columns:1fr 1fr;gap:2mm 3mm}}.tabs div{{display:grid;grid-template-columns:7mm 1fr;gap:1.600mm;align-items:center;font-size:8.800pt;line-height:1.25}}.tabs svg{{width:7mm;height:7mm;border:.4mm solid #11181b;border-radius:1.400mm;background:#ffe15c}}
.mini{{position:relative;width:54mm;height:70mm;border:.5mm solid #11181b;background:#fff;font:5.400pt/1.300 "Liberation Sans",Arial,sans-serif}}
.mini>*{{position:absolute}}.mini .z{{height:.9mm;border-radius:.5mm;background:#9aa7ad}}.mini .gelb{{padding:.600mm 1mm;border-radius:.800mm;background:#ffe15c}}
ul{{margin:0;padding:0;list-style:none}}li{{position:relative;margin:0 0 1.100mm;padding-left:5.800mm;font-size:9pt;line-height:1.32}}li::before{{content:"";position:absolute;left:0;top:.400mm;width:3.400mm;height:3.400mm;border:.4mm solid #11181b;border-radius:.7mm}}
ul.punkt li{{padding-left:4mm}}ul.punkt li::before{{left:.4mm;top:1.400mm;width:1.600mm;height:1.600mm;border:0;border-radius:50%;background:#2c7a16}}
.folge{{display:grid;grid-template-columns:repeat(5,1fr);gap:5mm}}.folge p{{position:relative;display:grid;place-items:center;padding:1.600mm 1mm;border:.5mm solid #11181b;border-radius:2.400mm;background:#e3f3d9;text-align:center;font-size:8.800pt;font-weight:700;line-height:1.25}}.folge p+p::before{{content:"";position:absolute;left:-4mm;top:50%;margin-top:-1.600mm;border:1.600mm solid transparent;border-left:2.400mm solid #11181b;border-right:0}}
.feld{{position:relative;padding:1.600mm 2.600mm;border:.5mm solid #11181b;border-radius:2.600mm}}.feld>small{{display:block;font-size:8.400pt;color:#4f5c63;line-height:1.3}}.feld>b{{font-size:10.400pt;line-height:1.25}}
.linie{{height:8mm;border-bottom:.3mm solid #5a666c}}
.namen{{display:grid;grid-template-columns:1fr 40mm;gap:6mm;margin-bottom:3.600mm;font-weight:700}}.namen span{{height:7mm;border-bottom:.4mm solid #11181b}}
.gross td{{height:10.500mm;border:.3mm solid #11181b}}.hoch td{{height:12.500mm}}.gross th{{border:.3mm solid #11181b;background:#e3f3d9;font-size:9pt;line-height:1.2}}"""

taste = (
    lambda t: '<span class="ta">' + '<i class="plus">+</i>'.join(f"<kbd>{k}</kbd>" for k in t.split(" + ")) + "</span>"
)
schutz = lambda t: t.replace("~", '<i class="s"></i>')  # ~ steht für das geschützte Leerzeichen
linien = lambda n: '<div class="linie"></div>' * n
FUSS = "<footer>Modul 2.1.1, Lernwebseite von Herrn Berglehner, Georg-Büchner-Realschule München</footer>"


def kopf(titel, unter, figur, farbe=""):
    return f'<header class="{farbe}"><div><h1>{titel}</h1><p>{unter}</p></div><img src="file://{SEITE}bilder/figuren/{figur}.svg" alt=""></header>'


# ---------- Spickzettel, Seite 1 ----------
# Zeile: (Text, Klasse, Buchstabe). None ist eine leere Zeile, die man zählt
ZEILEN = {
    5: ('<span style="font-size:8pt">Vorname Name, Straße 1, 80000 München</span>', "", ""),
    6: ("Name der Firma", "", ""),
    7: ("Frau Vorname Name", "", ""),
    8: ("Straße 2", "", ""),
    9: ("80000 München", "", ""),
    14: ("10. Mai 2027", "re", ""),
    17: ("<b>Hier steht in einer Zeile, worum es geht</b>", "", "D"),
    20: ("Sehr geehrte Frau Name,", "", "E"),
    22: ("nach dem Komma geht es klein weiter. Sag zuerst, was los ist.", "", "F"),
    24: ("Dann schreibst du, was passieren soll und bis wann.", "", ""),
    26: ("Mit freundlichen Grüßen", "", "G"),
    30: ("Vorname Name", "", ""),
    32: ("<b>Anlage</b>", "", "H"),
    33: ("Foto vom Thermometer", "", ""),
}
REGELN = [
    ("A", "Absender", "Er steht in der <b>Kopfzeile</b>. Stell dort Schriftart und Größe extra ein."),
    (
        "B",
        "Anschriftfeld",
        "Immer <b>elf Zeilen</b>. In Zeile 5 steht klein (8 Punkt) die Rücksendeangabe, ab Zeile 6 die Anschrift. Was übrig ist, bleibt leer.",
    ),
    ("C", "Datum", "Rechtsbündig in Zeile <b>14</b>: " + taste("Strg + R")),
    ("D", "Betreff", "Fett, ohne Punkt. Das Wort „Betreff“ schreibt man nicht dazu."),
    (
        "E",
        "Anrede",
        "Mit Komma. Kennst du keinen Namen: „Sehr geehrte Damen und Herren,“",
    ),
    ("F", "Brieftext", "Jeder Gedanke ist ein Absatz. Dazwischen steht eine leere Zeile."),
    ("G", "Gruß", "Ohne Komma, ohne Punkt. In die drei leeren Zeilen kommt deine Unterschrift."),
    ("H", "Anlage", "Fett. Darunter steht, was noch im Umschlag steckt. Bei mehreren heißt es „Anlagen“."),
]
ZAHL = [
    (2, "vor dem<br>Datum"),
    (2, "vor dem<br>Betreff"),
    (2, "vor der<br>Anrede"),
    (1, "vor dem<br>Text"),
    (1, "vor dem<br>Gruß"),
    (3, "vor dem<br>Namen"),
]


def brief():
    y = lambda n: 45 + (n - 1) * 4.46
    b = '<div class="kz">Vorname Name<br>Straße 1<br>80000 München<br>Telefon 089 99998-000</div><div class="tag" style="left:136mm;top:13mm">A</div>'
    b += f'<div class="a11" style="top:{y(1)}mm;height:{11 * 4.46}mm"></div><div class="tag" style="left:114mm;top:{y(5)}mm">B</div>'
    b += f'<div class="tag" style="left:154mm;top:{y(14) - 2.2}mm">C</div>'
    for n in range(1, 34):
        t, kl, tag = ZEILEN.get(n, ("" if n < 12 else "¶", "leer" if n > 11 else "", ""))
        b += f'<div class="zl {kl}" style="top:{y(n)}mm"><small>{n}</small>{t}</div>'
        if tag:
            b += f'<div class="tag" style="left:4.500mm;top:{y(n) - 2.2}mm">{tag}</div>'
    # Maßlinien
    pfeil = lambda x, y_, b_, h, quer: (
        f'<svg width="{b_}mm" height="{h}mm" viewBox="0 0 {b_} {h}" style="position:absolute;left:{x}mm;top:{y_}mm"><g fill="none" stroke="#a5140d" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">'
        + (
            f'<path d="M1 {h / 2}H{b_ - 1}M4 {h / 2 - 2.4}L1 {h / 2}L4 {h / 2 + 2.4}M{b_ - 4} {h / 2 - 2.4}L{b_ - 1} {h / 2}L{b_ - 4} {h / 2 + 2.4}"/>'
            if quer
            else f'<path d="M{b_ / 2} 1V{h - 1}M{b_ / 2 - 2.4} 4L{b_ / 2} 1L{b_ / 2 + 2.4} 4M{b_ / 2 - 2.4} {h - 4}L{b_ / 2} {h - 1}L{b_ / 2 + 2.4} {h - 4}"/>'
        )
        + "</g></svg>"
    )
    b += pfeil(60, 0.6, 8, 43.8, False) + '<div class="mass" style="left:70mm;top:21mm">oben 4,5 cm</div>'
    b += pfeil(0.6, 220, 23.8, 8, True) + '<div class="mass" style="left:27mm;top:221.500mm">links 2,5 cm</div>'
    b += pfeil(189.8, 220, 18.8, 8, True) + '<div class="mass" style="right:22mm;top:221.500mm">rechts 2 cm</div>'
    b += pfeil(100, 276, 8, 19, False) + '<div class="mass" style="left:110mm;top:282mm">unten 2 cm</div>'
    return f'<div><div class="a4">{b}</div></div>'


def seite_1():
    regeln = "".join(
        f'<div><span class="tag">{a}</span><div style="display:block"><h3>{t}</h3><p>{x}</p></div></div>'
        for a, t, x in REGELN
    )
    zahl = "".join(f"<div><b>{z}</b>{t}</div>" for z, t in ZAHL)
    return f"""<section>{kopf("Polas Spickzettel", "So steht ein Privatbrief auf dem Blatt (DIN 5008)", "pola-zeigt")}
<div class="neben">{brief()}<div class="regeln">{regeln}</div></div>
<div class="zahl">{zahl}</div>
<p style="margin-top:1.400mm;font-size:9pt"><b>Die Merkzahl 222 113:</b> So viele leere Zeilen stehen zwischen den Teilen, von oben nach unten.</p>
<div class="start"><p><b>1. Ränder</b><br>Layout, Seitenränder, Benutzerdefiniert: 4,5 | 2,5 | 2 | 2</p><p><b>2. Schrift</b><br>{taste("Strg + A")}, <b>Kein Leerraum</b>, Arial 11 oder Times New Roman 12</p><p><b>3. Zählen</b><br>Mit <b>¶</b> siehst du die Absatzmarken. So kannst du Zeilen zählen.</p></div>
{FUSS}</section>"""


# ---------- Spickzettel, Seite 2 ----------
NORM = [
    ("Zahl, Einheit", "10~l, 2,5~kg, 30~%, 7~°C"),
    ("Geld", "1.250,00~€"),
    ("Datum", "7.~Juni 2027 oder 07.06.2027"),
    ("Uhrzeit", "08:30~Uhr"),
    ("Abkürzung", "z.~B., i.~A."),
    ("Telefon", "089 99998-140 (140 ist die Durchwahl)"),
    ("IBAN", "DE00 0000 1234 5678 9000 00"),
]
TASTEN = [
    ("F12", "unter neuem Namen speichern"),
    ("F7", "Rechtschreibung prüfen"),
    ("Strg + H", "suchen und ersetzen"),
    ("Strg + Umschalt + F", "fett"),
    ("Strg + E", "zentriert"),
    ("Strg + R", "rechtsbündig"),
    ("Strg + Enter", "neue Seite"),
    ("Tab", "Liste: eine Ebene tiefer"),
    ("Umschalt + Tab", "Liste: wieder zurück"),
    ("F9", "Feld aktualisieren"),
    ("Strg + Umschalt + Leertaste", "geschütztes Leerzeichen"),
]
TABS = [
    ("M6 4v11h9", "<b>Links:</b> Text beginnt hier, zum Beispiel Uhrzeiten"),
    ("M4 15h14M11 4v11", "<b>Zentriert:</b> Text steht mittig darunter"),
    ("M15 4v11H6", "<b>Rechts:</b> Text endet hier, zum Beispiel Literzahlen"),
    ("M4 15h14M11 4v11M15.500 9.500h.01", "<b>Dezimal:</b> Komma unter Komma, für Preise"),
]


def mini():
    """Kleiner Geschäftsbrief, gelb ist alles, was ein Privatbrief nicht hat"""
    z = lambda x, y, b: f'<div class="z" style="left:{x}mm;top:{y}mm;width:{b}mm"></div>'
    g = lambda x, y, b, t: f'<div class="gelb" style="left:{x}mm;top:{y}mm;width:{b}mm">{t}</div>'
    return (
        '<div class="mini">'
        + g(4, 3, 46, "<b>Briefkopf</b> mit Logo")
        + "".join(z(5, 13 + 2.2 * i, b) for i, b in enumerate((19, 15, 13, 17)))
        + g(31, 11.5, 19, "<b>Infoblock</b><br>Ihre Nachricht vom<br>Unser Zeichen<br>Name, Telefon<br>Datum")
        + z(5, 30, 27)
        + z(5, 34.5, 17)
        + "".join(z(5, 38 + 2.2 * i, b) for i, b in enumerate((43, 41, 44, 22)))
        + z(5, 48.5, 18)
        + g(4, 51.5, 24, "Name der <b>Firma</b>")
        + g(4, 56.5, 24, "<b>i. A.</b> Name")
        + g(4, 62.3, 46, "<b>Fußzeile:</b> Adresse, Telefon, Bank, Inhaberin")
        + "</div>"
    )


def seite_2():
    norm = "".join(f"<tr><td>{a}</td><td>{schutz(x)}</td></tr>" for a, x in NORM)
    tasten = "".join(f"<div><span>{taste(a)}</span><span>{x}</span></div>" for a, x in TASTEN)
    tabs = "".join(
        f'<div><svg viewBox="0 0 22 20"><path d="{d}" fill="none" stroke="#11181b" stroke-width="2.600" stroke-linecap="round"/></svg><span>{t}</span></div>'
        for d, t in TABS
    )
    return f"""<section>{kopf("Polas Spickzettel", "Geschäftsbrief, E-Mail, Schreibregeln und Word", "pit", "g")}
<div style="display:grid;grid-template-columns:54mm 1fr;gap:6mm">{mini()}<div><h2>Geschäftsbrief: Das ist anders</h2><p style="margin-bottom:1.600mm">Alles <span style="padding:0 1mm;border-radius:1mm;background:#ffe15c">Gelbe</span> gibt es nur im Geschäftsbrief. Der Rest bleibt wie im Privatbrief.</p>
<ul class="punkt"><li>Oben steht der <b>Briefkopf</b> der Firma statt des Absenders.</li><li>Das Datum steht im <b>Infoblock</b>, rechts neben der Anschrift.</li><li>Unter dem Gruß: eine leere Zeile, <b>Name der Firma</b>, drei leere Zeilen, wer unterschreibt.</li><li><b>i.&nbsp;A.</b> heißt „im Auftrag“. So unterschreibt, wer nicht selbst Chefin oder Chef ist.</li><li>Ein <b>Angebot</b> nennt Menge, Preis, Lieferung, Zahlung und wie lange es gilt. Daran muss man sich halten.</li></ul></div></div>
<div class="zwei" style="margin-top:4.500mm"><div><h2>So schreibt man es (DIN 5008)</h2><div class="kasten"><table class="norm">{norm}</table></div><p style="margin-top:1.400mm;font-size:8.800pt"><i class="s"></i> ist ein geschütztes Leerzeichen: Hier bricht die Zeile nicht um.</p></div><div><h2>Eine E-Mail an eine Firma</h2><ul class="punkt"><li><b>An:</b> wer etwas tun soll. <b>Cc:</b> wer mitliest. <b>Bcc:</b> wer mitliest, ohne dass es jemand sieht</li><li>Der <b>Betreff</b> sagt, worum es geht.</li><li>Anrede, kurzer Text, Gruß und Name</li><li>Anhang als <b>PDF</b>, mit gutem Namen: <span style="font-family:'Liberation Sans'">Angebot_Kalte-Flosse.pdf</span></li><li>Erst Anhang, dann Text, zuletzt die Adresse. So geht nichts zu früh raus.</li></ul></div></div>
<div class="zwei" style="margin-top:4.500mm"><div><h2>Tabstopps</h2><div class="tabs">{tabs}</div><p style="margin-top:2mm;font-size:8.800pt">Zuerst alle Zeilen markieren, dann: Start, Absatz, <b>Tabstopps</b>, Zahl eintippen, <b>Festlegen</b>. Einmal {taste("Tab")} genügt.</p><h2 style="margin-top:4mm">Umbrüche</h2><p style="font-size:8.900pt"><b>Seitenumbruch:</b> Es geht auf einer neuen Seite weiter.<br><b>Spaltenumbruch:</b> Es geht in der nächsten Spalte weiter.<br><b>Abschnittsumbruch:</b> Ab hier darf alles anders sein, zum Beispiel Querformat, Spalten oder Fußzeile.</p></div><div><h2>Tasten</h2><div class="tasten">{tasten}</div></div></div>
<h2 style="margin-top:4mm">Bewerbung: alles in einer PDF-Datei, in dieser Reihenfolge</h2><div class="folge"><p>Anschreiben</p><p>Deckblatt<br>(freiwillig)</p><p>Lebenslauf</p><p>letztes<br>Zeugnis</p><p>Praktikums-<br>zeugnisse</p></div>
{FUSS}</section>"""


# ---------- Planungsblatt Bewerbung ----------
def feld(titel, frage, n, stil=""):
    return f'<div class="feld" style="{stil}"><b>{titel}</b><small>{frage}</small>{linien(n)}</div>'


def bewerbung():
    namen = '<div class="namen"><span>Name:</span><span>Klasse:</span></div>'
    beweise = "<tr><td></td><td></td></tr>" * 4
    zeit = lambda n: "<tr><td></td><td></td></tr>" * n
    return f"""<section>{kopf("Mein Anschreiben", "Erst planen, dann in Word schreiben", "alma-nervoes", "g")}{namen}
<div class="zwei" style="gap:4mm">{feld("Wo bewerbe ich mich?", "Firma, Ansprechperson, Anschrift", 3)}{feld("Als was und ab wann?", "genauer Beruf oder Praktikum, Beginn, woher ich die Stelle kenne", 3)}</div>
<h2 style="margin-top:3.400mm">Das wird verlangt, und das beweist es</h2><table class="gross"><tr><th style="width:38%">Steht in der Anzeige</th><th>Mein Beweis: Wann habe ich das schon gezeigt?</th></tr>{beweise}</table>
<div style="display:grid;gap:3mm;margin-top:3.600mm">{feld("1. Einstieg", "Warum genau dieser Betrieb? Nicht: „Hiermit bewerbe ich mich“", 2)}{feld("2. Wer bin ich?", "Schule, Klasse, Abschluss, und wann ich fertig bin", 2)}{feld("3. Was kann ich?", "Die zwei besten Beweise von oben, in ganzen Sätzen", 3)}{feld("4. Schluss", "Bitte um ein Gespräch oder Angebot für einen Probetag", 2)}</div>
{FUSS}</section>
<section>{kopf("Mein Lebenslauf", "Das Neueste steht immer zuerst", "alma-jubelt", "r")}{namen}
<div class="zwei" style="gap:4mm">{feld("Persönliche Daten", "Name, Anschrift, Telefon, E-Mail, Geburtsdatum und Geburtsort", 4)}{feld("Kenntnisse", "Sprachen und wie gut, Computer, Kurse", 4)}</div>
<h2 style="margin-top:4mm">Schulbildung</h2><table class="gross hoch"><tr><th style="width:30%">von bis</th><th>Schule, Ort, Abschluss (auch: „voraussichtlich Juli 2028“)</th></tr>{zeit(3)}</table>
<h2 style="margin-top:4mm">Praktikum und Erfahrung</h2><table class="gross hoch"><tr><th style="width:30%">wann</th><th>Betrieb und was ich dort gemacht habe, SMV, Verein, Ferienjob</th></tr>{zeit(4)}</table>
<div class="zwei" style="gap:4mm;margin-top:4mm">{feld("Interessen", "Nur was etwas Gutes über dich erzählt", 3)}<div class="feld" style="background:#e6f6fd"><b>Bevor du abschickst</b><ul style="margin-top:1.400mm"><li>Zwei andere haben alles gelesen.</li><li>Es gibt keine Lücke zwischen den Zeiten.</li><li>Ort, Datum und Unterschrift sind da.</li><li>Alles steckt in einer PDF-Datei mit meinem Namen.</li><li>Die E-Mail-Adresse klingt nach mir und nicht nach einem Kuscheltier.</li></ul></div></div>
<p style="margin-top:3mm;font-size:8.800pt">Auf diesem Blatt stehen deine echten Daten. Nimm es mit nach Hause und lass es nicht liegen.</p>{FUSS}</section>"""


def main():
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--no-sandbox"])
        s = b.new_page()
        for name, titel, inhalt, seiten in (
            ("spickzettel", "Spickzettel", seite_1() + seite_2(), 2),
            ("bewerbung", "Planungsblatt Bewerbung", bewerbung(), 2),
        ):
            datei = f"{SEITE}arbeitsblaetter/IT-2-1-1-{name}.pdf"
            # Erst eine Seite aus dem Ordner öffnen, damit Bilder und Schriften geladen werden dürfen
            s.goto(f"file://{SEITE}impressum.html")
            s.set_content(
                f'<!DOCTYPE html><html lang="de"><meta charset="utf-8"><title>Modul 2.1.1: {titel}</title><style>{re.sub(r"(\.\d)00(?=mm|pt)", r"\1", CSS)}</style>{inhalt}'
            )
            s.wait_for_timeout(500)
            zuviel = s.evaluate("[...document.querySelectorAll('section')].map(x => x.scrollHeight - x.clientHeight)")
            s.pdf(path=datei, prefer_css_page_size=True, print_background=True)
            if max(zuviel) > 1:
                print("Achtung, zu voll:", name, zuviel)
            assert len(PdfReader(datei).pages) == seiten, name
        b.close()
    qr_code("IT-2-1-1-bewerbung")


if __name__ == "__main__":
    main()

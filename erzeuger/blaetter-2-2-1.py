"""Spickzettel für Modul 2.2.1 (Wiebke ist unschuldig) zum Ausdrucken, A4 hoch, am besten beidseitig.

Aufruf im Ordner der Webseite: python3 erzeuger/blaetter-2-2-1.py

Ergebnis:
  arbeitsblaetter/IT-2-2-1-spickzettel.pdf   Seite 1: Datenflussdiagramm, Struktogramm, alle Funktionen, Tasten
                                             Seite 2: Sortieren, Farben, Zahlenformate, mehrere Blätter, Fehlermeldungen
Die beiden Pläne zeichnet js/tabelle/plaene.js, also dasselbe Programm wie auf der Webseite. SPICK_CSS, kopf, taste und drucke
nutzt auch blaetter-2-2-2.py.
"""

from playwright.sync_api import sync_playwright
from pypdf import PdfReader

from ort import SEITE

SPICK_CSS = f"""@font-face{{font-family:Pop;src:url(file://{SEITE}schriften/poppins.woff)}}
@font-face{{font-family:Pop;font-weight:700;src:url(file://{SEITE}schriften/poppins-fett.woff)}}
@page{{size:210mm 297mm;margin:0}}
:root{{--ink:#11181b}}
*{{box-sizing:border-box;print-color-adjust:exact;-webkit-print-color-adjust:exact}}
body{{margin:0;font:9.2pt/1.36 Pop,sans-serif;color:#11181b}}
section{{position:relative;width:210mm;height:297mm;padding:0 12mm 8mm;overflow:hidden;display:flex;flex-direction:column;gap:3.6mm}}
header{{flex:none;display:flex;align-items:flex-end;justify-content:space-between;height:27mm;margin:0 -12mm;padding:0 14mm 0 12mm;background:#2c7a16;color:#fff}}
header.r{{background:#a5140d}}header.b{{background:#1d7ca1}}
header div{{align-self:center}}header h1{{margin:0;font-size:25pt;line-height:1.05}}header p{{margin:1mm 0 0;font-size:11pt}}header img{{height:25mm;margin-bottom:-.5mm}}
h2{{margin:0 0 1.4mm;font-size:12.5pt;line-height:1.2}}h3{{margin:0 0 .6mm;font-size:10pt}}p{{margin:0}}
footer{{margin-top:auto;font-size:7.5pt;color:#4f5c63}}
.ta{{white-space:nowrap}}kbd{{display:inline-block;border:.35mm solid #11181b;border-bottom-width:.8mm;border-radius:1.1mm;padding:0 1.1mm;font:700 8pt/1.45 Pop;background:#ffe9a8;white-space:nowrap}}
i.plus{{font-style:normal;margin:0 .4mm}}
.zwei{{display:grid;grid-template-columns:1fr 1fr;gap:5mm}}
.karte{{padding:2.4mm 3mm;border:.5mm solid #11181b;border-radius:2.6mm}}
.gelb{{background:#fff6cf}}.blau{{background:#e6f6fd}}.gruen{{background:#e6f4dc}}.rot{{background:#fdeceb}}
code{{font:700 8.9pt/1.35 "Liberation Mono","Courier New",monospace}}
table{{width:100%;border-collapse:collapse;border:.5mm solid #11181b}}
td,th{{padding:.85mm 2mm;border:.25mm solid #9aa7ad;text-align:left;vertical-align:middle;line-height:1.26}}th{{background:#ffe27a}}
td:first-child{{font-weight:700}}
.legende{{display:grid;gap:1.2mm;font-size:8.8pt}}.legende span{{display:grid;grid-template-columns:8.5mm 1fr;gap:2mm;align-items:center;line-height:1.25}}
.legende i{{height:5mm;border:.45mm solid #11181b;border-radius:.8mm}}
.weg b{{display:inline-block;margin:0 .2mm;padding:0 1.2mm;border:.3mm solid #11181b;border-radius:1mm;background:#fff;font-weight:700;white-space:nowrap}}
.weg{{line-height:1.62}}
ol{{margin:0;padding-left:4.6mm}}li{{margin:0 0 .7mm;line-height:1.34}}
.tasten{{display:grid;grid-template-columns:1fr 1fr;gap:0 6mm}}.tasten div{{display:flex;justify-content:space-between;align-items:center;gap:2mm;padding:.75mm 0;border-bottom:.25mm solid #b9c2c7;line-height:1.2}}.tasten span:last-child{{text-align:right}}
svg{{display:block;max-width:100%}}"""

taste = (
    lambda t: '<span class="ta">' + '<i class="plus">+</i>'.join(f"<kbd>{k}</kbd>" for k in t.split(" + ")) + "</span>"
)
weg = lambda *T: '<span class="weg">' + " › ".join(f"<b>{t}</b>" for t in T) + "</span>"
fuss = lambda nr: f"<footer>Modul {nr}, Lernwebseite von Herrn Berglehner, Georg-Büchner-Realschule München</footer>"


def kopf(titel, unter, figur, farbe=""):
    return f'<header class="{farbe}"><div><h1>{titel}</h1><p>{unter}</p></div><img src="file://{SEITE}bilder/figuren/{figur}.svg" alt=""></header>'


def tabelle(kopfzeile, zeilen, breiten=()):
    sp = "".join(f'<col style="width:{b}mm">' if b else "<col>" for b in breiten)
    return f"<table><colgroup>{sp}</colgroup><tr>{''.join(f'<th>{k}</th>' for k in kopfzeile)}</tr>{''.join('<tr>' + ''.join(f'<td>{x}</td>' for x in z) + '</tr>' for z in zeilen)}</table>"


def tasten(L):
    return '<div class="tasten">' + "".join(f"<div>{taste(t)}<span>{x}</span></div>" for t, x in L) + "</div>"


def drucke(name, titel, inhalt, seiten, plaene):
    """inhalt(P): HTML, P ist die Liste der fertigen Pläne. plaene: JavaScript-Ausdrücke, die ein SVG liefern"""
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--no-sandbox", "--allow-file-access-from-files"])
        s = b.new_page()
        s.goto(f"file://{SEITE}informatik.html")
        s.wait_for_timeout(400)
        P = [s.evaluate(x) for x in plaene]
        css = open(f"{SEITE}css/tabelle.css", encoding="utf-8").read()
        s.goto(f"file://{SEITE}impressum.html")
        s.set_content(
            f'<!DOCTYPE html><html lang="de"><meta charset="utf-8"><title>{titel}</title><style>{css}{SPICK_CSS}</style>{inhalt(P)}'
        )
        s.wait_for_timeout(500)
        zuviel = s.evaluate("[...document.querySelectorAll('section')].map(x => x.scrollHeight - x.clientHeight)")
        datei = f"{SEITE}arbeitsblaetter/{name}.pdf"
        s.pdf(path=datei, prefer_css_page_size=True, print_background=True)
        if max(zuviel) > 1:
            print("Achtung, zu voll:", name, zuviel)
        assert len(PdfReader(datei).pages) == seiten, name
        b.close()


FUNKTIONEN = [
    ("SUMME", "zählt alles zusammen", "=SUMME(B5:B11)"),
    ("MITTELWERT", "rechnet den Durchschnitt aus", "=MITTELWERT(C5:C18)"),
    ("MAX, MIN", "größter und kleinster Wert", "=MAX(C5:C18)"),
    ("ANZAHL", "zählt nur Zahlen", "=ANZAHL(C5:C18)"),
    ("ANZAHL2", "zählt alles, was nicht leer ist", "=ANZAHL2(C5:C18)"),
    ("RUNDEN", "ab 5 auf, sonst ab. Die 1 heißt: eine Nachkommastelle", "=RUNDEN(B4;1)"),
    ("AUFRUNDEN, ABRUNDEN", "immer nach oben, immer nach unten", "=AUFRUNDEN(B4;0)"),
    ("ZÄHLENWENN", "zählt, was zur Bedingung passt", '=ZÄHLENWENN(C5:C28;"Hund")'),
    ("SUMMEWENN", "sucht in Spalte C, zählt in Spalte E zusammen", '=SUMMEWENN(C5:C28;"Hund";E5:E28)'),
    ("WENN", "entscheidet: Prüfung; Dann; Sonst", '=WENN(B6<=74;"ja";"nein")'),
    ("STUNDE, MINUTE", "macht aus 01:38 Minuten: 98", "=STUNDE(D6)*60+MINUTE(D6)"),
]
FORMATE = [
    ('0,00 "mg"', "2,5", "2,50 mg"),
    ('#.##0 "Flüge"', "10250", "10.250 Flüge"),
    ('"Beweis "000', "7", "Beweis 007"),
    ("TTT, TT.MM.", "16.07.2027", "Fr, 16.07."),
    ('hh:mm "Uhr"', "16:47", "16:47 Uhr"),
    ("0;[Rot]-0", "-4", '<span style="color:#d00">-4</span>'),
]
FEHLER = [
    ("######", "Die Spalte ist zu schmal, oder eine Uhrzeit ist kleiner als null."),
    ("#WERT!", "Du rechnest mit einem Text. Steht in der Zelle vielleicht „18 mg“?"),
    ("#NAME?", "Ein Wort ist falsch geschrieben, oder ein Text steht ohne Anführungszeichen."),
    ("#DIV/0!", "Du teilst durch 0 oder durch eine leere Zelle."),
    ("#BEZUG!", "Eine Zelle oder ein Blatt aus der Formel wurde gelöscht."),
]
TASTEN = [
    ("F4", "Adresse festkleben: $B$3"),
    ("F12", "unter neuem Namen speichern"),
    ("Strg + 1", "Zellen formatieren"),
    ("Strg + Z", "rückgängig machen"),
    ("Strg + Klick", "getrennte Bereiche markieren"),
    ("Esc", "Eingabe abbrechen"),
]


def seite_1(P):
    farben = (
        ("#a9d8f2", ".8mm", "<b>Eingabe:</b> ein Wert aus einer Zelle"),
        ("#ffc069", "50%", "<b>Rechnen:</b> Rechenzeichen oder Funktion"),
        ("#dfe5e8", "3mm", "<b>Feste Zahl</b>, die sich nie ändert"),
        ("#a8dc8c", ".8mm", "<b>Ausgabe:</b> das Ergebnis"),
    )
    legende = "".join(
        f'<span><i style="background:{f};border-radius:{r}"></i><span style="display:block">{t}</span></span>'
        for f, r, t in farben
    )
    return f"""<section>{kopf("Libbys Spickzettel", "Erst planen, dann rechnen und entscheiden", "libby")}
<div class="zwei"><div class="karte"><h2>Datenflussdiagramm</h2><div style="display:grid;grid-template-columns:1fr 1fr;gap:3mm;align-items:center">{P[0]}<div class="legende">{legende}</div></div><p style="margin-top:1.6mm">In Excel: <code>=AUFRUNDEN(B10/B6;0)</code></p></div>
<div class="karte"><h2>Struktogramm und WENN</h2>{P[1]}<p style="margin:2mm 0 1mm">In Excel: <code>=WENN(B6&lt;=74;"tragbar";"zu schwer")</code></p><ol><li><b>Prüfung:</b> eine Frage, die man mit Ja oder Nein beantwortet</li><li><b>Dann:</b> Das passiert bei Ja.</li><li><b>Sonst:</b> Das passiert bei Nein.</li></ol></div></div>
<div><h2>Die wichtigsten Funktionen</h2>{tabelle(("Funktion", "Das macht sie", "Beispiel"), [(a, b, f"<code>{c.replace('<', '&lt;')}</code>") for a, b, c in FUNKTIONEN], (38, None, 68))}</div>
<div class="zwei"><div class="karte gelb"><h3>Vergleichen</h3><p><code>=</code> gleich, <code>&lt;&gt;</code> ungleich, <code>&lt;</code> kleiner, <code>&gt;</code> größer<br><code>&lt;=</code> höchstens (gleich gehört dazu)<br><code>&gt;=</code> mindestens (gleich gehört dazu)</p></div>
<div class="karte gelb"><h3>Anführungszeichen</h3><p><b>Mit:</b> Texte <code>"ja"</code> und Kriterien beim Zählen <code>"&gt;=4"</code><br><b>Ohne:</b> Zahlen <code>74</code> und Adressen <code>G5</code><br>Nichts anzeigen: <code>""</code></p></div></div>
<div class="karte blau"><h3>Funktionen verketten</h3><p>Das Ergebnis der inneren Funktion fließt in die äußere. Lies von innen nach außen: <code>=RUNDEN(SUMME(C5:C18)/1000;1)</code> zählt zuerst zusammen, teilt dann durch 1000 und rundet am Schluss.</p></div>
<div><h2>Tasten</h2>{tasten(TASTEN)}</div>
{fuss("2.2.1")}</section>"""


def seite_2():
    return f"""<section>{kopf("Ameis Spickzettel", "Ordnen, färben, beschriften, verknüpfen", "amei", "r")}
<div class="zwei"><div class="karte"><h2>Sortieren</h2><p><b>Eine Ebene:</b> eine Zelle in der Spalte anklicken, {weg("Daten", "Von A bis Z")}</p><p style="margin-top:1mm"><b>Mehrere:</b> {weg("Daten", "Sortieren", "Ebene hinzufügen")} Die zweite Ebene zählt nur bei Gleichstand.</p><p style="margin-top:1mm"><b>Falle:</b> Nie nur eine Spalte markieren. Sonst passen die Zeilen nicht mehr zusammen!</p></div>
<div class="karte"><h2>Bedingte Formatierung</h2><p>Zellen markieren, dann {weg("Start", "Bedingte Formatierung")}</p><ol style="margin-top:1mm"><li>{weg("Regeln zum Hervorheben")} größer als, gleich, Textinhalt</li><li>{weg("Farbskalen")} große Zahlen kräftig, kleine blass</li><li>{weg("Neue Regel")} mit Formel für die ganze Zeile: <code>=$D5&lt;10</code></li></ol></div></div>
<div><h2>Zahlenformate: {taste("Strg + 1")}, dann „Benutzerdefiniert“</h2>{tabelle(("Code bei „Typ“", "In der Zelle steht", "Excel zeigt"), [(f"<code>{a}</code>", b, c) for a, b, c in FORMATE], (62, None, None))}<p style="margin-top:1.4mm"><code>0</code> ist ein Platz für eine Ziffer. Text steht in Anführungszeichen. Ein Format ändert nur, was du siehst. <b>Gerechnet wird mit dem gespeicherten Wert.</b></p></div>
<div class="karte blau"><h2>Werte aus anderen Blättern</h2><div style="display:grid;grid-template-columns:1fr 1fr;gap:5mm"><ol><li>Tippe <b>=</b> in die Zielzelle.</li><li>Klicke unten auf das andere Blatt.</li><li>Klicke auf die Zelle und drücke <b>Enter</b>.</li></ol><p><code>=Flüge!B8</code><br>Blatt, Ausrufezeichen, Zelle<br><code>='Krümel Labor'!B9</code><br>mit Hochkommas, wenn der Name ein Leerzeichen hat</p></div></div>
<div class="zwei"><div class="karte gruen"><h3>Uhrzeiten</h3><p>Ein Tag ist für Excel die Zahl <b>1</b>, Mittag ist 0,5. Deshalb kann man rechnen: <code>=C6-B6</code> ist die Dauer. Mal 24 sind es Stunden, mal 1440 sind es Minuten.</p></div><div class="karte gruen"><h3>Ehrliche Diagramme</h3><p>Säulen vergleichen, Linien zeigen einen Verlauf, Kreise zeigen Anteile. Die Achse beginnt bei 0. Der Titel sagt, was man sieht.</p></div></div>
<div><h2>Hilfe, Excel meckert!</h2>{tabelle(("Meldung", "Das ist los"), FEHLER, (26, None))}</div>
{fuss("2.2.1")}</section>"""


def main():
    drucke(
        "IT-2-2-1-spickzettel",
        "Modul 2.2.1: Spickzettel",
        lambda P: seite_1(P) + seite_2(),
        2,
        (
            '() => PLAENE.fluss("=AUFRUNDEN(B10/B6;0)", { namen: { B10: "Schinken", B6: "Last" }, aus: "Flüge" })',
            """() => PLAENE.struktogramm('=WENN(B6<=74;"tragbar";"zu schwer")', { namen: { B6: "Gewicht" }, breite: 420 })""",
        ),
    )


if __name__ == "__main__":
    main()

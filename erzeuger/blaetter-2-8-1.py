"""Spickzettel und Skizzenblatt für Modul 2.8.1 (Das ist Kuhnst!) zum Ausdrucken.

Aufruf im Ordner der Webseite: python3 erzeuger/blaetter-2-8-1.py

Ergebnis:
  arbeitsblaetter/IT-2-8-1-spickzettel.pdf    A4 hoch, am besten beidseitig
                                              Seite 1: Pixelgrafik, Auflösung, Dateigröße, Formate, Farben, Masken, Rechte
                                              Seite 2: Tasten, SVG-Code, Knoten, Verknüpfungen, Symmetrie, Motiv
  arbeitsblaetter/IT-2-8-1-skizzenblatt.pdf   A4 quer, sechs leere Felder für die Ideen in Stunde 11
Aussehen und Helfer kommen aus blaetter-2-2-1.py, die Bilder aus bilder-2-8-1.py und bilder-2-8-1-vorschau.py.
"""

import importlib.util
from pathlib import Path

from ort import SEITE

_s = importlib.util.spec_from_file_location("spickzettel221", Path(__file__).with_name("blaetter-2-2-1.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
drucke, fuss, kopf, tabelle, tasten = (getattr(_m, n) for n in ("drucke", "fuss", "kopf", "tabelle", "tasten"))

F = f"file://{SEITE}bilder/figuren/"
K = f"file://{SEITE}bilder/kuhnst/"
I = f"file://{SEITE}bilder/informatik/i281-"

PIXEL_VEKTOR = [
    ("besteht aus", "Kästchen, jedes mit einer Farbe", "Formen, beschrieben mit Zahlen"),
    ("beim Vergrößern", "wird eckig", "bleibt scharf"),
    ("gut für", "Fotos, gemalte Bilder", "Logos, Schrift, Schilder, Aufkleber"),
    ("Programm", "Pixelwerkstatt, GIMP", "Vektorwerkstatt, Inkscape"),
]
FORMATE = [
    ("gams", "JPG", "mit Verlust", "nein", "Fotos im Netz und auf dem Handy"),
    ("gans", "PNG", "verlustfrei", "ja", "Aufkleber, Bildschirmfotos, Schrift als Bild"),
    ("fink", "GIF", "verlustfrei, nur 256 Farben", "ja, aber hart", "kleine Animationen"),
    ("geier", "SVG", "Vektorgrafik", "ja", "Logos und Motive, die groß und klein gebraucht werden"),
    ("fuchs-tif", "TIF", "meist verlustfrei, riesig", "ja", "Druckerei, Archiv"),
]
TASTEN = [
    ("Strg", "Kreis, Quadrat, 15°, genau waagrecht"),
    ("Strg + D", "duplizieren"),
    ("Umschalt", "aus der Mitte, mehrere auswählen"),
    ("Strg + G", "gruppieren"),
    ("Strg + Z", "rückgängig"),
    ("H", "waagrecht spiegeln"),
    ("Strg + A", "alles auswählen"),
    ("V", "senkrecht spiegeln"),
]
WERKE = [
    ("plus", "Vereinigung", "Aus zwei Formen wird eine."),
    ("minus", "Differenz", "Das Obere wird ausgestochen."),
    ("schnitt", "Überschneidung", "Es bleibt, was beide bedecken."),
    ("teilen", "Division", "Das Obere zerschneidet das Untere."),
]


def seite_1():
    kopfbild = lambda f: f'<img src="{F}{f}.svg" alt="" style="display:block;height:7.6mm;margin:-.4mm auto">'
    misch = lambda c, t: f'<span style="display:flex;align-items:center;gap:1.2mm"><i style="width:4.4mm;height:4.4mm;border:.4mm solid #11181b;border-radius:1mm;background:{c}"></i>{t}</span>'  # fmt: skip
    return f"""<section style="gap:2.7mm">{kopf("P. Ixels Spickzettel", "Pixel, Farben, Formate", "ixel", "b")}
<div><h2>Zwei Arten von Bildern</h2>{tabelle(("", "Pixelgrafik (P. Ixel)", "Vektorgrafik (V. Ektor)"), PIXEL_VEKTOR, (30, None, None))}</div>
<div class="zwei"><div class="karte gelb"><h2>Wie viele Pixel braucht der Druck?</h2><p><b>cm : 2,54 · ppi = Pixel</b></p><p style="margin-top:1mm">In der Hand <b>300 ppi</b>, Plakat an der Wand <b>100 ppi</b>, Banner über der Straße <b>30 ppi</b>.</p><p style="margin-top:1mm">Postkarte, 15 cm: 15 : 2,54 · 300 ≈ <b>1772 Pixel</b></p></div>
<div class="karte gelb"><h2>Wie groß wird die Datei?</h2><p><b>Breite · Höhe · Farbtiefe : 8 = Byte</b></p><p style="margin-top:1mm">24 Bit sind 3 Byte für jedes Pixel: eins für Rot, eins für Grün, eins für Blau.</p><p style="margin-top:1mm">200 · 100 · 24 : 8 = 60 000 Byte = <b>60 kB</b> ohne Kompression</p></div></div>
<div><h2>Wer übernimmt den Auftrag?</h2>{tabelle(("", "Format", "speichert", "durchsichtig", "gut für"), [(kopfbild(f), f"<b>{n}</b>", *r) for f, n, *r in FORMATE], (15, 15, 46, 26, None))}<p style="margin-top:1.2mm">Auf dem Handy auch <b>HEIC</b> und <b>WebP</b>: ähnlich wie JPG, nur sparsamer.</p></div>
<div class="zwei"><div class="karte blau"><h2>RGB: Licht am Bildschirm</h2><p>Werte von 0 bis 255. Mehr Licht ist <b>heller</b> (additiv). Alles 255 ist Weiß, alles 0 ist Schwarz.</p><div style="display:flex;flex-wrap:wrap;gap:1mm 3.4mm;margin-top:1.4mm">{misch("#ff0", "Rot + Grün")}{misch("#f0f", "Rot + Blau")}{misch("#0ff", "Grün + Blau")}</div></div>
<div class="karte blau"><h2>CMYK: Farbe auf Papier</h2><p>Werte von 0 bis 100 %. Mehr Farbe ist <b>dunkler</b> (subtraktiv). Das K steht für Key, das ist Schwarz.</p><div style="display:flex;flex-wrap:wrap;gap:1mm 3.4mm;margin-top:1.4mm">{misch("#e8232a", "Magenta + Gelb")}{misch("#2b9b46", "Cyan + Gelb")}{misch("#2e3a8c", "Cyan + Magenta")}</div></div></div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:5mm"><div class="karte"><h2>Ebenen und Masken</h2><p>Was in der Liste <b>oben</b> steht, liegt vorne. Auf einer Maske gilt: <b>Weiß</b> zeigt, <b>Schwarz</b> versteckt, <b>Grau</b> ist halb durchsichtig. Gelöscht wird dabei nichts.</p></div>
<div class="karte"><h2>Ist das Foto echt?</h2><p>Passen Licht und Schatten zusammen? Gibt es helle Ränder oder Stellen, die zweimal genau gleich aussehen? Und: Was liegt <b>außerhalb</b> vom Ausschnitt?</p></div></div>
<div class="karte rot"><h2>Drei Fragen vor dem Veröffentlichen</h2><ol><li><b>Sind Menschen zu erkennen?</b> Nur, wenn sie Ja gesagt haben, unter 18 auch die Eltern.</li><li><b>Gehört das Bild mir?</b> Sonst brauche ich eine Erlaubnis oder eine passende Lizenz. Auch nachgezeichnete Figuren sind geschützt.</li><li><b>Kann es täuschen oder verletzen?</b> Montagen und KI-Bilder kennzeichnen. Niemanden bloßstellen.</li></ol></div>
{fuss("2.8.1")}</section>"""


def seite_2():
    w = "".join(
        f'<div style="text-align:center;line-height:1.25"><img src="{I}op-{k}.svg" alt="" style="display:block;height:16.5mm;margin:0 auto"><b style="display:block">{n}</b>{t}</div>'
        for k, n, t in WERKE
    )
    return f"""<section style="gap:2.7mm">{kopf("V. Ektors Spickzettel", "Formen, Knoten, Motive", "ektor")}
<div><h2>Tasten, die Zeit sparen</h2>{tasten(TASTEN)}</div>
<div style="display:grid;grid-template-columns:1fr 62mm;gap:5mm"><div class="karte gelb"><h2>So steht es in der SVG-Datei</h2><p>Nullpunkt <b>oben links</b>, x nach rechts, y nach <b>unten</b>.</p><p style="margin-top:1.2mm"><code>&lt;circle cx="60" cy="40" r="20"/&gt;</code><br>Mitte und Radius</p><p style="margin-top:1mm"><code>&lt;rect x="10" y="10" width="50" height="30"/&gt;</code><br>Ecke links oben, Breite und Höhe</p><p style="margin-top:1mm"><code>&lt;ellipse cx="60" cy="40" rx="30" ry="15"/&gt;</code><br>Mitte und zwei Radien</p></div>
<svg viewBox="-14 -12 148 104" style="width:62mm;align-self:center" font-family="Pop" font-weight="700" font-size="6"><path d="M0 0H130V86H0Z" fill="#cfe9b6" stroke="#11181b" stroke-width="1.4"/><path d="{"".join(f"M{x} 0V86" for x in range(10, 130, 10))}{"".join(f"M0 {y}H130" for y in range(10, 86, 10))}" stroke="#8fbf66" stroke-width=".5"/><circle cx="60" cy="40" r="20" fill="#ffb81c" stroke="#11181b" stroke-width="1.4"/><path d="M0 40H60V0M60 40H80" fill="none" stroke="#a5140d" stroke-width="1.2" stroke-dasharray="3 2"/><circle cx="60" cy="40" r="1.8"/><text x="83" y="42">r = 20</text><text x="60" y="-3" text-anchor="middle">cx = 60</text><text x="-3" y="42" text-anchor="end">40</text><text x="-3" y="-3" text-anchor="end">0</text><text x="127" y="-3" text-anchor="end">x</text><text x="-3" y="85" text-anchor="end">y</text></svg></div>
<div style="display:grid;grid-template-columns:63mm 1fr;gap:5mm;align-items:center"><img src="{I}knoten.svg" alt="" style="width:63mm"><div><h2>Knoten und Griffe</h2><p>Eine Kurve läuft durch <b>Knoten</b>. Die <b>Griffe</b> bestimmen, wohin sie losläuft und wie weit sie sich ausbeult. <b>Ecke:</b> Jeder Griff bewegt sich für sich. <b>Rund:</b> Beide liegen auf einer Geraden.</p><p style="margin-top:1mm">Setz so <b>wenige Knoten wie möglich</b>: jede Ecke und die Stellen, an denen die Rundung am weitesten außen ist. Ein Kreis braucht vier.</p></div></div>
<div><h2>Formen verknüpfen</h2><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4mm">{w}</div><p style="margin-top:1mm">Bei der Differenz zählt die Reihenfolge: Das <b>untere</b> Objekt bleibt übrig.</p></div>
<div class="zwei"><div class="karte blau"><h2>Nur einmal zeichnen</h2><p><b>Spiegeln:</b> Kuhkopf, Schmetterling. Halb zeichnen, duplizieren, <kbd>H</kbd>, vereinigen.</p><p style="margin-top:1mm"><b>Drehen:</b> Blüte, Zahnrad. Winkel = 360° : Anzahl, bei 8 Blättern also 45°.</p><p style="margin-top:1mm"><b>Verschieben:</b> Fliesen, Zaun. Duplizieren und gleiche Abstände.</p></div>
<div class="karte blau"><h2>Erst Skizze, dann Computer</h2><p>Skizze importieren, Ebene auf etwa 40 % Deckkraft stellen und <b>sperren</b>. Auf einer <b>neuen Ebene</b> darüber zeichnen: zuerst die größte Form, zuletzt die Einzelheiten. Am Ende die Skizze ausblenden.</p></div></div>
<div class="zwei"><div class="karte gruen"><h2>Ein gutes Motiv ist …</h2><p><b>einfach:</b> nach fünf Sekunden nachzuzeichnen<br><b>einprägsam:</b> Eine Besonderheit bleibt hängen<br><b>passend:</b> Es sagt etwas über euch<br><b>vielseitig:</b> riesig, winzig, schwarzweiß<br><b>eigenständig:</b> nicht abgezeichnet</p></div>
<div class="karte gruen"><h2>Bevor es in den Druck geht</h2><ol><li>Zwei bis vier Farben, nur eine Schrift</li><li>Text <b>in Pfad umwandeln</b> (vorher eine Kopie sichern)</li><li>Auf dunklem und hellem Stoff testen</li><li>Datei als <b>SVG</b> schicken, zum Zeigen ein <b>PNG</b></li><li>Probedruck ansehen, erst dann alle bestellen</li></ol></div></div>
{fuss("2.8.1")}</section>"""


def skizzen():
    feld = lambda n: f'<div style="display:grid;grid-template-rows:auto 1fr auto;gap:1.2mm"><div style="border-bottom:.25mm solid #7c8a91;height:5.6mm;font-size:8.6pt"><b>{n}</b> &nbsp;Idee:</div><div style="border:.6mm solid #11181b;border-radius:2mm"></div><div style="display:flex;justify-content:space-between;font-size:8pt"><span>Was sehen andere?</span><span>Punkte: ○ ○ ○ ○</span></div></div>'  # fmt: skip
    return f"""<style>@page{{size:297mm 210mm}}section{{width:297mm;height:210mm;gap:3mm}}header{{height:17mm}}header h1{{font-size:18pt}}header p{{margin:0;font-size:10pt}}header img{{height:16mm}}</style>
<section>{kopf("Sechs Ideen, zwölf Minuten", 'Name: <span style="display:inline-block;width:62mm;border-bottom:.3mm solid #fff">&nbsp;</span> &nbsp; Zwei Minuten je Skizze. Radieren ist verboten.', "genia", "b")}
<div style="flex:1;display:grid;grid-template:1fr 1fr/repeat(3,1fr);gap:4mm 8mm">{"".join(feld(n) for n in range(1, 7))}</div>{fuss("2.8.1")}</section>"""


if __name__ == "__main__":
    drucke("IT-2-8-1-spickzettel", "Modul 2.8.1: Spickzettel", lambda P: seite_1() + seite_2(), 2, [])
    drucke("IT-2-8-1-skizzenblatt", "Modul 2.8.1: Skizzenblatt", lambda P: skizzen(), 1, [])

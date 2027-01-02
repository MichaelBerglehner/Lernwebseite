"""Spickzettel und Storyboard für Modul 2.8.3 (Sei kein Frosch!) zum Ausdrucken.

Aufruf im Ordner der Webseite: python3 erzeuger/blaetter-2-8-3.py

Ergebnis:
  arbeitsblaetter/IT-2-8-3-spickzettel.pdf   A4 hoch, am besten beidseitig
                                             Seite 1: Einstellungsgrößen, Perspektiven, Bewegungen, Fachwörter, Drehtag
                                             Seite 2: Ton, Schnitt-App, Übergänge, Export, Rechte
  arbeitsblaetter/IT-2-8-3-storyboard.pdf    A4 quer, sechs leere Bilder für alle, die lieber auf Papier zeichnen
Aussehen und Helfer kommen aus blaetter-2-2-1.py, die Bilder aus bilder/paula zeichnen bilder-2-8-3.py und klipps-2-8-3.py.
Stand der Angaben zu Recht und Schnitt-Apps: Januar 2027.
"""

import importlib.util
from pathlib import Path

from ort import SEITE

_s = importlib.util.spec_from_file_location("spickzettel221", Path(__file__).with_name("blaetter-2-2-1.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
drucke, fuss, kopf, tabelle = (getattr(_m, n) for n in ("drucke", "fuss", "kopf", "tabelle"))

BILD = f"file://{SEITE}bilder/paula/"
GROESSEN = [
    ("weit", "Weit", "Landschaft, der Mensch ist ein Punkt"),
    ("totale", "Totale", "ganze Figur mit viel Umgebung"),
    ("halbtotale", "Halbtotale", "von Kopf bis Fuß"),
    ("halbnah", "Halbnah", "bis zur Hüfte"),
    ("nah", "Nah", "Kopf und Brust"),
    ("gross", "Groß", "nur das Gesicht"),
    ("detail", "Detail", "ein Auge, ein Ring, ein Knopf"),
]
BLICKE = [
    ("vogel", "Vogelperspektive", "von oben: klein, verloren"),
    ("normal", "Normalperspektive", "Augenhöhe: neutral, ehrlich"),
    ("frosch", "Froschperspektive", "von unten: groß, mächtig"),
]
WEGE = [
    ("Schwenk", "Sie steht fest und dreht sich."),
    ("Fahrt", "Sie bewegt sich durch den Raum."),
    ("Parallelfahrt", "Sie fährt neben der Figur her."),
    ("Umkreisung", "Sie fährt um die Figur herum."),
    ("Zoom", "Nur das Objektiv arbeitet."),
]
WOERTER = [
    ("Einstellung (Shot)", "alles zwischen zwei Schnitten"),
    ("Szene", "mehrere Einstellungen, selber Ort, selbe Zeit"),
    ("Sequenz", "mehrere Szenen, die zusammen etwas erzählen"),
    ("Handlungsachse", "gedachte Linie zwischen zwei Figuren. Die Kamera bleibt auf einer Seite."),
    ("Anschlussfehler", "Im nächsten Bild sieht etwas plötzlich anders aus."),
    ("Ellipse", "Langweiliges wird ausgelassen, die Zeit springt."),
    ("Rückblende", "Es geht zurück in die Vergangenheit."),
    ("Parallelmontage", "Zwei Orte im Wechsel, alles gleichzeitig."),
    ("Schuss und Gegenschuss", "Gespräch: immer das Gesicht, das gerade wichtig ist."),
]
KNOEPFE = [
    ("Klipps holen", "„Neues Projekt“, später das <b>+</b> am Ende der Zeitleiste"),
    ("Seitenverhältnis", "„Format“, dann <b>16:9</b>"),
    ("Kürzen", "Klipp antippen, am Rand ziehen"),
    ("Mitte entfernen", "davor und danach <b>teilen</b>, Mitte <b>löschen</b>"),
    ("Verschieben", "lange drücken, ziehen"),
    ("Übergang", "kleines weißes Quadrat zwischen zwei Klipps"),
    ("Titel, Abspann", "„Text“"),
    ("Musik, Kommentar", "„Audio“"),
    ("Bild über dem Bild", "„Overlay“"),
    ("Fertig", "Pfeil nach oben. Daneben: <b>1080p</b>, 30 Bilder je Sekunde"),
]
FORMATE = [
    ("MP4", "Video", "Abgabe, Beamer, Handy. Läuft fast überall."),
    ("MOV", "Video", "kommt aus dem iPhone, oft viel größer"),
    ("MP3, M4A", "Ton", "gepresst mit Verlust, klein"),
    ("WAV", "Ton", "ohne Verlust, zum Weiterarbeiten"),
]
CC = [
    ("BY", "Namen nennen"),
    ("SA", "genauso weitergeben"),
    ("NC", "kein Geld damit verdienen"),
    ("ND", "nichts verändern, auch keine Musik unter einen Film legen"),
    ("CC0", "alles erlaubt"),
]


def bilder(art, liste, spalten):
    return f'<div style="display:grid;grid-template-columns:repeat({spalten},1fr);gap:2.4mm">' + "".join(
        f'<div style="font-size:7.9pt;line-height:1.24"><img src="{BILD}{art}-{k}.jpg" alt="" style="display:block;width:100%;border:.4mm solid #11181b;border-radius:1mm"><b style="display:block;margin-top:.8mm;font-size:8.8pt">{n}</b>{t}</div>'
        for k, n, t in liste
    ) + "</div>"  # fmt: skip


def seite_1():
    li = lambda *T: '<ul style="margin:0;padding-left:4.4mm">' + "".join(f"<li>{t}</li>" for t in T) + "</ul>"
    return f"""<section style="gap:3mm">{kopf("Carmens Spickzettel", "Filmen wie im Studio", "carmen", "b")}
<div><h2>Sieben Einstellungsgrößen</h2>{bilder("groesse", GROESSEN, 7)}</div>
<div style="display:grid;grid-template-columns:92mm 1fr;gap:5mm"><div><h2>Drei Perspektiven</h2>{bilder("blick", BLICKE, 3)}</div><div><h2>Bewegung</h2>{tabelle(("Kamera", "was sie tut"), WEGE, (30, None))}</div></div>
<div><h2>Fachwörter</h2>{tabelle(("Wort", "heißt"), WOERTER, (50, None))}</div>
<div class="zwei"><div class="karte gelb"><h2>Sechs Regeln fürs Handy</h2>{li("quer halten", "Linse putzen", "abstützen: Stativ, Bücher, Wand", "hingehen statt zoomen", "Licht von vorn, kein Fenster im Rücken", "drei Sekunden vorher und nachher laufen lassen")}</div>
<div class="karte gruen"><h2>So läuft ein Take</h2><p>„Ruhe bitte, wir drehen!“ › „Ton ab!“ › „Läuft!“ › „Kamera ab!“ › „Kamera läuft!“ › „Szene 1, Bild 4, die erste!“ › <b>KLAPP</b> › „Und bitte!“ › Spiel › „Danke, aus!“</p><p style="margin-top:1.4mm">Sofort ansehen: scharf? Ton da? Dann ein zweiter Take.</p></div></div>
<div class="karte blau"><h2>Vor dem Drehtag</h2><div style="display:grid;grid-template-columns:1fr 1fr;gap:0 6mm">{li("Akku voll, Ladekabel dabei, 3 GB frei", "„Nicht stören“ einschalten", "Requisiten verteilt: Wer bringt was?")}{li("Alle Einwilligungen sind unterschrieben", "Drehort ist frei, im Hintergrund niemand zu erkennen", "Filmmappe gespeichert, alle finden sie")}</div></div>
{fuss("2.8.3")}</section>"""


def seite_2():
    cc = "".join(
        f'<div style="display:grid;grid-template-columns:9.5mm 1fr;gap:1.8mm;align-items:center;line-height:1.2"><b style="display:grid;place-items:center;height:9.5mm;border:.5mm solid #11181b;border-radius:50%;background:#fff;font-size:8.4pt">{k}</b><span>{t}</span></div>'
        for k, t in CC
    )
    return f"""<section style="gap:2.5mm">{kopf("Hartmuts Spickzettel", "Ton, Schnitt, Export, Rechte", "hartmut", "r")}
<div class="zwei"><div class="karte blau"><h2>Guter Ton</h2><p><b>Nah ran</b>, eine Handbreit. <b>Leiser Raum</b> mit Jacken oder Teppich. Im Stehen sprechen, langsam, mit Pausen.</p><p style="margin-top:1.2mm"><b>Aussteuern:</b> laute Stellen zwischen −12 und −6 dB. Bei 0 dB kratzt es, das lässt sich nicht retten.</p><p style="margin-top:1.2mm"><b>Versprochen?</b> Pause, ganzen Satz noch einmal.</p></div>
<div class="karte blau"><h2>Mischen</h2><p>Erst Stimmen angleichen, dann Atmo und Geräusche, zuletzt die Musik: <b>12 bis 25 dB leiser</b> als die Stimme. Am Ende ausblenden.</p><p style="margin-top:1.2mm"><b>Hochpass</b> nimmt Brummen weg, <b>Tiefpass</b> Pfeifen. Liegt die Störung mitten in der Stimme: neu aufnehmen.</p></div></div>
<div style="display:grid;grid-template-columns:1fr 45mm;gap:5mm;align-items:center"><div><h2>Schneiden in der App</h2>{tabelle(("Ich will", "so geht es"), KNOEPFE, (42, None))}</div><img src="{BILD}schnittapp.svg" alt="" style="width:45mm"></div>
<div class="karte gelb"><h2>Hart, weich oder schwarz?</h2><p><b>Harter Schnitt:</b> fast immer. <b>Überblendung:</b> Zeit vergeht, jemand träumt. <b>Schwarzblende:</b> Ein Kapitel ist zu Ende. Alles andere: weglassen. Schneide in der Bewegung, dann merkt es niemand.</p></div>
<div style="display:grid;grid-template-columns:1fr 62mm;gap:5mm"><div><h2>Dateien</h2>{tabelle(("Format", "", "wofür"), FORMATE, (22, 13, None))}</div><div class="karte gruen"><h2>Wie groß wird es?</h2><p>Mbit/s · Sekunden : 8 = <b>Megabyte</b></p><p style="margin-top:1mm">1080p: etwa 8 Mbit/s<br>2 Minuten: 8 · 120 : 8 = <b>120 MB</b></p><p style="margin-top:1mm">720p: etwa 2,5 Mbit/s, <b>38 MB</b></p></div></div>
<div class="karte"><h2>Was darf in den Film?</h2><p>Selbst Gemachtes, unser Drehmaterial und alles mit passender Lizenz. Ohne Hinweis ist es <b>geschützt</b>.</p><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:1.6mm 4mm;margin-top:1.8mm">{cc}<div style="line-height:1.25"><b>TULLU</b> im Abspann: Titel, Urheber, Lizenz, Link, Ursprungsort</div></div></div>
<div class="karte rot"><h2>Menschen im Bild und im Ton</h2><p>Wer zu erkennen ist, hat vorher <b>Ja</b> gesagt, unter 18 auch die Eltern. Ein Ja darf man zurücknehmen. Heimlich aufnehmen ist verboten. Umkleiden und Toiletten sind tabu. Was eine <b>KI</b> gemacht hat, steht im Abspann. Nach der Bewertung wird gelöscht.</p></div>
{fuss("2.8.3")}</section>"""


def storyboard():
    feld = '<div style="display:flex;flex-direction:column;gap:1mm"><div style="aspect-ratio:16/9;border:.6mm solid #11181b;border-radius:1.4mm"></div><div style="display:grid;grid-template-columns:13mm 1fr 19mm;gap:2mm;font-weight:700;font-size:8pt"><span>Bild</span><span>Größe:</span><span>Sekunden:</span></div><div style="border-bottom:.25mm solid #7c8a91;height:5.4mm;font-weight:700;font-size:8pt">Das passiert:</div><div style="border-bottom:.25mm solid #7c8a91;height:5.4mm"></div><div style="border-bottom:.25mm solid #7c8a91;height:5.4mm;font-weight:700;font-size:8pt">Das hört man:</div></div>'
    return f"""<style>@page{{size:297mm 210mm}}section{{width:297mm;height:210mm;gap:3.5mm}}header{{height:17mm}}header h1{{font-size:18pt}}header p{{margin:0;font-size:10pt}}header img{{height:16mm}}</style>
<section>{kopf("Storyboard", "Film: ______________________ &nbsp; Team: ______________________________ &nbsp; Blatt ____", "rike", "b")}
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4mm 8mm">{feld * 6}</div>{fuss("2.8.3")}</section>"""


if __name__ == "__main__":
    drucke("IT-2-8-3-spickzettel", "Modul 2.8.3: Spickzettel", lambda P: seite_1() + seite_2(), 2, [])
    drucke("IT-2-8-3-storyboard", "Modul 2.8.3: Storyboard", lambda P: storyboard(), 1, [])

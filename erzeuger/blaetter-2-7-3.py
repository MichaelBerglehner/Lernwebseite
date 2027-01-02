"""Spickzettel für Modul 2.7.3 (Sitz, Platz, KI!) zum Ausdrucken, A4 hoch, am besten beidseitig.

Aufruf im Ordner der Webseite: python3 erzeuger/blaetter-2-7-3.py

Ergebnis:
  arbeitsblaetter/IT-2-7-3-spickzettel.pdf   Seite 1: Was ist KI, Regeln oder Daten, drei Lernarten, Fachwörter, Entscheidungsbaum
                                             Seite 2: Güte, vier Felder, Überanpassung, Bias, Neuron, Sprachmodelle, KI-Gesetz, Jahre
Aussehen und Helfer kommen aus blaetter-2-2-1.py, die Bilder aus bilder/hunde zeichnet bilder-2-7-3.py.
Die Rechenbeispiele prüft tests/ki.js nach. Stand der Angaben zum Gesetz: Dezember 2026.
"""

import importlib.util
from pathlib import Path

from ort import SEITE

_s = importlib.util.spec_from_file_location("spickzettel221", Path(__file__).with_name("blaetter-2-2-1.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
drucke, fuss, kopf, tabelle = (getattr(_m, n) for n in ("drucke", "fuss", "kopf", "tabelle"))

bild = (
    lambda n, h: f'<img src="file://{SEITE}bilder/hunde/{n}.svg" alt="" style="height:{h}mm;display:block;margin:0 auto">'
)
punkt = (
    lambda f: f'<i style="display:inline-block;width:3.6mm;height:3.6mm;margin-right:1.6mm;border:.4mm solid #11181b;border-radius:50%;background:{f};vertical-align:-.6mm"></i>'
)

ZWEI_WEGE = [
    ("Woher kommt das Können?", "Menschen schreiben WENN-DANN-Regeln auf.", "Ein Verfahren findet Muster in Daten."),
    ("Beispiel", "Expertensystem bei Dr. Ferenz, Madame Chat", "Entscheidungsbaum, Bilderkenner, Gepetta"),
    ("Stärke", "Jeder Schluss lässt sich erklären.", "Klappt auch, wo niemand Regeln nennen kann."),
    ("Schwäche", "Bei etwas Neuem fällt ihm nichts ein.", "Ist nur so gut wie seine Daten."),
]
ARTEN = [
    (
        "überwacht",
        "Zu jedem Beispiel steht die Antwort (Label) dabei.",
        "Spam oder nicht? Dackel oder Mops?",
        "Entscheidungsbaum",
    ),
    ("unüberwacht", "Keine Antworten. Gesucht sind Gruppen.", "Kundschaft mit ähnlichem Geschmack", "k-Means"),
    ("verstärkend", "Ausprobieren, dann Lob oder Strafe.", "Bauernschach, Roboter lernt laufen", "Q-Lernen"),
]
WOERTER = [
    ("Merkmal", "Eigenschaft, die ein Modell benutzt: lange Beine, Gewicht"),
    ("Label", "das Etikett mit der richtigen Antwort"),
    ("Modell", "das, was beim Lernen herauskommt, zum Beispiel ein Baum"),
    ("Trainingsdaten", "Beispiele zum Lernen"),
    ("Testdaten", "neue Beispiele, nur zum Prüfen"),
    ("Cluster", "Gruppe ähnlicher Dinge"),
    ("Agent", "wer handelt und dafür Belohnungen bekommt"),
]
AMPEL = [
    ("#e03131", "verboten", "Menschen nach Verhalten bepunkten, Gefühle in der Schule überwachen", "Februar 2025"),
    (
        "#f08a1d",
        "hohes Risiko",
        "Bewerbungen, Kredite, Aufnahme an Schulen: strenge Regeln, ein Mensch passt auf",
        "Dezember 2027",
    ),
    ("#ffd21f", "kennzeichnen", "Chatbots, täuschend echte Bilder und Videos", "August 2026"),
    ("#2f9e44", "frei", "Spamfilter, Gegner im Computerspiel", ""),
]
JAHRE = [
    ("1950", "Turing-Test"),
    ("1956", "Das Wort „Artificial Intelligence“"),
    ("1966", "ELIZA, der erste Chatbot"),
    ("1997", "Deep Blue schlägt den Schachweltmeister"),
    ("2016", "AlphaGo schlägt einen der besten Go-Spieler"),
    ("2022", "ChatGPT erscheint"),
]


def seite_1():
    drei = "display:grid;grid-template-columns:1fr 1fr 1fr;gap:5mm"
    return f"""<section style="gap:3mm">{kopf("Kilians Spickzettel", "Was ist KI, und wie lernt sie?", "kilian")}
<div class="karte blau"><h2>Drei Merkmale</h2><div style="{drei}"><p><b>1. Wahrnehmen</b><br>Sensoren oder Dateien liefern Daten.</p><p><b>2. Entscheiden</b><br>Sie sagt etwas voraus, auch in Lagen, die niemand einzeln eingetippt hat.</p><p><b>3. Lernen</b><br>Viele, aber nicht alle KI-Systeme werden durch Daten besser.</p></div><p style="margin-top:1.4mm"><b>Schwache KI</b> kann bestimmte Aufgaben, manche besser als jeder Mensch. <b>Starke KI</b>, die alles kann, gibt es bisher nicht.</p></div>
<div><h2>Zwei Wege zur KI</h2>{tabelle(("", "wissensbasiert", "maschinelles Lernen"), ZWEI_WEGE, (44, None, None))}</div>
<div><h2>Drei Arten, aus Daten zu lernen</h2><div style="margin-bottom:2mm">{bild("lernarten", 30)}</div>{tabelle(("Art", "So geht es", "Beispiel", "Verfahren"), ARTEN, (26, None, 54, 32))}</div>
<div style="display:grid;grid-template-columns:1fr 72mm;gap:5mm"><div><h2>Fachwörter</h2>{tabelle(("Wort", "heißt"), WOERTER, (29, None))}</div>
<div class="karte gruen"><h2>So wächst ein Entscheidungsbaum</h2><ol><li>Probier bei einer Gruppe <b>jede</b> mögliche Frage aus.</li><li>In jeder Teilgruppe gewinnt die Mehrheit. Wer dort falsch steht, ist ein <b>Fehler</b>.</li><li>Nimm die Frage mit den <b>wenigsten</b> Fehlern.</li><li>Mach mit jeder Teilgruppe genauso weiter.</li><li>Hör auf, wenn alle gleich sind oder der Baum tief genug ist.</li></ol><p style="margin-top:1.2mm">Oben steht die <b>Wurzel</b>, unten stehen die <b>Blätter</b> mit der Antwort.</p></div></div>
{fuss("2.7.3")}</section>"""


def seite_2():
    z = "padding:1mm 2mm;border:.4mm solid #11181b;text-align:center;line-height:1.25"
    felder = f"""<div style="display:grid;grid-template-columns:auto 1fr 1fr;gap:1mm;align-items:center"><span></span><b style="text-align:center">meldet</b><b style="text-align:center">meldet nicht</b>
<b>ist ein Dieb</b><div style="{z};background:#d3efc6"><b>45</b><br>richtig erkannt</div><div style="{z};background:#fbdcd8"><b>5</b><br>übersehen</div>
<b>ist brav</b><div style="{z};background:#fbdcd8"><b>15</b><br>falscher Alarm</div><div style="{z};background:#d3efc6"><b>35</b><br>richtig</div></div>"""
    return f"""<section style="gap:3mm">{kopf("Tobias’ Spickzettel", "Prüfen, nachfragen, abwägen", "tobias", "b")}
<div class="karte"><h2>Wie gut ist ein Modell? Immer mit Testdaten messen!</h2><div style="display:grid;grid-template-columns:84mm 1fr;gap:6mm;align-items:center">{felder}<div><p><b>Genauigkeit:</b> alles Richtige : alle<br>(45 + 35) : 100 = 80 %</p><p style="margin-top:1.2mm"><b>Trefferquote:</b> erkannte Diebe : alle Diebe<br>45 : 50 = 90 %</p><p style="margin-top:1.2mm"><b>Präzision:</b> echte Diebe : alle Meldungen<br>45 : 60 = 75 %</p></div></div></div>
<div class="zwei"><div class="karte gelb"><h2>Überanpassung</h2><p>Training fast 100 %, Test viel schlechter: Das Modell hat <b>auswendig gelernt</b>, auch jeden Zufall. Hilft: weniger Tiefe, mehr Daten.</p></div><div class="karte gelb"><h2>Unteranpassung</h2><p>Training schlecht, Test schlecht: Das Modell ist <b>zu einfach</b>. Hilft: mehr Fragen, mehr Neuronen, mehr Merkmale.</p></div></div>
<div class="karte rot"><h2>Bias: wenn die Daten schief sind</h2><div style="display:grid;grid-template-columns:1fr 1fr;gap:1mm 6mm"><p><b>Einseitige Auswahl:</b> Alle Wölfe stehen im Schnee.</p><p><b>Alte Ungerechtigkeit:</b> Früher wurden kaum Frauen eingestellt.</p></div><p style="margin-top:1.2mm"><b>Frag immer:</b> Wer oder was fehlt in den Daten? Stimmt das Ergebnis für <b>jede</b> Gruppe? Worauf achtet das Modell?</p></div>
<div class="zwei"><div class="karte blau"><h2>Ein Neuron rechnet</h2><p>Gewichte aller Eingänge zusammenzählen, die an sind. Erreicht die Summe die <b>Schwelle</b>, feuert es.</p><p style="margin-top:1.2mm">klingelt 3, bekannt −4, Schwelle 2<br>nur klingelt: 3 ≥ 2, <b>Wuff!</b><br>klingelt und bekannt: −1, <b>still</b></p></div>
<div class="karte blau"><h2>Sprachmodelle</h2><p>Sie berechnen, welches Wortstück als Nächstes passt. <b>Ob es stimmt, prüfen sie nicht.</b> Erfundenes heißt <b>Halluzination</b>.</p><p style="margin-top:1.2mm"><b>Gute Anweisung (Prompt):</b> Aufgabe, für wen, wie lang, welche Form. <b>Nie:</b> Namen, Adressen, Fotos.</p></div></div>
<div><h2>Das KI-Gesetz der EU: je mehr Risiko, desto strenger</h2>{tabelle(("Gruppe", "Beispiele", "gilt ab"), [(punkt(f) + n, b, d) for f, n, b, d in AMPEL], (38, None, 30))}</div>
<div class="zwei"><div class="karte gruen"><h2>Chancen</h2><ul style="margin:0;padding-left:4.6mm"><li>Krebs früher entdecken</li><li>Busse ohne Personalmangel</li><li>Erklärungen, so oft du willst</li></ul></div><div class="karte gruen"><h2>Risiken</h2><ul style="margin:0;padding-left:4.6mm"><li>Fehler, die niemand mehr prüft</li><li>ungerechte oder nicht erklärbare Urteile</li><li>Filterblase, Fälschungen, fremde Werke ohne Erlaubnis</li></ul></div></div>
<div><h2>Wichtige Jahre</h2><div style="display:grid;grid-template-columns:1fr 1fr;gap:.6mm 6mm">{"".join(f"<p><b>{j}</b> &nbsp;{t}</p>" for j, t in JAHRE)}</div></div>
{fuss("2.7.3")}</section>"""


if __name__ == "__main__":
    drucke("IT-2-7-3-spickzettel", "Modul 2.7.3: Spickzettel", lambda P: seite_1() + seite_2(), 2, [])

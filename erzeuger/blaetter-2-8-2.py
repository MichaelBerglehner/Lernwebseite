"""Spickzettel für Modul 2.8.2 (Filmpalast) zum Ausdrucken, A4 hoch, am besten beidseitig.

Aufruf im Ordner der Webseite: python3 erzeuger/blaetter-2-8-2.py

Ergebnis:
  arbeitsblaetter/IT-2-8-2-spickzettel.pdf   Seite 1: Bild für Bild. Bildrate, Abstände, Fotos ausrechnen, Set, Geschichte, GIF, Ton
                                             Seite 2: Schlüsselbilder. Übergänge, Prinzipien, SVG-Code, Formate, Regeln
Aussehen und Helfer kommen aus blaetter-2-2-1.py, die Bilder aus bilder-2-8-2.js. Die Kurven der Übergänge rechnet tween.js.
"""

import importlib.util
from pathlib import Path

from ort import SEITE

_s = importlib.util.spec_from_file_location("spickzettel221", Path(__file__).with_name("blaetter-2-2-1.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
drucke, fuss, kopf, tabelle = (getattr(_m, n) for n in ("drucke", "fuss", "kopf", "tabelle"))

B = f"file://{SEITE}bilder/palast/"
RATEN = [("Daumenkino", 10), ("Stop Motion", 12), ("Kino", 24), ("Fernsehen", 25), ("Spiele", 60)]
ABSTAND = [
    ("gleich schnell", [1] * 8, "gleiche Abstände"),
    ("wird schneller", [1, 2, 3, 4, 5, 6, 7, 8], "Abstände wachsen"),
    ("wird langsamer", [8, 7, 6, 5, 4, 3, 2, 1], "Abstände schrumpfen"),
]
TECHNIK = [
    ("knete", "Knete", "verformt sich, dünne Beine brauchen Draht"),
    ("lege", "Legetrick", "flache Teile, Kamera von oben"),
    ("bau", "Bausteine", "stehen von selbst"),
    ("pixi", "Pixilation", "Menschen sind die Puppen"),
]
AKTE = ["Anfang", "Wunsch", "Problem", "Noch schlimmer", "Überraschung", "Schluss"]
WEGE = [
    ("Bilder", "alle vom Menschen gemacht", "wenige vom Menschen, Rest vom Computer"),
    ("Beispiele", "Daumenkino, Stop Motion, GIF aus Fotos", "Intro, Erklärfilm, Knopf in einer App"),
    ("Stärke", "geht mit allem, was man malen kann", "schnell geändert, immer scharf, klein"),
    ("Schwäche", "viel Arbeit, Ändern heißt neu machen", "wirkt leicht glatt und mechanisch"),
]  # fmt: skip
ZUEGE = [
    ("gleich", "gleichmäßig", "Fließband, Uhrzeiger"),
    ("los", "wird schneller", "fallen, losfahren"),
    ("stopp", "wird langsamer", "hochfliegen, ausrollen"),
    ("weich", "weich", "anfahren und anhalten"),
]
PRINZIPIEN = [
    ("Stauchen und Strecken", "unten platt, im Flug lang"),
    ("Ausholen", "erst ein Stück zurück, dann los"),
    ("Nachschwingen", "Lose Teile kommen später an."),
    ("Bögen", "Arme, Köpfe und Bälle fliegen Kurven."),
    ("Anfahren und Bremsen", "langsam, schnell, langsam"),
    ("Übertreiben", "größer, als es in echt wäre"),
]
FORMATE = [
    ("SVG", "Vektor", "nein", "winzig, immer scharf", "Webseite, App"),
    ("GIF", "Pixel", "nein", "256 Farben je Bild, läuft von selbst", "Chat, Mail"),
    ("MP4, WebM", "Pixel", "ja", "Millionen Farben, gut verdichtet", "Handy, Beamer, Abgabe"),
    ("PNG-Ordner", "Pixel", "nein", "ohne Verlust, aber groß", "weiterbearbeiten, drucken"),
    (".trick, .key", "Projekt", "teils", "alles bleibt änderbar", "Trickstudio, <b>aufheben!</b>"),
]
li = lambda *T: '<ul style="margin:0;padding-left:4.4mm">' + "".join(f'<li style="margin-bottom:.5mm">{t}</li>' for t in T) + "</ul>"  # fmt: skip


def raten():
    """Zeitstrahl: Bilder in der Sekunde. Nahe Nachbarn stehen links und rechts vom Punkt"""
    x = lambda n: 8 + n * 11.6
    lage = {10: ("end", 5, 13), 12: ("start", -5, 13), 24: ("end", 5, 13), 25: ("start", -5, 13), 60: ("middle", 0, 13)}
    teile = "".join(
        f'<g transform="translate({x(n)} 0)"><path d="M0 26V38" stroke="#11181b" stroke-width="2"/><circle cy="26" r="5" fill="#a5140d" stroke="#11181b" stroke-width="2"/><text x="{lage[n][1]}" y="{lage[n][2]}" text-anchor="{lage[n][0]}">{t} <tspan font-weight="700">{n}</tspan></text></g>'
        for t, n in RATEN
    )
    return f'<svg viewBox="0 0 766 56" font-family="Pop" font-size="12.6"><path d="M{x(0)} 32H{x(63)}" stroke="#11181b" stroke-width="3"/><path d="M{x(0)} 32H{x(10)}" stroke="#e0a100" stroke-width="7"/>{teile}<text x="{x(0)}" y="53" fill="#8a5a00" font-weight="700">Hier ruckelt es.</text><text x="{x(12)}" y="53">Ab etwa 12 sieht das Gehirn eine Bewegung. Mehr Bilder: flüssiger, aber mehr Arbeit.</text></svg>'


def abstaende():
    Z = ""
    for i, (n, g, t) in enumerate(ABSTAND):
        y, s, X = 18 + i * 34, 0, [0]
        for a in g:
            s += a
            X.append(s)
        Z += f'<text x="0" y="{y + 5}" font-weight="700">{n}</text>' + "".join(
            f'<circle cx="{150 + v / s * 410:.1f}" cy="{y}" r="11" fill="#ffc629" fill-opacity="{0.35 + 0.65 * j / 8:.2f}" stroke="#11181b" stroke-width="2.4"/>'
            for j, v in enumerate(X)
        )
        Z += f'<text x="588" y="{y + 5}">{t}</text>'
    return f'<svg viewBox="0 0 760 106" font-family="Pop" font-size="15">{Z}</svg>'


def kurve(P):
    """P: 21 Werte von 0 bis 1 aus tween.js"""
    weg = "L".join(f"{6 + i * 4.4:.1f} {70 - v * 60:.1f}" for i, v in enumerate(P))
    punkte = "".join(f'<circle cx="{6 + P[i] * 88:.1f}" cy="86" r="4" fill="#ffc629" stroke="#11181b" stroke-width="1.6"/>' for i in range(0, 21, 2))  # fmt: skip
    return f'<svg viewBox="0 0 100 92" style="width:30mm;margin:0 auto"><rect x="6" y="10" width="88" height="60" fill="#fff" stroke="#9aa7ad"/><path d="M{weg}" fill="none" stroke="#a5140d" stroke-width="4" stroke-linecap="round"/>{punkte}</svg>'


def seite_1():
    technik = "".join(
        f'<div style="line-height:1.24;font-size:8.3pt"><img src="{B}technik-{k}.svg" alt="" style="display:block;width:100%;border:.4mm solid #11181b;border-radius:1.4mm"><b style="display:block;margin-top:.8mm;font-size:9pt">{n}</b>{t}</div>'
        for k, n, t in TECHNIK
    )
    akte = "".join(
        f'<div style="text-align:center;font-weight:700;font-size:8.3pt"><img src="{B}board-{i + 1}.svg" alt="" style="display:block;width:100%;border:.4mm solid #11181b;border-radius:1mm;margin-bottom:.6mm">{i + 1} {n}</div>'
        for i, n in enumerate(AKTE)
    )
    return f"""<section style="gap:2.9mm">{kopf("Flips Spickzettel", "Bild für Bild: Daumenkino, GIF und Stop Motion", "flip", "r")}
<div><h2>Bilder in der Sekunde (fps)</h2>{raten()}</div>
<div><h2>Der Abstand macht das Tempo</h2>{abstaende()}<p style="margin-top:1mm">Zwischen zwei Bildern vergeht immer gleich viel Zeit. Eine <b>Pause</b> ist ein Bild, das lange steht.</p></div>
<div class="zwei"><div class="karte gelb"><h2>Wie viele Fotos brauchen wir?</h2><p><b>Sekunden · Bilder je Sekunde = Fotos</b><br>20 s · 8 = <b>160 Fotos</b></p><p style="margin-top:1mm"><b>Fotos : Fotos je Minute = Drehzeit</b><br>160 : 4 = <b>40 Minuten</b></p></div>
<div class="karte gelb"><h2>Vor dem ersten Foto</h2>{li("Kamera klemmt fest und ist quer", "Klebeband zeigt, wo alles steht", "Lampe an, Vorhang zu, sonst flackert es", "Hintergrund füllt das ganze Bild", "„Nicht stören“ an. Und: <b>Hände weg!</b>")}</div></div>
<div><h2>Womit drehen wir?</h2><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3.4mm">{technik}</div></div>
<div><h2>Eine Geschichte in sechs Bildern</h2><div style="display:grid;grid-template-columns:repeat(6,1fr);gap:2.4mm">{akte}</div><p style="margin-top:1.2mm"><b>Jemand</b> will etwas, und <b>etwas</b> kommt dazwischen. Ins Storyboard gehören Skizze, Handlung, Ton und Dauer.</p></div>
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4mm"><div class="karte blau"><h2>Schleife</h2><p>Das letzte Bild muss <b>zum ersten passen</b>. Trick: alle Bilder kopieren und rückwärts anhängen.</p></div>
<div class="karte blau"><h2>GIF klein machen</h2><p><b>Schmaler</b> wirkt am meisten, dann weniger <b>Bilder</b>, dann weniger <b>Farben</b>. Erlaubt sind 256.</p></div>
<div class="karte blau"><h2>Ton</h2><p>Das Geräusch sitzt genau <b>auf dem Bild</b>, auf dem es passiert. Musik zuletzt und <b>leise</b>.</p></div></div>
<div class="karte rot"><h2>Bitte beachten</h2>{li("Nichts blitzt öfter als <b>dreimal</b> in der Sekunde. Das kann bei manchen Menschen Anfälle auslösen.", "Wer zu erkennen ist, hat vorher Ja gesagt. Fremde Musik und Figuren nur mit Erlaubnis.", "Nach jeder Stunde auf <b>„Projekt sichern“</b> drücken. Der Browser vergisst.")}</div>
{fuss("2.8.2")}</section>"""


def seite_2(P):
    zuege = "".join(
        f'<div style="text-align:center;line-height:1.22;font-size:8.6pt">{kurve(k)}<b style="display:block;font-size:9.2pt">{n}</b>{t}</div>'
        for k, (_, n, t) in zip(P, ZUEGE)
    )
    return f"""<section style="gap:3mm">{kopf("Kays Spickzettel", "Schlüsselbilder: Du setzt zwei, der Computer rechnet den Rest", "kay", "b")}
<div><h2>Zwei Wege zum Trickfilm</h2>{tabelle(("", "Einzelbildanimation", "Vektoranimation"), WEGE, (20, 76, None))}</div>
<div style="display:grid;grid-template-columns:76mm 1fr;gap:5mm;align-items:center"><img src="{B}zeitleiste.svg" alt="" style="width:76mm;border:.5mm solid #11181b;border-radius:2mm"><div><p><b>1 Schlüsselbild</b> (Keyframe): Das legst du fest. In der Zeitleiste eine Raute.</p><p style="margin-top:1mm"><b>2 Zwischenbilder</b> rechnet der Computer: <b>Tweening</b>.</p><p style="margin-top:1mm"><b>3 Zeitleiste:</b> wann etwas passiert. <b>4 Ebene:</b> jedes Objekt für sich.</p><p style="margin-top:1mm">Stillstand sind zwei <b>gleiche</b> Schlüsselbilder hintereinander.</p></div></div>
<div class="zwei"><div class="karte gelb"><h2>So rechnet der Computer</h2><p>Von <b>100</b> bis <b>300</b> mit 3 Bildern dazwischen: Das sind 4 gleiche Schritte.</p><p style="margin-top:1mm">(300 − 100) : 4 = <b>50</b></p><p>100, <b>150, 200, 250</b>, 300</p></div>
<div class="karte gelb"><h2>So steht es in der SVG-Datei</h2><p><code>&lt;animate attributeName="cx"<br>&nbsp;values="100;300" dur="2s"<br>&nbsp;repeatCount="indefinite"/&gt;</code></p><p style="margin-top:1mm"><b>Was</b> ändert sich, von <b>wo nach wo</b>, wie <b>lange</b>, wie <b>oft</b>?</p></div></div>
<div><h2>Übergänge (Easing)</h2><p style="margin-bottom:1.4mm">Nach rechts geht die Zeit, nach oben der Weg. Zwischen zwei Punkten vergeht immer gleich viel Zeit.</p><div style="display:grid;grid-template-columns:repeat(4,1fr)">{zuege}</div></div>
<div><h2>Sechs Tricks der Profis</h2><div style="display:grid;grid-template-columns:1fr 1fr;gap:.9mm 6mm">{"".join(f"<p><b>{n}:</b> {t}</p>" for n, t in PRINZIPIEN)}</div></div>
<div><h2>In welche Dose kommt der Film?</h2>{tabelle(("Format", "", "Ton", "Eigenschaften", "wofür"), FORMATE, (27, 17, 12, None, 52))}<p style="margin-top:1.2mm"><b>Konvertieren</b> geht nur in eine Richtung gut: Aus Vektor wird leicht Pixel, zurück geht es nicht.</p></div>
<div class="karte gruen"><p><b>Ein gutes Intro</b> dauert 3 bis 6 Sekunden. Alles kommt nacheinander, die Schrift ist groß, der Kontrast kräftig, und die letzte Sekunde steht still.</p></div>
{fuss("2.8.2")}</section>"""


if __name__ == "__main__":
    # tween.js ist auf der Übersicht noch nicht geladen, deshalb hier von Hand holen
    HOL = "(async () => { if (typeof TWEEN == 'undefined') await TRICKSTAND.kern(); return Array.from({ length: 21 }, (_, i) => TWEEN.zug('%s', i / 20)); })()"
    drucke(
        "IT-2-8-2-spickzettel",
        "Modul 2.8.2: Spickzettel",
        lambda P: seite_1() + seite_2(P),
        2,
        [HOL % z[0] for z in ZUEGE],
    )

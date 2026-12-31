"""Arbeitsblätter für Modul 2.8.4 (Justina will zum Mond), zum Ausfüllen auf dem Tablet oder zum Ausdrucken.

Aufruf im Ordner der Webseite: python3 erzeuger/blaetter-2-8-4.py        alle
                               python3 erzeuger/blaetter-2-8-4.py 3 7    nur Kapitel 3 und 7

Ergebnis:
  arbeitsblaetter/IT-2-8-4-01.pdf … -14.pdf    ein Blatt je Kapitel, dazu der QR-Code als .svg
  bilder/informatik/i284-ab-3-1.jpg …          Vorschau einer Aufgabe, steht auf der Webseite neben dem Text

Titel, Maus und Nummer des Schritts kommen aus inhalte/informatik/modul-2-8-4.js. Dort steht bei jedem Schritt mit Arbeitsblatt
blatt: 1 oder blatt: 2. Was dazu auf dem Blatt steht, steht hier in BLATT[Kapitel]. Nach einer Änderung an den Schritten bitte neu
aufrufen, sonst stimmt „Webseite, Schritt 7“ nicht mehr. Die Angabe der Probeprüfung baut probepruefung-2-8-4.py.
"""

import html
import json
import os
import subprocess
import sys

import bauen
from ort import SEITE
from playwright.sync_api import sync_playwright

bauen.CSS += """
@font-face{font-family:MonoN;src:url(file://@@schriften/dejavu-mono-normal.woff)}
code{font:700 10.5pt Mono}pre.code{font:400 10pt/1.5 MonoN;background:#f3f5f6;border-radius:2mm;padding:2mm 3.5mm;margin:0 0 3mm;white-space:pre-wrap;break-inside:avoid}
.gross{display:block;width:100%;max-height:92mm;object-fit:contain;margin:0 0 3mm}
.t{color:#0b5c8a}.a{color:#7a1fa2}.w{color:#13702b}""".replace("@@", SEITE)
FARBEN = f'<script src="file://{SEITE}js/lernen/codefarben.js"></script>'


# ---------- Bausteine ----------
def p(text):
    return f"<p>{text}</p>"


def code(text):
    return f'<pre class="code">{html.escape(text, quote=False)}</pre>'


def linien(n):
    return '<div class="zl">' + "<i></i>" * n + "</div>"


def kasten(mm, stil=""):
    return f'<div class="kasten" style="height:{mm}mm;{stil}"></div>'


def nebeneinander(*teile, stil=""):
    """teile: (Breite, Inhalt)"""
    return (
        f'<div class="zwei" style="{stil}">' + "".join(f'<div style="flex:{b}">{i}</div>' for b, i in teile) + "</div>"
    )


def tabelle(breiten, zeilen, mm, kopf=()):
    """breiten in Prozent, mm ist die Höhe einer Zeile. Fehlende Zellen am Ende einer Zeile bleiben leer"""
    zelle = lambda t: f"<td>{t}</td>"
    return (
        "<table><colgroup>"
        + "".join(f'<col style="width:{b}%">' for b in breiten)
        + "</colgroup>"
        + ("<tr>" + "".join(f"<th>{k}</th>" for k in kopf) + "</tr>" if kopf else "")
        + "".join(
            f'<tr style="height:{mm}mm">' + "".join(map(zelle, [*z, *[""] * (len(breiten) - len(z))])) + "</tr>"
            for z in zeilen
        )
        + "</table>"
    )


def luecken(text):
    """[39] ist eine Lücke, 39 mm breit"""
    import re

    return '<p class="lt">' + re.sub(r"\[(\d+)\]", r'<u style="width:\1mm"></u>', text) + "</p>"


def bild(name, stil=""):
    return f'<img class="gross" style="{stil}" src="file://{SEITE}bilder/informatik/{name}.svg">'


def anordnung(regel):
    return nebeneinander((1.15, code(regel)), (1, kasten(36, "margin:0")), stil="margin-bottom:3mm")


# ---------- Das steht auf den Blättern: BLATT[Kapitel][0] gehört zu blatt: 1 ----------
BLATT = {
    1: [
        luecken(
            "Eine Webseite besteht aus Text. [24] beschreibt den Inhalt und den Aufbau. [24] legt das Aussehen fest, zum "
            "Beispiel Farben und Abstände. Der [32] liest den Code und zeigt die Seite an. Das [24] arbeitet an gemeinsamen "
            "Regeln, den [49]."
        ),
        p(
            "Beschrifte die Nummern. Diese Wörter helfen dir: Navigation, Bild, Titel im Tab, Adresse, Fußbereich, Link, "
            "Überschrift."
        )
        + bild("i284-teile", "max-height:72mm")
        + tabelle((6, 44, 6, 44), [("1", "", "5"), ("2", "", "6"), ("3", "", "7"), ("4",)], 9)
        + p("Welche Webseite besuchst du oft? Was steht dort im Fußbereich?")
        + linien(2),
    ],
    2: [
        p("Zeichne zu diesem Code den Baum. Jedes Element bekommt ein Kästchen, auch <code>meta</code>.")
        + code("""<html>
<head>
  <meta charset="utf-8">
  <title>Skatepark</title>
</head>
<body>
  <h1>Unser Skatepark</h1>
  <p>Offen bis 20 Uhr</p>
  <h2>Regeln</h2>
  <p>Trag immer einen Helm.</p>
  <p>Nimm Rücksicht.</p>
</body>
</html>""")
        + kasten(78),
        luecken(
            "Ein Element beginnt mit dem [39] und endet mit dem [32]. Zusatzangaben im Start-Tag heißen [39]. Im [24] stehen "
            "Angaben für den Browser, im [24] alles, was man auf der Seite sieht. Ein [39] steht nur im Code."
        ),
    ],
    3: [
        p("Schreibe neben jede Zeile, welches Element passt: h1, h2, p, ul und li, ol und li oder strong.")
        + tabelle(
            (68, 32),
            [
                ["Wandertag zur Burg"],
                ["Wir treffen uns pünktlich um 8:15 Uhr."],
                ["in dieser Zeile: 8:15 Uhr"],
                ["Das brauchst du"],
                ["Rucksack | Trinkflasche | Regenjacke"],
                ["So kommen wir hin"],
                ["S-Bahn | umsteigen | 20 Minuten Fußweg"],
                ["Bei Fragen: Sekretariat"],
            ],
            9,
            ("Text", "Element"),
        )
        + p("Warum ist die zweite Liste nummeriert und die erste nicht?")
        + linien(2)
    ],
    4: [
        tabelle(
            (34, 66),
            [
                ["Thema"],
                ["Für wen ist die Seite?"],
                ["Was sollen die Besucher danach wissen oder tun?"],
                ["Startseite: Das steht darauf"],
                ["Seite 2: Name und Inhalt"],
                ["Seite 3: Name und Inhalt"],
                ["Zwei oder drei Farben, eine Schrift"],
            ],
            15,
        ),
        p(
            "Zeichne deine Startseite nur mit Kästen und Strichen: Kopfbereich, Menü, Überschriften, Texte, Bilder, Fußbereich."
        )
        + nebeneinander(
            (3, p("Computer") + kasten(105)), (1.15, p("Handy") + kasten(105, "border-radius:6mm;border-width:1mm"))
        ),
    ],
    5: [
        p("a) Schreibe den relativen Pfad auf. Der Ordner sieht so aus:")
        + code("index.html\nbilder/     logo.png   team.jpg\nseiten/     team.html  training.html")
        + tabelle(
            (32, 34, 34),
            [
                ("seiten/team.html", "seiten/training.html"),
                ("index.html", "bilder/logo.png"),
                ("seiten/team.html", "index.html"),
                ("seiten/training.html", "bilder/team.jpg"),
            ],
            10,
            ("Du bist in", "Der Link führt zu", "Pfad"),
        )
        + p(
            "b) Zeichne deine drei Seiten als Kästchen. Schreibe die Dateinamen hinein und zeichne für jeden Link einen Pfeil."
        )
        + kasten(52)
    ],
    6: [
        p("Schreibe auf, welche Bilder du auf deiner Webseite verwendest.")
        + tabelle(
            (20, 36, 22, 22),
            [()] * 4,
            17,
            ("Dateiname", "Alternativtext", "Wer hat es gemacht?", "Lizenz oder Erlaubnis"),
        )
        + p("Eine Freundin sagt: „Im Internet ist doch alles frei.“ Was antwortest du?")
        + linien(2)
    ],
    7: [
        p("So soll die Tabelle aussehen:")
        + tabelle((50, 50), [("Dienstag", "16 Uhr"), ("Freitag", "15 Uhr")], 8, ("Tag", "Beginn"))
        + p("Schreibe den HTML-Code dazu. Rücke ein, damit man sieht, was zusammengehört.")
        + linien(16)
    ],
    8: [
        p("Dein Verein oder deine Klasse organisiert etwas. Plane das Formular für die Anmeldung.")
        + tabelle((34, 28, 38), [()] * 5, 12, ("Frage", "Art des Felds", "Wozu brauchst du das?"))
        + p("Welche Frage hast du absichtlich weggelassen?")
        + linien(2)
    ],
    9: [
        p("a) Schreibe die Regel: Alle h2 sollen grün und 28 Pixel groß sein.")
        + linien(4)
        + p("b) Welche Farbe ist das? Verbinde.")
        + tabelle(
            (25, 50, 25),
            [("#ff0000", "", "Weiß"), ("#ffffff", "", "Gelb"), ("#ffff00", "", "Schwarz"), ("#000000", "", "Rot")],
            9,
        )
        + p('c) Finde die zwei Fehler: <code data-bunt="1">p { color = red; font-size: 20px;</code>')
        + linien(2)
    ],
    10: [
        p(
            "Firmen schreiben auf, wie alles aussehen soll. Das ist ein wichtiger Teil der Corporate Identity. Lege deine Regeln "
            "fest."
        )
        + tabelle(
            (30, 34, 36),
            [
                ["Hauptfarbe"],
                ["Farbe zum Hervorheben"],
                ["Hintergrund"],
                ["Schrift für Überschriften"],
                ["Schrift für Texte"],
                ["Links"],
            ],
            13,
            ("", "Wert für CSS", "Wofür?"),
        )
        + p("So sieht mein Kasten für wichtige Hinweise aus (Skizze):")
        + kasten(30)
    ],
    11: [
        p("a) Beschrifte die vier Schichten der Box mit den CSS-Wörtern.")
        + bild("i284-box")
        + tabelle((6, 44, 6, 44), [("1", "", "3"), ("2", "", "4")], 9)
        + p(
            "b) <code>.foto { width: 300px; padding: 15px; border: 2px solid black; margin: 10px; }</code><br>Wie breit ist die "
            "Box von Rahmen zu Rahmen? Wie viel Platz braucht sie insgesamt?"
        )
        + linien(3)
        + p("c) Zwei Boxen stehen untereinander und berühren sich. Welches Attribut hilft?")
        + linien(1)
    ],
    12: [
        p("Jedes Kästchen hat vier Boxen: A, B, C und D. Zeichne ein, wie sie stehen.")
        + anordnung(".a {\n  display: flex;\n  gap: 10px;\n}")
        + anordnung(".b {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n}")
        + anordnung(".c {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n}")
        + anordnung(".d {\n  display: flex;\n  justify-content: space-between;\n}")
    ],
    13: [
        p(
            "Teste deine Webseite in der Webwerkstatt auf drei Geräten. Öffne danach deine ZIP-Datei, entpacke sie und öffne "
            "index.html in einem zweiten Browser."
        )
        + tabelle(
            (25, 28, 31, 16),
            [
                ["Handy (375 px)"],
                ["Tablet (768 px)"],
                ["Computer (1280 px)"],
                ["Browser: ____________"],
                ["Schrift stark vergrößert"],
            ],
            17,
            ("Getestet mit", "Das klappt", "Das klappt nicht", "Verbessert?"),
        )
    ],
    14: [
        p("Ich habe die Webseite von ______________ zum Thema ______________ getestet.")
        + tabelle(
            (36, 6, 6, 6, 6, 40),
            [
                ["Inhalt: Ich habe schnell verstanden, worum es geht."],
                ["Aussehen: Farben und Schrift passen zusammen."],
                ["Bedienung: Ich habe alles gefunden."],
                ["Barrierefreiheit: Alles ist gut lesbar."],
                ["Handy: Auch schmal sieht die Seite gut aus."],
            ],
            16,
            ("Kriterium", "++", "+", "o", "–", "Das ist mir aufgefallen"),
        )
        + p("Das hat mir besonders gut gefallen:")
        + linien(2)
        + p("Diesen Tipp gebe ich dir:")
        + linien(2)
    ],
}

# Titel, Maus und Schritte aus den Inhalten der Webseite
LIES = r"""
globalThis.THEMEN = { i284: {} };
(0, eval)(require("fs").readFileSync("inhalte/informatik/modul-2-8-4.js", "utf8"));
console.log(JSON.stringify(THEMEN.i284.kapitel.map(k => ({
  titel: k.titel, arbeitsblatt: k.arbeitsblatt, tier: k.figur.split("/").pop().replace(".svg", ""),
  schritte: k.schritte.map(s => ({ titel: s.titel, blatt: s.blatt, bild: s.bild })),
}))));
"""


def vorschau(g, i, s):
    """Fotografiert eine Aufgabe, wie sie auf dem Blatt steht. Von langen Aufgaben genügt der Anfang"""
    e = g.locator("section").filter(has=g.locator("h2 b", has_text=str(s["blatt"]))).first
    k = e.bounding_box()
    g.screenshot(
        path=f"{SEITE}{s['bild']}",
        type="jpeg",
        quality=80,
        full_page=True,
        clip={"x": k["x"] - 14, "y": k["y"] - 12, "width": k["width"] + 28, "height": min(k["height"], 560) + 16},
    )


def main():
    os.chdir(SEITE)
    kapitel = json.loads(subprocess.run(["node", "-e", LIES], capture_output=True, text=True, check=True).stdout)
    nur = [int(a) for a in sys.argv[1:]]
    seiten = {}
    with sync_playwright() as pw:
        b = pw.chromium.launch(args=["--allow-file-access-from-files"])
        g = b.new_page(viewport={"width": 720, "height": 1000}, device_scale_factor=1.4)
        for i, d in enumerate(kapitel, 1):
            if i not in BLATT or (nur and i not in nur):
                continue
            mit = [s for s in d["schritte"] if s.get("blatt")]
            assert [s["blatt"] for s in sorted(mit, key=lambda s: s["blatt"])] == list(range(1, len(BLATT[i]) + 1)), d
            for s in mit:
                s["ab"] = BLATT[i][s["blatt"] - 1]
            # Auf dem Blatt stehen die Aufgaben in der Reihenfolge der Schritte
            mit[-1]["ab"] += FARBEN
            bauen.qr_code(d["arbeitsblatt"])
            seiten[i] = bauen.arbeitsblatt(g, "2.8.4", "Webdesign", i, d, "figuren", "Platz für Notizen")
            for s in mit:
                if "i284-ab-" in (s.get("bild") or ""):
                    vorschau(g, i, s)
        b.close()
    print("Arbeitsblätter (Seiten, Kästchen in mm):", seiten)


if __name__ == "__main__":
    main()

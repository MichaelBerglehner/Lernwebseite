"""Mathematik, Klasse 8 II/III, „Terme und Gleichungen“: spielt alle fertigen Kacheln durch, jede Aufgabe zuerst mit einem
Fehler, dann richtig. Dazu die Übersicht mit dem Pausenhof, die Sterne und das Merken im Browser. Bei jedem Zwischenstand wird
geprüft, ob alles auf den Bildschirm passt. Die Aufgaben selbst rechnet mathe-terme.js nach.

python3 tests/mathe-8-te.py                   alles auf einem Laptop (1366x768), mehr Angaben stehen in mathe_8.py
python3 tests/mathe-8-te.py 1180x746 2 8-2    Tablet, nur diese Kacheln
"""

from mathe_8 import *


def falsch(h, text, tipp):
    """Ein falscher Term, zu dem es einen eigenen Tipp gibt"""
    h.term(text)
    h.soll(tipp in h.text(".ma-echo"), f"Tipp zu {text}: {h.text('.ma-echo')}")
    h.schau(f"{text} falsch")


def stimmt(h, text, was="stimmt"):
    """Ein Term, der stimmt, aber noch nicht fertig ist. Er zählt nicht als Fehler"""
    h.term(text)
    h.soll(was in h.text(".ma-echo") and h.g.locator(F + ".ma-hinweis.falsch").count() == 0, f"{text}: {h.text('.ma-echo')}")
    h.schau(f"{text} noch nicht fertig")


def tasten(h, T):
    """Auf die Tasten unter dem Feld tippen"""
    for z in T:
        h.klick(f".mt-tasten [data-z='{z}']")


def steine(h, s):
    h.zahl(4, 5)
    h.schau("4 und 5 falsch")
    h.zahl(4, 6)
    h.schau("4x + 6y")
    h.weiter()
    knoepfe(h)
    waehle(h, "4x + 6y und 10xy")
    h.weiter()
    falsch(h, "10x³", "verschiedene Dinge")
    falsch(h, "3x² + 4x", "nur der Wagen")
    feld = h.g.locator(F + ".mt-ein")
    feld.fill("")
    tasten(h, "5x²+7x")
    h.klick("[data-gehe='-1']")  # vor das x, dann die 7 löschen
    h.klick("[data-weg]")
    tasten(h, "5")
    h.soll(feld.input_value().replace("\u00a0", " ") == "5x² + 5x", f"Tasten schreiben {feld.input_value()}")
    h.schau("mit den Tasten")
    h.klick(".ma-ort button[type=submit]")


def legen(h, s):
    knoepfe(h)
    regler(h, 6)
    regler(h, 5, 1)
    h.schau("30 Platten")
    waehle(h, "5 · 4 = 20")
    h.weiter()
    falsch(h, "12x", "x · x")
    falsch(h, "7x²", "4 in einer Reihe")
    h.term("12x²")
    h.weiter()
    falsch(h, "6xy", "x kommt zweimal vor")
    h.term("6x²y")


def doppelt(h, s):
    h.klick(".ma-wahl button", 0)
    h.schau("vermutet")
    h.weiter()
    knoepfe(h)
    for k in (2, 3, 4):
        regler(h, k)
        h.schau(f"{k}-mal")
    waehle(h, "25x²")
    h.weiter()
    falsch(h, "6x³", "Zähle die kleinen Würfel")
    h.term("8x³")


def kasse(h, s):
    h.zahl(450)
    h.soll("mehr Geld" in h.text(".ma-echo"), "kein eigener Tipp zu 450")
    h.schau("450 falsch")
    h.zahl(550)
    h.weiter()
    knoepfe(h)
    regler(h, 250)
    regler(h, 200, 1)
    h.schau("250 € und 200 €")
    waehle(h, "Beide drehen sich um.")
    h.weiter()
    falsch(h, "5x − 5", "dreht sich um")
    stimmt(h, "9x − 4x + 5", "Die Zeile stimmt")
    h.term("5x + 5")


def beete(h, s):
    knoepfe(h)
    for i, w in enumerate((5, 6, 5)):
        regler(h, w, i)
    h.schau("größte Beete")
    waehle(h, "a · (b + c) und a · b + a · c")
    h.weiter()
    falsch(h, "2x² + 3", "Auch die 3")
    stimmt(h, "x · 2x + 6x")
    h.term("6x + 2x²")


def schieben(h, s):
    for k, text in (("2", "4,5x"), ("6x", "1,5"), ("3", "2x² und 3x breit"), ("x", "6x und 9 breit"), ("3x", "2x und 3 breit"), ("1", "6x² und 9x breit")):
        h.klick(f"[data-h='{k}']")
        h.soll(text in h.text(".mg-sagt"), f"Höhe {k}: {h.text('.mg-sagt')}")
        h.schau(f"Höhe {k}")
    h.weiter()
    waehle(h, "3x · (2x + 3)")
    h.weiter()
    stimmt(h, "5(2x² + 3x)")
    falsch(h, "5x(2x + 5)", "")
    h.term("5x(2x + 3)")


def hof(h, s):
    knoepfe(h)
    for i, (a, b) in enumerate(((1, 2), (3, 2), (5, 1))):
        regler(h, a)
        regler(h, b, 1)
        h.soll(h.g.locator(F + ".mg-auftrag .ja").count() == i + 1, f"(x + {a})(x + {b}) zählt nicht")
        h.schau(f"{a} und {b}")
    h.weiter()
    L = h.g.locator(F + ".mt-luecke")
    for W, tipp in ((("24", "10"), "4 und 6 zusammen"), (("10", "24"), "")):
        for i, w in enumerate(W):
            L.nth(i).fill(w)
        h.klick(".ma-ort button[type=submit]")
        if tipp:
            h.soll(tipp in h.text(".ma-echo"), f"Tipp: {h.text('.ma-echo')}")
        h.schau(f"{W}")
    h.weiter()
    falsch(h, "xy + 6", "Da fehlen die Streifen")
    h.term("xy + 3y + 2x + 6")


def quadrat(h, s):
    h.klick(".ma-wahl button", 0)
    h.schau("vermutet")
    h.weiter()
    for n in range(4):
        h.klick("[data-plus]")
    h.klick("[data-minus]")
    h.soll("x² + 3x + 9" in h.text(".mt-gross"), f"3 Streifen: {h.text('.mt-gross')}")
    h.schau("3 Streifen")
    for n in range(3):
        h.klick("[data-plus]")
    h.soll(h.g.locator(F + ".mp-leer").count() == 0, "Quadrat ist nicht voll")
    h.schau("6 Streifen")
    h.weiter()
    knoepfe(h)
    for b in (2, 3, 5):
        regler(h, b)
        h.schau(f"{b} m kürzer")
    waehle(h, "Die kleine Ecke")
    h.weiter()
    falsch(h, "x² − 25", "das Doppelte")
    h.term("x² − 10x + 25")


def tausch(h, s):
    h.klick(".ma-wahl button", 0)
    h.schau("vermutet")
    h.weiter()
    h.klick("[data-um]")
    h.schau("umgelegt")
    knoepfe(h)
    regler(h, 11)
    regler(h, 4, 1)
    h.soll("15 · 7 = 105" in h.text(".mt-werte"), f"11 und 4: {h.text('.mt-werte')}")
    h.schau("11 und 4")
    h.klick("[data-um]")
    h.schau("zurück")
    waehle(h, "genau b²")
    h.weiter()
    h.zahl(401)
    h.soll("steht ein Minus" in h.text(".ma-echo"), "kein eigener Tipp zu 401")
    h.schau("401 falsch")
    h.zahl(399)
    h.weiter()
    falsch(h, "3x² − 16", "Auch die 3 wird quadriert")
    h.term("9x² − 16")


def puzzle(h, s):
    for i, k in enumerate((3, 4, 3)):
        knoepfe(h)
        regler(h, 2)
        h.schau(f"Puzzle {i + 1}, 2 rechts")
        regler(h, k)
        h.soll(h.g.locator(F + ".mg-sagt.gut").count() == 1, f"Puzzle {i + 1} nicht erkannt")
        h.schau(f"Puzzle {i + 1}, {k} rechts")
        if i < 2:
            h.weiter()
    waehle(h, "Es fehlt ein Einer.")


los(
    {
        "thema": "ter8b",
        "adresse": "8-ii-ter8b",
        "ort": "mathe8te",
        "nr": 3,
        "gruppen": [6, 4, 3, 4],
        "stunden": 12,
        "erstes": "Beet mit Steinen: steht!",
        "zweites": "die Terrasse",
        "voll": "Geschafft!",
        "abschnitte": (1, 11),  # Terme, Extremwerte und Gleichungen
        "texte": 20,
        "terme": True,
    },
    {
        "t8-steine": steine,
        "t8-legen": legen,
        "t8-doppelt": doppelt,
        "t8-kasse": kasse,
        "t8-beete": beete,
        "t8-schieben": schieben,
        "t8-hof": hof,
        "t8-quadrat": quadrat,
        "t8-tausch": tausch,
        "t8-puzzle": puzzle,
    },
)

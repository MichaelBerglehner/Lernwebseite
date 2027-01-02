"""Mathematik, Klasse 5, „Natürliche Zahlen“: spielt alle fertigen Kacheln durch, jede Aufgabe zuerst mit einem Fehler, dann
richtig. Dazu die Seekarte mit Inseln und Sternen, das Merken im Browser und Kacheln, an denen noch gebaut wird.
Bei jedem Zwischenstand wird geprüft, ob alles auf den Bildschirm passt. Die Rechnungen selbst prüft mathe-uebungen.js.

python3 tests/mathe-5-nat.py                  alles
python3 tests/mathe-5-nat.py 2 6              nur diese Kacheln (Nummer aus der Adresse, 6 ist 1.6 Runden), 6-2 nur die 2. Stunde
python3 tests/mathe-5-nat.py 2 bilder         dazu Bilder von jedem Zwischenstand in /tmp/w/mathe5
python3 tests/mathe-5-nat.py 1024x690         anderer Bildschirm
python3 tests/mathe-5-nat.py texte            keine Kachel, nur die Rechnungen in den Texten und die Seekarte
python3 tests/mathe-5-nat.py 2 safari         rechnet wie ältere Safari-Versionen: Stimmt die Stelle unter dem Finger?
"""

import json
import math
import os
import re
import sys

from playwright.sync_api import sync_playwright

from mathe_hand import *
from seite import *

WAS = sys.argv[1:]
B, H = next((map(int, x.split("x")) for x in WAS if re.fullmatch(r"\d+x\d+", x)), (1366, 768))
NUR = [x for x in WAS if re.fullmatch(r"\d+(-\d+)?", x)]
BILDER = "bilder" in WAS
TEXTE = "texte" in WAS
INSELN = (1, 9, 12, 18, 27, 32, 35)  # erste Kachel jeder Insel
ORT = "/tmp/w/mathe5/"
os.makedirs(ORT, exist_ok=True)


# ---------- Werkstätten ----------
def heftbreite(h, s):
    h.klick(".ma-wahl button", 0)
    h.soll("120 m" in h.text(".ma-sprech"), "Auflösung fehlt")
    h.schau("Vermutung")
    h.weiter()
    for liste, richtig in (([1, 10, 100, 10000], 1000), ([1, 5, 100, 1000], 20)):
        for w in liste:
            h.klick(f"[data-s='{w}']")
            h.soll(h.g.locator(F + ".ma-weiter").count() == 0, f"Einteilung {w} zählt")
            h.schau(f"Einteilung {w}")
        h.klick(f"[data-s='{richtig}']")
        h.soll(h.g.locator(F + ".ma-karo .weg").count() == 0, "etwas fehlt im Heft")
        h.schau(f"Einteilung {richtig}")
        h.weiter()
    h.klick(".ma-wahl button", 1)
    h.schau("Frage falsch")
    h.klick(".ma-wahl button", 0)


def lupe(h, s):
    def tippe(anteil):
        h.g.locator(F + ".ma-lupe svg").scroll_into_view_if_needed()
        r = h.g.locator(F + ".ma-lupe svg").bounding_box()
        T = h.g.evaluate("s => [...document.querySelectorAll(s)].map(t => +t.getAttribute('x'))", F + ".ma-lupe text")
        w = h.g.evaluate("s => document.querySelector(s).viewBox.baseVal.width", F + ".ma-lupe svg")
        h.g.mouse.click(r["x"] + r["width"] * (T[0] + (T[-1] - T[0]) * anteil) / w, r["y"] + r["height"] * 0.55)

    for runde in range(3):
        ziel = re.sub(r"\D", "", h.text(".ma-ef"))
        tippe(0.95 if ziel[0] != "9" else 0.05)  # falscher Abschnitt: wird gemeldet, und es geht zurück
        h.soll("zurück" in h.text(".ma-ansage"), "falscher Abschnitt nicht gemeldet")
        h.klick("[data-z]")
        for i, c in enumerate(ziel):
            tippe((int(c) + (0 if i == len(ziel) - 1 else 0.5)) / 10)
            h.schau(f"{ziel} Ziffer {i + 1}")
        h.weiter()


def versteck(h, s):
    ansage = lambda: h.text(".ma-ansage")
    rate = lambda n: (h.g.locator(F + ".ma-ort input").fill(str(n)), h.klick(".ma-ort button[type=submit]"))
    for oben, hoechstens in ((100, 7), (1000, 10)):
        ziel = h.g.evaluate("s => document.querySelector(s).geheim", F + ".ma-ent")
        h.soll(0 < ziel < oben, f"geheime Zahl {ziel}")
        h.klick(".ma-ort button[type=submit]")
        h.soll("Schreib eine Zahl" in ansage(), "leeres Feld nicht gemeldet")
        rate(oben + 1)
        h.soll("zwischen 1 und" in ansage(), "zu große Zahl nicht gemeldet")
        a, b, n = 0, oben + 1, 0
        while True:
            m = (a + b) // 2
            rate(m)
            n += 1
            h.schau(f"bis {oben}, Versuch {n}")
            if m == ziel:
                break
            a, b = (m, b) if m < ziel else (a, m)
            h.soll(("größer als" if m < ziel else "kleiner als") in ansage(), f"{m} gegen {ziel}: {ansage()}")
            rate(m)  # dieselbe Zahl noch einmal: zählt nicht
            h.soll("kann es nicht sein" in ansage(), "unmögliche Zahl zählt")
        h.soll(n <= hoechstens, f"{n} Versuche bis {oben}")
        h.soll(f"{n} Versuch" in h.text(".ma-versuche"), "falsch gezählt")
        h.weiter()
        h.schau("Frage")
        h.klick(".ma-wahl button", 2)
        h.schau("Frage falsch")
        h.klick(".ma-wahl button", 1 if oben == 100 else 0)
        h.schau("Frage richtig")
        if oben == 100:
            h.weiter()


def packen(h, s):
    h.klick(".ma-ort button[type=submit]")
    h.soll("Vermutung" in h.text(".ma-echo"), "leeres Feld nicht gemeldet")
    h.zahl(150)
    h.weiter()
    h.schau("Haufen")
    for _ in range(2):
        h.klick("[data-p]")
    h.klick("[data-alle]")
    h.schau("Beutel")
    for _ in range(2):
        h.klick("[data-p]")
    h.soll([h.g.locator(F + x).count() for x in (".kisten img", ".beutel img", ".haufen i")] == [2, 3, 4], "falsch gepackt")
    h.schau("gepackt")
    h.weiter()
    for falsch, richtig in ((9, 234), (35, 305), (100, 1000)):
        h.zahl(falsch)
        h.soll(h.g.locator(F + ".ma-hinweis.falsch").count() == 1, f"{falsch} zählt als richtig")
        h.schau(f"{falsch} falsch")
        h.zahl(richtig)
        h.schau(f"{richtig} richtig")
        if richtig != 1000:
            h.weiter()


def karten(h, s):
    def lege(n):
        for c in str(n):
            h.g.locator(F + ".ma-karten:not(.ablage) button:not(:disabled)", has_text=c).first.click()
        h.klick(".pr")

    for falsch, richtig in (("97340", "97430"), ("03479", "30479"), ("40379", "39740")):
        lege(falsch)
        h.soll(h.g.locator(F + ".ma-hinweis.falsch").count() == 1, f"{falsch} zählt als richtig")
        h.schau(f"{falsch} falsch")
        h.klick("[data-neu]")
        lege(richtig)
        h.schau(f"{richtig} richtig")
        h.weiter()


def kipp(h, s):
    h.zahl(4600)
    h.weiter()
    h.schau("Strahl")
    for w, tafel in ((4490, "4000"), (4500, "?"), (4510, "5000")):
        h.g.evaluate("""([s, w]) => {
          const svg = document.querySelector(s), r = svg.getBoundingClientRect(), W = svg.viewBox.baseVal.width;
          const x = r.left + r.width * (34 + ((w - 4000) / 1000) * (W - 78)) / W;
          for (const t of ["pointerdown", "pointerup"]) svg.dispatchEvent(new PointerEvent(t, { clientX: x, clientY: r.top + 30, bubbles: true, pointerId: 1 }));
        }""", [F + ".zieht", w])
        h.soll(tafel in h.text(".ma-schild"), f"Tafel bei {w} falsch")
        h.schau(f"Fähnchen {w}")
    h.zahl(4501)
    h.schau("4501 falsch")
    h.zahl(4500)
    h.weiter()
    h.zahl(475, 80500)
    h.schau("80500 falsch")
    h.zahl(475, 85000)
    h.schau("85000 richtig")
    h.weiter()
    h.klick(".ma-wahl button", 1)
    h.schau("Frage falsch")
    h.klick(".ma-wahl button", 0)


def groesste(h, s):
    rate = lambda n: h.zahl(n)
    for n, text in ((900, "nicht größer"), ("zehn", "nur Ziffern"), ("9" * 13, "höchstens 12")):
        rate(n)
        h.soll(text in h.text(".ma-echo"), f"{n} wird nicht abgelehnt")
        h.schau(f"{n} abgelehnt")
    rate(5000)
    h.soll("5001" in h.text(".ma-sprech"), "Ham Ster überbietet nicht")
    h.schau("Runde 2")
    rate("999 999 999 999")  # die längste erlaubte Zahl: Auch darüber kommt Ham Ster noch
    h.soll("größte Zahl" in h.text(".ma-sprech"), "Ham Ster gibt zu früh auf")
    h.schau("Runde 3")
    rate("9 999 999 999 999")
    h.schau("überboten")
    h.weiter()
    h.klick(".ma-wahl button", 2)
    h.schau("Frage falsch")
    h.klick(".ma-wahl button", 0)
    h.weiter()
    h.zahl(0)
    h.soll(h.g.locator(F + ".ma-hinweis.falsch").count() == 1, "0 zählt als kleinste Zahl")
    h.zahl(1)
    h.weiter()
    h.klick(".ma-wahl button", 0)
    h.schau("Ende falsch")
    h.klick(".ma-wahl button", 2)


def zaehlwerk(h, s):
    steht = lambda: "".join(h.g.locator(F + ".ma-rad b").all_inner_texts())
    dreh = lambda rad, d, mal=1: [h.klick(f"[data-rad='{rad}'][data-d='{d}']") for _ in range(mal)]
    for soll, bewegt in (("0997", 1), ("0998", 1), ("0999", 1), ("1000", 4)):
        h.klick(".ma-plus")
        h.soll(steht() == soll, f"Zählwerk zeigt {steht()} statt {soll}")
        h.soll(h.g.locator(F + ".bewegt").count() == bewegt, f"bei {soll} sind falsche Räder markiert")
    h.schau("1000")
    h.zahl(3)
    h.schau("3 falsch")
    h.zahl(4)
    h.weiter()
    for start, ziel, d in (("3999", "4000", 1), ("5200", "5199", -1)):
        h.soll(steht() == start, f"Zählwerk beginnt bei {steht()}")
        h.klick(".pr")
        h.soll(h.g.locator(F + ".ma-hinweis.falsch").count() == 1, f"{start} zählt als richtig")
        dreh(3, d)
        h.klick(".pr")
        h.soll("links daneben" in h.text(".ma-echo"), "kein Tipp zum Übertrag")
        h.schau(f"{steht()} falsch")
        # Das nächste Rad mit den Pfeiltasten, das übernächste mit dem Finger
        h.g.locator(F + ".fenster").nth(2).press("ArrowUp" if d > 0 else "ArrowDown")
        r = h.g.locator(F + ".fenster").nth(1).bounding_box()
        x, y = r["x"] + r["width"] / 2, r["y"] + r["height"] / 2
        h.g.mouse.move(x, y)
        h.g.mouse.down()
        h.g.mouse.move(x, y + d * 40)
        h.g.mouse.up()
        if ziel[0] != start[0]:
            dreh(0, d)
        h.soll(steht() == ziel, f"Zählwerk zeigt {steht()} statt {ziel}")
        h.klick(".pr")
        h.schau(f"{ziel} richtig")
        h.weiter()
    h.klick(".ma-wahl button", 2)
    h.schau("Frage falsch")
    h.klick(".ma-wahl button", 1)
    h.weiter()
    h.zahl(1000)
    h.schau("1000 falsch")
    h.zahl(100)


def muster(h, s):
    tippe = lambda L: [h.klick(f"[data-i='{i}']") for i in L]
    h.klick(".pr")
    h.soll("Tippe auf die Felder" in h.text(".ma-echo"), "leerer Platz nicht gemeldet")
    tippe([0, 1, 2, 3, 5, 10, 15])  # sieben Muscheln, aber die Ecke ist oben statt unten
    h.klick(".pr")
    h.soll("Anzahl stimmt" in h.text(".ma-echo"), "falsche Form nicht gemeldet")
    h.schau("falsche Form")
    tippe([1, 2, 3])
    h.klick(".pr")
    h.soll("4 Muscheln" in h.text(".ma-echo"), "falsche Anzahl nicht gemeldet")
    tippe([16, 17, 18])
    h.klick(".pr")
    h.schau("Bild 4")
    h.weiter()
    for falsch, richtig in ((8, 9), (20, 19), (14, 15)):
        h.zahl(falsch)
        h.soll(h.g.locator(F + ".ma-hinweis.falsch").count() == 1, f"{falsch} zählt als richtig")
        h.schau(f"{falsch} falsch")
        h.zahl(richtig)
        h.schau(f"{richtig} richtig")
        if richtig != 15:
            h.weiter()


def tuersteher(h, s):
    frag = lambda n: (h.g.locator(F + ".ma-form input").first.fill(str(n)), h.klick(".ma-form button"))
    for ja, nein, falsch, richtig in (([9, 101, 13], [0, 1000, 44], 0, 1), ([5, 1000, 35], [0, 53, 7], 1, 2)):
        frag("drei")
        h.soll("nur Ziffern" in h.text(".ma-echo"), "Wort statt Zahl nicht gemeldet")
        for n in ja + nein:
            frag(n)
            h.soll(("Ja" if n in ja else "Nein") in h.text(".ma-echo"), f"{n}: {h.text('.ma-echo')}")
        h.soll(h.g.locator(F + ".an span").count() == 6 and h.g.locator(F + ".aus span").count() == 5, "Zahlen fehlen am Steg")
        h.klick(".ma-wahl button", falsch)
        h.schau("Regel falsch")
        h.klick(".ma-wahl button", richtig)
        h.schau("Regel richtig")
        h.weiter()
    h.klick(".ma-wahl button", 0)
    h.schau("Punkte falsch")
    h.klick(".ma-wahl button", 1)
    h.weiter()
    for i in (0, 1):
        h.klick("[data-i]", i)
    h.klick("button[type=submit]")
    h.soll(h.g.locator(F + ".ma-hinweis.falsch").count() == 1, "33 und 50 zählt als richtig")
    h.schau("Elemente falsch")
    for i in (1, 2, 4):
        h.klick("[data-i]", i)
    h.klick("button[type=submit]")


def schwarm(h, s):
    ent = F + ".ma-ent"
    h.g.evaluate("s => (document.querySelector(s).zeit = 400)", ent)
    F_ = h.g.evaluate("s => document.querySelector(s).schwarm.F", ent)
    n = sum(F_)
    h.klick(".ma-los")
    h.soll(h.g.locator(F + ".vogel").count() == n, "Vögel fehlen")
    h.schau("Schwarm")
    h.g.wait_for_timeout(600)
    h.soll(h.g.locator(F + ".vogel").count() == 0, "Schwarm ist noch da")
    h.zahl(60)
    h.schau("Vermutung")
    h.weiter()
    for i in (0, 2):
        h.klick("[data-g]", i)
        h.soll(h.g.locator(F + ".ma-weiter").count() == 0, "schlechtes Gitter zählt")
        h.schau(f"Gitter {i + 1}")
    h.klick("[data-g]", 1)
    h.schau("Gitter 2")
    h.weiter()
    mittel = n / 12
    for i in (F_.index(min(F_)), F_.index(max(F_))):
        h.klick(f"[data-f='{i}']")
        h.soll(h.g.locator(F + ".ma-hinweis.falsch").count() == 1, f"Feld mit {F_[i]} Vögeln bei {mittel:.0f} im Mittel zählt")
        h.schau(f"Feld {i + 1}")
    i = min(range(12), key=lambda i: abs(F_[i] - mittel))
    h.g.locator(F + f"[data-f='{i}']").focus()
    h.g.keyboard.press("Enter")
    h.zahl(F_[i] + 4)
    h.schau("verzählt")
    h.zahl(F_[i] + 1)  # eins daneben ist in Ordnung
    h.schau("gezählt")
    h.weiter()
    h.zahl(F_[i] + 12)
    h.schau("dazugezählt")
    h.zahl(F_[i] * 12)
    h.soll(str(n) in h.text(".ma-sprech"), "genaue Zahl fehlt")


# ---------- Röm ----------
def lampen(h, s):
    an = lambda *L: [h.klick(".ma-lampe", i) for i in L]
    tafel = lambda: h.text(".ma-schild b")
    an(0, 1)
    h.soll(tafel() == "24" and "Mehrere Lampen" in h.text(".ma-echo"), "zwei Lampen: falsche Anzeige")
    h.schau("zwei Lampen")
    an(0)
    for i, w in ((1, 8), (0, 16), (2, 4), (3, 2), (4, 1)):
        h.soll(h.g.locator(F + ".ma-weiter").count() == 0, "zu früh fertig")
        if i != 1:
            an(i)
        h.soll(tafel() == str(w) and h.g.locator(F + ".ma-turm b").nth(i).inner_text() == str(w), f"Lampe {w} nicht gefunden")
        an(i)
    h.schau("alle gefunden")
    h.weiter()
    h.zahl(24)
    h.schau("sechste Lampe falsch")
    h.zahl(32)
    h.weiter()
    for ziel, falsch, mehr in ((13, (1, 2), (4,)), (26, (0, 2), (2, 1, 3))):
        h.klick(".pr")
        h.soll("noch keine Lampe" in h.text(".ma-echo"), "dunkler Turm nicht gemeldet")
        an(*falsch)
        h.klick(".pr")
        h.soll(re.search("fehlen noch|zu viel", h.text(".ma-echo")), "falsche Zahl nicht gemeldet")
        h.schau(f"{ziel} falsch")
        an(*mehr)
        h.klick(".pr")
        h.soll(h.g.locator(F + ".ma-weiter").count() == 1, f"{ziel} nicht erkannt")
        h.schau(f"{ziel} richtig")
        h.weiter()
    h.zahl(16)
    h.schau("16 falsch")
    h.zahl(31)
    h.schau("31 richtig")
    h.weiter()
    h.klick(".ma-wahl button", 1)
    h.schau("Arten falsch")
    h.klick(".ma-wahl button", 0)
    h.weiter()
    h.zahl(3)
    h.schau("Zettel falsch")
    h.zahl(22)


def dosen(h, s):
    dose = lambda *L: [h.klick(f"[data-d='{d}']") for d in L]
    dose(1, 2, 4, 8, 16)
    h.soll("14 Kekse bleiben" in h.text(".ma-echo"), "Sackgasse nicht gemeldet")
    h.schau("Sackgasse")
    dose(32)
    h.soll("sie würde nicht voll" in h.text(".ma-echo"), "zu große Dose geht auf")
    h.schau("zu groß")
    dose(16, 2, 32)
    h.soll(h.text(".ma-schild b") == "0", "45 geht nicht auf")
    h.schau("45 verpackt")
    h.weiter()
    h.klick(".ma-wahl button", 1)
    h.schau("Frage falsch")
    h.klick(".ma-wahl button", 0)
    h.schau("Frage richtig")
    h.weiter()
    dose(16, 4, 2)
    h.schau("22 verpackt")
    h.weiter()
    h.zahl("111")
    h.soll("leeren Dosen" in h.text(".ma-echo"), "vergessene Nullen nicht gemeldet")
    h.schau("50 falsch")
    h.zahl("110012")
    h.soll("nur die Zeichen" in h.text(".ma-echo"), "Ziffer 2 nicht gemeldet")
    h.g.locator(F + ".ma-tastform input").fill("")
    for c in "110011":
        h.klick(f".ma-tasten [data-z='{c}']")
    h.klick("[data-weg]")
    h.klick(".ma-tasten [data-z='0']")
    h.klick(".ma-ort button[type=submit]")


def hafentor(h, s):
    for i in range(2):
        h.klick(".ma-wahl button", 1)
        h.schau(f"Uhr {i + 1} falsch")
        h.klick(".ma-wahl button", 0)
        h.schau(f"Uhr {i + 1} richtig")
        h.weiter()
    h.zahl("xiiii")  # kleine Buchstaben gelten auch
    h.soll("heißt auf der Uhr nicht" in h.text(".ma-echo"), "XIIII nicht gemeldet")
    h.schau("14 falsch")
    h.zahl("XIV")
    h.weiter()
    h.zahl(60, 60, 110)
    h.schau("Schilder falsch")
    h.zahl(60, 40, 110)
    h.weiter()
    h.schau("Tor")
    h.zahl(1000, 600, 60, 4)
    h.schau("Stücke falsch")
    h.zahl(1000, 700, 60, 4)
    h.schau("Jahr")
    h.zahl(1746)
    h.zahl(1764)


def haendler(h, s):
    h.zahl(32)
    h.schau("27 + 15 falsch")
    h.zahl(42)
    h.weiter()
    h.zahl("XXXXII")
    h.schau("römisch falsch")
    h.zahl("XLII")
    h.schau("römisch richtig")
    h.weiter()
    h.zahl("11")
    h.schau("1 + 1 falsch")
    h.zahl("10")
    h.schau("Rechnung")
    h.zahl(21)
    h.zahl(42)
    h.schau("42 richtig")
    h.weiter()
    h.klick(".ma-wahl button", 1)
    h.schau("Problem falsch")
    h.klick(".ma-wahl button", 0)
    h.schau("Problem richtig")
    h.weiter()


# ---------- Summatra ----------
def wahl(h, was, falsch, richtig=0):
    """Auswahlfrage: erst daneben, dann richtig"""
    h.klick(".ma-wahl button", falsch)
    h.soll(h.g.locator(F + ".ma-hinweis.falsch").count() == 1, f"{was}: Fehler nicht gemeldet")
    h.schau(f"{was} falsch")
    h.klick(".ma-wahl button", richtig)
    h.schau(f"{was} richtig")


def mauer(h, s):
    wahl(h, "Regel", 1)
    h.weiter()
    h.schau("Sturm")
    h.zahl(89, 48, 59)
    h.soll("kleinere Zahl" in h.text(".ma-echo"), "zu großer Stein nicht gemeldet")
    h.schau("Sturm falsch")
    h.zahl(89, 48, 23)
    h.weiter()
    wahl(h, "Minus", 1)
    h.weiter()
    tausche = lambda a, b: (h.klick(f"[data-c='{a}']"), h.klick(f"[data-c='{b}']"))
    h.klick("[data-c='0']")
    h.klick("[data-c='0']")  # zweimal derselbe Stein: nichts passiert
    tausche(1, 2)
    h.soll("35, 38 …" in h.text(".ma-echo") and h.g.locator(F + ".ma-weiter").count() == 0, f"falscher Deckstein: {h.text('.ma-echo')}")
    h.schau("38")
    tausche(0, 1)
    h.soll("43" in h.text(".ma-mauer"), "43 nicht erreicht")
    h.schau("43")
    h.weiter()
    wahl(h, "Mitte", 1)


def entbuendeln(h, s):
    wahl(h, "Fehler", 1)
    h.weiter()
    h.zahl(62)
    h.soll("recht hätte" in h.text(".ma-echo"), "62 nicht gemeldet")
    h.schau("Probe falsch")
    h.zahl(74)
    h.weiter()
    h.schau("Lager")
    h.klick("[data-w=m]")
    h.soll("nur 2 einzelne" in h.text(".ma-echo"), "zu wenige Muscheln nicht gemeldet")
    h.klick("[data-w=auf]")
    h.soll("12 einzelne" in h.text(".ma-lager"), "Beutel nicht aufgemacht")
    h.schau("Beutel offen")
    h.klick("[data-w=auf]")
    h.soll("Einer reicht" in h.text(".ma-echo"), "zweiter Beutel geht auf")
    h.klick("[data-w=m]")
    h.klick("[data-w=b]")
    h.soll("1 Beutel" in h.text(".ma-lager") and "4 einzelne" in h.text(".ma-lager"), "es bleiben nicht 14")
    h.schau("14 übrig")
    h.weiter()
    klein = lambda: h.g.evaluate("s => [...document.querySelectorAll(s)].map(k => k.textContent).join('|')", F + ".ma-schrift > .klein")
    h.ziffern(26)
    h.soll("8 − 2 gerechnet" in h.text(".ma-echo"), f"Ham Sters Fehler nicht erkannt: {h.text('.ma-echo')}")
    h.schau("62 − 48 falsch")
    h.klick("[data-h='0']")
    h.soll("von der du holst" in h.text(".ma-echo"), "Einer angetippt: kein Hinweis")
    h.klick("[data-h='1']")
    h.soll(klein() == "|5|12", f"Entbündeln zeigt {klein()}")
    h.ziffern(14)
    h.schau("62 − 48 richtig")
    h.weiter()
    h.klick("[data-h='1']")
    h.soll("nichts zu holen" in h.text(".ma-echo"), "leere Stelle nicht gemeldet")
    h.klick("[data-h='2']")
    h.klick("[data-h='1']")
    h.soll(klein() == "|7|9|15", f"Entbündeln zeigt {klein()}")
    h.klick("[data-h='2']")
    h.soll("Gib zuerst zurück" in h.text(".ma-echo"), "verschobener Hunderter kommt einfach zurück")
    h.schau("805 entbündelt")
    h.ziffern(553)
    h.schau("805 falsch")
    h.ziffern(447)


def streifen(h, s):
    paar = lambda a, b: (h.klick(f"[data-s='{a}'][data-r='0']"), h.klick(f"[data-s='{b}'][data-r='1']"))
    paar(3, 3)
    h.soll("womit fängst du" in h.text(".ma-echo"), "von links angefangen: kein Hinweis")
    paar(0, 1)
    h.soll("verschiedenen Stellen" in h.text(".ma-echo"), "falsches Paar nicht gemeldet")
    h.schau("falsches Paar")
    paar(0, 0)
    h.schau("Einer")
    paar(2, 2)
    h.soll("nur eine Stelle weiter" in h.text(".ma-echo"), "Zehner übersprungen: kein Hinweis")
    paar(1, 1)
    h.schau("Zehner")
    h.weiter()
    wahl(h, "von links", 1)
    h.weiter()
    h.ziffern(13348)
    h.soll("Übertrag" in h.text(".ma-echo"), "vergessener Übertrag nicht erkannt")
    h.klick("[data-s='2'][data-r='1']")
    h.soll(h.g.locator(F + "[data-s='2'][data-r='1'] small").inner_text() == "1", "Übertrag nicht gemerkt")
    h.schau("plus falsch")
    h.ziffern(13448)
    h.schau("plus richtig")
    h.weiter()
    h.ziffern(5633)
    h.soll("6 − 3 gerechnet" in h.text(".ma-echo"), "vertauschte Ziffern nicht erkannt")
    h.schau("minus falsch")
    h.ziffern(4427)


def klammern(h, s):
    setze = lambda a, b: (h.klick(f"[data-k='{a}']"), h.klick(f"[data-k='{b}']"))
    h.zahl(22)
    h.schau("Kasse falsch")
    h.zahl(38)
    h.weiter()
    h.klick(".ma-ort button[type=submit]")
    h.soll("erste und die letzte" in h.text(".ma-echo"), "fehlende Klammer nicht gemeldet")
    setze(0, 1)
    h.klick(".ma-ort button[type=submit]")
    h.soll("kommt 22 heraus" in h.text(".ma-echo"), "falsche Klammer nicht erklärt")
    h.schau("Klammer falsch")
    setze(2, 1)  # auch von rechts nach links
    h.klick(".ma-ort button[type=submit]")
    h.schau("Klammer richtig")
    h.weiter()
    for (a, b), n in (((0, 1), 27), ((1, 2), 43), ((1, 2), 43), ((2, 3), 17), ((1, 3), 33)):
        h.soll(h.g.locator(F + ".ma-weiter").count() == 0, "zu früh fertig")
        setze(a, b)
        h.soll(f"= {n}" in h.text(".ma-echo"), f"Klammer {a} bis {b}: {h.text('.ma-echo')}")
        h.schau(f"Ergebnis {n}")
    h.weiter()
    wahl(h, "Wann", 1)


def blitz(h, s):
    h.klick(".ma-uhrlos")
    h.zahl(190)
    h.schau("Uhr läuft")
    h.zahl(200)
    h.soll("Sekunden" in h.text(".ma-sprech"), "keine Zeit genannt")
    h.schau("geschafft")
    h.weiter()
    paar = lambda a, b: (h.klick(".ma-paare button", a), h.klick(".ma-paare button", b))
    paar(0, 1)
    h.soll("= 133" in h.text(".ma-echo"), "unpassendes Paar nicht gemeldet")
    h.schau("unpassend")
    paar(2, 0)
    paar(1, 3)
    h.schau("zwei Paare")
    h.weiter()
    wahl(h, "Bänder", 1)
    h.weiter()
    h.zahl(70)
    h.schau("Minus falsch")
    h.zahl(30)


def bordkasse(h, s):
    wahl(h, "400 €", 2, 0)
    h.weiter()
    wahl(h, "300 €", 0, 2)
    h.zahl(286)
    h.soll("gemerkt" in h.text(".ma-echo"), "Übertrag 2 nicht erklärt")
    h.schau("genau falsch")
    h.zahl(296)
    h.schau("genau richtig")
    h.weiter()
    wahl(h, "drei Sachen", 0, 1)
    h.weiter()
    wahl(h, "aufrunden", 1)


def textknacker(h, s):
    wort = lambda w: h.g.locator(F + ".ma-satz button", has_text=re.compile(f"^{w}$")).first.click()
    wort("145")
    h.soll("Zahlen kommen später" in h.text(".ma-echo"), "Zahl angetippt: kein Hinweis")
    wort("von")
    h.schau("kein Fachwort")
    for w in ("Summe", "Differenz", "Subtrahiere"):
        h.soll(h.g.locator(F + ".ma-weiter").count() == 0, "zu früh fertig")
        wort(w)
    h.schau("Fachwörter")
    h.weiter()
    wahl(h, "Kernsatz", 1)
    h.weiter()
    wahl(h, "Ausdruck", 1)
    h.weiter()
    h.zahl(70)
    h.schau("Rechnung falsch")
    h.zahl(150)
    h.weiter()
    wahl(h, "andersherum", 1)


# ---------- Malediven ----------
def reihen(h, s):
    h.soll("4 bleiben übrig" in h.text(".ma-echo"), "Rest nicht gemeldet")
    for n in (4, 3, 2, 1):
        h.klick("[data-d='-1']")
        h.soll(f"{n} · {24 // n} = 24" in h.text(".ma-echo"), f"{n} Reihen: {h.text('.ma-echo')}")
    h.soll(h.g.locator(F + "[data-d='-1']").is_disabled(), "weniger als eine Reihe")
    h.schau("eine Reihe")
    for _ in range(4):
        h.klick("[data-d='1']")
    h.klick("[data-d='1']")
    h.soll("nur gedreht" in h.text(".ma-echo"), "6 Reihen: gedrehtes Rechteck nicht erkannt")
    h.schau("sechs Reihen")
    h.klick("[data-d='1']")
    h.soll(h.g.locator(F + ".ma-weiter").count() == 0, "zu früh fertig")
    h.klick("[data-d='1']")
    h.schau("alle gefunden")
    h.weiter()
    h.klick(".ma-wahl button", 1)
    h.klick(".ma-ort button[type=submit]")
    h.schau("Bild falsch")
    h.klick(".ma-wahl button", 1)
    for i in (0, 2, 3, 5):
        h.klick(".ma-wahl button", i)
    h.klick(".ma-ort button[type=submit]")
    h.schau("Bild richtig")
    h.weiter()
    h.zahl(8)
    h.schau("Umkehrung falsch")
    h.zahl(17)


def nichts(h, s):
    h.zahl(3)
    h.soll("Ham Ster" in h.text(".ma-echo"), "3 · 0 = 3 nicht erklärt")
    h.schau("mal 0 falsch")
    h.zahl(0)
    h.schau("mal 0 richtig")
    h.weiter()
    nimm = lambda: h.klick(".ma-korb:last-child button")
    nimm()
    h.schau("Korb")
    for _ in range(3):
        nimm()
    h.soll(h.g.locator(F + ".ma-korb").count() == 2, "zweiter Korb fehlt")
    h.schau("zweiter Korb")
    for _ in range(5):
        h.soll(h.g.locator(F + ".ma-weiter").count() == 0, "zu früh fertig")
        nimm()
    h.soll("nie fertig" in h.text(".ma-sprech"), "es hört nicht auf")
    h.schau("nie fertig")
    h.weiter()
    wahl(h, "Probe", 1)


def schieben(h, s):
    mal = lambda: h.klick("[data-d=mal]")
    mal()
    h.schau("470")
    h.klick("[data-d=teil]")
    h.soll(h.text(".ma-echo") == "" and h.g.locator(F + "[data-d=teil]").is_disabled(), "zurück auf 47 geht nicht")
    for _ in range(3):
        h.soll(h.g.locator(F + ".ma-weiter").count() == 0, "zu früh fertig")
        mal()
    h.soll("3-mal" in h.text(".ma-echo"), f"falsch gezählt: {h.text('.ma-echo')}")
    h.schau("47 000")
    h.weiter()
    for falsch, richtig in ((30, 1000), (2000, 20000), (30, 3)):
        h.zahl(falsch)
        h.soll(h.g.locator(F + ".ma-hinweis.falsch").count() == 1, f"{falsch} zählt als richtig")
        h.schau(f"{richtig} falsch")
        h.zahl(richtig)
        h.schau(f"{richtig} richtig")
        if richtig != 3:
            h.weiter()


def vierfelder(h, s):
    stelle = lambda s, n: h.g.evaluate("([s, n]) => { const r = document.querySelector(s); r.value = n; r.dispatchEvent(new Event('input')); }", [f"{F}[data-s={s}]", n])
    leicht = lambda: h.g.locator(F + ".ma-funde .da").count()
    h.soll(leicht() == 0, "12 · 6 soll nicht leicht sein")
    stelle("x", 1)
    stelle("y", 12)
    h.schau("Schnitt am Rand")
    stelle("x", 10)
    stelle("y", 10)
    h.soll(leicht() == 3 and h.g.locator(F + ".ma-weiter").count() == 0, f"{leicht()} leichte Felder bei 10 und 10")
    h.schau("drei leichte Felder")
    h.g.locator(F + ".ma-palmenfeld").scroll_into_view_if_needed()
    r = h.g.locator(F + ".ma-palmenfeld").bounding_box()
    h.g.mouse.click(r["x"] + r["width"] * 20.2 / 24, r["y"] + r["height"] * 9.9 / 13)
    h.soll(leicht() == 4, "Schnitt bei 20 und 10 geht nicht")
    h.schau("vier leichte Felder")
    h.weiter()
    h.zahl(200, 40, 60, 7, 307)
    h.schau("Malkreuz falsch")
    h.zahl(200, 40, 60, 12, 312)
    h.schau("Malkreuz richtig")
    h.weiter()
    wahl(h, "Zeile", 1)


def pakete(h, s):
    h.klick(".ma-ort button[type=submit]")
    h.soll("Schreib eine Zahl" in h.text(".ma-echo"), "leeres Feld nicht gemeldet")
    h.zahl(400)
    h.soll("4800" in h.text(".ma-echo"), "zu viele Nüsse nicht gemeldet")
    h.schau("zu viele")
    for n, rest in ((100, "2520"), (100, "1320"), (50, "720"), (50, "120")):
        h.zahl(n)
        h.soll(h.text(".ma-schild b") == rest, f"nach {n}: {h.text('.ma-schild b')} übrig")
    h.schau("fast leer")
    h.soll(h.g.locator(F + ".ma-weiter").count() == 0, "zu früh fertig")
    h.zahl(10)
    h.soll("in 5 Schritten" in h.text(".ma-echo"), "Schritte falsch gezählt")
    h.schau("alles verteilt")
    h.weiter()
    wahl(h, "die 3", 1)
    h.weiter()
    wahl(h, "ein Hunderter", 1)


def schein(h, s):
    h.zahl(16)
    h.schau("Geld falsch")
    h.zahl(11)
    h.schau("Geld richtig")
    h.weiter()
    wahl(h, "Fehler", 1)
    h.weiter()
    wahl(h, "jedes Kind", 0, 1)
    h.weiter()
    wahl(h, "eine Flasche", 1, 0)


def vierer(h, s):
    ops = lambda: h.g.locator(F + "[data-o]").all_inner_texts()

    def setze(soll, klammer=None):
        for i, c in enumerate(soll):
            while ops()[i] != c:
                h.klick(f"[data-o='{i}']")
        for k in klammer or ():
            h.klick(f"[data-k='{k}']")
        n = h.text(".ma-vierer > b:last-child")
        # Auch unterwegs wird mitgezählt. Ab fünf Zahlen darf man aufhören
        da = h.g.locator(F + ".ma-funde .da").count()
        h.soll((h.g.locator(F + ".ma-weiter").count() == 1) == (da >= 5), f"{da} Zahlen gefunden: falscher Knopf")
        if klammer:
            h.klick("[data-k='0']")  # Klammer wieder weg
        return n

    h.soll(setze("+++") == "16", "4 + 4 + 4 + 4")
    h.soll(setze("::+") == "…", "4 : 4 : 4 + 4 geht nicht auf")
    h.schau("geht nicht auf")
    for o, k, n in (("−+−", None, "0"), (":·:", None, "1"), (":+:", None, "2"), ("++:", (0, 2), "3")):
        h.soll(setze(o, k) == n, f"{o} {k}: nicht {n}")
    h.schau("vier Zahlen")
    h.klick("[data-k='3']")
    h.soll("zweite Vier" in h.text(".ma-echo"), "halbe Klammer: kein Hinweis")
    h.klick("[data-k='3']")
    h.soll(setze("·+:", (0, 2)) == "5", "(4 · 4 + 4) : 4")
    h.schau("fünf Zahlen")
    for o, k, n in (("−·+", (0, 1), "4"), ("+:+", (0, 1), "6"), ("+−:", None, "7"), ("·:+", None, "8"), (":++", None, "9")):
        h.soll(setze(o, k) == n, f"{o} {k}: nicht {n}")
    h.soll("Alle zehn" in h.text(".ma-sprech"), "zehn Zahlen nicht gefeiert")
    h.schau("zehn Zahlen")
    h.weiter()


def wege(h, s):
    paar = lambda a, b: (h.klick(".ma-paare button", a), h.klick(".ma-paare button", b))
    paar(0, 1)
    h.schau("erster Weg")
    paar(1, 0)
    h.soll("schon" in h.text(".ma-echo"), "doppelter Weg zählt")
    paar(2, 1)
    h.soll(h.g.locator(F + ".ma-weiter").count() == 0, "zu früh fertig")
    paar(0, 2)
    h.soll(h.text(".ma-wegliste").count("1700") == 3, "nicht dreimal 1700")
    h.schau("drei Wege")
    h.weiter()
    wahl(h, "bequem", 0, 2)
    h.weiter()
    h.zahl(8)
    h.schau("geteilt falsch")
    h.zahl(2)
    h.schau("geteilt richtig")
    h.weiter()
    wahl(h, "versteckte 4", 0, 1)


def kacheln(h, s):
    for i in range(3):
        h.soll(h.g.locator(F + ".ma-weiter").count() == 0, "zu früh fertig")
        h.klick("[data-d='-1']")
    h.soll("6 · 4 + 6 · 6" in h.text(".ma-kachelrechnung"), "Rechnung passt nicht zur Grenze")
    h.schau("verschoben")
    h.weiter()
    wahl(h, "warum 60", 1)
    h.weiter()
    for falsch, richtig in ((2, 12), (130, 10)):
        h.zahl(falsch)
        h.schau(f"{richtig} falsch")
        h.zahl(richtig)
        h.schau(f"{richtig} richtig")
        if richtig == 12:
            h.weiter()


def geschichte(h, s):
    streifen_ = lambda i: h.klick(".ma-geschichte button", i)
    for i in (2, 0, 3):
        streifen_(i)
        h.soll(h.g.locator(F + ".ma-hinweis.falsch").count() == 1, f"Streifen {i + 1} zählt als erster")
    h.schau("falscher Anfang")
    for i in (1, 3, 0):
        streifen_(i)
    h.soll(h.g.locator(F + ".ma-weiter").count() == 0, "zu früh fertig")
    streifen_(2)
    h.schau("geordnet")
    h.weiter()
    h.zahl(96)
    h.schau("heile Flaschen falsch")
    h.zahl(90)
    h.weiter()
    wahl(h, "Ausdruck", 0, 2)


# ---------- Kap Hoch ----------
def falten(h, s):
    mal_ = lambda d: h.klick(f"[data-d='{d}']")
    h.soll(h.g.locator(F + "[data-d='-1']").is_disabled(), "weiter als ganz aufgeklappt")
    for n in range(1, 6):
        mal_(1)
        h.soll(h.g.locator(F + ".ma-papier .lagen path").count() == 2**n, f"{n}-mal gefaltet: falsche Zahl der Lagen")
        h.soll(f"{2**n} Lagen" in h.text(".ma-echo"), f"{n}-mal gefaltet: {h.text('.ma-echo')}")
        if n == 3:
            h.schau("dreimal")
            mal_(-1)
            h.soll("4 Lagen" in h.text(".ma-echo"), "aufklappen geht nicht")
            mal_(1)
        h.soll(h.g.locator(F + ".ma-weiter").count() == (n == 5), "zu früh fertig")
    h.soll(h.g.locator(F + "[data-d='1']").is_disabled(), "mehr als fünfmal gefaltet")
    h.soll(h.g.locator(F + ".ma-funde span").all_inner_texts() == ["1", "2", "4", "8", "16", "32"], "Lagen falsch notiert")
    h.schau("fünfmal")
    h.weiter()
    h.zahl(12)
    h.soll("Ham Ster" in h.text(".ma-echo"), "6 · 2 nicht erklärt")
    h.schau("sechsmal falsch")
    h.zahl(64)
    h.schau("sechsmal richtig")
    h.weiter()
    wahl(h, "Rechnung", 0, 1)
    h.weiter()
    h.klick(".ma-ort button[type=submit]")
    h.soll("beide Felder" in h.text(".ma-echo"), "leere Felder nicht gemeldet")
    h.zahl(4, 5)
    h.soll("Umgekehrt" in h.text(".ma-echo"), "vertauscht nicht erkannt")
    h.schau("Potenz falsch")
    h.zahl(5, 4)


def quadrate(h, s):
    for n in range(2, 7):
        h.klick("[data-d='1']")
        h.soll(h.g.locator(F + ".ma-steinquadrat i").count() == n * n, f"{n} · {n}: falsche Zahl der Steine")
        h.soll(h.g.locator(F + ".ma-steinquadrat .neu").count() == 2 * n - 1, f"{n} · {n}: falsch gefärbt")
        h.soll(f"{n * n} Steine, davon sind {2 * n - 1} neu" in h.text(".ma-echo"), f"{n} · {n}: {h.text('.ma-echo')}")
        h.schau(f"{n} mal {n}")
    h.weiter()
    for was, falsch, richtig in (("neue Steine", 14, 13), ("ungerade Zahlen", 24, 25), ("zwanzigstes", 40, 400)):
        h.zahl(falsch)
        h.soll(h.g.locator(F + ".ma-hinweis.falsch").count() == 1, f"{falsch} zählt als richtig")
        h.schau(f"{was} falsch")
        h.zahl(richtig)
        h.schau(f"{was} richtig")
        if richtig != 400:
            h.weiter()


def kurzschrift(h, s):
    for was, falsch, richtig in (("Nullen", 12, 11), ("Million", 7, 6), ("Sterne", 12, 11)):
        h.zahl(falsch)
        h.soll(h.g.locator(F + ".ma-hinweis.falsch").count() == 1, f"{falsch} zählt als richtig")
        h.schau(f"{was} falsch")
        h.zahl(richtig)
        h.schau(f"{was} richtig")
        h.weiter()
    wahl(h, "Vergleich", 0, 1)


def kettenbrief(h, s):
    h.klick(".ma-ort button[type=submit]")
    h.soll("Schreib eine Zahl" in h.text(".ma-echo"), "leeres Feld nicht gemeldet")
    h.zahl(1000)
    h.schau("Vermutung")
    h.weiter()
    for n in range(2, 16):
        h.klick(".ma-laufknopf button")
        h.soll(re.sub(r"\s", "", h.text(".ma-laufzahl")) == f"{n}.Runde:{3**n}Nachrichten", f"Runde {n}: {h.text('.ma-laufzahl')}")
        h.soll(h.g.locator(F + ".ma-weiter").count() == (n == 15), "zu früh fertig")
        if n in (8, 12, 15):
            h.schau(f"Runde {n}")
    h.soll("1000 vermutet" in h.text(".ma-sprech"), "Vermutung fehlt")
    h.weiter()
    h.zahl(3**15)
    h.soll("nur 3 dazu" in h.text(".ma-echo"), "mal statt plus nicht erklärt")
    h.schau("plus drei falsch")
    h.zahl(45)
    h.schau("plus drei richtig")
    h.weiter()
    wahl(h, "Unterschied", 1)


def rangfolge(h, s):
    for was, falsch, richtig in (("Steine", 98, 22), ("Klammer", 25, 49)):
        h.zahl(falsch)
        h.soll(h.g.locator(F + ".ma-hinweis.falsch").count() == 1, f"{falsch} zählt als richtig")
        h.schau(f"{was} falsch")
        h.zahl(richtig)
        h.schau(f"{was} richtig")
        h.weiter()
    wahl(h, "zuerst", 1, 2)


# ---------- Kombinesien ----------
def flaggen(h, s):
    f = lambda *F: [h.klick(f"[data-f='{x}']") for x in F]
    fertig = lambda: h.klick(".ma-alleda button")
    fertig()
    h.soll("noch leer" in h.text(".ma-echo"), "leeres Logbuch nicht gemeldet")
    f("r")
    h.soll(h.g.locator(F + "[data-f='r']").is_disabled(), "rote Flagge zweimal am Mast")
    f("g", "b")
    f("r", "b", "g")
    f("r", "g", "b")
    h.soll("steht schon im Logbuch" in h.text(".ma-echo"), "doppeltes Signal nicht gemeldet")
    h.schau("doppelt")
    fertig()
    h.soll("Doch!" in h.text(".ma-echo"), "zu wenige Signale nicht gemeldet")
    for w in ("grb", "gbr", "brg", "bgr"):
        f(*w)
    h.soll(h.g.locator(F + ".ma-signale li").count() == 6, "falsche Zahl der Signale")
    h.schau("sechs Signale")
    fertig()
    h.schau("fertig")
    h.weiter()
    wahl(h, "sicher", 0, 1)
    h.weiter()
    f("g")
    h.soll("auf diesem Weg schon" in h.text(".ma-echo"), "Flagge doppelt im Weg")
    f("r", "r")
    h.soll("auf diesem Weg schon" in h.text(".ma-echo"), "Flagge doppelt im Weg")
    h.schau("Baum falsch")
    f("b", "r")
    h.soll("daneben schon" in h.text(".ma-echo"), "zweimal derselbe Ast")
    f("b", "r", "g", "r", "r", "g")
    h.soll(h.g.locator(F + ".ma-baumfeld .ma-fehlt").count() == 0, "Baum nicht voll")
    h.schau("Baum fertig")
    h.weiter()
    h.zahl(15)
    h.schau("Enden falsch")
    h.zahl(6)


def schloss(h, s):
    dreh = lambda r, d=1: h.klick(f"[data-r='{r}'][data-d='{d}']")
    da = lambda: h.g.locator(F + ".ma-codetafel .da").count()
    for n, r in enumerate((1, 1, 0, 1, 1, 0, 1, 1), 2):
        h.soll(h.g.locator(F + ".ma-weiter").count() == 0, "zu früh fertig")
        dreh(r)
        h.soll(da() == n, f"{da()} statt {n} Einstellungen")
        if n == 4:
            h.schau("vier Einstellungen")
            dreh(r, 2)  # zurück und noch einmal: zählt nicht doppelt
            dreh(r)
            h.soll(da() == n, "Einstellung doppelt gezählt")
    h.schau("neun Einstellungen")
    h.weiter()
    wahl(h, "zwei Ringe", 0, 1)
    h.weiter()
    for was, falsch, richtig in (("drei Ringe", 12, 27), ("zehn Ziffern", 999, 1000)):
        h.zahl(falsch)
        h.soll(h.g.locator(F + ".ma-hinweis.falsch").count() == 1, f"{falsch} zählt als richtig")
        h.schau(f"{was} falsch")
        h.zahl(richtig)
        h.schau(f"{was} richtig")
        h.weiter()
    wahl(h, "Dauer", 0, 1)


def haende(h, s):
    gib = lambda a, b: (h.klick(f"[data-i='{a}']"), h.klick(f"[data-i='{b}']"))
    h.klick("[data-i='1']")
    h.soll("Wem gibt Deka" in h.text(".ma-echo"), "Auswahl nicht angesagt")
    h.klick("[data-i='1']")  # noch einmal tippen: doch nicht
    for n, (a, b) in enumerate(((0, 1), (2, 0), (0, 3), (1, 2), (1, 3), (3, 2)), 1):
        h.soll(h.g.locator(F + ".ma-weiter").count() == 0, "zu früh fertig")
        gib(a, b)
        h.soll(h.text(".ma-echo").startswith(str(n)), f"Händedruck {n}: {h.text('.ma-echo')}")
        if n == 3:
            gib(1, 0)
            h.soll("schon begrüßt" in h.text(".ma-echo"), "doppelter Händedruck zählt")
            h.schau("drei Händedrücke")
    h.schau("sechs Händedrücke")
    h.weiter()
    wahl(h, "warum", 1)
    h.weiter()
    h.zahl(30)
    h.schau("sechs Leute falsch")
    h.zahl(15)
    h.schau("sechs Leute richtig")
    h.weiter()
    h.zahl(90)
    h.schau("zehn Gäste falsch")
    h.zahl(45)


# ---------- Teilland ----------
def mehrfach(h, was, falsch, richtig):
    """Mehrere antippen: erst mit einem Fehler, dann richtig"""
    tippe = lambda L: [h.klick("[data-i]", i) for i in L]
    tippe(falsch)
    h.klick(".ma-ort button[type=submit]")
    h.soll(h.g.locator(F + ".ma-hinweis.falsch").count() == 1, f"{was}: Fehler nicht gemeldet")
    h.schau(f"{was} falsch")
    tippe(set(falsch) ^ set(richtig))
    h.klick(".ma-ort button[type=submit]")
    h.schau(f"{was} richtig")


def mangos(h, s):
    for n in (1, 5, 2, 12, 7, 24, 23, 3, 8, 4):
        h.klick(f"[data-n='{n}']")
        t = h.text(".ma-echo")
        h.soll(("geht auf" in t) == (24 % n == 0), f"{n} Mangos: {t}")
        h.soll(h.g.locator(F + ".ma-mangokiste").count() == 24 // n, f"{n} Mangos: falsche Zahl der Kisten")
        h.soll(h.g.locator(F + ".ma-mango").count() == 24, f"{n} Mangos: es sind nicht mehr 24")
        h.soll(h.g.locator(F + ".ma-weiter").count() == 0, "zu früh fertig")
        if n in (1, 5, 24, 23):
            h.schau(f"{n} je Kiste")
    h.klick("[data-n='6']")
    h.schau("alle acht")
    h.weiter()
    wahl(h, "Partner", 2)
    h.weiter()
    mehrfach(h, "16", (0, 1, 3, 4, 5, 6), (0, 1, 3, 5, 6))
    h.weiter()
    mehrfach(h, "Vielfache", (0, 1, 2), (0, 1, 3, 4, 6))


def nachtwache(h, s):
    an = lambda: [i + 1 for i, k in enumerate(h.g.evaluate("s => [...document.querySelectorAll(s)].map(i => i.className)", F + ".ma-bullaugen i")) if k == "an"]
    for m, soll in ((1, list(range(1, 21))), (2, list(range(1, 21, 2))), (3, [n for n in range(1, 21) if (n % 2 > 0) != (n % 3 == 0)])):
        h.klick(".ma-einer")
        h.soll(an() == soll, f"nach Matrose {m} brennen {an()}")
    h.schau("drei Matrosen")
    h.klick(".ma-rest")
    h.soll(an() == [1, 4, 9, 16], f"am Ende brennen {an()}")
    h.schau("alle Matrosen")
    h.weiter()
    wahl(h, "Quadratzahlen", 1)
    h.weiter()
    h.zahl(6)
    h.schau("Schalter falsch")
    h.zahl(5)


def tore(h, s):
    for n in (5, 12, 10, 25, 40, 100):
        h.klick(f"[data-n='{n}']")
        h.soll(("Kein Einlass" in h.text(".ma-echo")) == (n % 5 > 0), f"{n}: {h.text('.ma-echo')}")
    h.schau("fünf gefunden")
    h.klick("[data-n='75']")
    h.soll(h.g.locator(F + ".ma-hunderter .ja").count() == 20, "Muster nicht ausgemalt")
    h.schau("Muster")
    h.weiter()
    wahl(h, "Endziffer", 1)
    h.weiter()
    mehrfach(h, "Tor 2", (0, 1, 2), (0, 2, 4))
    h.weiter()
    wahl(h, "Gegenbeispiel", 0, 1)
    h.weiter()
    h.zahl(6)
    h.schau("Hunderter falsch")
    h.zahl(16)
    h.schau("Hunderter richtig")
    h.weiter()
    mehrfach(h, "Tor 25", (0, 1, 2, 4), (0, 2, 4, 5))


def vertauschen(h, s):
    def lege(n):
        for c in str(n):
            h.klick(f"[data-d='{c}']")

    for Z, geht in (((471, 714, 147), True), ((472, 724, 247), False)):
        lege(Z[0])
        h.soll(("Tor geht auf" in h.text(".ma-echo")) == geht, f"{Z[0]}: {h.text('.ma-echo')}")
        lege(Z[0])
        h.soll("schon gelegt" in h.text(".ma-echo"), "doppelte Zahl nicht gemeldet")
        h.schau(f"{Z[0]} doppelt")
        for n in Z[1:]:
            h.soll(h.g.locator(F + ".ma-weiter").count() == 0, "zu früh fertig")
            lege(n)
        h.soll(h.g.locator(F + (".ma-torliste .ja" if geht else ".ma-torliste .nein")).count() == 3, "Liste am Tor stimmt nicht")
        h.schau(f"{Z[0]} fertig")
        h.weiter()
    wahl(h, "Quersumme", 1)
    h.weiter()
    h.schau("Kisten und Beutel")
    for i in (0, 1, 2, 4, 3):
        h.klick("[data-w]", i)
    h.soll(h.g.locator(F + ".ma-perle").count() == 9, "falscher Haufen")
    h.soll("99" in h.text(".ma-packung") and "9" in h.text(".ma-packung"), "Kisten nicht neu beschriftet")
    h.zahl(5)
    h.schau("Haufen falsch")
    h.zahl(9)
    h.schau("Haufen richtig")
    h.weiter()
    mehrfach(h, "Tor 6", (0, 2, 3), (0, 3, 5))


def gedanken(h, s):
    h.schau("Anleitung")
    h.weiter()
    h.klick(".ma-ort button[type=submit]")
    h.soll("Vermutung" in h.text(".ma-echo"), "leeres Feld nicht gemeldet")
    h.zahl(7)  # 582 - 258 = 324, die 2 ist gestrichen
    h.soll("die 2 durchgestrichen" in h.text(".ma-sprech"), f"falsch geraten: {h.text('.ma-sprech')}")
    h.schau("geraten")
    h.weiter()
    h.zahl(2)
    h.schau("Ziffer falsch")
    h.zahl(7)


def sieb(h, s):
    for n in (4, 2, 3, 12, 5, 7, 9, 11):
        h.klick(f"[data-n='{n}']")
        h.soll(("nur eine einzige Reihe" in h.text(".ma-echo")) == (n in (2, 3, 5, 7, 11)), f"{n}: {h.text('.ma-echo')}")
        h.soll(h.g.locator(F + ".ma-mango").count() == n, f"{n}: falsche Zahl der Mangos")
        if n in (12, 11):
            h.schau(f"{n} Mangos")
    h.klick("[data-n='13']")
    h.schau("13 Mangos")
    h.weiter()
    h.klick("[data-n='9']")
    h.soll("kleinere Zahl frei" in h.text(".ma-echo"), "9 vor 2 nicht gemeldet")
    h.klick("[data-n='2']")
    h.klick("[data-n='5']")
    h.soll("kleinere Zahl frei" in h.text(".ma-echo"), "5 vor 3 nicht gemeldet")
    h.schau("5 vor 3")
    for n in (3, 5, 7):
        h.klick(f"[data-n='{n}']")
    netz = [int(x) for x in h.g.evaluate("s => [...document.querySelectorAll(s)].map(k => k.dataset.n)", F + ".ma-hunderter .prim")]
    soll = [n for n in range(2, 101) if all(n % d for d in range(2, n))]
    h.soll(netz == soll, f"im Netz sind {netz}")
    h.schau("Netz voll")
    h.weiter()
    wahl(h, "Eins", 1)
    h.weiter()
    stein = lambda p: h.klick(f"[data-p='{p}']")
    h.klick(".ma-ort button[type=submit]")
    h.soll("Tippe unten" in h.text(".ma-echo"), "leerer Bau nicht gemeldet")
    for p, text in ((2, "Wie oft passt das"), (3, "kein Teiler")):
        stein(p)
        h.klick(".ma-ort button[type=submit]")
        h.soll(text in h.text(".ma-echo"), f"Bau mit {p}: {h.text('.ma-echo')}")
        h.schau(f"Bau mit {p}")
    h.klick("[data-weg]")
    stein(5)
    stein(2)
    h.klick(".ma-ort button[type=submit]")


def tuerme(h, s):
    def zeit(t):
        h.g.evaluate("([s, t]) => { const r = document.querySelector(s); r.value = t; r.dispatchEvent(new Event('input', { bubbles: true })); }", [F + "input[type=range]", t])

    h.schau("Sekunde 0")
    zeit(18)
    h.soll(h.g.locator(F + ".ma-tuerme .m0 circle").count() == 4 and h.g.locator(F + ".ma-tuerme .m1 circle").count() == 3, "Punkte unter den Türmen falsch")
    h.soll(h.g.locator(F + ".ma-tuerme .an").count() == 1, "bei 18 blinkt nur der rote Turm")
    h.schau("Sekunde 18")
    zeit(48)
    h.soll("das erste Mal" in h.text(".ma-echo") and h.g.locator(F + ".ma-weiter").count() == 0, "48 zählt als erstes Mal")
    h.schau("Sekunde 48")
    zeit(24)
    h.schau("Sekunde 24")
    h.weiter()
    h.zahl(32)
    h.schau("nächstes Mal falsch")
    h.zahl(48)
    h.weiter()
    for n, text in ((5, "von beiden Seilen"), (9, "Vom 24-m-Seil bleiben 6 m"), (3, "auch länger")):
        h.klick(f"[data-n='{n}']")
        h.soll(text in h.text(".ma-echo"), f"{n} m: {h.text('.ma-echo')}")
        h.schau(f"{n} m")
    h.soll(h.g.locator(F + ".ma-weiter").count() == 0, "zu früh fertig")
    h.klick("[data-n='6']")
    h.schau("6 m")
    h.weiter()
    wahl(h, "Behauptung", 2)


def bausteine(h, s):
    oben = lambda i: h.klick("button[data-p]", i)
    h.schau("Anfang")
    oben(2)
    oben(3)
    h.soll("keine 3 mehr frei" in h.text(".ma-echo"), "zweite 3 nicht gemeldet")
    h.schau("zweite 3")
    oben(0)
    h.soll(h.g.locator(F + ".ma-beide .ma-primstein").count() == 2, "gemeinsame Steine fehlen")
    oben(1)
    h.zahl(7)
    h.schau("ggT falsch")
    h.zahl(12)
    h.schau("ggT richtig")
    h.weiter()
    p = lambda *L: [h.klick(f".ma-primwahl [data-p='{x}']") for x in L]
    p(2, 2, 3, 3)
    h.soll(h.g.locator(F + ".drin").count() == 1, "36 steckt nicht drin")
    p(3, 5)
    h.soll("zu viel" in h.text(".ma-echo") and h.g.locator(F + ".ma-weiter").count() == 0, "überflüssiger Stein nicht gemeldet")
    h.schau("zu viele Steine")
    h.klick("[data-weg]")
    h.klick("[data-weg]")
    p(5)
    h.soll("180" in h.text(".ma-primbau"), "180 nicht gebaut")
    h.schau("180 gebaut")
    h.weiter()
    h.zahl(96)
    h.schau("kgV falsch")
    h.zahl(24)


def schatz(h, s):
    for n in (1, 2, 45):
        h.klick(f"[data-n='{n}']")
    h.klick("[data-n='2']")
    h.soll(h.g.locator(F + ".ma-hunderter .weg").count() == 2, "Streichen geht nicht")
    h.zahl(15)
    h.schau("Feld falsch")
    h.zahl(75)
    h.soll(h.g.locator(F + ".ma-hunderter .prim").count() == 1, "Feld 75 nicht markiert")
    h.schau("Feld gefunden")
    h.weiter()
    h.zahl(6, 6, 9, 3)
    h.schau("Schloss falsch")
    h.zahl(6, 8, 9, 3)
    h.schau("Schloss richtig")
    h.weiter()
    for _ in range(2):
        h.klick(".ma-wenden")
    h.schau("Zettel")
    for _ in range(2):
        h.klick(".ma-wenden")
    h.schau("unendlich")
    h.weiter()
    mehrfach(h, "Taler", (0, 1, 5), (0, 1, 2, 3, 4, 8, 9))


def ordnen(h, s):
    """Diese Art gehört zu js/lernen/stunde.js: jede Zeile antippen, dann prüfen"""
    h.schau("Anfang")
    tippe = lambda i, g: h.g.locator(F + ".ordnen li").nth(i).locator("button").nth(g).click()
    for i, (_, g) in enumerate(s["dinge"]):
        tippe(i, (g + 1) % len(s["gruppen"]) if not i else g)
    h.klick(".pr")
    h.soll(not h.bereit(), "Fehler zählt als richtig")
    h.schau("ein Fehler")
    tippe(0, s["dinge"][0][1])
    h.klick(".pr")
    h.soll(h.bereit(), "Pfeil nicht bereit")
    h.schau("richtig")


def entdecken(h, s):
    h.schau("Anfang")
    h.soll(not h.bereit(), "schon gelöst")
    h.g.locator(F + ".hilfe").click()
    h.schau("Hilfe")
    globals()[s["was"]](h, s)
    h.soll(h.bereit(), "Pfeil nicht bereit")
    h.schau("Ende")


# ---------- Übersicht, Sterne, Merken ----------


def karte(h, K):
    g = h.g
    h.wo = "Karte"
    g.goto("about:blank")
    g.goto(SEITE_M + "#5-nat")
    g.evaluate("localStorage.clear()")
    g.reload()
    h.soll(len(K) == 41, f"{len(K)} Kacheln statt 41")
    h.soll(sum(len(k["stunden"]) if "stunden" in k else k["lehrer"].get("std", 1) for k in K) == 50, "nicht 50 Stunden")
    h.soll(g.locator(".nr").inner_text() == "Lernbereich 1", "Zeile über der Überschrift")
    gesehen = []
    for i in range(7):
        g.locator("[data-insel]").nth(i).click()
        T = g.locator(".themen li:visible h3").all_inner_texts()
        h.soll(all(t.startswith(f"{i + 1}.") for t in T), f"Insel {i + 1} zeigt falsche Kacheln")
        gesehen += T
        h.soll(f"{len(T)} Kachel" in g.locator(".mr-hier").inner_text(), f"Insel {i + 1}: Zahl der Kacheln")
        h.soll(g.evaluate("document.documentElement.scrollWidth <= innerWidth"), f"Insel {i + 1}: zu breit")
    h.soll(gesehen == [k["titel"] for k in K], "Kacheln fehlen")
    h.soll(g.locator(".themen .bald").count() == sum(not fertig(k) for k in K), "offene Kacheln ohne Inhalt")

    # Jede Stunde hat ihren Knopf, und er führt zu ihr
    for i, k in enumerate(K, 1):
        if "stunden" not in k:
            continue
        for j, st in enumerate(k["stunden"]):
            g.goto("about:blank")
            g.goto(SEITE_M + "#5-nat")
            g.locator("[data-insel]").nth(int(k["titel"][0]) - 1).click()
            g.locator(".themen li").nth(i - 1).locator(".mr-stunden a").nth(j).click()
            g.wait_for_timeout(60)
            h.soll(h.text("h2") == f"{j + 1}. Stunde: {st['titel']}", f"{k['titel']}: Knopf {j + 1} führt zu {h.text('h2')}")
            h.soll(g.locator(F + ".mr-stunden [aria-current]").count() == 1, "offene Stunde nicht markiert")
            h.soll(k["titel"] in g.locator(".leiste h1").inner_text(), "Name der Kachel fehlt oben")

    # Kacheln im Bau, Links am Ende
    for i, k in enumerate(K, 1):
        g.goto("about:blank")
        g.goto(f"{SEITE_M}#5-nat-{i}")
        h.soll(g.locator(".folie").count() > 2 if fertig(k) else g.locator(".folie").count() == 0, f"{k['titel']} öffnet falsch")
        for j, st in enumerate(stunden(k) if fertig(k) else []):
            g.goto("about:blank")
            g.goto(f"{SEITE_M}#5-nat-{i}{'-' + str(j + 1) if j else ''}/ende")
            L = g.evaluate("[...document.querySelectorAll('.folie:not([hidden]) .ziele a')].map(a => a.hash)")
            tot = [a for a in L if (m := re.search(r"nat-(\d+)$", a)) and not fertig(K[int(m[1]) - 1])]
            h.soll(not tot, f"{k['titel']}: Link ins Leere {tot}")
            if j + 1 < len(stunden(k)):
                h.soll(f"#5-nat-{i}-{j + 2}" in L, f"{k['titel']}: nach Stunde {j + 1} kommt nicht Stunde {j + 2}")

    # Zehn Stunden in einer Kachel: Alles bleibt übersichtlich
    h.wo = "zehn Stunden"
    g.goto("about:blank")
    g.goto(SEITE_M + "#5")
    g.evaluate("""() => {
      const k = THEMEN.nat.kapitel.find(k => k.stunden);
      k.stunden = Array.from({ length: 10 }, (_, j) => ({ ...k.stunden[0], titel: "Gemischte Aufgaben " + (j + 1) }));
      location.hash = "#5-nat";
    }""")
    g.wait_for_timeout(100)
    h.soll(g.locator(".mr-viele .mr-stunden a").count() == 10, "nicht zehn Knöpfe")
    h.soll(g.evaluate("document.documentElement.scrollWidth <= innerWidth"), "Übersicht zu breit")
    g.locator(".mr-viele .mr-stunden a").nth(9).click()
    g.wait_for_timeout(100)
    h.soll("10. Stunde" in h.text("h2"), "zehnte Stunde geht nicht auf")
    h.schau("Startseite")

    # Merken: ohne Häkchen bleibt nichts zurück, mit Häkchen alles
    h.wo = "Merken"
    i, j, st = next((i, j, st) for i, k in enumerate(K, 1) for j, st in enumerate(stunden(k)) if any(s["art"] == "training" for s in st["schritte"]))
    nr = next(n for n, s in enumerate(st["schritte"], 1) if s["art"] == "training")
    alle = len({s["was"] for st in stunden(K[i - 1]) for s in st["schritte"] if s["art"] == "training"}) * 3
    was = st["schritte"][nr - 1]["was"]

    def stern():
        g.goto("about:blank")
        g.goto(f"{SEITE_M}#5-nat-{i}{'-' + str(j + 1) if j else ''}/{nr}")
        for _ in range(5):
            g.evaluate(ANTWORTE, [False])
            g.locator(F + ".ma-weiter").click()

    def uebersicht():
        g.goto("about:blank")
        g.goto(SEITE_M + "#5-nat")

    stern()
    h.soll(g.evaluate("localStorage.length") == 0, "ohne Häkchen gespeichert")
    uebersicht()
    h.soll(g.locator(".mr-neu").count() == 0, "Knopf „Neu anfangen“ ohne Sterne")
    g.locator(".li-merk input").check()
    stern()
    uebersicht()
    h.soll(f"★ 1 von {alle}" in g.locator(".themen li").nth(i - 1).inner_text(), "Stern fehlt auf der Kachel")
    h.soll("★ 1" in g.locator(".mr-summe").inner_text(), "Stern fehlt in der Summe")
    if "stunden" in K[i - 1]:
        h.soll("★ 1" in g.locator(".themen li").nth(i - 1).locator(".mr-stunden a").nth(j).inner_text(), "Stern fehlt bei der Stunde")
    d = json.loads(g.evaluate("localStorage.mathe5nat"))
    h.soll(d["stand"][was] == [5, 0, 0], f"falsch gemerkt: {d}")
    g.evaluate("localStorage.mathe5nat = JSON.stringify({ insel: 99, stand: { runden: [7, 'x', -2], boese: [1] } })")
    g.reload()
    h.soll("★ 1" in g.locator(".mr-summe").inner_text(), "kaputter Stand stört")
    g.locator(".li-merk input").uncheck()
    g.wait_for_timeout(50)
    h.soll(g.evaluate("localStorage.length") == 0, "nach dem Abwählen noch gespeichert: " + str(g.evaluate("Object.keys(localStorage)")))

    # Neu anfangen: erst beim zweiten Tippen ist alles weg
    uebersicht()
    g.locator(".li-merk input").check()
    stern()
    uebersicht()
    g.locator(".mr-neu").click()
    h.soll("★ 1" in g.locator(".mr-summe").inner_text(), "zu früh gelöscht")
    g.locator(".mr-neu").click()
    g.wait_for_timeout(500)
    h.soll("★ 0" in g.locator(".mr-summe").inner_text() and g.evaluate("localStorage.length") == 0, "nicht alles gelöscht")


# Rechnungen, die mit Absicht falsch sind: Fehler von Ham Ster und Aufgaben, bei denen noch eine Klammer fehlt
FALSCH = {
    "524 − 187 = 463",
    "80 − 50 − 30 = 80 − 20 = 60",
    "64 − 24 − 10 + 5 = 45",
    "3648 + 2977 = 6624",
    "3648 + 2977 = 5626",
    "1 = 2",
    "6 + 4 · 10 − 3 = 97",
}


def zum_anfassen(h, K):
    """Seiten mit Material zum Anfassen: verlinkt, nichts ragt hinaus, alle Dateien sind da"""
    h.wo = "zum Anfassen"
    S = {st["lehrer"]["anfassen"][1] for k in K for st in stunden(k) if "anfassen" in st.get("lehrer", {})}
    for s in S:
        h.g.goto("file://" + SEITE + s)
        h.g.wait_for_timeout(200)
        h.soll(h.g.evaluate("document.documentElement.scrollWidth <= innerWidth"), f"{s}: zu breit")
        h.soll(h.g.evaluate("[...document.images].every(b => b.naturalWidth)"), f"{s}: Bild fehlt")
        L = h.g.evaluate("[...document.querySelectorAll('main a')].map(a => a.getAttribute('href'))")
        fehlt = [a for a in L if not a.startswith("http") and not os.path.exists(SEITE + a.split("#")[0])]
        h.soll(not fehlt, f"{s}: {fehlt} fehlt")
        ordner = "druckteile/" + s.removesuffix(".html")
        D = {f"{ordner}/{d}" for d in os.listdir(SEITE + ordner)} if os.path.isdir(SEITE + ordner) else set()
        h.soll(D <= set(L), f"{s}: {D - set(L)} ist nicht verlinkt")


with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--allow-file-access-from-files"])
    g = b.new_page(viewport={"width": B, "height": H}, reduced_motion="reduce")
    g.route("https://**", lambda r: r.abort())
    if "safari" in WAS:
        g.add_init_script(SAFARI)
    g.set_default_timeout(4000)
    h = Hand(g, "5-nat", [], ORT if BILDER else "")
    h.abschnitte = INSELN
    g.on("pageerror", lambda e: h.fehler.append(f"{h.wo}: {e}"))
    g.goto(SEITE_M + "#5-nat")
    h.alle = json.loads(g.evaluate("JSON.stringify(THEMEN.nat.kapitel)"))
    if not NUR:
        rechnungen(h, h.alle, FALSCH)
        karte(h, h.alle)
        zum_anfassen(h, h.alle)
    if not TEXTE:
        spiele(h, {**ARTEN, "entdecken": entdecken, "ordnen": ordnen}, NUR)
    b.close()
    sys.exit(bericht(h, f"{B}x{H}"))

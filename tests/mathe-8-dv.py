"""Mathematik, Klasse 8 II/III, „Dreiecke und Vierecke“: spielt alle fertigen Kacheln durch, jede Aufgabe zuerst mit einem
Fehler, dann richtig. Dazu die Übersicht mit der Bühne, die Sterne und das Merken im Browser. Bei jedem Zwischenstand wird
geprüft, ob alles auf den Bildschirm passt. Die Aufgaben selbst rechnet mathe-uebungen-8.js nach.

python3 tests/mathe-8-dv.py                   alles auf einem Laptop (1366x768), mehr Angaben stehen in mathe_8.py
python3 tests/mathe-8-dv.py 1180x820 2 5-2    Tablet, nur diese Kacheln
"""

import math

from mathe_8 import *


# ---------- Zeichnungen ----------
def stelle(h, um, rand, P):
    """Punkt der Zeichnung (in Zentimetern) auf dem Bildschirm, gerechnet wie in geo.js"""
    s = h.g.locator(F + ".mg-szene svg").first
    s.evaluate("e => e.scrollIntoView({ block: 'center' })")  # auf dem Handy liegt sie sonst unter der Leiste mit den Pfeilen
    _, _, b, ho = map(float, s.get_attribute("viewBox").split())
    (x0, y0), (x1, y1) = um
    u = min((b - 2 * rand) / (x1 - x0), (ho - 2 * rand) / (y1 - y0))
    r = s.bounding_box()
    k = min(r["width"] / b, r["height"] / ho)
    x = b / 2 + (P[0] - (x0 + x1) / 2) * u
    y = ho / 2 - (P[1] - (y0 + y1) / 2) * u
    return r["x"] + (r["width"] - b * k) / 2 + x * k, r["y"] + (r["height"] - ho * k) / 2 + y * k


def zieh(h, name, nach):
    """Einen Griff mit der Maus an eine Stelle auf dem Bildschirm ziehen"""
    r = h.g.locator(F + f"[data-g='{name}'] .mg-knopf").bounding_box()
    h.g.mouse.move(r["x"] + r["width"] / 2, r["y"] + r["height"] / 2)
    h.g.mouse.down()
    h.g.mouse.move(*nach, steps=8)
    h.g.mouse.up()
    h.g.wait_for_timeout(40)


def ab(grad, r):
    return [r * math.cos(math.radians(grad)), r * math.sin(math.radians(grad))]


# ---------- Werkstätten zu Dreiecken ----------
def stangen(h, s):
    h.klick(".ma-wahl button", 0)
    h.schau("vermutet")
    h.weiter()
    for L, text in (
        ((4, 5, 6), "ein Dreieck!"),
        ((2, 3, 9), "Es bleibt eine Lücke"),
        ((2, 3, 5), "flach liegt"),
        ((5, 6, 7), "ein Dreieck!"),
    ):
        for n in L:
            h.klick(f"[data-n='{n}']")
        h.klick("[data-hoch]")
        h.g.wait_for_timeout(80)
        h.soll(text in h.text(".mg-sagt"), f"{L}: {h.text('.mg-sagt')}")
        h.schau(f"{L}")
    h.weiter()
    waehle(h, "Die beiden kürzeren")
    h.weiter()
    h.zahl(7)
    h.soll("flach" in h.text(".ma-echo"), "kein eigener Tipp zu 7")
    h.schau("7 falsch")
    h.zahl(6)


def leiter(h, s):
    knoepfe(h)
    for w in (30, 60, 85):
        regler(h, w)
    h.soll(h.g.locator(F + ".ma-antwort").count() == 0, "Frage kommt zu früh")
    regler(h, 140)
    h.schau("ganz offen")
    waehle(h, "c wird länger")
    h.weiter()
    UM = [(0, 0), (9.6, 5.6)]
    for X, P in (("A", (4.4, 2.2)), ("A", (1.6, 4.2)), ("C", (5, 2.6))):
        zieh(h, X, stelle(h, UM, 8, P))
        h.schau(f"{X} gezogen")
    h.soll(h.g.locator(F + ".mg-auftrag .ja").count() == 3, f"nur {h.g.locator(F + '.mg-auftrag .ja').count()} von 3 Aufträgen erledigt")
    h.weiter()
    waehle(h, "Der längsten Seite")
    h.weiter()
    waehle(h, "b")


def schablone(h, s):
    """Löst das Puzzle: welche Drehung, umgeklappt oder nicht, an welche Stelle?"""
    ecken = """([s]) => {
      const T = [...document.querySelectorAll(s)].map(p => p.getAttribute("d").match(/-?[\\d.]+/g).map(Number));
      return T.map(t => t.reduce((L, x, i) => (i % 2 ? L[L.length - 1].push(x) : L.push([x]), L), []));
    }"""
    UM = [(-0.2, -0.2), (14.2, 9.2)]
    u = min((600 - 12) / 14.4, (392 - 12) / 9.4)
    gitter = lambda E: [(round((x - 300) / u + 7), round((196 - y) / u + 4.5)) for x, y in E]
    null = lambda E: sorted((x - min(p[0] for p in E), y - min(p[1] for p in E)) for x, y in E)
    gefunden = 0
    for _ in range(2):  # erst ohne, dann mit Umklappen
        for dreh in range(4):
            S = gitter(h.g.evaluate(ecken, [F + ".f-schablone"])[0])
            for E in h.g.evaluate(ecken, [F + ".mg-v.f-gelb"]):
                E = gitter(E)
                if null(E) != null(S):
                    continue
                # Mit den Pfeiltasten hinschieben
                dx = min(p[0] for p in E) - min(p[0] for p in S)
                dy = min(p[1] for p in E) - min(p[1] for p in S)
                h.g.locator(F + "[data-g='s']").focus()
                for taste, n in (("ArrowRight", dx), ("ArrowLeft", -dx), ("ArrowUp", dy), ("ArrowDown", -dy)):
                    for _ in range(max(0, n)):
                        h.g.keyboard.press(taste)
                gefunden += 1
                h.soll("passt genau" in h.text(".mg-sagt"), f"Platte passt nicht: {h.text('.mg-sagt')}")
                h.schau(f"Platte {gefunden}")
                break
            if gefunden == 2:
                break
            h.klick("[data-dreh]")
        if gefunden == 2:
            break
        h.klick("[data-um]")
    h.soll(gefunden == 2, f"{gefunden} statt 2 Platten passen")
    h.weiter()
    waehle(h, "vergrößern")
    h.weiter()
    waehle(h, "Sie hat auch")


def funk(h, s):
    for K, ja in (("abc", True), ("αβγ", False), ("abγ", True), ("abα", False), ("cαβ", True)):
        for k in K:
            h.klick(f"[data-k='{k}']")
        h.klick("[data-funk]")
        h.soll(h.g.locator(F + ".mg-sagt." + ("gut" if ja else "falsch")).count() == 1, f"{K} falsch beurteilt")
        h.schau(K)
    h.weiter()
    waehle(h, "Levis Dreieck hat die richtige Form")
    h.weiter()
    waehle(h, "SWS")


def zirkel_(h, s):
    UM = [(-4.5, -4.3), (8.6, 4.3)]
    tippe = lambda P: h.g.mouse.click(*stelle(h, UM, 4, P))
    tippe((1, 1))
    h.soll("Zu nah" in h.text(".mg-sagt"), "zu nah nicht gemeldet")
    h.schau("zu nah")
    tippe((6.5, 3))
    h.soll("Zu weit" in h.text(".mg-sagt"), "zu weit nicht gemeldet")
    for i in range(7):
        tippe(ab(20 + i * 50, 4.1))
    h.schau("Kreis")
    h.weiter()
    tippe((0, 4))
    h.soll("bis A" in h.text(".mg-sagt"), "Abstände fehlen")
    for y in (2.4, -2.4):
        tippe((3.2, y))
        h.schau(f"Schnittpunkt {y}")
    h.weiter()
    waehle(h, "Nein, sie sind kongruent")


def kran(h, s):
    knoepfe(h)
    for w in (60, 120):
        regler(h, w)
        h.schau(f"{w}°")
    regler(h, 83)
    waehle(h, "Nein. Bei jedem")
    h.weiter()
    waehle(h, "5 m, 4 m")


def see(h, s):
    waehle(h, "1 : 1000")
    h.weiter()
    h.g.locator(F + ".hilfe").click()
    h.schau("Hilfe am Brett")
    tippe = lambda s: h.g.locator(F + s).first.dispatch_event("click")
    tippe("[data-k='α']")
    h.soll(h.g.locator(F + ".mg-sagt.falsch").count() == 1, "Winkel ohne Seite geht")
    for k in ("[data-k='c']", "[data-k='α']", "[data-p='A']", "[data-k='b']", "[data-p='A']", "[data-x='C']"):
        tippe(k)
        h.schau(k)
    h.weiter()
    h.zahl(60)
    h.schau("60 falsch")
    h.zahl(88)


def peilung(h, s):
    for a, b in ((55, 42), (70, 45)):
        knoepfe(h)
        regler(h, a, 0)
        h.schau(f"α = {a}°")
        regler(h, b, 1)
        h.schau(f"β = {b}°")
        h.weiter()
    h.zahl(50)
    h.schau("50 falsch")
    h.zahl(40)


def pendel(h, s):
    knoepfe(h)
    for a in (4, 4.5, 5, 6, 8, 3.5):
        regler(h, a)
        h.schau(f"Seil {a} m")
    h.weiter()
    waehle(h, "Wenn das Seil a länger")
    h.weiter()
    waehle(h, "a = 7 cm", falsch=False)


# ---------- Werkstätten zu Vierecken ----------


def gitter(h, ziel, falsch=True):
    """Ecken auf dem Gitter mit der Maus an ihr Ziel ziehen, zum Beispiel {"D": (2, 3)}. Vorher einmal falsch prüfen"""
    if falsch:
        h.klick("[data-pruef]")
        h.soll(h.g.locator(F + ".ma-hinweis.falsch").count() == 1, "Anfangslage zählt als richtig")
        h.schau("Gitter falsch")
    x0, y0, x1, y1, rand = map(float, h.g.locator(F + ".mg-szene").get_attribute("data-um").split(","))
    for i, (X, P) in enumerate(ziel.items()):
        zieh(h, X, stelle(h, [(x0, y0), (x1, y1)], rand, P))
        if i == len(ziel) - 1:  # die letzte Ecke noch einmal durch Tippen: erst daneben, dann wieder richtig
            h.g.mouse.click(*stelle(h, [(x0, y0), (x1, y1)], rand, (P[0] - 1, P[1])))
            h.g.mouse.click(*stelle(h, [(x0, y0), (x1, y1)], rand, P))
    h.g.wait_for_timeout(40)
    h.klick("[data-pruef]")
    h.soll(h.g.locator(F + ".ma-weiter").count() == 1 or h.bereit(), f"Lage {ziel} zählt nicht")
    h.schau("Gitter richtig")


def rahmen(h, s):
    UM = [(-2.5, -0.9), (8.2, 6)]
    for w in (55, 122):
        zieh(h, "D", stelle(h, UM, 6, ab(w, 3)))
        h.schau(f"α = {w}°")
    waehle(h, "die Seiten")
    h.weiter()
    # Ecken antippen: D liegt bei 86°, C 4 m von D und 5 m von B entfernt
    D = ab(86, 3)
    e = math.dist(D, (6, 0))
    x = (e * e + 16 - 25) / (2 * e)
    hoch = math.sqrt(16 - x * x)
    u = ((6 - D[0]) / e, -D[1] / e)
    C = (D[0] + x * u[0] - hoch * u[1], D[1] + x * u[1] + hoch * u[0])
    for P in ((0, 0), (6, 0)):
        h.g.mouse.click(*stelle(h, UM, 6, P))
    h.soll("schon eine Latte" in h.text(".mg-sagt"), "Seite AB geht als fünfte Latte")
    h.schau("AB")
    h.g.wait_for_timeout(80)
    for P in ((0, 0), C):
        h.g.mouse.click(*stelle(h, UM, 6, P))
    h.soll("Fest!" in h.text(".mg-sagt"), "Diagonale hält nicht")
    h.schau("AC")
    h.weiter()
    waehle(h, "5")
    h.weiter()
    h.klick("[data-um]")
    h.g.wait_for_timeout(80)
    h.schau("umgeklappt")
    waehle(h, "eine innen")


def rampe(h, s):
    knoepfe(h)
    for w in (40, 60, 80):
        regler(h, w)
        h.schau(f"{w}°")
    waehle(h, "α und δ sind zusammen")
    h.weiter()
    waehle(h, "Stufenwinkel")
    h.weiter()
    h.zahl(65)
    h.soll("nicht 90" in h.text(".ma-echo"), "kein eigener Tipp zu 65")
    h.schau("65 falsch")
    h.zahl(155)
    h.weiter()
    waehle(h, "α und β")


def box(h, s):
    gitter(h, {"B": (4, 0), "C": (2, 4)})
    h.weiter()
    mehrfach(h, (0, 1, 3), (0, 1, 2, 5))
    h.weiter()
    h.zahl(30)
    h.soll("zwei Seiten" in h.text(".ma-echo"), "kein eigener Tipp zu 30")
    h.schau("30 falsch")
    h.zahl(15)


def drache(h, s):
    knoepfe(h)
    regler(h, 0, 0)
    h.schau("in der Mitte")
    regler(h, 90, 1)
    h.schau("senkrecht")
    h.weiter()
    knoepfe(h)
    for w in (2, 4):
        regler(h, w)
        h.schau(f"{w} dm")
    mehrfach(h, (0, 1, 2, 3), (0, 1, 2))
    h.weiter()
    h.zahl(110)
    h.soll("Hälfte" in h.text(".ma-echo"), "kein eigener Tipp zu 110")
    h.schau("110 falsch")
    h.zahl(220)


def schere(h, s):
    knoepfe(h)
    for w in (70, 90, 120, 150):
        regler(h, w)
        h.schau(f"{w}°")
    mehrfach(h, (0, 1, 2, 4), (0, 1, 2))
    h.weiter()
    knoepfe(h)
    regler(h, 90)
    h.soll("Rechteck" in h.text(".mg-sagt"), "90° ergibt kein Rechteck")
    h.schau("Rechteck")
    h.klick("[data-d='4']")
    h.soll("Quadrat" in h.text(".mg-sagt"), "4 m und 90° ergeben kein Quadrat")
    h.schau("Quadrat")
    regler(h, 50)
    h.soll("Raute" in h.text(".mg-sagt"), "4 m und 50° ergeben keine Raute")
    h.schau("Raute")
    h.weiter()
    h.zahl(6)
    h.schau("6 falsch")
    h.zahl(3)


def plan(h, s):
    gitter(h, {"D": (-2, 3)})
    h.weiter()
    waehle(h, "C minus B", falsch=False)
    h.weiter()
    h.zahl("(2|3)")
    h.soll("Setze ihn jetzt an A an" in h.text(".ma-echo"), "kein eigener Tipp zum Pfeil")
    h.schau("Pfeil statt Punkt")
    h.zahl("(-1|5)")
    h.weiter()
    gitter(h, {"M": (1, 0)})


def latten(h, s):
    for i, (n, *W) in enumerate((("Rechteck", 0, 0, 1), ("Quadrat", 0, 0, 0), ("Raute", 1, 0, 0), ("Drachenviereck", 1, 1, 0), ("allgemeines Viereck", 1, 1, 1), ("gleichschenkliges Trapez", 0, 2, 1))):
        for k, w in zip(("lang", "kreuz", "winkel"), W):
            h.klick(f"[data-k='{k}'][data-i='{w}']")
        h.soll(f"{n}." in h.text(".mg-sagt"), f"{W}: {h.text('.mg-sagt')} statt {n}")
        h.schau(n)
    h.soll(h.g.locator(F + ".mg-auftrag .ja").count() == 5, "nicht alle fünf erledigt")
    h.weiter()
    mehrfach(h, (0, 1), (0, 1, 2))
    h.weiter()
    waehle(h, "Die Latten dürfen verschieden")


WERKE = {
    "d8-stangen": stangen,
    "d8-leiter": leiter,
    "d8-schablone": schablone,
    "d8-funk": funk,
    "d8-zirkel": zirkel_,
    "d8-kran": kran,
    "d8-see": see,
    "d8-peilung": peilung,
    "d8-pendel": pendel,
    "v8-rahmen": rahmen,
    "v8-rampe": rampe,
    "v8-box": box,
    "v8-drache": drache,
    "v8-schere": schere,
    "v8-plan": plan,
    "v8-latten": latten,
}


los(
    {
        "thema": "dv8",
        "adresse": "8-ii-dv8",
        "ort": "mathe8dv",
        "nr": 1,
        "gruppen": [8, 6],
        "stunden": 17,
        "erstes": "Traversen: stehen!",
        "zweites": "die Boxentürme",
        "voll": "Vorhang auf!",
        "abschnitte": (1, 9),  # Dreiecke, Vierecke
        "texte": 15,
    },
    WERKE,
)

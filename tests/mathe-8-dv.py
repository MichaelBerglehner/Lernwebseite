"""Mathematik, Klasse 8 II/III, „Dreiecke und Vierecke“: spielt alle fertigen Kacheln durch, jede Aufgabe zuerst mit einem
Fehler, dann richtig. Dazu die Übersicht mit der Bühne, die Sterne und das Merken im Browser. Bei jedem Zwischenstand wird
geprüft, ob alles auf den Bildschirm passt. Die Aufgaben selbst rechnet mathe-uebungen-8.js nach.

python3 tests/mathe-8-dv.py                   alles auf einem Laptop (1366x768)
python3 tests/mathe-8-dv.py 1180x820          Tablet
python3 tests/mathe-8-dv.py 2 5-2             nur diese Kacheln (Nummer aus der Adresse, 5 ist 1.5), 5-2 nur die 2. Stunde
python3 tests/mathe-8-dv.py 2 bilder          dazu Bilder von jedem Zwischenstand in /tmp/w/mathe8
python3 tests/mathe-8-dv.py texte             keine Kachel, nur die Rechnungen in den Texten und die Übersicht
python3 tests/mathe-8-dv.py 2 safari          rechnet wie ältere Safari-Versionen: Stimmt die Stelle unter dem Finger?
"""

import json
import math
import os
import re
import sys

from playwright.sync_api import sync_playwright

from mathe_hand import *

WAS = sys.argv[1:]
B, H = next((map(int, x.split("x")) for x in WAS if re.fullmatch(r"\d+x\d+", x)), (1366, 768))
NUR = [x for x in WAS if re.fullmatch(r"\d+(-\d+)?", x)]
TEXTE = "texte" in WAS
ORT = "/tmp/w/mathe8/"
os.makedirs(ORT, exist_ok=True)


# ---------- Handgriffe in den Werkstätten ----------
def waehle(h, richtig, falsch=True, platz=""):
    """Eine Antwort mit diesem Anfang antippen, vorher eine falsche"""
    K = h.g.locator(F + f"{platz} .ma-wahl button")
    T = [t.replace("\u00a0", " ") for t in K.all_inner_texts()]
    r = next((i for i, t in enumerate(T) if t.startswith(richtig)), None)
    h.soll(r is not None, f"Antwort „{richtig}“ fehlt in {T}")
    if r is None:
        return
    if falsch:
        K.nth(1 if r == 0 else 0).click()
        h.soll(h.g.locator(F + ".ma-hinweis.falsch").count() == 1, f"falsche Antwort statt „{richtig}“ zählt")
        h.schau(f"{richtig[:20]} falsch")
    K.nth(r).click()
    h.schau(richtig[:20])


def regler(h, wert, i=0):
    """Schieberegler auf einen Wert stellen"""
    h.g.evaluate(
        """([s, i, w]) => {
          const r = document.querySelectorAll(s)[i];
          r.value = w;
          r.dispatchEvent(new Event("input", { bubbles: true }));
          r.dispatchEvent(new Event("change", { bubbles: true }));
        }""",
        [F + ".mg-regler input", i, wert],
    )
    h.g.wait_for_timeout(40)


def knoepfe(h):
    """Die Knöpfe − und + an jedem Schieberegler: einen Schritt vor und wieder zurück"""
    R = h.g.locator(F + ".mg-regler")
    for i in range(R.count()):
        r = R.nth(i)
        if r.locator("input").is_disabled():
            continue
        wert = lambda: float(r.locator("input").input_value())
        v, schritt = wert(), float(r.locator("input").get_attribute("step"))
        r.locator("button").nth(1).click()
        h.soll(abs(wert() - v - schritt) < 0.001, f"Knopf + am Regler {i + 1}: {v} wird zu {wert()}")
        r.locator("button").nth(0).click()
        h.soll(abs(wert() - v) < 0.001, f"Knopf − am Regler {i + 1}: {wert()} statt {v}")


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
def mehrfach(h, falsch, richtig):
    """Mehrere Antworten antippen, zuerst die falschen, dann die richtigen Nummern"""
    K = h.g.locator(F + ".ma-antwort [data-i]")
    for i, L in enumerate((falsch, richtig)):
        for j in range(K.count()):
            if (K.nth(j).get_attribute("aria-pressed") == "true") != (j in L):
                K.nth(j).click()
        h.klick(".ma-antwort button[type=submit]")
        if not i:
            h.soll(h.g.locator(F + ".ma-hinweis.falsch").count() == 1, f"Auswahl {L} zählt")
            h.schau("Auswahl falsch")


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
    "kette": kette,
}


def entdecken(h, s):
    h.schau("Anfang")
    h.soll(not h.bereit(), "schon gelöst")
    h.g.locator(F + ".hilfe").click()
    h.schau("Hilfe")
    WERKE[s["was"]](h, s)
    h.soll(h.bereit(), "Pfeil nicht bereit")
    h.schau("Ende")


# ---------- Übersicht: Kacheln, Bühne, Sterne, Merken ----------
def uebersicht(h, K):
    g = h.g
    h.wo = "Übersicht"

    def auf(hash="#8-ii-dv8"):
        g.goto("about:blank")
        g.goto(SEITE_M + hash)
        g.locator(".mb-bild").wait_for()

    auf()
    g.evaluate("localStorage.clear()")
    auf()
    h.soll(len(K) == 14, f"{len(K)} Kacheln statt 14")
    h.soll(sum(len(k["stunden"]) if "stunden" in k else k["lehrer"].get("std", 1) for k in K) == 17, "nicht 17 Stunden")
    T = g.locator(".themen li h3").all_inner_texts()
    h.soll(T == [re.sub(r"<[^>]*>", "", k["titel"]) for k in K], f"Kacheln: {T}")
    h.soll([t.split(" ")[0] for t in T] == [f"1.{i}" for i in range(1, 15)], "falsche Nummern")
    h.soll(g.locator(".themen").count() == 2 and g.locator(".themen").first.locator("li").count() == 8, "Gruppen stimmen nicht")
    h.soll(g.locator(".themen .bald").count() == sum(not fertig(k) for k in K), "offene Kacheln ohne Inhalt")
    h.soll(g.locator(".mb-bild img").count() == 15 and g.locator(".mb-bild .da").count() == 0, "Bühne am Anfang nicht leer")
    # Jedes Bild einmal laden, auch wenn es weiter unten steht und deshalb noch wartet
    fehlt = g.evaluate("""Promise.all([...document.querySelectorAll(".mb-bild img, .themen img")].map(b => new Promise(ja => {
      const i = new Image();
      i.onload = () => ja("");
      i.onerror = () => ja(b.src);
      i.src = b.src;
    }))).then(L => L.filter(Boolean))""")
    h.soll(not fehlt, f"Bilder fehlen: {fehlt}")
    h.soll(g.evaluate("document.documentElement.scrollWidth <= innerWidth"), "zu breit")
    # Der Knopf „Als Nächstes“ führt zur ersten Übung
    g.locator(".mb-stand a").click()
    g.wait_for_timeout(100)
    erste = next(s for s in stunden(K[0])[0]["schritte"] if s["art"] == "training")
    h.soll(h.text("h2") == erste["titel"], f"„Als Nächstes“ führt zu {h.text('h2')}")
    auf()

    # Jede Stunde hat ihren Knopf, und er führt zu ihr
    for i, k in enumerate(K):
        for j, st in enumerate(k.get("stunden", [])):
            auf()
            g.locator(".themen li").nth(i).locator(".mr-stunden a").nth(j).click()
            g.wait_for_timeout(80)
            h.soll(h.text("h2") == f"{j + 1}. Stunde: {st['titel']}", f"{k['titel']}: Knopf {j + 1} führt zu {h.text('h2')}")

    # Eine Kachel ohne Inhalt führt zurück zur Übersicht
    bald = [i for i, k in enumerate(K, 1) if not fertig(k)]
    if bald:
        auf(f"#8-ii-dv8-{bald[0]}")
        h.soll(g.evaluate("location.hash") == "#8-ii-dv8", "leere Kachel geht auf")

    # Mit jedem Stern wächst die Bühne. Ohne Häkchen ist nach dem Neuladen alles weg, mit Häkchen bleibt es
    alle = lambda ks: [s["was"] for k in ks for st in stunden(k) for s in st["schritte"] if s["art"] == "training"]
    setze = """([L, n]) => {
      L.forEach(id => (TRAINING.stand[id] = [n, 0, 0].map(x => Math.min(x, TRAINING.zielVon(id)))));
      dispatchEvent(new Event("uebung"));
    }"""
    auf()
    g.evaluate(setze, [alle(K[:1]), 9])
    g.evaluate("location.hash = '#8-ii-dv8-1/ende'")
    g.wait_for_timeout(100)
    h.soll("Traversen: stehen!" in h.text(".mb-neu"), f"letzte Seite: {h.text('.mb-neu')}")
    g.evaluate("location.hash = '#8-ii-dv8'")
    g.wait_for_timeout(100)
    h.soll(g.locator(".mb-bild .da").count() == 1, "erster Teil steht nicht")
    h.soll("1 von 14" in g.locator(".mb-stand").inner_text(), "falsch gezählt")
    h.soll("die Boxentürme" in g.locator(".mb-stand").inner_text(), "nächster Teil fehlt")
    h.soll(g.evaluate("localStorage.length") == 0, "ohne Häkchen gespeichert")
    auf()
    h.soll(g.locator(".mb-bild .da").count() == 0, "Sterne ohne Häkchen gemerkt")
    g.locator(".li-merk input").check()
    fertige = [k for k in K if fertig(k)]
    g.evaluate(setze, [alle(fertige), 9])
    auf()
    d = json.loads(g.evaluate("localStorage.mathe8dv"))
    h.soll(set(d) == {"stand"} and set(d["stand"]) == set(alle(fertige)), f"gespeichert: {list(d)}")
    h.soll(g.evaluate("Object.keys(localStorage).join()") == "mathe8dv", "anderer Name im Browser")
    h.soll(g.locator(".mb-bild .da").count() == len(fertige), f"{g.locator('.mb-bild .da').count()} von {len(fertige)} Teilen stehen")
    if len(fertige) == 14:
        h.soll("Vorhang auf!" in g.locator(".mb-stand").inner_text(), "kein Lob am Ende")
    g.locator(".mr-neu").click()
    g.locator(".mr-neu").click()
    g.wait_for_timeout(400)
    g.locator(".mb-bild").wait_for()
    h.soll(g.locator(".mb-bild .da").count() == 0 and not g.evaluate("localStorage.mathe8dv"), "„Neu anfangen“ löscht nicht alles")

    # Die Dateien kommen erst, wenn jemand den Lernbereich öffnet. Andere Klassen sehen die alten Figuren
    g.goto("about:blank")
    g.goto(SEITE_M + "#8")
    g.wait_for_timeout(200)
    h.soll(g.evaluate("typeof BRETT") == "undefined", "Zeichenbrett ist schon vorher geladen")
    g.goto(SEITE_M + "#5-nat-2/2")
    g.wait_for_timeout(300)
    h.soll("buehne" not in (g.locator(F + "img").first.get_attribute("src") or ""), "Klasse 5 zeigt Bilder von Klasse 8")


with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--allow-file-access-from-files"])
    g = b.new_page(viewport={"width": B, "height": H}, reduced_motion="reduce")
    g.route("https://**", lambda r: r.abort())
    if "safari" in WAS:
        g.add_init_script(SAFARI)
    g.set_default_timeout(4000)
    h = Hand(g, "8-ii-dv8", [], ORT if "bilder" in WAS else "")
    h.abschnitte = (1, 9)  # Dreiecke, Vierecke
    g.on("pageerror", lambda e: h.fehler.append(f"{h.wo}: {e}"))
    g.goto(SEITE_M + "#8-ii-dv8")
    g.locator(".mb-bild").wait_for()
    h.alle = json.loads(g.evaluate("JSON.stringify(THEMEN.dv8.kapitel)"))
    if not NUR:
        rechnungen(h, h.alle, mindestens=15)
        uebersicht(h, h.alle)
    if not TEXTE:
        spiele(h, {**ARTEN, "entdecken": entdecken}, NUR)
    b.close()
    sys.exit(bericht(h, f"{B}x{H}"))

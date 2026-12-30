"""Modul 2.4.1 (Die Murmelbahn): spielt alle Spiele mit der Maus durch, zuerst mit Fehlern, dann richtig. Danach sind
die Körper, die Zeichnungen und die Übersicht mit der rollenden Murmel dran. Dauert etwa drei Minuten.

python3 tests/modul-2-4-1.py             alles
python3 tests/modul-2-4-1.py 4 7         nur die Spiele in Stunde 4 und 7
python3 tests/modul-2-4-1.py bahn        nur Übersicht, Code und Meisterbrief
python3 tests/modul-2-4-1.py koerper     nur der Rechenkern: Ecken, Kanten, Flächen, Rauminhalt
python3 tests/modul-2-4-1.py druck       nur die Dateien für den 3D-Drucker und die Seite murmelbahn.html
python3 tests/modul-2-4-1.py bilder 4    dazu nach jedem Spiel ein Bild in /tmp/w/murmelbahn
python3 tests/modul-2-4-1.py texte 4     dazu alle Meldungen
python3 tests/modul-2-4-1.py 1024x690 4  anderer Bildschirm
"""

import os
import re
import struct
import subprocess
import sys
import zipfile
from xml.etree import ElementTree

from playwright.sync_api import sync_playwright

from seite import *

WAS = sys.argv[1:]
BILDER, TEXTE = "bilder" in WAS, "texte" in WAS
B, H = next((map(int, w.split("x")) for w in WAS if re.fullmatch(r"\d+x\d+", w)), (1366, 620))
STUNDEN = [int(x) for x in WAS if x.isdigit()] or (
    [] if {"bahn", "koerper", "druck"} & set(WAS) else list(range(1, 15))
)
AUS = "/tmp/w/murmelbahn/"
FEHLER = []
F = ".folie:not([hidden]) "


def pruef(name, ist, soll=True):
    ok = ist == soll
    if not ok:
        FEHLER.append(name)
    print(("ok      " if ok else "FALSCH  ") + name + ("" if ok else f": {ist!r} statt {soll!r}"), flush=True)


def neue_seite(b, breite=B, hoehe=H):
    s = b.new_page(viewport={"width": breite, "height": hoehe})
    s.on("pageerror", lambda e: FEHLER.append(str(e)) or print("FEHLER  ", e))
    s.on("response", lambda r: r.status >= 400 and (FEHLER.append(r.url) or print("FEHLT   ", r.url)))
    return s


# ================= Rechenkern =================
KOERPER = """
const K = require(process.argv[1] + "js/zeichnen/koerper.js");
const q = (B, H, T, ...weg) => ({ da: [["q", 0, B, 0, T, 0, H]], weg });
const L = {
  Quader: [q(60, 40, 30), 8, 12, 6, 72000],
  Stufe: [q(60, 40, 30, ["q", 40, 60, 0, 30, 20, 40]), 12, 18, 8, 60000],
  Nut: [q(60, 40, 30, ["q", 20, 40, 0, 30, 20, 40]), 16, 24, 10, 60000],
  Durchbruch: [q(60, 40, 30, ["q", 20, 40, 0, 30, 10, 20]), 16, 24, 10, 66000],
  Abschrägung: [q(60, 40, 30, ["v", [[60, 40], [60, 20], [40, 40]], 0, 30]), 10, 15, 7, 66000],
  Dach: [{ da: [["v", [[0, 0], [50, 0], [25, 40]], 0, 60]] }, 6, 9, 5, 60000],
  Pyramide: [{ da: [["s", [[0, 0], [50, 0], [50, 50], [0, 50]], 0, [25, 25, 60]]] }, 5, 8, 5, 50000],
  "Zwei Klötze": [{ da: [["q", 0, 60, 0, 40, 0, 20], ["q", 0, 30, 0, 40, 20, 40]] }, 12, 18, 8, 72000],
};
console.log(JSON.stringify(Object.entries(L).map(([n, [k, ...soll]]) => {
  const b = K.baue(k), z = K.zaehle(b);
  return [n, [z.ecken, z.kanten, z.flaechen, Math.round(K.volumen(b))], soll];
})));
"""


def koerper():
    import json

    aus = subprocess.run(["node", "-e", KOERPER, SEITE], capture_output=True, text=True, check=True)
    for name, ist, soll in json.loads(aus.stdout):
        pruef("Körper " + name, ist, soll)


# ================= Spiele =================
class Spiel:
    def __init__(self, s, d):
        self.s, self.d, self.M = s, d, []

    def q(self, was):
        return self.s.locator(F + was)

    def satz(self):
        t = self.q(".sp-fuss .satz").first.inner_text()
        self.M.append(t)
        zu = self.s.evaluate(
            "() => { const f = document.querySelector('.folie:not([hidden]) .feld'); return f.scrollHeight - f.clientHeight }"
        )
        if zu > 1:
            self.M.append(f"ZU HOCH um {zu}: {t}")
        return t

    def weiter(self):
        w = self.q(".sp-fuss .weiter")
        if w.count():
            w.click()

    def zieh(self, P):
        m = self.s.mouse
        m.move(*P[0])
        m.down()
        for p in P[1:]:
            m.move(*p)
        m.up()

    def ort(self, svg, x, y):
        """Punkt der Zeichnung → Stelle auf dem Bildschirm"""
        return self.s.evaluate(
            "([w, x, y]) => { const p = new DOMPoint(x, y).matrixTransform(document.querySelector(w).getScreenCTM()); return [p.x, p.y] }",
            [F + svg, x, y],
        )

    # ---------- die einzelnen Spiele ----------
    def vormachen(self):
        while "Nächster" in self.q(".vorw").inner_text():
            self.q(".vorw").click()
        self.q(".rueckw").click()
        self.q(".vorw").click()

    def drehteller(self):
        d = self.d
        for i in range(len(d["teile"])):
            self.q(f".w24-dt-wahl [data-i='{i}']").click()
            self.satz()
        r = self.q(".w24-dreh-bild").bounding_box()
        x, y = r["x"] + r["width"] / 2, r["y"] + r["height"] / 2
        self.zieh([(x, y), (x + 60, y + 10), (x + 120, y - 20)])
        for b in range(4):
            self.q(".w24-blicke button").nth(b).click()
        if not d.get("quiz"):
            return
        self.weiter()
        for f in d["quiz"]:
            self.q(f".w24-dt-wahl [data-i='{(f['soll'] + 1) % 4}']").click()
            self.satz()
            self.q(f".w24-dt-wahl [data-i='{f['soll']}']").click()
            self.satz()
            self.weiter()

    def freihand(self):
        import math

        self.zieh([self.ort(".w24-fh svg", 50, 20), self.ort(".w24-fh svg", 90, 30)])
        self.satz()
        for r in self.d["runden"]:
            if r == "murmel":
                P = [
                    self.ort(".w24-fh svg", 300 + 90 * math.cos(w / 12), 150 + 90 * math.sin(w / 12)) for w in range(78)
                ]
            else:
                x1, y1, x2, y2 = r
                P = [
                    self.ort(".w24-fh svg", x1 + (x2 - x1) * i / 20, y1 + (y2 - y1) * i / 20 + math.sin(i) * 1.5)
                    for i in range(21)
                ]
            self.zieh(P)
            self.satz()
            self.weiter()

    def augenmass(self):
        for r in self.d["runden"]:
            g = self.q(".griff circle").first.bounding_box()
            self.zieh([(g["x"] + 9, g["y"] + 9), (g["x"] + 30, g["y"] + 12)])
            self.weiter()  # Fertig
            self.satz()
            self.weiter()

    def linien(self):
        for f in self.d["fragen"]:
            falsch = next(a for a in ("voll", "duenn", "strich", "punkt") if a != f["soll"])
            self.q(f"[data-a={falsch}]").click()
            self.satz()
            self.q(f"[data-a={f['soll']}]").click()
            self.satz()
            self.weiter()

    def passend(self):
        for r in self.d["runden"]:
            eins = len(r["soll"]) == 1 and not r.get("mehrere")
            for i in [i for i in range(len(r["bilder"])) if i not in r["soll"]][:2]:
                self.q(f"[data-i='{i}']").click()
                if eins:
                    self.satz()
                else:
                    self.q(".pr").click()
                    self.satz()
                    self.q(f"[data-i='{i}']").click()
            for i in r["soll"]:
                self.q(f"[data-i='{i}']").click()
                if not eins and i != r["soll"][-1]:
                    self.q(".pr").click()
                    self.satz()
            if not eins:
                self.q(".pr").click()
            self.satz()
            self.weiter()

    def zaehlwerk(self):
        for r in self.d["runden"]:
            self.q(".pr").click()
            self.satz()
            for i, z in enumerate(r["soll"]):
                for _ in range(z):
                    self.q(f"[data-i='{i}'] [data-v='1']").click()
            self.q(".pr").click()
            self.satz()
            self.weiter()

    def saege(self):
        for r in self.d["runden"]:
            self.q(".pr").click()
            self.satz()
            for s in r["soll"]:
                self.q(f"[data-neu={s['art']}]").click()
                self.q(".pr").click()
                self.satz()
                if not self.q(".pr").count():
                    break  # hat mit den ersten Werten schon gepasst
                for f, w in s.items():
                    if f == "art":
                        continue
                    if f == "seite":
                        self.q(f"[data-f=seite][data-v={w}]").click()
                        continue
                    for _ in range(30):
                        ist = int(self.q(f".w24-sg-felder div:has([data-f={f}]) output").inner_text())
                        if ist == w:
                            break
                        self.q(f"[data-f={f}][data-v='{5 if ist < w else -5}']").click()
                # Eine Grenze kann ein früheres Feld verschoben haben
                for f in ("ab", "unten"):
                    if f in s:
                        for _ in range(30):
                            ist = int(self.q(f".w24-sg-felder div:has([data-f={f}]) output").inner_text())
                            if ist == s[f]:
                                break
                            self.q(f"[data-f={f}][data-v='{5 if ist < s[f] else -5}']").click()
            if self.q(".pr").count():
                self.q(".pr").click()
            self.satz()
            self.weiter()

    def koerperpass(self):
        for n, r in enumerate(self.d["runden"]):
            self.q(".pr").click()
            self.satz()
            z = self.s.evaluate("k => KOERPER.zaehle(BLATT.hol(k))", r["k"])
            for f in ("ecken", "kanten", "flaechen"):
                self.q(f"[data-f={f}]").fill("3")
            self.q("select").select_option(self.d["namen"][-1])
            self.q(".pr").click()
            self.satz()
            self.q("select").select_option(r["name"])
            for f in ("ecken", "kanten", "flaechen"):
                self.q(f"[data-f={f}]").fill(str(z[f]))
            self.q(".pr").click()
            self.satz()
            self.weiter()

    def diktat(self):
        for i in range(len(self.d["karten"])):
            self.q(f"[data-i='{i}']").click()
            self.q(".auf").click()
            assert self.q(".w24-di-karte svg").count()
        self.q(".zu").click()

    def kontrollmass(self):
        def ein(w):
            self.q(".sp-ein input").fill(str(w))
            self.q(".sp-ein button").click()
            return self.satz()

        for w in (12, 500, 501):
            t = ein(w)
        soll = float(re.search(r"Richtig wären (\d+) mm", t)[1])
        ein(soll / 10)
        ein(soll)

    def klappkiste(self):
        self.q("[data-t='1']").click()
        self.s.wait_for_timeout(1000)
        self.satz()
        self.q("[data-t='2']").click()
        self.s.wait_for_timeout(1300)
        self.satz()

    def ansichten(self):
        for r in self.d["runden"]:
            for i, a in enumerate(("va", "sa", "ds")):
                self.q(f".w24-an-karten [data-i='{i}']").click()
                self.q(f"[data-platz={a}]").click()
            self.satz()
            for _ in range(5):
                if "richtig" in self.s.evaluate(
                    f"() => {{ const e = document.querySelector('{F}.wz'); return e.w24zeig() }}"
                ):
                    self.s.wait_for_timeout(450)
                if self.q(".sp-fuss .satz.ja").count():
                    break
            self.satz()
            self.weiter()

    def fehler(self):
        for r in self.d["runden"]:
            for i in range(len(r["falsch"])):
                self.s.evaluate(f"() => document.querySelector('{F}.wz').w24zeig()")
                p = self.s.evaluate(
                    "w => { const e = [...document.querySelectorAll(w)].find(e => e.getAttribute('stroke') == '#ffd21f'); const l = e.getTotalLength(), m = e.getPointAtLength(l / 2), c = e.getScreenCTM(); const q = new DOMPoint(m.x, m.y).matrixTransform(c); return [q.x, q.y] }",
                    F + ".w24-fe-blatt path",
                )
                self.s.mouse.click(*p)
                self.satz()
            self.weiter()

    def wuerfelbau(self):
        for r in self.d["runden"]:
            for z, reihe in enumerate(r["plan"]):
                for x, h in enumerate(reihe):
                    for _ in range(int(h)):
                        self.q(f"[data-z='{z}'][data-x='{x}']").click()
                self.satz()
            self.weiter()

    def raster(self):
        for r in self.d["runden"]:
            self.q(".pr").click()
            self.satz()
            # Eine falsche Linie zeichnen, prüfen und wieder rückgängig machen
            k = self.q(".w24-ra-blatt svg").bounding_box()
            self.zieh([(k["x"] + k["width"] * 0.3, k["y"] + 18), (k["x"] + k["width"] * 0.45, k["y"] + 18)])
            self.q(".pr").click()
            self.satz()
            self.q(".zur").click()
            for _ in range(40):
                t = self.s.evaluate(f"() => document.querySelector('{F}.w24-ra').hilf()")
                if "Alles stimmt" in t or "stimmt schon" in t:
                    break
                a = {"Verdeckt": "strich", "Symmetrie": "punkt"}.get((re.findall("„(.*?)“", t) or [""])[0], "voll")
                self.q(f"[data-a={a}]").click()
                self.s.evaluate(f"() => document.querySelector('{F}.w24-ra').hilf()")
                P = self.s.evaluate(
                    "w => { const e = document.querySelector(w), c = e.getScreenCTM(); return [0, e.getTotalLength()].map(l => { const p = e.getPointAtLength(l), q = new DOMPoint(p.x, p.y).matrixTransform(c); return [q.x, q.y] }) }",
                    F + ".blink",
                )
                self.zieh(P)
            self.q(".pr").click()
            self.satz()
            self.weiter()


# Spiele aus anderen Modulen löst dieses Programm im Browser
def fremd(s, name, d):
    def lade(datei):
        t = open(SEITE + "tests/" + datei, encoding="utf-8").read().split("\n")
        while t[0].startswith("//"):
            t.pop(0)
        return "\n".join(t)

    s.evaluate(
        f"void (window.LOESE_DATEIEN={lade('loese-dateien.js')}, window.LOESE18={lade('loese-1-8.js')}, window.LOESE17={lade('loese-1-7.js')}, window.TEST17=window.TEST17||{{}})"
    )
    wer = "LOESE17" if name in ("reihe", "entdecke") else "LOESE18"
    return s.evaluate(f"d => window.{wer}(d)", [name, d])


def spiele(b):
    s = neue_seite(b)
    s.goto(BASIS + "informatik.html")
    for k in STUNDEN:
        S = s.evaluate(
            f"JSON.parse(JSON.stringify(THEMEN.i241.kapitel[{k - 1}].schritte.map((x,i)=>[i+1,x.art,x.name,x.titel,x.daten]).filter(x=>x[1]=='spiel'||x[1]=='werkzeug')))"
        )
        for nr, art, name, titel, d in S:
            s.goto("about:blank")
            s.goto(BASIS + f"informatik.html#8-i-i241-{k}/{nr}")
            s.wait_for_timeout(260)
            wo = f"{k}/{nr} {name}: {titel}"
            sp = Spiel(s, d)
            try:
                if hasattr(sp, name):
                    getattr(sp, name)()
                else:
                    sp.M = fremd(s, name, d)
            except Exception as e:
                FEHLER.append(wo)
                print("FALSCH  ", wo, str(e).split("\n")[0][:300])
                s.screenshot(path=f"{AUS}fehler-{k:02}-{nr:02}.png")
                continue
            s.wait_for_timeout(80)
            if art == "spiel":
                pruef(wo, s.evaluate("document.querySelector('.vor').classList.contains('bereit')"))
            else:
                print("ok      " + wo)
            leer = [m for m in sp.M if "undefined" in m or "NaN" in m or "[object" in m or not m.strip()]
            if leer:
                pruef(wo + ": Meldungen", leer, [])
            lang = [m for m in sp.M if m.startswith("ZU HOCH")]
            if lang:
                pruef(wo + ": passt auf die Seite", lang[:3], [])
            if TEXTE:
                print("\n".join("           " + m.replace("\n", " ") for m in sp.M))
            if BILDER:
                s.screenshot(path=f"{AUS}{k:02}-{nr:02}-{name}.png")
    s.close()


# ================= Übersicht =================
def bahn(b):
    s = neue_seite(b, 1366, 1000)

    def stand(fertig):
        s.goto(BASIS + "informatik.html")
        s.evaluate(
            "f => localStorage.setItem('murmelbahn241', JSON.stringify({ fertig: f }))",
            [i + 1 in fertig for i in range(14)],
        )
        s.goto("about:blank")
        s.goto(BASIS + "informatik.html#8-i-i241")
        s.wait_for_timeout(500)

    def rolle():
        s.locator(".mb-los").click()
        s.wait_for_function("() => document.querySelector('.mb-ruf').textContent.trim()", timeout=25000)
        return s.locator(".mb-ruf").inner_text()

    stand([])
    pruef("Bahn leer: 14 Teile", s.locator(".mb-szene a").count(), 14)
    pruef("Bahn leer: nichts gebaut", s.locator(".mb-szene a.da").count(), 0)
    pruef("Bahn leer: Murmel los", "Startrampe" in rolle())
    for fertig, wort in (([1, 2, 3], "Rinne"), ([1, 2, 3, 4, 5, 6], "Startklotz"), ([1, 2, 3, 4, 5, 6, 7], "Weiche")):
        stand(fertig)
        t = rolle()
        pruef(f"Bahn mit {len(fertig)} Teilen", "Platsch" in t and wort in t)
        pruef("  Knopf für den Meisterbrief", s.locator(".ge-druck").count(), 0)
    stand([1, 2, 4, 5, 6, 8, 9, 10, 12, 14])
    pruef("Bahn mit 10 Teilen und 4 Baumstämmen", "im Ziel" in (t := rolle()) and "Baumstämme" in t)
    pruef("  Knopf für den Meisterbrief", s.locator(".ge-druck").count(), 1)
    stand(range(1, 15))
    pruef("Bahn mit allen Teilen", "im Ziel" in (t := rolle()) and "Baum" not in t)
    s.locator(".ge-druck").click()
    pruef("Meisterbrief geht auf", s.locator(".ge-dialog[open] h2").inner_text(), "Meisterbrief")
    s.close()


# ================= Dateien für den 3D-Drucker =================
# Breite, Höhe und Tiefe in mm, Rauminhalt in mm³. Alles von Hand aus den Maßen auf den Zeichenblättern gerechnet.
DRUCK = {
    "03-wegweiser": (90, 50, 5, (65 * 50 + 25 * 50 / 2 - 10 * 30) * 5),
    "04-stufe": (60, 40, 40, 96000 - 25 * 20 * 40),
    "04-nut": (60, 40, 40, 96000 - 20 * 15 * 40),
    "04-durchbruch": (60, 40, 40, 96000 - 20 * 20 * 40),
    "04-abschraegung": (60, 40, 40, 96000 - 30 * 25 / 2 * 40),
    "05-karte-1": (60, 40, 10, (60 * 40 - 20 * 15) * 10),
    "05-karte-2": (50, 50, 10, (50 * 50 - 20 * 25) * 10),
    "05-karte-3": (70, 40, 10, (70 * 40 - 20 * 10 - 20 * 20 / 2) * 10),
    "05-karte-4": (60, 50, 10, (60 * 50 - 15 * 20 - 20 * 15) * 10),
    "05-karte-5": (80, 50, 10, (80 * 50 - 2 * 20 * 20 / 2 - 20 * 15) * 10),
    "05-karte-6": (80, 50, 10, (80 * 50 - 20 * 25 - 15 * 10 - 20 * 10) * 10),
    "06-saeule": (40, 60, 30, 72000),
    "06-dach": (50, 40, 60, 60000),
    "07-startklotz": (60, 30, 40, 72000),
    "08-weiche": (70, 40, 50, 140000 - 20 * 20 * 50 - 20 * 10 * 50),
    "09-bruecke": (80, 40, 50, 160000 - 30 * 25 * 50),
    "11-tribuene": (60, 45, 40, (15 + 30 + 45) * 20 * 40),
    "12-geheimgang": (60, 40, 40, 96000 - 20 * 15 * 40 - 60 * 10 * 10),
    "13-walburgas-tor": (60, 40, 40, 96000 - 20 * 20 * 40 - 20 * 20 / 2 * 40),
    "14-schluesselanhaenger": (40, 40, 5, (40 * 25 + 40 * 15 / 2 - 10 * 15 - 10 * 5) * 5),
}
SAETZE = {"zeichenbrett": "03 06 07 08 09 11 12 13", "veraenderungen": "04", "geheimkarten": "05"}


def netz(T):
    """[Breite, Höhe, Tiefe, Rauminhalt] eines Netzes aus Dreiecken, None bei einer Lücke"""
    T = [tuple(tuple(round(x, 3) for x in p) for p in t) for t in T]
    K = [(t[i], t[(i + 1) % 3]) for t in T for i in range(3)]
    if len(set(K)) != len(K) or {(b, a) for a, b in K} != set(K):
        return None
    g = [max(p[i] for t in T for p in t) - min(p[i] for t in T for p in t) for i in range(3)]
    v = sum(
        a[0] * (b[1] * c[2] - b[2] * c[1]) + a[1] * (b[2] * c[0] - b[0] * c[2]) + a[2] * (b[0] * c[1] - b[1] * c[0])
        for a, b, c in T
    )
    return [round(x, 2) for x in g] + [round(v / 6)]


def stl(datei):
    b = open(datei, "rb").read()
    n = struct.unpack("<I", b[80:84])[0]
    assert len(b) == 84 + 50 * n, datei
    return [[struct.unpack("<3f", b[84 + 50 * i + 12 * j : 96 + 50 * i + 12 * j]) for j in (1, 2, 3)] for i in range(n)]


def dreimf(datei):
    """Teile auf der Druckplatte: [(Netz, Lage)]"""
    M = "{http://schemas.microsoft.com/3dmanufacturing/core/2015/02}"
    with zipfile.ZipFile(datei) as z:
        w = ElementTree.fromstring(z.read("3D/3dmodel.model"))
    pruef(f"  {os.path.basename(datei)}: Maße in Millimetern", w.get("unit"), "millimeter")
    O = {}
    for o in w.iter(M + "object"):
        E = [tuple(float(v.get(a)) for a in "xyz") for v in o.iter(M + "vertex")]
        O[o.get("id")] = [[E[int(t.get(f"v{i}"))] for i in (1, 2, 3)] for t in o.iter(M + "triangle")]
    return [(O[i.get("objectid")], [float(x) for x in i.get("transform").split()[9:]]) for i in w.iter(M + "item")]


def druck(b):
    ort = SEITE + "druckteile/murmelbahn/"
    for name, soll in DRUCK.items():
        T = stl(f"{ort}{name}.stl")
        pruef(f"Druckteil {name}", netz(T), [*soll[:3], round(soll[3])])
        pruef("  liegt auf der Platte", min(p[2] for t in T for p in t), 0.0)
    for satz, kapitel in SAETZE.items():
        L = dreimf(f"{ort}{satz}.3mf")
        soll = [[*v[:3], round(v[3])] for n, v in DRUCK.items() if n[:2] in kapitel.split()]
        pruef(f"Satz {satz}: alle Teile", sorted(netz(T) or [] for T, _ in L), sorted(soll))
        # Abstand der Teile auf der Platte
        R = [
            [(min(p[i] for t in T for p in t) + o[i], max(p[i] for t in T for p in t) + o[i]) for i in (0, 1)]
            for T, o in L
        ]
        eng = [
            1
            for i, a in enumerate(R)
            for c in R[:i]
            if all(a[k][0] < c[k][1] + 9.9 and c[k][0] < a[k][1] + 9.9 for k in (0, 1))
        ]
        pruef("  Abstand mindestens 10 mm", eng, [])
        pruef("  passt auf 256 × 256 mm", all(0 <= a and z <= 256 for r in R for a, z in r))
    F = [netz(stl(f"{ort}11-tribuene-farbe-{x}.stl")) for x in ("kern", "vorne", "links", "oben")]
    pruef(
        "Tribüne in Farbe: vier dichte Stücke, zusammen so groß wie die ganze",
        all(F) and abs(sum(f[3] for f in F) - 72000) < 3,
    )
    # Die Seite für Lehrkräfte: Jeder Link führt zu einer Datei, jedes Bild ist da
    s = neue_seite(b, 1366, 900)
    s.goto(BASIS + "murmelbahn.html")
    L = s.evaluate("[...document.querySelectorAll('main a, main img')].map(e => (e.href || e.src).split(/[?#]/)[0])")
    pruef("murmelbahn.html: alle Dateien da", [u for u in L if s.request.get(u).status != 200], [])
    D = {f for f in os.listdir(ort)}
    pruef("murmelbahn.html: jede Druckdatei ist verlinkt", sorted(D - {u.split("/")[-1] for u in L}), [])
    s.close()


if __name__ == "__main__":
    os.makedirs(AUS, exist_ok=True)
    BASIS = server()
    alles = not {"bahn", "koerper", "druck"} & set(WAS) and len(STUNDEN) == 14
    if alles or "koerper" in WAS:
        koerper()
    with sync_playwright() as p:
        b = p.chromium.launch(channel="chrome", args=["--no-sandbox", "--disable-background-networking"])
        if STUNDEN:
            spiele(b)
        if alles or "bahn" in WAS:
            bahn(b)
        if alles or "druck" in WAS:
            druck(b)
        b.close()
    print("\nAlles in Ordnung" if not FEHLER else f"\n{len(FEHLER)} Fehler:\n" + "\n".join(map(str, FEHLER)))
    sys.exit(bool(FEHLER))

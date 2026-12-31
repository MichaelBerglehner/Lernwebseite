"""Modul 2.4.2 (Filomena spinnt): spielt alle Spiele mit der Maus durch, zuerst mit Fehlern, dann richtig. Danach sind der
Rechenkern, der Modell-Check, die Werkbank, die Übersicht mit dem Rennen und die Druckdateien dran. Dauert etwa fünf Minuten.

python3 tests/modul-2-4-2.py             alles
python3 tests/modul-2-4-2.py 4 7         nur die Spiele in Stunde 4 und 7
python3 tests/modul-2-4-2.py teile       nur der Rechenkern: Rauminhalt aller Teile, keine Lücken im Netz
python3 tests/modul-2-4-2.py check       nur der Modell-Check mit richtigen und falschen Dateien
python3 tests/modul-2-4-2.py werkbank    nur „Ohne Konto bauen“
python3 tests/modul-2-4-2.py rennen      nur Übersicht, Murmelrennen und Diplom
python3 tests/modul-2-4-2.py druck       nur die Dateien für den 3D-Drucker und die Seite murmelrennen.html
python3 tests/modul-2-4-2.py bilder 4    dazu nach jedem Spiel ein Bild in /tmp/w/murmelrennen
python3 tests/modul-2-4-2.py texte 4     dazu alle Meldungen
python3 tests/modul-2-4-2.py 1024x690 4  anderer Bildschirm
"""

import json
import math
import os
import re
import struct
import sys
import zipfile
from xml.etree import ElementTree

from playwright.sync_api import sync_playwright

from seite import *

WAS = sys.argv[1:]
BILDER, TEXTE = "bilder" in WAS, "texte" in WAS
B, H = next((map(int, w.split("x")) for w in WAS if re.fullmatch(r"\d+x\d+", w)), (1366, 620))
TEIL = {"teile", "check", "werkbank", "rennen", "druck"} & set(WAS)
STUNDEN = [int(x) for x in WAS if x.isdigit()] or ([] if TEIL else list(range(1, 15)))
AUS = "/tmp/w/murmelrennen/"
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
# Von Hand ausgerechnet, in mm³. Runde Teile bestehen aus kurzen Strecken und sind deshalb ein klein wenig kleiner.
PI = math.pi
INHALT = {
    "startklotz": 60 * 30 * 40,
    "turm": 40 * 40 * 90,
    "pfeil": (35 * 14 + 30 * 25 / 2) * 4,
    "rampe": 60 * 25 / 2 * 30,
    "rinne": (24 * 12 - 18 * 9) * 80,
    "treppe": 6 * 15 * 15 * 50,
    "tor": 60 * 50 * 20 - 24 * 28 * 20 + 2 * 12 * 10 * 20,
    "torfenster": 51360 - 2 * 6 * 10 * 20,
    "pyramide": 40 * 40 * 45 / 3,
    "sockel": 30 / 3 * (1600 + 400 + 800),
    "obelisk": 20 * 20 * 50 + 400 * 15 / 3,
    "kegel": PI * 15**2 * 40 / 3,
    "huetchen": PI * 18**2 * 3 + PI * 37 / 3 * (12**2 + 12 * 3 + 3**2),
    "reifen": PI * (15**2 - 10**2) * 5,
    "murmel": 4 / 3 * PI * 8**3,
    "podest": 900 * (20 + 30 + 12),
    "siegerpyramide": 10 * (3600 + 1600 + 400),
    "startblock": 96 * 30 * 20 - 4 * PI * 81 / 2 * 30 - (4 - PI) * 25 * 20,
    "rohling": 60 * 60 * 4 + (60 * 60 - 54 * 54) * 8 - 2 * 20 * 3 * 8 + 2 * 17 * 12 / 2 * 8,
}


def teile(b):
    s = neue_seite(b)
    s.goto(BASIS + "informatik.html")
    L = s.evaluate("""() => Object.entries(THEMEN.i242.teile).map(([n, t]) => {
          const m = BAUEN.baue(t.plan);
          return [n, BAUEN.volumen(m), t.volumen ?? null, m.teile.length, BAUEN.luecken(BAUEN.dicht(m.flaechen))];
        })""")
    for n, v, genau, stueck, luecken in L:
        pruef(f"Teil {n}: ein Stück ohne Lücken", [stueck, luecken], [1, 0])
        if n in INHALT:
            pruef(f"  Rauminhalt {INHALT[n]:.0f} mm³", abs(v / INHALT[n] - 1) < 0.008)
            if genau:
                pruef("  Kontrollwert in der Aufgabe", abs(genau / INHALT[n] - 1) < 0.0001)
    pruef("Alle Teile mit bekanntem Rauminhalt dabei", sorted(set(INHALT) - {x[0] for x in L}), [])
    s.close()


# ================= Spiele =================
class Spiel:
    def __init__(self, s, d, k, nr):
        self.s, self.d, self.k, self.nr, self.M = s, d, k, nr, []

    def q(self, was):
        return self.s.locator(F + was)

    def zahl(self, was):
        return self.s.evaluate("w => document.querySelectorAll(w).length", F + was)

    def merke(self, t):
        self.M.append(t)
        zu = self.s.evaluate(
            "() => { const f = document.querySelector('.folie:not([hidden]) .feld'); return f.scrollHeight - f.clientHeight }"
        )
        if zu > 1:
            self.M.append(f"ZU HOCH um {zu}: {t}")
        return t

    def satz(self):
        return self.merke(self.q(".sp-fuss .satz").first.inner_text())

    def ergebnis(self):
        return self.merke(self.q(".f42-ergebnis").inner_text())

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

    def daten(self, js):
        """Etwas aus den Daten der Aufgabe ausrechnen. Darin sind auch Funktionen, die Python nicht sieht."""
        return self.s.evaluate(
            f"([k, n]) => {{ const d = THEMEN.i242.kapitel[k - 1].schritte[n - 1].daten; return ({js}) }}",
            [self.k, self.nr],
        )

    def stl(self, plan_js, art="", name="modell.stl"):
        """Baut im Browser eine STL-Datei und öffnet sie im Dateifeld. art verändert jeden Punkt p."""
        b = stl_bytes(
            self.s, f"(d => ({plan_js}))(THEMEN.i242.kapitel[{self.k - 1}].schritte[{self.nr - 1}].daten)", art
        )
        self.oeffne(name, b)

    def oeffne(self, name, b):
        self.q(".f42-datei input").set_input_files({"name": name, "mimeType": "model/stl", "buffer": b})

    # ---------- die einzelnen Spiele ----------
    def fliege(self):
        r = self.q("canvas").bounding_box()
        self.s.mouse.click(r["x"] + 15, r["y"] + r["height"] - 15)
        self.satz()
        self.zieh([(r["x"] + 200, r["y"] + 150), (r["x"] + 240, r["y"] + 160), (r["x"] + 330, r["y"] + 120)])
        self.q("canvas").focus()
        self.s.emulate_media(
            reduced_motion="reduce"
        )  # sonst dreht sich das Modell bei jedem Tastendruck langsam weiter
        for runde in self.d["runden"]:
            offen = len(runde["fliegen"])
            for taste in ["ArrowRight"] * 40 + ["ArrowDown"] * 14 + ["ArrowRight"] * 40 + ["ArrowUp"] * 30:
                self.s.keyboard.press("Enter")
                t = self.q(".sp-fuss .satz").first.inner_text()
                if "Erwischt" in t:
                    self.satz()
                    offen -= 1
                    if not offen:
                        break
                    continue
                self.s.keyboard.press(taste)
                self.s.wait_for_timeout(15)
            assert not offen, f"{offen} Fliegen nicht gefunden"
            self.weiter()
            self.q("canvas").focus()
        self.s.emulate_media(reduced_motion="no-preference")

    def bedienfeld(self):
        for o, *_ in self.d["fragen"]:
            falsch = next(a for a in ("skizze", "teile") if a != o)
            self.q(f".obf [data-o={falsch}]").click()
            self.satz()
            self.q(f".obf [data-o={o}]").click(position={"x": 12, "y": 9})
            self.satz()
            self.weiter()

    def skizzenprofi(self):
        for r in self.d["runden"]:
            # Eine blaue Linie lässt sich ziehen, eine schwarze nicht
            p = self.s.evaluate(
                "w => { const e = document.querySelector(w), m = e.getPointAtLength(e.getTotalLength() / 2), c = e.getScreenCTM(), q = new DOMPoint(m.x, m.y).matrixTransform(c); return [q.x, q.y] }",
                F + ".sk path.frei[data-l]",
            )
            vorher = self.q(".sk .flaeche").get_attribute("d")
            self.zieh([p, (p[0] + 9, p[1] + 9), (p[0] + 14, p[1] + 14)])
            assert self.q(".sk .flaeche").get_attribute("d") != vorher, "blaue Linie bewegt sich nicht"
            self.satz()
            for j in range(len(r["masse"])):
                if self.zahl(".sp-fuss .weiter") or self.zahl(".sk.ganz"):
                    break
                self.q(f".sk [data-m='{j}'] rect").click()
                if "Zu viel" in self.satz():
                    self.s.wait_for_timeout(1500)
            assert self.zahl(".sk.ganz"), "nicht alles schwarz"
            assert not self.zahl(".sk path.frei[data-l]"), "noch blaue Linien"
            self.weiter()

    def profilwahl(self):
        for r in self.d["runden"]:
            p = r["plan"][0]
            for falsch in [e for e in ("oben", "vorn", "rechts") if e != p["auf"]]:
                self.q(f"[data-w={falsch}]").click()
                self.satz()
            self.q(f"[data-w={p['auf']}]").click()
            self.satz()
            self.q(".f42-wahl button:not([data-w=ja])").first.click()
            self.satz()
            self.q("[data-w=ja]").click()
            self.satz()
            self.q(f"[data-w='{r['tiefen'][0]}']").click()
            self.satz()
            self.q(f"[data-w='{p['tiefe']}']").click()
            self.s.wait_for_function(
                "() => document.querySelector('.folie:not([hidden]) .sp-fuss .satz').classList.contains('ja')"
            )
            self.satz()
            self.weiter()

    def varianten(self):
        # Alle Stellungen der Regler durchprobieren und die nehmen, bei der sich am wenigsten ändert
        L = self.daten("""(() => {
              let w = Object.fromEntries(d.regler.map(r => [r.k, r.start]));
              const Z = {};
              const m = x => (Z[JSON.stringify(x)] ??= PRUEFEN.faden(BAUEN.volumen(BAUEN.baue(d.plan(x)))).meter);
              return d.auftraege.map(a => {
                const S = [{ ...w }];
                for (const r of d.regler) for (const x of [...S]) for (let v = r.von; v <= r.bis; v += r.schritt || 1) if (v != w[r.k]) S.push({ ...x, [r.k]: v });
                const andere = x => Object.keys(x).filter(k => x[k] != w[k]).length;
                S.sort((x, y) => andere(x) - andere(y));
                w = S.find(x => { try { return a.gut(x, 0, a.gut.length > 2 ? m(x) : 0) } catch { return false } });
                return w;
              });
            })()""")
        for w in L:
            self.q(".fertig").click()
            self.satz()
            for k, v in w.items():
                self.q(f"input[name={k}]").evaluate(
                    "(e, v) => { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })) }", v
                )
            self.s.wait_for_timeout(60)
            self.q(".fertig").click()
            self.satz()
            self.weiter()

    def bauliste(self):
        for r in self.d["runden"]:
            for _ in range(20):
                if self.zahl(".sp-fuss .weiter") or self.zahl(".sp-fuss .satz.ja"):
                    break
                namen = self.q(".f42-bauliste div > b").all_inner_texts()
                soll = [p["name"] for p in r["plan"]]
                j = next((i for i, n in enumerate(namen) if n != soll[i]), None)
                if j is not None:
                    self.q(f"[data-hoch='{namen.index(soll[j])}']").click()
                else:
                    ist = [w.split()[-1] for w in self.q(".f42-bauliste .was").all_inner_texts()]
                    wort = {"weg": "Entfernen", "dazu": "Hinzufügen"}
                    j = next(i for i, p in enumerate(r["plan"]) if i and ist[i] != wort[p["was"]])
                    self.q(f"[data-was='{j}']").click()
                self.satz()
            self.weiter()

    def drehprofil(self):
        for r in self.d["runden"]:
            ja = self.s.evaluate(
                "([w, p]) => document.querySelector(w).P.findIndex(q => JSON.stringify(q) == JSON.stringify(p))",
                [F + ".f42-wahl", r["soll"]],
            )
            self.q(f"[data-w='{(ja + 1) % 4}']").click()
            self.q(".sp-fuss .weiter").wait_for()
            self.satz()
            self.weiter()
            self.q(f"[data-w='{ja}']").click()
            self.s.wait_for_function(
                "() => document.querySelector('.folie:not([hidden]) .sp-fuss .satz').classList.contains('ja')"
            )
            self.satz()
            self.weiter()

    def drehbank(self):
        ziel = [(0, 0), (16, 0), (16, 4), (5, 15), (5, 28), (14, 38), (14, 60), (11, 60), (11, 42), (0, 38)]
        hoch = self.d["feld"][1] * 4.6 + 44
        wo = lambda r, z: self.ort(".bank", 34 + r * 4.6, hoch - 24 - z * 4.6)
        for _ in range(len(ziel) - 4):
            self.q(".dazu").click()
        lage = lambda: self.s.evaluate(
            "w => [...document.querySelectorAll(w)].map(e => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] })",
            F + ".bank circle",
        )
        # Von hinten nach vorn ziehen, damit kein Punkt einen anderen verdeckt
        for _ in range(3):
            for j in list(range(len(ziel) - 1, 0, -1)):
                self.zieh([lage()[j], wo(*ziel[j])])
            if self.zahl(".sp-fuss .satz.ja"):
                break
        self.satz()
        self.M.append(self.q(".f42-tabelle").inner_text())
        # Kreuzende Linien
        self.zieh([lage()[3], wo(28, 60)])
        self.satz()

    def panne(self):
        for _ in self.d["runden"]:
            self.q(".sp-wahl button:not([data-ja])").first.click()
            self.satz()
            self.q(".sp-wahl [data-ja]").click()
            self.satz()
            self.weiter()

    def materialwaage(self):
        namen = [m[0] for m in self.d["materialien"]]
        for r in self.d["runden"]:
            j = namen.index(r["material"])
            for i in (j + 1, j + 4):
                self.q(f"[data-j='{i % len(namen)}']").click()
                self.satz()
            self.q(f"[data-j='{j}']").click()
            self.satz()
            self.weiter()

    def druckplatte(self):
        for _ in self.d["runden"]:
            self.q(".druck").click()
            self.satz()
            for a in "0001000100010000":
                if not self.zahl(".f42-werte .rot"):
                    break
                self.q(f"[data-a='{a}']").click()
            self.M.append(self.q(".f42-werte").inner_text())
            self.q(".druck").click()
            self.s.wait_for_function(
                "() => document.querySelector('.folie:not([hidden]) .sp-fuss .satz').classList.contains('ja')",
                timeout=9000,
            )
            self.satz()
            self.weiter()

    def testlauf(self):
        def rolle():
            self.q(".los").click()
            self.s.wait_for_function(
                "w => document.querySelector(w).textContent.match(/von 3|klappt/)",
                arg=F + ".f42-ergebnis",
                timeout=40000,
            )
            return self.ergebnis()

        self.q(".beispiel").click()
        self.ergebnis()
        assert "Beispiel klappt" in rolle(), "Das Beispiel rollt nicht durch"
        # Ein Teil, in dem die Murmel hängen bleibt, und eines ohne Durchlass
        balken = "{ tu: 'austragen', was: 'dazu', auf: 'oben', ab: 4, form: { rechteck: [%s] }, tiefe: 8 }"
        self.stl("[...d.rohling, " + balken % "3, 28, 45, 32" + "]")
        self.s.wait_for_timeout(200)
        self.ergebnis()
        self.q(".f42-ergebnis").evaluate("e => (e.textContent = '')")
        assert "0 von 3" in rolle(), "Die Murmel müsste hängen bleiben"
        self.stl("[...d.rohling, " + balken % "18, 57, 42, 60" + "]")
        self.s.wait_for_timeout(200)
        assert "versperrt" in self.ergebnis(), "Der Durchlass ist zu"
        assert self.q(".los").is_disabled()
        self.stl("d.beispiel", "[p[1] + 7, -p[0], p[2] - 3]")
        self.s.wait_for_timeout(200)
        self.ergebnis()
        self.stl("d.beispiel", "[p[0] + 7, p[1] - 90, p[2] - 3]", "mein-bahnteil.STL")
        self.s.wait_for_timeout(200)
        self.ergebnis()
        self.q(".f42-ergebnis").evaluate("e => (e.textContent = '')")
        assert "3 von 3" in rolle(), "Das eigene Teil rollt nicht durch"

    def onshape(self):
        d = self.d
        T = d.get("folge") or [d]
        for i, t in enumerate(T):
            js = f"(d.folge ? d.folge[{i}] : d)"
            # Schritt für Schritt
            if self.q(".zeig").is_visible():
                self.q(".zeig").click()
                for _ in t.get("schritte") or d["schritte"]:
                    self.merke(self.q(".f42-text").inner_text())
                    self.q(".f42-vor").click()
                assert self.q(".auftrag").is_visible()
            if d.get("frei"):
                continue
            V = self.daten(f"{js}.volumen ?? BAUEN.volumen(BAUEN.baue({js}.plan))")
            falsch = ["Hallo", str(round(V / 2, 2)), str(round(V * 1.31)), str(round(V / 25.4**3, 3)).replace(".", ",")]
            falsch += [str(round(x, 1)) for x in self.daten(f"({js}.fallen || []).map(([w]) => PRUEFEN.wert(w))")]
            for w in falsch:
                self.q(".f42-check input[inputmode]").fill(w)
                self.q(".f42-check form button").click()
                self.ergebnis()
                assert not self.zahl(".f42-ergebnis.ja"), f"{w} dürfte nicht richtig sein"
            # So schreibt Onshape die Zahl, wenn das Komma eingestellt ist
            self.q(".f42-check input[inputmode]").fill(
                f"{V:,.3f}".replace(",", "X").replace(".", ",").replace("X", ".")
            )
            self.q(".f42-check form button").click()
            assert self.zahl(".f42-ergebnis.ja"), "Das richtige Volumen wird nicht erkannt"
            self.ergebnis()
            self.s.wait_for_timeout(150)
            self.weiter()
        if not d.get("frei"):
            return
        # Eigenes Modell als Datei
        self.oeffne("teil.step", b"ISO-10303-21;")
        self.s.wait_for_timeout(120)
        assert "STL" in self.ergebnis()
        self.stl("d.plan", "p.map(x => x * 3)")
        self.s.wait_for_timeout(500)
        assert self.zahl(".f42-ergebnis.nein"), "Das dreimal so große Teil dürfte nicht passen"
        self.ergebnis()
        self.stl("d.plan")
        self.s.wait_for_function("w => document.querySelector(w)", arg=F + ".f42-ergebnis.ja")
        self.ergebnis()

    # ---------- aus Modul 2.4.1 ----------
    def ansichten(self):
        for _ in self.d["runden"]:
            for i, a in enumerate(("va", "sa", "ds")):
                self.q(f".w24-an-karten [data-i='{i}']").click()
                self.q(f"[data-platz={a}]").click()
            self.satz()
            for _ in range(5):
                if "richtig" in self.s.evaluate(f"() => document.querySelector('{F}.wz').w24zeig()"):
                    self.s.wait_for_timeout(450)
                if self.q(".sp-fuss .satz.ja").count():
                    break
            self.satz()
            self.weiter()

    def fehler(self):
        for r in self.d["runden"]:
            for _ in r["falsch"]:
                self.s.evaluate(f"() => document.querySelector('{F}.wz').w24zeig()")
                p = self.s.evaluate(
                    "w => { const e = [...document.querySelectorAll(w)].find(e => e.getAttribute('stroke') == '#ffd21f'); const l = e.getTotalLength(), m = e.getPointAtLength(l / 2), c = e.getScreenCTM(); const q = new DOMPoint(m.x, m.y).matrixTransform(c); return [q.x, q.y] }",
                    F + ".w24-fe-blatt path",
                )
                self.s.mouse.click(*p)
                self.satz()
            self.weiter()


def stl_bytes(s, plan_js, art=""):
    """Bauplan im Browser bauen und als STL-Datei zurückgeben"""
    return bytes(s.evaluate(f"""() => {{
              const F = BAUEN.baue({plan_js}).flaechen;
              const G = {f'F.map(f => ({{ ...f, p: f.p.map(p => ({art})) }}))' if art else 'F'};
              return [...new Uint8Array(STL.schreib(G))];
            }}"""))


def spiele(b):
    s = neue_seite(b)
    s.goto(BASIS + "informatik.html")
    for k in STUNDEN:
        S = s.evaluate(
            f"JSON.parse(JSON.stringify(THEMEN.i242.kapitel[{k - 1}].schritte.map((x,i)=>[i+1,x.name,x.titel,x.daten,x.art]).filter(x=>x[4]=='spiel')))"
        )
        for nr, name, titel, d, _ in S:
            s.goto("about:blank")
            s.goto(BASIS + f"informatik.html#8-i-i242-{k}/{nr}")
            s.wait_for_timeout(300)
            wo = f"{k}/{nr} {name}: {titel}"
            sp = Spiel(s, d, k, nr)
            try:
                getattr(sp, name)()
            except Exception as e:
                FEHLER.append(wo)
                print("FALSCH  ", wo, str(e).split("\n")[0][:300], "|", " ".join(sp.M[-1:])[:200])
                s.screenshot(path=f"{AUS}fehler-{k:02}-{nr:02}.png")
                continue
            s.wait_for_timeout(120)
            pruef(wo, s.evaluate("document.querySelector('.vor').classList.contains('bereit')"))
            leer = [m for m in sp.M if re.search(r"undefined|NaN|\[object|Infinity|[{}]", m) or not m.strip()]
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


# ================= Modell-Check =================
def check(b):
    s = neue_seite(b)
    s.goto(BASIS + "informatik.html")
    frage = """async ([name, plan, art]) => {
      const T = THEMEN.i242.teile[name];
      const P = plan ? new Function("P", "return " + plan)(T.plan) : T.plan;
      const w = art ? new Function("p", "return " + art) : p => p;
      const F = BAUEN.baue(P).flaechen.map(f => ({ ...f, p: f.p.map(w) }));
      const m = await STL.lies(STL.schreib(F));
      const t = performance.now();
      const r = PRUEFEN.vergleich(BAUEN.baue(T.plan), m, T);
      return [r.gut, r.text.join(" "), Math.round(performance.now() - t)];
    }"""

    def eins(was, name, plan, art, gut, *worte):
        g, t, ms = s.evaluate(frage, [name, plan, art])
        pruef(f"{name} {was}", [g, [w for w in worte if not re.search(w, t)]], [gut, []])
        if TEXTE:
            print("          ", re.sub("<.*?>", "", t), f"({ms} ms)")
        if ms > 2500:
            print(f"           langsam: {ms} ms")

    namen = s.evaluate("Object.keys(THEMEN.i242.teile)")
    for n in namen:
        eins("richtig", n, None, None, True)
        eins("verschoben und gekippt", n, None, "[p[1] * -1 + 40, p[2] + 3, -p[0]]", True)
        eins("in Zoll exportiert", n, None, "p.map(x => x / 25.4)", False, "Zoll")
        eins("in Zoll gebaut", n, None, "p.map(x => x * 25.4)", False, "Zoll")
        eins("etwas zu groß", n, None, "[p[0] * 1.1, p[1], p[2]]", False, "sollen|Fast|rot|zu viel")
    # Spiegeln fällt nur auf, wenn das Teil nicht symmetrisch ist
    for n in ("rampe", "pfeil", "podest", "beispielteil"):
        spiegel = s.evaluate(frage, [n, None, "[-p[0], p[1], p[2]]"])
        print("        ", n, "gespiegelt:", spiegel[0], re.sub("<.*?>", "", spiegel[1])[:90])
    eins("Zinnen fehlen", "tor", "P.slice(0, 2)", None, False, "grüne|Grün")
    eins(
        "Durchfahrt nur 7 mm tief",
        "tor",
        "P.map((s, i) => i == 1 ? { ...s, alles: false, gegen: true, tiefe: 7 } : s)",
        None,
        False,
        "rote",
    )
    eins(
        "Zinnen als loses Teil",
        "tor",
        "P.map((s, i) => i == 2 ? { ...s, was: 'neu', ab: -30 } : s)",
        None,
        False,
        "einzelnen Bauteilen",
    )
    eins("Pyramide zu niedrig", "pyramide", "[{ ...P[0], tiefe: 40 }]", None, False, "45 mm")
    eins("Loch vergessen", "reifen", "[{ ...P[0], form: { rechteck: [0, 0, 15, 5] } }]", None, False, "rote")
    eins("ohne Verrundung", "startblock", "P.slice(0, 2)", None, False)
    eins("ohne Trichter", "rohling", "P.slice(0, 3)", None, False, "grüne|Grün")
    s.close()


# ================= Werkbank =================
def werkbank(b):
    """Baut Teile nach, so wie ein Kind ohne Konto. Jeder Schritt: [Befehl, {Feld: Wert}, Hinzufügen oder Entfernen]"""
    s = neue_seite(b)

    def baue(k, nr, L, fertig=True, nochmal=None):
        s.goto("about:blank")
        s.goto(BASIS + f"informatik.html#8-i-i242-{k}/{nr}")
        s.wait_for_timeout(300)
        titel = s.locator(F + "h2").first.inner_text()
        s.locator(F + ".ohne").click()
        d = s.locator(".wkb-dialog")
        for i, (tu, felder, *was) in enumerate(L):
            d.locator(f"[data-tu={tu}]").click()
            if was:
                d.locator(f"[data-was={was[0]}]").click()
            for n, w in felder.items():
                f = d.locator(f".wkb-werte [name={n}]")
                if w is True:
                    f.check()
                elif n in ("auf", "form"):
                    f.select_option(w)
                else:
                    f.fill(str(w))
                    s.wait_for_timeout(200)
        s.wait_for_timeout(260)
        if BILDER:
            s.screenshot(path=f"{AUS}werkbank-{k:02}-{nr:02}.png")
        hoch = s.evaluate(
            "() => { const d = document.querySelector('.wkb-dialog'); return d.scrollHeight - d.clientHeight }"
        )
        d.locator(".pr").click()
        s.wait_for_timeout(1300)
        zu = not s.locator(".wkb-dialog").count()
        t = "" if zu else d.locator(".satz").inner_text()
        pruef(f"Werkbank {titel}", [zu, t[:80] if fertig else ""], [fertig, ""])
        pruef("  Fenster ohne Scrollen", max(0, hoch), 0)
        if zu:
            pruef("  zählt als gelöst", s.evaluate("document.querySelector('.vor').classList.contains('bereit')"))
        return t

    baue(1, 6, [("austragen", {"b": 60, "h": 30, "tiefe": 40})])
    pruef("  falsche Höhe", "Höhe" in baue(1, 6, [("austragen", {"b": 60, "h": 30, "tiefe": 41})], False))
    baue(3, 3, [("austragen", {"auf": "vorn", "form": "punkte", "p": "0 | 0\n60 | 0\n0 | 25", "tiefe": 30})])
    baue(
        3,
        4,
        [
            ("austragen", {"auf": "rechts", "b": 24, "h": 12, "tiefe": 80}),
            ("austragen", {"auf": "rechts", "x": 3, "y": 3, "b": 18, "h": 9, "alles": True}, "weg"),
        ],
    )
    tor = [
        ("austragen", {"auf": "vorn", "b": 60, "h": 50, "tiefe": 20}),
        ("austragen", {"auf": "vorn", "x": 18, "b": 24, "h": 28, "alles": True}, "weg"),
        ("austragen", {"auf": "vorn", "y": 50, "b": 12, "h": 10, "tiefe": 20}, "dazu"),
        ("austragen", {"auf": "vorn", "x": 48, "y": 50, "b": 12, "h": 10, "tiefe": 20}, "dazu"),
    ]
    baue(5, 4, tor)
    baue(6, 2, [("ausformung", {"x": -20, "y": -20, "b": 40, "h": 40, "tiefe": 45})])
    baue(6, 3, [("ausformung", {"x": -20, "y": -20, "b": 40, "h": 40, "tiefe": 30, "ob": 20})])
    baue(7, 4, [("rotieren", {"p": "0 | 0\n18 | 0\n18 | 3\n12 | 3\n3 | 40\n0 | 40"})])
    baue(7, 5, [("rotieren", {"p": "10 | 0\n15 | 0\n15 | 5\n10 | 5"})])
    baue(
        8, 3, [("rotieren", {"p": "0 | 0\n16 | 0\n16 | 4\n5 | 15\n5 | 28\n14 | 38\n14 | 60\n11 | 60\n11 | 42\n0 | 38"})]
    )
    rinnen = [
        ("austragen", {"auf": "vorn", "form": "kreis", "x": x, "y": 20, "d": 18, "alles": True}, "weg")
        for x in (15, 37, 59, 81)
    ]
    baue(9, 4, [("austragen", {"b": 96, "h": 30, "r": 5, "tiefe": 20}), *rinnen])
    baue(
        10,
        2,
        [
            ("austragen", {"b": 30, "h": 30, "tiefe": 20}),
            ("austragen", {"x": 30, "b": 30, "h": 30, "tiefe": 30}, "dazu"),
            ("austragen", {"x": 60, "b": 30, "h": 30, "tiefe": 12}, "dazu"),
        ],
    )
    baue(
        12,
        4,
        [
            ("austragen", {"b": 50, "h": 30, "r": 4, "tiefe": 3}),
            ("austragen", {"form": "kreis", "x": 6, "y": 15, "d": 5, "alles": True}, "weg"),
            ("austragen", {"ab": 3, "x": 18, "y": 8, "b": 20, "h": 14, "tiefe": 1.5}, "dazu"),
        ],
    )
    durch = {"ab": 4, "x": 20, "b": 20, "h": 3, "tiefe": 8}
    baue(
        13,
        2,
        [
            ("austragen", {"b": 60, "h": 60, "tiefe": 12}),
            ("austragen", {"ab": 4, "x": 3, "y": 3, "b": 54, "h": 54, "tiefe": 8}, "weg"),
            ("austragen", {**durch, "y": 0}, "weg"),
            ("austragen", {**durch, "y": 57}, "weg"),
            ("austragen", {"ab": 4, "form": "punkte", "p": "3 | 3\n20 | 3\n3 | 15", "tiefe": 8}, "dazu"),
            ("austragen", {"ab": 4, "form": "punkte", "p": "57 | 3\n57 | 15\n40 | 3", "tiefe": 8}, "dazu"),
        ],
    )
    # Eigenes Bahnteil: Der Rohling ist schon da, dazu kommt ein runder Pfosten
    baue(13, 4, [("austragen", {"ab": 4, "form": "kreis", "x": 30, "y": 34, "d": 12, "tiefe": 8}, "dazu")])
    # Speichern
    s.goto("about:blank")
    s.goto(BASIS + "informatik.html#8-i-i242-1/6")
    s.wait_for_timeout(300)
    s.locator(F + ".ohne").click()
    s.locator(".wkb-dialog [data-tu=austragen]").click()
    with s.expect_download() as e:
        s.locator(".wkb-dialog .stl").click()
    T = stl(e.value.path())
    pruef(
        "Werkbank speichert eine STL-Datei",
        [e.value.suggested_filename, netz(T)],
        ["mein-modell.stl", [40.0, 30.0, 20.0, 24000]],
    )
    s.close()


# ================= Übersicht =================
def rennen(b):
    s = neue_seite(b, 1366, 1000)

    def stand(fertig):
        s.goto(BASIS + "informatik.html")
        s.evaluate(
            "f => localStorage.setItem('filomena242', JSON.stringify({ fertig: f }))",
            [i + 1 in fertig for i in range(14)],
        )
        s.goto("about:blank")
        s.goto(BASIS + "informatik.html#8-i-i242")
        s.wait_for_timeout(500)

    stand([])
    pruef("Strecke leer: 14 Kapitel", s.locator(".fo-szene a").count(), 14)
    pruef("Strecke leer: nichts gedruckt", s.locator(".fo-szene a.da").count(), 0)
    for n in (3, 10, 14):
        stand(range(1, n + 1))
        pruef(f"Strecke mit {n} Teilen", s.locator(".fo-szene a.da").count(), n)
        pruef("  Knopf für das Diplom", s.locator(".ge-druck").count(), int(n >= 10))
        s.locator(".fo-los").click()
        s.wait_for_function("() => document.querySelector('.fo-ruf').textContent.trim()", timeout=30000)
        print("        ", s.locator(".fo-ruf").inner_text())
    s.locator(".ge-druck").click()
    pruef("Diplom geht auf", "Diplom" in s.locator(".ge-dialog[open] h2").inner_text())
    s.close()


# ================= Dateien für den 3D-Drucker =================
def netz(T):
    """[Breite, Tiefe, Höhe, Rauminhalt] eines Netzes aus Dreiecken, None bei einer Lücke"""
    T = [tuple(tuple(round(x, 3) for x in p) for p in t) for t in T]
    T = [t for t in T if len(set(t)) == 3]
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


# Breite, Tiefe und Höhe so, wie das Teil auf der Druckplatte liegt, und der Rauminhalt
R = INHALT
BANDE = R["rohling"]
DRUCK = {
    "01-startklotz": (60, 30, 40, R["startklotz"]),
    "02-richtungspfeil": (60, 30, 4, R["pfeil"]),
    "03-rampe": (60, 30, 25, R["rampe"]),
    "03-rinne": (80, 24, 12, R["rinne"]),
    "05-starttor": (60, 60, 20, R["tor"]),
    "06-zelt": (40, 40, 45, R["pyramide"]),
    "06-sockel": (40, 40, 30, R["sockel"]),
    "07-kegel": (30, 30, 40, R["kegel"]),
    "07-huetchen": (36, 36, 40, R["huetchen"]),
    "07-reifen": (30, 30, 5, R["reifen"]),
    "08-pokal": (32, 32, 60, None),
    "09-startblock": (96, 30, 20, R["startblock"]),
    "10-podest": (90, 30, 30, R["podest"]),
    "13-rohling": (60, 60, 12, BANDE),
    "13-beispiel-schanzen": (60, 60, 12, None),
    "13-beispiel-trichter": (60, 60, 12, None),
    "13-beispiel-rampe": (60, 60, 12, None),
    "13-beispiel-pfosten": (60, 60, 12, BANDE + PI * 36 * 8),
}


def druck(b):
    ort = SEITE + "druckteile/murmelrennen/"
    for name, soll in DRUCK.items():
        T = stl(f"{ort}{name}.stl")
        n = netz(T)
        pruef(f"Druckteil {name}: dicht", n is not None)
        if not n:
            continue
        pruef("  Größe", [abs(a - c) < 0.06 for a, c in zip(n[:3], soll[:3])], [True] * 3)
        if soll[3]:
            pruef(f"  Rauminhalt {soll[3]:.0f} mm³", abs(n[3] / soll[3] - 1) < 0.004)
        pruef("  liegt auf der Platte", round(min(p[2] for t in T for p in t), 3), 0.0)
    for satz in sorted(f for f in os.listdir(ort) if f.endswith(".3mf")):
        L = dreimf(ort + satz)
        K = []
        for T, (x, y, _) in L:
            pruef(f"  {satz}: Netz dicht", netz(T) is not None)
            K.append(
                [
                    min(p[0] for t in T for p in t) + x,
                    max(p[0] for t in T for p in t) + x,
                    min(p[1] for t in T for p in t) + y,
                    max(p[1] for t in T for p in t) + y,
                ]
            )
        pruef(
            f"  {satz}: passt auf 300 × 320 mm",
            max(k[1] for k in K) - min(k[0] for k in K) <= 300 and max(k[3] for k in K) - min(k[2] for k in K) <= 320,
        )
        eng = [
            (i, j)
            for i, a in enumerate(K)
            for j, c in enumerate(K[:i])
            if a[0] < c[1] + 1 and c[0] < a[1] + 1 and a[2] < c[3] + 1 and c[2] < a[3] + 1
        ]
        pruef(f"  {satz}: kein Teil berührt ein anderes", eng, [])
    for breite in (1366, 820, 390):
        s = neue_seite(b, breite, 900)
        s.goto(BASIS + "murmelrennen.html")
        s.wait_for_timeout(300)
        pruef(
            f"murmelrennen.html bei {breite} Pixeln: nichts ragt hinaus",
            s.evaluate("document.documentElement.scrollWidth - innerWidth") <= 0,
        )
        for h in sorted(set(s.evaluate("[...document.querySelectorAll('main a')].map(a => a.getAttribute('href'))"))):
            if breite == 1366 and not h.startswith(("http", "#")):
                pruef(f"  Link {h}", os.path.exists(SEITE + h.split("#")[0].split("?")[0]))
        if breite == 1366:
            L = {
                h.split("/")[-1]
                for h in s.evaluate("[...document.querySelectorAll('main a')].map(a => a.getAttribute('href'))")
            }
            pruef("  jede Druckdatei ist verlinkt", sorted(set(os.listdir(ort)) - L), [])
        s.close()


if __name__ == "__main__":
    os.makedirs(AUS, exist_ok=True)
    BASIS = server()
    alles = not TEIL and len(STUNDEN) == 14
    with sync_playwright() as p:
        b = p.chromium.launch(channel="chrome", args=["--no-sandbox", "--disable-background-networking"])
        if alles or "teile" in TEIL:
            teile(b)
        if STUNDEN:
            spiele(b)
        for name, was in (("check", check), ("werkbank", werkbank), ("rennen", rennen), ("druck", druck)):
            if alles or name in TEIL:
                was(b)
        b.close()
    print("\nAlles in Ordnung" if not FEHLER else f"\n{len(FEHLER)} Fehler:\n" + "\n".join(map(str, FEHLER)))
    sys.exit(bool(FEHLER))

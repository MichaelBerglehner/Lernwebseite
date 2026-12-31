"""Modul 2.4.6 (Edi erfindet): Eine erfundene Schülerin arbeitet alle 14 Stunden durch. Sie füllt ihre Produktakte mit der
Maus aus, speichert sie am Ende jeder Stunde als Datei und öffnet sie in der nächsten Stunde auf einer frisch geladenen
Seite wieder. Jedes Spiel wird zuerst falsch und dann richtig gelöst. Danach kommen die Akte, der Druck-Check und die
Dateien dran. Übersicht und Urkunde prüft geschichten.py. Dauert etwa sechs Minuten.

python3 tests/modul-2-4-6.py             alles
python3 tests/modul-2-4-6.py 3 5         nur Stunde 3 und 5 (mit der Akte aus dem letzten vollen Durchgang)
python3 tests/modul-2-4-6.py akte        nur die Produktakte: großes Fenster, Dateien, bösartige Eingaben, Ausdruck, Plakat
python3 tests/modul-2-4-6.py modell      nur der Druck-Check und die Druckdatei
python3 tests/modul-2-4-6.py dateien     nur Excel-Tabelle, Druckteile und die Seite produktentwicklung.html
python3 tests/modul-2-4-6.py bilder 5    dazu nach jedem Spiel ein Bild in /tmp/w/edi
python3 tests/modul-2-4-6.py texte 5     dazu alle Meldungen
python3 tests/modul-2-4-6.py 1024x690 5  anderer Bildschirm
"""

import io
import json
import os
import re
import struct
import sys
import zipfile

from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

from seite import *

WAS = sys.argv[1:]
BILDER, TEXTE = "bilder" in WAS, "texte" in WAS
B, H = next((map(int, w.split("x")) for w in WAS if re.fullmatch(r"\d+x\d+", w)), (1366, 620))
TEIL = {"akte", "modell", "dateien"} & set(WAS)
STUNDEN = [int(x) for x in WAS if x.isdigit()] or ([] if TEIL else list(range(1, 15)))
AUS = "/tmp/w/edi/"
FEHLER = []
F = ".folie:not([hidden]) "


def pruef(name, ist, soll=True):
    ok = ist == soll
    if not ok:
        FEHLER.append(name)
    print(("ok      " if ok else "FALSCH  ") + name + ("" if ok else f": {ist!r} statt {soll!r}"), flush=True)


def neue_seite(b, breite=B, hoehe=H, **mehr):
    s = b.new_page(viewport={"width": breite, "height": hoehe}, **mehr)
    s.on("pageerror", lambda e: FEHLER.append(str(e)) or print("FEHLER  ", e))
    s.on("response", lambda r: r.status >= 400 and (FEHLER.append(r.url) or print("FEHLT   ", r.url)))
    # Vor dem Verlassen fragt der Browser nach, wenn etwas nicht gespeichert ist
    s.on("dialog", lambda d: d.accept())
    return s


def foto(farbe="#7fb3d5"):
    """Ein Bild, wie es ein Tablet macht: groß, mit Angaben zur Kamera"""
    bild = Image.new("RGB", (2400, 1800), farbe)
    ImageDraw.Draw(bild).ellipse([700, 400, 1700, 1400], fill="#ffd21f", outline="#111", width=30)
    e = Image.Exif()
    e[0x010F] = "GEHEIME-KAMERA"
    aus = io.BytesIO()
    bild.save(aus, "JPEG", exif=e)
    return aus.getvalue()


def stl(dreiecke):
    kopf = b"Test".ljust(80) + struct.pack("<I", len(dreiecke))
    return kopf + b"".join(struct.pack("<12fH", 0, 0, 0, *[x for p in d for x in p], 0) for d in dreiecke)


def quader(b, t, h, x=0, y=0, z=0, ohne=()):
    """Zwölf Dreiecke. ohne: Nummern der Dreiecke, die fehlen sollen"""
    e = [(x + b * (i & 1), y + t * (i >> 1 & 1), z + h * (i >> 2 & 1)) for i in range(8)]
    vierecke = [(0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4), (2, 6, 7, 3), (0, 4, 6, 2), (1, 3, 7, 5)]
    d = [[e[a], e[c], e[g]] for v in vierecke for a, c, g in ((v[0], v[1], v[2]), (v[0], v[2], v[3]))]
    return [x for i, x in enumerate(d) if i not in ohne]


def plan_stl(s, plan):
    """Bauplan im Browser bauen und als STL-Datei zurückgeben"""
    return bytes(s.evaluate(f"() => [...new Uint8Array(STL.schreib(BAUEN.baue({plan}).flaechen))]"))


# ================= Lale spielt alle Stunden durch =================
class Spiel:
    def __init__(self, s, d, k, nr):
        self.s, self.d, self.k, self.nr, self.M = s, d, k, nr, []

    def q(self, wo):
        return self.s.locator(F + ".inhalt " + wo)

    def klick(self, wo):
        self.q(wo).first.click()

    def zahl(self, wo):
        return self.q(wo).count()

    def satz(self, art=None):
        t = self.q(".sp-fuss .satz")
        self.M.append(t.inner_text())
        if art:
            klasse = t.get_attribute("class")
            assert art in klasse.split(), f"Meldung sollte „{art}“ sein: {self.M[-1]}"
        return self.M[-1]

    def weiter(self):
        self.klick(".sp-fuss .weiter")

    def bereit(self):
        return self.s.evaluate("document.querySelector('.vor').classList.contains('bereit')")

    def offen(self):
        assert not self.bereit(), "zählt schon als gelöst"

    def fuelle(self, wo, text):
        self.q(wo).first.fill(text)

    def regler(self, wo, wert):
        self.q(wo).first.evaluate(
            "(e, w) => { e.value = w; for (const t of ['input', 'change']) e.dispatchEvent(new Event(t, { bubbles: true })) }",
            wert,
        )

    # ---------- Spiele aus anderen Modulen ----------
    def projekt_zuteilen(self):
        n = len(self.d["ziele"])
        for i, (_, z, _) in enumerate(self.d["karten"]):
            if i % 2 == 0:
                self.klick(f"[data-z='{(z + 1) % n}']")
                self.satz("nein")
            self.klick(f"[data-z='{z}']")
            self.satz("ja")
            if i + 1 < len(self.d["karten"]):
                self.offen()
            self.weiter()
        self.satz("ja")

    def projekt_suchbild(self):
        def tipp(x, y):
            k = self.q(".b5-suchbild svg").bounding_box()
            m = k["width"] / self.d["b"]
            self.s.mouse.click(k["x"] + x * m, k["y"] + y * m)

        for x, y, *_ in self.d["stellen"]:
            self.offen()
            tipp(x, y)
            self.satz("ja")
        assert self.zahl("circle") == len(self.d["stellen"])

    def projekt_uhr(self):
        self.s.clock.install()
        self.klick(".los")
        self.s.clock.run_for((self.d["abschnitte"][0][1] + 1) * 60_000)
        self.satz("ja")
        for _ in self.d["abschnitte"]:
            self.klick(".naechst")
        self.satz("ja")

    def onshape(self):
        d = self.d
        for i, t in enumerate(d.get("folge") or [d]):
            if self.q(".zeig").is_visible():
                self.klick(".zeig")
                for _ in t.get("schritte") or d["schritte"]:
                    self.M.append(self.q(".f42-text").inner_text())
                    self.klick(".f42-vor")
            js = f"(d => d.folge ? d.folge[{i}] : d)(THEMEN.i246.kapitel[{self.k - 1}].schritte[{self.nr - 1}].daten)"
            V = self.s.evaluate(f"{js}.volumen")
            gebaut = self.s.evaluate(f"BAUEN.volumen(BAUEN.baue({js}.plan))")
            assert abs(gebaut / V - 1) < 0.004, f"Volumen im Text {V}, gebaut {gebaut}"
            for w in [str(round(V / 2)), str(round(V * 1.31))] + [str(w) for w, _ in t.get("fallen", [])]:
                self.offen()
                self.fuelle(".f42-check input[inputmode]", w)
                self.klick(".f42-check form button")
                self.M.append(self.q(".f42-ergebnis").inner_text())
                assert not self.zahl(".f42-ergebnis.ja"), f"{w} dürfte nicht richtig sein"
            self.fuelle(".f42-check input[inputmode]", f"{V:.3f}".replace(".", ","))
            self.klick(".f42-check form button")
            assert self.zahl(".f42-ergebnis.ja"), "Das richtige Volumen wird nicht erkannt"
            self.M.append(self.q(".f42-ergebnis").inner_text())
            self.s.wait_for_timeout(150)
            if self.zahl(".sp-fuss .weiter"):
                self.weiter()

    # ---------- Spiele aus diesem Modul ----------
    def edi_kundschaft(self):
        n = self.zahl("[data-w]")
        assert n == 8, n
        for i in range(n):
            self.q("[data-w]").nth(i).click()
            self.M.append(self.q(".e6-kunde").inner_text())
        self.offen()
        self.klick("[data-w=kabel]")
        self.klick(".nimm")
        self.satz("ja")
        assert self.s.evaluate("AKTE.d.welt") == "kabel"

    def edi_messschieber(self):
        R = self.d["runden"]
        for i, r in enumerate(R):
            wert = f"{r['w']:.1f}".replace(".", ",")
            self.fuelle("form input", wert)
            self.klick("form button")
            self.satz("nein")  # Der Schieber liegt noch nicht an
            self.regler("input[type=range]", 300)
            self.regler("input[type=range]", 600)
            self.fuelle("form input", "")
            self.klick("form button")
            self.satz("nein")
            for falsch in (f"{r['w'] + 0.3:.1f}", str(round(r["w"] * 10)), "99"):
                self.fuelle("form input", falsch.replace(".", ","))
                self.klick("form button")
                self.satz("nein")
            if i == 1:
                # Der dritte Tipp zeigt den richtigen Strich in Rot
                for _ in range(3):
                    self.s.locator(F + ".hilfe").click()
                assert "Nummer 2" in self.s.locator(F + ".tippfeld").inner_text()
                assert self.zahl(".hell") == 1
            self.fuelle("form input", wert + (" mm" if i % 2 else ""))
            self.klick("form button")
            self.satz("ja")
            if i + 1 < len(R):
                self.offen()
                self.weiter()

    def edi_kasten(self):
        Z = self.d["zeilen"]
        # Alle 27 Mischungen: Genau die ohne Mangel zählen
        gut = 0
        for a in range(3):
            for b in range(3):
                for c in range(3):
                    for i, j in enumerate((a, b, c)):
                        self.klick(f"[data-z='{i}-{j}']")
                    frei = not any(Z[i]["l"][j][3] for i, j in enumerate((a, b, c)))
                    gut += frei
                    if frei:
                        self.satz("ja")
                        assert self.zahl("li.ja") == 4
                    else:
                        self.satz("nein")
                        assert self.zahl("li.nein")
        assert gut == self.d["soll"], gut
        self.offen()
        for t in ("9", "", "27"):
            self.fuelle(".e6-zahl input", t)
            self.klick(".e6-zahl button")
            self.satz("ja" if t == "27" else "nein")

    def edi_kurve(self):
        assert len(self.q("svg .linie").all()) == (2 if self.d["art"] == "stueck" else 1)
        for i, f in enumerate(self.d["fragen"]):
            self.offen()
            if f.get("wahl"):
                self.klick(f"[data-w='{(f['soll'] + 1) % len(f['wahl'])}']")
                self.satz("nein")
                self.klick(f"[data-w='{f['soll']}']")
            else:
                self.fuelle(".e6-antwort input", "1234567")
                self.klick(".e6-antwort button")
                self.satz("nein")
                a, z = f["soll"]
                self.regler("input[type=range]", (a + z) / 2)
                self.M.append(self.q("dl").inner_text())
                self.fuelle(".e6-antwort input", f"{(a + z) / 2:.2f}".replace(".", ","))
                self.klick(".e6-antwort button")
            self.satz("ja")
            if i + 1 < len(self.d["fragen"]):
                self.weiter()

    def edi_passung(self):
        for i, a in enumerate(self.d["auftraege"]):
            for luft in (0, 1, a["von"] - 0.1, a["bis"] + 0.1, (a["von"] + a["bis"]) / 2):
                self.offen()
                self.regler("input[type=range]", round(luft * 10))
                self.klick(".stecken")
                self.s.wait_for_function(f"() => document.querySelector('{F}.sp-fuss .satz').innerText.length > 5")
                self.s.wait_for_timeout(1000)
                self.satz()
            self.satz("ja")
            if i + 1 < len(self.d["auftraege"]):
                self.weiter()

    def edi_bauzeit(self):
        self.s.clock.install()
        self.klick(".los")
        self.s.clock.run_for(5000)
        self.klick(".mehr")
        self.klick(".los")
        self.klick(".los")
        self.s.clock.run_for((self.d["minuten"] + 2) * 60_000)
        self.satz("ja")
        self.offen()
        self.klick(".hilfen")
        D = self.s.locator(".e6-dialog")
        for i in range(6):
            D.locator(f"[data-b='{i}']").click()
            self.M.append(D.locator(".e6-weg").inner_text())
            D.locator("[data-n='0']").click()
            for _ in range(20):
                self.M.append(D.locator(".e6-weg").inner_text())
                w = D.locator(".e6-weg [data-n]").last
                fertig = w.inner_text() == "Fertig"
                w.click()
                if fertig:
                    break
        D.locator(".zu").click()
        self.klick("details summary")
        self.M.append(self.q(".e6-liste").inner_text())
        n = self.zahl("[data-s]")
        if n and self.k == 7:
            for i in range(2):
                self.q("[data-s]").nth(i).check()
            assert self.s.evaluate("AKTE.d.schritte.filter(s => s.ok).length") == 2
        if self.d.get("aus"):
            assert "24,8 auf 25,5" in self.M[-1], self.M[-1]
        self.weiter()
        self.satz("ja")

    def edi_lage(self):
        for i, r in enumerate(self.d["runden"]):
            self.offen()
            for w in (False, True):
                j = next(j for j, x in enumerate(r["lagen"]) if x[1] == w)
                self.q(".e6-lagen button").nth(j).click()
                self.satz("ja" if w else "nein")
            if i + 1 < len(self.d["runden"]):
                self.weiter()

    def edi_slicer(self):
        self.offen()
        dl = lambda: self.M.append(self.q("dl").inner_text().replace("\n", " "))
        dl()
        for h, w, f in ((5, 1, 0), (5, 4, 15), (0, 1, 10)):
            for r, x in (("h", h), ("w", w), ("f", f)):
                self.regler(f"[data-r={r}]", x)
            dl()
            self.satz()
        assert self.zahl(".e6-auftraege .ja") == 3, "Nicht alle Aufträge sind zu schaffen"

    def edi_diagnose(self):
        for i, f in enumerate(self.d["faelle"]):
            for L in (f["ursache"], f["hilft"]):
                ja = next(x[0] for x in L if len(x) > 1 and x[1])
                nein = next(x[0] for x in L if len(x) < 2 or not x[1])
                self.q(".sp-wahl button").filter(has_text=re.compile(f"^{re.escape(nein)}$")).click()
                self.satz("nein")
                self.q(".sp-wahl button").filter(has_text=re.compile(f"^{re.escape(ja)}$")).click()
                self.satz("ja")
                if L is f["ursache"]:
                    self.offen()
                    self.s.wait_for_function(f"() => document.querySelector('{F}h4').textContent == 'Was hilft?'")
            if i + 1 < len(self.d["faelle"]):
                self.weiter()

    def edi_studio(self):
        self.s.wait_for_function(f"() => document.querySelector('{F}.sp-fuss .satz').innerText.includes('Kabelkralle')")
        self.satz()
        if self.d.get("film"):
            for g, w in (("grund", "tuerkis"), ("licht", "abend")):
                if self.zahl(f"[data-g={g}] [data-w={w}]"):
                    self.klick(f"[data-g={g}] [data-w={w}]")
            self.klick(".los")
            self.s.wait_for_selector(F + ".akte:not([hidden])", timeout=240_000)
            self.satz("ja")
            self.offen()
            with self.s.expect_download() as x:
                self.klick(".sichern")
            assert x.value.suggested_filename == "Rundum-Film Kabelkralle.gif", x.value.suggested_filename
            x.value.save_as(AUS + "film.gif")
            with Image.open(AUS + "film.gif") as g:
                assert g.n_frames == 24 and g.size == (360, 270), (g.n_frames, g.size)
            self.klick(".akte")
            self.satz("ja")
            assert self.s.evaluate("AKTE.d.film.startsWith('data:image/gif')")
            return
        # Erst abbrechen, dann zwei verschiedene Fotos
        self.klick(".los")
        self.s.wait_for_timeout(300)
        self.klick(".los")
        assert self.q(".los").inner_text() == "Foto machen"
        for i, (stoff, grund, licht) in enumerate((("matt", "weiss", "studio"), ("metall", "dunkel", "fenster"))):
            self.klick(f"[data-g=stoff] [data-w={stoff}]")
            self.klick(f"[data-g=licht] [data-w={licht}]")
            self.q("[data-g=grund] button").nth(i * 2).click()
            if i:
                self.klick("[data-w=boden]")
                self.regler(".zug input", 150)
            self.klick(".los")
            self.s.wait_for_selector(F + ".akte:not([hidden])", timeout=180_000)
            self.satz("ja")
            if not i:
                with self.s.expect_download() as x:
                    self.klick(".sichern")
                assert x.value.suggested_filename == "Werbefoto Kabelkralle 1.png", x.value.suggested_filename
            self.offen()
            self.klick(".akte")
            self.satz("ja")
            if not i:
                self.klick(".neu")
        assert self.s.evaluate("AKTE.d.werbung.length") == 2

    def edi_plakat(self):
        L = self.s.frame_locator(F + "iframe")
        for i in range(3):
            self.q("[data-p=art] button").nth(i).click()
            self.s.wait_for_timeout(250)
            t = L.locator("main").inner_text()
            assert "Kabelkralle" in t and "Sitzt." in t and "5,97" in t, t
            zu_weit = L.locator("main").evaluate(
                "m => [...m.querySelectorAll('h1,.spruch,li,footer')].filter(e => { const r = e.getBoundingClientRect(); return r.right > 794 || r.bottom > 1123 || r.left < 0 }).map(e => e.textContent)"
            )
            assert not zu_weit, zu_weit
        self.klick("[data-b='1']")
        self.klick("[data-t=spruch]")
        self.s.keyboard.press("End")
        self.s.keyboard.type(" Immer.")
        self.s.wait_for_timeout(500)
        assert "Sitzt. Immer." in L.locator("main").inner_text()
        assert self.s.evaluate("AKTE.d.spruch") == "Sitzt. Immer."
        self.offen()
        with self.s.context.expect_page() as neu:
            self.klick(".druck")
        neu.value.wait_for_load_state()
        assert "Kabelkralle" in neu.value.locator("main").inner_text()
        neu.value.close()
        self.satz("ja")

    def edi_messe(self):
        self.s.clock.install()
        self.klick(".los")
        self.s.clock.run_for((self.d["minuten"] // 2 + 1) * 60_000)
        self.satz("ja")
        assert "Halbzeit 2" in self.q(".e6-dran").inner_text()
        self.klick(".los")
        self.s.clock.run_for((self.d["minuten"] // 2 + 1) * 60_000)
        self.satz("ja")
        for i, (n, w, t) in enumerate((("Stiftebär", "60", "Er steht richtig fest."), ("Blumenfreund", "50", ""))):
            self.fuelle(f"[data-n='{i}']", n)
            self.fuelle(f"[data-w='{i}']", w)
            self.fuelle(f"[data-t='{i}']", t)
            self.M.append(self.q(".summe").inner_text())
        self.offen()
        self.fuelle("[data-w='1']", "40")
        self.M.append(self.q(".summe").inner_text())
        self.offen()
        self.fuelle("[data-t='1']", "So etwas suche ich schon lange.")
        self.M.append(self.q(".summe").inner_text())

    def edi_abgabe(self):
        self.M.append(self.q(".e6-stand").inner_text())
        assert "Alle Blätter sind vollständig" in self.M[-1], self.M[-1]
        for h in self.q(".e6-haken input").all():
            h.check()
        self.satz()
        self.offen()
        with self.s.expect_download():
            self.klick(".sichern")
        self.satz("ja")

    # ---------- Blätter der Produktakte ----------
    def edi_akte(self):
        blatt = self.d["blatt"]
        assert self.k == 1 or self.zahl(".pm-leiste b"), "Es ist keine Akte offen"
        fertig = self.zahl(".pm-satz.ja")
        getattr(self, "blatt_" + blatt)()
        assert self.zahl(".pm-satz.ja"), "Blatt ist nicht fertig: " + self.q(".pm-satz").inner_text()
        self.M.append(self.q(".pm-satz").inner_text() + (" (war schon fertig)" if fertig else ""))

    def merke(self):
        self.M.append(self.q(".pm-satz").inner_text())

    def felder(self, L):
        """Feld für Feld ausfüllen. Bis zum letzten darf das Blatt nicht fertig sein."""
        for i, (f, t) in enumerate(L):
            self.merke()
            self.offen()
            self.fuelle(f"[data-f='{f}']", t)

    def bild(self, wo):
        ort = f"[data-bild='{wo}']"
        self.q(ort).set_input_files({"name": "bild.jpg", "mimeType": "image/jpeg", "buffer": b"kein Bild"})
        self.s.wait_for_function("w => document.querySelector(w)", arg=F + ".pm-satz.nein")
        self.merke()
        self.q(ort).set_input_files({"name": "foto.jpg", "mimeType": "image/jpeg", "buffer": foto()})
        self.s.wait_for_function("w => document.querySelector(w)", arg=F + f"[data-leer='{wo}']")
        g = self.s.evaluate(
            """async p => { const b = p.split('.').reduce((o, k) => o[k], AKTE.d), i = new Image(); i.src = b; await i.decode();
                 return [Math.max(i.naturalWidth, i.naturalHeight), atob(b.split(',')[1]).includes('GEHEIME')] }""",
            wo,
        )
        assert g == [1400 if wo == "zeichnung" else 1000, False], f"Foto nicht verkleinert oder Kameradaten da: {g}"

    def blatt_firma(self):
        self.felder([("name", "Lale")])
        # Tippen wie ein Mensch: Der Cursor bleibt im Feld
        self.klick("[data-f=klasse]")
        self.s.keyboard.type("9a")
        self.s.keyboard.press("Tab")
        self.s.keyboard.type("Isarblitz")
        assert self.s.evaluate("[AKTE.d.klasse, AKTE.d.firma]") == ["9a", "Isarblitz"]
        assert self.q(".pa-schild b").inner_text() == "Isarblitz"
        self.felder([("leute", "Jonas, Can, Mia")])
        self.merke()
        self.klick(".pa-farben label >> nth=0")
        self.merke()
        self.offen()
        self.klick(".pa-zeichen label >> nth=6")
        assert self.s.evaluate("[AKTE.d.farbe, AKTE.d.zeichen]") == ["tuerkis", "blitz"]

    def blatt_idee(self):
        assert self.q("[data-welt]").input_value() == "kabel", "Die Kundschaft fehlt"
        self.felder(
            [
                ("problem", "Mein Ladekabel rutscht jeden Tag hinter den Schreibtisch."),
                ("wer", "alle, die am Schreibtisch laden"),
                ("idee", "Ein Clip klemmt an der Tischkante und hält das Kabel fest."),
                ("produkt", "Kabelkralle"),
            ]
        )
        for h in self.q("[data-grenze]").all():
            self.merke()
            self.offen()
            h.check()

    def blatt_last(self):
        L = (("hält sich an der Tischkante fest", "10-mal am Kabel ziehen"), ("passt auf eine Platte mit 25 mm", "mit dem Messschieber messen"), ("wiegt höchstens 25 g", "auf die Waage legen"), ("lässt sich mit einer Hand anbringen", "drei Leute probieren es"))  # fmt: skip
        for i, (t, p) in enumerate(L):
            self.felder([(f"muss.{i}.t", t), (f"muss.{i}.p", p)])
        self.felder([("kann.0.t", "hält zwei Kabel gleichzeitig"), ("kann.0.p", "zwei Kabel einlegen")])
        self.felder([("masse.0.t", "Tischplatte, Dicke"), ("masse.0.w", "25,1"), ("masse.1.t", "Kabel"), ("masse.1.w", "3,6")])  # fmt: skip
        n = self.zahl(".pa-last.muss li")
        self.klick("[data-dazu=muss]")
        self.fuelle(f"[data-f='muss.{n}.t']", "Zeile zu viel")
        self.klick(f"[data-weg='muss-{n}']")
        assert self.zahl(".pa-last.muss li") == n

    def blatt_teile(self):
        for i, z in enumerate((("am Tisch festhalten", "klemmen", "kleben", "beschweren"), ("Kabel festhalten", "Schlitz", "Haken", "zwei Finger"))):  # fmt: skip
            self.felder([(f"teile.{i}.t", z[0])] + [(f"teile.{i}.l.{j}", z[j + 1]) for j in range(3)])
        assert "3 · 3 = 9" in self.q(".pa-zahl").inner_text()

    def blatt_wege(self):
        for i, n in enumerate(("Klammer mit Schlitz", "Gewicht mit Haken", "Klebefuß")):
            self.felder([(f"wege.{i}.n", n)])
        self.offen()
        self.merke()
        self.bild("wege.0.bild")
        self.offen()
        self.q("[data-h=papier]").check()

    def blatt_wahl(self):
        assert self.zahl("tbody tr") == 4, "Die Kriterien aus dem Lastenheft fehlen"
        P = ((3, 1, 2), (3, 3, 3), (2, 0, 3), (3, 3, 1))
        for i, z in enumerate(P):
            self.merke()
            self.offen()
            if not i:
                self.q("[data-m='0-g']").select_option("3")
            for j, p in enumerate(z):
                self.q(f"[data-m='{i}-{j}']").select_option(str(p))
        S = self.q("tfoot td").all_inner_texts()[:3]
        soll = [str(sum(p[j] * (3 if i == 0 else 2) for i, p in enumerate(P))) for j in range(3)]
        assert S == soll, (S, soll)
        self.merke()
        self.klick(".pa-wahl label >> nth=0")
        self.felder([("darum", "Sie hält am besten und braucht keinen Kleber.")])

    def blatt_plan(self):
        if self.d.get("haken"):
            assert self.zahl("[data-h]:checked") == 2, "Die Häkchen aus der Bauzeit fehlen"
            return
        self.felder([("dokument", "Kabelkralle Lale 9a"), ("variablen.0.n", "Öffnung"), ("variablen.0.w", "24,8")])
        self.merke()
        assert "geht in Onshape nicht" in self.M[-1]
        self.felder([("variablen.0.n", "platte"), ("variablen.1.n", "wand"), ("variablen.1.w", "4")])
        for i, (f, t) in enumerate((("Linear austragen", "Grundform wie ein C"), ("Linear austragen", "Klotz am Rücken"), ("Linear austragen", "Loch und Schlitz weg"))):  # fmt: skip
            self.merke()
            self.offen()
            self.q(f"[data-schritt='{i}']").select_option(f)
            self.fuelle(f"[data-f='schritte.{i}.t']", t)

    def modell(self, k, datei, plan):
        lies = lambda name, daten: (
            self.q(".pa-datei input").set_input_files({"name": name, "mimeType": "model/stl", "buffer": daten}),
            self.s.wait_for_timeout(900),
            self.merke(),
        )
        self.merke()
        lies("plan.pdf", b"%PDF-1.7")
        assert self.zahl(".pm-satz.nein") and not self.zahl(".pa-daten")
        lies("riese.stl", stl(quader(400, 30, 10)))
        assert "Zu groß" in self.q(".pa-nicht").inner_text()
        lies(datei, plan_stl(self.s, plan))
        self.M.append(self.q(".pa-daten").inner_text().replace("\n", " "))
        assert not self.zahl(".pa-nicht"), self.q(".pa-nicht").inner_text()
        assert "auf die Seite" in self.q(".pa-tipp").inner_text()
        self.offen()
        vorher = self.q(".pa-daten li").nth(1).inner_text()
        self.q("[data-v=fuellung]").select_option("50")
        self.s.wait_for_function(
            "([w, t]) => document.querySelectorAll(w)[1].innerText != t", arg=[F + ".pa-daten li", vorher]
        )
        self.q("[data-v=fuellung]").select_option("15")
        self.s.wait_for_timeout(200)
        self.q("[data-v=farbe]").select_option("Blau")
        self.fuelle(f"[data-f='{k}.bitte']", "Bitte flach auf die Seite legen.")

    def blatt_v1(self):
        self.modell("v1", "Kabelkralle.stl", "BAUHILFEN[0].plan.slice(0, 2)")
        with self.s.expect_download() as x:
            self.klick("[data-stl]")
        assert x.value.suggested_filename == "Isarblitz_Lale_V1.stl", x.value.suggested_filename
        x.value.save_as(AUS + "v1.stl")
        # Die gespeicherte Datei ist dasselbe Teil
        n = struct.unpack("<I", open(AUS + "v1.stl", "rb").read()[80:84])[0]
        assert n > 10, n

    def blatt_preis(self):
        K = {"material": "0,28", "maschine": "1,10", "arbeit": "2,50", "verpackung": "0,30", "selbst": "4,18", "gewinn": "20", "netto": "5,02"}  # fmt: skip
        self.felder([(f"kosten.{k}", w) for k, w in K.items()])
        for falsch in ("5,02", "9,99"):
            self.fuelle("[data-f='kosten.brutto']", falsch)
            self.merke()
            self.offen()
        self.fuelle("[data-f='kosten.brutto']", "5,97")

    def blatt_test(self):
        L = ((1, "rutscht erst bei starkem Ziehen"), (3, "Öffnung nur 24,8 mm, geht nicht drauf"), (1, "9 g"), (2, ""), (3, "zu eng"))  # fmt: skip
        A = self.q(".pa-test li").all()
        assert len(A) == 5, len(A)
        for i, (e, t) in enumerate(L):
            self.merke()
            self.offen()
            self.q(".pa-test li").nth(i).locator(f".pa-urteil button >> nth={e - 1}").click()
            self.q(".pa-test li").nth(i).locator("textarea").fill(t)
        self.merke()
        self.bild("foto1")
        self.felder([("fremd.wer", "Emre"), ("fremd.wunsch", "weichere Kanten")])
        self.fuelle("[data-f='fremd.gut']", "sieht cool aus")

    def blatt_besser(self):
        t = [x.input_value() for x in self.q("[data-f$='.was']").all()]
        assert len(t) >= 3 and "24,8" in t[0], f"Durchgefallenes fehlt: {t}"
        self.felder([("aendern.0.neu", "#platte von 24,8 auf 25,5 mm"), ("aendern.1.neu", "Verrundung mit 1,5 mm")])

    def blatt_v2(self):
        self.modell("v2", "Kabelkralle V2.stl", "BAUHILFEN[0].plan")
        assert "vorher 8" in self.q(".pa-daten").inner_text(), self.q(".pa-daten").inner_text()
        self.offen()
        self.bild("zeichnung")

    def blatt_fotos(self):
        assert self.zahl(".pa-galerie img") == 2 and self.zahl(".ist-film img") == 1

    def blatt_werbung(self):
        assert "5,97" in self.q(".pa-werbepreis").inner_text()
        self.felder([("spruch", "Sitzt.")] + [(f"vorteile.{i}", t) for i, t in enumerate(("rutscht nie wieder weg", "in zwei Sekunden dran", "passt an jeden Tisch"))])  # fmt: skip
        self.felder([("ort", "Weihnachtsbazar der GBR"), ("ende", "Bricht die Klammer, drucken wir sie neu.")])

    def blatt_abnahme(self):
        for i in range(5):
            self.merke()
            self.offen()
            self.q(".pa-test li").nth(i).locator(".pa-urteil button >> nth=0").click()
        self.merke()
        self.bild("foto2")

    def blatt_rueck(self):
        self.felder([("stolz", "Der Clip hält sogar mein dickes Netzteil."), ("schwer", "Die Luft im Schlitz. Ich habe drei Werte probiert."), ("naechstes", "Platz für zwei Kabel nebeneinander.")])  # fmt: skip
        self.fuelle("[data-f=taler]", "140")


def gefuellt(x):
    """Lässt alles Leere weg. So lassen sich zwei Akten vergleichen."""
    if isinstance(x, dict):
        x = {k: gefuellt(v) for k, v in x.items()}
        return {k: v for k, v in x.items() if v not in ("", None, False, 0, -1, [], {})}
    return [y for y in (gefuellt(v) for v in x) if y not in ("", {}, [])] if isinstance(x, list) else x


def oeffne(s, knopf, datei):
    with s.expect_file_chooser() as w:
        s.locator(knopf).first.click()
    w.value.set_files(datei)


def spiele(b):
    s = neue_seite(b)
    s.goto(BASIS + "informatik.html")
    for k in STUNDEN:
        S = s.evaluate(
            f"JSON.parse(JSON.stringify(THEMEN.i246.kapitel[{k - 1}].schritte.map((x,i)=>[i+1,x.name,x.titel,x.daten,x.art]).filter(x=>x[4]=='spiel')))"
        )
        s.goto("about:blank")
        s.goto(BASIS + f"informatik.html#9-i-i246-{k}")
        s.wait_for_timeout(250)
        if k > 1:
            s.evaluate("AKTE.auf()")
            oeffne(s, ".pm-dialog [data-w=auf]", f"{AUS}akte-{k - 1}.html")
            s.wait_for_selector(".pm-dialog .pa-lage")
            t = open(f"{AUS}akte-{k - 1}.html", encoding="utf-8").read()
            vorher = json.loads(re.search(r'id="produktakte">(.*?)</script>', t, re.S)[1])
            pruef(f"{k}: Akte geöffnet, nichts verloren", gefuellt(s.evaluate("AKTE.d")) == gefuellt(vorher))
            s.locator(".pm-dialog .zu").click()
        for nr, name, titel, d, _ in S:
            s.evaluate(f"location.hash = '9-i-i246-{k}/{nr}'")
            s.wait_for_timeout(250)
            wo = f"{k}/{nr} {name}: {titel}"
            sp = Spiel(s, d or {}, k, nr)
            # Diese Blätter haben sich in der Stunde davor schon von selbst gefüllt
            wieder = name == "edi-akte" and (d["blatt"] == "fotos" or d.get("haken"))
            if sp.bereit() and not wieder:
                pruef(wo + ": noch nicht gelöst", False)
            try:
                getattr(sp, name.replace("-", "_"))()
            except Exception as e:
                FEHLER.append(wo)
                print("FALSCH  ", wo, str(e).split("\n")[0][:300], "|", " ".join(sp.M[-1:])[:200])
                s.screenshot(path=f"{AUS}fehler-{k:02}-{nr:02}.png")
                continue
            s.wait_for_timeout(120)
            pruef(wo, sp.bereit())
            leer = [m for m in sp.M if re.search(r"undefined|NaN|\[object|Infinity|[{}]", m) or not m.strip()]
            if leer:
                pruef(wo + ": Meldungen", leer, [])
            if B > 760 and s.locator(F + ".feld").evaluate("e => e.scrollHeight > e.clientHeight + 1"):
                print(f"           Hinweis: {wo} rollt ein Stück")
            if TEXTE:
                print("\n".join("           " + m.replace("\n", " ") for m in sp.M))
            if BILDER:
                s.screenshot(path=f"{AUS}{k:02}-{nr:02}-{name}.png")
        with s.expect_download() as x:
            s.evaluate("AKTE.speichern()")
        x.value.save_as(f"{AUS}akte-{k}.html")
        if k == 14:
            pruef(
                "alle Blätter der Akte sind fertig",
                s.evaluate("AKTENBLAETTER.REIHE.filter(k => !AKTENBLAETTER.lage(AKTE.d)[k][0])"),
                [],
            )
            pruef("Dateiname der Akte", x.value.suggested_filename, "Produktakte Lale Kabelkralle 9a.html")
    s.close()


# ================= Produktakte =================
BOESE = """() => {
  window.GEKNACKT = 0;
  const x = '<img src=x onerror="window.GEKNACKT++;parent.GEKNACKT++">';
  const text = "Weil der Clip fehlt </scr" + "ipt><scr" + "ipt>window.GEKNACKT++</scr" + "ipt>" + x;
  AKTE.neu();
  AKTE.aendere(d => {
    for (const k of "name klasse firma leute problem wer idee produkt darum dokument spruch ort ende taler lob stolz schwer naechstes".split(" ")) d[k] = text;
    Object.assign(d, { name: "Lale " + x, produkt: 'Clip "2" & ' + x, farbe: "rot", zeichen: "berg", welt: "tisch", wahl: "B", papier: true, pdf: true, grenzen: [0, 1, 2, 3, 4] });
    d.muss = [1, 2, 3, 4].map(e => ({ t: x, p: x, e: e % 4, b: x, z: 1 }));
    d.kann = [{ t: text, p: x, e: 3, b: x, z: 2 }];
    d.masse = [{ t: x, w: x }, { t: x, w: "12" }];
    d.teile = [1, 2].map(() => ({ t: x, l: [x, x, x] }));
    d.wege.forEach(w => { w.n = x; w.t = x; });
    d.matrix = [1, 2, 3].map(g => ({ t: x, g, p: [1, 2, 3] }));
    d.variablen = [{ n: x, w: x, t: x }];
    d.schritte = [{ f: x, t: x, ok: true }];
    d.aendern = [{ was: x, neu: x }, { was: x, neu: x }];
    d.vorteile = [x, x, x];
    d.fremd = { wer: x, gut: x, wunsch: x };
    for (const k in d.kosten) d.kosten[k] = x;
    Object.assign(d.v1, { datei: x, masse: [1, 2, 3], gramm: 3, minuten: 4, volumen: 5, nicht: ["Zu <b>groß</b> " + x], tipp: x, farbe: x, bitte: x });
  });
}"""
WERBUNG = """async () => {
  const c = document.createElement("canvas"); c.width = 80; c.height = 60;
  const x = c.getContext("2d"); x.fillStyle = "#3aa01e"; x.fillRect(0, 0, 80, 60);
  AKTE.aendere(d => d.werbung.push(c.toDataURL("image/jpeg")));
}"""


def akte(b):
    s = neue_seite(b, accept_downloads=True)
    s.goto(BASIS + "informatik.html#9-i-i246")
    s.wait_for_selector(".ei-szene svg")
    s.evaluate(BOESE)
    s.evaluate(WERBUNG)
    D = s.locator(".pm-dialog")
    s.locator(".ei-akte").click()
    schlecht = []
    for x in D.locator("[data-x]").evaluate_all("L => L.map(b => b.dataset.x)"):
        D.locator(f"[data-x={x}]").click()
        s.wait_for_timeout(120)
        if re.search(r"undefined|NaN|\[object", D.locator(".pm-innen").inner_text()):
            schlecht.append(x)
        if s.evaluate(
            "document.querySelector('.pm-innen').scrollWidth > document.querySelector('.pm-innen').clientWidth + 1"
        ):
            schlecht.append(x + " zu breit")
    pruef("Alle 17 Seiten der Akte vertragen seltsame Eingaben", schlecht, [])
    with s.expect_download() as x:
        D.locator("[data-l=speichern]").click()
    x.value.save_as(AUS + "boese.html")
    with s.context.expect_page() as neu:
        D.locator("[data-d=drucken]").click()
    neu.value.wait_for_load_state()
    s.wait_for_timeout(700)
    neu.value.close()
    D.locator(".zu").click()
    # Die gespeicherte Datei öffnet sich ohne die Webseite, und es läuft nichts Fremdes
    d = neue_seite(b)
    d.goto("file://" + AUS + "boese.html")
    d.wait_for_timeout(300)
    t = d.locator("main").inner_text()
    pruef("Gespeicherte Akte ist lesbar", all(w in t for w in ("Lastenheft", "Kalkulation", "Rückblick", "Clip")))
    pruef("In der Datei steckt kein fremdes Programm", d.evaluate("[document.scripts.length, document.images.length, window.GEKNACKT ?? 0]"), [1, 1, 0])  # fmt: skip
    d.close()
    # Plakate
    s.evaluate("location.hash = '9-i-i246-13/5'")
    s.wait_for_timeout(300)
    for i in range(3):
        s.locator(F + "[data-p=art] button").nth(i).click()
        s.wait_for_timeout(250)
    pruef("Nirgends läuft Fremdes", s.evaluate("window.GEKNACKT"), 0)
    # Lange Namen passen auf jedes Plakat
    s.evaluate(
        "AKTE.aendere(d => Object.assign(d, { produkt: 'Donaudampfschiffhalterung X', spruch: 'Hält auch bei Sturm und Regen und Schnee!', firma: 'Schraubenschlüsselkinder AG', ort: 'im Schulbazar der GBR und im Schreibwarenladen am Eck', vorteile: ['hält auch mit nassen Füßen und bei starkem Wind', 'in fünf Sekunden ohne Werkzeug angebracht, echt', 'wiegt weniger als ein Brief mit zwei Seiten drin'] }))"
    )
    zu_weit = []
    for i in range(3):
        s.locator(F + "[data-p=art] button").nth(i).click()
        s.wait_for_timeout(300)
        m = s.frame_locator(F + "iframe").locator("main")
        zu_weit += m.evaluate(
            "(m, i) => { const R = [...m.querySelectorAll('h1,.spruch,li,footer')].map(e => [e, e.getBoundingClientRect()]); return R.filter(([, r]) => r.right > 794 || r.bottom > 1123 || r.left < 0).map(([e]) => `${i}: ${e.textContent.slice(0, 30)}`) }",
            i + 1,
        )
        zu_weit += m.evaluate(
            "(m, i) => { const r = w => m.querySelector(w).getBoundingClientRect(); const [f, p] = [r('footer'), r('.preis')]; return [...m.querySelectorAll('li')].map(e => e.getBoundingClientRect()).filter(l => (l.bottom > f.top + 2 && l.top < f.bottom) || (l.right > p.left + 12 && l.left < p.right - 12 && l.bottom > p.top + 12 && l.top < p.bottom - 12)).map(l => `${i}: verdeckt`) }",
            i + 1,
        )
        s.locator(F + ".e6-blatt").screenshot(path=f"{AUS}plakat-{i + 1}.png")
    pruef("Lange Texte passen auf alle drei Plakate", zu_weit, [])
    # Falsche Dateien
    s.evaluate("location.hash = '9-i-i246'")
    s.wait_for_timeout(200)
    for name, inhalt in (("mappe.html", "<html><script type='application/json' id='projektmappe'>{}</script></html>"), ("bild.png", "PNG"), ("kaputt.html", "<script type=\"application/json\" id=\"produktakte\">{kaputt</script>")):  # fmt: skip
        vorher = s.evaluate("JSON.stringify(AKTE.d)")
        s.evaluate("AKTE.auf()")
        with s.expect_file_chooser() as w:
            D.locator("[data-d=oeffnen]").click()
        w.value.set_files({"name": name, "mimeType": "text/html", "buffer": inhalt.encode()})
        s.wait_for_timeout(250)
        m = D.locator(".pm-innen .pm-satz")
        pruef(f"{name} abgelehnt, die Akte bleibt", ["nein" in m.get_attribute("class"), len(m.inner_text()) > 20, s.evaluate("JSON.stringify(AKTE.d)") == vorher], [True, True, True])  # fmt: skip
        D.locator(".zu").click()
    # Manipulierte Werte werden beim Öffnen zurechtgestutzt
    r = s.evaluate(
        """() => { const d = AKTE.sauber({ farbe: "x", zeichen: "constructor", welt: "__proto__", muss: [null, { t: 5, e: 99 }, "x"], werbung: ["javascript:alert(1)", "data:image/svg+xml;base64,AAAA"], foto1: "http://boese.de/x.png", v1: { netz: "z:<b>", masse: ["a", 1e99] }, matrix: [{ g: 9, p: { 0: 7 } }], plakat: { art: 77 }, bank: [{ tu: "austragen", was: "neu", auf: "oben", form: "kreis", x: '"><img>', p: "</textarea>1|2" }] });
      return [d.farbe, d.zeichen, d.welt, d.muss[0].e, d.werbung.length, d.foto1, d.v1.netz, d.matrix[0].g, d.matrix[0].p[0], d.plakat.art, d.bank[0].x, d.bank[0].p] }"""
    )
    pruef("Manipulierte Akte wird gesäubert", r, ["", "", "", 3, 0, "", "", 3, 3, 3, 0, "1|2"])
    # Jede Akte hat eine zufällige Nummer. Sie bleibt beim Speichern, Öffnen und Ändern dieselbe
    r = s.evaluate(
        """() => { const da = [AKTE.d.nr]; AKTE.neu(); da.push(AKTE.d.nr); AKTE.aendere(d => (d.name = "Lale")); da.push(AKTE.d.nr); da.push(AKTE.lies(AKTENDRUCK.datei(AKTE.d)).nr);
      return [da.every(x => /^[a-z0-9]{8}$/.test(x)), da[0] != da[1], da[1] == da[2], da[2] == da[3], AKTE.sauber({ nr: "<b>" }).nr] }"""
    )
    pruef("Nummer der Akte", r, [True, True, True, True, ""])
    # Merken im Browser
    s.evaluate("AKTE.aendere(d => { d.name = 'Lale'; d.produkt = 'Merkzettel'; })")
    s.evaluate("AKTE.auf()")
    D.locator(".pm-merk input").check()
    s.wait_for_timeout(200)
    s.reload()
    s.wait_for_selector(".ei-akte")
    pruef("Auf diesem Gerät gemerkt", s.evaluate("[AKTE.d.produkt, AKTE.merkt()]"), ["Merkzettel", True])
    s.locator(".ei-akte").click()
    D.locator(".pm-merk input").uncheck()
    pruef("Nicht mehr gemerkt", s.evaluate("localStorage.getItem('akte246')"), None)
    s.close()


# ================= Druck-Check =================
def modell(b):
    s = neue_seite(b)
    s.goto(BASIS + "informatik.html#9-i-i246-8/4")
    s.evaluate("() => { AKTE.neu(); AKTE.aendere(d => (d.name = 'Lale')) }")
    s.wait_for_selector(F + ".pa-datei input", state="attached")

    def check(name, daten):
        s.locator(F + ".pa-datei input").set_input_files({"name": name + ".stl", "mimeType": "model/stl", "buffer": daten})  # fmt: skip
        s.wait_for_function("n => AKTE.d.v1.datei == n", arg=name + ".stl")
        s.wait_for_timeout(120)
        return s.evaluate("[AKTE.d.v1.nicht.join(' ').replace(/<[^>]*>/g, ''), AKTE.d.v1.tipp]")

    # Name, Dreiecke, das muss in der Meldung stehen, das im Tipp
    fuss = '{ tu: "austragen", auf: "oben", form: { rechteck: [15, 15, 25, 25] }, tiefe: 21 }'
    hut = '{ tu: "austragen", auf: "oben", ab: 20, form: { rechteck: [0, 0, 40, 40] }, tiefe: 3 }'
    unten = '{ tu: "austragen", auf: "oben", ab: -3, form: { rechteck: [0, 0, 40, 40] }, tiefe: 3.5 }'
    for name, D, nicht, tipp in (
        ("würfel", quader(20, 20, 20), "", ""),
        ("schachtel", quader(80, 80, 60), "", ""),
        ("riese", quader(90, 20, 20), "Zu groß", ""),
        ("lang", quader(20, 70, 79), "", ""),
        ("zoll", quader(2, 1, 1), "winzig", ""),
        ("folie", quader(40, 40, 0.8), "dünnste Wand", ""),
        ("offen", quader(20, 20, 20, ohne=(3,)), "Löcher", ""),
        ("drei-teile", quader(9, 9, 9) + quader(9, 9, 9, 20) + quader(9, 9, 9, 40), "3 lose Teile", ""),
        ("pilz", f"[{fuss}, {hut}]", "", "auf den Kopf"),
        ("garnrolle", f"[{fuss}, {hut}, {unten}]", "hängen in der Luft", ""),
    ):
        n, t = check(name, plan_stl(s, D) if isinstance(D, str) else stl(D))
        ok = (nicht in n if nicht else not n) and (tipp in t if tipp else not t)
        pruef(f"Druck-Check „{name}“", ok or f"{n} | {t}", True)
    # Was wieder herauskommt, ist dasselbe Teil: Rauminhalt der gespeicherten Druckdatei
    for i in range(6):
        plan = f"BAUHILFEN[{i}].plan"
        n, t = check(f"form-{i}", plan_stl(s, plan))
        V = s.evaluate(
            f"async () => {{ const m = await AKTE.modell('v1'); return [BAUEN.volumen(BAUEN.baue({plan})), BAUEN.volumen(m), AKTE.d.v1.netz.length] }}"
        )
        pruef(f"Grundform {i + 1} ist druckbar und passt in die Akte", [n, abs(V[1] / V[0] - 1) < 0.002, V[2] < 40000], ["", True, True])  # fmt: skip
    # Ohne Konto: Das Teil kommt aus Filomenas Werkbank
    s.evaluate("location.hash = '9-i-i246-7/3'")
    s.wait_for_timeout(250)
    s.locator(F + "details summary").click()
    s.locator(F + ".bank").click()
    W = s.locator(".wkb-dialog")
    W.locator("[data-tu=austragen]").click()
    W.locator("[name=b]").fill("30")
    s.wait_for_timeout(400)
    W.locator(".zu").click()
    s.evaluate("location.hash = '9-i-i246-8/4'")
    s.locator(F + "[data-bank]").click()
    s.wait_for_function("AKTE.d.v1.datei == 'aus der Werkbank'")
    pruef("Teil aus der Werkbank geholt", s.evaluate("[AKTE.d.v1.masse, AKTE.d.v1.nicht]"), [[30, 30, 20], []])
    s.close()


# ================= Dateien =================
def dateien(b):
    s = neue_seite(b)
    s.goto(BASIS + "informatik.html")
    # Alle Bilder und Dateien, die in den Stunden vorkommen, gibt es
    T = s.evaluate("JSON.stringify([THEMEN.i246, KUNDSCHAFT, BAUHILFEN])")
    fehlt = [
        u for u in set(re.findall(r"(?:bilder|excel|druckteile)/[\w./-]+\.\w+", T)) if not os.path.exists(SEITE + u)
    ]
    pruef("Alle Bilder der Stunden da", fehlt, [])
    Z = s.evaluate(
        "THEMEN.i246.kapitel.map(k => k.schritte.filter(x => !x.zusatz).reduce((a, x) => a + (x.min || 0), 0))"
    )
    pruef("Jede Stunde dauert 40 bis 45 Minuten", [z for z in Z if not 40 <= z <= 45], [])

    # Excel: Kontrollzahl und Lösung passen zur Webseite. Gerechnet wird hier von Hand.
    from openpyxl import load_workbook

    wb = load_workbook(SEITE + "excel/IT-2-4-6-kalkulation.xlsx")
    e, m = wb["Edi"], wb["Mein Produkt"]
    a = {z: e[f"B{z}"].value for z in range(5, 13)}
    kosten = [a[5] * a[6] / 1000, a[7] / 60 * a[8], a[9] / 60 * a[10], a[11]]
    selbst = sum(kosten)
    brutto = selbst * (1 + a[12]) * 1.19
    pruef("Excel: Selbstkosten 4,14 €, Verkaufspreis 5,91 €", [round(selbst, 2), round(brutto, 2)], [4.14, 5.91])
    faktor = float(re.search(r"ROUND\(B22\*([\d.]+),0\)", e["B24"].value)[1])
    code = s.evaluate("THEMEN.i246.kapitel[8].schritte.find(x => x.kontrolle).kontrolle.code")
    pruef("Excel: Kontrollzahl", str(round(brutto * faktor)), code)
    pruef("Excel: Formelfelder sind leer und frei", [w[f"B{z}"].value or w[f"B{z}"].protection.locked for w in (e, m) for z in range(14, 23)], [False] * 18)  # fmt: skip
    pruef("Excel: Blattschutz ohne Passwort, Formel der Kontrolle versteckt", [e.protection.sheet, e.protection.password, e["B24"].protection.hidden], [True, None, True])  # fmt: skip

    # Druckteile: dicht, richtig groß, und die 3MF-Dateien sind vollständig
    for f, soll in (("passungslehre", (100, 28, 12)), ("bolzen", (16, 16, 30)), ("klemmast-v1", (103.5, 55.6, 20)), ("klemmast-v2", (103.5, 55.6, 20)), ("form-1-klammer", (48, 33.5, 20)), ("form-6-schild", (70, 28, 4.2))):  # fmt: skip
        roh = open(f"{SEITE}druckteile/edi/{f}.stl", "rb").read()
        n = struct.unpack("<I", roh[80:84])[0]
        P = [struct.unpack("<12f", roh[84 + 50 * i : 132 + 50 * i])[3:] for i in range(n)]
        E = [tuple(round(x, 3) for x in d[j : j + 3]) for d in P for j in (0, 3, 6)]
        gross = [round(max(p[i] for p in E) - min(p[i] for p in E), 1) for i in range(3)]
        K = [(E[3 * i + j], E[3 * i + (j + 1) % 3]) for i in range(n) for j in range(3)]
        dicht = len(K) == len(set(K)) and all((q, p) in set(K) for p, q in K[:400])
        pruef(f"Druckteil {f}", [len(roh) == 84 + 50 * n, gross, dicht], [True, list(soll), True])
    for f, teile in (("passungslehre", 3), ("musterkoffer", 8)):
        with zipfile.ZipFile(f"{SEITE}druckteile/edi/{f}.3mf") as z:
            x = z.read("3D/3dmodel.model").decode()
            pruef(
                f"{f}.3mf: {teile} Teile", [z.testzip(), x.count("<object "), x.count("<item ")], [None, teile, teile]
            )

    s.goto(BASIS + "produktentwicklung.html")
    pruef("Seite für Lehrkräfte: 14 Stunden", s.locator("main table").first.locator("tbody tr").count(), 14)
    L = s.evaluate("[...document.querySelectorAll('main a[href]')].map(a => a.getAttribute('href'))")
    pruef("Seite für Lehrkräfte: alle Dateien da", [u for u in L if not re.match("https://|#|mailto:", u) and not os.path.exists(SEITE + u.split("#")[0])], [])  # fmt: skip
    titel = s.locator("main table").first.locator("tbody th").all_inner_texts()
    s.goto(BASIS + "informatik.html")
    pruef("Seite für Lehrkräfte: Titel wie in den Stunden", titel, s.evaluate("THEMEN.i246.kapitel.map(k => k.titel)"))
    for breite in (1366, 820, 390):
        s.set_viewport_size({"width": breite, "height": 800})
        s.goto(BASIS + "produktentwicklung.html")
        s.wait_for_timeout(100)
        pruef(f"Seite für Lehrkräfte bei {breite} Pixeln: rollt nicht zur Seite", s.evaluate("document.documentElement.scrollWidth <= innerWidth"))  # fmt: skip
    s.close()


if __name__ == "__main__":
    os.makedirs(AUS, exist_ok=True)
    BASIS = server()
    with sync_playwright() as p:
        b = p.chromium.launch(channel="chrome")
        if STUNDEN:
            spiele(b)
        for name, f in (("akte", akte), ("modell", modell), ("dateien", dateien)):
            if name in TEIL or not WAS or WAS in (["bilder"], ["texte"]):
                f(b)
        b.close()
    print("\n" + (f"{len(FEHLER)} Fehler: " + "; ".join(FEHLER) if FEHLER else "Alles in Ordnung."))
    sys.exit(bool(FEHLER))

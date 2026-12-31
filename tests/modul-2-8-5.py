"""Modul 2.8.5 (Vier im Bau): Ein erfundenes Team arbeitet alle 14 Stunden durch. Es füllt seine Projektmappe mit der
Maus aus, speichert sie am Ende jeder Stunde als Datei und öffnet sie in der nächsten Stunde auf einer frisch geladenen
Seite wieder. Jedes Spiel wird zuerst falsch und dann richtig gelöst. Danach kommen die Mappe, das Prägewerk und die
Vorlagen dran. Dauert etwa vier Minuten.

python3 tests/modul-2-8-5.py             alles
python3 tests/modul-2-8-5.py 3 5         nur Stunde 3 und 5 (mit der Mappe aus dem letzten vollen Durchgang)
python3 tests/modul-2-8-5.py mappe       nur die Projektmappe: großes Fenster, Dateien, Rückfragen, Ausdruck
python3 tests/modul-2-8-5.py praegewerk  nur das Prägewerk: Ist jeder Körper dicht?
python3 tests/modul-2-8-5.py dateien     nur Vorlagen, Links in der Bauhilfe, Aushänge und die Seite projektbau.html
python3 tests/modul-2-8-5.py bilder 5    dazu nach jedem Spiel ein Bild in /tmp/w/vier-im-bau
python3 tests/modul-2-8-5.py texte 5     dazu alle Meldungen
python3 tests/modul-2-8-5.py 1024x690 5  anderer Bildschirm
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
TEIL = {"mappe", "praegewerk", "dateien"} & set(WAS)
STUNDEN = [int(x) for x in WAS if x.isdigit()] or ([] if TEIL else list(range(1, 15)))
AUS = "/tmp/w/vier-im-bau/"
FEHLER = []
F = ".folie:not([hidden]) "
TEAM = [("Mia", "zeichnen"), ("Ben", "programmieren"), ("Lena", "organisieren"), ("Emre", "basteln")]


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


def foto(farbe="#7fb3d5", art="JPEG"):
    """Ein Bild, wie es ein Tablet macht: groß, mit Ortsangabe in den Kameradaten"""
    bild = Image.new("RGB", (2400, 1800), farbe)
    ImageDraw.Draw(bild).ellipse([700, 400, 1700, 1400], fill="#ffd21f", outline="#111", width=30)
    e = Image.Exif()
    e[0x010F] = "GEHEIME-KAMERA"
    aus = io.BytesIO()
    bild.save(aus, art, **({"exif": e} if art == "JPEG" else {}))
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


# ================= Ein Team spielt alle Stunden durch =================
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
        t = self.q(".satz")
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

    # ---------- Spiele ----------
    def zuteilen(self):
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

    def boerse(self):
        self.klick(".b5-brett [data-stern=eigene]")
        for x in ("pausenspiel", "helfer", "rundgang"):
            self.klick(f"[data-k={x}]")
            assert self.q(".b5-auftrag img").count() == 2
            self.klick(".b5-knopfzeile .b5-stern")
            self.satz()
            self.klick(".zurueck")
        # Der vierte Stern geht nicht mehr
        assert self.zahl(".b5-stern.an") == 3
        self.klick(".b5-brett [data-stern=beruf]")
        self.satz("nein")
        for x in ("eigene", "rundgang"):
            if self.zahl(f".b5-brett [data-stern={x}].an"):
                self.klick(f".b5-brett [data-stern={x}]")
        self.klick(".b5-brett [data-stern=rundgang]")
        assert self.zahl(".b5-stern.an") == 3
        self.satz("ja")

    def punkte(self):
        for i, _ in enumerate(TEAM):
            for j in range(3):
                self.klick(f".b5-urnen button:nth-child({1 if j < 2 or i < 3 else 2})")
            self.klick(".b5-urnen button:nth-child(1)")  # ein Punkt zurück und noch einmal
            self.klick(".b5-urnen button:nth-child(1)")
            self.weiter()
        self.offen()
        self.satz()
        self.klick(".b5-urnen .sieger")
        self.satz("ja")

    def gespraech(self):
        d = self.d
        gut = [i for i, f in enumerate(d["fragen"]) if f["art"] == "offen"]
        schlecht = [i for i, f in enumerate(d["fragen"]) if f["art"] != "offen"]
        for i in schlecht + gut[: d["hoechstens"] - len(schlecht)]:
            self.klick(f"[data-i='{i}']")
            self.satz()
        self.offen()
        self.weiter()
        for i in schlecht[:1] + gut:
            self.klick(f"[data-i='{i}']")
            self.satz()
        self.satz("ja")

    def grabung(self):
        R = self.d["runden"]
        for r in R:
            K = {c["k"]: c for c in r["karten"]}
            zu = {tuple(x) for x in r.get("zu", [])}

            def darf(x, z, s, L):
                c = K[x]
                if (c.get("nur", z) != z) or (r["leute"][z].get("nur") and c.get("nur") != z):
                    return False
                if s + c["l"] > r["stunden"] or any((z, t) in zu for t in range(s, s + c["l"])):
                    return False
                if any(zz == z and ss < s + c["l"] and s < ss + K[y]["l"] for y, (zz, ss) in L.items()):
                    return False
                return all(v in L and L[v][1] + K[v]["l"] <= s for v in c.get("nach", []))

            def suche(L):
                if len(L) == len(K):
                    return L
                for x in K:
                    if x in L or any(v not in L for v in K[x].get("nach", [])):
                        continue
                    for s in range(r["stunden"]):
                        for z in range(len(r["leute"])):
                            if darf(x, z, s, L):
                                e = suche({**L, x: (z, s)})
                                if e:
                                    return e
                    return None
                return None

            L = suche({})
            assert L, "Der Plan geht nicht auf"
            # Zuerst eine Karte zu früh: Sie wird rot und lässt sich wieder aufnehmen
            x = next(x for x, c in K.items() if c.get("nach"))
            z = K[x].get("nur", 0)
            self.klick(f"[data-k={x}]")
            self.klick(f"[data-z='{z}'][data-s='0']")
            self.satz("nein")
            assert self.zahl(".b5-stein.nein") == 1
            self.klick(f"[data-k={x}]")
            self.klick(f"[data-k={x}]")
            for x, (z, s) in L.items():
                self.klick(f"[data-k={x}]")
                self.klick(f"[data-z='{z}'][data-s='{s}']")
                self.satz()
            self.satz("ja")
            if r is not R[-1]:
                self.offen()
                self.weiter()
                self.satz()

    def uhr(self):
        self.s.clock.install()
        self.klick(".los")
        self.s.clock.run_for(30_000)
        assert self.q(".b5-ring text").first.text_content() != f"{self.d['abschnitte'][0][1]}:00", "Die Uhr steht"
        self.klick(".los")
        self.klick(".mehr")
        self.klick(".los")
        self.s.clock.run_for((self.d["abschnitte"][0][1] + 1) * 60_000)
        self.satz("ja")
        self.klick(".naechst")
        for _ in self.d["abschnitte"][1:]:
            self.klick(".naechst")
        if self.d.get("feld"):
            self.offen()
            self.q(".b5-ergebnis input").fill("viele")
            self.offen()
            self.q(".b5-ergebnis input").fill("")
            self.klick(".b5-ergebnis input")
            self.s.keyboard.type("12")
            assert self.q(".b5-ergebnis input").input_value() == "12", "Der Cursor war nach der ersten Ziffer weg"
        self.satz("ja")

    def runde(self):
        self.klick("[data-p=b]")
        assert "fehlt" in self.q("[data-p=b]").inner_text()
        self.klick("[data-p=b]")
        if self.k == 9:
            self.klick("[data-p=d]")  # Emre fehlt heute
        self.weiter()
        for _ in range(3 if self.k == 9 else 4):
            self.offen()
            self.M.append(self.q(".b5-runde h3").inner_text())
            self.weiter()
        self.satz("ja")
        self.M.append(self.q(".b5-runde").inner_text())

    def bauzeit(self):
        # Alle offenen Pakete bis zu dieser Stunde fertig machen
        self.s.clock.install()
        for _ in range(60):
            offen = self.q(".b5-pakete li:not(.s3) .pm-stand")
            if not offen.count():
                break
            offen.first.click()
        self.klick(".los")
        halb = self.d["minuten"] * 30_000
        self.s.clock.run_for(halb + 1000)
        assert self.q(".b5-wechsel").is_visible(), "Zur Halbzeit wird nicht getauscht"
        self.klick(".b5-wechsel button")
        self.klick("[data-m='300']")
        self.klick(".b5-klapp summary >> nth=1")
        self.weiter()
        self.satz()
        H = self.q(".b5-sichern input")
        self.offen()
        for i in range(H.count()):
            H.nth(i).check()
        self.satz("ja")

    def hilfe(self):
        self.klick(".los")
        self.offen()
        self.klick(".mehr")
        self.weiter()
        self.satz("ja")

    def chef(self):
        for schlecht in (True, False):
            for lage in self.d["lagen"]:
                w = sorted(range(len(lage["wahl"])), key=lambda j: sum(lage["wahl"][j][1]))
                self.klick(f"[data-j='{w[0] if schlecht else w[-1]}']")
                self.satz("nein" if schlecht else "ja")
                self.weiter()
            if schlecht:
                self.satz("nein")
                self.offen()
                self.weiter()
        self.satz("ja")

    def suchbild(self):
        def tipp(x, y):
            k = self.q(".b5-suchbild svg").bounding_box()
            m = k["width"] / self.d["b"]
            self.s.mouse.click(k["x"] + x * m, k["y"] + y * m)

        tipp(110, 200)  # Auf dem Stilblatt ist alles richtig
        self.satz()
        assert "Ordnung" in self.M[-1]
        for i, (x, y, *_) in enumerate(self.d["stellen"]):
            self.offen()
            tipp(x, y)
            self.satz("ja")
        assert self.zahl("circle") == len(self.d["stellen"])

    def testlabor(self):
        # Die App macht wirklich, was in den Testfällen steht
        app = lambda a: self.klick(f".b5-app [data-a={a}]")
        titel = lambda: self.q(".b5-app h5").inner_text()
        gesehen = []
        for u in self.d["uebungen"]:
            app("wurf")
            gesehen.append(titel())
            app("zurueck")
            ziel = titel()
            assert ziel == ("Anleitung" if u.get("zurueck") else "Zappelwürfel"), f"{u['t']}: {ziel}"
            if ziel == "Anleitung":
                app("start")
        assert len(set(gesehen)) == len(self.d["uebungen"]), gesehen
        app("wurf")
        app("ton")
        assert "TRÖÖ" in self.q(".b5-app").inner_text()
        app("fertig")
        assert titel() == "Geschafft!"
        U = [f[2] for f in self.d["faelle"]]
        for i, ok in enumerate(U):
            self.klick(f"[data-f='{i}'][data-u='{int(ok if i else not ok)}']")
        self.weiter()
        self.satz("nein")
        self.offen()
        self.klick(f"[data-f='0'][data-u='{int(U[0])}']")
        self.weiter()
        self.satz("ja")

    def pitch(self):
        for i, r in enumerate(self.d["runden"]):
            j = next(j for j, w in enumerate(r["wahl"]) if w[1] == (i != 0))
            self.klick(f"[data-j='{j}']")
            self.satz("ja" if i else "nein")
            self.weiter()
        self.satz("ja")
        assert self.zahl(".b5-publikum .wach") == len(self.d["publikum"])

    def messe(self):
        for _ in range(2):
            self.klick(".los")
            self.offen()
            self.weiter()
            self.satz("ja")

    def schild(self):
        with self.s.context.expect_page() as neu:
            self.weiter()
        neu.value.wait_for_load_state()
        t = neu.value.locator("main").inner_text()
        assert "Nussjagd" in t and all(n in t for n, _ in TEAM), t
        assert neu.value.evaluate("[...document.images].every(b => b.naturalWidth > 0)"), "Das Bild fehlt"
        neu.value.close()
        self.satz("ja")

    def praegewerk(self):
        self.klick("[data-art=medaille]") if self.zahl("[data-art=medaille]") else None
        with self.s.expect_download() as d:
            self.klick(".pw-knoepfe button >> nth=0")
        assert d.value.suggested_filename.endswith(".stl"), d.value.suggested_filename

    def abgabe(self):
        self.M.append(self.q(".b5-abgabe").inner_text())
        assert "Alles ist vollständig" in self.M[-1], self.M[-1]
        self.offen()
        assert self.q("input").is_disabled()
        with self.s.expect_download():
            self.klick(".speichern")
        self.q("input").check()
        self.satz("ja")

    # ---------- Blätter der Projektmappe ----------
    def mappe(self):
        blatt = self.d["blatt"]
        if blatt not in ("quellen",):
            assert self.k == 1 or self.zahl(".pm-leiste b"), "Es ist keine Mappe offen"
        fertig = self.q(".pm-satz.ja").count()
        getattr(self, "blatt_" + blatt)()
        assert self.zahl(".pm-satz.ja"), "Blatt ist nicht fertig: " + self.q(".pm-satz").inner_text()
        self.M.append(self.q(".pm-satz").inner_text() + (" (war schon fertig)" if fertig else ""))

    def merke(self):
        self.M.append(self.q(".pm-satz").inner_text())

    def fuelle(self, wo, text):
        self.q(wo).first.fill(text)

    def blatt_team(self):
        self.merke()
        self.fuelle("[data-f=teamname]", "Die Wühlmäuse")
        self.fuelle("[data-f=klasse]", "8a")
        for i, (n, k) in enumerate(TEAM):
            if i > 1:
                self.klick("[data-tu=person]")
            # Tippen wie ein Mensch: Namen schreiben, mit der Tabulatortaste ins nächste Feld, weiterschreiben
            self.klick(f"[data-f='team.{i}.n']")
            self.s.keyboard.type(n)
            self.s.keyboard.press("Tab")
            self.s.keyboard.type(k)
        self.merke()
        for r, w in zip(("sprechen", "planen", "bauen", "pruefen"), ("Mia", "Lena", "Emre", "Ben")):
            self.offen()
            self.q(f"[data-rolle={r}]").select_option(label=w)
        T = self.s.evaluate("MAPPE.d.team.map(p => [p.n, p.k])")
        assert T == [list(x) for x in TEAM], T

    def blatt_regeln(self):
        self.merke()
        self.klick("[data-regel] >> nth=0")
        self.klick("[data-regel] >> nth=2")
        self.klick("[data-regel] >> nth=2")
        self.klick("[data-regel] >> nth=1")
        self.offen()
        self.fuelle(".pm-eigene input", "Bei uns wird gelacht & <b>nie</b> geschimpft.")
        self.klick(".pm-eigene button")
        assert self.zahl("[aria-pressed=true]") == 3
        assert "<b>nie</b>" in self.q(".pm-chips").inner_text()

    def blatt_auftrag(self):
        assert self.q("[data-projekt]").input_value() == "pausenspiel", "Der Auftrag aus der Abstimmung fehlt"
        self.merke()
        self.fuelle("[data-f=name]", "Nussjagd")
        self.merke()
        self.fuelle("[data-f=kunde]", "die 5. Klassen in der zweiten Pause")
        self.offen()
        self.merke()
        self.fuelle("[data-f=warum]", "Uns gefällt daran, dass man es wirklich anfassen kann.")

    def blatt_ziele(self):
        self.merke()
        self.fuelle("[data-f=ziel]", "Am Ende gibt es ein Brettspiel für die Pause, damit niemand allein herumsteht.")
        self.merke()
        self.klick("[data-tu=vorschlag]")
        n = self.zahl(".pm-ziele.muss li")
        assert n > 3
        self.klick("[data-ziel=muss]")
        self.fuelle(".pm-ziele.muss li:last-child textarea", "Auf einem Bein kann man dabei auch stehen.")
        self.klick(".pm-ziele.muss li:last-child .pm-weg")
        assert self.zahl(".pm-ziele.muss li") == n
        self.fuelle(".pm-ziele.muss li:first-child textarea", "Zwei bis vier Leute können mitspielen, auch Lehrkräfte.")

    def blatt_entwurf(self):
        self.merke()
        self.fuelle("[data-f=idee]", "Vier Eichhörnchen sammeln Nüsse. Wer zuerst fünf Nüsse im Baum hat, gewinnt.")
        self.merke()
        self.lade_foto("entwurf")
        self.merke()
        for i in range(self.zahl("[data-h^='muss']")):
            self.q(f"[data-h='muss.{i}.e']").check()

    def lade_foto(self, wo):
        # Etwas, das kein Bild ist, wird abgelehnt
        self.q(f"[data-foto={wo}]").set_input_files(
            {"name": "bild.jpg", "mimeType": "image/jpeg", "buffer": b"kein Bild"}
        )
        self.s.wait_for_function("w => document.querySelector(w)", arg=F + ".pm-satz.nein")
        self.merke()
        self.q(f"[data-foto={wo}]").set_input_files({"name": "foto.jpg", "mimeType": "image/jpeg", "buffer": foto()})
        self.s.wait_for_function("w => document.querySelector(w)", arg=F + f"[data-fotos={wo}] img")
        g = self.s.evaluate(
            f"() => {{ const b = MAPPE.d.bilder.{wo}.at(-1), i = document.querySelector('{F}[data-fotos={wo}] img'); return [i.naturalWidth, i.naturalHeight, atob(b.split(',')[1]).includes('GEHEIME')] }}"
        )
        assert g == [1100, 825, False], f"Foto nicht verkleinert oder Kameradaten noch da: {g}"

    def blatt_plan(self):
        if self.k == 5:
            self.merke()
            self.klick("[data-tu=vorschlag]")
            self.merke()
            n = self.zahl(".pm-pakete li")
            for i in range(n):
                self.q(f".pm-pakete li:nth-child({i + 1}) [data-p=wer]").select_option(label=TEAM[i % 4][0])
            for v in ("brett", "zeit", "liste"):
                self.klick(f"[data-sicht={v}]")
                if v == "zeit":
                    assert self.zahl(".pm-zeit td span") == n
                if v == "brett":
                    assert self.zahl(".pm-brett li") == n
                    self.klick(".pm-brett [data-um='1']")
                    self.klick(".pm-brett .s1 [data-um='-1']")
        if self.k == 11:
            n = self.zahl(".pm-pakete li")
            self.klick("[data-tu=paket]")
            self.fuelle(".pm-pakete li:last-child input", "Startspieler in der Anleitung erklären")
            self.q(".pm-pakete li:last-child [data-p=wer]").select_option(label="Mia")
            li = self.q(".pm-pakete li").filter(has=self.s.locator("input[value^='Startspieler']"))
            li.locator("[data-p=bis]").select_option("12")
            assert self.zahl(".pm-pakete li") == n + 1
        if self.k == 8:
            # Aus dem Test in Stunde 6 kam ein Paket ohne Namen in den Plan
            self.merke()
            assert "keinen Namen" in self.M[-1]
            ohne = self.q(".pm-pakete li [data-p=wer]")
            for i in range(ohne.count()):
                if not ohne.nth(i).input_value():
                    ohne.nth(i).select_option(label="Ben")

    def blatt_tagebuch(self):
        self.merke()
        F1 = self.q("[data-was]:not([disabled])")
        F1.first.fill("Ich habe gearbeitet.")
        self.q("[data-was]:not([disabled]) >> nth=1").focus()
        assert self.zahl(".schwammig") == 1, "„Ich habe gearbeitet“ ist zu ungenau"
        self.merke()
        F1.first.fill("")
        F1.first.focus()
        self.klick("[data-anfang] >> nth=0")
        self.s.keyboard.type("den Spielplan")
        assert F1.first.input_value() == "Ich habe den Spielplan gezeichnet.", F1.first.input_value()
        for i in range(1, F1.count()):
            F1.nth(i).fill(f"Ich habe in Stunde {self.k} Teil {i} gebaut und ausprobiert.")
        self.offen()
        self.merke()
        self.fuelle("[data-tb=gut]", "Der Spielplan ist schon schön.")
        # Mitten im Satz ist das Blatt fertig. Der Cursor muss trotzdem im Feld bleiben.
        self.klick("[data-tb=hakt]")
        self.s.keyboard.type("nichts" if self.k % 2 else "Die Figur kippt noch um.")
        t = self.q("[data-tb=hakt]").input_value()
        assert t in ("nichts", "Die Figur kippt noch um."), f"Der Cursor war weg: {t}"

    def blatt_test(self):
        self.merke()
        n = 2
        for i in range(n):
            self.klick(".pm-form button.hell:not([data-r])")  # ohne Beobachtung geht nichts
            self.fuelle("[name=wer]", f"Team {i + 1}")
            self.fuelle(
                "[name=gesehen]", "Sie wussten nicht, wer anfängt." if i else "Der Würfel rollt immer vom Tisch."
            )
            self.fuelle("[name=idee]", "" if i else f"Rand um das Spielfeld ({self.k})")
            self.klick(".pm-form button.hell:not([data-r])")
            self.merke()
        if self.k == 6:
            self.klick("[data-paket]")
            assert "steht im Plan" in self.q(".pm-tests").inner_text()

    def blatt_druck(self):
        lies = (
            lambda name, daten: (
                self.q(".pm-stl input").set_input_files({"name": name, "mimeType": "model/stl", "buffer": daten}),
                self.s.wait_for_timeout(250),
                self.M.append(self.q(".pm-stlergebnis").inner_text()),
            )[-1]
            or self.M[-1]
        )
        if self.k == 8:
            self.merke()
            self.q("[data-h=ohneDruck]").check()
            assert self.zahl(".pm-satz.ja")
            self.q("[data-h=ohneDruck]").uncheck()
            assert "nicht lesen" in lies("plan.pdf", b"%PDF-1.7")
            assert not self.zahl("tbody tr")
            assert "Löcher" in lies("offen_v1.stl", stl(quader(20, 20, 10, ohne=(3,))))
            assert "0,6 mm dick" in lies("platte_v1.stl", stl(quader(40, 30, 0.6)))
            assert "Zu groß" in lies("riese_v1.stl", stl(quader(400, 30, 10)))
            assert "hängen in der Luft" in lies(
                "pilz_v1.stl", stl(quader(10, 10, 20) + quader(40, 40, 3, -15, -15, 20))
            )
            for _ in range(4):
                self.klick("tbody .pm-weg")
            t = lies("Eichhoernchen_v2.stl", stl(quader(20, 15, 30)))
            assert "20 × 15 × 30 mm" in t and "kommt damit zurecht" in t, t
            lies("Eichhoernchen_v2.stl", stl(quader(22, 18, 30)))
            assert self.zahl("tbody tr") == 1, "Dieselbe Datei darf nur einmal in der Liste stehen"
            self.fuelle("[data-f='druck.0.farbe']", "alle vier")
            self.fuelle("[data-f='druck.0.zahl']", "4")
        else:
            self.klick("[data-tu=teil]")
            self.fuelle("tbody tr:last-child input", "Würfel")
            self.q("[data-druck='0']").select_option("passt")

    def blatt_quellen(self):
        self.merke()
        self.fuelle("[data-f='quellen.0.was']", "Schrift Poppins")
        self.fuelle("[data-f='quellen.0.woher']", "fonts.google.com, 12.2.2027")
        self.q("[data-darf='0']").select_option("wissen wir noch nicht")
        self.merke()
        self.q("[data-darf='0']").select_option("CC0 oder gemeinfrei")
        self.merke()
        self.q("[value=ja]").check()
        self.offen()
        self.merke()
        # Dasselbe Blatt im großen Fenster nimmt dieser Seite den Punkt nicht weg
        self.klick("[data-l=auf]")
        assert self.s.locator(".pm-dialog [value=ja]").is_checked()
        self.s.locator(".pm-dialog .zu").click()
        assert self.q("[value=ja]").is_checked(), "Der Punkt bei „Ja“ ist verschwunden"
        self.fuelle("[data-f=kiwas]", "telli hat uns zehn Ideen für Ereigniskarten genannt.")

    def blatt_produkt(self):
        self.merke()
        self.lade_foto("produkt")
        self.fuelle(
            "[data-f=geht]", "Zuerst stellt jeder sein Eichhörnchen auf den Startbaum. Dann würfelt man reihum."
        )
        self.fuelle("[data-f=besonders]", "Die Nüsse kann man klauen.")
        n = self.zahl("[data-h^='muss']")
        for i in range(n - 1):
            self.q("[data-h^='muss']").nth(i).check()
        self.offen()
        self.merke()
        self.fuelle("[data-f=weg]", "Die Schachtel ist zu groß geworden, wir nehmen eine Tüte.")

    def blatt_vortrag(self):
        self.merke()
        for i, k in enumerate(("problem", "loesung", "zeigen", "weg", "schluss")):
            self.q(f"[data-wer={k}]").select_option(label=TEAM[i % 3][0])
            self.fuelle(f"[data-f='vortrag.{k}.t']", f"Stichwort {i + 1}, Beispiel")
        self.offen()
        self.merke()  # Emre sagt noch nichts
        assert "Emre" in self.M[-1]
        self.q("[data-wer=schluss]").select_option(label="Emre")
        self.fuelle("[data-f=material]", "Tisch, zwei Stühle, Standschild")

    def blatt_messe(self):
        self.merke()
        for i in range(3):
            self.offen()
            self.fuelle("[name=stand]", f"Stand {i + 1}")
            self.fuelle("[name=gut]", "Das Schloss aus dem 3D-Drucker ist super.")
            self.fuelle("[name=tipp]", "Wie lange braucht man dafür?" if i else "")
            self.q(f"[name=sterne][value='{i + 1}']").check()
            self.klick("form button.hell")
            self.merke()

    def blatt_rueck(self):
        for i, (n, _) in enumerate(TEAM):
            self.klick(f"[data-kopf] >> nth={i}")
            self.merke()
            w = "abcd"[i]
            self.fuelle(f"[data-f='rueck.{w}.stolz']", f"Ich, {n}, habe geschafft, dass alles passt.")
            self.fuelle(f"[data-f='rueck.{w}.gelernt']", "Ich kann jetzt Ebenen benutzen.")
            self.fuelle(f"[data-f='rueck.{w}.anders']", "Beim nächsten Projekt teste ich früher.")
        self.offen()
        self.merke()
        self.q("[value='3']").check()


def gefuellt(x):
    """Lässt alles Leere weg. So lassen sich zwei Mappen vergleichen."""
    if isinstance(x, dict):
        x = {k: gefuellt(v) for k, v in x.items()}
        return {k: v for k, v in x.items() if v not in ("", None, False, 0, [], {})}
    return [gefuellt(v) for v in x] if isinstance(x, list) else x


def oeffne(s, knopf, datei):
    with s.expect_file_chooser() as w:
        s.locator(knopf).first.click()
    w.value.set_files(datei)


def spiele(b):
    s = neue_seite(b)
    s.goto(BASIS + "informatik.html")
    for k in STUNDEN:
        S = s.evaluate(
            f"JSON.parse(JSON.stringify(THEMEN.i285.kapitel[{k - 1}].schritte.map((x,i)=>[i+1,x.name,x.titel,x.daten,x.art]).filter(x=>x[4]=='spiel')))"
        )
        s.goto("about:blank")
        s.goto(BASIS + f"informatik.html#8-i-i285-{k}")
        s.wait_for_timeout(250)
        if k > 1:
            assert "leer" in s.locator(F + ".vb-tafel").get_attribute("class")
            oeffne(s, F + ".vb-oeffnen", f"{AUS}mappe-{k - 1}.html")
            s.wait_for_selector(F + ".vb-mappe")
            t = open(f"{AUS}mappe-{k - 1}.html", encoding="utf-8").read()
            vorher = json.loads(re.search(r'id="projektmappe">(.*?)</script>', t, re.S)[1])
            pruef(f"{k}: Mappe geöffnet, nichts verloren", gefuellt(s.evaluate("MAPPE.d")) == gefuellt(vorher))
        for nr, name, titel, d, _ in S:
            s.evaluate(f"location.hash = '8-i-i285-{k}/{nr}'")
            s.wait_for_timeout(200)
            wo = f"{k}/{nr} {name}: {titel}"
            sp = Spiel(s, d, k, nr)
            # Manches Blatt ist schon fertig, wenn man es zum zweiten Mal sieht
            wieder = name == "projekt-mappe" and (d["blatt"], k) in (("plan", 8), ("plan", 11), ("druck", 10))
            if sp.bereit() and not wieder:
                pruef(wo + ": noch nicht gelöst", False)
            try:
                getattr(sp, name.replace("projekt-", ""))()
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
            if s.locator(F + ".feld").evaluate("e => e.scrollHeight > e.clientHeight + 1") and B > 760:
                print(f"           Hinweis: {wo} rollt ein Stück")
            if TEXTE:
                print("\n".join("           " + m.replace("\n", " ") for m in sp.M))
            if BILDER:
                s.screenshot(path=f"{AUS}{k:02}-{nr:02}-{name}.png")
        with s.expect_download() as x:
            s.evaluate("MAPPE.speichern()")
        x.value.save_as(f"{AUS}mappe-{k}.html")
        if k == 14:
            pruef(
                "alle Blätter der Mappe sind fertig",
                s.evaluate("BLAETTER.REIHE.filter(k => !BLAETTER.lage(MAPPE.d)[k][0])"),
                [],
            )
    s.close()


# ================= Projektmappe =================
def muster(s):
    """Eine gefüllte Mappe mit bösartigen Namen. Nichts davon darf als Programm laufen."""
    s.evaluate("""() => {
      window.GEKNACKT = 0;
      const boese = '<img src=x onerror="window.GEKNACKT++;parent.GEKNACKT++">';
      MAPPE.neu();
      MAPPE.aendere(d => {
        Object.assign(d, { teamname: "Die " + boese, klasse: "8a", projekt: "helfer", name: 'Haken "2" & ' + boese, kunde: boese, warum: "Weil der Haken fehlt </script><script>window.GEKNACKT++</script>", ziel: "Am Ende gibt es einen Haken, damit nichts mehr herumliegt." });
        d.team = [["a", "Mia"], ["b", boese], ["c", "Lena"]].map(([id, n]) => ({ id, n, k: "malen " + boese }));
        d.rollen = { sprechen: "a", planen: "b", bauen: "c", pruefen: "b" };
        d.regeln = ["Eins", "Zwei", boese];
        d.muss = AUFTRAEGE.helfer.muss.map(t => ({ t, e: true, ok: true }));
        d.kann = [{ t: boese, e: false, ok: false }];
        d.idee = boese; d.papier = true;
        d.pakete = AUFTRAEGE.helfer.pakete.map(([t, bis], i) => ({ id: "p" + i, t: i ? t : boese, bis, wer: "abc"[i % 3], stand: i % 4 }));
        for (let n = 2; n < 14; n++) d.tagebuch[n] = { tag: "2027-02-" + (10 + n), was: { a: "Ich habe gemessen.", b: boese, c: "Ich habe gebaut." }, fehlt: n == 5 ? ["b"] : [], gut: boese, hakt: "nichts" };
        d.tests = ["Prototyp", "Endtest", "Endtest"].map(runde => ({ runde, wer: boese, aufgabe: boese, gesehen: boese, idee: boese }));
        d.druck = [{ teil: boese, datei: "haken_v2.stl", masse: "20 × 20 × 30", gramm: "8", farbe: "rot", zahl: "2", stand: "gedruckt" }];
        d.quellen = [{ was: boese, woher: boese, darf: "selbst gemacht" }]; d.ki = "ja"; d.kiwas = boese;
        d.geht = boese; d.besonders = boese; d.ohneBild = true; d.weg = boese;
        for (const [k] of BLAETTER.TEILE) d.vortrag[k] = { wer: "a", t: boese };
        d.messe = [{ stand: boese, gut: boese, tipp: boese, sterne: "3" }];
        d.rueck = { a: { stolz: boese, gelernt: boese, anders: boese } }; d.regelnote = 3; d.material = boese;
      });
    }""")


def mappe(b):
    s = neue_seite(b, accept_downloads=True)
    s.goto(BASIS + "informatik.html#8-i-i285")
    s.wait_for_selector(".vb-szene svg")
    muster(s)
    D = s.locator(".pm-dialog")
    s.locator(".vb-mappe").click()
    namen = D.locator("[data-x]").all_inner_texts()
    pruef("großes Fenster: 15 Reiter", len(namen), 15)
    for i, n in enumerate(namen):
        D.locator("[data-x]").nth(i).click()
        s.wait_for_timeout(40)
        t = D.locator(".pm-innen").inner_text()
        if len(t) < 30 or re.search(r"undefined|NaN|\[object", t):
            pruef(f"Blatt {n}", t[:200], "Inhalt")
        if n.strip(" ✓\n") == "Tagebuch":
            D.locator("[data-tag='7']").click()
            pruef("Tagebuch blättert", "Stunde 7" in D.locator(".pm-innen").inner_text())
        breit = s.evaluate(
            "(() => { const e = document.querySelector('.pm-innen'); return e.scrollWidth - e.clientWidth })()"
        )
        if breit > 1:
            pruef(f"Blatt {n} passt in die Breite", breit, 0)
    # Überblick führt zu den Blättern
    D.locator("[data-x=blick]").click()
    D.locator("[data-blatt=quellen]").click()
    pruef("Überblick öffnet ein Blatt", D.locator("[aria-current=page]").inner_text().strip(" ✓\n"), "Quellen")

    # Drucken: neuer Tab, das Druckfenster geht von selbst auf
    s.context.add_init_script("window.GEKNACKT = 0; window.GEDRUCKT = 0; window.print = () => window.GEDRUCKT++")
    with s.context.expect_page() as neu:
        D.locator("[data-d=drucken]").click()
    a = neu.value
    a.wait_for_load_state()
    a.wait_for_timeout(600)
    t = a.locator("main").inner_text()
    pruef("Ausdruck: nichts läuft als Programm", a.evaluate("window.GEKNACKT || 0"), 0)
    pruef("Ausdruck: Druckfenster", a.evaluate("window.GEDRUCKT"), 1)
    pruef(
        "Ausdruck: alles drin",
        [
            w
            for w in (
                "Blättern sind vollständig",
                "Wer hat was gemacht?",
                "Projekttagebuch",
                "Stunde 13, 23.2.2027",
                "gefehlt in Stunde 5",
                "Quellen",
                "Besucherpass",
            )
            if w not in t
        ],
        [],
    )
    pruef("Ausdruck: keine Lücken im Text", re.findall(r"undefined|NaN|\[object|Invalid", t), [])
    a.close()

    # Speichern und wieder öffnen: Alles bleibt gleich
    with s.expect_download() as x:
        D.locator("[data-l=speichern]").click()
    datei = AUS + "boese.html"
    x.value.save_as(datei)
    pruef(
        "Dateiname",
        x.value.suggested_filename,
        "Projektmappe Haken 2 img src x onerror window.GEKNACKT parent.GEKNACKT 8a.html",
    )
    vorher = s.evaluate("JSON.stringify(MAPPE.sauber(MAPPE.d))")
    pruef("nach dem Speichern: kein Hinweis mehr", "gespeichert um" in D.locator(".pm-status").inner_text())
    D.locator(".zu").click()
    s.wait_for_timeout(100)
    pruef("Fenster ist zu", s.locator(".pm-dialog").count(), 0)
    pruef("Webseite: nichts läuft als Programm", s.evaluate("window.GEKNACKT"), 0)

    s2 = neue_seite(b, java_script_enabled=True)
    s2.goto("file://" + datei)
    pruef("Datei ohne Internet: Überschrift", s2.locator("h1").inner_text().startswith('Haken "2" & <img'))
    pruef("Datei: nichts läuft als Programm", s2.evaluate("window.GEKNACKT || 0"), 0)
    s2.goto(BASIS + "informatik.html#8-i-i285")
    oeffne(s2, ".vb-oeffnen", datei)
    s2.wait_for_selector(".vb-mappe")
    pruef("geöffnet: alles noch da", s2.evaluate("JSON.stringify(MAPPE.d)"), vorher)

    # Falsche und beschädigte Dateien
    gut = open(datei, encoding="utf-8").read()
    for name, inhalt in (
        ("Bild.html", b"\x89PNG\r\n\x1a\n\x00\xff"),
        ("andere Seite.html", b"<h1>Hallo</h1>"),
        ("abgeschnitten.html", gut[: gut.index('id="projektmappe"') + 400].encode()),
        ("kaputt.html", re.sub(r'(id="projektmappe">)\{"v":1', r'\1{"v":,', gut).encode()),
        ("leer.html", b""),
    ):
        s3 = neue_seite(b)
        s3.goto(BASIS + "informatik.html#8-i-i285")
        oeffne(s3, ".vb-oeffnen", {"name": name, "mimeType": "text/html", "buffer": inhalt})
        s3.wait_for_timeout(200)
        pruef(
            f"„{name}“ wird abgelehnt",
            ["keine Projektmappe" in s3.locator(".vb-meldung").inner_text(), s3.evaluate("MAPPE.d.da")],
            [True, False],
        )
        s3.close()
    # Von Hand veränderte Daten: Was nicht passt, fällt weg
    quatsch = {
        "v": 1, "zeit": "morgen", "team": [{"id": "z", "n": "Zed"}, {"id": "a", "n": 5}, None, {"id": "a", "n": "doppelt"}], "rollen": {"sprechen": "q", "__proto__": "a"},
        "projekt": "constructor", "muss": "viele", "kann": [None, {"t": 7}], "bilder": {"entwurf": ["javascript:alert(1)", "data:text/html;base64,AAAA"]}, "pakete": [{"t": "x", "bis": 99, "stand": -4, "wer": "z"}],
        "tagebuch": {"99": {}, "3": {"tag": "gestern", "was": [], "fehlt": "alle"}}, "vortrag": {"problem": 3}, "regelnote": 77, "messe": [{"stand": {}}],
    }  # fmt: skip
    r = s2.evaluate(
        "t => { const d = MAPPE.lies(t); return d && [d.zeit, d.team.length, d.team[0].n, d.rollen.sprechen, d.projekt, d.muss, d.bilder.entwurf, d.pakete[0].bis, d.pakete[0].stand, d.pakete[0].wer, Object.keys(d.tagebuch), d.tagebuch[3].tag, d.regelnote] }",
        f'<script type="application/json" id="projektmappe">{json.dumps(quatsch)}</script>',
    )
    pruef("veränderte Datei wird aufgeräumt", r, [0, 1, "5", "", "", [], [], 14, 0, "", ["3"], "", 4])

    # Rückfrage: ältere Datei, andere Mappe noch offen
    s2.evaluate("MAPPE.aendere(d => (d.name = 'Neuer Stand'))")
    s2.locator(".vb-mappe").click()
    oeffne(s2, ".pm-dialog [data-d=oeffnen]", datei)
    s2.wait_for_selector(".pm-frage")
    pruef("Rückfrage bei älterer Datei", "älter als die Mappe" in s2.locator(".pm-frage").inner_text())
    s2.locator(".pm-frage button").first.click()
    pruef("Offene Mappe behalten", s2.evaluate("MAPPE.d.name"), "Neuer Stand")
    oeffne(s2, ".pm-dialog [data-d=oeffnen]", datei)
    s2.locator(".pm-frage button").nth(1).click()
    pruef("Datei öffnen", s2.evaluate("MAPPE.d.name.slice(0, 5)"), "Haken")
    pruef("Meldung im Fenster", "Willkommen zurück" in s2.locator(".pm-dialog .pm-satz").inner_text())
    neuer = re.sub(r'"zeit":\d+', '"zeit":9999999999999', gut)
    s2.evaluate("MAPPE.aendere(d => (d.name = 'Nicht gespeichert'))")
    oeffne(
        s2,
        ".pm-dialog [data-d=oeffnen]",
        {"name": "Projektmappe.html", "mimeType": "text/html", "buffer": neuer.encode()},
    )
    s2.wait_for_selector(".pm-frage")
    pruef("Rückfrage bei nicht gespeicherter Mappe", "nicht gespeichert ist" in s2.locator(".pm-frage").inner_text())
    s2.locator(".pm-frage button").nth(1).click()

    # Jemand verlässt das Team: Seine Einträge erbt niemand
    s2.locator(".pm-dialog [data-x=team]").click()
    s2.locator(".pm-dialog [data-weg=person-0]").click()
    pruef("Rückfrage beim Löschen einer Person", "12 Tagebucheinträge" in s2.locator(".pm-frage").inner_text())
    s2.locator(".pm-frage button").first.click()
    pruef("doch nicht gelöscht", s2.evaluate("MAPPE.d.team.length"), 3)
    s2.locator(".pm-dialog [data-weg=person-0]").click()
    s2.locator(".pm-frage button").nth(1).click()
    s2.locator(".pm-dialog [data-tu=person]").click()
    s2.keyboard.type("Neu")
    pruef(
        "neue Person beginnt leer",
        s2.evaluate(
            "(d => [d.team.at(-1).id, d.team.at(-1).n, d.rollen.sprechen, Object.values(d.tagebuch).some(t => t.was.a), !!d.rueck.a, d.vortrag.problem.wer, d.pakete.some(p => p.wer == 'a')])(MAPPE.d)"
        ),
        ["a", "Neu", "", False, False, "", False],
    )

    # Merken auf diesem Gerät: nur auf Wunsch, nach dem Neuladen noch da, ohne Häkchen wieder weg
    pruef("von selbst wird nichts gemerkt", s2.evaluate("localStorage.getItem('mappe285')"), None)
    s2.locator(".pm-merk input").check()
    s2.evaluate("MAPPE.aendere(d => (d.name = 'Gemerkt'))")
    s2.wait_for_timeout(600)
    s2.reload()
    s2.wait_for_selector(".vb-mappe")
    pruef("nach dem Neuladen noch da", s2.evaluate("MAPPE.d.name"), "Gemerkt")
    s2.locator(".vb-mappe").click()
    pruef("Häkchen sitzt", s2.locator(".pm-merk input").is_checked())
    s2.locator(".pm-merk input").uncheck()
    pruef("ohne Häkchen gelöscht", s2.evaluate("localStorage.getItem('mappe285')"), None)
    s2.close()

    # Browser ohne Speicher
    s4 = neue_seite(b)
    s4.add_init_script("Object.defineProperty(window, 'localStorage', { get() { throw new Error('gesperrt') } })")
    s4.goto(BASIS + "informatik.html#8-i-i285")
    s4.wait_for_selector(".vb-szene svg")
    muster(s4)
    s4.locator(".vb-mappe").click()
    s4.locator(".pm-merk input").click()
    pruef(
        "Speicher gesperrt: Hinweis statt Fehler",
        ["erlaubt das nicht" in s4.locator(".pm-merk").inner_text(), s4.locator(".pm-merk input").is_checked()],
        [True, False],
    )
    s4.close()

    # Auf dem Handy und auf dem Tablet
    for breite, hoehe in ((390, 664), (820, 1106), (1024, 690)):
        h = neue_seite(b, breite, hoehe)
        h.goto(BASIS + "informatik.html#8-i-i285")
        oeffne(h, ".vb-oeffnen", datei)
        h.locator(".vb-mappe").click()
        zuBreit = []
        for i, n in enumerate(namen):
            h.locator(".pm-dialog [data-x]").nth(i).click()
            h.wait_for_timeout(30)
            if (
                h.evaluate(
                    "(() => { const e = document.querySelector('.pm-innen'); return e.scrollWidth - e.clientWidth })()"
                )
                > 1
            ):
                zuBreit.append(n)
            if BILDER:
                h.screenshot(path=f"{AUS}mappe-{breite}-{i:02}.png")
        pruef(f"großes Fenster bei {breite} × {hoehe}: nichts zu breit", zuBreit, [])
        h.close()
    s.close()


# ================= Prägewerk =================
def dreiecke(daten):
    n = struct.unpack_from("<I", daten, 80)[0]
    assert len(daten) == 84 + 50 * n, "Länge der STL-Datei stimmt nicht"
    return [[struct.unpack_from("<3f", daten, 84 + 50 * i + 12 + 12 * j) for j in range(3)] for i in range(n)]


def netz(D):
    """Offene Kanten, Rauminhalt und Maße. Dicht heißt: Jede Kante kommt genauso oft hin wie zurück vor."""
    K = {}
    V = 0
    for a, b, c in D:
        V += (
            a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0])
        ) / 6
        p = [tuple(round(x, 4) for x in e) for e in (a, b, c)]
        for x, y in ((0, 1), (1, 2), (2, 0)):
            if p[x] != p[y]:
                k, r = ((p[x], p[y]), 1) if p[x] < p[y] else ((p[y], p[x]), -1)
                K[k] = K.get(k, 0) + r
    E = [e for d in D for e in d]
    return sum(1 for v in K.values() if v), V, [max(e[i] for e in E) - min(e[i] for e in E) for i in range(3)]


def praegewerk(b):
    s = neue_seite(b, accept_downloads=True)
    s.goto(BASIS + "informatik.html#8-i-i285-6/6")
    s.wait_for_selector(F + ".pw canvas")
    q = lambda w: s.locator(F + ".pw " + w)

    def werte():
        s.wait_for_timeout(350)
        return q(".pw-werte").inner_text()

    def speichern():
        with s.expect_download() as x:
            q(".pw-knoepfe button").first.click()
        return x.value.suggested_filename, open(x.value.path(), "rb").read()

    n = 0
    for i in range(q(".pw-arten button").count()):
        for m in range(q(".pw-proben button").count()):
            q(".pw-arten button").nth(i).click()
            art = q(".pw-arten button").nth(i).inner_text()
            q(".pw-proben button").nth(m).click()
            for f in range(max(1, q(".pw-formen button").count())):
                if q(".pw-formen button").count():
                    q(".pw-formen button").nth(f).click()
                w = werte()
                name, daten = speichern()
                offen, V, masse = netz(dreiecke(daten))
                n += 1
                if offen or V <= 0 or not name.endswith(".stl"):
                    pruef(f"{art}, Motiv {m + 1}, Form {f + 1}: dicht", [offen, round(V)], [0, "größer als 0"])
                if TEXTE:
                    print("          ", art, m, f, w.replace("\n", " "), [round(x, 1) for x in masse], name)
    pruef(f"{n} Körper aus dem Prägewerk sind dicht", n > 60)

    # Eigenes Wort
    q(".pw-arten button").first.click()
    for wort in ("Mia", "8a", "Größe & Mut!", "iiiii"):
        q(".pw-text").fill(wort)
        w = werte()
        _, daten = speichern()
        offen, V, masse = netz(dreiecke(daten))
        pruef(f"Wort „{wort}“", [offen, V > 0], [0, True])
    # Foto von einer Zeichnung: graues Papier mit Schatten
    bild = Image.new("L", (1600, 1200))
    bild.putdata([int(225 - 70 * x / 1600 - 40 * y / 1200) for y in range(1200) for x in range(1600)])
    z = ImageDraw.Draw(bild)
    z.ellipse([500, 300, 1100, 900], outline=30, width=60)
    z.line([(620, 760), (980, 440)], fill=30, width=60)
    aus = io.BytesIO()
    bild.convert("RGB").save(aus, "JPEG", quality=70)
    q(".pw-datei input").set_input_files({"name": "zeichnung.jpg", "mimeType": "image/jpeg", "buffer": aus.getvalue()})
    s.wait_for_timeout(900)
    w = werte()
    _, daten = speichern()
    offen, V, masse = netz(dreiecke(daten))
    pruef("Foto von einer Zeichnung", [offen, V > 0, "nein" in q(".pw-werte").get_attribute("class")], [0, True, False])
    if BILDER:
        s.screenshot(path=AUS + "praegewerk-foto.png")
    # Kein Bild, leeres Bild
    q(".pw-datei input").set_input_files({"name": "text.png", "mimeType": "image/png", "buffer": b"kein Bild"})
    s.wait_for_timeout(300)
    pruef("Datei, die kein Bild ist", "nein" in q(".pw-werte").get_attribute("class"))
    q(".pw-datei input").set_input_files({"name": "weiss.jpg", "mimeType": "image/jpeg", "buffer": weiss()})
    s.wait_for_timeout(500)
    pruef("leeres Blatt", "nein" in q(".pw-werte").get_attribute("class"))
    print("          ", q(".pw-werte").inner_text())
    # In die Mappe eintragen
    q(".pw-proben button").nth(1).click()
    s.wait_for_timeout(400)
    s.evaluate("MAPPE.neu()")
    q(".pw-knoepfe button").nth(1).click()
    q(".pw-knoepfe button").nth(1).click()  # zweimal geklickt, trotzdem nur ein Eintrag
    pruef("steht in der Mappe", s.evaluate("MAPPE.d.druck.map(t => [t.zahl, t.stand])"), [["1", "bestellt"]])
    s.close()


def weiss():
    aus = io.BytesIO()
    Image.new("RGB", (800, 600), "#fff").save(aus, "JPEG")
    return aus.getvalue()


# ================= Vorlagen, Links und die Seite für Lehrkräfte =================
def dateien(b):
    s = neue_seite(b)
    s.goto(BASIS + "informatik.html")
    A = s.evaluate("[AUFTRAEGE, WEGE3D]")
    W = [
        (k, n, u)
        for k, a in A[0].items()
        for teil in a["bau"] + [["", "", a["vorlage"]]]
        if len(teil) > 2 and isinstance(teil[2], list)
        for n, u in teil[2]
    ]
    pruef(
        "neun Aufträge, jeder mit Bild, Pakete und Prüfaufgaben",
        [
            k
            for k, a in A[0].items()
            if not (
                os.path.exists(SEITE + a["bild"])
                and os.path.exists(SEITE + a["figur"])
                and len(a["pakete"]) > 5
                and len(a["muss"]) >= 4
                and len(a["prototyp"]) >= 2
                and len(a["test"]) >= 2
                and all(5 < s < 11 for _, s in a["pakete"])
            )
        ]
        + ([] if len(A[0]) == 9 else ["Anzahl"]),
        [],
    )
    for k, n, u in W:
        d, _, anker = u.partition("#")
        if u.startswith("https://"):
            continue
        if not os.path.exists(SEITE + d):
            pruef(f"{k}: {n}", u, "vorhanden")
        if d == "informatik.html":
            s.goto("about:blank")
            s.goto(BASIS + u)
            s.wait_for_timeout(120)
            if (
                s.locator("h2, h1").filter(has_text=re.compile("gibt es nicht|nicht gefunden")).count()
                or s.evaluate("location.hash") != "#" + anker
            ):
                pruef(f"{k}: {n}", u, "öffnet sich")
    pruef(f"{len(W)} Links in der Bauhilfe", len(W) > 25)
    print(
        "          ",
        "fremde Seiten:",
        sorted({u for *_, u in W if u.startswith("https")} | {w for *_, w in A[1] if w.startswith("https")}),
    )

    for f in ("word/IT-2-8-5-spielanleitung.docx", "word/IT-2-8-5-fragebogen.docx", "word/IT-2-8-5-flyer.docx", "excel/IT-2-8-5-preisrechner.xlsx", "excel/IT-2-8-5-turnierplan.xlsx", "excel/IT-2-8-5-umfrage.xlsx", "powerpoint/IT-2-8-5-rundgang.pptx", "powerpoint/IT-2-8-5-quiz.pptx"):  # fmt: skip
        with zipfile.ZipFile(SEITE + f) as z:
            pruef(f, [z.testzip(), "[Content_Types].xml" in z.namelist()], [None, True])
    for f, seiten in (("IT-2-8-5-auftraege", 9), ("IT-2-8-5-entwurf", 6)):
        roh = open(SEITE + f"arbeitsblaetter/{f}.pdf", "rb").read()
        n = max([int(x) for x in re.findall(rb"/Count (\d+)", roh)] or [0])
        pruef(f"{f}.pdf: {seiten} Seiten", n, seiten)

    s.goto(BASIS + "projektbau.html")
    pruef("Seite für Lehrkräfte: neun Aufträge", s.locator("#auftraege tbody tr").count(), 9)
    L = s.evaluate("[...document.querySelectorAll('main a[href]')].map(a => a.getAttribute('href'))")
    pruef(
        "Seite für Lehrkräfte: alle Dateien da",
        [u for u in L if not re.match("https://|#|mailto:", u) and not os.path.exists(SEITE + u.split("#")[0])],
        [],
    )
    for breite in (1366, 820, 390):
        s.set_viewport_size({"width": breite, "height": 800})
        s.wait_for_timeout(100)
        pruef(
            f"Seite für Lehrkräfte bei {breite} Pixeln: rollt nicht zur Seite",
            s.evaluate("document.documentElement.scrollWidth <= innerWidth"),
        )
    s.close()


if __name__ == "__main__":
    os.makedirs(AUS, exist_ok=True)
    BASIS = server()
    with sync_playwright() as p:
        b = p.chromium.launch(channel="chrome")
        if STUNDEN:
            spiele(b)
        for name, f in (("mappe", mappe), ("praegewerk", praegewerk), ("dateien", dateien)):
            if name in TEIL or not WAS or WAS in (["bilder"], ["texte"]):
                f(b)
        b.close()
    print("\n" + (f"{len(FEHLER)} Fehler: " + "; ".join(FEHLER) if FEHLER else "Alles in Ordnung."))
    sys.exit(bool(FEHLER))

"""Modul 2.8.1 (Das ist Kuhnst!): prüft Zeiten, Tipps und Angaben, spielt alle Spiele mit Maus und Tastatur durch, jedes zuerst mit
einem Fehler und dann richtig. Danach kommen die eigenen Bilder auf den Kühen, das Häkchen „merken“ und die Ausstellungstafel dran:
ausfüllen, speichern, wieder öffnen, drucken.
Die Aufträge in der Vektor- und der Pixelwerkstatt prüft vektor-und-pixelwerkstatt.py, Übersicht, Code und Urkunde prüft
geschichten.py. Dauert etwa drei Minuten.

python3 tests/modul-2-8-1.py             alles
python3 tests/modul-2-8-1.py 4 5         nur die Spiele in Kapitel 4 und 5
python3 tests/modul-2-8-1.py texte       nur Zeiten, Tipps und Angaben
python3 tests/modul-2-8-1.py spiele      nur die Spiele
python3 tests/modul-2-8-1.py kuehe       nur die eigenen Bilder auf den Kühen
python3 tests/modul-2-8-1.py tafel       nur die Ausstellungstafel
python3 tests/modul-2-8-1.py datei       nur Speichern und Öffnen in der Vektorwerkstatt
python3 tests/modul-2-8-1.py bilder 9    dazu Bilder vom Anfang und vom Ende in /tmp/w/m281/test
python3 tests/modul-2-8-1.py 1024x690    anderer Bildschirm
"""

import json
import os
import re
import sys

from playwright.sync_api import sync_playwright

from excelhilfe import Spielhand, angaben, pr, spiele, zahl
from seite import *

WAS = sys.argv[1:]
BILDER = "bilder" in WAS
KAPITEL = [int(x) for x in WAS if x.isdigit()] or list(range(1, 15))
B, H = next((map(int, x.split("x")) for x in WAS if re.fullmatch(r"\d+x\d+", x)), (1180, 740))
ALLES = ["texte", "spiele", "kuehe", "tafel", "datei"]
TEILE = [t for t in ALLES if t in WAS] or (["spiele"] if any(x.isdigit() for x in WAS) else ALLES)
ORT = "/tmp/w/m281/test"
os.makedirs(ORT, exist_ok=True)
MOTIV = SEITE + "bilder/werkstatt/beispiel-motiv.svg"

# Was für alle Module gilt, prüft angaben() in excelhilfe.py. Hier stehen die Spiele dieses Moduls
SPIELE = r"""(s, klag, wo) => {
  const d = s.daten || {};
  const satz = (t, was) => /[.!?…“]$/.test(String(t).replace(/<[^>]+>/g, "").trim()) || klag(wo, was + " ist kein Satz: " + t);
  if (s.name == "kuh-gatter") d.dinge.forEach(([t, g, warum]) => {
    [].concat(g).forEach(x => d.gatter[x] || klag(wo, t + ": Gatter fehlt"));
    satz(warum, "Begründung");
  });
  if (s.name == "kuh-ebenen") d.runden.forEach(r => {
    if ([...r.start].sort().join() != r.ebenen.map(e => e.n).sort().join()) klag(wo, "Reihenfolge am Anfang passt nicht zu den Ebenen: " + r.start);
    satz(r.tipp, "Tipp"); satz(r.gut, "Lob");
  });
  if (s.name == "kuh-ausschnitt") d.zeilen.forEach(z => [z.tipp, z.falsch, z.danach].forEach(t => satz(t, "Text")));
  if (s.name == "kuh-gericht") d.faelle.forEach(f => {
    if (f.gruende.filter(g => g[0] == "*").length != 1) klag(wo, f.t + ": nicht genau ein richtiger Grund");
    satz(f.mehr, "Erklärung");
  });
  if (s.name == "kuh-fladen") d.fragen.forEach(([t, A, w]) => {
    if (A.length != 3 || A.filter(a => a[0] == "*").length != 1) klag(wo, t + ": braucht drei Antworten, eine davon richtig");
    satz(w, "Erklärung");
  });
  if (s.name == "kuh-spiegel") d.runden.forEach(r => r.muster.length == r.muster[0].length || klag(wo, "Muster ist nicht quadratisch"));
}"""

# So etwas darf nirgends im Text stehen: Reste aus dem Programm
REST = r"""() => { const e = document.querySelector('.folie:not([hidden])') || document.body;
  const T = e.innerText + [...e.querySelectorAll('[aria-label], [title], [alt], [placeholder]')].map(x => [x.ariaLabel, x.title, x.alt, x.placeholder].join(' ')).join(' ');
  return T.match(/.{0,30}(\$\{|undefined|NaN|\[object|Infinity).{0,30}/)?.[0] || ''; }"""


class Spiel(Spielhand):
    ort = ORT if BILDER else None

    def __getattr__(self, name):
        if "-" in name:
            return getattr(self, name.replace("-", "_"))
        raise AttributeError(name)

    def punkt(self, svg, x, y):
        """Punkt aus der Zeichnung auf dem Bildschirm"""
        return self.g.locator(svg).first.evaluate(
            "(s, [x, y]) => { const m = s.getScreenCTM(); return [x * m.a + m.e, y * m.d + m.f]; }", [x, y]
        )

    def zieh(self, a, b, n=6):
        m = self.s.mouse
        m.move(*a)
        m.down()
        m.move(*b, steps=n)
        m.up()

    def regler(self, wo, wert):
        self.g.locator(wo).first.evaluate(
            "(r, v) => { r.value = v; r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('change', { bubbles: true })); }",
            str(wert),
        )

    # ---------- Stunde 1 bis 7 ----------
    def kuh_gatter(self):
        D = {re.sub("<[^>]+>", "", d[0]): d[1] if isinstance(d[1], list) else [d[1]] for d in self.d["dinge"]}
        G = len(self.d["gatter"])
        for i in range(len(D)):
            soll = D[self.g.locator(".kw-zettel p").inner_text()]
            if i < 2:
                self.klick(f'.kw-gatter [data-i="{next(x for x in range(G) if x not in soll)}"]')
                self.nein()
            self.klick(f'.kw-gatter [data-i="{soll[0]}"]')
            self.stand(i + 1)
            if i == 0:
                self.bild()
            if i + 1 < len(D):
                self.weiter()

    def kuh_druck(self):
        import math

        A = self.d["auftraege"]
        for i, a in enumerate(A):
            px = a["cm"] / 2.54 * a["ppi"]
            stell = lambda p: self.regler("input[type=range]", round(1000 * math.log(p / 60) / math.log(400)))
            stell(px * 0.5)
            self.klick(".kw-los")
            self.nein("zu wenig")
            if px * 3 < 24000:
                stell(px * 3)
                self.klick(".kw-los")
                self.nein("zu viel")
            stell(px * 1.15)
            self.klick(".kw-los")
            self.stand(i + 1)
            self.bild()
            if i + 1 < len(A):
                self.weiter()

    def kuh_streifen(self):
        farbe = lambda f: self.klick(f'[data-f="{f}"]')
        mitte = lambda x, y: (lambda r: (r["x"] + r["width"] / 2, r["y"] + r["height"] / 2))(
            self.g.locator(f'[data-p="{x},{y}"]').bounding_box()
        )
        # Längs gestreift mit gedrückter Maus: bunt genug, aber zu teuer
        for x, f in ((1, "B"), (4, "R"), (7, "G"), (10, "B"), (13, "R"), (16, "G"), (19, "B"), (22, "R")):
            farbe(f)
            self.zieh(mitte(x, 0), mitte(x, 11), 24)
        pr(f"{self.wo}: längs gestreift ist zu teuer", not self.fertig() and "Farbwechsel" in self.satz(), self.satz())
        pr(f"{self.wo}: Ziele", self.g.locator(".kw-ziele li.ok").count() == 2)
        self.klick("[data-weg]")
        for z, f in ((0, "B"), (2, "R"), (4, "G"), (6, "B")):
            farbe(f)
            self.klick(f'.kw-code [data-z="{z}"]')
        pr(f"{self.wo}: eigenes Bild liegt auf Gitti", self.js("!!KUHNST.eigene[2]?.streifen"))

    def kuh_licht(self):
        Z = [("rgb", *z) for z in self.d.get("rgb", [])] + [("cmyk", *z) for z in self.d.get("cmyk", [])]
        for i, (art, name, f) in enumerate(Z):
            h = [int(f[j : j + 2], 16) for j in (1, 3, 5)]
            if art == "rgb":
                W = h
            else:
                k = 1 - max(h) / 255
                W = [*(round((1 - v / 255 / (1 - k or 1)) * 100) for v in h), round(k * 100)]
            if not i:
                self.regler('.kw-schieber [data-i="2"]', 255)
                pr(f"{self.wo}: Blau allein genügt nicht", not self.g.locator(".sp-stand .ja").count())
                self.regler('.kw-schieber [data-i="2"]', 0)
            for j, w in enumerate(W):
                r = self.g.locator(f'.kw-schieber [data-i="{j}"]')
                if r.is_enabled():  # Farben zählen auch, wenn sie nur fast stimmen
                    self.regler(f'.kw-schieber [data-i="{j}"]', w)
            self.stand(i + 1)
            if i in (0, len(Z) - 1):
                self.bild()
            if i + 1 < len(Z):
                self.weiter()

    def kuh_ebenen(self):
        for i, r in enumerate(self.d["runden"]):
            soll = [e["n"] for e in r["ebenen"]]
            ist = list(r["start"])
            for z, n in enumerate(soll):
                while ist.index(n) > z:
                    j = ist.index(n)
                    self.klick(f'[data-t="{j}"]')
                    ist[j - 1], ist[j] = ist[j], ist[j - 1]
            if r.get("deck") or r.get("maske"):
                pr(f"{self.wo}: Reihenfolge allein genügt nicht", self.g.locator(".sp-stand .ja").count() == i)
            for n, (a, b) in (r.get("deck") or {}).items():
                self.regler(f'[data-d="{soll.index(n)}"]', round((a + b) * 50))
            for n, m in (r.get("maske") or {}).items():
                self.klick(f'[data-m="{soll.index(n)}.1"]')
                pr(f"{self.wo}: falsche Maske zählt nicht", self.g.locator(".sp-stand .ja").count() == i)
                self.klick(f'[data-m="{soll.index(n)}.{m}"]')
            self.stand(i + 1)
            self.bild()
            if i + 1 < len(self.d["runden"]):
                self.weiter()

    def kuh_ausschnitt(self):
        d = self.d
        for i, z in enumerate(d["zeilen"]):
            R = self.g.locator(".kw-foto").bounding_box()
            pt = lambda x, y: (R["x"] + x / d["b"] * R["width"], R["y"] + y / d["h"] * R["height"])
            K = self.g.locator(".kw-rahmen").bounding_box()
            mitte = (K["x"] + K["width"] / 2, K["y"] + K["height"] / 2)
            self.zieh(mitte, pt(d["b"] * (0.1 if z["x"] > d["b"] / 2 else 0.9), d["h"] / 2))
            self.klick(".kw-ab")
            self.nein("falscher Ausschnitt")
            R = self.g.locator(".kw-foto").bounding_box()  # Eine lange Meldung verschiebt das Bild
            K = self.g.locator(".kw-rahmen").bounding_box()
            self.zieh((K["x"] + K["width"] / 2, K["y"] + K["height"] / 2), pt(z["x"], z["y"]), 9)
            self.klick(".kw-ab")
            self.stand(i + 1)
            self.bild()
            if i + 1 < len(d["zeilen"]):
                self.weiter()

    def kuh_gericht(self):
        for i, f in enumerate(self.d["faelle"]):
            self.klick(f'.sp-wahl [data-j="{1 - f["urteil"]}"]')
            self.nein("beim Urteil")
            self.klick(f'.sp-wahl [data-j="{f["urteil"]}"]')
            r = next(j for j, g in enumerate(f["gruende"]) if g[0] == "*")
            self.klick(f'.sp-wahl [data-j="{(r + 1) % len(f["gruende"])}"]')
            self.nein("beim Grund")
            self.klick(f'.sp-wahl [data-j="{r}"]')
            self.stand(i + 1)
            self.bild()
            if i + 1 < len(self.d["faelle"]):
                self.weiter()

    def kuh_ordinaten(self):
        for i, r in enumerate(self.d["runden"]):
            if r["art"] == "klick":
                svg = ".kw-ordinaten svg"
                if r["x"] != r["y"]:
                    self.s.mouse.click(*self.punkt(svg, r["y"], r["x"]))
                    self.nein("vertauscht")
                    pr(f"{self.wo}: sagt, was falsch ist", "Vertauscht" in self.satz(), self.satz())
                self.s.mouse.click(*self.punkt(svg, r["x"], r["y"]))
            else:
                for n in r["offen"]:
                    f = self.g.locator(f'[data-n="{n}"]')
                    f.fill(str(r["a"][n] + 10))
                    pr(f"{self.wo}: falsche Zahl zählt nicht", self.g.locator(".sp-stand .ja").count() == i)
                    f.fill(str(r["a"][n]))
            self.stand(i + 1)
            self.bild()
            if i + 1 < len(self.d["runden"]):
                self.weiter()

    def kuh_spiegel(self):
        for i, r in enumerate(self.d["runden"]):
            M, N = r["muster"], len(r["muster"])

            def quelle(x, y):
                if r["art"] == "drehen":
                    while x >= N / 2 or y >= N / 2:
                        x, y = y, N - 1 - x
                    return x, y
                return (
                    x if r["art"] == "oben" else min(x, N - 1 - x),
                    y if r["art"] == "links" else min(y, N - 1 - y),
                )

            self.klick(".kw-pruef")
            self.nein("leer")
            for y in range(N):
                for x in range(N):
                    a, b = quelle(x, y)
                    if (a, b) != (x, y):
                        for _ in range({".": 0, "a": 1, "b": 2}[M[b][a]]):
                            self.klick(f'[data-p="{x},{y}"]')
            self.klick(".kw-pruef")
            self.stand(i + 1)
            self.bild()
            if i + 1 < len(self.d["runden"]):
                self.weiter()

    # ---------- Stunde 8 und 9 ----------
    def kuh_flug(self):
        svg = ".kw-flug"
        for i, r in enumerate(self.d["runden"]):
            pr(f"{self.wo}: Runde {i + 1} beginnt offen", not self.g.locator(".kw-losfliegen").count())
            if not i:
                # Mit den Pfeiltasten geht es auch
                g = self.g.locator('.griffe [data-i="0"]')
                x = float(g.get_attribute("cx"))
                g.press("ArrowRight")
                pr(f"{self.wo}: Pfeiltaste verschiebt den Griff", float(g.get_attribute("cx")) == x + 10)
            # Bei runden Knoten dreht sich der andere Griff mit, deshalb zwei Runden
            for _ in range(2):
                for j, z in enumerate(r["soll"]):
                    g = self.g.locator(f'.griffe [data-i="{j}"]')
                    self.zieh(
                        self.punkt(svg, float(g.get_attribute("cx")), float(g.get_attribute("cy"))), self.punkt(svg, *z)
                    )
            pr(f"{self.wo}: Flug {i + 1} trifft alle Mücken", self.g.locator(".kw-losfliegen").count(), self.satz())
            self.bild()
            self.klick(".kw-losfliegen")
            self.s.wait_for_timeout(150)
            self.stand(i + 1)
            if i + 1 < len(self.d["runden"]):
                self.weiter()

    def kuh_knoten(self):
        for i, f in enumerate(self.d["formen"]):
            stellen = self.g.locator(".stellen g")
            self.klick(".kw-pruef")
            self.nein("leer")
            # Überall ein Knoten: Die Form stimmt, aber es sind zu viele
            P = self.js(
                """([n, w]) => [...document.querySelectorAll('.folie:not([hidden]) .stellen g')].map(g => { const c = g.querySelector('.feld'), [x, y] = [+c.getAttribute('cx'), +c.getAttribute('cy')];
                  return n.find(p => Math.hypot(p[0] - x, p[1] - y) < 2)?.[2] || ''; })""",
                [f["n"], 0],
            )
            pr(f"{self.wo}: alle nötigen Knoten haben eine Stelle", len([p for p in P if p]) == len(f["n"]), P)
            for j, p in enumerate(P):
                for _ in range(2 if p == "e" else 1):
                    stellen.nth(j).click()
            self.klick(".kw-pruef")
            self.nein("zu viele")
            pr(f"{self.wo}: sagt, wie viele zu viel sind", "überflüssig" in self.satz(), self.satz())
            self.bild()
            for j, p in enumerate(P):
                if not p:
                    stellen.nth(j).click()
                    stellen.nth(j).click()
            self.klick(".kw-pruef")
            self.stand(i + 1)
            self.bild()
            if i + 1 < len(self.d["formen"]):
                self.weiter()

    def kuh_rechnen(self):
        for i, r in enumerate(self.d["runden"]):
            A = [x for j, f in enumerate(r["start"]) for x in (["", f] if j else [f])]
            setz = lambda j, o: self.klick(f'[data-o="{j}{o}"]')
            falsch = next(o for o in "+-&" if o != r["ziel"][1])
            for j in range(1, len(A), 2):
                setz(j, falsch if j == 1 else r["ziel"][j])
            pr(f"{self.wo}: falsche Verknüpfung zählt nicht", self.g.locator(".sp-stand .ja").count() == i, self.satz())
            self.bild()
            # Tauschen nur, wenn die Reihenfolge zählt. Plus und Überschneidung gehen in beide Richtungen
            if A[0] != r["ziel"][0] and r["ziel"][1] == "-":
                self.klick(".kw-tausch")
            setz(1, r["ziel"][1])
            self.stand(i + 1)
            self.bild()
            if i + 1 < len(self.d["runden"]):
                self.weiter()

    # ---------- Stunde 11 bis 14 ----------
    def kuh_ideen(self):
        f = self.g.locator('form[data-i="0"] input')
        f.fill("Brunnen <b>")
        f.press("Enter")
        pr(f"{self.wo}: eigenes Wort", self.g.locator("[data-weg]").inner_text() == "Brunnen <b> ×")
        for i in range(4):
            for v in self.d["spalten"][i][1][:2]:
                self.klick(f'[data-v="{v}"]')
        self.klick('[data-weg="0.0"]')
        pr(f"{self.wo}: Wort entfernt", self.g.locator("[data-weg]").count() == 8)
        self.bild()
        self.weiter()
        for i in range(6):
            self.klick("[data-nein]")
            self.klick("[data-ja]")
            if i == 2:
                self.klick('[data-raus="0"]')
                pr(f"{self.wo}: Idee weggeworfen", self.g.locator(".kw-eimer li").count() == 2)
                # Zurück zu den Wörtern und wieder zur Maschine
                self.weiter()
                pr(f"{self.wo}: zurück zu den Wörtern", self.g.locator("[data-weg]").count() == 8)
                self.weiter()
                self.klick("[data-ja]")
        pr(f"{self.wo}: sechs verschiedene Ideen", len(set(self.g.locator(".kw-eimer li").all_inner_texts())) == 6)
        # Der nächste Schritt kennt die Ideen
        erste = self.g.locator(".kw-eimer li b").first.inner_text()
        self.bild()
        self.s.locator(".vor").click()
        t = self.g.locator(".kw-skizze").inner_text()
        pr(f"{self.wo}: Uhr kennt die Ideen", erste in t, t)
        self.s.locator(".rueck").click()

    def kuh_skizzen(self):
        self.klick("[data-los]")
        self.s.wait_for_timeout(2300)
        zeit = lambda: self.g.locator("[role=timer]").inner_text()
        pr(f"{self.wo}: Uhr läuft", zeit() == "1:58", zeit())
        self.klick("[data-los]")
        self.s.wait_for_timeout(1200)
        pr(f"{self.wo}: Pause", zeit() == "1:58", zeit())
        self.klick("[data-los]")
        self.s.locator(".vor").click()
        self.s.wait_for_timeout(1300)
        self.s.locator(".rueck").click()
        pr(f"{self.wo}: Uhr steht, solange man woanders ist", zeit() == "1:58", zeit())
        for i in range(6):
            self.klick("[data-vor]")
            self.stand(i + 1)

    def kuh_tafel(self):
        t = self.d["teil"]
        if t == "wahl":
            self.g.locator("[data-k=titel]").fill("Fünf vor Schluss")
            self.g.locator("[data-k=was]").fill("Eine Uhr")
            self.g.locator("[data-k=warum]").fill("Ich habe dieses Motiv gewählt, weil bald alles vorbei ist.")
            pr(f"{self.wo}: zwei Wörter genügen nicht", not self.fertig())
            self.g.locator("[data-k=was]").fill("In der Mitte siehst du eine Uhr.")
        if t == "plan":
            for i, (a, b, c) in enumerate((("Uhr", "Kreis oder Ellipse", ""), ("Zeiger", "Rechteck", ""), ("Hut", "Vieleck oder Stern", "Vereinigung"))):  # fmt: skip
                pr(f"{self.wo}: {i} Teile genügen nicht", not self.fertig())
                self.g.locator(f'[data-z="{i}.0"]').fill(a)
                self.g.locator(f'[data-z="{i}.1"]').select_option(b)
                if c:
                    self.g.locator(f'[data-z="{i}.2"]').select_option(c)
        if t == "stimmen":
            for i in range(2):
                for j, x in enumerate(("Mia", "Mir gefällt der Zeiger.", "Probier doch mal Blau.")):
                    self.g.locator(f'[data-s="{i}.{j}"]').fill(x)
            pr(f"{self.wo}: ohne eigenen Entschluss nicht fertig", not self.fertig())
            self.g.locator("[data-k=aendern]").fill("Der Zeiger wird dicker.")
        if t == "tafel":
            pr(f"{self.wo}: sagt, was fehlt", "dein Motiv, ein Titel, dein Vorname" in self.satz(), self.satz())
            pr(f"{self.wo}: ohne Motiv kein Speichern", self.g.locator("[data-auf]").is_disabled())
            fuelle_tafel(self.s, self.g)

    def kuh_anprobe(self):
        pr(f"{self.wo}: Beispiel", "Beispiel" in self.g.locator(".dateifeld").inner_text())
        self.g.locator("[type=file]").set_input_files(
            {"name": "motiv.svg", "mimeType": "image/svg+xml", "buffer": b"kein Bild"}
        )
        self.s.wait_for_timeout(150)
        self.nein("kaputte Datei")
        for i in range(6):
            self.klick(f'[data-w="{i}.{int(i not in (1, 4))}"]')
        pr(f"{self.wo}: Rat", "dunkle Kontur, weniger Einzelheiten" in self.satz(), self.satz())
        self.bild()
        self.g.locator("[type=file]").set_input_files(MOTIV)
        self.s.wait_for_timeout(300)
        pr(f"{self.wo}: eigenes Motiv", "Das ist dein Motiv" in self.g.locator(".dateifeld").inner_text())
        pr(f"{self.wo}: neues Motiv wird neu beurteilt", not self.g.locator(".sp-stand .ja").count())
        pr(
            f"{self.wo}: Motiv liegt auf Polly Tur und Fina Le",
            self.js("!!KUHNST.eigene[13]?.fertig && !!KUHNST.eigene[14]?.fertig"),
        )

    def kuh_fladen(self):
        F = {re.sub("<[^>]+>", "", f[0]): [a[1:] for a in f[1] if a[0] == "*"][0] for f in self.d["fragen"]}
        for i in range(len(F)):
            t = re.sub(r"^\d+\.\s*", "", self.g.locator(".kw-frage p").inner_text())
            A = self.g.locator(".kw-frage .sp-wahl button")
            T = A.all_inner_texts()
            if i < 3:
                A.nth(next(j for j, x in enumerate(T) if x != F[t])).click()
                self.nein()
                pr(
                    f"{self.wo}: kein Feld nach falscher Antwort",
                    not self.g.locator(".kw-wiese button:enabled").count(),
                )
            else:
                A.nth(T.index(F[t])).click()
                self.klick(f'.kw-wiese [data-f="{i}"]')
                pr(f"{self.wo}: Feld gehört dir", self.g.locator(".kw-wiese .mein").count() == i - 2)
            if i == 5:
                self.bild()
            self.weiter()
        pr(f"{self.wo}: Ergebnis", "9 von 12" in self.g.locator(".kw-frage").inner_text())
        self.weiter()
        self.s.wait_for_timeout(5200)
        pr(f"{self.wo}: Fladen liegt", self.g.locator(".kw-wiese .fladen").count() == 1)


def fuelle_tafel(s, g, motiv=MOTIV):
    g.locator("[data-k=name]").fill("Mia")
    g.locator("[data-k=klasse]").fill("10 X")
    g.locator("[data-k=farben]").fill(
        "Gold für die Glocke & Dunkelblau <i>für</i> den Hut. Beides sieht man auch auf einem hellen Hoodie gut."
    )
    g.locator('[name=kw-woher][value="vorlage"]').check()
    g.locator("[data-k=quelle]").fill("Glocke nach einem Foto von mir")
    g.locator("[data-motiv]").set_input_files(motiv)
    s.wait_for_timeout(300)
    g.locator("[data-text]").click()
    D = s.locator("dialog.kw-texte")
    D.locator("[data-k=titel]").fill("Letztes Läuten")
    D.locator("[data-k=was]").fill(
        "In der Mitte siehst du eine goldene Glocke. Sie trägt einen Doktorhut mit roter Quaste, darunter steht 2027."
    )
    D.locator("[data-k=warum]").fill(
        "Die Glocke läutet für uns zum letzten Mal. Der Hut steht für die Prüfungen, die wir zusammen geschafft haben."
    )
    D.locator(".laden").click()
    s.wait_for_timeout(150)


def texte(s, u):
    klagen = [x for x in angaben(s, "i281", SPIELE) if not x.endswith("nichts in Excel")]
    pr("Angaben", not klagen, "\n  ".join(klagen))
    fehlt = s.evaluate("""async () => {
        const U = new Set([...JSON.stringify(THEMEN.i281.kapitel).matchAll(/(?:bilder|arbeitsblaetter)\\/[\\w./-]+\\.(?:svg|png|jpg|pdf)/g)].map(m => m[0]));
        const A = [];
        for (const a of U) if (!(await fetch(a)).ok) A.push(a);
        return A;
    }""")
    pr("Alle Bilder und Blätter gibt es", not fehlt, fehlt)
    for k, n in s.evaluate("THEMEN.i281.kapitel.flatMap((k, i) => k.schritte.map((x, j) => [i + 1, j + 1]))"):
        s.evaluate("h => (location.hash = h)", f"#10-iiib-i281-{k}/{n}")
        s.wait_for_timeout(60)
        pr(f"{k}/{n}: keine Programmreste im Text", not s.evaluate(REST), s.evaluate(REST))


def kuehe(s, u):
    """Was in den Werkstätten entsteht, liegt danach auf den Kühen. Mit Häkchen bleibt es auf dem Gerät, ohne nicht"""
    wo = "Kühe"
    s.goto("about:blank")
    s.goto(u + "#10-iiib-i281")
    s.evaluate("localStorage.clear()")
    s.reload()
    pr(f"{wo}: Häkchen ist aus", not s.locator(".ge-merk input").is_checked())
    # Jede Werkstatt mit kuhnst öffnen, etwas zeichnen und schließen. Statt der echten Aufträge gibt es einen ohne Prüfung
    L = s.evaluate(
        "THEMEN.i281.kapitel.flatMap((k, i) => k.schritte.flatMap((x, j) => x.kuhnst && x.art != 'spiel' ? [[i + 1, j + 1, x.art, [].concat(x.kuhnst)]] : []))"
    )
    pr(f"{wo}: viele Schritte bemalen eine Kuh", len(L) >= 13, L)
    for k, n, art, teile in L:
        s.evaluate(
            "([k, n]) => { THEMEN.i281.kapitel[k - 1].schritte[n - 1].auftraege = [{ k: 'Probe', t: 'Probe' }]; }",
            [k, n],
        )
        s.evaluate("h => (location.hash = h)", f"#10-iiib-i281-{k}/{n}")
        s.wait_for_timeout(200)
        s.locator(".folie:not([hidden]) .auf").click()
        s.wait_for_selector(".ws-auftrag")
        s.wait_for_timeout(350)
        if art == "vektor":
            s.evaluate(
                """() => { const { D } = VEKTOR.innen(); D.ebenen.at(-1).o.push(...VEKTOR.einlesen({ b: 9, h: 9, ebenen: [{ name: 'x', o: [
                { art: 'ellipse', x: D.b / 2, y: D.h / 2, b: D.b / 2, h: D.b / 2, fuell: '#ffffff', rand: '#c8102e', dicke: 9 }] }] }).ebenen[0].o); }"""
            )
        s.locator(".ws-auftrag .we").click()
        s.wait_for_timeout(250)
        for t in teile:
            t, _, nr = t.partition(":")
            nr = int(nr or k)
            da = s.evaluate("([n, t]) => KUHNST.eigene[n]?.[t]?.slice(0, 22) || ''", [nr, t])
            pr(f"{wo}: {k}/{n} legt „{t}“ auf Kuh {nr}", da.startswith("data:image/"), da)
        if art == "vektor":
            # Weißes bleibt weiß, der Hintergrund ist durchsichtig
            farben = s.evaluate(
                """([n, t]) => new Promise(ja => { const b = new Image(); b.onload = () => { const c = KUHNST.leinwand(b.width, b.height), g = c.getContext('2d'); g.drawImage(b, 0, 0);
                  ja([[...g.getImageData(1, 1, 1, 1).data], [...g.getImageData(b.width / 2, b.height / 2, 1, 1).data]]); }; b.src = KUHNST.eigene[n][t]; })""",
                [int(teile[0].partition(":")[2] or k), teile[0].partition(":")[0]],
            )
            pr(f"{wo}: {k}/{n} Mitte ist weiß", farben[1][3] > 240 and min(farben[1][:3]) > 240, farben)
            if teile[0] not in ("boden",):
                pr(f"{wo}: {k}/{n} Rand ist durchsichtig", farben[0][3] < 20, farben)
    pr(f"{wo}: Motiv kommt als SVG zur Tafel", s.evaluate("TAFEL.motiv().startsWith('data:image/svg+xml')"))
    pr(
        f"{wo}: ohne Häkchen wird nichts gemerkt",
        not s.evaluate("localStorage.getItem('kuhnst281-bilder') || localStorage.getItem('tafel281')"),
    )
    # Die Anprobe in derselben Stunde zeigt das neue Motiv sofort
    s.evaluate("location.hash = '#10-iiib-i281-13/4'")
    s.wait_for_timeout(200)
    pr(
        f"{wo}: Anprobe kennt das Motiv",
        "Das ist dein Motiv" in s.locator(".folie:not([hidden]) .dateifeld").inner_text(),
    )
    s.evaluate("location.hash = '#10-iiib-i281'")
    s.wait_for_timeout(200)
    s.locator(".ge-merk input").check()
    s.wait_for_timeout(300)
    K = ["kuhnst281-bilder", "tafel281", "kuhnst281"]
    da = lambda: s.evaluate("K => K.map(k => (localStorage.getItem(k) || '').length)", K)
    pr(f"{wo}: mit Häkchen bleibt alles auf dem Gerät", da()[0] > 5000 and da()[1] > 300, da())
    s.reload()
    s.wait_for_timeout(300)
    pr(
        f"{wo}: nach dem Neuladen wieder da",
        s.evaluate("Object.keys(KUHNST.eigene).length") >= 10 and s.evaluate("TAFEL.motiv().length") > 300,
    )
    s.locator(".ge-merk input").uncheck()
    s.wait_for_timeout(200)
    pr(f"{wo}: ohne Häkchen ist alles gelöscht", not da()[0] and not da()[1], da())


def tafel(s, u):
    """Ausfüllen, speichern, in einer neuen Sitzung wieder öffnen, drucken"""
    wo = "Tafel"
    s.goto("about:blank")
    s.goto(u + "#10-iiib-i281-14/1")
    s.wait_for_timeout(300)
    g = s.locator(".folie:not([hidden])")
    fuelle_tafel(s, g)
    s.wait_for_timeout(200)
    pr(f"{wo}: fertig", "Deine Tafel ist fertig" in g.locator(".satz").inner_text(), g.locator(".satz").inner_text())
    with s.expect_download() as d:
        g.locator("[data-auf]").click()
    pr(f"{wo}: Dateiname", d.value.suggested_filename == "Ausstellungstafel Mia.html", d.value.suggested_filename)
    ziel = f"{ORT}/tafel.html"
    d.value.save_as(ziel)
    t = open(ziel, encoding="utf-8").read()
    pr(
        f"{wo}: die Datei lädt nichts nach",
        not re.findall(r'(?:src|href)="(?!data:|#)[^"]*"', t.split('<script type="application/json"')[0]),
    )
    # Die gespeicherte Seite ansehen
    x = s.context.new_page()
    x.set_viewport_size({"width": 1180, "height": 860})
    x.goto("file://" + ziel)
    x.wait_for_timeout(300)
    i = x.locator("main").inner_text()
    for w in (
        "Letztes Läuten",
        "Mia, 10 X",
        "Dunkelblau <i>für</i> den Hut",
        "Mit Vorlage: Glocke nach einem Foto von mir",
        "goldene Glocke",
    ):
        pr(f"{wo}: Seite enthält „{w}“", w in i, i[:300])
    passt = "(() => { const m = document.querySelector('main'), t = document.querySelector('.tf-text'); return [m.scrollHeight - m.clientHeight, t.getBoundingClientRect().bottom - m.getBoundingClientRect().bottom]; })()"
    pr(f"{wo}: passt auf eine Seite", x.evaluate(passt)[0] <= 0 and x.evaluate(passt)[1] < 0, x.evaluate(passt))
    x.screenshot(path=f"{ORT}/tafel.png")
    x.pdf(path=f"{ORT}/tafel.pdf", prefer_css_page_size=True, print_background=True)
    from pypdf import PdfReader

    S = PdfReader(f"{ORT}/tafel.pdf").pages
    pr(
        f"{wo}: druckt genau eine Seite A4 quer",
        len(S) == 1 and round(S[0].mediabox.width) in (841, 842),
        (len(S), S[0].mediabox),
    )
    x.close()
    # Neue Sitzung: wieder öffnen
    s.goto("about:blank")
    s.goto(u + "#10-iiib-i281-14/1")
    s.wait_for_timeout(300)
    g.locator("[data-laden]").set_input_files({"name": "a.html", "mimeType": "text/html", "buffer": b"<p>nichts</p>"})
    s.wait_for_timeout(200)
    pr(
        f"{wo}: falsche Datei",
        "keine Ausstellungstafel" in g.locator(".satz").inner_text(),
        g.locator(".satz").inner_text(),
    )
    g.locator("[data-laden]").set_input_files(ziel)
    s.wait_for_timeout(500)
    pr(
        f"{wo}: wieder da",
        g.locator("[data-k=name]").input_value() == "Mia" and "Letztes Läuten" in g.locator(".tf").inner_text(),
    )
    pr(f"{wo}: auch das Motiv", s.evaluate("TAFEL.motiv().length") > 500)
    # Sehr lange Texte: Nichts darf abgeschnitten werden
    lang = ("Ein ziemlich langer Satz über das Motiv und warum es so gut zu unserem Abschluss passt. " * 9)[:420]
    s.evaluate("t => { Object.assign(TAFEL.d, { was: t, warum: t, farben: t, plan: [['Glocke', 'Kreis oder Ellipse', 'kopieren und spiegeln'], ['Hutbrett oben', 'Vieleck oder Stern', 'Überschneidung'], ['Quaste', 'Kurve', 'im Kreis anordnen'], ['Zahl', 'Text', ''], ['Rand außen herum', 'Kurve', 'Vereinigung']] }); }", lang)  # fmt: skip
    open(ziel, "w", encoding="utf-8").write(s.evaluate("TAFEL.seite()"))
    x = s.context.new_page()
    x.set_viewport_size({"width": 1180, "height": 860})
    x.goto("file://" + ziel)
    x.wait_for_timeout(300)
    pr(f"{wo}: auch lange Texte passen auf die Seite", x.evaluate(passt)[1] < 0, x.evaluate(passt))
    x.screenshot(path=f"{ORT}/tafel-lang.png")
    x.close()
    # Drucken: Der Browser bekommt dieselbe Seite
    s.evaluate("() => { window.gedruckt = 0; const f = HTMLIFrameElement.prototype, o = Object.getOwnPropertyDescriptor(f, 'contentWindow'); Object.defineProperty(f, 'contentWindow', { get() { const w = o.get.call(this); if (w) w.print = () => gedruckt++; return w; } }); }")  # fmt: skip
    g.locator("[data-druck]").click()
    s.wait_for_timeout(900)
    pr(f"{wo}: Drucken", s.evaluate("gedruckt") == 1, s.evaluate("gedruckt"))


def datei(s, u):
    """Eine SVG-Datei behält alle Ebenen, auch was auf einer ausgeblendeten Ebene liegt"""
    s.goto(u.replace("informatik.html", "werkstatt.html"))
    zurueck = s.evaluate("""async () => {
        const form = { art: "rechteck", x: 90, y: 90, b: 40, h: 40, fuell: "#112233" };
        VORLAGEN.ebenentest = { b: 200, h: 200, ebenen: [
            { name: "Motiv", o: [form, { art: "text", text: "GBR", x: 100, y: 150, gr: 30, schrift: "anton", fuell: "#112233" }] },
            { name: "Skizze", sichtbar: false, zu: true, o: [form, { art: "gruppe", o: [form, { ...form, x: 20 }] }] } ] };
        return VEKTOR.lies(await VEKTOR.svg("ebenentest")).ebenen.map(e => [e.name, e.sichtbar, e.zu, e.o.map(o => o.art).join()]);
    }""")
    soll = [["Motiv", True, False, "rechteck,text"], ["Skizze", False, True, "rechteck,gruppe"]]
    pr("SVG-Datei: alle Ebenen sind nach dem Öffnen wieder da", zurueck == soll, zurueck)


with sync_playwright() as p:
    b = p.chromium.launch()
    c = b.new_context(viewport={"width": B, "height": H}, reduced_motion="reduce", accept_downloads=True)
    s = c.new_page()
    s.set_default_timeout(6000)
    fehler = []
    s.on("pageerror", lambda e: fehler.append(str(e) + str(e.stack)[:300]))
    s.on("console", lambda m: m.type == "error" and fehler.append(m.text))
    u = server() + "informatik.html"
    s.goto(u)
    if "spiele" in TEILE:
        spiele(s, u + "#10-iiib-i281", "i281", KAPITEL, Spiel, fehler, ORT)
    for teil, f in (("texte", texte), ("kuehe", kuehe), ("tafel", tafel), ("datei", datei)):
        if teil in TEILE:
            try:
                f(s, u)
            except Exception as e:
                pr(f"Teil {teil} läuft durch", False, str(e)[:900])
                s.screenshot(path=f"{ORT}/fehler-{teil}.png")
            pr(f"Teil {teil}: keine Fehler im Browser", not fehler, fehler)
            fehler.clear()
    b.close()
print(zahl["gut"], "gut,", zahl["schlecht"], "Fehler")
sys.exit(bool(zahl["schlecht"]))

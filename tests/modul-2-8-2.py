"""Modul 2.8.2 (Filmpalast): prüft Zeiten, Tipps und Angaben, baut jede loesung im Trickstudio ein und sieht nach, ob damit alle
Ziele stimmen. Danach werden die Aufgaben von Hand mit Maus und Tastatur gelöst, so wie eine Schülerin es täte: zeichnen, mit einer
falschen Kamera fotografieren, schneiden, vertonen, Schlüsselbilder setzen. Dann sind die Spiele dran, jedes zuerst mit einem
Fehler, und die Trickmappe. Am Ende kommen die Seite trickstudio.html und die Premiere.
GIF, ZIP und Zwischenbilder rechnet trick.js nach, Übersicht, Code und Urkunde prüft geschichten.py. Dauert etwa zehn Minuten.

python3 tests/modul-2-8-2.py             alles
python3 tests/modul-2-8-2.py 4 5         nur die Aufgaben und Spiele in Kapitel 4 und 5
python3 tests/modul-2-8-2.py texte       nur Zeiten, Tipps und Angaben
python3 tests/modul-2-8-2.py loesungen   nur die eingebauten Lösungen
python3 tests/modul-2-8-2.py hand        nur das Trickstudio von Hand
python3 tests/modul-2-8-2.py spiele      nur die Spiele
python3 tests/modul-2-8-2.py mappe       nur die Trickmappe
python3 tests/modul-2-8-2.py dateien     Filme, GIFs und Projekte mit anderen Programmen prüfen (braucht ffprobe und Pillow)
python3 tests/modul-2-8-2.py frei        nur trickstudio.html und die Premiere
python3 tests/modul-2-8-2.py bilder 9    dazu Bilder vom Anfang und vom Ende in /tmp/w/m282/test
python3 tests/modul-2-8-2.py 1024x690    anderer Bildschirm
Einen echten Dreh mit Tablet, Safari und Mikrofon kann dieser Test nicht ersetzen.
"""

import json
import math
import os
import re
import subprocess
import sys

from playwright.sync_api import sync_playwright

from excelhilfe import Spielhand, angaben, pr, spiele, zahl
from seite import *

WAS = sys.argv[1:]
BILDER = "bilder" in WAS
KAPITEL = [int(x) for x in WAS if x.isdigit()] or list(range(1, 15))
B, H = next((map(int, x.split("x")) for x in WAS if re.fullmatch(r"\d+x\d+", x)), (1180, 740))
ALLES = ["texte", "loesungen", "hand", "spiele", "mappe", "dateien", "frei"]
TEILE = [t for t in ALLES if t in WAS] or (ALLES[:4] if any(x.isdigit() for x in WAS) else ALLES)
ORT = "/tmp/w/m282/test"
os.makedirs(ORT, exist_ok=True)

# Was für alle Module gilt, prüft angaben() in excelhilfe.py. Hier stehen die Spiele dieses Moduls
SPIELE = r"""(s, klag, wo) => {
  const d = s.daten || {};
  const satz = (t, was) => { if (!/[.!?“…]$/.test(String(t).replace(/<[^>]+>/g, "").trim())) klag(wo, was + " ist kein Satz: " + t); };
  const werk = n => WERKE282[n] || klag(wo, "Werk fehlt: " + n);
  if (!s.wort) klag(wo, "ohne Wort über dem Titel");
  if (d.werk) werk(d.werk);
  (d.runden || []).forEach(r => { if (r.werk) werk(r.werk); if (r.gut) satz(r.gut, "Lob"); if (r.tipp) satz(r.tipp, "Tipp"); });
  (d.filme || []).forEach(f => { werk(f.werk); satz(f.warum, "Erklärung"); if (!f.kurve == !f.karte) klag(wo, "Karte oder Kurve"); });
  (d.bilder || []).forEach((b, i) => {
    werk(b.werk);
    if (d.start[i] < 1 || b.min > b.max) klag(wo, "Takte von Bild " + (i + 1));
    if (!b.kurz && b.min > 1 || !b.lang) klag(wo, "Meldung fehlt bei Bild " + (i + 1));
  });
  (d.kunden || []).forEach(k => {
    for (const f of Object.keys(d.formate)) if (k.gut.includes(f) == !!k.nein[f]) klag(wo, k.wer + ": " + f + " braucht genau eine Antwort");
    [k.ja, ...Object.values(k.nein)].forEach(t => satz(t, k.wer));
  });
  (d.auftraege || []).forEach(a => {
    if (a.sagt) for (const e of ["grund", "licht", "nah"]) { satz(a.sagt[e], "Hinweis"); if (!a.soll[e]?.length) klag(wo, "Soll fehlt: " + e); }
    if (a.gut) satz(a.gut, "Lob");
  });
  (d.stellen || []).forEach(x => satz(x[4], x[3]));
  if (d.walzen && !d.walzen.every(w => new Set(w).size == w.length && w.length >= 8)) klag(wo, "Walzen");
}"""
STUDIO = r"""() => {
  const A = [];
  THEMEN.i282.kapitel.forEach((K, k) => K.schritte.forEach((s, n) => {
    const wo = k + 1 + "/" + (n + 1) + " " + s.titel + ": ";
    if (s.art == "trickmappe" && !["idee", "board", "plan", "ende"].includes(s.mappe)) A.push(wo + "Blatt fehlt: " + s.mappe);
    if (s.art == "werkzeug" && !WERKZEUGE[s.name]) A.push(wo + "Werkzeug fehlt");
    if (s.art != "trick") return;
    if (!s.ziele?.length) A.push(wo + "keine Ziele");
    (s.ziele || []).forEach((z, i) => {
      if ([z.wenn, z.frage, z.antwort].filter(Boolean).length != 1) A.push(wo + "Ziel " + (i + 1) + " hat nicht genau eine Prüfung");
      if (z.frage && z.frage.filter(f => f[0] == "*").length != 1) A.push(wo + "Ziel " + (i + 1) + ": nicht genau eine richtige Antwort");
      for (const t of [z.t, z.tipp, z.falsch]) if (t && !/[.!?…“]$/.test(t.replace(/<[^>]+>/g, ""))) A.push(wo + "kein Satz: " + t);
    });
    if (s.ziele?.some(z => z.wenn) && !s.loesung) A.push(wo + "keine Lösung");
  }));
  const namen = THEMEN.i282.kapitel.map(k => k.titel).filter(t => t.length > 25);
  if (namen.length) A.push("Titel zu lang: " + namen);
  return A;
}"""

# So etwas darf nirgends im Text stehen: Reste aus dem Programm
REST = r"""() => { const e = document.querySelector('.folie:not([hidden])') || document.body;
  const T = e.innerText + [...e.querySelectorAll('[aria-label], [title], [alt], [placeholder]')].map(x => [x.ariaLabel, x.title, x.alt, x.placeholder].join(' ')).join(' ');
  return T.match(/.{0,30}(\$\{|undefined|NaN|\[object|Infinity).{0,30}/)?.[0] || ''; }"""


class Studio:
    """Bedient eine Aufgabe im Trickstudio so wie eine Schülerin: klicken, zeichnen, ziehen, Regler schieben"""

    def __init__(self, s, wo, ziele):
        self.s, self.wo, self.ziele = s, wo, ziele
        self.g = s.locator(".folie:not([hidden]) .ki, .ki-seite .ki").first

    def js(self, t, *a):
        return self.s.evaluate(
            f"async a => {{ const el = document.querySelector('.folie:not([hidden]) .ki, .ki-seite .ki'), w = el.w; {t} }}",
            *(a or (None,)),
        )

    def zu(self):
        """Eine Meldung wegklicken, damit sie nichts verdeckt"""
        m = self.g.locator(".ki-meldung:not([hidden]) button")
        if m.count():
            m.evaluate("b => b.click()")

    def klick(self, wo, **k):
        self.zu()
        self.g.locator(wo).first.click(**k)

    def tat(self, name):
        self.klick(f'[data-tat="{name}"]:not([disabled])')

    def regler(self, wo, wert):
        """Schieberegler stellen: wie mit der Maus, mit allen Ereignissen"""
        self.g.locator(wo).first.evaluate(
            "(r, v) => { r.value = v; r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('change', { bubbles: true })); }",
            str(wert),
        )
        self.s.wait_for_timeout(30)

    def meldung(self):
        m = self.g.locator(".ki-meldung:not([hidden])")
        return m.inner_text() if m.count() else ""

    def bild(self, n):
        if BILDER:
            self.s.screenshot(path=f"{ORT}/{self.wo.split()[0].replace('/', '-')}-{n}.png")

    def offen(self):
        return self.js("return el.labor.offen.map(i => i + 1)")

    def ziel(self, n, ja=True, warte=0):
        """warte: so viele Sekunden darf es dauern"""
        for _ in range(int(warte * 10) + 1):
            self.s.wait_for_timeout(40)
            if (n not in self.offen()) == ja:
                break
            self.s.wait_for_timeout(60)
        pr(f"{self.wo}: Ziel {n} {'geschafft' if ja else 'noch offen'}", (n not in self.offen()) == ja, self.offen())

    def auf(self, n):
        li = self.g.locator(".ki-ziele > li").nth(n - 1)
        if "dran" not in (li.get_attribute("class") or "") and "auf" not in (li.get_attribute("class") or ""):
            li.click()
        return li

    def antworte(self, n):
        """Frage von Ziel n: zuerst falsch, dann richtig"""
        z = self.ziele[n - 1]
        self.zu()
        K = self.auf(n).locator(".ki-frage button")
        falsch = next((i for i, f in enumerate(z["frage"]) if f[0] != "*"), None)
        if falsch is not None:
            K.nth(falsch).click()
            self.ziel(n, False)
        K.nth(next(i for i, f in enumerate(z["frage"]) if f[0] == "*")).click()
        self.ziel(n)

    def tippe(self, n, *T):
        """Antwort eintippen, alle bis auf die letzte sind falsch"""
        self.zu()
        li = self.auf(n)
        for i, t in enumerate(T):
            li.locator("input").fill(t)
            li.locator("form button").click()
            self.ziel(n, i == len(T) - 1)

    def spiele(self, warte=12):
        n = self.js("return w.gespielt")
        self.tat("spiel")
        for _ in range(warte * 10):
            if self.js("return w.gespielt") > n:
                break
            self.s.wait_for_timeout(100)
        pr(self.wo + ": läuft durch", self.js("return w.gespielt") > n)
        if self.js("return !!w.laeuft?.() || el.querySelector('[data-tat=spiel]').innerText.includes('Anhalten')"):
            self.tat("spiel")

    def lade(self, tun, name):
        """Eine Datei, die das Studio herunterlädt"""
        with self.s.expect_download(timeout=90000) as d:
            tun()
        ziel = f"{ORT}/{name}"
        d.value.save_as(ziel)
        self.s.wait_for_timeout(250)
        return ziel

    # ---------- Stop-Motion-Studio und Daumenkino ----------
    def reiter(self, r):
        self.klick(f'.sm-reiter [data-r="{r}"]')
        self.s.wait_for_timeout(120)

    def strich(self, P):
        """Auf dem Blatt zeichnen, Punkte in der Größe 960 × 540"""
        self.zu()
        b = self.g.locator(".sm-bild").bounding_box()
        k = b["width"] / 960
        ort = lambda p: (b["x"] + p[0] * k, b["y"] + p[1] * k)
        self.s.mouse.move(*ort(P[0]))
        self.s.mouse.down()
        for p in P[1:]:
            self.s.mouse.move(*ort(p), steps=3)
        self.s.mouse.up()
        self.s.wait_for_timeout(20)

    def kreis(self, x, y, b, h, n=14):
        self.strich([(x + b * math.cos(i * 6.283 / n), y + h * math.sin(i * 6.283 / n)) for i in range(n + 1)])

    def farbe(self, c):
        self.klick(f'.sm-farben [data-c="{c}"]')

    def sichern(self, name):
        self.reiter("fertig")
        return self.lade(lambda: self.tat("projekt"), name)

    def oeffnen(self, datei):
        self.reiter("fertig")
        self.g.locator(".sm-werk .sm-datei input").set_input_files(datei)
        self.s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki').w.geoeffnet", timeout=20000)
        self.s.wait_for_timeout(200)

    # ---------- Keyframe-Studio ----------
    def zeit(self, t):
        b = self.g.locator(".ky-lineal .ky-bahn").bounding_box()
        self.zu()
        self.s.mouse.click(b["x"] + b["width"] * t / self.js("return w.werk.dauer"), b["y"] + b["height"] / 2)
        self.s.wait_for_timeout(50)
        pr(f"{self.wo}: Zeit {t}", abs(self.js("return w.t") - t) < 0.051, self.js("return w.t"))

    def punkt(self, x, y):
        b = self.g.locator(".ky-buehne").bounding_box()
        k = b["width"] / 960
        return b["x"] + x * k, b["y"] + y * k

    def zieh(self, von, nach):
        self.zu()
        self.s.mouse.move(*von)
        self.s.mouse.down()
        self.s.mouse.move(*nach, steps=6)
        self.s.mouse.up()
        self.s.wait_for_timeout(40)

    def waehle(self, name):
        self.klick(f'[data-name="{self.js("return w.E(a).id", name)}"]')
        self.s.wait_for_timeout(40)

    def schieb(self, name, x, y):
        """Ein Objekt an eine neue Stelle ziehen, angefasst möglichst in der Mitte, aber nicht an einem Griff"""
        self.waehle(name)
        k = self.js("return w.wert(a, w.t)", name)
        b = self.g.locator(".ky-buehne").bounding_box()
        d = self.js(
            """const nr = w.E(a[0]).id, [x0, y0, k] = a.slice(1);
            for (let r = 0; r < 90; r += 4) for (let i = 0; i < 16; i++) {
              const [x, y] = [x0 + r * Math.cos(i / 16 * 6.2832 + 1.57) * k, y0 + r * Math.sin(i / 16 * 6.2832 + 1.57) * k];
              const e = document.elementFromPoint(x, y);
              if (e?.closest('[data-e="' + nr + '"]') && !e.closest('[data-griff], [data-raute]')) return [x - x0, y - y0];
            } return null""",
            [name, *self.punkt(k["x"], k["y"]), b["width"] / 960],
        )
        pr(f"{self.wo}: {name} lässt sich anfassen", d is not None and abs(d[0]) + abs(d[1]) < 60, d)
        d = d or [0, 0]
        (ax, ay), (zx, zy) = self.punkt(k["x"], k["y"]), self.punkt(x, y)
        self.zieh((ax + d[0], ay + d[1]), (zx + d[0], zy + d[1]))

    def griff(self, art, x, y):
        b = self.g.locator(f'[data-griff="{art}"]').bounding_box()
        self.zieh((b["x"] + b["width"] / 2, b["y"] + b["height"] / 2), self.punkt(x, y))

    def balken(self, name, i, kurve):
        """Den Übergang eines Stücks ändern: blauer Balken, dann rechts die Kurve"""
        nr = self.js("return w.E(a).id", name)
        self.klick(f'[data-zeile="{nr}"] [data-stueck="{i}"]', force=True)
        self.s.wait_for_timeout(60)
        self.klick(f'[data-zug="{kurve}"]')
        pr(f"{self.wo}: Übergang {kurve}", self.js("return w.K(a[0])[a[1]].z", [name, i]) == kurve)

    def aussehen(self):
        self.klick('[data-blatt="aussehen"]')

    def objekt(self, was):
        self.tat("dazu")
        self.klick(f'[data-neu="{was}"]')
        self.s.wait_for_timeout(60)
        return self.js("return w.E(w.wahl).n")

    def text(self, t):
        self.tat("dazu")
        self.g.locator(".ky-text input[type=text]").fill(t)
        self.klick(".ky-text button")
        self.s.wait_for_timeout(60)
        return self.js("return w.E(w.wahl).n")

    def raus(self, art, name):
        self.tat("raus")
        return self.lade(lambda: self.klick(f'[data-raus="{art}"]'), name)


# ---------- Stunde 1 bis 3: Daumenkino ----------
SCHULTER = (486, 259)
BALL = [(round(110 + i * 92), round(414 - 300 * 4 * (i / 8) * (1 - i / 8))) for i in range(9)]


def arm(w, lang=150):
    x, y = SCHULTER
    return [(x, y), (x + math.sin(w) * lang * 0.5 + 14, y + math.cos(w) * lang * 0.5), (x + math.sin(w) * lang, y + math.cos(w) * lang)]  # fmt: skip


def h1_8(l):
    l.farbe("#8a5a33")
    l.klick('[data-tat="dick"][data-w="22"]')
    l.strich([(120, 120), (180, 160)])
    l.ziel(1, False)
    l.tat("undo")
    for i, w in enumerate((0.5, 1.2, 1.9, 2.6)):
        if i:
            l.tat("neu")
        l.strich(arm(w))
        if not i:
            l.ziel(1)
    l.ziel(2)
    l.spiele()
    l.ziel(3)
    l.g.locator(".sm-fps select").select_option("15")
    l.antworte(4)


def h1_9(l):
    l.farbe("#ffc629")
    l.tat("flaeche")
    l.kreis(480, 330, 90, 120)
    for i in range(9):
        l.tat("gleich")
        l.farbe("#11181b")
        l.tat("flaeche") if l.js("return w.zeichnen.a") == "flaeche" else None
        l.strich([(460, 200 - i * 9), (500, 190 - i * 9)])
    l.ziel(1)
    l.spiele()


def h2_4(l):
    l.farbe("#d3261b")
    l.tat("flaeche")
    x, y = BALL[0]
    l.kreis(x, y, 40, 40)
    l.ziel(1, False)
    l.tat("leeren")
    l.kreis(x, y + 14, 54, 28)
    l.ziel(1)
    for x, y in BALL[1:8]:
        l.tat("neu")
        l.kreis(x, y, 40, 40)
    l.ziel(2, False)
    l.tat("neu")
    l.kreis(BALL[8][0], BALL[8][1] + 14, 54, 28)
    l.ziel(2)
    l.spiele()
    l.antworte(4)


def h2_6(l):
    l.farbe("#1d7ca1")
    l.tat("flaeche")
    for i in range(12):
        if i:
            l.tat("neu")
        l.kreis(150 + i * 58, 300, 40, 40)
        if i == 10:
            l.ziel(1, False)
    l.ziel(1)
    l.spiele()
    l.ziel(2)
    l.sichern("daumenkino.trick")
    l.ziel(3)


def h3_4(l):
    datei = f"{ORT}/daumenkino.trick"
    if os.path.exists(datei):
        l.oeffnen(datei)
    else:
        for i in range(6):
            if i:
                l.tat("neu")
            l.kreis(200 + i * 90, 300, 40, 40)
    l.ziel(1)
    l.ziel(2, False)
    l.reiter("film")
    l.tat("alle")
    l.tat("zurueck")
    l.ziel(2)
    l.reiter("fertig")
    l.lade(lambda: l.tat("gif"), "daumenkino.gif")
    l.ziel(3)
    l.antworte(4)


def h3_7(l):
    l.farbe("#ffc629")
    l.tat("flaeche")
    for i, y in enumerate((300, 250, 200, 250)):
        if i:
            l.tat("neu")
        l.kreis(480, y, 90, 90)
    l.ziel(1)
    l.reiter("fertig")
    l.lade(lambda: l.tat("gif"), "sticker.gif")
    l.ziel(2)


# ---------- Stunde 4 bis 8: Stop Motion ----------
def h4_4(l):
    l.klick('.sm-leer [data-tat="probe"]')
    l.ziel(1, warte=6)
    l.ziel(2, False)
    l.reiter("film")
    l.klick(".sm-streifen button >> nth=5")
    l.tat("loeschen")
    l.ziel(2)
    l.klick(".sm-streifen button >> nth=10")
    for _ in range(7):
        l.tat("laenger")
    l.ziel(3)
    l.spiele()
    l.ziel(4)
    l.antworte(5)


def knipse(l, n):
    """n Fotos mit der Kamera, mal mit dem Knopf, mal mit der Leertaste"""
    l.reiter("foto")
    if not l.js("return !!w.kamera.strom"):
        l.klick('.sm-knips[data-tat="kamera"]')
        l.s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki').w.kamera?.video.videoWidth > 0", timeout=10000)  # fmt: skip
    da = l.js("return w.zahl()")
    for i in range(n):
        if i % 2:
            l.js("document.activeElement?.blur?.()")
            l.s.keyboard.press(" ")
        else:
            l.klick('.sm-knips[data-tat="knips"]')
        l.s.wait_for_function("n => document.querySelector('.folie:not([hidden]) .ki').w.zahl() == n", arg=da + i + 1, timeout=10000)  # fmt: skip


def h4_5(l):
    l.antworte(1)
    knipse(l, 16)
    l.ziel(2)
    pr(l.wo + ": Zwiebelhaut liegt über dem Bild", l.g.locator(".sm-haut:not([hidden])").count() == 1)
    l.spiele()
    l.ziel(3)
    pr(l.wo + ": Handy-Hinweis lässt sich öffnen", (l.klick(".fw-handy summary"), l.g.locator(".fw-handy img").is_visible())[1])  # fmt: skip
    l.antworte(4)


def h6_4(l):
    knipse(l, 40)
    l.ziel(1)
    l.spiele()
    l.ziel(2)
    l.sichern("film-1.trick")
    l.ziel(3)


def h7_3(l):
    datei = f"{ORT}/film-1.trick"
    if os.path.exists(datei):
        l.oeffnen(datei)
    else:
        knipse(l, 40)
    l.ziel(1)
    l.antworte(2)
    l.ziel(3, False)
    knipse(l, 20)
    l.ziel(3)
    l.sichern("film-2.trick")


def film(l):
    datei = f"{ORT}/film-2.trick"
    if os.path.exists(datei):
        return l.oeffnen(datei)
    l.reiter("foto")
    knipse(l, 24)


def h7_4(l):
    film(l)
    l.antworte(1)
    l.reiter("film")
    l.klick(".sm-streifen button >> nth=10")
    for _ in range(3):
        l.tat("laenger")
    l.ziel(2)
    l.js("w.markiere(w.zahl() - 1); w.alles()")
    while l.js("return w.dauer()") < 10.2:
        l.tat("laenger")
    l.ziel(3, False)
    l.js("w.markiere(0); w.alles()")
    l.spiele(16)
    l.ziel(3)
    l.sichern("film-3.trick")
    l.ziel(4)


def h8_1(l):
    for i in range(7):
        l.tat("rechts")
    l.tat("geraeusche")
    boing = l.js("return TRICK.REGAL.geraeusche.findIndex(x => x[0] == 't-boing')")
    l.klick(f'[data-regal="geraeusche.{boing}"]', position={"x": 14, "y": 14})
    l.s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki').w.F.ton.length == 1", timeout=10000)
    l.ziel(1, False)
    # ein Bild zu früh: weiterrücken und „Hier beginnen“
    l.tat("rechts")
    l.js("w.klang = w.F.ton[0].id; w.alles()")
    l.tat("hierher")
    l.ziel(1)
    for i in range(8):
        l.tat("rechts")
    if not l.g.locator(f'[data-regal="geraeusche.{boing}"]').is_visible():
        l.tat("geraeusche")
    l.klick(f'[data-regal="geraeusche.{boing}"]', position={"x": 14, "y": 14})
    l.ziel(2, warte=3)
    l.spiele()
    l.ziel(3)
    l.antworte(4)


def h8_2(l):
    film(l)
    l.reiter("ton")
    for i, bei in ((0, 4), (3, 12)):
        l.js("w.markiere(a); w.alles()", bei)
        if not l.g.locator(f'[data-regal="geraeusche.{i}"]').is_visible():
            l.tat("geraeusche")
        l.klick(f'[data-regal="geraeusche.{i}"]', position={"x": 14, "y": 14})
        l.s.wait_for_timeout(600)
    l.ziel(1)
    l.js("w.markiere(0); w.alles()")
    l.tat("aufnahme")
    l.s.wait_for_timeout(4200)
    l.tat("aufnahme")
    l.ziel(2, warte=5)
    l.tat("musik")
    l.klick('[data-regal="musik.0"]', position={"x": 14, "y": 14})
    l.s.wait_for_timeout(900)
    l.js("w.klang = w.F.ton.find(K => K.spur == 2).id; w.alles()")
    l.regler('[data-e="laut"]', 1)
    l.js("w.markiere(0); w.alles()")
    l.spiele(14)
    l.ziel(3, False)
    l.js("w.klang = w.F.ton.find(K => K.spur == 2).id; w.alles()")
    l.regler('[data-e="laut"]', 0.3)
    l.ziel(3)
    l.sichern("film-4.trick")


def h8_3(l):
    datei = f"{ORT}/film-4.trick"
    l.oeffnen(datei) if os.path.exists(datei) else film(l)
    l.g.locator('[data-e="name"]').fill("Flucht")
    l.g.locator('[data-e="von"]').fill("Mia und Can")
    l.tat("vorspann")
    l.ziel(1, False)
    l.tat("abspann")
    l.ziel(1)
    l.lade(lambda: l.tat("film"), "fertig.film")
    l.ziel(2)
    l.lade(lambda: l.tat("projekt"), "film-5.trick")
    l.ziel(3)
    l.lade(lambda: l.tat("bilder"), "bilder.zip")


# ---------- Stunde 9 bis 14: Keyframe-Studio ----------
def h9_4(l):
    l.zeit(2)
    l.schieb("Ball", 820, 400)
    l.ziel(1)
    l.spiele()
    l.ziel(2)
    l.zeit(1)
    l.schieb("Ball", 480, 120)
    l.ziel(3)
    l.tippe(4, "50", "47")


def h9_5(l):
    l.zeit(1)
    l.schieb("Kay", 480, 330)
    l.ziel(1)
    l.zeit(2)
    l.tat("setzen")
    l.ziel(2)
    l.zeit(3)
    l.schieb("Kay", 1060, 330)
    l.ziel(3)
    l.spiele()
    l.antworte(4)


def h9_6(l):
    for i, f in enumerate(("stern", "herz", "kreis")):
        l.zeit(0)
        n = l.objekt("form." + f)
        l.schieb(n, 120, 110 + i * 150)
        l.zeit(3)
        l.schieb(n, 840, 110 + i * 150)
    l.ziel(1)
    l.aussehen()
    l.regler('[data-e="w"]', 180)
    l.ziel(2)
    l.spiele()
    l.ziel(3)


def h9_8(l):
    for t, X in ((1, (600, 300, 150)), (3, (620, 500, 500)), (5, (640, 800, 900))):
        l.zeit(t)
        for i, n in enumerate(("Hase", "Igel", "Schnecke")):
            l.schieb(n, X[i], 130 + i * 140)
    l.ziel(1)
    l.ziel(2)


def h10_3(l):
    l.zeit(0.5)
    l.schieb("Ball", 480, 120)
    l.zeit(0)
    l.tat("nimm")
    l.zeit(1)
    l.tat("gib")
    l.ziel(1)
    l.balken("Ball", 0, "stopp")
    l.ziel(2, False)
    l.balken("Ball", 1, "los")
    l.ziel(2)
    l.aussehen()
    l.zeit(0)
    l.g.locator('[data-e="fest"]').check()
    l.regler('[data-e="h"]', 0.7)
    boden = l.js("const k = w.K('Ball')[0]; return k.y + 60 * k.h")
    pr(l.wo + ": platter Ball liegt noch auf dem Boden", abs(boden - 490) < 1.5, boden)
    l.ziel(3, False)
    l.zeit(1)
    l.regler('[data-e="h"]', 0.7)
    l.ziel(3)
    l.ziel(4)
    l.spiele()
    l.ziel(5)


def h10_5(l):
    l.zeit(0.5)
    l.schieb("Kugel", 270, 430)
    l.ziel(1, False)
    l.balken("Kugel", 0, "los")
    l.ziel(1)
    l.ziel(2)
    l.zeit(1)
    l.schieb("Ballon", 780, 200)
    l.zeit(2)
    l.schieb("Ballon", 620, 320)
    l.zeit(2.8)
    l.schieb("Ballon", 700, 430)
    l.ziel(3)
    l.antworte(4)


def h10_7(l):
    for t, x, y in ((0.6, 250, 430), (1, 350, 265), (1.4, 450, 430), (1.7, 530, 350), (2, 610, 430), (2.2, 660, 390), (2.4, 710, 430)):  # fmt: skip
        l.zeit(t)
        l.schieb("Ball", x, y)
    l.ziel(1)
    l.ziel(2)


def h11_1(l):
    l.zeit(1)
    l.klick('[data-form="herz"]')
    l.ziel(1)
    l.klick('[data-farbe="#e2432f"]')
    l.ziel(2)
    l.zeit(3)
    l.regler('[data-e="d"]', 0)
    l.ziel(3)
    l.antworte(4)


def h11_5(l):
    n = l.objekt("form.kreis")
    l.schieb(n, 200, 200)
    l.zeit(3)
    l.schieb(n, 700, 200)
    l.klick('[data-form="mond"]')
    l.ziel(2)
    l.zeit(0)
    n2 = l.objekt("form.stern")
    l.schieb(n2, 400, 90)
    l.regler('[data-e="d"]', 0)
    l.zeit(2)
    l.regler('[data-e="d"]', 1)
    l.ziel(3)
    l.ziel(1, False)
    l.zeit(0)
    l.objekt("form.wolke")
    l.ziel(1)
    l.ziel(4, False)
    l.balken(n, 0, "weich")
    l.balken(n2, 0, "los")
    l.ziel(4)
    l.spiele()
    l.ziel(5)


def h12_2(l):
    l.waehle("Marion")
    l.zeit(0.5)
    l.griff("glied:aR", 570, 80)
    l.ziel(1)
    l.tat("nimm")
    l.zeit(1)
    l.griff("glied:aR", 700, 250)
    l.ziel(2, False)
    l.zeit(1.5)
    l.tat("gib")
    l.ziel(2)
    l.spiele()
    l.ziel(3, False)
    l.zeit(0)
    l.regler('[data-e="mund"]', 1)
    l.ziel(3)


def h12_4(l):
    l.waehle("Läufer")
    for i in range(4):
        l.zeit(i * 0.3)
        l.tat("nimm")
        l.zeit(round(1.2 + i * 0.3, 1))
        l.tat("gib")
        l.schieb("Läufer", 470 + i * 90, 358)
        if not i:
            l.ziel(1)
    l.ziel(2)
    l.spiele()
    l.ziel(3)
    l.antworte(4)


def h12_6(l):
    l.waehle("Marion")
    for t, hand, fuss in ((0.5, (640, 170), (560, 400)), (1, (700, 300), (480, 440)), (1.5, (560, 90), (600, 430))):
        l.zeit(t)
        l.griff("glied:aR", *hand)
        l.griff("glied:bR", *fuss)
    l.ziel(1)
    l.ziel(2, False)
    l.zeit(0)
    l.tat("nimm")
    l.zeit(2)
    l.tat("gib")
    l.ziel(2)
    l.spiele()
    l.ziel(3)


def h12_7(l):
    l.waehle("Läufer")
    for i in range(5):
        l.zeit(round(i * 0.6, 1))
        k = l.js("return w.wert('Läufer', w.t)")
        l.griff("glied:rumpf", k["x"] + 75, k["y"] - 90)
        l.griff("glied:kopf", k["x"] + 130, k["y"] - 130)
    l.ziel(1)
    l.antworte(2)


def h13_5(l):
    mond = l.objekt("form.kreis")
    l.zeit(1.5)
    l.schieb(mond, 480, 150)
    l.zeit(0)
    l.schieb(mond, 480, 560)
    t = l.text("Hallo")
    l.zeit(1.5)
    l.schieb(t, 480, 380)
    l.zeit(0)
    l.schieb(t, 60, 380)
    l.ziel(1, False)
    st = l.objekt("form.stern")
    l.schieb(st, 200, 100)
    l.ziel(1)
    l.ziel(2, False)
    l.balken(mond, 0, "stopp")
    l.ziel(2)
    l.ziel(3)
    l.ziel(4)
    l.spiele()
    l.raus("datei", "intro.key")
    l.ziel(5)


def h13_8(l):
    for i, t in enumerate(("Regie: Mia", "Musik: Ben")):
        l.zeit(0)
        n = l.text(t)
        l.schieb(n, 480, 400 + i * 70)
        l.zeit(5)
        l.schieb(n, 480, 120 + i * 70)
    l.ziel(1)
    l.antworte(2)


def h14_3(l):
    datei = f"{ORT}/intro.key"
    if os.path.exists(datei):
        l.tat("raus")
        l.g.locator("[data-oeffne]").set_input_files(datei)
        l.s.wait_for_timeout(300)
    else:
        n = l.objekt("form.stern")
        l.zeit(2)
        l.schieb(n, 700, 200)
    l.ziel(1)
    for a in ("svg", "gif", "film"):
        l.raus(a, "intro." + a)
    l.ziel(2)
    G = l.js("return ['svg', 'gif', 'film'].map(a => w.fertig[a].groesse)")
    pr(l.wo + ": das SVG ist wirklich am kleinsten", G[0] == min(G), G)
    l.antworte(3)
    l.antworte(4)


def h14_8(l):
    film(l)
    l.ziel(1)
    l.reiter("foto")
    datei = f"{ORT}/intro.key"
    if os.path.exists(datei):
        vorher = l.js("return w.zahl()")
        l.g.locator('.sm-werk input[type="file"]').set_input_files(datei)
        l.ziel(2, warte=25)
        pr(l.wo + ": Animation steht vorn", l.js("return w.zahl()") == vorher + 32, l.js("return w.zahl()") - vorher)
        l.spiele(20)
        l.ziel(3)
    l.antworte(4)


# ---------- Spiele ----------
class Spiel(Spielhand):
    ort = ORT if BILDER else None

    def __getattribute__(self, name):
        return object.__getattribute__(self, name.replace("-", "_"))

    def regler(self, wo, wert):
        self.g.locator(wo).first.evaluate("(r, v) => { r.value = v; r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('change', { bubbles: true })); }", str(wert))  # fmt: skip
        self.s.wait_for_timeout(20)

    def zahl_gut(self, n):
        pr(f"{self.wo}: {n} geschafft", self.g.locator(".sp-stand .ja").count() == n, self.satz())

    def pal_bildrate(self):
        self.klick(".fw-los")
        self.nein("2 Bilder")
        self.regler(".fw-pult input", 14)
        self.klick(".fw-los")
        self.zahl_gut(1)
        for i, a in enumerate(self.d["auftraege"]):
            if not i:
                self.klick(".fw-los")
                self.nein("zu wenige")
                self.regler(".fw-pult input", 60)
                self.klick(".fw-los")
                self.nein("zu viele")
            self.regler(".fw-pult input", a[1])
            self.klick(".fw-los")
            self.zahl_gut(i + 2)

    def pal_salat(self):
        R = self.d["runden"]
        for i, r in enumerate(R):
            n, fest = len(r["zeiten"]), r.get("fest", 0)
            folge = list(range(fest, n))
            if not i:
                # zwei vertauschen, dann die falschen wieder herausnehmen
                for j in folge[:-2] + [folge[-1], folge[-2]]:
                    self.klick(f'[data-rein="{j}"]')
                self.nein("vertauscht")
                self.klick(f'[data-raus="{folge[-1]}"]')
                self.klick(f'[data-raus="{folge[-2]}"]')
                folge = folge[-2:]
            for j in folge:
                self.klick(f'[data-rein="{j}"]')
            self.zahl_gut(i + 1)
            if i + 1 < len(R):
                self.weiter()

    def pal_abstand(self):
        ZIELE = {"gleich": [1] * 6, "schneller": [1, 2, 3, 4, 5, 6], "langsamer": [6, 5, 4, 3, 2, 1]}
        R = self.d["runden"]
        for i, r in enumerate(R):
            g = ZIELE[r["art"]]
            X = [50 + sum(g[: j + 1]) / sum(g) * 700 for j in range(5)]
            b = self.g.locator(".fw-abstand > svg").bounding_box()
            k = b["width"] / 800
            # Zuerst alle an den rechten Rand schieben. Spätere Bilder liegen oben, deshalb immer am linken Rand anfassen
            for j, x in [(0, 745)] + list(enumerate(X)):
                g_ = self.g.locator(f'.sachen [data-i="{j}"]').evaluate("e => +e.getAttribute('transform').match(/\\((\\d+)/)[1]")  # fmt: skip
                self.s.mouse.move(b["x"] + (g_ - 21) * k, b["y"] + 92 * k)
                self.s.mouse.down()
                self.s.mouse.move(b["x"] + x * k, b["y"] + 92 * k, steps=4)
                self.s.mouse.up()
            pr(f"{self.wo}: Runde {i + 1}", self.g.locator(".sp-stand .ja").count() == i + 1, [self.satz(), self.g.locator(".masse text").all_text_contents()])  # fmt: skip
            if i + 1 < len(R):
                self.weiter()

    def pal_schleife(self):
        L = self.js("""() => { const el = document.querySelector('.folie:not([hidden]) .wz'); return el.sprung() }""")
        self.klick(".fw-los")
        self.nein("Ruck")
        R = self.d["runden"]
        for i, r in enumerate(R):
            n = self.js("() => document.querySelector('.folie:not([hidden]) .wz').lage()")
            for w, x in (("b", n[1]), ("a", n[0]), ("b", n[1])):
                self.regler(f'[data-e="{w}"]', x + 1)
            self.klick(".fw-los")
            self.zahl_gut(i + 1)
            if i + 1 < len(R):
                self.weiter()

    def pal_presse(self):
        warte = lambda: self.s.wait_for_function("!document.querySelector('.folie:not([hidden]) .fw-rechnet').checkVisibility?.() && !document.querySelector('.folie:not([hidden]) .fw-los').disabled", timeout=60000)  # fmt: skip
        warte()
        self.klick(".fw-los")
        self.nein("zu groß")
        for i, a in enumerate(self.d["auftraege"]):
            for e in ("b", "f", "t"):
                self.klick(f'[data-{e}="{a["loesung"][e]}"]')
                self.s.wait_for_timeout(30)
                warte()
            kb = self.js("() => document.querySelector('.folie:not([hidden]) .wz').kb()")
            pr(f"{self.wo}: {a['wer']}, {kb:.0f} von {a['kb']} kB", kb < a["kb"] * 0.97)
            self.bild()
            self.klick(".fw-los")
            self.zahl_gut(i + 1)

    def pal_set(self):
        b = self.g.locator(".fw-bild").bounding_box()
        self.s.mouse.click(b["x"] + 8, b["y"] + 8)
        self.nein("daneben")
        for i, (x, y, *_) in enumerate(self.d["stellen"]):
            c = self.g.locator(".fw-bild").bounding_box()
            pr(self.wo + ": Bild rutscht nicht", abs(c["y"] - b["y"]) < 1.5, [b, c])
            self.s.mouse.click(b["x"] + x * b["width"] / 800, b["y"] + y * b["width"] / 800)
            self.zahl_gut(i + 1)

    def pal_ideen(self):
        self.klick('[data-tat="drehen"]')
        self.s.wait_for_timeout(1800)
        T = self.g.locator(".fw-walze").all_inner_texts()
        pr(self.wo + ": drei Walzen", len(T) == 3 and "?" not in T, T)
        self.klick('[data-halte="0"]')
        self.klick('[data-tat="drehen"]')
        self.s.wait_for_timeout(1800)
        U = self.g.locator(".fw-walze").all_inner_texts()
        pr(self.wo + ": gehalten bleibt gehalten", U[0] == T[0] and U[1] != T[1] and U[2] != T[2], [T, U])
        self.klick('[data-tat="nimm"]')
        self.s.wait_for_timeout(1200)
        pr(self.wo + ": Idee steht in der Trickmappe", self.js("() => [TRICKMAPPE.d.wer, TRICKMAPPE.d.will, TRICKMAPPE.d.aber]") == U, U)  # fmt: skip

    def pal_kulisse(self):
        for i, a in enumerate(self.d["auftraege"]):
            if not i:
                self.klick(".fw-los")
                self.nein()
            for e in ("grund", "licht", "nah"):
                self.klick(f'[data-{e}="{a["soll"][e][0]}"]')
            self.klick(".fw-los")
            self.zahl_gut(i + 1)

    def pal_pause(self):
        self.klick(".fw-los")
        self.s.wait_for_function("document.querySelector('.folie:not([hidden]) .satz.nein')", timeout=15000)
        self.nein("Der Gag sitzt nicht")
        for i, b in enumerate(self.d["bilder"]):
            out = self.g.locator(".fw-takte output b").nth(i)
            for _ in range(60):
                x = int(out.inner_text())
                if b["min"] <= x <= b["max"]:
                    break
                self.klick(f'.fw-takte [data-i="{i}"][data-s="{1 if x < b["min"] else -1}"]')
        self.klick(".fw-los")
        self.s.wait_for_function("document.querySelector('.folie:not([hidden]) .satz.ja')", timeout=15000)

    def pal_zwischen(self):
        R = self.d["runden"]
        for i, r in enumerate(R):
            F = self.g.locator(".fw-werte input")
            self.klick(".fw-werte .fw-los")
            self.nein("leer")
            soll = [r["von"] + (r["bis"] - r["von"]) * (j + 1) / (r["n"] + 1) for j in range(r["n"])]
            for j, x in enumerate(soll):
                F.nth(j).fill(f"{x + (7 if not j else 0):g}".replace(".", ","))
            self.klick(".fw-werte .fw-los")
            self.nein("ein Wert falsch")
            F.nth(0).fill(f"{soll[0]:g}".replace(".", ","))
            F.nth(0).press("Enter")
            self.zahl_gut(i + 1)
            if i + 1 < len(R):
                self.weiter()

    def pal_zuordnen(self):
        n = len(self.d["filme"])
        for i in range(n):
            hier = self.js("() => +document.querySelector('.folie:not([hidden]) .wz').dataset.hier")
            falsch = next((j for j in range(n) if j != hier and self.g.locator(f'[data-k="{j}"]:not([disabled])').count()), None)  # fmt: skip
            if falsch is not None:
                self.klick(f'[data-k="{falsch}"]')
                self.nein()
            self.klick(f'[data-k="{hier}"]')
            self.zahl_gut(i + 1)

    def pal_ebenen(self):
        self.klick(".fw-los")
        self.nein("Mond fährt")
        for i, v in enumerate((0, 10, 30, 30, 100)):
            self.regler(f'[data-i="{i}"]', v)
        self.klick(".fw-los")
        self.nein("Zaun zu langsam")
        self.regler('[data-i="3"]', 60)
        self.klick(".fw-los")

    def pal_code(self):
        t = self.g.locator("textarea")
        R = self.d["runden"]
        for i, r in enumerate(R):
            self.klick(".fw-los")
            self.nein("unverändert")
            pr(f"{self.wo}: Vorschau {i + 1}", self.g.locator(".fw-ansicht svg").bounding_box()["height"] > 60)
            if not i:
                t.fill(r["code"].replace("<svg", "<svg").replace('dur="', "dur=", 1))
                pr(self.wo + ": kaputter Code wird bemerkt", self.g.locator(".fw-ansicht.kaputt").count() == 1)
                t.fill('<svg viewBox="0 0 9 9"><script>window.boese = 1</script><rect onclick="boese=1" width="9" height="9"/></svg>')  # fmt: skip
                pr(self.wo + ": Skripte kommen nicht durch", self.js("() => typeof window.boese") == "undefined")
            t.fill(r["loesung"])
            self.klick(".fw-los")
            self.zahl_gut(i + 1)
            if i + 1 < len(R):
                self.weiter()

    def pal_format(self):
        for i, k in enumerate(self.d["kunden"]):
            if i < 2:
                self.klick(f'[data-f="{next(iter(k["nein"]))}"]')
                self.nein()
            self.klick(f'[data-f="{k["gut"][-1]}"]')
            self.zahl_gut(i + 1)
            if i + 1 < len(self.d["kunden"]):
                self.weiter()


# ---------- Trickmappe ----------
def mappe(s, u):
    """Ein Team füllt die ganze Mappe aus, speichert sie und öffnet sie wieder"""
    wo = "Trickmappe"
    hin = lambda a: (s.evaluate("h => (location.hash = h)", f"#10-iiib-i282-{a}"), s.wait_for_timeout(900))
    g = s.locator(".folie:not([hidden])")
    feld = lambda f, t: g.locator(f'[data-f="{f}"]').first.fill(t)
    ist = lambda: "Überspringen" not in s.locator(".vor").inner_text()
    fertig = lambda a: pr(f"{wo} {a}: Blatt ist fertig", ist())
    offen = lambda a: pr(f"{wo} {a}: noch nicht fertig", not ist())
    s.goto("about:blank")
    s.goto(u + "#10-iiib-i282-5/3")
    s.wait_for_selector(".folie:not([hidden]) [data-w=neu]")
    g.locator("[data-w=neu]").click()
    offen("Idee")
    for f, t in (("titel", "Rad & <i>los</i>"), ("klasse", "10e"), ("team.0", "Mia"), ("team.1", "Can"), ("wer", "ein Radiergummi"), ("will", "will weg"), ("aber", "rollt ein Spitzer in den Weg"), ("schluss", "Der Spitzer will nur spielen.")):  # fmt: skip
        feld(f, t)
    g.locator('input[type="radio"][value="ding"]').check(force=True)
    fertig("Idee")
    hin("5/5")
    offen("Storyboard")
    for i in range(6):
        g.locator(f'[data-bild="{i}"]').click()
        feld(f"bilder.{i}.was", f"Bild {i + 1}: Der Radiergummi flieht.")
        for _ in range(4):
            g.locator('[data-dauer="1"]').click()
        pr(f"{wo} Storyboard: fragt bei Bild {i + 1} nach der Regie", "Regie" in g.locator(".pm-satz").inner_text())
        g.locator(f'[data-f="bilder.{i}.wer"]').select_option(str(i % 2))
        pr(f"{wo} Storyboard: Schild für die Regie", g.locator(f'[data-bild="{i}"] em').inner_text() == "MC"[i % 2])
        r = g.locator(".fb-stift canvas").first.bounding_box()
        s.mouse.move(r["x"] + 20, r["y"] + 20)
        s.mouse.down()
        s.mouse.move(r["x"] + 90, r["y"] + 60, steps=4)
        s.mouse.up()
    fertig("Storyboard")
    pr(wo + ": sechs Zeichnungen", s.evaluate("TRICKMAPPE.d.bilder.filter(b => b.bild.startsWith('data:image')).length") == 6)  # fmt: skip
    hin("6/3")
    offen("Plan")
    g.locator('[data-f="tempo"]').select_option("5")
    for i, (t, wer) in enumerate((("Radiergummi", "Mia"), ("Spitzer", "Can"))):
        feld(f"dinge.{i}.t", t)
        feld(f"dinge.{i}.wer", wer)
    for k in g.locator("[data-set]").all():
        k.check(force=True)
    fertig("Plan")
    hin("8/4")
    offen("Kritik")
    for z in g.locator(".tm-pruef tbody tr").all():
        z.locator("input").first.check(force=True)
    for f in ("arbeit.0", "arbeit.1", "gut", "schwer", "naechstes"):
        feld(f, "Die Pause vor dem Sprung sitzt.")
    fertig("Kritik")
    alt = s.evaluate("JSON.stringify(TRICKMAPPE.d)")
    with s.expect_download() as d:
        g.locator("[data-l=speichern]").click()
    d.value.save_as(f"{ORT}/mappe.html")
    t = open(f"{ORT}/mappe.html", encoding="utf-8").read()
    pr(wo + ": Datei nennt die Regie", t.count("Regie: Mia") == 3 and t.count("Regie: Can") == 3)
    pr(wo + ": Datei zeigt den Titel entschärft", "Rad &amp; &lt;i&gt;los" in t or "&#60;i&#62;los" in t, t[:200])
    s.goto("about:blank")
    s.goto(u + "#10-iiib-i282-8/4")
    s.wait_for_selector(".folie:not([hidden]) [data-w=neu]")
    with s.expect_file_chooser() as f:
        g.locator("[data-w=auf]").click()
    f.value.set_files(f"{ORT}/mappe.html")
    s.wait_for_timeout(600)
    pr(wo + ": alles wieder da", s.evaluate("JSON.stringify(TRICKMAPPE.d)") == alt)
    fertig("geöffnet")
    # Ausgefüllt sind die Blätter höher als leer. Trotzdem soll nichts rollen
    for b, h in ((1366, 620), (1280, 585), (1024, 690), (1180, 740)):
        s.set_viewport_size({"width": b, "height": h})
        for a in ("5/3", "5/5", "6/3", "8/4"):
            hin(a)
            z = s.evaluate("(a => a.scrollHeight - a.clientHeight)(document.querySelector('.folie:not([hidden]) .feld'))")
            pr(f"{wo} {a}: passt ausgefüllt auf {b} × {h}", z <= 0, z)
    s.set_viewport_size({"width": B, "height": H})


# ---------- Dateien ----------
def dateien(s, u):
    """Was die Aufgaben von Hand gespeichert haben, mit fremden Programmen lesen"""
    from PIL import Image, ImageSequence

    wo = "Dateien"
    for n in ("daumenkino.gif", "sticker.gif", "intro.gif"):
        p = f"{ORT}/{n}"
        if os.path.exists(p):
            g = Image.open(p)
            z = sum(1 for _ in ImageSequence.Iterator(g))
            pr(f"{wo}: {n} hat Bilder und läuft endlos", z > 3 and g.info.get("loop") == 0, [z, g.info])
    for n, ton in (("fertig.film", True), ("intro.film", False)):
        p = f"{ORT}/{n}"
        if not os.path.exists(p):
            continue
        j = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", p], capture_output=True, text=True).stdout)  # fmt: skip
        arten = {x["codec_type"] for x in j["streams"]}
        v = next(x for x in j["streams"] if x["codec_type"] == "video")
        pr(f"{wo}: {n} ist ein Film in 1280 × 720", (v["width"], v["height"]) == (1280, 720), v)
        pr(f"{wo}: {n} {'mit' if ton else 'ohne'} Ton", ("audio" in arten) == ton, arten)
    for n in ("bilder.zip", "film-5.trick"):
        p = f"{ORT}/{n}"
        if os.path.exists(p):
            r = subprocess.run([sys.executable, "-I", "-c", "import sys, zipfile; z = zipfile.ZipFile(sys.argv[1]); print(z.testzip(), len(z.namelist()))", p], capture_output=True, text=True).stdout.split()  # fmt: skip
            pr(f"{wo}: {n} ist ein gutes ZIP", r and r[0] == "None" and int(r[1]) > 10, r)
    p = f"{ORT}/intro.svg"
    if os.path.exists(p):
        s.goto("about:blank")
        s.set_content(open(p, encoding="utf-8").read())
        pr(f"{wo}: intro.svg bewegt sich", s.locator("animate, animateTransform").count() > 1)


# ---------- Seite ohne Aufgaben und Premiere ----------
def frei(s, u):
    wo = "Trickstudio ohne Aufgabe"
    s.goto("about:blank")
    s.goto(u + "trickstudio.html")
    L = s.locator(".kilab-wahl button")
    pr(wo + ": drei Reiter", L.count() == 3)
    for i in range(3):
        L.nth(i).click()
        s.wait_for_function("document.querySelector('.ki')?.w")
        s.wait_for_timeout(500)
        name = L.nth(i).inner_text()
        pr(f"{wo}: {name} passt auf den Bildschirm", s.evaluate("document.documentElement.scrollHeight <= innerHeight + 1"), s.evaluate("[document.documentElement.scrollHeight, innerHeight]"))  # fmt: skip
        pr(f"{wo}: {name}, keine Programmreste", not s.evaluate(REST), s.evaluate(REST))
        klein = s.evaluate("document.querySelector('.sm-buehne, .ky-buehne').getBoundingClientRect().width")
        s.locator(".sm-voll").click()
        s.wait_for_timeout(250)
        gross = s.evaluate("document.querySelector('.sm-buehne, .ky-buehne').getBoundingClientRect().width")
        pr(f"{wo}: {name}, groß ist wirklich größer", gross > klein * 1.2, [klein, gross])
        if BILDER:
            s.screenshot(path=f"{ORT}/frei-{i + 1}.png")
        s.locator(".sm-voll").focus()
        s.keyboard.press("Escape")
        pr(f"{wo}: {name}, Esc macht wieder klein", s.locator(".sm-ganz").count() == 0)
    # Fremde und kaputte Dateien
    datei = f"{ORT}/unsinn.key"
    boese = {"art": "keyframes", "V": {"dauer": 9e9, "grund": "__proto__", "ebenen": [{"art": "text", "text": "<img src=x onerror=boese=1>", "keys": [{"c": '"><script>', "x": "NaN"}]}, {"art": "bild", "daten": "javascript:1"}]}}  # fmt: skip
    for inhalt in ("{[", json.dumps(boese)):
        open(datei, "w").write(inhalt)
        s.locator('[data-tat="raus"]').click()
        s.locator("[data-oeffne]").set_input_files(datei)
        s.wait_for_timeout(300)
    pr(wo + ": nichts ausgeführt", s.evaluate("typeof boese") == "undefined" and s.evaluate("document.querySelector('.ki').w.werk.ebenen.length") == 1)  # fmt: skip
    # Premiere: erst ohne, dann mit eigener Animation
    wo = "Premiere"
    s.goto("about:blank")
    s.goto(u + "informatik.html#10-iiib-i282-13/5")
    s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki')?.w")
    s.evaluate("document.querySelector('.folie:not([hidden]) .ki').w.nimm({ dauer: 2, ebenen: [{ n: 'Stern', keys: [{ x: 200, y: 200, form: 'stern' }, { t: 2, x: 700 }] }] })")  # fmt: skip
    s.evaluate("PALAST.S.fertig = PALAST.S.fertig.map((_, i) => i < 2)")
    s.evaluate("location.hash = '#10-iiib-i282'")
    s.wait_for_selector(".as-ab")
    s.locator(".as-ab").click()
    T = set()
    for _ in range(200):
        T.add(s.locator(".as-schirm").inner_text().strip())
        if any("Fortsetzung" in t for t in T):
            break
        s.wait_for_timeout(100)
    pr(wo + ": beide geschafften Faultiere treten auf", all(any(n in t for t in T) for n in ("Stillfried", "Flip", "Fortsetzung")), T)  # fmt: skip
    s.locator("[data-eigen]").click()
    bunt = lambda: s.evaluate("""() => { const c = document.querySelector('.as-schirm canvas'), g = c.getContext('2d').getImageData(0, 0, 960, 540).data;
      let x = 0, n = 0; for (let i = 0; i < g.length; i += 4) if (g[i] > 200 && g[i + 1] > 30 && g[i + 1] < 110 && g[i + 2] < 90) (x += (i / 4) % 960), n++; return n ? x / n : 0 }""")  # fmt: skip
    s.wait_for_timeout(300)
    a = bunt()
    s.wait_for_timeout(600)
    b = bunt()
    pr(wo + ": das eigene Intro läuft auf der Leinwand", a and b and abs(a - b) > 30, [a, b])
    s.locator(".as-premiere .zu").click()
    pr(wo + ": lässt sich schließen", s.locator(".as-premiere").count() == 0)


with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream", "--autoplay-policy=no-user-gesture-required"])  # fmt: skip
    c = b.new_context(viewport={"width": B, "height": H}, reduced_motion="reduce", permissions=["microphone", "camera"], accept_downloads=True)  # fmt: skip
    s = c.new_page()
    s.on("dialog", lambda d: d.accept())
    fehler = []
    s.on("pageerror", lambda e: fehler.append(str(e) + str(e.stack)[:300]))
    s.on("console", lambda m: m.type == "error" and fehler.append(m.text))
    u0 = server()
    u = s.adresse = u0 + "informatik.html"
    s.goto(u)
    if "texte" in TEILE:
        klagen = [x for x in angaben(s, "i282", SPIELE) if not x.endswith("nichts in Excel")] + s.evaluate(STUDIO)
        pr("Angaben", not klagen, "\n  ".join(klagen))
        for k, n in s.evaluate("THEMEN.i282.kapitel.flatMap((k, i) => k.schritte.map((x, j) => [i + 1, j + 1]))"):
            if k in KAPITEL:
                s.evaluate("h => (location.hash = h)", f"#10-iiib-i282-{k}/{n}")
                s.wait_for_timeout(60)
                pr(f"{k}/{n}: keine Programmreste im Text", not s.evaluate(REST), s.evaluate(REST))
    L = s.evaluate(
        "THEMEN.i282.kapitel.flatMap((k, i) => k.schritte.flatMap((x, j) => x.art == 'trick' ? [{ k: i + 1, n: j + 1, titel: x.titel, loesung: !!x.loesung, ziele: x.ziele.map(z => ({ frage: z.frage })) }] : []))"
    )
    L = [x for x in L if x["k"] in KAPITEL]
    for teil in ("loesungen", "hand"):
        if teil not in TEILE:
            continue
        for x in L:
            wo = f"{x['k']}/{x['n']} {x['titel']}"
            s.goto("about:blank")
            s.goto(f"{u}#10-iiib-i282-{x['k']}/{x['n']}")
            s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki')?.w")
            s.wait_for_timeout(200)
            l = Studio(s, wo, x["ziele"])
            pr(wo + ": am Anfang ist nichts erledigt", len(l.offen()) == len(x["ziele"]), l.offen())
            if teil == "loesungen":
                s.evaluate("document.querySelector('.folie:not([hidden]) .ki').loese(true)")
                for _ in range(80):
                    if not l.offen():
                        break
                    s.wait_for_timeout(100)
                pr(wo + ": Lösung erreicht alle Ziele", not l.offen(), l.offen())
                pr(wo + ": Seite gilt als gelöst", "Überspringen" not in s.locator(".vor").inner_text())
            else:
                f = globals().get(f"h{x['k']}_{x['n']}")
                pr(wo + ": wird von Hand gelöst", f)
                l.bild("anfang")
                try:
                    f(l)
                    pr(wo + ": alles erledigt", not l.offen() and l.g.locator(".ki-fertig").is_visible(), l.offen())
                    pr(wo + ": Seite gilt als gelöst", "Überspringen" not in s.locator(".vor").inner_text())
                except Exception as e:
                    pr(wo + " läuft durch", False, str(e)[:700])
                    s.screenshot(path=f"{ORT}/fehler-{x['k']}-{x['n']}.png")
                l.bild("ende")
            pr(wo + ": keine Programmreste im Text", not s.evaluate(REST), s.evaluate(REST))
            pr(wo + ": keine Fehler im Browser", not fehler, fehler)
            fehler.clear()
    if "spiele" in TEILE:
        spiele(s, u + "#10-iiib-i282", "i282", KAPITEL, Spiel, fehler, ORT)
    for teil, f, adresse in (("mappe", mappe, u), ("dateien", dateien, u), ("frei", frei, u0)):
        if teil in TEILE:
            try:
                f(s, adresse)
            except Exception as e:
                pr(f"Teil {teil} läuft durch", False, str(e)[:900])
                s.screenshot(path=f"{ORT}/fehler-{teil}.png")
            fehler = [x for x in fehler if "onerror" not in x]
            pr(f"Teil {teil}: keine Fehler im Browser", not fehler, fehler)
            fehler.clear()
    b.close()
print(zahl["gut"], "gut,", zahl["schlecht"], "Fehler")
sys.exit(bool(zahl["schlecht"]))

"""Modul 2.8.3 (Sei kein Frosch!): prüft Zeiten, Tipps und Angaben, baut jede loesung im Filmstudio ein und sieht nach, ob damit alle
Ziele stimmen. Danach werden die Aufgaben im Filmstudio von Hand mit Maus und Tastatur gelöst, bei Fragen zuerst falsch, und alle
Spiele durchgespielt, jedes zuerst mit einem Fehler und dann richtig. Dann kommen die Filmmappe, der Film-Check mit zwei eigens
geschnittenen Filmen und die Seiten filmstudio.html und drehmaterial.html dran.
Zahlen und Klipps prüft film.js, Übersicht, Code und Urkunde prüft geschichten.py. Dauert etwa sechs Minuten.

python3 tests/modul-2-8-3.py             alles
python3 tests/modul-2-8-3.py 4 5         nur die Aufgaben und Spiele in Kapitel 4 und 5
python3 tests/modul-2-8-3.py texte       nur Zeiten, Tipps und Angaben
python3 tests/modul-2-8-3.py loesungen   nur die eingebauten Lösungen
python3 tests/modul-2-8-3.py hand        nur das Filmstudio von Hand
python3 tests/modul-2-8-3.py spiele      nur die Spiele
python3 tests/modul-2-8-3.py mappe       nur die Filmmappe
python3 tests/modul-2-8-3.py check       nur der Film-Check
python3 tests/modul-2-8-3.py stille      geht der Ton aus, sobald man die Seite verlässt?
python3 tests/modul-2-8-3.py frei        nur filmstudio.html und drehmaterial.html
python3 tests/modul-2-8-3.py bilder 9    dazu Bilder vom Anfang und vom Ende in /tmp/w/m283/test
python3 tests/modul-2-8-3.py 1024x690    anderer Bildschirm
Chromium liest hier keine MP4-Dateien mit H.264. Deshalb prüft der Film-Check Filme, die der Schneidetisch selbst als WebM baut.
Echte Handys, Safari, CapCut und ein echtes Mikrofon kann dieser Test nicht ersetzen.
"""

import json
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
ALLES = ["texte", "loesungen", "hand", "spiele", "mappe", "check", "stille", "frei"]
TEILE = [t for t in ALLES if t in WAS] or (ALLES[:4] if any(x.isdigit() for x in WAS) else ALLES)
ORT = "/tmp/w/m283/test"
os.makedirs(ORT, exist_ok=True)

# Was für alle Module gilt, prüft angaben() in excelhilfe.py. Hier stehen die Spiele dieses Moduls
SPIELE = r"""(s, klag, wo) => {
  const d = s.daten || {};
  if (s.name == "paula-zeichen") d.saetze.forEach(z => {
    const n = z.t.split(" ").length;
    const wort = i => i >= 0 && i < n || klag(wo, z.t + ": Wort " + i + " gibt es nicht");
    [...Object.keys(z.pausen), ...(z.darf || []), ...z.betont.flat(), ...Object.keys(z.ende)].forEach(i => wort(+i));
  });
  if (s.name == "paula-netz") d.dinge.forEach(([bild, text, k, warum]) => {
    if (!d.kisten[k]) klag(wo, text + ": Kiste fehlt");
    if (!/[.!?]$/.test(warum)) klag(wo, text + ": Erklärung ist kein Satz");
  });
  if (s.name == "paula-angel") d.ideen.forEach(([art, idee, bild]) => { if (![idee, bild].every(t => /[.!?“]$/.test(t))) klag(wo, idee + ": kein Satz"); });
  if (s.name == "zeigdrauf") d.fragen.forEach(([, p]) => { if (!d.html.includes('data-p="' + p + '"') || !d.namen[p]) klag(wo, p + " fehlt im Bild"); });
}"""
STUDIO = r"""() => {
  const A = [];
  THEMEN.i283.kapitel.forEach((K, k) => K.schritte.forEach((s, n) => {
    const wo = k + 1 + "/" + (n + 1) + " " + s.titel + ": ";
    if (s.art == "filmmappe" && !["idee", "buch", "board", "plan", "recht", "test", "ende", "blick"].includes(s.mappe)) A.push(wo + "Blatt fehlt: " + s.mappe);
    if (s.art != "dreh") return;
    if (!s.ziele?.length) A.push(wo + "keine Ziele");
    (s.ziele || []).forEach((z, i) => {
      if ([z.wenn, z.frage, z.antwort].filter(Boolean).length != 1) A.push(wo + "Ziel " + (i + 1) + " hat nicht genau eine Prüfung");
      if (z.frage && z.frage.filter(f => f[0] == "*").length != 1) A.push(wo + "Ziel " + (i + 1) + ": nicht genau eine richtige Antwort");
      for (const t of [z.tipp, z.falsch]) if (t && !/[.!?…“]$/.test(t.replace(/<[^>]+>/g, ""))) A.push(wo + "kein Satz: " + t);
    });
    if (s.ziele?.some(z => z.wenn) && !s.loesung && !s.zusatz && !(s.daten?.werkzeuge || []).includes("aufnahme")) A.push(wo + "keine Lösung");
  }));
  return A;
}"""

# So etwas darf nirgends im Text stehen: Reste aus dem Programm
REST = r"""() => { const e = document.querySelector('.folie:not([hidden])') || document.body;
  const T = e.innerText + [...e.querySelectorAll('[aria-label], [title], [alt], [placeholder]')].map(x => [x.ariaLabel, x.title, x.alt, x.placeholder].join(' ')).join(' ');
  return T.match(/.{0,30}(\$\{|undefined|NaN|\[object|Infinity).{0,30}/)?.[0] || ''; }"""


class Studio:
    """Bedient eine Aufgabe im Filmstudio so wie eine Schülerin: klicken, ziehen, Regler schieben"""

    def __init__(self, s, wo, ziele):
        self.s, self.wo, self.ziele = s, wo, ziele
        self.g = s.locator(".folie:not([hidden]) .ki")

    def js(self, t, *a):
        return self.s.evaluate(
            f"async a => {{ const el = document.querySelector('.folie:not([hidden]) .ki'), w = el.w; {t} }}",
            *(a or (None,)),
        )

    def frei(self, k):
        """Verdeckt eine Meldung den Knopf, klickt man sie zuerst weg"""
        m = self.g.locator(".ki-meldung:not([hidden])")
        if m.count():
            a, b = m.bounding_box(), k.bounding_box()
            if a and b and a["x"] < b["x"] + b["width"] and b["x"] < a["x"] + a["width"] and a["y"] < b["y"] + b["height"] and b["y"] < a["y"] + a["height"]:  # fmt: skip
                m.click()
                pr(self.wo + ": Meldung geht weg", not m.count())
        return k

    def klick(self, wo, **k):
        self.frei(self.g.locator(wo).first).click(**k)

    def tat(self, name):
        self.klick(f'[data-tat="{name}"]:not(.sn-los)')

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

    def antworte(self, n):
        """Frage von Ziel n: zuerst falsch, dann richtig"""
        z = self.ziele[n - 1]
        li = self.g.locator(".ki-ziele > li").nth(n - 1)
        if "dran" not in (li.get_attribute("class") or ""):
            li.click()  # aufklappen
        K = li.locator(".ki-frage button")
        falsch = next((i for i, f in enumerate(z["frage"]) if f[0] != "*"), None)
        if falsch is not None:
            K.nth(falsch).click()
            self.ziel(n, False)
        K.nth(next(i for i, f in enumerate(z["frage"]) if f[0] == "*")).click()
        self.ziel(n)

    def geladen(self):
        """Warten, bis der Ton da ist"""
        self.js("await w.bereit; for (let i = 0; i < 100 && !w.y; i++) await new Promise(r => setTimeout(r, 50))")


# ---------- Kamera ----------
def kamera(l, ab, hoch=3):
    """Abstand in Metern und Höhe in Grad"""
    l.regler('[data-r="hoch"]', hoch)
    l.regler('[data-r="ab"]', l.js("return KI.Kamera.regler(a)", ab))
    l.s.wait_for_timeout(60)


WEITE = {"weit": 15, "totale": 7, "halbtotale": 3.6, "halbnah": 2.2, "nah": 1.45, "gross": 0.92, "detail": 0.5}
HOEHE = {"vogel": 66, "aufsicht": 30, "normal": 2, "untersicht": -17, "frosch": -50}


def foto(l):
    l.klick('[data-tat="foto"]')
    l.s.wait_for_timeout(80)


def analyse(l, genug):
    """Film laufen lassen und bei jedem Schnitt drücken. Die Uhr läuft dafür schneller"""
    l.tat("marke")
    pr(l.wo + ": erst abspielen", "Abspielen" in l.meldung(), l.meldung())
    S = l.js("return w.plan().slice(1).map(e => e.ab)")
    l.tat("spiel")
    for t in S[:genug]:
        l.s.wait_for_function(
            "t => document.querySelector('.folie:not([hidden]) .ki').w.T > t + 0.08", arg=t, timeout=20000
        )
        l.g.locator('[data-tat="marke"]').click()
    l.s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki').w.gesehen", timeout=30000)


def h1_3(l):
    analyse(l, 8)
    l.ziel(1, warte=1)
    pr(l.wo + ": gezählt", l.js("return w.treffer") >= 7, l.js("return [w.treffer, w.daneben]"))
    l.ziel(2)
    l.antworte(3)


def h1_6(l):
    kamera(l, 15)
    foto(l)
    foto(l)
    pr(l.wo + ": doppelt", "Bild hast du schon" in l.meldung(), l.meldung())
    for g in list(WEITE)[1:]:
        kamera(l, WEITE[g])
        foto(l)
    l.ziel(1)
    pr(l.wo + ": Filmstreifen voll", l.g.locator(".fk-streifen .da").count() == 7)
    l.antworte(2)
    l.antworte(3)


def ansage(l, runden):
    kamera(l, 15 if runden[0][0] != "weit" else 0.5)
    foto(l)
    pr(l.wo + ": falsche Einstellung", "Noch nicht" in l.meldung(), l.meldung())
    for r in runden:
        kamera(l, WEITE[r[0]], HOEHE[r[1] if len(r) > 1 else "normal"])
        foto(l)
    l.ziel(1)


h1_7 = lambda l: ansage(l, [["totale"], ["nah"], ["detail"], ["halbtotale"], ["gross"], ["halbnah"]])
h2_3 = lambda l: ansage(l, [["halbtotale", "vogel"], ["nah", "frosch"], ["gross", "normal"], ["totale", "vogel"]])


def h1_9(l):
    ganz(l)
    l.ziel(1, warte=1)
    F = l.g.locator(".sn-protokoll select")
    F.nth(0).select_option("Detail")
    pr(l.wo + ": falsche Größe wird rot", "nein" in (F.nth(0).get_attribute("class") or ""))
    for i, g in enumerate(("Totale", "Detail", "Nah", "Halbnah", "Halbtotale", "Totale")):
        F.nth(i).select_option(g)
    l.ziel(2)
    l.antworte(3)


def h2_2(l):
    for h in ("vogel", "normal"):
        kamera(l, 3, HOEHE[h])
        foto(l)
    kamera(l, 5, HOEHE["frosch"])
    foto(l)
    pr(l.wo + ": Tipp, wenn der Boden im Weg ist", "näher" in l.meldung(), l.meldung())
    kamera(l, 1.9, HOEHE["frosch"])
    foto(l)
    l.ziel(1)
    l.antworte(2)


def h2_4(l):
    for i, a in enumerate(("Schwenk", "Fahrt", "Zoom", "Parallelfahrt", "Neigen", "Umkreisung")):
        if i == 1:
            l.klick('[data-art="Zoom"]')
            pr(l.wo + ": Tipp zum Hintergrund", "Brunnen" in l.meldung(), l.meldung())
        l.klick(f'[data-art="{a}"]')
        if i < 5:
            l.tat("weiter")
    l.ziel(1)
    l.antworte(2)


def h2_5(l):
    """Die Kamera wirklich mit der Maus über die Karte ziehen"""
    stell = lambda x, y, wer: (l.js("w.stellOrt(a[0], a[1])", [x, y]), l.klick(f'[data-wen="{wer}"]'))
    K = l.g.locator("canvas.fk-plan")
    vorher = l.js("return { ...w.ort }")
    r = K.bounding_box()
    l.s.mouse.move(r["x"] + r["width"] * 0.5, r["y"] + r["height"] * 0.8)
    l.s.mouse.down()
    l.s.mouse.move(r["x"] + r["width"] * 0.66, r["y"] + r["height"] * 0.74, steps=5)
    l.s.mouse.up()
    nachher = l.js("return { ...w.ort }")
    pr(l.wo + ": Karte lässt sich ziehen", nachher["x"] > vorher["x"] + 0.3, [vorher, nachher])
    stell(0.7, -3.4, "axel")
    foto(l)
    stell(-0.7, -3.4, "grazia")
    foto(l)
    l.ziel(1)
    l.ziel(2, False)
    stell(1.5, 0.2, "axel")
    foto(l)
    pr(l.wo + ": Achsensprung wird gemeldet", "Achsensprung" in l.meldung(), l.meldung())
    l.ziel(2)
    l.tat("reihe")
    l.s.wait_for_timeout(300)
    l.antworte(3)


def h2_7(l):
    for i in range(10):
        # Die Antworten sind gemischt, richtig ist das Kürzel der laufenden Panne
        soll = l.js("return w.reihe ? w.reihe[w.n] : Object.keys(KI.Pannen.PANNEN)[w.n]")
        if i == 0:
            falsch = l.g.locator(f'[data-p]:not([data-p="{soll}"])').first
            falsch.click()
            pr(l.wo + ": falsch wird bemerkt", l.js("return w.fehler") == 1)
        l.klick(f'[data-p="{soll}"]')
        pr(f"{l.wo}: Panne {i + 1}", l.js("return w.richtig") == i + 1)
        if i < 9:
            l.tat("weiter")
    l.ziel(1)


# ---------- Ton ----------
def h3_2(l):
    l.klick('[data-art="niere"]')
    l.regler('[data-r="dreh"]', 180)
    l.regler('[data-r="nah"]', 0.3)
    pr(
        l.wo + ": falsch herum sind die Chips lauter",
        l.js("return w.abstand") < l.js("w.stell({ dreh: 0 }); return w.abstand"),
    )
    l.regler('[data-r="dreh"]', 0)
    l.regler('[data-r="nah"]', 0.2)
    l.ziel(1)
    l.klick('[data-art="kugel"]')
    l.regler('[data-r="nah"]', 0.2)
    l.ziel(2)
    l.tat("hoer")
    l.antworte(3)


def h3_3(l):
    """Am Regler drehen wie Mick: immer so, dass der nächste Abschnitt im Grünen liegt"""
    l.tat("los")
    l.s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki').w.laeuft")
    l.js(
        """const S = w.STUFEN; const t0 = performance.now();
        await new Promise(ok => { const uhr = setInterval(() => { const t = (performance.now() - t0) / 1000;
          if (!w.laeuft || t > w.DAUER + 2) return clearInterval(uhr), ok();
          w.stell(Math.round(-8 - S[Math.min(S.length - 1, Math.floor(((t + 0.15) / w.DAUER) * S.length))])); }, 100); });"""
    )
    l.ziel(1, warte=2)
    pr(l.wo + ": im Grünen", l.js("return w.bestes") >= 0.7, l.js("return w.bestes"))
    l.antworte(2)


# Merkt sich jedes Mikrofon, das die Seite einschaltet
MIKRO = """() => { const M = navigator.mediaDevices, alt = M.getUserMedia.bind(M); window.MIKROS = [];
  M.getUserMedia = async o => { const s = await alt(o); MIKROS.push(s); return s; }; }"""
AN = "MIKROS.flatMap(s => s.getTracks()).filter(t => t.readyState == 'live').length"


def blaettere_weg(l, knopf):
    """Mikrofon an, dann weiterblättern: Es muss ausgehen"""
    l.s.evaluate(MIKRO)
    hier = l.s.evaluate("location.hash")
    l.tat(knopf)
    l.s.wait_for_timeout(700)
    pr(l.wo + ": Mikrofon ist an", l.s.evaluate(AN) == 1, l.s.evaluate(AN))
    l.s.evaluate("location.hash = '10-i-i283-1/1'")
    l.s.wait_for_timeout(700)
    pr(l.wo + ": nach dem Weiterblättern ist es aus", l.s.evaluate(AN) == 0, l.s.evaluate(AN))
    l.s.goto("about:blank")
    l.s.goto(l.s.adresse + hier)
    l.s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki')?.w")


def h3_6(l):
    """Chromium piept anstelle eines Mikrofons: Man hört etwas, die Anzeige muss sich bewegen"""
    blaettere_weg(l, "los")
    l.tat("los")
    l.s.wait_for_timeout(1600)
    pr(
        l.wo + ": Mikrofon an",
        "Los" in l.g.locator('[data-tat="los"]').inner_text(),
        l.g.locator('[data-tat="los"]').inner_text(),
    )
    l.js("w.schaff(0.8)")
    l.ziel(1)


def aufnehmen(l, sekunden=2.4):
    l.tat("auf")
    l.s.wait_for_timeout(int(sekunden * 1000) + 500)
    l.tat("auf")
    l.s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki').w.eigene", timeout=8000)


def sichern(l, endung=".wav"):
    with l.s.expect_download() as d:
        l.tat("speichern")
    pr(l.wo + ": Datei zum Mitnehmen", d.value.suggested_filename.endswith(endung), d.value.suggested_filename)
    d.value.save_as(f"{ORT}/aufnahme{endung}")
    return f"{ORT}/aufnahme{endung}"


def h3_7(l):
    blaettere_weg(l, "auf")
    aufnehmen(l)
    l.ziel(1)
    pr(l.wo + ": etwa so lang wie gesprochen", 1.2 < l.js("return w.dauer()") < 5, l.js("return w.dauer()"))
    l.tat("spiel")
    l.ziel(2, warte=1)
    datei = sichern(l)
    l.ziel(3)
    aus = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=codec_name,sample_rate", "-of", "csv=p=0", datei], capture_output=True, text=True).stdout.strip()  # fmt: skip
    pr(l.wo + ": echte WAV-Datei", aus.startswith("pcm_s16le"), aus)


def markiere(l, von, bis):
    """Mit der Maus über die Wellenform ziehen"""
    r = l.g.locator(".ft-welle canvas").bounding_box()
    d = l.js("return w.dauer()")
    x = lambda t: r["x"] + 3 + (r["width"] - 6) * t / d
    l.s.mouse.move(x(von), r["y"] + 50)
    l.s.mouse.down()
    l.s.mouse.move(x(bis), r["y"] + 60, steps=6)
    l.s.mouse.up()
    l.s.wait_for_timeout(60)


def woerter(l, art):
    """Wo liegen jetzt die Blöcke dieser Art? Gezählt wird in der geschnittenen Aufnahme"""
    return l.js(
        """const L = []; let t = 0; for (const s of w.st.stuecke) { for (const o of w.worte) if (o.art == a && !s.stumm) {
          const [x, y] = [Math.max(o.von, s.von), Math.min(o.bis, s.bis)]; if (y - x > 0.05) L.push([t + x - s.von, t + y - s.von]); } t += s.bis - s.von; } return L""",
        art,
    )


def h4_2(l):
    l.geladen()
    markiere(l, *woerter(l, None)[0])
    l.tat("schneiden")
    l.s.wait_for_timeout(250)
    l.tat("zurueck")
    l.s.wait_for_timeout(250)
    for _ in range(3):
        a, b = woerter(l, "aeh")[0]
        markiere(l, a - 0.04, b + 0.04)
        l.tat("schneiden")
        l.s.wait_for_timeout(250)
    l.ziel(1)
    l.ziel(2)
    pr(l.wo + ": kürzer", l.js("return w.dauer() < w.original - 1.5"))
    l.antworte(3)


def h4_3(l):
    l.geladen()
    a, b = woerter(l, "stoer")[0]
    markiere(l, a - 0.03, b + 0.03)
    l.tat("schneiden")
    l.s.wait_for_timeout(250)
    l.ziel(1, False)
    l.tat("zurueck")
    l.s.wait_for_timeout(250)
    for _ in range(3):
        a, b = woerter(l, "stoer")[0]
        markiere(l, a - 0.03, b + 0.03)
        l.tat("stumm")
        l.s.wait_for_timeout(250)
    l.ziel(1)
    l.antworte(2)


def h4_4(l):
    l.geladen()
    L = woerter(l, "leise")
    markiere(l, L[0][0] - 0.05, L[-1][1] + 0.05)
    for _ in range(12):
        if l.js("return w.unterschied()") <= 2.5:
            break
        l.tat("lauter")
        l.s.wait_for_timeout(250)
    l.ziel(1)
    l.ziel(2)
    l.antworte(3)


def h4_6(l):
    l.geladen()
    hz = lambda r, f: l.regler(
        f'[data-r="{r}"]',
        l.js(
            "for (let i = 0; i <= 400; i++) { const x = i / 400; if (20 * 2 ** (x * Math.log2(1000)) >= a) return x; } return 1",
            f,
        ),
    )
    for v in (0.2, 0.3, 0.34, 0.38):
        l.regler('[data-r="hoch"]', v)
        l.s.wait_for_timeout(200)
        if 1 not in l.offen():
            break
    l.ziel(1)
    for v in (0.9, 0.85, 0.8, 0.76):
        l.regler('[data-r="tief"]', v)
        l.s.wait_for_timeout(200)
        if 2 not in l.offen():
            break
    l.ziel(2)
    l.ziel(3)
    l.regler('[data-r="hoch"]', 0.7)
    l.s.wait_for_timeout(200)
    pr(l.wo + ": zu viel weg macht die Stimme dünn", l.js("return w.gedaempft(450)") > 3)


def h4_7(l):
    l.geladen()
    l.g.locator('[data-m="name"]').select_option("nachricht")
    l.s.wait_for_timeout(900)
    l.tat("spiel")
    l.ziel(1, warte=1)
    l.regler('[data-m="db"]', -2)
    l.s.wait_for_timeout(250)
    l.ziel(2, False)
    for v in range(-4, -40, -3):
        l.regler('[data-m="db"]', v)
        l.s.wait_for_timeout(180)
        if 2 not in l.offen():
            break
    l.ziel(2)
    l.regler('[data-b="aus"]', 1.5)
    l.s.wait_for_timeout(250)
    l.ziel(3)
    l.g.locator('[data-m="ducken"]').click()
    l.antworte(4)


def h4_9(l):
    l.g.locator(".ft-datei input").set_input_files(f"{SEITE}medien/film/ansage.mp3")
    l.s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki').w.eigene", timeout=8000)
    markiere(l, 2.9, 4.2)
    l.tat("schneiden")
    l.s.wait_for_timeout(250)
    l.ziel(1)
    l.g.locator('[data-m="name"]').select_option("swing")
    l.s.wait_for_timeout(900)
    l.regler('[data-b="aus"]', 1)
    l.s.wait_for_timeout(250)
    l.ziel(2)
    sichern(l)
    l.ziel(3)


# ---------- Schnitt ----------
def klipp(l, i):
    r = l.g.locator(f".sn-klip >> nth={i}").bounding_box()
    l.klick(f".sn-klip >> nth={i}", position={"x": r["width"] / 2, "y": 53})
    l.s.wait_for_timeout(60)


def ganz(l):
    """Das letzte Stück ansehen: Der Film gilt als gesehen, wenn er bis zum Ende lief"""
    l.js("w.geh(w.gesamt() - 0.5)")
    l.tat("spiel")
    l.s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki').w.gesehen", timeout=12000)


def h5_2(l):
    soll = ["brunnen", "kugel", "weint", "quak"]
    for i, k in enumerate(soll):
        while (j := l.js("return w.reihe()").index(k)) > i:
            klipp(l, j)
            l.tat("links")
    l.ziel(1)
    ganz(l)
    l.ziel(2)


def rand(l, i, seite, sekunden):
    """Am Rand eines Klipps ziehen"""
    klipp(l, i)
    g = l.g.locator(f".sn-klip >> nth={i}").locator(f"i.{seite}")
    r = g.bounding_box()
    breit = l.js(
        "const k = el.querySelectorAll('.sn-klip')[a]; const e = w.film.bild[a]; return k.getBoundingClientRect().width / (e.bis - e.von)",
        i,
    )
    x, y = r["x"] + r["width"] / 2, r["y"] + r["height"] / 2
    l.s.mouse.move(x, y)
    l.s.mouse.down()
    l.s.mouse.move(x + sekunden * breit, y, steps=8)
    l.s.mouse.up()
    l.s.wait_for_timeout(80)


def h5_3(l):
    rand(l, 0, "l", 1.72)
    rand(l, 1, "l", 1.42)
    l.ziel(1, False)
    rand(l, 1, "r", -2.2)
    rand(l, 2, "l", 1.62)
    l.ziel(1)
    l.ziel(2, False)
    rand(l, 1, "r", 2.1)
    l.ziel(2)


def h5_4(l):
    for t in (3.85, 6.55):
        l.js("w.geh(a)", t)
        l.tat("teilen")
    pr(l.wo + ": drei Stücke", l.js("return w.film.bild.length") == 3)
    l.ziel(1, False)
    klipp(l, 1)
    l.tat("loeschen")
    l.ziel(1)
    l.ziel(2)


def h5_6(l):
    def blende(i, art):
        l.klick(f".sn-blende >> nth={i}")
        l.klick(f'.sn-extra [data-w="{art}"]')

    blende(0, "weich")
    l.ziel(1, False)
    blende(1, "schwarz")
    l.ziel(1)
    l.ziel(2, False)
    blende(0, "")
    l.ziel(2)


def h5_8(l):
    for k in ("brunnen", "weint", "quak", "flucht", "tuer"):
        l.klick(f'[data-dazu="{k}"]')
    l.ziel(1, False)  # Adebar ist noch drauf
    for i, s in ((0, 1.75), (1, 1.45), (2, 1.65)):
        rand(l, i, "l", s)
    l.ziel(1)
    for i in range(5):
        if l.js("return w.gesamt()") <= 29:
            break
        rand(l, i, "r", -1.5)
    l.ziel(2)
    l.tat("text")
    l.g.locator('.sn-extra input[type="text"]').fill("Kalt & <b>nass</b>")
    l.g.locator(".sn-musik select").select_option("hopser")
    l.s.wait_for_timeout(700)
    l.ziel(3)
    pr(
        l.wo + ": Titel bleibt Text",
        not l.g.locator(".sn-text b b").count() and "<b>nass</b>" in l.g.locator(".sn-text").inner_text(),
        l.g.locator(".sn-text").inner_text(),
    )
    ganz(l)
    l.ziel(4)


def h5_10(l):
    l.g.locator(".sn-musik select").select_option("nebel")
    l.s.wait_for_timeout(400)
    for k in ("brunnen", "flucht", "doch"):
        l.klick(f'[data-dazu="{k}"]')
        l.g.locator(".sn-filter select").select_option("nacht")
    l.ziel(1)
    l.ziel(2)
    l.antworte(3)


# ---------- Presse ----------
def h7_2(l):
    l.js("for (let i = 0; i < 100 && !w.y; i++) await new Promise(r => setTimeout(r, 50))")
    l.tat("hoer")
    l.ziel(1)
    l.klick('[data-k="rate"][data-v="4000"]')
    l.tat("hoer")
    l.antworte(2)
    l.klick('[data-k="rate"][data-v="44100"]')
    l.klick('[data-k="bit"][data-v="4"]')
    l.tat("hoer")
    l.antworte(3)


def h7_3(l):
    l.ziel(1, False)
    l.klick('[data-k="breite"][data-v="1920"]')
    l.s.wait_for_timeout(500)
    l.ziel(1, False)
    l.regler(".fp-regler input", 30)
    l.ziel(1, warte=2)
    l.regler(".fp-regler input", 3)
    l.s.wait_for_timeout(300)
    l.antworte(2)
    l.antworte(3)


def h7_5(l):
    l.s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki').w.summe > 0", timeout=15000)
    l.klick('[data-k="abstand"][data-v="4"]')
    l.s.wait_for_timeout(900)
    l.ziel(1, False)
    l.klick('[data-k="abstand"][data-v="12"]')
    l.ziel(1, warte=4)
    l.klick('[data-k="szene"][data-v="flucht"]')
    l.ziel(2, warte=8)
    l.antworte(3)


def h7_9(l):
    l.klick('[data-k="format"][data-v="mov"]')
    l.tat("raus")
    pr(l.wo + ": falsche Datei kommt zurück", l.js("return w.fehler") == 1, l.meldung())
    for f, h in (("mp4", 1080), ("mp4", 720), ("mp3", 0), ("wav", 0), ("mp4", 720)):
        l.klick(f'[data-k="format"][data-v="{f}"]')
        if h:
            l.klick(f'[data-k="h"][data-v="{h}"]')
        l.tat("raus")
        l.s.wait_for_timeout(120)
        w = l.g.locator('[data-tat="weiter"]')
        if w.count() and w.first.is_visible():
            w.first.click()
    l.ziel(1)


# ---------- Projekt ----------
def h10_7(l):
    foto(l)
    l.ziel(1)
    l.ziel(2, False)
    kamera(l, 1.4, -50)
    foto(l)
    kamera(l, 7, 66)
    foto(l)
    l.ziel(2)


def h11_4(l):
    """Ein ganzer Take mit der Klappe, dann ein zweiter"""
    for n in range(2):
        for _ in range(12):
            k = l.g.locator(".kl3-haupt:not([disabled])")
            if l.js("return w.da + w.takes") > n * 2 and l.js("return w.phase()") == "bereit":
                break
            if k.count():
                k.first.click()
            l.s.wait_for_timeout(450)
    pr(l.wo + ": Takes werden gezählt", l.js("return w.takes") >= 2, l.js("return [w.da, w.takes, w.phase()]"))
    for i in (1, 2, 3):
        l.antworte(i)


def h12_4(l):
    for i in (1, 2, 3):
        l.antworte(i)


def h14_6(l):
    l.klick(".sn-los")
    l.s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki').w.T > 0.3", timeout=15000)
    pr(l.wo + ": der große Knopf verschwindet", not l.g.locator(".sn-los").is_visible())
    l.tat("spiel")
    ganz(l)
    l.ziel(1)


# ---------- Spiele ----------
class Spiel(Spielhand):
    ort = ORT if BILDER else None

    def paula_zeichen(self):
        L = self.d["saetze"]
        self.klick(".pq-pruef")
        self.nein("leer")
        for i, s in enumerate(L):
            for j, p in s["pausen"].items():
                for _ in range(p):
                    self.klick(f'[data-p="{i}.{j}"]')
            for g in s["betont"]:
                self.klick(f'[data-w="{i}.{g[0]}"]')
            for j, r in s["ende"].items():
                for _ in range(1 if r == "runter" else 2):
                    self.klick(f'[data-e="{i}.{j}"]')
            if i == 1:
                # Ein zweites Wort betont: Das ist zu viel
                self.klick('[data-w="1.0"]')
                self.klick(".pq-pruef")
                self.nein("zu viel betont")
                self.klick('[data-w="1.0"]')
        self.bild()
        self.klick(".pq-pruef")

    def paula_netz(self):
        D = {d[1]: d[2] for d in self.d["dinge"]}
        for i in range(len(D)):
            soll = D[self.g.locator(".pq-fang b").inner_text()]
            if i < 2:
                self.klick(f'.pq-kisten [data-k="{(soll + 1) % 3}"]')
                self.nein()
            self.klick(f'.pq-kisten [data-k="{soll}"]')
            self.stand(i + 1)
            if i + 1 < len(D):
                self.weiter()

    def paula_angel(self):
        self.klick(".sp-fuss .weiter")
        gesehen = set()
        for _ in range(9):
            gesehen |= set(self.g.locator(".pq-fische article > p:not(.erst)").all_inner_texts())
            self.klick(".sp-fuss .weiter")
        pr(self.wo + ": alle Ideen kommen vor", len(gesehen) >= 24, len(gesehen))
        self.klick(".pq-fische [data-i]:not([disabled])")
        self.klick(".pq-korb [data-nimm]")
        self.s.wait_for_function("typeof FILMMAPPE != 'undefined' && FILMMAPPE.d.thema", timeout=8000)
        pr(
            self.wo + ": Idee steht in der Filmmappe",
            self.js("() => !!FILMMAPPE.d.art && FILMMAPPE.d.thema.length > 15"),
        )

    def paula_kommandos(self):
        self.klick('.pq-wahl [data-r="3"]')
        self.nein("Kamera vor Ruhe")
        for i in range(8):
            self.klick(f'.pq-wahl [data-r="{i}"]')
            self.stand(i + 1)

    def paula_anschluss(self):
        r = self.g.locator(".such svg").bounding_box()
        punkt = lambda x, y: self.s.mouse.click(
            r["x"] + r["width"] * x / self.d["b"], r["y"] + r["height"] * y / self.d["h"]
        )
        punkt(330, 30)
        pr(self.wo + ": daneben", "auch schon so" in self.satz(), self.satz())
        for i, (x, y, _r, _t) in enumerate(self.d["stellen"]):
            punkt(x, y)
            self.stand(i + 1)

    def zeigdrauf(self):
        F = self.d["fragen"]
        for i, (_, was, _satz) in enumerate(F):
            self.klick(f'[data-p]:not([data-p~="{was}"])')
            self.nein("woandershin gezeigt")
            self.klick(f'[data-p~="{was}"]')
            self.stand(i + 1)
            if i + 1 < len(F):
                self.weiter()

    def __getattr__(self, name):
        if "-" in name:
            return getattr(self, name.replace("-", "_"))
        raise AttributeError(name)


# ---------- Filmmappe ----------
def mappe(s, u):
    """Ein Team füllt die ganze Mappe aus, speichert sie, öffnet sie wieder und gibt sie ab"""
    wo = "Filmmappe"
    hin = lambda a: (s.evaluate("h => (location.hash = h)", f"#10-i-i283-{a}"), s.wait_for_timeout(700))
    g = s.locator(".folie:not([hidden])")
    feld = lambda f, t: g.locator(f'[data-f="{f}"]').first.fill(t)
    fertig = lambda a: pr(
        f"{wo} {a}: Blatt ist fertig",
        "Überspringen" not in s.locator(".vor").inner_text(),
        g.locator(".pm-satz").last.inner_text(),
    )
    offen = lambda a: pr(f"{wo} {a}: noch nicht fertig", "Überspringen" in s.locator(".vor").inner_text())
    s.goto("about:blank")
    s.goto(u + "#10-i-i283-9/3")
    s.wait_for_selector(".folie:not([hidden]) [data-w=neu]")
    g.locator("[data-w=neu]").click()
    offen("Idee")
    g.locator('input[type="radio"][value="sketch"]').check(force=True)
    for f, t in (("thema", "Ein Radiergummi will nicht mehr radieren."), ("botschaft", "Auch kleine Dinge wollen gefragt werden."), ("titel", "Radlos & <i>froh</i>"), ("publikum", "die 5. Klassen"), ("klasse", "10a"), ("team.0", "Mia"), ("team.1", "Can")):  # fmt: skip
        feld(f, t)
    offen("Idee ohne Schwerpunkt")
    for i in (0, 1):
        g.locator(f'[data-f="rolle.{i}"]').select_option("ton")
    offen("Idee, zweimal derselbe Schwerpunkt")
    g.locator('[data-f="rolle.0"]').select_option("bild")
    fertig("Idee")
    hin("9/6")
    feld("szenen.0.ort", "Klassenzimmer")
    zeile = 0
    for art, t in (("h", "Der Radiergummi liegt auf dem Tisch und schaut. Er rutscht langsam zur Kante und wieder zurück, dann bleibt er stehen und atmet."), ("t", "Ich kann nicht mehr. Seit drei Jahren radiere ich eure Fehler weg, und niemand sagt danke."), ("g", "Man hört, wie ein Stift spitz wird. Ganz langsam.")):  # fmt: skip
        if g.locator(f'[data-f="szenen.0.zeilen.{zeile}.t"]').count() == 0 or zeile == 2:
            g.locator(f'[data-zeile="{art}"]').click()
        if art == "t":
            feld(f"szenen.0.zeilen.{zeile}.wer", "Radiergummi")
        feld(f"szenen.0.zeilen.{zeile}.t", t)
        zeile += 1
    while "Überspringen" in s.locator(".vor").inner_text() and zeile < 12:
        g.locator('[data-zeile="h"]').click()
        feld(
            f"szenen.0.zeilen.{zeile}.t",
            "Er rutscht noch ein Stück weiter. Alle im Raum halten die Luft an, denn gleich fällt er hinunter.",
        )
        zeile += 1
    fertig("Drehbuch")
    hin("10/2")
    for i, k in enumerate(("totale", "nah", "gross", "detail", "totale", "halbnah")):
        if i:
            g.locator('[data-bild="neu"]').click()
        g.locator(f'[data-f="bilder.{i}.g"]').select_option(k)
        feld(f"bilder.{i}.was", f"Bild {i + 1}: Der Radiergummi flieht.")
        c = g.locator(".stift canvas").first
        r = c.bounding_box()
        s.mouse.move(r["x"] + 30, r["y"] + 30)
        s.mouse.down()
        s.mouse.move(r["x"] + 130, r["y"] + 90, steps=4)
        s.mouse.up()
    offen("Storyboard ohne Regie")
    for i in range(6):
        g.locator(f'[data-bild="{i}"]').click()
        g.locator(f'[data-f="bilder.{i}.wer"]').select_option(str(i % 2))
    pr(wo + ": Anfangsbuchstaben am Filmstreifen", "".join(g.locator(".fb-streifen em").all_inner_texts()) == "MCMCMC")
    fertig("Storyboard")
    pr(
        wo + ": Zeichnungen sind in der Mappe",
        s.evaluate("FILMMAPPE.d.bilder.filter(b => b.bild.startsWith('data:image')).length") == 6,
    )
    hin("10/3")
    for f, t in (("tage.0.wann", "Dienstag"), ("tage.0.wo", "Raum 12"), ("dinge.0.t", "Radiergummi"), ("dinge.0.wer", "Mia"), ("dinge.1.t", "Handy"), ("dinge.1.wer", "Can")):  # fmt: skip
        feld(f, t)
    fertig("Drehplan")
    hin("10/4")
    offen("Rechte, Personen")
    for h in g.locator('[data-h^="personen"]').all()[:2]:
        h.check()
    g.locator('[data-h="ortok"]').check()
    fertig("Rechte, Personen")
    hin("11/5")
    offen("vier im Kasten")
    for h in g.locator("[data-kasten]").all()[:4]:
        h.check()
    fertig("vier im Kasten")
    hin("12/3")
    for h in g.locator("[data-kasten]").all()[4:]:
        h.check()
    fertig("alles im Kasten")
    hin("13/4")
    for f, t in (("material.0.t", "Seerose"), ("material.0.von", "Blenda Weich")):
        feld(f, t)
    g.locator('[data-f="material.0.liz"]').select_option("seite")
    g.locator('input[type="radio"][value="ja"]').check()
    offen("Rechte, KI ohne Angabe")
    feld("kiwas", "das Hintergrundbild in Szene 1")
    fertig("Rechte, Material")
    ab = g.locator(".fb-abspann").inner_text()
    pr(wo + ": Abspann", all(x in ab for x in ("Seerose", "Mia", "KI", "Bild: Mia, Ton: Can")), ab)
    hin("14/1")
    for i in (0, 1):
        feld(f"test.{i}.wer", f"Team {i}")
        feld(f"test.{i}.gut", "Der Schluss war lustig.")
        feld(f"test.{i}.wunsch", "In der Mitte war es zu leise.")
    feld("aendern", "Die Musik wird leiser.")
    fertig("Testpublikum")
    hin("14/4")
    for f in ("wer.0", "wer.1"):
        feld(f, "Kamera und Schnitt")
    feld("stolz", "Der Radiergummi wirkt echt.")
    feld("schwer", "Das Licht war am Anfang zu dunkel.")
    fertig("Rückblick")
    # Speichern, Seite neu laden, wieder öffnen
    with s.expect_download() as d:
        g.locator('[data-l="speichern"]').click()
    datei = f"{ORT}/Filmmappe.html"
    d.value.save_as(datei)
    pr(
        wo + ": Dateiname",
        d.value.suggested_filename.startswith("Filmmappe") and d.value.suggested_filename.endswith(".html"),
        d.value.suggested_filename,
    )
    t = open(datei, encoding="utf-8").read()
    pr(
        wo + ": Datei lässt sich lesen",
        all(x in t for x in ("Radiergummi", "Testpublikum", "Dienstag", "Regie: Mia", "Can (Ton)"))
        and "<i>froh</i>" not in t,
    )
    s.goto("about:blank")
    s.goto(u + "#10-i-i283-9/3")
    s.wait_for_selector(".folie:not([hidden]) [data-w=auf]")
    with s.expect_file_chooser() as w:
        g.locator("[data-w=auf]").click()
    w.value.set_files(datei)
    s.wait_for_timeout(700)
    fertig("wieder geöffnet")
    s.evaluate("FILMMAPPE.auf('blick')")
    s.wait_for_timeout(300)
    pr(
        wo + ": alle sieben Blätter fertig",
        s.locator("dialog .fb-lage li.ja").count() == 7,
        s.locator("dialog .fb-lage").inner_text(),
    )
    pr(wo + ": Titel bleibt Text", not s.locator("dialog h3 i").count())
    s.keyboard.press("Escape")
    # Ein kaputtes und ein böses Dokument
    for name, inhalt in (("leer", "<html></html>"), ("boese", t.replace("Der Radiergummi wirkt echt.", "<img src=x onerror=boese=1>"))):  # fmt: skip
        open(f"{ORT}/{name}.html", "w", encoding="utf-8").write(inhalt)
        s.goto("about:blank")
        s.goto(u + "#10-i-i283-14/4")
        s.wait_for_selector(".folie:not([hidden]) [data-w=auf]")
        with s.expect_file_chooser() as w:
            g.locator("[data-w=auf]").click()
        w.value.set_files(f"{ORT}/{name}.html")
        s.wait_for_timeout(600)
        if name == "leer":
            pr(wo + ": falsche Datei wird gemeldet", g.locator(".pm-satz.nein").count() == 1)
    pr(wo + ": nichts wird ausgeführt", s.evaluate("typeof boese") == "undefined")
    pr(wo + ": nichts ohne Häkchen gemerkt", not s.evaluate("localStorage.getItem('filmmappe283')"))


# ---------- Film-Check ----------
GUT = [["brunnen", 1.7, 5], ["kugel", 0.3, 2.3], ["quak", 1.7, 4.2], ["deal", 0.3, 3.8], ["deal", 6.6, 8.6], ["flucht", 0.4, 3], ["tuer", 0.3, 3.3, "schwarz"]]  # fmt: skip
SCHLECHT = [
    ["kugel", 0.3, 2.3],
    ["brunnen", 0, 3.5],
    ["quak", 1.7, 4.2],
    ["deal", 2, 6],
    ["flucht", 0.4, 3],
    ["tuer", 0.3, 3.3],
]


def baue_film(s, u, name, bild):
    s.goto("about:blank")
    s.goto(u.replace("informatik.html", "filmstudio.html#schnitt"))
    s.wait_for_function("document.querySelector('.ki')?.w")
    s.evaluate("b => { const w = document.querySelector('.ki').w; w.setzeFilm({ bild: b, musik: { name: 'swing', db: -14 } }); document.querySelector('[data-e=h]').value = 720; document.querySelector('[data-e=fps]').value = 12; }", bild)  # fmt: skip
    s.locator('[data-tat="bauen"]').click()
    with s.expect_download(timeout=90000) as d:
        s.locator('[data-tat="export"]').click()
    datei = f"{ORT}/{name}.webm"
    d.value.save_as(datei)
    pr(f"Schneidetisch: {name} exportiert", os.path.getsize(datei) > 2e5, os.path.getsize(datei))
    return datei


def check(s, u):
    F = {n: baue_film(s, u, n, b) for n, b in (("gut", GUT), ("schlecht", SCHLECHT))}
    w = lambda t: s.evaluate(
        f"(() => {{ const w = document.querySelector('.folie:not([hidden]) .ki').w; return {t} }})()"
    )
    for name in ("schlecht", "gut"):
        s.goto("about:blank")
        s.goto(u + "#10-i-i283-6/9")
        s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki')?.w")
        s.locator(".folie:not([hidden]) .fc-auf input").set_input_files(F[name])
        s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki').w.punkte.length", timeout=120000)
        L = {p["k"]: p["ok"] for p in w("w.punkte")}
        if name == "gut":
            pr("Film-Check: guter Film bekommt alle Haken", w("w.alles()"), w("w.punkte.filter(p => !p.ok)"))
            pr("Film-Check: Schritt gelöst", "Überspringen" not in s.locator(".vor").inner_text())
        else:
            pr(
                "Film-Check: Reihenfolge, Klappe, Gerd fallen auf",
                not any(L.get(k) for k in ("reihe", "klappe", "gerd")),
                L,
            )
            pr("Film-Check: Schritt noch offen", "Überspringen" in s.locator(".vor").inner_text())
    s.goto("about:blank")
    s.goto(u + "#10-i-i283-14/3")
    s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki')?.w")
    s.locator(".folie:not([hidden]) .fc-auf input").set_input_files(F["gut"])
    s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki').w.punkte.length", timeout=120000)
    L = {p["k"]: p for p in w("w.punkte")}
    pr("Film-Check am Ende: zu kurz wird bemerkt", any("kurz" in json.dumps(p, ensure_ascii=False).lower() or p["k"] == "laenge" and not p["ok"] for p in L.values()), L)  # fmt: skip


# ---------- Geht der Ton aus? ----------
TOENE = """() => { window.TOENE = new Set(); const P = AudioBufferSourceNode.prototype, a = P.start, b = P.stop;
  P.start = function (...x) { TOENE.add(this); this.addEventListener('ended', () => TOENE.delete(this)); return a.apply(this, x); };
  P.stop = function (...x) { if (!x.length || x[0] <= this.context.currentTime) TOENE.delete(this); return b.apply(this, x); }; }"""


def stille(s, u):
    """Beim Weiterblättern, beim Wechsel der Kachel und auf der Übersicht muss Ruhe sein"""
    for a, k in (("1/9", "spiel"), ("3/2", "hoer"), ("3/3", "los"), ("4/2", "spiel"), ("5/2", "spiel"), ("7/2", "hoer")):  # fmt: skip
        for ziel in ("weiter", "10-i-i283-1/1", "10-i-i283"):
            s.goto("about:blank")
            s.goto(f"{u}#10-i-i283-{a}")
            s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki')?.w")
            s.wait_for_timeout(900)
            s.evaluate(TOENE)
            s.locator(f'.folie:not([hidden]) [data-tat="{k}"]:not(.sn-los)').first.click()
            s.wait_for_timeout(700)
            an = s.evaluate("TOENE.size")
            s.locator(".vor").click() if ziel == "weiter" else s.evaluate("h => { location.hash = h }", ziel)
            s.wait_for_timeout(700)
            pr(f"Ton geht aus: {a}, dann {ziel}", an and not s.evaluate("TOENE.size"), [an, s.evaluate("TOENE.size")])


# ---------- Die Seiten filmstudio.html und drehmaterial.html ----------
def frei(s, u):
    wo = "Filmstudio ohne Aufgabe"
    s.goto("about:blank")
    s.goto(u + "filmstudio.html")
    L = s.locator(".kilab-wahl button")
    pr(wo + ": sieben Reiter", L.count() == 7)
    for i in range(6):
        L.nth(i).click()
        s.wait_for_function("document.querySelector('.ki')?.w")
        arten = s.locator(".kilab-arten button").count() or 1
        for j in range(arten):
            if arten > 1:
                s.locator(".kilab-arten button").nth(j).click()
                s.wait_for_function("document.querySelector('.ki')?.w")
            s.wait_for_timeout(250)
            name = L.nth(i).inner_text() + f" {j + 1}"
            pr(f"{wo}: {name} passt auf den Bildschirm", s.evaluate("document.documentElement.scrollHeight <= innerHeight + 1 && document.querySelector('.ki-raum').scrollHeight <= document.querySelector('.ki-raum').clientHeight + 1"), s.evaluate("[document.querySelector('.ki-raum').scrollHeight, document.querySelector('.ki-raum').clientHeight]"))  # fmt: skip
            pr(f"{wo}: {name}, keine Programmreste", not s.evaluate(REST), s.evaluate(REST))
            if BILDER:
                s.screenshot(path=f"{ORT}/frei-{i + 1}-{j + 1}.png")
    # Schneidetisch: eigenes Video, Projekt sichern, neu laden, öffnen
    film = f"{ORT}/kurz.webm"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "testsrc=size=320x180:rate=12:duration=4", "-f", "lavfi", "-i", "sine=440:duration=4", "-c:v", "libvpx", "-c:a", "libopus", film], check=True)  # fmt: skip
    s.goto("about:blank")
    s.goto(u + "filmstudio.html#schnitt")
    s.wait_for_function("document.querySelector('.ki')?.w")
    s.locator(".sn-datei:not(.sn-auf) input").set_input_files(film)
    s.wait_for_selector('[data-dazu^="eigen"]', timeout=15000)
    s.locator('[data-dazu^="eigen"]').click()
    s.locator('[data-dazu="doch"]').click()
    with s.expect_download() as d:
        s.locator('[data-tat="sichern"]').click()
    d.value.save_as(f"{ORT}/projekt.json")
    s.goto("about:blank")
    s.goto(u + "filmstudio.html#schnitt")
    s.wait_for_function("document.querySelector('.ki')?.w")
    s.locator(".sn-auf input").set_input_files(f"{ORT}/projekt.json")
    s.wait_for_timeout(300)
    pr(wo + ": sagt, welches Video fehlt", "kurz.webm" in s.locator(".ki-meldung").inner_text())
    s.locator(".sn-datei:not(.sn-auf) input").set_input_files(film)
    s.wait_for_function("document.querySelector('.ki').w.film.bild.length == 2", timeout=15000)
    pr(wo + ": Projekt ist wieder da", s.evaluate("document.querySelector('.ki').w.reihe().length") == 2)
    for inhalt in ("{[", '{"art":"schneidetisch","film":{"bild":[{"klip":"__proto__"},{"klip":"quak","von":-4,"bis":99,"filter":"toString"}],"text":[{"t":"<img src=x onerror=boese=1>"}]}}'):  # fmt: skip
        open(f"{ORT}/unsinn.json", "w").write(inhalt)
        s.locator(".sn-auf input").set_input_files(f"{ORT}/unsinn.json")
        s.wait_for_timeout(300)
    pr(wo + ": nichts ausgeführt", s.evaluate("typeof boese") == "undefined" and s.evaluate("document.querySelector('.ki').w.film.bild.length") == 1)  # fmt: skip
    # Filmmappe als Seite
    L.nth(6).click()
    s.wait_for_selector("[data-w=neu]")
    s.locator("[data-w=neu]").click()
    for i in range(8):
        s.locator(".pm-reiter button").nth(i).click()
        s.wait_for_timeout(200)
        pr(
            f"{wo}: Blatt {i + 1}",
            s.locator(".fb-platz .pm-blatt").inner_text().strip() and not s.evaluate(REST),
            s.evaluate(REST),
        )
    pr(wo + ": nichts gespeichert", s.evaluate("localStorage.length") == 0)
    # Drehmaterial
    wo = "Drehmaterial"
    s.goto(u + "drehmaterial.html")
    pr(wo + ": zehn Klipps, sechs Musikstücke, neun Geräusche", [s.locator(x).count() for x in (".dm-klipps li", ".dm-toene:not(.kurz) li", ".dm-toene.kurz li")] == [10, 6, 9])  # fmt: skip
    tot = s.evaluate("async () => { const L = [...document.querySelectorAll('a[download], audio[src], video[src]')].map(e => e.href || e.src); const X = []; for (const a of new Set(L)) { const r = await fetch(a, { method: 'HEAD' }); if (!r.ok) X.push(a); } return X; }")  # fmt: skip
    pr(wo + ": jede Datei ist da", not tot, tot)
    geladen = []
    s.on("download", lambda d: geladen.append(d.suggested_filename))
    s.locator('[data-paket="6"]').click()
    s.wait_for_function("document.querySelector('.dm-stand').textContent.startsWith('Fertig')", timeout=30000)
    s.wait_for_timeout(500)
    pr(wo + ": Paket mit sechs Videos", sorted(x[:2] for x in geladen) == ["01", "02", "04", "05", "06", "07"], geladen)


with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream", "--autoplay-policy=no-user-gesture-required"])  # fmt: skip
    c = b.new_context(viewport={"width": B, "height": H}, reduced_motion="reduce", permissions=["microphone"], accept_downloads=True)  # fmt: skip
    s = c.new_page()
    fehler = []
    s.on("pageerror", lambda e: fehler.append(str(e) + str(e.stack)[:300]))
    s.on("console", lambda m: m.type == "error" and fehler.append(m.text))
    u0 = server()
    u = s.adresse = u0 + "informatik.html"
    s.goto(u)
    if "texte" in TEILE:
        klagen = [x for x in angaben(s, "i283", SPIELE) if not x.endswith("nichts in Excel")] + s.evaluate(STUDIO)
        pr("Angaben", not klagen, "\n  ".join(klagen))
        for k, n in s.evaluate("THEMEN.i283.kapitel.flatMap((k, i) => k.schritte.map((x, j) => [i + 1, j + 1]))"):
            if k in KAPITEL:
                s.evaluate("h => (location.hash = h)", f"#10-i-i283-{k}/{n}")
                s.wait_for_timeout(60)
                pr(f"{k}/{n}: keine Programmreste im Text", not s.evaluate(REST), s.evaluate(REST))
    L = s.evaluate(
        "THEMEN.i283.kapitel.flatMap((k, i) => k.schritte.flatMap((x, j) => x.art == 'dreh' ? [{ k: i + 1, n: j + 1, titel: x.titel, programm: x.programm, loesung: !!x.loesung, ziele: x.ziele.map(z => ({ frage: z.frage })) }] : []))"
    )
    L = [x for x in L if x["k"] in KAPITEL]
    for teil in ("loesungen", "hand"):
        if teil not in TEILE:
            continue
        for x in L:
            if teil == "loesungen" and not x["loesung"] or teil == "hand" and x["programm"] == "check":
                continue  # den Film-Check prüft der Teil „check“
            wo = f"{x['k']}/{x['n']} {x['titel']}"
            s.goto("about:blank")
            s.goto(f"{u}#10-i-i283-{x['k']}/{x['n']}")
            s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki')?.w")
            s.wait_for_timeout(150)
            l = Studio(s, wo, x["ziele"])
            pr(wo + ": am Anfang ist nichts erledigt", len(l.offen()) == len(x["ziele"]), l.offen())
            if teil == "loesungen":
                if x["programm"] == "ton":
                    l.js("await w.bereit")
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
        spiele(s, u + "#10-i-i283", "i283", KAPITEL, Spiel, fehler, ORT)
    for teil, f, adresse in (("mappe", mappe, u), ("check", check, u), ("stille", stille, u), ("frei", frei, u0)):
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

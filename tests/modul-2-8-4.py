"""Modul 2.8.4 (Justina will zum Mond): Spielt im Browser alle Spiele der Kapitel durch, jedes zuerst mit einem Fehler und dann
richtig, und prüft Zeiten, Tipps und Angaben. Die Aufträge der Webwerkstatt prüft webwerkstatt.py, Übersicht und Urkunde
geschichten.py. Dauert etwa eine Minute.

python3 tests/modul-2-8-4.py             alles
python3 tests/modul-2-8-4.py 5 9         nur die Spiele in Kapitel 5 und 9
python3 tests/modul-2-8-4.py texte       nur Zeiten, Tipps und Angaben
python3 tests/modul-2-8-4.py bilder 5    dazu Bilder vom Anfang, aus der Mitte und vom Ende in /tmp/w/m284
python3 tests/modul-2-8-4.py 390x664     anderer Bildschirm
"""

import os
import re
import sys

from playwright.sync_api import sync_playwright

from seite import *

WAS = sys.argv[1:]
BILDER = "bilder" in WAS
KAPITEL = [int(x) for x in WAS if x.isdigit()] or list(range(1, 16))
B, H = next((map(int, x.split("x")) for x in WAS if re.fullmatch(r"\d+x\d+", x)), (1366, 768))
ORT = "/tmp/w/m284"
os.makedirs(ORT, exist_ok=True)
gut = schlecht = 0


def pr(name, ok, dazu=""):
    global gut, schlecht
    if ok:
        gut += 1
    else:
        schlecht += 1
        print("FEHLER", name, str(dazu)[:400])


# ---------- Angaben in den Kapiteln ----------
TEXTE = r"""() => {
  const A = [];
  const klag = (wo, t) => A.push(wo + ": " + t);
  THEMEN.i284.kapitel.forEach((K, k) => {
    const zeit = K.schritte.filter(s => !s.zusatz).reduce((a, s) => a + s.min, 0);
    if (!(zeit >= 40 && zeit <= 45)) klag(K.titel, "dauert " + zeit + " Minuten");
    if (!K.figur) klag(K.titel, "keine Maus");
    K.schritte.forEach((s, n) => {
      const wo = k + 1 + "/" + (n + 1) + " " + s.titel;
      if (s.zusatz && s.min) klag(wo, "Zusatz hat Minuten");
      if (s.art == "werkzeug") klag(wo, "altes Werkzeug");
      (s.hilfe || []).forEach(h => /[.?!“)]$/.test(h.replace(/<[^>]+>/g, "").trim()) && /^\s*\S/.test(h) || klag(wo, "Tipp ist kein Satz: " + h));
      if (s.art != "spiel") return;
      if (!WERKZEUGE[s.name]) return klag(wo, "Spiel fehlt: " + s.name);
      const d = s.daten || {};
      if (s.name == "justina-lupe") {
        const im = [...d.code.matchAll(/«([\w-]+)\|/g)].map(m => m[1]);
        const T = Object.keys(d.teile);
        T.forEach(t => im.includes(t) || klag(wo, t + " steht nicht im Code"));
        im.forEach(t => T.includes(t) || klag(wo, t + " hat keine Erklärung"));
        d.fragen.forEach(f => T.includes(f[1]) || klag(wo, "Frage nach " + f[1]));
        if (new Set(d.fragen.map(f => f[1])).size < d.fragen.length) klag(wo, "zweimal dieselbe Antwort");
      }
      if (s.name == "justina-sort") {
        d.karten.forEach(c => (c.length == 3 && d.gruppen[c[1]] ? 0 : klag(wo, "Karte " + c[0])));
        d.gruppen.forEach((g, i) => d.karten.some(c => c[1] == i) || klag(wo, "Gruppe ohne Karte: " + g[0]));
      }
    });
  });
  return A;
}"""


# ---------- Spiele ----------
class Spiel:
    def __init__(self, s, d, wo):
        self.s, self.d, self.wo = s, d or {}, wo
        self.g = s.locator(".folie:not([hidden])")
        self.nr = 0

    def bild(self):
        if BILDER:
            self.nr += 1
            self.s.screenshot(path=f"{ORT}/{self.wo.split()[0].replace('/', '-')}-{self.nr}.png")

    def klick(self, wo):
        self.g.locator(wo).first.click()

    def weiter(self):
        self.klick(".sp-fuss .weiter")

    def satz(self):
        return self.g.locator(".satz").inner_text()

    def nein(self, was=""):
        pr(f"{self.wo}: falsch wird bemerkt {was}", self.g.locator(".satz.nein").count() == 1, self.satz())

    def setze(self, wo, wert, *ereignisse):
        self.g.locator(wo).first.evaluate(
            "(e, [w, E]) => { e.value = w; E.forEach(t => e.dispatchEvent(new Event(t, { bubbles: true }))); }",
            [str(wert), list(ereignisse) or ["input", "change"]],
        )

    def fertig(self):
        return "Überspringen" not in self.s.locator(".vor").inner_text()

    # Jedes Spiel hat eine Methode mit seinem Namen
    def schichten(self):
        for b in self.g.locator(".jw-knoepfe button").all():
            b.click()

    def lupe(self):
        T, F = self.d["teile"], self.d["fragen"]
        for t in T:
            self.klick(f'.jw-teil[data-k="{t}"]')
            pr(
                f"{self.wo}: Erklärung zu {t}",
                T[t][0].split(".")[-1].strip()[:12] in self.g.locator(".jw-blase").inner_text(),
            )
        self.weiter()
        falsch = next(t for t in T if t != F[0][1])
        self.klick(f'.jw-teil[data-k="{falsch}"]')
        self.nein()
        for _, t in F:
            self.klick(f'.jw-teil[data-k="{t}"]')
            self.weiter()

    def paare(self):
        n = len(self.d["paare"])
        self.klick('[data-s="0"][data-i="0"]')
        self.klick('[data-s="1"][data-i="1"]')
        self.nein()
        for i in range(n):
            # Links und rechts in beliebiger Reihenfolge
            for q in (0, 1) if i % 2 else (1, 0):
                self.klick(f'[data-s="{q}"][data-i="{i}"]')
            if i == 2:
                self.bild()
        pr(f"{self.wo}: Schwänze", self.g.locator(".jw-paare svg path").count() == 2 * n)

    def sort(self):
        ziel = self.s.evaluate(
            "K => K.map(c => { const e = document.createElement('i'); e.innerHTML = c[0]; return [e.textContent, c[1]]; })",
            self.d["karten"],
        )
        ziel = dict(ziel)
        for i in range(len(ziel)):
            soll = ziel[self.g.locator(".jw-karte").text_content()]
            if not i:
                self.klick(f'.jw-gruppe button[data-i="{(soll + 1) % len(self.d["gruppen"])}"]')
                self.nein()
            self.klick(f'.jw-gruppe button[data-i="{soll}"]')
            if i == 3:
                self.bild()
            self.weiter()
        pr(f"{self.wo}: ein Fehler gezählt", f"{len(ziel) - 1} von {len(ziel)}" in self.satz(), self.satz())

    def duell(self):
        for i, r in enumerate(self.d["runden"]):
            self.klick(f'.jw-regeln button[data-i="{r[3] if i else 1 - r[3]}"]')
            farbe = self.g.locator(".jw-duell .jw-seite").evaluate(
                "(h, [w]) => { const e = [...h.shadowRoot.querySelectorAll('.b *')].pop(); const t = document.createElement('i'); t.style.color = w; document.body.append(t); const s = getComputedStyle(t).color; t.remove(); return [getComputedStyle(e).color, s]; }",
                [r[1 + r[3]][2]],
            )
            pr(f"{self.wo}: Runde {i + 1} färbt den Text", farbe[0] == farbe[1], farbe)
            if i == 1:
                self.bild()
            self.weiter()

    def suche(self):
        for frage in ("18:30 Uhr", "11,00 Euro"):
            self.klick(".jw-start")
            self.g.locator(".jw-stelle").first.click()
            self.nein()
            self.g.locator(".jw-stelle", has_text=frage).first.click()
            self.bild()
            self.weiter()

    def kontrast(self):
        for reihe, falsch, richtig in (
            ("h", "#ffe14d", "#123a7a"),
            ("s", "#8ed32b", "#11181b"),
            ("s", "#c8102e", "#ffe14d"),
        ):
            self.klick(f'[data-r="{reihe}"] [data-f="{falsch}"]')
            self.nein(falsch)
            self.klick(f'[data-r="{reihe}"] [data-f="{richtig}"]')
            self.weiter()

    def wege(self):
        for i, w in enumerate(
            (
                "bilder/ logo.png",
                "seiten/ crew.html",
                "spenden.html",
                "../ index.html",
                "../ bilder/ crew.jpg",
                "../ style.css",
            )
        ):
            if not i:
                self.klick('[data-t="logo.png"]')
                self.nein()
                self.klick("[data-z]")
            for t in w.split():
                self.klick(f'[data-t="{t}"]')
            if i == 4:
                self.bild()
            self.weiter()

    def farben(self):
        for i, c in enumerate(("f00", "ff0", "fff", "888", "fab", "fd3")):
            for j, z in enumerate(c):
                self.setze(f'[data-i="{j}"]', int(z, 16), "input")
            if i == 4:
                self.bild()
            self.weiter()

    def radar(self):
        for i, w in enumerate(("p", "h1", ".wichtig", "#notruf", "nav a", "h1, h2", "p.wichtig", "main li")):
            if i in (0, 4):
                self.g.locator("input").fill("<p>" if not i else "a")
                self.klick("form button")
                self.nein(w)
                self.bild()
            self.g.locator("input").fill(w)
            self.g.locator("input").press("Enter")
            self.weiter()

    def box(self):
        self.setze("[data-k=padding]", 20)
        pr(f"{self.wo}: 20 px sind zu wenig", self.g.locator(".weiter").count() == 0)
        for a, w in (("padding", 30), ("border", 10), ("margin", 44), ("width", 220)):
            self.setze(f"[data-k={a}]", w)
            self.bild()
            self.weiter()

    def parken(self):
        pr(f"{self.wo}: Anfang ist offen", self.g.locator(".weiter").count() == 0)
        for i, w in enumerate(
            ("flex", "center", "space-between", "center", "flex-end flex-end", "center center 20px", "column flex-end")
        ):
            for j, x in enumerate(w.split()):
                self.g.locator(".jw-parken select").nth(j).select_option(x)
            if i in (0, 5):
                self.bild()
            self.weiter()

    def fenster(self):
        for i, (falsch, richtig) in enumerate(((900, 380), (500, 800), (700, 500))):
            self.setze("input", falsch)
            self.nein(falsch)
            self.setze("input", richtig)
            self.s.wait_for_timeout(250)
            self.bild()
            self.weiter()


with sync_playwright() as p:
    b = p.chromium.launch()
    s = b.new_page(viewport={"width": B, "height": H}, reduced_motion="reduce")
    fehler = []
    s.on("pageerror", lambda e: fehler.append(str(e)))
    s.on("console", lambda m: m.type == "error" and fehler.append(m.text))
    u = server() + "informatik.html"
    s.goto(u)
    klagen = s.evaluate(TEXTE)
    pr("Angaben", not klagen, "\n  ".join(klagen))
    kapitel = s.evaluate(
        "THEMEN.i284.kapitel.map(K => K.schritte.map(s => ({ art: s.art, name: s.name, titel: s.titel, daten: s.daten })))"
    )
    if "texte" not in WAS:
        for k in KAPITEL:
            for n, t in enumerate(kapitel[k - 1], 1):
                if t["art"] != "spiel":
                    continue
                wo = f"{k}/{n} {t['titel']}"
                s.goto(u + f"#9-i-i284-{k}/{n}")
                s.wait_for_timeout(350)
                S = Spiel(s, t["daten"], wo)
                S.bild()
                pr(wo + ": am Anfang offen", not S.fertig())
                try:
                    getattr(S, t["name"].split("-")[1])()
                except Exception as e:
                    pr(wo + " läuft durch", False, e)
                    s.screenshot(path=f"{ORT}/fehler.png")
                    continue
                S.bild()
                pr(wo + ": gelöst", S.fertig(), S.satz())
    pr("keine Fehler im Browser", not fehler, fehler)
    b.close()
print(gut, "gut,", schlecht, "Fehler")
sys.exit(bool(schlecht))

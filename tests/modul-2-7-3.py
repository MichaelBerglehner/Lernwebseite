"""Modul 2.7.3 (Sitz, Platz, KI!): prüft Zeiten, Tipps und Angaben, baut jede loesung im KI-Labor ein und sieht nach, ob damit
alle Ziele stimmen. Danach werden alle Aufgaben im KI-Labor von Hand mit Maus und Tastatur gelöst, bei Fragen zuerst falsch, und
alle Spiele durchgespielt, jedes zuerst mit einem Fehler und dann richtig. Zuletzt kommt die Seite ki-labor.html dran.
Die Programme selbst prüft ki.js, Übersicht, Code und Urkunde prüft geschichten.py. Dauert etwa vier Minuten.

python3 tests/modul-2-7-3.py             alles
python3 tests/modul-2-7-3.py 9 10        nur die Aufgaben und Spiele in Kapitel 9 und 10
python3 tests/modul-2-7-3.py texte       nur Zeiten, Tipps und Angaben
python3 tests/modul-2-7-3.py loesungen   nur die eingebauten Lösungen
python3 tests/modul-2-7-3.py hand        nur das KI-Labor von Hand
python3 tests/modul-2-7-3.py spiele      nur die Spiele
python3 tests/modul-2-7-3.py frei        nur die Seite ki-labor.html
python3 tests/modul-2-7-3.py bilder 9    dazu Bilder vom Anfang und vom Ende in /tmp/w/m273/test
python3 tests/modul-2-7-3.py 1024x690    anderer Bildschirm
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
ALLES = ["texte", "loesungen", "hand", "spiele", "frei"]
TEILE = [t for t in ALLES if t in WAS] or (ALLES[:4] if any(x.isdigit() for x in WAS) else ALLES)
ORT = "/tmp/w/m273/test"
os.makedirs(ORT, exist_ok=True)

# Was für alle Module gilt, prüft angaben() in excelhilfe.py. Hier stehen die Spiele dieses Moduls
SPIELE = r"""(s, klag, wo) => {
  const d = s.daten || {};
  if (s.name == "ki-sieb") d.dinge.forEach(([bild, text, k, warum]) => {
    if (!d.kisten[k]) klag(wo, text + ": Kiste fehlt");
    if (!/[.!?]$/.test(warum)) klag(wo, text + ": Erklärung ist kein Satz");
  });
  if (s.name == "ki-zeitstrahl") { const J = [d.start, ...d.karten].map(k => k[0]); new Set(J).size == J.length || klag(wo, "ein Jahr kommt zweimal vor"); }
  if (s.name == "ki-turing") new Set(d.runden.map(r => r.wer)).size == 3 || klag(wo, "nicht alle drei kommen vor");
  if (s.name == "ki-waage") d.faelle.forEach(f => ["c", "r"].every(x => f.karten.some(k => k[1] == x)) || klag(wo, f.name + ": nur eine Seite der Waage"));
}"""
LABOR = r"""() => {
  const A = [];
  THEMEN.i273.kapitel.forEach((K, k) => K.schritte.forEach((s, n) => {
    if (s.art != "ki") return;
    const wo = k + 1 + "/" + (n + 1) + " " + s.titel + ": ";
    if (!s.ziele?.length) A.push(wo + "keine Ziele");
    (s.ziele || []).forEach((z, i) => {
      if ([z.wenn, z.frage, z.antwort].filter(Boolean).length != 1) A.push(wo + "Ziel " + (i + 1) + " hat nicht genau eine Prüfung");
      if (z.frage && !z.frage.some(f => f[0] == "*")) A.push(wo + "Ziel " + (i + 1) + " ohne richtige Antwort");
      if (z.tipp && !/[.!?…]$/.test(z.tipp)) A.push(wo + "Tipp ist kein Satz: " + z.tipp);
    });
    if (s.ziele?.some(z => z.wenn) && !s.loesung && s.programm != "schach") A.push(wo + "keine Lösung");
  }));
  return A;
}"""

# So etwas darf nirgends im Text stehen: Reste aus dem Programm
REST = r"""() => { const e = document.querySelector('.folie:not([hidden])') || document.body;
  const T = e.innerText + [...e.querySelectorAll('[aria-label], [title], [alt], [placeholder]')].map(x => [x.ariaLabel, x.title, x.alt, x.placeholder].join(' ')).join(' ');
  return T.match(/.{0,30}(\$\{|undefined|NaN|\[object|Infinity).{0,30}/)?.[0] || ''; }"""

# Der beste Zug der Katze, wenn der Hund irgendwie zieht (oder wie der Professor mit dieser Tiefe)
BESTER = r"""([b, h, f, tiefe, abwechslung]) => {
  const merk = new Map();
  const antworten = n => {
    if (tiefe == null) return n.zuege(2);
    const B = n.bewerte(2, tiefe || Infinity), m = Math.max(...B.map(x => x.wert));
    const G = B.filter(x => x.wert == m).map(x => x.zug), sofort = G.filter(z => n.zieh(z).sieg(2));
    return sofort.length ? sofort : G;
  };
  const wert = (s, z) => {
    const n = s.zieh(z);
    if (n.sieg(1)) return 1;
    const A = antworten(n);
    return A.reduce((p, a) => { const m = n.zieh(a); return p + (m.sieg(2) ? 0 : katze(m)); }, 0) / A.length;
  };
  const katze = s => {
    const k = s.text();
    if (!merk.has(k)) merk.set(k, Math.max(0, ...s.zuege(1).map(z => wert(s, z))));
    return merk.get(k);
  };
  const s = new KI.Schach(b, h, f);
  const L = s.zuege(1).map(z => [wert(s, z) + (abwechslung ? Math.random() * abwechslung : 0), z]);
  return L.sort((a, b) => b[0] - a[0])[0][1];
}"""


class Labor:
    """Bedient eine Aufgabe im KI-Labor so wie eine Schülerin: klicken, ziehen, tippen"""

    def __init__(self, s, wo, ziele):
        self.s, self.wo, self.ziele = s, wo, ziele
        self.g = s.locator(".folie:not([hidden]) .ki")

    def js(self, t, *a):
        return self.s.evaluate(
            f"(a) => {{ const el = document.querySelector('.folie:not([hidden]) .ki'), w = el.w; {t} }}",
            *(a or (None,)),
        )

    def frei(self, k):
        """Verdeckt eine Meldung den Knopf, klickt man sie zuerst weg"""
        m = self.g.locator(".ki-meldung:not([hidden])")
        if m.count():
            a, b = m.bounding_box(), k.bounding_box()
            if (
                a
                and b
                and a["x"] < b["x"] + b["width"]
                and b["x"] < a["x"] + a["width"]
                and a["y"] < b["y"] + b["height"]
                and b["y"] < a["y"] + a["height"]
            ):
                m.click()
                pr(self.wo + ": Meldung geht weg", not m.count())
        return k

    def klick(self, wo, **k):
        self.frei(self.g.locator(wo).first).click(**k)

    def knopf(self, name):
        self.frei(self.g.get_by_role("button", name=name, exact=True).first).click()

    def text(self, wo):
        return self.g.locator(wo).first.inner_text()

    def bild(self, n):
        if BILDER:
            self.s.screenshot(path=f"{ORT}/{self.wo.split()[0].replace('/', '-')}-{n}.png")

    def offen(self):
        return self.js("return el.labor.offen.map(i => i + 1)")

    def ziel(self, n, ja=True):
        self.s.wait_for_timeout(30)
        pr(f"{self.wo}: Ziel {n} {'geschafft' if ja else 'noch offen'}", (n not in self.offen()) == ja, self.offen())

    def antworte(self, n):
        """Frage von Ziel n: zuerst falsch, dann richtig"""
        z = self.ziele[n - 1]
        li = self.g.locator(".ki-ziele > li").nth(n - 1)
        if "dran" not in (li.get_attribute("class") or ""):
            li.click()  # aufklappen
        if z.get("frage"):
            K = li.locator(".ki-frage button")
            falsch = next((i for i, f in enumerate(z["frage"]) if f[0] != "*"), None)
            if falsch is not None:
                K.nth(falsch).click()
                self.ziel(n, False)
            K.nth(next(i for i, f in enumerate(z["frage"]) if f[0] == "*")).click()
        else:
            f = li.locator("input")
            f.fill("999")
            f.press("Enter")
            self.ziel(n, False)
            f.fill(" " + z["antwort"][0] + " ")
            f.press("Enter")
        self.ziel(n)

    def regler(self, wo, wert):
        """Schieberegler mit den Pfeiltasten stellen"""
        r = self.g.locator(wo).first
        r.focus()
        for _ in range(80):
            ist = float(self.g.locator(wo).first.input_value())
            if abs(ist - wert) < 1e-6:
                return
            self.s.keyboard.press("ArrowRight" if ist < wert else "ArrowLeft")
        raise AssertionError(f"Regler {wo} kommt nicht auf {wert}")

    # ---------- Bauernschach ----------
    def brett(self):
        return self.js("""const B = el.querySelector(".ki-brett"); if (!B) return null;
            const f = [...B.children].map(k => k.ariaLabel.includes("Katze") ? 1 : k.ariaLabel.includes("Hund") ? 2 : 0);
            return [+B.style.getPropertyValue("--b"), +B.style.getPropertyValue("--h"), f];""")

    def partie(self, tiefe=None, abwechslung=0):
        """Eine Partie mit der Maus. True, wenn die Katzen gewinnen"""
        n, siege = self.js("return [w.gespielt, w.siege]")
        for _ in range(30):
            b, h, f = self.brett()
            von, nach = self.s.evaluate(BESTER, [b, h, f, tiefe, abwechslung])
            self.klick(f'.ki-brett [data-i="{von}"]')
            self.klick(f'.ki-brett [data-i="{nach}"]')
            self.s.wait_for_function(
                """n => { const el = document.querySelector('.folie:not([hidden]) .ki'); return el.w.gespielt > n || el.querySelector('.ki-brett button:not(:disabled)'); }""",
                arg=n,
            )
            if self.js("return w.gespielt") > n:
                return self.js("return w.siege") > siege
        raise AssertionError("Die Partie hört nicht auf")

    def naechste(self):
        self.knopf("Nächste Partie")


# ---------- Kapitel 2: Regeln ----------
def h2_2(l):
    for p in ("Kilian", "Schraubine"):
        l.g.get_by_role("button", name=re.compile(p)).first.click()
        while l.g.locator("[data-weiter]").count():
            l.klick("[data-weiter]")
    l.ziel(1)
    l.klick("[data-w]")
    pr(l.wo + ": Warum?", "Regel" in l.text(".ki-meldung p"), l.text(".ki-meldung p"))
    l.ziel(2)
    l.g.get_by_role("button", name="Lötlinde").click()
    l.klick("[data-weiter]")
    pr(l.wo + ": keine Regel", l.g.locator(".ki-ratlos").is_visible())
    l.antworte(3)


def h2_3(l):
    for i, p in enumerate(("Blechbert", "Kabeline", "Rostfried")):
        l.g.get_by_role("button", name=p).first.click()
        falsch = l.js("return w.regeln.findIndex(r => !KI.Regeln.passt(r, w.fakten))")
        l.klick(f'[data-r="{falsch}"]')
        pr(f"{l.wo}: {p}, falsche Regel", l.g.locator(".ki-meldung.nein").count() == 1)
        for _ in range(9):
            r = l.js("return w.regeln.findIndex(r => KI.Regeln.passt(r, w.fakten))")
            if r < 0:
                break
            if not i:
                l.klick("[data-fertig]")
                pr(f"{l.wo}: zu früh aufgehört", "passt noch" in l.text(".ki-meldung p"))
            z = l.g.locator(f'[data-r="{r}"]')
            z.focus()
            z.press("Enter")
        l.klick("[data-fertig]")
        l.ziel(i + 1)


def h2_5(l):
    R = l.js("const s = THEMEN.i273.kapitel[1].schritte[4]; return s.daten.patienten ? 1 : 0")
    pr(l.wo + ": vier Hunde", R)
    regeln = [
        ("Sand in der Nase", "niest Funken", "Filter ist verstopft"),
        ("Filter ist verstopft", "", "aussaugen"),
        ("bellt Französisch", "", "falsche Sprache"),
        ("falsche Sprache", "", "neu starten"),
        ("Ohren hängen schief", "", "festziehen"),
    ]

    def waehle(feld, teil):
        o = feld.locator("option")
        T = [t for t in o.all_inner_texts() if teil and teil in t]
        feld.select_option(label=T[0] if T else o.first.inner_text())

    l.klick("[data-teste]")
    l.ziel(1, False)
    for i, r in enumerate(regeln):
        if i:
            l.klick("[data-neu]")
        for j, teil in enumerate(r):
            waehle(l.g.locator(f'.ki-regelbau li[data-i="{i}"] select').nth(j), teil)
    l.klick("[data-teste]")
    l.ziel(1)
    l.ziel(2)


def h2_8(l):
    felder = lambda i: l.g.locator(f'.ki-regelbau li[data-i="{i}"] input')
    n = l.js("return w.regeln.length")
    for i in range(n, 5):
        l.klick("[data-neu]")
        felder(i).nth(0).fill(f"Bedingung {i}")
        felder(i).nth(2).fill(f"<b>Schluss {i}</b>")
        felder(i).nth(2).press("Tab")
    l.ziel(1)
    l.g.locator(".ki-ankreuzen label", has_text="Bedingung 4").click()
    pr(
        l.wo + ": Schluss",
        "Schluss 4" in l.text(".ki-schluss") and not l.g.locator(".ki-schluss b").count(),
        l.text(".ki-schluss"),
    )
    l.antworte(2)


# ---------- Kapitel 3: vorausrechnen ----------
def h3_2(l):
    for _ in range(40):
        l.partie(abwechslung=0.4)
        if not l.offen():
            return
        l.naechste()


def h3_3(l):
    for n in range(3):
        pr(f"{l.wo}: Partie {n + 1} verloren", not l.partie())
        if n < 2:
            l.naechste()
    l.ziel(1)
    pr(
        l.wo + ": so viele Stellungen",
        re.search(r"Angesehen: \d+ Stellung", l.text(".ki-karte")) or l.js("return w.gespielt") == 3,
    )
    l.antworte(2)


def h3_6(l):
    for t in (1, 2):
        l.regler('[aria-label="Rechentiefe"]', t)
        for _ in range(12):
            if l.partie(t):
                break
            l.naechste()
        l.naechste()
    l.ziel(1)
    l.regler('[aria-label="Rechentiefe"]', 7)
    pr(l.wo + ": bis zum Ende nicht zu schlagen", not l.partie(0))
    l.ziel(2)
    l.antworte(3)


def h3_8(l):
    pr(l.wo + ": bei gutem Spiel gewonnen", l.partie(0))
    l.ziel(1)


# ---------- Kapitel 4: Leckerli ----------
def h4_2(l):
    for n in range(80):
        gewonnen = l.partie()
        k = l.g.locator(".ki-karte .ki-haupt")
        if not n:
            pr(
                l.wo + ": der Knopf nennt das Leckerli",
                "Leckerli" in k.inner_text() or "Weiter" in k.inner_text(),
                k.inner_text(),
            )
            pr(l.wo + ": wegnehmen oder dazulegen", ("wegnehmen" in k.inner_text()) == gewonnen, k.inner_text())
        k.click()
        if l.offen() == [3]:
            break
        l.naechste()
    l.ziel(1)
    l.ziel(2)
    l.knopf("Alle Näpfe ansehen")
    pr(l.wo + ": Regal", l.g.locator(".ki-regal figure").count() > 2, l.g.locator(".ki-regal figure").count())
    l.knopf("Schließen")
    l.ziel(3)


def h4_4(l):
    l.knopf("200 Partien")
    l.ziel(1)
    l.antworte(2)
    l.knopf("Selbst gegen ihn spielen")
    for n in range(2):
        l.partie()
        if not n:
            l.naechste()
    l.ziel(3)


def h4_8(l):
    for r in ("beides", "lob", "strafe"):
        l.g.locator(".ki-regel").select_option(r)
        l.knopf("50 Partien")
        l.ziel(1, False)
        l.knopf("50 Partien")
    l.ziel(1)
    l.antworte(2)
    l.antworte(3)


# ---------- Kapitel 5: Stöckchen ----------
def zeige(l):
    l.knopf("Zeig, was du kannst!")
    return l.text(".ki-satz")


def h5_2(l):
    l.knopf("Ein Ausflug")
    l.antworte(1)
    l.knopf("20 Ausflüge")
    l.ziel(2, False)
    l.knopf("20 Ausflüge")
    l.ziel(2)
    for _ in range(8):
        if "8 Schritten" in zeige(l):
            break
        l.knopf("20 Ausflüge")
    l.ziel(3)
    l.klick('.ki-beet [data-i="1"]')
    pr(l.wo + ": Zettel", l.g.locator(".ki-zettel .ki-kreuz b").count() == 4)


def h5_4(l):
    for _ in range(12):
        l.knopf("20 Ausflüge")
        if "12 Schritten" in zeige(l):
            break
    l.ziel(1)
    l.regler('[data-r="neugier"]', 0)
    l.klick(".ki-gaertner")
    l.knopf("100 Ausflüge")
    pr(l.wo + ": ohne Neugier bleibt es beim Umweg", "12 Schritten" in zeige(l), l.text(".ki-satz"))
    l.ziel(2)
    l.ziel(3, False)
    l.regler('[data-r="neugier"]', 0.5)
    for _ in range(10):
        l.knopf("100 Ausflüge")
        if "4 Schritten" in zeige(l):
            break
    l.ziel(3)


def h5_5(l):
    l.knopf("100 Ausflüge")
    pr(l.wo + ": er kreist um die Wurst", "im Kreis" in zeige(l), l.text(".ki-satz"))
    l.antworte(1)
    for _ in range(3):
        l.klick('[data-l="W.-1"]')
    for _ in range(10):
        l.knopf("100 Ausflüge")
        if "Stöckchen geholt" in zeige(l):
            break
    l.ziel(2)


def h5_8(l):
    l.knopf("Garten bauen")
    l.klick('[data-p="#"]')
    l.klick('.ki-beet [data-i="1"]')
    l.klick('[data-p="P"]')
    l.klick('.ki-beet [data-i="8"]')
    l.knopf("Lernen")
    for _ in range(12):
        l.knopf("100 Ausflüge")
        if "Stöckchen geholt" in zeige(l):
            break
    l.ziel(1)
    for n in l.offen():
        l.antworte(n)


# ---------- Kapitel 6 und 7: Bäume ----------
def frage(l, pfad, text):
    l.klick(f'[data-gruppe="{pfad}"]')
    l.g.locator("[data-frage]", has_text=text).first.click()


def h6_4(l):
    frage(l, "", "Flecken?")
    l.ziel(1, False)
    l.klick('[data-weg=""]')
    frage(l, "", "Lange Beine?")
    for pfad in ("j", "n"):
        if l.g.locator(f'[data-gruppe="{pfad}"]').count():
            frage(l, pfad, "Halsband?")
    l.ziel(1)
    l.knopf("Testen")
    l.ziel(2)
    l.ziel(3)


def h6_8(l):
    # Ein Baum, der das Training schafft und im Test durchfällt
    frage(l, "", "Schlappohren?")
    frage(l, "j", "Flecken?")
    frage(l, "n", "Halsband?")
    l.knopf("Testen")
    for n in l.offen():
        if l.ziele[n - 1].get("frage") or l.ziele[n - 1].get("antwort"):
            l.antworte(n)
        else:
            l.ziel(n)


def h7_4(l):
    for _ in range(8):
        G = l.js('return [...el.querySelectorAll("[data-gruppe]")].map(k => k.dataset.gruppe)')
        if not G:
            break
        l.klick(f'[data-gruppe="{G[0]}"]')
        T = l.g.locator("[data-frage] em").all_inner_texts()
        F = [int(re.match(r"\d+", t)[0]) for t in T]
        l.g.locator("[data-frage]").nth(F.index(min(F))).click()
    l.ziel(1)
    l.ziel(2)


def h7_5(l):
    l.antworte(1)
    l.regler('[data-regler="tiefe"]', 3)
    l.ziel(2)
    pr(l.wo + ": Test 90 %", "90" in l.g.locator(".ki-balken", has_text="Test").inner_text())
    l.antworte(3)
    l.antworte(4)
    k = l.g.locator('[data-knoten=""]')
    k.focus()
    k.press("Enter")
    pr(l.wo + ": Knoten angeklickt", "Hier landen 200" in l.text(".ki-neben"), l.text(".ki-neben"))


def h7_8(l):
    l.knopf("Eigene Tabelle")
    zeilen = ["Regen\tTemperatur\tDraußen"] + [
        f"{'ja' if i % 3 == 0 else 'nein'}\t{10 + i}\t{'nein' if i % 3 == 0 else 'ja'}" for i in range(12)
    ]
    l.g.locator("textarea").fill("\n".join(zeilen[:5]))
    l.g.locator("textarea + * button, .ki-karte button").first.click()
    l.ziel(1, False)
    if not l.g.locator("textarea").count():
        l.knopf("Eigene Tabelle")
    l.g.locator("textarea").fill("\n".join(zeilen))
    l.g.locator(".ki-karte .ki-haupt").first.click()
    l.ziel(1)
    for n in l.offen():
        l.antworte(n)


# ---------- Kapitel 8: Güte ----------
def h8_2(l):
    for t in (0, 2, 4, 6, 10):
        l.regler('[data-regler="tiefe"]', t)
    l.ziel(1)
    pr(l.wo + ": Kurve", l.g.locator(".ki-kurve path").count() >= 2)
    l.regler('[data-regler="tiefe"]', 3)
    l.antworte(2)
    l.antworte(3)


def h8_7(l):
    for i in (0, 1, 2, 3, 4, 5):
        l.regler('[data-regler="menge"]', i)
    l.ziel(1)
    l.antworte(2)
    l.antworte(3)


# ---------- Kapitel 9 und 10: Bilder ----------
FORM = {
    "knochen": [
        [
            (0.25, 0.42),
            (0.18, 0.35),
            (0.12, 0.43),
            (0.18, 0.5),
            (0.12, 0.57),
            (0.18, 0.65),
            (0.25, 0.58),
            (0.75, 0.58),
            (0.82, 0.65),
            (0.88, 0.57),
            (0.82, 0.5),
            (0.88, 0.43),
            (0.82, 0.35),
            (0.75, 0.42),
            (0.25, 0.42),
        ]
    ],
    "ball": [
        [
            (0.5, 0.15),
            (0.75, 0.25),
            (0.85, 0.5),
            (0.75, 0.75),
            (0.5, 0.85),
            (0.25, 0.75),
            (0.15, 0.5),
            (0.25, 0.25),
            (0.5, 0.15),
        ],
        [(0.18, 0.4), (0.5, 0.5), (0.82, 0.4)],
    ],
    "ei": [
        [
            (0.5, 0.3),
            (0.8, 0.35),
            (0.9, 0.5),
            (0.8, 0.65),
            (0.5, 0.7),
            (0.2, 0.65),
            (0.1, 0.5),
            (0.2, 0.35),
            (0.5, 0.3),
        ],
    ],
    "kreuz": [[(0.2, 0.2), (0.8, 0.8)], [(0.8, 0.2), (0.2, 0.8)]],
    "haus": [
        [(0.2, 0.85), (0.2, 0.45), (0.5, 0.15), (0.8, 0.45), (0.8, 0.85), (0.2, 0.85)],
        [(0.45, 0.85), (0.45, 0.6), (0.58, 0.6), (0.58, 0.85)],
    ],
}


def male(l, form, um=(0, 0), k=1.0):
    r = l.g.locator(".ki-leinwand").bounding_box()
    for zug in FORM[form]:
        P = [
            (r["x"] + r["width"] * (0.5 + (a - 0.5) * k + um[0]), r["y"] + r["height"] * (0.5 + (b - 0.5) * k + um[1]))
            for a, b in zug
        ]
        l.s.mouse.move(*P[0])
        l.s.mouse.down()
        for p in P[1:]:
            l.s.mouse.move(*p, steps=4)
        l.s.mouse.up()


def h9_2(l):
    l.knopf("Knochen")
    pr(l.wo + ": leeres Blatt", "Mal zuerst" in l.text(".ki-meldung p"))
    for i in range(3):
        male(l, "knochen", (0.02 * i - 0.02, 0.03 * i - 0.03), 1 - 0.08 * i)
        l.klick('.ki-etiketten [data-klasse="0"]')
        male(l, "ball", (0.03 - 0.03 * i, 0.02 * i - 0.02), 1 - 0.1 * i)
        l.klick('.ki-etiketten [data-klasse="1"]')
    l.knopf("2 Trainieren")
    pr(l.wo + ": zu wenig Bilder", "Zu wenig" in l.text(".ki-meldung p"))
    l.knopf("Fünf Beispiele von Lea")
    l.s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki').w.zahl('Ball') == 8")
    l.knopf("2 Trainieren")
    l.ziel(1)
    for form in ("knochen", "ball"):
        male(l, form, (0.01, -0.01), 0.95)
        l.s.wait_for_timeout(250)
        pr(f"{l.wo}: erkennt {form}", form in l.text(".ki-urteil p").lower(), l.text(".ki-urteil p"))
        l.knopf("Leeren")
    l.ziel(2)
    male(l, "haus")
    l.s.wait_for_timeout(250)
    l.antworte(3)


def beschrifte(l, klassen):
    """Alle Bilder des Albums beschriften. Was falsch ist, verrät die Meldung, dann wird es gelöscht und richtig abgelegt"""
    falsch = 0
    while l.g.locator(".ki-etiketten").count():
        n = l.js("return w.weg.length")
        l.klick('.ki-etiketten [data-klasse="0"]')
        l.s.wait_for_function("n => document.querySelector('.folie:not([hidden]) .ki').w.weg.length > n", arg=n)
        l.s.wait_for_timeout(20)
        m = l.g.locator(".ki-meldung:not([hidden]) p")
        if m.count() and "Das war ein" in m.inner_text():
            falsch += 1
            name = re.search(r"Das war ein (\w+)", m.inner_text())[1]
            l.g.locator(".ki-klasse").first.locator("[data-loesch]").last.click()
            l.klick(f'.ki-etiketten [data-klasse="{klassen.index(name)}"]')
            l.s.wait_for_function("n => document.querySelector('.folie:not([hidden]) .ki').w.weg.length > n", arg=n)
            l.s.wait_for_timeout(20)
    return falsch


def h9_3(l):
    pr(l.wo + ": falsche Etiketten fallen auf", beschrifte(l, ["Dackel", "Pudel", "Mops"]) == 12)
    l.ziel(1)
    pr(l.wo + ": je sechs", l.js("return w.klassen.map(k => k.bilder.length)") == [6, 6, 6])
    l.knopf("2 Trainieren")
    l.knopf("Nächstes Bild")
    l.s.wait_for_timeout(200)
    pr(l.wo + ": ein Bild angesehen", re.search("Ich sehe|Vielleicht", l.text(".ki-urteil p")), l.text(".ki-urteil p"))
    l.knopf("Alle 12 testen")
    l.s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki').w.laeufe.length")
    l.ziel(2)


def h9_5(l):
    # Die Kamera ist hier ein bewegtes Testbild von Chromium
    l.knopf("Stift")
    pr(l.wo + ": erst einschalten", "Kamera ein" in l.text(".ki-meldung p"))
    l.knopf("Kamera einschalten")
    l.s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki video')?.videoWidth > 0")
    for _ in range(8):
        l.klick('.ki-etiketten [data-klasse="0"]')
        l.s.wait_for_timeout(120)
    pr(l.wo + ": acht Fotos", l.js("return w.klassen[0].bilder.length") == 8)
    l.g.locator('[data-name="1"]').fill("Haus <i>")
    l.g.locator('[data-name="1"]').press("Tab")
    pr(
        l.wo + ": Kamera aus nach dem Umbau",
        not l.js("return [...el.querySelectorAll('video')].some(v => v.srcObject?.active)"),
    )
    l.knopf("Malen")
    for i in range(8):
        male(l, "haus", (0.02 * (i % 3) - 0.02, 0), 1 - 0.04 * i)
        l.klick('.ki-etiketten [data-klasse="1"]')
    l.ziel(1)
    l.knopf("2 Trainieren")
    male(l, "haus", (0.01, 0), 0.9)
    l.s.wait_for_timeout(250)
    pr(l.wo + ": Name bleibt Text", l.text(".ki-urteil p").count("Haus <i>") == 1, l.text(".ki-urteil p"))
    l.knopf("Kamera")
    l.knopf("Kamera einschalten")
    l.s.wait_for_timeout(1200)
    l.ziel(2)
    l.antworte(3)


def h9_7(l):
    l.knopf("Fünf Beispiele von Lea")
    l.s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki').w.zahl('Wurst') == 5")
    l.knopf("2 Trainieren")
    l.ziel(1)
    # Was der Tipp vorschlägt, soll spätestens nach ein paar Versuchen klappen
    for i in range(12):
        male(l, ("ei", "kreuz")[i % 2], (0.02 * (i % 4) - 0.03, 0), 1 - 0.06 * (i % 5))
        l.s.wait_for_timeout(120)
        if not l.offen():
            break
        l.knopf("Leeren")
    l.ziel(2)


def teste_album(l, name, n):
    l.knopf(name)
    vorher = l.js("return w.laeufe.length")
    l.knopf(f"Alle {n} testen")
    l.s.wait_for_function("n => document.querySelector('.folie:not([hidden]) .ki').w.laeufe.length > n", arg=vorher)
    return l.js("return w.laeufe.at(-1).richtig")


def h10_2(l):
    l.knopf("Lea beschriftet alle")
    l.s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki').w.weg.length == 12")
    l.knopf("2 Trainieren")
    l.ziel(1)
    pr(l.wo + ": wie im Album alles richtig", teste_album(l, "Wie im Album", 8) == 8)
    pr(l.wo + ": an anderen Orten fast alles falsch", teste_album(l, "Andere Orte", 8) <= 1)
    l.ziel(2)
    l.knopf("Einzeln ansehen")
    l.s.wait_for_timeout(200)
    l.knopf("Worauf achtest du?")
    pr(l.wo + ": Wärmebild", l.g.locator(".ki-waerme").count() == 1)
    l.ziel(3)
    l.antworte(4)
    l.knopf("1 Sammeln")
    l.knopf("Neues Album")
    l.knopf("Lea beschriftet alle")
    l.s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki').w.weg.length == 22")
    l.knopf("2 Trainieren")
    pr(l.wo + ": mit gemischtem Album klappt es", teste_album(l, "Andere Orte", 8) >= 7)
    l.ziel(5)


def h10_4(l):
    l.antworte(1)
    l.g.locator("label", has_text="Beine").click()
    l.antworte(2)
    l.ziel(3, False)
    l.g.locator("label", has_text="Körbchen").click()
    l.ziel(3)
    l.g.locator("label", has_text="Beine").click()
    l.g.locator("label", has_text="Körbchen").click()
    l.knopf("fairer Prüfung")
    l.ziel(4)


# ---------- Kapitel 11: Gruppen ----------
def ziehe(l, k, x, y):
    """Napf k auf die Stelle (x, y) im Diagramm ziehen"""
    r = l.g.locator(".ki-wiese svg").bounding_box()
    n = l.g.locator(f'[data-napf="{k}"]').bounding_box()
    m = r["width"] / 562
    l.s.mouse.move(n["x"] + n["width"] / 2, n["y"] + n["height"] / 2)
    l.s.mouse.down()
    l.s.mouse.move(r["x"] + (46 + 50 * x) * m, r["y"] + (12 + 50 * (10 - y)) * m, steps=6)
    l.s.mouse.up()


def h11_2(l):
    for k, (x, y) in enumerate(((5, 2.2), (2.1, 8), (7.9, 7.2))):
        ziehe(l, k, x, y)
    l.ziel(1)
    l.antworte(2)
    n = l.g.locator('[data-napf="0"]')
    n.focus()
    vorher = l.js("return w.naepfe[0][0]")
    l.s.keyboard.press("ArrowLeft")
    pr(l.wo + ": auch mit Pfeiltasten", l.js("return w.naepfe[0][0]") < vorher)


def h11_3(l):
    for _ in range(40):
        k = l.g.locator('[data-tun="zuordnen"]:not([disabled]), [data-tun="schieben"]:not([disabled])')
        if not k.count():
            break
        k.first.click()
    l.ziel(1)
    for _ in range(3):
        l.knopf("Näpfe neu werfen")
        l.knopf("Bis nichts mehr passiert")
    l.ziel(2)
    l.antworte(3)


def h11_5(l):
    for k in range(1, 7):
        l.regler('[aria-label="Zahl der Näpfe"]', k)
        l.knopf("Bis nichts mehr passiert")
    l.ziel(1)
    l.antworte(2)


def h11_6(l):
    for _ in range(40):
        l.knopf("Bis nichts mehr passiert")
        if l.js("return w.summe") < 38:
            break
        l.knopf("Näpfe neu werfen")
    M = l.js("return w.naepfe")
    for k, (x, y) in enumerate(M):
        name = ("Filmstar" if y > 5 else "Stammgast") if x > 5 else ("Nur vor Festen" if y > 5 else "Kommt selten")
        o = l.g.locator(f'[data-gruppe="{k}"]')
        t = next(t for t in o.locator("option").all_inner_texts() if t.startswith(name))
        if not k:
            l.ziel(1, False)
        o.select_option(label=t)
    l.ziel(1)


def h11_10(l):
    for k in (2, 4, 12):
        l.regler('[aria-label="Zahl der Farben"]', k)
    l.ziel(1)
    l.antworte(2)


# ---------- Kapitel 12: Neuronen ----------
def dreh(l, soll):
    """Gewichte und Schwelle mit − und + einstellen: {"0": 1, "1": 1, "s": 2}"""
    for k, ziel in soll.items():
        for _ in range(20):
            ist = l.js("const S = w.staende[w.aufgabe]; return a == 's' ? S.schwelle : S.gewichte[+a]", k)
            if ist == ziel:
                break
            l.klick(f'[data-k="{k}.{1 if ist < ziel else -1}"]')


def h12_2(l):
    for i, (a, b, s) in enumerate(((1, 1, 2), (1, 1, 1), (2, -2, 1))):
        l.klick(f'[data-a="{i}"]')
        l.ziel(i + 1, False)
        dreh(l, {"0": a, "1": b, "s": s})
        l.ziel(i + 1)
    l.klick("[data-e]")


def h12_4(l):
    dreh(l, {"0": 1, "1": 1, "s": 1})
    pr(l.wo + ": drei von vier", "3 von 4" in l.text(".ki-kopf"), l.text(".ki-kopf"))
    l.antworte(1)
    l.knopf("Mit Helfern")
    dreh(l, {"0": 2, "1": -3, "s": 1})
    l.ziel(2)


def lerne(l, form, bis=600):
    """Lernen, bis die Form geschafft ist. Mit ruhigem Bildschirm läuft das in Schüben"""
    for _ in range(40):
        if l.js("return !!w.geschafft[a]", form) or l.js("return w.runden") > bis:
            return
        k = l.g.locator('[data-tun="lauf"]')
        if k.inner_text() == "Lernen":
            k.click()
        l.s.wait_for_timeout(150)


def h12_5(l):
    lerne(l, "gerade")
    l.ziel(1)
    l.klick('[data-form="insel"]')
    for _ in range(3):
        l.klick('[data-n="0.1"]')
    lerne(l, "insel")
    l.antworte(2)
    l.klick('[data-form="ecken"]')
    for _ in range(4):
        lerne(l, "ecken")
        if l.js("return !!w.geschafft.ecken && !!w.geschafft.insel"):
            break
        l.knopf("Alles vergessen")
    l.ziel(3)


def h12_8(l):
    for _ in range(5):
        l.klick('[data-n="0.1"]')
    l.g.get_by_role("button", name="+ Schicht").click()
    while l.js("return w.netz[1]") < 8:
        l.klick('[data-n="1.1"]')
    for _ in range(6):
        lerne(l, "spirale", 1500)
        if l.js("return !!w.geschafft.spirale"):
            break
        l.knopf("Alles vergessen")
    l.ziel(1)
    l.antworte(2)


# ---------- Kapitel 13: Sprache ----------
def h13_2(l):
    sag = lambda t: (l.g.locator('form input[type="text"], .ki-eingabe input').last.fill(t), l.knopf("Senden"))
    sag("Servus!")
    pr(l.wo + ": Antwort nach Regel", "Bonjour" in l.g.locator(".ki-blasen .chat").last.inner_text())
    l.ziel(1, False)
    sag("Wie ist das Wetter auf dem Mars? <img src=x>")
    l.ziel(1)
    pr(l.wo + ": Eingabe bleibt Text", not l.g.locator(".ki-blasen img").count())
    sag("Ich bin gar nicht traurig.")
    l.antworte(2)
    l.knopf("Testfragen stellen")
    l.ziel(3, False)
    for wenn, dann in (("kostet, preis", "Der Kurs kostet 80 Euro."), ("beißt, kilian", "Nein, er ist lieb.")):
        l.g.get_by_role("button", name="+ Regel").click()
        li = l.g.locator(".ki-buch li").last
        li.locator("input").fill(wenn)
        li.locator("textarea").fill(dann)
        li.locator("textarea").press("Tab")
    l.knopf("Testfragen stellen")
    l.ziel(3)


def h13_3(l):
    l.regler('[data-r="kreativ"]', 0)
    S = set()
    for _ in range(3):
        l.klick('[data-anfang="Der Hund"]')
        l.knopf("Satz fertig schreiben")
        S.add(l.js("return w.saetze.at(-1).text"))
    pr(l.wo + ": dreimal derselbe Satz", len(S) == 1, S)
    l.antworte(1)
    l.regler('[data-r="gedaechtnis"]', 1)
    l.regler('[data-r="kreativ"]', 3)
    for _ in range(30):
        if 2 not in l.offen():
            break
        l.klick('[data-anfang="Die Katze"]')
        l.klick('[data-wort="0"]')  # einmal selbst wählen
        if l.g.get_by_role("button", name="Satz fertig schreiben").count():
            l.knopf("Satz fertig schreiben")
    l.ziel(2)
    l.antworte(3)
    l.knopf("Trainingstext")
    pr(l.wo + ": Trainingstext", "Kilian frisst nur Strom" in l.g.locator("textarea").input_value())


def h13_4(l):
    for i in range(14):
        if 1 not in l.offen():
            break
        l.g.locator("[data-anfang]").nth(i % 5).click()
        l.knopf("Satz fertig schreiben")
        neu = l.js("return w.saetze.at(-1).neu && !KI.ZUFALLSTREFFER.includes(w.saetze.at(-1).text)")
        if not i:
            l.klick(f'[data-urteil="{int(not neu)}"]')
            pr(l.wo + ": falsch geurteilt", "Leider nein" in l.text(".ki-meldung p"))
        else:
            l.klick(f'[data-urteil="{int(neu)}"]')
    l.ziel(1)
    l.antworte(2)


# ---------- Spiele ----------
class Spiel(Spielhand):
    ort = ORT if BILDER else None

    def sieb(self, n):
        D = self.d["dinge"]
        for i in range(n):
            t = self.g.locator(".kg-karte b").inner_text()
            soll = next(d[2] for d in D if re.sub("<[^>]+>", "", d[1]) == t)
            if i < 2:
                self.klick(f'.kg-kisten [data-k="{(soll + 1) % len(self.d["kisten"])}"]')
                self.nein()
            self.klick(f'.kg-kisten [data-k="{soll}"]')
            self.stand(i + 1)
            if i + 1 < n:
                self.weiter()

    def ki_sieb(self):
        self.sieb(len(self.d["dinge"]))

    def ki_zeitstrahl(self):
        K = {k[1]: k[0] for k in self.d["karten"]}
        for i in range(len(K)):
            jahr = K[self.g.locator(".kg-neue strong").inner_text()]
            J = [int(x) for x in self.g.locator(".kg-strahl li:not(.luecke) b").all_inner_texts()]
            p = sum(j < jahr for j in J)
            self.klick(f'.kg-strahl [data-p="{0 if p else len(J)}"]')
            self.nein()
            self.klick(f'.kg-strahl [data-p="{p}"]')
            self.stand(i + 1)

    def ki_spielbaum(self):
        def loese(b, t=0):
            """Reihenfolge der Antworten: Ebene für Ebene von unten"""
            if isinstance(b, str):
                return b, []
            U = [loese(x, t + 1) for x in b]
            wer = "k" if t % 2 else "h"
            s = wer if any(u[0] == wer for u in U) else ("h" if wer == "k" else "k")
            return s, [x for u in U for x in u[1]] + [(t, s)]

        R = self.d["runden"]
        for i, r in enumerate(R):
            A = [s for _, s in sorted(loese(r["baum"])[1], key=lambda x: -x[0])]
            for j, s in enumerate(A):
                if not j:
                    self.klick(f'[data-w="{"h" if s == "k" else "k"}"]')
                    self.nein()
                self.klick(f'[data-w="{s}"]')
            self.stand(i + 1)
            if i + 1 < len(R):
                self.weiter()

    def ki_beste_frage(self):
        R = self.d["runden"]
        for i, r in enumerate(R):
            self.g.locator(".kg-fragen section").first.wait_for()
            F = self.js(
                """r => { const T = KI.DATEN.wurst(), Z = T.zeilen.concat(T.test).filter(z => r.hunde.includes(z.name));
                return r.fragen.map(id => { const m = T.merkmale.find(x => x.id == id); return [true, false].reduce((s, a) => s + KI.Baum.fehler(Z.filter(z => (z[id] == m.ja) == a)), 0); }); }""",
                r,
            )
            pr(f"{self.wo}: genau eine beste Frage in Runde {i + 1}", F.count(min(F)) == 1, F)
            for j, f in enumerate(F):
                if not j:
                    self.klick(f'[data-f="0"] [data-n="{1 if f != 1 else 0}"]')
                    self.nein()
                self.klick(f'[data-f="{j}"] [data-n="{f}"]')
            self.bild()
            self.klick(f'[data-nimm="{F.index(max(F))}"]')
            self.nein("schlechtere Frage")
            self.klick(f'[data-nimm="{F.index(min(F))}"]')
            self.stand(i + 1)
            if i + 1 < len(R):
                self.weiter()

    def ki_vier_felder(self):
        K = self.d["koffer"]
        for i, (a, b) in enumerate(K):
            if not i:
                self.klick(f'[data-f="{1 - a}{b}"]')
                self.nein()
            self.klick(f'[data-f="{a}{b}"]')
            self.stand(i + 1)
        rp = sum(a and b for a, b in K)
        rn = sum(not a and not b for a, b in K)
        wurst, bellt = sum(b for _, b in K), sum(a for a, _ in K)
        for j, soll in enumerate((f"{rp + rn}/{len(K)}", f"{rp}/{wurst}", f"{rp}/{bellt}")):
            W = self.g.locator(".kg-bruch [data-b]")
            W.nth(next(i for i in range(W.count()) if W.nth(i).get_attribute("data-b") != soll)).click()
            self.nein(soll)
            self.klick(f'.kg-bruch [data-b="{soll}"]')
            if j < 2:
                self.weiter()

    def ki_blase(self):
        for i in range(60):
            if self.g.locator(".sp-stand .ja").count():
                break
            k = self.g.locator('.kg-videos [data-t="4"]')
            (k if k.count() else self.g.locator(".kg-videos [data-t]")).first.click()
        self.stand(1)
        self.bild()
        for i in (0, 1, 2, 3, 5):
            if self.g.locator(".sp-stand .ja").count() == 2:
                break
            self.klick(f'.kg-suche [data-s="{i}"]')
        self.stand(2)
        self.klick('.kg-warum [data-g="0"]')
        self.nein()
        self.klick('.kg-warum [data-g="1"]')

    def ki_turing(self):
        R = self.d["runden"]
        for i, r in enumerate(R):
            self.klick(f'.kg-wer [data-w="{"lea" if r["wer"] != "lea" else "chat"}"]')
            self.nein()
            self.klick(f'.kg-wer [data-w="{r["wer"]}"]')
            self.stand(i + 1)
            if i + 1 < len(R):
                self.weiter()

    def ki_waage(self):
        F = self.d["faelle"]
        for i, f in enumerate(F):
            K = {k[0]: k[1] for k in f["karten"]}
            for j in range(len(K)):
                soll = K[self.g.locator(".kg-argument b").inner_text()]
                if not j:
                    self.klick(f'[data-h="{"c" if soll == "r" else "r"}"]')
                    self.nein()
                self.klick(f'[data-h="{soll}"]')
            if i == 1:
                self.bild()
            self.klick(f'[data-u="{i % 3}"]')
            self.stand(i + 1)
        pr(self.wo + ": Urteile stehen da", self.g.locator(".kg-urteile li").count() == len(F))

    def zeigdrauf(self):
        F = self.d["fragen"]
        for i, (_, was, _satz) in enumerate(F):
            self.klick(f'[data-p]:not([data-p~="{was}"])')
            self.nein("woandershin gezeigt")
            self.klick(f'[data-p~="{was}"]')
            self.stand(i + 1)
            if i + 1 < len(F):
                self.weiter()

    def reihe(self):
        D = self.d["dinge"]
        for i in [1, 0, *range(2, len(D))]:
            self.klick(f'.re-vorrat [data-i="{i}"]')
        pr(f"{self.wo}: falsche Reihenfolge", "falsch" in self.satz(), self.satz())
        for p in (0, 1):
            self.klick(f'.re-plaetze [data-p="{p}"]')
        for i in (0, 1):
            self.klick(f'.re-vorrat [data-i="{i}"]')

    def __getattr__(self, name):
        if "-" in name:
            return getattr(self, name.replace("-", "_"))
        raise AttributeError(name)


# ---------- Seite ki-labor.html ----------
def frei(s, u):
    wo = "KI-Labor ohne Aufgabe"
    w = lambda t: s.evaluate(f"(() => {{ const el = document.querySelector('.ki'), w = el.w; return {t} }})()")
    datei = lambda p: s.locator('.kilab-auf input[type="file"]').set_input_files(p)
    s.goto("about:blank")
    s.goto(u)
    L = s.locator(".kilab-wahl button")
    pr(wo + ": acht Programme", L.count() == 8)
    for i in range(8):
        L.nth(i).click()
        s.wait_for_function("document.querySelector('.ki')?.w")
        arten = s.locator(".kilab-arten button").count() or 1
        for j in range(arten):
            if arten > 1:
                s.locator(".kilab-arten button").nth(j).click()
                s.wait_for_function("document.querySelector('.ki')?.w")
            s.wait_for_timeout(120)
            name = L.nth(i).inner_text() + f" {j + 1}"
            pr(
                f"{wo}: {name} passt auf den Bildschirm",
                s.evaluate("document.documentElement.scrollHeight <= innerHeight + 1"),
            )
            if BILDER:
                s.screenshot(path=f"{ORT}/frei-{i + 1}-{j + 1}.png")
    # Bauernschach auf einem anderen Brett
    L.nth(0).click()
    s.wait_for_timeout(200)
    s.locator(".ki-gegnerwahl").select_option("professor")
    s.locator(".ki-brettwahl").select_option("4x4")
    pr(wo + ": Brett 4 × 4", s.locator(".ki-brett [data-i]").count() == 16)
    # Bilderkenner speichern, Seite neu laden, öffnen
    s.goto("about:blank")
    s.goto(u + "#auge")
    s.wait_for_function("document.querySelector('.ki')?.w")
    s.evaluate(
        "async () => { const w = document.querySelector('.ki').w; for (let i = 1; i < 5; i++) { await w.sammle('Klasse 1', KI.Auge.kritzel('stern', KI.wuerfel(i))); await w.sammle('Klasse 2', KI.Auge.kritzel('haus', KI.wuerfel(i))); } }"
    )
    with s.expect_download() as d:
        s.locator('[data-d="sichern"]').click()
    d.value.save_as(ORT + "/bilder.json")
    pr(wo + ": Dateiname", d.value.suggested_filename == "ki-labor-bilderkenner.json", d.value.suggested_filename)
    s.goto("about:blank")
    s.goto(u + "#regeln")
    s.wait_for_function("document.querySelector('.ki')?.w")
    datei(ORT + "/bilder.json")
    s.wait_for_function("document.querySelector('.ki')?.w?.klassen?.[1].bilder.length == 4")
    pr(wo + ": Datei öffnet das richtige Programm", s.evaluate("location.hash") == "#auge")
    s.get_by_role("button", name="2 Trainieren").click()
    s.wait_for_timeout(200)
    s.evaluate("document.querySelector('.ki').w.schau(KI.Auge.kritzel('haus', KI.wuerfel(50)))")
    s.wait_for_timeout(200)
    pr(wo + ": lernt aus der Datei", w("w.gesehen.name") == "Klasse 2", w("w.gesehen"))
    # Ein anderes Programm und zurück: Der Stand bleibt
    L.nth(5).click()
    s.wait_for_timeout(200)
    L.nth(4).click()
    s.wait_for_function("document.querySelector('.ki')?.w?.klassen?.[1].bilder.length == 4")
    pr(wo + ": Stand bleibt beim Wechseln", w("w.klassen[0].bilder.length") == 4)
    # Regeln und Madame Chat
    for hash_, aendern, pruefe in (
        ("#regeln", "w.regeln.push({ wenn: ['x'], dann: 'y' }); el.labor.merke()", "w.regeln.length == 3"),
        ("#sprache-3", "w.regeln.push({ wenn: 'x', dann: 'y' }); el.labor.merke()", "w.regeln.length == 4"),
    ):
        s.goto("about:blank")
        s.goto(u + hash_)
        s.wait_for_function("document.querySelector('.ki')?.w")
        w(f"({aendern.replace('; ', ', ')})")
        with s.expect_download() as d:
            s.locator('[data-d="sichern"]').click()
        d.value.save_as(ORT + "/regeln.json")
        s.locator(".ki-vorn").click()
        datei(ORT + "/regeln.json")
        s.wait_for_timeout(300)
        pr(f"{wo}: {hash_} gespeichert und geöffnet", w(pruefe), w("w.regeln"))
    # Fremde und kaputte Dateien
    s.goto(u + "#auge")
    boese = {
        "kilabor": 1,
        "programm": "auge",
        "klassen": [
            {
                "name": "<img src=x onerror=boese=1>",
                "bilder": ["javascript:boese=1", "data:image/svg+xml,<svg onload='boese=1'/>"],
            },
            {"name": 7, "bilder": {}},
        ],
    }
    for name, inhalt in (("boese", json.dumps(boese)), ("unsinn", "{[")):
        open(f"{ORT}/{name}.json", "w").write(inhalt)
        datei(f"{ORT}/{name}.json")
        s.wait_for_timeout(400)
    pr(
        wo + ": nichts ausgeführt",
        s.evaluate("typeof boese") == "undefined" and not s.locator(".ki-rechts img").count(),
    )
    pr(wo + ": kaputte Datei", "nicht lesen" in s.locator(".ki-meldung").inner_text())
    pr(wo + ": nichts gespeichert", s.evaluate("localStorage.length") == 0)


with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"])
    c = b.new_context(
        viewport={"width": B, "height": H}, reduced_motion="reduce", permissions=["camera"], accept_downloads=True
    )
    s = c.new_page()
    fehler = []
    s.on("pageerror", lambda e: fehler.append(str(e) + str(e.stack)[:300]))
    s.on("console", lambda m: m.type == "error" and fehler.append(m.text))
    u = server() + "informatik.html"
    s.goto(u)
    if "texte" in TEILE:
        klagen = [x for x in angaben(s, "i273", SPIELE) if not x.endswith("nichts in Excel")] + s.evaluate(LABOR)
        pr("Angaben", not klagen, "\n  ".join(klagen))
        for k, n in s.evaluate("THEMEN.i273.kapitel.flatMap((k, i) => k.schritte.map((x, j) => [i + 1, j + 1]))"):
            if k in KAPITEL:
                s.evaluate("h => (location.hash = h)", f"#10-i-i273-{k}/{n}")
                s.wait_for_timeout(60)
                pr(f"{k}/{n}: keine Programmreste im Text", not s.evaluate(REST), s.evaluate(REST))
    L = s.evaluate(
        "THEMEN.i273.kapitel.flatMap((k, i) => k.schritte.flatMap((x, j) => x.art == 'ki' ? [{ k: i + 1, n: j + 1, titel: x.titel, programm: x.programm, ziele: x.ziele.map(z => ({ frage: z.frage, antwort: z.antwort })) }] : []))"
    )
    L = [x for x in L if x["k"] in KAPITEL]
    for teil in ("loesungen", "hand"):
        if teil not in TEILE:
            continue
        for x in L:
            if teil == "loesungen" and x["programm"] == "schach":
                continue  # Partien spielt der Teil „hand“
            wo = f"{x['k']}/{x['n']} {x['titel']}"
            s.goto("about:blank")
            s.goto(f"{u}#10-i-i273-{x['k']}/{x['n']}")
            s.wait_for_function("document.querySelector('.folie:not([hidden]) .ki')?.w")
            s.wait_for_timeout(120)
            l = Labor(s, wo, x["ziele"])
            pr(wo + ": am Anfang ist nichts erledigt", len(l.offen()) == len(x["ziele"]), l.offen())
            if teil == "loesungen":
                s.evaluate("document.querySelector('.folie:not([hidden]) .ki').loese(true)")
                s.wait_for_timeout(60)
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
        spiele(s, u + "#10-i-i273", "i273", KAPITEL, Spiel, fehler, ORT)
    if "frei" in TEILE:
        frei(s, u.replace("informatik.html", "ki-labor.html"))
    fehler = [f for f in fehler if "Unexpected token" not in f and "JSON" not in f]
    pr("keine Fehler im Browser", not fehler, fehler)
    b.close()
print(zahl["gut"], "gut,", zahl["schlecht"], "Fehler")
sys.exit(bool(zahl["schlecht"]))

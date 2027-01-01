"""Mathematik, Klasse 5, „Natürliche Zahlen“: spielt alle fertigen Kacheln durch, jede Aufgabe zuerst mit einem Fehler, dann
richtig. Dazu die Seekarte mit Inseln und Sternen, das Merken im Browser und Kacheln, an denen noch gebaut wird.
Bei jedem Zwischenstand wird geprüft, ob alles auf den Bildschirm passt. Die Rechnungen selbst prüft mathe-uebungen.js.

python3 tests/mathe-5-nat.py                  alles
python3 tests/mathe-5-nat.py 2 6              nur diese Kacheln (Nummer aus der Adresse, 6 ist 1.6 Runden)
python3 tests/mathe-5-nat.py 2 bilder         dazu Bilder von jedem Zwischenstand in /tmp/w/mathe5
python3 tests/mathe-5-nat.py 1024x690         anderer Bildschirm
"""

import json
import os
import re
import sys

from playwright.sync_api import sync_playwright

from seite import *

WAS = sys.argv[1:]
B, H = next((map(int, x.split("x")) for x in WAS if re.fullmatch(r"\d+x\d+", x)), (1366, 768))
NUR = [int(x) for x in WAS if x.isdigit()]
BILDER = "bilder" in WAS
ORT = "/tmp/w/mathe5/"
os.makedirs(ORT, exist_ok=True)
SEITE_M = "file://" + SEITE + "mathe.html"
F = ".folie:not([hidden]) "

# Passt der Zwischenstand? zoom ist die Verkleinerung durch folien.js, verglichen mit der vollen Größe
PASST = """was => {
  const gross = innerWidth >= 900 && innerHeight >= 520;
  const max = Math.min(1.45, Math.max(1, Math.min(innerWidth / 1366, innerHeight / 680)));
  const m = [];
  if (document.documentElement.scrollWidth > innerWidth) m.push("zu breit");
  if (gross) for (const [name, s] of [["Inhalt", ".feld"], ["Spalte links", ".seite"]]) {
    const e = document.querySelector(".folie:not([hidden]) " + s);
    const z = (+e.firstElementChild.style.zoom || 1) / max;
    if (e.scrollHeight > e.clientHeight + 1) m.push(`${name} ragt ${e.scrollHeight - e.clientHeight} px hinaus`);
    else if (z < (was == "Lösung" ? 0.74 : 0.79)) m.push(`${name} ist klein: ${z.toFixed(2)}`);
  }
  const t = document.querySelector(".folie:not([hidden])").innerText;
  const x = t.match(/undefined|NaN|\\[object|null/);
  if (x) m.push("Text enthält " + x[0]);
  return m;
}"""

# Antwortet auf die Aufgabe t im Element e. falsch: eine falsche Antwort geben
ANTWORTE = """([falsch]) => {
  const W = document.querySelector(".folie:not([hidden]) .ma-training");
  const t = W.aufgabe();
  const e = W.querySelector(".ma-antwort");
  const art = t.art || (t.w ? "wahl" : "zahl");
  const I = [...e.querySelectorAll("input")];
  const pruefe = () => e.querySelector("button[type=submit]").click();
  const d = falsch ? 1 : 0;
  if (art == "zahl") { I[0].value = t.a + d; pruefe(); }
  if (art == "zahlen") { I.forEach((i, j) => (i.value = t.felder[j][1] + (j ? 0 : d))); pruefe(); }
  if (art == "wahl") [...e.querySelectorAll(".ma-wahl button")].find((b, i) => (falsch ? i != t.a && !b.disabled : i == t.a)).click();
  if (art == "zeichen") [...e.querySelectorAll("[data-z]")].find(b => (falsch ? b.dataset.z != t.a && !b.disabled : b.dataset.z == t.a)).click();
  if (art == "mehrfach") {
    const K = [...e.querySelectorAll("[data-i]")];
    const soll = K.map((_, i) => t.a.includes(i) != (falsch && i == (t.a.length > 1 ? t.a[0] : K.length - 1)));
    K.forEach((b, i) => (b.getAttribute("aria-pressed") == "true") != soll[i] && b.click());
    pruefe();
  }
  if (art == "reihe") {
    const L = [...e.querySelectorAll("[data-n]")].sort((a, b) => a.dataset.n - b.dataset.n);
    (falsch ? L.reverse() : L).forEach(b => b.click());
  }
  if (art == "strahl") { e.griff.setze(falsch ? (t.a == t.s.bis ? t.s.von : t.s.bis) : t.a); pruefe(); }
  return (t.w || []).length;
}"""


class Hand:
    """Bedient die Seite und sammelt alles, was nicht stimmt"""

    def __init__(self, g):
        self.g = g
        self.fehler = []
        self.n = 0
        self.wo = ""

    def soll(self, ok, text):
        if not ok:
            self.fehler.append(f"{self.wo}: {text}")

    def schau(self, was=""):
        self.g.wait_for_timeout(60)
        for m in self.g.evaluate(PASST, was):
            self.fehler.append(f"{self.wo} {was}: {m}")
        self.n += 1
        if BILDER:
            self.g.screenshot(path=f"{ORT}{self.n:03d}-{re.sub(r'[^0-9a-z]+', '-', (self.wo + ' ' + was).lower())}.png")

    def oeffne(self, kachel, schritt):
        self.wo = f"{kachel}/{schritt}"
        self.g.goto("about:blank")
        self.g.goto(f"{SEITE_M}#5-nat-{kachel}/{schritt}")
        self.g.evaluate("document.fonts.ready")
        self.g.wait_for_timeout(150)

    def klick(self, s, i=0):
        self.g.locator(F + s).nth(i).click()

    def text(self, s):
        return self.g.locator(F + s).first.inner_text()

    def bereit(self):
        return self.g.evaluate("document.querySelector('.vor').classList.contains('bereit')")

    def zahl(self, *w):
        for i, n in enumerate(w):
            self.g.locator(F + ".ma-ort input").nth(i).fill(str(n))
        self.klick(".ma-ort button[type=submit]")

    def weiter(self):
        self.klick(".ma-weiter")


# ---------- Übungen ----------
def training(h, s):
    g = h.g
    h.schau("Anfang")
    h.soll(not h.bereit(), "schon gelöst")
    for stufe in range(3):
        g.locator(F + ".ma-stufen button").nth(stufe).click()
        # Zweimal falsch: erst Tipp, dann Lösung. Bei nur zwei Antworten kommt die Lösung gleich.
        for _ in range(3):
            zwei = g.evaluate(ANTWORTE, [True]) == 2
            if not zwei:
                h.soll("Noch nicht" in h.text(".ma-echo"), f"Stufe {stufe + 1}: kein Tipp")
                h.schau(f"Stufe {stufe + 1} Tipp")
                g.evaluate(ANTWORTE, [True])
            h.soll(re.search("So geht es|Darum", h.text(".ma-echo")), f"Stufe {stufe + 1}: keine Lösung")
            h.schau(f"Stufe {stufe + 1} Lösung")
            h.weiter()
        h.soll(g.locator(F + ".ma-bojen .an").count() == 0, "Boje nach falscher Antwort")
        # Hilfe: Tipp und Beispiel
        for _ in range(2):
            g.locator(F + ".hilfe").click()
            h.schau(f"Stufe {stufe + 1} Hilfe")
        g.locator(F + ".hilfe").click()
        for i in range(5):
            h.soll(stufe or not h.bereit(), "zu früh gelöst")
            g.evaluate(ANTWORTE, [False])
            h.soll(g.locator(F + ".ma-bojen .an").count() == i + 1, f"Stufe {stufe + 1}: Boje {i + 1} fehlt")
            if not i:
                h.schau(f"Stufe {stufe + 1} richtig")
            h.weiter()
        h.soll("geschafft" in h.text(".ma-aufgabe"), f"Stufe {stufe + 1}: kein Lob")
        h.soll(h.bereit(), "Pfeil nicht bereit")
        h.schau(f"Stufe {stufe + 1} geschafft")
    # Auch danach geht es weiter, und niemand verliert einen Stern
    h.klick("[data-m]")
    g.evaluate(ANTWORTE, [True])
    h.soll(g.evaluate("id => TRAINING.stand[id].join()", s["was"]) == "5,5,5", "Stern verloren")


def warm(h, s):
    for i in range(5):
        h.soll(not h.bereit(), "schon gelöst")
        h.g.evaluate(ANTWORTE, [i % 2 == 1])
        h.schau(f"Aufgabe {i + 1}")
        h.weiter()
    h.soll("3 von 5" in h.text(".ma-aufgabe"), "falsch gezählt")
    h.soll(h.bereit(), "Pfeil nicht bereit")
    h.schau("Ergebnis")


# ---------- Video und Hefteintrag ----------
def kino(h, s):
    h.schau("Anfang")
    h.klick(".film-los")
    h.soll(h.g.locator(F + "iframe").count() == 1, "kein Video")
    adresse = h.g.locator(F + "iframe").get_attribute("src")
    h.soll(s["film"][1] in adresse and ("start=" in adresse) == bool(s.get("von")), "falsche Adresse")
    h.soll(not h.g.locator(F + ".ma-kinofragen").is_visible(), "Fragen stören das Video")
    h.schau("Video")
    h.klick(".ma-zufragen")
    for i, (frage, antworten) in enumerate(s["fragen"]):
        h.soll(sum(a[0] == "*" for a in antworten) == 1, f"Frage {i + 1} braucht genau eine richtige Antwort")
        r = next(j for j, a in enumerate(antworten) if a[0] == "*")
        K = h.g.locator(F + ".ma-kinofrage").nth(i).locator("button")
        h.soll(not h.bereit(), "zu früh gelöst")
        K.nth(1 - r).click()
        h.schau(f"Frage {i + 1} falsch")
        K.nth(r).click()
    h.soll(h.bereit(), "Pfeil nicht bereit")
    h.schau("fertig")
    h.g.locator(".vor").click()
    h.soll(h.g.locator("iframe").count() == 0, "Video läuft weiter")


def heftseite(h, s):
    h.schau("Anfang")
    zeilen = h.g.locator(F + ".zl").count()
    h.klick("[data-z]")
    h.soll(h.g.locator(F + ".zl:not(.zu)").count() == 0, "nicht zugedeckt")
    for i in range(zeilen):
        h.klick("[data-z]")
        h.soll(h.g.locator(F + ".zl:not(.zu)").count() == i + 1, "Zeile fehlt")
    while h.g.locator(F + ".ma-luecke").count():
        h.soll(not h.bereit(), "zu früh gelöst")
        falsch = h.g.evaluate("""() => {
          const l = document.querySelector(".folie:not([hidden]) .ma-luecke");
          const K = [...l.querySelectorAll("button")];
          K.find(b => b.textContent != l.dataset.a).click();
          const ok = document.querySelector(".folie:not([hidden]) .antwort").textContent.includes("passt hier nicht");
          K.find(b => b.textContent == l.dataset.a).click();
          return ok;
        }""")
        h.soll(falsch, "falsches Wort nicht gemeldet")
    h.soll(h.bereit(), "Pfeil nicht bereit")
    h.schau("ausgefüllt")


def blatt(h, s):
    h.schau("Anfang")
    k = s["kontrolle"]
    eingabe = h.g.locator(F + "input")
    eingabe.fill("1")
    h.klick("form button")
    h.soll(not h.g.locator(F + ".loesung").is_visible(), "Lösung zu früh")
    eingabe.fill(k["code"])
    h.klick("form button")
    h.soll(h.g.locator(F + ".loesung").is_visible(), "Kontrollzahl geht nicht")
    h.schau("Lösung")


# ---------- Werkstätten ----------
def heftbreite(h, s):
    h.klick(".ma-wahl button", 0)
    h.soll("120 m" in h.text(".ma-sprech"), "Auflösung fehlt")
    h.schau("Vermutung")
    h.weiter()
    for liste, richtig in (([1, 10, 100, 10000], 1000), ([1, 5, 100, 1000], 20)):
        for w in liste:
            h.klick(f"[data-s='{w}']")
            h.soll(h.g.locator(F + ".ma-weiter").count() == 0, f"Einteilung {w} zählt")
            h.schau(f"Einteilung {w}")
        h.klick(f"[data-s='{richtig}']")
        h.soll(h.g.locator(F + ".ma-karo .weg").count() == 0, "etwas fehlt im Heft")
        h.schau(f"Einteilung {richtig}")
        h.weiter()
    h.klick(".ma-wahl button", 1)
    h.schau("Frage falsch")
    h.klick(".ma-wahl button", 0)


def lupe(h, s):
    def tippe(anteil):
        h.g.locator(F + ".ma-lupe svg").scroll_into_view_if_needed()
        r = h.g.locator(F + ".ma-lupe svg").bounding_box()
        T = h.g.evaluate("s => [...document.querySelectorAll(s)].map(t => +t.getAttribute('x'))", F + ".ma-lupe text")
        w = h.g.evaluate("s => document.querySelector(s).viewBox.baseVal.width", F + ".ma-lupe svg")
        h.g.mouse.click(r["x"] + r["width"] * (T[0] + (T[-1] - T[0]) * anteil) / w, r["y"] + r["height"] * 0.55)

    for runde in range(3):
        ziel = re.sub(r"\D", "", h.text(".ma-ef"))
        tippe(0.95 if ziel[0] != "9" else 0.05)  # falscher Abschnitt: wird gemeldet, und es geht zurück
        h.soll("zurück" in h.text(".ma-ansage"), "falscher Abschnitt nicht gemeldet")
        h.klick("[data-z]")
        for i, c in enumerate(ziel):
            tippe((int(c) + (0 if i == len(ziel) - 1 else 0.5)) / 10)
            h.schau(f"{ziel} Ziffer {i + 1}")
        h.weiter()


def packen(h, s):
    h.klick(".ma-ort button[type=submit]")
    h.soll("Vermutung" in h.text(".ma-echo"), "leeres Feld nicht gemeldet")
    h.zahl(150)
    h.weiter()
    h.schau("Haufen")
    for _ in range(2):
        h.klick("[data-p]")
    h.klick("[data-alle]")
    h.schau("Beutel")
    for _ in range(2):
        h.klick("[data-p]")
    h.soll([h.g.locator(F + x).count() for x in (".kisten img", ".beutel img", ".haufen i")] == [2, 3, 4], "falsch gepackt")
    h.schau("gepackt")
    h.weiter()
    for falsch, richtig in ((9, 234), (35, 305), (100, 1000)):
        h.zahl(falsch)
        h.soll(h.g.locator(F + ".ma-hinweis.falsch").count() == 1, f"{falsch} zählt als richtig")
        h.schau(f"{falsch} falsch")
        h.zahl(richtig)
        h.schau(f"{richtig} richtig")
        if richtig != 1000:
            h.weiter()


def karten(h, s):
    def lege(n):
        for c in str(n):
            h.g.locator(F + ".ma-karten:not(.ablage) button:not(:disabled)", has_text=c).first.click()
        h.klick(".pr")

    for falsch, richtig in (("97340", "97430"), ("03479", "30479"), ("40379", "39740")):
        lege(falsch)
        h.soll(h.g.locator(F + ".ma-hinweis.falsch").count() == 1, f"{falsch} zählt als richtig")
        h.schau(f"{falsch} falsch")
        h.klick("[data-neu]")
        lege(richtig)
        h.schau(f"{richtig} richtig")
        h.weiter()


def kipp(h, s):
    h.zahl(4600)
    h.weiter()
    h.schau("Strahl")
    for w, tafel in ((4490, "4000"), (4500, "?"), (4510, "5000")):
        h.g.evaluate("""([s, w]) => {
          const svg = document.querySelector(s), r = svg.getBoundingClientRect(), W = svg.viewBox.baseVal.width;
          const x = r.left + r.width * (34 + ((w - 4000) / 1000) * (W - 78)) / W;
          for (const t of ["pointerdown", "pointerup"]) svg.dispatchEvent(new PointerEvent(t, { clientX: x, clientY: r.top + 30, bubbles: true, pointerId: 1 }));
        }""", [F + ".zieht", w])
        h.soll(tafel in h.text(".ma-schild"), f"Tafel bei {w} falsch")
        h.schau(f"Fähnchen {w}")
    h.zahl(4501)
    h.schau("4501 falsch")
    h.zahl(4500)
    h.weiter()
    h.zahl(475, 80500)
    h.schau("80500 falsch")
    h.zahl(475, 85000)
    h.schau("85000 richtig")
    h.weiter()
    h.klick(".ma-wahl button", 1)
    h.schau("Frage falsch")
    h.klick(".ma-wahl button", 0)


def kette(h, s):
    for i, t in enumerate(s["kette"]):
        if "w" in t:
            h.klick(".ma-wahl button", (t["a"] + 1) % 3)
        else:
            h.zahl(t["a"] + 1)
        h.soll(h.g.locator(F + ".ma-hinweis.falsch").count() == 1, f"Aufgabe {i + 1}: Fehler zählt als richtig")
        h.schau(f"Aufgabe {i + 1} falsch")
        if "w" in t:
            h.klick(".ma-wahl button", t["a"])
        else:
            h.zahl(t["a"])
        h.schau(f"Aufgabe {i + 1} richtig")
        h.weiter()


def entdecken(h, s):
    h.schau("Anfang")
    h.soll(not h.bereit(), "schon gelöst")
    h.g.locator(F + ".hilfe").click()
    h.schau("Hilfe")
    globals()[s["was"]](h, s)
    h.soll(h.bereit(), "Pfeil nicht bereit")
    h.schau("Ende")


# ---------- Übersicht, Sterne, Merken ----------
def karte(h):
    g = h.g
    h.wo = "Karte"
    g.goto("about:blank")
    g.goto(SEITE_M + "#5-nat")
    g.evaluate("localStorage.clear()")
    g.reload()
    K = g.evaluate("THEMEN.nat.kapitel.map(k => ({ titel: k.titel, leer: !k.schritte.length }))")
    h.soll(len(K) == 41, f"{len(K)} Kacheln statt 41")
    h.soll(g.evaluate("THEMEN.nat.kapitel.reduce((n, k) => n + k.lehrer.std, 0)") == 50, "nicht 50 Stunden")
    h.soll(g.locator(".nr").inner_text() == "Lernbereich 1", "Zeile über der Überschrift")
    gesehen = []
    for i in range(7):
        g.locator("[data-insel]").nth(i).click()
        T = g.locator(".themen li:visible h3").all_inner_texts()
        h.soll(all(t.startswith(f"{i + 1}.") for t in T), f"Insel {i + 1} zeigt falsche Kacheln")
        gesehen += T
        h.soll(f"{len(T)} Kachel" in g.locator(".mr-hier").inner_text(), f"Insel {i + 1}: Zahl der Kacheln")
    h.soll(gesehen == [k["titel"] for k in K], "Kacheln fehlen")
    h.soll(g.locator(".themen .bald").count() == sum(k["leer"] for k in K), "offene Kacheln ohne Inhalt")
    for i, k in enumerate(K):
        g.goto("about:blank")
        g.goto(f"{SEITE_M}#5-nat-{i + 1}")
        h.soll(g.locator(".folie").count() == 0 if k["leer"] else g.locator(".folie").count() > 2, f"{k['titel']} öffnet falsch")
        if not k["leer"]:
            g.locator(".zaehl").count()
            g.evaluate("location.hash = location.hash.split('/')[0] + '/ende'")
            g.reload()
            L = g.evaluate("[...document.querySelectorAll('.folie:not([hidden]) .ziele a')].map(a => a.hash)")
            tot = [a for a in L if re.search(r"nat-(\d+)$", a) and K[int(a.rsplit("-", 1)[1]) - 1]["leer"]]
            h.soll(not tot, f"{k['titel']}: Link ins Leere {tot}")

    # Merken: ohne Häkchen bleibt nichts zurück, mit Häkchen alles
    def stern():
        g.goto("about:blank")
        g.goto(SEITE_M + "#5-nat-2/5")
        for _ in range(5):
            g.evaluate(ANTWORTE, [False])
            g.locator(F + ".ma-weiter").click()

    stern()
    h.soll(g.evaluate("localStorage.length") == 0, "ohne Häkchen gespeichert")
    g.goto("about:blank")
    g.goto(SEITE_M + "#5-nat")
    g.locator(".li-merk input").check()
    stern()
    g.goto("about:blank")
    g.goto(SEITE_M + "#5-nat")
    h.soll("★ 1 von 12" in g.locator(".themen li").nth(1).inner_text(), "Stern fehlt auf der Kachel")
    h.soll("★ 1" in g.locator(".mr-summe").inner_text(), "Stern fehlt in der Summe")
    d = json.loads(g.evaluate("localStorage.mathe5nat"))
    h.soll(d["stand"]["strahl-lesen"] == [5, 0, 0], f"falsch gemerkt: {d}")
    g.evaluate("localStorage.mathe5nat = JSON.stringify({ insel: 99, stand: { runden: [7, 'x', -2], boese: [1] } })")
    g.reload()
    h.soll("★ 1" in g.locator(".mr-summe").inner_text(), "kaputter Stand stört")
    g.locator(".li-merk input").uncheck()
    g.wait_for_timeout(50)
    h.soll(g.evaluate("localStorage.length") == 0, "nach dem Abwählen noch gespeichert: " + str(g.evaluate("Object.keys(localStorage)")))


def start(h, kachel, k):
    h.oeffne(kachel, "start")
    h.schau("Start")
    for i, art in enumerate(("kino", "heftseite", "training", "blatt")):
        h.oeffne(kachel, "start")
        h.klick(".mr-direkt button", i)
        nr = int(h.g.evaluate("location.hash.split('/')[1]"))
        h.soll(k["schritte"][nr - 1]["art"] == art, f"Sprung zu {art} landet bei Schritt {nr}")
    h.oeffne(kachel, "ende")
    h.schau("Ende")
    for i, s in enumerate(x for x in k["schritte"] if x["art"] == "training"):
        h.oeffne(kachel, "ende")
        h.klick(".mr-ende button", i)
        nr = int(h.g.evaluate("location.hash.split('/')[1]"))
        h.soll(k["schritte"][nr - 1].get("was") == s["was"], f"Stern-Knopf {i + 1} landet bei Schritt {nr}")


with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--allow-file-access-from-files"])
    g = b.new_page(viewport={"width": B, "height": H}, reduced_motion="reduce")
    g.route("https://**", lambda r: r.abort())
    g.set_default_timeout(4000)
    h = Hand(g)
    g.on("pageerror", lambda e: h.fehler.append(f"{h.wo}: {e}"))
    g.goto(SEITE_M + "#5-nat")
    K = json.loads(g.evaluate("JSON.stringify(THEMEN.nat.kapitel)"))
    if not NUR:
        karte(h)
    for i, k in enumerate(K, 1):
        if (NUR and i not in NUR) or len(k["schritte"]) < 5:
            continue
        start(h, i, k)
        zeit = sum(s.get("min", 0) for s in k["schritte"] if not s.get("zusatz"))
        h.soll(70 <= zeit <= 45 * k["lehrer"]["std"], f"{zeit} Minuten für {k['lehrer']['std']} Stunden")
        for j, s in enumerate(k["schritte"], 1):
            h.oeffne(i, j)
            try:
                globals()[s["art"]](h, s)
            except Exception as e:  # weiter mit dem nächsten Schritt, sonst verdeckt ein Fehler alle anderen
                h.fehler.append(f"{h.wo}: hängt, {str(e).splitlines()[0]}")
        print(k["titel"], "fertig")
    print(f"{B}x{H}: {h.n} Zwischenstände, {len(h.fehler)} Fehler")
    for f in h.fehler[:60]:
        print("  ", f)
    b.close()
    sys.exit(bool(h.fehler))

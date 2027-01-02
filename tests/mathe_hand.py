"""Helfer für die Tests der Mathematik-Stunden (mathe-5-nat.py, mathe_8.py): bedient jede Art von Seite wie ein Kind,
zuerst mit einem Fehler, dann richtig, und prüft bei jedem Zwischenstand, ob alles auf den Bildschirm passt."""

import math
import re

from seite import SEITE

SEITE_M = "file://" + SEITE + "mathe.html"
F = ".folie:not([hidden]) "


# Rechnet wie ältere Safari-Versionen auf dem iPad: getBoundingClientRect ist durch den zoom geteilt (siehe MZ.rahmen)
SAFARI = """(() => {
  const echt = Element.prototype.getBoundingClientRect;
  Element.prototype.getBoundingClientRect = function () {
    const r = echt.call(this);
    let k = 1;
    for (let e = this; e; e = e.parentElement) k *= +getComputedStyle(e).zoom || 1;
    return new DOMRect(r.x / k, r.y / k, r.width / k, r.height / k);
  };
})()"""

# Passt der Zwischenstand? zoom ist die Verkleinerung durch folien.js, verglichen mit der vollen Größe
PASST = """was => {
  const gross = innerWidth >= 900 && innerHeight >= 520;
  const max = Math.min(1.45, Math.max(1, Math.min(innerWidth / 1366, innerHeight / 680)));
  const m = [];
  if (document.documentElement.scrollWidth > innerWidth) m.push("zu breit");
  if (gross) for (const [name, s] of [["Inhalt", ".feld"], ["Spalte links", ".seite"]]) {
    const e = document.querySelector(".folie:not([hidden]) " + s);
    const z = (+e.firstElementChild.style.zoom || 1) / Math.min(max, 1.2); // auf großen Bildschirmen ist Platz genug
    if (e.scrollHeight > e.clientHeight + 1) m.push(`${name} ragt ${e.scrollHeight - e.clientHeight} px hinaus`);
    else if (z < (was == "Lösung" || innerWidth < 1100 ? 0.74 : 0.79)) m.push(`${name} ist klein: ${z.toFixed(2)}`);
  }
  // Rechnungen in Kästchen: keine Ziffer steht neben dem Gitter
  for (const r of document.querySelectorAll(".folie:not([hidden]) .ma-punktrechnung")) {
    const R = r.getBoundingClientRect();
    if ([...r.children].some(k => { const K = k.getBoundingClientRect(); return K.right > R.right + 2 || K.left < R.left - 2; })) m.push("Ziffer neben den Kästchen");
  }
  // Im Hefteintrag zum Dualsystem steht, wie man eine Dualzahl vorliest: eins, null, null, eins. Und eine Klammer „wird null“.
  const t = document.querySelector(".folie:not([hidden])").innerText.replace(/Lies: [a-z, ]+/, "").replace(/([a-zäöü]) null(?=[ ?.,])/g, "$1 0");
  const x = t.match(/undefined|NaN|\\[object|null/);
  if (x) m.push("Text enthält " + x[0]);
  return m;
}"""

# Schriftlich mal und geteilt, Schritt für Schritt, mit eigenem Rechenweg. falsch: im ersten offenen Schritt daneben.
# Der erste Fehler in einem Schritt zählt noch nicht, deshalb wird dann gleich noch einmal falsch getippt.
SCHRITTE = """(e, [a, b], art, falsch) => {
  const ziffer = (n, i) => Math.floor(n / 10 ** i) % 10;
  const S = {};
  if (art == "mal") {
    const Z = [];
    [...String(b)].forEach(c => (+c ? Z.push(a * c) : (Z[Z.length - 1] *= 10)));
    Z.forEach((n, i) => (S["z" + i] = Z.length == 1 ? a * b : n));
    S.e = a * b;
  } else {
    let [t, k] = [0, 0];
    for (const c of String(a)) {
      t = t * 10 + +c;
      if (!k && t < b) continue;
      const q = Math.floor(t / b);
      S["q" + k] = q;
      S["p" + k] = q * b;
      t -= q * b;
      S["r" + k++] = t;
    }
  }
  const dran = () => [...e.querySelectorAll("input.dran:not(:disabled)")].sort((x, y) => x.dataset.p.split(",")[1] - y.dataset.p.split(",")[1]);
  const fuelle = plus => dran().forEach(i => {
    const [s, k] = i.dataset.p.split(",");
    i.value = (ziffer(S[s], k) + plus) % 10;
    i.dispatchEvent(new Event("input", { bubbles: true }));
  });
  if (falsch) {
    fuelle(1);
    if (!e.parentElement.querySelector(".ma-rueck, .ma-hinweis.falsch")) fuelle(2);
  } else for (let n = 0; n < 60 && dran().length; n++) fuelle(0);
}"""

# Zeichenbrett: richtig heißt fertig konstruieren, falsch ist ein einzelner Schritt, der nicht passt. Geklickt wird wie mit dem Finger.
BRETT = """(e, o, falsch) => {
  const tippe = s => e.querySelector(s).dispatchEvent(new MouseEvent("click", { bubbles: true }));
  const mass = k => {
    tippe(`[data-k="${k}"]`);
    const f = e.querySelector(".mg-rechne");
    if (!f) return;
    const w = o.stuecke[k] ?? o.dazu.find(d => d.k == k).wert;
    f.querySelector("input").value = String(w).replace(".", ",");
    f.querySelector("button").click();
    tippe(`[data-k="${k}"]`);
  };
  const schritt = () => {
    const p = e.brett.plan();
    if (!p) return false;
    if (p.X) tippe(`[data-x="${p.X}"][data-i="${p.i}"]`);
    else {
      mass(p.k);
      if (p.Y) tippe(`[data-p="${p.Y}"]`);
    }
    return true;
  };
  if (!falsch) {
    while (!e.brett.zu() && schritt());
    return;
  }
  if (!e.querySelector("[data-p]")) schritt(); // zuerst eine Seite, daran hängen die Fehler
  for (const b of e.querySelectorAll("[data-k]:not(:disabled)")) {
    const k = b.dataset.k;
    for (const X of [...e.querySelectorAll("[data-p]")].map(p => p.dataset.p)) {
      if (b.getAttribute("aria-pressed") != "true") mass(k);
      if (b.getAttribute("aria-pressed") != "true") continue;
      tippe(`[data-p="${X}"]`);
      if (e.querySelector(".mg-sagt.falsch")) return;
      e.querySelector("[data-zurueck]").click();
    }
  }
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
  if (art == "ungefaehr") { I[0].value = falsch ? t.bis * 3 + 1 : t.a; pruefe(); }
  if (art == "zahlen") { I.forEach((i, j) => (i.value = t.felder[j][1] + (j ? 0 : d))); pruefe(); }
  if (art == "wahl") [...e.querySelectorAll(".ma-wahl button")].find((b, i) => (falsch ? i != t.a && !b.disabled : i == t.a)).click();
  if (art == "zeichen") [...e.querySelectorAll("[data-z]")].find(b => (falsch ? b.dataset.z != t.a && !b.disabled : b.dataset.z == t.a)).click();
  if (art == "mehrfach") {
    const K = [...e.querySelectorAll("[data-i]")];
    const soll = K.map((_, i) => t.a.includes(i) != (falsch && i == (t.a.length > 1 ? t.a[0] : t.a[0] ? 0 : 1)));
    K.forEach((b, i) => (b.getAttribute("aria-pressed") == "true") != soll[i] && b.click());
    pruefe();
  }
  if (art == "reihe") {
    const L = [...e.querySelectorAll("[data-n]")].sort((a, b) => a.dataset.n - b.dataset.n);
    (falsch ? L.reverse() : L).forEach(b => b.click());
  }
  if (art == "tasten") {
    const letzte = t.tasten[t.tasten.length - 1];
    I[0].value = falsch ? (t.a == letzte ? t.tasten[0] : letzte) : t.a;
    pruefe();
  }
  if (art == "bits") {
    let rest = falsch ? (t.a == 1 ? 2 : t.a - 1) : t.a;
    e.querySelectorAll("[data-n]").forEach(b => {
      const an = rest >= b.dataset.n;
      if (an) rest -= b.dataset.n;
      if ((b.textContent == "1") != an) b.click();
    });
    pruefe();
  }
  // Schriftlich: Ziffer für Ziffer, ein Fehler sitzt immer in der ersten Spalte von rechts
  if (art == "schrift" || art == "neben") {
    const ziffer = (n, i) => Math.floor(n / 10 ** i) % 10;
    e.kaestchen.forEach((i, j) => {
      const [r, k] = i.dataset.p.split(",");
      const n = r == "e" ? t.a : t.z[r];
      i.value = !t.offen && k >= String(n).length ? "" : (ziffer(n, k) + (j ? 0 : d)) % 10;
    });
    pruefe();
  }
  if (art == "mal" || art == "geteilt") (SCHRITTE)(e, t.z, art, falsch);
  if (art == "mauer" || art == "kreuz") { I.forEach((i, j) => (i.value = +i.dataset.a + (j ? 0 : d))); pruefe(); }
  if (art == "klammer") {
    (!falsch ? t.k : t.k == "0,1" ? [1, 2] : [0, 1]).forEach(k => e.querySelector(`[data-k="${k}"]`).click());
    pruefe();
  }
  // Eine Potenz: unten die Basis, oben der Exponent. Mit fester Basis gibt es nur das Feld oben
  if (art == "hoch") {
    const [p, n] = t.a.split("^").map(Number);
    (t.basis ? [n + d] : t.exponent ? [p + d] : [p, n + d]).forEach((w, i) => (I[i].value = w));
    pruefe();
  }
  // Steine antippen: Mit einem Fehler fehlt der letzte
  if (art == "primsteine") {
    while (!e.querySelector("[data-weg]").disabled) e.querySelector("[data-weg]").click();
    const S = TEILER.zerlegt(t.a);
    (falsch ? S.slice(0, -1) : S).forEach(p => e.querySelector(`[data-p="${p}"]`).click());
    pruefe();
  }
  if (art == "antwort") {
    const zahl = typeof t.a == "number";
    I[0].value = !falsch ? ANTWORT.loesung(t.a).replace(/<[^>]*>/g, "") : zahl ? String(t.a * 3 + 7).replace(".", ",") : "(91|92)";
    pruefe();
  }
  // Schritte der Reihe nach: falsch ist ein Schritt, der noch nicht dran ist
  if (art == "folge") {
    const da = e.querySelectorAll(".ma-folge li").length;
    const knopf = i => e.querySelector(`.ma-schritte [data-i="${i}"]`);
    if (falsch) knopf(t.s.length - 1).click();
    else t.s.slice(da).forEach((_, i) => knopf(i + da).click());
  }
  // Terme: Mit einem Fehler ist der Wert um 1 zu groß
  if (art == "term" || art == "zeilen") {
    I[0].value = falsch ? `(${t.a}) + 1` : t.form ? t.a : TERM.einfach(t.a);
    pruefe();
  }
  if (art == "luecken") {
    const L = [...t.m.matchAll(/\\[\\[(.+?)\\]\\]/g)].map(m => m[1]);
    I.forEach((i, j) => (i.value = L[j] + (j ? "" : falsch ? " + 1" : "")));
    pruefe();
  }
  // Zahlen, Extremwerte und Gleichungen: Mit einem Fehler ist die Zahl um 1 zu groß oder der falsche Knopf gedrückt
  const komma = n => String(Math.round(n * 1e6) / 1e6).replace(".", ",").replace("-", "−");
  if (art == "wert") { I[0].value = komma(t.a + d); pruefe(); }
  if (art == "extrem") {
    e.querySelector(`[data-e=${t.a[0]}]`).click();
    [t.a[1] + d, t.a[2]].forEach((w, i) => (I[i].value = komma(w)));
    pruefe();
  }
  if (art == "gleichung") {
    const g = TERM.gl(t.s);
    if (g.art != "eine") e.querySelector(`[data-l=${falsch == (g.art == "alle") ? "keine" : "alle"}]`).click();
    else {
      const [l, r] = t.s.split(" = ");
      I[0].value = falsch ? `${l} + 1 = ${r}` : GLEICHUNG.weg(t.s).pop().slice(0, 2).join(" = ");
      pruefe();
    }
  }
  if (art == "brett") (BRETTSCHRITTE)(e, t.brett, falsch);
  // Ecken auf dem Gitter: Mit einem Fehler bleibt alles, wie es am Anfang war
  if (art == "gitter") {
    if (!falsch) e.gitter.lege(t.a);
    e.querySelector("[data-pruef]").click();
  }
  if (art == "strahl") { e.griff.setze(falsch ? (t.a == t.s.bis ? t.s.von : t.s.bis) : t.a); pruefe(); }
  return (t.w || (t.links && t.z) || []).length;
}""".replace("BRETTSCHRITTE", BRETT).replace("SCHRITTE", SCHRITTE)


def stunden(k):
    return k.get("stunden") or [k]


def fertig(k):
    return bool(stunden(k)[0]["schritte"])


class Hand:
    """Bedient die Seite und sammelt alles, was nicht stimmt"""

    def __init__(self, g, basis, alle, bilder=""):
        self.g = g
        self.basis = basis  # so beginnt die Adresse, zum Beispiel "5-nat"
        self.alle = alle  # alle Kacheln des Lernbereichs
        self.bilder = bilder  # Ordner für Bilder von jedem Zwischenstand, leer: keine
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
        if self.bilder:
            self.g.screenshot(path=f"{self.bilder}{self.n:03d}-{re.sub(r'[^0-9a-z]+', '-', (self.wo + ' ' + was).lower())}.png")

    def oeffne(self, kachel, schritt):
        self.wo = f"{kachel}/{schritt}"
        self.g.goto("about:blank")
        self.g.goto(f"{SEITE_M}#{self.basis}-{kachel}/{schritt}")
        self.g.evaluate("document.fonts.ready")
        self.g.locator(".folie").first.wait_for(state="attached")
        self.g.wait_for_timeout(150)

    def ziel(self, adresse):
        """Der Schritt, zu dem eine Adresse wie #5-nat-6-2/3 führt"""
        m = re.fullmatch(rf"#{self.basis}-(\d+)(?:-(\d+))?/(\d+)", adresse)
        return stunden(self.alle[int(m[1]) - 1])[int(m[2] or 1) - 1]["schritte"][int(m[3]) - 1]

    def klick(self, s, i=0):
        self.g.locator(F + s).nth(i).click()

    def text(self, s):
        return self.g.locator(F + s).first.inner_text().replace("\u00a0", " ")

    def bereit(self):
        return self.g.evaluate("document.querySelector('.vor').classList.contains('bereit')")

    def zahl(self, *w):
        for i, n in enumerate(w):
            self.g.locator(F + ".ma-ort input").nth(i).fill(str(n))
        self.klick(".ma-ort button[type=submit]")

    def term(self, text):
        """Einen Term eintippen und prüfen, in einer Werkstatt"""
        self.g.locator(F + ".ma-ort .mt-ein").first.fill(text)
        self.klick(".ma-ort button[type=submit]")

    def luecken(self, *W):
        """Alle Lücken eines Terms füllen und prüfen, in einer Werkstatt"""
        for i, w in enumerate(W):
            self.g.locator(F + ".ma-ort .mt-luecke").nth(i).fill(str(w))
        self.klick(".ma-ort button[type=submit]")

    def extrem(self, art, wert, x):
        """Minimum oder Maximum antippen, Extremwert und x eintragen und prüfen"""
        self.klick(f".ma-ort [data-e={art}]")
        self.luecken(*(str(w).replace(".", ",").replace("-", "−") for w in (wert, x)))

    def ziffern(self, n):
        """Schriftliches Ergebnis von rechts nach links tippen. Der Cursor springt von selbst weiter."""
        self.g.locator(F + ".ma-ort [data-p='e,0']").click()
        self.g.keyboard.type(str(n)[::-1])
        self.klick(".ma-ort button[type=submit]")

    def schriftlich(self, z, art, falsch=False):
        """Schriftlich mal oder geteilt in einer Werkstatt"""
        self.g.evaluate(f"([s, z, art, falsch]) => ({SCHRITTE})(document.querySelector(s), z, art, falsch)", [F + ".ma-antwort", z, art, falsch])

    def weiter(self):
        self.klick(".ma-weiter")


# ---------- Übungen ----------
def training(h, s):
    g = h.g
    h.schau("Anfang")
    h.soll(not h.bereit(), "schon gelöst")
    ziel = g.evaluate("id => TRAINING.zielVon(id)", s["was"])
    still = lambda: g.evaluate("() => !!TRAINING.FELDER[document.querySelector('.folie:not([hidden]) .ma-training').aufgabe().art]?.still")
    for stufe in range(3):
        g.locator(F + ".ma-stufen button").nth(stufe).click()
        # Falsch bis zur Lösung: erst Tipps, dann der Lösungsweg. Bei nur zwei Antworten kommt die Lösung gleich.
        for _ in range(3):
            for versuch in range(5):
                zwei = g.evaluate(ANTWORTE, [True]) == 2
                echo = h.text(".ma-echo") if g.locator(F + ".ma-echo *").count() else ""
                if re.search("So geht es|Darum", echo):
                    break
                if not still():
                    h.soll(not zwei and "Noch nicht" in echo, f"Stufe {stufe + 1}: kein Tipp")
                if not versuch:
                    h.schau(f"Stufe {stufe + 1} Tipp")
            h.soll(re.search("So geht es|Darum", echo), f"Stufe {stufe + 1}: keine Lösung")
            if still():
                g.locator(F + ".mg-gemessen:not([hidden])").wait_for()
            h.schau(f"Stufe {stufe + 1} Lösung")
            h.weiter()
        h.soll(g.locator(F + ".ma-bojen .an").count() == 0, "Boje nach falscher Antwort")
        # Hilfe: Tipp und Beispiel
        for _ in range(2):
            g.locator(F + ".hilfe").click()
            h.schau(f"Stufe {stufe + 1} Hilfe")
        g.locator(F + ".hilfe").click()
        for i in range(ziel):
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
    h.soll(g.evaluate("id => TRAINING.stand[id].join()", s["was"]) == ",".join([str(ziel)] * 3), "Stern verloren")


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
    h.soll(h.g.locator(F + ".ma-kinotipps").count() == ("fragen" not in s), "Tipps zum Ansehen nur ohne Fragen")
    h.soll("fragen" in s or s.get("zusatz"), "Video im Ablauf ohne Fragen")
    for i, (frage, antworten) in enumerate(s.get("fragen", [])):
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
          K.find(b => b.dataset.w != l.dataset.a).click();
          const ok = document.querySelector(".folie:not([hidden]) .antwort").textContent.includes("passt hier nicht");
          K.find(b => b.dataset.w == l.dataset.a).click();
          return ok;
        }""")
        h.soll(falsch, "falsches Wort nicht gemeldet")
    h.soll(h.bereit(), "Pfeil nicht bereit")
    h.schau("ausgefüllt")


def blatt(h, s):
    h.schau("Anfang")
    k = s.get("kontrolle")
    if not k:
        if "loesung" in s:
            h.klick("summary")
            h.schau("Lösung")
        h.soll(s.get("zusatz"), "Heftaufgabe im Ablauf ohne Kontrollzahl")
        return
    eingabe = h.g.locator(F + "input")
    eingabe.fill("1")
    h.klick("form button")
    h.soll(not h.g.locator(F + ".loesung").is_visible(), "Lösung zu früh")
    # Beim Messen gelten mehrere Werte, mit Komma oder Punkt
    eingabe.fill(k["code"].split("~")[-1])
    h.klick("form button")
    h.soll(h.g.locator(F + ".loesung").is_visible(), "Kontrollzahl geht nicht")
    h.schau("Lösung")


# ---------- Selbsttest und Übungszirkel ----------
def test(h, s):
    g = h.g
    n = len(s["themen"])

    def durch():
        for i, (name, *_) in enumerate(s["themen"]):
            h.soll(name in h.text(".ma-thema"), f"Thema {i + 1} fehlt")
            g.evaluate(ANTWORTE, [i % 3 == 0])
            h.soll(h.g.locator(F + ".ma-weiter").count() == 1, "zweiter Versuch im Test")
            h.schau(f"Aufgabe {i + 1}")
            h.weiter()

    h.soll(not h.bereit(), "schon gelöst")
    durch()
    falsch = [t for i, t in enumerate(s["themen"]) if i % 3 == 0]
    h.soll(f"{n - len(falsch)} von {n}" in h.text(".ma-sprech"), "falsch gezählt")
    h.soll(h.g.locator(F + ".ma-ergebnis .nein").count() == len(falsch), "Ergebnis stimmt nicht")
    h.soll(h.bereit(), "Pfeil nicht bereit")
    h.schau("Ergebnis")
    # Jeder Weg vom Ergebnis führt zum passenden Hefteintrag oder zur Übung
    for i, (name, was, _) in enumerate(falsch):
        L = h.g.locator(F + ".ma-ergebnis .nein").nth(i).locator("a")
        for j in range(L.count()):
            ziel = h.ziel(L.nth(j).get_attribute("href"))
            art = "training" if L.nth(j).inner_text() == "Üben" else "heftseite"
            h.soll(ziel["art"] == art and (art != "training" or ziel["was"] == was), f"{name}: {L.nth(j).inner_text()} führt zu {ziel['titel']}")
        h.soll(L.last.inner_text() == "Üben", f"{name}: kein Weg zur Übung")
    # Wer zum Üben geht und zurückkommt, findet sein Ergebnis wieder
    h.g.locator(F + ".ma-ergebnis a").last.click()
    h.g.wait_for_timeout(100)
    h.soll(h.g.locator(F + ".ma-stufen").count() == 1, "Übung geht nicht auf")
    h.g.go_back()
    h.g.wait_for_timeout(150)
    h.soll(h.g.locator(F + ".ma-ergebnis").count() == 1, "Ergebnis ist weg")
    h.klick(".ma-aufgabe .knoepfe button")
    h.soll(h.g.locator(F + ".ma-bojen .an").count() == 0, "neuer Test fängt nicht von vorn an")


def zirkel(h, s):
    g = h.g
    U = [u for _, L in s["gruppen"] for u in L]
    n = int(h.wo.split("/")[0])  # Kachel, in der der Zirkel steht, und die erste Kachel ihres Abschnitts
    ab = max(a for a in h.abschnitte if a <= n)
    im_abschnitt = {x["was"] for k in h.alle[ab - 1 : n] for st in stunden(k) for x in st["schritte"] if x["art"] == "training"}
    # Alle Übungen dieses Abschnitts müssen vorkommen. Dazu dürfen Übungen von früheren kommen.
    frueher = {x["was"] for k in h.alle[: ab - 1] for st in stunden(k) for x in st["schritte"] if x["art"] == "training"}
    h.soll(len(U) == len(set(U)) and im_abschnitt <= set(U) <= im_abschnitt | frueher, f"Zirkel und Kacheln passen nicht zusammen: {im_abschnitt ^ set(U)}")
    h.schau("Auswahl")
    h.soll(not h.bereit(), "schon gelöst")
    g.locator(F + ".hilfe").click()
    h.schau("Hilfe")
    for i, u in enumerate(U):
        name = re.sub(r"<[^>]*>", "", g.evaluate("u => TRAINING.UEBUNGEN[u].titel", u))
        h.klick(f"[data-u='{u}']")
        h.soll(name in h.text(".ma-uebung"), f"{u}: falscher Name")
        h.schau(name)
        if not i:
            g.locator(F + ".hilfe").click()
            h.schau("Hilfe in der Übung")
            for _ in range(g.evaluate("id => TRAINING.zielVon(id)", u)):
                g.evaluate(ANTWORTE, [False])
                h.weiter()
            h.soll(h.bereit(), "Pfeil nicht bereit")
        h.klick(".ma-zurwahl")
    h.soll(f"1 von {len(U) * 3}" in h.text(".ma-summe"), "Stern nicht gezählt")
    h.soll("★" in h.text(f"[data-u='{U[0]}'] .ma-sterne"), "Stern fehlt bei der Übung")


# ---------- Werkstatt mit festen Aufgaben ----------
def kette(h, s):
    def antworte(t, falsch):
        if t.get("art") == "mehrfach":
            for j in [i for i in range(len(t["w"])) if i not in t["a"]][:1] if falsch else t["a"]:
                h.klick(".ma-wahl button", j)
            h.klick(".ma-ort button[type=submit]")
            if falsch:
                h.klick(".ma-wahl [aria-pressed=true]")
        elif "w" in t:
            h.klick(".ma-wahl button", (t["a"] + 1) % len(t["w"]) if falsch else t["a"])
        elif t.get("art") == "tasten":
            h.zahl(t["tasten"][-1] if falsch else t["a"])
        elif t.get("art") == "schrift":
            h.ziffern(t["a"] + falsch)
        elif t.get("art") in ("mal", "geteilt"):
            h.schriftlich(t["z"], t["art"], falsch)
        elif t.get("art") == "mauer":
            W = [t["m"][int(r)][int(c)] for r, c in (o.split(",") for o in sorted(t["offen"]))]
            h.zahl(W[0] + falsch, *W[1:])
        elif t.get("art") in ("term", "zeilen"):
            h.term(f"({t['a']}) + 1" if falsch else t["a"])
        elif t.get("art") == "luecken":
            W = re.findall(r"\[\[(.+?)\]\]", t["m"])
            h.luecken(W[0] + falsch * " + 1", *W[1:])
        elif t.get("art") == "extrem":
            art, wert, x = t["a"]
            h.extrem(art, wert + falsch, x)
        elif t.get("art") == "gleichung":
            links, rechts = t["s"].split(" = ")
            h.term(f"{links} + 1 = {rechts}" if falsch else h.g.evaluate("s => GLEICHUNG.weg(s).pop().slice(0, 2).join(' = ')", t["s"]))
        else:
            h.zahl(str(t["a"] + falsch).replace(".", ","))

    for i, t in enumerate(s["kette"]):
        if t.get("versuche") != 1:
            antworte(t, True)
            h.soll(h.g.locator(F + ".ma-hinweis.falsch").count() == 1, f"Aufgabe {i + 1}: Fehler zählt als richtig")
            h.schau(f"Aufgabe {i + 1} falsch")
        antworte(t, False)
        h.schau(f"Aufgabe {i + 1} richtig")
        h.weiter()


# ---------- Texte, Startseite und letzte Seite ----------
def rechnungen(h, K, FALSCH=(), mindestens=100, terme=False):
    """Jede Rechnung, die in einem Text steht, wird nachgerechnet, auch mit Kommazahlen, Grad und Zentimetern.
    terme: Alles mit Variablen bleibt weg, das rechnet mathe-terme.js nach"""
    h.wo = "Rechnungen im Text"

    def texte(x):
        if isinstance(x, str):
            yield x
        elif isinstance(x, (list, dict)):
            for y in x.values() if isinstance(x, dict) else x:
                yield from texte(y)

    teil = r"[(\[]*−?\d[\d\u202f]*(?:,\d+)?(?:\^\d+)?(?:[)\]](?:\^\d+)?)*"
    term = rf"{teil}(?: [+−·:] {teil})*"
    kette_ = re.compile(rf"(?<![\d\u202f])(?<![+−·=?] )(?<! : ){term}(?: = {term})+(?! [+−·:] )(?!,?[\d₂^])")
    n = 0
    for t in texte(K):
        t = re.sub(r'<span class="vek".*?</span>', "Pfeil", t)  # Koordinaten stehen untereinander, das ist keine Rechnung
        t = re.sub(r"<sub>2</sub>", "₂", t)
        t = re.sub(r"<sup>(\d+)</sup>", r"^\1", t).replace("²", "^2")
        t = re.sub(r"<br>", " ", re.sub(r"\[\[([^|\]]*)\|.*?\]\]", r"\1", t))
        t = re.sub(r"<[^>]*>|\{[bgp]:|\}", "", t).replace("&lt;", "<")
        h.soll(not re.search(r"\d \d{3}(?!\d)", t), f"große Zahl kann umbrechen: {t[:90]}")
        t = re.sub(r"(?<=\d)\u00a0(?=\d{3})", "\u202f", t).replace("\u00a0", " ")
        t = t.replace("°", "")
        if terme:
            t = re.sub(r"(?<![A-Za-zÄÖÜäöüß])[(\[]*[\d,]*[a-z]{1,2}(?![a-zäöüß])(?:\^\d+|[⁴-⁹)\]])*(?:\([^ ]*)*", "§", t.replace(")(", ") · ("))
        if not re.search(r"\d[ \u00a0]m\b", t):  # Meter und Zentimeter in einer Zeile: Dann wird umgerechnet, nicht gleichgesetzt
            t = re.sub(r"(?<=\d)[ \u00a0]cm\b", "", t)
        for a, d, q, r in re.findall(r"(\d+) : (\d+) = (\d+) Rest (\d+)", t):
            h.soll(divmod(int(a), int(d)) == (int(q), int(r)), f"{a} : {d} = {q} Rest {r} stimmt nicht")
        t = re.sub(r"\d+ : \d+ = \d+ Rest \d+", "", t)
        # ggT(45; 75) = 3 · 5 = 15: am Ende steht das Ergebnis, der Rest wird unten nachgerechnet
        for was, N, w in re.findall(r"(ggT|kgV)\(([\d;\s]+)\) = (?:[\d ·]+ = )?(\d+)(?![\d ]*[·:+−])", t):
            soll = (math.gcd if was == "ggT" else math.lcm)(*map(int, N.split(";")))
            n += 1
            h.soll(soll == int(w), f"{was}({N}) = {w} stimmt nicht")
        t = re.sub(r"(ggT|kgV)\([\d;\s]+\)(?: = (?=\d))?", "", t)
        for m in kette_.findall(t):
            klar = m.replace("\u202f", "").replace("−", "-").replace("·", "*").replace(":", "/").replace("[", "(").replace("]", ")").replace("^", "**").replace(",", ".")
            if terme and any(x.count("(") != x.count(")") for x in klar.split(" = ")):
                continue  # der Anfang der Klammer steht beim weggelassenen Term
            W = {round(eval(x), 6) for x in klar.split(" = ")}
            n += 1
            h.soll(len(W) == 1 or m in FALSCH, f"{m} stimmt nicht")
    h.soll(n >= mindestens, f"nur {n} Rechnungen gefunden")


SPRUNG = {
    "Entdecken": "entdecken",
    "Video": "kino",
    "Hefteintrag": "heftseite",
    "Selbsttest": "test",
    "Übungszirkel": "zirkel",
    "Übungen": "training",
    "Hausaufgabe": "blatt",
}


def start(h, ort, st):
    h.oeffne(ort, "start")
    h.schau("Start")
    namen = h.g.locator(F + ".mr-direkt .knoepfe button").all_inner_texts()
    arten = {s["art"] for s in st["schritte"] if s.get("zusatz") != "Für Schnelle"}
    h.soll([n for n, a in SPRUNG.items() if a in arten] == namen, f"Sprungknöpfe {namen}")
    for i, name in enumerate(namen):
        h.oeffne(ort, "start")
        h.klick(".mr-direkt .knoepfe button", i)
        nr = int(h.g.evaluate("location.hash.split('/')[1]"))
        h.soll(st["schritte"][nr - 1]["art"] == SPRUNG[name], f"Sprung zu {name} landet bei Schritt {nr}")
    h.oeffne(ort, "ende")
    h.schau("Ende")
    for i, s in enumerate(x for x in st["schritte"] if x["art"] == "training"):
        h.oeffne(ort, "ende")
        h.klick(".mr-ende button", i)
        nr = int(h.g.evaluate("location.hash.split('/')[1]"))
        h.soll(st["schritte"][nr - 1].get("was") == s["was"], f"Stern-Knopf {i + 1} landet bei Schritt {nr}")
        if s.get("heft"):
            h.soll(h.ziel(s["heft"])["art"] == "heftseite", f"{s['heft']} ist kein Hefteintrag")


# ---------- Alles der Reihe nach ----------
ARTEN = {"warm": warm, "training": training, "kino": kino, "heftseite": heftseite, "blatt": blatt, "test": test, "zirkel": zirkel}


def spiele(h, arten, nur=()):
    """Alle fertigen Kacheln: Startseite, letzte Seite und jeder Schritt. nur: zum Beispiel ["2", "6-2"], leer heißt alle.
    arten sagt, welche Funktion eine Art von Schritt bedient."""
    for i, k in enumerate(h.alle, 1):
        if not fertig(k) or any(s["art"] == "film" for s in stunden(k)[0]["schritte"]):
            continue  # hier wird noch gebaut
        for j, st in enumerate(stunden(k), 1):
            ort = f"{i}-{j}" if j > 1 else str(i)
            if nur and str(i) not in nur and f"{i}-{j}" not in nur:
                continue
            start(h, ort, st)
            zeit = sum(s.get("min", 0) for s in st["schritte"] if not s.get("zusatz"))
            h.soll(38 <= zeit <= 45, f"{zeit} Minuten")
            for n, s in enumerate(st["schritte"], 1):
                h.oeffne(ort, n)
                try:
                    arten[s["art"]](h, s)
                except Exception as e:  # weiter mit dem nächsten Schritt, sonst verdeckt ein Fehler alle anderen
                    h.fehler.append(f"{h.wo}: hängt, {str(e).splitlines()[0]}")
            print(f"{k['titel']}, {st['titel']}" if "stunden" in k else k["titel"], "fertig", flush=True)


def bericht(h, groesse):
    print(f"{groesse}: {h.n} Zwischenstände, {len(h.fehler)} Fehler")
    for f in h.fehler[:400]:
        print("  ", f)
    return bool(h.fehler)

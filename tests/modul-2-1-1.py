"""Modul 2.1.1 (Pola bleibt cool): prüft Zeiten, Tipps und Angaben, den Word-Check mit Startdateien und fertigen Mustern, den
PDF-Check und spielt im Browser alle Spiele durch, jedes zuerst mit einem Fehler und dann richtig. Übersicht, Code und Urkunde
prüft geschichten.py. Dauert etwa zwei Minuten.
Vorher einmal starten: python3 erzeuger/word-2-1-1.py (legt die fertigen Musterdateien in /tmp/kalte-flosse ab).

python3 tests/modul-2-1-1.py             alles
python3 tests/modul-2-1-1.py 5 9         nur die Spiele in Kapitel 5 und 9
python3 tests/modul-2-1-1.py texte       nur Zeiten, Tipps und Angaben
python3 tests/modul-2-1-1.py word        nur Word-Check und PDF-Check
python3 tests/modul-2-1-1.py bilder 5    dazu Bilder vom Anfang, aus der Mitte und vom Ende in /tmp/w/m211
python3 tests/modul-2-1-1.py 390x664     anderer Bildschirm
"""

import base64
import os
import re
import shutil
import sys
import zipfile

from playwright.sync_api import sync_playwright

from seite import *

WAS = sys.argv[1:]
BILDER = "bilder" in WAS
KAPITEL = [int(x) for x in WAS if x.isdigit()] or list(range(1, 15))
B, H = next((map(int, x.split("x")) for x in WAS if re.fullmatch(r"\d+x\d+", x)), (1366, 768))
ORT = "/tmp/w/m211"
MUSTER = "/tmp/kalte-flosse/fertig-{:02}"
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
  const checks = [];
  THEMEN.i211.kapitel.forEach((K, k) => {
    const zeit = K.schritte.filter(s => !s.zusatz).reduce((a, s) => a + s.min, 0);
    if (!(zeit >= 40 && zeit <= 45)) klag(K.titel, "dauert " + zeit + " Minuten");
    if (!K.figur) klag(K.titel, "keine Figur");
    if (!K.schritte.some(s => s.art == "word" || s.art == "pdf")) klag(K.titel, "nichts in Word");
    if (!K.schritte.some(s => s.zusatz)) klag(K.titel, "nichts für Schnelle");
    K.schritte.forEach((s, n) => {
      const wo = k + 1 + "/" + (n + 1) + " " + s.titel;
      (s.hilfe || []).forEach(h => /[.?!“)]$/.test(h.replace(/<[^>]+>/g, "").trim()) || klag(wo, "Tipp ist kein Satz: " + h));
      if (s.art == "tippen") {
        const t = s.runden.join(" ").replace(/~/g, "");
        const n = TIPPEN.anschlaege(t);
        const fremd = [...new Set(t)].filter(c => !TASTATUR.ort(c));
        if (fremd.length) klag(wo, "Zeichen ohne Taste: " + fremd.join(" "));
        if (s.check) {
          checks.push(s.check);
          // Auch wer 340 Anschläge schafft, darf nicht vor der Zeit fertig sein
          if (n < 680) klag(wo, "Text zu kurz: " + n);
        } else if (n < 180 || n > 420) klag(wo, n + " Anschläge");
      }
      if (/^(word|pdf)$/.test(s.art)) {
        s.auftraege.forEach((a, i) => a.tipp || klag(wo, "Auftrag " + (i + 1) + " ohne Tipp"));
        if (s.art == "word" && s.auftraege.length > 7) klag(wo, "zu viele Aufträge");
        if (s.bild && !s.alt) klag(wo, "Bild ohne Beschreibung");
      }
      if (s.art != "spiel") return;
      if (!WERKZEUGE[s.name]) return klag(wo, "Spiel fehlt: " + s.name);
      const d = s.daten || {};
      if (s.name == "pola-blatt") {
        const im = [...d.html.matchAll(/\{\{([^|}]*)\|/g)].map(m => m[1]).filter(Boolean);
        const soll = d.art == "fehler" ? Object.keys(d.fehler) : d.art == "finde" ? Object.keys(d.teile) : d.farben.map((_, i) => String(i));
        soll.forEach(t => im.includes(t) || klag(wo, t + " steht nicht im Schriftstück"));
        im.forEach(t => soll.includes(t) || klag(wo, t + " hat keine Erklärung"));
        (d.fragen || []).forEach(f => soll.includes(f[1]) || klag(wo, "Frage nach " + f[1]));
      }
      if (s.name == "pola-kugel") d.fragen.forEach(f => (f[0] != f[1] && f[2] ? 0 : klag(wo, "Frage " + f[0])));
      if (s.name == "pola-wahl") d.runden.forEach(r => r.wahl.map(w => w[1]).sort().join("") == "012" || klag(wo, "Runde " + (r.t || r.frage)));
      if (s.name == "pola-ton") [0, 1, 2].forEach(t => d.saetze.some(x => x[1] == t) || klag(wo, "Ton " + t + " fehlt"));
    });
  });
  if (checks.join("") != "12345") klag("Tempo-Checks", checks.join(" "));
  const T = THEMEN.i211.vorlagen.frack.join("\n");
  const n = BEWERTEN.anschlaege(BEWERTEN.tippbar(T));
  if (n < 1300) klag("Abschrift", n + " Anschläge");
  return A;
}"""

LIES = """async ([b64, name, k, n]) => {
  const d = await DOCX.lies(new File([Uint8Array.from(atob(b64), c => c.charCodeAt(0))], name));
  return WORDCHECK.pruefe(d, THEMEN.i211.kapitel[k].schritte[n].auftraege);
}"""


def aendere(quelle, ziel, f, teil="word/document.xml"):
    """Kopie einer Word-Datei, in der ein Teil verändert ist"""
    anders = 0
    with zipfile.ZipFile(quelle) as z, zipfile.ZipFile(ziel, "w", zipfile.ZIP_DEFLATED) as n:
        for i in z.namelist():
            d = z.read(i)
            if re.fullmatch(teil, i):
                neu = f(d.decode("utf-8")).encode("utf-8")
                anders += neu != d
                d = neu
            n.writestr(i, d)
    assert anders, f"{ziel}: nichts verändert"
    return ziel


def word(s, u):
    """Fertige Muster müssen alles erfüllen, Startdateien nicht. Dazu Dateien mit je einem typischen Fehler"""
    if not os.path.exists(MUSTER.format(14) + ".docx"):
        sys.exit("Es fehlen die Musterdateien: python3 erzeuger/word-2-1-1.py")
    K = s.evaluate(
        "THEMEN.i211.kapitel.map(k => k.schritte.map((s, i) => [s.art, i, (s.dateien || []).map(d => d[1]), (s.auftraege || []).length]).filter(x => x[0] == 'word'))"
    )
    pruefe = lambda datei, name, k, n: s.evaluate(
        LIES, [base64.b64encode(open(datei, "rb").read()).decode(), name, k - 1, n]
    )
    for k, S in enumerate(K, 1):
        if not S:
            continue
        _, n, dateien, _ = S[-1]
        name = {1: "Aushang Mia.docx", 3: "Flyer Mia.docx"}.get(k, "Datei.docx")
        E = pruefe(MUSTER.format(k) + ".docx", name, k, n)
        for i, e in enumerate(E, 1):
            pr(f"Stunde {k}, Muster erfüllt Auftrag {i}", e is True or e is None, e)
        for d in dateien:
            if d.endswith(".docx"):
                E = pruefe(SEITE + d, os.path.basename(d), k, n)
                fehlt = sum(isinstance(e, str) for e in E)
                pr(f"Stunde {k}, {d}: Es gibt etwas zu tun", fehlt * 2 >= len(E) - 1, E)
                pr(
                    f"Stunde {k}, {d}: Hinweise sind Sätze",
                    all(
                        re.search(r"[.?!}:“]$|Enter$|Strg \+ \w$|F$|Tab$|Spalte\}$|¶\.$", e) or len(e) > 20
                        for e in E
                        if isinstance(e, str)
                    ),
                    E,
                )

    # Ein typischer Fehler je Datei: Stunde, Auftrag, Änderung, das muss im Hinweis stehen
    leer = r'<w:p><w:pPr><w:pStyle w:val="KeinLeerraum"/></w:pPr></w:p>'
    absatz = r"<w:p>(?:(?!</w:p>).)*?{}(?:(?!</w:p>).)*?</w:p>"
    V = [
        (2, 1, lambda t: t.replace('w:val="decimal"', 'w:val="right"', 1), "dezimal|rechts ausgerichtet"),
        (2, 1, lambda t: t.replace(' w:leader="dot"', "", 1), "Punkte"),
        (3, 3, lambda t: t.replace('<w:br w:type="column"/>', "", 1), "Spaltenumbruch"),
        (5, 2, lambda t: t.replace('<w:ilvl w:val="1"/>', '<w:ilvl w:val="0"/>', 1), "Ebene tiefer"),
        (6, 3, lambda t: t.replace("10\u00a0l", "10.000\u00a0l"), "Zehn Liter"),
        (6, 4, lambda t: t.replace("30\u00a0%", "30 %"), "geschütztes Leerzeichen"),
        (7, 6, lambda t: t.replace("Sehr geehrte Frau Medar,", "Sehr geehrte Frau Medar"), "Komma"),
        (7, 6, lambda t: t.replace("in meiner Wohnung im", "In meiner Wohnung im"), "klein weiter"),
        (7, 7, lambda t: t.replace("Mit freundlichen Grüßen", "Mit freundlichen Grüßen,"), "kein Satzzeichen"),
        (9, 4, lambda t: t.replace("465,00", "456,00"), "Summe"),
        (12, 3, lambda t: re.sub(r'<w:tabs><w:tab w:val="left" w:pos="\d+"/></w:tabs>', "", t), "0 von 8"),
    ]
    for k, a, f, soll in V:
        ziel = f"{ORT}/falsch-{k}-{a}.docx"
        try:
            aendere(MUSTER.format(k) + ".docx", ziel, f)
        except AssertionError as e:
            pr(f"Stunde {k}: Änderung für Auftrag {a}", False, e)
            continue
        E = pruefe(ziel, "Datei.docx", k, K[k - 1][-1][1])
        pr(f"Stunde {k}, Auftrag {a}: {soll}", isinstance(E[a - 1], str) and re.search(soll, E[a - 1]), E[a - 1])

    # Datum eine Zeile zu tief, Betreff mit Punkt, Unterschrift zu eng: im Hauptteil des Briefs aus Stunde 7
    def zeile_dazu(t):
        i = t.index("10. Mai 2027")
        i = t.rindex("<w:p>", 0, i)
        vorher = t[:i].rindex("<w:p>")
        return t[:i] + t[vorher:i] + t[i:]

    aendere(MUSTER.format(7) + ".docx", f"{ORT}/datum.docx", zeile_dazu)
    E = pruefe(f"{ORT}/datum.docx", "Datei.docx", 7, K[6][-1][1])
    pr("Stunde 7: Datum in Zeile 15", "Zeile 15" in str(E[4]), E[4])

    # Abschrift in Stunde 14: richtig, mit Fehlern und zu kurz
    sys.path.insert(0, SEITE + "erzeuger")
    from docx_bau import Dokument

    T = s.evaluate("THEMEN.i211.vorlagen.frack")
    for name, text, soll in (
        ("alles", T, [True, True]),
        ("Fehler", [T[0], T[1].replace("Meter", "Metre").replace("Wind", "Wnd"), *T[2:]], [True, True]),
        (
            "zu viele Fehler",
            [
                T[0],
                re.sub(r"\bdie\b|\bund\b|\bgroß\b", "dei", T[1]),
                re.sub(r"\bdas\b|\bsich\b|\ban\b", "dsa", T[2]),
                T[3],
            ],
            [True, "Höchstens 5"],
        ),
        ("zu kurz", T[:2], ["Das Ziel sind 900", "Das Ziel sind 900"]),
    ):
        d = Dokument("Abschrift")
        for a in text:
            d.absatz(a)
        d.speichere(f"{ORT}/abschrift.docx")
        E = pruefe(f"{ORT}/abschrift.docx", "Abschrift.docx", 14, K[13][0][1])
        pr(f"Abschrift, {name}", all(e is w if w is True else w in str(e) for e, w in zip(E, soll)), E)

    # PDF-Check auf der Seite, mit dem echten Dateifeld
    for k, name, soll in (
        (10, "Angebot_Kalte-Flosse_Sommerfest.pdf", 3),
        (10, "Angebot Kalte Flosse neu.pdf", 2),
        (10, "Dokument1.pdf", 2),
        (13, "Bewerbung_Alma-Paka.pdf", 2),
        (13, "Bewerbung.pdf", 1),
    ):
        n = s.evaluate("k => THEMEN.i211.kapitel[k - 1].schritte.findIndex(s => s.art == 'pdf') + 1", k)
        shutil.copy(MUSTER.format(9 if k == 10 else 13) + ".pdf", f"{ORT}/{name}")
        s.goto("about:blank")
        s.goto(u + f"#9-ii-i211-{k}/{n}")
        s.wait_for_timeout(300)
        s.locator(".folie:not([hidden]) input[type=file]").set_input_files(f"{ORT}/{name}")
        s.wait_for_timeout(500)
        ok = s.locator(".folie:not([hidden]) .pp-liste li.ok").count()
        pr(f"PDF-Check {name}", ok == soll, s.locator(".folie:not([hidden]) .pp-liste").inner_text())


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

    def klick(self, wo, **k):
        self.g.locator(wo).first.click(**k)

    def weiter(self):
        self.klick(".sp-fuss .weiter")

    def satz(self):
        return self.g.locator(".satz").first.inner_text()

    def nein(self, was=""):
        pr(f"{self.wo}: falsch wird bemerkt {was}", self.g.locator(".satz.nein").count() == 1, self.satz())

    def fertig(self):
        return "Überspringen" not in self.s.locator(".vor").inner_text()

    def zieh(self, wo, dx, dy):
        self.g.locator(wo).first.scroll_into_view_if_needed()
        r = self.g.locator(wo).first.bounding_box()
        x, y = r["x"] + r["width"] / 2, r["y"] + r["height"] / 2
        self.s.mouse.move(x, y)
        self.s.mouse.down()
        self.s.mouse.move(x + dx / 2, y + dy / 2, steps=3)
        self.s.mouse.move(x + dx, y + dy, steps=3)
        self.s.mouse.up()

    # Jedes Spiel hat eine Methode mit seinem Namen
    def kuerzel(self):
        T = {a: b for a, b, _ in self.d["liste"]}
        N = {"Strg": "Control", "Umschalt": "Shift", "Ende": "End", "Pos1": "Home"}
        for i in range(len(T)):
            was = self.g.locator(".kz-was").inner_text()
            if not i:
                self.s.keyboard.press("Control+q")
                pr(f"{self.wo}: falsche Taste", "etwas anderes" in self.satz(), self.satz())
                self.klick(f'.kz-wahl [data-t="{T[was]}"]')
                self.s.wait_for_timeout(1250)
                was = self.g.locator(".kz-was").inner_text()
            self.s.keyboard.press("+".join(N.get(x, x.lower()) for x in T[was].split("+")))
            self.s.wait_for_timeout(1250)
        # Die erste war falsch und kommt noch einmal
        while self.g.locator(".kz-was").inner_text() in T:
            was = self.g.locator(".kz-was").inner_text()
            self.s.keyboard.press("+".join(N.get(x, x.lower()) for x in T[was].split("+")))
            self.s.wait_for_timeout(1250)

    def blatt(self):
        d = self.d
        if d.get("marken"):
            self.klick(".po-zeigen")
        if d["art"] == "fehler":
            self.klick('.po-t[data-i=""]')
            self.nein()
            for i, t in enumerate(d["fehler"]):
                self.klick(f'.po-t[data-i="{t}"]')
                pr(f"{self.wo}: {t} steht in der Liste", self.g.locator(".po-funde li").count() == i + 1)
                if i == 2:
                    self.bild()
        elif d["art"] == "finde":
            F = d["fragen"]
            self.klick(f'.po-t[data-i="{F[1][1]}"]')
            self.nein()
            for i, (_, t) in enumerate(F):
                self.klick(f'.po-t[data-i="{t}"]')
                if i == 3:
                    self.bild()
        else:
            T = self.g.locator(".po-t")
            self.klick('.po-stifte [data-f="1"]')
            T.nth(1).click()
            self.klick(".po-pr")
            self.nein()
            self.bild()
            for i in range(T.count()):
                f = T.nth(i).get_attribute("data-i")
                if f:
                    self.klick(f'.po-stifte [data-f="{f}"]')
                    T.nth(i).click()
            self.klick(".po-pr")

    def lineal(self):
        if self.d.get("vergleich"):
            self.bild()
            for i in range(1, len(self.d["schriften"])):
                self.klick(f'[data-s="{i}"]')
                self.bild()
            return
        for n, r in enumerate(self.d["runden"]):
            soll = r["soll"]
            stopp = lambda: self.g.locator(".po-stopp")
            if r.get("start"):
                # Den überflüssigen nach unten wegziehen, den falschen verschieben, den fehlenden setzen
                self.nein_lineal = self.satz()
                self.zieh('.po-stopp[data-i="0"]', 0, 120)
                pr(f"{self.wo}: Tabstopp weggezogen", stopp().count() == len(r["start"]) - 1)
                self.bild()
                for _ in range(8):
                    self.g.locator(".po-stopp").nth(1).focus()
                    self.s.keyboard.press("ArrowRight")
            else:
                if n == 1:
                    # Erst die falsche Ausrichtung
                    self.klick('[data-art="mitte"]')
                    self.setze_stopp(soll[0]["pos"])
                    self.nein()
                    self.klick(".po-leeren")
                for j, t in enumerate(soll):
                    self.klick(f'[data-art="{t["art"]}"]')
                    if t.get("fuell"):
                        self.klick('[data-fuell="1"]')
                    if n == 0:
                        # Daneben klicken und mit der Maus an die richtige Stelle ziehen
                        self.setze_stopp(t["pos"] + 2)
                        self.bild()
                        self.zieh(".po-stopp", -2 * self.lineal_mass()[1], 0)
                    else:
                        self.setze_stopp(t["pos"])
            pr(f"{self.wo}: Runde {n + 1}", self.g.locator(".sp-stand .ja").count() == n + 1, self.satz())
            self.bild()
            if n + 1 < len(self.d["runden"]):
                self.weiter()

    def lineal_mass(self):
        """Linker Rand, Breite eines Zentimeters und Höhe des Lineals auf dem Bildschirm"""
        self.g.locator(".po-skala").scroll_into_view_if_needed()
        return self.g.locator(".po-skala").evaluate(
            "e => { const r = e.getBoundingClientRect(), f = r.width / e.offsetWidth; return [r.left + e.clientLeft * f, (e.clientWidth * f) / 16, r.top] }"
        )

    def setze_stopp(self, cm):
        x, eins, y = self.lineal_mass()
        self.s.mouse.click(x + cm * eins, y + 10)

    def falten(self):
        ziel = {"titel": "a3", "rueck": "a2", "klappe": "a1", "innen1": "i1", "innen2": "i2", "innen3": "i3"}
        self.bild()
        lege = lambda s, p: (
            self.g.locator(f'[data-s="{s}"][aria-pressed="false"]').count() and self.klick(f'[data-s="{s}"]'),
            self.klick(f'[data-p="{p}"]'),
        )
        # Zuerst Titel und Gutschein vertauscht
        for s, p in {**ziel, "titel": "a1", "klappe": "a3"}.items():
            lege(s, p)
        self.klick(".po-los")
        self.s.wait_for_timeout(300)
        self.nein()
        self.bild()
        self.klick('[data-p="a1"]')  # Titel in die Hand nehmen
        self.klick('[data-p="a3"]')  # mit dem Gutschein tauschen
        self.klick('[data-p="a1"]')
        self.klick(".po-los")
        self.s.wait_for_timeout(300)
        self.bild()
        self.klick(".po-auf")
        self.bild()
        self.klick(".po-auf")
        self.bild()
        self.klick(".po-um")

    def umbruch(self):
        for i, r in enumerate(self.d["runden"]):
            if not i:
                self.klick('[data-w="enter"]')
                self.s.wait_for_timeout(200)
                self.nein("Enter")
                self.bild()
            falsch = next(iter(r["falsch"]))
            self.klick(f'[data-w="{falsch}"]')
            self.nein(falsch)
            self.klick(f'[data-w="{r["richtig"]}"]')
            self.s.wait_for_timeout(200)
            self.bild()
            if i + 1 < len(self.d["runden"]):
                self.weiter()

    def textfeld(self):
        self.g.locator(".po-titel").scroll_into_view_if_needed()
        t = self.g.locator(".po-titel").bounding_box()
        f = self.g.locator('[data-feld="name"]').bounding_box()
        self.zieh('[data-feld="name"]', t["x"] + t["width"] * 0.19 - f["x"], t["y"] + t["height"] * 0.05 - f["y"])
        pr(f"{self.wo}: Name sitzt oben", self.g.locator(".sp-stand .ja").count() == 1, self.satz())
        self.klick('[data-fuell="gelb"]')
        pr(f"{self.wo}: gelb war nicht gefragt", self.g.locator(".sp-stand .ja").count() == 1)
        self.klick('[data-kontur="keine"]')
        self.klick('[data-fuell="keine"]')
        self.bild()
        self.klick('[data-feld="preis"]')
        self.klick('[data-fuell="gelb"]')
        self.klick('[data-kontur="rot"]')
        self.bild()
        self.klick('[data-ebene="1"]')

    def ebenen(self):
        for n, r in enumerate(self.d["runden"]):
            self.klick(".po-pr")
            self.nein()
            for i, (_, e) in enumerate(r["liste"]):
                if e:
                    self.klick(f'[data-i="{i}"]')
                    for _ in range(e):
                        self.s.keyboard.press("Tab")
            self.bild()
            self.klick(".po-pr")
            if n + 1 < len(self.d["runden"]):
                self.weiter()

    def felder(self):
        S = self.d["stellen"]
        for falsch in (True, False):
            for i, x in enumerate(S):
                w = x["soll"] if not falsch else ("text" if x["soll"] == "feld" else "feld")
                self.klick(f'li[data-i="{i}"] [data-w="{w}"]')
            self.klick(".po-pr")
            self.bild()
            if falsch:
                self.nein()
                self.klick(".po-pr")

    def kugel(self):
        N = len(self.d["fragen"])
        self.klick(".po-paar button:not([data-ja])")
        self.nein()
        self.bild()
        self.klick(".po-naechste")
        for i in range(N):
            self.klick(".po-paar [data-ja]")
            if i == N // 2:
                self.bild()
            self.klick(".po-naechste")
        pr(f"{self.wo}: {N} Kugeln", self.g.locator(".po-stapel img").count() == N)

    def brief(self):
        if self.d["modus"] == "teile":
            T = self.d["teile"]
            name = lambda i: f'.po-kaertchen [data-i="{i}"]'
            self.klick(name(0))
            self.klick('[data-o="3"]')
            self.nein()
            for i in range(len(T)):
                self.klick(name(i))
                self.klick(f'[data-o="{i}"]')
                if i == 4:
                    self.bild()
            self.s.wait_for_timeout(1300 if BILDER else 0)
            return
        for i, x in enumerate(self.d["luecken"]):
            self.klick(f'[data-z="{4 if x["zahl"] < 3 else 0}"]')
            self.nein()
            self.klick(f'[data-z="{x["zahl"]}"]')
            self.s.wait_for_timeout(150)
            if i == 2:
                self.bild()
        merk = self.g.locator(".po-merk").inner_text()
        pr(f"{self.wo}: Merkzahl 222 113", re.sub(r"\s", "", merk) == "222113", merk)

    def ton(self):
        T = {a: b for a, b, _ in self.d["saetze"]}
        for i in range(len(T)):
            t = T[self.g.locator(".po-satz p").inner_text()]
            if not i:
                self.klick(f'.sp-wahl [data-t="{(t + 1) % 3}"]')
                self.nein()
            self.klick(f'.sp-wahl [data-t="{t}"]')
            if i == 2:
                self.bild()
            if i + 1 < len(T):
                self.weiter()

    def wahl(self):
        for n, r in enumerate(self.d["runden"]):
            W = [w[1] for w in r["wahl"]]
            for w in (0, 1) if not n else ():
                self.klick(f'.po-moeglich [data-i="{W.index(w)}"]')
                self.nein()
            self.klick(f'.po-moeglich [data-i="{W.index(2)}"]')
            if n == 2:
                self.bild()
            if n + 1 < len(self.d["runden"]):
                self.weiter()

    def post(self):
        TEXT = {
            (10, 2): (
                "",
                "Sehr geehrter Herr Isbär,\n\nvielen Dank für Ihre Nachricht. Donnerstag um 09:00 Uhr passt uns sehr gut.\n\nMit freundlichen Grüßen\nPit Frack",
            ),
            (10, 3): (
                "Milch für Samstag fehlt",
                "Sehr geehrte Damen und Herren,\n\nheute früh ist unsere Milch nicht gekommen. Am Samstag haben wir viele Gäste und brauchen sie dringend.\n\nBitte liefern Sie die zehn Liter bis Freitag um 10:00 Uhr nach.\n\nMit freundlichen Grüßen\nPit Frack",
            ),
            (13, 0): (
                "Bewerbung um einen Ausbildungsplatz als Fachkraft für Speiseeis",
                "Sehr geehrte Frau Frack,\n\nhiermit sende ich Ihnen meine Bewerbung für die Ausbildung ab September 2028. Alle Unterlagen finden Sie im Anhang. Über eine Einladung freue ich mich sehr.\n\nMit freundlichen Grüßen\nAlma Paka",
            ),
            (13, 1): (
                "",
                "Sehr geehrte Frau Frack,\n\nvielen Dank für die Einladung. Ich komme gern am Mittwoch, 7. Juli, um 15:00 Uhr zu Ihnen.\n\nMit freundlichen Grüßen\nAlma Paka",
            ),
        }
        k = int(self.wo.split("/")[0])
        BETREFF = {(10, 0): "Angebot: Eis für Ihr Sommerfest", (10, 1): "Neue Sorte: Wassermailone"}
        for n, a in enumerate(self.d["auftraege"]):
            g = self.g
            senden = lambda: self.klick(".po-senden button")
            senden()
            self.nein("leer")
            # Erst der falsche Empfänger, dann wieder weg damit
            falsch = next(
                x for x in self.d["kontakte"] if x not in (a.get("an", []) + a.get("cc", []) + a.get("bcc", []))
            )
            g.locator('[data-dazu="an"]').select_option(falsch)
            senden()
            self.nein("falsche Adresse")
            self.klick('[data-weg="an"]')
            for feld in ("an", "cc", "bcc", "anhang"):
                for x in a.get(feld, []):
                    g.locator(f'[data-dazu="{feld}"]').select_option(x)
            betreff, text = TEXT.get((k, n), (BETREFF.get((k, n), ""), ""))
            if betreff:
                g.locator("[name=betreff]").fill("hi")
                senden()
                self.nein("Betreff zu kurz")
                g.locator("[name=betreff]").fill(betreff)
            if text:
                g.locator("textarea").fill("hey " + text)
                senden()
                self.nein("Anrede")
                g.locator("textarea").fill(text)
            self.bild()
            senden()
            self.s.wait_for_timeout(200)
            pr(f"{self.wo}: E-Mail {n + 1} geht raus", g.locator(".sp-stand .ja").count() == n + 1, self.satz())
            self.bild()
            if n + 1 < len(self.d["auftraege"]):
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

    def abschrift(self):
        pr(f"{self.wo}: Text ist da", "Kaiserpinguine" in self.g.locator(".ab-text").inner_text())
        self.klick(".ab-los")
        self.s.wait_for_timeout(1200)
        pr(f"{self.wo}: Uhr läuft", self.g.locator(".ab-uhr").inner_text() != "10:00")
        self.klick(".ab-hand")


with sync_playwright() as p:
    b = p.chromium.launch()
    s = b.new_page(viewport={"width": B, "height": H}, reduced_motion="reduce")
    fehler = []
    s.on("pageerror", lambda e: fehler.append(str(e)))
    s.on("console", lambda m: m.type == "error" and fehler.append(m.text))
    u = server() + "informatik.html"
    s.goto(u)
    if "word" not in WAS:
        klagen = s.evaluate(TEXTE)
        pr("Angaben", not klagen, "\n  ".join(klagen))
    if "word" in WAS or not WAS:
        word(s, u)
    kapitel = s.evaluate(
        "THEMEN.i211.kapitel.map(K => K.schritte.map(s => ({ art: s.art, name: s.name, titel: s.titel, daten: s.daten })))"
    )
    if "texte" not in WAS and "word" not in WAS:
        for k in KAPITEL:
            for n, t in enumerate(kapitel[k - 1], 1):
                if t["art"] != "spiel":
                    continue
                wo = f"{k}/{n} {t['titel']}"
                s.goto("about:blank")
                s.goto(u + f"#9-ii-i211-{k}/{n}")
                s.wait_for_timeout(350)
                S = Spiel(s, t["daten"], wo)
                S.bild()
                pr(wo + ": am Anfang offen", not S.fertig())
                try:
                    getattr(S, t["name"].split("-")[-1])()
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

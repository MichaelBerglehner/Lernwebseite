"""Gemeinsame Helfer für modul-2-2-1.py und modul-2-2-2.py: Ergebnisse zählen, den Excel-Check der Webseite aufrufen,
Lösungen gezielt verändern und die Spiele bedienen, die in beiden Modulen vorkommen. Allein tut diese Datei nichts."""

import base64
import os
import re

from openpyxl import load_workbook

from seite import SEITE

zahl = {"gut": 0, "schlecht": 0}


def pr(name, ok, dazu=""):
    zahl["gut" if ok else "schlecht"] += 1
    if not ok:
        print("FEHLER", name, str(dazu)[:400])


# ---------- Angaben in den Kapiteln ----------
ANGABEN = r"""(thema, spiel) => {
  const A = [];
  const klag = (wo, t) => A.push(wo + ": " + t);
  THEMEN[thema].kapitel.forEach((K, k) => {
    const zeit = K.schritte.filter(s => !s.zusatz).reduce((a, s) => a + s.min, 0);
    if (!(zeit >= 40 && zeit <= 45)) klag(K.titel, "dauert " + zeit + " Minuten");
    if (!K.figur) klag(K.titel, "keine Figur");
    if (!K.schritte.some(s => s.art == "arbeitsmappe")) klag(K.titel, "nichts in Excel");
    if (!K.schritte.some(s => s.zusatz)) klag(K.titel, "nichts für Schnelle");
    K.schritte.forEach((s, n) => {
      const wo = k + 1 + "/" + (n + 1) + " " + s.titel;
      (s.hilfe || []).forEach(h => /[.?!“)]$/.test(h.replace(/<[^>]+>/g, "").trim()) || klag(wo, "Tipp ist kein Satz: " + h));
      if (s.art == "arbeitsmappe") {
        s.auftraege.forEach((a, i) => a.tipp || klag(wo, "Auftrag " + (i + 1) + " ohne Tipp"));
        if (s.auftraege.length > 6) klag(wo, "zu viele Aufträge");
        if (s.bild && !s.alt) klag(wo, "Bild ohne Beschreibung");
        s.auftraege.forEach((a, i) => {
          for (const r of Object.keys(a.p || {})) if (!EXCELCHECK.REGELN[r]) klag(wo, "Regel fehlt: " + r);
        });
      }
      if (s.art == "aufgaben") s.aufgaben.forEach((a, i) => {
        if (!a[2]) klag(wo, "Aufgabe " + (i + 1) + " ohne Lösungsweg");
        if (Array.isArray(a[1]) && a[1].filter(x => x[0] == "*").length != 1) klag(wo, "Aufgabe " + (i + 1) + ": nicht genau eine richtige Antwort");
      });
      if (s.art != "spiel") return;
      if (!WERKZEUGE[s.name]) return klag(wo, "Spiel fehlt: " + s.name);
      const d = s.daten || {};
      if (s.name == "luegendetektor") {
        const w = TABSPIEL.werkAus(d.blatt);
        d.runden.forEach(r => {
          const v = TABSPIEL.zeig(w, d.blatt, r.z);
          if (v != r.sagt && !r.wahl?.length) klag(wo, r.z + " ist " + v + ", es fehlt eine Auswahl");
          if (v == r.sagt && r.wahl) klag(wo, r.z + " stimmt, die Auswahl ist überflüssig");
          if (r.wahl?.includes(v)) klag(wo, r.z + ": Die Auswahl enthält das richtige Ergebnis");
        });
      }
      spiel(s, klag, wo);
    });
  });
  return A;
}"""


def angaben(s, thema, spiel):
    """Zeiten, Tipps, Regeln und Auswahlantworten eines Moduls. spiel: Funktion (Schritt, klag, wo) in JavaScript"""
    return s.evaluate(f"t => ({ANGABEN})(t, {spiel})", thema)


# ---------- Rechenkern ----------
def kern(s, L, zellen):
    """L: Paare aus Formel und dem Ergebnis, das die deutsche Version von Excel liefert"""
    for f, soll in L:
        ist = s.evaluate(
            """([f, z]) => { const w = new TABELLE.Werk({ B: z }); try { const v = w.rechne(TABELLE.lies(f), "B"); return v instanceof TABELLE.Fehler ? v.code : v } catch (e) { return e.code || String(e) } }""",
            [f, zellen],
        )
        # bool ist in Python auch eine Zahl, deshalb der Vergleich der Typen
        gleich = ist == soll and isinstance(ist, bool) == isinstance(soll, bool)
        pr(f"Kern {f}", gleich or isinstance(soll, float) and abs(ist - soll) < 1e-6, ist)


# ---------- Excel-Check ----------
LIES = """async ([b64, thema, k, n]) => {
  const d = await EXCELDATEI.lies(new File([Uint8Array.from(atob(b64), c => c.charCodeAt(0))], "Datei.xlsx"));
  return DATEICHECK.pruefe(d, THEMEN[thema].kapitel[k - 1].schritte[n - 1].auftraege, EXCELCHECK.REGELN);
}"""
SCHRITTE = """thema => THEMEN[thema].kapitel.map(k => k.schritte.map((s, i) => [s.art, i + 1, s.dateien?.[0][1], s.auftraege?.length])
  .filter(x => x[0] == 'arbeitsmappe'))"""


class Check:
    """Der Excel-Check eines Moduls. loesung: Ordner mit den Lösungen, ort: Ordner für die veränderten Dateien"""

    def __init__(self, s, thema, loesung, ort):
        self.s, self.thema, self.loesung, self.ort = s, thema, loesung, ort

    def pruefe(self, datei, k, n):
        b64 = base64.b64encode(open(datei, "rb").read()).decode()
        return self.s.evaluate(LIES, [b64, self.thema, k, n])

    def alle(self, anders=()):
        """Lösungen müssen alles erfüllen, Startdateien fast nichts. anders: (Kapitel, Schritt, Auftrag), die davon abweichen"""
        for k, S in enumerate(self.s.evaluate(SCHRITTE, self.thema), 1):
            for _, n, datei, _a in S:
                E = self.pruefe(self.loesung + os.path.basename(datei), k, n)
                for i, e in enumerate(E, 1):
                    if (k, n, i) not in anders:
                        pr(f"{k}/{n} Lösung erfüllt Auftrag {i}", e is True or e is None, e)
                E = self.pruefe(SEITE + datei, k, n)
                offen = [e for i, e in enumerate(E, 1) if (k, n, i) not in anders]
                pr(f"{k}/{n} Startdatei: nichts ist schon fertig", not any(e is True for e in offen), E)
                pr(f"{k}/{n} Hinweise sind Sätze", all(re.search(r"[.?!}:]$", e) for e in E if isinstance(e, str)), E)

    def probe(self, k, datei, n, a, aendern, soll):
        """Lösung verändern und Auftrag a prüfen. soll: True oder das, was im Hinweis stehen muss"""
        wb = load_workbook(self.loesung + datei)
        aendern(wb)
        ziel = f"{self.ort}/probe.xlsx"
        wb.save(ziel)
        e = self.pruefe(ziel, k, n)[a - 1]
        ok = e is True if soll is True else isinstance(e, str) and re.search(soll, e)
        pr(f"{k}/{n} Auftrag {a}: {soll if soll is not True else 'anderer Weg'}", ok, e)


def setze(blatt, **zellen):
    def f(wb):
        for a, v in zellen.items():
            wb[blatt][a] = v

    return f


def reihe(blatt, spalte, von, bis, formel):
    """formel mit {z} für die Zeile und {v} für die Zeile davor"""
    return setze(blatt, **{f"{spalte}{z}": formel.format(z=z, v=z - 1) for z in range(von, bis + 1)})


def regeln(blatt, *R):
    """Bedingte Formatierungen des Blatts durch diese ersetzen: (Bereich, Regel)"""

    def f(wb):
        w = wb[blatt]
        w.conditional_formatting = type(w.conditional_formatting)()
        for bereich, r in R:
            w.conditional_formatting.add(bereich, r)

    return f


def sortiere_nur(blatt, spalte, von, bis):
    """Nur eine Spalte sortieren, der Rest bleibt stehen: ein typischer Fehler"""

    def f(wb):
        w = wb[blatt]
        L = sorted((w[f"{spalte}{z}"].value for z in range(von, bis + 1)), reverse=True)
        for z, v in zip(range(von, bis + 1), L):
            w[f"{spalte}{z}"] = v

    return f


# ---------- Spiele ----------
class Spielhand:
    """Bedient ein Spiel. Jedes Modul ergänzt für seine Spiele je eine Methode mit dem Namen des Spiels"""

    ort = None  # Ordner für Bilder, sonst werden keine gemacht

    def __init__(self, s, d, wo):
        self.s, self.d, self.wo = s, d or {}, wo
        self.g = s.locator(".folie:not([hidden])")
        self.nr = 0

    def bild(self):
        if self.ort:
            self.nr += 1
            self.s.screenshot(path=f"{self.ort}/{self.wo.split()[0].replace('/', '-')}-{self.nr}.png")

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

    def stand(self, n):
        pr(f"{self.wo}: Runde {n}", self.g.locator(".sp-stand .ja").count() == n, self.satz())

    def js(self, t, *a):
        return self.s.evaluate(t, *a)

    def luegendetektor(self):
        R = self.d["runden"]
        for i, r in enumerate(R):
            wahr = self.js("([b, z]) => TABSPIEL.zeig(TABSPIEL.werkAus(b), b, z)", [self.d["blatt"], r["z"]])
            luegt = wahr != r["sagt"]
            if i < 2:
                self.klick(f'[data-w="{int(not luegt)}"]')
                self.nein()
            self.klick(f'[data-w="{int(luegt)}"]')
            if luegt:
                self.klick(f'[data-t="{r["wahl"][0]}"]')
                self.nein("bei der Auswahl")
                self.bild()
                self.klick(f'[data-t="{wahr}"]')
            self.stand(i + 1)
            if i + 1 < len(R):
                self.weiter()

    def wennbau(self):
        R = self.d["runden"]
        for i, r in enumerate(R):
            frei = self.g.locator(".wi-chip:not([disabled])")
            chip = lambda t: frei.nth([x.strip() for x in frei.all_inner_texts()].index(t)).click()
            loch = lambda n: self.klick(f'.wi-geruest [data-l="{n}"]')
            T = r["teile"]
            # Erst mit einem falschen Teil an der Stelle, zu der es am besten passt
            f = r["falsch"][0]
            j = next(
                (
                    n
                    for n, t in enumerate(T)
                    if t.strip('"') == f.strip('"')
                    or t.replace("$", "") == f.replace("$", "")
                    or t.strip("()") == f
                    or re.sub("=(?=\\d)", "", t) == re.sub("=(?=\\d)", "", f)
                ),
                0,
            )
            for n, t in enumerate(T):
                chip(f if n == j else t)
                if n + 1 < len(T):
                    loch(n)
            self.nein("falsches Teil")
            self.bild()
            loch(j)
            chip(T[j])
            self.bild()
            self.stand(i + 1)
            if i + 1 < len(R):
                self.weiter()

    def tippformel(self):
        R = self.d["runden"]
        ein = self.g.locator(".xt-eingabe input")
        for i, r in enumerate(R):
            if not i:
                ein.fill("=C4-")
                ein.press("Enter")
                self.nein("unfertige Formel")
                # Zelle anklicken statt tippen
                ein.fill("=")
                self.klick('[data-z="C4"]')
                pr(f"{self.wo}: Klick schreibt die Adresse", ein.input_value() == "=C4", ein.input_value())
            else:
                ein.fill("=C4*2")
                ein.press("Enter")
                self.nein("falsche Formel")
            ein.fill(r["soll"])
            self.bild()
            ein.press("Enter")
            self.bild()
            self.stand(i + 1)
            if i + 1 < len(R):
                self.weiter()


def spiele(s, adresse, thema, kapitel, Spiel, fehler, ort):
    """Alle Spiele der genannten Kapitel durchspielen. fehler: Liste, in der Meldungen des Browsers landen"""
    alle = s.evaluate(
        "t => THEMEN[t].kapitel.map(K => K.schritte.map(s => ({ art: s.art, name: s.name, titel: s.titel, daten: s.daten && JSON.parse(JSON.stringify(s.daten)) })))",
        thema,
    )
    for k in kapitel:
        for n, t in enumerate(alle[k - 1], 1):
            if t["art"] != "spiel":
                continue
            wo = f"{k}/{n} {t['titel']}"
            s.goto("about:blank")
            s.goto(f"{adresse}-{k}/{n}")
            s.wait_for_timeout(350)
            S = Spiel(s, t["daten"], wo)
            S.bild()
            pr(wo + ": am Anfang offen", not S.fertig())
            try:
                getattr(S, t["name"])()
            except Exception as e:
                pr(wo + " läuft durch", False, e)
                s.screenshot(path=f"{ort}/fehler-{k}-{n}.png")
                continue
            S.bild()
            pr(wo + ": gelöst", S.fertig(), S.satz())
            pr(wo + ": keine Fehler im Browser", not fehler, fehler)
            fehler.clear()

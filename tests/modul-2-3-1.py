"""Modul 2.3.1 (Kein Hahn kräht): prüft Zeiten, Tipps und Angaben, rechnet jede Aufgabe in der Datenwerkstatt mit ihrer loesung nach,
löst danach alle Aufgaben von Hand mit Maus und Tastatur (Abfragen im Baukasten, wo es geht, sonst in SQL) und spielt alle Spiele
durch, jedes zuerst mit einem Fehler und dann richtig. SQL, Berichte und das Einlesen von Dateien prüft daten.js, Übersicht, Code
und Urkunde prüft geschichten.py. Dauert etwa drei Minuten.

python3 tests/modul-2-3-1.py             alles
python3 tests/modul-2-3-1.py 5 9         nur die Aufgaben und Spiele in Kapitel 5 und 9
python3 tests/modul-2-3-1.py texte       nur Zeiten, Tipps und Angaben
python3 tests/modul-2-3-1.py werkstatt   nur die Aufgaben in der Datenwerkstatt
python3 tests/modul-2-3-1.py spiele      nur die Spiele
python3 tests/modul-2-3-1.py word        nur der Word-Check zum Serienbrief. Das Muster dazu baut erzeuger/serienbrief-2-3-1.py
python3 tests/modul-2-3-1.py frei        nur die Seite datenwerkstatt.html
python3 tests/modul-2-3-1.py bilder 5    dazu Bilder vom Anfang, aus der Mitte und vom Ende in /tmp/w/m231/spiele
python3 tests/modul-2-3-1.py 1024x690    anderer Bildschirm
"""

import base64
import json
import os
import re
import subprocess
import sys

from openpyxl import load_workbook
from playwright.sync_api import sync_playwright

from excelhilfe import Spielhand, angaben, pr, spiele, zahl
from seite import *

WAS = sys.argv[1:]
BILDER = "bilder" in WAS
KAPITEL = [int(x) for x in WAS if x.isdigit()] or list(range(1, 15))
B, H = next((map(int, x.split("x")) for x in WAS if re.fullmatch(r"\d+x\d+", x)), (1366, 768))
ALLES = ["texte", "werkstatt", "spiele", "word", "frei"]
TEILE = [t for t in ALLES if t in WAS] or (ALLES[:3] if any(x.isdigit() for x in WAS) else ALLES)
ORT = "/tmp/w/m231/spiele"
os.makedirs(ORT, exist_ok=True)

# Was für alle Module gilt, prüft angaben() in excelhilfe.py. Hier stehen die Spiele und Aufgaben dieses Moduls
SPIELE = r"""(s, klag, wo) => {
  const d = s.daten || {};
  const genau1 = (L, was) => L.filter(x => x[0] == "*").length == 1 || klag(wo, was + ": nicht genau eine richtige Antwort");
  if (s.name == "fehlerteufel") d.runden.forEach((r, n) => {
    genau1(r.wahl, "Runde " + (n + 1));
    /\{.+\}/.test(r.sql) || klag(wo, "Runde " + (n + 1) + ": keine Fehlerstelle markiert");
  });
  if (s.name == "muster") d.runden.forEach((r, n) => r.muster || r.treffer?.length || klag(wo, "Runde " + (n + 1) + " ist leer"));
  if (s.name == "foerderband") d.dinge.forEach(x => d.typen.includes(x[1]) || klag(wo, x[0] + ": unbekanntes Fach"));
  if (s.name == "objektkarte") d.runden.forEach((r, n) => d.attribute.forEach(a =>
    (r.text.match(new RegExp("\\|" + a + "[|\\]]", "g")) || []).length == 1 || klag(wo, `Runde ${n + 1}: ${a} kommt nicht genau einmal vor`)));
  if (s.name == "murks") for (const m of [...Object.keys(d.stellen), ...Object.keys(d.gut || {})])
    d.html.includes(`data-m="${m}"`) || klag(wo, m + " fehlt im Bild");
  if (s.name == "schuhkarton") d.fragen.forEach(f => d.zettel[f[1] - 1] || klag(wo, "Zettel " + f[1] + " fehlt"));
}"""

# Jede Aufgabe muss lösbar sein, darf nicht schon am Anfang erledigt sein, und eine halbe Abfrage darf nicht reichen
WERKSTATT = r"""async () => {
  await DATENSTAND.lade();
  const D = DATEN, klagen = [];
  const halb = q => {
    const L = [];
    const wo = q.match(/\sWHERE\s.*?(?=\s(?:GROUP BY|ORDER BY)\s|$)/s);
    if (wo) L.push(q.replace(wo[0], ""));
    if (/ ORDER BY /.test(q)) L.push(q.replace(/ ORDER BY .*$/s, ""));
    if (/ DESC/.test(q)) L.push(q.replace(" DESC", ""));
    if (/ AND /.test(q) && !/BETWEEN/.test(q)) L.push(q.replace(" AND ", " OR "), q.replace(/ AND (?:(?! ORDER BY ).)*/s, ""));
    for (const [a, b] of [[">= ", "> "], [" > ", " >= "], [" < ", " <= "], ["<= ", "< "], ["LIKE '%", "LIKE '"], ["%'", "'"]]) if (q.includes(a)) L.push(q.replace(a, b));
    return [...new Set(L)].filter(x => x != q);
  };
  for (const [i, k] of THEMEN.i231.kapitel.entries()) for (const [j, s] of k.schritte.entries()) if (s.art == "daten") {
    const wo = (i + 1) + "/" + (j + 1) + " " + s.titel;
    const klag = t => klagen.push(wo + ": " + t);
    const el = document.createElement("div");
    el.className = "dw";
    document.body.append(el);
    try {
      if (!s.loesung) klag("keine loesung");
      s.ziele.forEach((z, n) => {
        if (!z.t) klag(`Auftrag ${n + 1} hat keinen Text`);
        if (z.frage && z.frage.filter(x => x[0] == "*").length != 1) klag(`Frage ${n + 1} braucht genau eine richtige Antwort`);
        if ([z.frage, z.antwort, z.abfrage, z.tabelle, z.formular, z.bericht, z.brief, z.ausgabe, z.gibt, z.wahr].filter(Boolean).length != 1) klag(`Auftrag ${n + 1} hat nicht genau eine Prüfung`);
      });
      const W = DATENWERKSTATT(el, s, {});
      const stand = () => s.ziele.map((z, n) => (z.abfrage ? false : D.erledigt(W, z, n)) || !!W.antworten["b" + n]);
      stand().forEach((ok, n) => ok && klag(`Auftrag ${n + 1} ist schon am Anfang erledigt`));
      el.loese(true);
      stand().forEach((ok, n) => ok || s.ziele[n].abfrage || klag(`Die Lösung erfüllt Auftrag ${n + 1} nicht: ${D.stand(W, s.ziele[n], n)}`));
      for (const [n, z] of s.ziele.entries()) if (z.abfrage) {
        const ist = q => { try { return D.gleich(W.bank, z.abfrage, q, { streng: z.streng }); } catch (f) { if (!f.satz) throw f; return { ok: false, satz: f.satz }; } };
        if (!ist(z.abfrage).ok) klag(`Auftrag ${n + 1}: Die Musterlösung gilt nicht`);
        const E = D.sql(W.bank.kopie(), z.abfrage);
        if (E.hinweise.length && E.zeilen.length) klag(`Auftrag ${n + 1}: Hinweis zur Musterlösung: ${E.hinweise.join(" ")}`);
        for (const q of halb(z.abfrage)) { const r = ist(q); if (r.ok) klag(`Auftrag ${n + 1}: Es reicht auch ${q}`); else if (!r.satz) klag(`Auftrag ${n + 1}: keine Erklärung zu ${q}`); }
      }
      const T = W.bank.tabellen.map(t => t.name);
      if (s.nur) s.nur.forEach(n => T.includes(n) || klag("Tabelle " + n + " fehlt"));
    } catch (e) {
      klag(e.message + " " + e.stack?.split("\n")[1]);
    }
    el.remove();
  }
  // Der Browser merkt sich angefangene Datenbanken. Passt eine nicht mehr zur Aufgabe, muss die Werkstatt trotzdem aufgehen
  const s = THEMEN.i231.kapitel[5].schritte.find(s => s.art == "daten");
  for (const [name, alt] of Object.entries({ leer: {}, "ohne Datenbank": { j: null }, "unbekannte Tabelle": { j: { tabellen: [] }, st: { abfrage: { bau: { tabelle: "WEG" } } } }, "ohne Zustand": { j: new D.Bank(DATENBANKEN.fall).json() } })) {
    const el = document.createElement("div");
    el.className = "dw";
    document.body.append(el);
    DATENSTAND.arbeit.probe = alt;
    try {
      DATENWERKSTATT(el, s, { ort: "probe" });
      if (!el.querySelector(".dw-raum").children.length) klagen.push("gemerkte Datenbank (" + name + "): Die Werkstatt ist leer");
    } catch (e) {
      klagen.push("gemerkte Datenbank (" + name + "): " + e.message);
    }
    el.remove();
  }
  delete DATENSTAND.arbeit.probe;
  return klagen;
}"""


class Werk:
    """Bedient die Datenwerkstatt so wie jemand vor dem Bildschirm"""

    def __init__(self, s, wo, wurzel=".folie:not([hidden]) .dw"):
        self.s, self.wo, self.w = s, wo, wurzel
        self.g = s.locator(wurzel)

    def js(self, t, *a):
        return self.s.evaluate(
            "([w, ...a]) => { const el = document.querySelector(w), W = el.werk, D = DATEN; " + t + " }", [self.w, *a]
        )

    def klick(self, wo):
        self.g.locator(wo).first.click()

    def da(self, wo):
        return self.g.locator(wo).count() > 0

    def wahl(self, wo, wert):
        self.g.locator(wo).first.select_option(wert)

    def schreib(self, wo, text, enter=False):
        e = self.g.locator(wo).first
        e.fill(text)
        if enter:
            e.press("Enter")

    def ok(self):
        return self.js(
            "return [...el.querySelectorAll('.dw-ziele > li')].flatMap((l, i) => l.classList.contains('ok') ? [i + 1] : [])"
        )

    def soll(self, *nr):
        """Genau diese Aufträge sind erledigt"""
        ist = self.ok()
        pr(f"{self.wo}: erledigt ist {list(nr)}", ist == list(nr), [ist, self.meldung(), self.woran()])

    def meldung(self):
        return self.js("const m = el.querySelector('.dw-meldung'); return m.hidden ? '' : m.textContent")

    def woran(self):
        return self.js("return [...el.querySelectorAll('.dw-woran')].filter(x => !x.hidden).map(x => x.textContent)")

    def teil(self, t):
        if self.g.locator(f'[data-teil="{t}"][aria-pressed="false"]').count():
            self.klick(f'[data-teil="{t}"]')

    def sicht(self, x):
        if self.g.locator(f'[data-sicht="{x}"][aria-pressed="false"]').count():
            self.klick(f'[data-sicht="{x}"]')

    def sql(self, text):
        self.teil("abfrage")
        self.sicht("sql")
        self.g.locator("textarea").fill(text)
        self.klick("[data-los]")

    def baukasten(self, text):
        """Die Abfrage zusammenklicken. False, wenn sie nicht in den Baukasten passt"""
        self.teil("abfrage")
        p = self.js("return W.fest.has('bau') ? null : D.ausSQL(a[0], W.bank)", text)
        if not p:
            return False
        # Steht im SQL-Fenster noch etwas, das nicht in den Baukasten passt, erst löschen
        if self.da('[data-sicht="bau"][aria-pressed="false"]'):
            self.g.locator("textarea").fill("")
            self.sicht("bau")
        while self.da(".dw-bau [data-weg]"):
            self.klick(".dw-bau [data-weg]")
        if self.da('[data-b="tabelle"]'):
            self.wahl('[data-b="tabelle"]', p["tabelle"])
        self.klick('.dw-bau [data-spalte=""]')
        for x in p["spalten"]:
            self.klick(f'.dw-bau [data-spalte="{x}"]')
        for i, x in enumerate(p["wo"]):
            self.klick('[data-plus="wo"]')
            self.wahl(f'[data-b="wo.{i}.feld"]', x["feld"])
            self.wahl(f'[data-b="wo.{i}.op"]', x["op"])
            for f in ("wert", "wert2"):
                if x.get(f) and self.da(f'[data-b="wo.{i}.{f}"]'):
                    self.schreib(f'[data-b="wo.{i}.{f}"]', x[f])
            if i:
                self.wahl(f'[data-b="wo.{i}.v"]', x.get("v") or "UND")
        for i, x in enumerate(p["ordnung"]):
            self.klick('[data-plus="ordnung"]')
            self.wahl(f'[data-b="ordnung.{i}.feld"]', x["feld"])
            if x.get("ab"):
                self.wahl(f'[data-b="ordnung.{i}.ab"]', "ab")
        gebaut = self.js("return D.nachSQL(W.st.abfrage.bau, W.bank)")
        pr(f"{self.wo}: Baukasten schreibt dieselbe Abfrage", self.glatt(gebaut) == self.glatt(text), gebaut)
        self.klick("[data-los]")
        return True

    @staticmethod
    def glatt(t):
        return re.sub(r"\s+", " ", t).strip().lower()

    def neu(self, tabelle):
        """Tabelle anlegen"""
        self.schreib("[data-anlegen] input", tabelle, True)

    def feld(self, name, typ=None, laenge=None, pflicht=False, schluessel=False):
        """Ein neues Feld im Entwurf, oder ein vorhandenes einstellen"""
        nr = lambda: self.js("return W.bank.t(W.st.tabelle.tabelle).felder.findIndex(f => f.name == a[0])", name)
        if nr() < 0:
            self.schreib("[data-neufeld]", name, True)
        z = f'tr[data-f="{nr()}"] '
        if typ:
            self.wahl(z + '[data-was="typ"]', typ)
        if laenge:
            self.schreib(z + '[data-was="laenge"]', str(laenge), True)
        if pflicht:
            self.g.locator(z + '[data-was="pflicht"]').check()
        if schluessel:
            self.klick(z + '[data-was="schluessel"]')

    def zeile(self, **w):
        """Unten in der Tabelle einen Datensatz eintippen"""
        F = self.js("return W.bank.t(W.st.tabelle.tabelle).felder.map(f => f.name)")
        for f, t in w.items():
            e = self.g.locator(f'[data-k="neu{F.index(f)}"]')
            e.check() if t is True else e.fill(t)
        self.g.locator(f'[data-k="neu{F.index(next(f for f in w if w[f] is not True))}"]').press("Enter")

    def zelle(self, z, i, text):
        self.klick(f'tr[data-z="{z}"] td[data-s="{i}"]')
        self.s.keyboard.press("Control+a")
        self.s.keyboard.type(text)
        self.s.keyboard.press("Enter")

    def bericht(self, **w):
        for k, v in w.items():
            e = f'[data-r="{k}"]'
            if v is True:
                self.g.locator(e).check()
            elif k in ("titel", "fuss"):
                self.schreib(e, v)
            else:
                self.wahl(e, v)

    def spalten(self, *n):
        for x in n:
            self.klick(f'.dw-eig [data-spalte="{x}"]')

    def speichern(self, name):
        self.klick("[data-merke]")
        self.schreib("[data-namen] input", name, True)

    def lade(self, wo):
        with self.s.expect_download() as d:
            self.klick(wo)
        return d.value

    def bild(self, was):
        if BILDER:
            self.s.screenshot(path=f"{ORT}/w{self.wo.split()[0].replace('/', '-')}-{was}.png")


# Die richtige Antwort steht in den Daten mit einem Stern davor. Auch „*“ selbst kann eine Antwort sein
def ohne(t):
    return t[1:] if t[0] == "*" and len(t) > 1 else t


# ---------- Aufträge, die keine Abfrage und keine Frage sind: (Kapitel, Schritt): { Auftrag: so geht es } ----------
def zeugenformular(w, i):
    ort = '.dw-stein:has-text("{}")'
    if i == 1:
        for f in ("Tag", "Zeit", "Ort", "Gesehen", "Sicher"):
            w.klick(f'[data-rein="{f}"]')
    if i == 2:
        w.klick(ort.format("Ort"))
        w.wahl('[data-e="art"]', "liste")
        w.schreib('[data-e="werte"]', "Marienplatz\nTal\nIsartor\nStachus")
    if i == 3:
        w.klick(ort.format("Gesehen"))
        w.wahl('[data-e="art"]', "lang")
        w.schreib('.dw-eig [data-e="text"]', "Was hast du gesehen?")
    if i == 4:
        w.klick(ort.format("Sicher"))
        w.wahl('[data-e="art"]', "regler")
        w.schreib('.dw-eig [data-e="hilfe"]', "1 = geraten, 5 = ganz sicher")
    if i == 5:
        w.klick(ort.format("Zeit"))
        w.schreib('.dw-eig [data-e="text"]', "Um wie viel Uhr war das?")
        w.klick("[data-kopf]")
        w.schreib('[data-f="titel"]', "Zeugenaussage")


def anruf(w, tag, zeit, ort, text, sicher):
    w.teil("formular")
    for k, v in ((0, tag), (1, zeit), (3, text)):
        w.schreib(f'.dw-formular [data-k="b{k}"]', v)
    w.wahl('.dw-formular [data-k="b2"]', ort)
    w.g.locator('.dw-formular input[type="range"]').fill(sicher)
    w.klick(".dw-sicher")


def eigenes_formular(w, i):
    if i == 1:
        w.neu("WANDERTAG")
        w.feld("Nr", "AutoWert", schluessel=True)
        w.feld("Name", "Text", 40, pflicht=True)
        w.feld("Essen", "Text")
        w.feld("Schwimmen", "Ja/Nein")
        w.feld("Anzahl", "Ganze Zahl")
    if i == 2:
        w.teil("formular")
        w.klick("[data-neuform] button")
        for f in ("Name", "Essen", "Schwimmen", "Anzahl"):
            if w.da(f'[data-rein="{f}"]'):
                w.klick(f'[data-rein="{f}"]')
        w.klick('.dw-stein:has-text("Essen")')
        w.wahl('[data-e="art"]', "liste")
        w.schreib('[data-e="werte"]', "Breze\nApfel")
    if i == 3:
        w.sicht("benutzen")
        for n in ("Else", "Nils"):
            w.schreib('.dw-formular input[type="text"]', n)
            w.klick(".dw-sicher")


def brieftext(w, i):
    T = w.g.locator("textarea")
    if i == 1:
        T.click()
        w.s.keyboard.press("Control+Home")
        w.s.keyboard.type("\n\n\n\n")
        w.s.keyboard.press("Control+Home")
        for f, danach in (
            ("Vorname", " "),
            ("Nachname", "\n"),
            ("Strasse", " "),
            ("Hausnr", "\n"),
            ("PLZ", " München"),
        ):
            w.klick(f'[data-feld="{f}"]')
            w.s.keyboard.type(danach)
    if i == 2:
        n = T.input_value().index("Hallo ") + 6
        T.evaluate("(t, n) => (t.focus(), t.setSelectionRange(n, n), t.dispatchEvent(new KeyboardEvent('keyup')))", n)
        w.klick('[data-feld="Vorname"]')
    if i == 3:
        n = T.input_value().index("See hört.") + 11
        T.evaluate("(t, n) => (t.focus(), t.setSelectionRange(n, n), t.dispatchEvent(new KeyboardEvent('keyup')))", n)
        w.klick("[data-regel]")
        w.wahl('[data-w="feld"]', "Fliegt")
        w.schreib('[data-w="wert"]', "Ja")
        w.schreib('[data-w="dann"]', "Flieg direkt zum Turm.")
        w.schreib('[data-w="sonst"]', "Nimm die S-Bahn.")
        w.bild("regel")
        w.klick("[data-regelform] button")
    if i == 4:
        for _ in range(9):
            if "Falk Turm" in w.g.locator(".dw-brief").inner_text():
                break
            w.klick('[aria-label="Brief danach"]')
        t = w.g.locator(".dw-brief").inner_text()
        pr(w.wo + ": Brief an Falk", "Falk Turm\n" in t and "Hallo Falk," in t and "Flieg direkt zum Turm." in t, t)


def download(w, wo, name, kopf):
    d = w.lade(wo)
    pr(f"{w.wo}: Datei {name}", d.suggested_filename == name, d.suggested_filename)
    d.save_as(f"{ORT}/{name}")
    if name.endswith(".xlsx"):
        Z = list(load_workbook(f"{ORT}/{name}").active.iter_rows(values_only=True))
    else:
        Z = [tuple(z.split(";")) for z in open(f"{ORT}/{name}", encoding="utf-8-sig").read().splitlines()]
    pr(f"{w.wo}: Inhalt von {name}", list(Z[0]) == kopf[0] and len(Z) - 1 == kopf[1], Z[:2])


def frisch(w, sql):
    """Abfrage so eintippen, dass sie wirklich neu ist"""
    w.sql(sql)


GOLD = "SELECT Tag, Zeit, Ort, Gesehen FROM HINWEISE WHERE Gesehen LIKE '%gold%' AND Sicher >= 4"
ADRESSEN = ["Vorname", "Nachname", "Strasse", "Hausnr", "PLZ", "Fliegt"]
VON_HAND = {
    "Die verschwundene Null": {
        1: lambda w: w.zeile(Name="Vroni Wadl", PLZ="01067"),
        3: lambda w: (w.sicht("entwurf"), w.feld("PLZ", "Text")),
        4: lambda w: (w.sicht("daten"), w.zelle(3, 2, "01067")),
    },
    "Wer ist gemeint?": {
        2: lambda w: (
            w.klick('tr[data-f="0"] [data-was="schluessel"]'),
            pr(w.wo + ": Nils gibt es zweimal", "Nils" in w.meldung(), w.meldung()),
            w.feld("Nr", "AutoWert"),
        ),
        3: lambda w: w.feld("Nr", schluessel=True),
        4: lambda w: (w.sicht("daten"), w.zeile(Vorname="Max", Nachname="Imal", Tierart="Waschbär")),
    },
    "Die Tabelle SPUREN": {
        1: lambda w: w.neu("SPUREN"),
        2: lambda w: w.feld("Nr", "AutoWert", schluessel=True),
        3: lambda w: w.feld("Fund", "Text", 60, pflicht=True),
        4: lambda w: w.feld("Fundort", "Text", pflicht=True),
        5: lambda w: w.feld("Gefunden", "Datum"),
        6: lambda w: w.feld("Wert", "Währung"),
        7: lambda w: w.feld("Geklaert", "Ja/Nein"),
    },
    "Vier Fundstücke": {
        1: lambda w: w.zeile(Fund="Goldene Feder", Fundort="Turmtreppe", Gefunden="15.6.2026", Wert="0"),
        2: lambda w: w.zeile(
            Fund="Kassenzettel für einen Koffer", Fundort="Papierkorb", Gefunden="15.06.26", Wert="49,90 €"
        ),
        3: lambda w: w.zeile(Fund="Zettel: Bin mal kurz weg. G.", Fundort="Fußmatte", Gefunden="16.6.2026"),
        4: lambda w: w.zeile(
            Fund="Angebissene Breze", Fundort="Fensterbrett", Gefunden="15.6.2026", Wert="1,2", Geklaert=True
        ),
    },
    "Phils Mittagspause": {
        1: lambda w: w.feld("Gekauft", "Datum"),
        2: lambda w: w.feld("Preis", "Währung"),
        3: lambda w: w.feld("Licht", "Ja/Nein"),
        4: lambda w: w.feld("Nummer", schluessel=True),
    },
    "Dasselbe auf Debbisch": {
        1: lambda w: w.sql("CREATE TABLE ALIBIS (Nr INTEGER PRIMARY KEY, Tier VARCHAR(40), Tag DATE)"),
        2: lambda w: w.sql("INSERT INTO ALIBIS VALUES (1, 'Else Elster', '2026-06-15')"),
        3: lambda w: w.sql("INSERT INTO ALIBIS VALUES (2, 'Nils Hase', '2026-06-15')"),
    },
    "Das Zeugenformular": {i: (lambda w, i=i: zeugenformular(w, i)) for i in range(1, 6)},
    "Drei Anrufe": {
        1: lambda w: anruf(w, "2026-06-18", "09:15", "Isartor", "Eine Fahrradklingel", "5"),
        2: lambda w: anruf(w, "2026-06-17", "12:00", "Englischer Garten", "Ein Hahn oder ein Ast", "2"),
        3: lambda w: anruf(w, "2026-06-18", "10:40", "Stachus", "Federn im Taxi", "4"),
    },
    "Dein Formular": {i: (lambda w, i=i: eigenes_formular(w, i)) for i in range(1, 4)},
    "Debbie schreibt mit": {
        1: lambda w: w.sql(
            "INSERT INTO HINWEISE (Tag, Zeit, Ort, Zeuge, Gesehen, Sicher) VALUES ('2026-06-17', '09:15', 'Roseninsel', 31, 'Zwischen den Rosen sonnt sich ein goldener Hahn.', 5)"
        ),
        2: lambda w: w.sql("UPDATE HINWEISE SET Zeit = '04:30' WHERE Nr = 85"),
        3: lambda w: w.sql("DELETE FROM HINWEISE WHERE Sicher = 1"),
    },
    "Phil und der große Knall": {
        1: lambda w: (
            w.klick("[data-los]"),
            pr(
                w.wo + ": Debbie warnt",
                "alle" in w.g.locator(".dw-antworten").inner_text(),
                w.g.locator(".dw-antworten").inner_text(),
            ),
        ),
        3: lambda w: (w.klick('[data-a="zurueck"]'), w.sql("UPDATE HINWEISE SET Ort = 'Tal' WHERE Nr = 58")),
    },
    "Viel auf einmal": {
        1: lambda w: w.sql("UPDATE FAHRTEN SET Preis = Preis + 0.5 WHERE Linie = 'Fähre'"),
        2: lambda w: w.sql(
            "INSERT INTO FAHRTEN (Tag, Linie, Fahrgast, Preis) VALUES ('2026-06-18', 'U3', 'P. Schlüssel', 1.9), ('2026-06-18', 'U3', 'U. Form', 1.9)"
        ),
        3: lambda w: w.sql("DELETE FROM FAHRTEN WHERE Tag = '2026-06-14'"),
    },
    "Alle Hinweise nach Ort": {
        1: lambda w: (w.klick("[data-neubericht] button"), w.spalten("Tag", "Zeit", "Gesehen")),
        2: lambda w: w.bericht(gruppe="Ort"),
        3: lambda w: w.bericht(sort="Tag", dann="Zeit"),
        4: lambda w: w.bericht(zaehl=True, titel="Hinweise nach Ort"),
    },
    "Die Titelseite": {
        2: lambda w: w.speichern("Goldspur"),
        3: lambda w: (
            w.teil("bericht"),
            w.wahl("[data-neubericht] select", "Goldspur"),
            w.klick("[data-neubericht] button"),
            w.spalten("Tag", "Zeit", "Ort", "Gesehen"),
            w.bericht(sort="Tag", dann="Zeit"),
        ),
        4: lambda w: w.bericht(titel="Wo ist Gustl?", fuss="Quelle: Detektei Frage & Partner"),
    },
    "Was kostet die Spurensuche?": {
        1: lambda w: (
            w.klick("[data-neubericht] button"),
            w.spalten("Tag", "Fahrgast", "Preis"),
            w.bericht(gruppe="Linie"),
        ),
        2: lambda w: w.bericht(rechne="SUM", rechnefeld="Preis"),
    },
    "Wer bekommt Post?": {
        2: lambda w: w.speichern("Empfaenger"),
        3: lambda w: download(w, '[data-aus="xlsx"]', "Empfaenger.xlsx", (ADRESSEN, 10)),
    },
    "Ein Text, zehn Briefe": {i: (lambda w, i=i: brieftext(w, i)) for i in range(1, 4)},
    "Das Gästebuch kommt als CSV": {
        1: lambda w: (
            w.neu("GAESTE"),
            w.feld("Nr", "Ganze Zahl", schluessel=True),
            w.feld("Name", "Text"),
            w.feld("Anreise", "Datum"),
        ),
        2: lambda w: (
            w.sicht("daten"),
            w.zeile(Nr="3", Name="P. Wohl", Anreise="2026-06-05"),
            w.zeile(Nr="12", Name="H. Häher", Anreise="12.6.2026"),
            w.zeile(Nr="17", Name="G. Ockel", Anreise="15.06.2026"),
        ),
        4: lambda w: download(w, '[data-aus="csv"]', "GAESTE.csv", (["Nr", "Name", "Anreise"], 1)),
    },
}
# Vor einer Frage oder Antwort nachsehen, was auf dem Bildschirm steht
VORHER = {
    ("Ein Text, zehn Briefe", 4): lambda w: brieftext(w, 4),
    ("Alle Hinweise nach Ort", 5): lambda w: pr(
        w.wo + ": 9 Hinweise vom Viktualienmarkt",
        "9 Datensätze" in w.g.locator('.dw-bericht section:has(h4:text-is("Viktualienmarkt"))').inner_text(),
    ),
    ("Drei Anrufe", 4): lambda w: (
        w.teil("tabelle"),
        pr(w.wo + ": 105 Datensätze", "105" in w.g.locator(".dw-fuss").inner_text()),
    ),
}


def werkstatt(s, adresse, kapitel, fehler):
    alle = s.evaluate(
        "THEMEN.i231.kapitel.map(K => K.schritte.map(s => s.art == 'daten' ? { titel: s.titel, ziele: s.ziele.map(z => ({ frage: z.frage, antwort: z.antwort, abfrage: z.abfrage })) } : null))"
    )
    benutzt = set()
    for k in kapitel:
        for n, t in enumerate(alle[k - 1], 1):
            if not t:
                continue
            wo = f"{k}/{n} {t['titel']}"
            s.goto("about:blank")
            s.goto(f"{adresse}-{k}/{n}")
            try:
                s.locator(".folie:not([hidden]) .dw-mitte").wait_for()
                w = Werk(s, wo)
                w.soll()
                w.bild("0")
                hand = VON_HAND.get(t["titel"], {})
                benutzt.add(t["titel"])
                for i, z in enumerate(t["ziele"], 1):
                    VORHER.get((t["titel"], i), lambda w: 0)(w)
                    if z["frage"]:
                        knopf = (
                            lambda x: w.g.locator(f".dw-ziele li:nth-child({i}) .dw-frage")
                            .get_by_role("button", name=ohne(x), exact=True)
                            .click()
                        )
                        knopf(next(x for x in z["frage"] if x[0] != "*"))
                        pr(f"{wo}: falsche Antwort zählt nicht", i not in w.ok())
                        knopf(next(x for x in z["frage"] if x[0] == "*"))
                    elif z["antwort"]:
                        f = f".dw-ziele li:nth-child({i}) .dw-antwort input"
                        w.schreib(f, "Quatsch", True)
                        pr(f"{wo}: falsches Wort zählt nicht", i not in w.ok() and w.woran(), w.woran())
                        L = z["antwort"]
                        w.schreib(f, (L if isinstance(L, str) else L[0]).upper(), True)
                    elif z["abfrage"]:
                        w.baukasten(z["abfrage"]) or w.sql(z["abfrage"])
                    else:
                        hand[i](w)
                    w.bild(str(i))
                    w.soll(*range(1, i + 1))
                fertig = w.g.locator(".dw-fertig")
                pr(wo + ": gelöst", fertig.is_visible() and "Überspringen" not in s.locator(".vor").inner_text())
            except Exception as e:
                pr(wo + " läuft durch", False, str(e)[:700])
                s.screenshot(path=f"{ORT}/fehler-w{k}-{n}.png")
            pr(wo + ": keine Fehler im Browser", not fehler, fehler)
            fehler.clear()
    if len(kapitel) == 14:
        pr("Alle Lösungswege gehören zu einer Aufgabe", set(VON_HAND) <= benutzt, set(VON_HAND) - benutzt)


# ---------- Die Spiele ----------
class Spiel(Spielhand):
    ort = ORT if BILDER else None

    def naechste(self, i, n):
        self.stand(i + 1)
        if i + 1 < n:
            self.weiter()

    def auswahl(self, L, wo):
        """Knöpfe, bei denen die richtige Antwort in den Daten mit * beginnt"""
        knopf = lambda t: self.g.locator(wo).get_by_role("button", name=ohne(t), exact=True).first.click()
        knopf(next(x for x in L if x[0] != "*"))
        self.nein()
        knopf(next(x for x in L if x[0] == "*"))

    def schuhkarton(self):
        F = self.d["fragen"]
        for i, (_, n, _sql) in enumerate(F):
            for m in ([n % len(self.d["zettel"])] if not i else []) + [n - 1]:
                self.g.locator(f'.dz-karton [data-n="{m}"]').dispatch_event("click")
                self.klick(".dz-der")
                if m != n - 1:
                    self.nein("falscher Zettel")
            self.bild()
            self.stand(i + 1)
            self.s.wait_for_timeout(800)
        self.weiter()
        self.g.locator(".dz-fragen").wait_for()
        for i, (_, n, _sql) in enumerate(F):
            self.klick(f'.dz-fragen [data-f="{i}"]')
            an = self.js(
                "[...document.querySelectorAll('.folie:not([hidden]) .dz-tafel tr.an')].map(r => +r.dataset.z + 1)"
            )
            pr(f"{self.wo}: Debbie findet Zettel {n}", n in an, an)
        pr(f"{self.wo}: Debbie ist schneller", "Debbie: 0," in self.satz(), self.satz())

    def gleichzeitig(self):
        for i, richtig in enumerate((1, 2, 1)):
            while self.g.locator(".dz-los").count():
                self.klick(".dz-los")
            self.klick(f'[data-w="{0}"]')
            self.nein()
            self.bild()
            self.klick(f'[data-w="{richtig}"]')
            self.bild()
            self.naechste(i, 3)

    def zerlegen(self):
        R = self.d["runden"]
        for i, r in enumerate(R):
            naht = re.findall(r"[|~]", r["text"])
            for j, n in enumerate(naht):
                if n == "~":
                    self.klick(f'.dz-streifen [data-j="{j}"]')
                    self.nein("zu viel geschnitten")
            for j, n in enumerate(naht):
                if n == "|":
                    self.klick(f'.dz-streifen [data-j="{j}"]')
            self.bild()
            if len(r["namen"]) > 1:
                self.klick('.dz-namen [data-n="1"]')
                self.nein("falscher Name")
            for n in range(len(r["namen"])):
                self.klick(f'.dz-namen [data-n="{n}"]')
            self.bild()
            self.naechste(i, len(R))

    def objektkarte(self):
        R, A = self.d["runden"], self.d["attribute"]
        for i, r in enumerate(R):
            self.klick(f'.dz-notiz [data-a="{"-" if "|-]" in r["text"] else A[1]}"]')
            self.nein()
            for a in A:
                self.klick(f'.dz-notiz [data-a="{a}"]')
            self.bild()
            self.naechste(i, len(R))

    def foerderband(self):
        D = {x[0]: x[1] for x in self.d["dinge"]}
        for i in range(len(D)):
            wert = self.g.locator(".dz-kiste b").inner_text()
            if i < 2:
                self.klick(f'[data-t="{next(t for t in self.d["typen"] if t != D[wert])}"]')
                self.nein("falsches Fach")
            self.klick(f'[data-t="{D[wert]}"]')
            if i == 3:
                self.bild()
            self.stand(i + 1)

    def schluesselsuche(self):
        R = self.d["runden"]
        for i, r in enumerate(R):
            self.klick(f'[data-k="{-1 if r["richtig"] >= 0 else 0}"]')
            self.nein()
            f = next(j for j in range(len(r["spalten"])) if j != r["richtig"])
            self.klick(f'.dz-tafel [data-k="{f}"]')
            self.nein("taugt nicht")
            self.bild()
            self.klick(f'[data-k="{r["richtig"]}"]')
            self.bild()
            self.naechste(i, len(R))

    def zeigdrauf(self):
        F = self.d["fragen"]
        for i, (_, was, _satz) in enumerate(F):
            self.klick(f'[data-p]:not([data-p~="{was}"])')
            self.nein("woandershin gezeigt")
            self.klick(f'[data-p~="{was}"]')
            self.bild()
            self.naechste(i, len(F))

    def murks(self):
        for m in self.d.get("gut", {}):
            self.klick(f'[data-m="{m}"]')
            self.nein(m)
        for i, m in enumerate(self.d["stellen"]):
            self.klick(f'[data-m="{m}"]')
            self.stand(i + 1)
            if i == 1:
                self.bild()

    def seidebbie(self):
        R = self.d["runden"]
        for i, (sql, _) in enumerate(R):
            self.g.locator(".dz-los").wait_for()
            E = self.js(
                "([t, q]) => { const b = new DATEN.Bank({ tabellen: [t] }), E = DATEN.sql(b, q); return [E.spalten.map(s => b.feldNr(t.name, s.name)), E.herkunft] }",
                [self.d["tabelle"], sql],
            )
            self.klick(".dz-los")
            self.nein("nichts gewählt")
            for x in E[0]:
                self.klick(f'[data-sp="{x}"]')
            zuviel = next((z for z in range(len(self.d["tabelle"]["zeilen"])) if z not in E[1]), None)
            if zuviel is not None:
                self.klick(f'tbody tr[data-z="{zuviel}"]')
                self.klick(".dz-los")
                self.nein("falsche Zeile")
                self.klick(f'tbody tr[data-z="{zuviel}"]')
            for x in E[1]:
                self.klick(f'tbody tr[data-z="{x}"]')
            self.bild()
            self.klick(".dz-los")
            self.naechste(i, len(R))

    def fehlerteufel(self):
        R = self.d["runden"]
        for i, r in enumerate(R):
            self.g.locator(".dz-stellen").wait_for()
            a, e = r["sql"].index("{"), r["sql"].index("}") - 1
            T = self.js(
                "[...document.querySelectorAll('.folie:not([hidden]) .dz-stellen button')].map(b => [+b.dataset.a, +b.dataset.e])"
            )
            da = lambda x: x[1] > a and x[0] < e
            self.g.locator(".dz-stellen button").nth(next(j for j, x in enumerate(T) if not da(x))).click()
            self.nein("richtige Stelle")
            self.g.locator(".dz-stellen button").nth(next(j for j, x in enumerate(T) if da(x))).click()
            self.bild()
            self.auswahl(r["wahl"], ".dz-heilen")
            self.bild()
            self.naechste(i, len(R))

    def muster(self):
        R = self.d["runden"]
        # Von Hand überlegt, damit der Test nicht denselben Fehler macht wie das Spiel
        PASST = {
            "H_hn": ["Hahn", "Huhn", "Hohn"],
            "Gold%": ["Gold", "Goldfisch", "Goldhamster", "Gold am Turm"],
            "%fink": ["Buchfink", "Grünfink", "Fink", "Distelfink"],
        }
        LOESUNG = {"Isartor": "%tor", "S1": "S_"}
        for i, r in enumerate(R):
            if "muster" in r:
                self.g.locator(".dz-muster").wait_for()
                soll = PASST[r["muster"]]
                wort = lambda t: self.g.locator(".dz-worte").get_by_role("button", name=t, exact=True).click()
                wort(next(x for x in r["worte"] if x not in soll))
                self.nein("passt nicht")
                for x in soll:
                    wort(x)
            else:
                f = self.g.locator(".dz-eingabe input")
                f.fill(r["treffer"][0])
                f.press("Enter")
                self.nein("nur ein Wort")
                f.fill("%")
                f.press("Enter")
                self.nein("zu viel")
                self.bild()
                f.fill(LOESUNG[r["treffer"][0]])
                f.press("Enter")
            self.bild()
            self.naechste(i, len(R))

    def mengen(self):
        R = self.d["runden"]
        for i, r in enumerate(R):
            n = 1 << (len(self.d["kreise"]) + (len(r) > 3))
            falsch = next(f for f in range(n) if f not in r[1])
            self.klick(f'[data-f="{falsch}"]')
            self.klick(".dz-los")
            self.nein("falsches Feld")
            self.klick(f'[data-f="{falsch}"]')
            for f in r[1]:
                self.klick(f'[data-f="{f}"]')
            self.bild()
            self.klick(".dz-los")
            self.naechste(i, len(R))

    def rangieren(self):
        R = self.d["runden"]
        # Von Hand überlegt: Nummern der Zeilen in der richtigen Reihenfolge
        SOLL = [[0, 3, 1, 2], [2, 1, 3, 0], [1, 3, 0, 2]]
        for i in range(len(R)):
            self.g.locator(".dz-rang").wait_for()
            self.klick(f'tbody tr[data-z="{SOLL[i][-1]}"]')
            self.nein()
            for z in SOLL[i]:
                self.klick(f'tbody tr[data-z="{z}"]')
            self.bild()
            self.naechste(i, len(R))

    def strecke(self):
        S = self.d["spur"]
        for i, x in enumerate(S):
            falsch = next(o for o in self.d["orte"] if o != x[1])
            self.klick(f'[data-o="{falsch}"]')
            self.nein("falscher Ort")
            self.klick(f'[data-o="{x[1]}"]')
            self.s.wait_for_timeout(60)
            self.bild()
            self.stand(i + 1)


# ---------- Serienbrief in Word ----------
MUSTER = "/tmp/abe-serienbrief/Einladung.docx"
LIES = """async ([b64, name]) => {
  const d = await DOCX.lies(new File([Uint8Array.from(atob(b64), c => c.charCodeAt(0))], name));
  return WORDCHECK.pruefe(d, THEMEN.i231.kapitel[12].schritte.find(s => s.art == "word").auftraege);
}"""


def word(s):
    def pruefe(datei, name):
        return s.evaluate(LIES, [base64.b64encode(open(datei, "rb").read()).decode(), name])

    if not os.path.exists(MUSTER):
        subprocess.run([sys.executable, SEITE + "erzeuger/serienbrief-2-3-1.py"], check=True, capture_output=True)
    E = pruefe(MUSTER, "Gustl Mia.docx")
    pr("Serienbrief: Das Muster erfüllt alle Aufträge", all(e is True or e is None for e in E), E)
    pr("Serienbrief: Zwei Aufträge hakt man selbst ab", E.count(None) == 2, E)
    E = pruefe(SEITE + "word/abe-13-einladung.docx", "abe-13-einladung.docx")
    pr("Serienbrief: In der Vorlage ist noch nichts fertig", not any(e is True for e in E), E)
    pr("Serienbrief: Hinweise sind Sätze", all(re.search(r"[.?!]$", e) for e in E if isinstance(e, str)), E)
    Z = list(load_workbook(SEITE + "excel/abe-13-empfaenger.xlsx").active.iter_rows(values_only=True))
    pr("Empfängerliste", list(Z[0]) == ADRESSEN and len(Z) == 11 and {z[5] for z in Z[1:]} == {"Ja", "Nein"}, Z[:2])


# ---------- Seite datenwerkstatt.html ----------
GIFT = "<img src=x onerror=boese=1>"
BOESE = {
    "name": GIFT,
    "tabellen": [
        {
            "name": "GIFT",
            "felder": [
                {"name": "Nr", "typ": "AutoWert", "schluessel": True},
                {"name": "Text", "typ": "Text"},
                {"name": GIFT, "typ": "Text"},
            ],
            "zeilen": [[1, GIFT, "weg"], [2, "<script>boese=1</script>", "weg"]],
        },
        {"name": GIFT, "felder": [], "zeilen": []},
    ],
    "abfragen": [{"name": GIFT, "sql": f"SELECT '{GIFT}' FROM GIFT"}],
    "formulare": [
        {
            "name": GIFT,
            "tabelle": "GIFT",
            "titel": GIFT,
            "text": GIFT,
            "teile": [
                {"feld": "Text", "text": GIFT, "art": "liste", "werte": [GIFT, '"><b onclick=1>'], "hilfe": GIFT}
            ],
        }
    ],
    "berichte": [
        {
            "quelle": "GIFT",
            "titel": GIFT,
            "spalten": ["Text", GIFT],
            "gruppe": "Text",
            "fuss": GIFT,
            "ordnung": [{"feld": GIFT}],
        }
    ],
    "briefe": [
        {"quelle": "GIFT", "kopf": GIFT, "text": f"{GIFT} «Text» «{GIFT}» «Wenn Text = x: {GIFT} | Sonst: {GIFT}»"}
    ],
}


def frei(s, seite):
    wo = "Datenwerkstatt"
    w = Werk(s, wo, ".dw")
    auf = lambda: (
        s.goto("about:blank"),
        s.goto(seite),
        s.wait_for_function("document.querySelector('.dw')?.werk"),
        s.wait_for_timeout(150),
    )
    auf()
    N = s.evaluate(
        "BEISPIELE_231.map(b => [b[0], b[3]?.length ?? new DATEN.Bank(typeof b[2] == 'string' ? DATENBANKEN[b[2]] : b[2]).tabellen.length])"
    )
    for i, (name, n) in enumerate(N):
        s.locator("#beispiel").select_option(str(i))
        pr(f"{wo}: Beispiel {name}", w.js("return W.bank.tabellen.length") == n and w.meldung())
        pr(f"{wo}: verrät nichts", not w.js("return W.bank.tabellen.some(t => t.name == 'GAESTE')"))
    s.locator("#beispiel").select_option("1")
    w.teil("abfrage")
    w.wahl("[data-alte]", "0")
    t = w.g.locator(".dw-ergebnis").inner_text()
    pr(wo + ": gespeicherte Abfrage mit JOIN", "Butterbreze" in t and "302" in t, t[:300])
    # Alles selbst bauen: Tabelle, Abfrage, Formular, Bericht, Brief
    s.locator('[data-fr="neu"]').click()
    pr(wo + ": leer", w.js("return W.bank.tabellen.length") == 0)
    w.teil("tabelle")
    w.neu("RADL")
    w.feld("Nr", "AutoWert", schluessel=True)
    w.feld("Farbe", "Text", 20)
    w.sicht("daten")
    w.zeile(Farbe="rot")
    w.zeile(Farbe="blau")
    w.sql("SELECT Farbe FROM RADL ORDER BY Farbe")
    pr(
        wo + ": Abfrage",
        "blau\nrot" in w.g.locator(".dw-ergebnis").inner_text(),
        w.g.locator(".dw-ergebnis").inner_text(),
    )
    w.speichern("Farben")
    w.teil("bericht")
    w.klick("[data-neubericht] button")
    w.spalten("Farbe")
    w.teil("brief")
    w.g.locator("textarea").fill("Hallo «Farbe»")
    vorher = w.js("return JSON.stringify(W.bank.json())")
    # Speichern und wieder öffnen
    d = None
    with s.expect_download() as x:
        s.locator('[data-fr="sichern"]').click()
    d = x.value
    pr(wo + ": Dateiname", d.suggested_filename == "Meine Datenbank.json", d.suggested_filename)
    d.save_as(ORT + "/bank.json")
    s.locator("#beispiel").select_option("2")
    datei = s.locator("input[type=file]")
    datei.nth(0).set_input_files(ORT + "/bank.json")
    s.wait_for_timeout(250)
    pr(
        wo + ": Datei kommt gleich zurück",
        w.js(
            "const o = x => JSON.stringify(D.reinige(JSON.parse(x))); return o(JSON.stringify(W.bank.json())) == o(a[0])",
            vorher,
        ),
    )
    w.klick('[data-a="zurueck"]')
    pr(wo + ": Rückgängig nach dem Öffnen", w.js("return W.bank.tabellen[0].name") == "PLANETEN")
    # CSV einlesen
    open(ORT + "/Meine Räder.csv", "w", encoding="cp1252").write(
        "Nr;Farbe;Preis;Gekauft\r\n1;grün;249,00 €;3.4.2025\r\n2;blau;99,50 €;1.2.2026\r\n"
    )
    datei.nth(1).set_input_files(ORT + "/Meine Räder.csv")
    s.wait_for_timeout(250)
    pr(
        wo + ": CSV",
        w.js("const t = W.bank.t('MEINE_RÄDER'); return t && [t.felder.map(f => f.typ), t.zeilen]")
        == [
            ["AutoWert", "Text", "Währung", "Datum"],
            [[1, "grün", 249, "2025-04-03"], [2, "blau", 99.5, "2026-02-01"]],
        ],
        w.meldung(),
    )
    for name, inhalt, satz in (
        ("liste.xlsx", "PK", "als CSV-Datei"),
        ("kaputt.json", '{"tabellen": [', "kann ich nicht lesen"),
        ("fremd.json", '{"a": 1}', "steckt keine Datenbank"),
        ("leer.csv", "", "keine Datensätze"),
    ):
        open(f"{ORT}/{name}", "w").write(inhalt)
        datei.nth(0).set_input_files(f"{ORT}/{name}")
        s.wait_for_timeout(150)
        pr(f"{wo}: {name}", satz in w.meldung(), w.meldung())
    # Eine böse Datei richtet nichts an
    json.dump(BOESE, open(ORT + "/boese.json", "w", encoding="utf-8"))
    datei.nth(0).set_input_files(ORT + "/boese.json")
    s.wait_for_timeout(250)
    pr(wo + ": böse Datei, eine Tabelle", w.js("return W.bank.tabellen.map(t => t.name)") == ["GIFT"])
    w.sicht("entwurf")
    for t in ("abfrage", "formular", "bericht", "brief"):
        w.teil(t)
        if t == "abfrage":
            w.wahl("[data-alte]", "0")
        if t == "formular":
            for x in ("benutzen", "entwurf"):
                w.sicht(x)
                s.wait_for_timeout(60)
            w.klick(".dw-stein")
        s.wait_for_timeout(120)
    pr(
        wo + ": nichts ausgeführt",
        s.evaluate("typeof boese") == "undefined" and not w.da(".dw-raum script, .dw-raum img[src=x]"),
    )
    # Merken nur mit Häkchen
    pr(wo + ": ohne Häkchen wird nichts gemerkt", s.evaluate("localStorage.length") == 0)
    s.locator("#beispiel").select_option("2")
    s.locator("#merk").check()
    auf()
    pr(wo + ": gemerkt", w.js("return W.bank.tabellen[0].name") == "PLANETEN" and "Willkommen zurück" in w.meldung())
    s.locator("#merk").uncheck()
    pr(wo + ": vergessen", s.evaluate("localStorage.length") == 0)
    s.goto("about:blank")
    s.goto(seite + "#b=2")
    s.wait_for_function("document.querySelector('.dw')?.werk")
    pr(wo + ": Link auf ein Beispiel", w.js("return W.bank.tabellen[0].name") == "ARTIKEL")


with sync_playwright() as p:
    b = p.chromium.launch()
    s = b.new_page(viewport={"width": B, "height": H}, reduced_motion="reduce", locale="de-DE", accept_downloads=True)
    fehler = []
    s.on("pageerror", lambda e: fehler.append(str(e) + str(e.stack)[:300]))
    s.on("console", lambda m: m.type == "error" and fehler.append(m.text))
    u = server() + "informatik.html"
    s.goto(u)
    if "texte" in TEILE:
        klagen = [x for x in angaben(s, "i231", SPIELE) if not x.endswith("nichts in Excel")]
        pr("Angaben", not klagen, "\n  ".join(klagen))
        klagen = s.evaluate(WERKSTATT)
        pr("Aufgaben in der Datenwerkstatt", not klagen, "\n  ".join(klagen))
    if "werkstatt" in TEILE:
        werkstatt(s, u + "#10-ii-i231", KAPITEL, fehler)
    if "spiele" in TEILE:
        spiele(s, u + "#10-ii-i231", "i231", KAPITEL, Spiel, fehler, ORT)
    if "word" in TEILE:
        word(s)
    if "frei" in TEILE:
        frei(s, u.replace("informatik", "datenwerkstatt"))
    pr("Keine Fehler im Browser", not fehler, fehler)
    b.close()
print(f"{zahl['gut']} gut, {zahl['schlecht']} Fehler")
sys.exit(zahl["schlecht"] > 0)

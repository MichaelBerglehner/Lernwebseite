"""Modul 2.2.1 (Wiebke ist unschuldig): prüft Zeiten, Tipps und Angaben, den Rechenkern, den Excel-Check mit Startdateien,
Lösungen und typischen Fehlern und spielt im Browser alle Spiele durch, jedes zuerst mit einem Fehler und dann richtig.
Übersicht, Code und Urkunde prüft geschichten.py. Dauert etwa zwei Minuten.
Vorher einmal starten: python3 erzeuger/excel-2-2-1.py (legt die Lösungen in /tmp/wiebke ab).

python3 tests/modul-2-2-1.py             alles
python3 tests/modul-2-2-1.py 5 9         nur die Spiele in Kapitel 5 und 9
python3 tests/modul-2-2-1.py texte       nur Zeiten, Tipps und Angaben
python3 tests/modul-2-2-1.py excel       nur Rechenkern und Excel-Check
python3 tests/modul-2-2-1.py bilder 5    dazu Bilder vom Anfang, aus der Mitte und vom Ende in /tmp/w/m221
python3 tests/modul-2-2-1.py 390x664     anderer Bildschirm
"""

import base64
import datetime as dt
import os
import re
import sys

from openpyxl import load_workbook
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import PatternFill
from playwright.sync_api import sync_playwright

from seite import *

WAS = sys.argv[1:]
BILDER = "bilder" in WAS
KAPITEL = [int(x) for x in WAS if x.isdigit()] or list(range(1, 15))
B, H = next((map(int, x.split("x")) for x in WAS if re.fullmatch(r"\d+x\d+", x)), (1366, 768))
ORT = "/tmp/w/m221"
LOESUNG = "/tmp/wiebke/"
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
  THEMEN.i221.kapitel.forEach((K, k) => {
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
      if (s.name == "formatcode") d.runden.forEach(r => {
        const w = Array.isArray(r.w) ? TABELLE.eingabe(r.w[0]).w : r.w;
        const t = TABELLE.zeig(w, r.code).t;
        if (t != r.soll) klag(wo, r.code + " liefert " + t + " statt " + r.soll);
        (r.proben || []).forEach(([p, soll]) => {
          const x = TABELLE.zeig(Array.isArray(p) ? TABELLE.eingabe(p[0]).w : p, r.code).t;
          if (x != soll) klag(wo, r.code + " liefert bei " + p + " " + x + " statt " + soll);
        });
      });
      if (s.name == "register") d.runden.forEach(r => {
        const [b, z] = r.ziel.split("!");
        if (d.blaetter[b.replace(/'/g, "")]?.zellen[z] === undefined) klag(wo, r.ziel + " ist leer");
      });
    });
  });
  // Die Lösung des Spiels „Gegenüberstellung“ muss zur Excel-Datei passen
  return A;
}"""

LIES = """async ([b64, k, n]) => {
  const d = await EXCELDATEI.lies(new File([Uint8Array.from(atob(b64), c => c.charCodeAt(0))], "Datei.xlsx"));
  return DATEICHECK.pruefe(d, THEMEN.i221.kapitel[k - 1].schritte[n - 1].auftraege, EXCELCHECK.REGELN);
}"""

# Rechenkern: Formel, Ergebnis wie in der deutschen Version von Excel
KERN = [
    ("=AUFRUNDEN(35*1000/74;0)", 473),
    ("=RUNDEN(2273,6;-2)", 2300),
    ("=ABRUNDEN(2273,6;-3)", 2000),
    ("=ABRUNDEN(-2,5;0)", -2),
    ('=WENN(5>5;"ja";"nein")', "nein"),
    ('=WENN("Ja"="ja";1;0)', 1),
    ("=STUNDE(0,068055555555)*60+MINUTE(0,068055555555)", 98),
    ("=-2^2", 4),
    ("=2^-1", 0.5),
    ("=50%*10", 5),
    ("=ANZAHL2(A1:A4)", 3),
    ("=ANZAHL(A1:A4)", 2),
    ("=MITTELWERT(A1:A4)", 6),
    ('=ZÄHLENWENN(A1:A4;">4")', 1),
    ('=SUMMEWENN(A1:A4;"<>x";A1:A4)', 12),
    ("=A1+A2", "#WERT!"),
    ("=1/0", "#DIV/0!"),
]


def pruefe(s, datei, k, n):
    return s.evaluate(LIES, [base64.b64encode(open(datei, "rb").read()).decode(), k, n])


def excel(s):
    """Lösungen müssen alles erfüllen, Startdateien fast nichts. Dazu andere richtige Wege und typische Fehler"""
    if not os.path.exists(LOESUNG + "wiebke-14-himbeereis.xlsx"):
        sys.exit("Es fehlen die Lösungen: python3 erzeuger/excel-2-2-1.py")
    for f, soll in KERN:
        ist = s.evaluate(
            """f => { const w = new TABELLE.Werk({ B: { A1: 4, A2: "x", A3: 8 } }); try { const v = w.rechne(TABELLE.lies(f), "B"); return v instanceof TABELLE.Fehler ? v.code : v } catch (e) { return e.code || String(e) } }""",
            f,
        )
        pr(f"Kern {f}", ist == soll or isinstance(soll, float) and abs(ist - soll) < 1e-9, ist)
    K = s.evaluate(
        "THEMEN.i221.kapitel.map(k => k.schritte.map((s, i) => [s.art, i + 1, s.dateien?.[0][1], s.auftraege?.length, !!s.zusatz]).filter(x => x[0] == 'arbeitsmappe'))"
    )
    # Diese Aufträge verlangen eine Änderung, die in der Lösung nicht steht
    ANDERS = {(1, 5, 3), (8, 6, 1), (11, 3, 6)}
    for k, S in enumerate(K, 1):
        for _, n, datei, anzahl, _z in S:
            name = os.path.basename(datei)
            E = pruefe(s, LOESUNG + name, k, n)
            for i, e in enumerate(E, 1):
                if (k, n, i) not in ANDERS:
                    pr(f"{k}/{n} Lösung erfüllt Auftrag {i}", e is True or e is None, e)
            E = pruefe(s, SEITE + datei, k, n)
            pr(f"{k}/{n} Startdatei: nichts ist schon fertig", not any(e is True for e in E), E)
            pr(f"{k}/{n} Hinweise sind Sätze", all(re.search(r"[.?!}:]$", e) for e in E if isinstance(e, str)), E)

    schritt = {(k, x[2]): x[1] for k, S in enumerate(K, 1) for x in reversed(S)}

    def probe(k, datei, n, a, aendern, soll):
        """Lösung verändern und Auftrag a prüfen. soll: True oder das, was im Hinweis stehen muss"""
        wb = load_workbook(LOESUNG + datei)
        aendern(wb)
        ziel = f"{ORT}/probe.xlsx"
        wb.save(ziel)
        e = pruefe(s, ziel, k, n)[a - 1]
        ok = e is True if soll is True else isinstance(e, str) and re.search(soll, e)
        pr(f"{k}/{n} Auftrag {a}: {soll if soll is not True else 'anderer Weg'}", ok, e)

    def setze(blatt, **zellen):
        def f(wb):
            for a, v in zellen.items():
                wb[blatt][a] = v

        return f

    def reihe(blatt, spalte, von, bis, formel):
        """formel mit {z} für die Zeile"""
        return setze(blatt, **{f"{spalte}{z}": formel.format(z=z, v=z - 1) for z in range(von, bis + 1)})

    rot = PatternFill("solid", start_color="FFC7CE", end_color="FFC7CE")
    gruen = PatternFill("solid", start_color="C6EFCE", end_color="C6EFCE")

    def regeln(blatt, *R):
        def f(wb):
            w = wb[blatt]
            w.conditional_formatting = type(w.conditional_formatting)()
            for bereich, r in R:
                w.conditional_formatting.add(bereich, r)

        return f

    def sortiere_nur(blatt, spalte, von, bis):
        def f(wb):
            w = wb[blatt]
            L = sorted((w[f"{spalte}{z}"].value for z in range(von, bis + 1)), reverse=True)
            for z, v in zip(range(von, bis + 1), L):
                w[f"{spalte}{z}"] = v

        return f

    def filtere(wb):
        w = wb["Zeugen"]
        w.auto_filter.ref = "A4:E28"
        for z in range(5, 29):
            w.row_dimensions[z].hidden = w[f"C{z}"].value != "Hund"

    def halb_gefiltert(wb):
        filtere(wb)
        wb["Zeugen"].row_dimensions[20].hidden = False

    b01, b02, b03, b04 = (
        "wiebke-01-buffet.xlsx",
        "wiebke-02-flugrechner.xlsx",
        "wiebke-03-kruemel.xlsx",
        "wiebke-04-zeugen.xlsx",
    )
    V = [
        (1, b01, 4, 1, reihe("Buffet", "E", 5, 11, "=B{z}-(C{z}+D{z})"), True),
        (1, b01, 4, 1, setze("Buffet", E5=1), "fester Wert"),
        (1, b01, 4, 1, setze("Buffet", E9=None), "Zieh die Formel"),
        (1, b01, 4, 1, reihe("Buffet", "E", 5, 11, "=C{z}+D{z}-B{z}"), "E5"),
        (1, b01, 4, 2, setze("Buffet", B12="=B5+B6+B7+B8+B9+B10+B11"), "SUMME"),
        (1, b01, 4, 3, reihe("Buffet", "G", 5, 11, "=B{z}*F{z}"), "verkauft"),
        (1, b01, 4, 5, setze("Buffet", B14="=E12/B12*100"), "B14"),
        (1, b01, 5, 1, reihe("Helferpreise", "C", 6, 12, "=B{z}*B3"), True),
        (
            1,
            b01,
            5,
            1,
            lambda wb: [wb["Helferpreise"].__setitem__(f"C{z}", f"=B{z}*B{z - 3}") for z in range(6, 13)],
            r"\$B\$3",
        ),
        (1, b01, 5, 3, setze("Helferpreise", B3=0.3), True),
        (2, b02, 3, 1, setze("Flugrechner", B10="=35*1000"), "B10"),
        (2, b02, 3, 3, setze("Flugrechner", B12="=ROUND(B11,0)"), "AUFRUNDEN"),
        (2, b02, 3, 3, setze("Flugrechner", B12="=CEILING(B11,1)"), True),
        (2, b02, 3, 5, setze("Flugrechner", B16="=ROUNDUP(1000*B5/B6,0)"), True),
        (2, b02, 3, 5, setze("Flugrechner", B16="=ROUNDUP(B5,0)*1000/B6"), "Klammer"),
        (3, b03, 3, 1, setze("Krümelwaage", F6="=COUNT(C5:C18)"), "ANZAHL2"),
        (3, b03, 3, 4, setze("Krümelwaage", F12="=AVERAGE(C5:C18)"), "RUNDEN"),
        (3, b03, 3, 5, setze("Krümelwaage", F13="=ROUND(SUM(C5:C18),1)/1000"), "F13"),
        (4, b04, 3, 1, setze("Zeugen", H5='=COUNTIF(C5:C28,"Hund")'), True),
        (
            4,
            b04,
            3,
            2,
            lambda wb: [wb["Zeugen"].__setitem__(f"H{z}", f"=COUNTIF(C{z}:C{z + 23},G{z})") for z in range(5, 9)],
            r"\$",
        ),
        (4, b04, 3, 6, setze("Zeugen", H11='=COUNTIF(D5:D28,"<=10")'), "H11"),
        (4, b04, 3, 6, setze("Zeugen", H12='=COUNTIF(E5:E28,">3")'), True),
        (
            5,
            "wiebke-05-wenn.xlsx",
            4,
            1,
            reihe("Fundstücke", "C", 6, 14, '=IF(B{z}<$B$3,"tragbar","zu schwer")'),
            "74|C10",
        ),
        (5, "wiebke-05-wenn.xlsx", 4, 1, reihe("Fundstücke", "C", 6, 14, '=IF(B{z}>$B$3,"zu schwer","tragbar")'), True),
        (5, "wiebke-05-wenn.xlsx", 5, 2, setze("Steckbrief", B12=6), "fester Wert"),
        (6, "wiebke-06-beutebuch.xlsx", 3, 2, reihe("Beutebuch", "E", 6, 17, '=IF(D{z}>$B$3,"ja","nein")'), "40"),
        (
            6,
            "wiebke-06-beutebuch.xlsx",
            3,
            3,
            reihe("Beutebuch", "F", 6, 17, "=IF(D{z}>$B$3,D{z}-$B$3*$E$3,0)"),
            "Klammern",
        ),
        (6, "wiebke-06-beutebuch.xlsx", 3, 3, reihe("Beutebuch", "F", 6, 17, "=MAX(0,D{z}-$B$3)*$E$3"), True),
        (
            6,
            "wiebke-06-beutebuch.xlsx",
            3,
            4,
            reihe("Beutebuch", "G", 6, 17, '=IF(D{z}=MAX(D{z}:D17),"Rekord","")'),
            "G",
        ),
        (7, "wiebke-07-alibi.xlsx", 3, 2, reihe("Flugbuch", "E", 6, 13, "=D{z}*24*60"), True),
        (7, "wiebke-07-alibi.xlsx", 3, 2, reihe("Flugbuch", "E", 6, 13, "=MINUTE(D{z})"), "E8.*länger als eine Stunde"),
        (
            7,
            "wiebke-07-alibi.xlsx",
            3,
            5,
            reihe("Flugbuch", "H", 6, 13, '=IF(F{z}*G{z}=1,"unterwegs","im Nest")'),
            True,
        ),
        (
            7,
            "wiebke-07-alibi.xlsx",
            3,
            5,
            reihe("Flugbuch", "H", 6, 13, '=IF(F{z}+G{z}>=1,"unterwegs","im Nest")'),
            "H6",
        ),
        (8, "wiebke-08-kartei.xlsx", 3, 1, sortiere_nur("Arten", "A", 5, 13), "Strg"),
        (8, "wiebke-08-kartei.xlsx", 6, 1, filtere, True),
        (8, "wiebke-08-kartei.xlsx", 6, 1, halb_gefiltert, "zu viel"),
        (9, "wiebke-09-spur.xlsx", 2, 2, setze("Hofplan", P6="l14"), True),
        (9, "wiebke-09-spur.xlsx", 2, 2, setze("Hofplan", P6="K12"), "endet die Spur nicht"),
        (
            9,
            "wiebke-09-spur.xlsx",
            3,
            1,
            regeln("Ampel", ("E5:E28", CellIsRule(operator="greaterThan", formula=["3"], fill=gruen))),
            True,
        ),
        (
            9,
            "wiebke-09-spur.xlsx",
            3,
            1,
            regeln("Ampel", ("E5:E28", CellIsRule(operator="greaterThan", formula=["4"], fill=gruen))),
            "soll farbig sein",
        ),
        (
            9,
            "wiebke-09-spur.xlsx",
            3,
            1,
            regeln("Ampel", ("E5:E28", CellIsRule(operator="greaterThan", formula=["3"], fill=rot))),
            "grün",
        ),
        (
            9,
            "wiebke-09-spur.xlsx",
            6,
            1,
            regeln(
                "Ganze Zeile",
                (
                    "A5:E28",
                    FormulaRule(formula=["D5<10"], fill=PatternFill("solid", start_color="BDD7EE", end_color="BDD7EE")),
                ),
            ),
            "farbig|Farbe",
        ),
        (
            10,
            "wiebke-10-labor.xlsx",
            3,
            2,
            lambda wb: [setattr(wb["Labor"][f"B{z}"], "number_format", "ddd\\,\\ dd\\.mm\\.") for z in range(5, 11)],
            True,
        ),
        (
            10,
            "wiebke-10-labor.xlsx",
            3,
            3,
            lambda wb: [setattr(wb["Labor"][f"D{z}"], "number_format", '0.00\\ "mg"') for z in range(5, 11)],
            "95.000,00 mg",
        ),
        (10, "wiebke-10-labor.xlsx", 3, 4, setze("Labor", F5="473 Flüge"), "steht Text"),
        (
            10,
            "wiebke-10-labor.xlsx",
            3,
            5,
            lambda wb: [setattr(wb["Labor"][f"G{z}"], "number_format", '0\\ "Punkte"') for z in range(5, 11)],
            "rot",
        ),
        (11, "wiebke-11-akte.xlsx", 3, 2, setze("Deckblatt", B5=473), "fehlt noch die Formel|fester Wert"),
        (11, "wiebke-11-akte.xlsx", 3, 3, setze("Deckblatt", B8="='Krümel Labor'!B8"), "B8"),
        (11, "wiebke-11-akte.xlsx", 3, 4, reihe("Deckblatt", "C", 11, 14, "=B{z}*Konstanten!B4"), True),
        (
            11,
            "wiebke-11-akte.xlsx",
            3,
            4,
            lambda wb: [wb["Deckblatt"].__setitem__(f"C{z}", f"=B{z}*Konstanten!B{z - 7}") for z in range(11, 15)],
            r"\$",
        ),
        (11, "wiebke-11-akte.xlsx", 3, 6, setze("Konstanten", B5=0.2), True),
        (13, "wiebke-13-verdacht.xlsx", 3, 1, reihe("Verdächtige", "G", 5, 12, "=IF(C{z}>Tat!$B$4,1,0)"), "G5|C5"),
        (14, "wiebke-14-himbeereis.xlsx", 2, 1, reihe("Verkauf", "G", 5, 16, '=IF(E{z}="nein",F{z},0)'), True),
        (
            14,
            "wiebke-14-himbeereis.xlsx",
            3,
            2,
            reihe("Auswertung", "E", 5, 7, '=IF(D{z}>=Angaben!$B$5,"Diebstahl","alles gut")'),
            "erlaubt",
        ),
    ]
    for k, datei, n, a, f, soll in V:
        probe(k, datei, n, a, f, soll)
    assert schritt, dt  # beide werden für Proben gebraucht, die man hier ergänzt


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

    def stand(self, n):
        pr(f"{self.wo}: Runde {n}", self.g.locator(".sp-stand .ja").count() == n, self.satz())

    def js(self, t, *a):
        return self.s.evaluate(t, *a)

    # Jedes Spiel hat eine Methode mit seinem Namen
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

    def datenfluss(self):
        A = self.d["aufgaben"]
        for i, a in enumerate(A):
            if a.get("art") == "formel":
                self.klick(f'[data-f="{a["wahl"][0]}"]')
                self.nein()
                self.bild()
                self.klick(f'[data-f="{a["f"]}"]')
            else:
                N = self.js("a => PLAENE.knoten(a.f, { namen: a.namen, aus: a.aus }).N.map(q => [q.i, q.t, q.art])", a)
                lege = lambda t, p: (
                    self.klick(f'.wi-chip:not([disabled]):text-is("{t}")'),
                    self.klick(f'[data-k="{p}"]'),
                )
                falsch = next((f for f in a.get("falsch", []) if f[0] == "fn"), None)
                for p, t, art in N:
                    if i == 0 and art == "ein":
                        self.klick(f'.wi-chip:text-is("{t}")')
                        self.klick(f'[data-k="{next(q for q, _, x in N if x != "ein")}"]')
                        self.nein("falsche Form")
                        self.klick(f'[data-k="{p}"]')
                    elif falsch and art == "fn":
                        lege(falsch[1], p)
                    else:
                        lege(t, p)
                self.bild()
                if falsch:
                    self.nein("falscher Rechenschritt")
                    p, t = next((p, t) for p, t, art in N if art == "fn")
                    self.klick(f'[data-k="{p}"]')
                    lege(t, p)
            self.bild()
            self.stand(i + 1)
            if i + 1 < len(A):
                self.weiter()

    def anzeige(self):
        self.klick(".wi-weg")
        self.bild()
        for a in ("B2", "B3", "B4"):
            self.klick(f'[data-l="{a}"]')
        self.stand(1)
        self.bild()
        self.weiter()
        for a in ("B2", "B3", "B4"):
            self.klick(f'[data-l="{a}"]')
        self.stand(2)
        self.weiter()
        for i, w in enumerate((0, 1, 0, 1)):
            if not i:
                self.klick('[data-w="1"]')
                self.nein()
            self.klick(f'[data-w="{w}"]')
            self.bild()

    def zaehlenwenn(self):
        R = self.d["runden"]
        for i, r in enumerate(R):
            T = r["teile"]
            w = (
                lambda j, t: self.g.locator(f'[data-j="{j}"]')
                .filter(has_text=re.compile("^" + re.escape(t) + "$"))
                .first.click()
            )
            for j, t in enumerate(T):
                w(j, t[1])
            if len(T[-1]) > 2:
                w(len(T) - 1, T[-1][2])
                self.klick(".wi-los")
                self.s.wait_for_timeout(900)
                self.nein()
                self.bild()
                w(len(T) - 1, T[-1][1])
            self.klick(".wi-los")
            self.s.wait_for_timeout(900)
            self.bild()
            self.stand(i + 1)
            if i + 1 < len(R):
                self.weiter()

    def stempel(self):
        L = [(f, w) for f in self.d["faelle"] for w in f["werte"]]
        for i, (f, w) in enumerate(L):
            ja = self.js(
                "([f, w]) => new TABELLE.Werk({ B: { B1: w } }).rechne(TABELLE.lies('=' + f), 'B')", [f["f"], w]
            )
            if i == 2:
                self.klick(f'[data-w="{int(not ja)}"]')
                self.nein()
            self.klick(f'[data-w="{int(ja)}"]')
            self.bild()
            self.stand(i + 1)
            self.s.wait_for_timeout(120)

    def planfeld(self):
        R = self.d["runden"]
        for i, r in enumerate(R):
            T = self.js(
                "r => [...TABELLE.lies(r.f).A.map(e => TABELLE.deutsch(e)), ...r.falsch].map(c => PLAENE.worte(TABELLE.lies('=' + c), r.namen) + (/[<>=]/.test(c) ? '?' : ''))",
                r,
            )
            lege = lambda t, p: (self.klick(f'.wi-chip:text-is("{t}")'), self.klick(f'rect[data-st="{p}"]'))
            if not i:
                self.klick(f'.wi-chip:text-is("{T[1]}")')
                self.klick('rect[data-st="frage"]')
                self.nein("Antwort statt Frage")
                self.klick(f'.wi-chip:text-is("{T[1]}")')
            lege(T[3], "frage")
            lege(T[1], "ja")
            lege(T[2], "nein")
            self.nein("falsche Frage")
            self.bild()
            self.klick('rect[data-st="frage"]')
            lege(T[0], "frage")
            self.bild()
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
                    if t.strip('"') == f.strip('"') or t.replace("$", "") == f.replace("$", "") or t.strip("()") == f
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

    def uhrwerk(self):
        R = self.d["runden"]
        for i, r in enumerate(R):
            if r["art"] == "stell":
                h, m = map(int, r["zeit"].split(":"))
                if not i:
                    self.klick(".wi-uhr-unten button")
                    self.nein()
                self.g.locator("input[type=range]").fill(str(h * 60 + m))
                self.bild()
                self.klick(".wi-uhr-unten button")
            else:
                self.klick(f'[data-w="{r["wahl"][0]}"]')
                self.nein()
                self.klick(f'[data-w="{r["antwort"]}"]')
            self.stand(i + 1)
            if i + 1 < len(R):
                self.weiter()
        self.bild()

    def umsortieren(self):
        R = self.d["runden"]
        for i, r in enumerate(R):
            self.klick(".wi-los")
            self.nein("ohne Spalte")

            def stelle(nach):
                for e, (sp, ri) in enumerate(nach):
                    if not self.g.locator(f'select[data-e="{e}"]').count():
                        self.klick(".wi-dazu")
                    self.g.locator(f'select[data-e="{e}"]').select_option(sp)
                    if self.g.locator(f'[data-r="{e}"]').inner_text().startswith("ab") != (ri == "ab"):
                        self.klick(f'[data-r="{e}"]')

            stelle([[r["nach"][0][0], "auf" if r["nach"][0][1] == "ab" else "ab"]])
            self.klick(".wi-los")
            self.nein("falsche Richtung")
            self.bild()
            stelle(r["nach"])
            self.klick(".wi-los")
            self.bild()
            self.stand(i + 1)
            if i + 1 < len(R):
                self.weiter()

    def faerben(self):
        R = self.d["runden"]
        for i, r in enumerate(R):
            z = r["ziel"]
            self.g.locator("[name=op]").select_option(z["op"])
            self.g.locator("[name=w]").fill("99")
            self.klick(f'[data-f="{z["farbe"]}"]')
            self.klick(".wi-regelform .laden")
            self.nein("falscher Wert")
            self.bild()
            self.g.locator("[name=w]").fill(str(z["w"]))
            if not i:
                self.klick('[data-f="blau"]')
                self.klick(".wi-regelform .laden")
                pr(f"{self.wo}: falsche Farbe", "Farbe" in self.satz(), self.satz())
                self.klick(f'[data-f="{z["farbe"]}"]')
            self.klick(".wi-regelform .laden")
            self.bild()
            self.stand(i + 1)
            if i + 1 < len(R):
                self.weiter()

    def formatcode(self):
        R = self.d["runden"]
        ein = self.g.locator(".xt-eingabe input")
        for i, r in enumerate(R):
            ein.fill("0 mg" if i == 0 else f'"{r["soll"]}"' if i == 1 else "0")
            ein.press("Enter")
            self.nein()
            self.bild()
            ein.fill("")
            if i == 0:
                for c in ("0,00", " ", '"mg"'):
                    self.g.locator(f".wi-chip[data-c='{c}']").click()
            else:
                ein.fill(r["code"])
            self.bild()
            ein.press("Enter")
            self.stand(i + 1)
            if i + 1 < len(R):
                self.weiter()

    def register(self):
        R = self.d["runden"]
        for i, r in enumerate(R):
            self.klick(".wi-enter")
            self.nein("ohne Zelle")
            b, z = r["ziel"].replace("'", "").split("!")
            self.klick(f'[data-b="{b}"]')
            self.klick('[data-z="A1"]')
            self.klick(".wi-enter")
            self.nein("falsche Zelle")
            self.klick(f'[data-z="{z}"]')
            pr(f"{self.wo}: Adresse {i + 1}", r["ziel"] in self.g.locator(".wi-mappe code").inner_text())
            self.bild()
            self.klick(".wi-enter")
            self.bild()
            self.stand(i + 1)
            if i + 1 < len(R):
                self.weiter()

    def gegenueberstellung(self):
        L = self.d["leute"]
        regel = [lambda a: a["g"] < 95, lambda a: a["s"] == "nein", lambda a: a["h"] == "nein"]
        raus = set()
        for i in range(len(self.d["runden"])):
            W = [n for n, x in enumerate(L) if n not in raus and regel[i](x["a"])]
            self.klick(".wi-gegen-knopf button")
            self.nein("niemand gewählt")
            self.klick('[data-n="5"]')
            self.klick(".wi-gegen-knopf button")
            self.nein("Wastl ausgeschlossen")
            self.klick('[data-n="5"]')
            for n in W:
                self.klick(f'[data-n="{n}"]')
            self.bild()
            self.klick(".wi-gegen-knopf button")
            raus.update(W)
            self.stand(i + 1)
            if i + 1 < len(self.d["runden"]):
                self.weiter()
        pr(f"{self.wo}: Wastl war es", self.g.locator(".taeter b").inner_text() == "Wastl")


with sync_playwright() as p:
    b = p.chromium.launch()
    s = b.new_page(viewport={"width": B, "height": H}, reduced_motion="reduce")
    fehler = []
    s.on("pageerror", lambda e: fehler.append(str(e) + str(e.stack)[:300]))
    s.on("console", lambda m: m.type == "error" and fehler.append(m.text))
    u = server() + "informatik.html"
    s.goto(u)
    if "excel" not in WAS:
        klagen = s.evaluate(TEXTE)
        pr("Angaben", not klagen, "\n  ".join(klagen))
    if "excel" in WAS or not WAS:
        excel(s)
    kapitel = s.evaluate(
        "THEMEN.i221.kapitel.map(K => K.schritte.map(s => ({ art: s.art, name: s.name, titel: s.titel, daten: s.daten && JSON.parse(JSON.stringify(s.daten)) })))"
    )
    if "texte" not in WAS and "excel" not in WAS:
        for k in KAPITEL:
            for n, t in enumerate(kapitel[k - 1], 1):
                if t["art"] != "spiel":
                    continue
                wo = f"{k}/{n} {t['titel']}"
                s.goto("about:blank")
                s.goto(u + f"#9-i-i221-{k}/{n}")
                s.wait_for_timeout(350)
                S = Spiel(s, t["daten"], wo)
                S.bild()
                pr(wo + ": am Anfang offen", not S.fertig())
                try:
                    getattr(S, t["name"])()
                except Exception as e:
                    pr(wo + " läuft durch", False, e)
                    s.screenshot(path=f"{ORT}/fehler-{k}-{n}.png")
                    continue
                S.bild()
                pr(wo + ": gelöst", S.fertig(), S.satz())
                pr(wo + ": keine Fehler im Browser", not fehler, fehler)
                fehler.clear()
    pr("keine Fehler im Browser", not fehler, fehler)
    b.close()
print(gut, "gut,", schlecht, "Fehler")
sys.exit(bool(schlecht))

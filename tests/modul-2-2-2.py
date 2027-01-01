"""Modul 2.2.2 (Hulda passt auf): prüft Zeiten, Tipps und Angaben, den Rechenkern, den Excel-Check mit Startdateien,
Lösungen und typischen Fehlern und spielt im Browser alle Spiele durch, jedes zuerst mit einem Fehler und dann richtig.
Übersicht, Code und Urkunde prüft geschichten.py. Dauert etwa zwei Minuten.
Vorher einmal starten: python3 erzeuger/excel-2-2-2.py (legt die Lösungen in /tmp/hulda ab).

python3 tests/modul-2-2-2.py             alles
python3 tests/modul-2-2-2.py 5 9         nur die Spiele in Kapitel 5 und 9
python3 tests/modul-2-2-2.py texte       nur Zeiten, Tipps und Angaben
python3 tests/modul-2-2-2.py excel       nur Rechenkern und Excel-Check
python3 tests/modul-2-2-2.py bilder 5    dazu Bilder vom Anfang, aus der Mitte und vom Ende in /tmp/w/m222
python3 tests/modul-2-2-2.py 390x664     anderer Bildschirm
"""

import datetime as dt
import os
import re
import sys

from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import PatternFill, Protection
from openpyxl.worksheet.datavalidation import DataValidation
from playwright.sync_api import sync_playwright

from excelhilfe import Check, Spielhand, angaben, kern, pr, regeln, reihe, setze, spiele, zahl
from seite import *

WAS = sys.argv[1:]
BILDER = "bilder" in WAS
KAPITEL = [int(x) for x in WAS if x.isdigit()] or list(range(1, 15))
B, H = next((map(int, x.split("x")) for x in WAS if re.fullmatch(r"\d+x\d+", x)), (1366, 768))
ORT = "/tmp/w/m222"
LOESUNG = "/tmp/hulda/"
os.makedirs(ORT, exist_ok=True)

# Was für alle Excel-Module gilt, prüft angaben() in excelhilfe.py. Hier stehen die Spiele dieses Moduls
SPIELE = r"""(s, klag, wo) => {
  const d = s.daten || {};
  const T = TABELLE;
  const genau1 = (L, was) => L.filter(x => x[0] == "*").length == 1 || klag(wo, was + ": nicht genau eine richtige Antwort");
  if (s.name == "tuersteher") d.regeln.forEach(r => r.gaeste.forEach(g =>
    g.w.length == r.felder.length || klag(wo, g.name + " hat nicht alle Angaben")));
  if (s.name == "theke") d.runden.filter(r => r.art == "formel").forEach(r => {
    const soll = [...r.faelle, ["Elefant", r.sonst]];
    const stimmt = f => soll.every(([art, essen]) => {
      try { return new T.Werk({ B: { B2: art } }).rechne(T.lies(f), "B") === essen } catch { return false }
    });
    stimmt(r.f) || klag(wo, "Die richtige Formel stimmt nicht: " + r.f);
    r.wahl.forEach(([f]) => stimmt(f) && klag(wo, "Diese Formel ist gar nicht falsch: " + f));
  });
  if (s.name == "filterspur") {
    const min = t => t.split(":").reduce((a, b) => a * 60 + +b, 0);
    const w = (z, h) => d.kopf[h.spalte][1] == "zeit" ? min(z[h.spalte]) : z[h.spalte];
    const passt = (z, h) => {
      const [o, v0] = h.test, v = d.kopf[h.spalte][1] == "zeit" ? min(v0) : v0, x = w(z, h);
      return o == "in" ? v.includes(x) : o == "=" ? x == v : o == "<" ? x < v : x > v;
    };
    let L = d.zeilen;
    d.hinweise.forEach((h, n) => {
      const M = L.filter(z => passt(z, h));
      if (M.length == L.length) klag(wo, "Hinweis " + (n + 1) + " schließt niemanden aus");
      L = M;
    });
    if (L.length != 1) klag(wo, "Am Ende bleiben " + L.length + " übrig");
  }
  if (s.name == "funk") d.rufe.forEach((r, n) => genau1(r.wahl, "Ruf " + (n + 1)));
  if (s.name == "taschenlampe") {
    d.namen.length == d.werte.length || klag(wo, "Namen und Werte passen nicht zusammen");
    d.fragen.forEach((r, n) => r.ab || genau1(r.wahl, "Frage " + (n + 1)));
  }
}"""

# Rechenkern: Formel, Ergebnis wie in der deutschen Version von Excel. A1 bis B3 ist eine kleine Liste
ZELLEN = {"A1": 0, "B1": "gelb", "A2": 10, "B2": "orange", "A3": 25, "B3": "grün", "C1": 24, "C2": 9, "C3": 10}
KERN = [
    ("=UND(7>3;NICHT(2>5))", True),
    ("=ODER(1>2;3=4)", False),
    ("=XODER(WAHR;WAHR)", False),
    ('=WENN(C2<10;"gelb";WENN(C2<25;"orange";"grün"))', "gelb"),
    ('=WENNS(C1<10;"gelb";C1<25;"orange";WAHR;"grün")', "orange"),
    ('=ERSTERWERT(B2;"gelb";1;"orange";2;3)', 2),
    ("=SVERWEIS(C1;A1:B3;2;WAHR)", "orange"),
    ("=SVERWEIS(C1;A1:B3;2)", "orange"),
    ("=SVERWEIS(C1;A1:B3;2;FALSCH)", "#NV"),
    ("=SVERWEIS(25;A1:B3;3;FALSCH)", "#BEZUG!"),
    ('=WENNFEHLER(SVERWEIS(11;A1:B3;2;FALSCH);"gefälscht!")', "gefälscht!"),
    ("=INDEX(B1:B3;VERGLEICH(10;A1:A3;0))", "orange"),
    ("=REST(5/1440-1365/1440;1)*1440", 80.0),
    ("=REST(137;25)", 12),
    ("=GANZZAHL(137/25)", 5),
    ("=GANZZAHL(-2,5)", -3),
    ("=RMZ(6%/12;12;-1200)", 103.27971565),
    ("=RANG(10;A1:A3)", 2),
    ("=KGRÖSSTE(A1:A3;2)", 10),
    ("=KKLEINSTE(A1:A3;1)", 0),
    ("=MEDIAN(10;15;19;22;24;27;28;31;33;36)", 25.5),
    ('=ZÄHLENWENNS(A1:A3;">=10";C1:C3;"<10")', 1),
    ("=SUMMENPRODUKT((A1:A3>=10)*(C1:C3<10))", 1),
    ("=SUMMENPRODUKT(A1:A3;C1:C3)", 340),
    ('=SUMMENPRODUKT(--(B1:B3="gelb");C1:C3+1)', 25),
    ("=DATUM(2027;6;26)+ZEIT(18;0;0)", 46564.75),
    ("=WOCHENTAG(DATUM(2027;6;26);2)", 6),
    ('=TEXT(DATUM(2027;6;26);"TTTT")', "Samstag"),
    ("=GANZZAHL(BRTEILJAHRE(DATUM(2012;6;27);DATUM(2027;6;26)))", 14),
    ("=10<=5<=20", False),
]


def excel(s):
    """Lösungen müssen alles erfüllen, Startdateien fast nichts. Dazu andere richtige Wege und typische Fehler"""
    if not os.path.exists(LOESUNG + "hulda-14-pruefung.xlsx"):
        sys.exit("Es fehlen die Lösungen: python3 erzeuger/excel-2-2-2.py")
    kern(s, KERN, ZELLEN)
    C = Check(s, "i222", LOESUNG, ORT)
    # Siegfried wird in Kapitel 5 nur zum Testen verändert und steht deshalb schon am Anfang richtig da
    C.alle({(5, 3, 3)})

    gruen = PatternFill("solid", start_color="C6EFCE", end_color="C6EFCE")
    gelb = PatternFill("solid", start_color="FFEB9C", end_color="FFEB9C")

    def zaun(blatt, bereich, **k):
        """Die Datenüberprüfung für einen Bereich durch eine andere ersetzen"""

        def f(wb):
            w = wb[blatt]
            w.data_validations.dataValidation = [
                d for d in w.data_validations.dataValidation if str(d.sqref) != bereich
            ]
            d = DataValidation(**k)
            d.add(bereich)
            w.add_data_validation(d)

        return f

    def schloss(blatt, zellen, **k):
        def f(wb):
            for a in zellen.split():
                wb[blatt][a].protection = Protection(**k)

        return f

    def ohne_schutz(blatt):
        return lambda wb: setattr(wb[blatt].protection, "sheet", False)

    def zeige(blatt, zeile, versteckt):
        return lambda wb: setattr(wb[blatt].row_dimensions[zeile], "hidden", versteckt)

    def format(blatt, zellen, code):
        return lambda wb: [setattr(wb[blatt][a], "number_format", code) for a in zellen.split()]

    def taeter(wb):
        """Ein Gast, den der Filter zeigen müsste, ist ausgeblendet"""
        w = wb["Gäste"]
        for z in range(5, 65):
            w.row_dimensions[z].hidden = True

    K = [f"hulda-{x}.xlsx" for x in (
        "01-material 02-probe 03-einlass 04-baendchen 05-essen 06-kartei 07-anmeldung 08-kasse 09-nacht 10-licht "
        "11-leuchten 12-kasse 13-zentrale 14-pruefung"
    ).split()]  # fmt: skip
    V = [
        (1, 4, 1, reihe("Material", "E", 5, 14, "=C{z}-D{z}"), "Warnwesten"),
        (1, 4, 1, reihe("Material", "E", 5, 14, "=MAX(0,C{z}-D{z})"), True),
        (1, 4, 2, reihe("Material", "F", 5, 14, '=IF(C{z}>D{z},"holen","ok")'), True),
        (1, 4, 3, reihe("Material", "H", 5, 14, "=C{z}*G{z}"), "nur, was fehlt"),
        (1, 4, 5, lambda wb: [wb["Material"].__setitem__(f"B{z}", f"=SUMIF(B{z - 15}:B{z - 6},A{z},H{z - 15}:H{z - 6})") for z in (20, 21, 22)], r"\$"),
        (2, 4, 1, reihe("Probe", "E", 5, 12, '=IF(B{z}="ja","WAHR","FALSCH")'), "E5"),
        (2, 4, 1, reihe("Probe", "E", 5, 12, '=IF(B{z}="ja",TRUE,FALSE)'), True),
        (2, 4, 2, reihe("Probe", "G", 5, 12, '=OR(B{z}="ja",C{z}="ja")'), "UND|G"),
        (2, 4, 3, reihe("Probe", "H", 5, 12, '=NOT(AND(B{z}="ja",C{z}="ja"))'), True),
        (2, 4, 4, reihe("Probe", "I", 5, 12, '=OR(B{z}="nein",D{z}>=30)'), "30 mm"),
        (2, 4, 5, setze("Probe", **{f"{s}14": f'=COUNTIF({s}5:{s}12,"WAHR")' for s in "EFGHI"}), True),
        (3, 3, 1, reihe("Einlass", "G", 5, 18, '=IF(D{z}="ja",IF(E{z}="ja","rein","draußen"),"draußen")'), "UND"),
        (3, 3, 1, reihe("Einlass", "G", 5, 18, '=IF(OR(D{z}="nein",E{z}="nein"),"draußen","rein")'), True),
        (3, 3, 2, reihe("Einlass", "H", 5, 18, '=IF(AND(F{z}="Band",F{z}="VIP"),"Zelt","Wiese")'), "H"),
        (3, 3, 3, reihe("Einlass", "I", 5, 18, '=IF(OR(C{z}="Fledermaus",AND(C{z}="Kröte",E{z}="nein")),"Hulda rufen!","")'), "harmlos"),
        (3, 3, 5, regeln("Einlass", ("G5:G18", CellIsRule(operator="equal", formula=['"rein"'], fill=gruen))), "rot|draußen"),
        (4, 4, 1, reihe("Bändchen", "D", 11, 24, '=IF(C{z}<10,"gelb",IF(C{z}<25,"orange","grün"))'), r"D\d\d"),
        (4, 4, 1, reihe("Bändchen", "D", 11, 24, '=IF(C{z}<=$B$5,"gelb",IF(C{z}<$B$6,"orange","grün"))'), "gelb"),
        (4, 4, 1, reihe("Bändchen", "D", 11, 24, '=_xlfn.IFS(C{z}<$B$5,"gelb",C{z}<$B$6,"orange",TRUE,"grün")'), True),
        (4, 4, 1, reihe("Bändchen", "D", 11, 24, '=IF(C{z}<$B$6,"orange",IF(C{z}<$B$5,"gelb","grün"))'), "gelb"),
        (4, 4, 5, setze("Bändchen", B6=25), "B6"),
        (5, 3, 1, reihe("Theke", "C", 5, 16, '=IF(B{z}="Falter","Nektar",IF(B{z}="Grille","Salat",IF(B{z}="Mücke","Obstsaft","Baumsaft")))'), "Wasser"),
        (5, 3, 1, reihe("Theke", "C", 5, 16, '=_xlfn.SWITCH(B{z},"Falter","Nektar","Grille","Salat","Mücke","Obstsaft","Hornisse","Baumsaft","Wasser")'), True),
        (5, 4, 1, reihe("Kürzel", "C", 5, 14, '=_xlfn.IFS(B{z}="N","Nektar",B{z}="S","Salat",B{z}="O","Obstsaft",B{z}="B","Baumsaft")'), "nachfragen|#NV"),
        (6, 3, 1, setze("Schalter", B5="=VLOOKUP(B4,Kartei!A5:E20,2,FALSE)"), "E34"),
        (6, 3, 1, setze("Schalter", B5="=VLOOKUP(B4,Kartei!A5:E34,3,FALSE)"), "B5"),
        (6, 3, 1, setze("Schalter", B5="=INDEX(Kartei!B5:B34,MATCH(B4,Kartei!A5:A34,0))"), True),
        (6, 4, 1, lambda wb: [wb["Schalter"].__setitem__(f"B{z}", f'=IFERROR(VLOOKUP(A{z},Kartei!A{z - 7}:E{z + 22},2,FALSE),"gefälscht!")') for z in range(12, 19)], r"\$"),
        (6, 4, 1, reihe("Schalter", "B", 12, 18, "=VLOOKUP(A{z},Kartei!$A$5:$E$34,2,FALSE)"), "gefälscht"),
        (6, 5, 1, reihe("Bändchen", "C", 11, 19, "=VLOOKUP(B{z},$A$5:$B$7,2,FALSE)"), "WAHR"),
        (7, 3, 1, zaun("Anmeldung", "C5:C14", type="decimal", operator="between", formula1="1", formula2="6"), "2,5"),
        (7, 3, 1, zaun("Anmeldung", "C5:C14", type="whole", operator="between", formula1="0", formula2="6"), "0"),
        (7, 3, 2, zaun("Anmeldung", "C5:C14", type="whole", operator="between", formula1="1", formula2="6", errorStyle="warning", error="Nein", errorTitle="Nein", prompt="1 bis 6", promptTitle="Gäste", showErrorMessage=True, showInputMessage=True), "Stopp"),
        (7, 3, 3, zaun("Anmeldung", "B5:B14", type="list", formula1='"Falter,Grille,Mücke,Glühwürmchen,Käfer,Spinne"'), True),
        (7, 3, 3, zaun("Anmeldung", "B5:B14", type="list", formula1="$H$6:$H$10"), "Falter"),
        (7, 3, 4, zaun("Anmeldung", "D5:D14", type="time", operator="greaterThanOrEqual", formula1="0.75"), "."),
        (7, 3, 5, zaun("Anmeldung", "E5:E14", type="textLength", operator="lessThanOrEqual", formula1="5"), "LF11"),
        (8, 3, 1, schloss("Kasse", "B6", locked=True), "B6"),
        (8, 3, 2, schloss("Kasse", "D9", locked=True, hidden=False), "D9"),
        (8, 3, 3, ohne_schutz("Kasse"), "geschützt|Blattschutz|Schutz"),
        (8, 3, 3, lambda wb: setattr(wb["Kasse"].protection, "password", "hulda"), "Kennwort"),
        (8, 3, 5, lambda wb: setattr(wb.security, "lockStructure", False), "Aufbau|Arbeitsmappe"),
        (9, 3, 1, reihe("Flugbuch", "D", 5, 12, "=C{z}-B{z}"), "REST"),
        (9, 3, 1, reihe("Flugbuch", "D", 5, 12, "=IF(C{z}<B{z},C{z}+1-B{z},C{z}-B{z})"), True),
        (9, 3, 2, reihe("Flugbuch", "E", 5, 12, "=D{z}*24*60"), True),
        (9, 3, 2, reihe("Flugbuch", "E", 5, 12, "=MINUTE(D{z})"), "E"),
        (9, 3, 4, format("Flugbuch", "D13", "h:mm"), "D13"),
        (9, 4, 1, setze("Kalender", B4=dt.date(2027, 1, 1)), "B4"),
        (9, 4, 2, reihe("Kalender", "C", 7, 10, '=TEXT(B{z},"TTTT")'), "C7|."),
        (9, 4, 4, setze("Kalender", B15="=DATEDIF(B13,B4,\"Y\")"), True),
        (9, 4, 4, setze("Kalender", B15="=YEAR(B4)-YEAR(B13)"), "B15"),
        (10, 2, 1, setze("Gäste", G1="=COUNTA(B5:B64)"), "TEILERGEBNIS"),
        (10, 2, 2, setze("Notizen", B5=11), "B5"),
        (10, 3, 1, taeter, "."),
        (10, 3, 2, setze("Notizen", B9="Hannes"), "Der ist es nicht"),
        (11, 2, 1, lambda wb: [wb["Wettbewerb"].__setitem__(f"H{z}", f"=RANK(G{z},G{z}:G{z + 9})") for z in range(5, 15)], r"\$"),
        (11, 2, 2, setze("Wettbewerb", K5="=MAX(G5:G14)", K8="=MIN(G5:G14)"), True),
        (11, 2, 3, setze("Wettbewerb", K10="=AVERAGE(C5:C14)"), "MEDIAN|K10"),
        (11, 2, 4, setze("Wettbewerb", K11='=COUNTIFS(D5:D14,">8",E5:E14,">8")'), "K11"),
        (11, 2, 4, setze("Wettbewerb", K11='=SUMPRODUCT((D5:D14>=8)*(E5:E14>=8))'), True),
        (12, 2, 1, reihe("Kröten", "D", 5, 12, "=ROUND(B{z}/C{z},0)"), "Halb volle"),
        (12, 2, 1, reihe("Kröten", "D", 5, 12, "=ROUNDDOWN(B{z}/C{z},0)"), True),
        (12, 2, 2, reihe("Kröten", "E", 5, 12, "=B{z}-D{z}*C{z}"), True),
        (12, 3, 1, reihe("Scheinwerfer", "B", 8, 11, "=PMT($B$5,A{z},-$B$4)"), "12"),
        (12, 3, 1, reihe("Scheinwerfer", "B", 8, 11, "=-PMT($B$5/12,A{z},$B$4)"), True),
        (12, 3, 1, reihe("Scheinwerfer", "B", 8, 11, "=PMT($B$5/12,A{z},$B$4)"), "Minus"),
        (12, 5, 1, reihe("Tombola", "B", 5, 9, "=INT(RAND()*200)+1"), True),
        (12, 5, 1, reihe("Tombola", "B", 5, 9, "=RANDBETWEEN(0,200)"), "1"),
        (12, 5, 1, setze("Tombola", B5=17), "B5"),
        (12, 5, 2, reihe("Tombola", "C", 5, 9, "=B{z}"), "C5|Formel"),
        (13, 2, 1, setze("Notruf", B7="=VLOOKUP(B4,Kartei!A5:E34,2,FALSE)"), "unbekannt"),
        (13, 2, 4, zaun("Notruf", "B4", type="whole", operator="between", formula1="100", formula2="142"), "100"),
        (13, 2, 5, ohne_schutz("Notruf"), "chutz"),
        (13, 3, 1, reihe("Einsätze", "E", 5, 16, "=(B{z}-A{z})*1440"), "E"),
        (13, 3, 2, reihe("Einsätze", "F", 5, 16, '=IF(AND(D{z}=3,E{z}>=10),"zu langsam","ok")'), "F"),
        (13, 3, 5, setze("Bericht", B13='=IF(B12=0,"sehr gut",IF(B12<2,"bestanden","Nachschulung"))'), "B13"),
        (14, 2, 2, reihe("Ausgang", "E", 5, 13, '=IF(D{z}>0,"suchen!","alle da")'), "verzählt"),
        (14, 2, 4, setze("Ausgang", B22="=B18+B21"), "B22"),
        (14, 3, 1, reihe("Hannes", "E", 5, 9, '=IF(AND(D{z}="ja",C{z}=B{z}),C{z},C{z}/2)'), "E"),
        (14, 3, 2, setze("Hannes", B12="=E10/C10"), "B12"),
        (14, 3, 3, setze("Hannes", B13="=VLOOKUP(B12,G5:H8,2,FALSE)"), "B13"),
        (14, 3, 4, schloss("Hannes", "E7", locked=False), "E7"),
        (14, 6, 1, lambda wb: [wb["Leuchtbild"].cell(z, x, '=IF(OR(ROW()=4,COLUMN()=2),1,0)') for z in range(4, 16) for x in range(2, 22)], "."),
    ]  # fmt: skip
    for k, n, a, f, soll in V:
        C.probe(k, K[k - 1], n, a, f, soll)
    assert gelb and zeige  # für Proben, die man hier ergänzt


# ---------- Spiele ----------
class Spiel(Spielhand):
    ort = ORT if BILDER else None

    def wert(self, f, **zellen):
        """Formel mit diesen Zellen ausrechnen"""
        return self.js("([f, z]) => new TABELLE.Werk({ B: z }).rechne(TABELLE.lies(f), 'B')", [f, zellen])

    def wachen(self):
        n = 0
        for i, r in enumerate(self.d["runden"]):
            zwei = bool(r.get("b"))
            Z = [(a, b) for a in (True, False) for b in ((True, False) if zwei else (False,))]
            for j, (a, b) in enumerate(Z):
                ja = self.wert(r["f"], A1=a, B1=b)
                if not j:
                    self.klick(f'[data-n="0"] [data-w="{int(not ja)}"]')
                    self.nein()
                    self.bild()
                self.klick(f'[data-n="{j}"] [data-w="{int(ja)}"]')
                n += 1
                self.stand(n)
            self.bild()
            if i + 1 < len(self.d["runden"]):
                self.weiter()

    def tuersteher(self):
        L = [(r, g) for r in self.d["regeln"] for g in r["gaeste"]]
        for i, (r, g) in enumerate(L):
            ja = self.wert(r["f"], **{f"B{n + 1}": w for n, w in enumerate(g["w"])})
            if i % 3 == 1:
                self.klick(f'[data-w="{int(not ja)}"]')
                self.nein()
                self.bild()
            self.klick(f'[data-w="{int(ja)}"]')
            self.s.wait_for_timeout(50)
            self.bild()
            self.stand(i + 1)
            if i + 1 < len(L):
                self.weiter()

    def leuchtwand(self):
        for i, r in enumerate(self.d["runden"]):
            self.klick(".hu-an")
            self.nein()
            self.bild()
            art, *T = r["soll"]
            stell = lambda k, v: self.g.locator(f'[data-k="{k}"]').select_option(str(v))
            for n, (w, o, z) in enumerate(T, 1):
                stell(f"w{n}", w)
                stell(f"o{n}", o)
                stell(f"n{n}", z)
            stell("art", "ODER" if art == "UND" else "UND")
            self.klick(".hu-an")
            self.nein("falsch verknüpft")
            stell("art", art)
            self.klick(".hu-an")
            self.bild()
            self.stand(i + 1)
            if i + 1 < len(self.d["runden"]):
                self.weiter()

    def tuerkette(self):
        n = 0
        ja = lambda t, v: len(t) == 1 or {"<": v < t[1], "<=": v <= t[1], ">": v > t[1], ">=": v >= t[1]}[t[0]]
        for i, t in enumerate(self.d["teile"]):
            if t["art"] == "schicken":
                for j, (_name, _bild, v) in enumerate(t["gaeste"]):
                    z = next(x for x, tuer in enumerate(t["tueren"]) if ja(tuer, v))
                    if j < 2:
                        self.klick(f'.hu-tuer[data-j="{0 if z else 2}"]')
                        self.nein("falsche Tür")
                        self.bild()
                    self.klick(f'.hu-tuer[data-j="{z}"]')
                    n += 1
                    self.stand(n)
            else:
                self.klick(".hu-test")
                self.nein("falsche Reihenfolge")
                self.bild()
                # Von links nach rechts die richtige Tür an ihren Platz schieben
                T = [x[-1] for x in t["tueren"]]
                for ziel, tuer in enumerate(x[-1] for x in t["soll"]):
                    while T.index(tuer) > ziel:
                        p = T.index(tuer)
                        self.klick(f'.hu-tuer[data-j="{p}"] [data-hin="-1"]')
                        T[p - 1], T[p] = T[p], T[p - 1]
                self.klick(".hu-test")
                n += 1
                self.stand(n)
            self.bild()
            if i + 1 < len(self.d["teile"]):
                self.weiter()

    def theke(self):
        R = self.d["runden"]
        for i, r in enumerate(R):
            if r.get("art") == "formel":
                self.klick(f"[data-w='{r['wahl'][0][1]}']")
                self.nein("falsche Formel")
                self.bild()
                self.klick('[data-w=""]')
            else:
                self.klick('rect[data-f="0"]')
                self.nein("ohne Essen")
                chip = lambda t: self.klick(f'.wi-chip:text-is("{t}")')
                chip(r["falsch"][0])
                self.klick('rect[data-f="0"]')
                self.nein("falsches Essen")
                self.bild()
                chip(r["falsch"][0])
                for j, t in enumerate([f[1] for f in r["faelle"]] + [r["sonst"]]):
                    chip(t)
                    self.klick(f'rect[data-f="{j}"]')
            self.bild()
            self.stand(i + 1)
            if i + 1 < len(R):
                self.weiter()

    def suchlauf(self):
        R = self.d["runden"]
        for i, r in enumerate(R):
            blatt = r.get("blatt") or self.d["blatt"]
            soll = self.js(
                "([b, f]) => { try { return TABSPIEL.werkAus(b).rechne(TABELLE.lies(f), 'Blatt') } catch (e) { return e.code } }",
                [blatt, r["f"]],
            )
            nummer = re.search(r"\((\d+);", r["f"])[1]
            genau = r["f"].endswith("FALSCH)")
            z = blatt["zellen"]
            spalte = "ABCDE"[int(r["f"].split(";")[2]) - 1]
            zeile = next((a[1:] for a, v in z.items() if a[0] == spalte and v == soll and (not genau or str(z["A" + a[1:]]) == nummer)), None)  # fmt: skip
            ziel = spalte + zeile if zeile else "#NV"
            if i < 2:
                self.klick('[data-z="A2"]')
                self.s.wait_for_timeout(2600)
                self.nein()
                self.bild()
                self.weiter()
            self.klick(f'[data-z="{ziel}"]')
            self.s.wait_for_timeout(2600)
            self.bild()
            self.stand(i + 1)
            if i + 1 < len(R):
                self.weiter()

    def zaun(self):
        R = self.d["runden"]
        # So stellt man die vier Regeln ein
        L = {
            "whole": ("between", "1", "6"),
            "time": ("between", "18:00", "23:59"),
            "list": (None, "Falter; Grille; Mücke", None),
            "textLength": ("equal", "5", None),
        }
        feld = lambda k: self.g.locator(f'.hu-dialog [data-k="{k}"]')
        for i, r in enumerate(R):
            self.klick(".hu-tipplos")
            self.nein("leere Regel")
            op, a, b = L[r["soll"]["art"]]
            feld("art").select_option(r["soll"]["art"])
            if op:
                feld("op").select_option(op)
            feld("a").fill({"1": "0", "18:00": "10:00", "5": "4"}.get(a, "Falter"))
            if b:
                feld("b").fill(b)
            self.klick(".hu-tipplos")
            self.nein("falsche Grenze")
            self.bild()
            feld("a").fill(a)
            self.klick(".hu-tipplos")
            self.bild()
            self.stand(i + 1)
            if i + 1 < len(R):
                self.weiter()

    def hannestest(self):
        an = lambda: self.klick(".hu-schalter")
        los = lambda: self.klick(".hu-los")
        los()
        self.stand(1)
        self.bild()
        los()
        self.nein("ohne Blattschutz")
        an()
        los()
        self.stand(2)
        self.bild()
        self.klick('[data-z="B2"]')
        self.nein("Schloss bei Schutz")
        an()
        for a in self.d["ein"] + ["D2"]:
            self.klick(f'[data-z="{a}"]')
        an()
        los()
        self.nein("Formel offen")
        self.bild()
        an()
        self.klick('[data-z="D2"]')
        an()
        los()
        self.stand(3)

    def nachtuhr(self):
        R = self.d["runden"]
        for i, r in enumerate(R):
            von, bis = (int(x.split(":")[0]) * 60 + int(x.split(":")[1]) for x in (r["von"], r["bis"]))
            ueber, dauer = bis < von, (bis - von) % 1440
            if i < 2:
                self.klick(f'.hu-nacht-frage [data-w="{int(ueber)}"]')
                self.nein()
            self.klick(f'.hu-nacht-frage [data-w="{int(not ueber)}"]')
            self.stand(i * 2 + 1)
            ein = self.g.locator(".hu-dauer input")
            ein.fill("2:22")
            ein.press("Enter")
            self.nein("falsche Dauer")
            self.bild()
            ein.fill(f"{dauer // 60}:{dauer % 60:02}" if i else str(dauer))
            ein.press("Enter")
            self.bild()
            self.stand(i * 2 + 2)
            if i + 1 < len(R):
                self.weiter()

    def filterspur(self):
        T = self.d["hinweise"]
        for i, h in enumerate(T):
            s, (o, v) = h["spalte"], h["test"]
            auf = lambda: self.klick(f'th [data-s="{s}"]')
            auf()
            self.bild()
            if self.d["kopf"][s][1] == "text":
                W = v if isinstance(v, list) else [v]
                self.klick(".hu-alle")
                if not i:
                    self.klick(".hu-ok")
                    self.nein("ohne Häkchen")
                for w in W[:-1] if len(W) > 1 else ["nein"]:
                    self.klick(f'.hu-menue input[value="{w}"]')
                self.klick(".hu-ok")
                self.nein("falsche Häkchen")
                auf()
                for c in self.g.locator(".hu-menue input").all():
                    c.set_checked(c.get_attribute("value") in W)
            else:
                self.g.locator(".hu-menue select").select_option(">" if o == "<" else "<")
                self.g.locator(".hu-menue input").fill(str(v))
                self.klick(".hu-ok")
                self.nein("falsches Zeichen")
                auf()
                self.g.locator(".hu-menue select").select_option(o)
            self.klick(".hu-ok")
            self.bild()
            self.stand(i + 1)
            if i + 1 < len(T):
                self.weiter()
        pr(f"{self.wo}: nur noch einer", self.g.locator(".hu-gaeste tbody tr").count() == 1)

    def auswahl(self, L, nein=True):
        """Knöpfe, bei denen die richtige Antwort in den Daten mit * beginnt"""
        text = lambda t: self.js(
            "t => { const e = document.createElement('p'); e.innerHTML = t; return e.textContent }", t.lstrip("*")
        )
        knopf = lambda t: self.g.get_by_role("button", name=text(t), exact=True).first.click()
        if nein:
            knopf(next(x for x in L if x[0] != "*"))
            self.nein()
        knopf(next(x for x in L if x[0] == "*"))

    def taschenlampe(self):
        R = self.d["fragen"]
        for i, r in enumerate(R):
            if r.get("ab"):
                self.g.locator("input[type=range]").fill(str(self.d["hannes"]["bis"]))
            else:
                self.auswahl(r["wahl"], i < 2 or i == 3)
            self.bild()
            self.stand(i + 1)
            if i + 1 < len(R):
                self.weiter()

    def rollen(self):
        R = self.d["runden"]
        for i, r in enumerate(R):
            E = self.g.locator(".hu-rform input")
            voll, rest = divmod(r["n"], r["r"])
            prüfe = lambda: self.klick(".hu-rform .laden")
            prüfe()
            self.nein("leer")
            E.nth(0).fill(str(voll + 1))
            E.nth(1).fill(str(rest))
            prüfe()
            self.nein("zu viele Rollen")
            E.nth(0).fill(str(voll))
            E.nth(1).fill(str(rest + 1))
            prüfe()
            self.nein("falscher Rest")
            self.bild()
            E.nth(1).fill(str(rest))
            prüfe()
            self.bild()
            self.stand(i + 1)
            if i + 1 < len(R):
                self.weiter()

    def funk(self):
        R = self.d["rufe"]
        for i, r in enumerate(R):
            self.auswahl(r["wahl"])
            self.bild()
            self.stand(i + 1)
            if i + 1 < len(R):
                self.weiter()


with sync_playwright() as p:
    b = p.chromium.launch()
    s = b.new_page(viewport={"width": B, "height": H}, reduced_motion="reduce")
    fehler = []
    s.on("pageerror", lambda e: fehler.append(str(e) + str(e.stack)[:300]))
    s.on("console", lambda m: m.type == "error" and fehler.append(m.text))
    u = server() + "informatik.html"
    s.goto(u)
    if "excel" not in WAS:
        klagen = angaben(s, "i222", SPIELE)
        pr("Angaben", not klagen, "\n  ".join(klagen))
    if "excel" in WAS or not WAS:
        excel(s)
    if "texte" not in WAS and "excel" not in WAS:
        spiele(s, u + "#9-i-i222", "i222", KAPITEL, Spiel, fehler, ORT)
    pr("keine Fehler im Browser", not fehler, fehler)
    b.close()
print(zahl["gut"], "gut,", zahl["schlecht"], "Fehler")
sys.exit(bool(zahl["schlecht"]))

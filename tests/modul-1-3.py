"""Modul 1.3: Word-Check mit fertigen, unfertigen und anders gespeicherten Word-Dateien, alle Werkzeuge, alle Level,
Tempokurve, Code, Schaukasten und Urkunde. Dauert etwa drei Minuten.
Vorher einmal starten: python3 erzeuger/word-1-3.py (legt die fertigen Musterdateien in /tmp/studio-gbr ab).
Mit dem Wort studio dahinter nur Tempokurve, Freigabe, Code, Schaukasten und Urkunde (eine Minute)."""

import os
import re
import shutil
import sys
import zipfile

from playwright.sync_api import sync_playwright

from seite import *

sys.path.insert(0, SEITE + "erzeuger")
FEHLER = []
AUS = "/tmp/w/w13/"
MUSTER = "/tmp/studio-gbr/fertig-{:02}.docx"
os.makedirs(AUS, exist_ok=True)
if not os.path.exists(MUSTER.format(14)):
    sys.exit("Es fehlen die Musterdateien: python3 erzeuger/word-1-3.py")


def pruef(name, ist, soll=True):
    ok = ist == soll
    print(("ok      " if ok else "FALSCH  ") + name + ("" if ok else f": {ist!r} statt {soll!r}"))
    if not ok:
        FEHLER.append(name)


# ---------- So könnte Word dieselben Dateien speichern ----------
def aendere(quelle, ziel, f, teil="word/document.xml"):
    """Kopie einer Word-Datei, in der ein Teil verändert ist"""
    anders = 0
    with zipfile.ZipFile(quelle) as z, zipfile.ZipFile(AUS + ziel, "w", zipfile.ZIP_DEFLATED) as n:
        for i in z.namelist():
            d = z.read(i)
            if re.fullmatch(teil, i):
                neu = f(d.decode("utf-8")).encode("utf-8")
                anders += neu != d
                d = neu
            n.writestr(i, d)
    assert anders, f"{ziel}: nichts verändert"
    return AUS + ziel


def je_zelle(t):
    """Außenlinie steht in den Zellen statt in der Tabelle, Farben kommen aus dem Design"""
    t = re.sub(r"<w:tblBorders>.*?</w:tblBorders>", "", t)
    r = '<w:tcBorders><w:top w:val="single" w:sz="18" w:space="0" w:color="auto"/><w:left w:val="single" w:sz="18" w:space="0" w:color="auto"/></w:tcBorders>'
    t = re.sub(r"(<w:tcW [^>]*/>(?:<w:gridSpan [^>]*/>)?)", r"\1" + r, t)
    return t.replace('w:fill="3AA01E"', 'w:fill="3AA01E" w:themeFill="accent1"')


def vorlage_rein(t):
    """Fett in der ersten Zeile kommt aus der Tabellenvorlage"""
    a = t.index("<w:tr>")
    b = t.index("</w:tr>", a)
    return (t[:a] + t[a:b].replace("<w:b/><w:bCs/>", "") + t[b:]).replace('w:val="Tabellenraster"', 'w:val="Gitter1"')


GITTER1 = (
    '<w:style w:type="table" w:customStyle="1" w:styleId="Gitter1"><w:name w:val="Grid Table 1 Light"/><w:tblStylePr w:type="firstRow"><w:rPr><w:b/>'
    "<w:bCs/></w:rPr></w:tblStylePr></w:style></w:styles>"
)


def mit_vorlage():
    z = aendere(MUSTER.format(6), "zwischen.docx", vorlage_rein)
    return aendere(z, "Standplan Vorlage.docx", lambda t: t.replace("</w:styles>", GITTER1), "word/styles.xml")


def galerie(t):
    """Seitenzahl aus dem Menü: Word packt den Absatz in ein Inhaltssteuerelement"""
    return re.sub(
        r"(<w:p>.*PAGE.*</w:p>)",
        r'<w:sdt><w:sdtPr><w:id w:val="1"/><w:docPartObj><w:docPartGallery w:val="Page Numbers (Bottom of Page)"/><w:docPartUnique/></w:docPartObj></w:sdtPr><w:sdtContent>\1</w:sdtContent></w:sdt>',
        t,
    )


RAHMEN = r"<w:pBdr>.*?</w:pBdr>"
VARIANTEN = [
    # Stunde, Datei, was sich anders verhält, Hinweis (leer = alles erfüllt)
    (7, aendere(MUSTER.format(7), "Schichtplan je Zelle.docx", je_zelle), "Linien in den Zellen, Designfarben", ""),
    (6, mit_vorlage(), "Fett aus der Tabellenvorlage", ""),
    (
        10,
        aendere(MUSTER.format(10), "Programmheft Galerie.docx", galerie, r"word/footer\d\.xml"),
        "Seitenzahl aus dem Menü",
        "",
    ),
    (
        10,
        aendere(
            MUSTER.format(10),
            "Programmheft Vorlauf.docx",
            lambda t: re.sub(
                r'<w:p>(?:(?!</w:p>).)*?<w:br w:type="page"/></w:r></w:p><w:p><w:pPr>',
                "<w:p><w:pPr><w:pageBreakBefore/>",
                t,
            ),
        ),
        "Umbruch als Eigenschaft des Absatzes",
        "",
    ),
    (
        12,
        aendere(
            MUSTER.format(12),
            "Rückblick verfolgt.docx",
            lambda t: t.replace(
                "</w:p>",
                '<w:del w:id="9" w:author="Mia" w:date="2027-01-12T09:00:00Z"><w:r><w:delText>Abschlußfest</w:delText></w:r></w:del></w:p>',
                1,
            ),
        ),
        "Änderungen nachverfolgen",
        "",
    ),
    (
        3,
        aendere(
            MUSTER.format(3),
            "Elternbrief Zeichenrahmen.docx",
            lambda t: re.sub(RAHMEN, "", t).replace(
                '<w:r><w:t xml:space="preserve">Wir suchen',
                '<w:r><w:rPr><w:bdr w:val="single" w:sz="4" w:space="0" w:color="auto"/></w:rPr><w:t xml:space="preserve">Wir suchen',
            ),
        ),
        "Rahmen nur um den Text",
        "gehört nur zum Text",
    ),
    (
        7,
        aendere(
            MUSTER.format(7),
            "Schichtplan Absatzfarbe.docx",
            lambda t: re.sub(
                r'<w:shd [^>]*w:fill="3AA01E"/>(.*?<w:p><w:pPr>)',
                r'\1<w:shd w:val="clear" w:color="auto" w:fill="3AA01E"/>',
                t,
            ),
        ),
        "Nur der Text ist gefärbt",
        "nur der Hintergrund des Textes",
    ),
    (
        1,
        aendere(
            MUSTER.format(1),
            "Helfer Strict.docx",
            lambda t: t.replace(
                "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
                "http://purl.oclc.org/ooxml/wordprocessingml/main",
            ),
        ),
        "Strict Open XML",
        "!Wähle beim Speichern",
    ),
]

SICHTBAR = ".folie:not([hidden]) "


# ---------- Werkzeuge lösen, mit echter Maus und Tastatur ----------
def klick(g, *S):
    for s in S:
        g.click(SICHTBAR + s)


def kuerzel(g, d):
    T = {a: b for a, b, _ in d["liste"]}
    for _ in range(len(T)):
        was = g.locator(SICHTBAR + ".kz-was").inner_text()
        k = T[was].replace("Strg", "Control").replace("Umschalt", "Shift").replace("Leertaste", "Space").split("+")
        g.keyboard.press("+".join(x.lower() if len(x) == 1 else x for x in k))
        g.wait_for_timeout(1250)


def kuerzel_falsch(g, d):
    """Nach einem Fehler kommt die Aufgabe noch einmal"""
    T = {a: b for a, b, _ in d["liste"]}
    was = g.locator(SICHTBAR + ".kz-was").inner_text()
    falsch = next(b for a, b in T.items() if a != was)
    g.keyboard.press("Control+" + falsch[-1].lower())
    return "ist etwas anderes" in g.locator(SICHTBAR + ".satz").inner_text()


def markieren(g, d):
    feld = SICHTBAR + ".mk-text"
    ort = lambda t: g.evaluate(
        """([s, t]) => { const f = document.querySelector(s); for (const p of f.querySelectorAll('p')) { const i = p.textContent.indexOf(t); if (i < 0) continue;
          const k = p.firstChild, wo = n => { const r = document.createRange(); r.setStart(k, n); r.setEnd(k, n + 1); return r.getBoundingClientRect(); };
          const a = wo(i), b = wo(i + t.length - 1); return [a.left, a.top + a.height / 2, b.right, b.top + b.height / 2]; } }""",
        [feld, t],
    )
    for _, soll, _ in d["aufgaben"]:
        if soll == "*":
            g.keyboard.press("Control+a")
        elif soll in d["text"]:
            x, y, _, _ = ort(soll)
            g.mouse.click(x + 40, y, click_count=3)
        elif " " in soll:
            x, y, x2, y2 = ort(soll)
            g.mouse.move(x + 1, y)
            g.mouse.down()
            g.mouse.move(x + 20, y)
            g.mouse.move(x2, y2)
            g.mouse.up()
        else:
            x, y, x2, _ = ort(soll)
            g.mouse.dblclick((x + x2) / 2, y)
        g.wait_for_timeout(800)


def zeichenlabor(g, d):
    for k in d["karten"]:
        for a in ("schrift", "groesse", "farbe", "schnitt"):
            klick(g, f'[data-k="{a}"][data-w="{k[a]}"]')
        g.wait_for_timeout(1450)


def absatzlabor(g, d):
    for k in d["karten"]:
        for a in ("ausrichtung", "abstand", "zeile", "einzug"):
            klick(g, f'[data-k="{a}"][data-w="{k[a]}"]')
        g.wait_for_timeout(1550)


def schutz(g, d):
    regler = g.locator(SICHTBAR + "input[type=range]")
    risse = 0
    for w in range(100, -1, -10):
        regler.fill(str(w))
        risse = max(risse, g.locator(SICHTBAR + ".riss").count())
    pruef("  Beim Verschieben zerreißt mindestens eine Stelle", risse > 0)
    n = g.locator(SICHTBAR + ".gs-blatt button").count()
    for i in range(n):
        g.locator(SICHTBAR + ".gs-blatt button").nth(i).click()
    for w in range(0, 101, 5):
        regler.fill(str(w))
        if g.locator(SICHTBAR + ".riss").count():
            pruef("  Geschützte Stellen halten zusammen", False)


def tabellenlabor(g, d):
    for a in d["aufgaben"]:
        if a.get("gitter"):
            s, z = a["gitter"]
            klick(g, f'[data-s="{s}"][data-z="{z}"]')
        else:
            klick(g, f'[data-z="{a.get("zeile", 2)}"][data-s="{a.get("spalte", 2)}"]')
        g.wait_for_timeout(1350)


def zellen(g, d):
    for r in d["runden"]:
        for z1, s1, z2, s2 in r["ziel"]:
            klick(g, f'.zv-ist [data-z="{z1}"][data-s="{s1}"]')
            # Die letzte Zelle des Rechtecks
            klick(g, f'.zv-ist [data-z="{z2}"][data-s="{s2}"]', ".ver")
        g.wait_for_timeout(1350)


def textumbruch(g, d):
    for u in ("quadrat", "obenunten", "hinter", "vor", "zeile"):
        klick(g, f'[data-u="{u}"]')
    for f in d["faelle"]:
        klick(g, f'[data-u="{f[1]}"]')


def ebenen(g, d):
    for r in d["runden"]:
        for f in r["formen"]:
            klick(g, f'[data-f="{f}"]', '[data-t="9"]')
        g.wait_for_timeout(1500)


def kopfzeile(g, d):
    g.fill(SICHTBAR + "[type=text]", d["kopf"])
    klick(g, "[data-k=zahl]", "[data-k=erste]")
    pruef(
        "  Titelseite bleibt frei",
        g.locator(SICHTBAR + ".kf-kopf").all_inner_texts(),
        ["", d["kopf"], d["kopf"], d["kopf"]],
    )


def blicktest(g, d):
    for p in d["plakate"]:
        klick(g, ".los")
        g.wait_for_timeout(3200)
        klick(g, "[data-ja='1']")


def layoutlabor(g, d):
    for i in range(5):
        g.locator(SICHTBAR + ".ll-wahl [data-w='1']").nth(i).click()


def abschrift(g, d):
    klick(g, ".ab-hand")


LOESER = {
    f.__name__: f
    for f in (
        kuerzel,
        markieren,
        zeichenlabor,
        absatzlabor,
        schutz,
        tabellenlabor,
        zellen,
        textumbruch,
        ebenen,
        kopfzeile,
        blicktest,
        layoutlabor,
        abschrift,
    )
}

# Spielt das sichtbare Level mit Tastendrücken durch
SPIELE = """async () => {
  const w = t => new Promise(r => setTimeout(r, t)), L = TIPPEN.jetzt();
  const druck = k => document.dispatchEvent(new KeyboardEvent("keydown", {key: k == "\\n" ? "Enter" : k, bubbles: true, cancelable: true}));
  druck(" ");
  for (let i = 0; i < 60000 && L.lage == "lauf"; i++) {
    let k = null;
    if (L.liste) k = L.liste[L.i]?.[1][L.n] || "\\n";
    else if (L.sp) k = L.wartet ? null : L.s.runden[L.i]?.[L.n];
    else k = L.text[L.pos];
    if (k) druck(k);
    if (!k || i % 12 == 0) await w(k ? 0 : 4);
  }
  await w(1300);
  return {lage: L.lage, genau: L.w("genau").textContent, stern: STUDIO.stand().level[L.s.level]?.sterne ?? null, weiter: document.querySelector(".vor").classList.contains("bereit")};
}"""

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    c = b.new_context(viewport={"width": 1366, "height": 650})
    # Merkt sich jede Meldung, bei der die Seite nicht auf den Bildschirm passt
    c.add_init_script(
        """window.ZU_LANG = []; new MutationObserver(() => setTimeout(() => { const f = document.querySelector('.folie:not([hidden]) .feld');
          if (f && f.scrollHeight - f.clientHeight > 1) ZU_LANG.push(f.querySelector('.satz')?.textContent); }, 60)).observe(document, {subtree: true, childList: true})"""
    )
    g = c.new_page()
    er = []
    g.on("pageerror", lambda e: er.append(str(e)))
    g.route("https://**", lambda r: r.abort())
    U = server() + "informatik.html"
    g.goto(U + "#7-i13")
    K = g.evaluate(
        "THEMEN.i13.kapitel.map(k => ({titel: k.titel, S: k.schritte.map(s => ({art: s.art, form: s.form, titel: s.titel, name: s.name, wort: s.wort, zusatz: s.zusatz, min: s.min, daten: s.daten, dateien: s.dateien, bild: s.bild, neu: s.neu, runden: s.runden, check: s.check, level: s.level, p: s.auftraege?.map(a => a.p || null)}))}))"
    )
    pruef("14 Stunden", len(K), 14)
    pruef(
        "Schaukasten mit drei Festen",
        g.evaluate(
            "[...document.querySelectorAll('.st-kasten section')].map(s => [s.className, s.querySelectorAll('li').length])"
        ),
        [["rot", 5], ["gruen", 5], ["blau", 4]],
    )

    def zu(n, i):
        g.goto("about:blank")
        g.goto(f"{U}#7-i13-{n}/{i + 1}")
        g.wait_for_selector(SICHTBAR + ".inhalt, " + SICHTBAR + ".tb")

    geloest = lambda: g.evaluate("document.querySelector('.vor').classList.contains('bereit')")

    def checke(datei):
        g.set_input_files(SICHTBAR + "input[type=file]", datei)
        g.wait_for_function(
            "/erfüllt|nicht|Format/.test(document.querySelector('.folie:not([hidden]) .pp-check .antwort').textContent)"
        )
        return g.locator(SICHTBAR + ".pp-rat.fehlt:visible").all_inner_texts()

    # ---------- Angaben ----------
    ALT = g.evaluate("THEMEN.i11.kapitel.flatMap(k => k.schritte).map(s => s.neu || '').join('')")
    bekannt = set("abcdefghijklmnopqrstuvwxyzäöüßABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ .,-" + ALT)
    levels = set()
    for n, k in enumerate(K, 1):
        z = sum(s["min"] or 0 for s in k["S"] if not s["zusatz"])
        pruef(f"{n} {k['titel']}: {z} Minuten", 40 <= z <= 45)
        for s in k["S"]:
            for d in [x[1] for x in s["dateien"] or []] + ([s["bild"]] if s["bild"] else []):
                if not os.path.exists(SEITE + d):
                    pruef("Datei fehlt: " + d, False)
            if s["art"] == "tippen":
                pruef(f"  Level {s['level']} gibt es nur einmal", s["level"] in levels, False)
                levels.add(s["level"])
                bekannt |= set(s["neu"] or "")
                fremd = {x for r in s["runden"] for x in (r.split("|")[1] if s["form"] == "kasse" else r)} - bekannt
                pruef(f"  Level {s['level']} benutzt nur bekannte Tasten", sorted(fremd), [])
            if s["art"] == "spiel" and not s["wort"]:
                pruef(f"  {s['titel']}: hat ein Wort für die Überschrift", False)
    pruef("Sieben Tempo-Checks", [s["check"] for k in K for s in k["S"] if s["check"]], list(range(1, 8)))

    # ---------- Word-Check ----------
    nur_studio = sys.argv[1:] == ["studio"]
    from docx_bau import Dokument

    T = g.evaluate("THEMEN.i13.vorlagen.buechner")
    for name, fehler in (("Abschrift Mia", 0), ("Abschrift Ben", 7)):
        d = Dokument("Abschrift")
        for t in T:
            for i in range(fehler if t == T[1] else 0):  # sieben Wörter verdrehen
                w = [x for x in t.split() if len(x) > 6][i]
                t = t.replace(w, w[0] + w[2] + w[1] + w[3:], 1)
            d.absatz(t)
        d.speichere(AUS + name + ".docx")
    for n, k in enumerate(K, 1):
        for i, s in enumerate(k["S"]):
            if s["art"] != "word" or nur_studio:
                continue
            wort = next((x["datei"] for x in s["p"] if x and "datei" in x), f"Arbeit {n}")
            gut = f"{AUS}{'Abschrift' if (n, i) == (12, 2) else wort} Mia.docx"
            if (n, i) != (12, 2):
                shutil.copy(MUSTER.format(n), gut)
            zu(n, i)
            pruef(f"{n} {s['titel']}: Muster erfüllt alles", checke(gut), [])
            pruef("  zählt als gelöst", geloest())
            start = next((x[1] for x in s["dateien"] or [] if x[1].endswith(".docx")), None)
            if start:
                zu(n, i)
                offen = checke(SEITE + start)
                pruef(f"  Startdatei fällt auf ({len(offen)} Hinweise)", bool(offen) and not geloest())
    zu(12, 2)
    pruef("Abschrift mit sieben Fehlern: ein Auftrag offen", len(checke(AUS + "Abschrift Ben.docx")), 1)
    for n, datei, was, hinweis in VARIANTEN:
        i = next(
            i for i, s in enumerate(K[n - 1]["S"]) if s["art"] == "word" and s["p"][0] and "abschrift" not in s["p"][0]
        )
        zu(n, i)
        offen = checke(datei)
        # Der Dateiname passt bei den Varianten immer
        if hinweis.startswith("!"):
            pruef(f"{was}: eigene Meldung", hinweis[1:] in g.locator(SICHTBAR + ".pp-check .antwort").inner_text())
        elif hinweis:
            pruef(f"{was}: passender Hinweis", len(offen) == 1 and hinweis in offen[0])
        else:
            pruef(f"{was}: alles erfüllt", offen, [])
    open(AUS + "kaputt.docx", "wb").write(b"das ist kein Word-Dokument")
    open(AUS + "alt.odt", "wb").write(b"x")
    for d, w in (("kaputt.docx", "lässt sich nicht öffnen"), ("alt.odt", "Speichern unter")):
        g.set_input_files(SICHTBAR + "input[type=file]", AUS + d)
        g.wait_for_timeout(250)
        pruef(f"Meldung bei {d}", w in g.locator(SICHTBAR + ".pp-check .antwort").inner_text())

    # ---------- Werkzeuge ----------
    for n, k in enumerate(K, 1):
        for i, s in enumerate(k["S"]):
            if s["art"] != "spiel" or nur_studio:
                continue
            if s["name"] == "kuerzel":
                zu(n, i)
                pruef("Falsche Tastenkombination: Hinweis", kuerzel_falsch(g, s["daten"]))
            zu(n, i)
            pruef(f"{s['titel']} ({s['name']}): anfangs offen", geloest(), False)
            LOESER[s["name"]](g, s["daten"])
            pruef("  gelöst", geloest())
            pruef("  passt immer auf die Seite", g.evaluate("ZU_LANG"), [])
    # Uhr der Abschrift
    g.clock.install()
    zu(12, 1)
    klick(g, ".ab-los")
    g.clock.run_for(61_000)
    pruef("Abschrift: Uhr nach einer Minute", g.locator(SICHTBAR + ".ab-uhr").inner_text(), "8:59")
    klick(g, ".ab-los")
    g.clock.run_for(30_000)
    pruef("  Pause", g.locator(SICHTBAR + ".ab-uhr").inner_text(), "8:59")
    klick(g, ".ab-los")
    g.clock.run_for(541_000)
    pruef("  Zeit um", geloest() and g.locator(SICHTBAR + ".ab-uhr").inner_text() == "0:00")
    c.close()

    # ---------- Alle Level tippen, achtmal so schnell ----------
    c = b.new_context(viewport={"width": 1366, "height": 768})
    c.add_init_script(
        "{const n=performance.now.bind(performance),r=requestAnimationFrame.bind(window);performance.now=()=>n()*8;window.requestAnimationFrame=f=>r(()=>f(performance.now()))}"
    )
    g = c.new_page()
    g.on("pageerror", lambda e: er.append(str(e)))
    g.goto(U + "#7-i13")
    pruef("Schaukasten ist leer", g.locator(".st-kasten .da").count(), 0)
    pruef("Ohne Häkchen wird nichts gemerkt", g.evaluate("localStorage.getItem('studio13')"), None)
    g.locator(".st-merk input").check()
    for n, k in enumerate(K, 1):
        for i, s in enumerate(k["S"]):
            if s["art"] != "tippen" or (nur_studio and not s["check"]):
                continue
            zu(n, i)
            r = g.evaluate(SPIELE)
            pruef(
                f"Level {s['level']}: {s['titel']}",
                r["weiter"] and r["genau"].startswith("100") and (r["stern"] == 3 or bool(s["check"])),
            )
    t = g.evaluate("STUDIO.stand().tempo")
    pruef(f"Tempokurve hat sieben Punkte: {t}", all(t))

    # ---------- Auftrag freigeben, Code, Urkunde ----------
    g.goto("about:blank")
    g.goto(U + "#7-i13-1/ende")
    g.wait_for_timeout(200)
    pruef("Ohne Aufgaben keine Freigabe", "fehlen noch" in g.locator(".st-ende").inner_text())
    g.goto("about:blank")
    g.goto(U + "#7-i13-1")
    for i, s in enumerate(K[0]["S"]):
        if s["zusatz"] or s["art"] == "lies" or s["art"] == "word":  # ohne Word: Der Rest muss reichen
            continue
        g.evaluate("i => document.querySelectorAll('.berg button')[i].click()", i + 1)
        g.wait_for_timeout(100)
        if s["art"] == "spiel":
            LOESER[s["name"]](g, s["daten"])
        elif s["art"] == "tippen":
            g.evaluate(SPIELE)
        elif s["art"] == "paare":
            P = g.evaluate("i => THEMEN.i13.kapitel[0].schritte[i].paare", i)
            for j, (_, r) in enumerate(P):
                g.locator(SICHTBAR + "select").nth(j).select_option(label=r)
            klick(g, ".pr")
        elif s["art"] == "aufgaben":
            g.fill(SICHTBAR + ".q input", "4")
            g.press(SICHTBAR + ".q input", "Enter")
            g.wait_for_timeout(200)
            g.click(".vor")
            g.wait_for_timeout(200)
            klick(g, "[data-r]")
    g.evaluate("location.hash = '#7-i13-1/ende'")
    g.wait_for_timeout(300)
    pruef("Auftrag 1 ist freigegeben", "Auftrag 1 ist freigegeben" in g.locator(SICHTBAR + ".inhalt").inner_text())
    g.goto("about:blank")
    g.goto(U + "#7-i13")
    pruef("Aushang hängt im Schaukasten", g.locator(".st-kasten .da").count(), 1)
    code = g.locator(".st-code label b").inner_text()
    pruef("Code hat zwölf Zeichen", bool(re.fullmatch(r"(?:[A-Z2-9]{4}-){2}[A-Z2-9]{4}", code)))
    c.close()

    c = b.new_context(viewport={"width": 1366, "height": 768})
    g = c.new_page()
    g.on("pageerror", lambda e: er.append(str(e)))
    g.goto(U + "#7-i13")
    falsch = code[:-1] + ("B" if code[-1] != "B" else "C")
    g.fill("#st-ein", falsch)
    g.click(".st-code button")
    pruef("Falscher Code fällt auf", "stimmt nicht" in g.locator(".st-meldung").inner_text())
    g.fill("#st-ein", code.lower().replace("-", " "))
    g.click(".st-code button")
    pruef(
        "Richtiger Code lädt den Stand",
        (g.locator(".st-kasten .da").count(), g.locator(".st-kurve circle").count()),
        (1, 7),
    )
    r = g.evaluate("""() => { let n = 0; const S = STUDIO.stand();
          for (let i = 0; i < 3000; i++) {
            S.fertig = S.fertig.map(() => Math.random() < .5); S.tempo = S.tempo.map(() => Math.random() < .2 ? 0 : 5 * Math.floor(1 + Math.random() * 39));
            const soll = JSON.stringify([S.fertig, S.tempo]), c = STUDIO.code(); S.fertig = Array(14).fill(false); S.tempo = Array(7).fill(0);
            if (!STUDIO.lies(c) || JSON.stringify([S.fertig, S.tempo]) != soll) n++; }
          return n; }""")
    pruef("3000 zufällige Codes hin und zurück", r, 0)
    r = g.evaluate(
        """() => { const Z = "BCDFGHJKLMNPQRSTVWXYZ23456789"; let n = 0; STUDIO.stand().fertig.fill(true); const c = STUDIO.code().replace(/-/g, "");
          for (let i = 0; i < 12; i++) for (const z of Z) if (z != c[i] && STUDIO.lies(c.slice(0, i) + z + c.slice(i + 1))) n++; return n; }"""
    )
    pruef(f"Ein Zeichen falsch: {r} von 336 Vertippern bleiben unbemerkt", r <= 8)
    g.evaluate(
        "STUDIO.stand().fertig = Array(14).fill(true); STUDIO.stand().tempo = [42, 48, 55, 61, 70, 78, 84]; location.hash = '#7'"
    )
    g.wait_for_timeout(100)
    g.evaluate("location.hash = '#7-i13'")
    g.wait_for_timeout(200)
    pruef("Alle 14 Druckstücke hängen", g.locator(".st-kasten .da img").count(), 14)
    g.screenshot(path=AUS + "uebersicht.png", full_page=True)
    g.click(".st-druck")
    g.fill(".st-name input", "Mia Muster")
    pruef(
        "Urkunde",
        "14 von 14" in g.locator(".st-urkunde").inner_text()
        and "84 Anschläge" in g.locator(".st-urkunde").inner_text(),
    )
    g.screenshot(path=AUS + "urkunde.png")
    g.pdf(path=AUS + "urkunde.pdf", prefer_css_page_size=True)
    c.close()
    b.close()
    pruef("Keine JavaScript-Fehler", er, [])

print("\n" + (f"{len(FEHLER)} Fehler: " + "; ".join(FEHLER) if FEHLER else "Modul 1.3: alles in Ordnung"))
sys.exit(bool(FEHLER))

"""Modul 1.7: Folien-Check mit fertigen und unfertigen PowerPoint-Dateien, alle Werkzeuge, Linie 1.7 mit Stempeln,
Fahrschein und Urkunde. Dauert etwa eine Minute. Braucht zusätzlich python-pptx."""
import copy
import json
import os

from lxml import etree
from playwright.sync_api import sync_playwright
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.oxml.ns import qn
from pptx.util import Cm, Pt

from seite import *

FEHLER = []
AUS = "/tmp/w/pp17/"
os.makedirs(AUS, exist_ok=True)


def pruef(name, ist, soll=True):
    ok = ist == soll
    print(("ok      " if ok else "FALSCH  ") + name + ("" if ok else f": {ist!r} statt {soll!r}"))
    if not ok:
        FEHLER.append(name)


# ---------- Dateien, wie Schüler sie abgeben könnten ----------
def gerettet():
    """Karls Katastrophe, nachdem alle sieben Aufträge erledigt sind"""
    P = Presentation(SEITE + "powerpoint/karls-katastrophe.pptx")
    F = list(P.slides)
    muster = copy.deepcopy(F[0]._element.find(qn("p:transition")))
    for s in F:
        for r in s._element.iter(qn("a:rPr")):
            for k in ("a:latin", "a:solidFill"):
                for e in r.findall(qn(k)):
                    r.remove(e)
            r.set("sz", "2400")
        s.background.fill.solid()
        s.background.fill.fore_color.rgb = RGBColor(255, 255, 255)
        alt = s._element.find(qn("p:transition"))
        alt.addprevious(copy.deepcopy(muster))
        alt.getparent().remove(alt)
    F[0].shapes.title.text_frame.paragraphs[0].runs[0].text = "Meine Reise nach München"
    for t in (F[0].shapes.title, F[0].placeholders[1]):
        t.text_frame.paragraphs[0].runs[0].font.color.rgb = RGBColor(0, 0, 0)
    T = F[1].placeholders[1].text_frame
    T.paragraphs[0].runs[0].text = "seit 1807"
    for t in ("Obst, Gemüse und Blumen", "sonntags geschlossen", "Maibaum in der Mitte"):
        T.add_paragraph().text = t
    for b in [q for q in F[0].shapes if q.shape_type == 13]:
        b.height = round(b.width * b.image.size[1] / b.image.size[0])
    for b in [q for q in F[2].shapes if q.shape_type == 13]:
        b._element.getparent().remove(b._element)
    F[2].shapes.add_picture(SEITE + "bilder/muenchen/tierpark.png", Cm(3), Cm(4), width=Cm(15))
    P.save(AUS + "gerettet.pptx")


def eigenes(stufe):
    """Eigenes Thema aus dem Gerüst. stufe 9: nur Bilder und Quellen, 11: alle Folien, 12: mit Feinschliff"""
    P = Presentation(SEITE + "powerpoint/geruest-eigenes-thema.pptx")
    F = list(P.slides)
    F[0].shapes.title.text, F[0].placeholders[1].text = "Der Olympiapark", "von Mia und Ben"
    T = [["Geschichte", "Zahlen", "Der Olympiaberg"], ["Olympische Spiele 1972", "Zeltdach aus Glas"], ["85 Hektar groß", "Turm 291 Meter hoch"], ["aus Schutt gebaut", "schöner Blick zu den Alpen"]]
    for s, name, t in zip(F[1:5], ["Darum geht es", "Geschichte", "Zahlen", "Der Olympiaberg"], T):
        s.shapes.title.text = name
        f = s.placeholders[1].text_frame
        for i, w in enumerate(t):
            (f.paragraphs[i] if i < len(f.paragraphs) else f.add_paragraph()).text = w
        for a in f.paragraphs[len(t):]:
            a._p.getparent().remove(a._p)
    for s, b in zip(F[2:5], ("stadtplan", "arena", "murmelwiese")):
        s.shapes.add_picture(SEITE + f"bilder/muenchen/{b}.png", Cm(18), Cm(6), width=Cm(13))._element.nvPicPr.cNvPr.set("descr", "Blick auf den Olympiapark")
    f = F[6].placeholders[1].text_frame
    f.paragraphs[0].text = "Text: Olympiapark, www.stadtlexikon.example/olympiapark, abgerufen am 12.01.2027"
    f.paragraphs[1].text = "Bild: Zeltdach, Lena Berg, CC BY 4.0, www.bilder.example/dach, 12.01.2027"
    if stufe > 8:
        for t in ("Bild: Turm, unbekannt, gemeinfrei, www.bilder.example/turm, 12.01.2027", "Text: Olympiaberg, www.berge.example, abgerufen am 12.01.2027"):
            f.add_paragraph().text = t
    if stufe > 11:
        for s in F:
            s._element.append(etree.fromstring('<p:transition xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" spd="med"><p:fade/></p:transition>'))
    P.save(AUS + f"eigenes-{stufe}.pptx")


def folienzoom(zurueck):
    """Stadtplan mit Folienzoom statt Links, so wie PowerPoint ihn speichert ([MS-PPTX] 2.11.2 und 2.8.3.1)"""
    P = Presentation(SEITE + "powerpoint/muenchen-6.pptx")
    F = list(P.slides)
    nummern = [e.get("id") for e in P.slides._sldIdLst]
    for s in F:  # Links entfernen, auch die Pfeile zurück
        for h in [h for h in s._element.iter(qn("a:hlinkClick")) if "sldjump" in (h.get("action") or "")]:
            h.getparent().remove(h)
    for k, b in enumerate([q for q in F[1].shapes if q.shape_type == 13][1:]):
        rid = b._element.find(".//" + qn("a:blip")).get(qn("r:embed"))
        b._element.getparent().remove(b._element)
        x = f'''<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
        <mc:Choice xmlns:pslz="http://schemas.microsoft.com/office/powerpoint/2016/slidezoom" Requires="pslz"><p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id="{40 + k}" name="Folienzoom {k}"/><p:cNvGraphicFramePr/><p:nvPr/></p:nvGraphicFramePr><p:xfrm><a:off x="0" y="0"/><a:ext cx="1500000" cy="840000"/></p:xfrm><a:graphic><a:graphicData uri="http://schemas.microsoft.com/office/powerpoint/2016/slidezoom"><pslz:sldZm><pslz:sldZmObj sldId="{nummern[k + 2]}" cId="{k + 1}"><pslz:zmPr id="{{00000000-0000-0000-0000-00000000000{k}}}"{zurueck} transitionDur="1000"><p166:blipFill xmlns:p166="http://schemas.microsoft.com/office/powerpoint/2016/6/main"><a:blip r:embed="{rid}"/><a:stretch><a:fillRect/></a:stretch></p166:blipFill></pslz:zmPr></pslz:sldZmObj></pslz:sldZm></a:graphicData></a:graphic></p:graphicFrame></mc:Choice>
        <mc:Fallback><p:pic><p:nvPicPr><p:cNvPr id="{40 + k}" name="Folienzoom {k}"/><p:cNvPicPr/><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="{rid}"/></p:blipFill><p:spPr/></p:pic></mc:Fallback></mc:AlternateContent>'''
        F[1].shapes._spTree.append(etree.fromstring(x))
    P.save(AUS + ("zoom.pptx" if not zurueck else "zoom-ohne-rueckweg.pptx"))


folienzoom("")
folienzoom(' returnToParent="0"')
# Nur ein Titel im weißen Standard-Design
P = Presentation()
P.slides.add_slide(P.slide_layouts[0]).shapes.title.text = "München für Murmeltiere"
P.save(AUS + "nur-titel.pptx")
gerettet()
for i in (8, 9, 11, 12):
    eigenes(i)
M = SEITE + "powerpoint/muenchen-{}.pptx"
# Titel des Schritts: Datei, die alles erfüllt, und Datei, der noch etwas fehlt
DATEIEN = {
    "Deine Titelfolie für Karl": (M.format(1), AUS + "nur-titel.pptx"),
    "Marienplatz und Tierpark": (M.format(2), M.format(1)),
    "Das Oktoberfest zum Zeigen": (M.format(3), M.format(2)),
    "Rette Karls Folien": (AUS + "gerettet.pptx", SEITE + "powerpoint/karls-katastrophe.pptx"),
    "Ein Übergang für alle": (M.format(5), M.format(3)),
    "Der FC Hellabrunn läuft auf": (M.format(5), M.format(3)),
    "Wohin fahren wir?": (M.format(6), M.format(5)),
    "Die ersten Bilder für euer Thema": (AUS + "eigenes-9.pptx", SEITE + "powerpoint/geruest-eigenes-thema.pptx"),
    "Baut eure Folien": (AUS + "eigenes-11.pptx", SEITE + "powerpoint/geruest-eigenes-thema.pptx"),
    "Der große Folien-Check": (AUS + "eigenes-12.pptx", AUS + "eigenes-8.pptx"),
    "Notizen: dein Spickzettel": (AUS + "eigenes-12.pptx", M.format(6)),
}

SICHTBAR = ".folie:not([hidden]) "
LOESE = open(SEITE + "tests/loese-1-7.js", encoding="utf-8").read().split("\n", 1)[1]  # erste Zeile ist ein Kommentar

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    c = b.new_context(viewport={"width": 1366, "height": 650})
    g = c.new_page()
    er = []
    g.on("pageerror", lambda e: er.append(str(e)))
    g.route("https://**", lambda r: r.abort())
    U = server() + "informatik.html"
    g.goto(U + "#6-i17")
    K = g.evaluate("THEMEN.i17.kapitel.map(k => ({titel: k.titel, S: k.schritte.map(s => ({art: s.art, titel: s.titel, name: s.name, wort: s.wort, zusatz: s.zusatz, min: s.min, daten: s.daten, dateien: s.dateien, bild: s.bild, n: s.auftraege?.length, ohne: s.auftraege?.filter(a => !a.p).length}))}))")
    pruef("14 Stunden", len(K), 14)

    def zu(n, i):
        g.goto("about:blank")
        g.goto(f"{U}#6-i17-{n}/{i + 1}")
        g.wait_for_selector(SICHTBAR + ".inhalt")

    geloest = lambda: g.evaluate("document.querySelector('.vor').classList.contains('bereit')")

    # ---------- Angaben ----------
    for k in K:
        z = sum(s["min"] or 0 for s in k["S"] if not s["zusatz"])
        pruef(f"{k['titel']}: {z} Minuten", 36 <= z <= 45)
        for s in k["S"]:
            for d in [x[1] for x in s["dateien"] or []] + ([s["bild"]] if s["bild"] else []):
                if not os.path.exists(SEITE + d):
                    pruef("Datei fehlt: " + d, False)

    # ---------- Folien-Check ----------
    for n, k in enumerate(K, 1):
        for i, s in enumerate(k["S"]):
            if s["art"] != "powerpoint":
                continue
            if s["titel"] not in DATEIEN:
                if not s["zusatz"]:
                    pruef("Keine Testdatei für " + s["titel"], False)
                continue
            gut, schlecht = DATEIEN[s["titel"]]
            if schlecht:
                zu(n, i)
                g.set_input_files(SICHTBAR + "input[type=file]", schlecht)
                g.wait_for_function("/von|erfüllt|nicht/.test(document.querySelector('.folie:not([hidden]) .pp-check .antwort').textContent)")
                offen = g.locator(SICHTBAR + ".pp-rat.fehlt:visible").all_inner_texts()
                pruef(f"{s['titel']}: unfertige Datei fällt auf ({len(offen)} Hinweise)", bool(offen) and not geloest())
                for t in offen:
                    print("           ", t)
                if "Katastrophe" in schlecht or "katastrophe" in schlecht:
                    pruef("Karls Katastrophe: alle sieben Aufträge offen", g.locator(SICHTBAR + ".pp-liste li:not(.ok)").count(), 7)
            zu(n, i)
            g.set_input_files(SICHTBAR + "input[type=file]", gut)
            g.wait_for_function("/von|erfüllt|nicht/.test(document.querySelector('.folie:not([hidden]) .pp-check .antwort').textContent)")
            offen = g.locator(SICHTBAR + ".pp-rat.fehlt:visible").all_inner_texts()
            pruef(f"{s['titel']}: fertige Datei erfüllt alles", offen, [])
            if s["ohne"]:
                pruef("  Rest wird selbst abgehakt", not geloest())
                g.locator(SICHTBAR + ".pp-liste li:not(.ok) .pp-ok").first.click()
            pruef("  zählt als gelöst", geloest())

    # Folienzoom mit und ohne „Zurück zum Zoom“
    i = next(i for i, s in enumerate(K[5]["S"]) if s["titel"] == "Wohin fahren wir?")
    for d, soll in (("zoom.pptx", []), ("zoom-ohne-rueckweg.pptx", ["4"])):
        zu(6, i)
        g.set_input_files(SICHTBAR + "input[type=file]", AUS + d)
        g.wait_for_function("/erfüllt/.test(document.querySelector('.folie:not([hidden]) .pp-check .antwort').textContent)")
        pruef(f"Folienzoom: {d}", g.locator(SICHTBAR + ".pp-liste li:not(.ok) .pp-ok").all_text_contents(), soll)

    # Ohne Datei abhaken, falsche Dateien, Info-Text
    zu(2, next(i for i, s in enumerate(K[1]["S"]) if s["art"] == "powerpoint"))
    g.locator(SICHTBAR + ".pp-ok").first.click()
    pruef("Nummern gehen erst nach „Ohne Datei abhaken“", g.locator(SICHTBAR + ".pp-liste .ok").count(), 0)
    open(AUS + "falsch.pptx", "wb").write(b"das ist keine Praesentation")
    open(AUS + "alt.odp", "wb").write(b"x")
    for d, w in (("falsch.pptx", "lässt sich nicht öffnen"), ("alt.odp", "Speichern unter")):
        g.set_input_files(SICHTBAR + "input[type=file]", AUS + d)
        g.wait_for_timeout(200)
        pruef(f"Meldung bei {d}", w in g.locator(SICHTBAR + ".pp-check .antwort").inner_text())
    g.click(SICHTBAR + ".pp-lies")
    pruef("Info-Text offen", g.locator(".pp-dialog[open]").is_visible())
    g.keyboard.press("ArrowRight")
    pruef("Pfeiltaste blättert nicht, solange der Info-Text offen ist", "/5" in g.url)
    g.click(".pp-dialog[open] button")
    g.click(SICHTBAR + ".pp-frage >> nth=1")
    pruef("Tipp zum Auftrag", g.locator(SICHTBAR + ".pp-rat.tipp:visible").count(), 1)
    g.click(SICHTBAR + ".pp-hand")
    for i in range(g.locator(SICHTBAR + ".pp-ok").count()):
        g.locator(SICHTBAR + ".pp-ok").nth(i).click()
    pruef("Alles von Hand abgehakt", geloest())

    # ---------- Werkzeuge ----------
    for n, k in enumerate(K, 1):
        for i, s in enumerate(k["S"]):
            if s["art"] != "spiel":
                continue
            pruef(f"{s['titel']}: hat ein Wort für die Überschrift", bool(s["wort"]))
            zu(n, i)
            m = g.evaluate(LOESE, [s["name"], s["daten"]])
            g.wait_for_timeout(1300)
            pruef(f"{s['titel']} ({s['name']}) gelöst", geloest())
            pruef(f"{s['titel']}: passt immer auf die Seite", g.evaluate("ZU_LANG"), [])
            for t in m:
                print("           ", t)

    # ---------- Suchlabor ----------
    treffer = lambda q: g.evaluate("q => TEST17.finde(q).L.map(s => s[0])", q)
    STADTTORE = ["Isartor", "Karlstor am Stachus", "Sendlinger Tor"]
    pruef("Suche nach Tor: zuerst Fußball und Garten", treffer("Tor")[:3], ["Tor des Monats", "Tor selbst bauen", "Tor in letzter Minute"])
    for q, soll in {
        "Stadttor München": STADTTORE,
        "Stadttore München": STADTTORE,
        "stadttore in münchen": STADTTORE,
        "alte Stadttore von München": ["Isartor", "Sendlinger Tor"],
        '"Georg Büchner"': ["Georg Büchner", "Georg-Büchner-Realschule"],
        "„Georg Büchner“": ["Georg Büchner", "Georg-Büchner-Realschule"],
        "“Georg Büchner”": ["Georg Büchner", "Georg-Büchner-Realschule"],
        "Wann wurde der Tierpark Hellabrunn eröffnet?": ["Tierpark Hellabrunn: Geschichte"],
        "Hellabrunn Eröffnung": ["Tierpark Hellabrunn: Geschichte"],
        "site:stadttore.example": STADTTORE,
        "xyz": [],
        "wann wurde": [],
        "-Fußball": [],
    }.items():
        pruef(f"Suche nach {q}", treffer(q), soll)
    pruef("Minus ohne Leerzeichen schließt aus", any("Tor des" in x or "Mini" in x for x in treffer("Tor -Fußball")), False)
    pruef("Minus mit Leerzeichen schließt nicht aus", any("Tor des" in x for x in treffer("Tor - Fußball")), True)

    # ---------- Uhr ----------
    g.clock.install()
    zu(14, 1)
    ph = lambda: (g.locator(SICHTBAR + ".bu-phase").inner_text(), g.locator(SICHTBAR + "output").inner_text())
    g.click(SICHTBAR + ".ton")
    g.click(SICHTBAR + ".los")
    g.clock.run_for(60_000)
    pruef("Uhr nach einer Minute", ph(), ("Runde 1 von 3: Vortrag", "2:00"))
    g.clock.run_for(120_000)
    pruef("Uhr wechselt zum Feedback", ph(), ("Runde 1 von 3: Feedback", "1:00"))
    g.clock.run_for(60_000)
    pruef("Uhr wechselt zur zweiten Runde", ph(), ("Runde 2 von 3: Vortrag", "3:00"))
    g.click(SICHTBAR + ".los")
    g.clock.run_for(30_000)
    pruef("Pause", ph()[1], "3:00")
    g.click(SICHTBAR + ".los")
    g.clock.run_for(480_000)
    pruef("Uhr am Ende", ph(), ("Geschafft! Applaus für alle.", "0:00"))
    g.click(SICHTBAR + ".neu")
    pruef("Zurück auf Anfang", ph(), ("Runde 1 von 3: Vortrag", "3:00"))
    zu(13, next(i for i, s in enumerate(K[12]["S"]) if s["name"] == "buehne"))
    g.click(SICHTBAR + "[data-m='2']")
    g.click(SICHTBAR + ".los")
    g.clock.run_for(130_000)
    pruef("Probebühne zählt über die Zeit hinaus", g.locator(SICHTBAR + "output").inner_text(), "+0:10")
    g.click(SICHTBAR + ".panne")
    g.click(SICHTBAR + ".bu-panne button")
    pruef("Pannenkarte mit Rat", g.locator(SICHTBAR + ".bu-panne p").count(), 2)
    c.close()

    # ---------- Linie 1.7 ----------
    c = b.new_context(viewport={"width": 1366, "height": 768})
    g = c.new_page()
    g.on("pageerror", lambda e: er.append(str(e)))
    g.goto(U + "#6-i17")
    pruef("14 Haltestellen", g.locator(".li-halt").count(), 14)
    B = "ARTADHTURDNTFS"
    for i, x in enumerate(B[:3]):
        g.locator(".li-felder input").nth(i).fill(x.lower())
    g.locator(".li-felder input").nth(3).fill("X")
    pruef("falscher Buchstabe", "nicht der Buchstabe" in g.locator(".li-meldung").inner_text())
    g.locator(".li-tafel h3").click()
    g.wait_for_timeout(200)
    pruef("Bahn steht an Haltestelle 4", g.locator(".li-halt.jetzt b").inner_text(), "4")
    pruef("Stempel auf der Kachel", g.locator("text=Stempel A").count() > 0)
    pruef("ohne Häkchen wird nichts gemerkt", g.evaluate("localStorage.getItem('linie17')"), None)
    g.locator(".li-merk input").check()
    pruef("mit Häkchen gemerkt", g.evaluate("localStorage.getItem('linie17')"), "[1,2,3]")
    g.reload()
    pruef("nach dem Neuladen noch da", g.locator(".li-halt.fertig").count(), 3)
    g.locator(".li-merk input").uncheck()
    pruef("Häkchen weg, Speicher leer", g.evaluate("localStorage.getItem('linie17')"), None)
    for i, x in enumerate(B[3:], 3):
        g.locator(".li-felder input").nth(i).fill(x)
    g.locator(".li-tafel h3").click()
    g.wait_for_timeout(200)
    pruef("Lösungswort", "".join(g.locator(".li-loesung i").all_inner_texts()), "STADTRUNDFAHRT")
    g.goto("about:blank")
    g.goto(U + "#6-i17-4/ende")
    g.wait_for_timeout(200)
    pruef("ohne Aufgaben kein Stempel", g.locator(".li-stempel.leer").count(), 1)
    # Stunde 4 lösen, ohne die PowerPoint-Aufgabe: vier von fünf Aufgaben reichen
    for i, s in enumerate(K[3]["S"]):
        if s["zusatz"]:
            continue
        g.evaluate("h => location.hash = h", "6-i17-4")
        g.wait_for_timeout(60)
        g.evaluate("i => document.querySelectorAll('.berg button')[i].click()", i + 1)
        if s["art"] == "spiel":
            g.evaluate(LOESE, [s["name"], s["daten"]])
        elif s["art"] == "finde":
            g.evaluate("document.querySelectorAll('.folie:not([hidden]) .profil button').forEach(b => b.click())")
        elif s["art"] in ("luecke", "ordnen"):
            g.click(SICHTBAR + ".lo")
            g.click(SICHTBAR + ".pr")
        g.wait_for_timeout(100)
    g.evaluate("document.querySelectorAll('.berg button').forEach(b => b.querySelector('svg') && b.click())")
    g.wait_for_timeout(200)
    pruef("Stempel nach vier von fünf Aufgaben", g.locator(".li-stempel:not(.leer) b").inner_text(), "A")
    g.click(".leiste a")
    for i, x in enumerate(B):
        f = g.locator(".li-felder input").nth(i)
        if f.is_editable():
            f.fill(x)
    g.locator(".li-tafel h3").click()
    g.goto(g.url.split("#")[0] + "#6-i17-14")
    g.wait_for_timeout(200)
    g.evaluate("document.querySelectorAll('.berg button').forEach(b => b.querySelector('svg') && b.click())")
    g.wait_for_timeout(200)
    g.click(".li-urkunde")
    g.fill(".li-dialog input", "Mia")
    pruef("Urkunde mit Lösungswort", "".join(g.locator(".li-dialog .li-wort i").all_inner_texts()), "STADTRUNDFAHRT")
    g.screenshot(path="/tmp/w/urkunde17.png")
    pruef("keine Fehler im Browser", er, [])
    b.close()
print("\nFertig." if not FEHLER else f"\n{len(FEHLER)} Fehler: " + "; ".join(FEHLER))

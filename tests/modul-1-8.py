"""Modul 1.8 (Café Kabelsalat): spielt alle Spiele durch, zuerst mit Fehlern, dann richtig. Danach sind Werkbank, Code,
Merken, Einschalten und Gesellenbrief dran. Dauert etwa drei Minuten.

python3 tests/modul-1-8.py             alles
python3 tests/modul-1-8.py 4 7         nur die Spiele in Stunde 4 und 7
python3 tests/modul-1-8.py maus        nur Ziehen, Doppelklick, Kontextmenü und Tastenkürzel
python3 tests/modul-1-8.py werkbank    nur Übersicht, Code und Gesellenbrief
python3 tests/modul-1-8.py bilder 4    dazu nach jedem Spiel ein Bild in /tmp/w/kabelsalat
"""

import os
import sys

from playwright.sync_api import sync_playwright

from seite import *

WAS = sys.argv[1:]
BILDER = "bilder" in WAS
STUNDEN = [int(x) for x in WAS if x.isdigit()] or ([] if {"werkbank", "maus"} & set(WAS) else list(range(1, 15)))
AUS = "/tmp/w/kabelsalat/"
FEHLER = []


def pruef(name, ist, soll=True):
    ok = ist == soll
    if not ok:
        FEHLER.append(name)
    print(("ok      " if ok else "FALSCH  ") + name + ("" if ok else f": {ist!r} statt {soll!r}"), flush=True)


def loeser(name):
    """Datei aus tests/ als Ausdruck: alles nach den Kommentarzeilen am Anfang"""
    t = open(SEITE + "tests/" + name, encoding="utf-8").read().split("\n")
    while t[0].startswith("//"):
        t.pop(0)
    return "\n".join(t)


def neue_seite(b, breite=1366, hoehe=650):
    s = b.new_page(viewport={"width": breite, "height": hoehe})
    s.on("pageerror", lambda e: FEHLER.append(str(e)) or print("FEHLER  ", e))
    s.on("response", lambda r: r.status >= 400 and (FEHLER.append(r.url) or print("FEHLT   ", r.url)))
    return s


def lade_loeser(s):
    s.evaluate(
        f"void (window.LOESE_DATEIEN={loeser('loese-dateien.js')}, window.LOESE18={loeser('loese-1-8.js')}, window.LOESE17={loeser('loese-1-7.js')}, window.TEST17=window.TEST17||{{}})"
    )


# Die Spiele aus anderen Modulen, die hier vorkommen, löst LOESE_ANDERE
ANDERE = """async ([name, d]) => {
  const F = document.querySelector('.folie:not([hidden])'), q = s => F.querySelector(s), A = s => [...F.querySelectorAll(s)], M = [];
  const satz = () => M.push(q('.satz').textContent), w = t => new Promise(r => setTimeout(r, t));
  if (name == 'beratung') for (const k of d.kunden) {
    const b = i => F.querySelector(`.w15-wahl [data-w="${i}"]`), n = (k.wahl || d.wahl).length;
    b((k.richtig + 1) % n).click(); satz(); b(k.richtig).click(); satz();
    if (k.gruende) { b((k.grund + 1) % k.gruende.length).click(); satz(); b(k.grund).click(); satz(); }
    if (q('.weiter')) q('.weiter').click();
  }
  if (name == 'bildstellen') {
    const e = q('.w15-bild'), r = e.getBoundingClientRect(), k = (x, y) => { e.dispatchEvent(new MouseEvent('click', {bubbles: true, clientX: r.left + r.width * x / 100, clientY: r.top + r.height * y / 100})); satz(); };
    k(99, 99); for (const s of d.stellen) k(s[0], s[1]);
  }
  return M;
}"""


def spiele(b):
    """Alle Schritte der Art „spiel“, dazu die Größe der Seite nach jeder Meldung"""
    s = neue_seite(b)
    for k in STUNDEN:
        s.goto(BASIS + "informatik.html#7-i18-" + str(k))
        s.wait_for_timeout(250)
        lade_loeser(s)
        S = s.evaluate(
            "THEMEN.i18.kapitel[%d].schritte.map((x,i)=>[i+1,x.art,x.name,x.titel]).filter(x=>x[1]=='spiel')" % (k - 1)
        )
        for nr, _, name, titel in S:
            s.evaluate(f"location.hash='7-i18-{k}/{nr}'")
            s.wait_for_timeout(120)
            d = f"THEMEN.i18.kapitel[{k - 1}].schritte[{nr - 1}]"
            weg = (
                "LOESE17"
                if name in ("reihe", "entdecke")
                else "ANDERE" if name in ("beratung", "bildstellen") else "LOESE18"
            )
            wo = f"{k}/{nr} {name}: {titel}"
            if s.evaluate("document.querySelector('.vor').classList.contains('bereit')"):
                pruef(wo + ": noch nicht gelöst", False)
            try:
                M = s.evaluate(f"({ANDERE if weg == 'ANDERE' else 'window.' + weg})([{d}.name,{d}.daten])")
            except Exception as e:
                M = None
                print("        ", str(e).split("\n")[0][:300])
            s.wait_for_timeout(120)
            pruef(wo, bool(M) and s.evaluate("document.querySelector('.vor').classList.contains('bereit')"))
            if M is None:
                continue
            leer = [m for m in M if "undefined" in m or "NaN" in m or not m.strip()]
            if leer:
                pruef(wo + ": Meldungen", leer, [])
            lang = s.evaluate("window.ZU_LANG||[]")
            if lang:
                pruef(wo + ": passt auf die Seite", lang[:3], [])
            if BILDER:
                s.screenshot(path=f"{AUS}{k:02}-{nr:02}-{name}.png")
                if "texte" in WAS:
                    print("\n".join("           " + m for m in M))
    s.close()


FERTIG = "F=>{const S=KABELSALAT.stand();S.fertig=S.fertig.map((_,i)=>F.includes(i+1))}"
# Zufällige Stände: Code erzeugen, lesen, dann ein Zeichen ändern und zählen, wie oft das nicht auffällt
CODES = """()=>{const S=KABELSALAT.stand(),merk=JSON.stringify(S),Z='BCDFGHJKLMNPQRSTVWXYZ23456789',r=n=>Math.floor(Math.random()*n);let gut=0,falsch=0;
  for(let i=0;i<400;i++){S.fertig=S.fertig.map(()=>Math.random()<.5);S.farbe=r(8);S.licht=r(8);S.bild=r(4);
    const v=JSON.stringify(S),c=KABELSALAT.code();S.fertig=S.fertig.map(()=>false);S.farbe=S.licht=S.bild=0;gut+=KABELSALAT.lies(c)&&JSON.stringify(S)==v;
    const p=[0,1,2,4,5,6,7][i%7],d=c.split('');d[p]=Z[(Z.indexOf(d[p])+1+i%27)%29];falsch+=KABELSALAT.lies(d.join(''))}
  Object.assign(S,JSON.parse(merk));return [gut,falsch]}"""


def maus(b):
    """Dieselben Spiele mit echter Maus und Tastatur: ziehen, Doppelklick, Kontextmenü, Tastenkürzel"""
    s = neue_seite(b)
    F = ".folie:not([hidden]) "

    def geh(anker):
        s.goto("about:blank")
        s.goto(BASIS + "informatik.html#7-i18-" + anker)
        s.wait_for_timeout(350)

    def mitte(q, n=0):
        r = s.locator(F + q).nth(n).bounding_box()
        return r["x"] + r["width"] / 2, r["y"] + r["height"] / 2

    def zieh(von, nach):
        s.mouse.move(*von)
        s.mouse.down()
        s.mouse.move((von[0] + nach[0]) / 2, (von[1] + nach[1]) / 2, steps=4)
        s.mouse.move(*nach, steps=4)
        s.mouse.up()
        s.wait_for_timeout(60)

    satz = lambda: s.inner_text(F + ".satz")

    # Fließband: Karte in die richtige Kiste ziehen, dann mit der Zahlentaste
    geh("4/2")
    kiste = lambda: s.evaluate(
        "()=>{const d=THEMEN.i18.kapitel[3].schritte[1].daten;return d.dinge[document.querySelector('.folie:not([hidden]) .w18-band').dataset.jetzt][1]}"
    )
    zieh(mitte(".w18-karte.vorn"), mitte(f'[data-k="{kiste()}"]'))
    pruef("Fließband: ziehen", s.locator(F + ".w18-stand .ja").count(), 1)
    s.keyboard.press(str(kiste() + 1))
    pruef("Fließband: Zahlentaste", s.locator(F + ".w18-stand .ja").count(), 2)

    # Tabelle: Karte ins Feld ziehen
    geh("1/5")
    zieh(mitte('.karte[data-i="0"]'), mitte('.feld[data-z="0"][data-s="0"]'))
    pruef("Tabelle: ziehen", s.locator(F + ".feld.ja").count(), 1)

    # Stecker ziehen, falsch und richtig
    geh("2/4")
    zieh(mitte('.w18-stecker[data-g="monitor"] circle'), mitte('[data-b="hdmi1"]'))
    pruef("Stecker: Mainboard statt Grafikkarte", "bleibt schwarz" in satz())
    zieh(mitte('.w18-stecker[data-g="monitor"] circle'), mitte('[data-b="hdmi2"]'))
    pruef("Stecker: ziehen", s.locator(F + ".w18-stecker.fest").count(), 1)
    # erst Stecker, dann Buchse anklicken
    s.mouse.click(*mitte('.w18-stecker[data-g="maus"] circle'))
    s.mouse.click(*mitte('[data-b="usb2"]'))
    pruef("Stecker: zwei Klicks", s.locator(F + ".w18-stecker.fest").count(), 2)

    # PC bauen: Teil auf den Platz ziehen
    geh("3/3")
    zieh(mitte('.teil[data-t="cpu"]'), mitte('.zone[data-z="sockel"]'))
    pruef("PC bauen: ziehen", s.locator(F + ".w18-stand .ja").count(), 1)

    # Dateimanager wie in Windows bedienen
    geh("10/4")
    nr = lambda: int(s.get_attribute(F + ".dm-auftrag", "data-nr"))
    zeile = lambda t: mitte(f'tr[data-i]:has(span:text-is("{t}")) span')
    ast = lambda t: mitte(f'.dm-ast:has(span:text-is("{t}")) .ast')
    s.mouse.click(*ast("Schule"))
    s.locator(F + ".dm-liste").click(button="right", position={"x": 300, "y": 160})
    s.click(F + '.dm-menue [data-k="neu"]')
    s.keyboard.type("Mathe?")
    s.keyboard.press("Enter")
    pruef("Dateimanager: verbotenes Zeichen", "verboten" in satz())
    s.keyboard.press("Backspace")
    s.keyboard.press("Enter")
    pruef("Dateimanager: Ordner über das Kontextmenü", nr(), 1)
    s.mouse.click(*ast("Desktop"))
    s.mouse.click(*zeile("mathe-formeln.pdf"))
    s.keyboard.down("Control")
    s.mouse.click(*zeile("mathe-übung.docx"))
    s.keyboard.up("Control")
    if not s.locator(F + '.dm-ast:has(span:text-is("Mathe"))').count():
        s.mouse.click(*mitte('.dm-ast:has(span:text-is("Schule")) .dreh'))
    zieh(zeile("mathe-formeln.pdf"), ast("Mathe"))
    pruef("Dateimanager: zwei Dateien ziehen", nr(), 2)
    s.mouse.click(*zeile("urlaub1.jpg"))
    s.keyboard.down("Shift")
    s.mouse.click(*zeile("urlaub3.jpg"))
    s.keyboard.up("Shift")
    s.keyboard.press("Control+x")
    s.mouse.click(*ast("Fotos"))
    s.keyboard.press("Control+v")
    pruef("Dateimanager: Umschalt, Strg + X und Strg + V", nr(), 3)
    s.mouse.click(*ast("Desktop"))
    s.mouse.dblclick(*zeile("dokument1.docx"))
    s.wait_for_timeout(120)
    pruef("Dateimanager: Doppelklick öffnet", "Ohren" in s.inner_text(F + ".dm-datei"))
    s.keyboard.press("Escape")
    s.keyboard.press("ArrowDown")
    s.keyboard.press("ArrowRight")
    s.mouse.click(*ast("Desktop"))
    s.keyboard.press("ArrowRight")
    pruef("Pfeiltasten im Dateimanager blättern nicht", s.evaluate("location.hash"), "#7-i18-10/4")
    s.mouse.click(*zeile("dokument1.docx"))
    s.keyboard.press("F2")
    s.keyboard.type("referat-fledermaus")  # die Endung ist nicht markiert und bleibt stehen
    s.mouse.click(*mitte(".dm-status"))
    s.wait_for_timeout(120)
    pruef("Dateimanager: F2, Klick daneben übernimmt", nr(), 4)
    zieh(zeile("referat-fledermaus.docx"), mitte('.dm-ast[data-p="E:"] .ast'))
    pruef("Dateimanager: Ziehen auf den Stick kopiert", nr(), 5)
    s.mouse.click(*zeile("alt.txt"))
    s.keyboard.press("Delete")
    s.mouse.click(*zeile("rezept.txt"))
    s.keyboard.press("Delete")
    pruef("Dateimanager: Entf", nr(), 6)
    s.keyboard.press("Control+z")
    pruef("Dateimanager: Strg + Z holt das Rezept zurück", nr(), 7)

    # Eingabeaufforderung
    geh("10/8")
    s.click(F + ".dm-konsole")
    s.keyboard.type("cd sch")
    s.keyboard.press("Tab")
    pruef("Konsole: Tabulator ergänzt", s.input_value(F + ".dm-konsole input"), "cd Schule")
    s.keyboard.press("Enter")
    s.keyboard.press("ArrowUp")
    pruef("Konsole: Pfeil nach oben", s.input_value(F + ".dm-konsole input"), "cd Schule")
    pruef("Konsole: Ordner gewechselt", s.inner_text(F + ".dm-konsole label"), "C:\\Fiona\\Schule>")
    s.close()


def werkbank(b):
    s = neue_seite(b, 1366, 760)
    U = BASIS + "informatik.html#7-i18"
    s.goto(U)
    s.evaluate("localStorage.clear()")
    s.reload()
    s.wait_for_timeout(400)
    da = lambda: s.locator(".ks-liste .da").count()

    def zeig():
        for h in ("#7-i14", "#7-i18"):
            s.evaluate("h=>{location.hash=h}", h)
            s.wait_for_timeout(300)

    pruef("Am Anfang kein Teil", [da(), s.locator(".ks-an").count(), s.locator(".ks-druck").count()], [0, 0, 0])

    # Stunde 1 wirklich lösen: zuerst zu wenig, dann genug für das Gehäuse
    def geh(anker):
        s.evaluate("h=>{location.hash=h}", anker)
        s.wait_for_timeout(200)

    lade_loeser(s)
    for nr in (2, 4, 5, 6, 8):
        geh(f"#7-i18-1/{nr}")
        weg = "LOESE17" if nr == 8 else "LOESE18"
        s.evaluate(
            f"window.{weg}([THEMEN.i18.kapitel[0].schritte[{nr - 1}].name,THEMEN.i18.kapitel[0].schritte[{nr - 1}].daten])"
        )
    geh("#7-i18-1/ende")
    pruef("Zu wenig gelöst: kein Teil", "fehlen noch 2 Aufgaben" in s.inner_text(".folie:not([hidden]) .ks-ende"))
    for h in ("7", "7.2"):
        geh("#7-i18-1/" + h)
        s.click(".folie:not([hidden]) .wahl [data-r]")
    geh("#7-i18-1/ende")
    ende = s.inner_text(".folie:not([hidden]) .ks-ende")
    pruef("Genug gelöst: Gehäuse", "gebrauchten Gehäuse" in ende and "1 von 14" in ende)
    code1 = s.inner_text(".folie:not([hidden]) .ks-zeichen")
    geh("#7-i18")
    pruef("Ein Teil auf der Werkbank", [da(), code1 in s.inner_text(".ks-code")], [1, True])
    pruef("Kachel trägt den Haken", s.locator('text="✓ Gehäuse"').count(), 1)

    # Farbe wählen, Code, Merken
    s.click('[data-was=farbe][data-n="2"]')
    code = s.evaluate("KABELSALAT.code()")
    pruef("Neue Farbe, neuer Code", code != code1 and code in s.inner_text(".ks-code"))
    s.check(".ks-merk input")
    s.reload()
    s.wait_for_timeout(400)
    pruef("Gemerkt: Teil und Farbe", [da(), s.evaluate("KABELSALAT.stand().farbe")], [1, 2])
    s.uncheck(".ks-merk input")
    pruef("Nicht mehr gemerkt", s.evaluate("localStorage.getItem('kabelsalat18')"), None)
    s.reload()
    s.wait_for_timeout(400)
    pruef("Nach dem Neuladen leer", da(), 0)
    for falsch in ("XXX-XXXX", code[:-1] + ("B" if code[-1] != "B" else "C"), "", "abc"):
        s.fill("#ks-ein", falsch)
        s.click(".ks-code button")
        pruef(f"Falscher Code „{falsch}“ abgelehnt", "stimmt nicht" in s.inner_text(".ks-meldung"))
    s.fill("#ks-ein", code.lower().replace("-", " "))
    s.click(".ks-code button")
    s.wait_for_timeout(300)
    pruef("Richtiger Code geladen", [da(), "Willkommen zurück! 1 von 14" in s.inner_text(".ks-meldung")], [1, True])
    n = s.evaluate(CODES)
    pruef("400 zufällige Codes richtig gelesen", n[0], 400)
    pruef(f"Tippfehler im Code erkannt ({n[1]} von 400 übersehen)", n[1] <= 12)

    # Einschalten ohne und mit Betriebssystem
    s.evaluate(FERTIG, list(range(1, 9)))
    zeig()
    pruef(
        "Hardware fertig, Schirm meldet kein Betriebssystem",
        "Kein Betriebssystem" in s.locator(".ks-bank").text_content(),
    )
    s.click(".ks-an")
    s.click(".ks-schalter button.an")
    s.wait_for_timeout(7500)
    pruef("Startet ohne Betriebssystem nicht", "Stunde 9" in s.inner_text(".ks-schalter .satz"))
    s.click(".ks-schalter .zu")
    s.evaluate(FERTIG, list(range(1, 12)))
    zeig()
    pruef("Mit elf Teilen kein Gesellenbrief", s.locator(".ks-druck").count(), 0)
    s.evaluate(FERTIG, list(range(1, 15)))
    zeig()
    pruef("Alle Teile da", [da(), s.locator(".ks-luecke").count()], [14, 0])
    s.locator(".ks-bank .knopf").first.dispatch_event("click")
    s.wait_for_timeout(200)
    s.locator(".ks-schalter .knopf").first.dispatch_event("click")
    s.wait_for_timeout(7500)
    pruef("Startet mit Betriebssystem", "Er läuft" in s.inner_text(".ks-schalter .satz"))
    s.screenshot(path=AUS + "einschalten.png")
    s.click(".ks-schalter .zu")
    s.click(".ks-druck")
    s.fill(".ks-name input", "Mia Muster")
    pruef("Gesellenbrief", "14 von 14 Aufträgen" in s.inner_text(".ks-brief"))
    s.emulate_media(media="print")
    s.pdf(path=AUS + "gesellenbrief.pdf", format="A4", print_background=True)
    s.close()


with sync_playwright() as p:
    os.makedirs(AUS, exist_ok=True)
    BASIS = server()
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    if STUNDEN:
        spiele(b)
    if not WAS or "maus" in WAS:
        maus(b)
    if not WAS or "werkbank" in WAS:
        werkbank(b)
    b.close()
print("Fehler:", FEHLER or "keine")
sys.exit(1 if FEHLER else 0)

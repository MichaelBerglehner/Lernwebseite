"""Prüfungsmodus der Blockwerkstatt mit einer kleinen Beispielprüfung.

Geöffnet wird sie wie in der Schule auf der Seite blockwerkstatt.html. Geprüft werden Name, alle Arten von Aufgaben, die
neutrale Rückmeldung, Neuladen, Speichern, Weiterarbeiten, die Uhr, beschädigte und fremde Dateien und sieben Größen.
Aufruf: python3 tests/blockpruefung.py
"""

import json
import sys

from playwright.sync_api import sync_playwright
from seite import server

WALD = {"art": "raster", "thema": "wald"}
FRITZ = {"nimm": "friss die Beere", "hier": "hier ist eine Beere"}
WEG = lambda z: ["#" * len(z), z, "#" * len(z)]
PRUEFUNG = {
    "art": "Blockprüfung",
    "titel": "Beispielprüfung",
    "gruppe": "C",
    "fassung": "1",
    "zeit": 20,
    "abgabe": "Zeig sie deiner Lehrkraft.",
    "regeln": ["Arbeite **allein**.", "<img src=x onerror=\"document.title='kaputt'\">"],
    "bild": "fuchs",
    "aufgaben": [
        {
            "titel": "Fragen",
            "punkte": 3,
            "art": "fragen",
            "text": "Lies genau.",
            "gruppen": [
                {
                    "programm": "for i in range(3):\n    vorwaerts()",
                    "fragen": [
                        {"f": "a) Was ist das?", "wahl": ["Wiederholung", "Auswahl"]},
                        {"f": "b) Wie viele Felder?", "zahl": True},
                    ],
                },
                {"fragen": [{"satz": "Python ist eine {}.", "wahl": ["Sprache", "Schlange"]}]},
            ],
        },
        {
            "titel": "Feld",
            "punkte": 1,
            "art": "feld",
            "text": "Wo bleibt Fritz stehen?",
            "welt": WALD,
            "karte": ["....", ">...", "...."],
            "programm": "vorwaerts()\nlinks()\nvorwaerts()",
        },
        {
            "titel": "Beeren",
            "punkte": 4,
            "art": "bloecke",
            "text": "Friss alle Beeren.",
            "welt": WALD,
            "worte": FRITZ,
            "karten": [WEG(">*.*"), WEG(">.**.")],
            "bloecke": ["vor", "nimm", ["solange"], ["falls"], "frei", "hier"],
        },
        {
            "titel": "Fehler",
            "punkte": 2,
            "art": "bloecke",
            "text": "Der Ardubot soll anhalten.",
            "welt": {"art": "arena"},
            "varianten": [{"waende": [[90, 20, 8, 60]]}],
            "start": [40, 50, 0],
            "bloecke": ["fvor", "stopp", ["fvorz", 1]],
            "anfang": "vorwaerts(1)",
        },
    ],
}
LOESUNG = "while frei():\n    vorwaerts()\n    if hier():\n        nimm()"
GROESSEN = [(1920, 960), (1366, 660), (1280, 600), (1024, 700), (820, 1060), (768, 900), (390, 780)]
BLATT = ".bp-blatt:not([hidden]) "
fehler = 0


def pr(was, ist, soll=True):
    global fehler
    if ist != soll:
        fehler += 1
        print("FEHLER", was, "–", str(ist)[:200], "statt", str(soll)[:200])


def oeffne(s, name, inhalt):
    """Öffnet in der freien Blockwerkstatt eine Datei."""
    s.goto(ADRESSE + "blockwerkstatt.html")
    s.wait_for_selector(".bw-oeffnen")
    with s.expect_file_chooser() as fc:
        s.click(".bw-oeffnen")
    fc.value.set_files({"name": name, "mimeType": "text/plain", "buffer": inhalt.encode()})


def beginne(s, name="Kim Beispiel"):
    s.fill("#bp-name", name)
    s.click(".bp-k.haupt")
    s.wait_for_selector(".bp nav")


ADRESSE = server()
TEXT = json.dumps(PRUEFUNG, ensure_ascii=False)
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    c = b.new_context(viewport={"width": 1366, "height": 660}, accept_downloads=True)
    s = c.new_page()
    s.on("pageerror", lambda e: pr("Programmfehler", str(e), ""))
    s.on("dialog", lambda d: d.accept())

    # Eigene Programme lassen sich weiter öffnen, kaputte Dateien werden erklärt
    mein = {"art": "Blockwerkstatt", "welt": "arena", "figuren": {"ich": "vorwaerts(2)"}, "variablen": []}
    oeffne(s, "Mein Ardubot.json", json.dumps(mein))
    s.wait_for_selector(".bw-meldung.gut")
    pr("eigenes Programm", s.locator(".bw-feld .bl:not([data-form=hut])").count(), 1)
    oeffne(s, "kaputt.json", '{"art": "Blockprüfung", "aufgaben": [')
    s.wait_for_selector(".bw-meldung.falsch")

    # Start: fremder Code in Texten bleibt Text, ohne Namen geht es nicht los
    oeffne(s, "Prüfung.json", TEXT)
    s.wait_for_selector(".bp-start")
    pr(
        "Texte sind nur Text",
        [s.title(), "<img src=x" in s.inner_text(".bp-start ul")],
        ["Beispielprüfung, Gruppe C", True],
    )
    s.click(".bp-k.haupt")
    pr("ohne Namen", "Nachnamen" in s.inner_text(".bp-start .falsch"))
    beginne(s)

    # Fragen
    s.click(BLATT + "label:has-text('Wiederholung')")
    pr("angefangen", s.get_attribute(".bp nav button:nth-child(1)", "class"), "teil")
    s.fill(BLATT + "input[type=text]", "3")
    s.select_option(BLATT + "select", "Sprache")
    pr("fertig", s.get_attribute(".bp nav button:nth-child(1)", "class"), "voll")
    s.click(".bp-pfeil.vor")
    s.click(BLATT + '[data-x="1"][data-y="0"]')
    s.click(".bp-pfeil.vor")

    # Programmieren: Es gibt kein richtig oder falsch, egal ob das Programm stimmt
    lade = """t => {
      const E = document.querySelector('.bp-blatt:not([hidden]) .bw').stand().E;
      E.lade({ ich: SPRACHE.ausPython(t, 'raster') });
      const r = document.querySelector('.bp-blatt:not([hidden]) .bw-tempo input');
      r.value = 4;
      r.oninput();
    }"""
    for code, meldung in ((LOESUNG, "Das Programm ist zu Ende."), ("vorwaerts()", "Das Programm ist zu Ende.")):
        s.evaluate(lade, code)
        s.click(BLATT + ".bw-start")
        s.wait_for_selector(BLATT + ".bw-meldung:not([hidden])", timeout=20000)
        pr("neutrale Meldung", s.inner_text(BLATT + ".bw-meldung p"), meldung)
        pr("keine Farbe", s.get_attribute(BLATT + ".bw-meldung", "class").strip(), "bw-meldung")
    pr("Karte 1 getestet", s.locator(BLATT + ".bw-karten .war").count(), 1)
    s.evaluate(lade, "nimm()")
    s.click(BLATT + ".bw-start")
    s.wait_for_selector(BLATT + ".bw-meldung.falsch", timeout=20000)
    pr("Fehler beim Ausführen", s.inner_text(BLATT + ".bw-meldung p"), "Hier liegt keine Beere.")
    pr("keine Hilfe", s.locator(".bp .hilfe:visible, .bp .bw-ton:visible, .bp .bw-echt:visible").count(), 0)
    s.evaluate(lade, LOESUNG)

    # Neu laden: Name, Antworten und Programm sind noch da
    s.wait_for_timeout(500)
    s.reload()
    s.wait_for_selector(".bw-oeffnen")
    with s.expect_file_chooser() as fc:
        s.click(".bw-oeffnen")
    fc.value.set_files({"name": "Prüfung.json", "mimeType": "text/plain", "buffer": TEXT.encode()})
    s.wait_for_selector(".bp nav")
    pr("nach dem Neuladen", [s.locator(".bp nav .voll").count(), s.inner_text(".bp-wer b")], [3, "Kim Beispiel"])
    pr("Programm nach dem Neuladen", s.locator(BLATT + ".bw-feld .bl:not([data-form=hut]):not(.bl-wert)").count(), 4)

    # Das Programm vom Anfang zählt noch nicht als bearbeitet
    s.click(".bp nav button:nth-child(4)")
    pr("noch nicht verändert", s.get_attribute(".bp nav button:nth-child(4)", "class"), "")
    s.click(".bp-ab")
    pr(
        "Übersicht",
        [x.strip() for x in s.locator(".bp-ende li i").all_inner_texts()],
        ["bearbeitet"] * 3 + ["noch leer"],
    )
    with s.expect_download() as d:
        s.click(".bp-ende .bp-k")
    pr("Dateiname", d.value.suggested_filename, "Abgabe C Kim Beispiel 1.json")
    pr("Text zur Abgabe", "Zeig sie deiner Lehrkraft." in s.inner_text(".bp-rechts"))
    d.value.save_as("/tmp/w/abgabe.json")
    abgabe = json.load(open("/tmp/w/abgabe.json", encoding="utf-8"))
    pr("Antworten", abgabe["antworten"][:2], [["Wiederholung", "3", "Sprache"], [1, 0]])
    pr("Programm in der Datei", abgabe["antworten"][2]["p"]["ich"][0]["k"][0][0]["b"], "solange")

    # Prüfung, die in einer HTML-Datei steckt, und eine Abgabe zum Weiterarbeiten
    s.evaluate("sessionStorage.clear()")
    html = f'<!DOCTYPE html><html><script type="application/json" id="pruefung">{TEXT}</script></html>'
    oeffne(s, "Prüfung.html", html)
    s.wait_for_selector(".bp-start")
    oeffne(s, "Abgabe.json", json.dumps(abgabe, ensure_ascii=False))
    s.wait_for_selector(".bp nav")
    pr("weiterarbeiten", s.locator(".bp nav .voll").count(), 3)
    # Unsinn in den Antworten zählt als leer
    abgabe["antworten"] = [["Drache", 7, None], ["a", 1], {"p": {"ich": [{"b": "gibtsnicht"}]}, "v": []}, 5]
    oeffne(s, "Abgabe.json", json.dumps(abgabe, ensure_ascii=False))
    s.wait_for_selector(".bp nav")
    pr("veränderte Datei", s.locator(".bp nav .voll, .bp nav .teil").count(), 0)

    # Uhr
    u = b.new_page()
    u.clock.install()
    oeffne(u, "Prüfung.json", TEXT)
    u.wait_for_selector(".bp-start")
    beginne(u)
    for minuten, text in ((15, "Noch 5 Minuten"), (5, "Die Zeit ist um")):
        u.clock.fast_forward(minuten * 60000 + 5000)
        pr(text, text in u.inner_text(".bp-hinweis"))

    # Passt alles auf den Bildschirm?
    for breite, hoehe in GROESSEN:
        g = b.new_page(viewport={"width": breite, "height": hoehe})
        oeffne(g, "Prüfung.json", TEXT)
        g.wait_for_selector(".bp-start")
        beginne(g)
        for n in range(1, 6):
            g.click(f".bp nav button:nth-child({n})" if n < 5 else ".bp-ab")
            g.wait_for_timeout(350)
            if n < 4:
                g.screenshot(path=f"/tmp/w/bp-{breite}-{n}.png")
            quer = g.evaluate("document.documentElement.scrollWidth - innerWidth")
            pr(f"{breite} breit, Seite {n}: nichts ragt seitlich heraus", quer <= 0)
            if breite >= 900:
                hoch = g.evaluate("document.documentElement.scrollHeight - innerHeight")
                pr(f"{breite} breit, Seite {n}: ohne Scrollen", hoch <= 0)
                innen = g.evaluate(
                    "[...document.querySelectorAll('.bp-blatt:not([hidden]) .bp-fragen,.bp-blatt:not([hidden]) .bp-ende')]"
                    ".every(e => e.scrollHeight <= e.clientHeight + 1)"
                )
                pr(f"{breite} breit, Seite {n}: Fragen ohne Scrollen", innen)
        g.close()
    b.close()
print("Alles in Ordnung" if not fehler else f"{fehler} Fehler")
sys.exit(1 if fehler else 0)

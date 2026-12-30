"""Die Seite test.html öffnet eine Prüfungsdatei auf dem Tablet.

Geprüft werden eine kleine Beispieldatei, falsche Dateien, der Hinweis nach dem Neuladen und das Aussehen in fünf Größen.
Mit einer echten Datei: python3 tests/test-oeffnen.py "Leistungsnachweis 1.9 Gruppe A.html"
"""

import sys

from playwright.sync_api import sync_playwright
from seite import server

fehler = []
BEISPIEL = """<!DOCTYPE html><html lang="de"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'"><title>Beispiel</title>
</head><body><script type="application/json" id="pruefung">{"titel": "Übung"}</script>
<script>
const feld = JSON.parse(document.getElementById("pruefung").textContent), q = 1;
document.body.append("Es läuft: " + feld.titel);
sessionStorage.setItem("blattpruefung", "{}");
</script></body></html>"""


def pr(was, ist, soll):
    if ist != soll:
        fehler.append(f"{was}: {ist!r} statt {soll!r}")


with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome")
    s = b.new_page(viewport=dict(width=1080, height=740), has_touch=True)
    s.on("pageerror", lambda e: fehler.append(str(e)))
    s.on("console", lambda m: m.type == "error" and "favicon" not in str(m.location) and fehler.append(m.text))
    for n, g in enumerate([(1080, 740), (1180, 740), (820, 1106), (1366, 650), (375, 667)]):
        s.set_viewport_size(dict(width=g[0], height=g[1]))
        s.goto(server() + "test.html")
        breit = s.evaluate("document.documentElement.scrollWidth - innerWidth")
        pr(f"{g}, zu breit", breit, 0)
        if g[0] > 800:
            unten = s.evaluate("document.querySelector('form').getBoundingClientRect().bottom <= innerHeight")
            pr(f"{g}, Kasten ganz zu sehen", unten, True)
        s.screenshot(path=f"/tmp/w/test-oeffnen-{n}.png")

    def waehle(name, inhalt):
        with s.expect_file_chooser() as c:
            s.tap("button")
        c.value.set_files([dict(name=name, mimeType="text/html", buffer=inhalt.encode())])
        s.wait_for_timeout(200)

    meldung = lambda: s.locator(".falsch").text_content()
    waehle("Foto.html", "<p>Hallo</p>")
    pr("fremde Datei", "„Foto.html“ ist kein Test" in meldung(), True)
    waehle("Abgabe Mia.json", "{}")
    pr("Abgabe", "gespeicherte Abgabe" in meldung(), True)
    waehle("Leistungsnachweis.html", BEISPIEL)
    pr("Beispiel läuft", s.evaluate("document.body.textContent.includes('Es läuft: Übung')"), True)
    pr("Titel", s.title(), "Beispiel")
    s.reload()
    pr("nach dem Neuladen", "schon angefangen" in s.locator(".bp-gross").text_content(), True)
    if len(sys.argv) > 1:
        s.set_viewport_size(dict(width=1080, height=740))
        waehle("Test.html", open(sys.argv[1], encoding="utf-8").read())
        s.fill("#bp-name", "Mia Muster")
        s.tap(".bp-k.haupt")
        s.screenshot(path="/tmp/w/test-oeffnen-echt.png")
        pr("echte Datei", s.locator(".bp nav button").count() > 3, True)
    b.close()
print("Fehler:", "\n".join(fehler) or "keine")
raise SystemExit(bool(fehler))

"""Vergleicht zwei Fassungen der Webseite: Steht auf jeder Seite dasselbe, sitzt alles an derselben Stelle?

Aufruf: python3 tests/vorher-nachher.py ORDNER_ALT ORDNER_NEU [Startseite ...]

Der Test geht von der Titelseite aus allen Links nach und blättert jede Kachel durch. Datum und Zufall sind
eingefroren, damit beide Fassungen dasselbe zeigen. Für jede Ansicht merkt er sich den Inhalt, Ort, Größe, Farbe
und Schrift jedes Elements.
"""
import hashlib
import json
import mimetypes
import pathlib
import re
import subprocess
import sys
import tempfile
import time
import urllib.parse

from playwright.sync_api import sync_playwright

BASIS = "https://lern.test/Lernwebseite/"
START = ["index.html", "werkstatt.html"]
mimetypes.add_type("text/javascript", ".js")
mimetypes.add_type("font/woff", ".woff")

FEST = """(() => {
  let s = 20261228;
  Math.random = () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const D = Date, t = new D(2026, 11, 28, 9).getTime();
  window.Date = class extends D { constructor(...a) { a.length ? super(...a) : super(t); } static now() { return t; } };
})()"""

BEREIT = """async () => {
  const bild = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  await document.fonts.ready;
  for (let i = 0; i < 60 && [...document.images].some(b => b.loading != "lazy" && !b.complete); i++)
    await new Promise(r => setTimeout(r, 25));
  await bild(); await document.fonts.ready; await bild();
}"""

INHALT = """() => {
  const k = document.body.cloneNode(true);
  k.querySelectorAll("script").forEach(s => s.remove());
  return k.outerHTML.replace(/<!--[\\s\\S]*?-->/g, "").replace(/\\?v=\\d+/g, "").replace(/\\s+/g, " ");
}"""

LAGE = """() => {
  const r4 = x => Math.round(x * 4) / 4, L = [];
  for (const e of document.querySelectorAll("body *")) {
    if (e.closest("svg") && e.tagName != "svg") continue;
    const r = e.getBoundingClientRect();
    if (!r.width && !r.height) continue;
    const s = getComputedStyle(e);
    L.push([e.tagName, r4(r.x), r4(r.y + scrollY), r4(r.width), r4(r.height), s.color, s.backgroundColor, s.fontSize, s.fontFamily].join(" "));
  }
  return L.join("\\n") + [...document.querySelectorAll("canvas")].map(c => c.toDataURL()).join();
}"""


def kurz(text):
    return hashlib.sha1(text.encode()).hexdigest()[:16]


def aufnahme(ordner, ziel, start):
    """Hält alle Ansichten einer Fassung fest."""
    wurzel = pathlib.Path(ordner).resolve()
    fehlt, seiten, t0 = set(), {}, time.time()

    def liefere(route):
        pfad = urllib.parse.unquote(urllib.parse.urlsplit(route.request.url).path)
        datei = wurzel / (pfad.removeprefix("/Lernwebseite/") or "index.html")
        if not route.request.url.startswith(BASIS):
            return route.abort()
        if not datei.is_file():
            fehlt.add(pfad)
            return route.fulfill(status=404, body="")
        route.fulfill(body=datei.read_bytes(), content_type=mimetypes.guess_type(datei.name)[0] or "application/octet-stream")

    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        kontext = browser.new_context(viewport={"width": 1366, "height": 768}, locale="de-DE", reduced_motion="reduce")
        kontext.route("**/*", liefere)
        kontext.add_init_script(FEST)
        s, fehler = kontext.new_page(), []
        s.on("pageerror", lambda e: fehler.append(str(e)))
        offen = [BASIS + x for x in start]
        gesehen = set(offen)
        while offen:
            adresse = offen.pop(0)
            fehler.clear()
            s.goto("about:blank")
            s.goto(adresse)
            s.evaluate(BEREIT)
            eintrag = {"inhalt": s.evaluate(INHALT), "lage": [kurz(s.evaluate(LAGE))]}
            for link in s.evaluate("() => [...document.querySelectorAll('a[href]')].map(a => new URL(a.getAttribute('href'), location.href).href)"):
                if link not in gesehen and re.match(re.escape(BASIS) + r"([a-z-]+\.html)?(#.*)?$", link):
                    gesehen.add(link)
                    offen.append(link)
            for i in range(s.locator(".berg button").count()):  # jede Seite der Kachel
                s.evaluate("i => document.querySelectorAll('.berg button')[i].click()", i)
                s.evaluate(BEREIT)
                eintrag["lage"].append(kurz(s.evaluate(LAGE)))
            seiten[adresse[len(BASIS) :]] = {**eintrag, "fehler": list(fehler)}
            if len(seiten) % 100 == 0:
                print(f"  {ordner}: {len(seiten)} Adressen, {round(time.time() - t0)} s", flush=True)
        browser.close()
    json.dump({"seiten": seiten, "fehlt": sorted(fehlt)}, open(ziel, "w"))


def vergleiche(alt, neu):
    a, b = json.load(open(alt)), json.load(open(neu))
    x, y = a["seiten"], b["seiten"]
    print("Adressen:", len(x), "und", len(y), "| Ansichten:", sum(len(e["lage"]) for e in y.values()))
    for name, menge in (("nur in der alten Fassung", set(x) - set(y)), ("nur in der neuen Fassung", set(y) - set(x))):
        if menge:
            print(f"{name}:", *sorted(menge)[:20])
    anders = 0
    for adresse in sorted(set(x) & set(y)):
        p, q = x[adresse], y[adresse]
        gruende = [g for g, k in (("Inhalt", "inhalt"), ("Lage oder Aussehen", "lage"), ("Fehler im Programm", "fehler")) if p[k] != q[k]]
        if gruende:
            anders += 1
            print(f"  {adresse or 'Titelseite'}: {', '.join(gruende)} anders")
            if p["inhalt"] != q["inhalt"]:
                i = next((i for i, (c, d) in enumerate(zip(p["inhalt"], q["inhalt"])) if c != d), 0)
                print("     vorher: …" + p["inhalt"][max(0, i - 40) : i + 90])
                print("     jetzt:  …" + q["inhalt"][max(0, i - 40) : i + 90])
    print("Fehlende Dateien:", *(b["fehlt"] or ["keine"]))
    print("Alles gleich." if not anders else f"{anders} Adressen sind anders.")


if __name__ == "__main__":
    if sys.argv[1] == "--aufnahme":
        aufnahme(sys.argv[2], sys.argv[3], sys.argv[4:])
    else:
        alt, neu, *start = sys.argv[1:]
        with tempfile.TemporaryDirectory() as t:
            laeufe = [
                subprocess.Popen([sys.executable, __file__, "--aufnahme", o, f"{t}/{n}.json", *(start or START)])
                for n, o in enumerate((alt, neu))
            ]
            if any(l.wait() for l in laeufe):
                sys.exit("Eine Aufnahme ist abgebrochen.")
            vergleiche(f"{t}/0.json", f"{t}/1.json")

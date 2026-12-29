"""Prüft das Grundprogramm des Ardubots und die Verbindung zum Browser, ohne dass ein Roboter da ist.

arduino/ardubot/ardubot.ino wird für diesen Computer übersetzt und fährt mit nachgebauten Motoren und Sensoren
(tests/ardubot/nano.cpp). Geprüft wird:
  1. Kommt der nachgebaute Ardubot mit demselben Programm an dieselbe Stelle wie der virtuelle in der Arena?
  2. Lassen sich die Dateien aus „Als Arduino-Datei speichern“ übersetzen?
  3. Fenster „Echter Ardubot“: verbinden, übertragen, mit Kabel testen, Kabel abziehen, allein losfahren
  4. Seite ardubot.html: Testknöpfe, Schwarz und Weiß, Tempo, Speichern

Aufruf: python3 tests/ardubot.py     Nötig ist zusätzlich das Programm g++.
Einen echten Roboter ersetzt das nicht: Reibung, Akku und Kabel gibt es hier nicht.
"""

import math
import os
import queue
import subprocess
import sys
import threading

from playwright.sync_api import sync_playwright
from seite import SEITE, server

ORT = "/tmp/w/"
NANO, SPEICHER, WELT = ORT + "nano", ORT + "nano-speicher.bin", ORT + "nano-welt.txt"
VORN = ".folie:not([hidden]) "
fehler = 0


def pruefe(name, ok, mehr=""):
    global fehler
    fehler += not ok
    print("ok    " if ok else "FEHLER", name, mehr)


subprocess.run(
    ["g++", "-std=c++17", "-O1", "-I", SEITE + "tests/ardubot", "-o", NANO, SEITE + "tests/ardubot/nano.cpp"],
    check=True,
)

# ---------- 1. Gleiche Programme in der Arena und im nachgebauten Nano ----------
FAELLE = [
    (
        "Quadrat",
        "for i in range(4):\n    vorwaerts(1.5)\n    rechts(1)\nled('gruen', True)",
        {"start": [40, 30, 0]},
        14,
    ),
    (
        "Bremsen",
        "while abstand() > 15:\n    vorwaerts()\nstopp()\nled('rot', True)\nhupe(0.3)",
        {"start": [20, 50, 0], "waende": [[100, 20, 6, 60]]},
        8,
    ),
    (
        "Ausweichen",
        "while True:\n    if abstand() < 25:\n        links(0.5)\n    else:\n        vorwaerts()",
        {"start": [20, 50, 0], "waende": [[60, 30, 10, 10]]},
        9,
    ),
    (
        "Linie",
        "while True:\n    if linie():\n        rechtskurve()\n    else:\n        linkskurve()",
        {
            "start": [40, 20, 0],
            "linien": [{"punkte": [[30, 20], [120, 20], [120, 80], [30, 80]], "rund": 16, "zu": True}],
        },
        24,
    ),
    (
        "Rechnen",
        "s = 0.5\nwhile s < 2 and not hindernis():\n    vorwaerts(s)\n    s = s + 0.5\n    rechts(1 / 2)\n"
        "if s == 2:\n    led('gruen', True)\nelse:\n    led('rot', True)",
        {"start": [60, 30, 0]},
        10,
    ),
    (
        "Zufallszahl",
        "n = zufall(3, 3)\nfor i in range(n):\n    linkskurve()\n    warte(0.5)\n    vorwaerts()\n    warte(0.25)\nstopp()",
        {"start": [60, 60, 0]},
        10,
    ),
]
ARENA = """([py, welt, zeit]) => {
  const S = SPRACHE.ausPython(py, 'arena');
  const W = WELTEN.arena({ ...welt, ziele: [{ t: 'nie', test: () => false }], zeit }, {}, 0);
  LAUF.sofort({ figuren: { f: S }, welt: W, dt: 5, zeit: zeit * 1000 + 200 });
  const z = W.zustand();
  return { bytes: [...ARDUBOT.uebersetze(S).bytes], x: z.x, y: z.y, w: (z.w * 180) / Math.PI, led: [+z.led.rot, +z.led.gruen], linien: W.linien.flat() };
}"""
BANDE = [[-10, -10, 170, 10], [-10, 100, 170, 10], [-10, -10, 10, 120], [150, -10, 10, 120]]


def welt_schreiben(waende=(), schwarz=()):
    with open(WELT, "w") as f:
        f.writelines(f"W {' '.join(map(str, w))}\n" for w in waende)
        f.writelines(f"S {p[0]} {p[1]}\n" for p in schwarz)


def allein(ende, start=(20, 50, 0)):
    """Ohne Kabel einschalten und nach einiger Zeit nachsehen, wo er steht: x, y, Winkel, rot, grün"""
    r = subprocess.run(
        [NANO, SPEICHER, "schnell", str(ende), *map(str, start), WELT],
        stdin=subprocess.DEVNULL,
        capture_output=True,
        text=True,
        check=True,
    )
    return [float(x) for x in r.stderr.split()]


class Bot:
    """Der nachgebaute Ardubot am Kabel"""

    def __init__(self):
        self.p, self.q, self.log = None, queue.Queue(), []

    def an(self):
        self.aus()
        self.p = subprocess.Popen(
            [NANO, SPEICHER, "echt", "0", "20", "50", "0", WELT],
            stdin=subprocess.PIPE,
            stdout=subprocess.PIPE,
            bufsize=0,
        )
        threading.Thread(target=self.hoere, args=(self.p,), daemon=True).start()

    def hoere(self, p):
        while b := os.read(p.stdout.fileno(), 4096):
            self.q.put(b.decode())

    def aus(self):
        if self.p:
            self.p.kill()
            self.p.wait()
        self.p = None

    def raus(self, text):
        self.log.append(text.strip())
        if self.p:
            self.p.stdin.write(text.encode())

    def lies(self):
        t = ""
        while not self.q.empty():
            t += self.q.get()
        return t


# Ersatz für navigator.serial im Browser: gibt alles an den Bot weiter
KABEL = """(() => {
  let c, uhr;
  const port = {
    readable: null, writable: null,
    async open() {
      await nanoAn();
      port.readable = new ReadableStream({ start(x) { c = x; }, cancel() { c = null; } });
      port.writable = new WritableStream({ write: b => nanoRaus(new TextDecoder().decode(b)) });
      uhr = setInterval(async () => { const t = await nanoLies(); if (t && c) c.enqueue(new TextEncoder().encode(t)); }, 25);
    },
    async close() { clearInterval(uhr); port.readable = port.writable = null; },
    addEventListener(n, f) { window.kabelAb = () => { clearInterval(uhr); try { c.error(new Error('ab')); } catch (e) {} f(); }; },
  };
  Object.defineProperty(navigator, 'serial', { configurable: true, value: { requestPort: async () => port } });
})()"""


def seite(p, adresse):
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    g, bot = b.new_page(viewport={"width": 1366, "height": 800}), Bot()
    g.route("https://**", lambda r: r.abort())
    g.on("pageerror", lambda e: pruefe("JavaScript", False, str(e)))
    g.expose_function("nanoAn", bot.an)
    g.expose_function("nanoRaus", bot.raus)
    g.expose_function("nanoLies", bot.lies)
    g.add_init_script(KABEL)
    g.goto(U + adresse)
    g.wait_for_timeout(1000)
    return b, g, bot


with sync_playwright() as p:
    U = server()
    b, g, bot = seite(p, "informatik.html#7-i12-12/2")
    print("Arena und Nano im Vergleich")
    for name, py, welt, zeit in FAELLE:
        a = g.evaluate(ARENA, [py, welt, zeit])
        n = len(a["bytes"])
        with open(SPEICHER, "wb") as f:  # so liegt ein Programm im Speicher, siehe ardubot.ino
            f.write(
                bytes([255] * 32 + [0xAB, n & 255, n >> 8, sum(a["bytes"]) & 255] + a["bytes"]).ljust(1024, b"\xff")
            )
        welt_schreiben(BANDE + welt.get("waende", []), a["linien"])
        x, y, w, *led = allein(zeit * 1000 + 3150, welt["start"])
        weit, winkel = math.hypot(x - a["x"], y - a["y"]), abs((w - a["w"] + 180) % 360 - 180)
        pruefe(
            name, weit < 5 and winkel < 12 and led == a["led"], f"{n} Byte, {weit:.1f} cm und {winkel:.0f}° Unterschied"
        )

    print("Als Arduino-Datei")
    LOESUNGEN = g.evaluate(
        "THEMEN.i12.kapitel.flatMap(k => k.schritte.filter(s => s.art == 'bloecke' && s.welt.art == 'arena').flatMap(s => s.stufen.map(t => t.loesung)))"
    )
    # Namen, die in C++ nicht gehen, müssen ersetzt werden
    LOESUNGEN += [
        "zähler = 0\nwhile zähler < 3:\n    zähler = zähler + 1\n    sage(zähler)",
        "long = zufall(1, 6)\nwarte(long / 2)",
    ]
    schlecht = []
    for py in LOESUNGEN:
        with open(ORT + "kind.ino", "w") as f:
            f.write(g.evaluate("([py]) => ARDUBOT.ino(SPRACHE.ausPython(py, 'arena'), 'Test')", [py]))
        r = subprocess.run(
            [
                "g++",
                "-std=gnu++11",
                "-fsyntax-only",
                "-I",
                SEITE + "tests/ardubot",
                "-include",
                "Arduino.h",
                "-x",
                "c++",
                ORT + "kind.ino",
            ],
            capture_output=True,
            text=True,
            check=False,
        )
        if r.returncode:
            schlecht.append(py + "\n" + r.stderr[:300])
    pruefe(f"{len(LOESUNGEN)} Dateien lassen sich übersetzen", not schlecht, "\n".join(schlecht))

    print("Fenster „Echter Ardubot“")
    os.remove(SPEICHER)
    lade = lambda py: g.evaluate(
        "([py]) => document.querySelector('.folie:not([hidden]) .bw').stand().E.lade({ ich: SPRACHE.ausPython(py, 'arena') })",
        [py],
    )
    status = lambda: g.inner_text(".ab-status")
    # Nichts in Sicht: Dann ist der Ultraschallsensor am längsten beschäftigt. Geht bei einem langen Programm etwas verloren?
    welt_schreiben()
    lade("vorwaerts(0.15)\nlinks(0.25)\nled('rot', True)\n" * 20)
    g.click(VORN + ".bw-echt")
    g.click(".ab-verb")
    g.wait_for_timeout(1800)
    gut = []
    for _ in range(12):
        g.click(".ab-los")
        g.wait_for_function("!/Wird/.test(document.querySelector('.ab-status').textContent)")
        gut.append("gespeichert" in status())
    pruefe("zwölfmal übertragen, freie Sicht", all(gut), f"{sum(gut)} von 12 geklappt")
    g.evaluate("ARDUBOT.trenne()")
    g.click(".ab-zu")
    bot.aus()

    welt_schreiben([[100, 25, 8, 50]])
    lade("while abstand() > 15:\n    vorwaerts()\nstopp()\nled('rot', True)\nhupe(0.5)")
    g.click(VORN + ".bw-echt")
    g.click(".ab-verb")
    g.wait_for_timeout(1800)
    pruefe("verbinden und messen", "75 cm" in g.inner_text(".ab-werte"), status())
    g.click(".ab-los")
    g.wait_for_timeout(1500)
    pruefe("übertragen", "gespeichert" in status() and os.path.exists(SPEICHER), status())
    g.click(".ab-test")
    g.wait_for_timeout(1200)
    leuchtet = g.evaluate(f"[...document.querySelectorAll('{VORN}.bl.laeuft')].map(e => e.dataset.b)")
    pruefe("Der laufende Baustein leuchtet", bool(leuchtet), str(leuchtet))
    g.wait_for_timeout(5200)
    pruefe("Er hält vor der Wand", "cm" in g.inner_text(".ab-werte"), g.inner_text(".ab-werte").replace("\n", " "))
    g.evaluate("kabelAb()")
    g.wait_for_timeout(400)
    pruefe("Kabel abziehen", "Schritt 3" in status(), status())
    bot.aus()
    b.close()
    x, y, w, rot, gruen = allein(9000)
    pruefe("Er fährt nach drei Sekunden allein los", 76 < x < 84 and rot == 1, f"x = {x}")

    print("Seite ardubot.html")
    os.remove(SPEICHER)
    # Rechts ist der Boden schwarz
    welt_schreiben([[140, 0, 8, 100]], [(x, y) for x in range(60, 95) for y in range(40, 60)])
    b, g, bot = seite(p, "ardubot.html")
    pruefe(
        "Knöpfe sind ohne Kabel gesperrt",
        g.evaluate("[...document.querySelectorAll('#proben button')].every(b => b.disabled)"),
    )
    g.click("#verbinden")
    g.wait_for_timeout(2300)
    for t in ("T40,0", "T0,40", "L0,1", "L1,1", "U400"):
        g.click(f'[data-t="{t}"]')
        g.wait_for_timeout(1500)
    pruefe("Testknöpfe", all(t in bot.log for t in ("T40,0", "T0,40", "L0,1", "L1,1", "U400")), g.inner_text("#status"))
    g.click("#weiss")
    bot.raus("T100,100\n")
    g.wait_for_timeout(2050)
    bot.raus("T0,0\n")
    g.wait_for_timeout(500)
    g.click("#schwarz")
    g.wait_for_timeout(200)
    pruefe("Schwarz und Weiß", "495" in g.inner_text("#linie-text"), g.inner_text("#linie-text"))
    g.fill("#strecke", "50")
    g.click("#ausrechnen-weg")
    g.fill("#winkel", "300")
    g.click("#ausrechnen-drehen")
    g.click("#speichern")
    g.wait_for_timeout(600)
    pruefe("Speichern", any(x.startswith("K") and x != "K?" for x in bot.log), g.inner_text("#gespeichert"))
    g.click('[data-test^="vorwaerts"]')
    g.wait_for_timeout(1500)
    pruefe(
        "Testfahrt übertragen", sum(x.startswith("P") or x == "P" for x in bot.log) > 0, g.inner_text("#gespeichert")
    )
    werte = lambda: g.evaluate("[...document.querySelectorAll('[data-n]')].map(e => e.value)")
    vorher = werte()
    bot.aus()
    g.reload()
    g.wait_for_timeout(700)
    g.click("#verbinden")
    g.wait_for_timeout(2300)
    pruefe("Werte bleiben gespeichert", werte() == vorher, " ".join(vorher))
    bot.aus()
    b.close()

print("Alles in Ordnung" if not fehler else f"{fehler} Fehler")
sys.exit(1 if fehler else 0)

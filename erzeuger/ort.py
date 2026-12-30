"""Pfade und Helfer für alle Programme in diesem Ordner.

HIER   dieser Ordner
SEITE  der Ordner der Webseite. Beide enden mit einem Schrägstrich.
"""

import functools
import http.server
import json
import os
import re
import subprocess
import threading

__all__ = ["HIER", "SEITE", "aus_figuren", "modul", "js_wert", "js_text", "schritt_text", "server"]
HIER = os.path.dirname(os.path.abspath(__file__)) + "/"
SEITE = os.path.dirname(HIER[:-1]) + "/"


def modul(nr, kacheln):
    """Schreibt die Kacheln eines Moduls nach inhalte/informatik/modul-….js. Der Kopf der Datei bleibt stehen."""
    pfad = f"{SEITE}inhalte/informatik/modul-{nr}.js"
    text = open(pfad, encoding="utf-8").read()
    kopf = text[: text.index(".kapitel = [") + len(".kapitel = [")]
    open(pfad, "w", encoding="utf-8").write(kopf + ueberschriften(kacheln) + "\n];\n")


def ueberschriften(text):
    """Setzt über jede Kachel eine Zeile mit Nummer und Titel, damit man sie schnell findet."""
    zeilen = text.rstrip("\n").split("\n")
    ergebnis, nr = [], 0
    for i, zeile in enumerate(zeilen):
        if zeile == "  {":
            nr += 1
            kopf = "\n".join(zeilen[i : zeilen.index("    schritte: [", i)])
            titel = re.search(r'titel: "((?:[^"\\]|\\.)*)"', kopf)[1]
            ergebnis += ["", f"  // ---------- {'' if 'ohne: true' in kopf else f'{nr}: '}{titel} ----------"]
        ergebnis.append(zeile)
    return "\n".join(ergebnis)


def js_text(wert, einzug=""):
    """Python-Werte als gut lesbarer JavaScript-Text: Kurzes bleibt in einer Zeile, Langes wird untereinander geschrieben"""
    if isinstance(wert, dict):
        teile = [(str(k) if re.fullmatch(r"[A-Za-z_]\w*|\d+", str(k)) else json.dumps(k)) + ": " for k in wert]
        zeile = "{ " + ", ".join(a + js_text(w) for a, w in zip(teile, wert.values())) + " }"
        if len(zeile) + len(einzug) <= 150 and "\n" not in zeile:
            return zeile
        innen = einzug + "  "
        return "{\n" + "".join(f"{innen}{a}{js_text(w, innen)},\n" for a, w in zip(teile, wert.values())) + einzug + "}"
    if isinstance(wert, (list, tuple)):
        zeile = "[" + ", ".join(js_text(w) for w in wert) + "]"
        if (
            len(zeile) + len(einzug) <= 150
            and "\n" not in zeile
            or not any(isinstance(w, (list, tuple, dict)) for w in wert)
            and len(zeile) <= 260
        ):
            return zeile
        innen = einzug + "  "
        return "[\n" + "".join(f"{innen}{js_text(w, innen)},\n" for w in wert) + einzug + "]"
    return json.dumps(wert, ensure_ascii=False)


def schritt_text(schritt):
    """Ein Schritt einer Kachel, so wie er in inhalte/informatik/modul-….js steht. Listen und daten stehen untereinander."""
    lang = [k for k, w in schritt.items() if k == "daten" or isinstance(w, list) and k not in ("gruppen", "kopf")]
    kopf = ", ".join(f"{k}: {json.dumps(w, ensure_ascii=False)}" for k, w in schritt.items() if k not in lang)
    if not lang:
        return "      { " + kopf + " },\n"
    text = "      { " + kopf + ",\n"
    for k in lang:
        w = schritt[k]
        if k == "daten":
            text += f"        daten: {js_text(w, '        ')},\n"
        else:
            text += (
                f"        {k}: [\n"
                + "".join(f"          {json.dumps(x, ensure_ascii=False)},\n" for x in w)
                + "        ],\n"
            )
    return text + "      },\n"


def js_wert(datei, name):
    """Holt den Wert einer Konstanten aus einem Programm der Webseite (braucht Node)."""
    text = open(SEITE + datei, encoding="utf-8").read()
    a = text.index(f"\n  const {name} = {{")
    b = text.index("\n  };", a) + len("\n  };")
    kurze = re.findall(r"^  const \w+ = '[^']*';$", text[:a], re.M)  # Abkürzungen, die darin vorkommen
    js = "const f=require('fs');console.log(JSON.stringify(new Function(f.readFileSync(0,'utf8'))()))"
    quelle = "\n".join(kurze) + text[a:b] + f"\nreturn {name}"
    aus = subprocess.run(["node", "-e", js], input=quelle, text=True, capture_output=True, check=True)
    return json.loads(aus.stdout)


def server():
    """Startet einen kleinen Webserver für die Webseite und liefert seine Adresse."""

    class Still(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass

    s = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Still, directory=SEITE))
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return f"http://127.0.0.1:{s.server_port}/"


def aus_figuren(name, x, y, k=0.5):
    """Ein Tier aus bilder/figuren für ein Titelbild, (x, y) ist die Mitte am Boden. Erst bilder-figuren.py aufrufen."""
    t = open(f"{SEITE}bilder/figuren/{name}.svg", encoding="utf-8").read()
    innen = t[t.index(">") + 1 : t.rindex("</svg>")]
    return f'<g transform="translate({x - 90 * k:.1f} {y - 165 * k:.1f}) scale({k})">{innen}</g>'

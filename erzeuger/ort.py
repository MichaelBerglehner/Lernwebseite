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

__all__ = ["HIER", "SEITE", "modul", "js_wert", "server"]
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

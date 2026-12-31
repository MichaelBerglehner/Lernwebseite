"""Teile aus Modul 2.4.2 (Filomena spinnt) für den 3D-Drucker, in Originalgröße.

Aufruf im Ordner der Webseite: python3 erzeuger/druckteile-2-4-2.py

Ergebnis in druckteile/murmelrennen:
  strecke.3mf                die Teile der Rennstrecke aus den Stunden 1 bis 10, fertig verteilt
  klassenbahn.3mf            acht Bahnteile zum Ausprobieren: vier Bahnen, je zwei Teile lang
  05-starttor.stl …          jedes Teil einzeln, die Zahl ist die Stunde

Die Baupläne kommen aus inhalte/informatik/modul-2-4-2.js. Ändert man dort ein Teil, muss man dieses Programm noch einmal
starten. Am Ende prüft es jedes Netz: keine Lücken, richtige Größe, nichts hängt in der Luft.
"""

import json
import os
import subprocess

from druckdatei import dreimf, groesse, pruefe, stl, volumen
from ort import SEITE

ZIEL = SEITE + "druckteile/murmelrennen/"

# Dateiname, Name, Bauplan in JavaScript (T = Teile aus dem Modul), auf den Rücken legen?
STRECKE = [
    ("09-startblock", "9 Startblock", "T.startblock.plan", False),
    ("10-podest", "10 Siegerpodest", "T.podest.plan", False),
    ("03-rinne", "3 Rinne", "T.rinne.plan", False),
    ("01-startklotz", "1 Startklotz", "T.startklotz.plan", False),
    ("05-starttor", "5 Starttor", "T.tor.plan", True),
    ("06-zelt", "6 Zelt", "T.pyramide.plan", False),
    ("06-sockel", "6 Sockel", "T.sockel.plan", False),
    ("03-rampe", "3 Rampe", "T.rampe.plan", False),
    ("02-richtungspfeil", "2 Richtungspfeil", "T.pfeil.plan", False),
    ("07-huetchen", "7 Huetchen", "T.huetchen.plan", False),
    ("08-pokal", "8 Pokal", "T.pokal.plan", False),
    ("07-kegel", "7 Kegel", "T.kegel.plan", False),
    ("07-reifen", "7 Reifen", "T.reifen.plan", False),
]
DAZU = (
    "[...T.rohling.plan, ...[%s].map(form => ({ tu: 'austragen', auf: 'oben', ab: 4, form, tiefe: 8, was: 'dazu' }))]"
)
BAHN = [
    ("13-beispiel-schanzen", "Bahnteil mit zwei Schanzen", "T.beispielteil.plan", False),
    (
        "13-beispiel-trichter",
        "Bahnteil mit Trichter",
        DAZU
        % "{ punkte: [[3, 52], [20, 40], [20, 37], [3, 48]] }, { punkte: [[57, 52], [57, 48], [40, 37], [40, 40]] }",
        False,
    ),
    (
        "13-beispiel-rampe",
        "Bahnteil mit langer Rampe",
        DAZU % "{ punkte: [[3, 46], [38, 32], [38, 29], [3, 41]] }",
        False,
    ),
    ("13-beispiel-pfosten", "Bahnteil mit Pfosten", DAZU % "{ kreis: [30, 34, 6] }", False),
]
EINZELN = [("13-rohling", "Rohling fuer ein Bahnteil", "T.rohling.plan", False)]

NODE = """
const vm = require("vm"), fs = require("fs");
globalThis.THEMEN = { i242: {} };
for (const f of ["js/modell/bauen.js", "js/modell/stl.js", "js/modell/pruefen.js", "inhalte/informatik/modul-2-4-2.js"])
  vm.runInThisContext(fs.readFileSync("%(s)s" + f, "utf8").replace(/^const (BAUEN|STL|PRUEFEN) =/m, "globalThis.$1 ="), { filename: f });
const T = THEMEN.i242.teile;
const aus = {};
for (const [name, plan] of Object.entries({ %(k)s })) {
  const { ecken, dreiecke } = BAUEN.dicht(BAUEN.baue(plan, { fein: 128 }).flaechen);
  aus[name] = [ecken, dreiecke];
}
console.log(JSON.stringify(aus));
"""


def modelle():
    k = ",".join(f"{json.dumps(d)}: {js}" for d, _, js, _ in STRECKE + BAHN + EINZELN)
    t = NODE % {"s": SEITE, "k": k}
    return json.loads(subprocess.run(["node", "-e", t], capture_output=True, text=True, check=True).stdout)


def hinlegen(E, ruecken):
    """auf Wunsch auf den Rücken legen, dann in die Mitte schieben und auf die Platte stellen"""
    if ruecken:
        E = [(x, z, -y) for x, y, z in E]
    m = [(min(p[i] for p in E) + max(p[i] for p in E)) / 2 for i in range(2)]
    unten = min(p[2] for p in E)
    return [(x - m[0], y - m[1], z - unten) for x, y, z in E]


def bauen():
    """→ {Dateiname: (Name, Ecken, Dreiecke)}"""
    M = modelle()
    return {d: (name, hinlegen(M[d][0], r), [tuple(x) for x in M[d][1]]) for d, name, _, r in STRECKE + BAHN + EINZELN}


def main():
    os.makedirs(ZIEL, exist_ok=True)
    M = bauen()
    for d, (name, E, D) in M.items():
        frei = pruefe(name, E, D)
        stl(ZIEL + d, "Murmelrennen " + name, E, D)
        b, t, h = groesse(E)
        print(
            f"{d:22} {b:g} × {t:g} × {h:g} mm, {volumen(E, D) / 1000:6.2f} cm³"
            + (f", {frei:.0f} mm² ohne Auflage" if frei > 1 else "")
        )
    datum = (2026, 12, 31, 12, 0, 0)
    _, bis = dreimf(ZIEL + "strecke", "Das Murmelrennen, Strecke", [M[d] for d, *_ in STRECKE], 250, datum)
    print(f"strecke.3mf: {len(STRECKE)} Teile, Platz bis y = {bis:g} mm")
    bahn = [M[d] for d, *_ in BAHN]
    _, bis = dreimf(ZIEL + "klassenbahn", "Das Murmelrennen, Klassenbahn", bahn + bahn[::-1], 300, datum)
    print(f"klassenbahn.3mf: 8 Teile, Platz bis y = {bis:g} mm")


if __name__ == "__main__":
    main()

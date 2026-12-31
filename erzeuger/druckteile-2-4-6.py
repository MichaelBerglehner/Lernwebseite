"""Teile aus Modul 2.4.6 (Edi erfindet) für den 3D-Drucker, in Originalgröße.

Aufruf im Ordner der Webseite: python3 erzeuger/druckteile-2-4-6.py

Ergebnis in druckteile/edi:
  passungslehre.3mf     Klotz mit sechs Löchern und zwei Bolzen für Stunde 6. Die Ziffer neben dem Loch ist die Luft in
                        Zehntelmillimetern: 3 heißt 10,3 mm Loch für den Bolzen mit 10,0 mm.
  musterkoffer.3mf      beide Klemmäste und die sechs Grundformen zum Anfassen, fertig verteilt
  passungslehre.stl …   jedes Teil einzeln

Klemmast und Grundformen kommen aus inhalte/informatik/kundschaft-2-4-6.js. Ändert man dort ein Teil, muss man dieses
Programm noch einmal starten. Am Ende prüft es jedes Netz: keine Lücken, und wie viel in der Luft hängt.
"""

import json
import os
import subprocess

from druckdatei import dreimf, groesse, pruefe, stl, volumen
from ort import SEITE

ZIEL = SEITE + "druckteile/edi/"

# Passungslehre: Löcher mit 10 mm plus Luft, daneben die Luft in Zehnteln als eingeprägte Ziffer
LEHRE = """(() => {
  const [b, h, t] = [4.4, 8, 1.1], [m, n] = [(h - t) / 2, (h + t) / 2];
  const ZIFFER = {
    0: [[[0, 0], [b, 0], [b, h], [0, h]], [t, t, b - t, h - t]],
    1: [[[b / 2 - t / 2, 0], [b / 2 + t / 2, 0], [b / 2 + t / 2, h], [b / 2 - t / 2, h]]],
    2: [[[0, h], [b, h], [b, m], [t, m], [t, t], [b, t], [b, 0], [0, 0], [0, n], [b - t, n], [b - t, h - t], [0, h - t]]],
    3: [[[0, h], [b, h], [b, 0], [0, 0], [0, t], [b - t, t], [b - t, m], [0, m], [0, n], [b - t, n], [b - t, h - t], [0, h - t]]],
    4: [[[0, h], [t, h], [t, n], [b - t, n], [b - t, h], [b, h], [b, 0], [b - t, 0], [b - t, m], [0, m]]],
    6: [[[0, h], [b, h], [b, h - t], [t, h - t], [t, n], [b, n], [b, 0], [0, 0]], [t, t, b - t, m]],
  };
  const L = [0, 1, 2, 3, 4, 6];
  return [
    { tu: "austragen", auf: "oben", form: { rechteck: [0, 0, 100, 28], rund: 3 }, tiefe: 12 },
    ...L.map((z, i) => ({ tu: "austragen", auf: "oben", form: { kreis: [10 + 16 * i, 9.5, 5 + z / 20] }, tiefe: 12, was: "weg" })),
    ...L.map((z, i) => {
      const [x, y] = [10 + 16 * i - b / 2, 17.5];
      const [punkte, l] = ZIFFER[z];
      return { tu: "austragen", auf: "oben", ab: 11.2, form: { punkte: punkte.map(p => [p[0] + x, p[1] + y]) }, ...(l ? { loch: { rechteck: [l[0] + x, l[1] + y, l[2] + x, l[3] + y] } } : {}), tiefe: 3, was: "weg" };
    }),
  ];
})()"""
BOLZEN = '[{ tu: "rotieren", auf: "vorn", form: { punkte: [[0, 0], [8, 0], [8, 5], [5, 5], [5, 29], [4, 30], [0, 30]] }, winkel: 360 }]'

# Dateiname, Name, Bauplan in JavaScript, Lage: 0 wie gezeichnet, 1 auf der Seite
PASSUNG = [("passungslehre", "Passungslehre", LEHRE, 0), ("bolzen", "Bolzen 10,0 mm", BOLZEN, 0)]
KOFFER = [
    ("klemmast-v1", "Klemmast Version 1", "KLEMMAST.v1", 1),
    ("klemmast-v2", "Klemmast Version 2", "KLEMMAST.v2", 1),
    ("form-1-klammer", "Grundform Klammer", "BAUHILFEN[0].plan", 1),
    ("form-2-haken", "Grundform Haken", "BAUHILFEN[1].plan", 1),
    ("form-3-staender", "Grundform Staender", "BAUHILFEN[2].plan", 1),
    ("form-4-becher", "Grundform Becher", "BAUHILFEN[3].plan", 0),
    ("form-5-drehteil", "Grundform Drehteil", "BAUHILFEN[4].plan", 0),
    ("form-6-schild", "Grundform Schild", "BAUHILFEN[5].plan", 0),
]

NODE = """
const vm = require("vm"), fs = require("fs");
for (const f of ["js/modell/bauen.js", "js/modell/stl.js", "inhalte/informatik/kundschaft-2-4-6.js"])
  vm.runInThisContext(fs.readFileSync("%(s)s" + f, "utf8").replace(/^const (BAUEN|STL|KUNDSCHAFT|KLEMMAST|BAUHILFEN) =/gm, "globalThis.$1 ="), { filename: f });
const aus = {};
for (const [name, plan] of Object.entries({ %(k)s })) {
  const { ecken, dreiecke } = BAUEN.dicht(BAUEN.baue(plan, { fein: 128 }).flaechen);
  aus[name] = [ecken, dreiecke];
}
console.log(JSON.stringify(aus));
"""


def bauen():
    """→ {Dateiname: (Name, Ecken, Dreiecke)}, jedes Teil liegt mitten auf der Null und auf der Platte"""
    k = ",".join(f"{json.dumps(d)}: {js}" for d, _, js, _ in PASSUNG + KOFFER)
    r = subprocess.run(["node", "-e", NODE % {"s": SEITE, "k": k}], capture_output=True, text=True)
    assert not r.returncode, r.stderr[-900:]
    M = json.loads(r.stdout)
    aus = {}
    for d, name, _, seite in PASSUNG + KOFFER:
        E = [(x, -z, y) if seite else (x, y, z) for x, y, z in M[d][0]]
        m = [(min(p[i] for p in E) + max(p[i] for p in E)) / 2 for i in range(2)]
        unten = min(p[2] for p in E)
        aus[d] = (name, [(x - m[0], y - m[1], z - unten) for x, y, z in E], [tuple(x) for x in M[d][1]])
    return aus


def main():
    os.makedirs(ZIEL, exist_ok=True)
    M = bauen()
    for d, (name, E, D) in M.items():
        frei = pruefe(name, E, D)
        stl(ZIEL + d, "Edi erfindet " + name, E, D)
        b, t, h = groesse(E)
        print(
            f"{d:18} {b:5.1f} × {t:4.1f} × {h:4.1f} mm, {volumen(E, D) / 1000:6.2f} cm³"
            + (f", {frei:.0f} mm² ohne Auflage" if frei > 1 else "")
        )
    datum = (2026, 12, 31, 12, 0, 0)
    bolzen = M["bolzen"]
    dreimf(ZIEL + "passungslehre", "Edi erfindet, Passungslehre", [M["passungslehre"], bolzen, bolzen], 230, datum)
    _, bis = dreimf(ZIEL + "musterkoffer", "Edi erfindet, Musterkoffer", [M[d] for d, *_ in KOFFER], 250, datum)
    print(f"musterkoffer.3mf: {len(KOFFER)} Teile, Platz bis y = {bis:g} mm")


if __name__ == "__main__":
    main()

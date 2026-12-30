"""Teile aus Modul 2.4.1 (Die Murmelbahn) für den 3D-Drucker, in Originalgröße.

Aufruf im Ordner der Webseite: python3 erzeuger/druckteile-2-4-1.py

Ergebnis in druckteile/murmelbahn:
  zeichenbrett.3mf           alle neun Teile, die am Zeichenbrett gezeichnet werden, fertig verteilt
  veraenderungen.3mf         Stufe, Nut, Durchbruch und Abschrägung (Kapitel 4)
  geheimkarten.3mf           die sechs Karten aus dem Zeichendiktat (Kapitel 5)
  08-weiche.stl …            jedes Teil einzeln, die Zahl ist das Kapitel
  11-tribuene-farbe-….stl    die Tribüne in vier Stücken, für den Druck in mehreren Farben

Die Körper kommen aus inhalte/informatik/modul-2-4-1.js. Ändert man dort ein Teil, muss man dieses Programm noch einmal
starten. Am Ende prüft es jedes Netz: keine Lücken, richtige Größe, nichts hängt in der Luft.

Alle Teile liegen auf ihrer Vorderseite. So braucht der Drucker keine Stützen, und vorne wird die Fläche am schönsten.
"""

import json
import os
import struct
import subprocess
import zipfile
from xml.sax.saxutils import quoteattr

from ort import SEITE

ZIEL = SEITE + "druckteile/murmelbahn/"
HAUT = 1.2  # so dick ist die farbige Schicht bei der bunten Tribüne, in mm

# Dateiname, Name, Körper in JavaScript (T = Teile für das Zeichenbrett, C = Kapitel)
TEILE = {
    "zeichenbrett": [
        ("03-wegweiser", "3 Wegweiser", "platte(T.wegweiser.form, T.wegweiser.loch, 5)"),
        ("06-saeule", "6 Säule", "T.saeule"),
        ("06-dach", "6 Dach", "T.dach"),
        ("07-startklotz", "7 Startklotz", "T.startklotz"),
        ("08-weiche", "8 Weiche", "T.weiche"),
        ("09-bruecke", "9 Brücke", "T.bruecke"),
        ("11-tribuene", "11 Tribüne", "T.tribuene"),
        ("12-geheimgang", "12 Teil mit Geheimgang", "T.geheimgang"),
        ("13-walburgas-tor", "13 Walburgas Tor", "T.tor"),
    ],
    "veraenderungen": [
        (f"04-{datei}", f"4 {name}", f"C[3].schritte[0].daten.teile[{i}].k")
        for i, (datei, name) in enumerate(
            [("stufe", "Stufe"), ("nut", "Nut"), ("durchbruch", "Durchbruch"), ("abschraegung", "Abschrägung")]
        )
    ],
    "geheimkarten": [
        (f"05-karte-{i + 1}", f"5 Karte {i + 1}", f"C[4].schritte[3].daten.karten[{i}].k") for i in range(6)
    ],
    "": [("14-schluesselanhaenger", "14 Schlüsselanhänger", "T.anhaenger")],
}

NODE = """
const fs = require("fs"), K = require("%(s)sjs/zeichnen/koerper.js");
const THEMEN = { i241: {} };
new Function("THEMEN", fs.readFileSync("%(s)sinhalte/informatik/modul-2-4-1.js", "utf8"))(THEMEN);
const T = THEMEN.i241.teile, C = THEMEN.i241.kapitel;
const platte = (form, loch, t) => ({ da: [["v", form, 0, t]], weg: loch.map(l => ["v", l, 0, t]) });
const aus = {};
for (const [name, k] of Object.entries({ %(k)s })) {
  const b = K.baue(k);
  aus[name] = { E: b.E, F: b.F.map(f => f.i) };
}
console.log(JSON.stringify(aus));
"""


def koerper():
    k = ",".join(f"{json.dumps(d)}: {js}" for liste in TEILE.values() for d, _, js in liste)
    t = NODE % {"s": SEITE, "k": k}
    return json.loads(subprocess.run(["node", "-e", t], capture_output=True, text=True, check=True).stdout)


# ---------- Netz aus Dreiecken ----------


def minus(a, b):
    return tuple(x - y for x, y in zip(a, b))


def kreuz(a, b):
    return (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])


def mal(a, b):
    return sum(x * y for x, y in zip(a, b))


def netz(E, F):
    """Dreiecke ohne Lücken. Liegt eine Ecke mitten auf der Kante einer Nachbarfläche, wird sie dort eingefügt. Danach
    wird jede Fläche von ihrer Mitte aus in Dreiecke geteilt (alle Flächen sind konvex)."""
    E = [tuple(round(x, 6) for x in p) for p in E]
    D = []
    for f in F:
        rand = []
        for a, b in zip(f, f[1:] + f[:1]):
            r = minus(E[b], E[a])
            auf = []
            for i, p in enumerate(E):
                if i in (a, b):
                    continue
                q = minus(p, E[a])
                t = mal(q, r) / mal(r, r)
                if 0 < t < 1 and mal(kreuz(q, r), kreuz(q, r)) < 1e-6:
                    auf.append((t, i))
            rand += [a] + [i for _, i in sorted(auf)]
        if len(rand) == 3:
            D.append(tuple(rand))
            continue
        E.append(tuple(sum(E[i][j] for i in f) / len(f) for j in range(3)))
        D += [(a, b, len(E) - 1) for a, b in zip(rand, rand[1:] + rand[:1])]
    # Ecken, die niemand braucht, fallen weg
    neu = {i: n for n, i in enumerate(sorted({i for d in D for i in d}))}
    return [E[i] for i in neu], [tuple(neu[i] for i in d) for d in D]


def auf_die_vorderseite(E):
    """vorne nach unten drehen und in die Mitte schieben"""
    E = [(x, -z, y) for x, y, z in E]
    m = [(min(p[i] for p in E) + max(p[i] for p in E)) / 2 for i in range(2)]
    return [(x - m[0], y - m[1], z - min(p[2] for p in E)) for x, y, z in E]


def groesse(E):
    return [max(p[i] for p in E) - min(p[i] for p in E) for i in range(3)]


def volumen(E, D):
    return sum(mal(E[a], kreuz(E[b], E[c])) for a, b, c in D) / 6


def pruefe(name, E, D):
    """Jede Kante gehört zu genau zwei Dreiecken, die sie in Gegenrichtung durchlaufen. Dann ist das Netz dicht."""
    K = [(d[i], d[(i + 1) % 3]) for d in D for i in range(3)]
    assert len(K) == len(set(K)) and all((b, a) in set(K) for a, b in K), f"{name}: Das Netz hat Lücken"
    assert volumen(E, D) > 0, f"{name}: Die Flächen zeigen nach innen"
    # Fläche, die nach unten zeigt und nicht aufliegt
    frei = 0
    for a, b, c in D:
        n = kreuz(minus(E[b], E[a]), minus(E[c], E[a]))
        if n[2] < 0 and n[2] ** 2 > 0.5 * mal(n, n) and max(E[a][2], E[b][2], E[c][2]) > 1e-6:
            frei += -n[2] / 2
    return frei


# ---------- Dateien ----------


def stl(datei, name, E, D):
    with open(f"{ZIEL}{datei}.stl", "wb") as f:
        # Der Kopf darf nicht mit „solid“ anfangen, sonst halten ihn manche Programme für eine Textdatei
        f.write(f"Murmelbahn {name}, Masse in mm".encode("ascii", "replace")[:80].ljust(80))
        f.write(struct.pack("<I", len(D)))
        for a, b, c in D:
            n = kreuz(minus(E[b], E[a]), minus(E[c], E[a]))
            l = mal(n, n) ** 0.5
            f.write(struct.pack("<12fH", *(x / l for x in n), *E[a], *E[b], *E[c], 0))


def dreimf(datei, titel, L):
    """3MF mit mehreren Teilen, in Reihen auf der Druckplatte verteilt. Die Null liegt vorne links."""
    zahl = lambda x: f"{x + 0:.4f}".rstrip("0").rstrip(".")
    objekte, platz = [], []
    x = y = 30
    tief = 0
    for i, (name, E, D) in enumerate(L, 1):
        b, t, _ = groesse(E)
        if x + b > 230:
            x, y, tief = 30, y + tief + 10, 0
        platz.append(f'<item objectid="{i}" transform="1 0 0 0 1 0 0 0 1 {zahl(x + b / 2)} {zahl(y + t / 2)} 0" />')
        x, tief = x + b + 10, max(tief, t)
        punkte = "".join('<vertex x="%s" y="%s" z="%s" />' % tuple(map(zahl, p)) for p in E)
        dreiecke = "".join('<triangle v1="%d" v2="%d" v3="%d" />' % d for d in D)
        objekte.append(
            f'<object id="{i}" type="model" name={quoteattr(name)}><mesh><vertices>{punkte}</vertices>'
            f"<triangles>{dreiecke}</triangles></mesh></object>"
        )
    modell = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<model unit="millimeter" xml:lang="de-DE" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">'
        f'<metadata name="Title">{titel}</metadata><metadata name="Designer">www.herrberglehner.de</metadata>'
        f'<resources>{"".join(objekte)}</resources><build>{"".join(platz)}</build></model>'
    )
    inhalt = {
        "[Content_Types].xml": '<?xml version="1.0" encoding="UTF-8"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml" /><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml" /></Types>',
        "_rels/.rels": '<?xml version="1.0" encoding="UTF-8"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel" /></Relationships>',
        "3D/3dmodel.model": modell,
    }
    with zipfile.ZipFile(f"{ZIEL}{datei}.3mf", "w", zipfile.ZIP_DEFLATED) as z:
        for pfad, text in inhalt.items():
            # Immer dasselbe Datum, damit eine unveränderte Datei auch gleich bleibt
            z.writestr(zipfile.ZipInfo(pfad, (2026, 12, 30, 12, 0, 0)), text, zipfile.ZIP_DEFLATED)
    return max(p[1] for p in [(0, y + tief)])


# ---------- Tribüne in vier Farben ----------


def bunte_tribuene():
    """Teilt die Tribüne in Würfelchen und verteilt sie: vorne eine dünne Schicht, oben eine, links eine, der Rest ist
    der Kern. Zusammen ergeben die vier Stücke genau das ganze Teil."""
    stufen = [(0, 20, 15), (20, 40, 30), (40, 60, 45)]  # von x bis x, Höhe
    tiefe = 40
    X = sorted({v for a, b, _ in stufen for v in (a, a + HAUT, b)})
    Y = [0, HAUT, tiefe]
    Z = sorted({0} | {v for _, _, h in stufen for v in (h - HAUT, h)})
    hoehe = lambda x: next(h for a, b, h in stufen if a <= x < b)
    links = {a: (0 if a == 0 else hoehe(a - 1)) for a, _, _ in stufen}  # ab hier ist die linke Fläche frei
    zelle = {}
    for i, (x, x2) in enumerate(zip(X, X[1:])):
        for j, y in enumerate(Y[:-1]):
            for k, (z, z2) in enumerate(zip(Z, Z[1:])):
                h = hoehe(x)
                if z >= h:
                    continue
                if y == 0:
                    art = "vorne"
                elif z >= h - HAUT:
                    art = "oben"
                elif x in links and z >= links[x]:
                    art = "links"
                else:
                    art = "kern"
                zelle[i, j, k] = art
    aus = {}
    for art in ("kern", "vorne", "links", "oben"):
        E, nr, D = [], {}, []

        def ecke(p):
            if p not in nr:
                nr[p] = len(E)
                E.append((X[p[0]], Y[p[1]], Z[p[2]]))
            return nr[p]

        for (i, j, k), a in zelle.items():
            if a != art:
                continue
            for achse in range(3):
                for seite in (0, 1):
                    n = [i, j, k]
                    n[achse] += 1 if seite else -1
                    if zelle.get(tuple(n)) == art:
                        continue
                    u, v = [(1, 2), (2, 0), (0, 1)][achse]
                    p = [i, j, k]
                    p[achse] += seite
                    V = []
                    for du, dv in ((0, 0), (1, 0), (1, 1), (0, 1)):
                        q = p[:]
                        q[u] += du
                        q[v] += dv
                        V.append(ecke(tuple(q)))
                    if not seite:
                        V.reverse()
                    D += [(V[0], V[1], V[2]), (V[0], V[2], V[3])]
        aus[art] = (E, D)
    return aus


def main():
    os.makedirs(ZIEL, exist_ok=True)
    K = koerper()
    for satz, liste in TEILE.items():
        L = []
        for datei, name, _ in liste:
            E, D = netz(**K[datei])
            E = auf_die_vorderseite(E)
            frei = pruefe(name, E, D)
            stl(datei, name, E, D)
            L.append((name, E, D))
            b, h, t = groesse(E)
            print(
                f"{datei:24} {b:g} × {h:g} × {t:g} mm, {volumen(E, D) / 1000:6.2f} cm³"
                + (f", {frei:g} mm² ohne Auflage" if frei else "")
            )
        if satz:
            bis = dreimf(satz, f"Die Murmelbahn, {satz}", L)
            print(f"{satz}.3mf: {len(L)} Teile, Platz bis y = {bis:g} mm")
    ganz = [p for E, _ in bunte_tribuene().values() for p in E]
    summe = 0
    for art, (E, D) in bunte_tribuene().items():
        pruefe("Tribüne " + art, E, D)
        summe += volumen(E, D)
        # Alle vier Stücke werden gleich verschoben, damit sie im Druckprogramm wieder zusammenpassen
        m = [(min(p[i] for p in ganz) + max(p[i] for p in ganz)) / 2 for i in (0, 2)]
        stl("11-tribuene-farbe-" + art, "Tribuene " + art, [(x - m[0], m[1] - z, y) for x, y, z in E], D)
    print(f"Tribüne in Farbe: vier Stücke, zusammen {summe / 1000:.2f} cm³")


if __name__ == "__main__":
    main()

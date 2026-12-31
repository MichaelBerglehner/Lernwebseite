"""Schreibt Dateien für den 3D-Drucker (STL und 3MF) und prüft die Netze. Helfer für druckteile-….py.

Ein Teil besteht aus E, der Liste seiner Ecken (x, y, z) in mm, und D, der Liste seiner Dreiecke (Nummern der Ecken).
"""

import struct
import zipfile
from xml.sax.saxutils import quoteattr


def minus(a, b):
    return tuple(x - y for x, y in zip(a, b))


def kreuz(a, b):
    return (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])


def mal(a, b):
    return sum(x * y for x, y in zip(a, b))


def groesse(E):
    return [max(p[i] for p in E) - min(p[i] for p in E) for i in range(3)]


def volumen(E, D):
    return sum(mal(E[a], kreuz(E[b], E[c])) for a, b, c in D) / 6


def pruefe(name, E, D):
    """Jede Kante gehört zu genau zwei Dreiecken, die sie in Gegenrichtung durchlaufen. Dann ist das Netz dicht."""
    K = [(d[i], d[(i + 1) % 3]) for d in D for i in range(3)]
    alle = set(K)
    assert len(K) == len(alle) and all((b, a) in alle for a, b in K), f"{name}: Das Netz hat Lücken"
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
    """datei mit Ordner, aber ohne Endung"""
    with open(datei + ".stl", "wb") as f:
        # Der Kopf darf nicht mit „solid“ anfangen, sonst halten ihn manche Programme für eine Textdatei
        f.write(f"{name}, Masse in mm".encode("ascii", "replace")[:80].ljust(80))
        f.write(struct.pack("<I", len(D)))
        for a, b, c in D:
            n = kreuz(minus(E[b], E[a]), minus(E[c], E[a]))
            l = mal(n, n) ** 0.5
            f.write(struct.pack("<12fH", *(x / l for x in n), *E[a], *E[b], *E[c], 0))


def dreimf(datei, titel, L, breite=230, datum=(2026, 12, 30, 12, 0, 0)):
    """3MF mit mehreren Teilen, in Reihen auf der Druckplatte verteilt, bis die Reihe breite mm erreicht. Die Null liegt
    vorne links. L: [(Name, E, D), …]. Gibt zurück, wo jedes Teil liegt (x und y der Mitte), und bis wohin sie reichen.
    """
    zahl = lambda x: f"{x + 0:.4f}".rstrip("0").rstrip(".")
    objekte, platz, lage = [], [], []
    x = y = 30
    tief = 0
    for i, (name, E, D) in enumerate(L, 1):
        b, t, _ = groesse(E)
        if x + b > breite:
            x, y, tief = 30, y + tief + 10, 0
        platz.append(f'<item objectid="{i}" transform="1 0 0 0 1 0 0 0 1 {zahl(x + b / 2)} {zahl(y + t / 2)} 0" />')
        lage.append((x + b / 2, y + t / 2))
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
    with zipfile.ZipFile(datei + ".3mf", "w", zipfile.ZIP_DEFLATED) as z:
        for pfad, text in inhalt.items():
            # Immer dasselbe Datum, damit eine unveränderte Datei auch gleich bleibt
            z.writestr(zipfile.ZipInfo(pfad, datum), text, zipfile.ZIP_DEFLATED)
    return lage, y + tief

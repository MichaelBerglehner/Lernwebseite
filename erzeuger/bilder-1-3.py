"""Bilder für Modul 1.3 (Studio GBR) im Comicstil: Titelbilder, Bilder zum Einfügen in Word, Erklärbilder, Schaukasten.

Aufruf im Ordner der Webseite: python3 erzeuger/bilder-1-3.py                alles
                               python3 erzeuger/bilder-1-3.py i13-4 torwand  nur diese Bilder

Ergebnis:
  bilder/informatik/i13.svg, i13-1.svg …   Titelbilder der Kacheln
  bilder/studio/*.jpg, *.png               Bilder, die die Schüler in Word einfügen
  bilder/studio/*.svg                      Bilder zu den Erklärungen und Figuren für den Schaukasten

Frieda, Karl und die anderen Bausteine kommen aus muenchen.py und bilder-1-1.py. Kurze Namen von dort:
P Pfad, L Linie, ci Kreis, r Rechteck, txt Text, Gr Gruppe, W Hintergrund, an(x, y, k, …) an eine Stelle setzen.
Die Farben Grün, Blau und Rot sind die Farben aus dem Schullogo der Georg-Büchner-Realschule.
"""

import math
import random
import subprocess
import sys
from pathlib import Path

from fontTools.pens.transformPen import TransformPen

_argumente = sys.argv[1:]
sys.argv = ["x"]
from muenchen import *  # noqa: E402,F403

sys.argv = ["x"] + _argumente
nur = _argumente

SCHULROT, SCHULGRUEN, SCHULBLAU = "#a5140d", "#3aa01e", "#1d7ca1"
SCHULE = (SCHULROT, SCHULGRUEN, SCHULBLAU)
HIMMEL, WIESE = "#cfeefc", "#a9d977"
GRAU = "#9aa7b0"
STUDIO = Path("bilder/studio")


# ================= Schrift =================
SCHRIFTEN = {
    "comic": "Comic Relief:bold",
    "serif": "Gelasio:bold",
    "serifkursiv": "Gelasio:bold:italic",
    "sans": "Carlito:bold",
    "normal": "Carlito",
}
_geladen = {}


def _schrift(name):
    if name not in _geladen:
        pfad = subprocess.run(["fc-match", "-f", "%{file}", SCHRIFTEN[name]], capture_output=True, text=True).stdout
        t = TTFont(pfad)
        if "fvar" in t:
            from fontTools.varLib.instancer import instantiateVariableFont

            t = instantiateVariableFont(
                t, {a.axisTag: (700 if a.axisTag == "wght" else a.defaultValue) for a in t["fvar"].axes}
            )
        _geladen[name] = t.getGlyphSet(), t.getBestCmap(), t["head"].unitsPerEm
    return _geladen[name]


def breite(text, g, name="sans"):
    gs, cm, u = _schrift(name)
    return sum(gs[cm[ord(z)]].width for z in text) * g / u


def wort(x, y, text, g, name="sans", farbe="#111", anker=0, rand=0, randfarbe="#111"):
    """Text als Umriss in einer echten Schrift. anker: 0 links, .5 Mitte, 1 rechts. rand: Breite des Umrisses"""
    gs, cm, u = _schrift(name)
    k = g / u
    x -= breite(text, g, name) * anker
    d = ""
    for z in text:
        stift = SVGPathPen(gs, ntos=lambda v: f"{v:.1f}".rstrip("0").rstrip("."))
        gs[cm[ord(z)]].draw(TransformPen(stift, (k, 0, 0, -k, x, y)))
        d += stift.getCommands()
        x += gs[cm[ord(z)]].width * k
    s = f' stroke="{randfarbe}" stroke-width="{rand}" paint-order="stroke"' if rand else ' stroke="none"'
    return f'<path fill="{farbe}"{s} d="{d}"/>'


# ================= Bausteine =================
def blatt(x, y, b, h, innen="", dreh=0, farbe="#fff", w=4):
    """Blatt Papier, (x, y) ist die linke obere Ecke. innen wird von dort aus gezeichnet."""
    return Gr(f"translate({x} {y}) rotate({dreh} {b / 2} {h / 2})", r(0, 0, b, h, farbe, 3, w) + innen)


def zeile(x, y, b, farbe=GRAU, d=5):
    return L(f"M{x} {y}h{b}", d, farbe)


def text(x, y, b, n, abstand=12, farbe=GRAU, d=5):
    """n graue Zeilen, die letzte ist kürzer"""
    return "".join(
        zeile(x, y + i * abstand, b * (0.62 if i == n - 1 else (1, 0.9, 0.96)[i % 3]), farbe, d) for i in range(n)
    )


def wimpelkette(x1, y1, x2, y2, n=8, tief=18, g=20, farben=SCHULE, w=3.2):
    """Wimpel an einer Schnur, die in der Mitte um tief durchhängt"""
    o = L(f"M{x1} {y1}Q{(x1 + x2) / 2} {(y1 + y2) / 2 + 2 * tief} {x2} {y2}", w + 0.6)
    pkt = lambda t: (
        (1 - t) ** 2 * x1 + 2 * t * (1 - t) * (x1 + x2) / 2 + t * t * x2,
        (1 - t) ** 2 * y1 + 2 * t * (1 - t) * ((y1 + y2) / 2 + 2 * tief) + t * t * y2,
    )
    for i in range(n):
        a, b = pkt((i + 0.1) / n), pkt((i + 0.9) / n)
        m = ((a[0] + b[0]) / 2 - (b[1] - a[1]) / (b[0] - a[0]) * g, (a[1] + b[1]) / 2 + g)
        o += P(f"M{a[0]:.1f} {a[1]:.1f}L{b[0]:.1f} {b[1]:.1f}L{m[0]:.1f} {m[1]:.1f}Z", farben[i % len(farben)], w)
    return o


def kappe(x, y, t, b=48, h=48, g=26, farbe="#fff", dreh=0):
    """Taste mit beliebigem Text, (x, y) ist die Mitte"""
    return Gr(
        f"translate({x} {y}) rotate({dreh})",
        r(-b / 2, -h / 2 + 5, b, h, "#11181b", 9, 4) + r(-b / 2, -h / 2, b, h, farbe, 9, 4) + txt(0, g * 0.36, t, g),
    )


def zeiger(x, y, k=1):
    """Mauszeiger, die Spitze ist (x, y)"""
    return an(x, y, k, P("M0 0L0 40 10 31 18 47 27 43 19 28 32 27Z", "#fff", 4))


def schlafende_maus(x, y, k=1):
    """Computermaus mit Schlafmütze auf einem Kissen"""
    b = P("M-66 6Q-72-14-52-12Q0-22 52-12Q72-14 66 6Q74 26 52 24Q0 32-52 24Q-74 26-66 6Z", "#8ed6f8", 4)
    b += L("M44-12C78-20 60-56 92-58", 9) + L("M44-12C78-20 60-56 92-58", 3.6, "#c3ccd1")
    b += P("M-50 6C-54-34-24-50 6-48C40-46 54-22 50 6Q0 16-50 6Z", "#e9edef", 4.4)
    b += L("M12-48Q22-30 20-8", 3.4) + P("M10-34h12v12h-12Z", "#9aa7b0", 3)
    b += L("M-38-14q6 6 12 0M-16-14q6 6 12 0", 3.6) + P("M-22-4q4 4 8 0", "none", 3)
    b += P("M-50-24C-46-50-26-60-6-52C-14-70-46-80-70-58C-60-56-52-44-50-24Z", SCHULROT, 4)
    b += P("M-54-20C-46-40-26-50-2-46L-2-56C-28-62-52-48-60-26Z", "#fff", 3.6) + ci(-74, -56, 9, "#fff", 3.4)
    return an(x, y, k, b)


def tanne_schnee(x, y, k=1):
    b = tanne(0, 0, 1, "#3f8a4a")
    b += "".join(
        P(
            f"M{-a} {u}L{-a + 9} {u - 9}Q{-a + 14} {u - 2} {-a + 20} {u - 8}Q0 {u - 2} {a - 20} {u - 8}Q{a - 14} {u - 2} {a - 9} {u - 9}L{a} {u}Z",
            "#fff",
            0,
        )
        for a, u in ((32, -6), (26, -30), (19, -52))
    )
    return an(x, y, k, b)


def flocken(punkte, q=3.4):
    return "".join(ci(x, y, q, "#fff", 0) for x, y in punkte)


def stern_papier(x, y, q=34, farbe=SCHULROT, hell="#e2574c", n=9, faden=0):
    """Gefalteter Stern aus Butterbrottüten"""
    o = L(f"M{x} {y - q}V{y - q - faden}", 3) if faden else ""
    z = lambda w, s: (x + s * math.sin(w), y - s * math.cos(w))
    d = 2 * math.pi / n
    for i in range(n):
        w = i * d
        a, b, c, m = z(w, q), z(w + d / 2, q * 0.58), z(w - d / 2, q * 0.58), (x, y)
        o += P(f"M{m[0]:.1f} {m[1]:.1f}L{c[0]:.1f} {c[1]:.1f}L{a[0]:.1f} {a[1]:.1f}Z", farbe, 2.6)
        o += P(f"M{m[0]:.1f} {m[1]:.1f}L{b[0]:.1f} {b[1]:.1f}L{a[0]:.1f} {a[1]:.1f}Z", hell, 2.6)
    return o


def ball(x, y, q=16):
    """Fußball"""
    o = ci(x, y, q, "#fff", max(3, q * 0.2))
    z = lambda w, s: f"{x + q * s * math.sin(math.radians(w)):.1f} {y - q * s * math.cos(math.radians(w)):.1f}"
    o += P("M" + "L".join(z(72 * i, 0.4) for i in range(5)) + "Z", "#111", 0)
    for i in range(5):
        o += L(f"M{z(72 * i, 0.4)}L{z(72 * i, 0.72)}", max(1.8, q * 0.12))
        o += P(f"M{z(72 * i, 0.72)}L{z(72 * i + 17, 0.93)}L{z(72 * i - 17, 0.93)}Z", "#111", 0)
    return o


def torwand_(x, y, k=1):
    """Torwand auf der Wiese, (x, y) ist die Mitte unten"""
    b = "".join(P(f"M{a - 6} -14H{a + 6}L{a + 9} 2H{a - 9}Z", HOLZ, 3.6) for a in (-70, 70))
    b += r(-96, -134, 192, 122, "#fff", 5, 5)
    b += "".join(
        P(f"M{-93.5 + i * 53.4:.1f} -131.500h26.800v117h-26.800Z", c, 0)
        for i, c in enumerate((SCHULGRUEN, SCHULBLAU, SCHULROT, SCHULGRUEN))
    )
    b += r(-96, -134, 192, 122, "none", 5, 5)
    b += "".join(ci(a, c, 25, "#fff", 5) + ci(a, c, 18.500, "#22303b", 3.4) for a, c in ((-54, -98), (54, -48)))
    return an(x, y, k, b)


def dosen_(x, y, k=1, n=3):
    """Pyramide aus Dosen, (x, y) ist die Mitte unten"""
    o, F = "", (SCHULROT, SCHULGRUEN, SCHULBLAU, GOLD, SCHULBLAU, SCHULROT)
    i = 0
    for reihe in range(n):
        for s in range(n - reihe):
            a, u = (s - (n - reihe - 1) / 2) * 34, -reihe * 40
            o += r(a - 15, u - 38, 30, 38, "#dfe5e8", 3, 3.4) + r(a - 15, u - 29, 30, 20, F[i % 6], 0, 3)
            o += f'<ellipse cx="{a}" cy="{u - 38}" rx="15" ry="4.5" fill="#f4f7f8" stroke="#111" stroke-width="3"/>'
            i += 1
    return an(x, y, k, o)


def tasse(x, y, k=1, farbe=SCHULROT, dampf=True):
    """Becher mit Punsch, (x, y) ist die Mitte unten"""
    b = L("M-8-58q-8-9 0-18t0-18M10-58q-8-9 0-18t0-18", 4.4, "#b9c6cd") if dampf else ""
    b += L("M20-36Q42-38 38-20T18-10", 11) + L("M20-36Q42-38 38-20T18-10", 4.6, farbe)
    b += (
        P("M-24-46H24L20 0H-20Z", farbe, 4)
        + '<ellipse cx="0" cy="-46" rx="24" ry="6" fill="#7a1420" stroke="#111" stroke-width="4"/>'
    )
    return an(x, y, k, b + stern_(0, -20, 9, GOLD, 2.6))


def waffel(x, y, k=1):
    """Herzwaffel auf einem Teller"""
    b = '<ellipse cx="0" cy="0" rx="46" ry="11" fill="#fff" stroke="#111" stroke-width="4"/>'
    herz = "M0-4C-46-22-44-62-18-62Q-4-62 0-48Q4-62 18-62C44-62 46-22 0-4Z"
    b += P(herz, "#e8a94e", 4)
    b += (
        f'<clipPath id="wa{int(x)}{int(y)}"><path d="{herz}"/></clipPath><g clip-path="url(#wa{int(x)}{int(y)})">'
        + L("M-34-70V0M-17-70V0M0-70V0M17-70V0M34-70V0M-50-50H50M-50-34H50M-50-18H50", 3, "#a8641c")
        + "</g>"
    )
    return an(x, y, k, b + P(herz, "none", 4))


def uhr(x, y, q, stunde, minute, zahlen=True):
    """Wanduhr"""
    o = ci(x, y, q, "#fff", 5)
    z = lambda w, s: f"{x + q * s * math.sin(math.radians(w)):.1f} {y - q * s * math.cos(math.radians(w)):.1f}"
    o += "".join(L(f"M{z(g, 0.78)}L{z(g, 0.88)}", 3.4 if g % 90 else 5) for g in range(0, 360, 30))
    o += L(f"M{x} {y}L{z(30 * stunde + minute / 2, 0.46)}", 6) + L(f"M{x} {y}L{z(6 * minute, 0.7)}", 4, SCHULROT)
    return o + ci(x, y, 4, "#111", 0)


def sprechblase(x, y, b, h, inhalt="", spitze=(20, 18), farbe="#fff"):
    """Blase, (x, y) links oben. spitze: Stelle und Länge des Zipfels unten"""
    s, t = spitze
    return (
        P(
            f"M{x + 10} {y}H{x + b - 10}Q{x + b} {y} {x + b} {y + 10}V{y + h - 10}Q{x + b} {y + h} {x + b - 10} {y + h}"
            f"H{x + s + 16}L{x + s - 4} {y + h + t}L{x + s} {y + h}H{x + 10}Q{x} {y + h} {x} {y + h - 10}V{y + 10}Q{x} {y} {x + 10} {y}Z",
            farbe,
            4,
        )
        + inhalt
    )


def schule_(x, y, k=1):
    """Unsere Schule, vereinfacht: drei Stockwerke, flaches Dach, Eingang. (x, y) ist die Mitte unten"""
    b = P("M-150 0V-128H150V0Z", "#e6dfcf", 4) + r(-156, -138, 312, 12, "#7d776c", 1, 4)
    for s, o in enumerate((-114, -76)):
        for i in range(9):
            a = -140 + i * 32
            if s == 0 and i in (5, 6):
                continue
            b += r(a, o, 25, 24, "#4d7f9c", 1, 3) + L(f"M{a + 7} {o + 19}l8-14", 2.4, "#a9d3e6")
    b += r(-140, -38, 280, 38, "#34505f", 1, 3.4) + "".join(
        L(f"M{a} -38V0", 3, "#e6dfcf") for a in range(-112, 141, 28)
    )
    b += r(-44, -34, 88, 34, "#bfe3f2", 0, 3.4) + "".join(L(f"M{a} -34V0", 3, SCHULBLAU) for a in range(-22, 44, 22))
    b += (
        r(-62, -52, 124, 16, "#fff", 1, 3.4)
        + "".join(r(-57 + i * 6, -49, 4, 10, c, 0, 0) for i, c in enumerate((SCHULGRUEN, SCHULBLAU, SCHULROT)))
        + zeile(-34, -44, 86, "#111", 4)
    )
    b += r(18, -122, 62, 44, "#fff", 2, 3.6) + "".join(
        txt(30 + i * 19, -91, z, 25, c)
        for i, (z, c) in enumerate((("G", SCHULGRUEN), ("B", SCHULBLAU), ("R", SCHULROT)))
    )
    return an(x, y, k, b)


def doktorhut(x, y, k=1, w=0):
    """Hut der Absolventen, (x, y) ist die Mitte unten"""
    b = P("M-20-4V-20H20V-4Q0 8-20-4Z", "#22303b", 3.6) + P("M-38-22L0-38 38-22 0-7Z", "#2f404d", 3.8)
    b += L("M0-22Q24-22 28-4", 3, GOLD) + P("M24-6h9l2 14h-13Z", GOLD, 2.6)
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b)


def sektglas(x, y, k=1, w=0, farbe="#ffd873"):
    """Hohes Glas, (x, y) ist der Fuß"""
    b = (
        '<ellipse cx="0" cy="0" rx="20" ry="5" fill="#eaf6fc" stroke="#111" stroke-width="3.6"/>'
        + L("M0-2V-44", 6)
        + L("M0-2V-44", 2.4, "#eaf6fc")
    )
    b += P("M-15-112C-18-76-14-50 0-44C14-50 18-76 15-112Z", "#eaf6fc", 4) + P(
        "M-15.500-92C-16.500-70-12-52 0-47C12-52 16.500-70 15.500-92Z", farbe, 0
    )
    b += "".join(ci(a, c, q, "#fff", 0) for a, c, q in ((-5, -64, 2.4), (4, -74, 2), (-2, -83, 2.4), (6, -58, 1.8)))
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})", b + P("M-15-112C-18-76-14-50 0-44C14-50 18-76 15-112Z", "none", 4)
    )


def konfetti(n, x1, y1, x2, y2, saat=1, farben=(SCHULROT, SCHULGRUEN, SCHULBLAU, GOLD, "#fff"), g=7):
    z = random.Random(saat)
    o = ""
    for i in range(n):
        x, y, w = z.uniform(x1, x2), z.uniform(y1, y2), z.randint(0, 90)
        o += f'<rect x="{x:.0f}" y="{y:.0f}" width="{g}" height="{g * 0.62:.1f}" transform="rotate({w} {x:.0f} {y:.0f})" fill="{farben[i % len(farben)]}"/>'
    return o


def lautsprecher_(x, y, k=1):
    """Box auf der Bühne, (x, y) ist die Mitte unten"""
    b = (
        r(-24, -92, 48, 92, "#2b353b", 4, 4)
        + ci(0, -30, 17, "#5a666c", 4)
        + ci(0, -30, 6, "#c3ccd1", 3)
        + ci(0, -68, 11, "#5a666c", 4)
        + ci(0, -68, 4, "#c3ccd1", 2.6)
    )
    return an(x, y, k, b)


def scheinwerfer(x, y, w, farbe, lang=0, weit=26):
    """Scheinwerfer mit Lichtkegel, w ist die Drehung"""
    b = P(f"M-7 8L{-weit} {lang}H{weit}L7 8Z", farbe, 0).replace("fill=", 'opacity=".42" fill=') if lang else ""
    b += (
        L("M0-14V-4", 4)
        + P("M-9-6H9L11 10H-11Z", "#2b353b", 3.4)
        + f'<ellipse cx="0" cy="10" rx="11" ry="3.6" fill="{farbe}" stroke="#111" stroke-width="2.6"/>'
    )
    return Gr(f"translate({x} {y}) rotate({w})", b)


def rotstift(x, y, k=1, w=0):
    """Roter Buntstift, (x, y) ist die Spitze"""
    b = (
        P("M0 0L-9-22H9Z", "#f4c39a", 3.6)
        + P("M0 0L-3.500-8.500H3.500Z", SCHULROT, 2)
        + P("M-9-22H9V-104H-9Z", "#d8342a", 3.8)
        + L("M-2.500-24V-102", 3, "#f38a80")
        + P("M-9-104H9V-112H-9Z", "#c3ccd1", 3.4)
        + P("M-9-112V-120Q0-128 9-120V-112Z", "#f7a8b8", 3.4)
    )
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b)


def pinsel(x, y, k=1, w=0, farbe=SCHULROT):
    """Pinsel, (x, y) ist die Spitze"""
    b = (
        P("M0 0C-9-8-11-18-8-28H8C11-18 9-8 0 0Z", farbe, 3.6)
        + P("M-9-28H9V-42H-9Z", "#c3ccd1", 3.6)
        + P("M-7-42H7L4-108Q0-114-4-108Z", HOLZ, 3.6)
    )
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b)


def farbeimer(x, y, k=1, farbe=SCHULROT):
    b = (
        L("M-26-44Q0-78 26-44", 3.4)
        + P("M-27-46H27L23 0H-23Z", "#dfe5e8", 4)
        + f'<ellipse cx="0" cy="-46" rx="27" ry="8" fill="{farbe}" stroke="#111" stroke-width="4"/>'
    )
    b += P("M-20-44Q-20-20-14-20T-9-42ZM-2-39Q-2-26 3-26T8-40Z", farbe, 3)
    return an(x, y, k, b)


def farbrolle(x, y, k=1, w=0, farbe=SCHULGRUEN):
    """Farbroller, (x, y) ist die Mitte der Rolle"""
    b = (
        L("M30 0H40V26H0V44", 8)
        + L("M30 0H40V26H0V44", 3.4, "#c3ccd1")
        + r(-7, 42, 14, 40, "#d8342a", 5, 3.6)
        + r(-30, -12, 60, 24, farbe, 7, 4)
        + L("M-20-4H18", 3.4, "#ffffffaa")
    )
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b)


def klemmbrett(x, y, b, h, innen="", dreh=0):
    """Klemmbrett, (x, y) links oben"""
    k = (
        r(-8, -10, b + 16, h + 18, HOLZ, 7, 4.500)
        + r(0, 0, b, h, "#fff", 2, 3.4)
        + innen
        + r(b / 2 - 24, -18, 48, 16, "#c3ccd1", 5, 4)
        + ci(b / 2, -10, 3, "#111", 0)
    )
    return Gr(f"translate({x} {y}) rotate({dreh} {b / 2} {h / 2})", k)


def helm(x, y, k=1):
    """Bauhelm, (x, y) ist die Mitte unten"""
    b = (
        P("M-34 0C-34-30-18-42 0-42S34-30 34 0Z", GOLD, 4)
        + P("M-7-41Q0-46 7-41L8-2H-8Z", "#ffe680", 3.4)
        + r(-42, -4, 84, 9, GOLD, 4, 4)
    )
    return an(x, y, k, b)


def tabelle_(x, y, spalten, zeilen, hoch, kopf=SCHULGRUEN, w=3.4, streifen=None):
    """Tabelle, (x, y) links oben. spalten: Breiten. streifen: {Zeile: Farbe}"""
    b, h = sum(spalten), zeilen * hoch
    o = r(x, y, b, h, "#fff", 0, w) + r(x, y, b, hoch, kopf, 0, w)
    for z, c in (streifen or {}).items():
        o += r(x, y + z * hoch, b, hoch, c, 0, w)
    o += "".join(L(f"M{x} {y + i * hoch}h{b}", w) for i in range(1, zeilen))
    s = x
    for c in spalten[:-1]:
        s += c
        o += L(f"M{s} {y}v{h}", w)
    return o


# ================= Titelbilder =================
# Auf der Kachel steht links oben der Titel. Er verdeckt den Streifen bis y = 62, bei zwei Zeilen bis y = 110.
KACHELN = {}


def kachel(name):
    def merke(f):
        KACHELN[name] = f
        return f

    return merke


def tischplatte(y=206, farbe="#c98a4b"):
    return P(f"M-5 {y}H395V256H-5Z", farbe, 4.5)


def boden_schnee(y=206):
    return P(f"M-6 {y}Q90 {y - 14} 200 {y - 2}T396 {y - 6}V258H-6Z", "#fff", 4.5)


def boden_wiese(y=206):
    return P(f"M-6 {y}Q100 {y - 12} 210 {y - 2}T396 {y - 6}V258H-6Z", WIESE, 4.5)


def lauf(x, y):
    """Striche hinter jemandem, der schnell ist"""
    return "".join(L(f"M{x + a} {y + c}h{b}", 4) for a, b, c in ((0, 26, 0), (8, 20, 14), (-2, 22, 28)))


def figur_zeichen(x, y, z, g, farbe, hoch=0, bein=20):
    """Satzzeichen mit Beinen, (x, y) ist der Boden. hoch: So weit liegt die Schriftlinie über den Beinen"""
    o = L(f"M{x - 7} {y - bein - 6}V{y - 1}h-8M{x + 7} {y - bein - 6}V{y - 1}h-8", 4.5)
    return o + wort(x, y - bein - hoch, z, g, "comic", farbe, 0.5, 9)


def augen(x, y, q=6.5, d=15, blick=2):
    return "".join(
        ci(x + s * d / 2, y, q, "#fff", 2.8) + ci(x + s * d / 2 + blick, y + 0.5, q * 0.42, "#111", 0) for s in (-1, 1)
    )


@kachel("i13-1")
def _():
    b = W("#fbdcd6") + tischplatte(216) + schlafende_maus(88, 210, 0.98)
    b += txt(122, 144, "Z", 30) + txt(144, 129, "Z", 23) + txt(161, 117, "z", 18)
    b += kappe(228, 144, "Strg", 76, 46, 25, "#ffe08a") + kappe(302, 144, "C", 48, 46, 28, "#b5dfa0")
    b += kappe(262, 200, "Strg", 76, 46, 25, "#ffe08a") + kappe(336, 200, "V", 48, 46, 28, "#a9cdf5")
    return b + frieda(278, 122, 0.44, False, ("tuch",)) + lauf(188, 86)


@kachel("i13-2")
def _():
    b = W("#fff1d6") + tischplatte(214, "#e2b77f")
    b += wort(76, 206, "A", 168, "serif", SCHULROT, 0.5, 9)
    b += wort(160, 206, "b", 140, "serifkursiv", SCHULGRUEN, 0.5, 9)
    c = lambda f: wort(226, 206, "c", 150, "sans", f, 0.5, 9)
    b += (
        c("#fff")
        + '<clipPath id="halb"><path d="M180 100H236Q226 130 238 152T230 215H180Z"/></clipPath><g clip-path="url(#halb)">'
        + c(SCHULBLAU)
        + "</g>"
    )
    b += sitzt(310, 222, 0.62, True, ("tuch",)) + pinsel(246, 164, 0.66, 104, SCHULBLAU)
    return b + farbeimer(360, 246, 0.8, SCHULBLAU)


@kachel("i13-3")
def _():
    b = W("#fbdcd6") + blatt(150, 74, 250, 210, zeile(76, 26, 98, SCHULROT, 9) + text(24, 48, 200, 1, 15))
    b += P("M-5 212H395V256H-5Z", GOLD, 4.5)
    b += "".join(L(f"M{12 + i * 12} 212v{18 if i % 5 == 0 else 10}", 3) for i in range(32))
    b += "".join(txt(12 + i * 60, 249, str(i), 17) for i in range(7))
    karte = (
        r(0, 0, 164, 74, "#dff1fb", 5, 4.5)
        + text(16, 20, 118, 3, 17, "#5a666c", 6)
        + wort(98, 62, "¶", 30, "sans", SCHULBLAU)
    )
    b += Gr("translate(196 136)", karte)
    return b + frieda(134, 212, 0.54, False, ("tuch",)) + lauf(18, 156)


@kachel("i13-4")
def _():
    b = (
        W("#d9ecf6")
        + stern_papier(294, 42, 23, faden=30, n=7)
        + stern_papier(214, 92, 17, SCHULGRUEN, "#7cc95f", faden=80, n=7)
    )
    b += P("M-5 188H395V256H-5Z", "#7f8b92", 4.5) + "".join(
        P(f"M{a} 200H{a + 30}L{a + 22} 246H{a - 12}Z", "#fff", 0) for a in range(20, 250, 52)
    )
    b += karl_steht(294, 234, 0.84, "zeigt")
    b += Gr(
        "translate(228 5)",
        P("M34 100Q32 84 66 84T98 100L94 110H38Z", "#fff", 4)
        + P("M36 108Q66 100 98 108Q96 118 66 114T36 108Z", "#22303b", 3.4)
        + stern_(66, 96, 7, GOLD, 2),
    )
    b += (
        L("M353 138L356 100", 8)
        + L("M353 138L356 100", 3.4, HOLZ)
        + ci(356, 78, 29, "#fff", 4.5)
        + ci(356, 78, 23, "#fff", 4.5, "#d8342a")
    )
    b += txt(356, 77, "DIN", 14) + txt(356, 90, "5008", 12.5)
    for x, z, g, f, hoch in (
        (40, "!", 100, SCHULROT, 4),
        (96, "?", 100, SCHULGRUEN, 4),
        (152, ",", 146, SCHULBLAU, 22),
        (206, "“", 124, GOLD, -52),
    ):
        b += figur_zeichen(x, 238, z, g, f, hoch)
    return b + augen(40, 157, 7, 15) + augen(98, 156, 7, 15) + augen(153, 187, 7, 15) + augen(206, 179, 7, 16)


@kachel("i13-5")
def _():
    b = W("#bcd8ec") + flocken(
        ((150, 84), (20, 120), (384, 60), (376, 140), (158, 130), (14, 172), (340, 58), (360, 160))
    )
    b += tanne_schnee(372, 218, 1.1) + boden_schnee(214)
    # Stand der SMV
    b += P("M172 236V122H324V236Z", "#e8c48f", 4.5) + P("M184 196V126H312V196Z", "#5b3a2c", 4)
    b += (
        '<clipPath id="bude"><path d="M186 70H310V195H186Z"/></clipPath><g clip-path="url(#bude)">'
        + sitzt(252, 228, 0.55, True, ("tuch",))
        + "</g>"
    )
    b += P("M164 194H332V208H164Z", HOLZ, 4.5) + L("M178 223H318", 3, "#b9834a")
    b += "".join(
        P(f"M{162 + i * 28.667:.1f} 104h28.667V115q-14.300 15-28.667 0Z", SCHULROT if i % 2 == 0 else "#fff", 3.6)
        for i in range(6)
    )
    b += P("M162 104L176 80H320L334 104Z", SCHULROT, 4.5) + "".join(
        P(f"M{190.67 + i * 57.33:.1f} 104L{200 + i * 48} 80h24L{219.33 + i * 57.33:.1f} 104Z", "#fff", 3.4)
        for i in range(3)
    )
    b += waffel(202, 194, 0.42) + tasse(296, 195, 0.52)
    # Tafel und Uhr
    b += L("M34 220V240M130 220V240", 7) + L("M34 220V240M130 220V240", 3, HOLZ)
    b += (
        r(18, 126, 128, 94, HOLZ, 5, 4.5)
        + r(26, 134, 112, 78, "#2f4a3f", 2, 3)
        + txt(82, 165, "2,50 €", 26, "#fff")
        + txt(82, 199, "16:00 Uhr", 20.5, GOLD)
    )
    return b + uhr(361, 98, 24, 4, 0)


@kachel("i13-6")
def _():
    b = W(HIMMEL) + wimpelkette(302, 44, 400, 30, 4, 9, 20) + boden_wiese(214)
    b += tabelle_(22, 88, (42, 52, 134), 4, 35, SCHULGRUEN, 4, {2: "#e6f4de"})
    for i, (a, k, s) in enumerate(
        (("Nr", "Kl.", "Stand"), ("1", "5a", "Dosen"), ("2", "6b", "Säcke"), ("3", "7c", "Torwand"))
    ):
        y, f = 112 + i * 35, "#fff" if i == 0 else "#111"
        b += txt(43, y, a, 19, f) + txt(90, y, k, 19, f) + txt(126 if i else 183, y, s, 19, f, anchor=0 if i else 0.5)
    b += dosen_(226, 155, 0.3) + ball(230, 211, 11)
    b += P("M218 190Q214 172 220 166H238Q244 172 240 190Z", "#d9b382", 3) + L("M219 169h20", 3)
    return b + karl_steht(322, 234, 0.92, "karte")


@kachel("i13-7")
def _():
    b = W(HIMMEL) + boden_wiese(216)
    b += tabelle_(20, 92, (70, 70, 88), 4, 34, SCHULGRUEN, 4, {2: "#ffe98a"}) + P(
        "M92.500 162.500H245.500V191.500H92.500Z", "#ffe98a", 0
    )
    b += P("M232 94H246V124H226Q234 116 228 109T232 94Z", "#fff", 0) + r(20, 92, 228, 136, "none", 0, 4)
    for x, t_ in ((55, "Uhr"), (125, "Tor"), (194, "Kasse")):
        b += txt(x, 116, t_, 19, "#fff")
    for y, t_ in ((150, "14:00"), (184, "15:00"), (218, "16:00")):
        b += txt(55, y, t_, 17)
    b += txt(168, 185, "Pause", 20) + "".join(zeile(x, y, 42) for x in (104, 180) for y in (143, 211))
    b += karl_steht(330, 234, 0.9, "zeigt", True)
    b += (
        farbrolle(238, 107, 0.72, -62)
        + P("M348 222V196H388V222Z", "#dfe5e8", 4)
        + f'<ellipse cx="368" cy="196" rx="20" ry="6" fill="{SCHULGRUEN}" stroke="#111" stroke-width="4"/>'
    )
    return b


def griffe(b, h, farbe="#fff"):
    """Rahmen mit den acht Anfassern wie bei einem angeklickten Bild"""
    return r(0, 0, b, h, "none", 0, 3) + "".join(
        ci(x, y, 6, farbe, 3) for x in (0, b / 2, b) for y in (0, h / 2, h) if not (x == b / 2 and y == h / 2)
    )


def schere(x, y, k=1, w=0):
    """Schere, (x, y) ist die Schraube"""
    b = P("M-3 3L-20-52Q-22-60-14-56L4-2Z", "#dfe5e8", 3.4) + P("M3 3L20-52Q22-60 14-56L-4-2Z", "#dfe5e8", 3.4)
    b += "".join(
        f'<ellipse cx="{s * 15}" cy="24" rx="10" ry="15" fill="none" stroke="#111" stroke-width="11" transform="rotate({-s * 18} {s * 15} 24)"/><ellipse cx="{s * 15}" cy="24" rx="10" ry="15" fill="none" stroke="#d8342a" stroke-width="4.6" transform="rotate({-s * 18} {s * 15} 24)"/>'
        for s in (-1, 1)
    )
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b + ci(0, 2, 3.4, "#111", 0))


@kachel("i13-8")
def _():
    b = W("#e2f3d8") + tischplatte(222, "#e2b77f")
    plakat = txt(82, 38, "Torwand", 29, SCHULGRUEN) + text(16, 56, 54, 7, 15, "#5a666c")
    b += blatt(20, 74, 164, 176, plakat, -4)
    szene = (
        f'<clipPath id="i138"><path d="M0 0H158V102H0Z"/></clipPath><g clip-path="url(#i138)">'
        + r(-5, -5, 170, 60, HIMMEL, 0, 0)
        + P("M-5 66Q80 54 165 66V110H-5Z", WIESE, 3.6)
        + torwand_(100, 88, 0.5)
        + ball(28, 62, 11)
        + L("M4 72L14 68M8 82L17 75", 3)
        + "</g>"
    )
    b += Gr("translate(98 126) rotate(5 79 51)", szene + griffe(158, 102)) + zeiger(250, 224, 0.62)
    return b + sitzt(324, 232, 0.62, True, ("tuch",)) + schere(284, 180, 0.6, -68)


@kachel("i13-9")
def _():
    b = W(HIMMEL) + boden_wiese(226)
    lage = lambda y, f, innen: Gr(f"matrix(1 -.16 .62 .5 {30} {y})", r(0, 0, 176, 116, f, 4, 4.500) + innen)
    b += lage(
        196, "#a9d977", "".join(r(18 + (i % 3) * 52, 16 + (i // 3) * 50, 34, 34, SCHULGRUEN, 2, 4) for i in range(6))
    )
    b += lage(158, "#ffffffcc", r(24, 24, 128, 68, SCHULBLAU, 2, 4.500))
    b += lage(120, "#ffffffaa", P(sternp(88, 58, 44, 20), GOLD, 4.500))
    b += karl_steht(332, 238, 0.88, "zeigt", True) + helm(332, 109, 0.78)
    return b


@kachel("i13-10")
def _():
    b = W("#e2f3d8") + tischplatte(224, "#e2b77f")
    for i, (x, w) in enumerate(((14, -6), (104, -2), (194, 2), (284, 6))):
        if i == 0:
            innen = txt(49, 32, "Fest!", 25, SCHULGRUEN) + ci(49, 74, 17, GOLD, 3.6)
            innen += "".join(
                L(
                    f"M{49 + 23 * math.cos(a):.0f} {74 + 23 * math.sin(a):.0f}L{49 + 30 * math.cos(a):.0f} {74 + 30 * math.sin(a):.0f}",
                    3.4,
                )
                for a in [j * math.pi / 4 for j in range(8)]
            )
        else:
            innen = (
                P("M0 0H98V24H0Z", SCHULGRUEN, 3.4)
                + txt(49, 17, "Sommerfest", 13.5, "#fff")
                + text(14, 40, 70, 4, 14, "#5a666c")
            )
            innen += P("M0 100H98V122H0Z", "#dff0d6", 3.4) + txt(49, 117, str(i + 1), 17)
        b += blatt(x, (120, 115, 115, 120)[i], 98, 122, innen, w)
    return b + frieda(196, 116, 0.42, False, ("tuch",))


@kachel("i13-11")
def _():
    b = W("#d3e6f0") + "".join(
        L(f"M-5 {y}H395", 2.4, "#aac6d6")
        + "".join(L(f"M{x + (22 if i % 2 else 0)} {y}v24", 2.4, "#aac6d6") for x in range(0, 395, 44))
        for i, y in enumerate(range(12, 222, 24))
    )
    b += P("M-5 222H395V256H-5Z", "#b9c2c7", 4.5)
    wirr = "".join(
        wort(x, y, z, g, n, f, 0.5, 5)
        for x, y, z, g, n, f in (
            (22, 42, "F", 40, "serif", "#e2447a"),
            (48, 34, "E", 34, "comic", "#8ed32b"),
            (74, 46, "S", 44, "sans", "#ff9a2e"),
            (98, 36, "T", 36, "serifkursiv", "#4fa8ef"),
        )
    )
    wirr += txt(60, 72, "!!!!!!", 26, "#d8342a", rot=-6) + "".join(
        L(f"M{x} {y}h{l}", 4.5, c)
        for x, y, l, c in (
            (12, 86, 50, "#e2447a"),
            (50, 98, 60, "#ffb000"),
            (22, 110, 40, "#8ed32b"),
            (60, 120, 46, "#b45be0"),
            (14, 130, 70, "#4fa8ef"),
        )
    )
    klar = (
        r(0, 0, 120, 58, SCHULBLAU, 3, 4)
        + sektglas(48, 50, 0.4, 14)
        + sektglas(72, 50, 0.4, -14)
        + wort(60, 88, "Fest", 32, "serif", "#111", 0.5)
        + zeile(26, 104, 68, SCHULBLAU, 7)
        + zeile(36, 120, 48)
    )
    b += blatt(18, 82, 120, 142, wirr, -7, "#fff59a", 4.5) + blatt(252, 74, 120, 142, klar, 0, "#fff", 4.5)
    b += "".join(P(f"M{x} {y}l16-4 3 12-16 4Z", "#ffe98a", 2.6) for x, y in ((14, 84), (118, 72))) + ci(
        312, 76, 5, "#d8342a", 3
    )
    b += karl_steht(196, 238, 0.86, "")
    b += txt(152, 104, "?", 34, "#d8342a", "#fff") + haken(370, 214, 1.7)
    return b


@kachel("i13-12")
def _():
    b = W("#dcecf4") + tischplatte(216, "#b9773f")
    # Scherenschnitt im ovalen Rahmen, wie man ihn 1830 an der Wand hatte
    b += Gr(
        "translate(12 -2)",
        '<ellipse cx="326" cy="112" rx="45" ry="56" fill="#e0a526" stroke="#111" stroke-width="4.5"/><ellipse cx="326" cy="112" rx="35" ry="46" fill="#fff8e6" stroke="#111" stroke-width="3.4"/>'
        + P(
            "M306 154Q304 140 316 136Q322 134 321 128Q314 128 311 124L312 119 308 117 311 112 305 107Q310 100 310 94Q304 78 322 76Q346 72 350 92Q352 106 344 118Q340 126 342 132Q352 136 352 150Q340 158 326 158T306 154Z",
            "#22303b",
            0,
        )
        + r(288, 174, 76, 21, "#e0a526", 3, 3.4)
        + txt(326, 190, "Büchner", 15.500),
    )
    seite = (
        txt(16, 36, "Er schrieb auch", 21, anchor=0)
        + txt(16, 68, "ein Lußtspiel.", 21, anchor=0)
        + L("M48 77q5-7 10 0t10 0 10 0 10 0 10 0 10 0 10 0 10 0 10 0", 4, "#e02418")
    )
    b += blatt(16, 122, 190, 116, seite + text(16, 94, 130, 1, 14), -4)
    return b + sitzt(240, 230, 0.56, True, ("tuch",)) + rotstift(154, 194, 0.72, 74)


@kachel("i13-13")
def _():
    b = W("#d3e6f0") + tischplatte(218, "#e2b77f")
    seite = (
        txt(68, 30, "Unser Fest", 21, SCHULBLAU) + zeile(34, 42, 68) + tabelle_(14, 54, (36, 72), 4, 18, SCHULBLAU, 3)
    )
    seite += "".join(
        zeile(58, 81 + i * 18, 44 - (i % 2) * 12) + zeile(21, 81 + i * 18, 20, "#5a666c") for i in range(3)
    )
    b += blatt(186, 74, 136, 130, seite, 0, "#fff", 4.5)
    b += (
        P("M148 174H360Q372 174 372 186V238H136V186Q136 174 148 174Z", "#7f93a0", 5)
        + P("M172 174H336V185H172Z", "#22303b", 4)
        + r(152, 196, 204, 30, "#a9bac4", 5, 4)
    )
    b += (
        ci(172, 211, 8, SCHULGRUEN, 3.4)
        + ci(196, 211, 8, GOLD, 3.4)
        + ci(220, 211, 8, SCHULROT, 3.4)
        + r(242, 203, 100, 16, "#cfeefc", 3, 3.2)
        + zeile(250, 211, 52, SCHULBLAU, 4)
    )
    b += L("M160 164q-12-10-4-24M350 160q14-8 8-26", 4) + funkel(350, 100, 12) + funkel(166, 118, 8)
    return b + sitzt(68, 240, 0.58, False, ("tuch",))


@kachel("i13-14")
def _():
    b = W("#24406b") + "".join(
        ci(x, y, 2, "#fff", 0)
        for x, y in (
            (20, 126),
            (232, 84),
            (120, 122),
            (196, 116),
            (300, 20),
            (372, 150),
            (384, 70),
            (10, 170),
            (222, 160),
        )
    )
    for x, y, q, c in ((156, 140, 24, GOLD), (368, 104, 20, "#8fd96f"), (22, 146, 15, "#7fc9e6")):
        b += "".join(
            L(
                f"M{x + q * 0.35 * math.cos(a):.0f} {y + q * 0.35 * math.sin(a):.0f}L{x + q * math.cos(a):.0f} {y + q * math.sin(a):.0f}",
                4,
                c,
            )
            for a in [j * math.pi / 5 for j in range(10)]
        )
    b += konfetti(26, 0, 112, 390, 205, 3)
    b += (
        r(12, 218, 366, 50, "#8a5a35", 3, 5)
        + "".join(P(f"M{16 + i * 40} 218v26h20v-26Z", SCHULE[i % 3], 0) for i in range(9))
        + r(12, 212, 366, 12, "#c98a4b", 2, 4.5)
    )
    seite = (
        txt(50, 28, "Fest", 24, SCHULBLAU)
        + '<svg x="10" y="36" width="80" height="34" viewBox="-156 -140 312 142" preserveAspectRatio="xMidYMax slice">'
        + r(-160, -145, 320, 150, HIMMEL, 0, 0)
        + schule_(0, 0)
        + "</svg>"
        + r(10, 36, 80, 34, "none", 0, 3)
        + tabelle_(12, 78, (22, 54), 3, 13, SCHULBLAU, 2.6)
    )
    b += Gr("translate(248 86)", r(-10, -10, 120, 142, "#e0a526", 5, 5) + r(0, 0, 100, 122, "#fff", 1, 3.4) + seite)
    b += P(sternp(352, 210, 25, 11.5), GOLD, 4.500)
    b += karl_steht(80, 216, 0.5, "zeigt") + doktorhut(80, 136, 0.6)
    return b + sitzt(190, 216, 0.42, False, ("tuch",)) + doktorhut(196, 151, 0.5, -4)


@kachel("i13")
def _():
    """Frieda nimmt die Aufträge an, Karl druckt sie"""
    b = W("#ffe3c2") + tischplatte(222, "#e2b77f")
    seite = (
        txt(57, 27, "Einladung", 19, SCHULROT)
        + text(13, 42, 88, 2, 11)
        + r(13, 62, 36, 28, HIMMEL, 2, 3)
        + P("M14 88L25 73 32 81 38 76 48 88Z", SCHULGRUEN, 2.2)
        + "".join(zeile(58, 67 + i * 11, 43 - (i == 2) * 15) for i in range(3))
    )
    b += blatt(150, 82, 114, 112, seite, 0, "#fff", 4.5)
    b += (
        P("M122 172H292Q302 172 302 182V236H112V182Q112 172 122 172Z", "#7f93a0", 5)
        + P("M140 172H274V182H140Z", "#22303b", 4)
        + r(124, 193, 166, 30, "#a9bac4", 5, 4)
        + "".join(ci(142 + i * 22, 208, 7, c, 3.2) for i, c in enumerate((SCHULGRUEN, GOLD, SCHULROT)))
        + r(206, 200, 72, 16, "#cfeefc", 3, 3.2)
        + zeile(213, 208, 38, SCHULBLAU, 4)
    )
    return b + aus_figuren("frieda-chefin", 62, 244, 0.7) + aus_figuren("karl-drucker", 325, 246, 0.72)


# ================= Bilder zum Einfügen in Word =================
FOTOS = {}


def foto(name, b, h, faktor=2, art="jpg"):
    """Zeichnung mit b mal h Punkten, gespeichert wird sie faktor-mal so groß"""

    def merke(f):
        FOTOS[name] = f, b, h, faktor, art
        return f

    return merke


def wolken(*K):
    return "".join(wolke(x, y, k) for x, y, k in K)


def traverse(x, y, b):
    """Gestell für die Scheinwerfer"""
    o = L(f"M{x} {y}h{b}M{x} {y + 24}h{b}", 8) + L(
        "".join(f"M{x + i * 24} {y + 24}l12-24 12 24" for i in range(int(b / 24))), 5
    )
    return (
        o
        + L(f"M{x} {y}h{b}M{x} {y + 24}h{b}", 3, "#c3ccd1")
        + L("".join(f"M{x + i * 24} {y + 24}l12-24 12 24" for i in range(int(b / 24))), 1.8, "#c3ccd1")
    )


def schlagzeug(x, y, k=1):
    """Schlagzeug von vorne, (x, y) ist die Mitte unten"""
    b = L("M-92 0L-74-104M92 0L74-104M-60 0L-72-34M60 0L72-34", 6) + L("M-92 0L-74-104M92 0L74-104", 2.4, "#c3ccd1")
    b += "".join(
        f'<ellipse cx="{s * 78}" cy="-106" rx="36" ry="8" fill="{GOLD}" stroke="#111" stroke-width="4.5" transform="rotate({s * -9} {s * 78} -106)"/>'
        for s in (-1, 1)
    )
    b += "".join(
        P(f"M{s * 34 - 26} -112H{s * 34 + 26}V-82H{s * 34 - 26}Z", SCHULROT, 4.5)
        + f'<ellipse cx="{s * 34}" cy="-112" rx="26" ry="7" fill="#fff" stroke="#111" stroke-width="4.5"/>'
        for s in (-1, 1)
    )
    b += (
        P("M-96-60H-46V-28H-96Z", SCHULROT, 4.5)
        + '<ellipse cx="-71" cy="-60" rx="25" ry="7" fill="#fff" stroke="#111" stroke-width="4.5"/>'
    )
    b += ci(6, -44, 44, SCHULROT, 5) + ci(6, -44, 34, "#fff", 4)
    b += "".join(
        txt(-12 + i * 18, -35, z, 25, c)
        for i, (z, c) in enumerate((("G", SCHULGRUEN), ("B", SCHULBLAU), ("R", SCHULROT)))
    )
    return an(x, y, k, b)


@foto("buehne", 800, 500)
def _():
    b = r(-5, -5, 810, 510, "#2b3a67", 0, 0) + P("M40 60H760V400H40Z", "#38508c", 0)
    b += "".join(
        P(f"M{a} 60Q{a + 18} 230 {a} 400H{a + 40}Q{a + 58} 230 {a + 40} 60Z", "#324780", 0) for a in range(44, 760, 80)
    )
    b += traverse(20, 34, 760)
    F = ("#7be05a", "#59c4f5", "#ff7b6b", "#ffd84a", "#59c4f5", "#7be05a")
    for i, (a, w) in enumerate(((110, -22), (226, -12), (342, -4), (458, 4), (574, 12), (690, 22))):
        b += scheinwerfer(a, 78, w, F[i], 330, 74)
    b += (
        P("M-5 398H805V452H-5Z", "#c98a4b", 6) + L("M-5 424H805", 3, "#a86a2c") + P("M-5 450H805V505H-5Z", "#5b3a2c", 6)
    )
    b += lautsprecher_(78, 404, 2.3) + lautsprecher_(722, 404, 2.3)
    b += sitzt(512, 350, 0.96, True, ("tuch",)) + schlagzeug(470, 410, 1.22)
    b += L("M462 236L424 276M560 244L586 276", 7.5) + L("M462 236L424 276M560 244L586 276", 3, "#e8c48f")
    b += karl_steht(248, 420, 1.42, "mikro")
    b += "".join(note(x, y, g / 40, "#fff") for x, y, g in ((330, 190, 44), (372, 150, 34), (150, 176, 38)))
    haut = (KF, "#f4c39a", FELL, "#8a5a3c", "#e0ac7a", "#f4c39a", "#c98a5a")
    b += "".join(ci(14 + i * 52, 496 + (i * 7) % 11, 25, haut[(i * 3) % 7], 5) for i in range(16))
    return b


def note(x, y, k=1, farbe="#111"):
    """Note"""
    return an(
        x,
        y,
        k,
        f'<ellipse cx="-6" cy="0" rx="8" ry="6" fill="{farbe}" transform="rotate(-18 -6 0)"/><ellipse cx="22" cy="-5" rx="8" ry="6" fill="{farbe}" transform="rotate(-18 22 -5)"/>'
        + L("M1-1V-32L29-37V-6", 4, farbe)
        + L("M1-30L29-35", 8, farbe),
    )


@foto("torwand", 800, 500)
def _():
    b = r(-5, -5, 810, 510, HIMMEL, 0, 0) + wolken((420, 130, 0.9), (700, 96, 0.7))
    b += (
        schule_(168, 300, 1.02)
        + baum(356, 306, 1.6)
        + baum(764, 304, 2.1, "#4f9e45", "#69b455")
        + baum(6, 306, 1.8, "#4f9e45", "#69b455")
    )
    b += wimpelkette(-10, 24, 410, 20, 9, 26, 34, w=4.5) + wimpelkette(400, 20, 815, 30, 9, 26, 34, w=4.5)
    b += P("M-10 300Q200 280 420 296T810 288V510H-10Z", WIESE, 6) + P(
        "M-10 420Q240 390 480 410T810 400V510H-10Z", "#98cc62", 0
    )
    b += torwand_(536, 440, 2.05) + sitzt(610, 168, 0.5, True, ("tuch",))
    b += ball(238, 334, 40) + L("M84 398L170 362M64 356L164 332M106 432L186 392", 8)
    b += "".join(
        L(f"M{x} {y}l6-14M{x + 9} {y}l-1-13", 4, "#4f8a3a")
        for x, y in ((60, 470), (190, 482), (330, 462), (720, 474), (400, 488))
    )
    return b


@foto("dosen", 800, 500)
def _():
    b = r(-5, -5, 810, 510, "#fff1d6", 0, 0) + "".join(
        P(f"M{a} -5h40v340h-40Z", "#ffe3b3", 0) for a in range(20, 800, 80)
    )
    b += sitzt(640, 350, 0.95, True, ("tuch",))
    b += (
        P("M70 330H730V505H70Z", "#d8342a", 6)
        + "".join(P(f"M{a} 336h40v170h-40Z", "#fff", 0) for a in range(110, 720, 80))
        + P("M70 330H730V505H70Z", "none", 6)
        + r(50, 314, 700, 32, HOLZ, 6, 6)
    )
    b += dosen_(400, 316, 1.3, 4) + ball(150, 176, 30) + L("M20 252L96 210M6 214L86 184M44 280L112 232", 8)
    b += "".join(
        P(
            f"M{-10 + i * 82} 40H{72 + i * 82}V66Q{31 + i * 82} 100 {-10 + i * 82} 66Z",
            SCHULROT if i % 2 == 0 else "#fff",
            5,
        )
        for i in range(10)
    ) + P("M-10 -5H810V42H-10Z", SCHULROT, 6)
    b += "".join(P(f"M{72 + i * 164} -5h82v45h-82Z", "#fff", 5) for i in range(5))
    b += funkel(520, 168, 20) + funkel(290, 190, 15) + funkel(478, 126, 13)
    return b


@foto("glaeser", 800, 500)
def _():
    S = "".join(
        P(
            f"M400 210L{400 + 900 * math.cos(a):.0f} {210 + 900 * math.sin(a):.0f}L{400 + 900 * math.cos(a + 0.13):.0f} {210 + 900 * math.sin(a + 0.13):.0f}Z",
            "#2f93bb",
            0,
        )
        for a in [i * math.pi / 12 for i in range(24)]
    )
    b = (
        r(-5, -5, 810, 510, SCHULBLAU, 0, 0)
        + S
        + konfetti(60, 10, 10, 790, 480, 7, ("#ff7b6b", "#7be05a", GOLD, "#fff", "#8ed6f8"), 15)
    )
    b += sektglas(286, 474, 3.4, 15) + sektglas(514, 474, 3.4, -15)
    b += "".join(
        L(
            f"M{400 + 34 * math.cos(a):.0f} {86 + 30 * math.sin(a):.0f}L{400 + 66 * math.cos(a):.0f} {86 + 58 * math.sin(a):.0f}",
            9,
            GOLD,
        )
        for a in [-math.pi / 2 + j * 0.62 for j in range(-2, 3)]
    )
    b += "".join(ci(x, y, q, "#ffd873", 4) for x, y, q in ((356, 60, 9), (446, 52, 11), (380, 30, 7), (424, 24, 6)))
    b += doktorhut(116, 452, 2.1, -8) + doktorhut(690, 452, 2.1, 8)
    return b


@foto("wimpel", 1200, 230, 2, "png")
def _():
    o, n = L("M4 16Q600 96 1196 16", 9) + L("M4 16Q600 96 1196 16", 3.6, "#e8c48f"), 11
    pkt = lambda t: (
        (1 - t) ** 2 * 4 + 2 * t * (1 - t) * 600 + t * t * 1196,
        (1 - t) ** 2 * 16 + 2 * t * (1 - t) * 96 + t * t * 16,
    )
    for i in range(n):
        (x1, y1), (x2, y2) = pkt((i + 0.09) / n), pkt((i + 0.91) / n)
        w = math.atan2(y2 - y1, x2 - x1)
        mx, my = (x1 + x2) / 2 - 128 * math.sin(w), (y1 + y2) / 2 + 128 * math.cos(w)
        d = f"M{x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}L{mx:.1f} {my:.1f}Z"
        c = (SCHULGRUEN, SCHULBLAU, SCHULROT)[i % 3]
        o += P(d, c, 7) + f'<clipPath id="wk{i}"><path d="{d}"/></clipPath><g clip-path="url(#wk{i})">'
        if i % 3 == 0:
            o += "".join(
                ci(x1 + 12 + a * 25 + (j % 2) * 12, y1 + 22 + j * 27, 7, "#fff", 0) for a in range(4) for j in range(5)
            )
        elif i % 3 == 1:
            o += "".join(L(f"M{x1 - 20} {y1 + 26 + j * 30}L{x2 + 20} {y2 + 26 + j * 30}", 9, "#fff") for j in range(5))
        else:
            o += P(
                sternp(
                    (x1 + x2) / 2 + (mx - (x1 + x2) / 2) * 0.32, (y1 + y2) / 2 + (my - (y1 + y2) / 2) * 0.32, 25, 11
                ),
                "#fff",
                0,
            )
        o += "</g>" + P(d, "none", 7)
    return o


@foto("schule", 714, 446, 1600 / 714)
def _():
    """Ausschnitt aus der Zeichnung auf der Titelseite"""
    s = open("index.html", encoding="utf-8").read()
    a = s.index(">", s.index('<svg class="schule"')) + 1
    innen = s[a : s.index("</svg>", a)].replace('href="bilder/', f'href="file://{SEITE}bilder/')
    return f'<rect width="714" height="446" fill="#fff"/><g transform="translate(-319 0)">{innen}</g>'


def fotos(namen):
    """Zeichnungen als JPG oder PNG speichern, dazu zwei Bilder zum Üben"""
    import os

    from PIL import Image, ImageDraw, ImageFont
    from playwright.sync_api import sync_playwright

    if not namen:
        return
    with sync_playwright() as p:
        br = p.chromium.launch(
            executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--allow-file-access-from-files"]
        )
        for n in namen:
            f, b, h, faktor, art = FOTOS[n]
            s = br.new_page(viewport={"width": b, "height": h}, device_scale_factor=faktor)
            html = Path("/tmp/bild-1-3.html")
            html.write_text(
                f"<!doctype html><meta charset=utf-8><style>@font-face{{font-family:Poppins;font-weight:700;src:url(file://{SEITE}schriften/poppins-fett.woff)}}*{{margin:0}}svg{{display:block}}</style>"
                f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {b} {h}" width="{b}" height="{h}"><g stroke-linecap="round" stroke-linejoin="round">{f()}</g></svg>',
                "utf-8",
            )
            s.goto(f"file://{html}")
            s.wait_for_timeout(300)
            roh = "/tmp/bild-1-3.png"
            s.screenshot(path=roh, omit_background=art == "png")
            s.close()
            bild = Image.open(roh)
            if art == "png":
                bild.quantize(128, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).save(
                    STUDIO / f"{n}.png", optimize=True
                )
            else:
                bild.convert("RGB").resize((1600, 1000), Image.LANCZOS).save(
                    STUDIO / f"{n}.jpg", quality=88, subsampling=0, optimize=True, progressive=True
                )
            print(n, bild.size, os.path.getsize(STUDIO / f"{n}.{art}") // 1024, "kB")
        br.close()
    if "torwand" in namen:  # zum Zuschneiden: grauer Rand
        t = Image.open(STUDIO / "torwand.jpg").convert("RGB").resize((1200, 750), Image.LANCZOS)
        g = Image.new("RGB", (1440, 1020), "#6b7278")
        g.paste(t, (120, 135))
        schrift = ImageFont.truetype("/usr/share/fonts/truetype/liberation/LiberationMono-Bold.ttf", 40)
        ImageDraw.Draw(g).text((1155, 950), "BILD 0817", "#f0a53c", schrift)
        g.save(STUDIO / "torwand-mit-rand.jpg", quality=88, subsampling=0, optimize=True, progressive=True)
    if "glaeser" in namen:  # zum Austauschen: viel zu wenige Bildpunkte
        g = Image.open(STUDIO / "glaeser.jpg").convert("RGB").resize((100, 62), Image.LANCZOS)
        g.resize((640, 400), Image.NEAREST).save(STUDIO / "glaeser-pixel.jpg", quality=80)


# ================= Bilder zu den Erklärungen =================
ZEICHNUNGEN = {}


def zeichnung(name, b, h):
    def merke(f):
        ZEICHNUNGEN[name] = f, b, h
        return f

    return merke


GELB, HELLBLAU, HELLGRUEN, HELLROT = "#ffe14d", "#bfe4f8", "#cdebb8", "#fbd0ca"


def schild(x, y, text, farbe=GELB, g=21, anker=0.5, w=4):
    """Kleines Schild mit Rand, (x, y) ist die Mitte"""
    b = sum(G[C[ord(z)]].width for z in text) * g / U + 24
    x0 = x - b * anker
    return r(round(x0, 1), y - 18, round(b, 1), 36, farbe, 9, w) + txt(round(x0 + b / 2, 1), y + g * 0.35, text, g)


@zeichnung("objektkarte", 768, 430)
def _():
    b = "".join(L(f"M14 {y}H318", 3, GRAU, 'stroke-dasharray="9 9"') for y in (106, 330))
    b += wort(166, 330, "E", 332, "serif", SCHULROT, 0.5, 12)
    b += pfeil(312, 216, 366, 160, GOLD, 7, 14)
    b += P("M374 112V60Q374 34 400 34H728Q754 34 754 60V112Z", GELB, 5) + P(
        "M374 112H754V356Q754 382 728 382H400Q374 382 374 356Z", "#fff", 5
    )
    b += txt(564, 84, "Zeichen „E“", 31)
    for i, (a, w) in enumerate(
        (("Schriftart", "Georgia"), ("Schriftgröße", "48 Punkt"), ("Schriftfarbe", "Rot"), ("Schriftschnitt", "fett"))
    ):
        y = 158 + i * 60
        b += txt(394, y, a, 24, anchor=0) + txt(577, y, "=", 24) + txt(598, y, w, 24, SCHULROT, anchor=0)
    return b + schild(468, 408, "Attribut", HELLBLAU) + schild(652, 408, "Wert", HELLROT)


def getippt(x, y, text, name="normal", g=26, farbe="#111", ende=True, mitte=False, marke=SCHULBLAU):
    """Zeile wie in Word, wenn alle Zeichen eingeblendet sind: Punkte für Leerzeichen, ¶ am Ende"""
    if mitte:
        x -= (breite(text, g, name) + 16) / 2
    o = ""
    for i, w in enumerate(text.split(" ")):
        if i:
            o += ci(round(x + 3.4, 1), y - 7, 2.6, marke, 0)
            x += breite(" ", g, name)
        o += wort(x, y, w, g, name, farbe)
        x += breite(w, g, name)
    return o + (wort(x + 6, y, "¶", g, "sans", marke) if ende else "")


@zeichnung("absatzmarken", 720, 440)
def _():
    b = r(3, 3, 714, 434, "#fff", 10, 5) + getippt(
        360, 66, "Basteltag für den Weihnachtsbazar", "sans", 31, SCHULROT, mitte=True
    )
    b += r(34, 154, 664, 116, "#fff6cf", 8, 0)
    b += getippt(48, 128, "Liebe Eltern,") + getippt(
        48, 184, "am Dienstag, 30. November, basteln alle 5. Klassen für den", ende=False
    )
    b += getippt(48, 220, "Weihnachtsbazar. Damit viele schöne Geschenke", ende=False) + getippt(
        48, 256, "entstehen, brauchen wir Material von zu Hause."
    )
    b += getippt(48, 322, "Viele Grüße") + getippt(48, 376, "Ihre Klasse 5b")
    b += r(440, 292, 258, 126, "#fff", 10, 4)
    for i, t_ in enumerate(("Absatzmarke", "Leerzeichen", "ein Absatz")):
        b += txt(500, 325 + i * 37, t_, 22, anchor=0)
    return (
        b
        + wort(462, 326, "¶", 28, "sans", SCHULBLAU)
        + ci(471, 354, 4.4, SCHULBLAU, 0)
        + r(456, 379, 32, 24, "#fff0a8", 4, 3)
    )


@zeichnung("tabelle", 730, 430)
def _():
    x0, y0, h, sp = 146, 88, 64, (90, 110, 200, 164)
    Z = [
        ("Stand", "Klasse", "Angebot", "Ort"),
        ("1", "5a", "Dosenwerfen", "Pausenhof"),
        ("2", "6b", "Sackhüpfen", "Wiese"),
        ("3", "7c", "Torwand", "Wiese"),
    ]
    b = (
        r(x0, y0, 564, h * 4, "#fff", 0, 0)
        + r(x0 + 200, y0, 200, h * 4, HELLBLAU, 0, 0)
        + r(x0, y0 + 2 * h, 564, h, HELLGRUEN, 0, 0)
        + r(x0 + 200, y0 + 2 * h, 200, h, GELB, 0, 0)
    )
    b += (
        "".join(L(f"M{x0} {y0 + i * h}h564", 4) for i in range(1, 4))
        + "".join(L(f"M{x0 + a} {y0}v{h * 4}", 4) for a in (90, 200, 400))
        + r(x0, y0, 564, h * 4, "none", 0, 6)
    )
    for i, zeile_ in enumerate(Z):
        x = x0
        for j, w in enumerate(zeile_):
            b += wort(x + 14, y0 + i * h + 41, w, 27, "sans" if i == 0 else "normal")
            x += sp[j]
    b += schild(62, y0 + 2.5 * h, "Zeile", HELLGRUEN, 24) + pfeil(112, y0 + 2.5 * h, 138, y0 + 2.5 * h, SCHULGRUEN, 7)
    b += schild(x0 + 300, 26, "Spalte", HELLBLAU, 24) + pfeil(x0 + 300, 48, x0 + 300, 78, SCHULBLAU, 7)
    return b + schild(x0 + 300, 402, "Zelle", GELB, 24) + pfeil(x0 + 366, 396, x0 + 382, y0 + 3 * h - 14, GOLD, 7, 20)


@zeichnung("formen", 720, 420)
def _():
    F = (
        ("Rechteck", r(-76, -43, 152, 86, SCHULBLAU, 0, 6)),
        ("Quadrat", Gr("translate(-47 -47)", r(0, 0, 94, 94, SCHULGRUEN, 0, 6) + griffe(94, 94))),
        ("Kreis", ci(0, 0, 52, "#d8342a", 6)),
        ("Stern", P(sternp(0, 4, 60, 27), GOLD, 6)),
        ("Kreuz", P("M-17-52H17V-17H52V17H17V52H-17V17H-52V-17H-17Z", "#d8342a", 6)),
        ("Pfeil", P("M0-56L46-8H21V52H-21V-8H-46Z", "#ff9a2e", 6)),
    )
    return "".join(
        an(120 + (i % 3) * 240, 82 + (i // 3) * 214, 1, f) + txt(120 + (i % 3) * 240, 174 + (i // 3) * 214, n, 26)
        for i, (n, f) in enumerate(F)
    )


def welle(x, y, b, farbe="#e02418"):
    n = round(b / 10)
    return P(f"M{x:.1f} {y}" + "".join(f"q2.5 {-4 if i % 2 else 4} 5 0" for i in range(n * 2)), "none", 3.4, farbe)


@zeichnung("korrektur", 720, 440)
def _():
    b, g = r(3, 3, 714, 434, "#fff", 10, 5), 28

    def satz(x, y, teile):
        o = ""
        for w, art in teile:
            n = breite(w, g, "normal")
            o += wort(x, y, w, g, "normal")
            if art == "rot":
                o += welle(x, y + 8, n)
            if art == "blau":
                o += L(f"M{x:.1f} {y + 7}h{n:.1f}M{x:.1f} {y + 13}h{n:.1f}", 3, "#1d6fd1")
            x += n
        return o

    b += satz(40, 62, (("Zum Sommerfest bauten fast alle ", ""), ("Klasen", "rot"), (" einen Stand auf.", "")))
    b += satz(40, 336, (("Am Torwandstand ", ""), ("bildeten sich", "blau"), (" eine lange Schlange.", "")))
    x, y = 392, 88
    b += (
        r(x, y, 296, 196, "#fff", 8, 5)
        + P(
            f"M{x + 2} {y + 50}V{y + 10}Q{x + 2} {y + 2} {x + 10} {y + 2}H{x + 286}Q{x + 294} {y + 2} {x + 294} {y + 10}V{y + 50}Z",
            GELB,
            0,
        )
        + L(f"M{x} {y + 51}h296M{x} {y + 103}h296", 3)
    )
    for i, (t_, a) in enumerate(
        (("Klassen", 35), ("Kassen", 86), ("Alle ignorieren", 137), ("Zum Wörterbuch hinzufügen", 178))
    ):
        b += wort(x + 20, y + a, t_, 26 if i < 2 else 22, "sans" if i < 2 else "normal")
    b += zeiger(x + 200, y + 26, 0.95)
    b += welle(42, 402, 40) + txt(94, 402, "Wort unbekannt", 22, anchor=0)
    return b + L("M384 393h40M384 399h40", 3, "#1d6fd1") + txt(436, 402, "Grammatik prüfen", 22, anchor=0)


# ================= Figuren für den Schaukasten =================
@zeichnung("karl", 150, 190)
def _():
    return karl_steht(62, 184, 1, "zeigt")


@zeichnung("frieda", 176, 206)
def _():
    return sitzt(88, 200, 0.9, True, ("tuch",))


@zeichnung("fertig", 260, 170)
def _():
    """Für die Urkunde"""
    b = konfetti(22, 6, 4, 254, 70, 11) + karl_steht(74, 164, 0.72, "zeigt") + doktorhut(74, 48, 0.86)
    return b + sitzt(196, 164, 0.6, True, ("tuch",)) + doktorhut(188, 72, 0.7, 4) + P(sternp(134, 60, 25, 11), GOLD, 4)


def main():
    import os

    os.chdir(SEITE)
    for name, f in KACHELN.items():
        if not nur or name in nur:
            save(name, rund(f()))
    for name, (f, b, h) in ZEICHNUNGEN.items():
        if not nur or name in nur:
            (STUDIO / f"{name}.svg").write_text(
                rund(
                    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {b} {h}"><g stroke-linecap="round" stroke-linejoin="round">{f()}</g></svg>\n'
                ),
                "utf-8",
            )
    fotos([n for n in FOTOS if not nur or n in nur])


if __name__ == "__main__":
    main()

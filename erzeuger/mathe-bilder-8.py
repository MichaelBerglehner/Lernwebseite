"""Bilder für Mathematik, Klasse 8 II/III, Dreiecke und Vierecke: eine Bühne für das Schulfest.

Aufruf im Ordner der Webseite: python3 erzeuger/mathe-bilder-8.py                 alle
                               python3 erzeuger/mathe-bilder-8.py funk dv-1       nur diese Bilder

Ergebnis: bilder/mathe/buehne/*.svg
Kleine Bilder neben den Sprechblasen: funk, licht, plan, richtig, konfetti. Titelbilder der Kacheln: dv-1 bis dv-14.
Das Bild des ganzen Lernbereichs heißt dv8 und liegt eine Ebene höher: bilder/mathe/dv8.svg
Die kurzen Namen (P, L, ci …) kommen aus mathe-figuren.py. Die Überschrift einer Kachel verdeckt den oberen Teil des Bildes,
Wichtiges steht deshalb unten.
"""

# ruff: noqa: F821 (viele Namen kommen erst beim Laden von mathe-figuren.py dazu)
import importlib.util
import math
import random
import sys
from pathlib import Path

_s = importlib.util.spec_from_file_location("figuren", Path(__file__).with_name("mathe-figuren.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("__")})

ORDNER = Path("bilder/mathe/buehne")
BILDER = {}

NACHT, NACHT_H, GELB, ORANGE = "#1d2c44", "#31476b", "#ffd95e", "#ff9a2e"
ROT, GRUEN, BLAU, LILA = "#e8483b", "#58b04a", "#3f9fd6", "#9a6bd1"
STAHL, STAHL_D, HOLZ, HOLZ_D = "#d5dde1", "#8b979d", "#d9a066", "#a5713c"


def bild(name, b, h):
    def tu(f):
        BILDER[name] = (f, b, h)
        return f

    return tu


def txt(x, y, t, g=24, farbe=INK, anker="middle", extra=""):
    return f'<text x="{x}" y="{y}" font-family="Poppins,Verdana,sans-serif" font-weight="700" font-size="{g}" text-anchor="{anker}" fill="{farbe}"{extra}>{t}</text>'


def fl(d, farbe, extra=""):
    return f'<path d="{d}" fill="{farbe}"{extra}/>'


# ================= Kleine Bilder neben den Sprechblasen =================
def funkgeraet():
    s = L("M52 42V8", 9) + L("M52 40V10", 4, STAHL_D)
    s += r(16, 34, 52, 82, BLAU, 4.4, 10)
    s += r(24, 42, 36, 20, "#d9f3c8", 3.4, 4) + txt(42, 57, "1", 15)
    for y in (74, 82, 90):
        s += L(f"M29 {y}H55", 3.6)
    s += ci(32, 104, 4.6, ROT, 2.8) + ci(52, 104, 4.6, GELB, 2.8)
    for k in (1, 2, 3):
        s += L(f"M{74 + k * 9} {48 - k * 9}Q{84 + k * 13} 50 {74 + k * 9} {52 + k * 9}", 4.4)
    return s


@bild("funk", 130, 124)
def _():
    return funkgeraet()


def strahler(farbe):
    s = fl("M44 52L6 122H118L78 46Z", farbe, ' opacity=".8"')
    s += L("M60 4V18", 7) + L("M30 5H92", 8) + L("M30 5H92", 3, STAHL)
    s += Gr("rotate(8 60 34)", P("M40 20H82L90 50H32Z", "#3b4754") + L("M46 28H77M43 38H80", 3, "#6d7b88") + ell(61, 51, 29, 7, GELB))
    return s


@bild("licht", 126, 124)
def _():
    return strahler("#ffe98a")


@bild("richtig", 126, 124)
def _():
    return strahler("#c9efb4") + ci(62, 92, 23, "#fff", 4) + L("M51 92L59 101L75 82", 7, GRUEN)


@bild("plan", 112, 124)
def _():
    s = r(14, 16, 84, 102, HOLZ, 4.4, 8) + r(23, 28, 66, 82, "#fff", 3.4, 3)
    s += r(38, 8, 36, 18, STAHL, 4, 5)
    s += P("M34 84L78 84L62 44Z", "#fff0b3", 3.6) + L("M44 84A10 10 0 0 0 40 76", 3, ROT)
    s += L("M34 96H78", 3, STAHL_D)
    return s


@bild("konfetti", 170, 170)
def _():
    z = random.Random(8)
    s = P("M22 156L52 96L94 132Z", ROT, 5) + L("M34 134L46 145M43 115L70 141", 4, "#fff")
    s += Gr("rotate(40 73 114)", ell(73, 114, 29, 10, "#a5140d"))
    for _n in range(30):
        w = math.radians(z.uniform(8, 84))
        d = z.uniform(44, 98)
        x, y = 72 + d * math.cos(w), 112 - d * math.sin(w)
        f = z.choice([GELB, BLAU, GRUEN, LILA, ORANGE, ROT])
        if z.random() < 0.4:
            s += ci(round(x), round(y), 4.6, f, 2.4)
        else:
            s += Gr(f"translate({x:.0f} {y:.0f}) rotate({z.randint(0, 90)})", r(-5, -4, 10, 8, f, 2.4, 1))
    s += L("M84 84Q92 58 116 62T140 34M96 108Q122 104 126 120T156 112", 4.4, BLAU)
    return s


# ================= Teile der Bühne =================
def traverse(x0, y0, x1, y1, b=26, n=8, sw=3.4, f=STAHL):
    """Gittertraverse von (x0, y0) nach (x1, y1): zwei Rohre, dazwischen lauter Dreiecke"""
    lg = math.hypot(x1 - x0, y1 - y0)
    w = math.degrees(math.atan2(y1 - y0, x1 - x0))
    z = "".join(f"L{(i + 1) * lg / n:.1f} {b / 2 * (1 if i % 2 else -1):.1f}" for i in range(n - 1))
    s = L(f"M0 {b / 2}{z}L{lg:.1f} {b / 2 * (1 if n % 2 == 0 else -1):.1f}", sw + 3) + L(f"M0 {b / 2}{z}L{lg:.1f} {b / 2 * (1 if n % 2 == 0 else -1):.1f}", sw - 0.6, f)
    for y in (-b / 2, b / 2):
        s += L(f"M0 {y}H{lg:.1f}", sw + 5) + L(f"M0 {y}H{lg:.1f}", sw, f)
    return Gr(f"translate({x0} {y0}) rotate({w:.2f})", s)


def box(x, y, b=70, h=54, k=1.0):
    """Lautsprecherbox, der Punkt ist links unten"""
    s = r(0, -h, b, h, "#2f3a45", 4, 5)
    s += ci(b * 0.34, -h / 2, h * 0.3, "#57636f", 3.4) + ci(b * 0.34, -h / 2, h * 0.11, INK, 0)
    s += ci(b * 0.76, -h * 0.68, h * 0.13, "#57636f", 3) + ci(b * 0.76, -h * 0.3, h * 0.17, "#57636f", 3)
    return an(x, y, k, s)


def scheinwerfer(x, y, w, farbe="#3b4754", k=1.0):
    """Scheinwerfer an einer Stange, der Punkt ist die Aufhängung, w dreht ihn"""
    s = L("M0 0V16", 6) + Gr(f"rotate({w} 0 20)", P("M-15 14H15L20 46H-20Z", farbe, 4) + ell(0, 47, 19, 5.5, GELB, 3.4))
    return an(x, y, k, s)


def kamera(x, y, k=1.0, spiegeln=False):
    s = r(-20, -13, 40, 27, INK, 2, 5) + P("M20 -7L38 -15V16L20 8Z", "#3b4754", 3.4) + ci(-6, 0, 7, ROT, 3) + r(-14, -25, 22, 12, "#3b4754", 3, 3)
    return Gr(f"translate({x} {y}) scale({-k if spiegeln else k} {k})", s)


def mensch(x, y, hemd, hose="#2b4a75", haut="#f0c29b", haar="#5b3a1c", k=1.0, arme="unten"):
    """Person ohne Gesicht, steht mit den Füßen auf dem Punkt"""
    s = rohr("M-9 -40V-4", hose, 15) + rohr("M9 -40V-4", hose, 15)
    A = {
        "unten": ("M-15 -78L-24 -48", "M15 -78L24 -48"),
        "hoch": ("M-15 -80L-30 -108", "M15 -80L30 -108"),
        "vor": ("M-15 -78L-22 -56L2 -58", "M15 -78L24 -58L6 -62"),
        "funk": ("M-15 -78L-24 -48", "M15 -78L27 -66L17 -92"),
    }[arme]
    s += rohr(A[0], haut, 12) + P("M-18 -84Q0 -92 18 -84L16 -36H-16Z", hemd, 4) + rohr(A[1], haut, 12)
    s += ci(0, -104, 16, haut, 4) + P("M-16 -106C-18 -126 18 -126 16 -106C8 -114 -8 -114 -16 -106Z", haar, 3.6)
    return an(x, y, k, s)


def drachen(x, y, w, f1, f2, k=1.0):
    s = P("M0 -46L30 -10L0 62L-30 -10Z", f1, 4) + fl("M0 -46L30 -10H0Z", f2) + fl("M0 62L-30 -10H0Z", f2)
    s += L("M0 -46V62M-30 -10H30", 3) + P("M0 -46L30 -10L0 62L-30 -10Z", "none", 4)
    s += L("M0 62Q16 84 -2 104T4 146", 3.4) + P("M-8 88L8 98V86L-8 98Z", ROT, 2.4) + P("M-8 122L8 132V120L-8 132Z", GELB, 2.4)
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", s)


def wimpel(x0, y0, x1, y1, n, haengt=40):
    F = [ROT, GELB, BLAU, GRUEN, ORANGE, LILA]
    q = lambda t: ((1 - t) ** 2 * x0 + 2 * t * (1 - t) * (x0 + x1) / 2 + t * t * x1, (1 - t) ** 2 * y0 + 2 * t * (1 - t) * ((y0 + y1) / 2 + haengt) + t * t * y1)
    s = ""
    for i in range(n):
        (ax, ay), (bx, by) = q((i + 0.12) / n), q((i + 0.88) / n)
        mx, my = (ax + bx) / 2, (ay + by) / 2
        s += P(f"M{ax:.1f} {ay:.1f}L{bx:.1f} {by:.1f}L{mx:.1f} {my + abs(bx - ax) * 1.15:.1f}Z", F[i % 6], 3)
    return s + L(f"M{x0} {y0}Q{(x0 + x1) / 2} {(y0 + y1) / 2 + haengt} {x1} {y1}", 3.4)


def winkelfeld(x, y, R, von, bis, f=GELB, sw=3.4):
    a, b = (math.radians(w) for w in (von, bis))
    return P(f"M{x} {y}L{x + R * math.cos(a):.1f} {y - R * math.sin(a):.1f}A{R} {R} 0 0 0 {x + R * math.cos(b):.1f} {y - R * math.sin(b):.1f}Z", f, sw)


def schere(x, y, b, h, n=3, f=ROT, korb=True):
    """Scherenbühne, der Punkt ist unten in der Mitte"""
    s = r(x - b / 2 - 8, y - 20, b + 16, 20, "#3b4754", 4, 5) + ci(x - b / 2 + 6, y, 9, INK, 0) + ci(x + b / 2 - 6, y, 9, INK, 0)
    hh = h / n
    for i in range(n):
        u, o = y - 20 - i * hh, y - 20 - (i + 1) * hh
        for p, q in ((-1, 1), (1, -1)):
            s += L(f"M{x + p * b / 2} {u:.1f}L{x + q * b / 2} {o:.1f}", 11) + L(f"M{x + p * b / 2} {u:.1f}L{x + q * b / 2} {o:.1f}", 5, f)
        s += ci(x, (u + o) / 2, 4.6, "#fff", 2.6)
    if korb:
        o = y - 20 - h
        s += r(x - b / 2 - 12, o - 9, b + 24, 10, STAHL_D, 4, 3) + L(f"M{x - b / 2 - 8} {o - 9}V{o - 50}H{x + b / 2 + 8}V{o - 9}M{x - b / 2 - 8} {o - 30}H{x + b / 2 + 8}", 4.4)
    return s


def teil(n):
    """Ein Teil der Bühne für die Übersicht, alle haben dieselbe Zeichenfläche 1200 x 470"""

    def tu(f):
        BILDER[f"teil-{n}"] = (f, 1200, 470)
        return f

    return tu


@teil(0)
def _():
    z = random.Random(5)
    s = "".join(f'<rect y="{y}" width="1200" height="{h + 1}" fill="{f}"/>' for y, h, f in ((0, 120, "#3d4f86"), (120, 90, "#5b6aa3"), (210, 70, "#8a83b8"), (280, 60, "#d69aa8"), (340, 60, "#f6b98a")))
    s += "".join(f'<circle cx="{z.randint(10, 1190)}" cy="{z.randint(8, 130)}" r="{z.choice((1.6, 2, 2.6))}" fill="#fff6c9"/>' for _i in range(38))
    s += ci(1118, 62, 30, "#fff3c4", 0) + ci(1106, 54, 26, "#3d4f86", 0)
    # Schulhaus links, Bäume und Turnhalle rechts
    s += P("M-10 400V232H150V400Z", "#c9727a", 4.4) + P("M-16 234L70 190L160 234Z", "#8a3f48", 4.4)
    s += "".join(r(x, y, 24, 28, GELB if (x + y) % 3 else "#55608f", 3.4, 2) for y in (254, 300, 346) for x in (12, 52, 92))
    s += P("M1040 400V286H1210V400Z", "#b9a1c9", 4.4) + P("M1030 288H1210V262L1120 246L1030 270Z", "#7b6391", 4.4)
    s += "".join(r(x, 312, 26, 30, GELB, 3.4, 2) for x in (1060, 1106, 1152))
    for x, k in ((196, 1), (1006, 0.9)):
        s += an(x, 398, k, rohr("M0 0V-44", HOLZ_D, 14) + P("M-40 -50C-54 -92 -10 -120 4 -106C34 -118 56 -82 38 -52C24 -38 -24 -38 -40 -50Z", "#3f7a4a", 4.4))
    s += P("M-10 392H1210V480H-10Z", "#7f8aa0", 4.4) + L("M0 430H1200", 3, "#97a2b6")
    return s


@teil(1)
def _():
    return traverse(334, 394, 334, 104, 30, 10) + traverse(866, 394, 866, 104, 30, 10) + r(308, 384, 52, 12, "#3b4754", 4, 3) + r(840, 384, 52, 12, "#3b4754", 4, 3)


@teil(2)
def _():
    return "".join(box(x, 396 - i * 54, 76, 54) for x in (176, 948) for i in range(3))


@teil(3)
def _():
    s = r(64, 404, 168, 12, HOLZ, 4, 3) + L("M78 416V462M218 416V462", 7)
    s += P("M74 404L88 376H196L210 404Z", "#3b4754", 4) + "".join(ci(100 + i * 18, 392, 4.4, f, 2.4) for i, f in enumerate((ROT, GELB, GRUEN, BLAU, ORANGE, LILA)))
    s += r(112, 318, 84, 56, "#fff", 4.4, 5) + P("M126 362L182 362L164 332Z", "#fff0b3", 3.4) + winkelfeld(126, 362, 15, 0, 38, ROT, 2.4) + L("M154 374V384", 6)
    return s


@teil(4)
def _():
    s = P("M296 104L600 34L904 104Z", "#4b5b8c", 4.6) + fl("M330 99L600 38L870 99Z", "#62739f")
    s += traverse(312, 112, 888, 112, 24, 22, 3)
    return s


@teil(5)
def _():
    s = P("M1022 462L1046 402H1062L1086 462Z", "#3b4754", 4.4) + L("M1054 404V330", 16) + L("M1054 404V330", 8, STAHL)
    s += L("M1054 330L910 236", 15) + L("M1054 330L910 236", 7.400, BLAU) + L("M1054 330L1096 358", 15) + L("M1054 330L1096 358", 7.400, BLAU) + r(1084, 348, 32, 28, "#3b4754", 4, 4)
    return s + ci(1054, 330, 9, "#fff", 4) + kamera(890, 232, 1.05, True)


@teil(6)
def _():
    s = fl("M434 150L664 332H770Z", "#ffe98a", ' opacity=".5"') + fl("M766 150L430 332H536Z", "#ffe98a", ' opacity=".5"')
    return s + scheinwerfer(430, 122, -36) + scheinwerfer(770, 122, 36) + scheinwerfer(560, 122, 0, k=0.8) + scheinwerfer(640, 122, 0, k=0.8)


@teil(7)
def _():
    s = "".join(L(f"M{a} 110L{b} 394", 4.4, "#f4f7f9") + L(f"M{a} 110L{b} 394", 2, "#56636c") for a, b in ((322, 150), (322, 262), (878, 1050), (878, 938)))
    return s + "".join(P(f"M{x - 8} 398L{x} 378L{x + 8} 398Z", ROT, 3.4) for x in (150, 262, 938, 1050))


@teil(8)
def _():
    return wimpel(70, 190, 322, 96, 9, 46) + wimpel(878, 96, 1120, 246, 9, 30)


@teil(9)
def _():
    s = r(344, 332, 512, 62, "#2f3a45", 4.4, 3) + r(336, 322, 528, 16, HOLZ, 4.4, 4)
    for i in range(8):
        x = 352 + i * 62
        s += L(f"M{x} 342V390M{x} 390L{x + 62} 342M{x} 342L{x + 62} 390", 3.4, STAHL_D)
    return s + L("M848 342V390", 3.4, STAHL_D)


@teil(10)
def _():
    s = P("M236 396L306 326H340V396Z", HOLZ, 4.4) + L("M252 380H340M268 364H340M284 348H340", 3, HOLZ_D)
    return s + L("M240 378V336M306 326V284M240 336L306 284H340", 4.6)


@teil(11)
def _():
    s = ""
    for x, sp in ((286, 1), (914, -1)):
        t = L("M0 110V128", 5)
        for i in range(5):
            t += Gr(f"translate(0 {128 + i * 24}) rotate({i * 5 - 4})", P("M-26 0H26L21 23H-21Z", "#2f3a45", 3.6) + L("M-14 12H14", 4, "#57636f"))
        s += Gr(f"translate({x} 0) scale({sp} 1)", t)
    return s


@teil(12)
def _():
    return drachen(226, 92, 18, ROT, ORANGE, 0.9) + drachen(1010, 60, -16, GELB, GRUEN, 0.74) + drachen(118, 54, -10, BLAU, "#9ed7f5", 0.66)


@teil(13)
def _():
    s = mensch(1152, 262, ORANGE, k=0.86, arme="funk") + Gr("translate(1166 176) scale(.22)", funkgeraet())
    return s + schere(1152, 458, 62, 164, 4, GELB)


@teil(14)
def _():
    z = random.Random(3)
    # Band auf der Bühne
    s = ell(606, 306, 34, 32, "#fff", 4) + ci(606, 306, 20, ROT, 3.4) + r(556, 276, 34, 22, BLAU, 3.6, 4) + r(622, 276, 34, 22, BLAU, 3.6, 4) + L("M540 322V262M526 260L556 254M672 322V258M656 254L690 260", 4)
    s += mensch(606, 286, LILA, k=0.62, arme="hoch")
    s += mensch(470, 324, GRUEN, k=0.86, arme="vor") + Gr("translate(470 268) rotate(-24)", P("M-20 -10C-36 -14 -38 12 -20 10L-2 6C12 14 20 2 14 -4Z", ROT, 3.6) + L("M10 0L52 -6", 7) + L("M10 0L52 -6", 3, HOLZ))
    s += mensch(742, 324, GELB, k=0.86, arme="vor") + L("M760 322V250M748 322H772", 4) + ci(758, 246, 7, "#3b4754", 3)
    # Publikum
    F = ["#26324f", "#33406a", "#1f2942", "#3b3560"]
    for i in range(27):
        x = 268 + i * 26 + z.randint(-4, 4)
        y = 452 + z.randint(-6, 8)
        f = z.choice(F)
        arm = "".join(rohr(f"M{a} {y + 4}L{a * 1.0 + (a - x) * 0.5:.0f} {y - 44}", f, 10) for a in (x - 13, x + 13)) if i % 4 == 1 else ""
        s += arm + P(f"M{x - 20} 476C{x - 20} {y} {x - 10} {y - 6} {x} {y - 6}S{x + 20} {y} {x + 20} 476Z", f, 3.4) + ci(x, y - 16, 12, f, 3.4)
    for _n in range(46):
        x, y = z.randint(380, 820), z.randint(140, 300)
        s += Gr(f"translate({x} {y}) rotate({z.randint(0, 90)})", r(-4, -3, 8, 6, z.choice([ROT, GELB, BLAU, GRUEN, LILA, ORANGE]), 1.8, 1))
    return s


# ================= Titelbilder der Kacheln =================
def himmel(f="#5b6aa3", boden="#7f8aa0", y=420):
    return f'<rect width="780" height="526" fill="{f}"/>' + P(f"M-10 {y}H790V540H-10Z", boden, 5)


def kachel(n):
    return bild(f"dv-{n}", 780, 526)


@kachel(1)
def _():
    s = himmel()
    s += traverse(180, 400, 600, 400, 30, 14, 4) + traverse(180, 400, 350, 220, 30, 8, 4, "#8cc8ea") + traverse(600, 400, 350, 220, 30, 10, 4, GELB)
    s += "".join(ci(x, y, 17, "#fff", 5) for x, y in ((180, 400), (600, 400), (350, 220)))
    return s + txt(236, 300, "b", 46, "#fff") + txt(500, 288, "a", 46, "#fff") + txt(390, 470, "c", 46, "#fff")


@kachel(2)
def _():
    s = himmel("#8a7fc0")
    for x in (150, 500):
        s += box(x, 440, 136, 96) + box(x, 344, 136, 96)
    return s + ci(393, 350, 50, GELB, 6) + txt(393, 376, "≅", 74)


@kachel(3)
def _():
    s = himmel("#f6d9a8", "#d9a066", 440)
    s += Gr("translate(28 40) scale(.9) rotate(-5 300 360)", r(120, 190, 360, 300, "#fff", 6, 8) + P("M170 440H430L330 250Z", "#eef6f9", 5) + winkelfeld(170, 440, 58, 0, 50, GELB, 4) + L("M170 440H430", 10, ORANGE) + L("M170 440L330 250", 10, ORANGE) + txt(300, 480, "c", 34) + txt(228, 336, "b", 34) + txt(212, 432, "α", 28))
    return s + an(480, 268, 1.72, funkgeraet())


@kachel(4)
def _():
    s = himmel("#4f8f9a")
    s += L("M262 420A330 330 0 0 1 420 148", 4.5, "#fff", ' stroke-dasharray="14 11"') + L("M518 420A330 330 0 0 0 360 148", 4.5, "#fff", ' stroke-dasharray="14 11"')
    s += P("M170 410L390 196L610 410Z", "#8f5f4b", 6) + traverse(170, 410, 610, 410, 28, 14, 4) + traverse(170, 410, 390, 196, 28, 9, 4, "#8cc8ea") + traverse(610, 410, 390, 196, 28, 9, 4, "#8cc8ea")
    s += "".join(ci(x, y, 16, "#fff", 5) for x, y in ((170, 410), (610, 410), (390, 196)))
    return s + txt(392, 480, "SSS", 52, "#fff")


@kachel(5)
def _():
    s = himmel("#c9817f")
    s += P("M226 470L256 404H296L326 470Z", "#3b4754", 5.5) + L("M276 410V220", 28) + L("M276 410V220", 15, BLAU)
    s += winkelfeld(276, 224, 84, -90, -16, GELB, 4.4) + L("M276 224L540 300", 26) + L("M276 224L540 300", 13, STAHL) + ci(276, 224, 17, "#fff", 5) + kamera(584, 312, 2)
    return s + txt(470, 462, "SWS", 52, "#fff")


@kachel(6)
def _():
    s = f'<rect width="780" height="526" fill="{NACHT}"/>'
    s += fl("M150 420L470 60H560Z", "#ffe98a", ' opacity=".55"') + fl("M630 420L240 60H330Z", "#ffe98a", ' opacity=".55"')
    s += traverse(90, 432, 690, 432, 28, 18, 4) + winkelfeld(150, 420, 62, 0, 48, GELB, 4) + winkelfeld(630, 420, 62, 133, 180, GELB, 4)
    s += an(393, 226, 2.1, L("M-26 -9H-10M10 -9H26M-18 -9V-3L-8 2M18 -9V-3L8 2", 5, "#dfe8ec") + r(-11, -5, 22, 13, "#dfe8ec", 2.4, 5) + ci(0, 10, 4, "#5ee05a", 2))
    return s + txt(390, 506, "WSW", 52, "#fff")


@kachel(7)
def _():
    s = himmel("#6a7fc4")
    s += L("M352 462A250 250 0 0 0 600 300", 4.5, "#fff", ' stroke-dasharray="14 11"')
    s += winkelfeld(190, 420, 66, 0, 54, GELB, 4.4) + traverse(190, 420, 318, 226, 26, 8, 4, "#8cc8ea")
    s += L("M318 226L508 420", 9) + L("M318 226L508 420", 4, GELB) + L("M318 226L270 420", 7, INK, ' stroke-dasharray="4 13"')
    s += P("M494 426L508 396L522 426Z", ROT, 4.4) + ci(318, 226, 14, "#fff", 5) + ci(190, 420, 14, "#fff", 5)
    return s + f'<g transform="translate(600 486)">{txt(0, 0, "SSW", 50, "#fff", "end")}{txt(4, 10, "g", 30, "#fff", "start")}</g>'


@kachel(8)
def _():
    s = himmel("#5b6aa3") + wimpel(-10, 170, 400, 210, 7, 70) + wimpel(400, 210, 790, 160, 7, 70)
    s += r(250, 296, 280, 200, "#fff", 6, 10) + "".join(r(276, y, 32, 32, "#fff", 4.4, 5) + L(f"M332 {y + 16}H500", 7, STAHL_D) for y in (320, 376, 432))
    return s + L("M282 336L292 348L312 320M282 392L292 404L312 376", 9, GRUEN)


@kachel(9)
def _():
    s = himmel("#4f8f9a")
    E = [(210, 420), (560, 420), (620, 226), (270, 226)]
    for (a, b), (c, d), f in ((E[0], E[1], STAHL), (E[1], E[2], "#8cc8ea"), (E[2], E[3], STAHL), (E[3], E[0], "#8cc8ea")):
        s += L(f"M{a} {b}L{c} {d}", 28) + L(f"M{a} {b}L{c} {d}", 15, f)
    s += L("M210 420L620 226", 17) + L("M210 420L620 226", 8, ROT) + "".join(ci(x, y, 17, "#fff", 5) for x, y in E)
    return s + L("M160 268Q140 300 156 332M128 256Q102 300 122 344M666 300Q688 330 674 364M700 292Q726 330 708 376", 6, "#fff")


@kachel(10)
def _():
    s = himmel("#8a7fc0") + P("M150 440L270 262H520L640 440Z", HOLZ, 6) + L("M170 410H620M195 372H594M220 335H570M246 298H545", 4, HOLZ_D)
    for y in (262, 440):
        s += L(f"M380 {y - 13}L402 {y}L380 {y + 13}", 7, ROT)
    return s + L("M270 262H520M150 440H640", 7, ROT) + txt(395, 500, "a ∥ c", 46, "#fff")


@kachel(11)
def _():
    s = himmel("#c9817f") + L("M390 130V176", 8)
    for i in range(3):
        s += P(f"M{228 + i * 20} {176 + i * 86}H{552 - i * 20}L{532 - i * 20} {258 + i * 86}H{248 + i * 20}Z", "#2f3a45", 6) + "".join(ci(x, 217 + i * 86, 24 - i * 2, "#57636f", 4) for x in (322 + i * 4, 458 - i * 4))
    return s + L("M390 150V470", 5, ROT, ' stroke-dasharray="20 9 4 9"')


@kachel(12)
def _():
    s = f'<rect width="780" height="526" fill="#8fd3ef"/>' + "".join(f'<path d="M{x} {y}q20 -34 58 -20q34 -26 60 10q34 0 30 26q-4 18 -30 16H{x + 8}q-34 -2 -8 -32Z" fill="#fff"/>' for x, y in ((40, 260), (580, 380)))
    k = P("M390 158L520 282L390 496L260 282Z", ROT, 7) + fl("M390 158L520 282H390Z", ORANGE) + fl("M390 496L260 282H390Z", ORANGE)
    k += L("M260 282H520", 5) + P("M390 158L520 282L390 496L260 282Z", "none", 7) + L("M390 140V514", 5, INK, ' stroke-dasharray="20 9 4 9"')
    return s + Gr("rotate(9 390 320)", k)


@kachel(13)
def _():
    s = himmel("#6a7fc4") + schere(390, 476, 270, 236, 2, GELB, True)
    return s + P("M390 397L525 338L390 279L255 338Z", "#8cc8ea", 5, ' fill-opacity=".85"')


@kachel(14)
def _():
    s = f'<rect width="780" height="526" fill="{NACHT}"/>' + fl("M390 90L120 470H660Z", "#ffe98a", ' opacity=".5"') + ell(390, 462, 250, 30, "#ffe98a", 0)
    for x0, sp in ((0, 1), (780, -1)):
        s += Gr(f"translate({x0} 0) scale({sp} 1)", P("M-10 -10H230C214 150 150 260 60 300C110 380 96 470 104 540H-10Z", ROT, 6) + L("M60 0C60 130 40 220 20 290M120 0C118 130 90 220 52 286M176 0C170 120 130 210 76 276M30 320V526M66 330V526", 4, "#a5140d"))
    V = [("M-34 24H34L50 -24H-18Z", BLAU), ("M-44 24H44L22 -24H-22Z", GRUEN), ("M0 -40L26 -12L0 40L-26 -12Z", ORANGE), ("M-30 -30H30V30H-30Z", GELB)]
    for (d, f), (x, y) in zip(V, ((270, 420), (372, 330), (414, 424), (500, 380))):
        s += Gr(f"translate({x} {y})", P(d, f, 5))
    return s


@bild("dv8", 780, 526)
def _():
    """Der ganze Lernbereich: die fertige Bühne, ganz nah"""
    s = f'<rect width="780" height="526" fill="{NACHT_H}"/>' + "".join(f'<rect y="{y}" width="780" height="{h}" fill="{f}"/>' for y, h, f in ((180, 130, "#5b6aa3"), (290, 90, "#8a83b8"), (370, 160, "#d69aa8")))
    alle = lambda *n: "".join(BILDER[f"teil-{i}"][0]() for i in n)
    return s + Gr("translate(-218 50) scale(1.014)", P("M-10 392H1210V480H-10Z", "#7f8aa0", 4.4) + alle(7, 4, 1, 11, 6, 9, 10, 14))


def speichere(namen):
    ORDNER.mkdir(parents=True, exist_ok=True)
    for name in namen:
        f, b, h = BILDER[name]
        inhalt = f'<g stroke-linecap="round" stroke-linejoin="round">{f()}</g>'
        rand = ' preserveAspectRatio="xMidYMax slice"' if name.startswith("dv") else ""
        ziel = ORDNER.parent if name == "dv8" else ORDNER
        (ziel / f"{name}.svg").write_text(
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {b} {h}"{rand}>{inhalt}</svg>\n', encoding="utf-8"
        )
    print(len(namen), "Bilder in", ORDNER)


if __name__ == "__main__":
    speichere(sys.argv[1:] or list(BILDER))

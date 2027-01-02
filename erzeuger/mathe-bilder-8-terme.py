"""Bilder für Mathematik, Klasse 8 II/III, Terme und Gleichungen: der neue Pausenhof.

Aufruf im Ordner der Webseite: python3 erzeuger/mathe-bilder-8-terme.py                alle
                               python3 erzeuger/mathe-bilder-8-terme.py helm te-1      nur diese Bilder

Ergebnis: bilder/mathe/pausenhof/*.svg
Kleine Bilder neben den Sprechblasen: helm, licht, plan, richtig, konfetti. Titelbilder der Kacheln: te-1 bis te-17.
Teile der Übersicht: teil-0 (der leere Hof) und teil-1 bis teil-17, für jede Kachel einer. Alle sind gleich groß.
Das Bild des ganzen Lernbereichs heißt ter8b und liegt eine Ebene höher: bilder/mathe/ter8b.svg
Die Platten haben dieselben Farben wie in css/mathe-term.css. Die Überschrift einer Kachel verdeckt den oberen Teil des
Bildes, Wichtiges steht deshalb unten. Kurze Namen (P, L, ci …): siehe mathe-figuren.py und mathe-bilder-8.py.
"""

# ruff: noqa: F821 (viele Namen kommen erst beim Laden von mathe-bilder-8.py dazu)
import importlib.util
import math
import random
import sys
from pathlib import Path

_s = importlib.util.spec_from_file_location("bilder8", Path(__file__).with_name("mathe-bilder-8.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("_") and k != "BILDER"})

ORDNER = Path("bilder/mathe/pausenhof")
BILDER = {}

# Farben der Platten, wie in css/mathe-term.css
XX, YY, XY, X, Y, EINS = "#a9d8f0", "#f9c3d2", "#ffd29b", "#bfe8ad", "#dcc8f0", "#ffe98a"
WIESE, WIESE_D, BLATT, BLATT_D = "#a9d78d", "#8cc26f", "#5aa84c", "#3f8a3a"
PFLASTER, FUGE, SONNE, ERDE = "#ded8cb", "#cbc3b2", "#ffd21f", "#9a6b43"
NACHTBLAU, LINIE = "#2f6f9f", "#e9f6fd"


def bild(name, b, h):
    def tu(f):
        BILDER[name] = (f, b, h)
        return f

    return tu


def teil(n):
    """Ein Stück vom Hof für die Übersicht, alle haben dieselbe Zeichenfläche 1200 x 560"""
    return bild(f"teil-{n}", 1200, 560)


def kachel(n):
    return bild(f"te-{n}", 780, 526)


# ================= Helfer =================
def flaeche(vl, vr, hl, hr, yv, yh):
    """Fläche auf dem Boden, schräg von oben: f(u, v) gibt den Punkt, u von links nach rechts, v von vorne nach hinten"""

    def f(u, v):
        y = yv + (yh - yv) * v
        return vl + (hl - vl) * v + u * ((vr + (hr - vr) * v) - (vl + (hl - vl) * v)), y

    return f


def viereck(f, u0, u1, v0, v1, farbe, sw=3):
    E = [f(u0, v0), f(u1, v0), f(u1, v1), f(u0, v1)]
    return P("M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in E) + "Z", farbe, sw)


def blume(x, y, f=ROT, k=1.0, mitte=GELB):
    s = L("M0 0V-22", 4, BLATT_D) + P("M0 -6Q-12 -8 -13 -18Q-2 -18 0 -6Z", BLATT, 2.4)
    s += "".join(ci(9 * math.cos(w), -30 + 9 * math.sin(w), 6.4, f, 2.6) for w in (i * math.tau / 5 - 1.57 for i in range(5)))
    return an(x, y, k, s + ci(0, -30, 5.4, mitte, 2.4))


def kraut(x, y, k=1.0, f=BLATT):
    s = "".join(P(f"M0 0Q{a - 6} {-b * 0.6} {a} {-b}Q{a + 8} {-b * 0.5} 0 0Z", f, 2.6) for a, b in ((-20, 24), (20, 24), (-10, 36), (11, 36), (0, 42)))
    return an(x, y, k, s)


def baum(x, y, k=1.0, f="#6bb35a"):
    s = rohr("M0 0V-52", HOLZ_D, 16) + P("M-46 -58C-66 -104 -20 -142 4 -124C38 -140 70 -98 46 -60C28 -42 -28 -42 -46 -58Z", f, 4.4)
    return an(x, y, k, s + L("M-22 -92Q-12 -106 4 -104M14 -78Q26 -82 30 -92", 3.4, "#4c8f40"))


def wolke(x, y, k=1.0):
    return an(x, y, k, fl("M0 0q-26 0 -24 -20q2 -16 20 -16q8 -26 36 -20q22 4 26 22q28 -4 30 16q0 18 -22 18Z", "#fff", ' opacity=".9"'))


def bank(x, y, k=1.0):
    """Sitzbank, der Punkt ist unten in der Mitte"""
    s = L("M-42 0V-26M42 0V-26", 8) + L("M-42 0V-26M42 0V-26", 3.4, STAHL_D) + L("M-40 -26L-46 -58M40 -26L46 -58", 7)
    s += r(-56, -60, 112, 10, HOLZ, 3.4, 3) + r(-55, -46, 110, 10, HOLZ, 3.4, 3) + r(-58, -30, 116, 11, HOLZ, 3.6, 3)
    return an(x, y, k, s)


def brezel():
    """Breze, der Punkt ist unten in der Mitte"""
    d = "M0 -18C-16 -52 -52 -50 -46 -24C-42 -4 -14 2 16 -40M0 -18C16 -52 52 -50 46 -24C42 -4 14 2 -16 -40"
    return L(d, 21) + L(d, 12, "#b06a2c") + L("M-38 -38l5 4M38 -38l-5 4M-30 -12l5 -3M30 -12l-5 -3", 4, "#fff6e0")


def rad(x, y, f, k=1.0):
    """Fahrrad, der Punkt ist unten in der Mitte"""
    s = ""
    for a in (-27, 27):
        s += ci(a, -20, 18, "none", 6) + ci(a, -20, 18, "none", 0) + f'<circle cx="{a}" cy="-20" r="18" fill="none" stroke="#5d6a73" stroke-width="2"/>'
        s += L(f"M{a} -38V-2M{a - 18} -20H{a + 18}", 1.6, "#5d6a73")
    rahmen = "M-27 -20L-12 -50L18 -50L2 -20ZM-12 -50L2 -20M18 -50L27 -20M18 -50L14 -62"
    s += L(rahmen, 8) + L(rahmen, 4, f) + L("M8 -64H20L22 -58", 5) + L("M-20 -54H-4", 7)
    return an(x, y, k, s)


def helm(k=1.0, f=SONNE):
    s = P("M-50 14C-54 -44 -24 -62 4 -62C36 -62 58 -38 56 14Z", f, 5) + P("M-14 -60C-16 -40 -16 -10 -14 12H18C20 -12 18 -42 16 -61C6 -64 -6 -63 -14 -60Z", "#ffe873", 4)
    s += P("M-62 12Q0 -4 74 14Q78 26 70 28Q0 14 -60 28Q-70 24 -62 12Z", "#f2b705", 5)
    return Gr(f"scale({k})", s)


def haken(x, y, k=1.0, f=GRUEN):
    return an(x, y, k, L("M-20 0L-6 14L20 -16", 14) + L("M-20 0L-6 14L20 -16", 7, f))


def mass(x0, y0, x1, y1, t, g=40, ab=30, farbe=INK):
    """Maßpfeil mit Beschriftung, ab ist der Abstand der Schrift"""
    w = math.atan2(y1 - y0, x1 - x0)
    s = L(f"M{x0} {y0}L{x1} {y1}", 5, farbe)
    for x, y, d in ((x0, y0, 0), (x1, y1, math.pi)):
        for e in (0.5, -0.5):
            s += L(f"M{x} {y}L{x + 16 * math.cos(w + d + e):.1f} {y + 16 * math.sin(w + d + e):.1f}", 5, farbe)
    return s + txt(round((x0 + x1) / 2 - ab * math.sin(w)), round((y0 + y1) / 2 + ab * math.cos(w) + g * 0.35), t, g, farbe)


# ================= Kleine Bilder neben den Sprechblasen =================
@bild("helm", 150, 124)
def _():
    return an(70, 84, 0.98, helm()) + Gr("rotate(-28 118 40)", r(112, 8, 13, 50, ORANGE, 3.6, 2) + P("M112 58L118.500 74L125 58Z", "#f7dcb4", 3.4) + fl("M116 68L118.500 74L121 68Z", INK) + r(112, 4, 13, 10, "#f7a8b8", 3.2, 3))


@bild("licht", 126, 124)
def _():
    s = L("M63 6V16M22 22L29 30M104 22L97 30M6 62H17M120 62H109", 5.4, "#f2a900")
    s += P("M63 24C40 24 27 40 28 58C29 74 44 80 46 96H80C82 80 97 74 98 58C99 40 86 24 63 24Z", "#fff0a0", 4.6)
    s += L("M52 92L50 66L58 72L63 62L68 72L76 66L74 92", 3.4, "#e09a00")
    return s + r(46, 94, 34, 9, STAHL, 3.8, 3) + r(49, 103, 28, 9, STAHL_D, 3.8, 3) + P("M55 112H71L67 119H59Z", "#3b4754", 3.4)


@bild("richtig", 126, 124)
def _():
    s = "".join(f'<circle cx="{63 + 46 * math.cos(w):.1f}" cy="{62 + 46 * math.sin(w):.1f}" r="9" fill="{GRUEN}" stroke="{INK}" stroke-width="4"/>' for w in (i * math.tau / 12 for i in range(12)))
    return s + ci(63, 62, 46, GRUEN, 0) + ci(63, 62, 35, "#fff", 4) + L("M45 62L58 75L83 47", 9, GRUEN)


@bild("plan", 130, 124)
def _():
    s = P("M12 22H100V112H12Z", NACHTBLAU, 4.4)
    s += "".join(L(f"M{x} 24V110", 1.2, "#6fa6cc") for x in range(23, 100, 11)) + "".join(L(f"M14 {y}H98", 1.2, "#6fa6cc") for y in range(33, 110, 11))
    s += L("M26 44H84V98H26ZM62 44V98M26 78H84", 4, LINIE)
    s += P("M100 22Q118 22 118 34V112Q118 124 106 120Q100 118 100 108Z", "#4b8dbf", 4.4) + L("M106 38V106", 3, "#8fc3e6")
    return s + txt(44, 37, "x", 15, "#fff") + txt(74, 37, "3", 13, "#fff")


@bild("konfetti", 170, 170)
def _():
    return _m.BILDER["konfetti"][0]()


# ================= Der Hof in Teilen =================
def frauenkirche(x, y, k=1.0, f="#9fb9c9"):
    s = "".join(fl(f"M{a} 0V-62H{a + 20}V0Z", f) + fl(f"M{a - 1} -60C{a - 3} -76 {a + 23} -76 {a + 21} -60Z", "#8fb3a4") + fl(f"M{a + 8} -70H{a + 12}V-82H{a + 8}Z", "#8fb3a4") for a in (0, 34))
    return an(x, y, k, s + fl("M54 0V-34H104L116 -18V0Z", f))


@teil(0)
def _():
    s = '<rect width="1200" height="560" fill="#c6e9f8"/><rect y="150" width="1200" height="160" fill="#dff3fa"/>'
    s += ci(1110, 62, 34, "#ffe27a", 0) + wolke(420, 92, 1.1) + wolke(760, 70, 0.9) + wolke(960, 124, 0.7)
    # Stadt und Bäume weit hinten
    s += "".join(fl(f"M{x} 300V{y}H{x + b}V300Z", f) for x, y, b, f in ((560, 226, 60, "#b9cdd8"), (626, 214, 44, "#adc4d1"), (830, 222, 70, "#b9cdd8"), (906, 208, 50, "#adc4d1"), (1010, 220, 80, "#b9cdd8"), (1096, 206, 110, "#adc4d1")))
    s += frauenkirche(694, 300, 1.75)
    for x, k, f in ((624, 0.72, "#7cbf6b"), (930, 0.9, "#6bb35a"), (1030, 0.74, "#7cbf6b"), (1166, 1, "#6bb35a")):
        s += baum(x, 300, k, f)
    # Schulhaus mit den Farben der Schule
    s += P("M-10 300V92H470V300Z", "#f4e6cf", 4.4) + P("M-16 96H476V74H-16Z", "#8fa3ad", 4.4)
    for j, y in enumerate((112, 174)):
        for i in range(8):
            x = 14 + i * 57
            if j == 1 and i > 5:
                continue
            s += r(x, y, 40, 44, "#cfeaf6", 3.4, 2) + L(f"M{x + 20} {y}V{y + 44}", 2.6)
            s += r(x, y + 44, 40, 8, (GRUEN, BLAU, ROT)[(i + j) % 3], 3, 1)
    s += r(356, 190, 92, 110, "#7fb8d6", 4.4, 2) + L("M402 192V298", 3.6) + L("M392 246V262M412 246V262", 5) + P("M344 190L352 172H452L460 190Z", ROT, 4)
    s += "".join(r(x, 244, 40, 34, "#cfeaf6", 3.4, 2) for x in (14, 71, 128, 185, 242, 299))
    # Boden: Pflaster links, Wiese rechts
    s += P("M-10 298H1210V570H-10Z", PFLASTER, 4.4)
    for y in (322, 352, 392, 438, 492, 550):
        s += L(f"M0 {y}H1200", 2.4, FUGE)
    for i in range(-6, 40):
        s += L(f"M{i * 44 + 100} 300L{i * 71.5 - 252} 560", 2.4, FUGE)
    s += P("M632 298H1210V570H566Q580 510 640 490Q704 470 690 400Q686 340 632 298Z", WIESE, 4)
    z = random.Random(4)
    for _i in range(52):
        x, y = z.randint(730, 1190), z.randint(312, 552)
        s += L(f"M{x - 4} {y}l-2 -7M{x} {y}v-9M{x + 4} {y}l2 -7", 2.2, WIESE_D)
    return s


@teil(1)
def _():
    f = flaeche(36, 268, 62, 248, 452, 384)
    s = viereck(f, 0, 1, 0, 1, "#8b8f94", 4)
    for i in range(2):  # lange Steine vorne und hinten, kurze an den Seiten
        s += viereck(f, 0.09 + i * 0.41, 0.5 + i * 0.41, 0, 0.2, XX) + viereck(f, 0.09 + i * 0.41, 0.5 + i * 0.41, 0.84, 1, XX)
    for j in range(3):
        v = 0.2 + j * 0.213
        s += viereck(f, 0, 0.09, v, v + 0.213, YY) + viereck(f, 0.91, 1, v, v + 0.213, YY)
    s += viereck(f, 0.09, 0.91, 0.2, 0.84, ERDE)
    F = [ROT, LILA, ORANGE, "#fff", ROT, GELB]
    for j, v in enumerate((0.52, 0.25)):
        for i in range(6):
            x, y = f(0.16 + i * 0.136 + j * 0.03, v)
            s += blume(round(x), round(y), F[(i + 2 * j) % 6], 0.74, GELB if F[(i + 2 * j) % 6] != GELB else ORANGE)
    return s


@teil(2)
def _():
    f = flaeche(296, 632, 336, 596, 366, 302)
    s = ""
    for j in range(3):
        for i in range(7):
            s += viereck(f, i / 7, (i + 1) / 7, j / 3, (j + 1) / 3, XY if (i + j) % 2 else "#ffe0b8")
    # Tisch mit zwei Hockern
    s += ell(470, 322, 46, 12, "#fff", 4) + L("M470 334V354", 9) + L("M452 356H488", 7)
    return s + "".join(ell(x, 342, 17, 6, ROT, 3.6) + L(f"M{x - 9} 346L{x - 11} 360M{x + 9} 346L{x + 11} 360", 4.4) for x in (404, 536))


@teil(3)
def _():
    s = "".join(L(f"M{x} 346V318Q{x} 306 {x + 11} 306T{x + 22} 318V346", 8) + L(f"M{x} 346V318Q{x} 306 {x + 11} 306T{x + 22} 318V346", 3.6, STAHL) for x in (40, 98, 156))
    s += L("M26 347H192", 8) + L("M26 347H192", 3.4, STAHL_D)
    return s + rad(66, 352, ROT, 0.9) + rad(126, 356, BLAU, 0.9) + rad(186, 352, GRUEN, 0.9)


@teil(4)
def _():
    return bank(724, 340, 0.84) + bank(950, 328, 0.84)


@teil(5)
def _():
    s = ""
    for x, art in ((296, 0), (392, 1)):
        for i in range(4):
            s += kraut(x + 14 + i * 20, 418, 0.62, (BLATT, "#7cc36a")[i % 2]) if not art else blume(x + 14 + i * 20, 420, (LILA, ORANGE, ROT, GELB)[i], 0.8, GELB if i != 3 else ORANGE)
        s += r(x, 414, 90, 40, HOLZ, 4.2, 3) + L(f"M{x + 2} 434H{x + 88}", 3, HOLZ_D) + "".join(r(x + a, 411, 9, 46, HOLZ_D, 3.4, 2) for a in (-3, 84))
    return s


@teil(6)
def _():
    d = "M640 312V268" + "".join(f"Q{650 + i * 38 + 8} {244 + (i % 3) * 4} {650 + i * 38 + 28} 262" for i in range(15)) + "V312Z"
    s = P(d, "#4f9a46", 4.4)
    z = random.Random(2)
    for _i in range(44):
        x, y = z.randint(656, 1196), z.randint(268, 302)
        s += L(f"M{x} {y}q5 -7 11 -2", 2.6, "#3b7d34")
    return s


@teil(7)
def _():
    s = L("M1146 404V176", 16) + L("M1146 404V176", 8, STAHL) + L("M1146 196L1096 184M1146 226L1096 210", 9) + L("M1146 196L1096 184M1146 226L1096 210", 4, STAHL)
    s += P("M1050 128L1098 142V232L1050 222Z", "#fff", 4.4) + P("M1062 172L1086 178V206L1062 200Z", "none", 3.4).replace(INK, ROT)
    s += L("M1062 210Q1034 214 1024 206Q1036 196 1060 200", 6) + L("M1062 210Q1034 214 1024 206Q1036 196 1060 200", 3, ROT)
    s += L("M1026 210L1034 244M1038 214L1042 246M1052 213L1050 246M1034 244H1050M1030 228H1052", 2.6, "#7d8a92")
    return s + ell(1146, 406, 22, 7, "#3b4754", 4)


@teil(8)
def _():
    f = flaeche(790, 1136, 832, 1098, 436, 334)
    a, b = 0.68, 0.62
    s = viereck(f, 0, a, 0, b, XX) + viereck(f, a, 1, 0, b, X) + viereck(f, 0, a, b, 1, X) + viereck(f, a, 1, b, 1, EINS)
    (x0, y0), (x1, y1), (x2, y2), (x3, y3) = f(0.04, 0.06), f(0.96, 0.06), f(0.96, 0.94), f(0.04, 0.94)
    s += L(f"M{x0:.0f} {y0:.0f}L{x1:.0f} {y1:.0f}L{x2:.0f} {y2:.0f}L{x3:.0f} {y3:.0f}Z", 4, "#fff")
    (x0, y0), (x1, y1) = f(0.5, 0.06), f(0.5, 0.94)
    x, y = f(0.5, 0.47)
    s += L(f"M{x0:.0f} {y0:.0f}L{x1:.0f} {y1:.0f}", 4, "#fff") + f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="38" ry="14" fill="none" stroke="#fff" stroke-width="4"/>'
    return s + viereck(f, 0, 1, 0, 1, "none", 4.4) + ci(906, 400, 11, ORANGE, 3.4) + L("M896 400H917M906 390V411", 2.4)


@teil(9)
def _():
    f = flaeche(500, 668, 518, 650, 462, 396)
    s = viereck(f, -0.04, 1.04, -0.06, 1.06, "#fff", 4.4)
    for j in range(5):
        for i in range(5):
            farbe = EINS if i > 2 and j > 2 else XX if i < 3 and j < 3 else X
            s += viereck(f, i / 5, (i + 1) / 5, (4 - j) / 5, (5 - j) / 5, farbe, 2.6)
    x, y = f(0.3, 0.7)
    return s + Gr(f"translate({x:.0f} {y:.0f}) scale(1 .45)", ci(0, 0, 17, SONNE, 5) + L("M0 -28V-22M0 22V28M-28 0H-22M22 0H28M-19 -19L-15 -15M19 19L15 15M-19 19L-15 15M19 -19L15 -15", 6))


@teil(10)
def _():
    s = "".join(L(f"M{x} {y}V{z}", 11) + L(f"M{x} {y}V{z}", 5, STAHL) for x, y, z in ((322, 352, 196), (628, 346, 176)))
    s += P("M322 198Q470 226 628 178Q588 214 566 262Q452 226 322 198Z", "#ff9a2e", 4.4) + fl("M330 201Q470 228 618 184Q600 196 588 214Q460 232 330 201Z", "#ffc266")
    return s + L("M566 262L584 330", 3.6) + P("M576 332H592L588 320H580Z", "#3b4754", 3.4)


@teil(11)
def _():
    """Springbrunnen"""
    s = P("M684 428C684 458 792 458 792 428Z", "#c3ccd2", 4.4) + ell(738, 428, 54, 15, "#c3ccd2", 4.4) + ell(738, 428, 43, 10, "#8fd0f2", 3.4)
    s += P("M729 426V392H747V426Z", "#c3ccd2", 4) + ell(738, 391, 21, 7, "#c3ccd2", 4)
    for a in (-1, 1):
        for b, h in ((34, 62), (19, 50)):
            d = f"M{738 + 3 * a} 388Q{738 + b * 0.55 * a} {388 - h} {738 + b * a} 424"
            s += L(d, 6.4) + L(d, 3, "#7cc8f0")
    return s + L("M738 388V348", 6.4) + L("M738 388V348", 3, "#7cc8f0") + ci(738, 342, 4, "#7cc8f0", 2.4)


@teil(12)
def _():
    """Kletterwand"""
    s = P("M782 326L796 310H890L904 326V338H782Z", "#4b8dbf", 4.2) + L("M782 326H904", 3)
    s += P("M802 318V158L820 140H866L884 162V318Z", "#eec48a", 4.6) + L("M843 142V316M804 226H882", 2.4, "#c99a5c")
    z = random.Random(7)
    F = [ROT, BLAU, GRUEN, GELB, LILA]
    for i, (x, y) in enumerate(((818, 300), (852, 292), (872, 268), (830, 262), (814, 236), (858, 240), (838, 212), (870, 204), (818, 188), (852, 176), (836, 158))):
        s += Gr(f"translate({x} {y}) rotate({z.randint(-40, 40)})", P("M-7 3Q-8 -5 0 -5Q9 -5 7 3Q0 7 -7 3Z", F[i % 5], 2.8))
    return s + L("M866 140V122", 4) + P("M866 122L888 129L866 136Z", ROT, 3.2)


@teil(13)
def _():
    """Schulgarten mit Zaun"""
    f = flaeche(34, 262, 54, 242, 546, 480)
    s = viereck(f, 0, 1, 0, 1, ERDE, 4) + "".join(L(f"M{f(0.03, v)[0]:.0f} {f(0, v)[1]:.0f}H{f(0.97, v)[0]:.0f}", 3, "#7d5433") for v in (0.34, 0.68))
    zaun = lambda x0, x1, y, k: "".join(P(f"M{x} {y}V{y - 22 * k:.0f}L{x + 4.5 * k:.1f} {y - 28 * k:.0f}L{x + 9 * k:.1f} {y - 22 * k:.0f}V{y}Z", HOLZ, 2.8) for x in range(x0, x1, round(17 * k))) + "".join(L(f"M{x0 - 3} {y - d * k:.0f}H{x1 + 3}", 3, HOLZ_D) for d in (8, 17))
    s = zaun(52, 242, 482, 0.8) + s
    for i in range(6):
        x, y = f(0.1 + i * 0.16, 0.74)
        s += kraut(round(x), round(y), 0.5, (BLATT, "#7cc36a")[i % 2])
    for i in range(5):
        x, y = f(0.14 + i * 0.18, 0.42)
        s += ci(round(x), round(y) - 8, 9, ORANGE, 3) + L(f"M{x:.0f} {y - 16:.0f}q3 -6 8 -6M{x:.0f} {y - 16:.0f}V{y:.0f}", 2.4, "#3f8a3a")
    for i in range(6):
        x, y = f(0.09 + i * 0.165, 0.1)
        s += blume(round(x), round(y), GELB, 0.72, "#7a4d22")
    return s + zaun(36, 262, 554, 1)


@teil(14)
def _():
    """Wippe"""
    s = P("M700 498L676 548H724Z", STAHL_D, 4.4) + L("M652 549H748", 5)
    b = r(-98, -7, 196, 12, GELB, 4.2, 6)
    for a, f in ((-1, ROT), (1, BLAU)):
        b += r(a * 84 - 15, -14, 30, 9, f, 3.8, 4) + L(f"M{a * 58} -6V-26M{a * 58 - 8} -26H{a * 58 + 8}", 5)
    return s + Gr("translate(700 500) rotate(-9)", b)


@teil(15)
def _():
    """Schaukel"""
    s = ell(1000, 551, 128, 8, "#8cc26f", 0)
    for x in (884, 1116):
        for a in (-20, 20):
            s += L(f"M{x} 452L{x + a} 552", 12) + L(f"M{x} 452L{x + a} 552", 5.4, ROT)
    s += L("M876 452H1124", 13) + L("M876 452H1124", 6, GELB)
    for x, dx, f in ((946, -14, BLAU), (1050, 12, GRUEN)):
        s += L(f"M{x - 16} 455L{x - 16 + dx} 524M{x + 16} 455L{x + 16 + dx} 524", 3) + r(x - 22 + dx, 522, 44, 9, f, 3.8, 4)
    return s


@teil(16)
def _():
    """Kiosk"""
    s = r(322, 486, 128, 68, "#f4e6cf", 4.4, 3) + r(336, 492, 100, 30, "#3b4754", 3.8, 2)
    s += an(360, 521, 0.42, brezel()) + an(392, 521, 0.42, brezel()) + r(410, 502, 18, 20, "#fff", 3, 2)
    s += r(316, 520, 140, 10, HOLZ, 4, 3) + txt(386, 549, "KIOSK", 17)
    for i in range(7):
        x = 312 + i * 21.2
        s += P(f"M{x:.1f} 484L{x + 3:.1f} 462H{x + 24.2 if i < 6 else x + 18:.1f}L{x + 21.2:.1f} 484Q{x + 10.6:.1f} 495 {x:.1f} 484Z", ROT if i % 2 == 0 else "#fff", 3.6)
    return s


@teil(17)
def _():
    """Einweihung: Wimpel und Luftballons"""
    s = _m.wimpel(474, 92, 866, 130, 10, 34)
    for x, y, f in ((292, 152, ROT), (318, 120, GELB), (346, 148, BLAU), (276, 196, GRUEN), (362, 190, LILA)):
        s += L(f"M{x} {y + 22}Q{(x + 322) / 2} {y + 60} 322 262", 2.4) + P(f"M{x} {y + 22}C{x - 26} {y + 6} {x - 20} {y - 24} {x} {y - 24}C{x + 20} {y - 24} {x + 26} {y + 6} {x} {y + 22}Z", f, 3.6)
        s += L(f"M{x - 9} {y - 9}Q{x - 7} {y - 15} {x - 2} {y - 16}", 3, "#fff")
    return s


# ================= Titelbilder der Kacheln =================
def boden(f=WIESE, y=380, himmel="#c6e9f8"):
    return f'<rect width="780" height="526" fill="{himmel}"/>' + P(f"M-10 {y}H790V540H-10Z", f, 5)


def blaupause():
    s = f'<rect width="780" height="526" fill="{NACHTBLAU}"/>'
    s += "".join(L(f"M{x} 0V526", 1.6, "#4b8dbf") for x in range(30, 780, 40)) + "".join(L(f"M0 {y}H780", 1.6, "#4b8dbf") for y in range(6, 526, 40))
    return s


def platte(x, y, b, h, f, t="", g=34, sw=5):
    return f'<rect x="{x}" y="{y}" width="{b}" height="{h}" fill="{f}" stroke="{INK}" stroke-width="{sw}" stroke-linejoin="round"/>' + (txt(x + b / 2, y + h / 2 + g * 0.35, t, g) if t else "")


@kachel(1)
def _():
    s = boden(WIESE, 250)
    s += r(176, 236, 428, 196, ERDE, 5, 4)
    F = [ROT, LILA, ORANGE, "#fff", ROT, LILA]
    s += "".join(blume(226 + i * 66, 330 + 66 * (i % 2), F[i], 1.5) for i in range(6))
    for i in range(2):
        for y in (198, 432):
            s += r(178 + i * 213, y, 210, 38, XX, 5, 7) + txt(283 + i * 213, y + 30, "x", 32)
    for j in range(2):
        for x in (138, 604):
            s += r(x, 238 + j * 98, 38, 95, YY, 5, 7) + txt(x + 19, 296 + j * 98, "y", 32)
    return s + txt(390, 510, "4x + 4y", 42)


@kachel(2)
def _():
    s = f'<rect width="780" height="526" fill="{PFLASTER}"/>'
    for j in range(2):
        for i in range(3):
            s += platte(196 + i * 146, 200 + j * 106, 142, 102, XY, "xy", 40)
    return s + mass(198, 438, 626, 438, "3x", 44, 34) + mass(160, 202, 160, 406, "2y", 44, 40)


@kachel(3)
def _():
    s = '<rect width="780" height="526" fill="#8a7fc0"/>'
    z = r(190, 176, 400, 420, HOLZ, 6, 14) + r(216, 208, 348, 400, "#fff", 5, 5) + r(320, 156, 140, 44, STAHL, 5, 12)
    z += txt(390, 282, "5x + 2 · 3x", 46) + txt(390, 352, "= 5x + 6x", 46) + txt(390, 422, "= 11x", 46, "#1b7a3d")
    s += Gr("rotate(-4 390 380)", z + haken(516, 404, 1.3))
    return s + Gr("translate(646 300) rotate(18)", r(-15, -86, 30, 150, ORANGE, 5, 3) + P("M-15 64L0 98L15 64Z", "#f7dcb4", 5) + r(-15, -104, 30, 22, "#f7a8b8", 5, 6))


@kachel(4)
def _():
    s = boden(PFLASTER, 380) + bank(300, 470, 2.9)
    s += Gr("rotate(10 560 300)", P("M470 250L510 214H700V330H510L470 292Z", GELB, 6) + ci(506, 272, 11, "#fff", 5) + txt(606, 290, "−(p − r)", 46))
    return s + L("M506 262Q440 250 420 300", 4.4)


@kachel(5)
def _():
    s = boden(WIESE, 190)
    s += platte(110, 220, 330, 190, "#8fce7a", sw=6) + platte(440, 220, 230, 190, "#f6c8d4", sw=6)
    s += "".join(kraut(168 + i * 74, 318 + 76 * j, 1.5) for i in range(4) for j in range(2)) + "".join(blume(486 + i * 70, 324 + 76 * j, (ROT, ORANGE, LILA)[(i + j) % 3], 1.5) for i in range(3) for j in range(2))
    return s + mass(112, 440, 436, 440, "b", 42, 30) + mass(444, 440, 668, 440, "c", 42, 30) + mass(78, 224, 78, 406, "a", 42, 32)


@kachel(6)
def _():
    s = boden(WIESE, 210)
    s += platte(86, 246, 250, 180, XX, sw=6) + platte(444, 246, 250, 180, X, sw=6)
    s += txt(211, 352, "6x²", 52) + txt(569, 352, "9x", 52)
    for a, b in ((346, 378), (434, 402)):
        s += L(f"M{a} 336H{b}", 12) + L(f"M{b + (-16 if b > a else 16)} 318L{b} 336L{b + (-16 if b > a else 16)} 354", 12)
    return s + txt(390, 498, "3x(2x + 3)", 46)


@kachel(7)
def _():
    s = blaupause()
    a = lambda x, y, b, h, f, t: platte(x, y, b, h, f, t, 42, 6)
    s += a(210, 208, 250, 190, XX, "x²") + a(460, 208, 130, 190, X, "3x") + a(210, 398, 250, 92, X, "2x") + a(460, 398, 130, 92, EINS, "6")
    return s + txt(170, 318, "x", 42, "#fff") + txt(170, 458, "2", 42, "#fff") + txt(636, 318, "", 42, "#fff")


@kachel(8)
def _():
    s = boden(WIESE, 190) + platte(256, 196, 190, 190, XX, "a²", 52, 6) + platte(446, 196, 90, 190, X, "ab", 36, 6) + platte(256, 386, 190, 90, X, "ab", 36, 6) + platte(446, 386, 90, 90, EINS, "b²", 36, 6)
    s += txt(228, 306, "a", 42) + txt(228, 444, "b", 42)
    return s + txt(634, 352, "(a + b)²", 42) + an(118, 430, 1, ci(0, 0, 44, ORANGE, 6) + L("M-44 0H44M0 -44V44M-32 -30Q-8 0 -32 30M32 -30Q8 0 32 30", 4.4))


@kachel(9)
def _():
    s = blaupause()
    u = 46
    for j in range(5):
        for i in range(5):
            if i < 3 and j < 3 or (i, j) == (4, 4):
                continue
            s += platte(150 + i * u, 220 + j * u, u, u, EINS if i > 2 and j > 2 else X, "", sw=5)
    s += platte(150, 220, 3 * u, 3 * u, XX, "x²", 46, 6)
    s += f'<rect x="{150 + 4 * u}" y="{220 + 4 * u}" width="{u}" height="{u}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="9 8"/>'
    return s + Gr("rotate(16 474 420)", platte(452, 384, u, u, EINS, "", sw=5)) + L("M446 430Q424 440 402 430", 5, "#fff") + L("M414 420L400 430L414 441", 5, "#fff") + txt(530, 312, "(x + 2)²", 44, "#fff")


@kachel(10)
def _():
    s = boden(PFLASTER, 400)
    s += r(226, 196, 300, 300, "#fff", 6, 10) + "".join(r(254, y, 36, 36, "#fff", 4.8, 5) + L(f"M314 {y + 18}H494", 8, STAHL_D) for y in (226, 286, 346, 406))
    s += "".join(L(f"M260 {y}L271 {y + 12}L290 {y - 16}", 9, GRUEN) for y in (244, 304, 364))
    return s + an(616, 424, 1.7, helm())


@kachel(11)
def _():
    """Wasserbogen mit Pfeilen, der höchste ist rot"""
    s = boden(WIESE, 440)
    f = lambda x: 214 + 0.0044 * (x - 390) ** 2
    d = "M" + "L".join(f"{x} {f(x):.1f}" for x in range(158, 624, 6))
    s += P("M118 440V404H196V440Z", "#c3ccd2", 5) + L(f"{d}", 24) + L(f"{d}", 15, "#8fd0f2")
    for x in range(222, 600, 84):
        g = x == 390
        y = f(x) + 16
        w = f"M{x} 456V{y:.0f}M{x - 14} {y + 16:.0f}L{x} {y:.0f}L{x + 14} {y + 16:.0f}"
        s += L(w, 13 if g else 11) + L(w, 7 if g else 5.4, ROT if g else "#fff")
    s += L("M110 458H676", 7) + "".join(ci(610 + a, 440 + b, c, "#8fd0f2", 3.4) for a, b, c in ((-20, -14, 7), (8, -26, 6), (28, -8, 8)))
    return s + txt(432, 322, "max", 31, ROT)


@kachel(12)
def _():
    """Ein Quadrat, dem vier Einer fehlen"""
    s = f'<rect width="780" height="526" fill="{PFLASTER}"/>'
    u = 44
    for j in range(7):
        for i in range(7):
            x, y = 130 + i * u, 190 + j * u
            if i < 4 and j < 4:
                continue
            if i < 4 and j > 3 or j < 4 and i > 3:
                continue
            n = (j - 4) * 3 + i - 4
            s += platte(x, y, u, u, EINS if n < 5 else "#f3f0e8", "", sw=5) if n < 5 else f'<rect x="{x}" y="{y}" width="{u}" height="{u}" fill="#f3f0e8" stroke="{INK}" stroke-width="4" stroke-dasharray="9 8"/>'
    s += platte(130, 190, 4 * u, 4 * u, XX, "x²", 56, 6)
    s += "".join(platte(130 + (4 + i) * u, 190, u, 4 * u, X, "x", 30) + platte(130, 190 + (4 + i) * u, 4 * u, u, X, "x", 30) for i in range(3))
    s += "".join(Gr(f"rotate({w} {x} {y})", platte(x - 22, y - 22, 44, 44, EINS, "1", 26)) for x, y, w in ((520, 380, 12), (584, 404, -9), (534, 450, -14), (606, 462, 10)))
    return s + L("M492 408Q470 424 452 424", 6) + L("M466 412L450 424L466 438", 6) + txt(596, 290, "(x + 3)² − 4", 42)


@kachel(13)
def _():
    """Garten mit Zaun"""
    s = boden(WIESE, 180) + r(182, 212, 340, 216, "#b98a5c", 0, 0)
    s += "".join(kraut(232 + i * 80, 302 + j * 96, 1.3) for i in range(4) for j in range(2))
    for x, y, b, h in ((176, 206, 352, 0), (176, 434, 352, 0), (176, 206, 0, 228), (528, 206, 0, 228)):
        s += L(f"M{x} {y}h{b}v{h}", 15) + L(f"M{x} {y}h{b}v{h}", 8, HOLZ)
    for x, y in [(176 + i * 88, y) for i in range(5) for y in (206, 434)] + [(x, 206 + j * 76) for j in (1, 2) for x in (176, 528)]:
        s += ci(x, y, 13, HOLZ_D, 5)
    return s + mass(182, 470, 522, 470, "x", 44, 30) + mass(576, 212, 576, 428, "10 − x", 44, -84)


@kachel(14)
def _():
    """Wippe im Gleichgewicht"""
    s = boden(WIESE, 440)
    s += P("M390 356L334 458H446Z", STAHL_D, 6) + L("M284 460H496", 7) + r(110, 336, 560, 20, GELB, 6, 9)
    for x, y in ((140, 272), (204, 272), (172, 208)):
        s += platte(x, y, 62, 62, XX, "x", 36)
    s += ci(296, 314, 21, ORANGE, 5)
    for i in range(7):
        s += ci(498 + (i % 4) * 45, 314 - (i // 4) * 43, 21, ORANGE, 5)
    return s + platte(408, 272, 62, 62, XX, "x", 36)


@kachel(15)
def _():
    """Zwei Schaukeln, zwei gleich große Flächen"""
    s = boden(WIESE, 430)
    for x in (92, 688):
        for a in (-44, 44):
            s += L(f"M{x} 186L{x + a} 470", 20) + L(f"M{x} 186L{x + a} 470", 10, ROT)
    s += L("M70 186H710", 22) + L("M70 186H710", 11, GELB)
    for x, t, f in ((248, "x(x + 5)", XX), (532, "(x + 2)²", X)):
        s += L(f"M{x - 78} 192V316M{x + 78} 192V316", 5) + r(x - 100, 314, 200, 84, f, 6, 12) + txt(x, 370, t, 40)
    return s + txt(390, 376, "=", 62)


@kachel(16)
def _():
    """Kiosk mit Zahlenrätsel"""
    s = boden(PFLASTER, 440)
    s += r(104, 206, 372, 270, "#f4e6cf", 6, 6) + r(134, 250, 312, 110, "#3b4754", 5, 4)
    s += an(212, 356, 0.95, brezel()) + an(330, 356, 0.95, brezel()) + r(82, 358, 416, 24, HOLZ, 5.6, 6) + txt(290, 444, "KIOSK", 46)
    for i in range(6):
        x = 86 + i * 68
        s += P(f"M{x} 232L{x + 6} 176H{x + 62}L{x + 68} 232Q{x + 34} 262 {x} 232Z", ROT if i % 2 == 0 else "#fff", 5.4)
    s += Gr("rotate(5 610 330)", r(516, 210, 196, 236, "#fff", 6, 6) + ci(614, 226, 9, ROT, 4) + txt(614, 296, "3x + 4", 44) + txt(614, 352, "=", 44) + txt(614, 410, "5x − 10", 44))
    return s


@kachel(17)
def _():
    """Einweihung: das Band wird durchgeschnitten"""
    s = boden(WIESE, 330) + _m.wimpel(-20, 150, 800, 150, 11, 44)
    for x in (96, 684):
        s += r(x - 13, 270, 26, 210, STAHL, 6, 5) + ci(x, 262, 19, GELB, 6)
    s += P("M108 336Q240 372 372 350L366 392Q240 412 108 376Z", ROT, 6) + P("M672 336Q560 372 430 356L438 398Q560 412 672 376Z", ROT, 6)
    s += Gr("translate(404 386) rotate(-90)", L("M-62 -24L44 16M-62 24L44 -16", 17) + L("M-62 -24L44 16M-62 24L44 -16", 9, STAHL) + "".join(f'<ellipse cx="-88" cy="{a * 32}" rx="30" ry="21" fill="none" stroke="{INK}" stroke-width="17"/><ellipse cx="-88" cy="{a * 32}" rx="30" ry="21" fill="none" stroke="{BLAU}" stroke-width="9"/>' for a in (-1, 1)) + ci(0, 0, 8, "#fff", 4))
    z = random.Random(3)
    for _i in range(26):
        x, y = z.randint(130, 650), z.randint(226, 330)
        s += Gr(f"rotate({z.randint(0, 90)} {x} {y})", r(x, y, 13, 9, z.choice([ROT, GELB, BLAU, GRUEN, LILA]), 2.6, 2))
    return s + an(596, 486, 1.25, helm())


@bild("ter8b", 780, 526)
def _():
    """Der ganze Lernbereich: der fertige Hof, ganz nah"""
    alle = "".join(BILDER[f"teil-{i}"][0]() for i in (0, 6, 12, 7, 8, 2, 11, 10, 5, 9, 4))
    return '<rect width="780" height="526" fill="#c6e9f8"/>' + Gr("translate(-382 -8) scale(1.14)", alle)


def speichere(namen):
    ORDNER.mkdir(parents=True, exist_ok=True)
    for name in namen:
        f, b, h = BILDER[name]
        inhalt = f'<g stroke-linecap="round" stroke-linejoin="round">{f()}</g>'
        rand = ' preserveAspectRatio="xMidYMax slice"' if name.startswith("te-") else ""
        ziel = ORDNER.parent if name == "ter8b" else ORDNER
        (ziel / f"{name}.svg").write_text(
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {b} {h}"{rand}>{inhalt}</svg>\n', encoding="utf-8"
        )
    print(len(namen), "Bilder in", ORDNER)


if __name__ == "__main__":
    speichere(sys.argv[1:] or list(BILDER))

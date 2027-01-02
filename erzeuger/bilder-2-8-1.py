"""Bilder für Modul 2.8.1 (Das ist Kuhnst!): die vierzehn Kühe der Pixelalm, P. Ixel und V. Ektor mit ihren Leuten, Titelbilder,
Übersicht, Bilder in den Stunden.

Aufruf im Ordner der Webseite: python3 erzeuger/bilder-2-8-1.py                   alles
                               python3 erzeuger/bilder-2-8-1.py i281-3 graf       nur diese Bilder

Ergebnis:
  bilder/informatik/i281.svg, i281-1.svg …   Titelbilder der Kacheln
  bilder/kuhnst/*.svg                        Alm, Kühe und Muster für die Übersicht, Bilder in den Stunden
  bilder/kuhnst/kopf-….svg                   Gesichter für die Spiele
  bilder/figuren/ixel.svg, graf.svg …        die Figuren einzeln

Die Bausteine kommen aus bilder-2-8-3.py und den Dateien, die dort geladen werden. Kurze Namen:
P Pfad, L Linie, ci Kreis, ell Ellipse, r Rechteck, txt Text, Gr Gruppe, an(x, y, k, …) an eine Stelle setzen.
Alle Figuren stehen mit der Mitte ihrer Füße auf dem Punkt (x, y), k ist der Maßstab.

Jede Kuh besteht auf der Übersicht aus zwei Dateien: fell-3.svg ist die Fläche, auf der das Muster liegt (als Maske),
kuh-3.svg sind alle Linien darüber. So kann die Webseite ein Bild aus der Werkstatt auf die Kuh legen.

Die Namen sind Wortspiele: P. Ixel (Pixel), V. Ektor (Vektor), R. G. Bär (RGB), C. M. Yak (CMYK), J. P. Gams (JPG),
P. N. Gans (PNG), G. I. Fink (GIF), S. V. Geier (SVG), T. I. Fuchs (TIF), Bea Zier (Bézier), Graf Ik (Grafik).
Die Kühe: Karola (Karo), Gitti (Gitter), Farbiola (Farbe), Fotini (Foto), Mona Tage (Montage), Elli Pse (Ellipse),
Orna Ment (Ornament), Knotilde (Knoten), Vera Inigung (Vereinigung), Stiftanie (Stift), Genia L. (genial), Umrissa (Umriss),
Polly Tur (Politur), Fina Le (Finale).
"""

# ruff: noqa: F821 (viele Namen kommen erst beim Laden der anderen Dateien dazu)
import importlib.util
import math
import random
import sys
from pathlib import Path

_dazu281 = sys.argv[1:]
sys.argv = ["x", "nichts"]
_s = importlib.util.spec_from_file_location("paula283", Path(__file__).with_name("bilder-2-8-3.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("__")})
sys.argv = ["x"] + _dazu281
nur = _dazu281
ORDNER = Path("bilder/kuhnst")
TITEL, TEILE, FIGUREN, KOEPFE = {}, {}, {}, {}

titel = lambda name: merke(TITEL, name)
teil = lambda name, b=520, h=420: merke(TEILE, name, b, h)
figur = lambda name, *k: merke(FIGUREN, name, *k)

GRUEN, BLAU, ROT = "#3aa01e", "#1d7ca1", "#a5140d"  # Farben der Schule
GOLD = "#ffd21f"
WEISS, WEISS_D = "#ffffff", "#dfe7ea"
ROSA, ROSA_D = "#f6b3b0", "#dd8683"
HORN, HORN_D = "#f0dfb8", "#c9ad74"
HUF = "#4a3a30"
_nr = [0]


def maske(form, inhalt):
    """Zeigt inhalt nur innerhalb der Form (d eines Pfads)"""
    _nr[0] += 1
    i = f"k{_nr[0]}"
    return f'<clipPath id="{i}"><path d="{form}"/></clipPath><g clip-path="url(#{i})">{inhalt}</g>'


# ================= Köpfe =================
def horn(s, x, y, k=1, w=0):
    return Gr(
        f"translate({x} {y}) scale({s * k} {k}) rotate({w})",
        P("M-6 5C2 -2 8 -12 8 -24C18 -14 18 2 8 11Z", HORN, 4) + L("M5 0C9 -5 10 -10 10 -13", 2.6, HORN_D),
    )


def ohr(s, x, y, f=WEISS, innen=ROSA, w=0):
    """Ohr, steht waagrecht ab"""
    return Gr(
        f"translate({x} {y}) scale({s} 1) rotate({w})",
        P("M0 -6C10 -18 30 -18 38 -5C34 10 16 14 0 8Z", f, 4.4) + P("M9 -3C16 -10 26 -10 30 -4C26 3 16 5 9 3Z", innen, 0),
    )


def kuhkopf(
    f=WEISS,
    augen_="auf",
    blick=(0, 0),
    mund="froh",
    hoerner=True,
    schopf="#8a5a33",
    fleck="",
    lid=None,
    wimpern=True,
    vorn="",
    hinten="",
    maul=ROSA,
    marke=False,
):
    """Kopf von vorn, Mitte zwischen den Augen bei (0, 0), etwa 60 breit und 76 hoch. fleck liegt auf dem Fell"""
    FORM = "M-27 -18C-26 -32 -14 -36 0 -36C14 -36 26 -32 27 -18C28 -4 24 10 21 22C12 30 -12 30 -21 22C-24 10 -28 -4 -27 -18Z"
    o = hinten
    if hoerner:
        o += horn(-1, -17, -30) + horn(1, 17, -30)
    o += ohr(-1, -24, -18, f, w=8) + ohr(1, 24, -18, f, w=8)
    if marke:
        o += r(31, -14, 13, 11, "#ffd21f", 2, 2.6)
    o += P(FORM, f, 5) + (maske(FORM, fleck) + P(FORM, "none", 5) if fleck else "")
    o += P("M-31 24C-31 10 -17 6 0 6C17 6 31 10 31 24C30 38 16 44 0 44C-16 44 -30 38 -31 24Z", maul, 5)
    o += ell(-12, 19, 4.4, 5.6, ROSA_D, 0) + ell(12, 19, 4.4, 5.6, ROSA_D, 0)
    o += mund_(0, 30, mund, 0.9) + augen(0, -9, 10.5, 12.5, blick, augen_, lid or f, 13, 5.8)
    if wimpern and augen_ != "zu":
        o += L("M-25 -16L-30 -21M-22 -21L-25 -27M25 -16L30 -21M22 -21L25 -27", 2.8)
    if schopf:
        o += P("M-15 -33C-18 -44 -8 -48 -3 -43C0 -51 11 -50 12 -42C19 -42 20 -33 15 -31C8 -22 2 -24 0 -28C-4 -22 -12 -24 -15 -33Z", schopf, 4)
    return o + vorn


# ================= Kuh von der Seite: Linien und Fell getrennt =================
RUMPF = "M-62 -108C-40 -117 44 -118 68 -109C85 -102 88 -82 84 -60C82 -44 74 -37 60 -36C36 -31 -28 -31 -48 -37C-66 -43 -72 -60 -72 -78C-72 -94 -70 -105 -62 -108Z"
GRAST = "M-46 -111C-20 -117 44 -118 68 -109C85 -102 88 -82 84 -60C82 -44 74 -37 60 -36C36 -31 -24 -31 -46 -37C-60 -35 -76 -38 -88 -48C-94 -54 -95 -60 -92 -66C-84 -86 -70 -104 -46 -111Z"
# Lage des Kopfs: Mitte zwischen den Augen, Maßstab, Drehung. Und die Stelle für die Glocke
POSEN = {"steht": (-62, -128, 1, 0), "grast": (-96, -34, 0.94, 10), "liegt": (-62, -98, 1, 0), "geht": (-62, -128, 1, 0)}
GLOCKE = {"steht": (-60, -70), "grast": (-52, -50), "liegt": (-60, -42), "geht": (-60, -70)}


STUMPF = 'stroke-linecap="butt"'


def bein(x, y=-35, w=0, f=WEISS, hinten=False):
    """Bein ab dem Bauch bis zum Boden, w dreht es um die Hüfte. Oben verdeckt es der Umriss des Rumpfs"""
    return Gr(
        f"translate({x} {y}) rotate({w})",
        L("M0 0V26", 22.5, TINTE, STUMPF) + L("M0 0V26", 13.5, WEISS_D if hinten else f, STUMPF) + P("M-9 22H9L10 35H-10Z", HUF, 4.2),
    )


def schwanz(f=WEISS, knoten_=False, quaste="#8a5a33"):
    o = L("M80 -100C98 -98 100 -78 97 -60", 12, TINTE) + L("M80 -100C98 -98 100 -78 97 -60", 5, f)
    if knoten_:
        o += ell(99, -76, 9, 7, f, 4) + L("M93 -79C98 -73 102 -73 106 -79", 2.6)
    return o + P("M91 -62C86 -46 90 -34 99 -28C107 -36 110 -50 103 -62Z", quaste, 4)


def euter():
    return P("M16 -37C14 -24 20 -19 30 -19C40 -19 46 -24 44 -37Z", ROSA, 4) + L("M24 -19V-13M36 -19V-13", 6) + L("M24 -19V-14M36 -19V-14", 2, ROSA)


def rumpf(pose):
    """Die Flächen, auf denen das Muster liegt"""
    if pose == "liegt":
        return ["M-62 -76C-40 -86 46 -88 70 -76C90 -66 96 -44 92 -24C90 -10 80 -4 64 -4H-54C-70 -6 -76 -24 -76 -44C-76 -62 -72 -72 -62 -76Z"]
    return [GRAST] if pose == "grast" else [RUMPF]


def kuhlinien(pose, kopf, f=WEISS, euter_=True, knoten_=False, quaste="#8a5a33", dazu="", band="#a5140d"):
    """Alles an der Kuh außer dem Fell. dazu: was vor dem Körper liegt"""
    if pose == "liegt":
        F = rumpf(pose)[0]
        o = Gr("translate(8 32)", schwanz(f, knoten_, quaste))
        o += P(F, "none", 5) + f'<path d="M-50 -6C-20 -14 50 -14 88 -24C88 -10 80 -5 64 -5H-54Z" fill="#000" opacity=".08"/>'
        o += P("M-58 -18C-44 -24 -26 -22 -20 -14C-18 -8 -22 -3 -30 -3H-56C-64 -4 -66 -14 -58 -18Z", f, 4.6) + P("M-64 -16H-52V-3H-64C-70 -4 -70 -14 -64 -16Z", HUF, 4)
        o += P("M30 -24C44 -34 64 -32 70 -20C72 -10 66 -3 56 -3H36", f, 4.6) + P("M26 -16H40V-3H26C20 -4 20 -14 26 -16Z", HUF, 4)
    else:
        gang = (-12, 14, 12, -14) if pose == "geht" else (0, 0, 0, 0)
        o = schwanz(f, knoten_, quaste)
        o += bein(-26, w=gang[0], hinten=True) + bein(66, w=gang[2], hinten=True)
        o += (euter() if euter_ else "") + bein(-50, w=gang[1], f=f) + bein(48, w=gang[3], f=f)
        o += "".join(P(d, "none", 5) for d in rumpf(pose))
        o += '<path d="M-50 -38C-28 -31 36 -31 60 -36C74 -37 82 -44 84 -60C70 -48 10 -44 -60 -52C-58 -46 -56 -40 -50 -38Z" fill="#000" opacity=".08"/>'
    x, y, k, w = POSEN[pose]
    gx, gy = GLOCKE[pose]
    if band and pose != "grast":
        o += L(f"M{gx - 14} {gy - 22}C{gx - 8} {gy - 6} {gx + 12} {gy - 6} {gx + 20} {gy - 24}", 11, TINTE)
        o += L(f"M{gx - 14} {gy - 22}C{gx - 8} {gy - 6} {gx + 12} {gy - 6} {gx + 20} {gy - 24}", 4.6, band)
    elif band:
        o += L("M-66 -92C-56 -78 -54 -60 -58 -42", 11, TINTE) + L("M-66 -92C-56 -78 -54 -60 -58 -42", 4.6, band)
    return o + dazu + Gr(f"translate({x} {y}) rotate({w}) scale({k})", kopf)


def kuh(x, y, k=1, pose="steht", fell="", kopf=None, spiegel=False, f=WEISS, **mehr):
    """Ganze Kuh mit Fell. fell: was innerhalb der Körperform gezeichnet wird"""
    F = rumpf(pose)
    o = "".join(f'<path d="{d}" fill="{f}"/>' for d in F)
    if fell:
        o += "".join(maske(d, fell) for d in F)
    return an(x, y, k, o + kuhlinien(pose, kopf if kopf is not None else kuhkopf(f), f, **mehr), spiegel)


# ================= Kühe und andere, die aufrecht stehen =================
def rumpf_steht(f, bauch=None, flecken_="", b=40, h=92):
    """Birnenförmiger Körper auf zwei Hufen, Schultern bei -h"""
    F = f"M-{b * 0.62:.0f} -{h}C-{b * 1.05:.0f} -{h * 0.72:.0f} -{b * 1.2:.0f} -{h * 0.3:.0f} -{b * 0.86:.0f} -10C-{b * 0.5:.0f} -3 {b * 0.5:.0f} -3 {b * 0.86:.0f} -10C{b * 1.2:.0f} -{h * 0.3:.0f} {b * 1.05:.0f} -{h * 0.72:.0f} {b * 0.62:.0f} -{h}Z"
    o = P(F, f, 5) + (maske(F, flecken_) + P(F, "none", 5) if flecken_ else "")
    if bauch:
        o += ell(0, -h * 0.38, b * 0.58, h * 0.32, bauch, 0)
    return o


def hufe(x=19, f=HUF):
    return "".join(P(f"M{s * x - 14} 0C{s * x - 15} -12 {s * x - 8} -16 {s * x} -16C{s * x + 8} -16 {s * x + 15} -12 {s * x + 14} 0Z", f, 4.4) for s in (-1, 1))


def eckig_(*K, f="#2b2b2b", q=8):
    """Flecken aus Kästchen: jede Zeile [x, y, 'Muster']"""
    o = ""
    for x, y, zeilen in K:
        for j, z in enumerate(zeilen):
            for i, c in enumerate(z):
                if c == "#":
                    o += f'<rect x="{x + i * q}" y="{y + j * q}" width="{q + 0.8}" height="{q + 0.8}" fill="{f}"/>'
    return o


def rund_(*K, f="#2b2b2b"):
    return "".join(f'<path d="{d}" fill="{f}"/>' for d in K)


PIXFLECK = ((-34, -84, ["..###", ".#####", "######", ".####", "..##"]), (2, -50, ["..###", ".#####", "#######", "#######", ".####", "..##"]), (-40, -34, ["###", "####", "####", ".##"]))
VEKFLECK = (
    "M-30 -84C-16 -94 2 -82 -4 -66C-10 -52 -30 -52 -36 -62C-40 -72 -38 -78 -30 -84Z",
    "M14 -56C30 -62 46 -46 42 -28C38 -12 20 -10 10 -20C0 -32 2 -50 14 -56Z",
    "M-40 -34C-28 -36 -18 -24 -24 -12C-30 -4 -42 -8 -46 -16C-48 -26 -46 -32 -40 -34Z",
)


def pinsel_(w=0, f="#e8483b", k=1):
    """Pinsel, die Hand hält ihn im Ursprung"""
    return Gr(
        f"rotate({w}) scale({k})",
        L("M0 14V-30", 10, TINTE) + L("M0 14V-30", 4.6, "#c98a4b") + r(-7, -44, 14, 14, "#cfd8dc", 2, 3.4) + P("M-7 -44C-10 -58 -4 -64 0 -72C5 -64 10 -58 7 -44Z", f, 3.6),
    )


def schleife_pix(x, y, f="#e8483b", q=6):
    """Haarschleife aus Kästchen"""
    M = ["##...##", "###.###", "#######", "###.###", "##...##"]
    o = "".join(f'<rect x="{x + (i - 3.5) * q:.1f}" y="{y + (j - 2.5) * q:.1f}" width="{q + 0.3}" height="{q + 0.3}" fill="{f}" stroke="{TINTE}" stroke-width="5.5"/>' for j, z in enumerate(M) for i, c in enumerate(z) if c == "#")
    return o + "".join(f'<rect x="{x + (i - 3.5) * q:.1f}" y="{y + (j - 2.5) * q:.1f}" width="{q + 0.3}" height="{q + 0.3}" fill="{"#a5140d" if i == 3 else f}"/>' for j, z in enumerate(M) for i, c in enumerate(z) if c == "#")


def ixel(x, y, k=1, arme=("huefte", "haelt"), haelt=("", None), mund="froh", blick=(0, 0), augen_="auf", spiegel=False, kopf=0):
    """P. Ixel, die Kuh mit den eckigen Flecken"""
    haelt = (haelt[0], pinsel_(12) if haelt[1] is None else haelt[1])
    o = L("M30 -26C58 -24 66 -44 62 -62", 11, TINTE) + L("M30 -26C58 -24 66 -44 62 -62", 4.6, WEISS) + r(53, -82, 18, 18, "#2b2b2b", 0, 4)
    o += hufe() + rumpf_steht(WEISS, None, eckig_(*PIXFLECK))
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 30, -84, WEISS, HUF, h)
    K = kuhkopf(WEISS, augen_, blick, mund, hoerner=False, schopf="", fleck=eckig_((4, -38, [".###", "####", "####", ".###", "..#"])), vorn=schleife_pix(0, -40))
    return an(x, y, k, o + Gr(f"translate(0 -122) rotate({kopf}) scale(1.06)", K), spiegel)


def ektor(x, y, k=1, arme=("haelt", "huefte"), haelt=(None, ""), mund="grinst", blick=(0, 0), augen_="auf", spiegel=False, kopf=0):
    """V. Ektor, der Stier mit den glatten Flecken"""
    BLEI = Gr("rotate(-14)", L("M0 14V-44", 13, TINTE) + L("M0 14V-44", 6.5, GOLD) + P("M-6.500 -44L0 -60L6.500 -44Z", "#ffe0c2", 3.4) + P("M-2.5 -54L0 -60L2.5 -54Z", TINTE, 1))
    haelt = (BLEI if haelt[0] is None else haelt[0], haelt[1])
    o = L("M32 -26C60 -24 68 -44 64 -62", 11, TINTE) + L("M32 -26C60 -24 68 -44 64 -62", 4.6, WEISS) + P("M56 -62C50 -76 58 -84 64 -90C72 -84 78 -74 72 -62Z", "#8b3f1c", 4)
    o += hufe(21) + rumpf_steht(WEISS, None, rund_(*VEKFLECK, f="#8b3f1c"), 44, 94)
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 33, -86, WEISS, HUF, h)
    o += P("M0 -92C-10 -100 -24 -102 -26 -92C-26 -82 -12 -82 0 -90C12 -82 26 -82 26 -92C24 -102 10 -100 0 -92Z", BLAU, 4) + ci(0, -91, 5, BLAU, 3.4)
    RING = f'<path d="M-9 32A9 9 0 1 0 9 32" fill="none" stroke="{TINTE}" stroke-width="7.5"/><path d="M-9 32A9 9 0 1 0 9 32" fill="none" stroke="{GOLD}" stroke-width="3.6"/>'
    K = kuhkopf(
        WEISS, augen_, blick, mund, hoerner=False, schopf="#8b3f1c", fleck='<path d="M-30 -36C-8 -40 -2 -14 -12 0C-22 8 -34 -4 -34 -16Z" fill="#8b3f1c"/>', wimpern=False, vorn=Gr("translate(0 6)", RING),
        hinten=horn(-1, -22, -26, 1.45, -18) + horn(1, 22, -26, 1.45, -18),
    )
    return an(x, y, k, o + Gr(f"translate(0 -126) rotate({kopf}) scale(1.1)", K), spiegel)


# ================= Graf Ik, Truthahn und Galerist =================
PUTE, PUTE_D, PUTE_H = "#5b3b2b", "#3c261b", "#8a6047"


def graf(x, y, k=1, laune="naserümpf", arme=("huefte", "zeigt"), haelt=("", ""), blick=(0, 0), spiegel=False, kopf=0):
    """laune: naserümpf, entsetzt oder froh"""
    o = ""
    for i in range(9):  # Federrad
        w = -80 + i * 20
        o += Gr(f"translate(0 -52) rotate({w})", P("M-9 -24C-17 -62 -16 -88 0 -98C16 -88 17 -62 9 -24Z", PUTE if i % 2 else PUTE_H, 4) + P("M-13 -76C-11 -90 -6 -94 0 -98C6 -94 11 -90 13 -76C6 -80 -6 -80 -13 -76Z", "#f2e2c4", 3.4) + P("M-14 -70C-5 -75 5 -75 14 -70L14 -66C5 -70 -5 -70 -14 -66Z", "#d9731f", 0))
    o += "".join(L(f"M{s * 14} -14V-2M{s * 14 - 9} 0L{s * 14} -6L{s * 14 + 9} 0", 5.4, "#c76a1d") for s in (-1, 1))
    o += P("M-36 -52C-38 -86 -18 -100 0 -100C18 -100 38 -86 36 -52C34 -24 18 -12 0 -12C-18 -12 -34 -24 -36 -52Z", PUTE, 5)
    o += P("M-20 -96L0 -60L20 -96L12 -102H-12Z", "#fff", 4) + P("M-31 -84C-22 -96 -12 -100 -12 -100L-2 -58L-18 -40C-28 -52 -32 -68 -31 -84Z", "#2c3a4a", 4) + P("M31 -84C22 -96 12 -100 12 -100L2 -58L18 -40C28 -52 32 -68 31 -84Z", "#2c3a4a", 4)
    o += ci(0, -50, 3, GOLD, 2.4) + ci(0, -38, 3, GOLD, 2.4)
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 30, -82, PUTE_H, PUTE_D, h, 15, 8.5)
    K = P("M-13 20C-15 4 -14 -8 -10 -18C-22 -26 -24 -46 -12 -56C-2 -64 16 -62 22 -50C28 -36 20 -22 12 -18C14 -6 15 8 14 20Z", "#7fb6cf", 5)
    K += P("M-12 -16C-16 -4 -14 8 -8 16C-2 22 8 22 12 14C15 4 14 -8 11 -17C4 -12 -6 -12 -12 -16Z", "#d33a2c", 4) + ci(-5, 4, 4.5, "#e8635a", 0) + ci(5, 9, 4, "#e8635a", 0) + ci(3, -3, 3.4, "#e8635a", 0)
    ae = {"naserümpf": "genervt", "entsetzt": "auf", "froh": "auf"}[laune]
    K += augen(4, -40, 8.5, 9.5 if laune != "entsetzt" else 11, blick, ae, "#7fb6cf", 10.5, 4.6, wimpern=False)
    if laune == "froh":
        K += P("M4 -32L24 -25L6 -18C2 -22 1 -27 4 -32Z", "#f0a92b", 4) + P("M6 -22L19 -18L7 -12C4 -15 4 -19 6 -22Z", "#d98a1f", 3.6)
    elif laune == "entsetzt":
        K += P("M2 -33L24 -32L6 -22C2 -25 1 -29 2 -33Z", "#f0a92b", 4) + P("M4 -20L19 -10L6 -10C3 -13 3 -17 4 -20Z", "#d98a1f", 3.6)
    else:
        K += P("M3 -33C14 -36 24 -28 27 -19C20 -22 12 -20 5 -19C2 -24 1 -29 3 -33Z", "#f0a92b", 4) + L("M8 -25L20 -24", 2.6)
    K += P("M6 -31C14 -28 17 -16 13 -2C10 2 5 2 4 -3C6 -12 3 -20 2 -26Z", "#d33a2c", 4)  # Stirnzapfen
    K += f'<circle cx="14.5" cy="-40" r="12.5" fill="#dff3fd" fill-opacity=".35" stroke="{TINTE}" stroke-width="6.4"/><circle cx="14.5" cy="-40" r="12.5" fill="none" stroke="{GOLD}" stroke-width="2.8"/>' + L("M26 -36C34 -20 30 0 22 16", 2.4, "#c98a05")
    K += Gr("translate(2 -58) rotate(6)", r(-15, -32, 30, 32, "#22303c", 2, 4.6) + r(-15, -12, 30, 7, ROT, 0, 3) + r(-25, -4, 50, 8, "#22303c", 4, 4.6))
    return an(x, y, k, o + Gr(f"translate(0 -104) rotate({kopf})", K), spiegel)


# ================= R. G. Bär und C. M. Yak =================
BAER, BAER_D, BAER_H = "#8d5a34", "#6b4224", "#d9ac7c"


def drei_kreise(x, y, k=1, art="rgb"):
    F = [("#ff2a2a", "#22c43a", "#2f55ff"), ("#00aeef", "#ec008c", "#ffe100")][art != "rgb"]
    q = 'style="mix-blend-mode:screen"' if art == "rgb" else 'style="mix-blend-mode:multiply"'
    o = "".join(f'<circle cx="{a}" cy="{b}" r="12" fill="{f}" {q}/>' for (a, b), f in zip(((0, -7.5), (-7.5, 5.5), (7.5, 5.5)), F))
    return Gr(f"translate({x} {y}) scale({k})", f'<g style="isolation:isolate">{"<circle r=\'22\' fill=\'#111\'/>" if art == "rgb" else "<circle r=\'22\' fill=\'#fff\'/>"}{o}</g>')


def scheinwerfer(w=0, f="#ffe14d", k=1):
    """Handscheinwerfer, der Griff liegt im Ursprung, das Licht geht nach oben"""
    return Gr(f"rotate({w}) scale({k})", r(-5, -8, 10, 20, "#4b5a63", 3, 3.6) + P("M-10 -8H10L17 -34H-17Z", "#2c3a44", 4) + ell(0, -34, 17, 6, f, 4))


def rgbaer(x, y, k=1, arme=("winkt", "haelt"), haelt=("", None), mund="froh", blick=(0, 0), augen_="auf", brille=True, spiegel=False, kopf=0):
    haelt = (haelt[0], scheinwerfer(18, "#fff3a8") if haelt[1] is None else haelt[1])
    o = ell(-20, -5, 20, 10, BAER_D, 4.4) + ell(20, -5, 20, 10, BAER_D, 4.4)
    o += P("M-34 -96C-50 -74 -56 -34 -42 -12C-24 -3 24 -3 42 -12C56 -34 50 -74 34 -96Z", BAER, 5)
    o += P("M-34 -96C-46 -80 -51 -60 -51 -40C-30 -32 30 -32 51 -40C51 -60 46 -80 34 -96Z", "#1c262b", 5) + drei_kreise(0, -62, 1.1)
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 36, -86, BAER, BAER_D, h, 19, 11)
    K = "".join(ci(s * 29, -28, 13, BAER, 5) + ci(s * 29, -28, 6, BAER_H, 0) for s in (-1, 1))
    K += P("M-38 0C-40 -28 -22 -42 0 -42C22 -42 40 -28 38 0C36 26 20 34 0 34C-20 34 -36 26 -38 0Z", BAER, 5) + ell(0, 15, 20, 15, BAER_H, 3.6)
    K += ell(0, 7, 8, 5.5, "#1c100a", 3) + L("M0 12V17", 3) + mund_(0, 17, mund, 0.85)
    if brille:
        K += P("M-30 -16H-4V-8C-4 2 -12 5 -18 5C-25 5 -30 1 -30 -8Z", "#11181b", 4) + P("M30 -16H4V-8C4 2 12 5 18 5C25 5 30 1 30 -8Z", "#11181b", 4) + L("M-5 -13H5", 5) + L("M-25 -11L-20 -2M9 -11L14 -2", 3, "#7fc8f0")
    else:
        K += augen(0, -9, 9.5, 11, blick, augen_, BAER, 15, 5.4, wimpern=False)
    return an(x, y, k, o + Gr(f"translate(0 -124) rotate({kopf})", K), spiegel)


YAK, YAK_D, YAK_H = "#6e5142", "#4c372c", "#a98770"
CMYK4 = ("#00aeef", "#ec008c", "#ffe100", "#1d1d1d")


def yak(x, y, k=1, arme=("huefte", "haelt"), haelt=("", None), mund="froh", blick=(0, 0), augen_="auf", spiegel=False, kopf=0):
    ROLLE = Gr("rotate(10)", L("M0 14V-16", 9, TINTE) + L("M0 14V-16", 4, "#c98a4b") + L("M0 -16H16V-34", 6) + r(-16, -48, 34, 15, "#ec008c", 4, 4))
    haelt = (haelt[0], ROLLE if haelt[1] is None else haelt[1])
    o = hufe(21)
    F = "M-32 -96C-52 -74 -60 -36 -54 -6L-44 -16L-36 -4L-27 -15L-18 -3L-9 -14L0 -3L9 -14L18 -3L27 -15L36 -4L44 -16L54 -6C60 -36 52 -74 32 -96Z"
    o += P(F, YAK, 5) + maske(F, "".join(L(f"M{-40 + i * 13} {-60 + (i % 3) * 8}C{-44 + i * 13} -40 {-42 + i * 13} -26 {-46 + i * 13.5} -12", 7, c) for i, c in enumerate((CMYK4[0], YAK_D, CMYK4[1], YAK_D, CMYK4[2], YAK_D, CMYK4[3])))) + P(F, "none", 5)
    o += P("M-22 -94L-26 -44H26L22 -94C10 -88 -10 -88 -22 -94Z", "#f4f7f8", 4.4) + drei_kreise(0, -66, 0.95, "cmyk")
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 34, -86, YAK, HUF, h, 18, 10.5)
    K = horn(-1, -26, -22, 1.5, -40) + horn(1, 26, -22, 1.5, -40) + ohr(-1, -28, -10, YAK, w=22) + ohr(1, 28, -10, YAK, w=22)
    K += P("M-30 -10C-30 -30 -16 -38 0 -38C16 -38 30 -30 30 -10C31 6 26 18 22 28C12 36 -12 36 -22 28C-26 18 -31 6 -30 -10Z", YAK, 5)
    K += P("M-25 26C-25 12 -14 8 0 8C14 8 25 12 25 26C24 38 14 43 0 43C-14 43 -24 38 -25 26Z", YAK_H, 4.6) + ell(-9, 20, 3.8, 5, YAK_D, 0) + ell(9, 20, 3.8, 5, YAK_D, 0) + mund_(0, 30, mund, 0.85)
    K += augen(0, -5, 10, 12, blick, augen_, YAK, 13.5, 5.6)
    K += P("M-30 -26C-34 -44 -14 -52 0 -50C16 -52 34 -44 30 -26C26 -18 22 -20 20 -26C17 -14 10 -13 8 -24C5 -12 -4 -11 -6 -23C-9 -12 -17 -14 -19 -25C-22 -18 -28 -19 -30 -26Z", YAK_D, 4.4)
    K += "".join(L(d, 5, c) for d, c in zip(("M-20 -42L-22 -28", "M-7 -46L-8 -30", "M7 -46L7 -31"), CMYK4))
    return an(x, y, k, o + Gr(f"translate(0 -124) rotate({kopf})", K), spiegel)


# ================= Die Dateiformate: Gams, Gans, Fink, Geier, Fuchs =================
GAMS, GAMS_D, GAMS_H = "#a8713f", "#5d3b22", "#f0dcb8"


def gams(x, y, k=1, mund="grinst", blick=(0, 0), augen_="auf", springt=False, spiegel=False, schild="JPG"):
    """J. P. Gams springt über Kleinigkeiten hinweg"""
    o = P("M58 -92C68 -96 74 -88 70 -80C66 -78 60 -80 56 -84Z", GAMS_D, 4)
    F = "M-44 -96C-20 -106 30 -104 54 -94C66 -86 64 -62 56 -52C34 -44 -16 -44 -38 -52C-50 -62 -54 -84 -44 -96Z"
    beine = ((-30, 34), (-16, 44), (34, -40), (46, -28)) if springt else ((-32, 0), (-18, 0), (34, 0), (48, 0))
    for i, (a, w) in enumerate(beine):
        f = GAMS_D if i in (1, 2) else GAMS
        o += Gr(f"translate({a} -56) rotate({w})", L("M0 0V44", 16, TINTE, STUMPF) + L("M0 0V44", 7.5, f, STUMPF) + P("M-6 41H6L8 54H-8Z", HUF, 3.8))
    o += P(F, GAMS, 5) + f'<path d="M-42 -95C-18 -105 30 -103 54 -94C36 -92 -20 -92 -44 -84Z" fill="{GAMS_D}"/>'
    o += P("M-50 -104C-40 -112 -22 -104 -20 -88C-22 -66 -34 -56 -44 -60C-54 -72 -56 -92 -50 -104Z", GAMS, 4.6)
    K = "".join(
        P(f"M{s * 6 - 5} -26C{s * 7 - 5} -46 {s * 10 - 4} -58 {s * 12 - 2} -66C{s * 17} -74 {s * 27} -70 {s * 25} -60C{s * 22} -64 {s * 18} -62 {s * 16 + 2} -54C{s * 12 + 4} -44 {s * 10 + 5} -36 {s * 8 + 5} -26Z", "#2b221d", 3.8)
        for s in (-1, 1)
    )
    K += ohr(-1, -18, -18, GAMS, GAMS_H, -14) + ohr(1, 18, -18, GAMS, GAMS_H, -14)
    K += P("M-22 -14C-22 -28 -10 -32 0 -32C10 -32 22 -28 22 -14C22 0 18 20 12 32C6 38 -6 38 -12 32C-18 20 -22 0 -22 -14Z", GAMS_H, 5)
    K += P("M-21 -18C-16 -24 -10 -20 -8 -10C-8 4 -10 20 -13 30C-18 20 -23 0 -21 -18Z", GAMS_D, 0) + P("M21 -18C16 -24 10 -20 8 -10C8 4 10 20 13 30C18 20 23 0 21 -18Z", GAMS_D, 0)
    K += ell(0, 25, 7, 5, "#2b221d", 3) + Gr("translate(0 29)", mund_(0, 0, mund, 0.66)) + augen(0, -8, 8.5, 10.5, blick, augen_, GAMS_D, 10.5, 5, wimpern=False)
    o += Gr("translate(-52 -122)", K)
    if schild:
        o += Gr("translate(8 -74)", r(-26, -14, 52, 27, "#fff", 5, 4) + txt(0, 7, schild, 18))
    return an(x, y, k, Gr("rotate(-9)", o) if springt else o, spiegel)


def gans(x, y, k=1, mund="froh", blick=(0, 0), augen_="auf", spiegel=False, schild="PNG", karo=True):
    """P. N. Gans, der Bauch ist durchsichtig: Dahinter sieht man das Karomuster der Grafikprogramme"""
    o = "".join(L(f"M{s * 13 + 4} -18V-3", 6, "#e0811c") + P(f"M{s * 13 + 4} -7L{s * 13 - 14} 1H{s * 13 + 12}Z", "#f59a2f", 4) for s in (-1, 1))
    F = "M-40 -60C-38 -84 -14 -84 6 -76C30 -70 52 -76 66 -92C70 -64 58 -30 30 -18C6 -10 -22 -14 -34 -30C-40 -40 -42 -50 -40 -60Z"
    karos = "".join(f'<rect x="{-50 + i * 11}" y="{-96 + j * 11}" width="11.4" height="11.4" fill="{"#c9d2d6" if (i + j) % 2 else "#fff"}"/>' for i in range(12) for j in range(9))
    o += P(F, "#fff", 5) + maske(F, karos if karo else "") + P(F, "none", 5)
    o += P("M4 -58C20 -66 42 -62 54 -72C54 -50 38 -34 18 -34C6 -36 0 -46 4 -58Z", "#fff", 4.4) + L("M18 -44C28 -44 36 -48 42 -54", 3)
    o += P("M-44 -58C-46 -84 -40 -98 -46 -116C-52 -134 -40 -150 -24 -150C-8 -150 2 -138 0 -124C-2 -106 -14 -96 -16 -76C-18 -60 -40 -50 -44 -58Z", "#fff", 5)
    o += P("M-46 -130L-76 -124C-78 -116 -70 -112 -62 -113L-44 -114Z", "#f59a2f", 4.4) + L("M-70 -119L-48 -121", 2.8)
    o += augen(-26, -130, 8.5, 10.5, blick, augen_, "#fff", 9.5, 5)
    o += L("M-42 -82C-32 -74 -22 -76 -15 -82", 10, TINTE) + L("M-42 -82C-32 -74 -22 -76 -15 -82", 4, BLAU)
    if schild:
        o += Gr("translate(-30 -62)", r(-25, -13, 50, 26, "#fff", 5, 4) + txt(0, 7, schild, 18))
    return an(x, y, k, o, spiegel)


def fink(x, y, k=1, mund="auf", spiegel=False, bilder=True, schild="GIF", w=0):
    """G. I. Fink, Distelfink. Er macht immer dieselben drei Bewegungen"""

    def einer(w, o=1):
        q = P("M18 -28L58 -12L54 -2L44 -6L46 4L10 -14Z", "#2b2b2b", 4) + L("M-4 -14V-2M10 -14V-2", 4, "#9a6a3c")
        q += P("M-26 -38C-22 -58 14 -58 26 -36C30 -20 12 -8 -4 -9C-20 -10 -30 -22 -26 -38Z", "#c98b53", 4.6) + ell(-8, -22, 12, 9, "#f6ead6", 0)
        q += P("M0 -40C14 -46 30 -36 44 -18C30 -14 10 -20 0 -40Z", "#2b2b2b", 4) + P("M8 -36C20 -36 30 -28 36 -20C26 -20 14 -26 8 -36Z", GOLD, 0)
        q += ci(-16, -54, 19, "#f6ead6", 4.6) + P("M-34 -58C-34 -68 -26 -73 -18 -72C-10 -68 -10 -48 -16 -40C-26 -40 -34 -48 -34 -58Z", "#d33a2c", 0) + P("M-20 -73C-6 -76 4 -66 3 -52C0 -44 -6 -42 -8 -44C-4 -56 -8 -68 -20 -73Z", "#2b2b2b", 0) + f'<circle cx="-16" cy="-54" r="19" fill="none" stroke="{TINTE}" stroke-width="4.6"/>'
        q += P("M-32 -60L-54 -62L-34 -52Z", "#f4d9a8", 3.6) + P("M-33 -51L-50 -46L-30 -45Z", "#e3bd7c", 3.6) + ci(-20, -58, 5, "#fff", 2.6) + ci(-21, -58, 2.5, "#111", 0)
        return f'<g transform="translate(0 {-26 if w else 0}) rotate({w} 0 -30)" opacity="{o}">{q}</g>'

    o = (Gr("translate(-44 0)", einer(-16, 0.28)) + Gr("translate(44 0)", einer(16, 0.28)) if bilder else "") + Gr("scale(1.25)", einer(w))
    if schild:
        o += Gr("translate(34 -96)", r(-24, -13, 48, 26, "#fff", 5, 4) + txt(0, 7, schild, 18))
    return an(x, y, k, o, spiegel)


def griff_(x, y, w=0, l=26, f="#8ed6f8"):
    """Knoten mit zwei Griffen wie in der Vektorwerkstatt"""
    return Gr(f"translate({x} {y}) rotate({w})", L(f"M-{l} 0H{l}", 3, "#1766b0") + ci(-l, 0, 5, f, 2.8) + ci(l, 0, 5, f, 2.8) + r(-6, -6, 12, 12, GOLD, 1, 3))


def geier(x, y, k=1, mund="froh", blick=(0, 0), augen_="auf", spiegel=False, schild="SVG", fliegt=False):
    """S. V. Geier, Bartgeier. Aus jeder Höhe sieht er alles gleich scharf"""
    BR, BR_D, HE = "#5c4632", "#3b2b1e", "#f0b46a"
    o = ""
    if fliegt:
        o += P("M-14 -74C-50 -104 -96 -98 -124 -70L-112 -62L-118 -50L-102 -50L-104 -38L-86 -42L-82 -30C-58 -44 -34 -46 -14 -46Z", BR, 5) + P("M14 -74C50 -104 96 -98 124 -70L112 -62L118 -50L102 -50L104 -38L86 -42L82 -30C58 -44 34 -46 14 -46Z", BR, 5)
    o += P("M-16 -18L-22 0L-8 -6L0 4L8 -6L22 0L16 -18Z", BR_D, 4)
    o += "".join(L(f"M{s * 12} -12V-2M{s * 12 - 8} 0L{s * 12} -5L{s * 12 + 8} 0", 5, "#8c7a62") for s in (-1, 1)) if not fliegt else ""
    o += P("M-32 -52C-34 -84 -18 -98 0 -98C18 -98 34 -84 32 -52C30 -26 16 -12 0 -12C-16 -12 -30 -26 -32 -52Z", HE, 5)
    if not fliegt:
        for s in (-1, 1):
            o += Gr(f"scale({s} 1)", P("M24 -90C46 -84 54 -50 46 -14C40 -20 38 -22 36 -14C32 -20 30 -22 27 -18C22 -40 18 -70 24 -90Z", BR, 5) + L("M36 -66C40 -50 40 -38 39 -28M30 -62C32 -48 32 -38 31 -28", 2.6, BR_D))
    K = P("M-24 2C-28 -20 -18 -34 0 -34C18 -34 28 -20 24 2C20 18 -20 18 -24 2Z", "#fbe6c6", 5)
    K += P("M-25 -12C-14 -20 -4 -14 0 -6C4 -14 14 -20 25 -12C24 -4 14 2 8 -2C6 6 6 20 0 32C-6 20 -6 6 -8 -2C-14 2 -24 -4 -25 -12Z", "#211a16", 0)
    K += augen(0, -10, 9, 10.5, blick, augen_, "#fbe6c6", 11.5, 5, weiss="#ffe9a8", wimpern=False) + P("M-8 -2C-4 -8 4 -8 8 -2C8 8 4 16 0 20C-4 16 -8 8 -8 -2Z", "#cfd3d6", 4) + L("M-4 20L-6 34M0 21V38M4 20L6 34", 3.4, "#211a16")
    o += Gr("translate(0 -112)", K)
    if schild:
        o += Gr("translate(0 -42)", r(-25, -13, 50, 26, "#fff", 5, 4) + txt(0, 7, schild, 18))
    return an(x, y, k, o, spiegel)


FUCHS, FUCHS_D = "#e2762c", "#a94d14"


def fuchs281(x, y, k=1, mund="schief", blick=(0, 0), augen_="genervt", spiegel=False, schild="TIF"):
    """T. I. Fuchs schleppt alles mit, was er hat"""
    o = P("M36 -20C64 -20 78 -48 66 -74C60 -62 48 -56 38 -44Z", FUCHS, 4.6) + P("M66 -74C72 -62 72 -52 66 -44C62 -50 58 -56 58 -62Z", "#fff", 3.6)
    o += r(-46, -150, 92, 96, "#4c7a3f", 16, 5) + r(-40, -174, 80, 26, "#c98a4b", 13, 4.6) + "".join(ci(s * 40, -161, 9, "#e0ab72", 4) for s in (-1, 1)) + r(-56, -128, 16, 44, "#3d6332", 6, 4.4) + r(40, -128, 16, 44, "#3d6332", 6, 4.4) + L("M-22 -150V-120M22 -150V-120", 7) + L("M-22 -150V-120M22 -150V-120", 3, "#e0ab72")
    o += ell(-17, -5, 16, 9, "#2b221d", 4.2) + ell(17, -5, 16, 9, "#2b221d", 4.2)
    o += P("M-25 -76C-36 -54 -38 -26 -28 -10C-14 -3 14 -3 28 -10C38 -26 36 -54 25 -76Z", FUCHS, 5) + ell(0, -30, 17, 22, "#fff", 0)
    o += L("M-20 -74C-24 -56 -24 -42 -20 -30M20 -74C24 -56 24 -42 20 -30", 9, TINTE) + L("M-20 -74C-24 -56 -24 -42 -20 -30M20 -74C24 -56 24 -42 20 -30", 4, "#e0ab72")
    for s in (-1, 1):
        o += pfotenarm(s, "vor", 26, -70, FUCHS, "#2b221d", "", 14, 8.5)
    K = "".join(P(f"M{s * 12} -24L{s * 30} -48L{s * 32} -14Z", FUCHS, 4.6) + P(f"M{s * 19} -26L{s * 27} -37L{s * 28} -20Z", "#2b221d", 0) for s in (-1, 1))
    K += P("M-34 -10C-30 -28 -14 -32 0 -32C14 -32 30 -28 34 -10C26 8 12 18 0 26C-12 18 -26 8 -34 -10Z", FUCHS, 5) + P("M-32 -8C-20 -8 -8 0 0 8C8 0 20 -8 32 -8C24 8 12 18 0 25C-12 18 -24 8 -32 -8Z", "#fff", 0)
    K += ci(0, 21, 5.5, "#1c100a", 2.6) + Gr("translate(0 10)", mund_(0, 0, mund, 0.6)) + augen(0, -9, 9, 10.5, blick, augen_, FUCHS, 13, 5, wimpern=False)
    o += Gr("translate(0 -92)", K)
    if schild:
        o += Gr("translate(0 -18)", r(-24, -13, 48, 26, "#fff", 5, 4) + txt(0, 7, schild, 18))
    return an(x, y, k, o, spiegel)


# ================= Bea Zier, die Schwalbe =================
def bea281(x, y, k=1, w=0, spiegel=False, bahn=True, mund="froh"):
    """Bea Zier im Flug nach links. Sie fliegt nur Kurven"""
    SCH, BAU, KE = "#23447e", "#fff8ea", "#c8492c"
    o = ""
    if bahn:
        o += L("M118 6C96 -60 40 30 22 -62", 4, "#1766b0", 'stroke-dasharray="2 10"') + griff_(118, 4, -70, 20)
    V = P("M18 -78C48 -92 84 -86 112 -60C90 -66 82 -62 76 -58C96 -48 104 -32 104 -18C84 -42 52 -48 20 -56Z", SCH, 4.6)
    V += P("M-44 -76C-40 -98 -10 -104 14 -90C34 -78 36 -58 18 -50C-8 -44 -40 -54 -44 -76Z", SCH, 5)
    V += P("M-40 -66C-30 -54 -4 -48 18 -52C10 -60 -12 -60 -22 -66Z", BAU, 0) + P("M-43 -76C-34 -70 -24 -70 -18 -64C-26 -56 -40 -62 -43 -76Z", KE, 0)
    V += P("M-10 -74C-8 -106 20 -138 62 -150C54 -140 56 -134 58 -130C48 -116 44 -96 30 -72C18 -62 -6 -62 -10 -74Z", "#2f5aa3", 5) + L("M8 -84C16 -104 30 -120 44 -130", 3, SCH)
    V += P("M-42 -82L-62 -78L-42 -72Z", "#2b221d", 3.4) + ci(-26, -84, 8, "#fff", 3) + ci(-28, -84, 4, "#111", 0) + ci(-29.5, -86, 1.5, "#fff", 0)
    return an(x, y, k, o + Gr(f"rotate({w} 0 -74)", V), spiegel)


# ================= Die vierzehn Kühe =================
def brille281(f="#a5140d", a=15, glas=0.25):
    return "".join(f'<circle cx="{s * 13}" cy="-9" r="{a}" fill="#dff3fd" fill-opacity="{glas}" stroke="{TINTE}" stroke-width="7"/><circle cx="{s * 13}" cy="-9" r="{a}" fill="none" stroke="{f}" stroke-width="3.2"/>' for s in (-1, 1)) + L("M-30 -12H-27M30 -12H27", 4)


def kopftuch(f="#e8483b"):
    F = "M-30 -10C-34 -40 -16 -50 0 -50C16 -50 34 -40 30 -10C22 -26 12 -31 0 -31C-12 -31 -22 -26 -30 -10Z"
    K = "".join(f'<rect x="{-36 + i * 9}" y="{-54 + j * 9}" width="9.5" height="9.5" fill="{f if (i + j) % 2 else "#fff"}"/>' for i in range(8) for j in range(6))
    return P(F, "#fff", 5) + maske(F, K) + P(F, "none", 5)


def baskenmuetze(f="#3aa01e"):
    return P("M-30 -28C-40 -42 -20 -56 2 -54C26 -54 38 -42 28 -28C14 -33 -14 -33 -30 -28Z", f, 5) + L("M2 -54L6 -62", 7) + "".join(ci(a, b, 4, c, 0) for a, b, c in ((-16, -41, "#ffd21f"), (0, -46, "#e8483b"), (15, -40, "#4fb3e8")))


def kamera281():
    return L("M-22 -24L-10 2M24 -24L12 2", 4, "#2b221d") + r(-21, 0, 44, 28, "#33424d", 5, 4.4) + r(-4, -7, 16, 8, "#33424d", 2, 4) + ci(2, 14, 10.5, "#8ed6f8", 4.4) + ci(-1, 11, 3, "#fff", 0) + ci(-14, 6, 2.6, "#e8483b", 0)


def mona_haar():
    """Mittelscheitel und lange dunkle Haare wie auf einem sehr bekannten Gemälde"""
    return P("M0 -41C-22 -46 -38 -32 -38 -8C-38 14 -44 32 -50 46C-38 52 -26 46 -24 34C-28 14 -28 -6 -20 -20C-14 -28 -6 -32 0 -33C6 -32 14 -28 20 -20C28 -6 28 14 24 34C26 46 38 52 50 46C44 32 38 14 38 -8C38 -32 22 -46 0 -41Z", "#4a2c1c", 4.6)


def kette():
    return "".join(ci(a, b, 7, f, 3.6) for a, b, f in ((-32, 20, "#1a6fb8"), (-20, 31, "#ffd21f"), (-5, 37, "#e8483b"), (11, 36, "#3aa01e"), (26, 28, "#ffd21f"), (37, 16, "#1a6fb8")))


def bluete(x, y, k=1, f="#e868a2", mitte_="#ffd21f", n=6):
    return Gr(f"translate({x} {y}) scale({k})", "".join(Gr(f"rotate({i * 360 / n})", ell(0, -10, 6.4, 9, f, 3.2)) for i in range(n)) + ci(0, 0, 6, mitte_, 3.2))


def stirnband(f="#e8483b"):
    return P("M-28 -22C-14 -30 14 -30 28 -22L28 -13C14 -21 -14 -21 -28 -13Z", f, 4) + P("M-4 -28C-12 -44 -26 -44 -24 -34C-22 -28 -12 -26 -4 -26Z", f, 4) + P("M4 -28C12 -44 26 -44 24 -34C22 -28 12 -26 4 -26Z", f, 4) + ci(0, -27, 5.5, f, 4)


def schal():
    return P("M-30 10C-14 24 20 24 40 8L44 22C22 38 -16 38 -32 24Z", "#3aa01e", 4.6) + P("M22 24L30 54L44 50L36 20Z", "#3aa01e", 4.6) + L("M-14 18L-15 30M6 20L6 32M26 14L30 27M26 38L39 34", 4, GOLD)


def birne281(x=0, y=-62):
    return Gr(f"translate({x} {y})", "".join(L(f"M{24 * math.cos(w):.0f} {24 * math.sin(w):.0f}L{33 * math.cos(w):.0f} {33 * math.sin(w):.0f}", 4, "#e0a800") for w in (-2.9, -2.2, -1.57, -0.9, -0.24)) + P("M-8 14C-8 6 -16 2 -16 -6C-16 -16 -8 -20 0 -20C8 -20 16 -16 16 -6C16 2 8 6 8 14Z", "#ffe45c", 4) + r(-7, 13, 14, 9, "#9fb0b8", 2, 3.4))


def schlafmuetze():
    return P("M-28 -24C-30 -46 -4 -60 20 -52C40 -46 52 -30 54 -14C40 -18 34 -30 26 -32L28 -22C12 -32 -12 -32 -28 -24Z", "#1d7ca1", 4.6) + P("M-32 -20C-14 -32 14 -32 32 -18L29 -28C12 -38 -14 -38 -30 -30Z", "#fff", 4) + ci(54, -10, 8, "#fff", 4)


def glanz(x, y, k=1, f="#ffe45c"):
    return Gr(f"translate({x} {y}) scale({k})", P("M0 -16C2 -5 5 -2 16 0C5 2 2 5 0 16C-2 5 -5 2 -16 0C-5 -2 -2 -5 0 -16Z", f, 3.4))


# Name, Haltung, schaut nach rechts?, Kopf, was noch dazukommt
KUEHE = [
    ("karola", "steht", False, dict(schopf="", vorn=kopftuch(), hoerner=False), {}),
    ("gitti", "steht", True, dict(vorn=brille281(BLAU), schopf="#c98a4b"), {}),
    ("farbiola", "grast", False, dict(vorn=baskenmuetze(), schopf="", hoerner=False), dict(band="#1d7ca1")),
    ("fotini", "steht", False, dict(schopf="#2b221d"), dict(dazu=Gr("translate(-56 -84)", kamera281()))),
    ("mona", "liegt", True, dict(schopf="", hoerner=False, mund="schief", vorn=mona_haar()), {}),
    ("elli", "steht", False, dict(schopf="#e0a33c", augen_="auf"), dict(dazu=Gr("translate(-62 -104)", kette()), band="")),
    ("orna", "liegt", False, dict(schopf="#8a5a33", vorn=bluete(-24, -32, 0.95) + bluete(24, -32, 0.95, "#8ed6f8", "#fff"), hoerner=False), dict(band="#e868a2")),
    ("knotilde", "steht", True, dict(schopf="#2b221d", vorn=stirnband(), hoerner=False), dict(knoten_=True, quaste="#2b221d")),
    ("vera", "steht", False, dict(schopf="#a94d14", mund="offen"), dict(dazu=Gr("translate(-62 -100)", schal()), band="", quaste="#a94d14")),
    ("stiftanie", "grast", True, dict(schopf="#c98a4b", vorn=Gr("translate(28 -22) rotate(62)", r(-5, -30, 10, 42, GOLD, 1, 3.6) + P("M-5 12L0 22L5 12Z", "#ffe0c2", 3.4) + P("M-1.6 18L0 22L1.6 18Z", TINTE, 1) + r(-5, -38, 10, 9, "#f28ba8", 2, 3.4))), dict(quaste="#c98a4b")),
    ("genia", "steht", True, dict(schopf="#6b4a33", hoerner=False, mund="offen", vorn=birne281(0, -66)), dict(quaste="#6b4a33")),
    ("umrissa", "steht", False, dict(schopf="#11181b", vorn=L("M-25 -27C-20 -32 -10 -31 -5 -26M25 -27C20 -32 10 -31 5 -26", 5.5) + L("M-27 -12L-36 -16M27 -12L36 -16", 4.5)), dict(quaste="#11181b", band="#11181b")),
    ("polly", "liegt", False, dict(schopf="#f1c65a", vorn=glanz(-30, -40, 0.8) + glanz(34, 4, 0.55)), dict(quaste="#f1c65a", band="#3aa01e")),
    ("fina", "liegt", True, dict(schopf="", hoerner=False, augen_="genervt", lid="#e9eef0", mund="gerade", vorn=schlafmuetze()), {}),
]
NAMEN = ["Karola", "Gitti", "Farbiola", "Fotini", "Mona Tage", "Elli Pse", "Orna Ment", "Knotilde", "Vera Inigung", "Stiftanie", "Genia L.", "Umrissa", "Polly Tur", "Fina Le"]


def kuhnr(i, x=0, y=0, k=1, pose=None, fell="", spiegel=None, **anders):
    """Kuh Nummer i (ab 1). pose und spiegel ändern die Haltung, anders ändert den Kopf"""
    _, p, s, kopf, mehr = KUEHE[i - 1]
    return kuh(x, y, k, pose or p, fell, kuhkopf(**{**kopf, **anders}), s if spiegel is None else spiegel, **mehr)

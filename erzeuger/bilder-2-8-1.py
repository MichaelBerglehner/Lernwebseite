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

Auf der Übersicht zeigen kuh-3.svg und lauf-3.svg nur die Linien, der Bauch ist durchsichtig. Das Muster legt js/geschichten/kuhnst.js
darunter, zum Beispiel ein eigenes Bild aus der Werkstatt. Dort stehen deshalb dieselben Umrisse wie hier bei RUMPF und GRAST.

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
        P("M0 -6C10 -18 30 -18 38 -5C34 10 16 14 0 8Z", f, 4.4)
        + P("M9 -3C16 -10 26 -10 30 -4C26 3 16 5 9 3Z", innen, 0),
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
        o += P(
            "M-15 -33C-18 -44 -8 -48 -3 -43C0 -51 11 -50 12 -42C19 -42 20 -33 15 -31C8 -22 2 -24 0 -28C-4 -22 -12 -24 -15 -33Z",
            schopf,
            4,
        )
    return o + vorn


# ================= Kuh von der Seite: Linien und Fell getrennt =================
RUMPF = "M-62 -108C-40 -117 44 -118 68 -109C85 -102 88 -82 84 -60C82 -44 74 -37 60 -36C36 -31 -28 -31 -48 -37C-66 -43 -72 -60 -72 -78C-72 -94 -70 -105 -62 -108Z"
GRAST = "M-46 -111C-20 -117 44 -118 68 -109C85 -102 88 -82 84 -60C82 -44 74 -37 60 -36C36 -31 -24 -31 -46 -37C-60 -35 -76 -38 -88 -48C-94 -54 -95 -60 -92 -66C-84 -86 -70 -104 -46 -111Z"
# Lage des Kopfs: Mitte zwischen den Augen, Maßstab, Drehung. Und die Stelle für die Glocke
POSEN = {
    "steht": (-62, -128, 1, 0),
    "grast": (-96, -34, 0.94, 10),
    "liegt": (-62, -98, 1, 0),
    "geht": (-62, -128, 1, 0),
}
GLOCKE = {"steht": (-60, -70), "grast": (-52, -50), "liegt": (-60, -42), "geht": (-60, -70)}


STUMPF = 'stroke-linecap="butt"'


def bein(x, y=-35, w=0, f=WEISS, hinten=False):
    """Bein ab dem Bauch bis zum Boden, w dreht es um die Hüfte. Oben verdeckt es der Umriss des Rumpfs"""
    return Gr(
        f"translate({x} {y}) rotate({w})",
        L("M0 0V26", 22.5, TINTE, STUMPF)
        + L("M0 0V26", 13.5, WEISS_D if hinten else f, STUMPF)
        + P("M-9 22H9L10 35H-10Z", HUF, 4.2),
    )


def schwanz(f=WEISS, knoten_=False, quaste="#8a5a33"):
    o = L("M80 -100C98 -98 100 -78 97 -60", 12, TINTE) + L("M80 -100C98 -98 100 -78 97 -60", 5, f)
    if knoten_:
        o += ell(99, -76, 9, 7, f, 4) + L("M93 -79C98 -73 102 -73 106 -79", 2.6)
    return o + P("M91 -62C86 -46 90 -34 99 -28C107 -36 110 -50 103 -62Z", quaste, 4)


def euter():
    return (
        P("M16 -37C14 -24 20 -19 30 -19C40 -19 46 -24 44 -37Z", ROSA, 4)
        + L("M24 -19V-13M36 -19V-13", 6)
        + L("M24 -19V-14M36 -19V-14", 2, ROSA)
    )


def rumpf(pose):
    """Die Flächen, auf denen das Muster liegt"""
    if pose == "liegt":
        return [
            "M-62 -76C-40 -86 46 -88 70 -76C90 -66 96 -44 92 -24C90 -10 80 -4 64 -4H-54C-70 -6 -76 -24 -76 -44C-76 -62 -72 -72 -62 -76Z"
        ]
    return [GRAST] if pose == "grast" else [RUMPF]


def kuhlinien(pose, kopf, f=WEISS, euter_=True, knoten_=False, quaste="#8a5a33", dazu="", band="#a5140d"):
    """Alles an der Kuh außer dem Fell. dazu: was vor dem Körper liegt"""
    if pose == "liegt":
        F = rumpf(pose)[0]
        o = Gr("translate(8 32)", schwanz(f, knoten_, quaste))
        o += (
            P(F, "none", 5)
            + f'<path d="M-50 -6C-20 -14 50 -14 88 -24C88 -10 80 -5 64 -5H-54Z" fill="#000" opacity=".08"/>'
        )
        o += P("M-58 -18C-44 -24 -26 -22 -20 -14C-18 -8 -22 -3 -30 -3H-56C-64 -4 -66 -14 -58 -18Z", f, 4.6) + P(
            "M-64 -16H-52V-3H-64C-70 -4 -70 -14 -64 -16Z", HUF, 4
        )
        o += P("M30 -24C44 -34 64 -32 70 -20C72 -10 66 -3 56 -3H36", f, 4.6) + P(
            "M26 -16H40V-3H26C20 -4 20 -14 26 -16Z", HUF, 4
        )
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
    return "".join(
        P(
            f"M{s * x - 14} 0C{s * x - 15} -12 {s * x - 8} -16 {s * x} -16C{s * x + 8} -16 {s * x + 15} -12 {s * x + 14} 0Z",
            f,
            4.4,
        )
        for s in (-1, 1)
    )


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


PIXFLECK = (
    (-34, -84, ["..###", ".#####", "######", ".####", "..##"]),
    (2, -50, ["..###", ".#####", "#######", "#######", ".####", "..##"]),
    (-40, -34, ["###", "####", "####", ".##"]),
)
VEKFLECK = (
    "M-30 -84C-16 -94 2 -82 -4 -66C-10 -52 -30 -52 -36 -62C-40 -72 -38 -78 -30 -84Z",
    "M14 -56C30 -62 46 -46 42 -28C38 -12 20 -10 10 -20C0 -32 2 -50 14 -56Z",
    "M-40 -34C-28 -36 -18 -24 -24 -12C-30 -4 -42 -8 -46 -16C-48 -26 -46 -32 -40 -34Z",
)


def pinsel_(w=0, f="#e8483b", k=1):
    """Pinsel, die Hand hält ihn im Ursprung"""
    return Gr(
        f"rotate({w}) scale({k})",
        L("M0 14V-30", 10, TINTE)
        + L("M0 14V-30", 4.6, "#c98a4b")
        + r(-7, -44, 14, 14, "#cfd8dc", 2, 3.4)
        + P("M-7 -44C-10 -58 -4 -64 0 -72C5 -64 10 -58 7 -44Z", f, 3.6),
    )


def schleife_pix(x, y, f="#e8483b", q=6):
    """Haarschleife aus Kästchen"""
    M = ["##...##", "###.###", "#######", "###.###", "##...##"]
    o = "".join(
        f'<rect x="{x + (i - 3.5) * q:.1f}" y="{y + (j - 2.5) * q:.1f}" width="{q + 0.3}" height="{q + 0.3}" fill="{f}" stroke="{TINTE}" stroke-width="5.5"/>'
        for j, z in enumerate(M)
        for i, c in enumerate(z)
        if c == "#"
    )
    return o + "".join(
        f'<rect x="{x + (i - 3.5) * q:.1f}" y="{y + (j - 2.5) * q:.1f}" width="{q + 0.3}" height="{q + 0.3}" fill="{"#a5140d" if i == 3 else f}"/>'
        for j, z in enumerate(M)
        for i, c in enumerate(z)
        if c == "#"
    )


def ixel(
    x,
    y,
    k=1,
    arme=("huefte", "haelt"),
    haelt=("", None),
    mund="froh",
    blick=(0, 0),
    augen_="auf",
    spiegel=False,
    kopf=0,
):
    """P. Ixel, die Kuh mit den eckigen Flecken"""
    haelt = (haelt[0], pinsel_(12) if haelt[1] is None else haelt[1])
    o = (
        L("M30 -26C58 -24 66 -44 62 -62", 11, TINTE)
        + L("M30 -26C58 -24 66 -44 62 -62", 4.6, WEISS)
        + r(53, -82, 18, 18, "#2b2b2b", 0, 4)
    )
    o += hufe() + rumpf_steht(WEISS, None, eckig_(*PIXFLECK))
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 30, -84, WEISS, HUF, h)
    K = kuhkopf(
        WEISS,
        augen_,
        blick,
        mund,
        hoerner=False,
        schopf="",
        fleck=eckig_((4, -38, [".###", "####", "####", ".###", "..#"])),
        vorn=schleife_pix(0, -40),
    )
    return an(x, y, k, o + Gr(f"translate(0 -122) rotate({kopf}) scale(1.06)", K), spiegel)


def ektor(
    x,
    y,
    k=1,
    arme=("haelt", "huefte"),
    haelt=(None, ""),
    mund="grinst",
    blick=(0, 0),
    augen_="auf",
    spiegel=False,
    kopf=0,
):
    """V. Ektor, der Stier mit den glatten Flecken"""
    BLEI = Gr(
        "rotate(-14)",
        L("M0 14V-44", 13, TINTE)
        + L("M0 14V-44", 6.5, GOLD)
        + P("M-6.500 -44L0 -60L6.500 -44Z", "#ffe0c2", 3.4)
        + P("M-2.5 -54L0 -60L2.5 -54Z", TINTE, 1),
    )
    haelt = (BLEI if haelt[0] is None else haelt[0], haelt[1])
    o = (
        L("M32 -26C60 -24 68 -44 64 -62", 11, TINTE)
        + L("M32 -26C60 -24 68 -44 64 -62", 4.6, WEISS)
        + P("M56 -62C50 -76 58 -84 64 -90C72 -84 78 -74 72 -62Z", "#8b3f1c", 4)
    )
    o += hufe(21) + rumpf_steht(WEISS, None, rund_(*VEKFLECK, f="#8b3f1c"), 44, 94)
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 33, -86, WEISS, HUF, h)
    o += P(
        "M0 -92C-10 -100 -24 -102 -26 -92C-26 -82 -12 -82 0 -90C12 -82 26 -82 26 -92C24 -102 10 -100 0 -92Z", BLAU, 4
    ) + ci(0, -91, 5, BLAU, 3.4)
    RING = f'<path d="M-9 32A9 9 0 1 0 9 32" fill="none" stroke="{TINTE}" stroke-width="7.5"/><path d="M-9 32A9 9 0 1 0 9 32" fill="none" stroke="{GOLD}" stroke-width="3.6"/>'
    K = kuhkopf(
        WEISS,
        augen_,
        blick,
        mund,
        hoerner=False,
        schopf="#8b3f1c",
        fleck='<path d="M-30 -36C-8 -40 -2 -14 -12 0C-22 8 -34 -4 -34 -16Z" fill="#8b3f1c"/>',
        wimpern=False,
        vorn=Gr("translate(0 6)", RING),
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
        o += Gr(
            f"translate(0 -52) rotate({w})",
            P("M-9 -24C-17 -62 -16 -88 0 -98C16 -88 17 -62 9 -24Z", PUTE if i % 2 else PUTE_H, 4)
            + P("M-13 -76C-11 -90 -6 -94 0 -98C6 -94 11 -90 13 -76C6 -80 -6 -80 -13 -76Z", "#f2e2c4", 3.4)
            + P("M-14 -70C-5 -75 5 -75 14 -70L14 -66C5 -70 -5 -70 -14 -66Z", "#d9731f", 0),
        )
    o += "".join(L(f"M{s * 14} -14V-2M{s * 14 - 9} 0L{s * 14} -6L{s * 14 + 9} 0", 5.4, "#c76a1d") for s in (-1, 1))
    o += P(
        "M-36 -52C-38 -86 -18 -100 0 -100C18 -100 38 -86 36 -52C34 -24 18 -12 0 -12C-18 -12 -34 -24 -36 -52Z", PUTE, 5
    )
    o += (
        P("M-20 -96L0 -60L20 -96L12 -102H-12Z", "#fff", 4)
        + P("M-31 -84C-22 -96 -12 -100 -12 -100L-2 -58L-18 -40C-28 -52 -32 -68 -31 -84Z", "#2c3a4a", 4)
        + P("M31 -84C22 -96 12 -100 12 -100L2 -58L18 -40C28 -52 32 -68 31 -84Z", "#2c3a4a", 4)
    )
    o += ci(0, -50, 3, GOLD, 2.4) + ci(0, -38, 3, GOLD, 2.4)
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 30, -82, PUTE_H, PUTE_D, h, 15, 8.5)
    K = P(
        "M-13 20C-15 4 -14 -8 -10 -18C-22 -26 -24 -46 -12 -56C-2 -64 16 -62 22 -50C28 -36 20 -22 12 -18C14 -6 15 8 14 20Z",
        "#7fb6cf",
        5,
    )
    K += (
        P("M-12 -16C-16 -4 -14 8 -8 16C-2 22 8 22 12 14C15 4 14 -8 11 -17C4 -12 -6 -12 -12 -16Z", "#d33a2c", 4)
        + ci(-5, 4, 4.5, "#e8635a", 0)
        + ci(5, 9, 4, "#e8635a", 0)
        + ci(3, -3, 3.4, "#e8635a", 0)
    )
    ae = {"naserümpf": "genervt", "entsetzt": "auf", "froh": "auf"}[laune]
    K += augen(4, -40, 8.5, 9.5 if laune != "entsetzt" else 11, blick, ae, "#7fb6cf", 10.5, 4.6, wimpern=False)
    if laune == "froh":
        K += P("M4 -32L24 -25L6 -18C2 -22 1 -27 4 -32Z", "#f0a92b", 4) + P(
            "M6 -22L19 -18L7 -12C4 -15 4 -19 6 -22Z", "#d98a1f", 3.6
        )
    elif laune == "entsetzt":
        K += P("M2 -33L24 -32L6 -22C2 -25 1 -29 2 -33Z", "#f0a92b", 4) + P(
            "M4 -20L19 -10L6 -10C3 -13 3 -17 4 -20Z", "#d98a1f", 3.6
        )
    else:
        K += P("M3 -33C14 -36 24 -28 27 -19C20 -22 12 -20 5 -19C2 -24 1 -29 3 -33Z", "#f0a92b", 4) + L(
            "M8 -25L20 -24", 2.6
        )
    K += P("M6 -31C14 -28 17 -16 13 -2C10 2 5 2 4 -3C6 -12 3 -20 2 -26Z", "#d33a2c", 4)  # Stirnzapfen
    K += (
        f'<circle cx="14.5" cy="-40" r="12.5" fill="#dff3fd" fill-opacity=".35" stroke="{TINTE}" stroke-width="6.4"/><circle cx="14.5" cy="-40" r="12.5" fill="none" stroke="{GOLD}" stroke-width="2.8"/>'
        + L("M26 -36C34 -20 30 0 22 16", 2.4, "#c98a05")
    )
    K += Gr(
        "translate(2 -58) rotate(6)",
        r(-15, -32, 30, 32, "#22303c", 2, 4.6) + r(-15, -12, 30, 7, ROT, 0, 3) + r(-25, -4, 50, 8, "#22303c", 4, 4.6),
    )
    return an(x, y, k, o + Gr(f"translate(0 -104) rotate({kopf})", K), spiegel)


# ================= R. G. Bär und C. M. Yak =================
BAER, BAER_D, BAER_H = "#8d5a34", "#6b4224", "#d9ac7c"


def drei_kreise(x, y, k=1, art="rgb"):
    F = [("#ff2a2a", "#22c43a", "#2f55ff"), ("#00aeef", "#ec008c", "#ffe100")][art != "rgb"]
    q = 'style="mix-blend-mode:screen"' if art == "rgb" else 'style="mix-blend-mode:multiply"'
    o = "".join(
        f'<circle cx="{a}" cy="{b}" r="12" fill="{f}" {q}/>'
        for (a, b), f in zip(((0, -7.5), (-7.5, 5.5), (7.5, 5.5)), F)
    )
    return Gr(
        f"translate({x} {y}) scale({k})",
        f'<g style="isolation:isolate">{"<circle r=\'22\' fill=\'#111\'/>" if art == "rgb" else "<circle r=\'22\' fill=\'#fff\'/>"}{o}</g>',
    )


def scheinwerfer(w=0, f="#ffe14d", k=1):
    """Handscheinwerfer, der Griff liegt im Ursprung, das Licht geht nach oben"""
    return Gr(
        f"rotate({w}) scale({k})",
        r(-5, -8, 10, 20, "#4b5a63", 3, 3.6) + P("M-10 -8H10L17 -34H-17Z", "#2c3a44", 4) + ell(0, -34, 17, 6, f, 4),
    )


def rgbaer(
    x,
    y,
    k=1,
    arme=("winkt", "haelt"),
    haelt=("", None),
    mund="froh",
    blick=(0, 0),
    augen_="auf",
    brille=True,
    spiegel=False,
    kopf=0,
):
    haelt = (haelt[0], scheinwerfer(18, "#fff3a8") if haelt[1] is None else haelt[1])
    o = ell(-20, -5, 20, 10, BAER_D, 4.4) + ell(20, -5, 20, 10, BAER_D, 4.4)
    o += P("M-34 -96C-50 -74 -56 -34 -42 -12C-24 -3 24 -3 42 -12C56 -34 50 -74 34 -96Z", BAER, 5)
    o += P("M-34 -96C-46 -80 -51 -60 -51 -40C-30 -32 30 -32 51 -40C51 -60 46 -80 34 -96Z", "#1c262b", 5) + drei_kreise(
        0, -62, 1.1
    )
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 36, -86, BAER, BAER_D, h, 19, 11)
    K = "".join(ci(s * 29, -28, 13, BAER, 5) + ci(s * 29, -28, 6, BAER_H, 0) for s in (-1, 1))
    K += P("M-38 0C-40 -28 -22 -42 0 -42C22 -42 40 -28 38 0C36 26 20 34 0 34C-20 34 -36 26 -38 0Z", BAER, 5) + ell(
        0, 15, 20, 15, BAER_H, 3.6
    )
    K += ell(0, 7, 8, 5.5, "#1c100a", 3) + L("M0 12V17", 3) + mund_(0, 17, mund, 0.85)
    if brille:
        K += (
            P("M-30 -16H-4V-8C-4 2 -12 5 -18 5C-25 5 -30 1 -30 -8Z", "#11181b", 4)
            + P("M30 -16H4V-8C4 2 12 5 18 5C25 5 30 1 30 -8Z", "#11181b", 4)
            + L("M-5 -13H5", 5)
            + L("M-25 -11L-20 -2M9 -11L14 -2", 3, "#7fc8f0")
        )
    else:
        K += augen(0, -9, 9.5, 11, blick, augen_, BAER, 15, 5.4, wimpern=False)
    return an(x, y, k, o + Gr(f"translate(0 -124) rotate({kopf})", K), spiegel)


YAK, YAK_D, YAK_H = "#6e5142", "#4c372c", "#a98770"
CMYK4 = ("#00aeef", "#ec008c", "#ffe100", "#1d1d1d")


def yak(
    x,
    y,
    k=1,
    arme=("huefte", "haelt"),
    haelt=("", None),
    mund="froh",
    blick=(0, 0),
    augen_="auf",
    spiegel=False,
    kopf=0,
):
    ROLLE = Gr(
        "rotate(10)",
        L("M0 14V-16", 9, TINTE)
        + L("M0 14V-16", 4, "#c98a4b")
        + L("M0 -16H16V-34", 6)
        + r(-16, -48, 34, 15, "#ec008c", 4, 4),
    )
    haelt = (haelt[0], ROLLE if haelt[1] is None else haelt[1])
    o = hufe(21)
    F = "M-32 -96C-52 -74 -60 -36 -54 -6L-44 -16L-36 -4L-27 -15L-18 -3L-9 -14L0 -3L9 -14L18 -3L27 -15L36 -4L44 -16L54 -6C60 -36 52 -74 32 -96Z"
    o += (
        P(F, YAK, 5)
        + maske(
            F,
            "".join(
                L(
                    f"M{-40 + i * 13} {-60 + (i % 3) * 8}C{-44 + i * 13} -40 {-42 + i * 13} -26 {-46 + i * 13.5} -12",
                    7,
                    c,
                )
                for i, c in enumerate((CMYK4[0], YAK_D, CMYK4[1], YAK_D, CMYK4[2], YAK_D, CMYK4[3]))
            ),
        )
        + P(F, "none", 5)
    )
    o += P("M-22 -94L-26 -44H26L22 -94C10 -88 -10 -88 -22 -94Z", "#f4f7f8", 4.4) + drei_kreise(0, -66, 0.95, "cmyk")
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 34, -86, YAK, HUF, h, 18, 10.5)
    K = (
        horn(-1, -26, -22, 1.5, -40)
        + horn(1, 26, -22, 1.5, -40)
        + ohr(-1, -28, -10, YAK, w=22)
        + ohr(1, 28, -10, YAK, w=22)
    )
    K += P(
        "M-30 -10C-30 -30 -16 -38 0 -38C16 -38 30 -30 30 -10C31 6 26 18 22 28C12 36 -12 36 -22 28C-26 18 -31 6 -30 -10Z",
        YAK,
        5,
    )
    K += (
        P("M-25 26C-25 12 -14 8 0 8C14 8 25 12 25 26C24 38 14 43 0 43C-14 43 -24 38 -25 26Z", YAK_H, 4.6)
        + ell(-9, 20, 3.8, 5, YAK_D, 0)
        + ell(9, 20, 3.8, 5, YAK_D, 0)
        + mund_(0, 30, mund, 0.85)
    )
    K += augen(0, -5, 10, 12, blick, augen_, YAK, 13.5, 5.6)
    K += P(
        "M-30 -26C-34 -44 -14 -52 0 -50C16 -52 34 -44 30 -26C26 -18 22 -20 20 -26C17 -14 10 -13 8 -24C5 -12 -4 -11 -6 -23C-9 -12 -17 -14 -19 -25C-22 -18 -28 -19 -30 -26Z",
        YAK_D,
        4.4,
    )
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
        o += Gr(
            f"translate({a} -56) rotate({w})",
            L("M0 0V44", 16, TINTE, STUMPF) + L("M0 0V44", 7.5, f, STUMPF) + P("M-6 41H6L8 54H-8Z", HUF, 3.8),
        )
    o += P(F, GAMS, 5) + f'<path d="M-42 -95C-18 -105 30 -103 54 -94C36 -92 -20 -92 -44 -84Z" fill="{GAMS_D}"/>'
    o += P("M-50 -104C-40 -112 -22 -104 -20 -88C-22 -66 -34 -56 -44 -60C-54 -72 -56 -92 -50 -104Z", GAMS, 4.6)
    K = "".join(
        P(
            f"M{s * 6 - 5} -26C{s * 7 - 5} -46 {s * 10 - 4} -58 {s * 12 - 2} -66C{s * 17} -74 {s * 27} -70 {s * 25} -60C{s * 22} -64 {s * 18} -62 {s * 16 + 2} -54C{s * 12 + 4} -44 {s * 10 + 5} -36 {s * 8 + 5} -26Z",
            "#2b221d",
            3.8,
        )
        for s in (-1, 1)
    )
    K += ohr(-1, -18, -18, GAMS, GAMS_H, -14) + ohr(1, 18, -18, GAMS, GAMS_H, -14)
    K += P(
        "M-22 -14C-22 -28 -10 -32 0 -32C10 -32 22 -28 22 -14C22 0 18 20 12 32C6 38 -6 38 -12 32C-18 20 -22 0 -22 -14Z",
        GAMS_H,
        5,
    )
    K += P("M-21 -18C-16 -24 -10 -20 -8 -10C-8 4 -10 20 -13 30C-18 20 -23 0 -21 -18Z", GAMS_D, 0) + P(
        "M21 -18C16 -24 10 -20 8 -10C8 4 10 20 13 30C18 20 23 0 21 -18Z", GAMS_D, 0
    )
    K += (
        ell(0, 25, 7, 5, "#2b221d", 3)
        + Gr("translate(0 29)", mund_(0, 0, mund, 0.66))
        + augen(0, -8, 8.5, 10.5, blick, augen_, GAMS_D, 10.5, 5, wimpern=False)
    )
    o += Gr("translate(-52 -122)", K)
    if schild:
        o += Gr("translate(8 -74)", r(-26, -14, 52, 27, "#fff", 5, 4) + txt(0, 7, schild, 18))
    return an(x, y, k, Gr("rotate(-9)", o) if springt else o, spiegel)


def gans(x, y, k=1, mund="froh", blick=(0, 0), augen_="auf", spiegel=False, schild="PNG", karo=True):
    """P. N. Gans, der Bauch ist durchsichtig: Dahinter sieht man das Karomuster der Grafikprogramme"""
    o = "".join(
        L(f"M{s * 13 + 4} -18V-3", 6, "#e0811c") + P(f"M{s * 13 + 4} -7L{s * 13 - 14} 1H{s * 13 + 12}Z", "#f59a2f", 4)
        for s in (-1, 1)
    )
    F = "M-40 -60C-38 -84 -14 -84 6 -76C30 -70 52 -76 66 -92C70 -64 58 -30 30 -18C6 -10 -22 -14 -34 -30C-40 -40 -42 -50 -40 -60Z"
    karos = "".join(
        f'<rect x="{-50 + i * 11}" y="{-96 + j * 11}" width="11.4" height="11.4" fill="{"#c9d2d6" if (i + j) % 2 else "#fff"}"/>'
        for i in range(12)
        for j in range(9)
    )
    o += P(F, "#fff", 5) + maske(F, karos if karo else "") + P(F, "none", 5)
    o += P("M4 -58C20 -66 42 -62 54 -72C54 -50 38 -34 18 -34C6 -36 0 -46 4 -58Z", "#fff", 4.4) + L(
        "M18 -44C28 -44 36 -48 42 -54", 3
    )
    o += P(
        "M-44 -58C-46 -84 -40 -98 -46 -116C-52 -134 -40 -150 -24 -150C-8 -150 2 -138 0 -124C-2 -106 -14 -96 -16 -76C-18 -60 -40 -50 -44 -58Z",
        "#fff",
        5,
    )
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
        q += P("M-26 -38C-22 -58 14 -58 26 -36C30 -20 12 -8 -4 -9C-20 -10 -30 -22 -26 -38Z", "#c98b53", 4.6) + ell(
            -8, -22, 12, 9, "#f6ead6", 0
        )
        q += P("M0 -40C14 -46 30 -36 44 -18C30 -14 10 -20 0 -40Z", "#2b2b2b", 4) + P(
            "M8 -36C20 -36 30 -28 36 -20C26 -20 14 -26 8 -36Z", GOLD, 0
        )
        q += (
            ci(-16, -54, 19, "#f6ead6", 4.6)
            + P("M-34 -58C-34 -68 -26 -73 -18 -72C-10 -68 -10 -48 -16 -40C-26 -40 -34 -48 -34 -58Z", "#d33a2c", 0)
            + P("M-20 -73C-6 -76 4 -66 3 -52C0 -44 -6 -42 -8 -44C-4 -56 -8 -68 -20 -73Z", "#2b2b2b", 0)
            + f'<circle cx="-16" cy="-54" r="19" fill="none" stroke="{TINTE}" stroke-width="4.6"/>'
        )
        q += (
            P("M-32 -60L-54 -62L-34 -52Z", "#f4d9a8", 3.6)
            + P("M-33 -51L-50 -46L-30 -45Z", "#e3bd7c", 3.6)
            + ci(-20, -58, 5, "#fff", 2.6)
            + ci(-21, -58, 2.5, "#111", 0)
        )
        return f'<g transform="translate(0 {-26 if w else 0}) rotate({w} 0 -30)" opacity="{o}">{q}</g>'

    o = (Gr("translate(-44 0)", einer(-16, 0.28)) + Gr("translate(44 0)", einer(16, 0.28)) if bilder else "") + Gr(
        "scale(1.25)", einer(w)
    )
    if schild:
        o += Gr("translate(34 -96)", r(-24, -13, 48, 26, "#fff", 5, 4) + txt(0, 7, schild, 18))
    return an(x, y, k, o, spiegel)


def griff_(x, y, w=0, l=26, f="#8ed6f8"):
    """Knoten mit zwei Griffen wie in der Vektorwerkstatt"""
    return Gr(
        f"translate({x} {y}) rotate({w})",
        L(f"M-{l} 0H{l}", 3, "#1766b0") + ci(-l, 0, 5, f, 2.8) + ci(l, 0, 5, f, 2.8) + r(-6, -6, 12, 12, GOLD, 1, 3),
    )


def geier(x, y, k=1, mund="froh", blick=(0, 0), augen_="auf", spiegel=False, schild="SVG", fliegt=False):
    """S. V. Geier, Bartgeier. Aus jeder Höhe sieht er alles gleich scharf"""
    BR, BR_D, HE = "#5c4632", "#3b2b1e", "#f0b46a"
    o = ""
    if fliegt:
        o += P(
            "M-14 -74C-50 -104 -96 -98 -124 -70L-112 -62L-118 -50L-102 -50L-104 -38L-86 -42L-82 -30C-58 -44 -34 -46 -14 -46Z",
            BR,
            5,
        ) + P(
            "M14 -74C50 -104 96 -98 124 -70L112 -62L118 -50L102 -50L104 -38L86 -42L82 -30C58 -44 34 -46 14 -46Z", BR, 5
        )
    o += P("M-16 -18L-22 0L-8 -6L0 4L8 -6L22 0L16 -18Z", BR_D, 4)
    o += (
        "".join(L(f"M{s * 12} -12V-2M{s * 12 - 8} 0L{s * 12} -5L{s * 12 + 8} 0", 5, "#8c7a62") for s in (-1, 1))
        if not fliegt
        else ""
    )
    o += P("M-32 -52C-34 -84 -18 -98 0 -98C18 -98 34 -84 32 -52C30 -26 16 -12 0 -12C-16 -12 -30 -26 -32 -52Z", HE, 5)
    if not fliegt:
        for s in (-1, 1):
            o += Gr(
                f"scale({s} 1)",
                P("M24 -90C46 -84 54 -50 46 -14C40 -20 38 -22 36 -14C32 -20 30 -22 27 -18C22 -40 18 -70 24 -90Z", BR, 5)
                + L("M36 -66C40 -50 40 -38 39 -28M30 -62C32 -48 32 -38 31 -28", 2.6, BR_D),
            )
    K = P("M-24 2C-28 -20 -18 -34 0 -34C18 -34 28 -20 24 2C20 18 -20 18 -24 2Z", "#fbe6c6", 5)
    K += P(
        "M-25 -12C-14 -20 -4 -14 0 -6C4 -14 14 -20 25 -12C24 -4 14 2 8 -2C6 6 6 20 0 32C-6 20 -6 6 -8 -2C-14 2 -24 -4 -25 -12Z",
        "#211a16",
        0,
    )
    K += (
        augen(0, -10, 9, 10.5, blick, augen_, "#fbe6c6", 11.5, 5, weiss="#ffe9a8", wimpern=False)
        + P("M-8 -2C-4 -8 4 -8 8 -2C8 8 4 16 0 20C-4 16 -8 8 -8 -2Z", "#cfd3d6", 4)
        + L("M-4 20L-6 34M0 21V38M4 20L6 34", 3.4, "#211a16")
    )
    o += Gr("translate(0 -112)", K)
    if schild:
        o += Gr("translate(0 -42)", r(-25, -13, 50, 26, "#fff", 5, 4) + txt(0, 7, schild, 18))
    return an(x, y, k, o, spiegel)


FUCHS, FUCHS_D = "#e2762c", "#a94d14"


def fuchs281(x, y, k=1, mund="schief", blick=(0, 0), augen_="genervt", spiegel=False, schild="TIF"):
    """T. I. Fuchs schleppt alles mit, was er hat"""
    o = P("M36 -20C64 -20 78 -48 66 -74C60 -62 48 -56 38 -44Z", FUCHS, 4.6) + P(
        "M66 -74C72 -62 72 -52 66 -44C62 -50 58 -56 58 -62Z", "#fff", 3.6
    )
    o += (
        r(-46, -150, 92, 96, "#4c7a3f", 16, 5)
        + r(-40, -174, 80, 26, "#c98a4b", 13, 4.6)
        + "".join(ci(s * 40, -161, 9, "#e0ab72", 4) for s in (-1, 1))
        + r(-56, -128, 16, 44, "#3d6332", 6, 4.4)
        + r(40, -128, 16, 44, "#3d6332", 6, 4.4)
        + L("M-22 -150V-120M22 -150V-120", 7)
        + L("M-22 -150V-120M22 -150V-120", 3, "#e0ab72")
    )
    o += ell(-17, -5, 16, 9, "#2b221d", 4.2) + ell(17, -5, 16, 9, "#2b221d", 4.2)
    o += P("M-25 -76C-36 -54 -38 -26 -28 -10C-14 -3 14 -3 28 -10C38 -26 36 -54 25 -76Z", FUCHS, 5) + ell(
        0, -30, 17, 22, "#fff", 0
    )
    o += L("M-20 -74C-24 -56 -24 -42 -20 -30M20 -74C24 -56 24 -42 20 -30", 9, TINTE) + L(
        "M-20 -74C-24 -56 -24 -42 -20 -30M20 -74C24 -56 24 -42 20 -30", 4, "#e0ab72"
    )
    for s in (-1, 1):
        o += pfotenarm(s, "vor", 26, -70, FUCHS, "#2b221d", "", 14, 8.5)
    K = "".join(
        P(f"M{s * 12} -24L{s * 30} -48L{s * 32} -14Z", FUCHS, 4.6)
        + P(f"M{s * 19} -26L{s * 27} -37L{s * 28} -20Z", "#2b221d", 0)
        for s in (-1, 1)
    )
    K += P("M-34 -10C-30 -28 -14 -32 0 -32C14 -32 30 -28 34 -10C26 8 12 18 0 26C-12 18 -26 8 -34 -10Z", FUCHS, 5) + P(
        "M-32 -8C-20 -8 -8 0 0 8C8 0 20 -8 32 -8C24 8 12 18 0 25C-12 18 -24 8 -32 -8Z", "#fff", 0
    )
    K += (
        ci(0, 21, 5.5, "#1c100a", 2.6)
        + Gr("translate(0 10)", mund_(0, 0, mund, 0.6))
        + augen(0, -9, 9, 10.5, blick, augen_, FUCHS, 13, 5, wimpern=False)
    )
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
    V += P("M-40 -66C-30 -54 -4 -48 18 -52C10 -60 -12 -60 -22 -66Z", BAU, 0) + P(
        "M-43 -76C-34 -70 -24 -70 -18 -64C-26 -56 -40 -62 -43 -76Z", KE, 0
    )
    V += P(
        "M-10 -74C-8 -106 20 -138 62 -150C54 -140 56 -134 58 -130C48 -116 44 -96 30 -72C18 -62 -6 -62 -10 -74Z",
        "#2f5aa3",
        5,
    ) + L("M8 -84C16 -104 30 -120 44 -130", 3, SCH)
    V += (
        P("M-42 -82L-62 -78L-42 -72Z", "#2b221d", 3.4)
        + ci(-26, -84, 8, "#fff", 3)
        + ci(-28, -84, 4, "#111", 0)
        + ci(-29.5, -86, 1.5, "#fff", 0)
    )
    return an(x, y, k, o + Gr(f"rotate({w} 0 -74)", V), spiegel)


# ================= Die vierzehn Kühe =================
def brille281(f="#a5140d", a=15, glas=0.25):
    a = 13
    return "".join(
        f'<circle cx="{s * 13.5}" cy="-9" r="{a}" fill="#dff3fd" fill-opacity="{glas}" stroke="{TINTE}" stroke-width="7"/><circle cx="{s * 13}" cy="-9" r="{a}" fill="none" stroke="{f}" stroke-width="3.2"/>'
        for s in (-1, 1)
    ) + L("M-30 -12H-27M30 -12H27", 4)


def kopftuch(f="#e8483b"):
    F = "M-30 -10C-34 -40 -16 -50 0 -50C16 -50 34 -40 30 -10C22 -26 12 -31 0 -31C-12 -31 -22 -26 -30 -10Z"
    K = "".join(
        f'<rect x="{-36 + i * 9}" y="{-54 + j * 9}" width="9.5" height="9.5" fill="{f if (i + j) % 2 else "#fff"}"/>'
        for i in range(8)
        for j in range(6)
    )
    return P(F, "#fff", 5) + maske(F, K) + P(F, "none", 5)


def baskenmuetze(f="#3aa01e"):
    return (
        P("M-30 -28C-40 -42 -20 -56 2 -54C26 -54 38 -42 28 -28C14 -33 -14 -33 -30 -28Z", f, 5)
        + L("M2 -54L6 -62", 7)
        + "".join(ci(a, b, 4, c, 0) for a, b, c in ((-16, -41, "#ffd21f"), (0, -46, "#e8483b"), (15, -40, "#4fb3e8")))
    )


def kamera281():
    return (
        L("M-22 -24L-10 2M24 -24L12 2", 4, "#2b221d")
        + r(-21, 0, 44, 28, "#33424d", 5, 4.4)
        + r(-4, -7, 16, 8, "#33424d", 2, 4)
        + ci(2, 14, 10.5, "#8ed6f8", 4.4)
        + ci(-1, 11, 3, "#fff", 0)
        + ci(-14, 6, 2.6, "#e8483b", 0)
    )


def mona_haar():
    """Mittelscheitel und lange dunkle Haare wie auf einem sehr bekannten Gemälde"""
    return P(
        "M0 -41C-22 -46 -38 -32 -38 -8C-38 14 -44 32 -50 46C-38 52 -26 46 -24 34C-28 14 -28 -6 -20 -20C-14 -28 -6 -32 0 -33C6 -32 14 -28 20 -20C28 -6 28 14 24 34C26 46 38 52 50 46C44 32 38 14 38 -8C38 -32 22 -46 0 -41Z",
        "#4a2c1c",
        4.6,
    )


def kette():
    return "".join(
        ci(a, b, 7, f, 3.6)
        for a, b, f in (
            (-32, 20, "#1a6fb8"),
            (-20, 31, "#ffd21f"),
            (-5, 37, "#e8483b"),
            (11, 36, "#3aa01e"),
            (26, 28, "#ffd21f"),
            (37, 16, "#1a6fb8"),
        )
    )


def bluete(x, y, k=1, f="#e868a2", mitte_="#ffd21f", n=6):
    return Gr(
        f"translate({x} {y}) scale({k})",
        "".join(Gr(f"rotate({i * 360 / n})", ell(0, -10, 6.4, 9, f, 3.2)) for i in range(n)) + ci(0, 0, 6, mitte_, 3.2),
    )


def stirnband(f="#e8483b"):
    return (
        P("M-28 -22C-14 -30 14 -30 28 -22L28 -13C14 -21 -14 -21 -28 -13Z", f, 4)
        + P("M-4 -28C-12 -44 -26 -44 -24 -34C-22 -28 -12 -26 -4 -26Z", f, 4)
        + P("M4 -28C12 -44 26 -44 24 -34C22 -28 12 -26 4 -26Z", f, 4)
        + ci(0, -27, 5.5, f, 4)
    )


def schal():
    return (
        P("M-30 10C-14 24 20 24 40 8L44 22C22 38 -16 38 -32 24Z", "#3aa01e", 4.6)
        + P("M22 24L30 54L44 50L36 20Z", "#3aa01e", 4.6)
        + L("M-14 18L-15 30M6 20L6 32M26 14L30 27M26 38L39 34", 4, GOLD)
    )


def birne281(x=0, y=-62):
    return Gr(
        f"translate({x} {y})",
        "".join(
            L(
                f"M{24 * math.cos(w):.0f} {24 * math.sin(w):.0f}L{33 * math.cos(w):.0f} {33 * math.sin(w):.0f}",
                4,
                "#e0a800",
            )
            for w in (-2.9, -2.2, -1.57, -0.9, -0.24)
        )
        + P("M-8 14C-8 6 -16 2 -16 -6C-16 -16 -8 -20 0 -20C8 -20 16 -16 16 -6C16 2 8 6 8 14Z", "#ffe45c", 4)
        + r(-7, 13, 14, 9, "#9fb0b8", 2, 3.4),
    )


def schlafmuetze():
    return (
        P(
            "M-28 -24C-30 -46 -4 -60 20 -52C40 -46 52 -30 54 -14C40 -18 34 -30 26 -32L28 -22C12 -32 -12 -32 -28 -24Z",
            "#1d7ca1",
            4.6,
        )
        + P("M-32 -20C-14 -32 14 -32 32 -18L29 -28C12 -38 -14 -38 -30 -30Z", "#fff", 4)
        + ci(54, -10, 8, "#fff", 4)
    )


def katzenbrille():
    return "".join(
        f'<path d="M{s * 2} -14C{s * 8} -24 {s * 22} -26 {s * 36} -30C{s * 34} -14 {s * 30} 2 {s * 16} 4C{s * 6} 4 {s * 2} -4 {s * 2} -14Z" fill="#dff3fd" fill-opacity=".3" stroke="{TINTE}" stroke-width="6.500"/>'
        for s in (-1, 1)
    )


def glanz(x, y, k=1, f="#ffe45c"):
    return Gr(
        f"translate({x} {y}) scale({k})",
        P("M0 -16C2 -5 5 -2 16 0C5 2 2 5 0 16C-2 5 -5 2 -16 0C-5 -2 -2 -5 0 -16Z", f, 3.4),
    )


# Name, Haltung, schaut nach rechts?, Kopf, was noch dazukommt
KUEHE = [
    ("karola", "steht", False, dict(schopf="", vorn=kopftuch(), hoerner=False), {}),
    ("gitti", "steht", True, dict(vorn=brille281(BLAU), schopf="#c98a4b"), {}),
    ("farbiola", "grast", False, dict(vorn=baskenmuetze(), schopf="", hoerner=False), dict(band="#1d7ca1")),
    ("fotini", "steht", False, dict(schopf="#2b221d"), dict(dazu=Gr("translate(-6 -96)", kamera281()))),
    ("mona", "liegt", True, dict(schopf="", hoerner=False, mund="schief", vorn=mona_haar()), {}),
    (
        "elli",
        "steht",
        False,
        dict(schopf="#e0a33c", augen_="auf"),
        dict(dazu=Gr("translate(-62 -104)", kette()), band=""),
    ),
    (
        "orna",
        "liegt",
        False,
        dict(schopf="#8a5a33", vorn=bluete(-24, -32, 0.95) + bluete(24, -32, 0.95, "#8ed6f8", "#fff"), hoerner=False),
        dict(band="#e868a2"),
    ),
    (
        "knotilde",
        "steht",
        True,
        dict(schopf="#2b221d", vorn=stirnband(), hoerner=False),
        dict(knoten_=True, quaste="#2b221d"),
    ),
    (
        "vera",
        "steht",
        False,
        dict(schopf="#a94d14", mund="offen"),
        dict(dazu=Gr("translate(-62 -100)", schal()), band="", quaste="#a94d14"),
    ),
    (
        "stiftanie",
        "grast",
        True,
        dict(
            schopf="#c98a4b",
            vorn=Gr(
                "translate(33 -27) rotate(112)",
                r(-5, -30, 10, 42, GOLD, 1, 3.6)
                + P("M-5 12L0 22L5 12Z", "#ffe0c2", 3.4)
                + P("M-1.6 18L0 22L1.6 18Z", TINTE, 1)
                + r(-5, -38, 10, 9, "#f28ba8", 2, 3.4),
            ),
        ),
        dict(quaste="#c98a4b"),
    ),
    (
        "genia",
        "steht",
        True,
        dict(schopf="#6b4a33", hoerner=False, mund="offen", vorn=birne281(0, -66)),
        dict(quaste="#6b4a33"),
    ),
    ("umrissa", "steht", False, dict(schopf="#11181b", vorn=katzenbrille()), dict(quaste="#11181b", band="#11181b")),
    (
        "polly",
        "liegt",
        False,
        dict(schopf="#f1c65a", vorn=glanz(-30, -40, 0.8) + glanz(34, 4, 0.55)),
        dict(quaste="#f1c65a", band="#3aa01e"),
    ),
    (
        "fina",
        "liegt",
        True,
        dict(schopf="", hoerner=False, augen_="genervt", lid="#e9eef0", mund="gerade", vorn=schlafmuetze()),
        {},
    ),
]
NAMEN = [
    "Karola",
    "Gitti",
    "Farbiola",
    "Fotini",
    "Mona Tage",
    "Elli Pse",
    "Orna Ment",
    "Knotilde",
    "Vera Inigung",
    "Stiftanie",
    "Genia L.",
    "Umrissa",
    "Polly Tur",
    "Fina Le",
]


def kuhnr(i, x=0, y=0, k=1, pose=None, fell="", spiegel=None, **anders):
    """Kuh Nummer i (ab 1). pose und spiegel ändern die Haltung, anders ändert den Kopf"""
    _, p, s, kopf, mehr = KUEHE[i - 1]
    return kuh(x, y, k, pose or p, fell, kuhkopf(**{**kopf, **anders}), s if spiegel is None else spiegel, **mehr)


# ================= Muster: Kacheln 60 x 60 =================
def herz_pix(x, y, q=2.6, f="#e8483b"):
    M = [".##.##.", "#######", "#######", ".#####.", "..###..", "...#..."]
    return "".join(
        f'<rect x="{x + i * q:.2f}" y="{y + j * q:.2f}" width="{q + 0.15}" height="{q + 0.15}" fill="{f}"/>'
        for j, z in enumerate(M)
        for i, c in enumerate(z)
        if c == "#"
    )


def herz_glatt(x, y, k=1, f="#e8483b"):
    return Gr(
        f"translate({x} {y}) scale({k})",
        f'<path d="M0 14C-10 6 -14 0 -14 -5C-14 -12 -4 -14 0 -6C4 -14 14 -12 14 -5C14 0 10 6 0 14Z" fill="{f}"/>',
    )


def tasse281(x, y, k=1, f="#e8483b", drin="#6b3d22", w=3):
    return Gr(
        f"translate({x} {y}) scale({k})",
        P("M10 -4C18 -6 19 6 8 6", "none", w)
        + P("M-11 -8H11C11 4 7 10 0 10C-7 10 -11 4 -11 -8Z", f, w)
        + ell(0, -8, 11, 3.6, drin, w)
        + ell(0, 12, 14, 3, f, w),
    )


def spirale(x, y, k=1, f="#fff"):
    return Gr(
        f"translate({x} {y}) scale({k}) rotate(-20)",
        "".join(
            f'<path d="M0 0C{s * 10} {-s * 3} {s * 12} {s * 8} {-s * 2} {s * 9}C{-s * 20} {s * 8} {-s * 24} {-s * 8} {-s * 6} {-s * 14}" fill="none" stroke="{f}" stroke-width="3" opacity=".8"/>'
            for s in (-1, 1)
        )
        + ci(0, 0, 3.4, "#fff3c0", 0),
    )


def _m1():
    return '<rect width="60" height="60" fill="#fff"/>' + herz_pix(6, 8, 2.9) + herz_glatt(45, 46, 0.86, "#1d7ca1")


def _m2():
    M = [
        "bbbbbbbbbbbb",
        "wwwwwwwwwwww",
        "wrwwwrwwwrww",
        "rrrwrrrwrrrw",
        "wrwwwrwwwrww",
        "wwwwwwwwwwww",
        "bbbbbbbbbbbb",
        "bbwwbbwwbbww",
        "wwbbwwbbwwbb",
        "bbbbbbbbbbbb",
        "wwwwwwwwwwww",
        "wwwwwwwwwwww",
    ]
    F = dict(b="#1d7ca1", w="#ffffff", r="#e8483b")
    return "".join(
        f'<rect x="{i * 5}" y="{j * 5}" width="5.1" height="5.1" fill="{F[c]}"/>'
        for j, z in enumerate(M)
        for i, c in enumerate(z)
    )


def _m3():
    o = ""
    for i, (g, t, d) in enumerate(
        (
            ("#ffd21f", "#e8483b", "#6b3d22"),
            ("#4fc3d9", "#ffffff", "#1d7ca1"),
            ("#8fd14f", "#1d7ca1", "#ffd21f"),
            ("#f27fa8", "#ffe14d", "#a5140d"),
        )
    ):
        a, b = i % 2 * 30, i // 2 * 30
        o += f'<rect x="{a}" y="{b}" width="30.1" height="30.1" fill="{g}"/>' + tasse281(
            a + 14, b + 15, 0.86, t, d, 2.2
        )
    return o


def _m4():
    o = '<rect width="60" height="60" fill="#8d9296"/>' + "".join(
        L(f"M{a} {b}l7 3", 2, "#6d7276") for a, b in ((4, 6), (40, 4), (22, 28), (50, 30), (8, 52), (34, 54))
    )
    for a, b in ((15, 20), (45, 20)):
        o += (
            P(
                f"M{a - 12} {b}C{a - 6} {b - 10} {a + 6} {b - 10} {a + 12} {b}C{a + 6} {b + 8} {a - 6} {b + 8} {a - 12} {b}Z",
                "#c6d94a",
                2.6,
            )
            + ell(a, b, 3, 7, "#15120c", 0)
            + ci(a - 3, b - 4, 1.8, "#fff", 0)
        )
    return o + P("M26 38H34L30 43Z", "#5d6266", 2) + L("M6 44L22 46M54 44L38 46M8 50L22 49M52 50L38 49", 1.6, "#fff")


def _m5():
    rng = random.Random(7)
    o = (
        '<rect width="60" height="60" fill="#141b46"/>'
        + ell(24, 34, 26, 11, "#3b2f7c", 0)
        + ell(28, 32, 15, 6, "#7b4bb0", 0)
    )
    o += spirale(28, 32, 0.8, "#cfe0ff")
    return o + "".join(
        ci(
            round(rng.uniform(1, 59), 1),
            round(rng.uniform(1, 59), 1),
            rng.choice((0.7, 0.9, 1.5)),
            rng.choice(("#fff", "#ffe9a8", "#bfe3ff")),
            0,
        )
        for _ in range(26)
    )


def _m6():
    return (
        '<rect width="60" height="60" fill="#fff"/>'
        + ci(16, 17, 11, "#ffb81c", 2.6)
        + r(33, 6, 21, 21, "#1a6fb8", 0, 2.6)
        + P(stern281(17, 45, 12, 5.4, 6), "#c8102e", 2.6)
        + ell(44, 45, 12, 7.5, "#3aa01e", 2.6)
    )


def stern281(x, y, R, q, n=5, w=0):
    return (
        "M"
        + "L".join(
            f"{x + (q if i % 2 else R) * math.sin(w + math.pi * i / n):.1f} {y - (q if i % 2 else R) * math.cos(w + math.pi * i / n):.1f}"
            for i in range(2 * n)
        )
        + "Z"
    )


def _m7():
    o = '<rect width="60" height="60" fill="#123a7a"/>'
    o += "".join(f'<circle cx="{a}" cy="{b}" r="11" fill="#ffe14d"/>' for a in (0, 30, 60) for b in (0, 30, 60))
    return o + "".join(f'<circle cx="{a}" cy="{b}" r="5" fill="#8ed6f8"/>' for a in (15, 45) for b in (15, 45))


def _m8():
    o = '<rect width="60" height="60" fill="#e6f4fb"/>'
    o += "".join(
        L(
            f"M-15 {b}C-8 {b - 9} -7 {b - 9} 0 {b}S8 {b + 9} 15 {b}S23 {b - 9} 30 {b}S38 {b + 9} 45 {b}S53 {b - 9} 60 {b}S68 {b + 9} 75 {b}",
            4,
            f,
        )
        for b, f in ((12, "#1a6fb8"), (42, "#3aa01e"))
    )
    return o + "".join(
        Gr(
            f"translate({a} {b})",
            f'<path d="M0 -8C2 -3 6 0 6 4C6 8 3 10 0 10C-3 10 -6 8 -6 4C-6 0 -2 -3 0 -8Z" fill="#e8483b"/>',
        )
        for a, b in ((15, 26), (45, 26), (0, 56), (30, 56), (60, 56), (0, -4), (30, -4), (60, -4))
    )


def _m9():
    mond = f'<path d="M4 -12A12 12 0 1 0 12 3A10 10 0 0 1 4 -12Z" fill="#ffd21f"/>'
    wo = '<path d="M-14 6A6 6 0 0 1 -12 -5A8 8 0 0 1 3 -8A7 7 0 0 1 13 -2A4.500 4.500 0 0 1 13 6Z" fill="#cfe9fb"/>'
    return (
        '<rect width="60" height="60" fill="#23337a"/>'
        + Gr("translate(16 18)", mond)
        + Gr("translate(44 46)", mond)
        + Gr("translate(44 16) scale(.84)", wo)
        + Gr("translate(16 46) scale(.84)", wo)
        + "".join(ci(a, b, 1.2, "#fff", 0) for a, b in ((30, 30), (3, 32), (57, 31), (30, 4), (31, 56)))
    )


def _m10():
    return (
        '<rect width="60" height="60" fill="#ffe9a8"/>'
        + Gr("translate(16 19) scale(.24)", kuhkopf("#b06a3b", schopf="#6b3d22", lid="#b06a3b"))
        + Gr("translate(44 48) scale(.24)", kuhkopf("#b06a3b", schopf="#6b3d22", lid="#b06a3b"))
        + herz_glatt(45, 16, 0.42, "#3aa01e")
        + herz_glatt(15, 47, 0.42, "#3aa01e")
    )


def _m11():
    g = "#5b656b"
    o = '<rect width="60" height="60" fill="#fffdf4"/>' + "".join(
        L(f"M0 {b}H60", 0.8, "#b9d6ea") for b in range(6, 60, 9)
    )
    o += (
        f'<circle cx="15" cy="15" r="7" fill="none" stroke="{g}" stroke-width="2"/>'
        + L("M12 22V27M18 22V27M12 27H18M12 25H18", 2, g)
        + L(stern281(44, 16, 9, 4), 2, g)
    )
    return o + L("M8 50C10 36 24 36 25 50ZM12 42H21M16 36V31", 2, g) + L("M36 52L44 36L52 52ZM40 46H48", 2, g)


def _m12():
    o = (
        '<rect width="60" height="60" fill="#fff"/>'
        + ci(16, 16, 10, "#ffe14d", 4.4)
        + ci(12.5, 14, 1.6, "#111", 0)
        + ci(19.5, 14, 1.6, "#111", 0)
        + L("M11 19Q16 24 21 19", 2.6)
    )
    return (
        o
        + P(stern281(45, 16, 11, 5), "#8ed6f8", 4.4)
        + P("M4 46L16 40L28 46L16 52Z", "#3aa01e", 4.4)
        + L("M28 46V54", 3.4)
        + P("M45 56C36 49 34 44 38 40C42 37 45 41 45 44C45 41 48 37 52 40C56 44 54 49 45 56Z", "#f27fa8", 4.4)
    )


def _m13():
    o = (
        '<rect width="60" height="60" fill="#1d7ca1"/>'
        + P("M0 60L60 0H30L0 30Z", "#3aa01e", 0)
        + P("M30 60H60V30Z", "#3aa01e", 0)
    )
    return (
        o
        + P("M0 20L20 0H14L0 14Z", "#fff", 0).replace("<path", '<path opacity=".5"', 1)
        + P("M40 60L60 40V46L46 60Z", "#fff", 0).replace("<path", '<path opacity=".5"', 1)
        + glanz(20, 42, 0.5, "#fff")
        + glanz(46, 16, 0.5, "#fff")
    )


def hut281(x, y, k=1, f="#22303c", q=GOLD):
    """Absolventenhut"""
    return Gr(
        f"translate({x} {y}) scale({k})",
        P("M-15 0V12C-8 18 8 18 15 12V0Z", f, 4)
        + P("M-28 -4L0 -15L28 -4L0 7Z", f, 4.4)
        + L("M0 -4L21 1V14", 2.8, q)
        + ci(21, 15, 3.4, q, 2.4),
    )


def _m14():
    rng = random.Random(4)
    o = '<rect width="60" height="60" fill="#fff"/>'
    for i in range(20):
        a, b = (
            (3, 5),
            (33, 6),
            (48, 12),
            (56, 27),
            (40, 24),
            (6, 34),
            (22, 36),
            (13, 46),
            (28, 52),
            (4, 57),
            (20, 57),
            (57, 56),
            (57, 4),
            (36, 36),
            (30, 20),
            (47, 32),
            (2, 22),
            (27, 42),
            (38, 58),
            (50, 24),
        )[i]
        o += Gr(
            f"translate({a} {b}) rotate({rng.randrange(180)})",
            f'<rect x="-3.500" y="-1.600" width="7" height="3.200" fill="{rng.choice((GRUEN, BLAU, "#e8483b", GOLD, "#f27fa8"))}"/>',
        )
    return o + hut281(16, 18, 0.42) + hut281(45, 46, 0.42)


MUSTER = [_m1, _m2, _m3, _m4, _m5, _m6, _m7, _m8, _m9, _m10, _m11, _m12, _m13, _m14]


def fell(i, k=1, x0=-100, y0=-124, weich=""):
    """Muster i als Fell für kuh(): so viele Kacheln, wie der Körper braucht"""
    q = 60 * k
    return "".join(
        Gr(f"translate({x0 + a * q:.1f} {y0 + b * q:.1f}) scale({k * 1.02})", MUSTER[i - 1]())
        for a in range(math.ceil(200 / q))
        for b in range(math.ceil(126 / q))
    )


for _i in range(14):
    teil(f"muster-{_i + 1}", 60, 60)(MUSTER[_i])


# ================= Alm =================
def zaun(x, y, n, k=1, schritt=46):
    o = L(f"M0 -28H{n * schritt}M0 -13H{n * schritt}", 9, TINTE) + L(
        f"M0 -28H{n * schritt}M0 -13H{n * schritt}", 4, "#c98a4b"
    )
    return an(x, y, k, o + "".join(r(i * schritt - 5, -38, 10, 40, "#b5763c", 2, 3.6) for i in range(n + 1)))


def blumen(*K):
    F = ("#fff", "#ffd21f", "#f27fa8", "#8ed6f8")
    return "".join(
        L(f"M{x} {y}V{y + 9}", 2.6, "#3f7a2e")
        + "".join(
            ci(x + 3.6 * math.cos(a), y + 3.6 * math.sin(a), 2.9, F[i % 4], 1.2) for a in (0, 1.257, 2.513, 3.77, 5.027)
        )
        + ci(x, y, 2, "#e09a00", 0)
        for i, (x, y) in enumerate(K)
    )


def alm(y=186, himmel_f="#cfeefc", huette_=True, sonne=True, wiese="#a9d977"):
    o = W(himmel_f)
    if sonne:
        o += ci(344, 40, 17, "#ffe14d", 4)
    o += (
        P(f"M-6 {y}L40 {y - 86}L66 {y - 58}L104 {y - 122}L150 {y - 54}L186 {y - 92}L238 {y}Z", "#a9bfcc", 4)
        + P(f"M88 {y - 95}L104 {y - 122}L124 {y - 92}L112 {y - 98}L104 {y - 88}L96 {y - 98}Z", "#fff", 3.4)
        + P(f"M28 {y - 64}L40 {y - 86}L54 {y - 71}L44 {y - 70}L38 {y - 62}Z", "#fff", 3)
    )
    o += P(
        f"M180 {y}L232 {y - 70}L262 {y - 44}L302 {y - 104}L350 {y - 40}L372 {y - 60}L400 {y - 20}V{y}Z", "#94aebd", 4
    ) + P(f"M287 {y - 82}L302 {y - 104}L318 {y - 83}L309 {y - 86}L302 {y - 76}L296 {y - 84}Z", "#fff", 3.2)
    o += P(f"M-6 {y + 4}C60 {y - 34} 150 {y - 26} 220 {y - 6}S340 {y - 30} 396 {y - 4}V{y + 20}H-6Z", "#7dbb58", 4)
    if huette_:
        o += huette(330, y + 2, 0.62)
    return o + P(f"M-6 {y + 8}C90 {y - 8} 210 {y + 12} 396 {y}V256H-6Z", wiese, 4)


@titel("i281")
def _():
    """Die Kuh im Goldrahmen, daneben P. Ixel und V. Ektor"""
    b = alm(176, huette_=False)
    b += (
        r(96, 40, 200, 158, "#c98a05", 4, 5)
        + r(108, 52, 176, 134, "#fffaf0", 2, 4.4)
        + "".join(ci(a, c, 6, GOLD, 3.4) for a in (102, 290) for c in (46, 192))
        + L("M196 40L170 18L222 18Z", 4)
    )
    b += kuhnr(1, 206, 182, 0.84, fell=fell(1, 0.62))
    return b + ixel(64, 247, 0.84, ("huefte", "haelt")) + ektor(330, 247, 0.84, ("haelt", "huefte"))


@titel("i281-1")
def _():
    """Streit um den Herzfleck: links eckig, rechts glatt"""
    b = alm()
    q = 9.2
    M = [".##.##.", "#######", "#######", ".#####.", "..###..", "...#..."]
    X, Y = 196 - 3.5 * q, 66
    herz = "".join(
        f'<rect x="{X + i * q:.1f}" y="{Y + j * q:.1f}" width="{q + 0.3}" height="{q + 0.3}" fill="{"#e8483b" if (i + j) % 2 else "#f2685c"}"/>'
        for j, z in enumerate(M)
        for i, c in enumerate(z)
        if c == "#"
    )
    b += f'<clipPath id="li"><path d="M0 0H196V256H0Z"/></clipPath><clipPath id="re"><path d="M196 0H396V256H196Z"/></clipPath>'
    U = "".join(
        f"M{X + i * q:.1f} {Y + j * q:.1f}h{q}v{q}h-{q}Z" for j, z in enumerate(M) for i, c in enumerate(z) if c == "#"
    )
    b += f'<g clip-path="url(#li)">{L(U, 8)}{herz}</g>'
    b += (
        f'<g clip-path="url(#re)">{Gr("translate(0 16)", P("M196 106C168 84 156 70 156 56C156 36 184 32 196 54C208 32 236 36 236 56C236 70 224 84 196 106Z", "#e8483b", 5) + L("M222 52Q216 44 208 46", 5, "#fff"))}</g>'
        + L("M196 58V132", 3.4, TINTE, 'stroke-dasharray="8 7"')
    )
    b += ixel(62, 240, 0.84, ("huefte", "hoch"), blick=(1, 0), mund="offen", augen_="genervt") + ektor(
        332, 240, 0.84, ("hoch", "huefte"), blick=(-1, 0), augen_="genervt", mund="offen"
    )
    return b + kuhnr(1, 200, 248, 0.66, blick=(0, -1), mund="o")


@titel("i281-2")
def _():
    """Gitti auf der Waage: 36 Megabyte. J. P. Gams springt drüber"""
    b = alm(180, huette_=False, sonne=False)
    b += (
        r(150, 216, 196, 22, "#8fa3b0", 5, 5)
        + r(206, 196, 84, 24, "#4b5a63", 4, 4.6)
        + r(198, 180, 100, 20, "#8fa3b0", 4, 4.6)
    )
    b += kuhnr(2, 250, 184, 0.92, spiegel=True, fell=fell(2, 0.9), augen_="auf", blick=(-0.6, 1), mund="o")
    b += r(138, 190, 62, 34, "#1c262b", 6, 4.6) + txt(169, 214, "36 MB", 17, "#9dff8a")
    return b + gams(84, 238, 0.74, springt=True) + blumen((24, 240), (366, 224), (120, 244))


@titel("i281-3")
def _():
    """Lichtshow: drei Scheinwerfer auf die weiße Farbiola"""
    b = r(0, 0, 390, 251, "#1b2145", 0, 0) + "".join(
        ci(a, c, 1.8, "#fff", 0) for a, c in ((30, 30), (70, 64), (120, 24), (262, 34), (310, 70), (352, 26), (200, 52))
    )
    b += P("M-6 200C90 184 210 204 396 192V256H-6Z", "#33405f", 4)
    for x1, f, x2 in ((120, "#ff3030", 176), (200, "#2fe04a", 202), (280, "#3f6bff", 228)):
        b += strahl(x1, 18, x2, 206, 10, 52, f, 0.5).replace("<path", '<path style="mix-blend-mode:screen"', 1)
        b += Gr(
            f"translate({x1} 14) rotate({(x1 - 200) * 0.16})",
            r(-15, -16, 30, 30, "#2c3a44", 5, 4.4) + ell(0, 14, 14, 5, f, 4),
        )
    b = f'<g style="isolation:isolate">{b}</g>'
    b += ell(204, 222, 92, 12, "#fff", 0).replace("<ellipse", '<ellipse opacity=".5"', 1)
    b += kuh(206, 224, 0.86, "steht", "", kuhkopf(vorn=baskenmuetze(), schopf="", hoerner=False), band=BLAU)
    return b + rgbaer(66, 246, 0.84, ("winkt", "zeigt"), ("", "")) + yak(330, 246, 0.84, ("huefte", "haelt"))


@titel("i281-4")
def _():
    """Fotini fotografiert, die Katze läuft aus dem Bild"""
    b = alm(182, huette_=True, sonne=False)
    b += kuhnr(4, 260, 242, 1.0, spiegel=False, blick=(-1, 0.3))
    K = "#8d8378"
    katze = L("M40 -18C60 -20 64 -44 54 -54", 13, TINTE) + L("M40 -18C60 -20 64 -44 54 -54", 6, K)
    katze += "".join(
        Gr(f"translate({a} -16) rotate({w})", L("M0 0V16", 12, TINTE) + L("M0 0V16", 5.5, K))
        for a, w in ((-22, 46), (-12, 28), (26, -46), (36, -30))
    )
    katze += P("M-34 -34C-20 -44 26 -44 40 -32C46 -20 38 -10 24 -10H-20C-36 -10 -42 -24 -34 -34Z", K, 4.6) + L(
        "M-8 -40V-28M4 -41V-28M16 -41V-28", 4, "#6a6157"
    )
    katze += (
        P("M-62 -66L-56 -54H-36L-30 -66L-24 -42C-24 -26 -34 -20 -46 -20C-58 -20 -68 -26 -68 -42Z", K, 4.6)
        + ell(-54, -42, 5.4, 6.400, "#d6e65c", 2.8)
        + ell(-38, -42, 5.4, 6.4, "#d6e65c", 2.8)
        + ell(-55, -42, 1.9, 5, "#111", 0)
        + ell(-39, -42, 1.9, 5, "#111", 0)
        + P("M-49 -34H-43L-46 -30Z", "#f6b3b0", 2.4)
    )
    b += an(88, 232, 1.02, katze)
    b += L("M28 142V122H52M150 122H174V142M28 226V246H52M150 246H174V226", 6, "#fff") + L(
        "M28 142V122H52M150 122H174V142M28 226V246H52M150 246H174V226", 2.4
    )
    return b + Gr("translate(196 178)", P("M0 -16L5 -5L16 0L5 5L0 16L-5 5L-16 0L-5 -5Z", "#fff6c8", 3.4))


@titel("i281-5")
def _():
    """Mona Tage mit der Milchstraße im Fell, daneben die Tasse"""
    rng = random.Random(3)
    b = r(0, 0, 390, 251, "#141b46", 0, 0) + "".join(
        ci(
            round(rng.uniform(4, 386)),
            round(rng.uniform(4, 150)),
            rng.choice((1, 1.4, 2)),
            rng.choice(("#fff", "#ffe9a8")),
            0,
        )
        for _ in range(46)
    )
    b += (
        ell(190, 74, 210, 30, "#3b2f7c", 0).replace(
            "<ellipse", '<ellipse opacity=".7" transform="rotate(-10 190 74)"', 1
        )
        + ell(200, 72, 130, 15, "#7b4bb0", 0).replace(
            "<ellipse", '<ellipse opacity=".7" transform="rotate(-10 200 72)"', 1
        )
        + spirale(196, 72, 1.5, "#dfe9ff")
        + ci(338, 46, 19, "#ffe9a8", 4)
    )
    b += P("M-6 184C90 168 210 190 396 176V256H-6Z", "#2f4f43", 4)
    b += kuhnr(5, 236, 238, 1.12, fell=fell(5, 1.1))
    T = P("M58 -58C92 -66 96 -14 48 -14", "none", 17) + L("M58 -58C92 -66 96 -14 48 -14", 8, "#c9472a")
    T += (
        ell(0, 2, 62, 11, "#a83a1f", 4.6)
        + P("M-58 -72C-56 -24 -40 0 0 0C40 0 56 -24 58 -72Z", "#c9472a", 5)
        + ell(0, -72, 58, 17, "#fff", 5)
    )
    T += (
        maske(
            "M-50 -72A50 13 0 1 0 50 -72A50 13 0 1 0 -50 -72Z",
            f'<rect x="-60" y="-90" width="120" height="40" fill="#141b46"/>'
            + ell(0, -72, 36, 6, "#7b4bb0", 0)
            + "".join(
                ci(a, c, 1.5, "#fff", 0)
                for a, c in ((-34, -74), (-18, -66), (-6, -80), (10, -70), (26, -77), (38, -71))
            ),
        )
        + f'<ellipse cx="0" cy="-72" rx="50" ry="13" fill="none" stroke="{TINTE}" stroke-width="3.4"/>'
    )
    return b + an(70, 234, 0.82, T)


@titel("i281-6")
def _():
    """Elli Pse im Koordinatensystem: Der Nullpunkt liegt oben links"""
    b = alm(190, huette_=False, sonne=False)
    b += f'<g opacity=".55">{L("".join(f"M{x} 70V246" for x in range(66, 390, 38)) + "".join(f"M28 {y}H386" for y in range(108, 250, 38)), 2, "#1766b0")}</g>'
    b += (
        L("M28 70H370M28 70V232", 6, "#1766b0")
        + P("M368 60L386 70L368 80Z", "#1766b0", 2)
        + P("M18 230L28 248L38 230Z", "#1766b0", 2)
        + ci(28, 70, 7, GOLD, 3.6)
    )
    b += txt(372, 98, "x", 22) + txt(50, 242, "y", 22)
    b += (
        ci(80, 122, 24, "#ffb81c", 5)
        + r(112, 88, 38, 38, "#1a6fb8", 0, 5)
        + P(stern281(92, 196, 29, 13, 6), "#c8102e", 5)
    )
    return b + kuhnr(6, 262, 243, 0.9, fell=fell(6, 0.9))


@titel("i281-7")
def _():
    """Orna Ment und ihr Spiegelbild"""
    b = alm(176, huette_=False, sonne=False)
    b += L("M196 14V250", 5, "#fff") + L("M196 14V250", 3, "#d6246e", 'stroke-dasharray="11 9"')
    for s in (False, True):
        b += kuhnr(7, 104 if not s else 288, 236, 0.86, spiegel=s, fell=fell(7, 0.62))
    for s in (-1, 1):
        b += an(
            196,
            0,
            1,
            bluete(36, 84, 1.3, "#f27fa8")
            + bluete(84, 76, 1.05, "#8ed6f8", "#fff")
            + bluete(166, 92, 1.15, "#ffb81c", "#fff"),
            s < 0,
        )
    return b


@titel("i281-8")
def _():
    """Bea Zier fliegt eine Kurve mit Griffen, Knotilde staunt"""
    b = alm(190, huette_=True, sonne=False)
    b += L("M28 176C44 34 150 20 206 92S320 176 352 64", 9, "#fff") + L(
        "M28 176C44 34 150 20 206 92S320 176 352 64", 4.6, "#1766b0", 'stroke-dasharray="2 11"'
    )
    b += (
        L("M206 92L158 32M206 92L254 152", 3, "#1766b0")
        + ci(158, 32, 7, "#8ed6f8", 3.4)
        + ci(254, 152, 7, "#8ed6f8", 3.4)
        + Gr("rotate(51 206 92)", r(198, 84, 16, 16, GOLD, 1, 3.6))
        + Gr("rotate(45 28 176)", r(20, 168, 16, 16, GOLD, 1, 3.6))
    )
    b += kuhnr(8, 132, 246, 0.84, spiegel=True, blick=(0.4, -1), mund="o", fell=fell(8, 0.9))
    return b + bea281(330, 128, 0.86, 62, True, False)


@titel("i281-9")
def _():
    """Kreis minus Kreis ist Mond"""
    b = r(0, 0, 390, 251, "#23337a", 0, 0) + "".join(
        ci(a, c, 1.8, "#fff", 0)
        for a, c in ((24, 24), (132, 20), (188, 96), (262, 22), (376, 30), (30, 116), (372, 126), (290, 112))
    )
    b += P("M-6 190C90 172 210 196 396 182V256H-6Z", "#2f4f43", 4)
    b += (
        ci(66, 100, 29, GOLD, 5)
        + L("M108 100H130", 8, "#fff")
        + f'<circle cx="172" cy="92" r="25" fill="none" stroke="#fff" stroke-width="4.5" stroke-dasharray="9 7"/>'
        + L("M214 92H238M214 108H238", 8, "#fff")
    )
    b += Gr("translate(36 38) scale(.88)", P("M310 32A35 35 0 1 0 346 76A30 30 0 0 1 310 32Z", GOLD, 5))
    return (
        b
        + kuhnr(9, 150, 249, 0.78, fell=fell(9, 0.95))
        + Gr("translate(330 246) scale(.62)", ixel(0, 0, 1, ("ab", "hoch"), ("", ""), blick=(-1, -1), mund="offen"))
    )


@titel("i281-10")
def _():
    """Auf dem Papier: links nur die Skizze, rechts fertig gemalt"""
    b = r(0, 0, 390, 251, "#d9ab6c", 0, 0) + "".join(
        L(f"M-6 {y}C90 {y - 8} 250 {y + 9} 396 {y}", 2.4, "#c2935a") for y in (34, 92, 156, 214)
    )
    b += Gr("rotate(-3 150 130)", r(44, 14, 214, 226, "#fffdf6", 3, 5))
    K = lambda farbig: kuhkopf(
        "#b06a3b" if farbig else "#fffdf6",
        schopf="#6b3d22" if farbig else "#fffdf6",
        lid="#b06a3b",
        maul=ROSA if farbig else "#fffdf6",
    )
    b += f'<clipPath id="a"><path d="M0 0H151V256H0Z"/></clipPath><clipPath id="c"><path d="M151 0H396V256H151Z"/></clipPath>'
    skizze_ = re281(Gr("translate(151 122) scale(1.72)", K(False)))
    b += (
        f'<g clip-path="url(#a)">{skizze_}</g><g clip-path="url(#c)">{Gr("translate(151 122) scale(1.72)", K(True))}</g>'
        + L("M151 24V232", 3, "#d6246e", 'stroke-dasharray="10 8"')
    )
    b += Gr(
        "translate(196 196) rotate(128)",
        r(-9, -84, 18, 76, GOLD, 2, 4.4)
        + P("M-9 -10L0 12L9 -10Z", "#ffe0c2", 4)
        + P("M-3.5 4L0 12L3.5 4Z", TINTE, 1)
        + r(-9, -100, 18, 16, "#f28ba8", 3, 4.4),
    )
    return b + Gr(
        "translate(318 246) scale(.8)", ektor(0, 0, 1, ("zeigt", "huefte"), haelt=("", ""), blick=(-1, 0), mund="froh")
    )


def re281(s):
    """Macht aus einer Zeichnung eine Bleistiftskizze: nur graue Linien"""
    import re

    s = s.replace(f'stroke="{TINTE}"', 'stroke="#6b757b"').replace('stroke="#111"', 'stroke="#6b757b"')
    return re.sub(r'fill="(?!none)#[0-9a-fA-F]+"', 'fill="#fffdf6"', s)


@titel("i281-11")
def _():
    """Genia hat Ideen, überall hängen Skizzen"""
    b = alm(184, huette_=False, sonne=False)
    b += L("M-6 50C90 82 300 82 396 50", 4)
    g = "#5b656b"
    Z = [
        L(stern281(0, 2, 17, 7), 3.4, g),
        f'<circle cx="0" cy="2" r="15" fill="none" stroke="{g}" stroke-width="3.4"/>'
        + L("M-6 6Q0 12 6 6M-5 -3V-2M5 -3V-2", 3.4, g),
        L("M-18 14L-6 -10L2 4L8 -4L18 14Z", 3.4, g),
        L("M0 16C-14 4 -18 -2 -16 -9C-13 -17 -3 -16 0 -7C3 -16 13 -17 16 -9C18 -2 14 4 0 16Z", 3.4, g),
        L("M-20 -4L0 -12L20 -4L0 4ZM-11 0V10C-6 14 6 14 11 10V0", 3.4, g),
    ]
    for i, z in enumerate(Z):
        x = 40 + i * 78
        y = 94 + (4 - (i - 2) ** 2) * 3.2
        b += Gr(
            f"translate({x} {y:.0f}) rotate({(i - 2) * -3})",
            r(-29, -28, 58, 58, "#fffdf6", 2, 4.4) + z + r(-5, -36, 10, 16, "#e8483b", 2, 3.2),
        )
    return b + kuhnr(11, 190, 247, 0.72, fell=fell(11, 1)) + blumen((20, 236), (372, 232), (342, 244))


@titel("i281-12")
def _():
    """V. Ektor zeichnet am Rechner, Umrissa steht Modell"""
    b = alm(180, huette_=True, sonne=False)
    b += kuhnr(12, 268, 236, 0.9, fell=fell(12, 0.9), blick=(-1, 0.2))
    b += ektor(72, 236, 0.9, ("vor", "zeigt"), haelt=("", ""), blick=(1, 0), mund="froh")
    b += r(96, 128, 96, 70, "#2c3a44", 6, 5) + r(104, 136, 80, 54, "#fff", 2, 3)
    b += Gr(
        "translate(146 186) scale(.34)", f'<path d="{RUMPF}" fill="none" stroke="#1766b0" stroke-width="9"/>'
    ) + "".join(
        r(x - 4, y - 4, 8, 8, GOLD, 0, 2.4)
        for x, y in ((125, 149), (169, 149), (175, 166), (166, 174), (130, 173), (121, 160))
    )
    return (
        b
        + P("M84 198H204L214 212H74Z", "#8fa3b0", 5)
        + r(70, 212, 148, 9, "#6b7b85", 2, 4)
        + L("M84 222V248M204 222V248", 9)
        + L("M84 222V248M204 222V248", 3.6, "#c98a4b")
    )


@titel("i281-13")
def _():
    """Polly Tur wird poliert, daneben hängt der Hoodie"""
    b = alm(178, huette_=False, sonne=False)
    b += kuhnr(13, 212, 244, 1.0, fell=fell(13, 1.1), augen_="zu", mund="grinst")
    b += ixel(
        66,
        246,
        0.84,
        ("huefte", "zeigt"),
        haelt=(
            "",
            Gr(
                "rotate(20)",
                P("M-16 -6C-6 -16 10 -14 18 -4C22 8 12 20 -2 18C-14 16 -22 4 -16 -6Z", "#ffe14d", 4)
                + L("M-6 -2L6 8", 2.6),
            ),
        ),
        blick=(1, 0.3),
    )
    b += hoodie(336, 74, 0.72, tile281(13))
    return b + glanz(150, 150, 1.1) + glanz(262, 142, 0.9, "#fff") + glanz(296, 216, 0.8)


def tile281(i, k=0.62):
    return Gr(f"translate(-20 -4) scale({k})", MUSTER[i - 1]())


def hoodie(x, y, k=1, motiv_="", f="#22303c", buegel=True):
    """Kapuzenpullover, Mitte des Motivs bei (0, 16)"""
    o = L("M0 -58C0 -70 14 -70 12 -60C10 -54 0 -54 0 -46L-44 -30H44L0 -46", 4.4) if buegel else ""
    o += P(
        "M-34 -34C-58 -28 -72 -6 -84 46L-58 54L-46 22V76H46V22L58 54L84 46C72 -6 58 -28 34 -34C22 -44 -22 -44 -34 -34Z",
        f,
        5,
    )
    o += P("M-34 -34C-30 -54 30 -54 34 -34C26 -18 14 -10 0 -6C-14 -10 -26 -18 -34 -34Z", f, 5) + P(
        "M-22 -33C-16 -42 16 -42 22 -33C16 -22 8 -18 0 -15C-8 -18 -16 -22 -22 -33Z", "#11181b", 3.6
    )
    o += L("M-10 -10V6M10 -10V6", 3.4, "#fff") + P("M-28 52H28L34 70H-34Z", f, 3.6) + L("M-46 68H46", 2.6, "#11181b")
    return an(x, y, k, o + maske("M-22 -6H22V36H-22Z", Gr("translate(2 0)", motiv_)) if motiv_ else o)


@titel("i281-14")
def _():
    """Almabtrieb: Fina Le mit Kranz vor der Frauenkirche, Graf Ik jubelt"""
    b = W("#cfeefc") + ci(40, 38, 16, "#ffe14d", 4)
    b += haeuser(186, ["#f3d9a4", "#e9b98a", "#f6e6c3", "#d9c2a0", "#f0cfa0"], 5, 0.4, 396) + frauenkirche(
        302, 188, 0.84
    )
    b += (
        P("M-6 184H396V256H-6Z", "#c9c2b6", 4)
        + "".join(L(f"M{a} 186L{(a - 195) * 1.7 + 195:.0f} 254", 2, "#a9a295") for a in range(-60, 460, 40))
        + L("M-6 206H396M-6 228H396", 2, "#a9a295")
    )
    b += konfetti_(26, 5)
    b += kuh(
        224,
        246,
        0.94,
        "geht",
        fell(14, 0.9),
        kuhkopf(schopf="", hoerner=False, mund="offen", vorn=kranz(0.9)),
        True,
        band="#3aa01e",
    )
    return b + graf(78, 246, 0.88, "froh", ("hoch", "hoch"))


def konfetti_(n, saat=1, b_=390, h_=170):
    rng = random.Random(saat)
    return "".join(
        Gr(
            f"translate({rng.randrange(6, b_ - 6)} {rng.randrange(6, h_)}) rotate({rng.randrange(180)})",
            r(-5, -2.5, 10, 5, rng.choice((GRUEN, BLAU, "#e8483b", GOLD, "#f27fa8")), 1, 1.6),
        )
        for _ in range(n)
    )


def kranz(k=1):
    """Kopfschmuck zum Almabtrieb: Tannengrün, Blumen und Bänder"""
    o = "".join(
        Gr(
            f"translate(0 -26) rotate({w})",
            P("M-7 0C-12 -18 -8 -34 0 -44C8 -34 12 -18 7 0Z", "#3f7a2e", 3.6)
            + L("M0 -4V-34M-5 -14L0 -18L5 -14M-4 -25L0 -29L4 -25", 2, "#2b5a1e"),
        )
        for w in (-72, -48, -24, 0, 24, 48, 72)
    )
    o += L("M-34 -34C-44 -20 -42 0 -48 16", 6, "#e8483b") + L("M34 -34C44 -20 42 0 48 16", 6, BLAU)
    return Gr(
        f"scale({k})",
        o
        + bluete(-34, -40, 0.9, "#f27fa8")
        + bluete(-19, -58, 0.95, "#fff")
        + bluete(0, -66, 1.1, "#e8483b")
        + bluete(19, -58, 0.95, "#fff")
        + bluete(34, -40, 0.9, "#ffb81c", "#fff")
        + bluete(0, -40, 0.85, "#8ed6f8", "#fff"),
    )


# ================= Übersicht: Alm, Kühe zum Einfärben, Almabtrieb =================
KB, KH, KX, KY = 286, 246, 154, 236  # Größe einer Kuh-Datei und die Stelle, an der 0/0 liegt
for _i in range(1, 15):
    teil(f"kuh-{_i}", KB, KH)(
        lambda i=_i: Gr(
            f"translate({KX if not KUEHE[i - 1][2] else KB - KX} {KY})",
            an(0, 0, 1, kuhlinien(KUEHE[i - 1][1], kuhkopf(**KUEHE[i - 1][3]), **KUEHE[i - 1][4]), KUEHE[i - 1][2]),
        )
    )
    teil(f"lauf-{_i}", KB, KH)(
        lambda i=_i: Gr(
            f"translate({KB - KX} {KY})",
            an(
                0,
                0,
                1,
                kuhlinien(
                    "geht",
                    kuhkopf(
                        **{
                            **KUEHE[i - 1][3],
                            "schopf": "",
                            "hoerner": False,
                            "vorn": kranz(0.92),
                            "augen_": "auf",
                            "mund": "froh" if i % 3 else "offen",
                        }
                    ),
                    **{**KUEHE[i - 1][4], "dazu": "", "band": "#a5140d"},
                ),
                True,
            ),
        )
    )


@teil("glocke", 60, 62)
def _():
    return _glocke(GOLD, "#fff3a8", "#c98a05")


@teil("glocke-leer", 60, 62)
def _():
    return _glocke("#dfe6e9", "#fff", "#9fb0b8")


def _glocke(a, b, c):
    return (
        L("M30 9V5", 8)
        + P("M15 10H45C45 28 52 40 55 50H5C8 40 15 28 15 10Z", a, 4.6)
        + L("M20 17C19 29 16 37 14 43", 3.6, b)
        + P("M24 53A6 6 0 0 0 36 53Z", c, 3.6)
    )


def waschanlage(x, y, k=1):
    """Die Kuhwaschanlage, die auf Weißwäsche stand"""
    o = (
        P("M-70 0V-74H70V0Z", "#dfe9ee", 5)
        + P("M-80 -74L-66 -98H66L80 -74Z", "#1d7ca1", 5)
        + r(-40, -62, 80, 62, "#33424d", 3, 4.4)
    )
    for s in (-1, 1):
        o += "".join(
            Gr(
                f"translate({s * 27} {-54 + j * 13})",
                P("M-13 0C-8 -7 8 -7 13 0C8 7 -8 7 -13 0Z", ("#f27fa8", "#8ed6f8", "#8fd14f", "#ffd21f")[j], 3),
            )
            for j in range(4)
        )
    o += r(-62, -95, 124, 20, "#fff", 4, 4) + txt(0, -80, "KUHWASCH", 14.5)
    o += "".join(
        ci(a, b, c, "#fff", 2.6)
        for a, b, c in (
            (48, -12, 8),
            (58, -5, 6),
            (44, -3, 6),
            (-52, -8, 7),
            (-44, -2, 5),
            (66, -108, 6),
            (56, -116, 4.5),
            (-60, -112, 5),
        )
    )
    return an(x, y, k, o)


@teil("alm", 1000, 590)
def _():
    o = f'<rect width="1000" height="590" fill="#cfeefc"/>' + ci(922, 56, 27, "#ffe14d", 5)
    o += wolke(250, 52, 1.2) + wolke(700, 40, 1)
    o += (
        P("M-6 250L60 120L104 168L188 40L262 150L322 92L420 250Z", "#a9bfcc", 5)
        + P("M158 86L188 40L222 90L204 82L190 100L174 80Z", "#fff", 4)
        + P("M40 158L60 120L84 146L68 150L58 164Z", "#fff", 4)
        + P("M302 112L322 92L342 116L328 114L320 128Z", "#fff", 4)
    )
    o += (
        P(
            "M330 250L430 132L486 184L566 62L648 176L708 122L790 236L850 160L906 206L944 176L1006 240V300H330Z",
            "#94aebd",
            5,
        )
        + P("M536 108L566 62L600 110L582 104L566 124L550 102Z", "#fff", 4)
        + P("M686 142L708 122L730 148L716 146L706 158Z", "#fff", 4)
        + P("M832 184L850 160L872 180L858 180L848 192Z", "#fff", 4)
    )
    o += P("M-6 262C120 196 300 214 470 244S800 190 1006 238V330H-6Z", "#7dbb58", 5)
    o += "".join(
        tanne(x, y, k_)
        for x, y, k_ in (
            (28, 250, 0.7),
            (66, 246, 0.9),
            (104, 238, 0.66),
            (420, 252, 0.6),
            (452, 256, 0.78),
            (966, 240, 0.86),
            (934, 240, 0.64),
            (560, 250, 0.6),
        )
    )
    o += huette(256, 250, 0.84) + waschanlage(784, 252, 0.8)
    o += P("M-6 262C240 226 560 276 1006 240V596H-6Z", "#a9d977", 5)
    o += "".join(
        f'<path d="M{a} {b}c40 -12 90 -12 130 0" fill="none" stroke="#8cc75c" stroke-width="6"/>'
        for a, b in ((60, 330), (330, 360), (640, 336), (820, 400), (180, 440), (520, 470), (20, 520), (760, 540))
    )
    return o + blumen(
        (36, 352),
        (238, 330),
        (470, 330),
        (662, 372),
        (956, 352),
        (132, 470),
        (372, 486),
        (610, 454),
        (846, 476),
        (40, 566),
        (300, 572),
        (520, 560),
        (736, 572),
        (966, 560),
    )


@teil("alm-hoch", 500, 860)
def _():
    o = f'<rect width="500" height="860" fill="#cfeefc"/>' + ci(446, 44, 24, "#ffe14d", 5) + wolke(210, 40, 1)
    o += P("M-6 190L50 88L92 128L160 28L226 120L270 84L340 190Z", "#a9bfcc", 5) + P(
        "M134 66L160 28L190 70L174 64L160 80L148 62Z", "#fff", 4
    )
    o += P("M210 190L300 96L352 140L410 60L506 170V220H210Z", "#94aebd", 5) + P(
        "M388 90L410 60L434 88L420 86L408 98Z", "#fff", 4
    )
    o += P("M-6 190C90 150 300 166 506 178V240H-6Z", "#7dbb58", 5) + "".join(
        tanne(x, y, k_) for x, y, k_ in ((24, 184, 0.66), (54, 182, 0.84), (478, 182, 0.72), (280, 180, 0.56))
    )
    o += (
        huette(150, 186, 0.66)
        + waschanlage(390, 190, 0.66)
        + P("M-6 196C140 176 320 206 506 186V866H-6Z", "#a9d977", 5)
    )
    o += "".join(
        f'<path d="M{a} {b}c26 -9 60 -9 86 0" fill="none" stroke="#8cc75c" stroke-width="5"/>'
        for a, b in ((40, 260), (300, 290), (180, 400), (30, 520), (350, 540), (200, 660), (40, 770), (360, 800))
    )
    return o + blumen(
        (20, 330),
        (250, 236),
        (480, 350),
        (168, 470),
        (330, 590),
        (20, 640),
        (480, 690),
        (250, 830),
        (420, 846),
        (60, 842),
    )


@teil("zug", 1200, 430)
def _():
    """Almabtrieb: Münchner Häuser, Frauenkirche und Siegestor, unten die Straße"""
    o = (
        f'<rect width="1200" height="430" fill="#cfeefc"/>'
        + ci(90, 56, 26, "#ffe14d", 5)
        + wolke(320, 60, 1.2)
        + wolke(1000, 50, 1.1)
    )
    o += haeuser(262, ["#f3d9a4", "#e9b98a", "#f6e6c3", "#d9c2a0", "#f0cfa0", "#e6c9b0"], 8, 0.4, 1200)
    o += frauenkirche(560, 264, 1.16) + siegestor281(930, 264, 1.15) + maibaum(250, 264, 1.05)
    o += P("M-6 258H1206V436H-6Z", "#c9c2b6", 5) + L("M-6 276H1206", 3, "#a9a295")
    return (
        o
        + "".join(L(f"M{a} 276L{(a - 600) * 1.5 + 600:.0f} 430", 2.4, "#b7b0a3") for a in range(-300, 1560, 70))
        + L("M-6 318H1206M-6 366H1206", 2.4, "#b7b0a3")
    )


def siegestor281(x, y, k=1):
    """Triumphbogen an der Ludwigstraße, vereinfacht"""
    S_ = "#efe4cd"
    o = r(-96, -112, 192, 112, S_, 2, 5) + r(-104, -126, 208, 18, "#e0d2b4", 2, 5) + r(-74, -152, 148, 28, S_, 2, 5)
    o += P("M-26 0V-58A26 28 0 0 1 26 -58V0Z", "#8d9aa3", 5) + "".join(
        P(f"M{s * 62 - 15} 0V-40A15 17 0 0 1 {s * 62 + 15} -40V0Z", "#8d9aa3", 4.6) for s in (-1, 1)
    )
    o += "".join(r(s * a - 4, -104, 8, 104, "#fff8ea", 0, 3.4) for s in (-1, 1) for a in (38, 88))
    o += P("M-22 -152C-20 -170 -8 -176 0 -184C8 -176 20 -170 22 -152Z", "#6f8f86", 4.4) + "".join(
        P(f"M{a - 8} -152C{a - 10} -166 {a + 2} -172 {a + 8} -168L{a + 5} -152Z", "#6f8f86", 3.6)
        for a in (-48, -34, 34, 48)
    )
    return an(x, y, k, o)


# ================= Bilder für die Spiele =================
@teil("lupe", 400, 300)
def _():
    """Motiv für die Lupe und für die Bilderbestellung: P. Ixel schaut in die Kamera"""
    b = (
        f'<rect width="400" height="300" fill="#cfeefc"/>'
        + P("M-6 210L70 90L120 150L190 50L270 170L330 110L406 200V306H-6Z", "#a9bfcc", 6)
        + P("M160 92L190 50L220 94L200 86L188 104L174 86Z", "#fff", 5)
        + P("M-6 226C100 200 280 206 406 222V306H-6Z", "#a9d977", 6)
    )
    K = kuhkopf(
        WEISS,
        mund="offen",
        hoerner=True,
        schopf="#8a5a33",
        fleck=eckig_((4, -38, [".###", "####", "####", ".###", "..#"])),
    )
    return b + ci(352, 48, 26, "#ffe14d", 6) + Gr("translate(196 176) scale(2.5)", K)


@teil("kuh-3-steht", KB, KH)
def _():
    return Gr(
        f"translate({KX} {KY})",
        kuhlinien("steht", kuhkopf(vorn=baskenmuetze(), schopf="", hoerner=False, mund="offen"), band=""),
    )


@teil("bea-fliegt", 92, 76)
def _():
    """Bea Zier fliegt nach rechts, die Mitte liegt auf der Flugbahn"""
    return Gr("translate(46 38) scale(.44)", Gr("scale(-1 1) translate(-30 84)", bea281(0, 0, bahn=False)))


@teil("fina-geht", 200, 170)
def _():
    return Gr(
        "translate(96 162) scale(.7)",
        kuh(
            0,
            0,
            1,
            "geht",
            fell(14, 0.9),
            kuhkopf(schopf="", hoerner=False, augen_="genervt", lid="#e9eef0", mund="gerade", vorn=schlafmuetze()),
            True,
        ),
    )


@teil("fladen", 100, 100)
def _():
    o = P(
        "M14 66C8 52 22 44 32 46C32 34 46 30 54 36C66 32 76 42 72 50C86 50 92 62 84 72C76 84 28 86 14 66Z", "#6b4a2b", 5
    )
    return (
        o
        + L("M34 60C44 54 56 54 64 60M28 68C40 76 62 76 74 68", 4, "#8a6238")
        + L("M44 26C40 20 48 18 44 10M60 26C56 20 64 18 60 10", 4, "#8fa08a")
    )


@teil("melkmaschine", 360, 300)
def _():
    """Genia L. an der Ideenmelkmaschine: oben Glühbirnen, unten der Eimer"""
    b = P("M10 282H350", "none", 6)
    b += (
        r(190, 60, 120, 150, "#1d7ca1", 16, 5.4)
        + r(204, 78, 92, 60, "#dff3fd", 8, 4.6)
        + L("M214 120L232 96L250 112L268 90L286 104", 5, "#a5140d")
    )
    b += (
        ci(222, 166, 11, "#e8483b", 4)
        + ci(250, 166, 11, GOLD, 4)
        + ci(278, 166, 11, "#7ed957", 4)
        + txt(250, 200, "IDEEN", 17, "#fff")
    )
    b += P("M214 60L222 34H278L286 60Z", "#8fa3b0", 5) + Gr("translate(250 14) scale(.62)", birne281(0, 0))
    b += L("M310 190C340 196 336 230 326 246", 15, TINTE) + L("M310 190C340 196 336 230 326 246", 7, "#f59ab5")
    b += L("M190 130C160 120 170 180 140 190", 13, TINTE) + L("M190 130C160 120 170 180 140 190", 6, "#f59ab5")
    b += (
        P("M296 246H352L344 286H304Z", "#dfe6e9", 5)
        + P("M296 246C308 238 340 238 352 246C340 254 308 254 296 246Z", "#fff6c8", 4.4)
        + Gr("translate(324 240) scale(.34)", birne281(0, 0))
    )
    return b + kuhnr(11, 96, 284, 0.86, fell=fell(11, 1))


@teil("knoten", 520, 280)
def _():
    """Kurve mit drei Knoten und ihren Griffen, zum Lesen in Stunde 8"""
    g = L("M60 230L90 90M190 60L330 180M460 70L420 200", 3, "#1766b0")
    o = (
        '<path d="M60 230C90 90 190 60 260 120C330 180 420 190 460 70" fill="none" stroke="#1766b0" stroke-width="7"/>'
        + g
    )
    o += "".join(ci(x, y, 8, "#8ed6f8", 3.4) for x, y in ((90, 90), (190, 60), (330, 180), (420, 200)))
    o += "".join(
        Gr(f"rotate(45 {x} {y})", r(x - 9, y - 9, 18, 18, GOLD, 1, 3.6)) for x, y in ((60, 230), (460, 70))
    ) + r(251, 111, 18, 18, GOLD, 1, 3.6)
    return (
        o
        + txt(60, 268, "Ecke", 17)
        + txt(338, 118, "runder Knoten", 17)
        + txt(76, 72, "Griff", 17)
        + txt(356, 212, "Griff", 17)
        + txt(190, 40, "Griff", 17)
        + txt(420, 230, "Griff", 17)
        + txt(460, 48, "Ecke", 17)
    )


# Ebenen 300 x 200
E3 = lambda n: teil(f"eb-{n}", 300, 200)


@E3("himmel")
def _():
    return '<rect width="300" height="200" fill="#cfeefc"/>' + ci(256, 34, 16, "#ffe14d", 4) + wolke(70, 34, 0.7)


@E3("berge")
def _():
    return P("M-6 150L46 62L82 108L132 30L188 112L222 74L306 160V206H-6Z", "#a9bfcc", 5) + P(
        "M112 62L132 30L154 64L142 60L132 74L122 60Z", "#fff", 4
    )


@E3("wiese")
def _():
    return P("M-6 138C80 118 210 124 306 136V206H-6Z", "#a9d977", 5) + blumen((30, 160), (262, 158), (232, 184))


@E3("kuh")
def _():
    return kuhnr(1, 156, 182, 0.72)


@E3("zaun")
def _():
    return zaun(-4, 198, 7, 1)


@E3("nacht")
def _():
    return '<rect width="300" height="200" fill="#1d2a5c"/>' + "".join(
        ci(a, b, c, "#fff", 0)
        for a, b, c in (
            (24, 26, 1.6),
            (62, 60, 1.2),
            (98, 20, 1.8),
            (150, 44, 1.2),
            (268, 24, 1.6),
            (284, 76, 1.3),
            (30, 96, 1.3),
        )
    )


@E3("mond")
def _():
    return (
        ci(206, 78, 34, "#ffe9a8", 5)
        + ci(196, 70, 6, "#eed489", 0)
        + ci(216, 88, 8, "#eed489", 0)
        + ci(214, 62, 4, "#eed489", 0)
    )


@E3("huegel")
def _():
    return (
        P("M-6 140C60 92 120 88 180 104S270 96 306 84V206H-6Z", "#3d6a4a", 5)
        + tanne(40, 124, 0.7, "#24452f")
        + tanne(66, 112, 0.5, "#24452f")
    )


@E3("nachtkuh")
def _():
    return kuhnr(8, 168, 186, 0.72)


@E3("nebel")
def _():
    return "".join(
        P(d, "#fff", 0)
        for d in (
            "M-10 128C30 112 70 140 120 124S220 112 310 130V160C240 150 190 168 130 156S40 166 -10 154Z",
            "M-10 168C50 154 110 176 170 164S260 158 310 170V206H-10Z",
        )
    )


@E3("innen")
def _():
    return (
        '<rect width="300" height="200" fill="#6b4224"/>'
        + "".join(L(f"M{x} 0V200", 3, "#50301a") for x in range(20, 300, 32))
        + "".join(
            L(f"M{40 + i * 27} {170 - (i * 17) % 22}l{18 - (i * 7) % 30} {-16 - (i * 5) % 12}", 5, "#e8c45c")
            for i in range(9)
        )
    )


@E3("stallkuh")
def _():
    return Gr("translate(150 118) scale(1.16)", kuhkopf(schopf="#c98a4b", mund="froh", blick=(0, 0.3)))


@E3("wand")
def _():
    b = '<rect width="300" height="200" fill="#c98a4b"/>' + "".join(
        L(f"M0 {y}H300", 3, "#9a6430") for y in range(25, 200, 25)
    )
    return (
        b
        + "".join(
            r(x, 44, 34, 104, "#a5140d", 2, 5) + L(f"M{x + 6} 50L{x + 28} 142M{x + 28} 50L{x + 6} 142", 4, "#fff")
            for x in (40, 226)
        )
        + r(84, 44, 132, 104, "#8ed6f8", 2, 6)
        + L("M150 44V148M84 96H216", 6)
    )


@E3("blumenkasten")
def _():
    return "".join(
        bluete(x, 146 - (i % 2) * 7, 0.72, f)
        for i, (x, f) in enumerate(
            (
                (92, "#e8483b"),
                (112, "#ffd21f"),
                (132, "#f27fa8"),
                (152, "#8ed6f8"),
                (172, "#e8483b"),
                (192, "#ffd21f"),
                (210, "#f27fa8"),
            )
        )
    ) + r(76, 150, 148, 26, "#7a4a21", 3, 5)


FENSTERLOCH = "M0 0H300V200H0ZM87 47V145H213V47Z"
for _n, _d, _k in (
    ("weiss", "M0 0H300V200H0Z", ""),
    ("fenster", FENSTERLOCH, "M87 47H213V145H87Z"),
    ("verkehrt", "M87 47H213V145H87Z", FENSTERLOCH),
    ("schwarz", "M0 0H1V1H0Z", "M0 0H300V200H0Z"),
):
    E3("m-" + _n)(lambda d=_d: f'<path d="{d}" fill="#fff"/>')
    E3("m-" + _n + "-klein")(
        lambda k=_k: '<rect width="300" height="200" fill="#fff"/>' + (f'<path d="{k}" fill="#111"/>' if k else "")
    )


@teil("kurier", 1080, 430)
def _():
    """Ein Platz, vier Geschichten: dichtes Gedränge, leere Stühle, V. Ektor mit Bea Zier, eine Kuh zwischen Lautsprechern"""
    o = f'<rect width="1080" height="430" fill="#cfeefc"/>' + wolke(520, 46, 1) + wolke(940, 40, 0.9)
    o += haeuser(214, ["#f3d9a4", "#e9b98a", "#f6e6c3", "#d9c2a0", "#f0cfa0", "#e6c9b0"], 12, 0.35, 1080)
    o += (
        P("M-6 210H1086V436H-6Z", "#d5cfc3", 5)
        + "".join(L(f"M{a} 212L{(a - 540) * 1.5 + 540:.0f} 430", 2.2, "#c2bbad") for a in range(-240, 1400, 66))
        + L("M-6 262H1086M-6 322H1086M-6 384H1086", 2.2, "#c2bbad")
    )
    # Gedränge
    for i, (x, y, k, n) in enumerate(
        (
            (84, 262, 0.6, 2),
            (168, 256, 0.6, 9),
            (250, 264, 0.6, 12),
            (70, 318, 0.68, 8),
            (158, 322, 0.7, 4),
            (248, 316, 0.68, 1),
            (102, 386, 0.8, 6),
            (212, 392, 0.82, 11),
        )
    ):
        o += kuhnr(n, x, y, k, pose="steht", spiegel=i % 2 == 0, mund="offen", fell=fell(n, 0.9))
    o += "".join(
        L(f"M{x} {y}V{y - 62}", 5) + P(f"M{x} {y - 62}L{x + 34} {y - 52}L{x} {y - 40}Z", f, 4)
        for x, y, f in ((38, 226, ROT), (122, 218, BLAU), (206, 222, GRUEN), (288, 236, GOLD))
    )
    # Graf Ik und leere Stühle
    stuhl = lambda x, y, k: an(
        x,
        y,
        k,
        L("M-14 0V-58M14 0V-26M-14 -26H14", 9)
        + L("M-14 0V-58M14 0V-26M-14 -26H14", 4, "#c98a4b")
        + r(-16, -62, 7, 34, "#c98a4b", 2, 3.6),
    )
    o += "".join(stuhl(388 + i * 42, 330, 0.86) for i in range(4)) + "".join(
        stuhl(374 + i * 48, 396, 1.04) for i in range(4)
    )
    o += graf(452, 284, 0.72, "naserümpf", ("huefte", "huefte"))
    # V. Ektor zeichnet Bea Zier eine Kurve
    o += (
        r(806, 232, 10, 150, "#8a5a33", 2, 4)
        + r(770, 196, 82, 104, "#fff", 3, 5)
        + L("M782 280C796 210 822 210 840 262", 5, "#1766b0")
        + ci(782, 280, 5, GOLD, 3)
        + ci(840, 262, 5, GOLD, 3)
    )
    o += ektor(
        620,
        390,
        0.94,
        ("huefte", "hoch"),
        (
            "",
            Gr(
                "rotate(58)",
                L("M0 14V-44", 13, TINTE) + L("M0 14V-44", 6.5, GOLD) + P("M-6.5 -44L0 -60L6.5 -44Z", "#ffe0c2", 3.4),
            ),
        ),
        mund="offen",
        blick=(1, -0.4),
    )
    o += bea281(722, 250, 0.66, 4, False, False)
    # Ruhe zwischen zwei Lautsprechern
    box = lambda x, y, k: an(
        x,
        y,
        k,
        r(-34, -150, 68, 150, "#2c3a44", 5, 5)
        + ci(0, -46, 25, "#5d6b75", 5)
        + ci(0, -46, 9, "#1c262b", 3)
        + ci(0, -110, 17, "#5d6b75", 5)
        + ci(0, -110, 6, "#1c262b", 3),
    )
    o += (
        box(876, 372, 0.84)
        + box(1060, 372, 0.84)
        + L("M904 250q12 -10 0 -24M916 260q22 -20 0 -46M1032 250q-12 -10 0 -24M1008 260q-22 -20 0 -46", 5, "#e8483b")
    )
    o += kuh(
        970,
        410,
        0.52,
        "liegt",
        fell(7, 0.8),
        kuhkopf(
            schopf="",
            hoerner=False,
            augen_="zu",
            vorn=bluete(-24, -32, 0.95) + bluete(24, -32, 0.95, "#8ed6f8", "#fff"),
        ),
        band="",
    )
    return o


# ================= Einzelne Figuren neben den Aufgaben und Gesichter für die Spiele =================
AUFRECHT = (-106, -192, 218, 196)
QUER = (-152, -196, 256, 230)
for _n, _f in {
    "ixel": lambda: ixel(0, 0),
    "ixel-zeigt": lambda: ixel(0, 0, 1, ("huefte", "zeigt"), ("", ""), mund="offen", blick=(1, 0)),
    "ixel-jubelt": lambda: ixel(0, 0, 1, ("hoch", "hoch"), mund="offen"),
    "ektor": lambda: ektor(0, 0),
    "ektor-zeigt": lambda: ektor(0, 0, 1, ("zeigt", "huefte"), ("", ""), mund="offen", blick=(-1, 0)),
    "ektor-denkt": lambda: ektor(0, 0, 1, ("huefte", "denkt"), ("", ""), mund="schief", blick=(0.6, -1)),
    "graf": lambda: graf(0, -4, 0.94),
    "graf-oje": lambda: graf(0, -4, 0.94, "entsetzt", ("denkt", "denkt")),
    "graf-froh": lambda: graf(0, -4, 0.94, "froh", ("hoch", "hoch")),
    "rgbaer": lambda: rgbaer(0, 0),
    "yak": lambda: yak(0, 0),
    "gams": lambda: gams(-4, -2, 1.05),
    "gans": lambda: gans(-6, -8, 1.14),
    "fink": lambda: fink(4, -26, 1.24),
    "geier": lambda: geier(0, -8, 1.16),
    "fuchs-tif": lambda: fuchs281(0, 0, 1.04),
    "bea-zier": lambda: bea281(-22, -26, 1.04),
}.items():
    figur(_n, *AUFRECHT)(_f)
for _i, _k in enumerate(KUEHE, 1):
    figur(_k[0], *(QUER if not _k[2] else (-104, -196, 256, 230)))(lambda i=_i: kuhnr(i))
KOEPFE.update(
    {
        # Zeichnung, linker Rand, oberer Rand, Breite
        "ixel": (lambda: ixel(0, 0), -62, -178, 124),
        "ektor": (lambda: ektor(0, 0), -66, -188, 132),
        "graf": (lambda: graf(0, 0), -46, -202, 100),
        "graf-froh": (lambda: graf(0, 0, 1, "froh"), -46, -202, 100),
        "graf-oje": (lambda: graf(0, 0, 1, "entsetzt"), -46, -202, 100),
        "rgbaer": (lambda: rgbaer(0, 0), -54, -176, 108),
        "yak": (lambda: yak(0, 0), -62, -184, 124),
        "gams": (lambda: gams(0, 0), -106, -198, 110),
        "gans": (lambda: gans(0, 0), -86, -158, 92),
        "fink": (lambda: fink(0, 0, bilder=False, schild=""), -72, -98, 84),
        "geier": (lambda: geier(0, 0), -46, -152, 92),
        "fuchs-tif": (lambda: fuchs281(0, 0), -48, -146, 96),
        "bea": (lambda: bea281(0, 0, bahn=False), -72, -124, 92),
    }
)


# AUSGABE
# ================= Ausgabe =================
def main():
    import os

    os.chdir(SEITE)
    ORDNER.mkdir(exist_ok=True)
    da = lambda n: not nur or n in nur
    gruppe = '<g stroke-linecap="round" stroke-linejoin="round">'
    svg = (
        lambda x, y, b, h, i: f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {b} {h}">{gruppe}{i}</g></svg>'
    )
    for n, (f,) in TITEL.items():
        if da(n):
            save(n, rund(f()))
    for n, (f, b, h) in TEILE.items():
        if da(n):
            (ORDNER / f"{n}.svg").write_text(rund(svg(0, 0, b, h, f())) + "\n", "utf-8")
    for n, (f, x, y, q) in KOEPFE.items():
        if da("kopf-" + n):
            (ORDNER / f"kopf-{n}.svg").write_text(rund(svg(x, y, q, q, f())) + "\n", "utf-8")
    for n, (f, *k) in FIGUREN.items():
        if da(n):
            (Path("bilder/figuren") / f"{n}.svg").write_text(rund(svg(*k, f())) + "\n", "utf-8")


if __name__ == "__main__":
    main()

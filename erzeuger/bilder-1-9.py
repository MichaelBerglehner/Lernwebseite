"""Bilder für Modul 1.9 (Der digitale Dschungel): Tiere, Titelbilder, Zeichnungen für die Spiele und die Post-Werkstatt.

Aufruf im Ordner der Webseite: python3 erzeuger/bilder-1-9.py              alles
                               python3 erzeuger/bilder-1-9.py i19-3 flo    nur diese Bilder

Ergebnis:
  bilder/informatik/i19.svg, i19-1.svg …   Titelbilder der Kacheln
  bilder/informatik/i19-motiv-….svg        Bilder für die Post-Werkstatt
  bilder/dschungel/*.svg                   Tiere, Szenen und Zeichnungen. Bilder mit -nacht am Ende zeigen nur
                                           den Schatten und die leuchtenden Augen.

Die Bausteine kommen aus bilder-1-4.py und den Dateien, die dort geladen werden. Kurze Namen von dort:
P Pfad, L Linie, ci Kreis, ell Ellipse, r Rechteck, txt Text, Gr Gruppe, an(x, y, k, …) an eine Stelle setzen.
Jedes Tier steht mit der Mitte seiner Füße auf dem Punkt (x, y), k ist der Maßstab. Es ist etwa 130 hoch.
"""

# ruff: noqa: F821 (viele Namen kommen erst beim Laden von bilder-1-4.py dazu)
import importlib.util
import math
import random
import re
import sys
from pathlib import Path

_dazu19 = sys.argv[1:]
sys.argv = ["x", "nichts"]
_s = importlib.util.spec_from_file_location("bilder14", Path(__file__).with_name("bilder-1-4.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("__")})
sys.argv = ["x"] + _dazu19
nur = _dazu19
ORDNER = Path("bilder/dschungel")
TITEL, TEILE, MOTIVE = {}, {}, {}

titel = lambda name: merke(TITEL, name)
teil = lambda name, b=150, h=170: merke(TEILE, name, b, h)
motiv = lambda nr: merke(MOTIVE, nr)

SCHATTEN, LEUCHT = "#0b2a1f", "#ffe98a"
LAUB, LAUB_D, LAUB_H = "#4f9a3c", "#2f6b33", "#8fd45a"


# ================= Helfer =================
def nachts(koerper, augen_):
    """Nur der Schatten und die leuchtenden Augen"""
    k = re.sub(r"<text.*?</text>", "", koerper)
    k = re.sub(r'(fill|stroke)="#[0-9a-fA-F]{3,6}"', rf'\1="{SCHATTEN}"', k)
    return k + augen_.replace('"#fff"', f'"{LEUCHT}"')


def setze(x, y, k, koerper, augen_, vorn="", nacht=False, spiegel=False):
    """Tier zusammensetzen: erst der Körper, dann die Augen, dann was davor liegt"""
    return an(x, y, k, nachts(koerper + vorn, augen_) if nacht else koerper + augen_ + vorn, spiegel)


def glied(d, dick, farbe, w=8):
    """Arm, Bein oder Schwanz als dicke Linie mit Umriss"""
    return L(d, dick + w) + L(d, dick, farbe)


def handy(x, y, k=1, w=0, schirm="#dff3fd", inhalt=""):
    """Handy, (x, y) ist die Mitte. Etwa 34 breit und 58 hoch"""
    b = r(-17, -29, 34, 58, "#2c363c", 6, 4) + r(-12.5, -23, 25, 44, schirm, 2, 2) + inhalt
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b)


def herz(x, y, k=1, farbe="#e8483b", w=3.4):
    return Gr(
        f"translate({x} {y}) scale({k})",
        P("M0 15C-25 -1 -17 -19 -6 -15C-2 -14 0 -9 0 -9S2 -14 6 -15C17 -19 25 -1 0 15Z", farbe, w),
    )


def blatt_(x, y, k=1, w=0, farbe=LAUB, ader=LAUB_D, d=3.6):
    """Ein Blatt, der Stiel liegt auf dem Punkt"""
    b = P("M0 0C-22 -14 -24 -44 0 -66C24 -44 22 -14 0 0Z", farbe, d) + L(
        "M0 -4V-54M0 -18L-9 -26M0 -18L9 -26M0 -32L-9 -41M0 -32L9 -41", 2.4, ader
    )
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b)


def palmwedel(x, y, k=1, w=0, farbe=LAUB, d=3.6):
    """Langes, gefiedertes Blatt"""
    b = "".join(
        P(
            f"M{i * 13} {-i * i * 0.6:.1f}q{4 + i} {s * (24 - i * 2)} {16 + i} {s * (28 - i * 2.2):.1f}q-3 {-s * (14 - i)} {-6} {-s * (28 - i * 2.2):.1f}Z",
            farbe,
            d,
        )
        for i in range(8)
        for s in (-1, 1)
    )
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b + L("M0 0Q54 -8 112 -34", 5))


# ================= Die Tiere =================
FELL, FELL_D, FELL_H = "#a8865f", "#6f5439", "#cfb28c"


def krallen(x, y, w=0, k=1):
    b = "".join(
        P(f"M{i * 8 - 4} -1Q{i * 8 - 4} 12 {i * 8 + 3} 17Q{i * 8 + 6} 8 {i * 8 + 4} -1Z", "#f6ead0", 3)
        for i in (-1, 0, 1)
    )
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b)


def flogesicht(blick=(0, 1), zu=False, mund="froh", nacht=False):
    """Kopf von Flo, die Mitte liegt im Ursprung. Ergebnis: Kopf und Augen"""
    b = L("M-10 -36L-14 -46M0 -38V-49M10 -36L15 -45", 5) + ell(0, 0, 45, 38, FELL, 5)
    b += P("M0 -26C26 -28 38 -12 37 3C36 20 20 31 0 31C-20 31 -36 20 -37 3C-38 -12 -26 -28 0 -26Z", "#f4e5c8", 0)
    for s in (-1, 1):
        b += P(f"M{s * 7} -9C{s * 14} -19 {s * 30} -16 {s * 39} 2C{s * 36} 11 {s * 25} 11 {s * 10} 2Z", FELL_D, 0)
    e = ""
    for s in (-1, 1):
        if zu:
            e += L(f"M{s * 17 - 7} -4Q{s * 17} 3 {s * 17 + 7} -4", 3.6, "#f4e5c8")
        else:
            e += (
                ci(s * 17, -4, 8.4, "#fff", 3)
                + ci(s * 17 + blick[0], -4 + blick[1] * 1.6, 4.2, S, 0)
                + ci(s * 17 + blick[0] + 1.5, -5.6 + blick[1] * 1.6, 1.4, "#fff", 0)
            )
            if not nacht:
                e += P(f"M{s * 17 - 9} -5A9 9 0 0 1 {s * 17 + 9} -5Q{s * 17} -8 {s * 17 - 9} -5Z", FELL_D, 2.4)
    m = {
        "froh": L("M-17 13Q0 28 17 13", 3.6),
        "offen": P("M-12 13Q0 32 12 13Z", "#8c1f14", 3.4),
        "muede": L("M-11 18H11", 3.6),
        "baff": ell(0, 19, 6, 7.5, "#8c1f14", 3.2),
    }[mund]
    return b + ell(0, 7, 8.5, 5.6, S, 0) + ci(-2.6, 5.4, 1.6, "#fff", 0) + m, e


def flo(
    x, y, k=1, arme=("ab", "handy"), blick=(0, 1), zu=False, mund="froh", haelt=("", ""), nacht=False, spiegel=False
):
    """Faultier Flo sitzt. arme: ab, hoch, handy (hält sein Handy vor sich), winkt"""
    b = rumpf(47, 96, FELL) + bauch(47, 96, FELL_H, 0.72)
    b += "".join(ell(s * 27, -8, 21, 12, FELL, 4.6) + krallen(s * 27, -6, -s * 8, 0.94) for s in (-1, 1))
    kopf, e = flogesicht(blick, zu, mund, nacht)
    auf = Gr("translate(0 -104)", kopf)
    vorn = ""
    for s, a, z in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
        if a == "ab":
            vorn += krallen(s * 58, -20, -s * 6) + glied(
                f"M{s * 38} -68C{s * 62} -58 {s * 64} -40 {s * 57} -24", 15, FELL
            )
        elif a == "hoch":
            vorn += krallen(s * 64, -136, 180 + s * 8) + glied(
                f"M{s * 38} -64C{s * 66} -66 {s * 72} -98 {s * 64} -130", 15, FELL
            )
            vorn += Gr(f"translate({s * 66} -150)", z)
        else:
            vorn += glied(f"M{s * 38} -66C{s * 60} -52 {s * 50} -34 {s * 22} -40", 15, FELL)
            vorn += (z or handy(s * 8, -46, 0.86, -s * 8)) + "".join(
                P(f"M{s * 24} {-48 + i * 8}q{-s * 9} -3 {-s * 14} 2q{s * 5} 4 {s * 14} 4Z", "#f6ead0", 2.8)
                for i in range(3)
            )
    return setze(x, y, k, b + auf, Gr("translate(0 -104)", e), vorn, nacht, spiegel)


def flo_haengt(x, y, k=1, blick=(-2, 2), mund="froh", handy_=True, zu=False, spiegel=False, w=0):
    """Flo hängt an einer Liane. (x, y) ist der Punkt auf der Liane"""
    b = glied("M50 62C62 44 60 20 58 4", 14, FELL_D) + krallen(58, 0, 180, 0.9)
    b += glied("M-8 66C-20 44 -24 22 -22 4", 14, FELL_D) + krallen(-22, 0, 180, 0.9)
    b += P("M-40 60C-44 92 -8 112 26 106C62 100 74 72 62 46C46 58 0 62 -40 60Z", FELL, 5)
    b += P("M-24 63C2 66 40 62 57 52C54 72 30 84 4 82C-12 80 -22 74 -24 63Z", FELL_H, 0)
    b += glied("M36 72C46 50 40 24 36 4", 15, FELL) + krallen(36, 0, 180)
    kopf, e = flogesicht(blick, zu, mund)
    if handy_:
        b += glied("M-14 92C-34 118 -62 120 -84 112", 15, FELL)
        b += handy(-94, 100, 0.92, -14) + "".join(
            P(f"M-84 {104 + i * 7}q-9 -3 -14 1q5 4 14 3Z", "#f6ead0", 2.8) for i in range(3)
        )
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({-k if spiegel else k} {k})",
        b + Gr("translate(-42 66) scale(.86)", kopf + e),
    )


ARM = {  # Wege der Arme für die rechte Seite: Pfad, Hand (x, y, a, b), vor dem Gesicht?
    "ab": ("M34 -60C56 -52 58 -34 50 -18", (49, -16, 9, 9), 0),
    "hoch": ("M34 -60C62 -62 68 -90 62 -114", (61, -118, 10, 10), 0),
    "augen": ("M36 -54C66 -58 56 -98 24 -107", (16, -107, 14, 11), 1),
    "ohren": ("M36 -54C66 -56 66 -88 46 -102", (41, -104, 11, 13), 1),
    "mund": ("M36 -54C58 -58 44 -82 18 -86", (9, -87, 14, 9.5), 1),
    "trichter": ("M36 -54C62 -58 54 -84 34 -88", (28, -88, 9, 14), 1),
    "tippt": ("M36 -58C54 -44 42 -30 16 -38", (13, -39, 9, 8), 1),
    "stirn": ("M36 -54C72 -64 62 -112 36 -120", (26, -121, 17, 6.5), 1),
    "ohr": ("M36 -54C74 -58 74 -92 56 -104", (52, -106, 7, 14), 1),
    "still": ("M36 -54C58 -60 40 -78 10 -80", (4, -80, 9, 7), 1),
}


def affe(
    x,
    y,
    k=1,
    fell="#9a6236",
    haut="#f3cda3",
    arme=("ab", "ab"),
    mund="froh",
    zu=False,
    blick=(0, 1),
    bart=False,
    schwanz=True,
    haelt=("", ""),
    nacht=False,
    spiegel=False,
    braue=0,
):
    """Ein Affe. arme: siehe ARM. mund: froh, offen, bruellt, ernst, traurig"""
    b = glied("M28 -18C66 -8 84 -44 68 -62C56 -74 40 -62 48 -50", 8, fell, 7) if schwanz else ""
    b += rumpf(40, 92, fell) + bauch(40, 92, haut, 0.66)
    b += "".join(ell(s * 20, -4, 15, 8.5, haut, 4.4) for s in (-1, 1))
    b += "".join(ci(s * 39, -104, 12.5, fell, 4.4) + ci(s * 39, -104, 6, haut, 0) for s in (-1, 1))
    b += ell(0, -106, 39, 35, fell, 5)
    if bart:
        b += P("M-30 -98C-36 -66 -18 -52 0 -52C18 -52 36 -66 30 -98Z", fell, 4.6)
    b += P(
        "M0 -124C-10 -135 -34 -130 -31 -109C-30 -92 -19 -79 0 -79C19 -79 30 -92 31 -109C34 -130 10 -135 0 -124Z",
        haut,
        3.4,
    )
    b += L("M-6 -141Q-2 -150 4 -149M2 -141Q8 -147 14 -144", 4) + ci(-4, -97, 1.9, S, 0) + ci(4, -97, 1.9, S, 0)
    b += {
        "froh": L("M-13 -91Q0 -80 13 -91", 3.6),
        "offen": P("M-13 -92Q0 -73 13 -92Z", "#8c1f14", 3.4),
        "bruellt": ell(0, -81, 16, 19, "#8c1f14", 4)
        + P("M-10 -70Q0 -78 10 -70Q8 -63 0 -62Q-8 -63 -10 -70Z", "#e8837a", 0)
        + P("M-11 -93Q0 -89 11 -93L9 -88Q0 -85 -9 -88Z", "#fff", 0),
        "ernst": L("M-10 -88H10", 3.6),
        "traurig": L("M-10 -85Q0 -93 10 -85", 3.6),
    }[mund]
    if braue:
        b += L(f"M-22 {-124 - braue}L-8 -122M22 {-124 - braue}L8 -122", 3.6)
    e = augen_(-110, 13.5, 10.5, blick, zu=(zu, zu))
    hinten = vorn = ""
    for s, a, z in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
        d, (hx, hy, ha, hb), da = ARM[a]
        t = glied(d, 11, fell, 8) + ell(hx, hy, ha, hb, haut, 4) + (Gr(f"translate({hx} {hy})", z) if z else "")
        t = Gr("scale(-1 1)", t) if s < 0 else t
        if da:
            vorn += t
        else:
            hinten += t
    return setze(x, y, k, b + hinten, e, vorn, nacht, spiegel)


def balduin(x, y, k=1, leise=False, nacht=False, arme=None, spiegel=False, haelt=("", "")):
    """Brüllaffe Balduin kennt nur eine Lautstärke. leise: Er hält einen Finger vor den Mund"""
    return affe(
        x,
        y,
        k,
        "#b5522a",
        "#f0b98a",
        arme or (("ab", "still") if leise else ("trichter", "trichter")),
        "ernst" if leise else "bruellt",
        not (leise or nacht),
        bart=True,
        nacht=nacht,
        spiegel=spiegel,
        haelt=haelt,
    )


def cleo(x, y, k=1, links=(-4, -3), rechts=(4, 3.5), nacht=False, spiegel=False, arme=("ab", "ab"), haelt=("", "")):
    """Chamäleon Cleo schaut mit jedem Auge in eine andere Richtung"""
    F, D, H = "#5fae3a", "#3f8a2a", "#c9e88a"
    b = glied("M26 -20C62 -8 92 -34 80 -64C70 -86 42 -78 44 -58C46 -44 64 -44 62 -58", 11, D)
    b += rumpf(42, 96, F) + innen(
        42,
        96,
        bauch(42, 96, H, 0.6)
        + "".join(
            P(
                f"M{s * 60} {yy}Q{s * 34} {yy + 6} {s * 22} {yy + 10}Q{s * 36} {yy + 14} {s * 60} {yy + 12}Z",
                "#ffd21f",
                0,
            )
            for s in (-1, 1)
            for yy in (-58, -38, -20)
        ),
    )
    b += "".join(
        P(f"M{s * 8} 3H{s * 34}Q{s * 38} -8 {s * 28} -9H{s * 14}Q{s * 6} -6 {s * 8} 3ZM{s * 21} -8V3", D, 4)
        for s in (-1, 1)
    )
    for s, a, z in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
        if a == "ab":
            b += glied(f"M{s * 34} -60C{s * 54} -50 {s * 54} -36 {s * 44} -26", 10, F, 7.6)
        else:
            b += glied(f"M{s * 34} -60C{s * 60} -58 {s * 70} -80 {s * 66} -100", 10, F, 7.6) + Gr(
                f"translate({s * 66} -106)", z
            )
    b += P(
        "M0 -152C16 -148 38 -128 44 -102C47 -82 27 -68 0 -68C-27 -68 -47 -82 -44 -102C-38 -128 -16 -148 0 -152Z", F, 5
    )
    b += (
        L("M0 -146V-122M-12 -138L-7 -124M12 -138L7 -124", 3.4, D)
        + L("M-30 -86Q0 -66 30 -86", 4)
        + ci(-4, -98, 1.8, S, 0)
        + ci(4, -98, 1.8, S, 0)
    )
    b += "".join(ci(s * 32, -108, 19, D, 4.6) + ci(s * 32, -108, 14, F, 3) for s in (-1, 1))
    e = "".join(
        ci(s * 32 + bx * 0.7, -108 + by * 0.7, 9.6, "#fff", 3.2) + ci(s * 32 + bx * 1.5, -108 + by * 1.5, 4.6, S, 0)
        for s, (bx, by) in ((-1, links), (1, rechts))
    )
    return setze(x, y, k, b, e, "", nacht, spiegel)


def fuenf(x, y, k=1, w=0, farbe="#43b3b0", ballen="#d7f3e6"):
    """Geckohand mit fünf Zehen, der Handballen liegt auf dem Punkt"""
    b = "".join(
        Gr(
            f"rotate({a})",
            L("M0 0V-22", 15)
            + ci(0, -25, 9.5, farbe, 4)
            + L("M0 0V-20", 7, farbe)
            + L("M-5 -28h10M-6 -24h12", 2, ballen),
        )
        for a in (-74, -36, 0, 36, 74)
    )
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b + ci(0, 0, 10, farbe, 0))


def gino(x, y, k=1, arme=("huefte", "hoch"), nacht=False, spiegel=False, blick=(0, 1), mund="froh", haelt=("", "")):
    """Gecko Gino hat an jedem Fuß fünf Zehen"""
    F, D, H = "#43b3b0", "#2a8784", "#d7f3e6"
    b = glied("M22 -14C54 -2 82 -18 86 -46C88 -60 80 -70 74 -74", 13, F)
    b += rumpf(35, 94, F) + bauch(35, 94, H, 0.7)
    b += "".join(fuenf(s * 26, -6, 0.62, s * 100, F, H) for s in (-1, 1))
    for s, a, z in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
        if a == "ab":
            b += glied(f"M{s * 28} -60C{s * 50} -54 {s * 54} -38 {s * 50} -28", 10, F, 7.6) + fuenf(
                s * 50, -24, 0.66, 180, F, H
            )
        elif a == "huefte":
            b += glied(f"M{s * 28} -60C{s * 62} -58 {s * 60} -34 {s * 34} -34", 10, F, 7.6)
        else:
            b += (
                glied(f"M{s * 28} -60C{s * 56} -56 {s * 66} -76 {s * 64} -100", 10, F, 7.6)
                + fuenf(s * 64, -108, 0.94, s * 6, F, H)
                + Gr(f"translate({s * 64} -132)", z)
            )
    b += P(
        "M0 -138C30 -140 46 -122 44 -100C40 -78 22 -70 0 -70C-22 -70 -40 -78 -44 -100C-46 -122 -30 -140 0 -138Z", F, 5
    )
    b += "".join(
        ci(a, c, q, "#ff9a2e", 0)
        for a, c, q in (
            (0, -128, 4),
            (-12, -122, 3),
            (12, -122, 3),
            (-34, -92, 3.4),
            (34, -92, 3.4),
            (-26, -40, 3),
            (27, -46, 3),
        )
    )
    b += L("M-28 -88Q0 -70 28 -88", 4) if mund == "froh" else P("M-16 -88Q0 -66 16 -88Z", "#8c1f14", 3.6)
    b += ci(-4, -97, 1.8, S, 0) + ci(4, -97, 1.8, S, 0)
    e = "".join(
        ci(s * 23, -112, 14.5, "#fff", 4)
        + ell(s * 23 + blick[0], -112 + blick[1], 4, 9.5, S, 0)
        + ci(s * 23 + blick[0] + 1.6, -117 + blick[1], 1.8, "#fff", 0)
        for s in (-1, 1)
    )
    return setze(x, y, k, b, e, "", nacht, spiegel)


def arabella(x, y, k=1, offen=True, arme=("ab", "ab"), blick=(0, 1), nacht=False, spiegel=False, haelt=("", "")):
    """Ara Arabella plappert alles nach"""
    b_, h = 40, 122
    b = P("M-14 -14L-24 24L-10 16L0 28L10 16L24 24L14 -14Z", "#1d7ca1", 4.2) + fuesse("#5b6971", 13, 5)
    b += rumpf(b_, h, "#d8342a") + innen(b_, h, bauch(b_, h, "#ef6a52", 0.5))
    for s, a, z in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
        if a == "ab":
            b += ab(s, b_, h, "#d8342a") + P(
                f"M{s * 31} -54C{s * 46} -48 {s * 57} -44 {s * 58} -36C{s * 50} -36 {s * 40} -40 {s * 29} -42Z",
                "#ffc021",
                0,
            )
            b += P(
                f"M{s * 29} -41C{s * 40} -39 {s * 50} -36 {s * 58} -35C{s * 56} -22 {s * 48} -14 {s * 39} -11C{s * 33} -18 {s * 29} -30 {s * 29} -41Z",
                "#1d7ca1",
                3,
            )
        else:
            b += hoch(s, b_, h, "#1d7ca1") + (Gr("translate({} {})".format(*spitze(s, b_, h)), z) if z else "")
    b += "".join(
        P(f"M{s * 5} -104C{s * 14} -112 {s * 33} -106 {s * 33} -90C{s * 32} -76 {s * 18} -72 {s * 7} -78Z", "#fff", 3.2)
        + L(f"M{s * 16} -80h{s * 9}M{s * 18} -75h{s * 5}", 2, "#d8342a")
        for s in (-1, 1)
    )
    e = augen_(-94, 17, 9, blick, "#fff3b0")
    v = P("M-9 -76Q0 -52 9 -76Z", "#2c363c", 3.6) if offen else ""
    v += P("M-14 -86Q0 -104 14 -86Q15 -72 4 -65Q0 -60 -4 -65Q-15 -72 -14 -86Z", "#f4efe2", 4) + (
        P("M-4 -65Q0 -60 4 -65L2 -70H-2Z", "#2c363c", 0)
    )
    return setze(x, y, k, b, e, v, nacht, spiegel)


def eugen(x, y, k=1, auf=True, nacht=False, spiegel=False, blick=(0, 1), mund="froh"):
    """Eulenfalter Eugen hat zwei falsche Augen auf den Flügeln. Etwa 210 breit"""
    b = e = ""
    for s in (-1, 1):
        f = P("M6 -58C40 -50 84 -44 80 -16C76 8 26 -2 6 -34Z", "#6b4a2c", 4.6) + P(
            "M20 -44C44 -38 66 -34 66 -20C60 -8 34 -14 20 -34Z", "#4f7fb0", 0
        )
        f += P("M6 -74C26 -132 84 -152 104 -126C118 -104 92 -58 8 -52Z", "#a4713f", 4.8) + P(
            "M24 -78C40 -118 80 -134 94 -118C100 -104 80 -74 24 -66Z", "#c9945a", 0
        )
        f += L("M12 -66Q50 -96 94 -122M12 -62Q56 -74 92 -92", 2.4, "#7a4f28")
        a = (
            ci(64, -96, 23, "#2c1d10", 0)
            + ci(64, -96, 19, "#ffb32e", 0)
            + ci(64, -96, 13, S, 0)
            + ci(59, -101, 4.4, "#fff", 0)
        )
        b += Gr(f"scale({s} 1)", f + (a if not nacht else ""))
        e += Gr(f"scale({s} 1)", a) if nacht else ""
    b += glied("M0 -18V-66", 17, "#5b3d22", 8.6) + L(
        "M-7 -30Q0 -26 7 -30M-7 -42Q0 -38 7 -42M-7 -54Q0 -50 7 -54", 2.6, "#c9945a"
    )
    b += L("M-6 -98Q-12 -126 -28 -130M6 -98Q12 -126 28 -130", 3.6) + ci(-29, -130, 3.6, S, 0) + ci(29, -130, 3.6, S, 0)
    b += ci(0, -86, 18, "#c9945a", 4.6) + (
        L("M-6 -78Q0 -73 6 -78", 3) if mund == "froh" else ell(0, -77, 3.4, 4.4, "#8c1f14", 2.6)
    )
    if not nacht:
        e = auge(-7.5, -89, 6.8, blick, w=3) + auge(7.5, -89, 6.8, blick, w=3)
    return setze(x, y, k, b, e, "", nacht, spiegel)


def wanda(x, y, k=1, arme=("block", "stift"), nacht=False, spiegel=False, blick=(0, 1), hut_=True, mund="froh"):
    """Wanda ist ein Wandelndes Blatt und Chefin der Zeitung mit demselben Namen"""
    F, D, H = "#7cc443", "#3f8a2a", "#a9de72"
    b = "".join(
        glied(f"M{s * 14} -26C{s * 30} -20 {s * 30} -8 {s * 24} 0", 5, F, 6)
        + P(f"M{s * 18} -24q{s * 20} -6 {s * 20} 10q{-s * 12} 6 {-s * 20} -10Z", F, 3.6)
        for s in (-1, 1)
    )
    b += P("M0 -100C40 -94 58 -62 46 -36C38 -16 14 -12 0 -2C-14 -12 -38 -16 -46 -36C-58 -62 -40 -94 0 -100Z", F, 5)
    b += P("M0 -92C30 -88 44 -62 36 -42C28 -26 10 -22 0 -14Z", H, 0) + L(
        "M0 -94V-10M0 -78L-26 -68M0 -78L26 -68M0 -60L-36 -48M0 -60L36 -48M0 -42L-30 -30M0 -42L30 -30", 3, D
    )
    vorn = ""
    for s, a in ((-1, arme[0]), (1, arme[1])):
        if a == "ab":
            b += glied(f"M{s * 34} -78C{s * 60} -72 {s * 64} -54 {s * 56} -40", 6, F, 6.4) + P(
                f"M{s * 46} -76q{s * 26} -10 {s * 26} 14q{-s * 14} 6 {-s * 26} -14Z", F, 3.8
            )
        elif a == "hoch":
            b += glied(f"M{s * 34} -78C{s * 64} -76 {s * 70} -96 {s * 66} -118", 6, F, 6.4) + P(
                f"M{s * 46} -78q{s * 26} -14 {s * 30} 6q{-s * 12} 10 {-s * 30} -6Z", F, 3.8
            )
        else:
            vorn += glied(f"M{s * 36} -78C{s * 68} -66 {s * 58} -42 {s * 30} -46", 6, F, 6.4) + P(
                f"M{s * 50} -76q{s * 24} 0 {s * 18} 22q{-s * 16} -2 {-s * 18} -22Z", F, 3.8
            )
            if a == "block":
                vorn += Gr(
                    f"translate({s * 18} -46) rotate({-s * 8})",
                    r(-17, -21, 34, 42, "#fff", 2, 3.8)
                    + L("M-10 -10H10M-10 -2H10M-10 6H4", 2.8, "#8b969b")
                    + L("M-9 -24v6M0 -24v6M9 -24v6", 3),
                )
            if a == "stift":
                vorn += Gr(
                    f"translate({s * 20} -50) rotate({s * 38})",
                    r(-4.5, -30, 9, 38, "#ffc021", 1, 3.4)
                    + P("M-4.500 8L0 18L4.500 8Z", "#f4e5c8", 3)
                    + r(-4.5, -34, 9, 7, "#e8837a", 1, 3),
                )
    b += L("M-8 -124Q-20 -142 -32 -138M8 -124Q20 -142 32 -138", 3.6) + ell(0, -114, 25, 20, H, 4.8)
    b += L("M-10 -104Q0 -96 10 -104", 3.4) if mund == "froh" else P("M-9 -105Q0 -90 9 -105Z", "#8c1f14", 3)
    e = auge(-13, -117, 9, blick, w=3.6) + auge(13, -117, 9, blick, w=3.6)
    if hut_:
        h_ = (
            P("M-20 -130Q-22 -153 -4 -150Q2 -155 9 -150Q23 -152 20 -130Z", "#8a6a4a", 4.4)
            + P("M-33 -128Q0 -139 33 -128Q28 -121 0 -125Q-28 -121 -33 -128Z", "#8a6a4a", 4.4)
            + L("M-19 -134Q0 -140 19 -134", 5, S)
        )
        vorn += Gr(
            "translate(0 -5)",
            h_ + Gr("rotate(9 12 -144)", r(4, -152, 21, 14, "#fff", 1, 3) + L("M9 -147h11M9 -143h7", 2)),
        )
    return setze(x, y, k, b, e, vorn, nacht, spiegel)


def drei_affen(x, y, k=1, offen=False, nacht=False, pyramide=False):
    """Nichts sehen, nichts hören, nichts sagen. offen: hinsehen, zuhören, etwas sagen. Etwa 260 breit, als Pyramide 150"""
    if offen:
        A = ((("ab", "stirn"), "ernst", (2, 0)), (("ab", "ohr"), "froh", (2, 1)), (("ab", "hoch"), "offen", (-1, 0)))
    else:
        A = (
            (("augen", "augen"), "ernst", (0, 1)),
            (("ohren", "ohren"), "ernst", (0, 1)),
            (("mund", "mund"), "ernst", (0, 1)),
        )
    O = ((0, -84), (-42, 0), (42, 0)) if pyramide else ((-84, 0), (0, 0), (84, 0))
    b = ""
    for i in (0, 1, 2) if not pyramide else (1, 2, 0):
        a, m, bl = A[i]
        T = affe(
            *O[i], 0.72, ("#8a6a4a", "#a5673a", "#7a5a48")[i], "#f3d9b6", a, m, blick=bl, schwanz=False, nacht=nacht
        )
        if nacht and i == 0:  # der erste hält sich die Augen zu
            T = re.sub(rf'<(circle|ellipse)[^>]*fill="({LEUCHT}|{S})"[^>]*/>', "", T)
        b += T
    return an(x, y, k, b)


def affenbande(x, y, k=1, nacht=False):
    """Drei Affen mit Handys, etwa 190 breit"""
    h = lambda w: handy(0, -14, 0.62, w)
    b = affe(-58, -6, 0.78, "#8a5a33", arme=("hoch", "ab"), mund="offen", schwanz=False, nacht=nacht, haelt=(h(10), ""))
    b += affe(
        58, -6, 0.78, "#7a4a3a", arme=("ab", "hoch"), mund="offen", schwanz=False, nacht=nacht, haelt=("", h(-10))
    )
    b += affe(
        0,
        0,
        0.92,
        "#a5673a",
        arme=("tippt", "tippt"),
        mund="froh",
        nacht=nacht,
        blick=(0, 3),
        haelt=("", handy(-13, 0, 0.72)),
    )
    return an(x, y, k, b)


def kanne(x, y, k=1, nacht=False, mit="handy", deckel=True):
    """Kannenpflanze: süß am Rand, dahinter geht es abwärts"""
    b = (
        L("M0 -4C-6 10 -30 8 -50 2", 9)
        + L("M0 -4C-6 10 -30 8 -50 2", 3.6, LAUB)
        + blatt_(-40, 6, 0.86, -66)
        + blatt_(26, 4, 0.8, 74)
    )
    if deckel:
        b += L("M30 -110C40 -130 34 -146 20 -150", 8) + L("M30 -110C40 -130 34 -146 20 -150", 3, "#a5382c")
        b += P("M28 -146C10 -170 -38 -166 -46 -142C-30 -130 4 -128 28 -146Z", "#c4473a", 4.8) + L(
            "M20 -148Q-10 -154 -34 -144", 2.6, "#7d1f18"
        )
    b += P(
        "M-36 -108C-30 -82 -44 -60 -42 -36C-40 -12 -18 0 0 0C18 0 40 -12 42 -36C44 -60 30 -82 36 -108Z", "#a9cf4e", 5
    )
    b += "".join(
        ell(a, c, 3.4, 6, "#c4473a", 0)
        for a, c in (
            (-24, -74),
            (-12, -56),
            (-28, -40),
            (4, -78),
            (18, -60),
            (28, -38),
            (-8, -30),
            (12, -24),
            (0, -48),
            (24, -82),
        )
    )
    b += P("M-8 -104Q-14 -60 -6 -8M8 -104Q14 -60 6 -8", "none", 2.6, "#7fa534")
    b += ell(0, -108, 38, 15, "#3a1520", 4.6)
    e = ""
    if nacht:
        e = auge(-11, -106, 8, (0, 1), w=2.4) + auge(11, -106, 8, (0, 1), w=2.4)
    elif mit == "handy":
        b += f'<clipPath id="kan"><path d="M-60 -190H60V-108A38 15 0 0 1 -38 -108H-60Z"/></clipPath><g clip-path="url(#kan)">{handy(2, -118, 0.86, 10, "#fff3b0", herz(0, -4, 0.6))}</g>'
    b += L("M-39 -108A39 15.500 0 0 0 39 -108", 13) + L("M-39 -108A39 15.500 0 0 0 39 -108", 6, "#d8342a")
    b += L("M-39 -108A39 15.500 0 0 1 -20 -121M39 -108A39 15.500 0 0 0 24 -120", 13) + L(
        "M-39 -108A39 15.500 0 0 1 -20 -121M39 -108A39 15.500 0 0 0 24 -120", 6, "#d8342a"
    )
    b += P("M-20 -93q-6 10 0 14q6 -4 0 -14ZM16 -92q-5 9 0 12q5 -3 0 -12Z", "#ffd21f", 2.6)
    return setze(x, y, k, b, e, "", nacht)


def rada(x, y, k=1, nacht=False, notiz=True, blick=(0, 1), faden=0, mund="froh"):
    """Radnetzspinne Rada spürt jede Berührung. faden: Länge des Fadens nach oben"""
    F, D, H = "#7a4fb0", "#553285", "#c9a8ee"
    b = L(f"M0 -100V{-100 - faden}", 3) if faden else ""
    for s in (-1, 1):
        for d in ("M20 -66C46 -112 74 -96 78 -44", "M24 -58C56 -86 82 -56 74 -10", "M24 -48C50 -58 64 -28 54 4"):
            b += Gr(f"scale({s} 1)", L(d, 9.4) + L(d, 4, D))
    b += (
        ell(0, -36, 37, 33, F, 5)
        + P("M0 -62L10 -46L0 -30L-10 -46ZM0 -28L8 -17L0 -7L-8 -17Z", H, 0)
        + ci(-22, -34, 4, H, 0)
        + ci(22, -34, 4, H, 0)
    )
    b += ell(0, -84, 31, 25, F, 5)
    b += L("M-12 -72Q0 -62 12 -72", 3.6) + P("M-7 -69l2 7 4 -5ZM7 -69l-2 7 -4 -5Z", "#fff", 2)
    e = auge(-11, -86, 10, blick, w=3.4) + auge(11, -86, 10, blick, w=3.4)
    e += "".join(
        ci(a, c, 4.2, "#fff", 2.6) + ci(a, c + 0.6, 1.9, S, 0)
        for a, c in ((-25, -88), (25, -88), (-20, -101), (20, -101), (-7, -103), (7, -103))
    )
    v = ""
    if notiz:
        v += Gr(
            "translate(-26 -40) rotate(-10)",
            r(-16, -19, 32, 38, "#fff", 2, 3.6) + L("M-9 -8H9M-9 0H9M-9 8H3", 2.6, "#8b969b"),
        )
        for d in ("M-22 -62C-52 -70 -58 -44 -36 -38", "M22 -62C52 -70 56 -46 30 -42"):
            v += L(d, 9.4) + L(d, 4, D)
        v += Gr(
            "translate(22 -44) rotate(-38)",
            r(-3.5, -20, 7, 28, "#ffc021", 1, 3) + P("M-3.500 8L0 16L3.500 8Z", "#f4e5c8", 2.6),
        )
    return setze(x, y, k, b, e, v, nacht)


def ella(x, y, k=1, nacht=False, blick=(0, 1), ruessel="ab", spiegel=False, haelt="", mund=True):
    """Elefantin Ella vergisst nichts. ruessel: ab oder hoch"""
    F, D, H = "#9fb0bb", "#7b8d99", "#f4b9c1"
    b = "".join(
        P(f"M{s * 8} 2V-30H{s * 44}V2Q{s * 26} 8 {s * 8} 2Z", F, 4.8)
        + "".join(ell(s * (15 + i * 11), 0, 4, 3.4, "#fff", 2.4) for i in range(3))
        for s in (-1, 1)
    )
    b += P("M0 -100C44 -100 60 -74 58 -46C56 -20 30 -12 0 -12C-30 -12 -56 -20 -58 -46C-60 -74 -44 -100 0 -100Z", F, 5)
    b += "".join(
        P(f"M{s * 28} -128C{s * 58} -152 {s * 94} -130 {s * 88} -92C{s * 84} -66 {s * 52} -62 {s * 34} -84Z", F, 5)
        + P(f"M{s * 40} -120C{s * 60} -134 {s * 80} -120 {s * 77} -96C{s * 72} -80 {s * 54} -78 {s * 42} -90Z", H, 0)
        for s in (-1, 1)
    )
    b += P(
        "M0 -146C32 -146 44 -124 42 -102C38 -80 20 -72 0 -72C-20 -72 -38 -80 -42 -102C-44 -124 -32 -146 0 -146Z", F, 5
    )
    b += L("M-6 -146q-2 -8 -8 -9M4 -147q2 -8 8 -9", 3.6)
    v = "".join(P(f"M{s * 13} -86Q{s * 20} -76 {s * 28} -78Q{s * 22} -68 {s * 11} -74Z", "#fff", 3.2) for s in (-1, 1))
    if ruessel == "ab":
        d = "M0 -100C0 -78 -4 -58 10 -46C20 -38 32 -44 30 -54"
        v += glied(d, 17, F, 9) + L("M-7 -84Q0 -80 8 -84M-8 -72Q0 -68 8 -72M-5 -60Q3 -58 9 -63", 2.6, D)
    else:
        d = "M0 -100C0 -72 18 -54 48 -62C78 -72 88 -106 78 -138"
        v += (
            glied(d, 16, F, 9)
            + L("M-7 -84Q0 -80 8 -84M6 -66Q12 -70 14 -77M42 -53Q41 -62 44 -70M66 -62Q64 -70 60 -76", 2.6, D)
            + Gr("translate(78 -154)", haelt)
        )
    e = augen_(-116, 17, 10.5, blick)
    return setze(x, y, k, b, e, v, nacht, spiegel)


def ameise(x, y, k=1, nacht=False, blick=(0, 1), arme="hoch", spiegel=False, farbe="#b5482c", mund="froh"):
    """Blattschneiderameise, aufrecht. Etwa 90 hoch. arme: hoch (trägt etwas) oder ab"""
    D = "#7d2c1a"
    b = L("M-6 -40L-24 -22L-20 0M6 -40L24 -22L20 0", 7.6) + L("M-6 -40L-24 -22L-20 0M6 -40L24 -22L20 0", 2.8, farbe)
    b += (
        ell(0, -20, 17, 19, farbe, 4.6)
        + L("M-14 -26Q0 -20 14 -26M-15 -14Q0 -8 15 -14", 2.6, D)
        + ell(0, -46, 11, 12, farbe, 4.6)
    )
    d = (
        "M-9 -52L-30 -62L-34 -92M9 -52L30 -62L34 -92"
        if arme == "hoch"
        else "M-9 -52L-28 -50L-34 -30M9 -52L28 -50L34 -30"
    )
    b += L(d, 7.6) + L(d, 2.8, farbe)
    b += L("M-6 -84Q-10 -100 -22 -100M6 -84Q10 -100 22 -100", 3.6) + ell(0, -70, 21, 17, farbe, 4.6)
    b += L("M-7 -61Q0 -56 7 -61", 3) if mund == "froh" else L("M-6 -60H6", 3)
    return setze(x, y, k, b, auge(-9, -73, 7.4, blick, w=3) + auge(9, -73, 7.4, blick, w=3), "", nacht, spiegel)


def ameisen(x, y, k=1, nacht=False):
    """Drei Ameisen tragen zusammen ein Blatt, auf dem ein Text steht"""
    b = "".join(ameise(a, 0, 0.82, nacht, (0, -1), "hoch") for a in (-46, 0, 46))
    t = Gr(
        "translate(-74 -98) rotate(90)",
        P("M0 0C-30 -30 -34 -100 0 -150C34 -100 30 -30 0 0Z", "#8fd45a", 4.8) + L("M0 -6V-140", 3, LAUB_D),
    )
    t += L("M-40 -108H-6M-46 -88H-10M6 -108H40M4 -88H34", 4.4, "#2f6b33")
    return an(x, y, k, (nachts(t, "") if nacht else t) + b)


def konstanze(x, y, k=1, nacht=False, blick=(0, 1), schild_="", spiegel=False, brille=False, k_mund="froh"):
    """Boa Konstanze will dich nur umarmen. Sagt sie."""
    F, D, H = "#3f9a5a", "#256b3b", "#ffd35c"
    b = glied("M40 -14C72 -12 88 -34 78 -52", 11, F, 8)
    for yy, a in ((-15, 56), (-37, 45), (-57, 33)):
        b += ell(0, yy, a, 16, F, 5)
        b += "".join(
            P(f"M{c} {yy + 14 - abs(c) * 0.11:.1f}l9 -9 9 9 -9 5Z", H, 2.6) for c in range(-a + 16, a - 18, 24)
        )
    b += glied("M-2 -64C-34 -84 34 -100 4 -124", 21, F, 9) + "".join(
        ci(a, c, 4, H, 2.2) for a, c in ((-14, -80), (4, -92), (12, -106))
    )
    b += P(
        "M4 -166C30 -168 42 -152 40 -138C36 -122 20 -116 4 -116C-12 -116 -28 -122 -32 -138C-34 -152 -22 -168 4 -166Z",
        F,
        5,
    )
    b += P("M4 -160L12 -152L4 -142L-4 -152Z", H, 2.4) + L("M-18 -128Q4 -114 26 -128", 3.6)
    b += L("M4 -120V-108L-1 -101M4 -108L9 -101", 3.4, "#c4281c")
    e = auge(-12, -143, 9.5, blick, w=3.4) + auge(20, -143, 9.5, blick, w=3.4)
    if not nacht:
        e += "".join(P(f"M{m - 11} -145A11 11 0 0 1 {m + 11} -145Q{m} -149 {m - 11} -145Z", D, 2.6) for m in (-12, 20))
        e += L("M-23 -148l-6 -5M-20 -153l-4 -6M31 -148l6 -5M28 -153l4 -6", 3)
    v = Gr("translate(78 -64)", schild_) if schild_ else ""
    return setze(x, y, k, b, e, v, nacht, spiegel)


def aurelia(x, y, k=1, nacht=False, blick=(0, 1), mund="froh", spiegel=False, arme="ab", haelt=""):
    """Goldfrosch Aurelia"""
    F, D, H = "#ffc021", "#d9900a", "#ffe58a"
    b = "".join(
        P(f"M{s * 30} -44C{s * 64} -52 {s * 76} -26 {s * 66} -10C{s * 60} -2 {s * 44} -4 {s * 34} -8Z", F, 4.8)
        + "".join(ci(s * (54 + i * 12), 1, 6, F, 3.6) for i in range(3))
        for s in (-1, 1)
    )
    b += P("M0 -84C40 -84 50 -56 46 -34C42 -14 22 -6 0 -6C-22 -6 -42 -14 -46 -34C-50 -56 -40 -84 0 -84Z", F, 5) + P(
        "M0 -50C24 -50 32 -36 28 -24C24 -12 12 -8.500 0 -8.500C-12 -8.500 -24 -12 -28 -24C-32 -36 -24 -50 0 -50Z", H, 0
    )
    v = ""
    for s in (-1, 1):
        if arme == "hoch" and s > 0:
            v += (
                glied("M34 -46C56 -50 62 -70 58 -92", 9, F, 7.4)
                + "".join(
                    ci(58 + math.sin(math.radians(a)) * 15, -96 - math.cos(math.radians(a)) * 15, 5.4, F, 3.4)
                    for a in (-50, 0, 50)
                )
                + Gr("translate(58 -116)", haelt)
            )
        else:
            v += glied(f"M{s * 30} -40C{s * 42} -28 {s * 34} -14 {s * 24} -4", 9, F, 7.4) + "".join(
                ci(s * (15 + i * 11), -1, 5.4, F, 3.4) for i in range(3)
            )
    b += (
        "".join(ci(s * 23, -92, 18, F, 4.8) for s in (-1, 1))
        + ell(0, -76, 42, 21, F, 0)
        + L("M-41 -84Q-46 -70 -38 -62M41 -84Q46 -70 38 -62", 4.8)
    )
    b += {
        "froh": L("M-30 -72Q0 -50 30 -72", 4),
        "traurig": L("M-22 -60Q0 -72 22 -60", 4),
        "offen": P("M-24 -72Q0 -40 24 -72Z", "#8c1f14", 3.8),
    }[mund]
    b += ci(-5, -80, 1.8, S, 0) + ci(5, -80, 1.8, S, 0)
    e = auge(-23, -94, 12.5, blick) + auge(23, -94, 12.5, blick)
    return setze(x, y, k, b, e, v, nacht, spiegel)


# ================= Der Dschungel =================
def krone_(x, y, b_, h, farbe, d=0, saat=1):
    """Blätterdach als Wolke, (x, y) ist die Mitte unten"""
    z = random.Random(saat)
    n = max(4, round(b_ / 34))
    p = f"M{x - b_ / 2} {y}"
    s = b_ / n
    for i in range(n):
        p += f"q{s / 2:.1f} {-h * z.uniform(0.7, 1.2):.1f} {s:.1f} 0"
    return P(p + "Z", farbe, d)


def dach(x, y, b_, h, farbe, saat=1):
    """Blätterdach: oben hohe Bögen, unten flache. (x, y) ist die Mitte"""
    z = random.Random(saat)
    n = max(4, round(b_ / (h * 1.5)))
    s = b_ / n
    p = f"M{x - b_ / 2:.0f} {y}" + "".join(f"q{s / 2:.1f} {-h * z.uniform(1, 1.6):.1f} {s:.1f} 0" for _ in range(n))
    m = round(b_ / h)
    s = b_ / m
    u = "".join(f"q{-s / 2:.1f} {h * z.uniform(0.4, 0.8):.1f} {-s:.1f} 0" for _ in range(m))
    return P(f"{p}v{h * 0.5:.0f}{u}Z", farbe, 0)


def urwald(
    himmel_="#d6f0d0", hinten="#a6d39a", mitte="#7dbb74", boden_="#5f9e45", y=212, saat=3, b=390, h=251, umriss=4.4
):
    """Hintergrund: Himmel, zwei Reihen Bäume, Boden"""
    z = random.Random(saat)
    o = f'<rect x="-4" y="-4" width="{b + 8}" height="{h + 8}" fill="{himmel_}"/>'
    g = h / 251
    for farbe, oben, dick, n in ((hinten, y - 88 * g, 9 * g, 6), (mitte, y - 50 * g, 14 * g, 4)):
        n = round(n * b / h / 1.55)
        for i in range(n):
            x = b * (i + 0.5) / n + z.randrange(-20, 20)
            o += f'<rect x="{x - dick / 2:.0f}" y="{oben:.0f}" width="{dick:.0f}" height="{y - oben + 6:.0f}" fill="{farbe}"/>'
        o += dach(b / 2, round(oben), b + 60, 26 * g, farbe, saat)
    return o + P(f"M-6 {y}Q{b * 0.25:.0f} {y - 9} {b * 0.5:.0f} {y}T{b + 6} {y - 3}V{h + 6}H-6Z", boden_, umriss)


def liane(x1, y1, x2, y2, tief=16, blaetter=5, d=9):
    """Liane, die ein wenig durchhängt"""
    w = f"M{x1} {y1}Q{(x1 + x2) / 2} {(y1 + y2) / 2 + tief * 2} {x2} {y2}"
    b = L(w, d) + L(w, d - 5.4, "#7a8f2f")
    for i in range(blaetter):
        t_ = (i + 0.5) / blaetter
        x = (1 - t_) ** 2 * x1 + 2 * t_ * (1 - t_) * (x1 + x2) / 2 + t_ * t_ * x2
        y = (1 - t_) ** 2 * y1 + 2 * t_ * (1 - t_) * ((y1 + y2) / 2 + tief * 2) + t_ * t_ * y2
        b += blatt_(round(x, 1), round(y, 1), 0.3, 160 if i % 2 else 200, d=6)
    return b


def ast(x1, y, x2, dick=15, farbe="#8a5a33"):
    """Waagrechter Ast"""
    return L(f"M{x1} {y}Q{(x1 + x2) / 2} {y + 7} {x2} {y - 2}", dick + 8) + L(
        f"M{x1} {y}Q{(x1 + x2) / 2} {y + 7} {x2} {y - 2}", dick, farbe
    )


def balken_(x, y, k=1, n=5, farbe="#3aa01e", aus="#c9d3d8"):
    """Fünf Balken Empfang, n davon leuchten. (x, y) ist unten links"""
    return Gr(
        f"translate({x} {y}) scale({k})",
        "".join(r(i * 13, -8 - i * 8, 9.5, 8 + i * 8, farbe if i < n else aus, 2, 3) for i in range(5)),
    )


def wlan(x, y, k=1, farbe=S):
    return Gr(
        f"translate({x} {y}) scale({k})",
        "".join(L(f"M{-q} {-q * 0.72:.1f}Q0 {-q * 1.72:.1f} {q} {-q * 0.72:.1f}", 5, farbe) for q in (10, 20, 30))
        + ci(0, 2, 4.4, farbe, 0),
    )


def ecke(x=0, y=251, w=0, farbe="#2f7a3c", k=1):
    """Große Blätter am Bildrand"""
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        blatt_(0, 0, 1.2, -34, farbe, "#1f5a2c")
        + blatt_(4, 4, 1.36, 4, farbe, "#1f5a2c")
        + blatt_(10, 8, 1.2, 40, farbe, "#1f5a2c"),
    )


def lupe19(x, y, k=1, w=40, innen_=""):
    b = Gr(f"rotate({w})", L("M0 27V58", 15) + L("M0 27V58", 7, "#b9773f")) + ci(0, 0, 25, "#eaf7fd", 6) + innen_
    return Gr(f"translate({x} {y}) scale({k})", b)


def stern_(x, y, q=16, farbe="#8ed32b"):
    import math as m

    p = "L".join(
        f"{x + q * (1 if i % 2 == 0 else 0.45) * m.sin(i * m.pi / 5):.1f} {y - q * (1 if i % 2 == 0 else 0.45) * m.cos(i * m.pi / 5):.1f}"
        for i in range(10)
    )
    return P(f"M{p}Z", farbe, 4)


def warnung(x, y, k=1):
    return Gr(
        f"translate({x} {y}) scale({k})",
        P("M0 -20L22 18H-22Z", "#ff8a5c", 4.6) + L("M0 -7V4", 5) + ci(0, 11, 2.8, S, 0),
    )


def fussspur(x, y, w=0, k=1, farbe="#d8c08c"):
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        ell(0, 0, 15, 17, farbe, 3.6)
        + "".join(ci(a, c, 3.6, farbe, 3) for a, c in ((-12, -17), (-4, -21), (5, -21), (13, -16))),
    )


def zeitung(x, y, k=1, w=0, titel_="Das Wandelnde Blatt", bild=""):
    b = (
        r(-62, -84, 124, 168, "#fffdf5", 2, 4.6)
        + txt(0, -64, titel_, 11.2)
        + L("M-52 -56H52", 3.4)
        + r(-52, -48, 104, 62, "#d6f0d0", 1, 3)
        + bild
    )
    b += "".join(
        L(f"M-52 {26 + i * 11}H{(-6, -10, -6, -14)[i]}M6 {26 + i * 11}H{(52, 48, 52, 30)[i]}", 3, "#8b969b")
        for i in range(4)
    )
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b)


def stempel_(x, y, text_="ERFUNDEN", g=24, w=-12):
    b = len(text_) * g * 0.68 + 22
    return Gr(
        f"translate({x} {y}) rotate({w})",
        r(-b / 2, -g * 0.92, b, g * 1.6, "#fff", 4, 5, "#c4281c") + txt(0, g * 0.36, text_, g, "#c4281c"),
    )


STATIONEN = {
    "flo": lambda n: flo(75, 158, 0.98, nacht=n),
    "balduin": lambda n: balduin(70, 158, 0.98, nacht=n),
    "cleo": lambda n: cleo(60, 158, 0.94, nacht=n),
    "gino": lambda n: gino(60, 156, 0.88, nacht=n),
    "eugen": lambda n: eugen(75, 146, 0.68, nacht=n),
    "wanda": lambda n: wanda(75, 158, 0.94, nacht=n),
    "affen": lambda n: drei_affen(75, 158, 0.78, offen=not n, nacht=n, pyramide=True),
    "kanne": lambda n: kanne(80, 154, 0.86, nacht=n),
    "rada": lambda n: rada(75, 152, 0.86, nacht=n, faden=60),
    "ella": lambda n: ella(75, 156, 0.78, nacht=n),
    "bande": lambda n: affenbande(75, 158, 0.63, nacht=n),
    "ameisen": lambda n: ameisen(75, 156, 0.92, nacht=n),
    "konstanze": lambda n: konstanze(68, 156, 0.88, nacht=n),
    "aurelia": lambda n: aurelia(75, 154, 0.82, nacht=n),
}
for _n, _f in STATIONEN.items():
    teil(_n)(lambda f=_f: f(False))
    teil(_n + "-nacht")(lambda f=_f: f(True))


@teil("arabella")
def _():
    return arabella(75, 140, 0.98)


@teil("balduin-leise")
def _():
    return balduin(70, 158, 0.98, leise=True)


@teil("affen-offen", 280, 130)
def _():
    return drei_affen(140, 122, 1, offen=True)


@teil("flo-haengt", 190, 130)
def _():
    return flo_haengt(116, 14, 0.96)


@teil("wald", 1600, 560)
def _():
    """Hintergrund der Übersicht"""
    z = random.Random(5)
    b = r(-4, -4, 1608, 568, "#d9f2d0", 0, 0) + ci(1440, 78, 46, "#ffe58a", 0)
    for farbe, oben, dick, n in (("#b9e0ad", 104, 22, 13), ("#98cf90", 214, 34, 10), ("#79b974", 350, 48, 8)):
        for i in range(n):
            x = 1600 * (i + 0.5) / n + z.randrange(-46, 46)
            b += f'<rect x="{x - dick / 2:.0f}" y="{oben}" width="{dick}" height="{560 - oben}" fill="{farbe}"/>'
        b += dach(800, oben, 1760, 58, farbe, oben)
    b += "".join(
        L(f"M{x} -10Q{x + d} {h_ / 2} {x + d / 2} {h_}", 6, "#7fae5c")
        for x, d, h_ in ((130, 40, 190), (420, -36, 130), (770, 46, 230), (1130, -44, 160), (1500, 40, 210))
    )
    return b + P("M-6 520Q400 486 800 516T1606 506V566H-6Z", "#5f9e45", 0)


@teil("liane", 240, 34)
def _():
    """Ein Stück Liane, das sich nahtlos wiederholt"""
    w = "M-10 13C30 6 60 22 120 13S210 6 250 13"
    return (
        L(w, 13)
        + L(w, 6.4, "#8a9f3a")
        + blatt_(52, 17, 0.3, 158, d=7)
        + blatt_(150, 13, 0.3, 200, d=7)
        + blatt_(214, 10, 0.26, 150, d=7)
    )


@teil("aufbruch", 620, 400)
def _():
    """Flo hängt am Handy, am Baum hängt ein WLAN-Router"""
    b = urwald("#cfeccd", "#a2d096", "#7ab871", "#5a9942", 344, 8, 620, 400)
    b += P("M470 410V-10H556V410Z", "#8a5a33", 6) + L(
        "M492 60q8 40 0 90M530 180q-8 50 2 100M500 300q8 30 2 60", 4, "#6a4323"
    )
    b += (
        r(446, 128, 92, 40, "#2c363c", 8, 5)
        + "".join(ci(466 + i * 18, 148, 4.4, c, 0) for i, c in enumerate(("#8ff06a", "#8ff06a", "#ffd21f")))
        + L("M458 128V94M526 128V94", 7)
        + wlan(492, 88, 0.9, R_)
    )
    b += liane(-10, 66, 486, 40, 10, 9, 13) + flo_haengt(206, 66, 1.7, (-3, 3))
    b += Gr(
        "translate(556 300)",
        L("M0 70V-34", 13)
        + L("M0 70V-34", 6, "#b9773f")
        + P("M-94 -58H34L56 -37L34 -16H-94Z", "#ffe14d", 5)
        + txt(-24, -38, "Höchster Baum", 17)
        + txt(-24, -21, "14 Stationen", 15),
    )
    return b + ecke(18, 412, 6, k=1.5) + ecke(600, 416, -14, k=1.1)


@teil("oben", 620, 400)
def _():
    """Flo ist auf dem höchsten Baum und legt das Handy weg"""
    b = r(-6, -6, 632, 412, "#ffe0a3", 0, 0) + "".join(
        P(
            f"M310 262L{310 + 700 * math.cos(math.radians(a)):.0f} {262 + 700 * math.sin(math.radians(a)):.0f}L{310 + 700 * math.cos(math.radians(a + 9)):.0f} {262 + 700 * math.sin(math.radians(a + 9)):.0f}Z",
            "#ffedc4",
            0,
        )
        for a in range(180, 360, 18)
    )
    b += ci(310, 262, 74, "#ffc021", 0)
    b += (
        krone_(310, 330, 760, 70, "#9cc98a", 0, 4)
        + r(-6, 320, 632, 90, "#9cc98a", 0, 0)
        + krone_(300, 372, 760, 66, "#6fae62", 0, 9)
        + r(-6, 362, 632, 60, "#6fae62", 0, 0)
    )
    b += P("M394 410L404 300H446L458 410Z", "#8a5a33", 5) + P(
        "M300 322Q290 270 348 268Q360 226 418 240Q470 214 504 256Q560 262 552 316Q500 344 426 334Q352 346 300 322Z",
        LAUB,
        6,
    )
    b += flo(420, 276, 1.42, ("ab", "ab"), (-3, 0), mund="froh") + handy(
        524, 262, 1.04, 78, "#dff3fd", Gr("rotate(-90) translate(-11 5)", balken_(0, 0, 0.36))
    )
    b += "".join(L(f"M{x} {y}q8 -9 15 0q8 -9 15 0", 4) for x, y in ((120, 120), (170, 92), (212, 140)))
    return b + aurelia(338, 288, 0.62, blick=(-2, 0))


@teil("fuenf", 620, 330)
def _():
    """Ginos fünf Fragen: eine an jedem Zeh"""
    F, H = "#43b3b0", "#d7f3e6"
    b = r(-6, -6, 632, 342, "#eaf6e4", 0, 0) + glied("M310 350V270", 54, F, 12)
    O = ((116, 190, "Wer?"), (190, 84, "Was?"), (310, 48, "Wann?"), (430, 84, "Woher?"), (504, 190, "Wer noch?"))
    for x, y, _t in O:
        b += L(f"M310 262L{x} {y}", 46)
    for x, y, _t in O:
        b += L(f"M310 262L{x} {y}", 34, F)
    b += ci(310, 262, 48, F, 0)
    for i, (x, y, t_) in enumerate(O):
        b += ell(x, y, 66 if i < 4 else 74, 34, H, 6, F.replace("43b3b0", "11181b")) + txt(x, y + 8, t_, 25)
    return b


@teil("cleo-leer", 190, 175)
def _():
    """Cleo ohne Augen, die zeichnet das Spiel"""
    b = cleo(80, 165, 1.04)
    return re.sub(r'<circle cx="-?(34\.8|38\.0)"[^>]*/>', "", b)


@teil("kanne-schnitt", 300, 330)
def _():
    """Kannenpflanze aufgeschnitten, der Rand liegt bei 112, der Boden bei 312"""
    b = P(
        "M74 112C84 170 58 206 62 256C66 304 104 324 150 324C196 324 234 304 238 256C242 206 216 170 226 112Z",
        "#a9cf4e",
        6,
    )
    b += P(
        "M88 112C98 172 74 208 77 254C81 296 112 310 150 310C188 310 219 296 223 254C226 208 202 172 212 112Z",
        "#5b7d2a",
        4,
    )
    b += P("M79 268Q114 258 150 268T221 268C214 298 186 310 150 310C114 310 86 298 79 268Z", "#ffd35c", 0)
    b += "".join(
        herz(x, y, k, "#ff9ab0", 3)
        for x, y, k in ((100, 226, 0.5), (202, 208, 0.44), (194, 160, 0.4), (106, 172, 0.42))
    )
    b += (
        ell(150, 112, 68, 17, "none", 0)
        + L("M80 112A70 18 0 0 0 220 112", 17)
        + L("M80 112A70 18 0 0 0 220 112", 9, "#d8342a")
    )
    b += P("M100 126q-8 14 0 19q8 -5 0 -19ZM206 124q-7 12 0 16q7 -4 0 -16Z", "#ffd21f", 3)
    return (
        b
        + L("M222 112C250 92 262 70 250 48", 9)
        + L("M222 112C250 92 262 70 250 48", 3.4, "#a5382c")
        + P("M262 58C232 18 176 14 160 34C180 52 224 62 262 58Z", "#c4473a", 5)
    )


@teil("flo-kanne", 130, 128)
def _():
    return flo(65, 120, 0.84, ("ab", "ab"), (1, -2))


AFFEN = {
    "coco": ("#a5673a", "froh"),
    "momo": ("#8a6a4a", "offen"),
    "zaza": ("#c98a4a", "ernst"),
    "jojo": ("#6b4a3c", "froh"),
}
for _n, (_c, _m2) in AFFEN.items():
    teil("affe-" + _n, 104, 92)(lambda c=_c, m2=_m2: affe(52, 146, 1, c, "#f3d9b6", mund=m2, schwanz=False))
for _n, _c in (("rot", "#d8342a"), ("blau", "#3f8fc4"), ("gelb", "#ffb52e")):
    teil("ameise-" + _n, 66, 64)(lambda c=_c: ameise(33, 108, 1.02, farbe=c, arme="ab"))


@teil("foto-ziel", 300, 170)
def _():
    """„Foto“ zum Zeitungsartikel: Flo schläft, das Ziel ist schlecht hineingeklebt"""
    b = urwald("#cfeccd", "#a2d096", "#7ab871", "#5a9942", 150, 8, 300, 170)
    b += liane(-6, 22, 306, 18, 4, 6, 9) + flo_haengt(160, 24, 0.98, handy_=False, zu=True, mund="muede")
    b += txt(80, 62, "z", 20) + txt(66, 46, "z", 26) + txt(48, 28, "z", 32)
    return b + Gr(
        "translate(248 92) rotate(8)",
        r(-46, -22, 92, 40, "#fff", 0, 0) + r(-42, -18, 84, 32, "#e8483b", 2, 4) + txt(0, 6, "ZIEL", 23, "#fff"),
    )


@teil("urkunde", 460, 150)
def _():
    b = L("M-6 138H466", 5)
    for f, x, k in (
        (balduin, 40, 0.6),
        (gino, 104, 0.62),
        (flo, 184, 0.86),
        (arabella, 262, 0.62),
        (cleo, 322, 0.64),
        (aurelia, 408, 0.66),
    ):
        b += f(x, 136 if f is not arabella else 126, k)
    return b


# ================= Titelbilder, 390 mal 251. Oben links steht später der Titel =================
@titel("i19")
def _():
    b = urwald("#1f4a36", "#183d2c", "#143425", "#0f2a1d", 226, 5)
    for x, y, q in (
        (300, 118, 7),
        (322, 118, 7),
        (348, 186, 6),
        (366, 186, 6),
        (44, 196, 6),
        (62, 196, 6),
        (236, 206, 5),
        (250, 206, 5),
    ):
        b += ci(x, y, q, LEUCHT, 0) + ell(x, y, q * 0.36, q * 0.6, S, 0)
    return b + liane(-10, 84, 400, 78, 8, 8, 11) + flo_haengt(196, 92, 1.12, (-3, 3)) + ecke(376, 262, -20, k=0.9)


@titel("i19-1")
def _():
    b = urwald("#ffe9b8", "#cfdf9a", "#a5cc7a", "#6fae4d", 226, 2) + ci(56, 128, 25, "#ffc021", 0)
    b += ast(110, 214, 400, 14) + flo(222, 210, 0.98, ("ab", "handy"), (1, 2))
    b += Gr(
        "translate(330 176)",
        L("M-22 18V0Q-22 -26 0 -26T22 0V18", 9)
        + L("M-22 18V0Q-22 -26 0 -26T22 0V18", 3.4, "#e0527a")
        + r(-31, 8, 17, 27, "#e0527a", 6, 4)
        + r(14, 8, 17, 27, "#e0527a", 6, 4),
    )
    b += Gr(
        "translate(62 206)",
        P(
            "M-28 -12Q-24 -26 -12 -24H12Q24 -26 28 -12L34 14Q34 26 24 24Q16 20 12 10H-12Q-16 20 -24 24Q-34 26 -34 14Z",
            "#8a5bd0",
            4.4,
        )
        + L("M-14 -10V4M-21 -3H-7", 5, "#fff")
        + ci(13, -6, 4, "#ffd21f", 0)
        + ci(20, 2, 4, "#ff9a2e", 0),
    )
    return b


@titel("i19-2")
def _():
    b = urwald("#d3eef7", "#a9d8b0", "#7fbd7a", "#5f9e45", 226, 6)
    b += balduin(116, 232, 1.18)
    b += "".join(
        L(f"M{186 + q * 0.5:.0f} {136 - q * 0.62:.0f}Q{190 + q} 136 {186 + q * 0.5:.0f} {136 + q * 0.62:.0f}", 6, R_)
        for q in (18, 38, 58)
    )
    b += Gr(
        "translate(312 150)",
        P("M-54 -40H54Q62 -40 62 -32V22Q62 30 54 30H-22L-42 46V30H-54Q-62 30 -62 22V-32Q-62 -40 -54 -40Z", "#fff", 5)
        + txt(0, -8, "GUTE", 25)
        + txt(0, 18, "NACHT!!!", 25),
    )
    return b + ameise(346, 232, 0.46, arme="ab", mund="ernst") + ameise(300, 232, 0.46, arme="ab", mund="ernst")


@titel("i19-3")
def _():
    b = urwald("#e6f5cf", "#bfe09c", "#96c873", "#6fae4d", 226, 7)
    b += ast(-10, 222, 400, 15) + cleo(188, 216, 1.12, (-5, -2), (5, -2))
    return b + stern_(66, 142, 32) + warnung(326, 142, 1.32)


@titel("i19-4")
def _():
    b = urwald("#fff0cf", "#dfe3a4", "#b3d183", "#7fb556", 226, 9)
    b += ast(-10, 224, 156, 14) + arabella(76, 208, 0.96, arme=("ab", "ab"))
    b += Gr(
        "translate(160 118)",
        P("M-34 -25H34Q42 -25 42 -17V13Q42 21 34 21H-34L-52 32L-42 14V-17Q-42 -25 -34 -25Z", "#fff", 4.6)
        + txt(0, 6, "HAI!!!", 23, "#c4281c"),
    )
    return b + gino(268, 234, 1.08, ("huefte", "hoch"))


@titel("i19-5")
def _():
    b = (
        nacht(22, 7)
        + P("M-6 214Q90 196 200 210T396 204V257H-6Z", "#0f2a1d", 4.4)
        + krone_(40, 216, 150, 44, "#143425", 0, 2)
        + krone_(360, 214, 150, 50, "#143425", 0, 4)
    )
    b += ci(196, 150, 96, "#2c3f6e", 0) + eugen(196, 226, 1.02)
    return b + spatz(338, 234, 0.62, ("hoch", "hoch"), offen=True, blick=(-3, -1))


@titel("i19-6")
def _():
    b = urwald("#fbe6d3", "#e2d5a0", "#bccf87", "#7fb556", 226, 4)
    b += wanda(92, 234, 1.16, ("ab", "stift"))
    b += zeitung(268, 172, 1.02, 4, bild=Gr("translate(0 12) scale(.4)", flo(0, 0, 1, ("hoch", "hoch"), mund="offen")))
    return b + stempel_(282, 214, "ERFUNDEN", 25, -9)


@titel("i19-7")
def _():
    b = urwald("#dbe8f2", "#b3d0c4", "#8bb99a", "#5f9e6a", 226, 11)
    return b + drei_affen(196, 234, 1.26, offen=True)


@titel("i19-8")
def _():
    b = (
        nacht(18, 3)
        + P("M-6 218Q90 204 200 214T396 208V257H-6Z", "#1c4a33", 4.4)
        + ci(346, 112, 17, "#ffe98a", 0)
        + ci(353, 107, 15, "#1d2b4f", 0)
    )
    b += kanne(150, 230, 1.08) + herz(86, 122, 0.8) + herz(214, 104, 0.6, "#ff9ab0") + herz(62, 168, 0.52, "#ff9ab0")
    return b + flo(290, 234, 0.86, ("ab", "ab"), (-3, -1), mund="baff")


@titel("i19-9")
def _():
    b = urwald("#efe3fa", "#cdbfe0", "#a7a3c9", "#7fae6c", 232, 5)
    m = "".join(
        L(
            f"M196 158L{196 + 320 * math.cos(math.radians(a)):.0f} {158 + 320 * math.sin(math.radians(a)):.0f}",
            2.6,
            "#fff",
        )
        for a in range(0, 360, 30)
    )
    for q in (44, 78, 114, 152, 192):
        m += L(
            "M"
            + "L".join(
                f"{196 + q * math.cos(math.radians(a)):.0f} {158 + q * math.sin(math.radians(a)) * 0.92:.0f}"
                for a in range(0, 361, 30)
            ),
            2.6,
            "#fff",
        )
    b += m + rada(196, 214, 1.02)
    b += Gr("translate(58 150) rotate(-12)", P("M-20 8q2 -12 12 -12l5 -11 12 4q2 10 15 12q8 2 8 9Z", "#4fc0f5", 4))
    return (
        b
        + herz(330, 128, 1)
        + Gr("translate(322 206) rotate(10)", r(-24, -14, 48, 28, "#8ed32b", 4, 4) + txt(0, 6, "20 %", 17))
        + Gr("translate(74 214) rotate(8)", handy(0, 0, 0.62))
    )


@titel("i19-10")
def _():
    b = urwald("#e3f2df", "#bcdcae", "#93c587", "#d9c08a", 208, 12)
    b += "".join(
        fussspur(x, y, w, k)
        for x, y, w, k in ((36, 236, 70, 0.86), (82, 220, 74, 0.82), (130, 238, 78, 0.9), (174, 222, 78, 0.86))
    )
    return (
        b
        + ella(290, 236, 1.1, blick=(-2, 1))
        + Gr(
            "translate(72 150)",
            P("M0 26C-20 4 -24 -4 -24 -13A24 24 0 0 1 24 -13C24 -4 20 4 0 26Z", "#e8483b", 4.6)
            + ci(0, -13, 9, "#fff", 4),
        )
        + lupe19(140, 130, 0.78)
    )


@titel("i19-11")
def _():
    b = urwald("#fdebd0", "#dfe0a0", "#b5d180", "#6fae4d", 226, 13)
    b += affenbande(176, 236, 1.24)
    b += Gr("translate(338 118)", ci(0, 0, 31, "#e2362c", 5) + txt(0, 10, "214", 27, "#fff"))
    return b + Gr(
        "translate(48 126)",
        P("M-28 -19H28Q34 -19 34 -13V9Q34 15 28 15H12L2 28L-2 15H-28Q-34 15 -34 9V-13Q-34 -19 -28 -19Z", "#fff", 4.4)
        + txt(0, 5, "hahaha", 16),
    )


@titel("i19-12")
def _():
    b = urwald("#d8f0fc", "#a9d8b0", "#7fbd7a", "#5f9e45", 226, 14)
    b += Gr(
        "translate(48 128) scale(.86)",
        P("M-34 20Q-50 18 -48 4Q-46 -9 -32 -9Q-30 -30 -10 -30Q8 -30 14 -16Q34 -20 38 -2Q42 18 24 20Z", "#fff", 4.6),
    ) + L("M48 154V180M40 172L48 181L56 172", 5, B_)
    b += ameisen(168, 236, 1.04) + ast(292, 226, 400, 13)
    b += Gr(
        "translate(262 116)",
        P("M-34 -23H34Q41 -23 41 -16V11Q41 18 34 18H40L52 32L22 18H-34Q-41 18 -41 11V-16Q-41 -23 -34 -23Z", "#fff", 4.4)
        + txt(0, 5, "Bla bla", 19),
    )
    return b + arabella(342, 212, 0.86)


@titel("i19-13")
def _():
    b = urwald("#e9f3c9", "#c4dc93", "#9ac56f", "#6fae4d", 226, 15)
    b += konstanze(146, 236, 1.14, blick=(2, 1))
    b += Gr(
        "translate(308 168) rotate(6)",
        L("M0 40V76", 9)
        + L("M0 40V76", 3.6, "#b9773f")
        + r(-64, -42, 128, 82, "#ffe14d", 5, 5)
        + txt(0, -10, "GRATIS", 30, "#c4281c")
        + txt(0, 19, "Umarmung", 21),
    )
    return b


@titel("i19-14")
def _():
    b = W("#ffe0a3") + "".join(
        P(
            f"M250 190L{250 + 420 * math.cos(math.radians(a)):.0f} {190 + 420 * math.sin(math.radians(a)):.0f}L{250 + 420 * math.cos(math.radians(a + 9)):.0f} {190 + 420 * math.sin(math.radians(a + 9)):.0f}Z",
            "#ffedc4",
            0,
        )
        for a in range(180, 360, 18)
    )
    b += (
        ci(250, 190, 50, "#ffc021", 0)
        + krone_(195, 226, 460, 44, "#9cc98a", 0, 4)
        + r(-6, 220, 402, 40, "#9cc98a", 0, 0)
    )
    b += P("M40 262Q34 214 96 210Q130 184 178 204Q232 186 262 212Q306 214 302 262Z", LAUB, 5)
    b += aurelia(
        100,
        226,
        0.92,
        arme="hoch",
        haelt=Gr("rotate(-8)", P("M-20 10L-13 -10H13L20 10Z", "#ffd21f", 4) + txt(0, 6, "Au", 14)),
    ) + flo(244, 230, 0.86, ("ab", "ab"), (2, -1))
    return b + balken_(318, 214, 1, 5)


# ================= Bilder für die Post-Werkstatt, 390 mal 243 =================
_t = {}
exec(open(HIER + "zeichnen_titelbilder.py").read(), _t)


def _alt(f):
    """Die vier älteren Motive benutzen die Bausteine aus zeichnen_titelbilder.py"""
    return eval(f, _t)


@motiv(1)
def _():
    return _alt(
        "W('#ffe9c7')+tisch(206,'#c79a62')+r(26,26,200,112,'#2c6b4a',4,7,'#8a5a34')+txt(126,78,'3 + 4 = 7',36,'#fff')+txt(126,116,'Lama + Heu',26,'#ffe98a')+lama(292,126,1.12)+r(36,176,110,14,'#e0b57a',3,4)+L('M48 190V240M134 190V240',6)+r(62,152,46,24,'#4fc0f5',2,3.5)"
    )


@motiv(2)
def _():
    return _alt(
        "W('#26355e')+''.join(ci(x,y,2.5,'#fff',0) for x,y in((30,30),(80,70),(330,36),(366,90),(300,80),(60,110)))+P('M150 84L70 243H320L240 84Z','#ffe98a',0)+r(92,150,206,93,'#e8d3b4',2,5)+P('M82 150H308L286 124H104Z','#c4583c',5)+''.join(r(108+k*46,166,28,26,'#8ed6f8',2,3.5) for k in range(4))+r(180,204,32,40,'#7a4a28',2,4)+P('M108 78Q195 46 282 78 262 100 195 100T108 78Z','#c3ccd3',5)+P('M156 66Q160 28 195 28T234 66Q195 54 156 66Z','#8ed32b',5)+''.join(ci(140+k*28,82,5,c,3) for k,c in enumerate(('#ffd21f','#e8483b','#ffd21f','#e8483b','#ffd21f')))"
    )


@motiv(3)
def _():
    return _alt(
        "W('#fbe3e8')+r(0,176,390,70,'#e2653a',0,5)+P('M60 150Q62 226 195 226T330 150Z','#fff',5)+P('M82 152Q80 104 130 112 150 72 196 88 240 66 262 108 316 104 308 152Z','#3f7fe0',5)+L('M100 146q10-30 36-14t30-14 34 6 30-18 34 14 30 12M118 148q20-24 44-8t36-10 40 4 40 12M150 118q20-18 40-4t40-6',5,'#1f4fa8')+ci(178,96,13,'#8a4a2a',4)+ci(224,104,13,'#8a4a2a',4)+L('M356 40V130M344 40V66Q344 76 356 76T368 66V40',6)+L('M30 92q-8-12 0-24t0-24M52 88q-8-12 0-24t0-24',4,'#e0a8b6')"
    )


@motiv(4)
def _():
    return _alt(
        "W('#c3ccd3')+r(60,16,270,232,'#8a98a3',4,6)+r(96,40,198,210,'#8ed6f8',0,5)+ci(250,84,24,'#ffd21f',4)+P('M96 156Q130 146 164 156T232 156T294 154V200H96Z','#2a8fd0',4)+P('M96 196Q190 178 294 196V250H96Z','#ffe39a',4)+L('M150 214Q156 150 176 116',8,'#8a5a34')+''.join(P(d,'#2c9a4a',4) for d in('M176 116Q140 96 120 122 152 118 176 116Z','M176 116Q180 78 214 84 190 96 176 116Z','M176 116Q214 104 226 134 200 118 176 116Z','M176 116Q142 122 136 150 156 126 176 116Z'))+r(60,16,40,232,'#dfe4e8',0,5)+r(290,16,40,232,'#dfe4e8',0,5)+ci(352,116,9,'#ffd21f',4)+ci(352,142,9,'#fff',4)+txt(195,36,'-1',20,'#fff')"
    )


def hase(x, y, k=1):
    """Müder Hase von der Seite, schaut nach rechts"""
    F = "#c98a5a"
    b = (
        ci(-44, -22, 9, "#fff", 4)
        + ell(-14, -24, 32, 21, F, 4.6)
        + ell(-22, -7, 19, 8, F, 4)
        + ell(20, -5, 14, 6, F, 4)
    )
    b += Gr("translate(16 -58) rotate(-26)", ell(0, -16, 6.5, 22, F, 4)) + Gr(
        "translate(26 -60) rotate(-8)", ell(0, -16, 6.5, 22, F, 4)
    )
    b += ell(26, -42, 21, 18, F, 4.6) + auge(33, -47, 6.6, (1, 1), w=3) + ell(46, -42, 3.6, 2.8, S, 0)
    b += P("M34 -34Q40 -30 45 -34L43 -22Q39 -18 36 -22Z", "#e8837a", 3)
    return an(x, y, k, b)


@motiv(5)
def _():
    b = urwald("#cfeefc", "#a9d8b0", "#7fbd7a", "#d8693a", 172, 6)
    b += "".join(L(f"M-6 {y}H396", 4, "#fff") for y in (198, 226))
    b += r(246, 40, 12, 150, "#fff", 1, 4) + r(366, 40, 12, 150, "#fff", 1, 4) + r(240, 24, 144, 36, "#e8483b", 3, 5)
    b += txt(312, 51, "ZIEL", 27, "#fff")
    b += flo(312, 224, 0.96, ("hoch", "hoch"), mund="offen") + L("M256 152H368", 8) + L("M256 152H368", 3.4, "#ffd21f")
    return b + hase(112, 220, 1.1) + "".join(L(f"M{x} {y}h-18", 4.6) for x, y in ((48, 176), (40, 190), (46, 204)))


@motiv(6)
def _():
    b = W("#fbe3c4") + r(-6, 150, 402, 100, "#a9d977", 0, 5)
    b += Gr(
        "translate(195 134) rotate(-4)",
        r(-128, -76, 256, 78, "#f3e2c0", 2, 6)
        + P("M-138 -74L-104 -112H104L138 -74Z", "#c4473a", 6)
        + "".join(r(-112 + i * 48, -58, 28, 30, "#8ed6f8", 2, 4) for i in range(5))
        + r(-16, -34, 32, 36, "#8a5a33", 2, 4)
        + txt(0, -84, "SCHULE", 22, "#fff"),
    )
    return b + "".join(ameise(40 + i * 62, 226, 0.94, blick=(0, -1)) for i in range(6))


def main():
    import os

    os.chdir(SEITE)
    ORDNER.mkdir(exist_ok=True)
    da = lambda n: not nur or n in nur
    gruppe = '<g stroke-linecap="round" stroke-linejoin="round">'
    for n, (f,) in TITEL.items():
        if da(n):
            save(n, rund(f()))
    for n, (f, b, h) in TEILE.items():
        if da(n):
            t = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {b} {h}">{gruppe}{f()}</g></svg>'
            (ORDNER / f"{n}.svg").write_text(rund(t) + "\n", "utf-8")
    # Feste Größe, damit die Post-Werkstatt sie auf ihre Zeichenfläche legen kann
    for n, (f,) in MOTIVE.items():
        if da(f"motiv-{n}"):
            t = f'<svg xmlns="http://www.w3.org/2000/svg" width="900" height="560" viewBox="0 0 390 243">{gruppe}{f()}</g></svg>'
            Path(f"bilder/informatik/i19-motiv-{n}.svg").write_text(rund(t) + "\n", "utf-8")


if __name__ == "__main__":
    main()

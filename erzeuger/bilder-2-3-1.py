"""Bilder für Modul 2.3.1 (Kein Hahn kräht): die Detektei „Frage & Partner“, Titelbilder, Ermittlungswand, Bilder in den Stunden.

Aufruf im Ordner der Webseite: python3 erzeuger/bilder-2-3-1.py                   alles
                               python3 erzeuger/bilder-2-3-1.py i231-3 abe        nur diese Bilder

Ergebnis:
  bilder/informatik/i231.svg, i231-1.svg …   Titelbilder der Kacheln
  bilder/daten/*.svg                         Ermittlungswand mit ihren Fundstücken, Bilder in den Stunden
  bilder/daten/kopf-….svg                    Gesichter für die Spiele und für Debbies Antworten in der Datenwerkstatt
  bilder/figuren/abe.svg, anna.svg …         die Figuren einzeln

Die Bausteine kommen aus bilder-2-5-1.py und den Dateien, die dort geladen werden. Kurze Namen:
P Pfad, L Linie, ci Kreis, ell Ellipse, r Rechteck, txt Text, Gr Gruppe, an(x, y, k, …) an eine Stelle setzen.
Alle Figuren stehen mit der Mitte ihrer Füße auf dem Punkt (x, y), k ist der Maßstab.
"""

# ruff: noqa: F821 (viele Namen kommen erst beim Laden der anderen Dateien dazu)
import importlib.util
import math
import random
import sys
from pathlib import Path

_dazu231 = sys.argv[1:]
sys.argv = ["x", "nichts"]
_s = importlib.util.spec_from_file_location("annette251", Path(__file__).with_name("bilder-2-5-1.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("__")})
sys.argv = ["x"] + _dazu231
nur = _dazu231
ORDNER = Path("bilder/daten")
TITEL, TEILE, FIGUREN = {}, {}, {}

titel = lambda name: merke(TITEL, name)
teil = lambda name, b=520, h=420: merke(TEILE, name, b, h)
figur = lambda name, *k: merke(FIGUREN, name, *k)

MANTEL, MANTEL_D = "#e2c48f", "#c29a58"
GOLDF, GOLDF_D, GOLDF_H = "#f6bd18", "#c98a05", "#ffe27a"
KORK, KORK_D = "#d9ab6c", "#b98544"
FADEN_ROT = "#c21807"

# ================= Arme für Tiere mit Fell: Haltung → Weg von der Schulter und die Pfote =================
DICK = {
    "ab": ("M0 0C12 16 15 32 11 48", (11, 51)),
    "huefte": ("M0 0C26 6 32 24 8 37", (6, 37)),
    "winkt": ("M0 0C20 3 33 -14 35 -40", (35, -43)),
    "hoch": ("M0 0C18 -3 34 -20 34 -52", (34, -56)),
    "zeigt": ("M0 0C20 6 38 0 54 -9", (57, -11)),
    "denkt": ("M0 0C24 20 24 2 -2 -18", (-5, -21)),
    "vor": ("M0 0C20 16 12 30 -14 29", (-17, 29)),
    "haelt": ("M0 0C14 18 28 18 40 6", (43, 3)),
}


def pfotenarm(s, pose, sx, sy, farbe, hand=None, haelt="", w=17, q=10.5):
    """s: -1 links, 1 rechts im Bild. haelt wird an die Pfote gesetzt und liegt hinter ihr"""
    if pose == "weg":
        return ""
    d, (hx, hy) = DICK[pose]
    return Gr(
        f"translate({s * sx} {sy}) scale({s} 1)",
        L(d, w + 8, TINTE)
        + L(d, w, farbe)
        + (Gr(f"translate({hx} {hy}) scale({s} 1)", haelt) if haelt else "")
        + ci(hx, hy, q, hand or farbe, 4.2),
    )


def lupe_d(w=0, k=1):
    """Große Lupe, die Pfote hält den Griff im Ursprung"""
    return Gr(
        f"rotate({w}) scale({k})",
        L("M0 8V-22", 13, TINTE)
        + L("M0 8V-22", 6.5, "#8a5a33")
        + ci(0, -46, 25, "#dff3fd", 6)
        + f'<path d="M-13 -54A15 15 0 0 1 -2 -61" fill="none" stroke="#fff" stroke-width="5"/>',
    )


def gamsbart(x, y, w=0, k=1):
    """Büschel Gamshaar am Hut"""
    o = P("M-5 0C-12 -18 -17 -30 -13 -46C-4 -40 4 -40 13 -46C17 -30 12 -18 5 0Z", "#6b4a33", 3.4)
    o += L("M-7 -12L-11 -38M0 -8V-38M7 -12L11 -38", 2.2, "#3b271a") + L("M-12 -45C-4 -40 4 -40 12 -45", 4, "#fff3d6")
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", o + r(-6, -4, 12, 9, "#d9a21b", 3, 2.8))


# ================= Abe Frage, Bayerischer Gebirgsschweißhund =================
ABE, ABE_D, ABE_H = "#b4602f", "#5b3220", "#d98a55"


def abe(
    x,
    y,
    k=1,
    arme=("huefte", "haelt"),
    haelt=("", None),
    blick=(0, 0),
    mund="froh",
    augen_="auf",
    vorn="",
    hut_=True,
    spiegel=False,
    kopf=0,
):
    haelt = (haelt[0], lupe_d(14, 0.95) if haelt[1] is None else haelt[1])
    o = L("M30 -40C62 -44 74 -66 70 -88", 15, TINTE) + L("M30 -40C62 -44 74 -66 70 -88", 7.5, ABE)
    o += ell(-20, -6, 19, 10, ABE_D, 4.4) + ell(20, -6, 19, 10, ABE_D, 4.4)
    # Trenchcoat
    o += P("M-46 -14C-50 -60 -42 -112 0 -116C42 -112 50 -60 46 -14C20 -8 -20 -8 -46 -14Z", MANTEL, 5)
    o += L("M0 -96V-11", 3.4, MANTEL_D) + "".join(ci(a, b, 3.2, MANTEL_D, 1.8) for a in (-13, 13) for b in (-84, -36))
    o += P("M-47 -62H47V-49H-47Z", MANTEL_D, 3.8) + r(-10, -66, 20, 21, "#f3e3c0", 4, 3.6)
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 38, -98, MANTEL, ABE, h)
    o += P("M-30 -113L0 -92L30 -113L21 -122H-21Z", ABE_H, 3.6)
    o += P("M-33 -116L-5 -88L-22 -84L-42 -104Z", MANTEL, 4) + P("M33 -116L5 -88L22 -84L42 -104Z", MANTEL, 4)
    # Kopf: Schlappohren, dunkle Schnauze
    K = P("M-35 -186C-62 -184 -66 -142 -54 -116C-42 -112 -32 -126 -32 -146Z", ABE_D, 4.6)
    K += P("M35 -186C62 -184 66 -142 54 -116C42 -112 32 -126 32 -146Z", ABE_D, 4.6)
    K += P(
        "M-40 -160C-42 -192 -22 -204 0 -204C22 -204 42 -192 40 -160C38 -128 22 -114 0 -114C-22 -114 -38 -128 -40 -160Z",
        ABE,
        5,
    )
    K += P(
        "M-25 -136C-25 -154 -12 -158 0 -158C12 -158 25 -154 25 -136C24 -122 12 -114 0 -114C-12 -114 -24 -122 -25 -136Z",
        ABE_D,
        3.6,
    )
    K += augen(0, -168, 12.5, 14.5, blick, augen_, ABE_H, 17, 6.6, wimpern=False)
    K += P("M-11 -150C-9 -159 9 -159 11 -150C10 -142 4 -139 0 -139C-4 -139 -10 -142 -11 -150Z", "#1c100a", 3)
    K += f'<path d="M-5 -151A6 4 0 0 1 2 -153" fill="none" stroke="#fff" stroke-width="2.6"/>' + L("M0 -139V-133", 3)
    K += (
        Gr("translate(0 -131)", mund_(0, 0, mund, 0.85))
        if mund != "froh"
        else L("M-12 -130Q-6 -123 0 -131Q6 -123 12 -130", 3.4, "#1c100a")
    )
    if hut_:
        K += gamsbart(25, -206, 24, 0.86)
        K += P("M-33 -192C-34 -226 -18 -236 0 -228C18 -236 34 -226 33 -192Z", "#5f7350", 4.8)
        K += P("M-34 -200C-20 -207 20 -207 34 -200V-190C20 -197 -20 -197 -34 -190Z", "#3c4a31", 3.4)
        K += P("M-62 -186C-40 -204 40 -204 62 -186C44 -178 -44 -178 -62 -186Z", "#5f7350", 4.8)
    o += Gr(f"rotate({kopf} 0 -118)", K)
    return an(x, y, k, o + vorn, spiegel)


# ================= Anna Lyse, das Trüffelschwein =================
SAU, SAU_D, SAU_H = "#f5b3aa", "#d9776f", "#fbd6cf"


def trueffel(x=0, y=0, k=1):
    o = P("M-15 2C-20 -12 -8 -19 2 -16C13 -19 21 -8 16 4C14 14 -11 15 -15 2Z", "#3a2a24", 3.6)
    return Gr(
        f"translate({x} {y}) scale({k})",
        o + "".join(ci(a, b, 2, "#6b5148", 0) for a, b in ((-6, -4), (3, -9), (8, 2), (-1, 5), (-9, 4))),
    )


def anna(
    x,
    y,
    k=1,
    arme=("huefte", "haelt"),
    haelt=("", None),
    blick=(0, 0),
    mund="froh",
    augen_="auf",
    vorn="",
    spiegel=False,
    kopf=0,
):
    haelt = (haelt[0], Gr("translate(2 -16)", trueffel(0, 0, 1.15)) if haelt[1] is None else haelt[1])
    o = L("M44 -52C60 -54 66 -66 58 -72C50 -76 48 -62 60 -58C70 -56 76 -64 76 -72", 7.5, TINTE) + L(
        "M44 -52C60 -54 66 -66 58 -72C50 -76 48 -62 60 -58C70 -56 76 -64 76 -72", 3, SAU_D
    )
    o += P("M-32 -22V-3H-9V-22Z", SAU_D, 4.4) + P("M9 -22V-3H32V-22Z", SAU_D, 4.4)
    o += P(
        "M-50 -50C-54 -92 -32 -114 0 -114C32 -114 54 -92 50 -50C48 -22 28 -12 0 -12C-28 -12 -48 -22 -50 -50Z", SAU, 5
    )
    # Grüne Weste mit Taschen und Stift
    o += P("M-50 -56C-52 -90 -36 -112 -14 -113L-5 -30C-22 -26 -44 -32 -50 -56Z", "#5b8f4a", 4.4)
    o += P("M50 -56C52 -90 36 -112 14 -113L5 -30C22 -26 44 -32 50 -56Z", "#5b8f4a", 4.4)
    o += (
        r(-41, -62, 24, 18, "#79ad66", 3, 3.2)
        + r(17, -62, 24, 18, "#79ad66", 3, 3.2)
        + L("M24 -60V-74M30 -60V-71", 4, "#1d5f8a")
    )
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 42, -94, SAU, SAU_D, h)
    K = P("M-32 -180C-58 -196 -70 -178 -62 -152C-48 -150 -36 -160 -30 -170Z", SAU_D, 4.6)
    K += P("M32 -180C58 -196 70 -178 62 -152C48 -150 36 -160 30 -170Z", SAU_D, 4.6)
    K += P(
        "M-46 -146C-48 -182 -26 -194 0 -194C26 -194 48 -182 46 -146C44 -114 24 -104 0 -104C-24 -104 -44 -114 -46 -146Z",
        SAU,
        5,
    )
    K += ell(-33, -132, 8, 5, "#ee8f86", 0) + ell(33, -132, 8, 5, "#ee8f86", 0)
    K += augen(0, -160, 12.5, 14.5, blick, augen_, SAU_D, 20, 6.6)
    # Runde Brille, an der sie alles genau betrachtet
    K += (
        ci(-20, -160, 19, "none", 4, "#1d5f8a")
        + ci(20, -160, 19, "none", 4, "#1d5f8a")
        + L("M-2 -162Q0 -165 2 -162", 4, "#1d5f8a")
    )
    K += ell(0, -132, 20, 15, SAU_H, 4.4) + ell(-7, -132, 3.6, 5.6, SAU_D, 2.4) + ell(7, -132, 3.6, 5.6, SAU_D, 2.4)
    K += Gr("translate(0 -113)", mund_(0, 0, mund, 0.72))
    o += Gr(f"rotate({kopf} 0 -106)", K)
    return an(x, y, k, o + vorn, spiegel)


# ================= Tabea Lle, das Zebra =================
ZEB, ZEB_S, ZEB_N = "#fbfaf5", "#272b30", "#3c4147"


def lineal(w=0, k=1):
    """Lineal, die Hand greift in der Mitte"""
    return Gr(
        f"rotate({w}) scale({k})",
        r(-64, -8, 128, 16, "#ffd66b", 2, 3.8)
        + L("".join(f"M{-56 + i * 8} -7V{-1 if i % 2 else 3}" for i in range(15)), 2),
    )


def tabea(
    x,
    y,
    k=1,
    arme=("huefte", "haelt"),
    haelt=("", None),
    blick=(0, 0),
    mund="froh",
    augen_="auf",
    vorn="",
    spiegel=False,
    kopf=0,
):
    haelt = (haelt[0], lineal(-62, 0.9) if haelt[1] is None else haelt[1])
    o = (
        L("M34 -50C58 -46 66 -28 62 -12", 9, TINTE)
        + L("M34 -50C58 -46 66 -28 62 -12", 4, ZEB)
        + P("M56 -16C52 2 60 12 64 12C70 2 70 -8 67 -16Z", ZEB_S, 3)
    )
    for s in (-1, 1):
        o += P(f"M{s * 8} -40L{s * 10} -12H{s * 32}L{s * 36} -40Z", ZEB, 4.6) + L(
            f"M{s * 10} -28L{s * 33} -26M{s * 10} -19L{s * 32} -17", 5, ZEB_S
        )
        o += P(f"M{s * 7} -13H{s * 34}L{s * 36} 1H{s * 6}Z", ZEB_N, 4)
    # Körper mit Streifen
    o += P("M-40 -36C-46 -84 -34 -118 0 -120C34 -118 46 -84 40 -36C24 -28 -24 -28 -40 -36Z", ZEB, 5)
    o += "".join(
        P(
            f"M{s * 41} {b}C{s * 28} {b + 2} {s * 18} {b + 8} {s * 12} {b + 11}C{s * 20} {b + 13} {s * 32} {b + 10} {s * 42.5} {b + 9}Z",
            ZEB_S,
            0,
        )
        for s in (-1, 1)
        for b in (-50, -70, -90)
    )
    # Blaue Weste
    o += P(
        "M-38 -102C-30 -114 -18 -119 -12 -120L0 -62L12 -120C18 -119 30 -114 38 -102L42 -64C24 -52 12 -50 0 -50C-12 -50 -24 -52 -42 -64Z",
        "#3b7fb5",
        4.4,
    )
    o += ci(0, -58, 3, "#fff", 2)
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 35, -100, ZEB, ZEB_N, h)
    # Kopf: lange Nase, Stehmähne
    K = P("M-10 -116C-14 -148 -16 -206 -6 -226C6 -232 12 -226 14 -214C22 -180 14 -140 10 -116Z", ZEB_S, 4)
    for s in (-1, 1):
        K += P(
            f"M{s * 20} -204C{s * 24} -232 {s * 38} -236 {s * 42} -226C{s * 44} -212 {s * 36} -198 {s * 28} -194Z",
            ZEB,
            4.4,
        ) + P(
            f"M{s * 27} -207C{s * 30} -220 {s * 35} -223 {s * 37} -219C{s * 37} -211 {s * 33} -204 {s * 29} -202Z",
            ZEB_N,
            0,
        )
    K += P(
        "M-32 -184C-34 -208 -18 -214 0 -214C18 -214 34 -208 32 -184C31 -164 27 -148 26 -134C25 -116 14 -108 0 -108C-14 -108 -25 -116 -26 -134C-27 -148 -31 -164 -32 -184Z",
        ZEB,
        5,
    )
    K += P("M-27 -136C-25 -116 -14 -108 0 -108C14 -108 25 -116 27 -136C18 -144 -18 -144 -27 -136Z", ZEB_N, 4)
    K += "".join(
        P(
            f"M{s * 31.5} {b}C{s * 25} {b + 1} {s * 20} {b + 4} {s * 15} {b + 7}C{s * 21} {b + 9} {s * 27} {b + 8} {s * 30.5} {b + 7}Z",
            ZEB_S,
            0,
        )
        for s in (-1, 1)
        for b in (-166, -154)
    )
    K += (
        P("M-4 -212L0 -192L4 -212Z", ZEB_S, 0)
        + P("M-15 -211L-9 -196L-8 -212Z", ZEB_S, 0)
        + P("M15 -211L9 -196L8 -212Z", ZEB_S, 0)
    )
    K += augen(0, -180, 11.5, 13.5, blick, augen_, "#cfcdc4", 15.5, 6.2)
    K += (
        ell(-9, -128, 3, 4.4, "#111", 0)
        + ell(9, -128, 3, 4.4, "#111", 0)
        + Gr("translate(0 -119)", mund_(0, 0, mund, 0.62, "#f2798a")).replace(TINTE, "#fff").replace("#111", "#fff")
    )
    o += Gr(f"rotate({kopf} 0 -112)", K)
    return an(x, y, k, o + vorn, spiegel)


# ================= Primo Schlüssel, der Feldhamster =================
HAM, HAM_D, HAM_W = "#d89a4a", "#8a5a24", "#fff6e3"


def schluessel_(w=0, k=1, f="#f2b90f"):
    """Schlüssel, der Ring liegt oben im Ursprung, der Bart unten"""
    return Gr(
        f"rotate({w}) scale({k})",
        P("M-4 8V46H4V8ZM4 32H13V38H4M4 42H11V47H4", f, 3.2) + ci(0, 0, 11, f, 3.6) + ci(0, 0, 4.5, "#fff", 2.6),
    )


def bund(k=1):
    return Gr(
        f"scale({k})",
        "".join(
            schluessel_(w, 0.62, f) for w, f in ((-34, "#c9d2d6"), (-8, "#f2b90f"), (18, "#d98a4a"), (42, "#c9d2d6"))
        )
        + ci(0, 0, 9, "none", 4),
    )


def primo(
    x,
    y,
    k=1,
    arme=("huefte", "haelt"),
    haelt=("", None),
    blick=(0, 0),
    mund="schluessel",
    augen_="auf",
    vorn="",
    spiegel=False,
    kopf=0,
):
    haelt = (haelt[0], bund(1.15) if haelt[1] is None else haelt[1])
    o = ell(-19, -6, 17, 9, "#f2b8a0", 4.2) + ell(19, -6, 17, 9, "#f2b8a0", 4.2)
    o += P("M-46 -44C-48 -82 -30 -98 0 -98C30 -98 48 -82 46 -44C44 -16 28 -8 0 -8C-28 -8 -44 -16 -46 -44Z", HAM, 5)
    # Schwarzer Bauch: daran erkennt man den Feldhamster
    o += P(
        "M-26 -50C-26 -78 -12 -86 0 -86C12 -86 26 -78 26 -50C26 -26 14 -14 0 -14C-14 -14 -26 -26 -26 -50Z", "#2b211b", 0
    )
    # Graue Arbeitshose mit Trägern
    o += P("M-46 -48C-30 -40 30 -40 46 -48C45 -16 28 -8 0 -8C-28 -8 -45 -16 -46 -48Z", "#7c93a3", 4.6)
    o += (
        L("M-25 -44L-27 -88M25 -44L27 -88", 11, TINTE)
        + L("M-25 -44L-27 -88M25 -44L27 -88", 5, "#7c93a3")
        + r(-12, -38, 24, 17, "#9db1be", 3, 3)
    )
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 39, -80, HAM, "#f2b8a0", h, w=14, q=9)
    K = ""
    for s in (-1, 1):
        K += ci(s * 32, -164, 14, HAM, 4.6) + ci(s * 32, -163, 7, "#f2a48f", 0)
    K += P(
        "M-60 -116C-62 -138 -44 -172 0 -172C44 -172 62 -138 60 -116C58 -92 32 -84 0 -84C-32 -84 -58 -92 -60 -116Z",
        HAM,
        5,
    )
    # Dicke helle Backen
    K += P("M-60 -114C-60 -130 -40 -136 -27 -126C-15 -116 -16 -96 -28 -90C-46 -90 -58 -98 -60 -114Z", HAM_W, 3.8) + P(
        "M60 -114C60 -130 40 -136 27 -126C15 -116 16 -96 28 -90C46 -90 58 -98 60 -114Z", HAM_W, 3.8
    )
    K += P("M-20 -168C-10 -174 10 -174 20 -168C14 -152 6 -148 0 -148C-6 -148 -14 -152 -20 -168Z", HAM_D, 0)
    K += augen(0, -141, 12, 13.5, blick, augen_, HAM_D, 18, 6.4, wimpern=False)
    if mund == "schluessel":
        K += Gr("translate(1 -106) rotate(-74)", schluessel_(0, 0.86))
        K += P("M-17 -112C-9 -104 9 -104 17 -112C14 -98 -14 -98 -17 -112Z", "#fff", 3.4) + L("M0 -109V-101", 2.4)
    else:
        K += Gr("translate(0 -109)", mund_(0, 0, mund, 0.85))
    K += P("M-6 -122Q0 -126 6 -122Q4 -115 0 -115Q-4 -115 -6 -122Z", "#e0707a", 2.8)
    o += Gr(f"rotate({kopf} 0 -90)", K)
    # Schirmmütze
    o += Gr(
        f"rotate({kopf} 0 -90)",
        P("M-36 -160C-36 -190 36 -190 36 -160C20 -168 -20 -168 -36 -160Z", "#52697a", 4.6)
        + P("M-34 -163C-20 -172 20 -172 34 -163C40 -154 20 -152 0 -154C-20 -152 -40 -154 -34 -163Z", "#3c4f5d", 4),
    )
    return an(x, y, k, o + vorn, spiegel)


# ================= Ulla Form, der Amtsschimmel =================
SCHIM, SCHIM_D, MAEHNE = "#f4f6f6", "#c5cdd0", "#9fabb1"


def stempel(w=0, k=1):
    """Holzstempel, die Hand hält den Griff"""
    return Gr(
        f"rotate({w}) scale({k})",
        P("M-7 -12C-12 -30 12 -30 7 -12L9 8H-9Z", "#a8683a", 3.8)
        + r(-19, 8, 38, 11, "#7c4a26", 2, 3.6)
        + r(-17, 18, 34, 6, "#a5140d", 1, 3),
    )


def ulla(
    x,
    y,
    k=1,
    arme=("huefte", "haelt"),
    haelt=("", None),
    blick=(0, 0),
    mund="froh",
    augen_="auf",
    vorn="",
    spiegel=False,
    kopf=0,
):
    haelt = (haelt[0], stempel(0, 1.05) if haelt[1] is None else haelt[1])
    o = P("M30 -58C58 -62 70 -38 60 -6C50 -4 46 -16 46 -28C44 -36 38 -40 28 -42Z", MAEHNE, 4.6)
    for s in (-1, 1):
        o += P(f"M{s * 8} -40L{s * 10} -12H{s * 30}L{s * 34} -40Z", SCHIM, 4.6) + P(
            f"M{s * 7} -13H{s * 33}L{s * 35} 1H{s * 6}Z", "#6f7b82", 4
        )
    # Strickjacke über der Bluse
    o += P("M-42 -34C-48 -84 -34 -118 0 -120C34 -118 48 -84 42 -34C24 -26 -24 -26 -42 -34Z", "#8a5a86", 5)
    o += (
        P("M-15 -119L0 -84L15 -119C9 -124 -9 -124 -15 -119Z", "#fff", 4)
        + L("M0 -84V-29", 3.6)
        + "".join(ci(7, b, 2.8, "#f2d9ee", 1.8) for b in (-72, -56, -40))
    )
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 36, -100, "#8a5a86", "#6f7b82", h)
    K = P("M-14 -118C-22 -150 -22 -200 -8 -220C6 -232 20 -222 22 -204C28 -176 20 -140 14 -118Z", MAEHNE, 4.2)
    for s in (-1, 1):
        K += P(
            f"M{s * 18} -206C{s * 18} -230 {s * 28} -240 {s * 34} -236C{s * 40} -224 {s * 36} -206 {s * 28} -198Z",
            SCHIM,
            4.4,
        ) + P(
            f"M{s * 24} -208C{s * 25} -222 {s * 30} -227 {s * 32} -224C{s * 34} -216 {s * 31} -208 {s * 28} -204Z",
            "#f0c4c0",
            0,
        )
    K += P(
        "M-31 -186C-33 -210 -18 -216 0 -216C18 -216 33 -210 31 -186C30 -166 26 -150 25 -136C24 -116 14 -108 0 -108C-14 -108 -24 -116 -25 -136C-26 -150 -30 -166 -31 -186Z",
        SCHIM,
        5,
    )
    K += P("M-25 -136C-24 -116 -14 -108 0 -108C14 -108 24 -116 25 -136C16 -143 -16 -143 -25 -136Z", "#f0c4c0", 3.6)
    # Stirnlocke, ordentlich gescheitelt, und ein Dutt
    K += ci(0, -230, 15, MAEHNE, 4.4) + P(
        "M-22 -212C-12 -224 14 -224 24 -210C18 -196 4 -200 -2 -210C-6 -200 -16 -198 -22 -212Z", MAEHNE, 3.8
    )
    K += augen(0, -180, 11, 12.5, blick, augen_, SCHIM_D, 15, 6)
    # Lesebrille an einer Kette
    K += (
        P("M-27 -184H-4C-3 -168 -8 -164 -15 -164C-23 -164 -27 -170 -27 -184Z", "none", 3.6, "#a5140d")
        + P("M27 -184H4C3 -168 8 -164 15 -164C23 -164 27 -170 27 -184Z", "none", 3.6, "#a5140d")
        + L("M-4 -182Q0 -185 4 -182", 3.4, "#a5140d")
    )
    K += (
        ell(-9, -129, 2.8, 4, "#8a5650", 0)
        + ell(9, -129, 2.8, 4, "#8a5650", 0)
        + Gr("translate(0 -120)", mund_(0, 0, mund, 0.62))
    )
    o += Gr(f"rotate({kopf} 0 -112)", K)
    return an(x, y, k, o + vorn, spiegel)


# ================= Debbie Emms, die Grottenolmin =================
OLM, OLM_D, KIEME = "#fbe0d8", "#e2aea4", "#e2483d"


def kieme(s, x, y, k=1):
    """Rotes Kiemenbüschel"""
    d = "M0 0C12 -6 24 -18 34 -34M4 -2C18 -2 32 -8 44 -18M4 2C18 6 32 6 46 2"
    f = "M14 -10L12 -22M22 -18L20 -32M24 -6L30 -18M34 -11L40 -24M24 4L30 14M34 4L42 13"
    return Gr(
        f"translate({x} {y}) scale({s * k} {k})", L(d, 12, TINTE) + L(f, 9, TINTE) + L(d, 6, KIEME) + L(f, 4, KIEME)
    )


def debbie(
    x,
    y,
    k=1,
    arme=("ab", "winkt"),
    haelt=("", ""),
    mund="froh",
    vorn="",
    headset_=True,
    spiegel=False,
    kopf=0,
    schwanz=True,
):
    """Sie ist blind und sieht trotzdem alles: kurze Striche statt Augen"""
    o = ""
    if schwanz:
        d = "M14 -22C62 -30 92 -8 120 -24C138 -34 134 -58 118 -56"
        o += L(d, 30, TINTE) + L(d, 21, OLM) + L("M40 -33C64 -32 88 -20 108 -26", 3, OLM_D)
    d = "M0 -128C-10 -100 -12 -70 0 -24"
    o += (
        L(d, 62, TINTE)
        + L(d, 52, OLM)
        + "".join(L(f"M-22 {b}Q-2 {b + 7} 18 {b}", 2.8, OLM_D) for b in (-84, -68, -52, -36))
    )
    o += ell(-20, -5, 15, 8, OLM, 4) + ell(20, -5, 15, 8, OLM, 4)
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 27, -88, OLM, OLM, h, w=9, q=7.5)
    K = "".join(kieme(s, s * 36, -142, 0.96) for s in (-1, 1))
    K += P(
        "M-46 -150C-46 -182 -24 -194 0 -194C24 -194 46 -182 46 -150C46 -126 26 -114 0 -114C-26 -114 -46 -126 -46 -150Z",
        OLM,
        5,
    )
    K += ell(-29, -138, 8, 4.6, "#f6b3a8", 0) + ell(29, -138, 8, 4.6, "#f6b3a8", 0)
    K += L("M-25 -156Q-18 -150 -11 -156M11 -156Q18 -150 25 -156", 4.4)
    K += (
        ci(-4, -144, 1.8, "#a5605a", 0) + ci(4, -144, 1.8, "#a5605a", 0) + Gr("translate(0 -134)", mund_(0, 0, mund, 1))
    )
    if headset_:
        K += L("M-44 -160C-44 -212 44 -212 44 -160", 9, TINTE) + L("M-44 -160C-44 -212 44 -212 44 -160", 4, "#5b7f92")
        K += (
            r(-54, -172, 17, 29, "#3a4f5c", 7, 4)
            + r(37, -172, 17, 29, "#3a4f5c", 7, 4)
            + L("M-45 -144C-42 -122 -28 -116 -18 -118", 3.8)
            + ci(-17, -118, 5, "#3a4f5c", 3)
        )
    o += Gr(f"rotate({kopf} 0 -120)", K)
    return an(x, y, k, o + vorn, spiegel)


# ================= Phil Ter, der Flamingo =================
FLAM, FLAM_D, FLAM_H = "#f78fa0", "#e0607a", "#ffc4cb"


def tasse_(x=0, y=0, k=1, dampf=True, f="#fff"):
    o = (
        P("M-15 -18H15L12 8H-12Z", f, 3.8)
        + L("M15 -13C27 -14 26 3 13 2", 3.8)
        + P("M-13 -16H13L12.5 -11H-12.5Z", "#5b3a24", 0)
    )
    if dampf:
        o += L("M-6 -26C-11 -34 0 -38 -5 -46M6 -26C1 -34 12 -38 7 -46", 3.2, "#8a9aa3")
    return Gr(f"translate({x} {y}) scale({k})", o)


def phil(x, y, k=1, haelt=None, blick=(0, 0), augen_="auf", vorn="", spiegel=False, zwei=False, fluegel_="haelt"):
    """Von der Seite, schaut nach rechts"""
    haelt = tasse_(4, -14, 0.95) if haelt is None else haelt
    o = L("M0 -96V-4", 11, TINTE) + L("M0 -96V-4", 5, FLAM_D) + L("M0 -3L18 1M0 -3L10 5M0 -3L-10 3", 5)
    if zwei:
        o += L("M14 -94V-4", 11, TINTE) + L("M14 -94V-4", 5, FLAM_D) + L("M14 -3L32 1M14 -3L24 5", 5)
    else:
        o += L("M12 -92L26 -58L4 -46", 10, TINTE) + L("M12 -92L26 -58L4 -46", 4.4, FLAM_D)
    o += P("M-20 -118C-44 -120 -58 -108 -66 -96C-54 -94 -46 -92 -40 -86C-34 -88 -24 -92 -18 -96Z", FLAM_D, 4.4)
    o += P(
        "M-46 -112C-44 -140 -12 -150 18 -144C38 -138 42 -116 30 -100C16 -84 -18 -80 -34 -92C-42 -98 -46 -104 -46 -112Z",
        FLAM,
        5,
    )
    d = "M24 -130C52 -140 54 -168 34 -182C18 -194 16 -218 36 -228"
    o += L(d, 23, TINTE) + L(d, 14.5, FLAM)
    o += P(
        "M18 -232C18 -252 34 -260 48 -256C64 -252 68 -238 62 -226C54 -214 34 -212 24 -218C20 -222 18 -226 18 -232Z",
        FLAM,
        4.8,
    )
    o += P("M60 -244C78 -244 92 -236 94 -224C95 -210 88 -200 82 -196C80 -206 74 -214 58 -222Z", "#fff3ea", 4.4)
    o += P("M93 -228C96 -212 88 -200 82 -196C80 -206 78 -212 72 -216C80 -220 88 -222 93 -228Z", "#22282c", 3.4) + L(
        "M60 -233C72 -232 80 -226 86 -219", 3
    )
    if augen_ == "zu":
        o += L("M38 -236Q46 -242 54 -236", 4)
    else:
        o += (
            ell(45, -238, 11, 12.5, "#fff", 3.8)
            + ci(48 + blick[0] * 3, -237 + blick[1] * 4, 5.8, "#160b05", 0)
            + ci(46 + blick[0] * 3, -240 + blick[1] * 4, 2, "#fff", 0)
        )
        if augen_ == "genervt":
            o += P("M32 -239C34 -254 56 -254 58 -239Z", FLAM_D, 3.4)
    o += P(
        "M26 -254C22 -268 30 -274 34 -268C36 -278 46 -276 44 -266C52 -272 58 -264 50 -256C42 -260 34 -260 26 -254Z",
        FLAM_D,
        3.6,
    )
    if fluegel_ == "haelt":
        o += (
            L("M4 -122C22 -104 40 -104 56 -112", 20, TINTE)
            + L("M4 -122C22 -104 40 -104 56 -112", 12, FLAM_H)
            + Gr("translate(60 -112)", haelt)
            + ci(58, -112, 7.5, FLAM_H, 3.8)
        )
    else:
        o += P(
            "M-22 -128C-4 -138 16 -132 20 -118C12 -102 -14 -98 -34 -102C-28 -108 -28 -120 -22 -128Z", FLAM_H, 4.2
        ) + L("M-16 -108C-6 -108 4 -112 10 -118", 3, FLAM_D)
    # Weiße Schürze mit Kaffeefleck
    return an(x, y, k, o + vorn, spiegel)


# ================= Jo Ker, die Stabschrecke =================
STAB, STAB_D, STAB_H = "#9a7a45", "#5f4722", "#c9a866"


def jokopf(x, y, k=1, blick=(0, 0), mund="froh", augen_="auf"):
    return Gr(
        f"translate({x} {y}) scale({k})",
        L("M-8 -16C-14 -40 -30 -56 -48 -62M8 -16C14 -40 30 -56 48 -62", 4.4)
        + P("M-17 0C-20 -18 -10 -26 0 -26C10 -26 20 -18 17 0C15 14 8 20 0 20C-8 20 -15 14 -17 0Z", STAB_H, 4.4)
        + augen(0, -6, 9, 10.5, blick, augen_, STAB, 10.5, 4.8, wimpern=False)
        + Gr("translate(0 9)", mund_(0, 0, mund, 0.55)),
    )


def jo(x, y, k=1, blick=(0, 0), mund="froh", augen_="auf", vorn="", spiegel=False, winkt=False):
    """Steht aufrecht wie ein Ast mit Gesicht"""
    o = ""
    beine = [
        "M0 -60L-38 -52L-32 -2L-44 0",
        "M0 -60L38 -52L32 -2L44 0",
        "M0 -92L-44 -96L-50 -44",
        "M0 -92L44 -96L50 -44",
        "M0 -126L-36 -150L-58 -122",
        "M0 -126L36 -150L58 -184" if winkt else "M0 -126L36 -150L58 -122",
    ]
    for d in beine:
        o += L(d, 10, TINTE) + L(d, 4.6, STAB)
    o += P("M-9 -24C-12 -70 -10 -120 -8 -148H8C10 -120 12 -70 9 -24C7 -12 4 -4 0 -2C-4 -4 -7 -12 -9 -24Z", STAB, 4.6)
    o += L("M-9 -60H9M-9 -92H9M-8 -124H8", 3.4, STAB_D) + P(
        "M8 -108C16 -116 24 -116 28 -110C22 -104 14 -102 8 -104Z", "#7fae4a", 3
    )
    return an(x, y, k, o + jokopf(0, -168, 1.05, blick, mund, augen_) + vorn, spiegel)


def jo_liegt(x, y, k=1, breite=120, augen_="auf", mund="froh"):
    """Liegt flach da wie ein Unterstrich, der Kopf ist rechts"""
    b = breite
    o = "".join(
        L(f"M{a} 0L{a - 8} 14L{a + 4} 16", 8, TINTE) + L(f"M{a} 0L{a - 8} 14L{a + 4} 16", 3.6, STAB)
        for a in (-b * 0.3, 0, b * 0.26)
    )
    o += r(-b / 2, -8, b, 15, STAB, 7, 4.4) + L(f"M{-b * 0.2} -7V6M{b * 0.08} -7V6", 3.2, STAB_D)
    return Gr(f"translate({x} {y}) scale({k})", o + jokopf(b / 2 + 6, -8, 0.82, (0, 0), mund, augen_))


# ================= Sören Tier, der Elch =================
ELCH, ELCH_D, GEWEIH = "#7d5638", "#553720", "#e0c08a"


def soeren(
    x,
    y,
    k=1,
    arme=("huefte", "haelt"),
    haelt=("", None),
    blick=(0, 0),
    mund="froh",
    augen_="auf",
    vorn="",
    spiegel=False,
    kopf=0,
):
    if haelt[1] is None:
        haelt = (
            haelt[0],
            "".join(
                r(-17 + i * 2, -12 - i * 9, 34, 9, f, 1, 3)
                for i, f in enumerate(("#3b7fb5", "#ffd21f", "#a5140d", "#3aa01e"))
            ),
        )
    o = ""
    for s in (-1, 1):
        o += P(f"M{s * 8} -42L{s * 10} -12H{s * 32}L{s * 36} -42Z", ELCH_D, 4.6) + P(
            f"M{s * 7} -13H{s * 35}L{s * 37} 1H{s * 6}Z", "#2f211a", 4
        )
    # Ringelpulli, die Streifen enden genau am Umriss
    pulli = "M-46 -36C-52 -88 -38 -120 0 -122C38 -120 52 -88 46 -36C26 -28 -26 -28 -46 -36Z"
    o += f'<clipPath id="pulli"><path d="{pulli}"/></clipPath>' + P(pulli, "#2f7fae", 5)
    o += (
        '<g clip-path="url(#pulli)">'
        + "".join(
            P(f"M-60 {b}C-24 {b + 7} 24 {b + 7} 60 {b}V{b + 11}C24 {b + 18} -24 {b + 18} -60 {b + 11}Z", "#ffe08a", 0)
            for b in (-96, -72, -48)
        )
        + "</g>"
    )
    o += P(pulli, "none", 5)
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 39, -100, "#2f7fae", "#2f211a", h)
    K = ""
    for s in (-1, 1):  # Schaufelgeweih
        K += P(
            f"M{s * 16} -204C{s * 30} -214 {s * 40} -212 {s * 50} -220C{s * 42} -232 {s * 44} -246 {s * 48} -254C{s * 54} -250 {s * 58} -242 {s * 60} -236C{s * 62} -248 {s * 68} -258 {s * 74} -262C{s * 78} -254 {s * 78} -244 {s * 78} -238C{s * 84} -246 {s * 92} -250 {s * 98} -250C{s * 98} -232 {s * 90} -212 {s * 72} -204C{s * 54} -196 {s * 34} -194 {s * 20} -194Z",
            GEWEIH,
            4.6,
        )
        K += P(
            f"M{s * 24} -192C{s * 44} -204 {s * 56} -194 {s * 54} -186C{s * 44} -176 {s * 32} -176 {s * 24} -180Z",
            ELCH,
            4.4,
        )
    K += P(
        "M-27 -184C-29 -206 -15 -212 0 -212C15 -212 29 -206 27 -184C26 -166 31 -150 32 -136C33 -116 18 -106 0 -106C-18 -106 -33 -116 -32 -136C-31 -150 -26 -166 -27 -184Z",
        ELCH,
        5,
    )
    K += P(
        "M-32 -136C-33 -116 -18 -106 0 -106C18 -106 33 -116 32 -136C30 -146 18 -150 0 -150C-18 -150 -30 -146 -32 -136Z",
        "#a07a58",
        3.8,
    )
    K += P("M-9 -107C-10 -94 -4 -86 0 -84C4 -86 10 -94 9 -107Z", ELCH_D, 3.8)
    K += augen(0, -180, 11, 12.5, blick, augen_, ELCH_D, 14.5, 6, wimpern=False)
    K += (
        ell(-13, -136, 4, 5.4, "#2f211a", 0)
        + ell(13, -136, 4, 5.4, "#2f211a", 0)
        + Gr("translate(0 -120)", mund_(0, 0, mund, 0.85))
    )
    o += Gr(f"rotate({kopf} 0 -112)", K)
    return an(x, y, k, o + vorn, spiegel)


# ================= Bea Richt, die Ente =================
ENT, ENT_D, ENT_H = "#a97f52", "#6f4d2c", "#d9b88c"


def kamera(k=1):
    return Gr(
        f"scale({k})",
        r(-22, -15, 44, 30, "#39444b", 5, 4)
        + r(-9, -22, 18, 9, "#39444b", 2, 3.4)
        + ci(0, 1, 11, "#cfeefc", 4)
        + ci(0, 1, 5, "#1d5f8a", 2.6)
        + ci(15, -9, 2.6, "#ffd21f", 1.6),
    )


def notizblock(k=1, w=0):
    return Gr(
        f"rotate({w}) scale({k})",
        r(-16, -40, 32, 42, "#fff", 2, 3.6)
        + L("M-9 -28H9M-9 -20H9M-9 -12H3", 2.8, "#5b7f92")
        + L("M-12 -43V-37M-4 -43V-37M4 -43V-37M12 -43V-37", 3),
    )


def bea(
    x,
    y,
    k=1,
    arme=("haelt", "haelt"),
    haelt=None,
    blick=(0, 0),
    mund="zu",
    augen_="auf",
    vorn="",
    spiegel=False,
    hut_=True,
    kopf=0,
):
    haelt = haelt or (notizblock(0.95, -10), "")
    o = P("M30 -34C52 -30 66 -40 72 -52C58 -58 44 -58 32 -60Z", ENT_D, 4.4)
    o += P("M-26 -5L-6 -3L-9 -16H-17Z", "#f39a2b", 4) + P("M26 -5L6 -3L9 -16H17Z", "#f39a2b", 4)
    o += P(
        "M-44 -48C-46 -84 -24 -104 0 -104C24 -104 46 -84 44 -48C42 -18 24 -12 0 -12C-24 -12 -42 -18 -44 -48Z", ENT, 5
    )
    o += "".join(
        L(f"M{a - 6} {b}Q{a} {b + 7} {a + 6} {b}", 3.4, ENT_D)
        for a, b in (
            (-20, -36),
            (-4, -30),
            (13, -36),
            (-12, -48),
            (6, -46),
            (22, -50),
            (-26, -58),
            (-2, -62),
            (15, -64),
        )
    )
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 37, -80, ENT_D, ENT_D, h, w=15, q=8)
    # Kameragurt
    o += L("M-20 -98C-16 -76 -8 -66 0 -62M20 -98C16 -76 8 -66 0 -62", 4.4, "#39444b") + Gr(
        "translate(0 -56)", kamera(0.72)
    )
    K = P(
        "M-32 -128C-34 -158 -18 -168 0 -168C18 -168 34 -158 32 -128C31 -108 16 -98 0 -98C-16 -98 -31 -108 -32 -128Z",
        ENT_H,
        5,
    )
    K += P(
        "M-32 -138C-22 -146 -12 -144 -6 -140L-8 -134C-16 -136 -24 -134 -32 -128ZM32 -138C22 -146 12 -144 6 -140L8 -134C16 -136 24 -134 32 -128Z",
        ENT_D,
        0,
    )
    K += augen(0, -140, 11, 12.5, blick, augen_, ENT, 15.5, 6)
    K += (
        P("M-20 -120C-16 -130 16 -130 20 -120C22 -112 12 -108 0 -108C-12 -108 -22 -112 -20 -120Z", "#f39a2b", 4)
        + L("M-16 -118Q0 -111 16 -118", 2.8)
        + ci(-5, -124, 1.6, "#7a4a10", 0)
        + ci(5, -124, 1.6, "#7a4a10", 0)
    )
    if mund == "offen":
        K += P("M-15 -112C-10 -96 10 -96 15 -112C8 -108 -8 -108 -15 -112Z", "#c9601a", 3.6)
    if hut_:
        K += (
            P("M-28 -160C-28 -190 28 -190 28 -160Z", "#8d6e57", 4.6)
            + P("M-29 -168H29V-158H-29Z", "#4f3a2b", 3.2)
            + P("M-46 -156C-30 -166 30 -166 46 -156C30 -149 -30 -149 -46 -156Z", "#8d6e57", 4.6)
        )
        K += Gr("rotate(9 16 -172)", r(2, -186, 40, 18, "#fff", 2, 3.2) + txt(22, -172.5, "PRESSE", 9.5))
    o += Gr(f"rotate({kopf} 0 -100)", K)
    return an(x, y, k, o + vorn, spiegel)


# ================= Else Elster =================
ELS, ELS_B = "#1f2630", "#2f6f9f"


def semmel(x=0, y=0, k=1, w=0):
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        P("M-15 4C-17 -10 -7 -14 0 -14C8 -14 17 -10 15 4C10 9 -10 9 -15 4Z", "#e9ad5b", 3.4)
        + L("M-8 -8C-4 -3 -4 0 -6 4M0 -11C1 -5 1 0 0 5M8 -8C5 -3 5 0 6 4", 2.4, "#a8691f"),
    )


def semmelkorb(k=1):
    o = L("M-27 -2C-26 -38 26 -38 27 -2", 9, TINTE) + L("M-27 -2C-26 -38 26 -38 27 -2", 4, "#c98f4b")
    o += "".join(semmel(a, b, 0.84, w) for a, b, w in ((-15, -4, -10), (14, -5, 12), (0, -10, 0)))
    return Gr(
        f"translate(0 26) scale({k})",
        o
        + P("M-31 0H31L24 30H-24Z", "#c98f4b", 4)
        + L("M-29 10H29M-26 20H26M-15 2L-13 28M0 2V28M15 2L13 28", 2.6, "#7a4f20"),
    )


def else_(
    x,
    y,
    k=1,
    arme=("ab", "haelt"),
    haelt=None,
    blick=(0, 0),
    augen_="auf",
    vorn="",
    spiegel=False,
    offen=False,
    kopf=0,
    traene=False,
):
    haelt = haelt or ("", semmelkorb(0.92))
    o = P("M-18 -40C-44 -30 -72 2 -88 16C-74 20 -60 14 -50 8C-50 16 -46 20 -42 18C-26 4 -14 -10 -4 -24Z", ELS_B, 4.6)
    o += L("M-10 -14V-2M10 -14V-2", 6) + L("M-10 -3L-22 0M-10 -3L-8 4M10 -3L22 0M10 -3L8 4", 4.6)
    o += P(
        "M-38 -54C-40 -88 -22 -106 0 -106C22 -106 40 -88 38 -54C36 -24 20 -12 0 -12C-20 -12 -36 -24 -38 -54Z", ELS, 5
    )
    o += P(
        "M-25 -50C-26 -74 -14 -84 0 -84C14 -84 26 -74 25 -50C24 -28 13 -18 0 -18C-13 -18 -24 -28 -25 -50Z", "#fff", 0
    )
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 32, -82, ELS_B, ELS, h, w=14, q=8)
    K = P(
        "M-32 -130C-34 -158 -18 -168 0 -168C18 -168 34 -158 32 -130C31 -108 16 -98 0 -98C-16 -98 -31 -108 -32 -130Z",
        ELS,
        5,
    )
    K += augen(0, -138, 11.5, 13, blick, augen_, "#4b5664", 15, 6.2)
    K += P("M-11 -124C-7 -130 7 -130 11 -124L0 -102Z", "#39424a", 3.6, "#0c0f12") + (
        P("M-8 -117L0 -92L8 -117L0 -104Z", "#7a2018", 3) if offen else ""
    )
    # Kopftuch der Bäckerei
    K += P("M-31 -148C-28 -176 28 -176 31 -148C18 -158 -18 -158 -31 -148Z", "#a5140d", 4.4) + "".join(
        ci(a, b, 2.6, "#fff", 0) for a, b in ((-18, -157), (-6, -164), (7, -161), (19, -156), (0, -155))
    )
    if traene:
        K += P("M25 -126C20 -117 21 -110 26 -110C31 -110 32 -117 25 -126Z", "#8fd3f5", 2.8)
    o += Gr(f"rotate({kopf} 0 -100)", K)
    return an(x, y, k, o + vorn, spiegel)


# ================= Gustl, der goldene Hahn =================
def gustl(
    x,
    y,
    k=1,
    kraeht=False,
    schlaeft=False,
    blick=(0, 0),
    vorn="",
    spiegel=False,
    koffer_=False,
    muetze_=False,
    brille_=False,
    schatten=False,
):
    """Von der Seite, schaut nach rechts. schatten: nur der goldene Umriss"""
    G, D_, H = (GOLDF, GOLDF_D, GOLDF_H) if not schatten else ("#e9b93a",) * 3
    o = ""
    for d, f in (
        ("M-26 -70C-70 -74 -98 -46 -96 -14C-80 -16 -70 -30 -58 -38Z", D_),
        ("M-28 -78C-80 -100 -116 -76 -118 -40C-100 -46 -86 -56 -56 -54Z", G),
        ("M-28 -86C-74 -126 -112 -116 -122 -84C-102 -84 -84 -80 -50 -66Z", D_),
        ("M-24 -92C-56 -142 -92 -146 -108 -122C-88 -116 -70 -104 -44 -78Z", G),
    ):
        o += P(d, f, 4.6)
    o += L("M-8 -24V-4M12 -24V-4", 7) + L("M-8 -4L8 -1M-8 -4L-20 0M12 -4L28 -1M12 -4L2 1", 5)
    o += P(
        "M-46 -66C-44 -96 -14 -98 2 -106C12 -124 14 -142 20 -154C36 -160 52 -150 52 -134C50 -100 50 -70 36 -44C20 -18 -16 -16 -32 -34C-42 -44 -46 -54 -46 -66Z",
        G,
        5,
    )
    o += P(
        "M18 -146C10 -124 6 -108 -2 -98C10 -100 14 -94 18 -86C22 -94 28 -96 36 -92C38 -98 44 -102 50 -104C52 -118 52 -130 51 -140Z",
        H,
        0,
    )
    o += P("M-34 -62C-18 -84 10 -80 20 -64C10 -44 -16 -38 -32 -46C-24 -50 -28 -56 -34 -62Z", D_, 4.2) + L(
        "M-18 -50C-8 -50 4 -54 10 -62M-8 -44C0 -44 8 -48 14 -54", 3, H
    )
    if not schatten:
        o += f'<path d="M-30 -84C-20 -90 -8 -92 2 -98" fill="none" stroke="#fff6cf" stroke-width="5"/>'
    K = P(
        "M16 -170C8 -190 18 -198 25 -186C24 -206 38 -208 39 -190C46 -204 58 -196 50 -176C40 -170 26 -168 16 -170Z",
        "#d9601a" if not schatten else G,
        4.4,
    )
    K += P("M12 -152C10 -172 24 -180 38 -178C54 -176 62 -162 58 -146C52 -130 20 -128 12 -152Z", G, 5)
    if kraeht:
        K += (
            P("M54 -166L88 -178C84 -164 74 -156 60 -152Z", D_, 4.2)
            + P("M58 -152C68 -150 80 -142 84 -130C72 -128 60 -132 54 -142Z", D_, 4.2)
            + P("M58 -154L74 -158L70 -144L58 -148Z", "#8c1f14", 0)
        )
    else:
        K += P("M55 -164C70 -164 80 -158 84 -150C74 -146 64 -144 55 -144Z", D_, 4.2) + L("M58 -153H74", 2.8)
    K += P("M46 -142C40 -126 44 -116 52 -118C60 -120 60 -134 54 -144Z", "#d9601a" if not schatten else G, 4)
    if schatten:
        K += txt(-8, -46, "?", 44, "#fff")
    elif schlaeft:
        K += (
            r(20, -172, 40, 20, "#3b5f9e", 9, 3.8)
            + L("M20 -162L10 -164", 4)
            + L("M28 -160Q33 -156 38 -160M43 -160Q48 -156 53 -160", 2.8, "#cfe0ff")
        )
    elif brille_:
        K += (
            P("M26 -170H60C60 -154 50 -150 43 -152C38 -150 28 -152 26 -170Z", "#22282c", 3.6)
            + L("M26 -168L12 -164", 4)
            + L("M34 -165L39 -159", 3, "#fff")
        )
    elif kraeht:
        K += L("M32 -162Q40 -170 48 -162", 4.4)
    else:
        K += (
            ell(41, -162, 10, 11.5, "#fff", 3.8)
            + ci(44 + blick[0] * 3, -161 + blick[1] * 3, 5.2, "#160b05", 0)
            + ci(42 + blick[0] * 3, -164 + blick[1] * 3, 1.8, "#fff", 0)
        )
    if muetze_:
        K += P("M14 -172C14 -196 54 -196 56 -170C40 -178 28 -178 14 -172Z", "#4d6a8a", 4.4) + P(
            "M44 -178C58 -182 74 -176 78 -168C66 -166 54 -168 46 -170Z", "#3a5068", 4
        )
    o += Gr("rotate(-12 30 -140)", K) if kraeht else K
    if koffer_:
        o += Gr(
            "translate(58 -40)",
            L("M-10 -18V-26H10V-18", 5)
            + r(-27, -18, 54, 40, "#a8583a", 5, 4.4)
            + L("M-15 -17V21M15 -17V21", 4, "#6f3420")
            + r(-5, -4, 10, 8, "#ffd21f", 2, 2.6),
        )
    return an(x, y, k, o + vorn, spiegel)


FIG = {
    "abe": (abe, -84, -256, 214, 262),
    "anna": (anna, -86, -206, 198, 212),
    "tabea": (tabea, -84, -246, 206, 260),
    "primo": (primo, -78, -194, 194, 200),
    "ulla": (ulla, -76, -254, 186, 262),
    "debbie": (debbie, -92, -216, 236, 224),
    "phil": (phil, -76, -284, 184, 296),
    "jo": (jo, -70, -238, 140, 246),
    "soeren": (soeren, -106, -272, 212, 280),
    "bea": (bea, -108, -196, 208, 204),
    "else": (else_, -96, -178, 214, 206),
    "gustl": (gustl, -130, -216, 224, 226),
}
for _n, (_f, *_k) in FIG.items():
    FIGUREN[_n] = ((lambda f: lambda: f(0, 0))(_f), *_k)

# ================= Gesichter: ein Ausschnitt aus der ganzen Figur =================
KOEPFE = {  # Zeichnung, x, y und Seitenlänge des Ausschnitts
    "abe": (lambda: abe(0, 0, arme=("weg", "weg"), haelt=("", "")), -68, -250, 136),
    "anna": (lambda: anna(0, 0, arme=("weg", "weg"), haelt=("", "")), -68, -212, 136),
    "tabea": (lambda: tabea(0, 0, arme=("weg", "weg"), haelt=("", "")), -68, -240, 136),
    "primo": (lambda: primo(0, 0, arme=("weg", "weg"), haelt=("", "")), -66, -202, 132),
    "ulla": (lambda: ulla(0, 0, arme=("weg", "weg"), haelt=("", "")), -74, -252, 148),
    "debbie": (lambda: debbie(0, 0, arme=("weg", "weg"), schwanz=False), -92, -250, 184),
    "phil": (lambda: phil(0, 0), 4, -286, 102),
    "jo": (lambda: jo(0, 0), -58, -242, 116),
    "soeren": (lambda: soeren(0, 0, arme=("weg", "weg"), haelt=("", "")), -104, -280, 208),
    "bea": (lambda: bea(0, 0, arme=("weg", "weg"), haelt=("", "")), -60, -206, 122),
    "else": (lambda: else_(0, 0, arme=("weg", "weg"), haelt=("", "")), -46, -182, 92),
    "gustl": (lambda: gustl(0, 0), -2, -214, 104),
}


def kopf(wer, x, y, b):
    """Gesicht mit der Mitte bei (x, y), b breit"""
    f, a, c, q = KOEPFE[wer]
    return f'<svg x="{x - b / 2}" y="{y - b / 2}" width="{b}" height="{b}" viewBox="{a} {c} {q} {q}">{f()}</svg>'


# ================= Dinge aus der Detektei =================
def wand_d(farbe="#f3e2bd", boden_="#c98f5a", y=206, leiste="#a8683a"):
    """Büro: Tapete, Fußleiste, Dielenboden"""
    o = f'<rect width="390" height="251" fill="{farbe}"/>'
    o += "".join(f'<path d="M{a} 0V{y}" stroke="#e8d09e" stroke-width="7"/>' for a in range(18, 390, 36))
    o += P(f"M-5 {y}H395V256H-5Z", boden_, 0) + "".join(
        L(f"M{195 + (a - 195) * 0.9:.0f} {y}L{195 + (a - 195) * 1.5:.0f} 251", 2.4, "#a8703f")
        for a in range(-120, 520, 58)
    )
    return o + P(f"M-5 {y - 9}H395V{y}H-5Z", leiste, 3.4)


def zettel(x, y, b_=44, h_=34, w=0, f="#fffdf0", zeilen=3, t=""):
    """Notizzettel, (x, y) ist die Mitte"""
    o = r(-b_ / 2, -h_ / 2, b_, h_, f, 1, 3)
    if t:
        o += txt(0, 5, t, 14)
    else:
        o += L(
            "".join(
                f"M{-b_ / 2 + 7} {-h_ / 2 + 9 + i * 8}H{b_ / 2 - (7 if i % 2 == 0 else 16)}" for i in range(zeilen)
            ),
            2.2,
            "#7d8a91",
        )
    return Gr(f"translate({x} {y}) rotate({w})", o)


def karton_(x, y, k=1, voll=True):
    """Offener Schuhkarton mit Zetteln, (x, y) ist die Mitte am Boden"""
    o = ""
    if voll:
        for a, b, w, f in (
            (-34, -56, -24, "#fffdf0"),
            (-8, -66, 6, "#fff3b8"),
            (22, -60, 22, "#e3f2fb"),
            (40, -50, 38, "#fffdf0"),
            (-50, -46, -44, "#fbe3e0"),
        ):
            o += zettel(a, b, 40, 34, w, f)
    o += P("M-66 -46H66L60 0H-60Z", "#c9a66b", 4.6) + P("M-70 -50H70V-36H-70Z", "#dcbd86", 4.6)
    o += r(-26, -28, 52, 20, "#fff", 2, 3) + txt(0, -13, "FALL", 13)
    return Gr(f"translate({x} {y}) scale({k})", o)


def regal(x, y, b_=120, h_=130, reihen=3, spalten=3, schilder=None, offen=-1):
    """Schrank mit Schubladen, (x, y) ist links unten"""
    o = r(0, -h_, b_, h_, "#a8683a", 3, 4.6)
    bw, hh = (b_ - 10) / spalten, (h_ - 10) / reihen
    for i in range(reihen * spalten):
        a, b = 5 + (i % spalten) * bw, -h_ + 5 + (i // spalten) * hh
        t = (schilder or [""] * 99)[i]
        o += r(a + 3, b + 3, bw - 6, hh - 6, "#d99a5b" if i != offen else "#f0c38a", 3, 3.4)
        if t:
            o += r(a + bw / 2 - 17, b + hh * 0.2, 34, 16, "#fffdf0", 2, 2.4) + txt(
                a + bw / 2, b + hh * 0.2 + 12.4, t, 11.5
            )
        o += L(f"M{a + bw / 2 - 7} {b + hh * 0.76}H{a + bw / 2 + 7}", 4.4, "#5b3a1e")
    return Gr(f"translate({x} {y})", o)


def blase_(x, y, b_, h_, inhalt, d=(0, 20), f="#fff"):
    """Sprechblase, (x, y) ist die Mitte, d die Richtung zum Mund"""
    o = P(f"M{-10 + d[0] * 0.1:.0f} {h_ / 2 - 3}L{d[0]} {h_ / 2 + d[1]}L{12 + d[0] * 0.1:.0f} {h_ / 2 - 3}", f, 4)
    o += r(-b_ / 2, -h_ / 2, b_, h_, f, 13, 4) + P(
        f"M{-8 + d[0] * 0.1:.0f} {h_ / 2 - 5}H{10 + d[0] * 0.1:.0f}V{h_ / 2 + 1}H{-8 + d[0] * 0.1:.0f}Z", f, 0
    )
    return Gr(f"translate({x} {y})", o + inhalt)


def zelle_(x, y, b_, h_, sp, z, an_=None, f="#fffdf6", kopf_f="#ead4a8", an_f="#ffd21f"):
    """Kleine Tabelle ohne Text, an_: Funktion (Spalte, Zeile) → gelb?"""
    w, q = b_ / sp, h_ / z
    o = ""
    for j in range(z):
        for i in range(sp):
            g = an_ and an_(i, j)
            o += r(x + i * w, y + j * q, w, q, an_f if g else (kopf_f if j == 0 else f), 0, 2.6)
            o += L(
                f"M{x + i * w + 6} {y + j * q + q / 2}H{x + i * w + w * (0.78 if (i * 3 + j) % 3 else 0.56)}",
                3 if j else 4,
                TINTE if j == 0 else "#8a7e66",
            )
    return o + r(x, y, b_, h_, "none", 2, 4)


def turm_(x, y, k=1, hahn_=False):
    """Der Erker mit dem Glockenspiel. hahn_: Sitzt der goldene Hahn oben?"""
    S_, D_ = "#e6d6b2", "#8a6f4d"
    o = r(-62, -250, 124, 250, S_, 0, 4.6) + "".join(L(f"M-62 {b}H62", 2.4, "#cbb88e") for b in range(-236, 0, 26))
    o += r(-50, -126, 100, 48, "#2f5f86", 3, 4) + r(-50, -66, 100, 46, "#2f5f86", 3, 4)
    o += L("M-50 -78H50", 6, D_) + L("M-50 -20H50", 6, D_)
    # Ritter oben, Tänzer unten, sehr vereinfacht
    for a, f in ((-34, "#a5140d"), (-12, "#3b7fb5"), (12, "#ffd21f"), (34, "#fff")):
        o += P(f"M{a - 7} -80L{a} -103L{a + 7} -80Z", f, 2.6) + ci(a, -107, 5, "#f4c39a", 2.6)
    for a, f in ((-34, "#ffd21f"), (-17, "#a5140d"), (0, "#fff"), (17, "#3aa01e"), (34, "#a5140d")):
        o += P(f"M{a - 7} -22L{a} -44L{a + 7} -22Z", f, 2.6) + ci(a, -48, 5, "#f4c39a", 2.6)
    o += P("M-62 -140C-40 -152 40 -152 62 -140V-130H-62Z", D_, 4)
    # Giebel für den Hahn
    o += P("M-36 -152V-196L0 -232L36 -196V-152Z", "#1f3b52", 4.6) + P(
        "M-42 -194L0 -238L42 -194L34 -190L0 -224L-34 -190Z", GOLDF, 4
    )
    if hahn_:
        o += gustl(-2, -152, 0.3, kraeht=True)
    else:
        o += L("M-16 -154H16", 5, GOLDF_D) + txt(0, -166, "?", 34, GOLDF)
    return Gr(f"translate({x} {y}) scale({k})", o)


def zeitung(x, y, k=1, w=0, t="WO IST GUSTL?"):
    o = (
        r(-44, -56, 88, 112, "#f6f4ec", 1, 4)
        + txt(0, -41, "STADTBLATT", 10)
        + L("M-37 -35H37", 2.4)
        + txt(0, -21, t, 8.8)
    )
    o += Gr("translate(-14 27) scale(.21)", gustl(0, 0, schatten=True))
    o += L("M14 -10H36M14 -2H36M14 6H32M14 14H36M14 22H30M-36 34H36M-36 42H30", 2.2, "#8d9498")
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", o)


def rose(x, y, k=1, f="#e24a63"):
    o = L("M0 0C-2 14 2 26 0 40", 4, "#3d7a33") + P("M0 22C10 12 20 14 24 20C16 28 8 28 0 24Z", "#5f9e45", 2.8)
    o += ci(0, 0, 14, f, 3.6) + L("M-8 -2C-6 -10 6 -10 8 -2C10 6 -2 10 -5 4C-6 -2 2 -4 4 0", 2.8, "#8c1f34")
    return Gr(f"translate({x} {y}) scale({k})", o)


def feder(x, y, k=1, w=0, f=None):
    f = f or GOLDF
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        P("M0 40C-20 20 -22 -18 0 -46C22 -18 20 20 0 40Z", f, 3.8)
        + L("M0 -38V56", 3.4, GOLDF_D)
        + L("M0 -14L-11 -24M0 2L-14 -10M0 18L-12 6M0 -14L11 -24M0 2L14 -10M0 18L12 6", 2.6, GOLDF_D),
    )


def kaffeefleck(x, y, k=1):
    return Gr(
        f"translate({x} {y}) scale({k})",
        f'<circle r="17" fill="none" stroke="#8a5a33" stroke-width="5" stroke-opacity=".7"/>'
        + ci(20, 15, 3.4, "#8a5a33", 0)
        + ci(26, 9, 2, "#8a5a33", 0),
    )


def nadel(x, y, f="#c21807"):
    return ci(x + 1.5, y + 2, 7, "#00000044", 0) + ci(x, y, 7, f, 3) + ci(x - 2, y - 2.4, 2, "#fff", 0)


# ================= Titelbilder =================
@titel("i231")
def _():
    """Abe vor der Ermittlungswand"""
    b = f'<rect width="390" height="251" fill="{KORK}"/>' + "".join(
        ci(a, c, 2, KORK_D, 0)
        for a, c in (
            (20, 30),
            (70, 14),
            (120, 60),
            (300, 20),
            (350, 90),
            (40, 130),
            (370, 160),
            (260, 46),
            (18, 190),
            (330, 210),
        )
    )
    b += L("M62 62L196 40L322 64L338 158M62 62L52 160", 3.4, FADEN_ROT)
    b += (
        zettel(62, 72, 70, 52, -7, "#fffdf0", 4)
        + zettel(52, 168, 62, 50, 6, "#e3f2fb", 4)
        + zettel(334, 168, 66, 52, -6, "#fff3b8", 4)
    )
    b += Gr(
        "translate(322 74) rotate(5)",
        r(-36, -34, 72, 72, "#fff", 2, 4)
        + r(-30, -28, 60, 50, "#33566e", 1, 3)
        + Gr("translate(5 20) scale(.24)", gustl(0, 0, schatten=True)),
    )
    b += "".join(nadel(a, c) for a, c in ((62, 50), (52, 148), (334, 146), (322, 46)))
    return b + abe(190, 250, 0.9, arme=("huefte", "haelt"), blick=(0.6, 0))


@titel("i231-1")
def _():
    """Marienplatz, 11 Uhr: Oben fehlt jemand"""
    b = himmel_(HIMMEL, 390, 251) + P("M-5 212H395V256H-5Z", "#d9c9a8", 4)
    b += frauenkirche(338, 212, 0.62) + turm_(204, 214, 0.84)
    for a, f, h_ in ((290, "#8b6b4a", 1), (322, "#5b7f92", 0.94), (356, "#b4602f", 1.06), (126, "#7d5638", 0.9)):
        b += Gr(f"translate({a} 251) scale({h_})", P("M-20 10C-22 -18 22 -18 20 10Z", f, 4) + ci(0, -28, 15, f, 4))
    b += blase_(64, 50, 88, 46, txt(0, 7, "Nanu?", 21), (4, 18))
    return b + abe(66, 256, 0.64, arme=("huefte", "zeigt"), haelt=("", ""), blick=(1, -1), mund="o")


@titel("i231-2")
def _():
    """Anna wühlt im Zettelhaufen"""
    b = wand_d()
    for a, c, w, f in (
        (60, 60, -18, "#fffdf0"),
        (118, 34, 12, "#fff3b8"),
        (300, 44, -10, "#e3f2fb"),
        (346, 96, 24, "#fffdf0"),
        (40, 128, 30, "#fbe3e0"),
        (250, 24, 20, "#fffdf0"),
    ):
        b += zettel(a, c, 46, 36, w, f)
    b += anna(196, 236, 0.92, arme=("winkt", "haelt"), blick=(0.6, 0.4))
    for i, (a, c, w, f) in enumerate(
        (
            (60, 232, 14, "#fff3b8"),
            (98, 222, -20, "#fffdf0"),
            (136, 236, 8, "#e3f2fb"),
            (176, 240, -12, "#fffdf0"),
            (222, 238, 16, "#fbe3e0"),
            (262, 228, -8, "#fff3b8"),
            (302, 236, 22, "#fffdf0"),
            (336, 226, -16, "#e3f2fb"),
            (30, 240, -6, "#fffdf0"),
            (366, 240, 10, "#fff3b8"),
        )
    ):
        b += zettel(a, c, 58, 42, w, f)
    return b


@titel("i231-3")
def _():
    """Primo vor seinen Fächern"""
    b = wand_d()
    b += regal(20, 208, 196, 186, 4, 3, ["Abc", "123", "1,5", "€", "15.6.", "4:40", "Ja", "Abc", "123", "", "", ""], 4)
    b += regal(222, 208, 150, 120, 3, 3, ["Abc", "€", "Ja", "123", "1,5", "Abc", "", "", ""])
    return b + primo(282, 244, 1.02, blick=(-0.8, 0)) + Gr("translate(114 232) rotate(-80)", schluessel_(0, 0.9))


@titel("i231-4")
def _():
    """Tabea zieht Linien auf der Tafel"""
    b = wand_d() + r(24, 26, 226, 146, "#2f5f4a", 4, 6, "#7a4f20") + r(30, 32, 214, 134, "#2f5f4a", 2, 2)
    b += (
        L("M46 58H228M46 84H228M46 110H228M46 136H228M46 48V152M92 48V152M160 48V152M228 48V136", 4, "#fff")
        + txt(68, 74, "Nr", 15, "#ffe98a")
        + txt(126, 74, "Fund", 15, "#ffe98a")
        + txt(194, 74, "Ort", 15, "#ffe98a")
    )
    b += L("M104 98H148M104 124H140M172 98H214M172 124H206M66 92V104M62 118Q70 114 68 122L62 130H72", 3.4, "#dff3e6")
    return b + tabea(300, 244, 0.94, arme=("haelt", "huefte"), haelt=(lineal(90, 0.9), ""), blick=(-0.9, 0.2))


@titel("i231-5")
def _():
    """Ulla am Schalter"""
    b = wand_d("#e7e3ef") + r(26, 30, 92, 60, "#fff", 3, 4) + txt(72, 56, "Bitte", 15) + txt(72, 76, "Nummer", 15)
    b += ulla(214, 218, 0.8, arme=("weg", "hoch"), haelt=("", stempel(0, 1.05)), blick=(-0.5, 0.5))
    b += P("M-5 176H395V256H-5Z", "#a8683a", 5) + P("M-5 168H395V184H-5Z", "#d99a5b", 4.6)
    b += Gr(
        "translate(118 162) rotate(-5)",
        r(-56, -34, 112, 54, "#fffdf6", 2, 4)
        + L("M-46 -22H-10M-46 -8H-18M-46 6H-10", 4)
        + r(0, -28, 46, 11, "#fff", 2, 2.6)
        + r(0, -14, 46, 11, "#fff", 2, 2.6)
        + r(0, 1, 46, 11, "#fff", 2, 2.6),
    )
    return b + Gr("translate(324 214)", r(-38, -17, 76, 34, "#ffd21f", 5, 4) + txt(0, 7, "42", 21))


@titel("i231-6")
def _():
    """Abe fragt Debbie"""
    b = f'<rect width="390" height="251" fill="#5a7080"/>' + P("M-5 210H395V256H-5Z", "#3f515e", 4)
    b += regal(212, 212, 172, 190, 5, 3, ["A–C", "D–F", "G–I", "J–L", "M–O", "P–R", "S", "T–V", "W–Z"] + [""] * 9)
    b += debbie(286, 232, 0.84, arme=("ab", "winkt"), mund="offen", schwanz=False)
    b += P("M196 196H376V256H196Z", "#a8683a", 4.6) + P("M188 188H384V202H188Z", "#d99a5b", 4.4)
    b += blase_(
        132, 46, 176, 54, txt(0, -4, "SELECT Gesehen", 16, "#0b4f9e") + txt(0, 15, "FROM HINWEISE", 16), (-34, 22)
    )
    return b + abe(74, 250, 0.72, arme=("huefte", "hoch"), haelt=("", ""), blick=(1, 0), mund="offen")


@titel("i231-7")
def _():
    """Phil filtert Zettel statt Kaffee"""
    b = wand_d("#fbe6e2")
    b += (
        P("M206 74H346L306 142H246Z", "#fff", 5)
        + L("M222 84L254 136M276 84V136M330 84L298 136", 3, "#c9d2d6")
        + P("M238 142H314V152H238Z", "#7c4a26", 4.4)
    )
    for a, c, w, f in (
        (232, 54, -20, "#fffdf0"),
        (262, 40, 10, "#fff3b8"),
        (292, 54, -6, "#e3f2fb"),
        (320, 46, 24, "#fbe3e0"),
        (274, 64, 30, "#fffdf0"),
    ):
        b += zettel(a, c, 36, 28, w, f, 2)
    b += P("M240 158H312V210C312 222 302 226 276 226C250 226 240 222 240 210Z", "#dff3fd", 4.6) + L(
        "M312 172C340 170 340 206 312 204", 5
    )
    b += zettel(276, 190, 40, 30, -8, "#ffd21f", 2) + P(
        "M275 155C272 162 272 168 276 168C280 168 280 162 277 155Z", GOLDF, 2.8
    )
    return b + phil(112, 242, 0.78, blick=(1, 0))


@titel("i231-8")
def _():
    """Jo liegt zwischen den Buchstaben"""
    b = wand_d("#e9f0dd") + r(20, 26, 350, 128, "#fffdf6", 5, 6)
    b += txt(96, 116, "G. O", 50) + txt(296, 116, "kel", 50)
    b += jo_liegt(192, 108, 0.92, 62)
    b += P("M180 62C190 52 204 52 212 62C220 74 208 84 196 82C184 82 174 74 180 62Z", "#8a5a33", 0)
    b += abe(62, 262, 0.56, blick=(0.8, -0.8), mund="schief") + phil(
        336, 254, 0.46, spiegel=True, blick=(0, 0), augen_="genervt"
    )
    return b


@titel("i231-9")
def _():
    """Else zwischen Und und Oder"""
    b = f'<rect width="390" height="251" fill="#dfeef7"/>' + P("M-5 222H395V256H-5Z", "#c9b48a", 4)
    b += f'<circle cx="138" cy="118" r="96" fill="#ffd21f" fill-opacity=".55" stroke="{TINTE}" stroke-width="5"/><circle cx="252" cy="118" r="96" fill="#8fd3f5" fill-opacity=".6" stroke="{TINTE}" stroke-width="5"/>'
    b += txt(86, 108, "UND", 27) + txt(306, 108, "ODER", 27)
    return b + else_(194, 236, 0.98, arme=("huefte", "haelt"), blick=(0, 0), augen_="traurig", traene=True)


@titel("i231-10")
def _():
    """Sören und der Zettelberg"""
    b = wand_d("#e3ecd6")
    for i in range(7):
        b += (
            r(
                28,
                196 - i * 22,
                104,
                22,
                ("#a5140d", "#3b7fb5", "#ffd21f", "#3aa01e", "#e98b2f", "#8a63c7", "#35a7d8")[i],
                2,
                4,
            )
            + r(38, 201 - i * 22, 24, 12, "#fff", 2, 2.4)
            + txt(50, 211 - i * 22, str(7 - i), 11)
        )
    for a, c, w, f in (
        (306, 224, 20, "#fffdf0"),
        (342, 214, -26, "#fff3b8"),
        (336, 236, 6, "#e3f2fb"),
        (364, 232, 34, "#fbe3e0"),
    ):
        b += zettel(a, c, 46, 34, w, f)
    return b + soeren(222, 246, 0.86, arme=("zeigt", "haelt"), blick=(-0.6, 0.2))


@titel("i231-11")
def _():
    """Die Roseninsel"""
    b = f'<rect width="390" height="251" fill="#cfeefa"/>' + P(
        "M-5 92C40 60 86 84 130 66C180 46 232 80 280 62C324 48 360 70 395 58V130H-5Z", "#b7d3e0", 0
    )
    b += P("M-5 128H395V256H-5Z", "#5fb3d4", 4) + "".join(
        L(f"M{a} {c}q9 -7 18 0t18 0", 3, "#dff5fd")
        for a, c in ((20, 150), (330, 146), (14, 208), (342, 196), (60, 236))
    )
    b += P("M96 196C110 146 168 126 226 128C290 128 344 152 356 196C320 214 130 214 96 196Z", "#86c36a", 5)
    b += (
        baum(138, 176, 0.72)
        + baum(322, 178, 0.66)
        + r(196, 104, 74, 62, "#f6e7c4", 2, 4.4)
        + P("M188 106L233 76L278 106Z", "#b4502a", 4.4)
        + r(222, 132, 22, 34, "#7c4a26", 2, 3.4)
        + r(204, 118, 13, 15, "#9fd6ee", 1, 2.8)
        + r(250, 118, 13, 15, "#9fd6ee", 1, 2.8)
    )
    b += "".join(
        rose(a, c, 0.62, f)
        for a, c, f in (
            (164, 168, "#e24a63"),
            (184, 176, "#f7a8b0"),
            (288, 172, "#e24a63"),
            (268, 178, "#fff"),
            (306, 180, "#f7a8b0"),
            (150, 182, "#fff"),
        )
    )
    b += (
        P("M28 212H128C124 234 44 236 28 212Z", "#a8683a", 4.6)
        + L("M78 212V150", 5)
        + P("M82 152C112 160 118 182 114 200H82Z", "#fff", 4)
        + kopf("abe", 52, 190, 50)
    )
    return b


@titel("i231-12")
def _():
    """Bea und die Titelseite"""
    b = wand_d("#dfe7ee") + zeitung(112, 124, 1.5, -5)
    return b + bea(284, 242, 1.02, blick=(-0.6, 0), mund="offen")


@titel("i231-13")
def _():
    """Zehn Briefe auf einmal"""
    b = himmel_(HIMMEL, 390, 251) + P("M-5 216H395V256H-5Z", "#a9d977", 4)
    for i, (a, c, w, k_) in enumerate(
        (
            (60, 48, -14, 0.9),
            (126, 84, 10, 0.95),
            (192, 40, -6, 0.9),
            (258, 82, 14, 0.95),
            (330, 44, -10, 0.9),
            (96, 138, -20, 1),
            (300, 136, 16, 1),
        )
    ):
        b += brief(a, c, k_, ("#fff", "#ffe98a", "#fff", "#cfe8ff")[i % 4], w) + L(
            f"M{a - 34} {c + 10}h-14M{a - 32} {c + 1}h-20", 3, "#8fb9cc"
        )
    b += fig("gurrtrud", 340, 246, 92, True) if (Path(SEITE) / "bilder/figuren/gurrtrud.svg").exists() else ""
    b += (
        P("M128 190H252V256H128Z", "#a8683a", 4.6)
        + P("M120 182H260V196H120Z", "#d99a5b", 4.4)
        + abe(190, 236, 0.84, arme=("weg", "hoch"), haelt=("", brief(0, -16, 0.9, "#ffd21f", 8)), mund="offen")
    )
    return (
        b
        + P("M100 200H280V256H100Z", "#a8683a", 4.6)
        + P("M92 192H288V206H92Z", "#d99a5b", 4.4)
        + brief(140, 184, 0.8, "#fff", -6)
        + brief(240, 184, 0.8, "#fff", 8)
    )


@titel("i231-14")
def _():
    """Gustl schläft in den Rosen"""
    b = (
        f'<rect width="390" height="251" fill="#f9dfa6"/>'
        + ci(326, 52, 30, "#fff3c4", 0)
        + P("M-5 150C80 128 200 140 395 124V256H-5Z", "#86c36a", 4.6)
        + P("M-5 124C60 110 120 126 180 118C250 110 320 122 395 108V126C300 138 120 138 -5 150Z", "#5fb3d4", 0)
    )
    b += "".join(
        rose(a, c, k_, f)
        for a, c, k_, f in (
            (34, 176, 1, "#e24a63"),
            (70, 160, 0.9, "#f7a8b0"),
            (350, 170, 1, "#e24a63"),
            (316, 156, 0.9, "#fff"),
            (108, 150, 0.8, "#e24a63"),
            (286, 146, 0.8, "#f7a8b0"),
        )
    )
    b += gustl(188, 246, 1.02, schlaeft=True)
    b += "".join(
        rose(a, c, k_, f)
        for a, c, k_, f in (
            (112, 214, 1.05, "#fff"),
            (146, 226, 1, "#e24a63"),
            (182, 234, 0.95, "#f7a8b0"),
            (216, 230, 1, "#fff"),
            (252, 222, 1.05, "#e24a63"),
            (286, 214, 1, "#f7a8b0"),
        )
    )
    return b + txt(308, 84, "Z", 30) + txt(332, 60, "Z", 23) + txt(350, 42, "Z", 17)


# ================= Bilder in den Stunden =================
@teil("datei", 100, 100)
def _():
    return (
        P("M20 6H62L82 26V94H20Z", "#fff", 5)
        + P("M62 6V26H82Z", "#dfe5e8", 4.4)
        + L("M31 42H70M31 54H70M31 66H70M31 78H56", 4, "#5b7f92")
    )


@teil("dbs", 720, 318)
def _():
    """Datenbanksystem = Datenbestand + DBMS. Wer etwas will, geht zu Debbie"""
    b = r(214, 8, 500, 302, "#fff8e6", 16, 5, "#a8683a") + txt(464, 38, "Datenbanksystem (DBS)", 23)
    b += regal(
        478,
        300,
        218,
        212,
        5,
        4,
        ["A–C", "D–F", "G–I", "J–L", "M–O", "P–R", "S", "T–V", "W–Z", "1–50", "51–99"] + [""] * 9,
    )
    b += r(482, 48, 210, 32, "#ffe79a", 7, 3.6) + txt(587, 71, "Datenbestand", 20)
    b += debbie(338, 286, 0.94, arme=("ab", "zeigt"), mund="offen", schwanz=False)
    b += (
        P("M246 232H430V304H246Z", "#a8683a", 4.6)
        + P("M238 222H438V238H238Z", "#d99a5b", 4.4)
        + r(258, 250, 160, 40, "#ffe79a", 7, 3.6)
        + txt(338, 277, "DBMS", 22)
    )
    b += L("M176 128H226M176 172H226M176 216H226", 6, FADEN_ROT) + "".join(
        P(f"M222 {c - 9}L240 {c}L222 {c + 9}Z", FADEN_ROT, 0) for c in (128, 172, 216)
    )
    b += (
        L("M440 166H466", 6, FADEN_ROT)
        + P("M462 157L480 166L462 175Z", FADEN_ROT, 0)
        + P("M448 157L430 166L448 175Z", FADEN_ROT, 0)
    )
    return b + kopf("abe", 66, 70, 112) + kopf("anna", 126, 164, 108) + kopf("bea", 62, 256, 108)


@teil("drei-schritte", 740, 236)
def _():
    b = ""
    for i, (t, f) in enumerate(
        (("1 Analyse", "#e7f4df"), ("2 Modellierung", "#fff3c4"), ("3 Implementierung", "#dcebf7"))
    ):
        b += r(6 + i * 250, 6, 226, 224, f, 16, 4.6) + txt(119 + i * 250, 38, t, 20.5)
    b += "".join(P(f"M{a} 104L{a + 22} 120L{a} 136Z", FADEN_ROT, 3.4) for a in (234, 484))
    b += "".join(
        zettel(a, c, 46, 34, w, f)
        for a, c, w, f in (
            (52, 188, -12, "#fffdf0"),
            (98, 202, 8, "#fff3b8"),
            (150, 198, -6, "#e3f2fb"),
            (192, 190, 14, "#fbe3e0"),
        )
    ) + kopf("anna", 120, 118, 118)
    b += r(300, 60, 138, 150, "#fff", 3, 4.6) + P("M300 60H438V92H300Z", "#ffe79a", 4.6) + txt(369, 83, "HINWEIS", 18)
    b += "".join(
        txt(316, 117 + i * 23, t, 16, anker="start") if False else Gr("", txt(369, 117 + i * 23, t, 16))
        for i, t in enumerate(("Nr", "Tag", "Ort", "Gesehen"))
    ) + L("M359 121H379", 2.6)
    return b + zelle_(532, 74, 176, 122, 4, 5)


@teil("projektion", 720, 232)
def _():
    b = txt(176, 28, "Projektion", 24) + txt(544, 28, "Selektion", 24)
    b += zelle_(26, 46, 300, 140, 5, 5, lambda i, j: i in (1, 3)) + zelle_(
        394, 46, 300, 140, 5, 5, lambda i, j: j in (1, 4)
    )
    return b + txt(176, 216, "nur bestimmte Spalten", 19) + txt(544, 216, "nur bestimmte Zeilen", 19)


@teil("jo-muster", 720, 176)
def _():
    b = r(6, 6, 344, 164, "#fff6d0", 16, 4.6) + r(370, 6, 344, 164, "#dff0fa", 16, 4.6)
    b += (
        txt(40, 86, "H", 52)
        + jo_liegt(104, 78, 0.8, 58)
        + txt(184, 86, "hn", 52)
        + txt(276, 66, "Hahn", 24)
        + txt(276, 98, "Huhn", 24)
    )
    b += txt(178, 152, "ein Strich: genau ein Zeichen", 17.5)
    b += (
        txt(426, 66, "Gold", 34)
        + jo_liegt(506, 64, 0.62, 44, mund="froh")
        + jo_liegt(566, 64, 0.62, 44, "zu")
        + jo_liegt(626, 64, 0.62, 44)
    )
    b += txt(542, 110, "Gold   Goldfisch   Goldhamster", 19)
    return b + txt(542, 152, "Prozent: beliebig viele, auch keines", 17.5)


@teil("und-oder", 720, 214)
def _():
    """Was bleibt bei AND, OR und NOT übrig?"""
    b = ""
    for i, (t, art) in enumerate((("A AND B", "und"), ("A OR B", "oder"), ("NOT A", "nicht"))):
        x = 10 + i * 242
        A, B_k = f'<circle cx="{x + 82}" cy="84" r="52"/>', f'<circle cx="{x + 140}" cy="84" r="52"/>'
        b += r(x, 6, 222, 158, "#ffd21f" if art == "nicht" else "#fffdf6", 12, 0)
        if art == "und":
            b += f'<clipPath id="k{i}">{A}</clipPath><g clip-path="url(#k{i})" fill="#ffd21f">{B_k}</g>'
        elif art == "oder":
            b += f'<g fill="#ffd21f">{A}{B_k}</g>'
        else:
            b += f'<g fill="#fffdf6">{A}</g>'
        b += f'<g fill="none" stroke="{TINTE}" stroke-width="4.5">{A}{B_k}</g>' + r(x, 6, 222, 158, "none", 12, 4.6)
        b += txt(x + 56, 90, "A", 22) + txt(x + 166, 90, "B", 22) + txt(x + 111, 198, t, 23)
    return b


@teil("schnittstelle", 720, 232)
def _():
    """Ein Datenbestand, viele Programme"""
    b = regal(18, 210, 150, 176, 4, 3, ["A–F", "G–L", "M–R", "S–Z"] + [""] * 8) + kopf("debbie", 236, 128, 128)
    for i, (t, f) in enumerate(
        (("Tabelle (.xlsx)", "#dff3d6"), ("Text (.csv)", "#fff3c4"), ("Serienbrief", "#dcebf7"))
    ):
        y_ = 42 + i * 74
        b += L(f"M306 122C360 122 372 {y_} 424 {y_}", 6, FADEN_ROT) + P(
            f"M420 {y_ - 10}L440 {y_}L420 {y_ + 10}Z", FADEN_ROT, 0
        )
        b += r(446, y_ - 29, 256, 58, f, 11, 4.4) + txt(594, y_ + 8, t, 21)
    b += (
        zelle_(460, 22, 46, 40, 3, 4)
        + Gr(
            "translate(460 92) scale(.46)",
            P("M10 0H62L82 20V94H10Z", "#fff", 7) + L("M22 34H70M22 50H70M22 66H56", 6, "#5b7f92"),
        )
        + brief(484, 190, 0.84, "#fff")
    )
    return b


@teil("strecke", 760, 420)
def _():
    """Karte: München, die S6, der Starnberger See mit der Roseninsel. Vereinfacht, nicht maßstäblich"""
    b = f'<rect width="760" height="420" fill="#dff0cf"/>'
    b += "".join(
        baum(a, c, 0.42)
        for a, c in (
            (300, 250),
            (336, 276),
            (270, 292),
            (420, 330),
            (460, 352),
            (520, 320),
            (240, 70),
            (200, 96),
            (600, 356),
            (660, 330),
            (380, 92),
            (350, 70),
        )
    )
    b += P("M24 300C30 268 92 262 122 282C152 306 146 356 150 424H10C16 380 18 340 24 300Z", "#8fd0ea", 4.6) + "".join(
        L(f"M{a} {c}q8 -6 16 0t16 0", 2.8, "#fff") for a, c in ((44, 384), (88, 400), (44, 318))
    )
    b += (
        P("M62 336C74 322 104 324 110 338C104 352 72 352 62 336Z", "#86c36a", 3.8)
        + rose(80, 330, 0.34)
        + rose(94, 332, 0.34, "#f7a8b0")
    )
    b += txt(84, 412, "Starnberger See", 13.5, "#1d5f8a")
    # Isar und Stadt
    b += L("M742 30C712 90 752 150 716 210C690 260 730 320 700 424", 19, "#8fd0ea")
    for a, c, h_ in (
        (560, 96, 40),
        (592, 84, 54),
        (626, 100, 38),
        (662, 90, 48),
        (560, 196, 42),
        (596, 206, 34),
        (668, 204, 44),
    ):
        b += r(a, c + 54 - h_, 28, h_, ("#f3d9b0", "#e9c8a2", "#f6e3c4")[a % 3], 1, 3) + P(
            f"M{a - 3} {c + 54 - h_}L{a + 14} {c + 42 - h_}L{a + 31} {c + 54 - h_}Z", "#c2694c", 3
        )
    b += frauenkirche(700, 128, 0.44)
    d = "M640 168L548 168C510 168 500 176 470 176L372 180C330 184 312 196 290 204L214 226C186 234 176 244 166 256"
    b += L(d, 15, TINTE) + L(d, 8, "#3aa01e") + r(404, 190, 44, 26, "#3aa01e", 7, 3.6) + txt(426, 209, "S6", 17, "#fff")
    return (
        b
        + L("M166 262C158 276 150 284 142 292", 5, "#8a5a33", 'stroke-dasharray="3 9"')
        + L("M134 300L112 326", 5, "#fff", 'stroke-dasharray="3 9"')
    )


@teil("kopf-gustl-schatten", 120, 120)
def _():
    return Gr("translate(66 112) scale(.49)", gustl(0, 0, schatten=True))


@teil("gustl-weg", 720, 300)
def _():
    """Der leere Platz im Giebel, daneben der Zettel"""
    b = f'<rect width="720" height="300" fill="#23324a"/>' + "".join(
        ci(a, c, 2, "#ffe98a", 0)
        for a, c in ((40, 40), (120, 90), (200, 30), (560, 50), (640, 100), (690, 36), (500, 24))
    )
    return (
        b
        + Gr("translate(250 560) scale(2.1)", turm_(0, 0))
        + Gr(
            "translate(560 190) rotate(5)",
            r(-104, -74, 208, 148, "#fffdf0", 2, 5)
            + txt(0, -20, "Bin mal kurz weg.", 21)
            + txt(0, 12, "Nicht wecken.", 21)
            + txt(54, 50, "G.", 26)
            + Gr("translate(-62 42) scale(.9)", L("M0 16V-4M0 -4L-12 -18M0 -4L0 -22M0 -4L12 -18", 5)),
        )
    )


@teil("gustl-kraeht", 720, 330)
def _():
    """Samstag, 12 Uhr: Er ist wieder da"""
    b = (
        f'<rect width="720" height="330" fill="{HIMMEL}"/>'
        + ci(620, 62, 34, "#ffe98a", 0)
        + Gr("translate(250 560) scale(2.1)", turm_(0, 0).replace(txt(0, -166, "?", 34, GOLDF), ""))
        + P("M196 238H304V246H196Z", GOLDF_D, 0)
    )
    b += Gr("translate(244 238) scale(.62)", gustl(0, 0, kraeht=True))
    b += konfetti(46, 20, 20, 700, 230, 5)
    b += blase_(452, 82, 206, 66, txt(0, 13, "KIKERIKI!", 34, "#a5140d"), (-118, -8))
    for a, w, q in ((462, "abe", 104), (560, "else", 84), (640, "bea", 96), (38, "soeren", 124), (122, "phil", 92)):
        b += kopf(w, a, 330 - q / 2 + 6, q)
    return b


# ================= Ermittlungswand =================
def korkwand(b_, h_, saat):
    z = random.Random(saat)
    o = f'<rect width="{b_}" height="{h_}" fill="{KORK}"/>'
    o += "".join(
        f'<circle cx="{z.uniform(16, b_ - 16):.0f}" cy="{z.uniform(16, h_ - 16):.0f}" r="{z.uniform(1.2, 3.4):.1f}" fill="{z.choice((KORK_D, "#c99a5b", "#e7bf86"))}"/>'
        for _ in range(int(b_ * h_ / 1500))
    )
    return (
        o
        + f'<rect x="7" y="7" width="{b_ - 14}" height="{h_ - 14}" fill="none" stroke="#7c4a26" stroke-width="16"/><rect x="15" y="15" width="{b_ - 30}" height="{h_ - 30}" fill="none" stroke="{TINTE}" stroke-width="3"/><rect x="1.5" y="1.5" width="{b_ - 3}" height="{h_ - 3}" fill="none" stroke="{TINTE}" stroke-width="3"/>'
    )


@teil("wand", 1000, 590)
def _():
    return korkwand(1000, 590, 3) + Gr(
        "translate(500 50) rotate(-1)", r(-128, -25, 256, 50, "#fffdf0", 3, 4) + txt(0, 11, "Der Fall Gustl", 30)
    )


@teil("wand-hoch", 500, 760)
def _():
    return korkwand(500, 760, 4) + Gr(
        "translate(250 48) rotate(-1)", r(-112, -22, 224, 44, "#fffdf0", 3, 4) + txt(0, 10, "Der Fall Gustl", 26)
    )


def foto(innen_, f="#9fd6ee", b_=118, h_=104):
    """Sofortbild mit weißem Rand, Mitte im Ursprung"""
    return (
        r(-b_ / 2, -h_ / 2, b_, h_, "#fff", 3, 4)
        + f'<svg x="{-b_ / 2 + 8}" y="{-h_ / 2 + 8}" width="{b_ - 16}" height="{h_ - 28}" viewBox="0 0 {b_ - 16} {h_ - 28}"><rect width="100%" height="100%" fill="{f}"/>{innen_}</svg>'
        + r(-b_ / 2 + 8, -h_ / 2 + 8, b_ - 16, h_ - 28, "none", 1, 3)
    )


FUNDE = [
    lambda: foto(Gr("translate(54 74) scale(.34)", gustl(0, 0, schatten=True)), "#33566e")
    + txt(0, 46, "VERMISST", 13, "#a5140d"),
    lambda: r(-46, -50, 92, 100, "#fff", 2, 4)
    + P("M-46 -50H46V-26H-46Z", "#ffe79a", 4)
    + txt(0, -33, "HINWEIS", 14)
    + "".join(txt(0, -8 + i * 18, t, 13) for i, t in enumerate(("Nr", "Tag", "Ort")))
    + L("M-9 -4H9", 2.2),
    lambda: Gr("translate(-8 -22) rotate(-24) scale(1.5)", schluessel_(0, 1)),
    lambda: r(-38, -52, 76, 104, "#e8f4fa", 6, 4) + P("M-38 -52H38V-38H-38Z", "#5b8fb9", 3.4) + feder(0, 6, 0.9, 14),
    lambda: r(-50, -46, 100, 92, "#fff", 2, 4)
    + txt(0, -28, "Formular 7b", 12)
    + "".join(r(-40, -18 + i * 20, 80, 13, "#f1f5f7", 2, 2.4) for i in range(3))
    + Gr(
        "translate(20 20) rotate(-14)", ell(0, 0, 32, 15, "none", 3.4, "#a5140d") + txt(0, 5, "GESEHEN", 9.5, "#a5140d")
    ),
    lambda: foto(
        r(30, 6, 42, 72, "#7c4a26", 2, 3.4)
        + P("M72 6L92 0V84L72 78Z", "#a8683a", 3.4)
        + ci(80, 42, 3, "#ffd21f", 2)
        + r(34, 10, 36, 66, "#1c2431", 0, 0),
        "#cbbd9a",
    )
    + txt(0, 46, "von innen!", 12),
    lambda: ci(0, 0, 44, "#fff", 5)
    + "".join(
        L(
            f"M{math.sin(i * math.pi / 6) * 36:.1f} {-math.cos(i * math.pi / 6) * 36:.1f}L{math.sin(i * math.pi / 6) * 30:.1f} {-math.cos(i * math.pi / 6) * 30:.1f}",
            3.4,
        )
        for i in range(12)
    )
    + L("M0 0L17 13", 6)
    + L("M0 0L-29 16", 4.4)
    + ci(0, 0, 4.4, TINTE, 0),
    lambda: Gr(
        "rotate(3)",
        r(-56, -34, 112, 68, "#e9c58f", 3, 4)
        + r(-44, -22, 88, 44, "#fff", 2, 3)
        + txt(0, -3, "G. Ockel", 16)
        + txt(0, 14, "Roseninsel", 11),
    ),
    lambda: foto(Gr("translate(46 84) scale(.46)", else_(0, 0, arme=("weg", "weg"), haelt=("", ""))), "#cfe8d0")
    + Gr("translate(0 46) rotate(-4)", r(-50, -11, 100, 21, "#3aa01e", 3, 3) + txt(0, 5, "UNSCHULDIG", 12.5, "#fff")),
    lambda: r(-60, -40, 120, 80, "#e7f4df", 2, 4)
    + P("M-58 10C-44 -4 -30 6 -32 38H-58Z", "#8fd0ea", 0)
    + L("M44 -24L14 -18L-12 2L-30 10", 5.4, "#3aa01e")
    + "".join(ci(a, c, 5, "#fff", 3) for a, c in ((44, -24), (14, -18), (-12, 2), (-30, 10)))
    + L("M-46 20L-38 28M-38 20L-46 28", 4.4, "#a5140d"),
    lambda: Gr(
        "rotate(-4)",
        P("M-54 -28H54V-8A8 8 0 0 0 54 8V28H-54V8A8 8 0 0 0 -54 -8Z", "#cfe8ff", 4)
        + txt(0, -6, "FÄHRE", 17)
        + txt(0, 14, "hin, nicht zurück", 9.6),
    ),
    lambda: zeitung(0, 0, 0.96, -3),
    lambda: Gr(
        "rotate(4)",
        r(-54, -36, 108, 72, "#fff", 3, 4)
        + L("M-52 -34L0 8L52 -34", 4)
        + Gr("translate(36 20)", ci(0, 0, 12, "#a5140d", 3) + txt(0, 5, "F", 13, "#fff")),
    ),
    lambda: foto(
        Gr("translate(46 82) scale(.4)", gustl(0, 0, schlaeft=True)) + rose(14, 56, 0.5) + rose(88, 58, 0.5, "#f7a8b0"),
        "#a9d977",
    )
    + txt(0, 46, "gefunden!", 13, "#1f6b0f"),
]
# Kleine Fundstücke rücken nach oben, damit die Nadel auch wirklich drinsteckt
HOCH = {3: 9, 8: 20, 10: 8, 11: 20, 13: 18}
for _i, _f in enumerate(FUNDE, 1):
    TEILE[f"fund-{_i}"] = (
        (lambda f, y: lambda: Gr(f"translate(70 {y})", f()) + nadel(70, 11))(_f, 64 - HOCH.get(_i, 0)),
        140,
        126,
    )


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

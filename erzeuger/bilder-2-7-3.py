"""Bilder für Modul 2.7.3 (Sitz, Platz, KI!): Roboterdackel Kilian und die Hundeschule an der Isar, Titelbilder, Übersicht,
Bilder in den Stunden.

Aufruf im Ordner der Webseite: python3 erzeuger/bilder-2-7-3.py                   alles
                               python3 erzeuger/bilder-2-7-3.py i273-3 kilian     nur diese Bilder

Ergebnis:
  bilder/informatik/i273.svg, i273-1.svg …   Titelbilder der Kacheln
  bilder/hunde/*.svg                         Hundeplatz für die Übersicht, Bilder in den Stunden
  bilder/hunde/kopf-….svg                    Gesichter für die Spiele und das KI-Labor
  bilder/figuren/kilian.svg, bello.svg …     die Figuren einzeln

Die Bausteine kommen aus bilder-2-3-1.py und den Dateien, die dort geladen werden. Kurze Namen:
P Pfad, L Linie, ci Kreis, ell Ellipse, r Rechteck, txt Text, Gr Gruppe, an(x, y, k, …) an eine Stelle setzen.
Alle Figuren stehen mit der Mitte ihrer Füße auf dem Punkt (x, y), k ist der Maßstab.

Die Namen sind Wortspiele: Kilian (KI), Bello Nung (Belohnung), Dr. Inge Ferenz (Inferenz), Al Gorithmus (Algorithmus),
Lea Bel (Label), Astrid Zweig (Ast und Zweig), August Wendig (auswendig), Tobias (Bias), Klaus Ter (Cluster),
der neue Ron (Neuron), Gepetta (GPT), Madame Chat (Chat, auf Französisch Katze).
"""

# ruff: noqa: F821 (viele Namen kommen erst beim Laden der anderen Dateien dazu)
import importlib.util
import json
import math
import random
import subprocess
import sys
from pathlib import Path

_dazu273 = sys.argv[1:]
sys.argv = ["x", "nichts"]
_s = importlib.util.spec_from_file_location("abe231", Path(__file__).with_name("bilder-2-3-1.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("__")})
sys.argv = ["x"] + _dazu273
nur = _dazu273
ORDNER = Path("bilder/hunde")
TITEL, TEILE, FIGUREN = {}, {}, {}

titel = lambda name: merke(TITEL, name)
teil = lambda name, b=520, h=420: merke(TEILE, name, b, h)
figur = lambda name, *k: merke(FIGUREN, name, *k)

GRUEN, BLAU, ROT = "#3aa01e", "#1d7ca1", "#a5140d"  # Farben der Schule
BLECH, BLECH_D, BLECH_H = "#c9d6de", "#8fa3b0", "#eef4f7"
LICHT = "#58e0ff"


# ================= Kilian, der Roboterdackel =================
def augenlicht(x, y, art="auf", k=1, abstand=15):
    """Die Augen leuchten auf einem dunklen Schirm"""
    o = ""
    for s in (-1, 1):
        cx = s * abstand
        o += {
            "auf": ci(cx, 0, 7.5, LICHT, 0) + ci(cx - 2.4, -2.6, 2.4, "#fff", 0),
            "froh": L(f"M{cx - 7.5} 4Q{cx} -9 {cx + 7.5} 4", 5, LICHT),
            "zu": L(f"M{cx - 7} 1H{cx + 7}", 4.6, LICHT),
            "frage": txt(cx, 8, "?", 22, LICHT),
            "herz": P(f"M{cx} 8C{cx - 12} -1 {cx - 7} -9 {cx} -3C{cx + 7} -9 {cx + 12} -1 {cx} 8Z", "#ff6b81", 0),
            "stern": P(
                "M"
                + "L".join(
                    f"{cx + (8.6 if i % 2 == 0 else 3.8) * math.sin(math.pi * i / 5):.1f} {-(8.6 if i % 2 == 0 else 3.8) * math.cos(math.pi * i / 5):.1f}"
                    for i in range(10)
                )
                + "Z",
                "#ffd21f",
                0,
            ),
            "x": L(f"M{cx - 6} -6L{cx + 6} 6M{cx + 6} -6L{cx - 6} 6", 4.6, "#ff6b5e"),
        }[art]
    return Gr(f"translate({x} {y}) scale({k})", o)


def kilian_kopf(augen_="auf", nase="#ff4b3e", ohr=0, mund="froh"):
    """Kopf von vorn, Mitte bei (0, 0), etwa 100 breit"""
    o = L("M0 -40V-56", 5, TINTE) + ci(0, -60, 6.5, "#ffd21f", 3.6)
    for s in (-1, 1):
        o += Gr(
            f"translate({s * 36} -26) rotate({s * (-8 - ohr)})",
            r(-11, -4, 22, 56, BLECH_D, 10, 4.6) + ci(0, 4, 4, BLECH_H, 2.6) + L("M-5 40H5", 3, TINTE),
        )
    o += P("M-37 -20C-37 -37 -24 -43 0 -43C24 -43 37 -37 37 -20V10C37 32 22 43 0 43C-22 43 -37 32 -37 10Z", BLECH, 5)
    o += P("M-30 -24C-30 -33 -20 -36 0 -36C20 -36 30 -33 30 -24V-6C30 3 22 6 0 6C-22 6 -30 3 -30 -6Z", "#14262f", 4)
    o += augenlicht(0, -15, augen_, 0.98)
    # Schnauze mit Lautsprecher, die Nase ist eine Lampe
    o += P("M-20 12C-20 7 -12 6 0 6C12 6 20 7 20 12V24C20 36 11 41 0 41C-11 41 -20 36 -20 24Z", BLECH_H, 3.8)
    o += ell(0, 13, 8, 6, nase, 3.6) + ci(-2.6, 11, 1.9, "#fff", 0)
    o += (
        L("M-10 25Q-5 31 0 25Q5 31 10 25", 3.2)
        if mund == "froh"
        else (
            r(-8, 24, 16, 9, "#14262f", 3, 2.6) + L("M-4 24V33M0 24V33M4 24V33", 1.6, BLECH_H)
            if mund == "bellt"
            else L("M-8 29H8", 3.2)
        )
    )
    return o


def kilian(
    x,
    y,
    k=1,
    augen_="auf",
    nase="#ff4b3e",
    schwanz=0,
    mund="froh",
    sitzt=False,
    ohr=0,
    vorn="",
    spiegel=False,
    hinten="",
    beine=(0, 0, 0, 0),
    kopfw=0,
):
    """Von der Seite, schaut nach rechts, den Kopf zu uns gedreht. Etwa 210 lang und 130 hoch"""
    bein = lambda bx, w, hell: Gr(  # noqa: E731
        f"translate({bx} -42) rotate({w})",
        r(-9, -4, 18, 30, BLECH if hell else BLECH_D, 7, 4.4)
        + ci(0, 2, 3.4, BLECH_H, 2.4)
        + P("M-13 42V34C-13 27 -7 24 1 24H9C15 24 18 29 18 34V42Z", "#39474f", 4.2),
    )
    o = hinten
    # Schwanz: eine Feder mit Lämpchen
    o += Gr(
        f"translate(-84 -72) rotate({schwanz})",
        L("M0 0C-8 -6 -2 -12 -11 -16C-20 -20 -12 -26 -21 -30C-30 -34 -23 -41 -32 -45", 10, TINTE)
        + L("M0 0C-8 -6 -2 -12 -11 -16C-20 -20 -12 -26 -21 -30C-30 -34 -23 -41 -32 -45", 4.4, BLECH_H)
        + ci(-33, -49, 7, "#ffd21f", 3.8),
    )
    K = bein(-52, beine[0], False) + bein(44, beine[1], False)
    # Langer Körper aus drei Blechtrommeln in den Schulfarben
    K += r(-88, -92, 166, 52, BLECH, 24, 5)
    K += P("M-34 -92V-40H-46V-92Z", GRUEN, 0) + P("M2 -92V-40H-10V-92Z", BLAU, 0) + P("M38 -92V-40H26V-92Z", ROT, 0)
    K += L("M-46 -90V-42M-34 -90V-42M-10 -90V-42M2 -90V-42M26 -90V-42M38 -90V-42", 2.6, TINTE)
    K += r(-88, -92, 166, 52, "none", 24, 5)
    K += L("M-76 -80C-60 -85 -50 -85 -50 -85", 4, "#fff") + "".join(
        ci(a, -50, 2.6, BLECH_D, 1.8) for a in (-72, -60, 54)
    )
    K += bein(-68, beine[2], True) + bein(60, beine[3], True)
    o += Gr("rotate(-24 -70 -20)", K) if sitzt else K
    hx, hy = (84, -128) if sitzt else (82, -102)
    # Halsband
    o += Gr(f"translate({hx - 10} {hy + 26}) rotate(28)", r(-13, -9, 30, 15, "#ffd21f", 6, 4))
    o += Gr(f"translate({hx} {hy}) rotate({kopfw}) scale(.86)", kilian_kopf(augen_, nase, ohr, mund))
    return an(x, y, k, o + vorn, spiegel)


# ================= Aufrecht stehende Hunde =================
def hund_(
    x, y, k, kopf_, fell, kleid, arme, haelt, schwanz="", vorn="", spiegel=False, kopfw=0, pfote=None, aermel=None
):
    """Körper mit Kleidung, darüber der Kopf (Hals bei (0, -116)). kleid: fertig gezeichnet oder eine Farbe"""
    pfote = pfote or fell
    o = schwanz + ell(-20, -6, 19, 10, pfote, 4.4) + ell(20, -6, 19, 10, pfote, 4.4)
    if kleid.startswith("#"):
        kleid = P("M-44 -12C-48 -60 -40 -110 0 -114C40 -110 48 -60 44 -12C20 -6 -20 -6 -44 -12Z", kleid, 5)
    o += kleid
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 36, -96, aermel or fell, pfote, h)
    return an(x, y, k, o + Gr(f"rotate({kopfw} 0 -118)", kopf_) + vorn, spiegel)


RUMPF = "M-44 -12C-48 -60 -40 -110 0 -114C40 -110 48 -60 44 -12C20 -6 -20 -6 -44 -12Z"
rumpf = lambda f: P(RUMPF, f, 5)


def nase_(y=-150, g=1, f="#1c100a"):
    return Gr(
        f"translate(0 {y}) scale({g})",
        P("M-11 0C-9 -9 9 -9 11 0C10 8 4 11 0 11C-4 11 -10 8 -11 0Z", f, 3)
        + '<path d="M-5 -1A6 4 0 0 1 2 -3" fill="none" stroke="#fff" stroke-width="2.6"/>'
        + L("M0 11V17", 3),
    )


lefzen = lambda y=-131: L(f"M-12 {y}Q-6 {y + 7} 0 {y - 1}Q6 {y + 7} 12 {y}", 3.4, "#1c100a")


def maul(mund, y=-131):
    return lefzen(y) if mund == "froh" else Gr(f"translate(0 {y})", mund_(0, 0, mund, 0.85))


# ---------- Bello Nung, der Bernhardiner mit dem Leckerli-Fass ----------
BERN, BERN_D = "#b5652b", "#7d3f18"


def leckerli(x=0, y=0, k=1, f="#f08a1d", w=0):
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        P(
            "M-10 -5H10C9 -10 13 -13 17 -11C20 -9 20 -6 18 -4C22 -4 24 0 22 3C20 7 15 6 12 4C12 8 8 11 4 8L4 5H-4L-4 8C-8 11 -12 8 -12 4C-15 6 -20 7 -22 3C-24 0 -22 -4 -18 -4C-20 -6 -20 -9 -17 -11C-13 -13 -9 -10 -10 -5Z",
            f,
            3.2,
        ),
    )


def fass(x=0, y=0, k=1):
    o = P("M-22 -13C-25 -5 -25 5 -22 13H22C25 5 25 -5 22 -13Z", "#c98544", 4.2)
    o += L("M-13 -13V13M13 -13V13", 4.6, "#6b4a33") + leckerli(0, 0, 0.42, "#fff3d6")
    return Gr(f"translate({x} {y}) scale({k})", o)


def bello(
    x,
    y,
    k=1,
    arme=("huefte", "haelt"),
    haelt=("", None),
    blick=(0, 0),
    mund="offen",
    augen_="auf",
    vorn="",
    spiegel=False,
    kopfw=0,
):
    haelt = (haelt[0], leckerli(0, -14, 1.1, w=-20) if haelt[1] is None else haelt[1])
    schwanz = L("M30 -36C60 -40 74 -58 66 -80", 19, TINTE) + L("M30 -36C60 -40 74 -58 66 -80", 11, BERN)
    kl = rumpf("#fdf6ea") + P(
        "M-44 -12C-48 -60 -42 -100 -18 -111C-26 -76 -28 -40 -22 -9C-32 -9 -40 -11 -44 -12Z", BERN, 0
    )
    kl += P("M44 -12C48 -60 42 -100 18 -111C26 -76 28 -40 22 -9C32 -9 40 -11 44 -12Z", BERN, 0) + P(RUMPF, "none", 5)
    K = P("M-36 -190C-58 -192 -64 -158 -56 -136C-46 -130 -36 -140 -33 -156Z", BERN_D, 4.6)
    K += P("M36 -190C58 -192 64 -158 56 -136C46 -130 36 -140 33 -156Z", BERN_D, 4.6)
    K += P(
        "M-44 -158C-46 -192 -26 -206 0 -206C26 -206 46 -192 44 -158C44 -128 28 -112 0 -112C-28 -112 -44 -128 -44 -158Z",
        "#fdf6ea",
        5,
    )
    K += P("M-41 -152C-46 -190 -28 -203 -9 -203C-6 -184 -9 -160 -20 -148C-28 -143 -36 -145 -41 -152Z", BERN, 0)
    K += P("M41 -152C46 -190 28 -203 9 -203C6 -184 9 -160 20 -148C28 -143 36 -145 41 -152Z", BERN, 0)
    K += P(
        "M-44 -158C-46 -192 -26 -206 0 -206C26 -206 46 -192 44 -158C44 -128 28 -112 0 -112C-28 -112 -44 -128 -44 -158Z",
        "none",
        5,
    )
    K += augen(0, -168, 12, 13.5, blick, augen_, BERN, 20, 6.4, wimpern=False)
    # Lefzen hängen über das Kinn
    K += P(
        "M0 -150C-14 -156 -32 -148 -32 -130C-32 -116 -20 -108 -9 -113C-5 -115 -2 -119 0 -122C2 -119 5 -115 9 -113C20 -108 32 -116 32 -130C32 -148 14 -156 0 -150Z",
        "#fff",
        3.8,
    )
    K += nase_(-147, 1.1) + (P("M-7 -119C-8 -106 8 -106 7 -119Z", "#f2798a", 3) if mund == "offen" else "")
    hals = L("M-30 -109Q0 -94 30 -109", 9, TINTE) + L("M-30 -109Q0 -94 30 -109", 4, ROT) + fass(0, -88, 1.04)
    return hund_(x, y, k, K, "#fdf6ea", kl, arme, haelt, schwanz, hals + vorn, spiegel, kopfw, aermel=BERN)


# ---------- Dr. Inge Ferenz, die Dogge ----------
DOG, DOG_D, DOG_H = "#8b9ab3", "#56647d", "#c3ccdb"


def brille_(y, abstand=17, a=15, f="#a5140d"):
    return "".join(
        f'<circle cx="{s * abstand}" cy="{y}" r="{a}" fill="none" stroke="{f}" stroke-width="4"/>' for s in (-1, 1)
    ) + L(f"M{a - abstand} {y - 2}Q0 {y - 7} {abstand - a} {y - 2}", 4, f)


def klemmbrett(w=8, k=1, zeilen=4):
    o = r(-21, -46, 42, 54, "#c98544", 4, 4) + r(-16, -38, 32, 42, "#fff", 2, 2.6) + r(-8, -50, 16, 9, "#9aa9b0", 3, 3)
    o += "".join(L(f"M-10 {-30 + 8 * i}H{(10, 6, 10, 3)[i % 4]}", 2.6, "#7e97a3") for i in range(zeilen))
    return Gr(f"rotate({w}) scale({k})", o)


def inge(
    x,
    y,
    k=1,
    arme=("zeigt", "vor"),
    haelt=("", None),
    blick=(0, 0),
    mund="froh",
    augen_="auf",
    vorn="",
    spiegel=False,
    kopfw=0,
):
    haelt = (haelt[0], klemmbrett() if haelt[1] is None else haelt[1])
    schwanz = L("M30 -38C58 -38 66 -60 76 -74", 13, TINTE) + L("M30 -38C58 -38 66 -60 76 -74", 6, DOG)
    kl = rumpf("#fff") + P("M-15 -112L0 -74L15 -112Z", DOG_H, 3.6) + L("M0 -74V-10", 3, "#9fb4be")
    kl += "".join(ci(7, b, 2.8, "#9fb4be", 0) for b in (-60, -42, -24))
    kl += L("M-16 -110C-20 -84 -12 -74 -4 -70M16 -110C20 -84 12 -74 4 -70", 4, "#2b3a42") + ci(
        0, -64, 8, "#c9d6de", 3.6
    )
    K = P("M-30 -196C-50 -200 -56 -178 -49 -160C-38 -160 -30 -172 -27 -184Z", DOG_D, 4.6)
    K += P("M30 -196C50 -200 56 -178 49 -160C38 -160 30 -172 27 -184Z", DOG_D, 4.6)
    K += P(
        "M-33 -172C-34 -202 -18 -212 0 -212C18 -212 34 -202 33 -172C32 -150 29 -132 26 -122C20 -108 -20 -108 -26 -122C-29 -132 -32 -150 -33 -172Z",
        DOG,
        5,
    )
    K += P(
        "M-23 -140C-23 -154 -12 -160 0 -160C12 -160 23 -154 23 -140C24 -122 14 -111 0 -111C-14 -111 -24 -122 -23 -140Z",
        DOG_H,
        3.6,
    )
    K += augen(0, -176, 11, 12.5, blick, augen_, DOG_H, 16, 6, wimpern=True) + brille_(-176, 16, 14.5)
    K += nase_(-150, 1.1) + maul(mund, -129)
    return hund_(x, y, k, K, DOG, kl, arme, haelt, schwanz, vorn, spiegel, kopfw, aermel="#fff")


# ---------- Professor Al Gorithmus, der Königspudel ----------
PUD, PUD_D, PUD_H = "#5b5f7e", "#3a3d55", "#8b90b5"


def locken(punkte, f=PUD_D, w=4.4):
    """Lockenwolke: erst alle Ränder, dann die Flächen, damit innen keine Linien bleiben"""
    o = "".join(ci(a, b, q + w * 0.7, TINTE, 0) for a, b, q in punkte) + "".join(
        ci(a, b, q - w * 0.3, f, 0) for a, b, q in punkte
    )
    return o + "".join(
        f'<path d="M{a - q * 0.45:.1f} {b - q * 0.1:.1f}A{q * 0.5:.1f} {q * 0.5:.1f} 0 0 1 {a + q * 0.2:.1f} {b - q * 0.45:.1f}" fill="none" stroke="{PUD_H}" stroke-width="2.6"/>'
        for a, b, q in punkte
        if q > 9
    )


def doktorhut(x, y, k=1, w=0, f="#1f2b38"):
    o = P("M-20 -4V9C-20 15 20 15 20 9V-4Z", f, 3.8) + P("M-38 -8L0 -22L38 -8L0 6Z", f, 4)
    o += L("M0 -8C14 -6 26 -2 30 4V16", 3, "#ffd21f") + P("M26 15H34L36 27H24Z", "#ffd21f", 2.6)
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", o)


def zeigestock(w=20, l=78):
    return Gr(f"rotate({w})", L(f"M0 12V-{l}", 8, TINTE) + L(f"M0 12V-{l}", 3.6, "#c98544") + ci(0, -l, 4.4, ROT, 2.8))


def algo(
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
    kopfw=0,
    hut=True,
):
    haelt = (haelt[0], zeigestock() if haelt[1] is None else haelt[1])
    schwanz = (
        L("M30 -36C52 -40 58 -60 60 -74", 9, TINTE)
        + L("M30 -36C52 -40 58 -60 60 -74", 4, PUD)
        + locken([(62, -84, 13)])
    )
    kl = (
        rumpf("#7c2f3e")
        + P("M-15 -112L0 -58L15 -112Z", "#fff", 3.6)
        + "".join(ci(0, b, 3, "#ffd21f", 2) for b in (-50, -34, -18))
    )
    K = P(
        "M-31 -170C-32 -194 -18 -202 0 -202C18 -202 32 -194 31 -170C30 -148 22 -140 20 -126C17 -112 -17 -112 -20 -126C-22 -140 -30 -148 -31 -170Z",
        PUD,
        5,
    )
    K += P(
        "M-16 -140C-16 -152 -8 -157 0 -157C8 -157 16 -152 16 -140C17 -124 10 -113 0 -113C-10 -113 -17 -124 -16 -140Z",
        PUD_H,
        3.4,
    )
    for s in (-1, 1):
        K += locken([(s * 38, -176, 13), (s * 44, -160, 14), (s * 42, -143, 14), (s * 46, -128, 12)])
    K += locken([(-21, -197, 14), (21, -197, 14), (-10, -208, 15), (11, -208, 15), (0, -199, 15)])
    K += augen(0, -172, 11, 12.5, blick, augen_, PUD_H, 15, 6, wimpern=False) + nase_(-149, 0.95) + maul(mund, -130)
    K += '<circle cx="15" cy="-172" r="14.5" fill="none" stroke="#f2b90f" stroke-width="3.8"/>' + L(
        "M28 -166Q34 -146 30 -122", 2.4, "#c98a05"
    )
    if hut:
        K += doktorhut(0, -218, 1, -4)
    fl = P("M0 -106L-20 -116V-95ZM0 -106L20 -116V-95Z", "#ffd21f", 3.8) + ci(0, -106, 5, "#ffd21f", 3.2)
    return hund_(x, y, k, K, PUD, kl, arme, haelt, schwanz, fl + vorn, spiegel, kopfw, aermel="#7c2f3e")


# ---------- Lea Bel, die Beagledame mit den Etiketten ----------
BEA, BEA_D = "#c4772f", "#7a431a"


def etikett(x=0, y=0, t="", f="#ffe98a", k=1, w=0, b=40):
    o = P(f"M{-b / 2} 0L{-b / 2 + 11} -13H{b / 2}V13H{-b / 2 + 11}Z", f, 3.4) + ci(-b / 2 + 11, 0, 3, "#fff", 2.4)
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", o + (txt(6, 5.6, t, 14) if t else ""))


def etikettierer(w=0, k=1):
    o = P("M-9 8L-4 -14H12L8 8Z", "#39474f", 3.8) + P("M-14 -14C-14 -32 4 -38 24 -34L34 -30V-18L16 -14Z", "#e24a3b", 4)
    o += ci(0, -23, 7, "#fff", 3) + P("M34 -30L46 -28V-20L34 -18Z", "#ffe98a", 3)
    return Gr(f"rotate({w}) scale({k})", o)


def lea(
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
    kopfw=0,
):
    haelt = (haelt[0], etikettierer() if haelt[1] is None else haelt[1])
    schwanz = (
        L("M30 -38C50 -44 56 -66 54 -86", 13, TINTE)
        + L("M30 -38C50 -44 56 -66 54 -86", 6, BEA)
        + L("M55 -74L54 -87", 6, "#fff")
    )
    kl = (
        rumpf("#fdf6ea")
        + P("M-30 -96C-14 -88 14 -88 30 -96L36 -12C18 -7 -18 -7 -36 -12Z", "#2f8f6b", 4.4)
        + L("M-26 -96L-30 -110M26 -96L30 -110", 5, "#2f8f6b")
    )
    kl += (
        P("M-20 -52H20V-28C20 -22 -20 -22 -20 -28Z", "#257656", 3.4)
        + etikett(-8, -56, "", k=0.5, w=-70)
        + etikett(8, -57, "", "#bfe3f5", 0.5, -105)
    )
    K = P("M-34 -190C-60 -188 -66 -148 -54 -124C-42 -120 -33 -134 -32 -152Z", BEA_D, 4.6)
    K += P("M34 -190C60 -188 66 -148 54 -124C42 -120 33 -134 32 -152Z", BEA_D, 4.6)
    K += P(
        "M-38 -162C-40 -192 -22 -204 0 -204C22 -204 40 -192 38 -162C36 -130 22 -114 0 -114C-22 -114 -36 -130 -38 -162Z",
        BEA,
        5,
    )
    K += P(
        "M-7 -202C-4 -180 -6 -164 -14 -156C-26 -148 -27 -130 -20 -122C-12 -113 12 -113 20 -122C27 -130 26 -148 14 -156C6 -164 4 -180 7 -202Z",
        "#fdf6ea",
        0,
    )
    K += P(
        "M-38 -162C-40 -192 -22 -204 0 -204C22 -204 40 -192 38 -162C36 -130 22 -114 0 -114C-22 -114 -36 -130 -38 -162Z",
        "none",
        5,
    )
    K += augen(0, -170, 12, 13.5, blick, augen_, BEA, 18, 6.4) + nase_(-150, 1) + maul(mund)
    K += Gr("translate(41 -146) rotate(70)", etikett(0, 0, "", "#ffe98a", 0.62))
    return hund_(x, y, k, K, "#fdf6ea", kl, arme, haelt, schwanz, vorn, spiegel, kopfw, aermel=BEA)


# ---------- Astrid Zweig, die Foxterrierin aus der Baumschule ----------
FOX, FOX_D = "#fffaf0", "#a8622c"


def setzling(k=1, w=0, topf=True):
    o = L("M0 -12C2 -30 -2 -40 0 -62", 8, TINTE) + L("M0 -12C2 -30 -2 -40 0 -62", 3.6, "#7a4a21")
    for a, b, d in ((-16, -38, -40), (16, -46, 40), (-12, -60, -20), (13, -66, 24), (0, -76, 0)):
        o += Gr(f"translate({a} {b}) rotate({d})", P("M0 9C-10 3 -9 -9 0 -14C9 -9 10 3 0 9Z", "#62b53e", 3.2))
    if topf:
        o += P("M-15 -12H15L11 12H-11Z", "#c9683a", 4) + r(-18, -17, 36, 8, "#dd7f4d", 3, 3.4)
    return Gr(f"rotate({w}) scale({k})", o)


def astrid(
    x,
    y,
    k=1,
    arme=("ab", "haelt"),
    haelt=("", None),
    blick=(0, 0),
    mund="froh",
    augen_="auf",
    vorn="",
    spiegel=False,
    kopfw=0,
    hut=True,
):
    haelt = (haelt[0], setzling(0.9) if haelt[1] is None else haelt[1])
    schwanz = L("M30 -40C44 -48 46 -62 46 -74", 12, TINTE) + L("M30 -40C44 -48 46 -62 46 -74", 5.6, FOX)
    kl = (
        rumpf("#e8b54a")
        + P("M-32 -84H32L40 -12C18 -6 -18 -6 -40 -12Z", "#3f7d4f", 4.4)
        + L("M-25 -84L-30 -106M25 -84L30 -106", 6, "#3f7d4f")
    )
    kl += r(-14, -62, 28, 20, "#356a43", 4, 3.2) + ci(-25, -80, 3, "#ffd21f", 2.2) + ci(25, -80, 3, "#ffd21f", 2.2)
    K = P("M-26 -196C-42 -206 -54 -192 -50 -172C-40 -170 -32 -178 -26 -186Z", FOX_D, 4.6)
    K += P("M26 -196C42 -206 54 -192 50 -172C40 -170 32 -178 26 -186Z", FOX_D, 4.6)
    K += P(
        "M-33 -172C-34 -196 -18 -204 0 -204C18 -204 34 -196 33 -172C33 -158 33 -140 35 -124C26 -108 -26 -108 -35 -124C-33 -140 -33 -158 -33 -172Z",
        FOX,
        5,
    )
    K += P("M-31 -170C-32 -194 -18 -202 -5 -202C-3 -184 -6 -164 -16 -157C-24 -155 -30 -160 -31 -170Z", FOX_D, 0)
    K += P(
        "M-33 -172C-34 -196 -18 -204 0 -204C18 -204 34 -196 33 -172C33 -158 33 -140 35 -124C26 -108 -26 -108 -35 -124C-33 -140 -33 -158 -33 -172Z",
        "none",
        5,
    )
    # Eckiger Bart
    K += P(
        "M-25 -142C-20 -152 20 -152 25 -142L31 -126L24 -118L19 -110L11 -115L4 -107L-4 -113L-12 -107L-18 -115L-26 -113L-31 -126Z",
        "#efe3cb",
        3.8,
    )
    K += augen(0, -170, 11.5, 13, blick, augen_, "#efe3cb", 16, 6.2) + nase_(-149, 1) + maul(mund, -129)
    if hut:
        K += P("M-26 -194C-26 -220 26 -220 26 -194Z", "#f2cf73", 4.4) + P("M-26 -199H26V-191H-26Z", ROT, 3)
        K += P("M-60 -184C-40 -200 40 -200 60 -184C44 -176 -44 -176 -60 -184Z", "#f2cf73", 4.6)
    return hund_(x, y, k, K, FOX, kl, arme, haelt, schwanz, vorn, spiegel, kopfw, aermel="#e8b54a")


# ---------- August Wendig, der Mops, der alles auswendig lernt ----------
MOPS, MOPS_D = "#e8c48f", "#4b3a34"


def waelzer(w=0, k=1, t="A–Z", f="#1d7ca1"):
    o = (
        r(-24, -58, 48, 62, f, 4, 4.4)
        + P("M-24 -4H24V6H-20C-26 6 -26 -4 -24 -4Z", "#fff", 3.6)
        + r(-15, -48, 30, 18, "#fff3c4", 2, 2.8)
    )
    return Gr(f"rotate({w}) scale({k})", o + txt(0, -34.500, t, 13))


def august(
    x,
    y,
    k=1,
    arme=("huefte", "vor"),
    haelt=("", None),
    blick=(0, 0),
    mund="schief",
    augen_="auf",
    vorn="",
    spiegel=False,
    kopfw=0,
):
    haelt = (haelt[0], waelzer() if haelt[1] is None else haelt[1])
    schwanz = L("M34 -40C52 -46 60 -36 54 -28C48 -22 42 -32 50 -38", 11, TINTE) + L(
        "M34 -40C52 -46 60 -36 54 -28C48 -22 42 -32 50 -38", 5, MOPS
    )
    kl = P("M-50 -12C-56 -60 -46 -108 0 -112C46 -108 56 -60 50 -12C22 -5 -22 -5 -50 -12Z", "#5a7fb8", 5)
    kl += (
        P("M-14 -110L0 -84L14 -110Z", "#fff", 3.4)
        + P("M-5 -92L0 -84L5 -92L8 -54L0 -44L-8 -54Z", ROT, 3.2)
        + L("M-46 -62C-20 -56 20 -56 46 -62M-50 -38C-20 -30 20 -30 50 -38", 4, "#fff")
    )
    K = P("M-34 -194C-56 -196 -58 -170 -50 -158C-40 -160 -32 -172 -30 -180Z", MOPS_D, 4.4)
    K += P("M34 -194C56 -196 58 -170 50 -158C40 -160 32 -172 30 -180Z", MOPS_D, 4.4)
    K += P(
        "M-47 -156C-50 -190 -28 -203 0 -203C28 -203 50 -190 47 -156C45 -126 28 -112 0 -112C-28 -112 -45 -126 -47 -156Z",
        MOPS,
        5,
    )
    K += L("M-14 -196Q0 -188 14 -196M-10 -187Q0 -181 10 -187", 3, "#b98f5c")
    K += P(
        "M-28 -138C-28 -155 -14 -160 0 -160C14 -160 28 -155 28 -138C28 -122 14 -114 0 -114C-14 -114 -28 -122 -28 -138Z",
        MOPS_D,
        3.6,
    )
    K += augen(0, -168, 14, 14.5, blick, augen_, MOPS, 24, 7.4, wimpern=False) + nase_(-151, 0.95, "#0f0a08")
    K += L("M-14 -129Q-7 -135 0 -134Q7 -135 14 -129", 3.4, "#0f0a08") if mund == "schief" else maul(mund, -131)
    return hund_(x, y, k, K, MOPS, kl, arme, haelt, schwanz, vorn, spiegel, kopfw, aermel="#5a7fb8")


# ---------- Tobias, der Husky ----------
HUS, HUS_D = "#7f8c98", "#4d5964"


def tobias(
    x,
    y,
    k=1,
    arme=("huefte", "winkt"),
    haelt=("", ""),
    blick=(0, 0),
    mund="froh",
    augen_="auf",
    vorn="",
    spiegel=False,
    kopfw=0,
):
    schwanz = P("M32 -34C62 -30 84 -58 66 -92C58 -98 46 -84 50 -70C52 -58 40 -50 30 -52Z", HUS, 4.8) + P(
        "M66 -92C58 -98 48 -86 50 -74C58 -72 68 -80 66 -92Z", "#fff", 3.4
    )
    kl = (
        rumpf("#fff")
        + P(
            "M-44 -12C-48 -60 -42 -100 -18 -111C-30 -76 -32 -40 -26 -9ZM44 -12C48 -60 42 -100 18 -111C30 -76 32 -40 26 -9Z",
            HUS,
            0,
        )
        + P(RUMPF, "none", 5)
    )
    K = P("M-36 -176L-38 -216L-8 -198Z", HUS_D, 5) + P("M36 -176L38 -216L8 -198Z", HUS_D, 5)
    K += P("M-31 -190L-33 -205L-20 -197Z", "#f2b6b0", 0) + P("M31 -190L33 -205L20 -197Z", "#f2b6b0", 0)
    K += P(
        "M-40 -160C-42 -190 -24 -202 0 -202C24 -202 42 -190 40 -160C39 -140 30 -122 0 -112C-30 -122 -39 -140 -40 -160Z",
        "#fff",
        5,
    )
    K += P(
        "M0 -201C24 -201 41 -190 39 -158C32 -166 26 -182 10 -182C4 -182 2 -172 0 -164C-2 -172 -4 -182 -10 -182C-26 -182 -32 -166 -39 -158C-41 -190 -24 -201 0 -201Z",
        HUS_D,
        0,
    )
    K += P(
        "M-40 -160C-42 -190 -24 -202 0 -202C24 -202 42 -190 40 -160C39 -140 30 -122 0 -112C-30 -122 -39 -140 -40 -160Z",
        "none",
        5,
    )
    K += augen(0, -165, 11, 12.5, blick, augen_, HUS, 17, 0, wimpern=False)
    if augen_ != "zu":
        for s in (-1, 1):
            K += (
                ci(s * 17 + blick[0] * 4.5, -164 + blick[1] * 5, 6.8, "#4db6e8", 2.4)
                + ci(s * 17 + blick[0] * 4.5, -164 + blick[1] * 5, 3, "#0b1a22", 0)
                + ci(s * 17 - 2 + blick[0] * 4.5, -166.500 + blick[1] * 5, 1.8, "#fff", 0)
            )
    K += nase_(-144, 1) + maul(mund, -125)
    schal = (
        P("M-34 -118C-18 -104 18 -104 34 -118L32 -100C16 -90 -16 -90 -32 -100Z", "#d8402f", 4.4)
        + P("M12 -98L26 -100L30 -60H14Z", "#d8402f", 4.2)
        + L("M14 -72H29M-20 -109L-17 -96M2 -106V-93", 4, "#fff")
    )
    return hund_(x, y, k, K, "#fff", kl, arme, haelt, schwanz, schal + vorn, spiegel, kopfw, aermel=HUS)


# ---------- Klaus Ter, der Schäferhund ----------
SCHAEF, SCHAEF_D = "#cf9250", "#3b2d26"


def hirtenstab(w=6, l=118):
    d = f"M0 {l * 0.5:.0f}V-{l * 0.55:.0f}C0 -{l * 0.82:.0f} 26 -{l * 0.82:.0f} 24 -{l * 0.58:.0f}"
    return Gr(f"rotate({w})", L(d, 10, TINTE) + L(d, 4.6, "#a8743f"))


def klaus(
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
    kopfw=0,
    hut=True,
):
    haelt = (haelt[0], hirtenstab() if haelt[1] is None else haelt[1])
    schwanz = P("M32 -30C60 -26 78 -46 78 -74C64 -70 50 -56 30 -50Z", SCHAEF_D, 4.8)
    kl = P("M-48 -12C-54 -62 -44 -110 0 -116C44 -110 54 -62 48 -12C22 -5 -22 -5 -48 -12Z", "#4f6b3d", 5) + L(
        "M0 -112V-8", 3.4, "#384d2b"
    )
    kl += P("M-22 -112L0 -90L22 -112L14 -120H-14Z", "#dfe8d3", 3.6) + "".join(
        ci(a, b, 3, "#d9a21b", 2) for a in (-8, 8) for b in (-74, -50, -26)
    )
    K = P("M-34 -174C-44 -196 -46 -214 -40 -226C-26 -220 -14 -208 -10 -196Z", SCHAEF_D, 5) + P(
        "M34 -174C44 -196 46 -214 40 -226C26 -220 14 -208 10 -196Z", SCHAEF_D, 5
    )
    K += P("M-31 -190C-35 -200 -36 -208 -34 -214C-26 -210 -20 -204 -17 -198Z", "#e6b98c", 0) + P(
        "M31 -190C35 -200 36 -208 34 -214C26 -210 20 -204 17 -198Z", "#e6b98c", 0
    )
    K += P(
        "M-37 -164C-38 -192 -20 -202 0 -202C20 -202 38 -192 37 -164C35 -146 26 -138 24 -126C18 -110 -18 -110 -24 -126C-26 -138 -35 -146 -37 -164Z",
        SCHAEF,
        5,
    )
    K += P(
        "M-10 -201C-14 -184 -10 -172 -8 -160C-22 -154 -24 -138 -22 -126C-16 -112 16 -112 22 -126C24 -138 22 -154 8 -160C10 -172 14 -184 10 -201Z",
        SCHAEF_D,
        0,
    )
    K += P(
        "M-37 -164C-38 -192 -20 -202 0 -202C20 -202 38 -192 37 -164C35 -146 26 -138 24 -126C18 -110 -18 -110 -24 -126C-26 -138 -35 -146 -37 -164Z",
        "none",
        5,
    )
    K += augen(0, -170, 11.5, 12.5, blick, augen_, SCHAEF, 18, 6.2, wimpern=False) + nase_(-149, 1.05, "#0f0a08")
    K += L("M-12 -129Q-6 -122 0 -130Q6 -122 12 -129", 3.4, "#0f0a08") if mund == "froh" else maul(mund, -129)
    if hut:
        K += P("M-25 -196C-24 -222 24 -222 25 -196Z", "#8a6f4d", 4.4) + P("M-25 -201H25V-193H-25Z", "#4b3a28", 3)
        K += P("M-58 -188C-38 -202 38 -202 58 -188C42 -180 -42 -180 -58 -188Z", "#8a6f4d", 4.6)
    return hund_(x, y, k, K, SCHAEF, kl, arme, haelt, schwanz, vorn, spiegel, kopfw, aermel="#4f6b3d")


# ---------- Der neue Ron, ein Welpe ----------
RON, RON_D = "#f2c66b", "#cf9636"


def ron(
    x,
    y,
    k=1,
    arme=("ab", "winkt"),
    haelt=("", ""),
    blick=(0, 0),
    mund="offen",
    augen_="auf",
    vorn="",
    spiegel=False,
    kopfw=0,
    schild=True,
):
    schwanz = L("M24 -30C44 -36 50 -52 46 -66", 13, TINTE) + L("M24 -30C44 -36 50 -52 46 -66", 6.4, RON)
    o = schwanz + ell(-16, -5, 15, 9, RON, 4.2) + ell(16, -5, 15, 9, RON, 4.2)
    o += P("M-32 -10C-36 -46 -28 -78 0 -80C28 -78 36 -46 32 -10C16 -5 -16 -5 -32 -10Z", RON, 4.8) + ell(
        0, -32, 17, 21, "#fbe3ad", 0
    )
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 26, -66, RON, None, h, 14, 9)
    K = P("M-40 -150C-66 -150 -70 -112 -58 -92C-46 -88 -38 -102 -38 -118Z", RON_D, 4.6) + P(
        "M40 -150C66 -150 70 -112 58 -92C46 -88 38 -102 38 -118Z", RON_D, 4.6
    )
    K += P(
        "M-45 -122C-47 -156 -26 -168 0 -168C26 -168 47 -156 45 -122C43 -90 26 -76 0 -76C-26 -76 -43 -90 -45 -122Z",
        RON,
        5,
    )
    K += P(
        "M-21 -98C-21 -110 -10 -114 0 -114C10 -114 21 -110 21 -98C21 -86 10 -79 0 -79C-10 -79 -21 -86 -21 -98Z",
        "#fbe3ad",
        3.4,
    )
    K += (
        augen(0, -128, 13.5, 15.5, blick, augen_, RON, 20, 7.4, wimpern=False)
        + Gr("translate(0 42)", nase_(-149, 0.9))
        + maul(mund, -92)
    )
    o += Gr(f"rotate({kopfw} 0 -80)", K)
    if schild:
        o += Gr(
            "translate(-4 -42) rotate(-6)",
            r(-25, -15, 50, 28, "#fff", 4, 3.4)
            + P("M-25 -6V-11A4 4 0 0 1 -21 -15H21A4 4 0 0 1 25 -11V-6Z", BLAU, 0)
            + txt(0, 8.500, "Ron", 14),
        )
    return an(x, y, k, o + vorn, spiegel)


# ---------- Gepetta, der Papagei aus dem Sekretariat ----------
ARA, ARA_D, ARA_H = "#2fa37c", "#1c7257", "#ffd24a"


def gepetta(
    x,
    y,
    k=1,
    blick=(0, 0),
    schnabel="offen",
    augen_="auf",
    vorn="",
    spiegel=False,
    kopfw=0,
    stange=True,
    fluegel_="ab",
    headset=True,
):
    """Sitzt auf einer Stange, die Krallen bei (0, 0)"""
    o = P("M-14 -6L-22 62L-6 50L2 66L10 48L22 56L14 -6Z", "#d8402f", 4.6)
    if stange:
        o += L("M-62 4H62", 13, TINTE) + L("M-60 4H60", 6.5, "#a8743f")
    o += P("M-40 -40C-44 -84 -26 -108 0 -108C26 -108 44 -84 40 -40C36 -12 20 0 0 0C-20 0 -36 -12 -40 -40Z", ARA, 5)
    o += P("M-22 -34C-24 -66 -12 -84 0 -84C12 -84 24 -66 22 -34C18 -14 8 -8 0 -8C-8 -8 -18 -14 -22 -34Z", ARA_H, 0)
    for s in (-1, 1):
        f = P("M0 0C20 6 26 36 10 66C0 58 -12 40 -12 16Z", ARA_D, 4.6) + L("M2 26C8 34 8 44 7 52", 3, ARA)
        o += Gr(f"translate({s * 34} -78) scale({s} 1) rotate({-118 if fluegel_ == 'hoch' and s == 1 else 0})", f)
    o += L("M-12 -2V9M-6 -2V10M6 -2V10M12 -2V9", 5, "#5b5148")
    K = P("M-6 -182C-16 -200 -10 -214 2 -220C2 -208 10 -206 20 -212C20 -200 14 -190 8 -182Z", ARA_H, 4)
    K += P(
        "M-36 -142C-38 -172 -20 -186 0 -186C20 -186 38 -172 36 -142C34 -114 20 -100 0 -100C-20 -100 -34 -114 -36 -142Z",
        ARA,
        5,
    )
    for s in (-1, 1):
        K += ell(s * 18, -146, 15, 17, "#fff", 0)
    K += augen(0, -147, 11, 12.5, blick, augen_, ARA_H, 18, 6.2)
    if schnabel == "offen":
        K += P("M-8 -122C-8 -108 8 -108 8 -122Z", "#3b2d26", 3.4) + P("M-5 -118C-3 -111 3 -111 5 -118Z", "#f2798a", 0)
    K += P("M-13 -138C-9 -148 9 -148 13 -138C15 -126 7 -118 0 -110C-7 -118 -15 -126 -13 -138Z", "#4b4440", 4) + L(
        "M-5 -138C-3 -141 0 -142 3 -141", 2.6, "#a79c95"
    )
    if headset:
        K += L("M-36 -148C-38 -196 38 -196 36 -148", 9, TINTE) + L("M-36 -148C-38 -196 38 -196 36 -148", 4, "#39474f")
        K += r(-46, -160, 15, 28, "#39474f", 7, 4) + r(31, -160, 15, 28, "#39474f", 7, 4)
        K += L("M-39 -132C-40 -112 -26 -106 -14 -106", 3.6) + ci(-13, -106, 4.6, "#39474f", 3)
    o += Gr(f"rotate({kopfw} 0 -104)", K)
    return an(x, y, k, o + vorn, spiegel)


# ---------- Madame Chat, die Katze ----------
CHAT, CHAT_D = "#2c3238", "#14181b"


def katzenkopf(
    f=CHAT, weiss="#fff", innen="#f2b6b0", blick=(0, 0), augen_="auf", iris="#8fd14a", streifen="", mund="froh"
):
    """Mitte bei (0, -160)"""
    K = P("M-40 -166L-42 -212L-10 -194Z", f, 5) + P("M40 -166L42 -212L10 -194Z", f, 5)
    K += P("M-34 -182L-36 -201L-21 -192Z", innen, 0) + P("M34 -182L36 -201L21 -192Z", innen, 0)
    K += P(
        "M-45 -156C-46 -186 -26 -198 0 -198C26 -198 46 -186 45 -156C43 -128 24 -116 0 -116C-24 -116 -43 -128 -45 -156Z",
        f,
        5,
    )
    K += streifen + P(
        "M0 -160C-8 -148 -24 -146 -24 -132C-24 -120 -12 -117 0 -117C12 -117 24 -120 24 -132C24 -146 8 -148 0 -160Z",
        weiss,
        0,
    )
    for s in (-1, 1):
        if augen_ == "zu":
            K += L(f"M{s * 20 - 11} -160Q{s * 20} -168 {s * 20 + 11} -160", 4, "#fff" if f == CHAT else TINTE)
        else:
            K += (
                ell(s * 20, -162, 12, 13.5, iris, 3.8)
                + ell(s * 20 + blick[0] * 3, -162 + blick[1] * 3, 4, 10, "#0f0a08", 0)
                + ci(s * 20 - 3 + blick[0] * 3, -167 + blick[1] * 3, 2.4, "#fff", 0)
            )
        K += L(f"M{s * 26} -138L{s * 56} -144M{s * 26} -132L{s * 56} -130", 2.6, "#fff" if f == CHAT else TINTE)
    K += P("M-6 -146H6L0 -139Z", "#f2798a", 2.8) + (
        L("M-9 -131Q-4 -126 0 -133Q4 -126 9 -131", 3.2)
        if mund == "froh"
        else Gr("translate(0 -131)", mund_(0, 0, mund, 0.8))
    )
    return K


def chat(
    x,
    y,
    k=1,
    arme=("huefte", "winkt"),
    haelt=("", ""),
    blick=(0, 0),
    mund="froh",
    augen_="auf",
    vorn="",
    spiegel=False,
    kopfw=0,
):
    schwanz = L("M30 -34C70 -30 78 -70 58 -96C50 -108 64 -118 70 -108", 15, TINTE) + L(
        "M30 -34C70 -30 78 -70 58 -96C50 -108 64 -118 70 -108", 8, CHAT
    )
    kl = rumpf(CHAT) + P("M0 -112C-16 -90 -18 -50 0 -28C18 -50 16 -90 0 -112Z", "#fff", 0)
    hals = "".join(ci(a, -112 + (1 - (a / 30) ** 2) * 10, 5, "#fff", 2.6) for a in range(-30, 31, 10))
    hut = P(
        "M-40 -190C-46 -214 -10 -222 14 -214C40 -208 44 -194 34 -188C14 -194 -18 -194 -40 -190Z", "#d8402f", 4.6
    ) + L("M0 -216L3 -225", 5, "#d8402f")
    return hund_(
        x,
        y,
        k,
        katzenkopf(blick=blick, augen_=augen_, mund=mund) + hut,
        CHAT,
        kl,
        arme,
        haelt,
        schwanz,
        hals + vorn,
        spiegel,
        kopfw,
        pfote="#fff",
        aermel=CHAT,
    )


TIGER = "#f0a044"
TIGERSTREIFEN = L(
    "M-10 -196L-8 -184M0 -197V-182M10 -196L8 -184M-44 -152L-32 -150M-42 -142L-32 -142M44 -152L32 -150M42 -142L32 -142",
    5,
    "#b4601a",
)
katze_ = lambda **kw: katzenkopf(TIGER, "#fff3df", streifen=TIGERSTREIFEN, iris="#ffe14d", **kw)

# ================= Gesichter und einzelne Figuren =================
KOEPFE = {
    # Zeichnung, linker Rand, oberer Rand, Breite
    "kilian": (lambda: kilian_kopf(), -58, -70, 116),
    "kilian-froh": (lambda: kilian_kopf("froh", "#5fd13a"), -58, -70, 116),
    "kilian-frage": (lambda: kilian_kopf("frage", "#ffd21f", mund="ernst"), -58, -70, 116),
    "katze": (lambda: katze_(), -58, -216, 116),
    "bello": (lambda: bello(0, 0), -62, -212, 124),
    "inge": (lambda: inge(0, 0), -58, -218, 116),
    "gorithmus": (lambda: algo(0, 0), -62, -244, 136),
    "lea": (lambda: lea(0, 0), -62, -212, 124),
    "astrid": (lambda: astrid(0, 0), -64, -224, 128),
    "august": (lambda: august(0, 0), -62, -214, 124),
    "tobias": (lambda: tobias(0, 0), -58, -222, 116),
    "klaus": (lambda: klaus(0, 0), -62, -232, 124),
    "ron": (lambda: ron(0, 0, schild=False), -70, -182, 140),
    "gepetta": (lambda: gepetta(0, 0, stange=False), -60, -222, 124),
    "chat": (lambda: chat(0, 0), -60, -228, 120),
}
FIGUREN.update(
    {
        "kilian": (lambda: kilian(0, 0), -130, -176, 262, 184),
        "bello": (lambda: bello(0, 0), -84, -216, 204, 222),
        "inge": (lambda: inge(0, 0), -106, -220, 196, 226),
        "gorithmus": (lambda: algo(0, 0), -86, -248, 212, 254),
        "lea": (lambda: lea(0, 0), -86, -212, 222, 218),
        "astrid": (lambda: astrid(0, 0), -84, -226, 192, 232),
        "august": (lambda: august(0, 0), -84, -212, 172, 218),
        "tobias": (lambda: tobias(0, 0), -84, -224, 184, 230),
        "klaus": (lambda: klaus(0, 0), -82, -234, 206, 240),
        "ron": (lambda: ron(0, 0), -82, -178, 166, 184),
        "gepetta": (lambda: gepetta(0, 0), -76, -228, 152, 300),
        "chat": (lambda: chat(0, 0), -82, -230, 176, 236),
    }
)


def kopf(wer, x, y, b):
    """Gesicht mit der Mitte bei (x, y), b breit"""
    f, a, c, q = KOEPFE[wer]
    return f'<svg x="{x - b / 2}" y="{y - b / 2}" width="{b}" height="{b}" viewBox="{a} {c} {q} {q}">{f()}</svg>'


# ================= Bilder für die Programme =================
def knochen(x, y, k=1, f="#fff6e0", w=0):
    return leckerli(x, y, k, f, w)


def koerbchen(x, y, k=1, vorn=True):
    """Hundekorb, Mitte unten bei (x, y). Erst hinten, dann Kilian, dann vorn"""
    if not vorn:
        return Gr(f"translate({x} {y}) scale({k})", P("M-98 -40C-104 -70 104 -70 98 -40V-20H-98Z", "#a8683a", 5))
    o = P("M-104 -44C-60 -26 60 -26 104 -44L92 -6C50 4 -50 4 -92 -6Z", "#c98544", 5)
    o += "".join(
        L(f"M{a} {-34 + abs(a) * 0.07:.0f}L{a * 0.9:.0f} {-2 - abs(a) * 0.04:.0f}", 3, "#8a5a33")
        for a in range(-80, 81, 20)
    )
    o += L("M-97 -24C-50 -10 50 -10 97 -24", 3, "#8a5a33")
    return Gr(f"translate({x} {y}) scale({k})", o)


@teil("kilian-schlaeft", 300, 170)
def _():
    o = r(4, 4, 292, 162, "#27455c", 16, 4)
    o += "".join(
        ci(a, b, q, "#ffe9a3", 0)
        for a, b, q in ((40, 30, 2.4), (250, 26, 3), (276, 66, 2), (22, 78, 2), (226, 54, 1.8))
    )
    o += P("M52 26A19 19 0 1 0 74 50A15 15 0 0 1 52 26Z", "#ffe14d", 3.6)
    # Traum: kleines Bauernschach
    o += ci(186, 74, 5, "#fff", 3) + ci(200, 62, 7.5, "#fff", 3)
    o += P("M206 50C196 26 218 8 240 14C262 2 288 18 284 38C292 58 270 70 252 62C234 72 210 66 206 50Z", "#fff", 4)
    feld_ = "".join(
        r(223 + 13 * a, 20 + 13 * b, 13, 13, "#a5d389" if (a + b) % 2 else "#e6f5da", 1.4, 0)
        for a in range(3)
        for b in range(3)
    )
    o += (
        feld_
        + kopf("kilian", 229.5, 26.5, 12)
        + kopf("kilian", 242.5, 39.5, 12)
        + kopf("katze", 255.5, 52.5, 12)
        + kopf("katze", 229.5, 52.5, 12)
    )
    o += koerbchen(124, 158, 1.02, False)
    o += Gr(
        "translate(0 6)",
        r(60, 86, 116, 46, BLECH, 5, 22) + P("M96 86V132H84V86ZM124 86V132H112V86ZM152 86V132H140V86Z", "#5f9e45", 0),
    )
    o = o.replace('"#5f9e45"', f'"{GRUEN}"', 1)
    o += Gr("translate(160 104) rotate(14) scale(.86)", kilian_kopf("zu", "#9fb0ba", mund="ernst"))
    o += koerbchen(124, 158, 1.02)
    return o + txt(206, 116, "z", 20, "#fff") + txt(220, 102, "z", 26, "#fff")


# ---------- Felder im Stöckchen-Garten ----------
@teil("feld-korb", 100, 100)
def _():
    return (
        koerbchen(50, 78, 0.44, False) + P("M16 58C22 46 78 46 84 58L80 70H20Z", "#e24a3b", 4) + koerbchen(50, 82, 0.44)
    )


def stock(x, y, k=1, w=0):
    o = (
        L("M-34 0H34", 18, TINTE)
        + L("M14 -2L26 -20", 13, TINTE)
        + L("M14 -2L26 -20", 6, "#a8743f")
        + L("M-34 0H34", 10, "#a8743f")
    )
    o += L("M-26 -2H-8M2 2H18", 2.4, "#7a4a21") + ci(-36, 0, 4.4, "#e8c48f", 3)
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", o)


@teil("feld-stock", 100, 100)
def _():
    strahlen = "".join(
        L(
            f"M{50 + 36 * math.cos(a):.0f} {50 + 36 * math.sin(a):.0f}L{50 + 45 * math.cos(a):.0f} {50 + 45 * math.sin(a):.0f}",
            4.4,
            "#e0a100",
        )
        for a in [math.pi / 4 * i + 0.4 for i in range(8)]
    )
    return strahlen + stock(50, 54, 0.9, -28)


@teil("feld-knochen", 100, 100)
def _():
    return leckerli(50, 52, 1.5, "#fff6e0", -24)


@teil("feld-pfuetze", 100, 100)
def _():
    o = P("M14 58C10 40 34 30 48 34C66 24 94 38 88 56C96 76 66 84 50 76C32 86 10 76 14 58Z", "#6fb7dd", 4.4)
    return (
        o
        + L("M30 52C38 46 48 46 54 50M52 66C60 62 68 62 74 58", 4, "#dff3fd")
        + P("M70 20C76 28 78 32 70 34C62 32 64 28 70 20Z", "#6fb7dd", 3.4)
    )


@teil("feld-wurst", 100, 100)
def _():
    o = P("M22 50C20 30 34 22 40 34C44 20 58 20 60 34C66 22 80 30 78 50Z", "#c8553d", 4.4)
    o += L("M34 40C36 36 38 36 40 38M56 36C58 33 60 33 62 36", 3, "#f2a48f")
    o += P("M12 50H88L80 80C78 86 22 86 20 80Z", "#e6eef2", 4.6) + leckerli(50, 67, 0.72, "#c9d6de")
    return o


def hecke(loch=False):
    rng = random.Random(7)
    o = r(2, 2, 96, 96, "#3f7d3a", 10, 4)
    for a in range(5):
        for b_ in range(5):
            x, y = 12 + a * 19 + rng.uniform(-3, 3), 12 + b_ * 19 + rng.uniform(-3, 3)
            o += f'<path d="M{x - 7:.0f} {y + 3:.0f}Q{x:.0f} {y - 9:.0f} {x + 7:.0f} {y + 3:.0f}" fill="none" stroke="{rng.choice(["#5fa352", "#2c5f29", "#78b968"])}" stroke-width="3.4"/>'
    return o


@teil("feld-hecke", 100, 100)
def _():
    return hecke()


@teil("feld-tor", 100, 100)
def _():
    o = hecke() + r(20, 16, 60, 74, "#c98544", 6, 4.4) + L("M40 18V88M60 18V88M22 36H78M22 70H78", 3.4, "#7a4a21")
    return o + r(41, 46, 18, 15, "#ffd21f", 3, 3.6) + P("M44 46V41A6 6 0 0 1 56 41V46", "none", 3.6)


# ================= Dinge für die Spiele, alle 120 mal 120 =================
def ding(name):
    return teil("ding-" + name, 120, 120)


def handy(inhalt="", f="#fff"):
    return r(34, 8, 52, 104, "#2b3a42", 11, 5) + r(40, 18, 40, 82, f, 4, 3) + inhalt + ci(60, 106, 2.6, "#8fa3b0", 0)


def rechner_(inhalt, f="#dff3fd"):
    o = r(12, 20, 96, 66, "#39474f", 8, 5) + r(20, 28, 80, 50, f, 3, 3) + inhalt
    return o + P("M50 86H70L74 102H46Z", "#8fa3b0", 4) + L("M34 104H86", 6)


def smiley(x, y, q, f="#ffd24a", mund="froh"):
    o = (
        ci(x, y, q, f, 4)
        + ci(x - q * 0.35, y - q * 0.2, q * 0.13, TINTE, 0)
        + ci(x + q * 0.35, y - q * 0.2, q * 0.13, TINTE, 0)
    )
    d = {
        "froh": f"M{x - q * 0.45} {y + q * 0.25}Q{x} {y + q * 0.8} {x + q * 0.45} {y + q * 0.25}",
        "traurig": f"M{x - q * 0.4} {y + q * 0.55}Q{x} {y + q * 0.1} {x + q * 0.4} {y + q * 0.55}",
    }[mund]
    return o + L(d, 4)


@ding("taschenrechner")
def _():
    o = r(26, 8, 68, 104, "#5a7fb8", 9, 5) + r(35, 18, 50, 20, "#d8f0c8", 3, 3.4) + txt(72, 34, "42", 15)
    for i in range(12):
        o += r(35 + 18 * (i % 3), 46 + 15 * (i // 3), 13, 11, "#fff" if i < 11 else "#f08a1d", 2, 2.6)
    return o


@ding("gesicht")
def _():
    o = smiley(60, 56, 15, "#f2c9a0")
    o += L("M43 40V34H49M71 34H77V40M77 72V78H71M49 78H43V72", 4, "#2f9e44") + L("M44 58H76", 2.6, "#2f9e44")
    return handy(o, "#eaf7e4")


@ding("licht")
def _():
    o = L("M8 112H34V88H60V64H86V40H112", 6) + P("M8 112H34V88H60V64H86V40H112V112Z", "#d9c3a0", 5)
    o += (
        L("M38 6V22", 4)
        + P("M26 34C26 20 50 20 50 34Z", "#ffd21f", 4.4)
        + L("M22 42L16 50M38 44V54M54 42L60 50", 4, "#e0a100")
    )
    return o


@ding("spam")
def _():
    o = r(12, 34, 74, 52, "#fff", 5, 5) + L("M14 38L49 64L84 38", 4.4)
    return o + ci(86, 80, 25, "#e03131", 5) + L("M75 69L97 91M97 69L75 91", 6.5, "#fff")


@ding("ampel")
def _():
    o = r(40, 8, 40, 90, "#39474f", 10, 5) + L("M60 98V114", 9)
    return o + ci(60, 26, 11, "#ff5a4a", 3.4) + ci(60, 53, 11, "#6b5b2a", 3.4) + ci(60, 80, 11, "#2c5f29", 3.4)


@ding("sprachbox")
def _():
    o = P("M34 36C34 26 86 26 86 36V92C86 104 34 104 34 92Z", "#4b5b66", 5) + ell(60, 36, 26, 9, "#2b3a42", 4.4)
    o += P("M40 36C40 31 80 31 80 36C80 41 40 41 40 36Z", LICHT, 0)
    o += "".join(ci(44 + 8 * a, 58 + 9 * b, 1.9, "#8fa3b0", 0) for a in range(5) for b in range(4))
    return o + L("M18 50C12 62 12 74 18 86M102 50C108 62 108 74 102 86", 4.4, "#1d7ca1")


@ding("uebersetzer")
def _():
    o = P("M8 14H66V54H34L20 68V54H8Z", "#cfeaf7", 4.6) + P("M112 50H54V92H88L100 106V92H112Z", "#ffe98a", 4.6)
    return o + txt(37, 41, "Hallo", 17) + txt(83, 78, "Ciao", 18)


@ding("toaster")
def _():
    o = P("M34 46V22C34 12 62 12 62 22V46Z", "#e8b46c", 4.6) + P("M58 46V22C58 12 86 12 86 22V46Z", "#f0c78a", 4.6)
    o += r(18, 42, 84, 54, "#c9d6de", 14, 5) + r(26, 96, 14, 9, "#39474f", 3, 4) + r(80, 96, 14, 9, "#39474f", 3, 4)
    return o + L("M102 62H110V76", 5) + ci(36, 74, 7, "#e03131", 3.4)


@ding("sauger")
def _():
    o = ell(60, 78, 46, 26, "#39474f", 5) + ell(60, 70, 46, 26, "#5b6b73", 5) + ell(60, 66, 17, 9, LICHT, 3.4)
    o += L("M22 92C14 96 10 102 8 110M98 92C106 96 110 102 112 110", 4)
    return (
        o
        + L("M34 24L26 12M60 20V6M86 24L94 12", 4.4, "#1d7ca1")
        + "".join(ci(a, b, 2.6, "#a8743f", 0) for a, b in ((18, 104), (30, 112), (98, 106)))
    )


@ding("wecker")
def _():
    o = L("M38 96L28 108M82 96L92 108", 7) + P("M22 34C14 24 30 10 40 20ZM98 34C106 24 90 10 80 20Z", "#e03131", 4.6)
    o += ci(60, 62, 39, "#e03131", 5) + ci(60, 62, 29, "#fff", 4) + L("M60 62V42M60 62L74 70", 5)
    return o


@ding("navi")
def _():
    o = P("M10 24L42 12L78 24L110 12V94L78 106L42 94L10 106Z", "#d8efc6", 5) + L("M42 12V94M78 24V106", 3, "#8cc873")
    o += (
        L("M22 86C30 62 58 84 62 60", 5, "#1971c2")
        + P("M78 64C66 46 66 28 82 28C98 28 98 46 82 66Z", "#e03131", 4.4)
        + ci(81, 44, 6, "#fff", 3)
    )
    return o


def bus(x=0, y=0, k=1, nr="178", f="#1d7ca1"):
    """Linienbus mit Sensoren auf dem Dach, ohne Firmenzeichen"""
    o = (
        r(-54, -52, 108, 50, f, 9, 5)
        + r(-46, -44, 92, 22, "#dff3fd", 4, 3.6)
        + L("M-22 -44V-22M0 -44V-22M22 -44V-22", 3.4)
    )
    o += (
        r(22, -44, 24, 42, "#eef4f7", 3, 3.4)
        + r(12, -58, 40, 16, "#14262f", 3, 3.4)
        + txt(32, -45.500, nr, 13, "#ffd21f")
    )
    o += r(-34, -62, 22, 10, "#39474f", 4, 3.6)
    for a in (-32, 32):
        o += ci(a, -1, 11, "#2b3a42", 4) + ci(a, -1, 4, "#c9d6de", 0)
    return Gr(f"translate({x} {y}) scale({k})", o)


@ding("bus")
def _():
    o = L("M4 100H116", 6, "#8fa3b0") + bus(60, 92, 1)
    return o + "".join(
        L(d, 3.6, LICHT) for d in ("M34 22C24 14 14 14 6 20", "M52 20C58 8 74 6 84 14", "M98 30C106 24 112 24 116 28")
    )


@ding("punkte")
def _():
    o = r(16, 14, 88, 92, "#fff", 8, 5) + smiley(38, 38, 13, "#ffd24a") + smiley(38, 76, 13, "#f2c9a0", "traurig")
    return o + txt(78, 45, "+ 90", 17, "#2f9e44") + txt(78, 83, "− 40", 17, "#c92a2a")


@ding("gefuehl")
def _():
    o = (
        r(10, 16, 74, 50, "#3c6e47", 4, 5)
        + L("M22 36H52M22 48H44", 4, "#fff")
        + smiley(40, 92, 15, "#f2c9a0", "traurig")
    )
    o += Gr("translate(92 30) rotate(24)", r(-14, -9, 24, 18, "#39474f", 4, 4) + ci(13, 0, 6, LICHT, 3.4))
    return o + L("M84 44L56 76M92 48L66 94", 3.6, "#e8590c")


@ding("bewerbung")
def _():
    o = (
        r(22, 8, 76, 104, "#fff", 4, 5)
        + r(32, 18, 24, 30, "#cfeaf7", 2, 3.4)
        + ci(44, 28, 5.6, "#f2c9a0", 2.8)
        + P("M34 46C35 36 53 36 54 46Z", "#5a7fb8", 2.8)
    )
    return (
        o
        + L("M64 22H88M64 32H84M34 60H86M34 72H86M34 84H66", 4, "#8fa3b0")
        + ci(84, 92, 17, "#2f9e44", 4.4)
        + L("M76 92L82 98L92 86", 5, "#fff")
    )


@ding("pruefung")
def _():
    o = r(18, 8, 74, 100, "#fff", 4, 5) + L("M30 28H78M30 42H78M30 56H64", 4, "#8fa3b0")
    return (
        o
        + ci(70, 82, 18, "#fff", 4.4)
        + txt(70, 91, "2", 26, "#c92a2a")
        + Gr("translate(98 64) rotate(32)", P("M-6 -34H6V16L0 28L-6 16Z", "#e03131", 4))
    )


@ding("chatbot")
def _():
    o = P("M10 14H84V58H44L28 74V58H10Z", "#e8eef1", 4.8) + "".join(ci(a, 36, 4.6, "#1d7ca1", 0) for a in (30, 47, 64))
    return o + Gr("translate(84 88) scale(.5)", kilian_kopf("froh", "#5fd13a"))


@ding("faelschung")
def _():
    o = r(8, 20, 92, 66, "#39474f", 7, 5) + r(16, 28, 76, 50, "#dff3fd", 3, 3) + smiley(54, 54, 17, "#f2c9a0")
    o += (
        P("M54 37C64 37 71 45 71 54S64 71 54 71Z", "#b197fc", 0)
        + L("M54 35V73", 3, "#fff")
        + L("M61 50H67M58 62Q64 68 67 60", 3.4)
    )
    return o + P("M88 62L112 104H64Z", "#ffd21f", 4.6) + L("M88 78V90M88 96V97", 5)


@ding("spiel")
def _():
    o = P("M30 40H90C112 40 116 92 100 94C88 94 84 78 74 78H46C36 78 32 94 20 94C4 92 8 40 30 40Z", "#9c6ade", 5)
    return (
        o
        + L("M36 50V66M28 58H44", 6, "#fff")
        + ci(82, 52, 5.6, "#ffd21f", 3)
        + ci(94, 62, 5.6, "#ff6b5e", 3)
        + L("M60 40V26H72", 4)
    )


@ding("kredit")
def _():
    o = (
        P("M10 50L60 14L110 50Z", "#c9d6de", 5)
        + r(14, 50, 92, 9, "#eef4f7", 2, 4.4)
        + "".join(r(a, 59, 12, 34, "#fff", 1, 4) for a in (24, 46, 68, 88 - 4))
    )
    return o + r(10, 93, 100, 12, "#c9d6de", 2, 4.4) + txt(60, 44, "€", 24)


@ding("werbung")
def _():
    o = (
        P("M22 50L78 22V92L22 66Z", "#ffb13b", 5)
        + r(10, 48, 16, 20, "#e8590c", 4, 4.6)
        + P("M36 70L44 100H58L50 76Z", "#e8590c", 4.6)
    )
    return o + L("M90 40L106 32M92 57H112M90 74L106 84", 5, "#1d7ca1")


@ding("roentgen")
def _():
    o = rechner_("", "#14262f") + P("M34 72C30 46 48 34 60 42C72 34 90 46 86 72Z", "#8fb3c4", 0)
    return (
        o + '<circle cx="72" cy="57" r="9" fill="none" stroke="#ffd21f" stroke-width="4"/>' + ci(72, 57, 2.8, "#fff", 0)
    )


@ding("hausaufgabe")
def _():
    o = P("M8 24C26 14 48 16 60 26C72 16 94 14 112 24V98C94 88 72 90 60 100C48 90 26 88 8 98Z", "#fff", 5) + L(
        "M60 26V100", 4
    )
    o += L("M20 40C30 36 42 38 50 42M20 54C30 50 42 52 50 56M20 68C30 64 42 66 50 70", 3.6, "#8fa3b0")
    return o + Gr("translate(87 58) scale(.42)", kilian_kopf("auf"))


@ding("musik")
def _():
    o = (
        P("M44 86V26L96 14V74", "none", 7)
        + P("M44 40L96 28V14L44 26Z", TINTE, 3)
        + ell(33, 88, 14, 11, "#9c36b5", 5)
        + ell(85, 76, 14, 11, "#9c36b5", 5)
    )
    return o + Gr("translate(28 30) scale(.3)", kilian_kopf("froh"))


@ding("empfehlung")
def _():
    o = r(8, 22, 104, 70, "#39474f", 8, 5) + r(16, 30, 88, 54, "#fff", 3, 3)
    for i, f in enumerate(("#ffb13b", "#8fc7e0", "#b2e0a0", "#e5b5f0")):
        x, y = 22 + 40 * (i % 2), 35 + 23 * (i // 2)
        o += r(x, y, 36, 19, f, 3, 2.8) + P(f"M{x + 14} {y + 5}L{x + 24} {y + 9.5}L{x + 14} {y + 14}Z", "#fff", 2)
    return o + L("M42 104H78", 6)


@ding("thermostat")
def _():
    o = (
        ci(60, 58, 42, "#eef4f7", 5)
        + ci(60, 58, 30, "#fff", 3.6)
        + txt(60, 68, "20°", 24)
        + L("M60 20V27M92 38L87 42M28 38L33 42", 4)
    )
    return o + L("M34 108H86", 5, "#e8590c")


# ---------- Kilian am Gepäckband ----------
@teil("kilian-bellt", 290, 170)
def _():
    return Gr("translate(130 164) scale(.96)", kilian(0, 0, mund="bellt", nase="#ff4b3e", schwanz=-14, ohr=14)) + L(
        "M262 44L278 36M266 66H284M262 88L278 96", 5, "#e8590c"
    )


@teil("kilian-still", 290, 170)
def _():
    return Gr("translate(130 164) scale(.96)", kilian(0, 0, "zu", nase="#9fb0ba", mund="ernst", schwanz=28))


def koffer(inhalt):
    o = P("M26 74L46 16H194L214 74Z", "#8a5a33", 5) + P("M40 72L56 28H184L200 72Z", "#5b3a20", 0)
    o += (
        r(24, 72, 192, 30, "#5b3a20", 3, 5)
        + inhalt
        + P("M22 88H218V134A10 10 0 0 1 208 144H32A10 10 0 0 1 22 134Z", "#b0713f", 5)
    )
    return (
        o
        + L("M58 90V144M182 90V144", 5, "#7a4a21")
        + P("M102 112V104C102 98 138 98 138 104V112", "none", 6)
        + r(104, 110, 32, 15, "#ffd21f", 3, 4)
    )


@teil("koffer-wurst", 240, 156)
def _():
    w_ = "".join(
        Gr(
            f"translate({x} {y}) rotate({w})",
            P("M-30 -9C-36 -2 -36 8 -28 10C-12 14 12 14 28 10C36 8 36 -2 30 -9C16 -4 -16 -4 -30 -9Z", f, 4.4)
            + L("M-16 1H-8M2 2H10M18 0H24", 3, "#ffd0c4")
            + L("M-32 1L-40 -4M32 1L40 -4", 4),
        )
        for x, y, w, f in (
            (78, 66, -12, "#e8705c"),
            (158, 62, 14, "#d8584a"),
            (118, 50, 2, "#e8705c"),
            (100, 80, 6, "#d8584a"),
            (150, 82, -8, "#e8705c"),
        )
    )
    return koffer(w_)


@teil("koffer-socken", 240, 156)
def _():
    o = P("M48 92V46H76V70C88 72 96 82 96 92Z", "#5a7fb8", 4.4) + L("M48 56H76", 4, "#fff")
    o += (
        P("M108 92V40H136V68C148 70 156 82 156 92Z", "#ffd24a", 4.4)
        + L("M108 50H136", 4, "#fff")
        + r(164, 56, 34, 36, "#d8efc6", 4, 4.2)
        + L("M164 66H198", 3)
    )
    return koffer(o)


# ================= Hunde aus js/ki/hunde.js, damit sie überall gleich aussehen =================
def hunde_js(*liste):
    """Zeichnungen aus KI.hund(…), je Eintrag ein Verzeichnis mit Merkmalen"""
    js = (
        "const fs=require('fs'),vm=require('vm');const c={Math,Object,JSON,Array,String,Number,parseInt,Infinity};vm.createContext(c);"
        "for(const f of ['kern','hunde'])vm.runInContext(fs.readFileSync('js/ki/'+f+'.js','utf8').replace('const KI =','var KI ='),c);"
        "const L=JSON.parse(process.argv[1]);console.log(JSON.stringify(L.map(m=>c.KI.hund(m.rasse?{...c.KI.RASSEN[m.rasse](c.KI.wuerfel(m.saat||3)),...m}:m))))"
    )
    o = subprocess.run(["node", "-e", js, json.dumps(liste)], capture_output=True, text=True, check=True, cwd=SEITE)
    return json.loads(o.stdout)


def hundchen(svg, x, y, k=1, spiegel=False):
    """Hund aus hunde_js, Mitte der Füße bei (x, y)"""
    return Gr(f"translate({x} {y}) scale({-k if spiegel else k} {k}) translate(-62 -104)", svg)


# ================= Hintergründe =================
def isarwiese(h=251, b=390, stadt=True, baeume=True):
    """Himmel, München am Horizont, Isar, Wiese"""
    o = f'<rect width="{b}" height="{h}" fill="#cfeefc"/>' + ci(b * 0.86, 36, 17, "#ffe14d", 0)
    if stadt:
        o += frauenkirche(b * 0.17, h * 0.53, 0.42) + olympiaturm(b * 0.64, h * 0.53, 0.46)
        o += "".join(
            r(b * a, h * 0.53 - q, w, q, "#e9dcc3", 1, 2.6)
            for a, w, q in (
                (0.26, 26, 18),
                (0.34, 20, 26),
                (0.41, 30, 15),
                (0.52, 22, 21),
                (0.72, 28, 17),
                (0.81, 20, 24),
            )
        )
    o += P(f"M-5 {h * 0.53}C{b * 0.3} {h * 0.5} {b * 0.7} {h * 0.56} {b + 5} {h * 0.51}V{h + 5}H-5Z", "#b7dc92", 3.4)
    o += P(
        f"M-5 {h * 0.6}C{b * 0.25} {h * 0.57} {b * 0.6} {h * 0.68} {b + 5} {h * 0.6}V{h * 0.69}C{b * 0.6} {h * 0.78} {b * 0.25} {h * 0.66} -5 {h * 0.7}Z",
        "#7cc4e2",
        3.4,
    )
    o += L(
        f"M{b * 0.1} {h * 0.645}H{b * 0.18}M{b * 0.42} {h * 0.69}H{b * 0.52}M{b * 0.76} {h * 0.665}H{b * 0.86}",
        2.6,
        "#fff",
    )
    o += P(f"M-5 {h * 0.74}C{b * 0.3} {h * 0.7} {b * 0.6} {h * 0.8} {b + 5} {h * 0.72}V{h + 5}H-5Z", "#9bd06f", 3.4)
    if baeume:
        o += baum(b * 0.045, h * 0.62, 0.8) + baum(b * 0.955, h * 0.6, 0.86)
    return o


def tafel_(x, y, b_, h_, inhalt, f="#2f6650"):
    return r(x, y, b_, h_, "#a8683a", 5, 5) + r(x + 8, y + 8, b_ - 16, h_ - 16, f, 2, 3) + inhalt


def raum_(f="#e6eef4", bo="#c9a77c", y=196):
    """Zimmer in der Hundeschule"""
    o = f'<rect width="390" height="251" fill="{f}"/>' + P(f"M-5 {y}H395V256H-5Z", bo, 0)
    return o + P(f"M-5 {y - 8}H395V{y}H-5Z", "#fff", 3)


def flag(x, y, t, k=1, f="#ffd21f"):
    return Gr(f"translate({x} {y}) scale({k})", r(-34, -13, 68, 26, f, 7, 4) + txt(0, 7, t, 18))


# ================= Titelbilder =================
@titel("i273")
def _():
    b = isarwiese()
    b += Gr("translate(74 222) rotate(-12)", leckerli(0, 0, 1.3, "#fff6e0")) + stock(330, 226, 0.8, 18)
    return b + kilian(186, 236, 1.18, "froh", nase="#5fd13a", sitzt=False, schwanz=-10)


@titel("i273-1")
def _():
    """Bello ruft Sitz, Kilian versteht gar nichts"""
    b = isarwiese()
    b += blase_(68, 60, 92, 42, txt(0, 9, "Sitz!", 25), (22, 26))
    b += blase_(292, 52, 52, 40, txt(0, 10, "?", 28), (-2, 26))
    return (
        b
        + bello(112, 252, 0.72, arme=("huefte", "zeigt"), haelt=("", ""), blick=(1, 0))
        + kilian(282, 238, 0.9, "frage", nase="#ffd21f", mund="ernst")
    )


@titel("i273-2")
def _():
    """Sprechstunde: Kilian auf dem Tisch, Dr. Ferenz mit dem Regelbuch"""
    b = (
        raum_()
        + r(14, 14, 168, 60, "#fff", 4, 4)
        + txt(98, 39, "WENN es brummt,", 16)
        + txt(98, 60, "DANN ölen.", 16, BLAU)
    )
    b += r(18, 190, 226, 13, "#8fa3b0", 4, 4.6) + L("M40 204V252M222 204V252", 8)
    b += kilian(124, 190, 0.84, "x", nase="#ffd21f", mund="ernst", schwanz=40)
    return b + inge(320, 254, 0.94, arme=("zeigt", "vor"), blick=(-1, 0.3))


@titel("i273-3")
def _():
    """Der Professor vor seinem Spielbaum"""
    b = raum_("#efe6d6")
    linien = L("M128 52L70 92M128 52L186 92M70 104L42 140M70 104L98 140M186 104L158 140M186 104L214 140", 3.6, "#fff")
    punkte = "".join(
        ci(x, y, 9, f, 3.4)
        for x, y, f in (
            (128, 48, "#ffd21f"),
            (70, 96, "#fff"),
            (186, 96, "#fff"),
            (42, 146, "#ff8a7a"),
            (98, 146, "#9be08a"),
            (158, 146, "#9be08a"),
            (214, 146, "#9be08a"),
        )
    )
    b += tafel_(14, 16, 228, 160, linien + punkte)
    return b + algo(
        312, 256, 0.92, arme=("zeigt", "huefte"), haelt=(zeigestock(-48, 74), ""), blick=(-1, 0), mund="offen"
    )


@titel("i273-4")
def _():
    """Näpfe voller bunter Leckerli"""
    b = isarwiese(stadt=False)
    farben = ("#f08a1d", "#2f6fd0", "#2f9e44", "#d6336c")
    for i, x in enumerate((196, 262, 328)):
        b += P(f"M{x - 28} 210H{x + 28}L{x + 21} 238C{x + 19} 244 {x - 19} 244 {x - 21} 238Z", ROT, 4.4)
        b += "".join(
            leckerli(x - 13 + 13 * j, 205 - 7 * (j % 2), 0.5, farben[(i + j) % 4], -20 + 24 * j) for j in range(3)
        )
    b += bello(84, 254, 0.8, arme=("huefte", "zeigt"), haelt=("", leckerli(4, -8, 0.9, "#2f9e44", -20)), blick=(1, 0))
    return b + kilian(262, 190, 0.74, "stern", nase="#5fd13a", schwanz=-16)


@titel("i273-5")
def _():
    """Kilian rennt dem Stöckchen nach, auf der Wiese liegen die Zettel"""
    b = isarwiese()
    for x, y, w in ((56, 214, 0), (122, 226, 0), (188, 216, -35), (250, 226, 0)):
        b += Gr(
            f"translate({x} {y})",
            r(-20, -16, 40, 32, "#ffe98a", 4, 3.4)
            + Gr(f"rotate({w})", L("M-10 0H6", 5) + P("M4 -7L13 0L4 7Z", TINTE, 1)),
        )
    b += stock(322, 70, 1, 32) + L("M268 104C282 92 290 86 300 82M262 84C272 78 280 74 290 70", 4, "#fff")
    return b + kilian(176, 186, 0.92, "froh", nase="#5fd13a", schwanz=-20, beine=(34, -30, 28, -34), kopfw=-8)


def grill(x, y, k=1, leer=False):
    o = L("M-30 0L-18 -44M30 0L18 -44", 6) + P("M-44 -64H44C42 -40 24 -34 0 -34C-24 -34 -42 -40 -44 -64Z", "#39474f", 5)
    o += L("M-48 -66H48", 7) + P("M-20 -50Q-14 -62 -8 -50Q0 -64 8 -50Q14 -62 20 -50Z", "#ff8a3b", 0)
    if not leer:
        o += "".join(
            Gr(
                f"translate({a} -74) rotate({w})",
                P("M-14 -4C-18 0 -18 6 -12 7C-4 8 4 8 12 7C18 6 18 0 14 -4C6 -2 -6 -2 -14 -4Z", "#d8584a", 3.4),
            )
            for a, w in ((-22, -6), (8, 4))
        )
    return Gr(f"translate({x} {y}) scale({k})", o)


@titel("i273-6")
def _():
    """Ein Dieb schleicht vom Grill, Lea beschriftet ihn"""
    d = hunde_js({"beine": "lang", "ohren": "steh", "schwanz": "ringel", "farbe": "#c98a4b", "flecken": True})[0]
    b = (
        isarwiese(stadt=False)
        + grill(70, 226, 1.05)
        + "".join(L(f"M{a} 128C{a - 8} 116 {a + 8} 108 {a} 96", 4, "#fff") for a in (52, 74, 96))
    )
    b += hundchen(d, 184, 232, 1.16)
    b += Gr(
        "translate(250 178) rotate(-8)",
        L("M-16 0C-6 12 18 12 28 2", 13, TINTE) + L("M-16 0C-6 12 18 12 28 2", 7, "#d8584a"),
    )
    b += etikett(176, 166, "klaut", "#ffb3a6", 1.15, -5, 62)
    return b + lea(340, 256, 0.74, arme=("huefte", "haelt"), blick=(1, 0), spiegel=True)


def frageast(x, y, t, k=1, f="#fff3c4"):
    b_ = 16 + len(t) * 9
    return Gr(f"translate({x} {y}) scale({k})", r(-b_ / 2, -14, b_, 28, f, 8, 3.8) + txt(0, 6, t, 15))


@titel("i273-7")
def _():
    """Astrid gießt einen Entscheidungsbaum"""
    b = isarwiese(stadt=False, baeume=False)
    b += L(
        "M238 224V168M238 172C238 140 176 150 176 112M238 172C238 140 300 150 300 112M176 106C176 84 146 84 146 60M176 106C176 84 206 84 206 60M300 106C300 84 270 84 270 60M300 106C300 84 330 84 330 60",
        17,
        TINTE,
    )
    b += L(
        "M238 224V168M238 172C238 140 176 150 176 112M238 172C238 140 300 150 300 112M176 106C176 84 146 84 146 60M176 106C176 84 206 84 206 60M300 106C300 84 270 84 270 60M300 106C300 84 330 84 330 60",
        9,
        "#8a5a33",
    )
    for x, f in ((146, "#d9480f"), (206, "#2b8a3e"), (270, "#2b8a3e"), (330, "#d9480f")):
        b += P(f"M{x} 66C{x - 24} 54 {x - 20} 28 {x} 16C{x + 20} 28 {x + 24} 54 {x} 66Z", f, 4.2)
    b += frageast(238, 176, "Beine?") + frageast(176, 112, "Alter?") + frageast(300, 112, "Fell?")
    kanne = (
        P("M-18 -22H16V12H-18Z", BLAU, 4.4)
        + L("M16 -6L38 -20", 7)
        + P("M34 -26L46 -24L42 -12Z", BLAU, 3.6)
        + L("M-18 -16C-34 -16 -34 6 -18 6", 5)
    )
    b += "".join(L(f"M{a} {c}v9", 4, "#4aa3d8") for a, c in ((172, 196), (182, 206), (192, 198), (186, 220)))
    return b + astrid(78, 254, 0.84, arme=("ab", "haelt"), haelt=("", kanne), blick=(1, -0.4))


@titel("i273-8")
def _():
    """August lernt ganze Regale auswendig"""
    b = raum_("#f1e4cf")
    for reihe in range(3):
        b += r(10, 50 + 54 * reihe, 210, 8, "#a8683a", 1, 3.4)
        rng = random.Random(reihe + 2)
        x = 16
        while x < 200:
            w_ = rng.choice((13, 16, 19))
            h_ = rng.choice((32, 37, 41))
            b += r(
                x,
                50 + 54 * reihe - h_,
                w_,
                h_,
                rng.choice(("#1d7ca1", "#3aa01e", "#a5140d", "#e8b54a", "#9c6ade", "#5a7fb8")),
                2,
                3,
            )
            x += w_ + 1
    b += "".join(
        Gr(f"translate({326 + d_} {232 - 17 * i})", r(-34, 0, 68, 16, f, 3, 4) + r(20, 3, 12, 10, "#fff", 1, 0))
        for i, (d_, f) in enumerate(((0, ROT), (-5, BLAU), (4, GRUEN), (-2, "#e8b54a")))
    )
    b += blase_(326, 92, 112, 62, txt(0, -6, "Hund 1: klaut", 13) + txt(0, 11, "Hund 2: brav", 13), (-34, 34))
    return b + august(228, 254, 0.86, arme=("huefte", "vor"), blick=(0.4, 0.3), augen_="auf", mund="offen")


@titel("i273-9")
def _():
    """So sieht Kilian die Welt: mit Rahmen und Prozenten"""
    d = hunde_js(
        {"rasse": "pudel", "farbe": "#f4efe6", "maske": "#f4efe6", "ohrfarbe": "#dcd6cb"},
        {"rasse": "dackel", "farbe": "#9a4f22"},
    )
    b = (
        '<rect width="390" height="251" fill="#14262f"/>'
        + r(18, 16, 354, 219, "#cfeaf7", 22, 0)
        + P("M18 172Q190 156 372 172V214A22 22 0 0 1 350 235H40A22 22 0 0 1 18 214Z", "#9bd06f", 0)
    )
    b += hundchen(d[0], 112, 206, 1.3) + hundchen(d[1], 282, 212, 1.12)
    for x, y, b_, h_, t, f in (
        (42, 76, 146, 140, "Pudel 98 %", "#2f9e44"),
        (208, 130, 150, 92, "Dackel 94 %", "#e8590c"),
    ):
        b += (
            f'<rect x="{x}" y="{y}" width="{b_}" height="{h_}" rx="8" fill="none" stroke="{f}" stroke-width="5"/>'
            + r(x - 2, y - 27, 104, 27, f, 5, 0)
            + txt(x + 50, y - 8, t, 15, "#fff")
        )
    return b + '<rect x="18" y="16" width="354" height="219" rx="22" fill="none" stroke="#58e0ff" stroke-width="5"/>'


@titel("i273-10")
def _():
    """Tobias im Schnee, Kilian hält ihn für einen Wolf"""
    b = '<rect width="390" height="251" fill="#a9c6dc"/>' + P(
        "M-5 130L60 70L112 122L176 56L250 128L318 76L395 132V256H-5Z", "#e8f1f7", 4
    )
    b += P("M-5 168C80 150 250 178 395 158V256H-5Z", "#fbfdff", 4)
    rng = random.Random(4)
    b += "".join(ci(rng.uniform(5, 385), rng.uniform(5, 240), rng.uniform(1.8, 3.4), "#fff", 0) for _ in range(46))
    b += blase_(84, 56, 104, 46, txt(0, 10, "Ein Wolf!", 20), (14, 26))
    return (
        b
        + kilian(112, 236, 0.92, "x", nase="#ff4b3e", mund="bellt")
        + tobias(
            302, 250, 0.9, arme=("huefte", "huefte"), haelt=("", ""), augen_="genervt", mund="gerade", blick=(-1, 0)
        )
    )


@titel("i273-11")
def _():
    """Klaus Ter hat drei Gruppen zusammengetrieben"""
    b = isarwiese(stadt=False, baeume=False)
    H = hunde_js(
        *[{"beine": "kurz", "ohren": "schlapp", "farbe": f} for f in ("#a85c32", "#8d5a3a", "#b9763f")],
        *[{"rasse": "pudel", "farbe": f, "maske": f} for f in ("#f4efe6", "#d8a878")],
        *[{"rasse": "mops", "saat": s} for s in (3, 5)],
    )
    for x, y, a, c, f in ((92, 190, 84, 42, "#e8590c"), (216, 210, 72, 33, "#1971c2"), (318, 168, 66, 36, "#2f9e44")):
        b += f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{c}" fill="{f}" fill-opacity=".2" stroke="{f}" stroke-width="5" stroke-dasharray="11 8"/>'
    for i, (x, y, k, s) in enumerate(
        (
            (58, 188, 0.56, 0),
            (122, 184, 0.56, 1),
            (92, 220, 0.56, 0),
            (190, 232, 0.52, 0),
            (244, 234, 0.52, 1),
            (294, 188, 0.54, 0),
            (344, 190, 0.54, 1),
        )
    ):
        b += hundchen(H[i], x, y, k, bool(s))
    return b + klaus(196, 176, 0.62, arme=("huefte", "haelt"), blick=(0, 1))


@titel("i273-12")
def _():
    """Ron, das Neuron: drei Leitungen hinein, eine hinaus"""
    b = '<rect width="390" height="251" fill="#dcecf5"/>'
    for y, f, w in ((52, "#1971c2", 11), (126, "#1971c2", 6), (200, "#d9480f", 9)):
        b += L(f"M48 {y}L190 128", w + 6, TINTE) + L(f"M48 {y}L190 128", w, f)
    b += L("M200 128H346", 17, TINTE) + L("M200 128H346", 11, "#2f9e44")
    b += Gr(
        "translate(46 52)",
        ci(0, 0, 28, "#fff", 4.6)
        + P("M-11 6C-11 -14 11 -14 11 6L15 10H-15Z", "#ffd21f", 3.6)
        + ci(0, 14, 3.4, "#ffd21f", 2.6),
    )
    b += Gr(
        "translate(46 126)", ci(0, 0, 28, "#fff", 4.6) + P("M6 -15A15 15 0 1 0 13 9A12 12 0 0 1 6 -15Z", "#ffe14d", 3.6)
    )
    b += Gr(
        "translate(46 200)",
        ci(0, 0, 28, "#fff", 4.6)
        + ell(0, 5, 8, 7, "#846358", 3.4)
        + "".join(ci(a, c, 4, "#846358", 2.8) for a, c in ((-11, -3), (-4, -10), (4, -10), (11, -3))),
    )
    b += ci(200, 130, 78, "#fff6df", 5) + ron(200, 214, 0.94, arme=("ab", "ab"), haelt=("", ""))
    return b + blase_(330, 74, 88, 44, txt(0, 9, "Wuff!", 23), (-14, 26))


@titel("i273-13")
def _():
    """Gepetta redet, Madame Chat hat das Regelbuch"""
    b = raum_("#f6ecd9") + r(214, 176, 190, 80, "#a8683a", 4, 5) + r(206, 166, 200, 14, "#c98544", 4, 4.6)
    b += chat(300, 210, 0.78, arme=("huefte", "ab"), blick=(-1, 0), mund="gerade", augen_="auf")
    b += (
        r(214, 176, 190, 80, "#a8683a", 4, 5)
        + r(206, 166, 200, 14, "#c98544", 4, 4.6)
        + r(252, 192, 110, 34, "#fff", 4, 4)
        + txt(307, 215, "Empfang", 18)
    )
    b += gepetta(92, 214, 0.86, blick=(0.8, 0), fluegel_="hoch")
    b += blase_(182, 34, 96, 34, txt(0, 7, "Der Hund", 17), (-48, 20)) + blase_(
        212, 80, 92, 34, txt(0, 7, "bellt laut.", 16), (-62, 10)
    )
    return b + blase_(334, 26, 92, 34, txt(0, 7, "Pardon?", 17), (-16, 20))


@titel("i273-14")
def _():
    """Abschluss: Kilian mit Urkunde, alle jubeln"""
    b = isarwiese()
    rng = random.Random(9)
    b += "".join(
        Gr(
            f"translate({rng.uniform(8, 382):.0f} {rng.uniform(6, 130):.0f}) rotate({rng.uniform(0, 180):.0f})",
            r(-4, -2.5, 8, 5, rng.choice((GRUEN, BLAU, ROT, "#ffd21f")), 1, 0),
        )
        for _ in range(44)
    )
    for w_, x, y in (("inge", 46, 150), ("klaus", 100, 138), ("astrid", 292, 138), ("gorithmus", 346, 146)):
        b += kopf(w_, x, y, 64)
    b += bello(66, 262, 0.66, arme=("hoch", "hoch"), haelt=("", "")) + lea(
        332, 262, 0.66, arme=("hoch", "hoch"), haelt=("", "")
    )
    b += P("M128 226H262V256H128Z", "#fff", 4.6) + txt(195, 248, "1", 24)
    b += kilian(190, 226, 0.84, "stern", nase="#5fd13a", schwanz=-16)
    return b + Gr(
        "translate(150 176) rotate(-6)",
        r(-30, -22, 60, 42, "#fffdf0", 3, 4)
        + txt(0, -4, "KI", 17, BLAU)
        + L("M-18 8H10", 3, "#8fa3b0")
        + ci(18, 8, 6, ROT, 2.8),
    )


# ================= Bilder in den Stunden =================
def karte_(x, y, b_, h_, inhalt="", f="#fff", rx=12):
    return Gr(f"translate({x} {y})", r(0, 0, b_, h_, f, rx, 4.4) + inhalt)


def pfeil_(x1, y1, x2, y2, f="#41525b", w=7):
    a = math.atan2(y2 - y1, x2 - x1)
    ex, ey = x2 - 9 * math.cos(a), y2 - 9 * math.sin(a)
    sp = [(x2 - 15 * math.cos(a + s * 0.55), y2 - 15 * math.sin(a + s * 0.55)) for s in (-1, 1)]
    return L(f"M{x1:.1f} {y1:.1f}L{ex:.1f} {ey:.1f}", w, f) + P(
        f"M{x2:.1f} {y2:.1f}L{sp[0][0]:.1f} {sp[0][1]:.1f}L{sp[1][0]:.1f} {sp[1][1]:.1f}Z", f, 0
    )


@teil("kilian-teile", 420, 250)
def _():
    """Kilian groß, für das Spiel „Zeig drauf“"""
    return r(2, 2, 416, 246, "#e8f3de", 16, 4) + kilian(214, 232, 1.34)


@teil("bus-178", 640, 250)
def _():
    """Sensoren, Rechner, Aktoren am Bus"""
    o = (
        r(2, 2, 636, 246, "#e6f1f7", 16, 4)
        + P("M4 204H636V232A14 14 0 0 1 622 246H18A14 14 0 0 1 4 232Z", "#9aa9b0", 0)
        + L("M30 226H90M130 226H190M230 226H290M330 226H390M430 226H490M530 226H590", 5, "#fff")
    )
    o += bus(318, 204, 2.1)
    for d_ in (
        "M222 58C200 40 176 36 152 44",
        "M206 78C186 66 164 64 144 72",
        "M440 92C462 80 484 78 506 86",
        "M442 116C462 108 482 108 500 114",
    ):
        o += L(d_, 6, LICHT)
    for x, y, t, tx, ty in (
        (96, 42, "Sensoren", 236, 80),
        (540, 42, "Rechner", 360, 150),
        (540, 176, "Aktoren", 402, 190),
    ):
        o += pfeil_(x + (54 if x < 300 else -54), y, tx, ty, ROT, 5) + Gr(
            f"translate({x} {y})", r(-58, -19, 116, 38, "#fff", 10, 4) + txt(0, 7, t, 20)
        )
    return o


@teil("expertensystem", 640, 230)
def _():
    o = karte_(
        6,
        24,
        178,
        128,
        txt(89, 30, "Fakten", 21)
        + "".join(
            r(16, 44 + 27 * i, 146, 22, "#dff1f8", 6, 2.8) + txt(89, 60 + 27 * i, t, 13)
            for i, t in enumerate(("Lampe blinkt rot", "bellt leise", "frisst normal"))
        ),
    )
    o += karte_(
        226,
        6,
        188,
        164,
        txt(94, 30, "Regeln", 21)
        + "".join(
            r(14, 44 + 38 * i, 160, 32, "#fff3c4", 6, 2.8)
            + txt(94, 58 + 38 * i, a, 12)
            + txt(94, 72 + 38 * i, c, 12, BLAU)
            for i, (a, c) in enumerate(
                (("WENN rot UND leise", "DANN Akku schwach"), ("WENN Akku schwach", "DANN laden"), ("WENN …", "DANN …"))
            )
        ),
    )
    o += karte_(
        456,
        24,
        178,
        128,
        txt(89, 30, "Schluss", 21)
        + r(16, 50, 146, 26, "#fff0a8", 6, 2.8)
        + txt(89, 68, "Akku ist schwach", 13)
        + r(16, 86, 146, 26, "#bfe8aa", 6, 2.8)
        + txt(89, 104, "3 Stunden laden", 13),
    )
    o += pfeil_(186, 88, 222, 88) + pfeil_(416, 88, 452, 88)
    return (
        o
        + txt(95, 182, "Was sehen wir?", 16, "#41525b")
        + txt(320, 200, "Was wissen wir?", 16, "#41525b")
        + txt(545, 182, "Was folgt daraus?", 16, "#41525b")
    )


def brett(x, y, feld, q=17):
    """Kleines Bauernschachbrett, feld zum Beispiel HHH...KKK"""
    n = 3
    o = "".join(
        r(x + q * (i % n), y + q * (i // n), q, q, "#a5d389" if (i // n + i % n) % 2 else "#e6f5da", 0, 1.6)
        for i in range(9)
    )
    o += "".join(
        kopf("gorithmus" if c == "H" else "katze", x + q * (i % n) + q / 2, y + q * (i // n) + q / 2, q * 0.94)
        for i, c in enumerate(feld)
        if c != "."
    )
    return (
        o
        + f'<rect x="{x}" y="{y}" width="{q * n}" height="{q * n}" fill="none" stroke="#6b4a2b" stroke-width="3.4" rx="3"/>'
    )


@teil("bauernschach", 660, 214)
def _():
    """Ziehen, schlagen, gewinnen"""
    o = ""
    for i, (t, feld, pf) in enumerate(
        (
            ("ziehen: geradeaus", "HHH...KKK", ((1, 2, 1, 1),)),
            ("schlagen: schräg nach vorn", "H.H.H.KKK", ((0, 2, 1, 1), (2, 2, 1, 1))),
            ("gewonnen: letzte Reihe", "K.H.H...K", ()),
        )
    ):
        x = 6 + 222 * i
        innen = brett(36, 44, feld, 44) + "".join(
            pfeil_(58 + 44 * a, 66 + 44 * c - 12, 58 + 44 * p, 66 + 44 * q + 14, "#1971c2", 8) for a, c, p, q in pf
        )
        if i == 2:
            innen += '<circle cx="58" cy="66" r="25" fill="none" stroke="#ffd21f" stroke-width="6"/>'
        o += karte_(x, 6, 204, 202, txt(102, 30, t, 13.5) + innen)
    return o


@teil("spielbaum", 660, 296)
def _():
    """Der Hund ist dran. Die Ergebnisse unten sind mit KI.Schach nachgerechnet"""
    o = L("M330 84L110 132", 13, "#e09a00")
    o += L(
        "M330 84L330 132M330 84L550 132M110 196L50 236M110 196V236M110 196L170 236M330 196L300 236M330 196L360 236M550 196L490 236M550 196V236M550 196L610 236",
        6,
        "#8a5a33",
    )
    o += (
        brett(299, 18, "HHHK...KK", 21)
        + brett(79, 131, "H.HH...KK", 21)
        + brett(299, 131, "H.HKH..KK", 21)
        + brett(519, 131, "HH.K.H.KK", 21)
    )
    for x, sieger in ((50, "h"), (110, "h"), (170, "h"), (300, "h"), (360, "k"), (490, "k"), (550, "k"), (610, "h")):
        o += ci(x, 260, 25, "#ffe3c2" if sieger == "k" else "#dcd9ef", 4) + kopf(
            "katze" if sieger == "k" else "gorithmus", x, 260, 37
        )
    return (
        o
        + txt(190, 44, "Der Hund zieht.", 17, "#41525b")
        + txt(482, 44, "Drei Züge sind möglich.", 17, "#41525b")
        + txt(222, 166, "Katze zieht.", 15, "#41525b")
    )


@teil("naepfe", 640, 210)
def _():
    o = ""
    for x, t, L_, f in (
        (6, "vorher", (0, 1, 2), "#fff"),
        (226, "verloren: eines weg", (0, 2), "#fdeadd"),
        (446, "gewonnen: eines dazu", (0, 1, 1, 2), "#e2f4d8"),
    ):
        i = txt(94, 30, t, 16.5) + P("M30 92H158L144 150C140 162 48 162 44 150Z", ROT, 5)
        i += "".join(
            leckerli(
                94 + (j - (len(L_) - 1) / 2) * 32,
                84 - 9 * (j % 2),
                0.82,
                ("#f08a1d", "#2f6fd0", "#2f9e44")[c],
                -14 + 9 * j,
            )
            for j, c in enumerate(L_)
        )
        i += P("M30 92H158L155 105H33Z", "#c4281c", 0) + L("M30 92H158", 5)
        o += karte_(x, 6, 188, 190, i, f)
    return o


@teil("kreislauf", 620, 270)
def _():
    """Agent und Umgebung: Aktion, neuer Zustand, Belohnung"""
    o = karte_(
        10,
        62,
        190,
        150,
        Gr("translate(92 128) scale(.72)", kilian(0, 0, "froh", nase="#5fd13a")) + txt(95, 26, "Agent", 20),
    )
    u = Gr(
        "translate(14 36)",
        "".join(
            r(27 * (i % 6), 27 * (i // 6), 27, 27, "#bfe1a8" if (i // 6 + i) % 2 else "#d8efc6", 0, 1.4)
            for i in range(24)
        )
        + r(54, 27, 27, 27, "#3f7d3a", 4, 2.6)
        + stock(148, 94, 0.34, -28)
        + kopf("kilian", 13, 13, 24),
    )
    o += karte_(420, 62, 190, 150, txt(95, 26, "Umgebung", 20) + u)
    o += (
        L("M200 104C262 40 356 40 412 92", 8, BLAU)
        + P("M420 102L396 96L412 80Z", BLAU, 0)
        + L("M420 176C356 232 262 232 208 180", 8, "#e09a00")
        + P("M200 170L224 176L208 192Z", "#e09a00", 0)
    )
    return o + txt(310, 38, "Aktion: ein Schritt", 18, BLAU) + txt(310, 246, "neuer Ort und Belohnung", 18, "#8a5a00")


@teil("lea-etiketten", 640, 220)
def _():
    H = hunde_js(
        {"beine": "lang", "ohren": "steh", "schwanz": "ringel", "farbe": "#b9763f", "flecken": True},
        {"beine": "lang", "ohren": "steh", "farbe": "#e2b06a", "halsband": True},
        {"beine": "kurz", "fell": "zottelig", "farbe": "#8d6a4f"},
    )
    o = r(2, 2, 636, 216, "#e8f3de", 16, 4)
    for i, (h_, t, f) in enumerate(zip(H, ("klaut", "brav", "brav"), ("#ffb3a6", "#bfe8aa", "#bfe8aa"))):
        x = 92 + 150 * i
        o += karte_(x - 66, 30, 132, 156, hundchen(h_, 66, 108, 0.94) + etikett(66, 134, t, f, 1.1, 0, 74))
    return o + lea(
        552, 214, 0.86, arme=("haelt", "huefte"), haelt=(Gr("scale(-1 1)", etikettierer()), ""), blick=(-1, 0)
    )


@teil("gassibaum", 640, 300)
def _():
    """Beispiel für einen Entscheidungsbaum: Gehen wir Gassi?"""
    o = L(
        "M320 44V70M320 78C320 104 170 92 170 122M320 78C320 104 470 92 470 122M170 130C170 176 92 166 92 210M170 130C170 176 248 166 248 210M470 130C470 176 392 166 392 210M470 130C470 176 548 166 548 210",
        14,
        "#8a5a33",
    )
    o += (
        frageast(320, 52, "Regnet es?", 1.5)
        + frageast(170, 128, "Hast du einen Schirm?", 1.18)
        + frageast(470, 128, "Ist es heißer als 30 Grad?", 1.1)
    )
    for x, t, t2, f in (
        (92, "lange Runde", "mit Schirm", "#bfe8aa"),
        (248, "kurze Runde", "", "#ffe9a3"),
        (392, "erst am", "Abend", "#ffe9a3"),
        (548, "lange Runde", "", "#bfe8aa"),
    ):
        o += P(
            f"M{x - 62} 214C{x - 62} 196 {x + 62} 196 {x + 62} 214V250C{x + 62} 268 {x - 62} 268 {x - 62} 250Z", f, 4.4
        )
        o += txt(x, 229 if t2 else 239, t, 17) + (txt(x, 251, t2, 17) if t2 else "")
    for x, y, t in (
        (222, 92, "ja"),
        (418, 92, "nein"),
        (106, 172, "ja"),
        (236, 172, "nein"),
        (404, 172, "ja"),
        (536, 172, "nein"),
    ):
        o += r(x - 20, y - 12, 40, 23, "#fff", 7, 3) + txt(x, y + 5, t, 14)
    return o


@teil("drei-baeume", 660, 230)
def _():
    """Zu einfach, gerade richtig, auswendig gelernt"""

    def ast(x, y, l, w, t, rng, dick):
        if not t:
            return P(
                f"M{x:.0f} {y + 3:.0f}C{x - 9:.0f} {y - 3:.0f} {x - 8:.0f} {y - 14:.0f} {x:.0f} {y - 19:.0f}C{x + 8:.0f} {y - 14:.0f} {x + 9:.0f} {y - 3:.0f} {x:.0f} {y + 3:.0f}Z",
                rng.choice(("#2b8a3e", "#d9480f", "#2b8a3e")),
                2.4,
            )
        o = ""
        for s in (-1, 1):
            a = w + s * rng.uniform(17, 33)
            x2, y2 = x + l * math.sin(math.radians(a)), y - l * math.cos(math.radians(a))
            o += L(f"M{x:.0f} {y:.0f}L{x2:.0f} {y2:.0f}", dick, "#8a5a33") + ast(
                x2, y2, l * 0.76, a, t - 1, rng, max(2.2, dick * 0.66)
            )
        return o

    o = ""
    for x, t, tiefe, l, f in (
        (6, "zu einfach", 0, 0, "#fff6df"),
        (232, "gerade richtig", 2, 46, "#e2f4d8"),
        (458, "auswendig gelernt", 5, 29, "#fdeadd"),
    ):
        i = txt(98, 28, t, 17.5) + L("M98 196V140", 15, "#8a5a33")
        i += (
            ast(98, 142, l, 0, tiefe, random.Random(6), 10)
            if tiefe
            else Gr("translate(98 142) scale(1.8)", ast(0, 0, 0, 0, 0, random.Random(6), 1))
        )
        o += karte_(x, 6, 196, 212, i + L("M40 198H156", 5, "#8cc873"), f)
    return o


@teil("pixel", 640, 236)
def _():
    """Ein Bild, seine Bildpunkte, die Zahlen dahinter"""
    o = karte_(6, 10, 186, 200, kopf("katze", 93, 92, 150) + txt(93, 188, "So siehst du es.", 15.5))
    farben = [
        "#f0a044",
        "#f0a044",
        "#171210",
        "#ffe14d",
        "#ffe14d",
        "#171210",
        "#f0a044",
        "#f0a044",
        "#171210",
        "#ffe14d",
        "#171210",
        "#ffe14d",
        "#f0a044",
        "#f0a044",
        "#f0a044",
        "#fff3df",
        "#f0a044",
        "#f2798a",
        "#fff3df",
        "#fff3df",
        "#fff3df",
        "#171210",
        "#fff3df",
        "#fff3df",
        "#fff3df",
    ]
    grau = lambda f: round(sum(w * int(f[i : i + 2], 16) for w, i in ((0.3, 1), (0.59, 3), (0.11, 5))))
    a = "".join(r(18 + 30 * (i % 5), 14 + 30 * (i // 5), 30, 30, f, 0, 1.4) for i, f in enumerate(farben))
    z_ = "".join(txt(33 + 30 * (i % 5), 34 + 30 * (i // 5), str(grau(f)), 13) for i, f in enumerate(farben))
    o += karte_(227, 10, 186, 200, a + txt(93, 188, "viele Bildpunkte", 15.5)) + karte_(
        448, 10, 186, 200, z_ + txt(93, 188, "So sieht es Kilian.", 15.5)
    )
    return o + pfeil_(194, 104, 224, 104) + pfeil_(415, 104, 445, 104)


@teil("neuronen", 660, 250)
def _():
    """Links eine Nervenzelle, rechts das künstliche Neuron"""
    z_ = L(
        "M96 118L50 76M96 118L36 124M96 118L54 166M50 76L32 64M50 76L54 52M36 124L16 112M36 124L18 142M54 166L34 174M54 166L60 190",
        9,
        "#b58ad6",
    )
    z_ += L("M104 118H246M246 118L270 92M246 118L276 120M246 118L268 146", 9, "#b58ad6") + "".join(
        r(132 + 36 * i, 108, 28, 20, "#f3e3c0", 8, 3.4) for i in range(3)
    )
    z_ += ci(98, 118, 29, "#d3b3ea", 4.6) + ci(98, 118, 11, "#7d4fa8", 0)
    o = karte_(
        6,
        8,
        300,
        226,
        txt(150, 30, "Nervenzelle", 20) + z_ + txt(150, 212, "Signale kommen an, sie feuert oder nicht.", 13),
    )
    n = "".join(
        L(f"M52 {y}L172 118", w, f) + ci(44, y, 17, "#fff", 4) + txt(44, y + 6, t, 16)
        for y, w, f, t in ((66, 9, "#1971c2", "1"), (118, 5, "#1971c2", "0"), (170, 7, "#d9480f", "1"))
    )
    n += txt(112, 82, "2", 16, "#1971c2") + txt(112, 112, "1", 16, "#1971c2") + txt(116, 166, "−3", 16, "#d9480f")
    n += (
        L("M212 118H264", 8, "#b9c6cc")
        + ci(182, 118, 35, "#fff6df", 4.6)
        + txt(182, 113, "Summe", 13)
        + txt(182, 134, "−1", 19)
        + txt(282, 125, "0", 19)
    )
    return o + karte_(
        354,
        8,
        300,
        226,
        txt(150, 30, "Künstliches Neuron", 20) + n + txt(150, 212, "Zahlen kommen an, es rechnet.", 13),
    )


@teil("sprachmodell", 660, 210)
def _():
    o = ""
    for i, (t, a, c, f) in enumerate(
        (
            ("1. Lesen", "riesige Mengen Text", "Was folgt worauf?", "#e6f1f7"),
            ("2. Üben", "Menschen geben", "Beispielantworten vor", "#fff3c4"),
            ("3. Erziehen", "Gute Antworten bekommen", "eine Belohnung", "#e2f4d8"),
        )
    ):
        x = 6 + 222 * i
        innen = txt(102, 32, t, 20) + txt(102, 160, a, 13.5) + txt(102, 178, c, 13.5)
        innen += (
            "".join(
                r(60 + 6 * j, 104 - 14 * j, 76, 15, h_, 2, 3.4) for j, h_ in enumerate((ROT, BLAU, GRUEN, "#e8b54a"))
            )
            if i == 0
            else (
                blase_(74, 74, 92, 40, txt(0, 6, "Frage?", 16), (-16, 26))
                + blase_(136, 106, 92, 40, txt(0, 6, "Antwort!", 16), (26, 24))
                if i == 1
                else leckerli(70, 96, 1.5, "#f08a1d", -18)
                + Gr("translate(136 96)", L("M-18 2L-6 15L18 -14", 11, TINTE) + L("M-18 2L-6 15L18 -14", 6, "#2f9e44"))
            )
        )
        o += karte_(x, 6, 204, 196, innen, f)
        if i:
            o += pfeil_(x - 17, 104, x - 1, 104, w=5)
    return o


@teil("lernarten", 660, 236)
def _():
    H = hunde_js({"rasse": "dackel"}, {"rasse": "mops"}, {"rasse": "dackel", "saat": 8})
    o = ""
    drei = (
        (
            "überwacht",
            "mit Etiketten",
            hundchen(H[0], 62, 128, 0.62)
            + etikett(62, 150, "Dackel", "#ffe98a", 0.9, 0, 72)
            + hundchen(H[1], 148, 128, 0.62)
            + etikett(148, 150, "Mops", "#ffe98a", 0.9, 0, 62),
            "#fff6df",
        ),
        (
            "unüberwacht",
            "nach Ähnlichkeit",
            hundchen(H[0], 56, 108, 0.52)
            + hundchen(H[2], 66, 158, 0.52)
            + hundchen(H[1], 152, 134, 0.56)
            + "".join(
                f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{c}" fill="none" stroke="{f}" stroke-width="4.4" stroke-dasharray="9 7"/>'
                for x, y, a, c, f in ((62, 116, 50, 54, "#e8590c"), (152, 112, 40, 38, "#1971c2"))
            ),
            "#e6f1f7",
        ),
        (
            "verstärkend",
            "mit Belohnungen",
            Gr("translate(92 166) scale(.62)", kilian(0, 0, "stern", nase="#5fd13a"))
            + leckerli(172, 86, 1, "#f08a1d", -20),
            "#e2f4d8",
        ),
    )
    for i, (t, a, innen, f) in enumerate(drei):
        o += karte_(6 + 222 * i, 6, 204, 222, txt(102, 32, t, 20) + innen + txt(102, 206, a, 13), f)
    return o


@teil("schachtuerke", 300, 250)
def _():
    """Der Schachautomat mit dem Menschen darin, eigene Zeichnung"""
    o = (
        r(2, 2, 296, 246, "#f1e4cf", 16, 4)
        + r(36, 132, 228, 92, "#a8683a", 5, 5)
        + r(48, 144, 96, 68, "#5b3a20", 3, 4)
        + r(156, 144, 96, 68, "#c98544", 3, 4)
    )
    o += "".join(
        ci(x, y, q, "#d9a21b", 3) + ci(x, y, q * 0.3, "#5b3a20", 0)
        for x, y, q in ((180, 166, 12), (204, 184, 15), (230, 164, 10))
    )
    o += (
        ci(96, 168, 12, "#f2c9a0", 3.6)
        + P("M74 212C76 184 116 184 118 212Z", "#5a7fb8", 3.6)
        + L("M110 192L132 180", 6, "#f2c9a0")
    )
    o += r(92, 120, 116, 13, "#fff", 2, 3.6) + "".join(
        r(94 + 14 * i, 122, 14, 9, "#39474f" if i % 2 else "#fff", 0, 0) for i in range(8)
    )
    o += (
        P("M112 120C112 78 188 78 188 120Z", "#a5140d", 4.6)
        + ci(150, 62, 18, "#e8c48f", 4.2)
        + P("M130 54C126 28 174 28 170 54C160 46 140 46 130 54Z", "#fff", 4.2)
        + ci(150, 36, 5, "#ffd21f", 3)
    )
    o += ci(144, 62, 2.4, TINTE, 0) + ci(157, 62, 2.4, TINTE, 0) + L("M142 72C146 68 154 68 158 72", 4)
    return o + L("M122 100L104 116M178 100L196 114", 10, TINTE) + L("M122 100L104 116M178 100L196 114", 5, ROT)


# ================= Übersicht: der Übungsplatz =================
def spur(punkte, b=46):
    """Sandweg durch alle Punkte, an den Enden der Reihen mit Kurve"""
    d = f"M{punkte[0][0]} {punkte[0][1]}"
    for (x1, y1), (x2, y2) in zip(punkte, punkte[1:]):
        if abs(y1 - y2) < 12:
            d += f"L{x2} {y2}"
        else:  # eine Reihe höher, außen herum
            s = 1 if x1 > 0.5 * max(a for a, _ in punkte) else -1
            a = (max if s > 0 else min)(x1, x2) + s * 34
            d += f"C{a} {y1} {a} {y2} {x2} {y2}"
    return (
        L(d, b + 9, "#8a7a4e")
        + L(d, b, "#ecd9a6")
        + f'<path d="{d}" fill="none" stroke="#d6bd80" stroke-width="3" stroke-dasharray="3 17"/>'
    )


def bueschel(x, y, k=1):
    return Gr(f"translate({x} {y}) scale({k})", L("M-8 0L-11 -11M-2 0V-15M5 0L9 -12", 3.4, "#5f9e45"))


def pfote(x, y, w=0, k=1):
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        ell(0, 4, 6, 5, "#cdb477", 0)
        + "".join(ci(a, c, 2.6, "#cdb477", 0) for a, c in ((-7, -3), (-2.5, -7), (2.5, -7), (7, -3))),
    )


def zaun(x1, x2, y):
    x2 = x1 + 24 * ((x2 - x1) // 24)
    o = L(f"M{x1 - 8} {y - 15}H{x2 + 8}M{x1 - 8} {y - 5}H{x2 + 8}", 4, "#fff")
    return o + "".join(
        P(f"M{a - 4} {y + 3}V{y - 20}L{a} {y - 25}L{a + 4} {y - 20}V{y + 3}Z", "#fff", 2.6)
        for a in range(int(x1), int(x2) + 1, 24)
    )


def huette(x, y, k=1):
    """Vereinsheim der Hundeschule"""
    o = r(-62, -58, 124, 58, "#e8c48f", 3, 4.6) + "".join(
        L(f"M-60 {c}H60", 2.4, "#b98d52") for c in (-46, -33, -20, -8)
    )
    o += P("M-76 -56L0 -104L76 -56Z", ROT, 5) + r(-16, -40, 32, 40, "#7a4a21", 3, 4) + ci(9, -19, 2.6, "#ffd21f", 1.6)
    o += (
        r(-52, -44, 24, 20, "#dff3fd", 2, 3.6)
        + r(28, -44, 24, 20, "#dff3fd", 2, 3.6)
        + leckerli(0, -75, 0.72, "#fff6e0")
    )
    return Gr(f"translate({x} {y}) scale({k})", o)


def platz_(b, h, himmel, punkte, k=1, wo=(0.3, 0.58, 0.9)):
    """wo: Frauenkirche, Olympiaturm, Sonne"""
    o = f'<rect width="{b}" height="{h}" fill="#cfeefc"/>' + ci(b * wo[2], himmel * 0.34, 24 * k, "#ffe14d", 0)
    o += "".join(
        Gr(
            f"translate({b * a:.0f} {himmel * c:.0f}) scale({q * k})",
            P("M-40 10C-56 10 -54 -10 -38 -10C-34 -28 -6 -28 0 -14C10 -24 34 -18 32 -4C48 -4 46 10 34 10Z", "#fff", 0),
        )
        for a, c, q in ((0.43, 0.3, 1), (0.74, 0.2, 0.8))
    )
    o += frauenkirche(b * wo[0], himmel + 2, himmel * 0.0036) + olympiaturm(b * wo[1], himmel + 2, himmel * 0.0039)
    o += "".join(
        r(b * a, himmel - q * k, w * k, q * k + 4, "#e9dcc3", 1, 3)
        for a, w, q in (
            (0.16, 40, 26),
            (0.2, 28, 38),
            (0.37, 40, 24),
            (0.42, 26, 34),
            (0.47, 42, 20),
            (0.64, 34, 32),
            (0.7, 44, 20),
            (0.78, 30, 36),
            (0.83, 40, 22),
        )
    )
    o += P(f"M-5 {himmel}C{b * 0.3} {himmel - 6} {b * 0.7} {himmel + 7} {b + 5} {himmel - 3}V{h + 5}H-5Z", "#b7dc92", 4)
    a = himmel + 14 * k
    o += P(
        f"M-5 {a}C{b * 0.25} {a - 7} {b * 0.6} {a + 14} {b + 5} {a - 2}V{a + 26 * k}C{b * 0.6} {a + 44 * k} {b * 0.25} {a + 18 * k} -5 {a + 30 * k}Z",
        "#7cc4e2",
        4,
    )
    o += L(
        f"M{b * 0.08} {a + 13 * k}H{b * 0.15}M{b * 0.4} {a + 20 * k}H{b * 0.5}M{b * 0.78} {a + 14 * k}H{b * 0.88}",
        3.4,
        "#fff",
    )
    o += P(
        f"M-5 {a + 38 * k}C{b * 0.3} {a + 30 * k} {b * 0.6} {a + 52 * k} {b + 5} {a + 36 * k}V{h + 5}H-5Z", "#9bd06f", 4
    )
    return o + spur(punkte, 44 * k)


@teil("platz", 1000, 590)
def _():
    Q = [
        (90, 507),
        (270, 507),
        (450, 507),
        (630, 507),
        (810, 507),
        (910, 366),
        (730, 366),
        (550, 366),
        (370, 366),
        (190, 366),
        (100, 236),
        (310, 236),
        (520, 236),
        (750, 230),
    ]
    o = platz_(1000, 590, 104, Q)
    o += baum(846, 176, 0.9) + huette(912, 232, 0.92) + baum(968, 486, 1.2) + baum(24, 436, 1.05)
    o += zaun(150, 380, 300) + zaun(620, 852, 300) + zaun(250, 500, 438) + zaun(560, 740, 438)
    for x, y, k in (
        (60, 318, 1),
        (452, 292, 1.1),
        (560, 300, 0.9),
        (884, 290, 1),
        (190, 446, 1),
        (530, 440, 1.1),
        (778, 436, 1),
        (356, 572, 1),
        (180, 576, 1.1),
        (560, 574, 1),
        (728, 576, 1),
        (910, 570, 1.1),
        (420, 196, 0.9),
        (640, 186, 0.9),
    ):
        o += bueschel(x, y, k)
    for x, y, w in (
        (180, 500, 84),
        (360, 512, 92),
        (540, 500, 86),
        (640, 372, -92),
        (460, 360, -86),
        (280, 372, -94),
        (210, 230, 88),
        (416, 242, 92),
    ):
        o += pfote(x, y, w, 1.1)
    return o


@teil("platz-hoch", 500, 760)
def _():
    Q = [
        (85, 699),
        (250, 699),
        (415, 699),
        (415, 578),
        (250, 578),
        (85, 578),
        (85, 456),
        (250, 456),
        (415, 456),
        (415, 334),
        (250, 334),
        (85, 334),
        (85, 213),
        (280, 213),
    ]
    o = platz_(500, 760, 92, Q, 0.78, (0.67, 0.88, 0.53))
    o += huette(432, 206, 0.72) + zaun(120, 380, 276) + zaun(120, 380, 398) + zaun(120, 380, 520) + zaun(120, 380, 642)
    for x, y, k in (
        (30, 288, 1),
        (470, 276, 1),
        (30, 516, 1),
        (470, 400, 1),
        (30, 650, 1),
        (474, 640, 1),
        (180, 748, 1),
        (350, 750, 1),
    ):
        o += bueschel(x, y, k)
    return o


def geraet(nr):
    return teil(f"geraet-{nr}", 120, 120)


@geraet(1)
def _():
    return (
        koerbchen(60, 88, 0.52, False)
        + P("M18 62C26 46 94 46 102 62L96 78H24Z", "#e24a3b", 4.4)
        + koerbchen(60, 94, 0.52)
        + leckerli(60, 56, 0.8, "#fff6e0", -14)
    )


@geraet(2)
def _():
    o = "".join(
        r(x - 6, 20, 12, 92, "#fff", 3, 4.4)
        + r(x - 6, 34, 12, 14, ROT, 0, 0)
        + r(x - 6, 64, 12, 14, ROT, 0, 0)
        + r(x - 6, 20, 12, 92, "none", 3, 4.4)
        for x in (16, 104)
    )
    o += (
        r(20, 32, 80, 26, "#fff3c4", 4, 4.4)
        + txt(60, 51, "WENN", 18)
        + r(20, 68, 80, 26, "#dff1f8", 4, 4.4)
        + txt(60, 87, "DANN", 18, BLAU)
    )
    return o


@geraet(3)
def _():
    return r(8, 82, 104, 12, "#c98544", 4, 4.6) + L("M22 94V114M98 94V114", 8) + brett(33, 26, "H.H.H.K.K", 18)


@geraet(4)
def _():
    o = P("M22 30C14 50 14 76 22 98H98C106 76 106 50 98 30Z", "#c98544", 5) + L("M40 30V98M80 30V98", 7, "#6b4a33")
    o += (
        ell(60, 30, 38, 11, "#8a5a33", 4.6)
        + leckerli(46, 26, 0.72, "#f08a1d", -12)
        + leckerli(70, 22, 0.72, "#2f6fd0", 14)
        + leckerli(59, 14, 0.66, "#2f9e44", 4)
    )
    return o + leckerli(60, 66, 1, "#fff6e0")


@geraet(5)
def _():
    gras = L("M14 104L10 84M26 106L24 82M40 104L44 84M80 104L76 82M94 106L97 82M108 104L112 86", 5.4, "#3f7d3a")
    return (
        "".join(
            L(
                f"M{60 + 38 * math.cos(a):.0f} {52 + 38 * math.sin(a):.0f}L{60 + 49 * math.cos(a):.0f} {52 + 49 * math.sin(a):.0f}",
                5,
                "#e0a100",
            )
            for a in [math.pi / 4 * i + 0.4 for i in range(8)]
        )
        + stock(60, 58, 1.06, -26)
        + gras
    )


@geraet(6)
def _():
    return grill(60, 114, 1.12)


@geraet(7)
def _():
    w = "M60 114V76M60 80C60 62 34 64 34 46M60 80C60 62 86 64 86 46M34 46C34 36 20 36 20 24M34 46C34 36 47 36 47 24M86 46C86 36 73 36 73 24M86 46C86 36 100 36 100 24"
    o = L(w, 13, TINTE) + L(w, 7, "#8a5a33")
    for x, f in ((20, "#d9480f"), (47, "#2b8a3e"), (73, "#2b8a3e"), (100, "#d9480f")):
        o += P(f"M{x} 30C{x - 13} 24 {x - 11} 9 {x} 3C{x + 11} 9 {x + 13} 24 {x} 30Z", f, 3.8)
    return o + r(44, 72, 32, 20, "#fff3c4", 6, 3.8) + txt(60, 87, "?", 17)


@geraet(8)
def _():
    o = "".join(
        Gr(f"translate({60 + d_} {96 - 19 * i})", r(-44, 0, 88, 18, f, 3, 4.4) + r(28, 4, 15, 10, "#fff", 1, 0))
        for i, (d_, f) in enumerate(((0, ROT), (-5, BLAU), (4, GRUEN), (-3, "#e8b54a")))
    )
    return o + Gr(
        "translate(58 36) rotate(-6)",
        P(
            "M0 -4C-12 -14 -30 -14 -38 -8V-30C-28 -36 -10 -34 0 -25C10 -34 28 -36 38 -30V-8C30 -14 12 -14 0 -4Z",
            "#fff",
            4.2,
        )
        + L("M0 -25V-5", 3.4)
        + L("M-29 -24L-9 -21M-29 -16L-9 -13M29 -24L9 -21M29 -16L9 -13", 2.8, "#8fa3b0"),
    )


@geraet(9)
def _():
    o = (
        L("M60 62L32 114M60 62L88 114M60 62V112", 8)
        + r(22, 24, 76, 46, "#39474f", 9, 5)
        + r(44, 13, 30, 14, "#39474f", 4, 4.6)
    )
    return (
        o
        + ci(60, 47, 19, "#8fa3b0", 4.6)
        + ci(60, 47, 11.5, LICHT, 4)
        + ci(56, 43, 3.6, "#fff", 0)
        + ci(88, 33, 4, "#ff4b3e", 2.6)
    )


@geraet(10)
def _():
    """Schneehund"""
    o = (
        ell(60, 110, 46, 8, "#dbe9f2", 4)
        + ci(60, 84, 27, "#fff", 5)
        + P("M36 32L30 8L50 22ZM84 32L90 8L70 22Z", "#fff", 5)
        + ci(60, 42, 25, "#fff", 5)
    )
    o += (
        P("M39 28L36 17L47 24ZM81 28L84 17L73 24Z", "#f2b6b0", 0)
        + ci(50, 40, 3.6, TINTE, 0)
        + ci(70, 40, 3.6, TINTE, 0)
        + ell(60, 48, 5, 3.8, TINTE, 0)
        + L("M60 51V54M53 54Q57 59 60 54Q63 59 67 54", 3)
    )
    return (
        o
        + P("M38 60C50 68 70 68 82 60V69C70 77 50 77 38 69Z", ROT, 4)
        + r(70, 66, 11, 24, ROT, 3, 4)
        + ci(60, 86, 3, TINTE, 0)
        + ci(60, 97, 3, TINTE, 0)
    )


@geraet(11)
def _():
    o = ""
    for x, y, f, l_ in (
        (34, 48, "#1971c2", "#2f6fd0"),
        (86, 48, "#2f9e44", "#2f9e44"),
        (34, 98, "#e8590c", "#f08a1d"),
        (86, 98, "#9c36b5", "#c77ddb"),
    ):
        o += leckerli(x - 6, y - 23, 0.56, l_, -16) + leckerli(x + 8, y - 25, 0.56, l_, 20)
        o += P(
            f"M{x - 24} {y - 20}H{x + 24}L{x + 18} {y + 4}C{x + 16} {y + 9} {x - 16} {y + 9} {x - 18} {y + 4}Z", f, 4.4
        )
    return o


@geraet(12)
def _():
    o = (
        r(52, 66, 16, 50, "#8a5a33", 2, 4.6)
        + r(28, 12, 64, 62, "#e6eef2", 9, 5)
        + ci(60, 38, 16, "#ffd21f", 4.6)
        + ci(55, 33, 4, "#fff6c8", 0)
        + txt(60, 68, "Ron", 13)
    )
    return o + L(
        "M19 27C14 34 14 44 19 51M11 20C3 32 3 46 11 58M101 27C106 34 106 44 101 51M109 20C117 32 117 46 109 58",
        4.6,
        "#e08a00",
    )


@geraet(13)
def _():
    o = (
        L("M38 114V30M14 34H62M20 114H56", 9)
        + L("M38 112V32M16 34H60", 4, "#c98544")
        + P("M22 30C18 20 24 12 32 14C28 20 28 26 30 31Z", "#3fae8a", 3.4)
    )
    return (
        o
        + L("M88 62V104M70 110H106", 8)
        + r(72, 12, 32, 48, "#39474f", 16, 5)
        + L("M76 26H100M76 36H100M76 46H100", 3, "#8fa3b0")
        + P("M64 42C64 74 112 74 112 42", "none", 5)
    )


@geraet(14)
def _():
    o = (
        r(6, 78, 36, 36, "#eef4f7", 3, 4.6)
        + r(78, 88, 36, 26, "#eef4f7", 3, 4.6)
        + r(42, 60, 36, 54, "#fff", 3, 4.6)
        + txt(24, 103, "2", 20)
        + txt(60, 97, "1", 27, ROT)
        + txt(96, 108, "3", 17)
    )
    o += (
        P("M44 14H76C76 34 70 42 60 44C50 42 44 34 44 14Z", "#ffd21f", 4.6)
        + L("M44 20C32 20 34 34 47 34M76 20C88 20 86 34 73 34", 4.4)
        + L("M60 44V54M50 57H70", 6)
    )
    return o + txt(60, 33, "KI", 14)


@teil("kilian-steht", 240, 200)
def _():
    return kilian(119, 184, 0.92, "froh", nase="#5fd13a")


@teil("kilian-sitzt", 240, 200)
def _():
    return kilian(119, 184, 0.92, "stern", nase="#5fd13a", sitzt=True, schwanz=-10)


@teil("kilian-lauf", 240, 200)
def _():
    return kilian(119, 180, 0.92, "auf", nase="#ffd21f", schwanz=-22, beine=(34, -30, 28, -34), kopfw=-6)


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

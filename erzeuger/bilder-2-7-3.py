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
import math
import random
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
        else r(-8, 24, 16, 9, "#14262f", 3, 2.6) + L("M-4 24V33M0 24V33M4 24V33", 1.6, BLECH_H)
        if mund == "bellt"
        else L("M-8 29H8", 3.2)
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
    K += L("M-76 -80C-60 -85 -50 -85 -50 -85", 4, "#fff") + "".join(ci(a, -50, 2.6, BLECH_D, 1.8) for a in (-72, -60, 54))
    K += bein(-68, beine[2], True) + bein(60, beine[3], True)
    o += Gr("rotate(-24 -70 -20)", K) if sitzt else K
    hx, hy = (84, -128) if sitzt else (82, -102)
    # Halsband
    o += Gr(f"translate({hx - 10} {hy + 26}) rotate(28)", r(-13, -9, 30, 15, "#ffd21f", 6, 4))
    o += Gr(f"translate({hx} {hy}) rotate({kopfw}) scale(.86)", kilian_kopf(augen_, nase, ohr, mund))
    return an(x, y, k, o + vorn, spiegel)


# ================= Aufrecht stehende Hunde =================
def hund_(x, y, k, kopf_, fell, kleid, arme, haelt, schwanz="", vorn="", spiegel=False, kopfw=0, pfote=None, aermel=None):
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


def bello(x, y, k=1, arme=("huefte", "haelt"), haelt=("", None), blick=(0, 0), mund="offen", augen_="auf", vorn="", spiegel=False, kopfw=0):
    haelt = (haelt[0], leckerli(0, -14, 1.1, w=-20) if haelt[1] is None else haelt[1])
    schwanz = L("M30 -36C60 -40 74 -58 66 -80", 19, TINTE) + L("M30 -36C60 -40 74 -58 66 -80", 11, BERN)
    kl = rumpf("#fdf6ea") + P("M-44 -12C-48 -60 -42 -100 -18 -111C-26 -76 -28 -40 -22 -9C-32 -9 -40 -11 -44 -12Z", BERN, 0)
    kl += P("M44 -12C48 -60 42 -100 18 -111C26 -76 28 -40 22 -9C32 -9 40 -11 44 -12Z", BERN, 0) + P(RUMPF, "none", 5)
    K = P("M-36 -190C-58 -192 -64 -158 -56 -136C-46 -130 -36 -140 -33 -156Z", BERN_D, 4.6)
    K += P("M36 -190C58 -192 64 -158 56 -136C46 -130 36 -140 33 -156Z", BERN_D, 4.6)
    K += P("M-44 -158C-46 -192 -26 -206 0 -206C26 -206 46 -192 44 -158C44 -128 28 -112 0 -112C-28 -112 -44 -128 -44 -158Z", "#fdf6ea", 5)
    K += P("M-41 -152C-46 -190 -28 -203 -9 -203C-6 -184 -9 -160 -20 -148C-28 -143 -36 -145 -41 -152Z", BERN, 0)
    K += P("M41 -152C46 -190 28 -203 9 -203C6 -184 9 -160 20 -148C28 -143 36 -145 41 -152Z", BERN, 0)
    K += P("M-44 -158C-46 -192 -26 -206 0 -206C26 -206 46 -192 44 -158C44 -128 28 -112 0 -112C-28 -112 -44 -128 -44 -158Z", "none", 5)
    K += augen(0, -168, 12, 13.5, blick, augen_, BERN, 20, 6.4, wimpern=False)
    # Lefzen hängen über das Kinn
    K += P("M0 -150C-14 -156 -32 -148 -32 -130C-32 -116 -20 -108 -9 -113C-5 -115 -2 -119 0 -122C2 -119 5 -115 9 -113C20 -108 32 -116 32 -130C32 -148 14 -156 0 -150Z", "#fff", 3.8)
    K += nase_(-147, 1.1) + (P("M-7 -119C-8 -106 8 -106 7 -119Z", "#f2798a", 3) if mund == "offen" else "")
    hals = L("M-30 -109Q0 -94 30 -109", 9, TINTE) + L("M-30 -109Q0 -94 30 -109", 4, ROT) + fass(0, -88, 1.04)
    return hund_(x, y, k, K, "#fdf6ea", kl, arme, haelt, schwanz, hals + vorn, spiegel, kopfw, aermel=BERN)


# ---------- Dr. Inge Ferenz, die Dogge ----------
DOG, DOG_D, DOG_H = "#8b9ab3", "#56647d", "#c3ccdb"


def brille_(y, abstand=17, a=15, f="#a5140d"):
    return "".join(f'<circle cx="{s * abstand}" cy="{y}" r="{a}" fill="none" stroke="{f}" stroke-width="4"/>' for s in (-1, 1)) + L(
        f"M{a - abstand} {y - 2}Q0 {y - 7} {abstand - a} {y - 2}", 4, f
    )


def klemmbrett(w=8, k=1, zeilen=4):
    o = r(-21, -46, 42, 54, "#c98544", 4, 4) + r(-16, -38, 32, 42, "#fff", 2, 2.6) + r(-8, -50, 16, 9, "#9aa9b0", 3, 3)
    o += "".join(L(f"M-10 {-30 + 8 * i}H{(10, 6, 10, 3)[i % 4]}", 2.6, "#7e97a3") for i in range(zeilen))
    return Gr(f"rotate({w}) scale({k})", o)


def inge(x, y, k=1, arme=("zeigt", "vor"), haelt=("", None), blick=(0, 0), mund="froh", augen_="auf", vorn="", spiegel=False, kopfw=0):
    haelt = (haelt[0], klemmbrett() if haelt[1] is None else haelt[1])
    schwanz = L("M30 -38C58 -38 66 -60 76 -74", 13, TINTE) + L("M30 -38C58 -38 66 -60 76 -74", 6, DOG)
    kl = rumpf("#fff") + P("M-15 -112L0 -74L15 -112Z", DOG_H, 3.6) + L("M0 -74V-10", 3, "#9fb4be")
    kl += "".join(ci(7, b, 2.8, "#9fb4be", 0) for b in (-60, -42, -24))
    kl += L("M-16 -110C-20 -84 -12 -74 -4 -70M16 -110C20 -84 12 -74 4 -70", 4, "#2b3a42") + ci(0, -64, 8, "#c9d6de", 3.6)
    K = P("M-30 -196C-50 -200 -56 -178 -49 -160C-38 -160 -30 -172 -27 -184Z", DOG_D, 4.6)
    K += P("M30 -196C50 -200 56 -178 49 -160C38 -160 30 -172 27 -184Z", DOG_D, 4.6)
    K += P("M-33 -172C-34 -202 -18 -212 0 -212C18 -212 34 -202 33 -172C32 -150 29 -132 26 -122C20 -108 -20 -108 -26 -122C-29 -132 -32 -150 -33 -172Z", DOG, 5)
    K += P("M-23 -140C-23 -154 -12 -160 0 -160C12 -160 23 -154 23 -140C24 -122 14 -111 0 -111C-14 -111 -24 -122 -23 -140Z", DOG_H, 3.6)
    K += augen(0, -176, 11, 12.5, blick, augen_, DOG_H, 16, 6, wimpern=True) + brille_(-176, 16, 14.5)
    K += nase_(-150, 1.1) + maul(mund, -129)
    return hund_(x, y, k, K, DOG, kl, arme, haelt, schwanz, vorn, spiegel, kopfw, aermel="#fff")


# ---------- Professor Al Gorithmus, der Königspudel ----------
PUD, PUD_D, PUD_H = "#5b5f7e", "#3a3d55", "#8b90b5"


def locken(punkte, f=PUD_D, w=4.4):
    """Lockenwolke: erst alle Ränder, dann die Flächen, damit innen keine Linien bleiben"""
    o = "".join(ci(a, b, q + w * 0.7, TINTE, 0) for a, b, q in punkte) + "".join(ci(a, b, q - w * 0.3, f, 0) for a, b, q in punkte)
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


def algo(x, y, k=1, arme=("huefte", "haelt"), haelt=("", None), blick=(0, 0), mund="froh", augen_="auf", vorn="", spiegel=False, kopfw=0, hut=True):
    haelt = (haelt[0], zeigestock() if haelt[1] is None else haelt[1])
    schwanz = L("M30 -36C52 -40 58 -60 60 -74", 9, TINTE) + L("M30 -36C52 -40 58 -60 60 -74", 4, PUD) + locken([(62, -84, 13)])
    kl = rumpf("#7c2f3e") + P("M-15 -112L0 -58L15 -112Z", "#fff", 3.6) + "".join(ci(0, b, 3, "#ffd21f", 2) for b in (-50, -34, -18))
    K = P("M-31 -170C-32 -194 -18 -202 0 -202C18 -202 32 -194 31 -170C30 -148 22 -140 20 -126C17 -112 -17 -112 -20 -126C-22 -140 -30 -148 -31 -170Z", PUD, 5)
    K += P("M-16 -140C-16 -152 -8 -157 0 -157C8 -157 16 -152 16 -140C17 -124 10 -113 0 -113C-10 -113 -17 -124 -16 -140Z", PUD_H, 3.4)
    for s in (-1, 1):
        K += locken([(s * 38, -176, 13), (s * 44, -160, 14), (s * 42, -143, 14), (s * 46, -128, 12)])
    K += locken([(-21, -197, 14), (21, -197, 14), (-10, -208, 15), (11, -208, 15), (0, -199, 15)])
    K += augen(0, -172, 11, 12.5, blick, augen_, PUD_H, 15, 6, wimpern=False) + nase_(-149, 0.95) + maul(mund, -130)
    K += ('<circle cx="15" cy="-172" r="14.5" fill="none" stroke="#f2b90f" stroke-width="3.8"/>' + L("M28 -166Q34 -146 30 -122", 2.4, "#c98a05"))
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


def lea(x, y, k=1, arme=("huefte", "haelt"), haelt=("", None), blick=(0, 0), mund="froh", augen_="auf", vorn="", spiegel=False, kopfw=0):
    haelt = (haelt[0], etikettierer() if haelt[1] is None else haelt[1])
    schwanz = L("M30 -38C50 -44 56 -66 54 -86", 13, TINTE) + L("M30 -38C50 -44 56 -66 54 -86", 6, BEA) + L("M55 -74L54 -87", 6, "#fff")
    kl = rumpf("#fdf6ea") + P("M-30 -96C-14 -88 14 -88 30 -96L36 -12C18 -7 -18 -7 -36 -12Z", "#2f8f6b", 4.4) + L("M-26 -96L-30 -110M26 -96L30 -110", 5, "#2f8f6b")
    kl += P("M-20 -52H20V-28C20 -22 -20 -22 -20 -28Z", "#257656", 3.4) + etikett(-8, -56, "", k=0.5, w=-70) + etikett(8, -57, "", "#bfe3f5", 0.5, -105)
    K = P("M-34 -190C-60 -188 -66 -148 -54 -124C-42 -120 -33 -134 -32 -152Z", BEA_D, 4.6)
    K += P("M34 -190C60 -188 66 -148 54 -124C42 -120 33 -134 32 -152Z", BEA_D, 4.6)
    K += P("M-38 -162C-40 -192 -22 -204 0 -204C22 -204 40 -192 38 -162C36 -130 22 -114 0 -114C-22 -114 -36 -130 -38 -162Z", BEA, 5)
    K += P("M-7 -202C-4 -180 -6 -164 -14 -156C-26 -148 -27 -130 -20 -122C-12 -113 12 -113 20 -122C27 -130 26 -148 14 -156C6 -164 4 -180 7 -202Z", "#fdf6ea", 0)
    K += P("M-38 -162C-40 -192 -22 -204 0 -204C22 -204 40 -192 38 -162C36 -130 22 -114 0 -114C-22 -114 -36 -130 -38 -162Z", "none", 5)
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


def astrid(x, y, k=1, arme=("ab", "haelt"), haelt=("", None), blick=(0, 0), mund="froh", augen_="auf", vorn="", spiegel=False, kopfw=0, hut=True):
    haelt = (haelt[0], setzling(0.9) if haelt[1] is None else haelt[1])
    schwanz = L("M30 -40C44 -48 46 -62 46 -74", 12, TINTE) + L("M30 -40C44 -48 46 -62 46 -74", 5.6, FOX)
    kl = rumpf("#e8b54a") + P("M-32 -84H32L40 -12C18 -6 -18 -6 -40 -12Z", "#3f7d4f", 4.4) + L("M-25 -84L-30 -106M25 -84L30 -106", 6, "#3f7d4f")
    kl += r(-14, -62, 28, 20, "#356a43", 4, 3.2) + ci(-25, -80, 3, "#ffd21f", 2.2) + ci(25, -80, 3, "#ffd21f", 2.2)
    K = P("M-26 -196C-42 -206 -54 -192 -50 -172C-40 -170 -32 -178 -26 -186Z", FOX_D, 4.6)
    K += P("M26 -196C42 -206 54 -192 50 -172C40 -170 32 -178 26 -186Z", FOX_D, 4.6)
    K += P("M-33 -172C-34 -196 -18 -204 0 -204C18 -204 34 -196 33 -172C33 -158 33 -140 35 -124C26 -108 -26 -108 -35 -124C-33 -140 -33 -158 -33 -172Z", FOX, 5)
    K += P("M-31 -170C-32 -194 -18 -202 -5 -202C-3 -184 -6 -164 -16 -157C-24 -155 -30 -160 -31 -170Z", FOX_D, 0)
    K += P("M-33 -172C-34 -196 -18 -204 0 -204C18 -204 34 -196 33 -172C33 -158 33 -140 35 -124C26 -108 -26 -108 -35 -124C-33 -140 -33 -158 -33 -172Z", "none", 5)
    # Eckiger Bart
    K += P("M-25 -142C-20 -152 20 -152 25 -142L31 -126L24 -118L19 -110L11 -115L4 -107L-4 -113L-12 -107L-18 -115L-26 -113L-31 -126Z", "#efe3cb", 3.8)
    K += augen(0, -170, 11.5, 13, blick, augen_, "#efe3cb", 16, 6.2) + nase_(-149, 1) + maul(mund, -129)
    if hut:
        K += P("M-26 -194C-26 -220 26 -220 26 -194Z", "#f2cf73", 4.4) + P("M-26 -199H26V-191H-26Z", ROT, 3)
        K += P("M-60 -184C-40 -200 40 -200 60 -184C44 -176 -44 -176 -60 -184Z", "#f2cf73", 4.6)
    return hund_(x, y, k, K, FOX, kl, arme, haelt, schwanz, vorn, spiegel, kopfw, aermel="#e8b54a")


# ---------- August Wendig, der Mops, der alles auswendig lernt ----------
MOPS, MOPS_D = "#e8c48f", "#4b3a34"


def waelzer(w=0, k=1, t="A–Z", f="#1d7ca1"):
    o = r(-24, -58, 48, 62, f, 4, 4.4) + P("M-24 -4H24V6H-20C-26 6 -26 -4 -24 -4Z", "#fff", 3.6) + r(-15, -48, 30, 18, "#fff3c4", 2, 2.8)
    return Gr(f"rotate({w}) scale({k})", o + txt(0, -34.500, t, 13))


def august(x, y, k=1, arme=("huefte", "vor"), haelt=("", None), blick=(0, 0), mund="schief", augen_="auf", vorn="", spiegel=False, kopfw=0):
    haelt = (haelt[0], waelzer() if haelt[1] is None else haelt[1])
    schwanz = L("M34 -40C52 -46 60 -36 54 -28C48 -22 42 -32 50 -38", 11, TINTE) + L("M34 -40C52 -46 60 -36 54 -28C48 -22 42 -32 50 -38", 5, MOPS)
    kl = P("M-50 -12C-56 -60 -46 -108 0 -112C46 -108 56 -60 50 -12C22 -5 -22 -5 -50 -12Z", "#5a7fb8", 5)
    kl += P("M-14 -110L0 -84L14 -110Z", "#fff", 3.4) + P("M-5 -92L0 -84L5 -92L8 -54L0 -44L-8 -54Z", ROT, 3.2) + L("M-46 -62C-20 -56 20 -56 46 -62M-50 -38C-20 -30 20 -30 50 -38", 4, "#fff")
    K = P("M-34 -194C-56 -196 -58 -170 -50 -158C-40 -160 -32 -172 -30 -180Z", MOPS_D, 4.4)
    K += P("M34 -194C56 -196 58 -170 50 -158C40 -160 32 -172 30 -180Z", MOPS_D, 4.4)
    K += P("M-47 -156C-50 -190 -28 -203 0 -203C28 -203 50 -190 47 -156C45 -126 28 -112 0 -112C-28 -112 -45 -126 -47 -156Z", MOPS, 5)
    K += L("M-14 -196Q0 -188 14 -196M-10 -187Q0 -181 10 -187", 3, "#b98f5c")
    K += P("M-28 -138C-28 -155 -14 -160 0 -160C14 -160 28 -155 28 -138C28 -122 14 -114 0 -114C-14 -114 -28 -122 -28 -138Z", MOPS_D, 3.6)
    K += augen(0, -168, 14, 14.5, blick, augen_, MOPS, 24, 7.4, wimpern=False) + nase_(-151, 0.95, "#0f0a08")
    K += L("M-14 -129Q-7 -135 0 -134Q7 -135 14 -129", 3.4, "#0f0a08") if mund == "schief" else maul(mund, -131)
    return hund_(x, y, k, K, MOPS, kl, arme, haelt, schwanz, vorn, spiegel, kopfw, aermel="#5a7fb8")


# ---------- Tobias, der Husky ----------
HUS, HUS_D = "#7f8c98", "#4d5964"


def tobias(x, y, k=1, arme=("huefte", "winkt"), haelt=("", ""), blick=(0, 0), mund="froh", augen_="auf", vorn="", spiegel=False, kopfw=0):
    schwanz = P("M32 -34C62 -30 84 -58 66 -92C58 -98 46 -84 50 -70C52 -58 40 -50 30 -52Z", HUS, 4.8) + P("M66 -92C58 -98 48 -86 50 -74C58 -72 68 -80 66 -92Z", "#fff", 3.4)
    kl = rumpf("#fff") + P("M-44 -12C-48 -60 -42 -100 -18 -111C-30 -76 -32 -40 -26 -9ZM44 -12C48 -60 42 -100 18 -111C30 -76 32 -40 26 -9Z", HUS, 0) + P(RUMPF, "none", 5)
    K = P("M-36 -176L-38 -216L-8 -198Z", HUS_D, 5) + P("M36 -176L38 -216L8 -198Z", HUS_D, 5)
    K += P("M-31 -190L-33 -205L-20 -197Z", "#f2b6b0", 0) + P("M31 -190L33 -205L20 -197Z", "#f2b6b0", 0)
    K += P("M-40 -160C-42 -190 -24 -202 0 -202C24 -202 42 -190 40 -160C39 -140 30 -122 0 -112C-30 -122 -39 -140 -40 -160Z", "#fff", 5)
    K += P("M0 -201C24 -201 41 -190 39 -158C32 -166 26 -182 10 -182C4 -182 2 -172 0 -164C-2 -172 -4 -182 -10 -182C-26 -182 -32 -166 -39 -158C-41 -190 -24 -201 0 -201Z", HUS_D, 0)
    K += P("M-40 -160C-42 -190 -24 -202 0 -202C24 -202 42 -190 40 -160C39 -140 30 -122 0 -112C-30 -122 -39 -140 -40 -160Z", "none", 5)
    K += augen(0, -165, 11, 12.5, blick, augen_, HUS, 17, 0, wimpern=False)
    if augen_ != "zu":
        for s in (-1, 1):
            K += ci(s * 17 + blick[0] * 4.5, -164 + blick[1] * 5, 6.8, "#4db6e8", 2.4) + ci(s * 17 + blick[0] * 4.5, -164 + blick[1] * 5, 3, "#0b1a22", 0) + ci(s * 17 - 2 + blick[0] * 4.5, -166.500 + blick[1] * 5, 1.8, "#fff", 0)
    K += nase_(-144, 1) + maul(mund, -125)
    schal = P("M-34 -118C-18 -104 18 -104 34 -118L32 -100C16 -90 -16 -90 -32 -100Z", "#d8402f", 4.4) + P("M12 -98L26 -100L30 -60H14Z", "#d8402f", 4.2) + L("M14 -72H29M-20 -109L-17 -96M2 -106V-93", 4, "#fff")
    return hund_(x, y, k, K, "#fff", kl, arme, haelt, schwanz, schal + vorn, spiegel, kopfw, aermel=HUS)


# ---------- Klaus Ter, der Schäferhund ----------
SCHAEF, SCHAEF_D = "#cf9250", "#3b2d26"


def hirtenstab(w=6, l=118):
    d = f"M0 {l * 0.5:.0f}V-{l * 0.55:.0f}C0 -{l * 0.82:.0f} 26 -{l * 0.82:.0f} 24 -{l * 0.58:.0f}"
    return Gr(f"rotate({w})", L(d, 10, TINTE) + L(d, 4.6, "#a8743f"))


def klaus(x, y, k=1, arme=("huefte", "haelt"), haelt=("", None), blick=(0, 0), mund="froh", augen_="auf", vorn="", spiegel=False, kopfw=0, hut=True):
    haelt = (haelt[0], hirtenstab() if haelt[1] is None else haelt[1])
    schwanz = P("M32 -30C60 -26 78 -46 78 -74C64 -70 50 -56 30 -50Z", SCHAEF_D, 4.8)
    kl = P("M-48 -12C-54 -62 -44 -110 0 -116C44 -110 54 -62 48 -12C22 -5 -22 -5 -48 -12Z", "#4f6b3d", 5) + L("M0 -112V-8", 3.4, "#384d2b")
    kl += P("M-22 -112L0 -90L22 -112L14 -120H-14Z", "#dfe8d3", 3.6) + "".join(ci(a, b, 3, "#d9a21b", 2) for a in (-8, 8) for b in (-74, -50, -26))
    K = P("M-34 -174C-44 -196 -46 -214 -40 -226C-26 -220 -14 -208 -10 -196Z", SCHAEF_D, 5) + P("M34 -174C44 -196 46 -214 40 -226C26 -220 14 -208 10 -196Z", SCHAEF_D, 5)
    K += P("M-31 -190C-35 -200 -36 -208 -34 -214C-26 -210 -20 -204 -17 -198Z", "#e6b98c", 0) + P("M31 -190C35 -200 36 -208 34 -214C26 -210 20 -204 17 -198Z", "#e6b98c", 0)
    K += P("M-37 -164C-38 -192 -20 -202 0 -202C20 -202 38 -192 37 -164C35 -146 26 -138 24 -126C18 -110 -18 -110 -24 -126C-26 -138 -35 -146 -37 -164Z", SCHAEF, 5)
    K += P("M-10 -201C-14 -184 -10 -172 -8 -160C-22 -154 -24 -138 -22 -126C-16 -112 16 -112 22 -126C24 -138 22 -154 8 -160C10 -172 14 -184 10 -201Z", SCHAEF_D, 0)
    K += P("M-37 -164C-38 -192 -20 -202 0 -202C20 -202 38 -192 37 -164C35 -146 26 -138 24 -126C18 -110 -18 -110 -24 -126C-26 -138 -35 -146 -37 -164Z", "none", 5)
    K += augen(0, -170, 11.5, 12.5, blick, augen_, SCHAEF, 18, 6.2, wimpern=False) + nase_(-149, 1.05, "#0f0a08")
    K += L("M-12 -129Q-6 -122 0 -130Q6 -122 12 -129", 3.4, "#0f0a08") if mund == "froh" else maul(mund, -129)
    if hut:
        K += P("M-25 -196C-24 -222 24 -222 25 -196Z", "#8a6f4d", 4.4) + P("M-25 -201H25V-193H-25Z", "#4b3a28", 3)
        K += P("M-58 -188C-38 -202 38 -202 58 -188C42 -180 -42 -180 -58 -188Z", "#8a6f4d", 4.6)
    return hund_(x, y, k, K, SCHAEF, kl, arme, haelt, schwanz, vorn, spiegel, kopfw, aermel="#4f6b3d")


# ---------- Der neue Ron, ein Welpe ----------
RON, RON_D = "#f2c66b", "#cf9636"


def ron(x, y, k=1, arme=("ab", "winkt"), haelt=("", ""), blick=(0, 0), mund="offen", augen_="auf", vorn="", spiegel=False, kopfw=0, schild=True):
    schwanz = L("M24 -30C44 -36 50 -52 46 -66", 13, TINTE) + L("M24 -30C44 -36 50 -52 46 -66", 6.4, RON)
    o = schwanz + ell(-16, -5, 15, 9, RON, 4.2) + ell(16, -5, 15, 9, RON, 4.2)
    o += P("M-32 -10C-36 -46 -28 -78 0 -80C28 -78 36 -46 32 -10C16 -5 -16 -5 -32 -10Z", RON, 4.8) + ell(0, -32, 17, 21, "#fbe3ad", 0)
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 26, -66, RON, None, h, 14, 9)
    K = P("M-40 -150C-66 -150 -70 -112 -58 -92C-46 -88 -38 -102 -38 -118Z", RON_D, 4.6) + P("M40 -150C66 -150 70 -112 58 -92C46 -88 38 -102 38 -118Z", RON_D, 4.6)
    K += P("M-45 -122C-47 -156 -26 -168 0 -168C26 -168 47 -156 45 -122C43 -90 26 -76 0 -76C-26 -76 -43 -90 -45 -122Z", RON, 5)
    K += P("M-21 -98C-21 -110 -10 -114 0 -114C10 -114 21 -110 21 -98C21 -86 10 -79 0 -79C-10 -79 -21 -86 -21 -98Z", "#fbe3ad", 3.4)
    K += augen(0, -128, 13.5, 15.5, blick, augen_, RON, 20, 7.4, wimpern=False) + Gr("translate(0 42)", nase_(-149, 0.9)) + maul(mund, -92)
    o += Gr(f"rotate({kopfw} 0 -80)", K)
    if schild:
        o += Gr("translate(-4 -42) rotate(-6)", r(-25, -15, 50, 28, "#fff", 4, 3.4) + P("M-25 -6V-11A4 4 0 0 1 -21 -15H21A4 4 0 0 1 25 -11V-6Z", BLAU, 0) + txt(0, 8.500, "Ron", 14))
    return an(x, y, k, o + vorn, spiegel)


# ---------- Gepetta, der Papagei aus dem Sekretariat ----------
ARA, ARA_D, ARA_H = "#2fa37c", "#1c7257", "#ffd24a"


def gepetta(x, y, k=1, blick=(0, 0), schnabel="offen", augen_="auf", vorn="", spiegel=False, kopfw=0, stange=True, fluegel_="ab", headset=True):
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
    K += P("M-36 -142C-38 -172 -20 -186 0 -186C20 -186 38 -172 36 -142C34 -114 20 -100 0 -100C-20 -100 -34 -114 -36 -142Z", ARA, 5)
    for s in (-1, 1):
        K += ell(s * 18, -146, 15, 17, "#fff", 0)
    K += augen(0, -147, 11, 12.5, blick, augen_, ARA_H, 18, 6.2)
    if schnabel == "offen":
        K += P("M-8 -122C-8 -108 8 -108 8 -122Z", "#3b2d26", 3.4) + P("M-5 -118C-3 -111 3 -111 5 -118Z", "#f2798a", 0)
    K += P("M-13 -138C-9 -148 9 -148 13 -138C15 -126 7 -118 0 -110C-7 -118 -15 -126 -13 -138Z", "#4b4440", 4) + L("M-5 -138C-3 -141 0 -142 3 -141", 2.6, "#a79c95")
    if headset:
        K += L("M-36 -148C-38 -196 38 -196 36 -148", 9, TINTE) + L("M-36 -148C-38 -196 38 -196 36 -148", 4, "#39474f")
        K += r(-46, -160, 15, 28, "#39474f", 7, 4) + r(31, -160, 15, 28, "#39474f", 7, 4)
        K += L("M-39 -132C-40 -112 -26 -106 -14 -106", 3.6) + ci(-13, -106, 4.6, "#39474f", 3)
    o += Gr(f"rotate({kopfw} 0 -104)", K)
    return an(x, y, k, o + vorn, spiegel)


# ---------- Madame Chat, die Katze ----------
CHAT, CHAT_D = "#2c3238", "#14181b"


def katzenkopf(f=CHAT, weiss="#fff", innen="#f2b6b0", blick=(0, 0), augen_="auf", iris="#8fd14a", streifen="", mund="froh"):
    """Mitte bei (0, -160)"""
    K = P("M-40 -166L-42 -212L-10 -194Z", f, 5) + P("M40 -166L42 -212L10 -194Z", f, 5)
    K += P("M-34 -182L-36 -201L-21 -192Z", innen, 0) + P("M34 -182L36 -201L21 -192Z", innen, 0)
    K += P("M-45 -156C-46 -186 -26 -198 0 -198C26 -198 46 -186 45 -156C43 -128 24 -116 0 -116C-24 -116 -43 -128 -45 -156Z", f, 5)
    K += streifen + P("M0 -160C-8 -148 -24 -146 -24 -132C-24 -120 -12 -117 0 -117C12 -117 24 -120 24 -132C24 -146 8 -148 0 -160Z", weiss, 0)
    for s in (-1, 1):
        if augen_ == "zu":
            K += L(f"M{s * 20 - 11} -160Q{s * 20} -168 {s * 20 + 11} -160", 4, "#fff" if f == CHAT else TINTE)
        else:
            K += ell(s * 20, -162, 12, 13.5, iris, 3.8) + ell(s * 20 + blick[0] * 3, -162 + blick[1] * 3, 4, 10, "#0f0a08", 0) + ci(s * 20 - 3 + blick[0] * 3, -167 + blick[1] * 3, 2.4, "#fff", 0)
        K += L(f"M{s * 26} -138L{s * 56} -144M{s * 26} -132L{s * 56} -130", 2.6, "#fff" if f == CHAT else TINTE)
    K += P("M-6 -146H6L0 -139Z", "#f2798a", 2.8) + (L("M-9 -131Q-4 -126 0 -133Q4 -126 9 -131", 3.2) if mund == "froh" else Gr("translate(0 -131)", mund_(0, 0, mund, 0.8)))
    return K


def chat(x, y, k=1, arme=("huefte", "winkt"), haelt=("", ""), blick=(0, 0), mund="froh", augen_="auf", vorn="", spiegel=False, kopfw=0):
    schwanz = L("M30 -34C70 -30 78 -70 58 -96C50 -108 64 -118 70 -108", 15, TINTE) + L("M30 -34C70 -30 78 -70 58 -96C50 -108 64 -118 70 -108", 8, CHAT)
    kl = rumpf(CHAT) + P("M0 -112C-16 -90 -18 -50 0 -28C18 -50 16 -90 0 -112Z", "#fff", 0)
    hals = "".join(ci(a, -112 + (1 - (a / 30) ** 2) * 10, 5, "#fff", 2.6) for a in range(-30, 31, 10))
    hut = P("M-40 -190C-46 -214 -10 -222 14 -214C40 -208 44 -194 34 -188C14 -194 -18 -194 -40 -190Z", "#d8402f", 4.6) + L("M0 -216L3 -225", 5, "#d8402f")
    return hund_(x, y, k, katzenkopf(blick=blick, augen_=augen_, mund=mund) + hut, CHAT, kl, arme, haelt, schwanz, hals + vorn, spiegel, kopfw, pfote="#fff", aermel=CHAT)


TIGER = "#f0a044"
TIGERSTREIFEN = L("M-10 -196L-8 -184M0 -197V-182M10 -196L8 -184M-44 -152L-32 -150M-42 -142L-32 -142M44 -152L32 -150M42 -142L32 -142", 5, "#b4601a")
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
    o += "".join(L(f"M{a} {-34 + abs(a) * 0.07:.0f}L{a * 0.9:.0f} {-2 - abs(a) * 0.04:.0f}", 3, "#8a5a33") for a in range(-80, 81, 20))
    o += L("M-97 -24C-50 -10 50 -10 97 -24", 3, "#8a5a33")
    return Gr(f"translate({x} {y}) scale({k})", o)


@teil("kilian-schlaeft", 300, 170)
def _():
    o = r(4, 4, 292, 162, "#27455c", 16, 4)
    o += "".join(ci(a, b, q, "#ffe9a3", 0) for a, b, q in ((40, 30, 2.4), (250, 26, 3), (276, 66, 2), (22, 78, 2), (226, 54, 1.8)))
    o += P("M52 26A19 19 0 1 0 74 50A15 15 0 0 1 52 26Z", "#ffe14d", 3.6)
    # Traum: kleines Bauernschach
    o += ci(186, 74, 5, "#fff", 3) + ci(200, 62, 7.5, "#fff", 3)
    o += P("M206 50C196 26 218 8 240 14C262 2 288 18 284 38C292 58 270 70 252 62C234 72 210 66 206 50Z", "#fff", 4)
    feld_ = "".join(r(223 + 13 * a, 20 + 13 * b, 13, 13, "#a5d389" if (a + b) % 2 else "#e6f5da", 1.4, 0) for a in range(3) for b in range(3))
    o += feld_ + kopf("kilian", 229.5, 26.5, 12) + kopf("kilian", 242.5, 39.5, 12) + kopf("katze", 255.5, 52.5, 12) + kopf("katze", 229.5, 52.5, 12)
    o += koerbchen(124, 158, 1.02, False)
    o += Gr("translate(0 6)", r(60, 86, 116, 46, BLECH, 5, 22) + P("M96 86V132H84V86ZM124 86V132H112V86ZM152 86V132H140V86Z", "#5f9e45", 0))
    o = o.replace('"#5f9e45"', f'"{GRUEN}"', 1)
    o += Gr("translate(160 104) rotate(14) scale(.86)", kilian_kopf("zu", "#9fb0ba", mund="ernst"))
    o += koerbchen(124, 158, 1.02)
    return o + txt(206, 116, "z", 20, "#fff") + txt(220, 102, "z", 26, "#fff")


# ---------- Felder im Stöckchen-Garten ----------
@teil("feld-korb", 100, 100)
def _():
    return koerbchen(50, 78, 0.44, False) + P("M16 58C22 46 78 46 84 58L80 70H20Z", "#e24a3b", 4) + koerbchen(50, 82, 0.44)


def stock(x, y, k=1, w=0):
    o = L("M-34 0H34", 18, TINTE) + L("M14 -2L26 -20", 13, TINTE) + L("M14 -2L26 -20", 6, "#a8743f") + L("M-34 0H34", 10, "#a8743f")
    o += L("M-26 -2H-8M2 2H18", 2.4, "#7a4a21") + ci(-36, 0, 4.4, "#e8c48f", 3)
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", o)


@teil("feld-stock", 100, 100)
def _():
    strahlen = "".join(
        L(f"M{50 + 36 * math.cos(a):.0f} {50 + 36 * math.sin(a):.0f}L{50 + 45 * math.cos(a):.0f} {50 + 45 * math.sin(a):.0f}", 4.4, "#e0a100")
        for a in [math.pi / 4 * i + 0.4 for i in range(8)]
    )
    return strahlen + stock(50, 54, 0.9, -28)


@teil("feld-knochen", 100, 100)
def _():
    return leckerli(50, 52, 1.5, "#fff6e0", -24)


@teil("feld-pfuetze", 100, 100)
def _():
    o = P("M14 58C10 40 34 30 48 34C66 24 94 38 88 56C96 76 66 84 50 76C32 86 10 76 14 58Z", "#6fb7dd", 4.4)
    return o + L("M30 52C38 46 48 46 54 50M52 66C60 62 68 62 74 58", 4, "#dff3fd") + P("M70 20C76 28 78 32 70 34C62 32 64 28 70 20Z", "#6fb7dd", 3.4)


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

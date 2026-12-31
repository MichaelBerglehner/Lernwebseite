"""Bilder für Modul 2.8.5 (Vier im Bau): die vier Erdmännchen, Titelbilder, Aufträge und der Bau in der Übersicht.

Aufruf im Ordner der Webseite: python3 erzeuger/bilder-2-8-5.py             alles
                               python3 erzeuger/bilder-2-8-5.py i285-3 bau  nur diese Bilder

Ergebnis:
  bilder/informatik/i285.svg, i285-1.svg …   Titelbilder der Kacheln
  bilder/projekt/*.svg                       Szenen, Kammern und Aufträge
  bilder/figuren/suri.svg, kata.svg …        die Erdmännchen einzeln

Die Bausteine kommen aus bilder-2-4-2.py und den Dateien, die dort geladen werden. Kurze Namen von dort:
P Pfad, L Linie, ci Kreis, ell Ellipse, r Rechteck, txt Text, Gr Gruppe, an(x, y, k, …) an eine Stelle setzen.
Jedes Tier steht mit der Mitte seiner Füße auf dem Punkt (x, y), k ist der Maßstab.
"""

# ruff: noqa: F821 (viele Namen kommen erst beim Laden von bilder-2-4-2.py dazu)
import importlib.util
import math
import sys
from pathlib import Path

_dazu285 = sys.argv[1:]
sys.argv = ["x", "nichts"]
_s = importlib.util.spec_from_file_location("bilder242", Path(__file__).with_name("bilder-2-4-2.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("__")})
sys.argv = ["x"] + _dazu285
nur = _dazu285
ORDNER = Path("bilder/projekt")
TITEL, TEILE, FIGUREN = {}, {}, {}

titel = lambda name: merke(TITEL, name)
teil = lambda name, b=520, h=420: merke(TEILE, name, b, h)
# Figuren einzeln: Ausschnitt x, y, Breite, Höhe
figur = lambda name, *k: merke(FIGUREN, name, *k)


# ================= Die Erdmännchen =================
SAND, SAND_D, SAND_H, MASKE = "#dcb27c", "#b98548", "#fbeed6", "#4b3425"
GELB_ = "#ffd21f"
# Halstuch: Farbe und dunkler Ton
TUCH = {
    "suri": (SCHULGRUEN, "#2a7714"),
    "kata": (SCHULBLAU, "#125a76"),
    "kala": ("#d3261b", "#9c140d"),
    "hari": (GELB_, "#dca400"),
}

# Arme: Weg von der Schulter zur Pfote für die rechte Seite im Bild. Links wird gespiegelt.
ERDARM = {
    "vor": ((22, -112), (42, -98), (38, -80), (15, -82)),
    "ab": ((23, -112), (40, -96), (42, -76), (34, -58)),
    "huefte": ((22, -112), (54, -108), (54, -80), (28, -72)),
    "hoch": ((22, -114), (44, -118), (52, -140), (48, -164)),
    "winkt": ((22, -114), (46, -110), (58, -128), (62, -150)),
    "zeigt": ((22, -112), (42, -108), (60, -116), (76, -128)),
    "haelt": ((22, -112), (40, -100), (50, -94), (60, -98)),
    "auge": ((22, -114), (52, -116), (52, -146), (24, -162)),
    "kinn": ((22, -112), (44, -100), (40, -110), (13, -124)),
}


def erdarm(s, pose, haelt="", farbe=SAND):
    (a, b), (c, d), (e, f), (g, h) = ERDARM[pose]
    w = f"M{s * a} {b}C{s * c} {d} {s * e} {f} {s * g} {h}"
    pfote = ci(0, 0, 7, SAND_D, 3.4)
    return L(w, 19) + L(w, 11, farbe) + Gr(f"translate({s * g} {h})", haelt + pfote)


def erdkopf(blick=(0, 0), mund="froh", brille=False, hut="", brauen="", zu=False):
    """Kopf von vorn, der Hals liegt im Ursprung. Er ist etwa 74 hoch"""
    b = "".join(
        Gr(
            f"translate({s * 36} -44) rotate({s * 14})",
            ell(0, 0, 9, 12, MASKE, 4) + ell(s * -1, 1, 3.6, 6, "#7a5a44", 0),
        )
        for s in (-1, 1)
    )
    b += P(
        "M0 -78C24 -78 39 -64 39 -45C39 -29 27 -20 17 -10C11 -3 6 0 0 0S-11 -3 -17 -10C-27 -20 -39 -29 -39 -45C-39 -64 -24 -78 0 -78Z",
        SAND,
        4.6,
    )
    b += P("M-9 -77Q0 -66 9 -77M0 -76V-68", "none", 2.6, SAND_D)
    # helle Schnauze, darüber die dunkle Maske um die Augen
    b += P("M0 -36C10 -36 19 -26 17 -15C15 -6 8 -2.5 0 -2.5S-15 -6 -17 -15C-19 -26 -10 -36 0 -36Z", SAND_H, 0)
    for s in (-1, 1):
        b += Gr(f"translate({s * 17} -45) rotate({s * 24})", ell(0, 0, 14.5, 12, MASKE, 0))
        if zu:
            b += L(f"M{s * 10} -44Q{s * 17} -39 {s * 24} -45", 3.4, "#fff")
        else:
            b += ci(s * 16, -45.5, 9.2, "#fff", 0) + ci(s * 16 + blick[0] - s, -45 + blick[1], 5.6, "#160b05", 0)
            b += ci(s * 16 + blick[0] - s - 1.8, -47.2 + blick[1], 1.9, "#fff", 0)
    b += P("M-8 -28C-8 -34 8 -34 8 -28C8 -22 3 -19.5 0 -19.5S-8 -22 -8 -28Z", "#160b05", 0) + L(
        "M-3.5 -30Q-1 -31.5 2 -30.5", 1.8, "#7a6a60"
    )
    if mund == "offen":
        b += P("M-9.5 -16Q0 -13 9.5 -16Q9 -3.5 0 -3.5T-9.5 -16Z", "#8c1f14", 2.8) + P(
            "M-4 -6.5Q0 -9.5 4 -6.5Q3 -4 0 -4T-4 -6.5Z", "#f0756a", 0
        )
    elif mund == "streng":
        b += L("M0 -19.5V-14M-9 -10Q0 -15 9 -10", 2.8)
    elif mund == "pfiff":
        b += ci(0, -10, 4, "#8c1f14", 2.8)
    elif mund == "schief":
        b += L("M0 -19.5V-13M-8 -11Q1 -14 9 -9", 2.8)
    else:
        b += L("M0 -19.5V-14M-10 -14.5Q-5 -8 0 -13Q5 -8 10 -14.5", 2.8)
    if brauen == "streng":
        b += L("M-27 -60L-11 -54M27 -60L11 -54", 3.6)
    elif brauen == "hoch":
        b += L("M-26 -62Q-18 -68 -10 -63M26 -62Q18 -68 10 -63", 3.2)
    if brille:
        b += "".join(ci(s * 16, -45.5, 13.5, "none", 3.4, SCHULBLAU) for s in (-1, 1)) + L(
            "M-3 -47Q0 -49 3 -47M-29 -48L-36 -51M29 -48L36 -51", 3.2, SCHULBLAU
        )
    return b + hut


def bauhelm(farbe, w=0):
    """Helm für ein Erdmännchen, er sitzt auf dem Kopf aus erdkopf()"""
    b = P("M-35 -57C-36 -82 -20 -94 0 -94S36 -82 35 -57Q0 -68 -35 -57Z", farbe, 4.2)
    b += P("M-7 -93Q0 -98 7 -93L6 -66Q0 -67.5 -6 -66Z", "#fff", 3, e='fill-opacity=".45"')
    b += P("M-43 -55Q0 -71 43 -55Q46 -47 39 -48Q0 -61 -39 -48Q-46 -47 -43 -55Z", farbe, 3.8)
    return Gr(f"rotate({w} 0 -56)", b)


def halstuch(name):
    f, d = TUCH[name]
    b = P("M-25 -123Q0 -109 25 -123L28 -112Q14 -103 5 -101L0 -84L-9 -100Q-20 -104 -28 -112Z", f, 3.8)
    return b + L("M-19 -113Q0 -103 19 -113", 2.4, d) + ci(-2, -104, 4.4, d, 3)


def erdmaennchen(
    x,
    y,
    k=1,
    wer="suri",
    arme=("vor", "vor"),
    haelt=("", ""),
    blick=(0, 0),
    mund="froh",
    kopf=0,
    hut="",
    brille=False,
    brauen="",
    zu=False,
    spiegel=False,
    vorn="",
    hinten="",
    gurt=False,
    schwanz=1,
):
    """Ein Erdmännchen von vorn, etwa 200 hoch. wer: suri, kata, kala oder hari (Farbe vom Halstuch).
    arme: links und rechts im Bild, siehe ERDARM. haelt: Zeichnung in der Pfote, die Mitte liegt im Ursprung"""
    b = hinten
    sw = "M14 -12C40 2 62 -6 78 -26"
    b += Gr(f"scale({schwanz} 1)", L(sw, 13) + L(sw, 6, SAND) + L("M68 -15Q74 -20 78 -26", 6, MASKE))
    # Rumpf, schmal und aufrecht
    b += P("M-23 -124C-35 -104 -39 -66 -37 -34C-36 -12 -26 -2 0 -2S36 -12 37 -34C39 -66 35 -104 23 -124Z", SAND, 4.6)
    b += P("M0 -108C15 -108 24 -78 24 -46C24 -20 14 -8 0 -8S-24 -20 -24 -46C-24 -78 -15 -108 0 -108Z", SAND_H, 0)
    if gurt:
        b += P("M-37.5 -52Q0 -40 37.5 -52L37.5 -39Q0 -27 -37.5 -39Z", "#7a4a21", 3.6) + r(-8, -45, 16, 14, GELB_, 2, 3)
        b += (
            r(-32, -43, 13, 16, "#a8642c", 2, 3)
            + r(19, -43, 13, 16, "#a8642c", 2, 3)
            + L("M-29 -44V-54M-23 -44V-51", 3.4, "#c3ccd1")
        )
    # Füße
    for s in (-1, 1):
        b += P(
            f"M{s * 6} 0C{s * 4} -12 {s * 14} -17 {s * 25} -14C{s * 37} -12 {s * 42} -3 {s * 37} 2Q{s * 21} 5 {s * 6} 0Z",
            SAND,
            4,
        )
        b += L(f"M{s * 22} -4L{s * 24} 1M{s * 30} -5L{s * 33} 0", 2.4, MASKE)
    arm = [erdarm(s, a, h) if a else "" for s, a, h in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1]))]
    vorne = {"vor", "auge", "kinn"}
    b += "".join(z for z, a in zip(arm, arme) if a not in vorne)
    b += Gr(f"translate(0 -118) rotate({kopf})", erdkopf(blick, mund, brille, hut, brauen, zu))
    b += halstuch(wer) + "".join(z for z, a in zip(arm, arme) if a in vorne)
    return an(x, y, k, b + vorn, spiegel)


# ---------- Was die vier in der Hand haben ----------
def megafon(w=-18, farbe=SCHULGRUEN):
    b = (
        P("M-8 -7L30 -22V22L-8 7Z", farbe, 3.6)
        + P("M30 -24Q38 0 30 24Q24 0 30 -24Z", "#fff", 3.2)
        + r(-20, -8, 14, 16, "#fff", 3, 3.4)
    )
    return Gr(f"rotate({w})", b + P("M0 7L4 20H12L10 5Z", "#4a555c", 3))


def klemm(w=8, k=1, haken=(1, 1, 0)):
    """Klemmbrett mit Liste"""
    b = (
        r(-22, -30, 44, 58, "#a8642c", 4, 3.6)
        + r(-17, -22, 34, 45, "#fff", 1, 2.6)
        + r(-9, -35, 18, 11, "#c3ccd1", 3, 3)
    )
    for i, h in enumerate(haken):
        b += r(-13, -15 + i * 12, 7, 7, "#fff", 1, 2) + L(f"M-2 {-11 + i * 12}H12", 2.6, "#8b969b")
        if h:
            b += L(f"M-13 {-12 + i * 12}l3 4l6 -8", 3, SCHULGRUEN)
    return Gr(f"rotate({w}) scale({k})", b)


def schaufel(w=0, k=1):
    """Schaufel, die Pfote greift im Ursprung an den Stiel, das Blatt ist unten"""
    b = L("M0 -44V40", 9) + L("M0 -44V40", 3.6, "#c98a4b") + L("M-10 -46H10", 9) + L("M-10 -46H10", 3.6, "#c98a4b")
    b += P("M-13 36H13V54Q13 70 0 78Q-13 70 -13 54Z", "#c3ccd1", 3.8) + L("M0 42V60", 2.6, "#7c8a92")
    return Gr(f"rotate({w}) scale({k})", b)


def fernglas(k=1):
    """Fernglas, von vorn gesehen, vor den Augen"""
    b = r(-6, -6, 12, 12, "#4a555c", 2, 3.4)
    b += "".join(
        ci(s * 16, 0, 14.5, "#4a555c", 4)
        + ci(s * 16, 0, 9, "#8ed6f8", 3)
        + P(f"M{s * 16 - 5} -3Q{s * 16 - 3} -7 {s * 16 + 1} -6", "none", 2.6, "#fff")
        for s in (-1, 1)
    )
    return Gr(f"scale({k})", b)


def trillerpfeife(k=1):
    b = P("M-14 -6H6V-6Q18 -6 18 5T7 16Q-2 16 -4 6L-14 4Z", GELB_, 3) + ci(7, 5, 4, "#4a555c", 2.4)
    return Gr(f"scale({k})", b)


def hammer_(w=0, k=1):
    b = L("M0 -26V30", 9) + L("M0 -26V30", 3.8, "#c98a4b") + P("M-20 -38H10Q18 -36 20 -28L12 -24H-20Z", "#9aa7b0", 3.8)
    return Gr(f"rotate({w}) scale({k})", b)


SURI = dict(wer="suri", arme=("huefte", "haelt"), haelt=("", megafon()), mund="offen")
KATA = dict(
    wer="kata",
    arme=("haelt", "vor"),
    haelt=(
        klemm(-10),
        Gr(
            "rotate(-60) scale(.6)", P("M-26 -4H14L26 0L14 4H-26Z", "#ffb02e", 4) + P("M14 -4L26 0L14 4Z", "#f7dcb4", 4)
        ),
    ),
    brille=True,
    blick=(-2, 1),
)
KALA = dict(wer="kala", arme=("huefte", "haelt"), haelt=("", schaufel(4)), hut=bauhelm("#d3261b"), gurt=True, brauen="")
HARI = dict(wer="hari", arme=("auge", "auge"), vorn=Gr("translate(0 -163)", fernglas()), mund="pfiff")


def vier(x, y, k=1, weit=92, **o):
    """Alle vier nebeneinander"""
    return "".join(
        erdmaennchen(x + (i - 1.5) * weit * k, y, k, **{**f, **o}) for i, f in enumerate((SURI, KATA, KALA, HARI))
    )


FIG = (-92, -218, 184, 226)
figur("suri", *FIG)(lambda: erdmaennchen(0, 0, 1, **SURI))
figur("kata", *FIG)(lambda: erdmaennchen(0, 0, 1, **KATA))
figur("kala", *FIG)(lambda: erdmaennchen(0, 0, 1, **KALA))
figur("hari", *FIG)(lambda: erdmaennchen(0, 0, 1, **HARI))


# ---------- Weitere Haltungen für die Spalte links und für Szenen ----------
KARTE_ = Gr("rotate(6)", r(-26, -19, 52, 38, "#fff", 2, 3.4) + L("M-18 -9H16M-18 0H10M-18 9H14", 3, "#8b969b"))
GLUEH = (
    ci(0, -12, 15, "#fff3a0", 3.6) + r(-7, 2, 14, 12, "#9aa7b0", 2, 3) + L("M-5 -8Q0 -2 5 -8M0 -4V3", 2.4, "#d98a10")
)
# Lupe, die Pfote greift im Ursprung an den Griff
LUPE_ = (
    L("M0 0L9 -15", 9)
    + L("M0 0L9 -15", 4, "#7a4a21")
    + ci(17, -28, 15, "#dff3fd", 4.4)
    + P("M9 -32Q12 -38 19 -38", "none", 2.8, "#fff")
)
STIFT_ = Gr(
    "rotate(-58) scale(.72)", P("M-26 -4H14L26 0L14 4H-26Z", "#ffb02e", 4) + P("M14 -4L26 0L14 4Z", "#f7dcb4", 4)
)
STOPPUHR = Gr(
    "translate(4 -22)",
    r(-5, -25, 10, 8, "#9aa7b0", 2, 3)
    + ci(0, 0, 18, "#fff", 4)
    + L("M0 0V-11M0 0L7 5", 3.4)
    + ci(0, 0, 2.4, "#111", 0),
)

figur("suri-fragt", *FIG)(
    lambda: erdmaennchen(0, 0, 1, "suri", ("kinn", "zeigt"), blick=(3, -2), mund="offen", brauen="hoch")
)
figur("suri-zeigt", *FIG)(lambda: erdmaennchen(0, 0, 1, "suri", ("huefte", "zeigt"), blick=(3, 0), mund="offen"))
figur("kata-plant", *FIG)(
    lambda: erdmaennchen(
        0, 0, 1, "kata", ("haelt", "kinn"), (klemm(-10), ""), blick=(2, -3), mund="schief", brille=True
    )
)
figur("kata-idee", *FIG)(
    lambda: erdmaennchen(
        0,
        0,
        1,
        "kata",
        ("huefte", "hoch"),
        ("", Gr("translate(0 -14)", GLUEH)),
        blick=(3, -4),
        mund="offen",
        brille=True,
        brauen="hoch",
    )
)
figur("kala-baut", *FIG)(
    lambda: erdmaennchen(
        0,
        0,
        1,
        "kala",
        ("huefte", "hoch"),
        ("", hammer_(24)),
        blick=(2, -2),
        mund="offen",
        hut=bauhelm("#d3261b"),
        gurt=True,
    )
)
figur("kala-sauer", *FIG)(
    lambda: erdmaennchen(
        0, 0, 1, "kala", ("huefte", "huefte"), mund="streng", hut=bauhelm("#d3261b"), gurt=True, brauen="streng"
    )
)
figur("hari-lupe", *FIG)(
    lambda: erdmaennchen(0, 0, 1, "hari", ("huefte", "haelt"), ("", LUPE_), blick=(4, 3), mund="schief")
)
figur("hari-uhr", *FIG)(
    lambda: erdmaennchen(0, 0, 1, "hari", ("vor", "haelt"), ("", STOPPUHR), blick=(3, 1), mund="pfiff")
)
figur("vier-im-bau", -262, -218, 524, 226)(lambda: vier(0, 0, 1, 124))


# ================= Der Bau: Gänge und Kammern =================
ERDE, ERDE_D, WAND, WAND_H = "#9a6237", "#7b4a26", "#dcb481", "#f6e2b8"
GANG_Y = 14  # So weit liegt der Gang unter der Mitte einer Kammer
# Mitte jeder Kammer in der Übersicht. Dieselben Zahlen stehen in js/geschichten/bau.js
ORT = [
    (140, 212),
    (335, 212),
    (530, 212),
    (725, 212),
    (920, 212),
    (920, 330),
    (725, 330),
    (530, 330),
    (335, 330),
    (140, 330),
    (140, 452),
    (335, 452),
    (530, 452),
    (836, 452),
]


def kammer_(innen, b=170, h=104, licht=None):
    """Kammer mit Öffnungen links und rechts, damit der Gang hindurchführt. innen: Einrichtung, der Boden liegt bei h - 13"""
    m = h / 2 + GANG_Y
    o, u = m - 17, m + 17
    oben_ = (
        f"M0 {o}H9C5 {h * 0.2:.0f} 26 7 {b * 0.3:.0f} 7H{b * 0.7:.0f}C{b - 26} 7 {b - 5} {h * 0.2:.0f} {b - 9} {o}H{b}"
    )
    unten_ = f"M{b} {u}H{b - 9}C{b - 9} {h - 6} {b - 24} {h - 5} {b - 40} {h - 5}H40C24 {h - 5} 9 {h - 6} 9 {u}H0"
    b_ = P(oben_ + "V" + str(u) + unten_[unten_.index("H") :] + "Z", WAND, 0)
    lx, ly, lq = licht or (b / 2, h * 0.42, h * 0.34)
    b_ += ell(lx, ly, lq * 1.55, lq, WAND_H, 0)
    b_ += P(
        f"M10 {h - 15}H{b - 10}C{b - 12} {h - 6} {b - 26} {h - 6} {b - 40} {h - 6}H40C26 {h - 6} 12 {h - 6} 10 {h - 15}Z",
        "#c08a50",
        0,
    )
    return b_ + innen + L(oben_, 5) + L(unten_, 5)


kammer = lambda nr, b=170, h=104: merke(TEILE, f"kammer-{nr}", b, h)


@kammer(1)
def _():
    b = "".join(r(x, 70, 17, 21, "#a8642c", 3, 3) for x in (28, 50, 103, 125))
    b += ell(85, 66, 36, 9, "#c98a4b", 3.6) + r(80, 70, 10, 21, "#a8642c", 0, 3.2)
    b += r(76, 52, 13, 12, "#fff", 3, 2.8) + L("M89 55q6 1 0 7", 2.6) + L("M79 48q3 -5 0 -9M85 48q3 -5 0 -9", 2)
    b += "".join(
        P(f"M{x} 26l{5} 13l{5} -13Z", f, 2.4)
        for x, f in ((48, SCHULGRUEN), (62, SCHULBLAU), (98, "#d3261b"), (112, GELB_))
    ) + L("M40 24Q85 34 130 24", 2.4)
    return kammer_(b)


@kammer(2)
def _():
    b = r(34, 20, 102, 60, "#a8642c", 4, 4) + r(41, 27, 88, 46, "#e2b77f", 1, 0)
    z = [
        (47, 31, "#fff", -5),
        (70, 30, "#fff3a0", 4),
        (94, 32, "#d8f3c6", -3),
        (110, 48, "#fff", 6),
        (52, 51, "#cfe8f4", 5),
        (80, 52, "#fff", -4),
    ]
    b += "".join(
        Gr(
            f"translate({x} {y}) rotate({w})",
            r(0, 0, 17, 18, f, 1, 2.2) + L("M4 7H13M4 12H10", 1.6, "#8b969b") + ci(8.5, 1.5, 2, "#d3261b", 0),
        )
        for x, y, f, w in z
    )
    return kammer_(b + r(40, 80, 8, 12, "#a8642c", 0, 3) + r(122, 80, 8, 12, "#a8642c", 0, 3))


@kammer(3)
def _():
    b = (
        L("M85 0V40Q85 58 104 58", 15)
        + L("M85 0V40Q85 58 104 58", 8, "#c3ccd1")
        + L("M85 14H85.1M85 30H85.1", 15, "#8796a0")
    )
    b += P("M102 48L128 38Q134 58 128 78L102 68Z", GELB_, 3.6) + ell(129, 58, 5, 20, "#7a5a10", 3)
    b += r(28, 62, 34, 29, "#a8642c", 3, 3.4) + r(33, 54, 24, 9, "#fff", 1, 2.6) + L("M37 58.5H52", 1.8, "#8b969b")
    return kammer_(b + txt(45, 82, "?", 17, "#fff"), licht=(110, 48, 34))


@kammer(4)
def _():
    b = ""
    for x, y, q in (
        (40, 28, 5),
        (62, 40, 4),
        (86, 25, 6),
        (112, 36, 5),
        (132, 27, 4),
        (50, 56, 4),
        (122, 58, 5),
        (30, 46, 3.6),
        (100, 52, 3.6),
    ):
        b += (
            ci(x, y + q * 0.6, q * 2, "#fff6a8", 0)
            + ell(x - q * 0.9, y - q * 0.7, q, q * 0.6, "#fff", 1.6)
            + ell(x + q * 0.9, y - q * 0.7, q, q * 0.6, "#fff", 1.6)
        )
        b += ell(x, y - q * 0.5, q * 0.55, q * 0.75, "#4b3425", 1.4) + ell(
            x, y + q * 0.75, q * 0.62, q * 0.85, "#ffd21f", 1.6
        )
    b += P("M56 91V72Q56 66 62 66H108Q114 66 114 72V91Z", "#4b8f3a", 3.4) + P(
        "M50 91V80Q50 74 56 74T62 80V91ZM108 91V80Q108 74 114 74T120 80V91Z", "#5da749", 3.4
    )
    return kammer_(b, licht=(85, 42, 38))


@kammer(5)
def _():
    b = r(30, 18, 110, 58, "#fff", 3, 4)
    b += L("M30 33H140M52 18V76", 2, "#b9c3c8")
    b += "".join(
        r(x, y, w, 7, f, 2, 2)
        for x, y, w, f in (
            (56, 37, 26, SCHULGRUEN),
            (70, 47, 34, SCHULBLAU),
            (92, 57, 30, "#d3261b"),
            (112, 67, 24, GELB_),
        )
    )
    b += "".join(ci(41, 40.5 + i * 10, 2.6, f, 1.6) for i, f in enumerate((SCHULGRUEN, SCHULBLAU, "#d3261b", GELB_)))
    return kammer_(b + r(42, 76, 7, 15, "#a8642c", 0, 3) + r(121, 76, 7, 15, "#a8642c", 0, 3))


@kammer(6)
def _():
    b = (
        P("M36 56L62 46L88 56V84L62 93L36 84Z", "#d8b98a", 3.8)
        + L("M36 56L62 65L88 56M62 65V93", 3.4)
        + P("M36 56L24 48L50 39L62 46ZM88 56L100 48L74 39L62 46Z", "#e8cfa6", 3.4)
    )
    b += (
        Gr("translate(118 74)", ci(0, 0, 13, "#c98a4b", 3.6) + ci(0, 0, 5.5, "#fff", 3))
        + L("M130 78l14 5", 6)
        + L("M130 78l14 5", 2.6, "#e8cfa6")
    )
    b += Gr(
        "translate(124 36) rotate(38)",
        ci(-7, 14, 6, "none", 3.4)
        + ci(7, 14, 6, "none", 3.4)
        + P("M-4 9L5 -16L8 -14L0 10ZM4 9L-5 -16L-8 -14L0 10Z", "#c3ccd1", 2.4),
    )
    return kammer_(b)


@kammer(7)
def _():
    b = r(28, 18, 114, 44, "#a8642c", 3, 3.8) + r(34, 24, 102, 32, "#c98a4b", 1, 0)
    b += (
        Gr("translate(52 40) scale(.52)", hammer_(-16))
        + Gr("translate(82 38) scale(.5)", schaufel(8))
        + Gr("translate(112 38) scale(.56)", zange(0, 0))
    )
    b += r(34, 70, 100, 8, "#c98a4b", 2, 3.4) + r(42, 78, 8, 13, "#a8642c", 0, 3) + r(118, 78, 8, 13, "#a8642c", 0, 3)
    return kammer_(b + r(62, 61, 22, 9, "#d3261b", 2, 2.8) + ci(102, 64, 6, "#c3ccd1", 2.8))


@kammer(8)
def _():
    b = r(68, 12, 34, 74, "#2c363c", 9, 4) + "".join(
        ci(85, y, 9, f, 2.6) for y, f in ((26, "#7d2a25"), (48, GELB_), (70, "#2f5a22"))
    )
    b += ci(85, 48, 15, "#ffd21f", 0).replace("<circle", '<circle opacity=".35"') + r(80, 86, 10, 6, "#4a555c", 0, 3)
    m = (
        P("M0 0A22 22 0 0 0 44 0Z", "#3aa01e", 3.4)
        + P("M4.5 -1A17.5 17.5 0 0 0 39.5 -1Z", "#e8483b", 2)
        + "".join(ell(x, y, 1.5, 2.4, "#111", 0) for x, y in ((14, 6), (22, 9), (30, 6)))
    )
    return kammer_(b + Gr("translate(18 70)", m) + Gr("translate(112 70)", m), licht=(85, 48, 36))


@kammer(9)
def _():
    b = r(26, 16, 118, 75, "#a8642c", 3, 4)
    z = [
        SCHULGRUEN,
        "#fff",
        SCHULBLAU,
        GELB_,
        "#d3261b",
        "#fff",
        "#8a4fc4",
        SCHULBLAU,
        GELB_,
        SCHULGRUEN,
        "#fff",
        "#d3261b",
        SCHULBLAU,
        "#fff",
    ]
    for j, y in enumerate((22, 47, 72)):
        b += r(31, y, 108, 20 if j < 2 else 16, "#7a4a21", 1, 0)
        x = 33
        for i in range(9):
            w = (9, 12, 8, 11)[(i + j) % 4]
            hh = (18, 15, 17)[(i * 2 + j) % 3] - (2 if j == 2 else 0)
            if x + w < 138:
                b += r(x, y + (20 if j < 2 else 16) - hh, w, hh, z[(i + j * 5) % 14], 1, 2)
            x += w + 0.5
    return kammer_(b)


@kammer(10)
def _():
    b = r(48, 16, 74, 75, "#4a555c", 5, 4) + r(56, 25, 58, 54, "#dff3fd", 2, 3) + r(56, 72, 58, 7, "#2c363c", 0, 2.6)
    b += L("M60 32H110", 4, "#4a555c") + P("M78 28H92V38L85 45L78 38Z", "#9aa7b0", 2.8)
    b += P("M70 72L73 57Q85 48 97 57L100 72Z", GELB_, 3) + L("M71 66H99M72 61H98", 1.8, "#c98a10")
    b += ci(110, 85, 2.6, "#63d13e", 0) + Gr("translate(140 62) scale(.52)", spule(0, 0, 1, "#d3261b"))
    return kammer_(b + r(24, 78, 16, 13, "#c98a4b", 2, 3) + r(27, 66, 10, 12, SCHULBLAU, 2, 2.8))


@kammer(11)
def _():
    b = r(30, 64, 110, 9, "#fff", 2, 3.6) + r(38, 73, 7, 18, "#c3ccd1", 0, 3) + r(125, 73, 7, 18, "#c3ccd1", 0, 3)
    b += P("M48 34H60V46L68 62H40L48 46Z", "#dff3fd", 3.2) + P("M45 54H63L67 62H41Z", "#6bbf3a", 0) + L("M46 34H62", 4)
    b += (
        P("M80 30H90V58Q85 64 80 58Z", "#dff3fd", 3.2)
        + P("M81.5 44H88.5V57Q85 61 81.5 57Z", "#f0655a", 0)
        + L("M77 30H93", 3.6)
    )
    b += Gr("translate(112 63) scale(.8)", LUPE_)
    return kammer_(b)


@kammer(12)
def _():
    b = (
        P("M38 82V36L84 30V88Z", "#d3261b", 3.8)
        + P("M84 30L130 36V82L84 88Z", "#a5140d", 3.8)
        + r(94, 46, 26, 17, "#fff", 2, 2.8)
        + L("M99 52H115M99 57H110", 2, "#8b969b")
    )
    b += P("M60 33V52L66 47L72 51V31.5Z", GELB_, 2.6)
    b += "".join(funkel(x, y, q) for x, y, q in ((30, 30, 9), (140, 26, 10), (146, 62, 7), (26, 62, 6)))
    return kammer_(b)


@kammer(13)
def _():
    b = P("M20 12H150V30Q138 38 127 29Q116 38 106 29Q95 38 85 29Q75 38 64 29Q54 38 43 29Q32 38 20 30Z", "#c4302a", 3.4)
    b += P("M20 14H38Q42 50 28 91H20ZM150 14H132Q128 50 142 91H150Z", "#d3261b", 3.4)
    b += (
        r(38, 78, 94, 13, "#c98a4b", 1, 3.4)
        + L("M85 78V52", 3.6)
        + ell(85, 46, 5.5, 8, "#4a555c", 3)
        + ell(85, 74, 26, 4, WAND_H, 0)
    )
    return kammer_(b, licht=(85, 52, 34))


@kammer(14, 372, 128)
def _():
    b = wimpelkette(24, 26, 348, 26, 15, 10, 14, (SCHULGRUEN, SCHULBLAU, "#d3261b", GELB_), 2.6)
    for x, f, z in ((46, SCHULGRUEN, "3D"), (150, SCHULBLAU, "?"), (254, "#d3261b", "★")):
        b += (
            r(x + 4, 54, 6, 58, "#a8642c", 0, 3)
            + r(x + 66, 54, 6, 58, "#a8642c", 0, 3)
            + r(x, 84, 76, 28, "#c98a4b", 2, 3.6)
        )
        b += P(f"M{x - 5} 60L{x + 4} 42H{x + 72}L{x + 81} 60Z", f, 3.4) + "".join(
            P(f"M{x + 13 + i * 26} 42L{x + 8.5 + i * 28.5} 60H{x + 22.5 + i * 28.5}L{x + 24 + i * 26} 42Z", "#fff", 0)
            for i in range(2)
        )
        b += P(f"M{x - 5} 60L{x + 4} 42H{x + 72}L{x + 81} 60Z", "none", 3.4)
        b += ci(x + 38, 97, 9, "#fff", 2.6) + (
            stern(x + 38, 97, 7) if z == "★" else txt(x + 38, 102, z, 12 if len(z) > 1 else 15, f)
        )
    b += (
        P("M58 84V74Q66 66 74 74V84Z", GELB_, 2.8)
        + r(86, 70, 18, 14, "#8ed6f8", 2, 2.8)
        + r(164, 66, 26, 18, "#fff", 2, 2.8)
        + L("M169 72H185M169 78H180", 1.8, "#8b969b")
        + ci(210, 76, 8, "#f0655a", 2.8)
    )
    b += P("M272 84L280 66L288 84Z", SCHULGRUEN, 2.8) + r(298, 68, 14, 16, "#d8b98a", 1, 2.8)
    return kammer_(b, 372, 128, (186, 56, 40))


def laufend(name):
    """Ein Erdmännchen rennt nach rechts, die Füße liegen auf y = 0"""
    b = (
        L("M-28 -22C-46 -26 -52 -40 -62 -42", 10)
        + L("M-28 -22C-46 -26 -52 -40 -62 -42", 4.4, SAND)
        + L("M-56 -41L-62 -42", 4.4, MASKE)
    )
    b += "".join(L(d, 11) + L(d, 5.4, SAND_D) for d in ("M-20 -14L-34 -4L-42 -6", "M16 -16L34 -10L38 -2"))
    b += P("M-34 -26C-30 -42 6 -44 26 -40C38 -36 36 -18 22 -13C4 -6 -24 -6 -32 -14Z", SAND, 4)
    b += P("M-22 -11C-6 -6 12 -8 24 -15C14 -20 -10 -20 -22 -11Z", SAND_H, 0) + L(
        "M-18 -36L-20 -30M-8 -39L-10 -32M2 -40L0 -33", 2.4, SAND_D
    )
    b += "".join(L(d, 11) + L(d, 5.4, SAND) for d in ("M-24 -14L-12 -3L-4 -4", "M18 -16L10 -5L16 0"))
    # Kopf im Profil
    k = P("M22 -52C26 -68 50 -70 58 -58C64 -54 74 -48 72 -42C70 -36 56 -36 46 -36C32 -36 20 -42 22 -52Z", SAND, 4)
    k += P("M56 -40Q66 -38 71 -43L72 -46Q62 -50 54 -46Z", SAND_H, 0) + ci(72, -46, 4, "#160b05", 0)
    k += (
        ell(48, -54, 9, 7.5, MASKE, 0)
        + ci(49, -54.5, 5, "#fff", 0)
        + ci(50.5, -54.5, 3, "#160b05", 0)
        + ell(29, -56, 5, 7.5, MASKE, 3)
    )
    f, d = TUCH[name]
    k += P("M22 -46Q28 -32 44 -32L40 -25Q22 -26 16 -40Z", f, 3) + P("M20 -38L4 -34L10 -28L2 -24L22 -27Z", f, 2.8)
    return b + k


for _n in ("suri", "kata", "kala", "hari"):
    merke(TEILE, f"lauf-{_n}", 160, 96)(lambda n=_n: Gr("translate(76 88) scale(1.06)", laufend(n)))


def akazie(x, y, k=1):
    b = P(
        "M-5 0C-3 -30 -10 -48 -26 -62L-20 -66C-8 -58 -2 -50 0 -42C4 -56 12 -64 26 -70L30 -64C14 -54 6 -38 7 0Z",
        "#8a5a33",
        3.6,
    )
    b += P(
        "M-58 -58C-62 -74 -38 -84 -22 -78C-14 -92 16 -92 24 -80C42 -88 64 -76 58 -60C40 -52 -40 -50 -58 -58Z",
        "#6fae5a",
        4,
    )
    return an(x, y, k, b)


def steine_erde(n, x1, y1, x2, y2, saat, meide):
    import random

    z = random.Random(saat)
    b, m = "", 0
    while m < n:
        x, y, q = z.uniform(x1, x2), z.uniform(y1, y2), z.uniform(3, 8)
        if any(abs(x - a) < bb / 2 + 14 and abs(y - c) < hh / 2 + 12 for a, c, bb, hh in meide):
            continue
        b += ell(round(x), round(y), round(q * 1.4, 1), round(q, 1), z.choice((ERDE_D, "#b57a4a", "#8b5530")), 0)
        m += 1
    return b


@teil("bau-grund", 1180, 540)
def _():
    b = (
        r(-6, -6, 1192, 140, "#cfeefc", 0, 0)
        + ci(232, 38, 21, "#ffe14d", 3.6)
        + wolke(380, 40, 0.5)
        + wolke(912, 30, 0.42)
    )
    b += P("M-10 96Q200 60 420 84T860 74T1190 88V140H-10Z", "#d8edbf", 3)
    # Zaun, Akazien, Schild und Gerda
    b += akazie(470, 118, 0.86) + akazie(990, 116, 0.6)
    b += Gr("translate(742 120) scale(.72)", innen_figur("gerda"))
    b += (
        "".join(r(x, 88, 7, 34, "#c98a4b", 1, 3) for x in range(560, 900, 42))
        + L("M556 98H890M556 109H890", 6)
        + L("M556 98H890M556 109H890", 2.4, "#c98a4b")
    )
    b += (
        r(300, 74, 128, 34, "#fff", 4, 3.6)
        + r(318, 106, 7, 16, "#a8642c", 0, 3)
        + r(402, 106, 7, 16, "#a8642c", 0, 3)
        + txt(364, 98, "Hellabrunn", 19, SCHULGRUEN)
    )
    # Erde
    b += P("M-10 118Q300 112 600 118T1190 116V550H-10Z", ERDE, 4.4)
    b += P("M-10 118Q300 112 600 118T1190 116V128Q1000 136 800 128T400 130T-10 128Z", "#8fc65a", 4)
    b += P("M-10 268Q280 280 560 268T1190 272V300Q900 292 600 300T-10 296Z", "#a56b3e", 0) + P(
        "M-10 392Q300 384 600 392T1190 388V408Q880 414 580 406T-10 410Z", "#8f5a32", 0
    )
    meide = [(x, y, 372 if i == 13 else 170, 128 if i == 13 else 104) for i, (x, y) in enumerate(ORT)]
    b += steine_erde(66, 8, 140, 1172, 532, 11, meide)
    b += L("M1046 150q8 10 2 20t4 20M640 512q14 -6 24 2t24 0", 5) + L(
        "M1046 150q8 10 2 20t4 20M640 512q14 -6 24 2t24 0", 2, "#f0a7a0"
    )
    # Hügel am Eingang und Ausgang
    b += P("M-10 122C2 108 14 100 36 100S74 108 92 122Z", "#b57a4a", 4) + ell(36, 103, 16, 5, "#4a2c16", 3.4)
    b += P("M1094 122C1106 110 1120 106 1140 106S1170 112 1184 122Z", "#b57a4a", 4) + ell(
        1140, 109, 17, 5, "#4a2c16", 3.4
    )
    return b


@teil("messe-oben", 170, 118)
def _():
    b = (
        P("M44 46L104 12L166 46V104H44Z", "#fff", 4)
        + P("M44 46L104 12L166 46Z", SCHULGRUEN, 4)
        + P("M74 46L104 12L134 46V104H74Z", "#fff", 3.4)
        + P("M74 46L104 12L134 46Z", "#d3261b", 3.4)
    )
    b += (
        P("M88 104V74Q104 58 120 74V104Z", "#4a2c16", 3.4)
        + L("M104 12V-4", 3.4)
        + P("M104 -4H126L118 3L126 10H104Z", GELB_, 3)
    )
    return Gr("translate(-6 6) scale(.94)", b) + konfetti(16, 10, 6, 40, 90, 5, g=6)


def innen_figur(name):
    """Tier aus bilder/figuren ohne Rahmen, verschoben auf die Mitte am Boden"""
    t = Path(SEITE, "bilder/figuren", f"{name}.svg").read_text("utf-8")
    return Gr("translate(-95 -165)", t[t.index(">") + 1 : t.rindex("</svg>")])


# ================= Der Zappelwürfel: Karls Auftrag, an dem die vier alles vormachen =================
SEITEN_W = ("#6bbf3a", "#35a7d8", "#ffd21f")


def maennchen(nr, farbe="#11181b", w=7):
    """Strichmännchen macht Übung nr (1 bis 6), Mitte im Ursprung, etwa 84 hoch"""
    kopf = lambda x, y: ci(x, y, 9.5, "#fff", w * 0.72, farbe)
    l_ = lambda d, q=w: L(d, q, farbe)
    if nr == 1:  # Arme hoch
        return l_("M0 -18V14M0 14L-13 40M0 14L13 40M0 -12L-22 -36M0 -12L22 -36") + kopf(0, -28)
    if nr == 2:  # auf einem Bein
        return l_("M0 -18V14M0 14V40M0 14L20 20L10 34M0 -10L-24 -12M0 -10L24 -12") + kopf(0, -28)
    if nr == 3:  # Kniebeuge
        return l_("M-4 -6L-8 20M-8 20L16 18L8 40M-4 0L22 -4") + kopf(0, -17)
    if nr == 4:  # Zehenspitzen
        return (
            l_("M0 -22V8M0 8L-7 34L-1 38M0 8L8 34L14 38M0 -14L-12 4M0 -14L12 4")
            + kopf(0, -33)
            + l_("M-26 30V14M-32 20L-26 13L-20 20M28 30V14M22 20L28 13L34 20", w * 0.62)
        )
    if nr == 5:  # Schultern kreisen
        return (
            l_("M0 -16V14M0 14L-12 40M0 14L12 40M0 -10L-15 -2L-10 14M0 -10L15 -2L10 14")
            + kopf(0, -28)
            + l_("M-24 -18A11 11 0 1 0 -18 -2M24 -18A11 11 0 1 1 18 -2", w * 0.62)
        )
    return (
        l_("M0 -16V14M0 14L-12 40M0 14L12 40M0 -10L-18 8M0 -10L18 8")
        + kopf(0, -28)
        + l_("M-27 4q-5 4 0 8t0 8M27 4q5 4 0 8t0 8M-35 6q-4 4 0 7M35 6q4 4 0 7", w * 0.6)
    )  # Hände ausschütteln


def zappelwuerfel(x, y, k=1, z=(1, 2, 4), farben=SEITEN_W, w=0):
    """Würfel in Raumansicht, (x, y) ist die Mitte unten an der vorderen Ecke. z: Übungen rechts, links, oben"""
    a, h = 52, 60  # halbe Breite und Kantenlänge im Bild
    s = 30
    b = (
        P(f"M0 0L{a} {-s}V{-s - h}L0 {-h}Z", farben[0], 4.4)
        + P(f"M0 0L{-a} {-s}V{-s - h}L0 {-h}Z", farben[1], 4.4)
        + P(f"M0 {-h}L{a} {-s - h}L0 {-2 * s - h}L{-a} {-s - h}Z", farben[2], 4.4)
    )
    b += f'<g transform="matrix(.52 -.3 0 .6 26 -45)">{maennchen(z[0])}</g><g transform="matrix(.52 .3 0 .6 -26 -45)">{maennchen(z[1])}</g>'
    b += f'<g transform="matrix(.42 .242 -.42 .242 0 -91)">{maennchen(z[2])}</g>'
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b)


for _i in range(1, 7):
    merke(TEILE, f"uebung-{_i}", 120, 110)(
        lambda i=_i: r(4, 4, 112, 102, ("#d8f3c6", "#cfe8f4", "#fff3b0", "#f9d3cf", "#e4d6f6", "#ffe2c2")[i - 1], 14, 4)
        + Gr("translate(60 52)", maennchen(i))
    )


@teil("wuerfel", 130, 130)
def _():
    return zappelwuerfel(65, 122, 1.0)


# ================= Titelbilder =================
def erdhuegel(x, y, k=1, loch=True):
    b = P("M-92 2C-84 -30 -52 -46 -34 -50C-18 -54 18 -54 34 -50C52 -46 84 -30 92 2Z", "#b57a4a", 4.4)
    b += "".join(
        ell(a, c, q, q * 0.7, ERDE_D, 0) for a, c, q in ((-58, -14, 5), (52, -18, 5), (68, -8, 4), (-36, -34, 4))
    )
    return an(x, y, k, b + (ell(0, -44, 30, 10, "#4a2c16", 4) if loch else ""))


def savanne(y=206):
    b = W("#cfeefc") + P(f"M-10 {y - 26}Q90 {y - 58} 210 {y - 40}T400 {y - 34}V{y + 20}H-10Z", "#d8edbf", 3)
    return b


def guck(x, y, k, wer, **o):
    """Ein Erdmännchen schaut bis zum Bauch aus einem Loch, (x, y) ist der Rand des Lochs"""
    n = f"g{wer}{x}{y}".replace(".", "_").replace("-", "m")
    b = ell(x, y, 40 * k, 12 * k, "#4a2c16", 4)
    b += f'<clipPath id="{n}"><rect x="{x - 130 * k}" y="{y - 230 * k}" width="{260 * k}" height="{231 * k}"/></clipPath><g clip-path="url(#{n})">{erdmaennchen(x, y + 78 * k, k, wer, **o)}</g>'
    return b + P(f"M{x - 40 * k} {y}Q{x} {y + 17 * k} {x + 40 * k} {y}", "none", 4)


@titel("i285")
def _():
    b = savanne() + akazie(352, 198, 0.8) + boden(204, "#e3cf9a") + erdhuegel(120, 210, 0.86)
    b += "".join(erdmaennchen(x, 246, 0.6, **f) for x, f in ((76, SURI), (158, KATA), (240, KALA), (322, HARI)))
    return b


@titel("i285-1")
def _():
    b = savanne(212) + boden(208, "#e3cf9a")
    # Melone auf dem Pfosten, nur zusammen kommt man heran
    m = (
        P("M-24 0A24 24 0 0 0 24 0Z", "#3aa01e", 3.8)
        + P("M-19 -1A19 19 0 0 0 19 -1Z", "#e8483b", 2.4)
        + "".join(ell(x, y, 1.6, 2.6, "#111", 0) for x, y in ((-9, 7), (0, 11), (9, 7)))
    )
    b += r(292, 104, 13, 112, "#c98a4b", 1, 4) + r(258, 98, 82, 11, "#a8642c", 2, 4) + Gr("translate(299 88)", m)
    # Räuberleiter
    b += erdmaennchen(206, 248, 0.42, "kala", ("hoch", "hoch"), mund="streng", hut="", brauen="streng")
    b += erdmaennchen(207, 171, 0.42, "suri", ("huefte", "zeigt"), mund="offen", blick=(3, -1), hinten="", schwanz=0.7)
    b += erdmaennchen(78, 246, 0.5, "kata", ("haelt", "zeigt"), (klemm(-10), ""), brille=True, blick=(3, -3))
    return b + guck(
        354, 236, 0.44, "hari", arme=("auge", "auge"), vorn=Gr("translate(0 -163)", fernglas()), mund="pfiff"
    )


@titel("i285-2")
def _():
    b = W("#f1d9ae") + P("M-6 214H396V258H-6Z", "#c08a50", 4.4)
    b += (
        r(112, 74, 214, 118, "#a8642c", 6, 5)
        + r(122, 84, 194, 98, "#e2b77f", 2, 0)
        + r(136, 190, 12, 28, "#a8642c", 0, 4)
        + r(290, 190, 12, 28, "#a8642c", 0, 4)
    )
    farben = ("#fff", "#fff3a0", "#d8f3c6", "#cfe8f4", "#f9d3cf", "#fff", "#e4d6f6", "#fff3a0", "#fff")
    for i, f in enumerate(farben):
        x, y, w = 134 + (i % 5) * 37, 90 + (i // 5) * 45, (-5, 4, -3, 6, -2)[i % 5]
        b += Gr(
            f"translate({x} {y}) rotate({w} 14 17)",
            r(0, 0, 28, 35, f, 1, 3) + L("M6 14H22M6 21H22M6 28H16", 2.2, "#8b969b") + ci(14, 3, 3.4, "#d3261b", 1.6),
        )
    b += erdmaennchen(62, 246, 0.68, "suri", ("huefte", "zeigt"), mund="offen", blick=(3, -1))
    return b + erdmaennchen(348, 246, 0.66, "kata", ("zeigt", "vor"), ("", STIFT_), brille=True, blick=(-3, 0))


@titel("i285-3")
def _():
    b = (
        savanne(150)
        + P("M-6 142Q100 132 200 142T396 138V258H-6Z", ERDE, 4.4)
        + P("M-6 142Q100 132 200 142T396 138V150Q200 156 -6 152Z", "#8fc65a", 3.8)
    )
    b += Gr("translate(152 148) scale(.62)", innen_figur("karl-muede"))
    # Sprechrohr von Karl nach unten
    d = "M196 118V176Q196 206 232 206"
    b += (
        L(d, 21)
        + L(d, 13, "#c3ccd1")
        + P("M184 118L176 100H216L208 118Z", GELB_, 4)
        + P("M230 194L252 184V228L230 218Z", GELB_, 4)
    )
    b += P("M262 250C250 218 262 172 300 166C350 160 396 176 402 206V262H262Z", WAND, 4.4)
    b += erdmaennchen(
        322, 256, 0.44, "suri", ("hoch", "haelt"), ("", Gr("rotate(8) scale(.9)", KARTE_)), blick=(-3, -2), schwanz=0.7
    )
    b += sprechblase(20, 92, 88, 42, "", (56, 14)) + txt(64, 121, "Ähm …", 20)
    return b


@titel("i285-4")
def _():
    b = (
        W("#5a3a22")
        + ell(195, 150, 180, 110, "#7b5230", 0)
        + ell(195, 150, 130, 84, "#a5774a", 0)
        + P("M-6 222Q190 208 396 222V258H-6Z", ERDE_D, 4.4)
    )
    for x, y, q in (
        (44, 108, 12),
        (92, 142, 9),
        (128, 98, 11),
        (290, 100, 12),
        (342, 134, 10),
        (262, 140, 8),
        (60, 186, 8),
        (330, 188, 9),
        (366, 92, 8),
    ):
        b += (
            ci(x, y, q * 1.9, "#ffe98a", 0).replace("<circle", '<circle opacity=".5"')
            + ci(x, y, q, "#fff3a0", 3.4)
            + r(x - q * 0.45, y + q * 0.8, q * 0.9, q * 0.7, "#9aa7b0", 1.5, 2.6)
        )
    return b + erdmaennchen(
        196,
        250,
        0.74,
        "kata",
        ("hoch", "hoch"),
        (Gr("translate(0 -14)", GLUEH), Gr("translate(0 -14)", GLUEH)),
        brille=True,
        mund="offen",
        brauen="hoch",
        blick=(0, -3),
    )


@titel("i285-5")
def _():
    b = W("#f1d9ae") + P("M-6 214H396V258H-6Z", "#c08a50", 4.4)
    b += (
        r(118, 74, 210, 116, "#fff", 5, 5)
        + L("M118 98H328M160 74V190M202 78V190M244 78V190M286 78V190", 2.4, "#c5ced3")
        + r(118, 74, 210, 116, "none", 5, 5)
    )
    for i, (x, w, f) in enumerate(
        ((164, 34, SCHULGRUEN), (184, 58, SCHULBLAU), (226, 56, "#d3261b"), (276, 46, GELB_))
    ):
        b += ci(139, 112 + i * 21, 7, f, 3) + r(x, 104 + i * 21, w, 15, f, 4, 3.4)
    b += r(140, 188, 11, 30, "#a8642c", 0, 4) + r(296, 188, 11, 30, "#a8642c", 0, 4)
    b += erdmaennchen(60, 246, 0.68, "kata", ("huefte", "zeigt"), brille=True, blick=(3, -1), mund="offen")
    return b + erdmaennchen(
        352,
        246,
        0.62,
        "kala",
        ("haelt", "huefte"),
        (schaufel(-6), ""),
        hut=bauhelm("#d3261b"),
        gurt=True,
        blick=(-3, -1),
        schwanz=0.6,
    )


@titel("i285-6")
def _():
    b = W("#fdf0d2") + tischplatte(200)
    # Würfel aus Pappe, schief und mit viel Klebeband
    w = (
        P("M196 226L262 196V122L196 148Z", "#d8b98a", 4.6)
        + P("M196 226L132 200V128L196 148Z", "#c9a672", 4.6)
        + P("M196 148L262 122L200 100L132 128Z", "#e8cfa6", 4.6)
    )
    w += Gr("matrix(.62 -.27 0 .66 229 176)", maennchen(1, "#4a2c16", 6)) + Gr(
        "matrix(.6 .2 0 .66 164 178)", maennchen(3, "#4a2c16", 6)
    )
    w += "".join(
        Gr(f"translate({x} {y}) rotate({a})", r(-22, -7, 44, 14, "#fff3a0", 1, 2.8, "#8a6f1a"))
        for x, y, a in ((196, 150, 88), (262, 158, 84), (166, 113, -22), (228, 212, -24))
    )
    b += Gr("rotate(-3 196 170)", w)
    b += Gr(
        "translate(300 206)",
        ell(0, 0, 25, 10, "#c98a4b", 4)
        + r(-25, -16, 50, 16, "#c98a4b", 0, 0)
        + L("M-25 -16V0M25 -16V0", 4)
        + ell(0, -16, 25, 10, "#e8cfa6", 4)
        + ell(0, -16, 10, 4, "#fff", 3),
    )
    b += erdmaennchen(66, 250, 0.72, "kala", ("huefte", "zeigt"), hut=bauhelm("#d3261b"), mund="offen", blick=(3, 1))
    return b + erdmaennchen(
        350, 252, 0.6, "hari", ("kinn", "huefte"), mund="schief", blick=(-3, 1), brauen="hoch", schwanz=0.6
    )


@titel("i285-7")
def _():
    b = (
        W("#c08a50")
        + P("M-6 96Q120 76 230 90T396 84V258H-6Z", "#dcb481", 4.4)
        + P("M-6 218Q180 206 396 218V258H-6Z", ERDE, 4.4)
    )
    b += P("M396 90C330 96 300 130 306 170C310 200 340 214 396 216Z", ERDE_D, 4.4)
    b += "".join(
        ell(x, y, q * 1.3, q, c, 2.8)
        for x, y, q, c in (
            (262, 112, 6, "#9a6237"),
            (288, 96, 5, "#b57a4a"),
            (242, 92, 4, "#9a6237"),
            (274, 146, 5, "#b57a4a"),
            (300, 128, 4, "#9a6237"),
        )
    )
    b += erdmaennchen(
        224,
        246,
        0.72,
        "kala",
        ("hoch", "haelt"),
        ("", schaufel(-62, 0.9)),
        hut=bauhelm("#d3261b"),
        gurt=True,
        blick=(3, 0),
        mund="offen",
        schwanz=-1,
    )
    return b + erdmaennchen(74, 246, 0.72, "suri", ("huefte", "haelt"), ("", megafon(-14)), mund="offen", blick=(3, 0))


@titel("i285-8")
def _():
    b = savanne(206) + boden(204, "#e3cf9a")
    b += (
        r(186, 196, 14, 40, "#4a555c", 1, 4)
        + r(166, 72, 54, 132, "#2c363c", 14, 5)
        + "".join(ci(193, y, 15, f, 3.6) for y, f in ((96, "#7d2a25"), (138, GELB_), (180, "#2f5a22")))
    )
    b += ci(193, 138, 24, GELB_, 0).replace("<circle", '<circle opacity=".34"')
    m = (
        P("M-34 0A34 34 0 0 0 34 0Z", "#3aa01e", 4.4)
        + P("M-27 -1A27 27 0 0 0 27 -1Z", "#e8483b", 3)
        + "".join(ell(x, y, 2, 3.4, "#111", 0) for x, y in ((-14, 8), (-4, 15), (8, 14), (16, 7)))
    )
    b += erdmaennchen(86, 246, 0.74, "hari", ("huefte", "haelt"), ("", STOPPUHR), blick=(3, 0), mund="pfiff")
    b += erdmaennchen(306, 246, 0.74, "kala", ("vor", "vor"), hut=bauhelm("#d3261b"), zu=True)
    return b + Gr("translate(306 186)", m) + "".join(ci(306 + x_ * 24, 190, 6, SAND_D, 3.4) for x_ in (-1, 1))


@titel("i285-9")
def _():
    b = W("#f1d9ae") + P("M-6 214H396V258H-6Z", "#c08a50", 4.4)
    # Schranke und Häuschen
    b += (
        r(292, 92, 84, 126, SCHULBLAU, 4, 4.6)
        + P("M282 94L334 68L386 94Z", "#d3261b", 4.4)
        + r(306, 112, 56, 44, "#dff3fd", 2, 4)
    )
    b += Gr(
        "translate(334 214) scale(.5)",
        f'<clipPath id="zoll9"><rect x="-54" y="-206" width="108" height="88"/></clipPath><g clip-path="url(#zoll9)">{erdmaennchen(0, -36, 1, "kata", brille=True, blick=(-3, 1), mund="streng")}</g>',
    )
    b += r(276, 176, 14, 42, "#4a555c", 1, 4) + Gr(
        "translate(283 178)",
        r(-168, -7, 172, 13, "#fff", 5, 4)
        + "".join(P(f"M{-150 + i * 34} -7h17l-6 13h-17Z", "#d3261b", 0) for i in range(5))
        + r(-168, -7, 172, 13, "none", 5, 4),
    )
    # Was hinein will: Foto, Note, Männchen
    b += Gr(
        "translate(40 196) rotate(-6)",
        L("M-10 22V34M10 22V34", 5)
        + r(-28, -30, 56, 52, "#fff", 2, 4)
        + r(-21, -23, 42, 30, "#8ed6f8", 0, 2.6)
        + P("M-21 7L-8 -10L2 1L10 -7L21 7Z", "#6bbf3a", 2.6)
        + augen(0, 14, 5, 13),
    )
    b += Gr(
        "translate(212 208)",
        ci(-9, 0, 11, "#111", 0)
        + ci(17, -6, 11, "#111", 0)
        + L("M1 0V-46L27 -52V-6", 5)
        + L("M1 -40L27 -46", 7)
        + augen(-9, -1, 4.6, 11, 1),
    )
    b += erdmaennchen(
        126,
        246,
        0.62,
        "hari",
        ("haelt", "haelt"),
        (
            Gr("translate(-4 -16)", r(-13, -8, 26, 13, "#7a4a21", 2, 3.4) + r(-6, -26, 12, 20, "#c98a4b", 4, 3.4)),
            Gr("rotate(6)", KARTE_),
        ),
        blick=(3, 2),
        mund="schief",
    )
    return b


@titel("i285-10")
def _():
    b = W("#e6eef2") + tischplatte(212)
    b += (
        r(96, 74, 152, 146, "#4a555c", 9, 5)
        + r(110, 90, 124, 106, "#dff3fd", 3, 4)
        + r(110, 184, 124, 14, "#2c363c", 0, 4)
    )
    b += L("M118 102H226", 6, "#4a555c") + P("M160 96H186V112L173 126L160 112Z", "#9aa7b0", 4)
    b += zappelwuerfel(173, 184, 0.5) + ci(228, 208, 4, "#63d13e", 0)
    b += Gr("translate(66 206) scale(.86)", spule(0, -30, 1, SCHULGRUEN))
    b += erdmaennchen(
        318, 248, 0.76, "kala", ("zeigt", "huefte"), hut=bauhelm("#d3261b"), gurt=True, blick=(-3, 0), mund="offen"
    )
    return b


@titel("i285-11")
def _():
    b = savanne(206) + boden(204, "#e3cf9a")
    b += zappelwuerfel(178, 236, 0.98, (3, 5, 1))
    for x, y, k_, f, sp in (
        (96, 236, 0.44, "#b5482c", False),
        (254, 238, 0.44, "#2f6fae", True),
        (170, 122, 0.36, "#d79a1c", False),
    ):
        b += ameise(x, y, k_, farbe=f, spiegel=sp)
    b += erdmaennchen(
        334, 248, 0.74, "kala", ("kinn", "kinn"), hut=bauhelm("#d3261b"), blick=(-4, 1), mund="schief", brauen="hoch"
    )
    return b + erdmaennchen(40, 250, 0.6, "hari", ("vor", "haelt"), ("", KARTE_), blick=(3, 0), schwanz=0.6)


@titel("i285-12")
def _():
    b = W("#e3f3e0") + tischplatte(208)
    b += zappelwuerfel(196, 238, 1.12, (1, 6, 4)) + "".join(
        funkel(x, y, q) for x, y, q in ((128, 112, 15), (270, 120, 12), (276, 206, 10), (122, 192, 9))
    )
    b += erdmaennchen(
        70,
        250,
        0.74,
        "kala",
        ("huefte", "zeigt"),
        ("", Gr("rotate(-14)", P("M-6 -16C10 -24 30 -14 32 0C30 14 8 20 -6 12C-14 6 -14 -8 -6 -16Z", "#fff3a0", 4))),
        hut=bauhelm("#d3261b"),
        mund="offen",
        blick=(3, 0),
    )
    return b + erdmaennchen(
        334, 250, 0.72, "kata", ("haelt", "huefte"), (klemm(-8, 1, (1, 1, 1)), ""), brille=True, blick=(-3, 0)
    )


@titel("i285-13")
def _():
    b = W("#5b2a4a") + P(
        "M-6 62H396V96Q370 112 344 96Q318 112 292 96Q266 112 240 96Q214 112 188 96Q162 112 136 96Q110 112 84 96Q58 112 32 96Q14 108 -6 98Z",
        "#d3261b",
        4.4,
    )
    b += P("M-6 90H56Q70 160 34 222H-6ZM396 90H334Q320 160 356 222H396Z", "#d3261b", 4.4) + L(
        "M18 100Q24 160 8 220M40 100Q46 160 26 220M372 100Q366 160 382 220M350 100Q344 160 364 220", 3, "#9c140d"
    )
    b += P("M60 206H330L356 232H34Z", "#c98a4b", 4.4) + ell(195, 214, 84, 9, "#ffe98a", 0)
    b += (
        erdmaennchen(195, 222, 0.62, "suri", ("hoch", "haelt"), mund="offen")
        + L("M244 222V166", 5)
        + ell(244, 158, 8, 11, "#4a555c", 4)
    )
    b += "".join(
        Gr(f"translate({x} 262) scale({k_})", ("" if False else erdkopf((0, -4), "froh")))
        for x, k_ in ((92, 0.56), (300, 0.56))
    )
    return b


@titel("i285-14")
def _():
    b = (
        W("#cfeefc")
        + boden(212, "#e3cf9a")
        + wimpelkette(-6, 74, 396, 74, 11, 13, 20, (SCHULGRUEN, SCHULBLAU, "#d3261b", GELB_))
    )
    for x, f in ((16, SCHULGRUEN), (142, "#d3261b"), (268, SCHULBLAU)):
        b += r(x + 6, 128, 8, 90, "#a8642c", 0, 3.6) + r(x + 92, 128, 8, 90, "#a8642c", 0, 3.6)
        b += (
            P(f"M{x - 6} 134L{x + 8} 106H{x + 98}L{x + 112} 134Z", f, 4.2)
            + "".join(
                P(f"M{x + 22 + i * 32} 106L{x + 16 + i * 37} 134H{x + 34 + i * 37}L{x + 37 + i * 32} 106Z", "#fff", 0)
                for i in range(2)
            )
            + P(f"M{x - 6} 134L{x + 8} 106H{x + 98}L{x + 112} 134Z", "none", 4.2)
        )
    b += erdmaennchen(68, 246, 0.5, "suri", ("hoch", "hoch"), mund="offen") + erdmaennchen(
        320, 246, 0.5, "hari", ("hoch", "huefte"), mund="offen", schwanz=0.6
    )
    b += erdmaennchen(
        174, 244, 0.5, "kata", ("huefte", "hoch"), brille=True, mund="offen", schwanz=-0.6
    ) + erdmaennchen(224, 246, 0.5, "kala", ("huefte", "hoch"), hut=bauhelm("#d3261b"), mund="offen")
    b += "".join(r(x, 196, 106, 26, "#c98a4b", 2, 4) for x in (12, 142, 268))
    b += zappelwuerfel(195, 200, 0.34)
    return b + konfetti(46, 6, 96, 384, 190, 9, g=7)


# ================= Die neun Aufträge am Brett =================
auftrag = lambda name: merke(TEILE, f"a-{name}", 200, 130)
grund = lambda farbe, tisch_=None, y=100: r(-4, -4, 208, 138, farbe, 0, 0) + (
    P(f"M-4 {y}H204V134H-4Z", tisch_, 3.6) if tisch_ else ""
)


def huetchen_(x, y, farbe, k=1):
    """Spielfigur, (x, y) ist die Mitte am Boden"""
    return an(
        x, y, k, P("M-11 0C-10 -8 -5 -14 -4.5 -24H4.5C5 -14 10 -8 11 0Z", farbe, 3.4) + ci(0, -29, 7.5, farbe, 3.4)
    )


def spielwuerfel(x, y, a=20, w=0, augen=((-5, -5), (0, 0), (5, 5))):
    return Gr(
        f"translate({x} {y}) rotate({w})",
        r(-a / 2, -a / 2, a, a, "#fff", 4, 3.4) + "".join(ci(q, z, 2, "#111", 0) for q, z in augen),
    )


@auftrag("pausenspiel")
def _():
    b = grund("#d8f3c6", "#c98a4b", 96)
    b += P("M22 62L34 16H126L140 62Z", "#8ed6f8", 4) + P("M34 56L43 24H119L128 56Z", "#cfeefc", 0)
    # Spielplan ragt aus der Brotdose
    b += Gr(
        "translate(48 34) rotate(-4)",
        r(0, 0, 66, 42, "#fff", 2, 3.2)
        + "".join(
            r(4 + i * 12, 5 + j * 11, 10, 9, (SCHULGRUEN, GELB_, "#d3261b", SCHULBLAU)[(i + 2 * j) % 4], 2, 1.6)
            for i in range(5)
            for j in range(3)
        ),
    )
    b += r(16, 60, 130, 50, "#35a7d8", 11, 4.4) + r(68, 56, 26, 12, "#8ed6f8", 4, 3.4) + L("M28 96H134", 3, "#8ed6f8")
    return b + huetchen_(160, 98, "#d3261b", 1.05) + huetchen_(182, 106, GELB_, 1.05) + spielwuerfel(158, 114, 19, 14)


@auftrag("helfer")
def _():
    b = grund("#ffe9cf") + P("M-4 106H204V134H-4Z", "#d8b98f", 3.6)
    b += r(-10, 22, 116, 15, "#c98a4b", 3, 4)
    # Haken mit Schichten, daran hängt die Schultasche
    h = "M44 12H72V52C72 62 62 64 58 56"
    b += L(h, 15) + L(h, 8, "#35a7d8") + L("M47 9.5H70M73.5 16V48M69.5 16V48", 1.8, "#1b6f96")
    b += L("M46 72Q58 44 72 72", 7) + L("M46 72Q58 44 72 72", 3, "#7a4a21")
    b += (
        r(28, 68, 62, 46, "#d3261b", 9, 4)
        + P("M28 78Q59 92 90 78V72Q88 68 80 68H38Q30 68 28 72Z", "#a5140d", 3.4)
        + r(50, 82, 18, 10, GELB_, 3, 3)
    )
    b += Gr("translate(152 122) scale(.5)", innen_figur("wastl"))
    return b


@auftrag("turnier")
def _():
    b = grund("#cfe8f4", "#a9d977", 102)
    b += tabelle_(104, 20, [40, 16, 24], 5, 13, SCHULBLAU, 2.6, {1: "#fff3b0"}) + "".join(
        L(f"M109 {40 + i * 13}H{134 - i * 3}", 2.8, "#8b969b")
        + ci(152, 40 + i * 13, 2, "#8b969b", 0)
        + L(f"M166 {40 + i * 13}H176", 2.8, "#8b969b")
        for i in range(4)
    )
    b += P("M34 -4H52L66 52L54 58Z", "#d3261b", 3.6) + P("M92 -4H74L58 52L70 58Z", SCHULBLAU, 3.6)
    b += ci(62, 76, 28, GELB_, 4.4) + ci(62, 76, 20.5, "none", 2.4, "#c98a10") + stern(62, 76, 14, "#fff3a0")
    return b + ball(152, 106, 17)


@auftrag("rundgang")
def _():
    b = (
        grund("#e4d6f6", "#c79a62", 108)
        + r(20, 14, 150, 100, "#2c363c", 10, 4.4)
        + r(30, 23, 130, 82, "#fffdf4", 3, 2.6)
    )
    b += L("M30 62H80V23M80 48H124M124 23V84M80 62V105M124 84H160", 3.4, "#9aa7b0")
    b += L("M46 92V74H100V66H140V36", 3.6, "#d3261b", 'stroke-dasharray="1 8"')
    for x, y, f in ((54, 48, SCHULGRUEN), (102, 42, SCHULBLAU), (142, 48, "#d3261b")):
        b += P(f"M{x} {y}C{x - 10} {y - 11} {x - 9} {y - 22} {x} {y - 22}S{x + 10} {y - 11} {x} {y}Z", f, 3) + ci(
            x, y - 14, 3.4, "#fff", 0
        )
    return b + zeiger(146, 74, 1.15)


@auftrag("lernspiel")
def _():
    b = grund("#fff1c4", "#c98a4b", 108)
    b += bildschirm(
        28,
        14,
        122,
        74,
        "#cfeefc",
        txt(89, 44, "7 · 8 = ?", 24)
        + "".join(
            r(36 + i * 37, 58, 32, 20, f, 6, 3) + txt(52 + i * 37, 73, z, 14, "#fff" if i != 1 else "#111")
            for i, (z, f) in enumerate((("54", "#d3261b"), ("56", GELB_), ("65", SCHULBLAU)))
        ),
    )
    return (
        b
        + "".join(stern(x, y, q) for x, y, q in ((172, 26, 13), (185, 56, 9)))
        + Gr("translate(172 126) scale(.36)", innen_figur("frieda-chefin"))
    )


@auftrag("raetselraum")
def _():
    b = grund("#5b4a7a", "#3f3358", 100) + ci(100, 56, 62, "#7d69a3", 0)
    b += (
        P("M36 60Q36 28 70 28H130Q164 28 164 60Z", "#a8642c", 4.4)
        + r(36, 58, 128, 56, "#c98a4b", 3, 4.4)
        + L("M58 30V112M142 30V112", 9)
        + L("M58 30V112M142 30V112", 4, GELB_)
    )
    b += r(74, 62, 52, 26, "#2c363c", 5, 4) + "".join(
        r(79 + i * 15, 67, 12, 16, "#fff", 2, 2) + txt(85 + i * 15, 80, z, 13) for i, z in enumerate("371")
    )
    b += schluessel(24, 116, 0.6, -24)
    return b + Gr(
        "translate(170 92) rotate(12)",
        r(-20, -16, 40, 34, "#fff7dc", 1, 3.2)
        + L("M-13 -5H-12.9M-6 -5H2M9 -5H9.1M-13 5H-5M2 5H2.1M9 5H9.1", 4, "#2f3a40"),
    )


@auftrag("umfrage")
def _():
    b = grund("#fff3a0", "#d8a03c", 106) + r(18, 12, 104, 86, "#fff", 3, 4)
    for i, (h, f) in enumerate(((26, SCHULBLAU), (52, SCHULGRUEN), (38, GELB_), (16, "#d3261b"))):
        b += r(32 + i * 21, 86 - h, 15, h, f, 1, 2.8)
    b += L("M27 24V87H114", 3.4)
    b += (
        P("M128 62L142 50H186L176 62Z", "#a8642c", 3.6)
        + r(128, 62, 48, 50, "#c98a4b", 2, 4)
        + P("M176 62L186 50V100L176 112Z", "#8f5a2a", 3.6)
        + L("M142 57H168", 4.4)
    )
    return (
        b
        + Gr(
            "translate(156 40) rotate(-10)",
            r(-12, -20, 24, 32, "#fff", 1, 3) + L("M-7 -11l3 4l6 -8", 3, SCHULGRUEN) + L("M-7 4H7", 2.4, "#8b969b"),
        )
        + txt(152, 97, "?", 26, "#fff")
    )


@auftrag("beruf")
def _():
    b = grund("#dff3e0", "#c3ccd1", 112) + r(26, 34, 7, 82, "#a8642c", 0, 3.4) + r(154, 34, 7, 82, "#a8642c", 0, 3.4)
    b += (
        P("M16 40L30 12H158L172 40Z", SCHULBLAU, 4)
        + "".join(P(f"M{46 + i * 36} 12L{40 + i * 41} 40H{60 + i * 41}L{63 + i * 36} 12Z", "#fff", 0) for i in range(3))
        + P("M16 40L30 12H158L172 40Z", "none", 4)
    )
    b += r(18, 84, 152, 34, "#c98a4b", 2, 4) + helm(58, 83, 0.62) + zange(94, 66, -22, 0.78)
    b += Gr(
        "translate(132 66) rotate(8)",
        P("M-15 -20L-3 -15V18L-15 13Z", "#fff", 3) + P("M-3 -15L10 -20V13L-3 18Z", GELB_, 3),
    )
    return b + txt(94, 109, "Komm vorbei!", 16, "#fff") + stern(184, 62, 9) + stern(8, 66, 7)


@auftrag("eigene")
def _():
    b = grund("#123c5a") + ci(100, 56, 58, "#1f5b84", 0) + ci(100, 56, 40, "#3a7dab", 0)
    b += (
        P("M78 80C64 68 64 26 100 24C136 26 136 68 122 80Q118 85 117 92H83Q82 85 78 80Z", "#fff3a0", 4.4)
        + r(83, 92, 34, 9, "#c3ccd1", 3, 3.4)
        + r(85, 101, 30, 9, "#9aa7b0", 3, 3.4)
        + P("M91 110H109L104 117H96Z", "#4a555c", 3)
    )
    b += txt(100, 72, "?", 42, "#d98a10")
    return b + "".join(
        funkel(x, y, q)
        for x, y, q in ((34, 34, 12), (166, 30, 10), (174, 84, 13), (26, 90, 9), (52, 62, 6), (150, 58, 6))
    )


# ================= Projektmappe =================
@teil("mappe-auf", 170, 120)
def _():
    b = "".join(r(150, 22 + i * 20, 15, 15, f, 3, 3) for i, f in enumerate((SCHULGRUEN, SCHULBLAU, "#d3261b", GELB_)))
    b += P("M85 20C64 8 34 8 8 14V100C34 94 64 96 85 108C106 96 130 94 154 100V14C130 8 106 8 85 20Z", "#a5140d", 4.4)
    b += P("M85 24C66 14 38 14 16 18V92C38 88 66 90 85 100Z", "#fff", 3.4) + P(
        "M85 24C104 14 128 14 146 18V92C128 88 104 90 85 100Z", "#fff", 3.4
    )
    b += L("M28 34Q48 31 70 36M28 48Q48 45 70 50M28 62Q48 59 60 62", 3.6, "#8b969b") + "".join(
        r(100 + i * 4, 34 + i * 16 - i, 24 - i * 3, 9, f, 3, 2.4) for i, f in enumerate((SCHULGRUEN, SCHULBLAU, GELB_))
    )
    return b + L("M80 40H90M80 60H90M80 80H90", 6) + L("M80 40H90M80 60H90M80 80H90", 2.4, "#c3ccd1")


@teil("mappe-neu", 170, 120)
def _():
    b = "".join(r(116, 22 + i * 20, 17, 15, f, 3, 3) for i, f in enumerate((SCHULGRUEN, SCHULBLAU, "#d3261b", GELB_)))
    b += (
        r(40, 10, 84, 100, "#fff", 5, 4)
        + r(34, 8, 84, 102, "#a5140d", 6, 4.4)
        + r(34, 8, 15, 102, "#7d0f0a", 4, 4)
        + r(58, 24, 48, 28, "#fff", 3, 3.4)
        + L("M65 34H98M65 43H86", 3, "#8b969b")
    )
    return (
        b + ci(118, 88, 21, "#fff", 4.4) + L("M118 77V99M107 88H129", 12) + L("M118 77V99M107 88H129", 6.5, SCHULGRUEN)
    )


# ================= Urkunde =================
@teil("urkunde", 760, 200)
def _():
    b = (
        P("M-5 168H765V205H-5Z", "#e3cf9a", 4)
        + konfetti(60, 20, 50, 740, 150, 7)
        + wimpelkette(-10, 16, 770, 16, 19, 15, 20, (SCHULGRUEN, SCHULBLAU, "#d3261b", GELB_))
    )
    b += Gr(
        "translate(568 62) scale(1.08)",
        P("M44 46L104 12L166 46V104H44Z", "#fff", 4)
        + P("M44 46L104 12L166 46Z", SCHULGRUEN, 4)
        + P("M74 46L104 12L134 46V104H74Z", "#fff", 3.4)
        + P("M74 46L104 12L134 46Z", "#d3261b", 3.4)
        + P("M88 104V74Q104 58 120 74V104Z", "#4a2c16", 3.4),
    )
    b += zappelwuerfel(92, 190, 0.94)
    for i, (w, a, o) in enumerate(
        (
            ("suri", ("hoch", "hoch"), {}),
            (
                "kata",
                ("huefte", "hoch"),
                dict(brille=True, haelt=("", Gr("translate(0 -6) scale(.8)", klemm(10, 1, (1, 1, 1))))),
            ),
            ("kala", ("hoch", "huefte"), dict(hut=bauhelm("#d3261b"), gurt=True, haelt=(hammer_(-20), ""))),
            ("hari", ("hoch", "hoch"), {}),
        )
    ):
        b += erdmaennchen(222 + i * 100, 190, 0.66, w, a, mund="offen", **o)
    return b


# ================= Szenen für die Stunden =================
@teil("chaos", 520, 420)
def _():
    b = (
        r(-6, -6, 532, 120, "#cfeefc", 0, 0)
        + P("M-10 92Q120 60 270 82T540 84V130H-10Z", "#d8edbf", 3.4)
        + akazie(452, 104, 0.72)
    )
    b += P("M-10 100Q150 92 300 102T540 98V440H-10Z", ERDE, 4.6) + P(
        "M-10 100Q150 92 300 102T540 98V112Q420 118 300 116T-10 116Z", "#8fc65a", 4.2
    )
    # vier Gänge in vier Richtungen, alle beginnen in einer Grube
    g = "M250 150V212M250 212C190 214 150 190 78 176M250 212C300 214 360 196 442 214M250 212C240 280 170 322 104 330M250 212C262 290 330 330 420 344"
    H = ((78, 176, 46, 46), (442, 214, 48, 50), (104, 330, 52, 48), (420, 344, 54, 48))
    b += L(g, 88) + "".join(ell(*h, WAND, 10) for h in H) + L(g, 78, WAND) + "".join(ell(*h, WAND, 0) for h in H)
    b += (
        r(211, 88, 78, 70, WAND, 0, 0)
        + L("M208.5 101V154M291.5 101V154", 5)
        + r(211, 86, 78, 15, "#d8edbf", 0, 0)
        + ell(250, 101, 41, 7, "#c39359", 4)
    )
    b += steine_erde(
        20,
        10,
        130,
        510,
        410,
        4,
        [(250, 160, 150, 170), (110, 180, 230, 130), (420, 210, 220, 130), (130, 320, 260, 120), (400, 340, 260, 130)],
    )
    b += erdmaennchen(76, 214, 0.44, "suri", ("hoch", "zeigt"), mund="offen", brauen="streng", spiegel=True)
    b += erdmaennchen(
        444,
        254,
        0.44,
        "kata",
        ("haelt", "zeigt"),
        (klemm(-8), ""),
        brille=True,
        mund="offen",
        brauen="streng",
        blick=(-3, 0),
    )
    b += erdmaennchen(
        106,
        372,
        0.46,
        "kala",
        ("huefte", "haelt"),
        ("", schaufel(6)),
        hut=bauhelm("#d3261b"),
        gurt=True,
        mund="streng",
        brauen="streng",
    )
    b += erdmaennchen(416, 386, 0.46, "hari", ("huefte", "huefte"), mund="streng", brauen="hoch", blick=(-3, -2))
    for x, y, t, w, sp in (
        (14, 68, "Links!", 84, (52, 24)),
        (380, 100, "Rechts!", 94, (56, 22)),
        (168, 252, "Runter!", 94, (4, 30)),
        (276, 254, "Halt!", 74, (56, 34)),
    ):
        b += sprechblase(x, y, w, 36, txt(x + w / 2, y + 26, t, 21), sp)
    return b


@teil("bruecke", 520, 330)
def _():
    b = r(-6, -6, 532, 342, "#f1e8d6", 0, 0) + P("M-6 262H526V336H-6Z", "#c98a4b", 4.6)
    for x in (26, 346):
        b += "".join(
            r(x + (4 if i % 2 else -3), 262 - (i + 1) * 30, 146, 30, f, 4, 4.2)
            + L(f"M{x + 14 + (4 if i % 2 else -3)} {262 - i * 30 - 9}h118", 3, "#ffffff")
            for i, f in enumerate((SCHULROT, SCHULBLAU, SCHULGRUEN, "#7d69a3"))
        )
    # Blatt, in Falten gelegt
    n = 15
    z = [(110 + i * 300 / n, 141 if i % 2 else 119) for i in range(n + 1)]
    b += P(
        "M"
        + "L".join(f"{x:.0f} {y}" for x, y in z)
        + "L"
        + "L".join(f"{x + 5:.0f} {y - 9}" for x, y in reversed(z))
        + "Z",
        "#fff",
        3.6,
    )
    b += "".join(
        ell(x, y, 17, 5, GOLD if (i % 3) else "#dfe5e8", 3.2)
        for i, (x, y) in enumerate(((236, 104), (236, 96), (236, 88), (280, 104), (280, 96), (258, 82), (300, 103)))
    )
    b += (
        L("M180 214H338", 3.4, "#111")
        + L("M190 208L180 214L190 220M328 208L338 214L328 220", 3.4)
        + txt(259, 204, "20 cm", 24)
    )
    return (
        b
        + erdmaennchen(
            470,
            126,
            0.52,
            "kala",
            ("kinn", "kinn"),
            hut=bauhelm("#d3261b"),
            blick=(-4, 2),
            mund="schief",
            brauen="hoch",
        )
        + erdmaennchen(56, 126, 0.52, "hari", ("huefte", "haelt"), ("", STOPPUHR), blick=(3, 2), mund="pfiff")
    )


# ---------- Zeichen für die sechs Phasen und die Dokumentation ----------
phase = lambda nr: merke(TEILE, f"phase-{nr}", 100, 80)


@phase(1)
def _():
    return sprechblase(8, 8, 56, 42, txt(36, 40, "?", 32, SCHULBLAU), (14, 16)) + Gr(
        "translate(74 48) scale(.78)", klemm(8, 1, (1, 1, 0))
    )


@phase(2)
def _():
    b = r(10, 10, 64, 62, "#fffdf4", 2, 4) + L(
        "".join(f"M{x} 12V70" for x in range(22, 74, 12)) + "".join(f"M12 {y}H72" for y in range(22, 70, 12)),
        1.2,
        "#cfe3ea",
    )
    b += L("M24 58V38L42 28L60 38V58L42 66ZM42 46V66M24 38L42 46L60 38", 3.4, SCHULBLAU)
    return b + bleistift(66, 58, 0, 0.5)


@phase(3)
def _():
    b = r(8, 10, 84, 60, "#fff", 4, 4) + L("M8 24H92M30 10V70M50 10V70M70 10V70", 1.8, "#c5ced3")
    return (
        b
        + r(16, 29, 28, 9, SCHULGRUEN, 3, 2.8)
        + r(34, 42, 30, 9, "#d3261b", 3, 2.8)
        + r(58, 55, 26, 9, GELB_, 3, 2.8)
        + r(8, 10, 84, 60, "none", 4, 4)
    )


@phase(4)
def _():
    return zappelwuerfel(38, 74, 0.56) + Gr("translate(76 42) scale(.86)", hammer_(26))


@phase(5)
def _():
    b = (
        zappelwuerfel(38, 72, 0.52)
        + L("M66 56L82 74", 11)
        + L("M66 56L82 74", 5, "#7a4a21")
        + ci(54, 40, 21, "#dff3fd", 4.6)
        + L("M44 41l7 8l14 -16", 6.5, SCHULGRUEN)
    )
    return b


@phase(6)
def _():
    b = (
        r(12, 8, 76, 58, "#5b2a4a", 2, 4)
        + P("M12 8H88V20Q80 27 72 20Q64 27 56 20T40 20Q32 27 24 20Q18 26 12 20Z", "#d3261b", 3)
        + P("M12 12H22Q28 40 16 66H12ZM88 12H78Q72 40 84 66H88Z", "#d3261b", 3)
    )
    return b + r(6, 64, 88, 11, "#c98a4b", 2, 4) + zappelwuerfel(50, 64, 0.36)


@phase(7)
def _():
    b = "".join(r(74, 16 + i * 14, 13, 11, f, 2, 2.6) for i, f in enumerate((SCHULGRUEN, SCHULBLAU, GELB_)))
    return (
        b
        + r(16, 6, 62, 68, "#a5140d", 5, 4.4)
        + r(16, 6, 12, 68, "#7d0f0a", 3, 3.6)
        + r(36, 18, 34, 20, "#fff", 2, 3)
        + L("M41 26H64M41 32H56", 2.4, "#8b969b")
    )


# ---------- Zu groß, passt, zu klein ----------
mass_ = lambda nr: merke(TEILE, f"gross-{nr}", 130, 96)


@mass_(1)
def _():
    return Gr("translate(73 90) scale(.62)", elefant(0, 0, 1))


@mass_(2)
def _():
    return erdmaennchen(62, 92, 0.42, **{**SURI, "arme": ("huefte", "winkt"), "haelt": ("", "")})


@mass_(3)
def _():
    return ameise(65, 86, 0.42)


# ---------- Muss, kann, weg ----------
ziel_ = lambda name: merke(TEILE, f"ziel-{name}", 110, 84)


@ziel_("muss")
def _():
    b = (
        "".join(r(x, 58, 30, 18, "#c3ccd1", 2, 3.6) for x in (8, 40, 72))
        + "".join(r(x, 40, 30, 18, "#dfe5e8", 2, 3.6) for x in (24, 56))
        + r(40, 22, 30, 18, "#c3ccd1", 2, 3.6)
    )
    return b + L("M44 30l8 9l16 -20", 11) + L("M44 30l8 9l16 -20", 6, SCHULGRUEN)


@ziel_("kann")
def _():
    b = (
        P("M20 52C16 38 34 30 40 32C42 20 68 20 70 32C80 28 94 40 90 52Z", "#fbd6e6", 4)
        + P("M20 52H90L82 78H28Z", "#d8a463", 4)
        + L("M38 54L42 76M55 54V76M72 54L68 76", 2.6, "#a8763a")
    )
    return b + ci(55, 17, 9, "#d3261b", 3.8) + L("M55 9Q58 1 68 2", 3.6) + ci(52, 14, 2, "#fff", 0)


@ziel_("weg")
def _():
    b = (
        P("M30 34H80L74 78H36Z", "#c3ccd1", 4)
        + L("M42 42L45 72M55 42V72M68 42L65 72", 3, "#7d8a91")
        + r(25, 26, 60, 9, "#9aa7b0", 4, 3.8)
    )
    return b + Gr(
        "translate(60 14) rotate(18)",
        P("M-12 -8L4 -12L14 -2L8 10L-8 10L-15 2Z", "#fff", 3.4) + L("M-6 -3L2 3M4 -5L-2 6", 2.2, "#8b969b"),
    )


# ---------- Sechs Arten, etwas zu entwerfen ----------
entwurf = lambda name: merke(TEILE, f"entwurf-{name}", 150, 104)
blatt_e = lambda innen, f="#fffdf4": r(6, 6, 138, 92, f, 3, 4) + innen


@entwurf("skizze")
def _():
    b = freihand([(38, 70), (38, 34), (60, 34), (60, 58), (94, 58), (94, 70)], True, 3, 4, "#2f3a40", 1.2)
    b += (
        L("M38 80H94M38 76V84M94 76V84M29 34V70M25 34H33M25 70H33", 2.4, SCHULROT)
        + txt(66, 93, "40", 12, SCHULROT)
        + Gr("translate(23 53) rotate(-90)", txt(0, 0, "25", 12, SCHULROT))
    )
    return blatt_e(b + ci(117, 34, 14, "none", 3.6, "#2f3a40") + txt(121, 66, "Ø 6", 13, SCHULROT))


@entwurf("storyboard")
def _():
    b = ""
    for i in range(4):
        x, y = 15 + (i % 2) * 64, 13 + (i // 2) * 42
        b += r(x, y, 56, 30, "#fff", 1, 3) + L(f"M{x + 2} {y + 36}h38", 2.6, "#8b969b")
        b += (
            ci(x + 18, y + 12, 5, "none", 2.4) + L(f"M{x + 18} {y + 17}v9M{x + 11} {y + 22}h14", 2.4),
            P(f"M{x + 8} {y + 26}L{x + 24} {y + 8}L{x + 40} {y + 26}Z", "none", 2.4),
            L(f"M{x + 10} {y + 15}H{x + 40}M{x + 32} {y + 8}L{x + 42} {y + 15}L{x + 32} {y + 22}", 3),
            stern(x + 28, y + 15, 10, "#fff3a0"),
        )[i]
    return blatt_e(b)


@entwurf("brett")
def _():
    z = [
        (24, 80),
        (24, 58),
        (24, 36),
        (44, 24),
        (66, 24),
        (88, 24),
        (108, 34),
        (118, 54),
        (106, 74),
        (84, 80),
        (64, 72),
    ]
    b = L("M" + "L".join(f"{x} {y}" for x, y in z), 2.6, "#2f3a40") + "".join(
        ci(x, y, 8.5, (SCHULGRUEN if i == 0 else GELB_ if i == 10 else "#fff"), 3, "#2f3a40")
        for i, (x, y) in enumerate(z)
    )
    return blatt_e(b + spielwuerfel(68, 48, 17, 12))


@entwurf("wege")
def _():
    b = L("M75 32V46M29 60V46H121V60M75 46V60M29 76V84H121V76", 3)
    b += (
        r(52, 14, 46, 19, GELB_, 4, 3.2)
        + txt(75, 28, "Start", 13)
        + "".join(
            r(x, 58, 36, 19, "#fff", 4, 3.2) + txt(x + 18, 72, z, 13) for x, z in ((11, "1"), (57, "2"), (103, "3"))
        )
    )
    return blatt_e(b)


@entwurf("seite")
def _():
    b = (
        r(46, 11, 58, 82, "#fff", 1, 3.4)
        + r(52, 17, 46, 13, "#c3ccd1", 1, 2.6)
        + r(52, 35, 46, 28, "#dfe5e8", 1, 2.6)
        + L("M52 63L68 48L78 57L86 50L98 63", 2.6)
        + L("M54 71H96M54 78H96M54 85H78", 2.8, "#8b969b")
    )
    return blatt_e(
        b + L("M20 24H44M20 49H44M20 78H44", 2.2, SCHULROT) + "".join(ci(17, y, 3.4, SCHULROT, 0) for y in (24, 49, 78))
    )


@entwurf("kette")
def _():
    b = "".join(pfeil(x, 52, x + 13, 52, SCHULROT, 3.6) for x in (43, 91))
    b += (
        r(12, 38, 28, 28, "#fff", 3, 3.2)
        + schluessel(17, 58, 0.24, -30)
        + r(60, 38, 28, 28, "#fff", 3, 3.2)
        + txt(74, 60, "?", 20)
        + r(108, 38, 28, 28, GELB_, 3, 3.2)
        + P("M116 52V47Q122 39 128 47V52", "none", 3)
        + r(114, 51, 16, 11, "#fff", 2, 2.6)
    )
    return blatt_e(b + L("M14 78H62M14 86H50", 2.6, "#8b969b"))


# ---------- Der 3D-Drucker als Mitarbeiter ----------
@teil("drucker", 90, 90)
def _():
    b = (
        r(8, 6, 74, 78, "#4a555c", 7, 4.6)
        + r(17, 16, 56, 52, "#dff3fd", 2, 3.4)
        + r(17, 61, 56, 8, "#2c363c", 0, 3)
        + L("M21 24H69", 4.4, "#4a555c")
    )
    return (
        b
        + P("M37 20H53V32L45 41L37 32Z", "#9aa7b0", 3.4)
        + P("M33 61L36 47Q45 40 54 47L57 61Z", GELB_, 3)
        + L("M35 55H55", 2, "#c98a10")
        + ci(70, 77, 3, "#63d13e", 0)
        + ci(23, 77, 2, "#fff", 0)
    )


# ---------- Drei Fassungen eines Würfels ----------
@teil("prototyp", 520, 300)
def _():
    b = r(-6, -6, 532, 312, "#fdf0d2", 0, 0) + P("M-6 232H526V306H-6Z", "#c98a4b", 4.6)
    # 1 Papier
    b += Gr(
        "translate(26 98) rotate(-5)",
        r(0, 0, 118, 146, "#fff", 2, 4)
        + "".join(
            r(22 + (i % 2) * 38, 16 + (i // 2) * 38, 34, 34, "#fff", 2, 3)
            + Gr(f"translate({39 + (i % 2) * 38} {33 + (i // 2) * 38}) scale(.32)", maennchen(i + 1, "#2f3a40", 9))
            for i in range(6)
        ),
    )
    # 2 Pappe und Klebeband
    b += (
        P("M256 252L312 228V166L256 188Z", "#d8b98a", 4.4)
        + P("M256 252L202 230V170L256 188Z", "#c9a672", 4.4)
        + P("M256 188L312 166L258 148L202 170Z", "#e8cfa6", 4.4)
    )
    b += Gr("matrix(.5 -.21 0 .54 284 209)", maennchen(3, "#4a2c16", 7)) + Gr(
        "matrix(.48 .16 0 .54 229 209)", maennchen(1, "#4a2c16", 7)
    )
    b += "".join(
        Gr(f"translate({x} {y}) rotate({a_})", r(-19, -6, 38, 12, "#fff3a0", 1, 2.6, "#8a6f1a"))
        for x, y, a_ in ((256, 190, 88), (312, 196, 85), (230, 159, -22))
    )
    b += zappelwuerfel(420, 256, 1.02, (1, 5, 4)) + "".join(
        funkel(x, y, q) for x, y, q in ((352, 146, 11), (490, 138, 13), (492, 214, 8))
    )
    b += pfeil(152, 168, 192, 168, SCHULROT, 6) + pfeil(322, 190, 362, 190, SCHULROT, 6)
    return b + "".join(
        schild(x, y, t, f, 19)
        for x, y, t, f in (
            (86, 58, "15 Minuten", "#fff"),
            (256, 116, "30 Minuten", "#fff"),
            (420, 98, "4 Stunden", GELB_),
        )
    )


@teil("paar", 520, 340)
def _():
    b = (
        r(-6, -6, 532, 352, "#f1d9ae", 0, 0)
        + P("M-6 284H526V346H-6Z", "#c08a50", 4.6)
        + r(84, 212, 352, 16, "#c98a4b", 3, 4.6)
        + r(112, 228, 14, 70, "#a8642c", 0, 4)
        + r(394, 228, 14, 70, "#a8642c", 0, 4)
    )
    b += bildschirm(
        196,
        108,
        128,
        76,
        "#fff",
        tabelle_(206, 118, [38, 34, 34], 4, 14, SCHULGRUEN, 2.4)
        + "".join(
            L(f"M{212 + (i % 3) * 36} {140 + (i // 3) * 14}h{16 if i % 3 else 22}", 2.8, "#8b969b") for i in range(9)
        ),
    )
    b += r(214, 202, 92, 9, "#4a555c", 3, 3.4)
    b += erdmaennchen(92, 304, 0.86, "suri", ("huefte", "zeigt"), mund="offen", blick=(3, 0)) + erdmaennchen(
        400, 304, 0.86, "kala", ("haelt", "huefte"), hut=bauhelm("#d3261b"), gurt=True, blick=(-3, 1)
    )
    b += sprechblase(26, 14, 206, 62, txt(129, 40, "Jetzt die Summe", 19) + txt(129, 62, "in Zelle C7.", 19), (54, 30))
    return b + sprechblase(
        296, 14, 206, 62, txt(399, 40, "Moment. Warum", 19) + txt(399, 62, "nicht in D7?", 19), (120, 26)
    )


# ---------- Zollamt: Was darf ins Projekt? ----------
zoll = lambda name: merke(TEILE, f"zoll-{name}", 120, 84)


@zoll("frei")
def _():
    b = r(10, 48, 13, 30, "#4a555c", 1, 3.6)
    return (
        b
        + Gr(
            "translate(16 50) rotate(-52)",
            r(-6, -6, 62, 12, "#fff", 5, 3.6)
            + "".join(P(f"M{9 + i * 22} -6h11l-5 12h-11Z", SCHULGRUEN, 0) for i in range(2))
            + r(-6, -6, 62, 12, "none", 5, 3.6),
        )
        + L("M66 52l12 14l26 -32", 15)
        + L("M66 52l12 14l26 -32", 8.5, SCHULGRUEN)
    )


@zoll("stempel")
def _():
    b = r(12, 46, 92, 32, "#fff", 2, 4) + Gr(
        "rotate(-5 58 62)", r(24, 53, 68, 18, "none", 2, 3, SCHULROT) + txt(58, 67, "QUELLE", 14, SCHULROT)
    )
    return b + Gr(
        "translate(82 26) rotate(12)",
        r(-18, 4, 36, 12, "#7a4a21", 2, 3.6)
        + P("M-9 4C-4 -4 -9 -8 -8 -14C-7 -24 7 -24 8 -14C9 -8 4 -4 9 4Z", "#c98a4b", 3.6),
    )


@zoll("stopp")
def _():
    b = P("M42 6H78L104 30V56L78 80H42L16 56V30Z", "#d3261b", 4.6) + P(
        "M45 12H75L98 33V53L75 74H45L22 53V33Z", "none", 2.6, "#fff"
    )
    return b + L("M44 28L76 58M76 28L44 58", 11, "#fff")


# ---------- Suchbild: Passt alles zusammen? ----------
def logo_zappel(x, y, q=30, art="", w=1.0):
    """Das Zeichen vom Zappelwürfel: gelber Kreis mit Männchen"""
    innen = (
        stern(0, 0, q * 0.72, "#fff")
        if art == "stern"
        else Gr(f"translate(0 {q * 0.02:.1f}) scale({q / 58:.3f})", maennchen(1, "#11181b", 9))
    )
    return Gr(f"translate({x} {y}) scale({w} 1)", ci(0, 0, q, GELB_, 4) + innen)


@teil("guss", 840, 430)
def _():
    n = lambda x, y, g, t="Zappelwürfel", s="comic", f="#111": wort(x, y, t, g, s, f, 0.5)
    b = r(-6, -6, 852, 442, "#e9dcc3", 0, 0) + L(
        "M-6 110H846M-6 236H846M-6 352H846M212 -6V110M560 -6V110M96 110V236M420 110V236M716 110V236M268 236V352M640 236V352M120 352V436M480 352V436M760 352V436",
        2.4,
        "#cdb98f",
    )
    # Stilblatt
    b += Gr(
        "rotate(-1.5 108 216)",
        r(20, 26, 180, 384, "#fff", 3, 4.4)
        + r(76, 12, 68, 24, "#c3ccd1", 4, 3.6)
        + txt(110, 72, "Unser Stil", 25)
        + logo_zappel(110, 136, 40)
        + n(110, 212, 24)
        + "".join(ci(60 + i * 50, 262, 18, f, 4) for i, f in enumerate(SEITEN_W))
        + txt(110, 322, "Eine Übung:", 19)
        + txt(110, 352, "60 Sekunden", 25)
        + L("M46 378H172", 3, "#c5ced3"),
    )
    # Plakat: ein p fehlt
    b += (
        r(230, 20, 214, 296, "#fff", 2, 4.6)
        + r(230, 20, 214, 62, SEITEN_W[0], 2, 4.6)
        + n(337, 60, 30, "Zapelwürfel", f="#fff")
        + zappelwuerfel(337, 226, 0.92, (1, 2, 4))
    )
    b += (
        r(230, 246, 214, 70, SEITEN_W[1], 2, 4.6)
        + txt(350, 276, "60 Sekunden", 21, "#fff")
        + txt(350, 300, "gegen müde Beine", 16, "#fff")
        + logo_zappel(256, 282, 17)
    )
    # Anleitung: andere Schrift und 90 statt 60
    b += Gr(
        "rotate(2 556 176)",
        r(470, 52, 172, 244, "#fff", 2, 4.6)
        + n(556, 87, 22, s="serif")
        + r(486, 102, 140, 6, SEITEN_W[0], 2, 0)
        + "".join(
            ci(494, 130 + i * 32, 8, SEITEN_W[i], 3)
            + L(f"M510 {126 + i * 32}H{(620, 604, 614)[i]}M510 {136 + i * 32}H{(590, 612, 580)[i]}", 3.4, "#8b969b")
            for i in range(3)
        )
        + r(486, 226, 140, 52, "#fff7d1", 6, 3.4)
        + txt(556, 248, "Eine Übung:", 15)
        + txt(556, 270, "90 Sekunden", 20),
    )
    # Anstecker: gequetschtes Zeichen
    b += (
        ci(740, 92, 60, SEITEN_W[1], 5)
        + ci(740, 92, 50, "#fff", 0)
        + logo_zappel(740, 92, 38, "", 0.56)
        + P("M700 60Q716 44 736 42", "none", 5, "#ffffff")
    )
    # Schachtel: falsche Farbe
    b += (
        P("M660 246L696 222H828L796 246Z", "#b79ae0", 4.4)
        + P("M796 246L828 222V372L796 404Z", "#5d3f94", 4.4)
        + r(660, 246, 136, 158, "#8a63c9", 1, 4.6)
        + n(728, 281, 18.5, f="#fff")
        + logo_zappel(728, 336, 34)
    )
    # Folie: falsches Zeichen
    b += (
        r(474, 316, 160, 100, "#2c363c", 6, 4.6)
        + r(482, 324, 144, 84, "#fff", 1, 0)
        + r(482, 324, 144, 24, SEITEN_W[1], 0, 0)
        + n(554, 342, 16, f="#fff")
        + logo_zappel(514, 378, 21, "stern")
        + L("M548 366H612M548 378H604M548 390H590", 3.8, "#8b969b")
    )
    # Aufkleber: alles richtig
    b += Gr(
        "rotate(-6 336 374)",
        r(236, 340, 200, 66, SEITEN_W[2], 30, 4.6)
        + logo_zappel(270, 373, 21).replace(GELB_, "#ffffff")
        + n(364, 381, 20),
    )
    return b


# ---------- Testlabor ----------
@teil("wuerfel-froh", 130, 130)
def _():
    b = zappelwuerfel(65, 122, 1.0, (1, 1, 1))
    return b + "".join(funkel(x, y, q) for x, y, q in ((16, 22, 9), (116, 20, 10)))


@teil("zuschauen", 520, 330)
def _():
    b = (
        r(-6, -6, 532, 342, "#cfeefc", 0, 0)
        + P("M-10 206Q120 170 280 190T540 196V260H-10Z", "#d8edbf", 3.4)
        + P("M-6 246H526V336H-6Z", "#e3cf9a", 4.6)
    )
    b += zappelwuerfel(196, 304, 1.3, (3, 5, 1))
    for x, y, k_, f, sp in (
        (92, 306, 0.6, "#b5482c", False),
        (298, 308, 0.6, "#2f6fae", True),
        (186, 154, 0.46, "#d79a1c", False),
    ):
        b += ameise(x, y, k_, farbe=f, spiegel=sp)
    b += sprechblase(12, 84, 138, 44, txt(81, 113, "Wo ist oben?", 18), (64, 60))
    b += erdmaennchen(
        432, 314, 1.0, "kala", ("kinn", "kinn"), hut=bauhelm("#d3261b"), blick=(-4, 1), mund="schief", brauen="hoch"
    )
    return b + sprechblase(300, 18, 130, 44, txt(365, 48, "Hmpf!", 24), (92, 26))


@teil("messe", 520, 330)
def _():
    b = (
        r(-6, -6, 532, 342, "#cfeefc", 0, 0)
        + P("M-6 262H526V336H-6Z", "#e3cf9a", 4.6)
        + wimpelkette(-10, 14, 530, 14, 13, 14, 20, (SCHULGRUEN, SCHULBLAU, "#d3261b", GELB_))
    )
    for x, f in ((22, SCHULGRUEN), (278, SCHULBLAU)):
        b += r(x + 10, 116, 10, 156, "#a8642c", 0, 4) + r(x + 200, 116, 10, 156, "#a8642c", 0, 4)
        b += (
            P(f"M{x - 8} 124L{x + 14} 76H{x + 206}L{x + 228} 124Z", f, 4.6)
            + "".join(
                P(f"M{x + 40 + i * 54} 76L{x + 28 + i * 66} 124H{x + 60 + i * 66}L{x + 66 + i * 54} 76Z", "#fff", 0)
                for i in range(3)
            )
            + P(f"M{x - 8} 124L{x + 14} 76H{x + 206}L{x + 228} 124Z", "none", 4.6)
        )
    b += erdmaennchen(134, 288, 0.62, "suri", ("huefte", "winkt"), mund="offen") + erdmaennchen(
        392, 288, 0.62, "kala", ("zeigt", "huefte"), hut=bauhelm("#d3261b"), mund="offen", blick=(-3, 0)
    )
    b += r(24, 220, 216, 54, "#c98a4b", 3, 4.6) + r(282, 220, 216, 54, "#c98a4b", 3, 4.6)
    b += (
        zappelwuerfel(66, 222, 0.54)
        + huetchen_(194, 221, "#d3261b", 1.1)
        + huetchen_(216, 221, SCHULBLAU, 1.1)
        + bildschirm(424, 176, 52, 32, "#fff", stern(450, 192, 11), False)
        + spielwuerfel(318, 209, 22, 8)
    )
    b += (
        Gr("translate(134 326) scale(.44)", innen_figur("karl-ball"))
        + Gr("translate(262 326) scale(.5)", innen_figur("frieda"))
        + Gr("translate(392 328) scale(.46)", innen_figur("wastl"))
    )
    return b + konfetti(40, 10, 40, 510, 150, 3)


# ================= Schreiben =================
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
    for n, (f, *k) in FIGUREN.items():
        if da(n):
            (Path("bilder/figuren") / f"{n}.svg").write_text(rund(svg(*k, f())) + "\n", "utf-8")


if __name__ == "__main__":
    main()

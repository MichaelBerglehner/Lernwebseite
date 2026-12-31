"""Bilder für Modul 2.4.6 (Edi erfindet): Edi der Eisvogel, Titelbilder, Maschinen im Erfinderwerk und Szenen.

Aufruf im Ordner der Webseite: python3 erzeuger/bilder-2-4-6.py             alles
                               python3 erzeuger/bilder-2-4-6.py i246-3 edi  nur diese Bilder

Ergebnis:
  bilder/informatik/i246.svg, i246-1.svg …   Titelbilder der Kacheln
  bilder/edi/*.svg                           Szenen, Maschinen, Fließband und Zeichen
  bilder/figuren/edi.svg, edi-zeigt.svg …    Edi einzeln

Die Bausteine kommen aus bilder-2-8-5.py und den Dateien, die dort geladen werden. Kurze Namen von dort:
P Pfad, L Linie, ci Kreis, ell Ellipse, r Rechteck, txt Text, Gr Gruppe, an(x, y, k, …) an eine Stelle setzen.
Edi steht mit der Mitte seiner Füße auf dem Punkt (x, y), k ist der Maßstab. Er schaut nach rechts.
"""

# ruff: noqa: F821 (viele Namen kommen erst beim Laden von bilder-2-8-5.py dazu)
import importlib.util
import math
import random
import sys
from pathlib import Path

_dazu246 = sys.argv[1:]
sys.argv = ["x", "nichts"]
_s = importlib.util.spec_from_file_location("bilder285", Path(__file__).with_name("bilder-2-8-5.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("__")})
sys.argv = ["x"] + _dazu246
nur = _dazu246
ORDNER = Path("bilder/edi")
TITEL, TEILE, FIGUREN = {}, {}, {}

titel = lambda name: merke(TITEL, name)
teil = lambda name, b=520, h=420: merke(TEILE, name, b, h)
# Figuren einzeln: Ausschnitt x, y, Breite, Höhe
figur = lambda name, *k: merke(FIGUREN, name, *k)

# ================= Edi, der Eisvogel =================
EIS, EIS_D, EIS_H = "#1c9fd0", "#0f6f9c", "#7fdcee"
ORA, ORA_D = "#f58a2c", "#d8661a"
DUNKEL_ = "#2c363c"

# Flügel als Arm: Weg von der Schulter zur Spitze, Richtung der Federn in Grad
EDIARM = {
    "ab": ("M-12 -92C-34 -84 -40 -62 -32 -42", 100),
    "huefte": ("M-14 -92C-46 -88 -50 -62 -20 -52", 10),
    "zeigt": ("M-10 -92C12 -84 42 -88 66 -102", -28),
    "hoch": ("M-12 -94C-38 -104 -48 -130 -44 -158", -96),
    "vorn": ("M-10 -90C10 -72 34 -70 50 -78", -10),
    "winkt": ("M-10 -92C16 -88 48 -104 56 -136", -78),
    "kinn": ("M-10 -90C14 -74 38 -78 40 -100", -100),
}


def ediarm(pose, haelt="", farbe=EIS, davor=""):
    w, grad = EDIARM[pose]
    x, y = (float(t) for t in w.replace("C", " ").split()[-2:])
    federn = "".join(
        Gr(f"translate({x} {y}) rotate({grad + d})", P("M-4 -5.5C8 -8 19 -6 21 0C19 6 8 8 -4 5.5Z", farbe, 4))
        for d in (34, -34, 0)
    )
    return L(w, 25) + federn + L(w, 16.5, farbe) + Gr(f"translate({x} {y})", haelt) + davor


def edikopf(blick=(1, 0), mund="zu", brille=True, brauen="", stift=True, zu=False):
    """Kopf von der Seite, der Hals liegt im Ursprung"""
    b = bleistift(-22, -58, 62, 0.62) if stift else ""
    # Schnabel: lang, schwarz, unten etwas kürzer
    if mund == "offen":
        b += P("M26 -34L92 -47C97 -48 98 -44 93 -42L30 -22Z", DUNKEL_, 4.4)
        b += P("M28 -24L84 -14C89 -13 88 -9 83 -9L24 -10Z", "#475259", 4.4)
        b += P("M30 -27L58 -26L34 -19Z", "#d3261b", 0)
    else:
        b += P("M26 -34L102 -23C107 -22 107 -18 102 -17L26 -10Z", DUNKEL_, 4.4)
        b += L("M34 -21L84 -20.5", 2.6, "#7c8a92")
    b += P("M0 -75C27 -75 42 -58 41 -37C40 -15 24 2 0 2S-39 -14 -40 -36C-41 -58 -27 -75 0 -75Z", EIS, 4.6)
    # helle Tupfen auf dem Scheitel
    b += "".join(
        ci(x, y, q, EIS_H, 0)
        for x, y, q in ((-22, -62, 3), (-10, -68, 2.6), (3, -66, 3), (-30, -48, 2.6), (-17, -52, 2.6), (15, -69, 2.4))
    )
    # orange Wange, weißer Fleck dahinter, weiße Kehle
    b += P("M27 -33C16 -40 -4 -36 -14 -25C-10 -14 6 -11 24 -14Z", ORA, 0)
    b += P("M-14 -26C-24 -31 -35 -27 -38 -17C-30 -10 -18 -10 -8 -14Z", "#fff", 0)
    b += P("M28 -13C22 -4 10 1.6 -2 1.6C-10 1 -14 -4 -10 -9C2 -8 16 -10 28 -13Z", "#fff", 0)
    b += P("M0 -75C27 -75 42 -58 41 -37C40 -15 24 2 0 2S-39 -14 -40 -36C-41 -58 -27 -75 0 -75Z", "none", 4.6)
    if zu:
        b += L("M4 -40Q14 -33 25 -41", 4.4)
    else:
        b += ci(15, -43, 12.5, "#fff", 4)
        b += ci(17.5 + blick[0] * 3, -43 + blick[1] * 3, 6.6, "#111", 0) + ci(
            15 + blick[0] * 3, -46 + blick[1] * 3, 2.3, "#fff", 0
        )
    if brauen == "boese":
        b += L("M2 -60L27 -52", 5)
    elif brauen == "hoch":
        b += L("M3 -62Q14 -69 26 -61", 4.4)
    elif brauen == "traurig":
        b += L("M4 -54L25 -62", 4.4)
    if brille:
        # Schutzbrille auf der Stirn
        b += L("M-37 -47C-26 -66 2 -79 30 -66", 12) + L("M-37 -47C-26 -66 2 -79 30 -66", 6, "#5d6b73")
        b += Gr(
            "translate(26 -70) rotate(20)",
            ell(0, 0, 14, 11, "#ffd21f", 4) + ell(0, 0, 8.6, 6, "#cfeefc", 2.6) + L("M-4 0L1 -4", 2.2, "#fff"),
        )
    return b


def edi(
    x,
    y,
    k=1,
    arm="ab",
    haelt="",
    hinten=None,
    hhaelt="",
    blick=(1, 0),
    mund="zu",
    kopf=0,
    brille=True,
    brauen="",
    spiegel=False,
    vorn="",
    stift=True,
    zu=False,
    beine=True,
):
    b = ""
    if hinten:
        b += Gr("translate(16 0)", ediarm(hinten, hhaelt, EIS_D))
    # kurzer Schwanz
    b += P("M-30 -44L-64 -21L-57 -10L-20 -20Z", EIS_D, 4.6) + L("M-32 -34L-55 -18", 2.6)
    if beine:
        for q in (-9, 14):
            b += L(f"M{q} -16V-3", 7.5) + L(f"M{q} -16V-4", 3, "#e2482c")
            b += P(f"M{q - 11} 0C{q - 9} -8 {q + 9} -8 {q + 13} 0Z", "#e2482c", 3.8)
    # Rumpf: hinten blau, Bauch orange
    b += P(
        "M-14 -110C-40 -102 -46 -62 -38 -36C-31 -14 -8 -8 8 -9C32 -11 44 -34 42 -60C40 -88 28 -106 14 -112Z", EIS, 4.8
    )
    b += P("M16 -108C36 -92 44 -40 24 -18C12 -8 -14 -10 -24 -20C-6 -36 2 -76 0 -106Z", ORA, 0)
    b += L("M12 -58q4 4 8 0M20 -46q4 4 8 0M8 -40q4 4 8 0", 2.6, ORA_D)
    b += P(
        "M-14 -110C-40 -102 -46 -62 -38 -36C-31 -14 -8 -8 8 -9C32 -11 44 -34 42 -60C40 -88 28 -106 14 -112Z",
        "none",
        4.8,
    )
    b += Gr(f"translate(2 -102) rotate({kopf})", edikopf(blick, mund, brille, brauen, stift, zu))
    b += vorn
    if arm:
        b += ediarm(arm, haelt)
        if arm in ("ab", "huefte"):
            b += "".join(ci(a, c, 2.3, EIS_H, 0) for a, c in ((-24, -82), (-31, -72), (-34, -60)))
    return Gr(f"translate({x} {y}) scale({-k if spiegel else k} {k})", b)


# ---------- Edis Produkt: der Klemmast von der Seite, Mitte des Rings im Ursprung ----------
def klemmast(x, y, k=1, v=2, farbe=None, w=0, bruch=False, tiefe=(13, -10), dick=4):
    """v=1: gerade, v=2: mit Strebe und Rillen. bruch: Der Ast ist abgebrochen."""
    f = farbe or (ORANGE3 if v == 1 else "#1fb5c9")
    d = {ORANGE3: "#c95a1c", "#1fb5c9": "#12808f", "#35a7d8": "#1d7ca1"}.get(f, "#9fb6c1")
    h = {ORANGE3: "#ffb184", "#1fb5c9": "#8fe6f0", "#35a7d8": "#a5dcf2"}.get(f, "#ffffff")
    tx, ty = tiefe
    q1, q2 = 27, 18.5  # außen und innen
    a1, a2 = 2.36, 0.78  # Öffnung unten
    c = lambda q, a: f"{q * math.cos(a):.1f} {q * math.sin(a):.1f}"
    ring = lambda: f"M{c(q1, a1)}A{q1} {q1} 0 1 1 {c(q1, a2)}L{c(q2, a2)}A{q2} {q2} 0 1 0 {c(q2, a1)}Z"
    b = ""
    if tiefe != (0, 0):
        # hintere Seite und innere Wand
        b += Gr(f"translate({tx} {ty})", P(ring(), d, dick))
        b += P(
            f"M{c(q1, a2)}l{tx} {ty}L{q2 * math.cos(a2) + tx:.1f} {q2 * math.sin(a2) + ty:.1f}L{c(q2, a2)}Z", d, dick
        )
        b += P(
            f"M{c(q1, a1)}l{tx} {ty}L{q2 * math.cos(a1) + tx:.1f} {q2 * math.sin(a1) + ty:.1f}L{c(q2, a1)}Z", d, dick
        )
    if bruch:
        b += P("M0 -36H22L29 -34L22 -31L27 -27L20 -24H0Z", f, dick) + P(ring(), f, dick)
        return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b)
    if tiefe != (0, 0):
        b += P(f"M0 -36L{tx} {-36 + ty}H{77 + tx}L77 -36Z", h, dick)
        b += P(f"M77 -43L{77 + tx} {-43 + ty}H{84 + tx}L84 -43Z", h, dick)
        b += P(f"M84 -43L{84 + tx} {-43 + ty}V{-24 + ty}L84 -24Z", d, dick)
    if v == 2:
        b += P("M10 -26H56L25 -4Z", f, dick)
    b += P(ring(), f, dick)
    b += P("M0 -36H77V-43H84V-24H0Z", f, dick)
    # Ring und Ast sind ein Stück: die Linie dazwischen verschwindet
    b += P("M1.5 -34H20L16 -20L1.5 -22Z", f, 0)
    if v == 2:
        b += P("M14 -26H50L26 -9L18 -16Z", f, 0) + L("".join(f"M{a} -36V-31.5" for a in range(32, 74, 8)), 2.8)
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b)


FIGKASTEN = (-95, -190, 215, 196)


@figur("edi", *FIGKASTEN)
def _():
    return edi(0, 0, 1, "huefte")


@figur("edi-zeigt", *FIGKASTEN)
def _():
    return edi(0, 0, 1, "zeigt", mund="offen", blick=(1, 0.2))


@figur("edi-sauer", *FIGKASTEN)
def _():
    return edi(0, 0, 1, "huefte", brauen="boese", blick=(1, 0.3), kopf=6)


@figur("edi-denkt", *FIGKASTEN)
def _():
    return edi(0, 0, 1, "kinn", brauen="hoch", blick=(0.4, -1), kopf=-8)


@figur("edi-jubelt", *FIGKASTEN)
def _():
    return edi(0, 0, 1, "hoch", hinten="winkt", mund="offen", blick=(1, -0.6), kopf=-10)


@figur("edi-stolz", *FIGKASTEN)
def _():
    return edi(0, 0, 1, "huefte", zu=True, kopf=-12)


def messschieber_(k=1, w=0, weit=18):
    b = r(-16, -7, 96, 14, HELLGRAU, 2, 3.6) + L(
        "".join(f"M{x} -6V{-1 if x % 16 else 2}" for x in range(0, 78, 8)), 1.8
    )
    b += P("M-16 -7H-4V34L-16 26Z", HELLGRAU, 3.6) + P(
        f"M{weit - 4} -10H{weit + 34}V12H{weit + 8}V34L{weit - 4} 34Z", "#ffd21f", 3.6
    )
    return Gr(f"rotate({w}) scale({k})", b)


@figur("edi-misst", *FIGKASTEN)
def _():
    return edi(0, 0, 1, "vorn", Gr("translate(6 6)", messschieber_(0.62, -8)), blick=(1, 0.8), kopf=8)


@figur("edi-baut", *FIGKASTEN)
def _():
    return edi(0, 0, 1, "vorn", Gr("translate(16 -2)", hammer_(24, 0.8)), blick=(1, 0.5), hinten="huefte")


@figur("edi-foto", *FIGKASTEN)
def _():
    kam = (
        r(-6, -20, 46, 32, DUNKEL_, 5, 4)
        + r(4, -27, 16, 9, DUNKEL_, 3, 4)
        + ci(17, -4, 10, "#cfeefc", 4)
        + ci(17, -4, 4, DUNKEL_, 0)
    )
    return edi(0, 0, 1, "vorn", Gr("translate(4 -2)", kam), blick=(1, 0.2))


@figur("edi-ruft", *FIGKASTEN)
def _():
    m = P("M0 -7L38 -24V20L0 7Z", ROT_X, 4) + ell(38, -2, 6, 22, "#fbd0ca", 4) + L("M6 7L10 20", 6)
    return edi(0, 0, 1, "winkt", hinten="huefte", mund="offen", vorn="") + Gr(
        "translate(82 -128) rotate(-14) scale(.8)", m
    )


@figur("edi-rechnet", *FIGKASTEN)
def _():
    t = r(-14, -26, 34, 46, "#4a555c", 5, 4) + r(-9, -21, 24, 11, "#cdebb8", 2, 2.6)
    t += "".join(
        ci(-6 + 9 * i, -3 + 8 * j, 2.9, "#fff" if (i, j) != (2, 2) else ORANGE3, 0) for i in range(3) for j in range(3)
    )
    return edi(0, 0, 1, "vorn", Gr("translate(12 -6) rotate(8)", t), blick=(0.9, 0.7), kopf=6)


# Edi im Flug, Mitte im Ursprung
def edifliegt(auf=True, haelt="", mund="zu"):
    b = P("M-34 4L-70 14L-64 25L-28 18Z", EIS_D, 4.6)
    if auf:
        b += P("M4 -10C10 -44 -4 -72 -34 -88C-44 -70 -42 -30 -22 -4Z", EIS_D, 4.6)
    b += P("M34 -14C20 -26 -18 -24 -36 0C-34 22 -4 32 20 24C38 18 44 2 34 -14Z", EIS, 4.8)
    b += P("M32 14C18 30 -18 30 -34 6C-10 18 14 14 34 4Z", ORA, 0)
    b += P("M34 -14C20 -26 -18 -24 -36 0C-34 22 -4 32 20 24C38 18 44 2 34 -14Z", "none", 4.8)
    b += Gr("translate(26 22) scale(.74) rotate(-4)", edikopf((1, 0.2), mund, True, "", False))
    if auf:
        b += P("M12 -8C22 -44 8 -80 -22 -100C-36 -80 -34 -30 -14 0Z", EIS, 4.8) + L(
            "M-14 -76L-4 -40M-24 -54L-8 -20", 3, EIS_D
        )
    else:
        b += P("M14 4C16 40 -8 70 -40 82C-46 58 -36 18 -14 -2Z", EIS, 4.8) + L("M-30 60L-10 24M-34 38L-14 14", 3, EIS_D)
    return b + haelt


@teil("flug-1", 210, 156)
def _():
    return Gr("translate(92 106)", edifliegt(True))


@teil("flug-2", 210, 156)
def _():
    return Gr("translate(92 60)", edifliegt(False))


# ================= Übersicht: das Erfinderwerk =================
OBEN_, UNTEN_ = 214, 470  # Höhe der beiden Bänder, steht auch in js/geschichten/edi.js
ORTE_ = [(92 + 166 * i, OBEN_) for i in range(7)] + [(1088 - 166 * i, UNTEN_) for i in range(7)]
RUTSCHE = "M1112 214C1158 214 1166 262 1158 316S1140 470 1100 470"


@teil("werk-grund", 1180, 540)
def _():
    # Backsteinwand mit großen Fenstern, dahinter Isar und Stadt
    b = r(-6, -6, 1192, 552, "#e9c9a6", 0, 0)
    b += L("".join(f"M0 {y}H1180" for y in range(18, 540, 18)), 1.4, "#d8b08a")
    b += L(
        "".join(f"M{x + (12 if (y // 18) % 2 else 0)} {y}v18" for y in range(0, 540, 18) for x in range(0, 1180, 48)),
        1.4,
        "#d8b08a",
    )
    for x in (176, 508, 840):
        i = r(x, 14, 164, 96, "#cfeefc", 0, 0)
        i += P(f"M{x} 84Q{x + 40} 62 {x + 82} 78T{x + 164} 70V110H{x}Z", "#a9d977", 3)
        i += P(f"M{x} 100Q{x + 50} 86 {x + 90} 98T{x + 164} 92V112H{x}Z", "#7fd0e8", 3)
        if x == 508:
            i += Gr(f"translate({x + 104} 80) scale(.34)", frauenkirche(0, 0, 1))
        if x == 840:
            i += Gr(f"translate({x + 40} 82) scale(.36)", olympiaturm(0, 0, 1))
        b += i + r(x, 14, 164, 96, "none", 8, 6) + L(f"M{x + 82} 14V110M{x} 60H{x + 164}", 4.4)
    # Boden
    b += r(-6, 512, 1192, 34, "#b98f63", 0, 4)
    # Lampen
    for x in (92, 424, 756, 1012):
        b += L(f"M{x} -4V20", 4) + P(f"M{x - 24} 36Q{x} 6 {x + 24} 36Z", SCHULGRUEN, 4) + ell(x, 37, 9, 5, "#ffe98a", 3)
    # Pfosten der Bänder
    for x in range(40, 1140, 166):
        b += r(x - 7, 238, 14, 60, "#7c8a92", 0, 4) + r(x - 7, 494, 14, 22, "#7c8a92", 0, 4)
    # Edis Platz: sein eigener Klemmast an einem Rohr
    b += rohr(1054, 104, 0.62, 60) + klemmast(1054, 104, 0.62, 2) + rohrende(1054, 104, 0.62)
    # Rutsche rechts
    b += L(RUTSCHE, 42) + L(RUTSCHE, 32, "#ffd21f") + L(RUTSCHE, 5, "#fff3b0")
    b += L("M0 296H1080", 5, "#c79a62")
    return b


def band_(y, x1, x2):
    b = r(x1, y, x2 - x1, 26, "#2c363c", 13, 5)
    b += L("".join(f"M{x} {y + 5}V{y + 9}" for x in range(int(x1) + 16, int(x2) - 8, 14)), 3, "#7c8a92")
    b += "".join(ci(x, y + 16, 6, "#9aa7b0", 3) for x in range(int(x1) + 20, int(x2) - 8, 48))
    return b


@teil("werk-vorn", 1180, 540)
def _():
    return band_(OBEN_, -20, 1122) + band_(UNTEN_, -20, 1118)


@teil("wimpel", 580, 60)
def _():
    return wimpelkette(4, 8, 576, 8, 15, 30, 20)


# ---------- Planen über den Maschinen, die noch nicht laufen ----------
def plane(auf=False):
    f, d = ("#ffe14d", "#e0b400") if auf else ("#a9bcc6", "#8399a5")
    b = P(
        "M14 158C18 120 20 70 40 46C54 28 110 24 126 48C144 76 146 120 152 158Q134 150 118 158T84 158T50 158T14 158Z",
        f,
        4.6,
    )
    b += L("M44 60C38 90 36 120 40 146M78 42C74 80 74 110 78 148M112 48C120 80 122 116 120 146", 3, d)
    b += L("M22 118C60 132 110 132 146 116", 5.5, "#8a5a33")
    if auf:
        b += Gr("translate(84 92)", ci(0, 0, 24, "#fff", 4.4) + txt(0, 11, "?", 32))
    return b


@teil("plane", 164, 164)
def _():
    return plane()


@teil("plane-auf", 164, 164)
def _():
    return plane(True)


# ---------- 14 Maschinen, 164 × 164, das Band liegt bei 156 ----------
werk = lambda n: merke(TEILE, f"werk-{n}", 164, 164)


def gestell(farbe, dunkel, y=30, h=62, rx=10, x=12, b_=140):
    g = r(x + 6, y + h - 6, 13, 158 - y - h + 6, "#7c8a92", 0, 4.4) + r(
        x + b_ - 19, y + h - 6, 13, 158 - y - h + 6, "#7c8a92", 0, 4.4
    )
    g += r(x, y, b_, h, farbe, rx, 4.8) + P(
        f"M{x + 3} {y + h - 12}H{x + b_ - 3}V{y + h - 6}Q{x + b_ - 3} {y + h - 2} {x + b_ - 9} {y + h - 2}H{x + 9}Q{x + 3} {y + h - 2} {x + 3} {y + h - 6}Z",
        dunkel,
        0,
    )
    return g


def gluehbirne(x, y, k=1, an_=True, w=0):
    b = ""
    if an_:
        b += L("M0 -62V-74M34 -48L43 -57M-34 -48L-43 -57M48 -18H60M-48 -18H-60", 5, "#e0a200")
    b += P("M-15 12C-15 0 -32 -6 -32 -26A32 32 0 0 1 32 -26C32 -6 15 0 15 12Z", "#ffe14d" if an_ else "#eef2f4", 4.8)
    b += L("M-9 10L-12 -18L0 -8L12 -18L9 10", 3.2, "#c98a00" if an_ else "#8b969b")
    b += r(-14, 12, 28, 17, "#9aa7b0", 4, 4.2) + L("M-13 20H13", 3)
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b)


def zahnrad(x, y, q, farbe="#9aa7b0", n=9, w=0):
    z = []
    for i in range(n):
        for d, q_ in ((-0.5, 0.78), (-0.27, 1), (0.27, 1), (0.5, 0.78)):
            a = 2 * math.pi * (i + d * 0.9) / n + math.radians(w)
            z.append(f"{x + q * q_ * math.cos(a):.1f} {y + q * q_ * math.sin(a):.1f}")
    return P("M" + "L".join(z) + "Z", farbe, 4) + ci(x, y, q * 0.3, "#fff", 4)


def wuerfel3(x, y, a=26, farben=("#7fd0ee", "#35a7d8", "#1d7ca1"), dick=3.6):
    h = a * 0.5
    b = P(f"M{x} {y}L{x + a} {y - h}V{y - h - a}L{x} {y - a}Z", farben[1], dick)
    b += P(f"M{x} {y}L{x - a} {y - h}V{y - h - a}L{x} {y - a}Z", farben[2], dick)
    return b + P(f"M{x} {y - a}L{x + a} {y - a - h}L{x} {y - a - 2 * h}L{x - a} {y - a - h}Z", farben[0], dick)


def karton(x, y, k=1, logo=True):
    b = P("M0 0L34 -14V-50L0 -36Z", "#d9a566", 4) + P("M0 0L-34 -14V-50L0 -36Z", "#b9803f", 4)
    b += P("M0 -36L34 -50L0 -64L-34 -50Z", "#ecc68f", 4) + P(
        "M-17 -43L17 -57L23 -54.5L-11 -40.5V-30L-17 -32.5Z", SCHULROT, 3
    )
    if logo:
        b += Gr("translate(17 -25) skewY(-22)", ci(0, 0, 9, EIS, 3) + P("M3 -3L16 1L3 4Z", DUNKEL_, 2.4))
    return Gr(f"translate({x} {y}) scale({k})", b)


@werk(1)
def _():
    b = r(18, 92, 13, 66, "#7c8a92", 0, 4.4) + r(133, 92, 13, 66, "#7c8a92", 0, 4.4)
    b += P("M12 98V62C12 22 48 10 82 10S152 22 152 62V98H132V68C132 46 110 36 82 36S32 46 32 68V98Z", SCHULBLAU, 4.8)
    b += wort(82, 32, "HEREIN!", 15, "sans", "#fff", 0.5)
    b += P("M32 98V70L10 60V104Z", "#c98a4b", 4.2) + P("M132 98V70L154 60V104Z", "#c98a4b", 4.2)
    return b + gluehbirne(82, 82, 0.5)


@werk(2)
def _():
    b = gestell("#f0c98b", "#d0a25e", 52, 40)
    b += P("M22 10H142L112 52H52Z", "#dfe5e8", 4.8)
    b += L("M40 20H124M48 30H116M54 40H110M58 14L72 48M82 12V48M106 14L92 48", 2.4, "#8b969b")
    b += "".join(L(f"M{x} 54l-5 5l10 6l-10 6l5 5", 3.6) for x in (30, 134))
    return b + txt(82, 82, "!", 32, "#d3261b")


@werk(3)
def _():
    b = r(76, 26, 12, 66, "#9aa7b0", 0, 4.4) + gestell("#cdebb8", "#9fce82", 72, 24, 6)
    b += Gr("translate(82 30) rotate(-7)", r(-60, -5, 120, 10, "#ffd21f", 5, 4.2)) + ci(82, 30, 8, "#fff", 4)
    b += L("M24 38L12 58M24 38L40 58M140 22L126 44M140 22L154 44", 3)
    b += P("M6 58H46Q42 72 26 72T6 58Z", SCHULROT, 4) + P("M120 44H160Q156 58 140 58T120 44Z", SCHULBLAU, 4)
    b += wort(26, 68, "MUSS", 9.5, "sans", "#fff", 0.5) + wort(140, 54, "KANN", 9.5, "sans", "#fff", 0.5)
    b += r(18, 46, 16, 12, "#7c8a92", 2, 3.4) + ci(26, 43, 4, "none", 3)
    return b


@werk(4)
def _():
    b = gestell("#e4d6f6", "#b9a0dc", 48, 44)
    b += P("M40 12H124L112 48H52Z", "#fff", 4.8) + P("M46 26H118L111 46H53Z", "#7fd0ee", 0)
    b += "".join(
        ci(x, y, q, c, 3) for x, y, q, c in ((66, 34, 6, "#ffd21f"), (86, 38, 5, "#f58a2c"), (100, 31, 6, "#6bbf3a"))
    )
    b += L("M82 12V36M70 36H94M82 12H98", 5) + ci(100, 11, 5.5, SCHULROT, 3.6)
    return b + "".join(
        ci(x, 70, 11, "#fff", 4) + L(f"M{x} 70l{dx} {dy}", 4) for x, dx, dy in ((44, 0, -8), (82, 6, -5), (120, -6, 5))
    )


@werk(5)
def _():
    b = gestell("#f6e2b8", "#dfb96f", 34, 58)
    b += P("M6 36L82 6L158 36Z", SCHULROT, 4.8)
    for i, (t, f) in enumerate((("A", "#dfe5e8"), ("B", "#dfe5e8"), ("C", "#6bbf3a"))):
        b += ci(44 + 38 * i, 58, 14, f, 4) + txt(44 + 38 * i, 65, t, 19)
    return b + L("M139 78L150 52", 6) + ci(151, 49, 6, SCHULROT, 3.6)


@werk(6)
def _():
    b = r(18, 40, 13, 118, "#7c8a92", 0, 4.4)
    b += r(4, 18, 156, 30, HELLGRAU, 4, 4.8) + L(
        "".join(f"M{x} 20V{30 if (x - 12) % 40 else 36}" for x in range(12, 156, 8)), 2.2
    )
    b += P("M10 46H34V104L10 90Z", HELLGRAU, 4.8) + P("M112 12H152V54H138V90L114 104Z", "#ffd21f", 4.8)
    b += L("".join(f"M{x} 40V48" for x in range(118, 150, 6)), 2.2)
    return b + L("M42 74H106M50 67L42 74L50 81M98 67L106 74L98 81", 4, "#d3261b")


@werk(7)
def _():
    b = gestell("#dfe5e8", "#b6c2c8", 74, 18, 5)
    b += r(26, 6, 112, 72, DUNKEL_, 8, 4.8) + r(34, 13, 96, 56, "#eaf6fb", 3, 3)
    b += L("M34 32H130M34 51H130M58 13V69M82 13V69M106 13V69", 1.4, "#c3dbe6")
    return b + wuerfel3(82, 64, 22) + ci(130, 74, 2.6, "#63d13e", 0)


@werk(8)
def _():
    b = (
        r(20, 12, 124, 146, "none", 8, 5)
        + L("M20 20Q20 12 28 12H136Q144 12 144 20V156M20 20V156", 13)
        + L("M20 20Q20 12 28 12H136Q144 12 144 20V156M20 20V156", 6.5, "#4a555c")
    )
    b += L("M22 46H142", 10) + L("M22 46H142", 4, "#9aa7b0")
    b += P("M68 38H98V58L88 72H78L68 58Z", "#c3ccd1", 4.4) + r(74, 30, 18, 9, SCHULGRUEN, 2, 3.4)
    b += L("M83 73V88", 4, ORANGE3)
    return b + Gr("translate(118 18) scale(.36)", spule(0, 0, 1, ORANGE3))


@werk(9)
def _():
    b = gestell("#fbd0ca", "#e89a90", 40, 52)
    b += r(36, 4, 92, 34, "#24584a", 5, 4.8) + txt(82, 28, "4,14 €", 20, "#d9ffe6")
    for i in range(6):
        for j in range(2):
            b += r(30 + 18 * i, 50 + 15 * j, 13, 10, ("#fff", "#ffd21f", "#cfe8f4")[(i + j) % 3], 3, 3)
    b += L("M146 26V44", 5) + ci(146, 21, 6, SCHULROT, 3.4)
    return b


@werk(10)
def _():
    b = gestell("#ffe2c2", "#f0b27a", 58, 34)
    b += "".join(L(f"M{x} 92l-7 7l14 8l-14 8l14 8l-14 8l14 8l-7 7", 4.4, "#5d6b73") for x in (26, 138))
    b += Gr(
        "translate(100 44) rotate(-32)", r(-5, -16, 10, 54, "#c98a4b", 3, 4.2) + r(-24, -34, 48, 22, "#9aa7b0", 4, 4.6)
    )
    b += P("M36 34l8 -15l7 13l15 -6l-6 14l14 7l-15 5l2 15l-12 -9l-11 10l0 -15l-15 -2l12 -8l-8 -12z", "#ffd21f", 4)
    return b + wort(82, 81, "BUMM!", 15, "sans", "#111", 0.5)


@werk(11)
def _():
    b = gestell("#cfeef2", "#8fd0d8", 50, 42)
    b += zahnrad(46, 34, 28, "#ffd21f", 9) + zahnrad(100, 26, 20, "#f58a2c", 8, 12) + zahnrad(130, 42, 14, "#9aa7b0", 7)
    return b + r(56, 60, 52, 24, "#fff", 6, 4) + txt(82, 79, "V2", 19, SCHULBLAU)


@werk(12)
def _():
    b = L("M30 156V92M30 156L18 162M30 156L42 162M136 156V92", 5.5)
    b += Gr(
        "translate(30 58) rotate(-24)", r(-24, -30, 40, 60, DUNKEL_, 4, 4.6) + r(10, -26, 10, 52, "#fff7cf", 2, 3.6)
    )
    b += Gr(
        "translate(136 58) rotate(24)", r(-16, -30, 40, 60, DUNKEL_, 4, 4.6) + r(-20, -26, 10, 52, "#fff7cf", 2, 3.6)
    )
    b += (
        L("M58 6H106M82 6V22", 5.5)
        + r(58, 24, 48, 32, "#4a555c", 6, 4.8)
        + ci(82, 42, 12, "#cfeefc", 4.6)
        + ci(82, 42, 5, DUNKEL_, 0)
    )
    return b + r(66, 16, 16, 8, SCHULROT, 3, 3.4)


@werk(13)
def _():
    b = gestell("#ecc68f", "#cf9f5b", 36, 56)
    b += Gr(
        "translate(56 60) rotate(-10)", ci(0, 0, 19, "#fff", 4.6) + ci(0, 0, 12, SCHULROT, 4) + ci(0, 0, 4, "#fff", 3)
    )
    b += r(86, 46, 52, 30, "#fff", 4, 4) + L("M94 56H130M94 66H118", 4, "#8b969b")
    return b + r(62, 4, 40, 30, "#d3261b", 5, 4.6) + txt(82, 26, "€", 23, "#fff") + L("M82 34V38", 5)


@werk(14)
def _():
    b = r(20, 56, 11, 102, "#8a5a33", 0, 4.4) + r(133, 56, 11, 102, "#8a5a33", 0, 4.4)
    n = 7
    for i in range(n):
        x1, x2 = 8 + 148 * i / n, 8 + 148 * (i + 1) / n
        o1, o2 = 24 + 116 * i / n, 24 + 116 * (i + 1) / n
        b += P(
            f"M{o1:.1f} 26H{o2:.1f}L{x2:.1f} 62Q{(x1 + x2) / 2:.1f} 76 {x1:.1f} 62Z",
            "#fff" if i % 2 else SCHULGRUEN,
            3.8,
        )
    b += P("M24 26H140L156 62M24 26L8 62", "none", 4.8)
    return b + stern(82, 16, 17, "#ffd21f")


# ---------- Was auf dem Band liegt: vom Einfall zum Produkt, 80 × 80, Unterkante bei 75 ----------
stufe = lambda n: merke(TEILE, f"band-{n}", 80, 80)


@stufe(0)
def _():
    return P(
        "M16 56C8 40 22 24 36 28C42 14 62 20 62 34C74 38 70 58 58 60C54 74 30 76 26 66C20 66 16 62 16 56Z", "#fff", 4.4
    ) + L("M28 42l8 6M40 36l2 10M52 44l-6 8M34 58l10 -2", 3.2, "#8b969b")


@stufe(1)
def _():
    return gluehbirne(40, 52, 0.62)


def papier80(innen, dreh=0):
    return Gr(f"translate(40 44) rotate({dreh})", r(-25, -32, 50, 62, "#fffdf4", 3, 4.4) + innen)


@stufe(2)
def _():
    return papier80(txt(0, 10, "!", 42, "#d3261b") + L("M-14 20H14", 4, "#8b969b"), -6)


@stufe(3)
def _():
    return Gr("translate(40 42) scale(1.02)", klemm(0, 1, (1, 1, 1)))


@stufe(4)
def _():
    m = lambda f, w, x: Gr(
        f"translate({40 + x} 48) rotate({w})",
        r(-18, -25, 36, 48, f, 3, 4) + L("M-9 6V-8Q-9 -14 -2 -14H9M-9 6H9", 3.4, SCHULBLAU),
    )
    return m("#fff3b0", -20, -14) + m("#d8f3c6", 16, 14) + m("#fffdf4", 0, 0)


@stufe(5)
def _():
    b = papier80(Gr("translate(-12 6) scale(.36)", klemmast(0, 0, 1, 1, "#fffdf4", tiefe=(0, 0), dick=7)))
    return b + P("M54 58l-6 18l9 -4l7 7l3 -18z", "#a5140d", 3.4) + ci(59, 55, 11, "#ffd21f", 4) + txt(59, 60.5, "C", 14)


@stufe(6)
def _():
    b = r(8, 18, 64, 54, "#eaf6fb", 3, 4.4) + L("M8 36H72M8 54H72M24 18V72M40 18V72M56 18V72", 1.4, "#bcd9e6")
    b += Gr("translate(24 50) scale(.46)", klemmast(0, 0, 1, 2, "#8fd0ee", tiefe=(0, 0), dick=7))
    return b + L("M20 66H66M25 62L20 66L25 70M61 62L66 66L61 70", 2.8, "#d3261b")


@stufe(7)
def _():
    return Gr("translate(20 58) scale(.56)", klemmast(0, 0, 1, 2, "#35a7d8", dick=5.6))


@stufe(8)
def _():
    return Gr("translate(20 58) scale(.56)", klemmast(0, 0, 1, 1, dick=5.6))


@stufe(9)
def _():
    b = Gr("translate(20 58) scale(.56)", klemmast(0, 0, 1, 1, dick=5.6))
    return b + Gr("translate(58 58) rotate(12)", P("M-14 -9H8L17 0L8 9H-14Z", "#ffe14d", 3.6) + txt(-3, 5, "€", 14))


@stufe(10)
def _():
    b = Gr("translate(20 58) scale(.56)", klemmast(0, 0, 1, 1, bruch=True, dick=5.6))
    b += Gr("translate(40 72) rotate(12) scale(.56)", P("M0 0L7 -3L1 -7L8 -10L2 -12H46V-19H53V0Z", ORANGE3, 5.6))
    return b + L("M41 30L46 20M50 35L60 28M34 26V15", 3.8, "#d3261b")


@stufe(11)
def _():
    return Gr("translate(20 58) scale(.56)", klemmast(0, 0, 1, 2, dick=5.6))


@stufe(12)
def _():
    b = r(3, 8, 74, 68, "#fff", 3, 4.4) + r(10, 15, 60, 44, "#ffd9a8", 1, 2.6)
    b += Gr("translate(24 47) scale(.42)", klemmast(0, 0, 1, 2, dick=7))
    return b + "".join(funkel(x, y, q) for x, y, q in ((60, 22, 7),))


@stufe(13)
def _():
    return karton(40, 74, 1.02)


@stufe(14)
def _():
    b = P("M10 75V52H70V75Z", "#ffd21f", 4.4) + txt(40, 70, "1", 17)
    return b + Gr("translate(22 38) scale(.5)", klemmast(0, 0, 1, 2, dick=6))


# ================= Bausteine für Szenen =================
def rohr(x, y, k=1, lang=170):
    """Geländerrohr, das schräg nach hinten läuft. (x, y) ist die Mitte des Rings vom Klemmast"""
    dx, dy = -lang * 0.86, -lang * 0.4
    b = L(f"M0 0L{dx} {dy}", 40) + L(f"M0 0L{dx} {dy}", 31, "#9aa7b0") + L(f"M-3 -9L{dx - 3} {dy - 9}", 5, "#dfe5e8")
    return Gr(f"translate({x} {y}) scale({k})", b)


def rohrende(x, y, k=1):
    b = L("M0 0L9 6", 40) + L("M0 0L9 6", 31, "#9aa7b0") + ci(9, 6, 15.5, "#dfe5e8", 4) + ci(9, 6, 9.5, "#7c8a92", 3)
    return Gr(f"translate({x} {y}) scale({k})", b)


def ast_mit(x, y, k=1, v=2, mit=True, bruch=False, **o):
    b = rohr(x, y, k) + klemmast(x, y, k, v, bruch=bruch) + rohrende(x, y, k)
    if mit:
        b += edi(x + 50 * k, y - 35 * k, k * 0.8, **o)
    return b


def isar(y=214, stadt=True):
    b = himmel("#cfeefc", "#a9d977", y) + wolken((70, 44, 0.8), (300, 30, 0.7))
    if stadt:
        b += Gr(f"translate(318 {y - 2}) scale(.52)", frauenkirche(0, 0, 1))
    b += P(f"M-10 {y + 4}Q90 {y - 8} 200 {y + 6}T400 {y}V260H-10Z", "#7fd0e8", 4)
    return b + L(f"M30 {y + 20}q10 -5 20 0t20 0M210 {y + 26}q10 -5 20 0t20 0M320 {y + 18}q10 -5 20 0t20 0", 3, "#fff")


def etikett(x, y, text, b_, farbe="#fff", g=19, w=0, fuell="#111"):
    return Gr(
        f"translate({x} {y}) rotate({w})",
        r(-b_ / 2, -g * 0.85, b_, g * 1.7, farbe, 7, 3.8) + txt(0, g * 0.36, text, g, fuell),
    )


def knoten(x, y, k=1, farbe="#fff", dick=5):
    """Verknotetes Kabel, etwa 150 breit, Mitte im Ursprung"""
    W_ = "M-76 14C-50 34 -30 -24 0 -26S46 -6 26 14S-36 26 -34 2S14 -34 40 -20S62 26 28 30S-14 6 4 -8S56 -18 76 8"
    return Gr(f"translate({x} {y}) scale({k})", L(W_, dick + 6) + L(W_, dick, farbe))


# ================= Titelbilder =================
@titel("i246")
def _():
    """Auf der Klassenseite verdeckt die Überschrift oben zwei Zeilen: Edi fliegt darunter"""
    b = isar(210) + L("M44 150H74M30 172H66M46 194H72", 4.4, "#fff")
    b += Gr("translate(152 160) rotate(-7) scale(1.06)", edifliegt(False))
    return b + gluehbirne(338, 74, 0.62, w=10)


def zugnase(x, y, k=1):
    """Schnellzug mit langem Schnabel, die Spitze zeigt nach rechts"""
    b = P("M-190 0V-84Q-190 -92 -180 -92H20C90 -92 150 -44 214 -14Q222 -4 208 0Z", "#fff", 4.8)
    b += P("M-190 -30H132L160 -22L208 -10Q214 -2 204 0H-190Z", EIS, 0) + L("M-190 -30H130", 4, "#0f6f9c")
    b += "".join(r(-172 + 44 * i, -76, 30, 26, "#cfeefc", 5, 3.8) for i in range(4))
    b += P("M38 -84C66 -78 88 -66 106 -52L60 -50Q46 -52 42 -62Z", DUNKEL_, 4)
    b += P("M-190 0V-84Q-190 -92 -180 -92H20C90 -92 150 -44 214 -14Q222 -4 208 0Z", "none", 4.8)
    return Gr(f"translate({x} {y}) scale({k})", b)


@titel("i246-1")
def _():
    b = himmel("#cfeefc", "#a9d977", 206) + P("M-10 210V60Q30 22 96 30Q150 40 156 96V210Z", "#8b9d80", 4.8)
    b += P("M-10 210V96Q30 70 70 82Q104 94 106 140V210Z", DUNKEL_, 4.4)
    b += r(-10, 206, 410, 50, "#c9b79a", 0, 4) + L("M-10 210H400M-10 220H400", 4, "#7c8a92")
    b += zugnase(74, 206, 0.86)
    b += edi(330, 246, 0.78, "zeigt", brauen="boese", mund="offen", spiegel=True)
    return b + sprechblase(176, 14, 176, 44, wort(264, 43, "MEIN SCHNABEL!", 16, "sans", "#111", 0.5), (120, 26))


@titel("i246-2")
def _():
    b = buehne18("#fbe8c6", "#c98a4b", 200)
    b += (
        L("M196 206C160 214 150 236 128 256M348 200C372 206 384 224 400 226", 11)
        + L("M196 206C160 214 150 236 128 256M348 200C372 206 384 224 400 226", 5, "#ffd21f")
        + knoten(272, 192, 1.02, "#ffd21f")
    )
    b += stift(330, 194, 82, 0.9)
    b += edi(
        112,
        240,
        1.02,
        "vorn",
        Gr("translate(14 -4) scale(.9)", lupe_klein(0, 0)),
        blick=(1, 0.6),
        kopf=8,
        brauen="hoch",
    )
    return (
        b
        + txt(236, 88, "?", 60, SCHULROT, rot=-8)
        + txt(290, 70, "?", 42, SCHULBLAU, rot=10)
        + txt(338, 102, "?", 52, SCHULGRUEN, rot=6)
    )


@titel("i246-3")
def _():
    b = W("#dff0e4") + tischplatte(208)
    b += ell(258, 186, 34, 34, "#9aa7b0", 5) + ell(258, 186, 21, 21, "#5d6b73", 4)
    b += Gr(
        "translate(224 158) scale(1.28)",
        r(-60, -36, 170, 20, HELLGRAU, 3, 4)
        + L("".join(f"M{x} -35V{-26 if (x + 52) % 20 else -21}" for x in range(-52, 106, 5)), 1.8)
        + P("M-16 -18H0V42L-16 26Z", HELLGRAU, 4)
        + P("M53 -42H104V-12H70V26L53 42Z", "#ffd21f", 4),
    )
    b += edi(82, 244, 0.98, "zeigt", blick=(1, 0.5))
    return b + Gr("translate(344 196) rotate(8) scale(1.5)", klemm(0, 1, (1, 1, 0)))


@titel("i246-4")
def _():
    b = himmel("#cfeefc", "#a9d977", 170) + wolken((300, 36, 0.8))
    for d in (
        "M200 260C200 220 150 190 60 172",
        "M200 260C200 220 206 196 206 170",
        "M200 260C200 220 262 190 350 172",
    ):
        b += L(d, 40) + L(d, 31, "#efd9ae")
    b += r(246, 60, 13, 160, "#8a5a33", 2, 4.4)
    for i, (y, t_, f, s) in enumerate(((66, "A", "#ffe14d", 1), (102, "B", "#cfe8f4", -1), (138, "C", "#bfe8a8", 1))):
        b += Gr(f"translate(252 {y + 14}) scale({s} 1)", P("M-34 -15H40L58 0L40 15H-34Z", f, 4.4)) + txt(
            252 + s * 4, y + 22, t_, 23
        )
    return b + edi(116, 236, 0.98, "kinn", brauen="hoch", blick=(1, -0.6), kopf=-6)


def variante(art, x, y, k=1):
    """Drei Wege zum Sitzplatz: A Kleber, B Schnur, C Klammer"""
    if art == "A":
        b = (
            P("M-14 6C-20 -14 24 -16 22 4C30 16 -24 20 -14 6Z", "#bfe8a8", 4)
            + r(-12, -26, 78, 13, HOLZ_M, 4, 4)
            + L("M-2 -10V-2M12 -12V-1M24 -12V0", 5, "#6bbf3a")
        )
    elif art == "B":
        b = (
            r(-12, -22, 78, 13, HOLZ_M, 4, 4)
            + ci(8, 2, 15, "#9aa7b0", 4)
            + L("M-8 -8L24 12M24 -10L-8 12M8 -18V20", 7)
            + L("M-8 -8L24 12M24 -10L-8 12M8 -18V20", 3, "#ffd21f")
        )
    else:
        return klemmast(x, y, 0.72 * k, 2)
    return Gr(f"translate({x} {y}) scale({k})", b)


@titel("i246-5")
def _():
    b = W("#fdf1cf") + konfetti(26, 120, 10, 380, 90, 5)
    b += r(-10, 226, 410, 40, "#c98a4b", 0, 4.4)
    for x, y, t_, f in ((150, 164, "2", "#dfe5e8"), (232, 128, "1", "#ffd21f"), (314, 184, "3", "#e8b27a")):
        b += r(x - 40, y, 80, 226 - y, f, 3, 4.6) + txt(x, y + 38, t_, 32)
    b += variante("B", 134, 142, 0.82) + variante("C", 212, 110, 1.0) + variante("A", 294, 172, 0.82)
    return b + edi(62, 246, 0.86, "zeigt", mund="offen")


@titel("i246-6")
def _():
    b = karopapier(390, 251, 26, "#eaf6fb", "#c3dbe6")
    b += ci(262, 130, 88, "#8fd0ee", 5.4) + ci(262, 130, 62, "#fff", 5.4)
    b += ci(262, 130, 54, "#9aa7b0", 5) + ci(262, 130, 54, "#9aa7b0", 5) + ci(262, 130, 36, "#c3ccd1", 4)
    b += L("M200 130H324M210 122L200 130L210 138M314 122L324 130L314 138", 4.4, "#d3261b") + etikett(
        262, 106, "42,4 + Luft", 118, "#fff", 18
    )
    return b + edi(78, 244, 1.0, "zeigt", blick=(1, -0.2))


@titel("i246-7")
def _():
    b = buehne18("#e6eef2", "#c98a4b", 206)
    b += (
        r(150, 34, 218, 150, DUNKEL_, 9, 5)
        + r(160, 44, 198, 122, "#f3fafc", 3, 3.4)
        + P("M236 184H282L290 212H228Z", "#9aa7b0", 4.4)
    )
    b += L(
        "".join(f"M{x} 45V165" for x in range(184, 356, 24)) + "".join(f"M161 {y}H357" for y in range(68, 164, 24)),
        1.3,
        "#cfe3ea",
    )
    b += Gr(
        "translate(184 124) scale(.62)", P("M0 -36H77V-43H84V-24H56L24 -8A27 27 0 1 1 0 -27Z", "none", 5.4, "#1763c6")
    )
    b += pfeil_dick(246, 112, 268, 112) + Gr("translate(292 126) scale(.66)", klemmast(0, 0, 1, 2, "#35a7d8", dick=5))
    return b + edi(84, 246, 0.98, "vorn", blick=(1, -0.3))


def drucker_(x, y, k=1, innen_="", farbe=ORANGE3):
    """3D-Drucker von vorn, (x, y) ist die Mitte unten"""
    b = r(-92, -172, 184, 172, "#4a555c", 11, 5) + r(-76, -154, 152, 122, "#dff3fd", 4, 4)
    b += r(-76, -44, 152, 14, DUNKEL_, 0, 4) + L("M-70 -136H70", 6, "#4a555c")
    b += (
        P("M-14 -144H14V-124L0 -108L-14 -124Z", "#9aa7b0", 4)
        + ci(70, -14, 5, "#63d13e", 0)
        + r(-70, -20, 60, 11, DUNKEL_, 3, 3)
    )
    return Gr(f"translate({x} {y}) scale({k})", b + innen_)


@titel("i246-8")
def _():
    b = W("#e6eef2") + tischplatte(214)
    innen_ = Gr("translate(-26 -72) scale(.72)", klemmast(0, 0, 1, 1, dick=5)) + L("M0 -108V-102", 4, ORANGE3)
    b += drucker_(258, 226, 1.02, innen_) + Gr("translate(364 208) scale(.8)", spule(0, -30, 1, ORANGE3))
    return b + edi(88, 246, 0.98, "hoch", mund="offen", blick=(1, -0.1))


@titel("i246-9")
def _():
    b = W("#fbe3df") + tischplatte(206)
    for x, n in ((214, 3), (254, 6), (294, 9), (334, 5)):
        b += "".join(ell(x, 208 - 11 * i, 19, 7.5, "#ffd21f" if i % 2 else "#ffe37a", 3.6) for i in range(n))
    b += Gr(
        "translate(300 70) rotate(6)",
        P("M-46 -48H46V52L36 44L26 52L15 44L4 52L-7 44L-18 52L-29 44L-38 52L-46 46Z", "#fff", 4.4)
        + L("M-32 -28H10M-32 -10H14M-32 8H4", 4, "#8b969b")
        + txt(28, -22, "€", 17)
        + txt(28, -4, "€", 17)
        + txt(0, 34, "4,14 €", 20, SCHULROT),
    )
    t = (
        r(-14, -26, 34, 46, "#4a555c", 5, 4)
        + r(-9, -21, 24, 11, "#cdebb8", 2, 2.6)
        + "".join(ci(-6 + 9 * i, -3 + 8 * j, 2.9, "#fff", 0) for i in range(3) for j in range(3))
    )
    return b + edi(96, 246, 1.02, "vorn", Gr("translate(12 -6) rotate(8)", t), blick=(0.9, 0.7), kopf=6)


@titel("i246-10")
def _():
    b = isar(214, False)
    b += rohr(112, 150, 1.2) + klemmast(112, 150, 1.2, 1, bruch=True) + rohrende(112, 150, 1.2)
    b += Gr("translate(178 186) rotate(28) scale(1.2)", P("M0 0L7 -3L1 -7L8 -10L2 -12H46V-19H53V0Z", ORANGE3, 4))
    b += P(
        "M160 80l22 -34l16 28l36 -16l-14 32l34 16l-36 11l6 32l-30 -20l-26 24l-1 -34l-38 -3l28 -19l-20 -26z",
        "#ffd21f",
        4.6,
    ) + wort(194, 108, "KNACK!", 16, "sans", "#111", 0.5)
    b += edi(
        312, 208, 0.92, "hoch", hinten="winkt", mund="offen", kopf=14, brauen="hoch", blick=(-0.4, 0.6), beine=True
    )
    return b + L("M258 150C262 168 266 178 272 190M372 148C370 164 368 174 366 186", 3.4, "#5d6b73")


@titel("i246-11")
def _():
    b = isar(214)
    b += rohr(232, 184, 1.2) + klemmast(232, 184, 1.2, 2) + rohrende(232, 184, 1.2)
    b += Gr("translate(112 104) rotate(8) scale(.96)", edifliegt(True, mund="offen"))
    return (
        b
        + L("M4 72C14 76 20 78 28 82M2 98C10 100 16 102 24 104", 4, "#fff")
        + etikett(330, 96, "V2", 56, "#ffe14d", 24, 6)
    )


def softbox(x, y, k=1, links=True):
    s = 1 if links else -1
    b = L("M0 40V118M0 118L-20 132M0 118L20 132", 6) + Gr(
        "rotate(-18)", P("M-26 -40L26 -52V52L-26 40Z", DUNKEL_, 4.8) + P("M26 -52H36V52H26Z", "#fff7cf", 4)
    )
    return Gr(f"translate({x} {y}) scale({s * k} {k})", b)


@titel("i246-12")
def _():
    b = W("#5f7380") + P("M96 -6H330V178Q330 214 366 230V256H60V230Q96 214 96 178Z", "#cdeef4", 4.8)
    b += L("M88 8H338", 10) + L("M88 8H338", 4, "#8a5a33")
    b += ell(238, 212, 66, 17, "#ffffff", 4.4) + P("M172 212V228Q238 252 304 228V212Q238 240 172 212Z", "#dfe5e8", 4.4)
    b += klemmast(214, 190, 1.1, 2) + "".join(
        funkel(x, y, q) for x, y, q in ((318, 132, 12), (180, 118, 8), (292, 96, 7))
    )
    b += softbox(364, 92, 0.8, False)
    kam = (
        r(-6, -20, 46, 32, DUNKEL_, 5, 4)
        + r(4, -27, 16, 9, DUNKEL_, 3, 4)
        + ci(17, -4, 10, "#cfeefc", 4)
        + ci(17, -4, 4, DUNKEL_, 0)
    )
    return b + edi(74, 248, 0.92, "vorn", Gr("translate(4 -2)", kam))


@titel("i246-13")
def _():
    b = himmel("#cfeefc", "#d9d2c3", 206) + haeuser(206, ("#f6e2b8", "#f4c9a8", "#cfe0dc"), 5, 0, 390)
    b += (
        r(206, 22, 150, 190, "#fff", 4, 5)
        + r(206, 22, 150, 46, "#0d8fa8", 4, 5)
        + wort(281, 54, "KLEMMAST", 23, "sans", "#fff", 0.5)
    )
    b += klemmast(254, 134, 0.82, 2) + wort(270, 194, "Sitzt.", 28, "sans", "#111", 0.5)
    b += Gr("translate(340 172) rotate(-8)", ci(0, 0, 30, "#ffd21f", 4.6) + txt(0, 7, "5,91 €", 17))
    m = P("M0 -7L38 -24V20L0 7Z", ROT_X, 4) + ell(38, -2, 6, 22, "#fbd0ca", 4) + L("M6 7L10 20", 6)
    b += edi(84, 246, 0.98, "winkt", hinten="huefte", mund="offen")
    return b + Gr("translate(164 120) rotate(-14) scale(.78)", m)


@titel("i246-14")
def _():
    b = himmel("#cfeefc", "#e3cf9a", 208) + wimpelkette(-6, 16, 396, 12, 11, 26, 19)
    for x, f in ((44, SCHULGRUEN), (212, "#0d8fa8")):
        b += r(x + 6, 74, 9, 140, "#8a5a33", 0, 4) + r(x + 121, 74, 9, 140, "#8a5a33", 0, 4)
        for i in range(6):
            b += P(
                f"M{x + 10 + 19.3 * i:.0f} 58H{x + 10 + 19.3 * (i + 1):.0f}L{x + 23 * (i + 1) - 1:.0f} 88Q{x + 23 * i + 11:.0f} 98 {x + 23 * i - 1:.0f} 88Z",
                "#fff" if i % 2 else f,
                3.6,
            )
    b += edi(118, 208, 0.62, "hoch", hinten="winkt", mund="offen", spiegel=False)
    b += r(38, 176, 148, 52, "#c98a4b", 3, 4.6) + r(206, 176, 148, 52, "#c98a4b", 3, 4.6)
    b += klemmast(64, 164, 0.46, 2, dick=6) + karton(166, 178, 0.6)
    b += Gr("translate(280 178) scale(.52)", innen_figur("heinz")) + wuerfel3(326, 178, 16)
    b += Gr("translate(200 250) scale(.52)", innen_figur("frieda")) + Gr(
        "translate(366 252) scale(.5)", innen_figur("karl")
    )
    return b + konfetti(30, 10, 40, 380, 150, 8)


# ================= Szenen in den Stunden =================
@teil("zug", 520, 420)
def _():
    b = (
        r(-6, -6, 532, 216, "#cfeefc", 0, 0)
        + P("M-6 210V40Q40 8 108 14Q170 22 176 90V210Z", "#8b9d80", 4.8)
        + P("M-6 210V82Q40 50 84 64Q122 78 124 130V210Z", DUNKEL_, 4.4)
    )
    b += r(-6, 186, 532, 26, "#c9b79a", 0, 4) + L("M-6 190H526", 5, "#7c8a92") + zugnase(222, 188, 1.12)
    b += L("M478 150q14 -10 28 0M486 128q14 -10 28 0M484 172q12 -8 24 0", 3.4, "#7fa9bb")
    b += r(-6, 212, 532, 214, "#e9f8fb", 0, 4.4) + P(
        "M-6 330Q60 318 126 330T258 330T390 330T526 330V426H-6Z", "#7fd0e8", 4
    )
    b += Gr("translate(250 306) rotate(36) scale(1.02)", edifliegt(False))
    b += L("M330 350q18 -26 34 -4M316 340q-10 -20 -24 -8", 4, "#fff")
    b += L("M420 178C440 214 420 270 372 318M382 304L370 320L390 316", 4, "#d3261b")
    return b + etikett(438, 262, "gleiche Form", 126, "#fff3b8", 17)


@teil("phase-1", 100, 80)
def _():
    return gluehbirne(50, 46, 0.7)


@teil("phase-2", 100, 80)
def _():
    b = r(12, 8, 66, 64, "#fffdf4", 3, 4) + L(
        "".join(f"M{x} 10V70" for x in range(24, 78, 12)) + "".join(f"M14 {y}H76" for y in range(20, 70, 12)),
        1.2,
        "#cfe3ea",
    )
    return (
        b
        + Gr("translate(30 48) scale(.46)", klemmast(0, 0, 1, 2, "#8fd0ee", tiefe=(0, 0), dick=7))
        + bleistift(72, 62, 0, 0.5)
    )


@teil("phase-3", 100, 80)
def _():
    b = P("M36 4H64V22L50 36L36 22Z", "#9aa7b0", 4) + L("M50 36V42", 4, ORANGE3)
    return b + "".join(r(24 - 2 * i, 44 + 9 * i, 52 + 4 * i, 9, (ORANGE3, "#ffb184")[i % 2], 3, 3.4) for i in range(3))


@teil("phase-4", 100, 80)
def _():
    b = (
        r(12, 8, 44, 64, "#4a555c", 6, 4)
        + r(18, 14, 32, 14, "#cdebb8", 2, 3)
        + "".join(ci(24 + 10 * i, 38 + 11 * j, 3.6, "#fff", 0) for i in range(3) for j in range(3))
    )
    return b + "".join(ell(76, 68 - 9 * i, 15, 6, "#ffd21f", 3.4) for i in range(5))


@teil("phase-5", 100, 80)
def _():
    m = P("M0 -8L42 -26V24L0 8Z", ROT_X, 4.4) + ell(42, -1, 7, 25, "#fbd0ca", 4.4) + L("M8 8L13 24", 7)
    return Gr("translate(18 40) rotate(-8)", m) + L("M74 22L86 14M78 40H92M74 56L86 64", 4.4, "#e0a200")


@teil("phase-6", 100, 80)
def _():
    b = ""
    for w in (0, 120, 240):
        d = "M-9 -24A26 26 0 0 1 21 -15"
        b += Gr(
            f"translate(50 43) rotate({w})", L(d, 15) + P("M13 -4L33 -8L24 -26Z", SCHULGRUEN, 4) + L(d, 7.5, SCHULGRUEN)
        )
    return b


@teil("ja", 120, 80)
def _():
    return Gr(
        "translate(46 76) scale(.42)",
        drucker_(0, 0, 1, Gr("translate(-26 -72) scale(.72)", klemmast(0, 0, 1, 2, dick=6))),
    ) + haken(88, 44, 1.5)


@teil("nein", 120, 80)
def _():
    return (
        Gr("translate(46 76) scale(.42)", drucker_(0, 0, 1))
        + L("M82 26L112 56M112 26L82 56", 13)
        + L("M82 26L112 56M112 26L82 56", 6.5, "#d3261b")
    )


# Suchbild: Acht Ärgernisse. Die Stellen stehen in inhalte/informatik/modul-2-4-6.js, Stunde 2
@teil("zimmer", 760, 430)
def _():
    b = (
        r(-6, -6, 772, 442, "#fbe8c6", 0, 0)
        + r(-6, 330, 772, 106, "#c98a4b", 0, 4.6)
        + L("M-6 356H766M-6 392H766M120 332V356M420 356V392M620 332V356M260 392V430", 2.4, "#b0763c")
    )
    # Fenster
    b += (
        r(40, 30, 170, 128, "#cfeefc", 4, 5)
        + P("M42 132Q90 108 130 126T208 118V156H42Z", "#a9d977", 3.4)
        + L("M125 30V158M40 94H210", 4)
    )
    # 1 Pflanze, geknickt
    b += (
        P("M66 158L74 204H116L124 158Z", "#c96f4a", 4.4)
        + L("M95 158V118Q96 92 124 88", 6, "#3f7a4a")
        + Gr("translate(128 90) rotate(70)", ell(0, 0, 9, 15, ROT_X, 4))
        + blatt_(92, 130, 0.5, -60)
        + blatt_(98, 122, 0.5, 40)
        + L("M108 100L118 94", 3)
    )
    b += r(26, 200, 200, 12, "#fff", 2, 4.4)
    # Schreibtisch
    b += (
        r(262, 226, 420, 18, "#b9773f", 3, 5)
        + r(282, 244, 16, 120, "#9a5f30", 0, 4.6)
        + r(646, 244, 16, 120, "#9a5f30", 0, 4.6)
    )
    # 2 Buch, das zuklappt, mit Banane
    b += Gr(
        "translate(340 226)",
        P("M0 0C-20 -16 -46 -16 -62 -6V-44C-44 -58 -18 -56 0 -40Z", "#fff", 4.2)
        + P("M0 0C8 -22 20 -36 40 -44L30 -78C10 -70 -2 -56 0 -40Z", "#fff", 4.2)
        + L("M-50 -30Q-30 -40 -12 -30M-50 -20Q-30 -30 -12 -20", 2.8, "#8b969b")
        + P("M-34 -50Q-14 -34 14 -52Q16 -44 8 -38Q-14 -26 -36 -42Z", "#ffd21f", 3.6),
    )
    # 3 Tablet kippt um
    b += (
        Gr("translate(470 226) rotate(-62)", r(0, -84, 9, 84, DUNKEL_, 3, 4.2))
        + L("M430 150Q416 170 412 188M404 176L411 190L423 180", 3.6, "#d3261b")
        + buch(478, 210, 74, 14, SCHULGRUEN)
        + buch(482, 196, 64, 14, SCHULROT)
    )
    # 4 Stift rollt vom Tisch
    b += Gr("translate(690 268) rotate(64)", stift(0, 0, 52, 0.7)) + L("M664 214Q700 206 708 236", 3.4, "#d3261b")
    # 5 Zettelhaufen mit Schlüssel darunter
    b += Gr(
        "translate(594 222)",
        r(-44, -14, 66, 14, "#fffdf4", 1, 3.4)
        + r(-34, -24, 66, 12, "#d8f3c6", 1, 3.4)
        + r(-42, -34, 62, 12, "#cfe8f4", 1, 3.4),
    ) + Gr("translate(630 220) scale(.52)", schluessel(0, 0, 1, 14))
    # 6 Ladekabel hinter dem Tisch
    b += (
        L("M560 226C556 270 590 280 582 320S540 352 520 344", 10)
        + L("M560 226C556 270 590 280 582 320S540 352 520 344", 4.6, "#fff")
        + r(500, 334, 24, 17, "#fff", 3, 3.8)
        + L("M500 339H490M500 346H490", 3.6)
    )
    # 7 Kopfhörer verknotet auf dem Boden
    b += knoten(378, 384, 0.66, "#fff", 6) + ell(324, 394, 9, 12, DUNKEL_, 4) + ell(432, 392, 9, 12, DUNKEL_, 4)
    # 8 Rucksack in der Pfütze
    b += (
        ell(142, 398, 104, 20, "#7fd0e8", 4)
        + P("M84 392V318Q84 270 138 270T192 318V392Q138 408 84 392Z", SCHULBLAU, 4.8)
        + P("M102 392V348Q102 338 112 338H164Q174 338 174 348V392Q138 402 102 392Z", "#35a7d8", 4.2)
        + P("M116 270Q116 250 138 250T160 270", "none", 6)
        + L("M112 358H164", 4)
        + L("M214 372q6 10 0 14q-6 -4 0 -14M66 374q6 10 0 14q-6 -4 0 -14", 3.4, "#1d7ca1")
    )
    # Lampe
    b += L("M560 -6V34", 4.4) + P("M524 70Q560 16 596 70Z", SCHULROT, 4.4) + ell(560, 71, 12, 6, "#ffe98a", 3.4)
    return (
        b
        + r(640, 60, 86, 112, "#fff", 4, 4.6)
        + Gr("translate(668 126) scale(.62)", klemmast(0, 0, 1, 2, "#35a7d8", dick=5))
    )


@teil("zettel", 300, 210)
def _():
    b = ""
    for x, y, w, f in ((78, 66, -8, "#fff3b0"), (222, 66, 8, "#d8f3c6"), (150, 152, 0, "#cfe8f4")):
        b += Gr(
            f"translate({x} {y}) rotate({w})",
            r(-40, -30, 80, 60, f, 3, 4.2)
            + L("M-13 -29V29M13 -29V29", 2.4, "#8b969b")
            + L("M-34 -16h13M-34 -4h13M-34 8h13M-6 -16h12M-6 -4h12M20 -16h12", 3.4, "#5d6b73"),
        )
    return (
        b
        + pfeil(126, 44, 172, 44, SCHULROT, 5, -10)
        + pfeil(218, 110, 198, 142, SCHULROT, 5, -8)
        + pfeil(102, 142, 82, 110, SCHULROT, 5, -8)
    )


# ---------- Lösungskasten: Zeichen in der Tabelle (110 × 72) und Bilder zum Übereinanderlegen (360 × 240) ----------
GELX, GELY = 96, 156  # Mitte vom Geländer im großen Bild


@teil("kasten-grund", 360, 240)
def _():
    b = (
        r(-6, -6, 372, 252, "#cfeefc", 0, 0)
        + P("M-6 206Q90 194 180 208T366 202V246H-6Z", "#7fd0e8", 4)
        + L("M210 222q10 -5 20 0t20 0M300 218q8 -4 16 0", 3, "#fff")
    )
    return b + rohr(GELX, GELY, 1.05, 130)


def halt_(art):
    if art == 1:
        return Gr("", klemmast(0, 0, 1, 1, "#1fb5c9"))
    if art == 2:
        return (
            L("M-30 -20C-10 -44 24 -42 30 -14M-32 -6C-14 -30 26 -30 32 0M-28 10C-12 -12 26 -14 28 14", 11)
            + L("M-30 -20C-10 -44 24 -42 30 -14M-32 -6C-14 -30 26 -30 32 0M-28 10C-12 -12 26 -14 28 14", 5, "#ffd21f")
            + P("M-2 -38C-26 -62 -34 -36 -2 -34C28 -36 24 -62 -2 -38Z", "none", 5)
        )
    return P(
        "M-34 -10C-40 -38 -14 -36 2 -38S40 -40 36 -12C46 4 34 16 26 6C20 22 10 18 8 6C-2 20 -14 18 -14 6C-26 16 -40 8 -34 -10Z",
        "#bfe8a8",
        4.4,
    ) + L("M-18 -22q8 -8 18 -6", 4, "#fff")


def sitz_(art):
    if art == 1:  # runder Stab
        return (
            L("M4 -36H132", 24)
            + L("M4 -36H132", 15, "#f0c98b")
            + ell(136, -36, 7, 12, "#ffe2a8", 4)
            + L("M14 -40H118", 3, "#fff3d6")
        )
    if art == 2:  # flacher Balken
        return (
            P("M0 -48L14 -58H150L136 -48Z", "#ffe2a8", 4.4)
            + P("M136 -48L150 -58V-36L136 -26Z", "#b9742c", 4.4)
            + P("M0 -48H136V-26H0Z", "#f0c98b", 4.4)
        )
    return (
        P("M36 -42C36 -22 134 -22 134 -42Z", "#f0c98b", 4.4)
        + ell(85, -44, 50, 13, "#ffe2a8", 4.4)
        + L("M0 -32H44", 15)
        + L("M0 -32H44", 7, "#f0c98b")
    )


def grip_(art, sitz=2):
    if art == 1:  # Filz
        return (
            "".join(L(f"M{x} -53l{(-1) ** i * 2} -8", 4, SCHULGRUEN) for i, x in enumerate(range(30, 130, 6)))
            + L("M26 -52H132", 9)
            + L("M26 -52H132", 4, "#6bbf3a")
        )
    if art == 2:  # Rillen
        return L("".join(f"M{x} -48L{x + 12} -57M{x} -48V-40" for x in range(40, 126, 15)), 4)
    return (
        P("M116 -48V-70H132V-48Z", "#d3261b", 4.4)
        + P("M116 -70L128 -79H144L132 -70Z", "#ff9d8f", 4.4)
        + P("M132 -70L144 -79V-57L132 -48Z", SCHULROT, 4.4)
    )


for _i in (1, 2, 3):
    merke(TEILE, f"kasten-a{_i}", 360, 240)(
        lambda i=_i: Gr(
            f"translate({GELX} {GELY}) scale(1.05)",
            (halt_(i) if i > 1 else klemmast(0, 0, 1, 1, "#1fb5c9", bruch=True)) + rohrende(0, 0),
        )
    )
    merke(TEILE, f"kasten-b{_i}", 360, 240)(lambda i=_i: Gr(f"translate({GELX + 8} {GELY}) scale(1.05)", sitz_(i)))
    merke(TEILE, f"kasten-c{_i}", 360, 240)(lambda i=_i: Gr(f"translate({GELX + 8} {GELY}) scale(1.05)", grip_(i)))
    merke(TEILE, f"wahl-a{_i}", 110, 72)(
        lambda i=_i: Gr(
            "translate(52 42) scale(.72)",
            rohr(0, 0, 1, 70) + (halt_(i) if i > 1 else klemmast(0, 0, 1, 1, "#1fb5c9", bruch=True)) + rohrende(0, 0),
        )
    )
    merke(TEILE, f"wahl-b{_i}", 110, 72)(lambda i=_i: Gr("translate(8 66) scale(.64)", sitz_(i)))
    merke(TEILE, f"wahl-c{_i}", 110, 72)(lambda i=_i: Gr("translate(8 70) scale(.64)", sitz_(2) + grip_(i)))


@teil("teilen", 520, 420)
def _():
    b = r(-6, -6, 532, 432, "#fdf1cf", 0, 0)
    b += (
        P("M110 20H410Q428 20 428 38V112Q428 130 410 130H110Q92 130 92 112V38Q92 20 110 20Z", "#fff", 5)
        + ast_mit(164, 98, 0.58, 2, arm="huefte")
        + wort(330, 60, "Ein Sitzplatz", 21, "sans", "#111", 0.5)
        + wort(330, 90, "am Geländer", 21, "sans", "#111", 0.5)
    )
    b += L("M212 134L190 152L212 164L192 182M308 134L330 152L308 164L328 182", 5, "#d3261b") + Gr(
        "translate(260 156) scale(.52)",
        P("M-70 -14H34V18L20 12L6 18L-8 12L-22 18L-36 12L-50 18L-64 12L-70 16Z", "#c3ccd1", 6)
        + P("M34 -18H66Q82 -18 82 0T66 18H34Z", "#c98a4b", 6),
    )
    for x, f, z1, i in (
        (
            90,
            "#cdeef4",
            "festhalten",
            Gr("translate(0 8) scale(.8)", rohr(0, 0, 1, 60) + klemmast(0, 0, 1, 1, bruch=True) + rohrende(0, 0)),
        ),
        (260, "#ffe2c2", "tragen", Gr("translate(-50 38) scale(.68)", sitz_(2))),
        (430, "#d8f3c6", "nicht rutschen", Gr("translate(-50 40) scale(.68)", sitz_(2) + grip_(2))),
    ):
        b += Gr(f"translate({x} 292)", r(-78, -88, 156, 186, f, 16, 5) + i + wort(0, 78, z1, 19, "sans", "#111", 0.5))
    return b


@teil("skizzen", 520, 420)
def _():
    b = r(-6, -6, 532, 432, "#c98a4b", 0, 0)
    a = r(-108, -160, 216, 300, "#fffdf4", 3, 4.6) + L(
        "".join(f"M{x} -158V138" for x in range(-90, 108, 18))
        + "".join(f"M-106 {y}H106" for y in range(-144, 138, 18)),
        1,
        "#d3e4ea",
    )
    links = (
        a
        + freihand([(-60, -40), (20, -70), (66, -20), (30, 40), (-40, 30)], True, 9, 4.4, "#3b444a", 9)
        + L("M-40 -20C-10 40 20 -60 50 10M-60 60C-20 90 30 60 70 90", 4, "#3b444a")
        + wort(-70, 116, "Haken??", 20, "sans", "#3b444a", 0)
    )
    rechts = a + Gr("translate(-44 -30) scale(1.26)", klemmast(0, 0, 1, 2, "#fffdf4", dick=3))
    rechts += (
        L("M-44 24H62M-34 16L-44 24L-34 32M52 16L62 24L52 32", 3, "#1763c6")
        + txt(8, 48, "78", 20, "#1763c6")
        + L("M-18 -116C-10 -100 -2 -92 6 -84M-6 -86L7 -83L7 -97", 3, "#d3261b")
        + wort(-94, -124, "schnappt ein", 16, "sans", "#d3261b", 0)
    )
    rechts += (
        L("M70 -86C76 -100 70 -110 62 -118", 3, "#2f8a1f")
        + wort(18, -126, "Rillen!", 16, "sans", "#2f8a1f", 0)
        + wort(-92, 92, "Rohr: Ø 42,4", 17, "sans", "#111", 0)
        + wort(-92, 116, "Dicke: 20 mm", 17, "sans", "#111", 0)
    )
    b += Gr("translate(134 196) rotate(-3)", links) + Gr("translate(386 196) rotate(2)", rechts)
    return (
        b
        + Gr("translate(214 334)", ci(0, 0, 27, "#fff", 4.6) + L("M-11 -11L11 11M11 -11L-11 11", 7.5, "#d3261b"))
        + Gr("translate(470 336)", ci(0, 0, 27, "#fff", 4.6) + haken(-1, 2, 1.25))
    )


# ---------- Vier Verfahren ----------
def verfahren_(nr):
    if nr == 1:
        b = "".join(
            r(66 - (i % 2) * 2, 128 - 11 * i, 108 + (i % 2) * 4, 11, (ORANGE3, "#ffb184")[i % 2], 4, 3.6)
            for i in range(5)
        )
        return (
            b
            + P("M100 12H140V40L120 60L100 40Z", "#9aa7b0", 4.4)
            + L("M120 60V74", 5, ORANGE3)
            + L("M148 34H196M148 34L160 26M196 34L184 42", 4, "#5d6b73")
            + r(30, 139, 180, 9, DUNKEL_, 3, 4)
        )
    if nr == 2:
        b = (
            P("M30 146V92H84L98 116H146L160 92H210V146Z", "#c3ccd1", 4.6)
            + r(108, 12, 28, 44, "#5d6b73", 3, 4.4)
            + P("M112 56H132V104L122 114L112 104Z", "#dfe5e8", 4.4)
            + L("M114 66L130 74M114 78L130 86M114 90L130 98", 3.4)
        )
        return (
            b
            + "".join(
                P(f"M{x} {y}l9 -5l3 8z", "#c3ccd1", 3) for x, y in ((78, 80), (62, 70), (164, 78), (178, 64), (86, 62))
            )
            + L("M96 28A30 12 0 0 0 148 28", 4, "#d3261b")
            + L("M140 20L149 27L139 34", 4, "#d3261b")
        )
    if nr == 3:
        b = (
            r(34, 26, 74, 116, "#7c8a92", 4, 4.6)
            + r(132, 26, 74, 116, "#7c8a92", 4, 4.6)
            + P("M108 52H92Q82 52 82 64V104Q82 116 92 116H108Z", "#d3261b", 4.4)
            + P("M132 52H148Q158 52 158 64V104Q158 116 148 116H132Z", "#fff", 4.4)
        )
        return (
            b
            + P("M34 78H4V94H34", "#d3261b", 4.4)
            + L("M34 86H82", 11)
            + L("M30 86H84", 5, "#d3261b")
            + L("M126 16H200M190 8L200 16L190 24", 4.4)
        )
    b = (
        P("M18 118L78 84H226L166 118Z", "#ecc68f", 4.6)
        + P("M18 118V128H166V118ZM166 118V128L226 94V84Z", "#b9803f", 4.6)
        + r(96, 6, 44, 34, "#4a555c", 5, 4.4)
        + P("M108 40H128L122 54H114Z", "#9aa7b0", 4)
    )
    return (
        b
        + L("M118 56V100", 7, "#ff5145")
        + L("M118 56V100", 2.6, "#fff")
        + ell(142, 102, 26, 8, "none", 4)
        + "".join(L(f"M118 100l{dx} {dy}", 3.4, "#ff9d2e") for dx, dy in ((-14, -9), (-17, 2), (14, -11), (-6, -15)))
    )


for _i in range(1, 5):
    merke(TEILE, f"verfahren-{_i}", 240, 160)(lambda i=_i: verfahren_(i))


@teil("verfahren", 540, 420)
def _():
    b = ""
    for i, (n, z, f) in enumerate(
        (
            ("3D-Druck", "Schicht auf Schicht", "#ffe2c2"),
            ("Fräsen", "Späne wegnehmen", "#e3e9ec"),
            ("Spritzguss", "heiß in eine Form", "#fbd8d3"),
            ("Laserschneiden", "aus der Platte brennen", "#f6e8c9"),
        )
    ):
        x, y = 6 + 268 * (i % 2), 6 + 208 * (i // 2)
        b += r(x, y, 260, 200, f, 14, 5) + Gr(f"translate({x + 26} {y + 6}) scale(.87)", verfahren_(i + 1))
        b += wort(x + 130, y + 162, n, 21, "sans", "#111", 0.5) + wort(x + 130, y + 186, z, 15, "sans", "#4a555c", 0.5)
    return b


@teil("lehre", 520, 290)
def _():  # sieht aus wie das gedruckte Teil, siehe druckteile-2-4-6.py: Ziffer = Luft in Zehntelmillimetern
    b = r(-6, -6, 532, 302, "#eaf6fb", 0, 0)
    b += (
        P("M22 192L84 120H500L438 192Z", "#7fd0ee", 4.8)
        + P("M438 192L500 120V166L438 238Z", "#1d7ca1", 4.8)
        + r(22, 192, 416, 46, "#35a7d8", 0, 4.8)
    )
    for i, z in enumerate("012346"):
        x = 22 + 416 * (i + 0.5) / 6
        b += ell(x + 22, 168, 17 + 0.5 * i, 9.5 + 0.3 * i, DUNKEL_, 4) + wort(x + 47, 143, z, 20, "sans", "#111", 0.5)
    b += P("M236 26H268V104L260 112H244L236 104Z", ORANGE3, 4.6) + r(225, 8, 54, 20, "#ffb184", 6, 4.6)
    b += L("M296 44V96M286 84L296 97L306 84", 5, "#d3261b")
    return b + wort(252, 274, "In welches Loch passt der Bolzen?", 21, "sans", "#111", 0.5)


@teil("kosten", 520, 420)
def _():
    b = r(-6, -6, 532, 432, "#fbe3df", 0, 0) + r(-6, 386, 532, 50, "#c98a4b", 0, 4.6)
    y = 386
    for n, w, h, f in (
        ("Material", "0,34 €", 34, "#ffb184"),
        ("Maschine und Strom", "1,00 €", 50, "#cfe8f4"),
        ("Handarbeit", "2,50 €", 96, "#d8f3c6"),
        ("Verpackung", "0,30 €", 34, "#ecc68f"),
        ("Gewinn", "0,83 €", 44, "#ffd21f"),
        ("Mehrwertsteuer", "0,94 €", 46, "#dfe5e8"),
    ):
        y -= h
        b += (
            r(40, y, 300, h, f, 4, 4.4)
            + wort(54, y + h / 2 + 7, n, 18, "sans", "#111", 0)
            + wort(326, y + h / 2 + 7, w, 18, "sans", "#111", 1)
        )
    b += (
        L("M352 172H366V384H352", 4.4)
        + wort(378, 270, "Selbst-", 19, "sans", "#111", 0)
        + wort(378, 293, "kosten", 19, "sans", "#111", 0)
        + wort(378, 320, "4,14 €", 21, "sans", SCHULROT, 0)
    )
    b += (
        L("M352 84H366V166H352", 4.4)
        + wort(378, 116, "Verkaufs-", 19, "sans", "#111", 0)
        + wort(378, 139, "preis", 19, "sans", "#111", 0)
        + wort(432, 139, "5,91 €", 21, "sans", SCHULROT, 0)
    )
    return b + edi(96, 84, 0.44, "zeigt", blick=(1, 0.4)) + wort(168, 50, "Alles zahlt mit.", 24, "sans", "#111", 0)


# ---------- Druckfehler, 300 × 220 ----------
fehler = lambda n: merke(TEILE, f"fehler-{n}", 300, 220)


def druckbett(y=178):
    return (
        r(-6, -6, 312, 232, "#e6eef2", 0, 0)
        + P(f"M20 {y}L52 {y - 26}H272L240 {y}Z", "#5d6b73", 4.6)
        + P(f"M20 {y}H240V{y + 12}H20ZM240 {y}L272 {y - 26}V{y - 14}L240 {y + 12}Z", DUNKEL_, 4.6)
    )


def schichtlinien(d, farbe="#c95a1c"):
    return L(d, 2, farbe)


@fehler(1)
def _():  # Ecke hebt sich
    b = (
        druckbett()
        + P("M56 146Q130 176 214 170V124Q130 128 56 98Z", ORANGE3, 4.6)
        + P("M56 98L82 82Q150 108 238 106L214 124Q130 128 56 98Z", "#ffb184", 4.6)
        + P("M214 124L238 106V152L214 170Z", "#c95a1c", 4.6)
    )
    b += schichtlinien("M58 108Q130 138 212 134M58 118Q130 148 212 143M58 128Q130 157 212 152M58 137Q130 166 212 161")
    return (
        b
        + L("M42 168V140M33 150L42 139L51 150", 5, "#d3261b")
        + P("M56 150L64 154Q72 168 90 172L60 176Z", "#2c363c", 0)
    )


@fehler(2)
def _():  # Fäden
    b = druckbett()
    for x in (74, 186):
        b += r(x, 74, 30, 98, ORANGE3, 3, 4.6) + schichtlinien("".join(f"M{x + 3} {y}h24" for y in range(84, 170, 9)))
    return b + "".join(
        L(f"M104 {y}Q{140 + 7 * (i % 3)} {y + 9 + 5 * (i % 2)} 186 {y - 3 + 2 * (i % 2)}", 2.4, ORANGE3)
        for i, y in enumerate(range(84, 160, 11))
    )


@fehler(3)
def _():  # Überhang hängt durch
    b = (
        druckbett()
        + P("M62 172V68H232V92H92V172Z", ORANGE3, 4.6)
        + schichtlinien("".join(f"M65 {y}h24" for y in range(100, 170, 9)) + "M65 78H228M65 86H228")
    )
    b += "".join(
        L(f"M{x} 92q6 {h} 16 {h - 6}t18 {-h + 6}", 4, "#c95a1c")
        for x, h in ((104, 26), (136, 40), (168, 34), (194, 48))
    )
    return b + L("M250 100V146M241 135L250 147L259 135", 5, "#d3261b")


@fehler(4)
def _():  # Bruch an der Schicht
    b = (
        druckbett()
        + r(112, 104, 44, 68, ORANGE3, 2, 4.6)
        + schichtlinien("".join(f"M115 {y}h38" for y in range(112, 170, 8)))
    )
    b += P("M112 104L122 100L132 105L142 100L156 104", "none", 4.6)
    b += Gr(
        "translate(168 58) rotate(32)",
        r(-22, -40, 44, 74, ORANGE3, 2, 4.6) + schichtlinien("".join(f"M-19 {y}h38" for y in range(-32, 32, 8))),
    )
    return b + L("M90 60L108 78M84 92L104 94M112 44L120 66", 4.6, "#d3261b")


@fehler(5)
def _():  # zu eng
    b = r(-6, -6, 312, 232, "#e6eef2", 0, 0) + ci(190, 116, 52, "#9aa7b0", 5) + ci(190, 116, 34, "#7c8a92", 4)
    b += P("M118 70A58 58 0 1 0 118 162L104 150A40 40 0 1 1 104 82Z", ORANGE3, 4.8)
    b += L("M30 116H8M58 40L46 22M60 192L48 208", 4.6, "#d3261b") + etikett(200, 30, "42,4 auf 42,4", 146, "#fff", 18)
    return b + L("M128 116H146", 5, "#d3261b")


@fehler(6)
def _():  # Schrift zu fein
    b = (
        r(-6, -6, 312, 232, "#e6eef2", 0, 0)
        + r(34, 48, 232, 124, ORANGE3, 12, 5)
        + schichtlinien("".join(f"M40 {y}H260" for y in range(58, 166, 9)), "#f0762a")
    )
    for x, w in ((62, 12), (92, 18), (128, 10), (156, 20), (194, 14), (222, 16)):
        b += L(f"M{x} 96q{w / 2} -10 {w} 2M{x + 2} 108l{w} 6M{x} 122q8 8 {w} -2", 3, "#a84414")
    return b + txt(150, 158, "?", 26, "#a84414") + Gr("translate(214 176) scale(.9)", lupe_klein(0, 0))


# ---------- Onshape: Version und Zeichnung (allgemeine Darstellung) ----------
@teil("version", 520, 330)
def _():
    b = (
        r(-6, -6, 532, 342, "#e6eef2", 0, 0)
        + r(24, 20, 472, 290, "#fff", 8, 5)
        + P("M24 28Q24 20 32 20H488Q496 20 496 28V56H24Z", "#33424b", 4.6)
    )
    b += (
        wort(48, 46, "Klemmast Edi", 18, "sans", "#fff", 0)
        + r(40, 72, 216, 222, "#f3f9fc", 5, 3.4)
        + wort(54, 98, "Versionen und Historie", 15, "sans", "#111", 0)
    )
    b += (
        L("M70 124V236", 5, "#35a7d8")
        + ci(70, 124, 9, "#6bbf3a", 3.6)
        + ci(70, 180, 9, "#35a7d8", 3.6)
        + ci(70, 236, 9, "#35a7d8", 3.6)
    )
    b += (
        wort(90, 130, "Main (hier baust du)", 14, "sans", "#111", 0)
        + wort(90, 186, "V1 Prototyp", 14, "sans", "#111", 0)
        + wort(90, 242, "Start", 14, "sans", "#111", 0)
    )
    b += r(82, 166, 112, 28, "none", 7, 4, "#d3261b") + L("M266 180H206M216 171L205 180L216 189", 4.4, "#d3261b")
    b += Gr("translate(330 214) scale(1.2)", klemmast(0, 0, 1, 1, "#35a7d8")) + Gr(
        "translate(452 92)",
        ci(0, 0, 21, "#ffe14d", 4)
        + L("M-7 -9V9M-7 -1Q8 -1 8 -11", 3.8)
        + ci(-7, -11, 3.6, "#fff", 2.6)
        + ci(-7, 11, 3.6, "#fff", 2.6)
        + ci(8, -13, 3.6, "#fff", 2.6),
    )
    return b


@teil("zeichnung", 540, 390)
def _():
    b = r(-6, -6, 552, 402, "#c98a4b", 0, 0) + r(18, 16, 504, 358, "#fff", 2, 4.4) + r(32, 30, 476, 330, "none", 0, 2.6)
    A = lambda x, y, k, d=3.4: Gr(
        f"translate({x} {y}) scale({k})", klemmast(0, 0, 1, 2, "#ffffff", tiefe=(0, 0), dick=d / k)
    )
    b += (
        A(106, 122, 1.18)
        + r(74, 210, 132, 40, "#fff", 0, 3.4)
        + L("M80 230H200", 1.6, "#5d6b73", 'stroke-dasharray="12 4 2 4"')
        + r(282, 74, 30, 78, "#fff", 0, 3.4)
        + L("M282 96H312M282 106H312", 2.4)
    )
    b += L(
        "M106 66H206M106 60V72M206 60V72M74 160V170M136 160V170M74 166H136M330 74V152M324 74H336M324 152H336",
        1.8,
        "#1763c6",
    )
    b += txt(154, 60, "78", 16, "#1763c6") + txt(105, 186, "Ø 43", 16, "#1763c6") + txt(350, 118, "55", 16, "#1763c6")
    b += Gr("translate(408 206) scale(.78)", klemmast(0, 0, 1, 2, "#dff3fd"))
    b += r(282, 278, 226, 82, "#fff", 0, 3) + L("M282 304H508M282 332H508M400 304V360", 2)
    b += (
        wort(290, 297, "Klemmast, Version 2", 15, "sans", "#111", 0)
        + wort(290, 324, "Edi", 14, "sans", "#111", 0)
        + wort(408, 324, "Erfinderwerk", 14, "sans", "#111", 0)
        + wort(290, 352, "Maßstab 1:1", 14, "sans", "#111", 0)
        + wort(408, 352, "PLA, 17 g", 14, "sans", "#111", 0)
    )
    return b


@teil("strahlen", 520, 420)
def _():
    b = r(-6, -6, 532, 432, "#eef2fb", 0, 0) + P("M-6 330H526V426H-6Z", "#dfe5f2", 0) + L("M-6 330H526", 4)
    b += P("M250 372L330 332L442 352L360 398Z", "#c3cbe0", 0) + wuerfel3(
        300, 366, 78, ("#8fe6f0", "#1fb5c9", "#12808f"), 5
    )
    # Bildschirm mit Bildpunkten
    b += Gr(
        "translate(130 210)",
        P("M0 -78L46 -96V54L0 78Z", "#fff", 4.6)
        + L("M11.5 -82V72M23 -87V66M34.5 -91V60M0 -39L46 -58M0 0L46 -21M0 39L46 17", 2, "#8b969b")
        + P("M11.5 -6L23 -11V28L11.5 33Z", "#1fb5c9", 3),
    )
    b += Gr(
        "translate(46 236)",
        r(-32, -22, 48, 38, DUNKEL_, 6, 4.6)
        + P("M16 -12L32 -20V14L16 6Z", "#9aa7b0", 4.4)
        + ci(-14, -30, 8, "#9aa7b0", 4)
        + ci(6, -30, 8, "#9aa7b0", 4),
    )
    b += (
        L("M76 232L147 222L268 304", 4.6, "#d3261b")
        + L("M268 304L352 92", 4.6, "#ff9d2e")
        + L("M268 304L186 348L150 300", 4, "#ff9d2e", 'stroke-dasharray="9 8"')
    )
    b += ci(268, 304, 7, "#ffd21f", 3.6) + L("M340 108L354 88L358 112", 4.6, "#ff9d2e")
    b += Gr(
        "translate(366 56) rotate(14)",
        P("M-46 0L-26 -34H26L46 0Z", SCHULROT, 4.8) + P("M-46 0H46L40 14H-40Z", "#fff7cf", 4.4),
    )
    b += "".join(
        etikett(x, y, t_, 32, "#ffe14d", 20) for x, y, t_ in ((104, 200, "1"), (244, 330, "2"), (306, 170, "3"))
    )
    return b


# ---------- Vier P und vier Schutzrechte, 100 × 80 ----------
@teil("p-1", 100, 80)
def _():
    return karton(50, 74, 0.94)


@teil("p-2", 100, 80)
def _():
    return Gr(
        "translate(50 42) rotate(-10) scale(1.5)",
        P("M-26 -14H10L26 0L10 14H-26Z", "#ffe14d", 3) + ci(13, 0, 3, "#fff", 2.2),
    ) + txt(43, 53, "€", 28)


@teil("p-3", 100, 80)
def _():
    return (
        P("M8 66L34 56L62 66L92 56V28L62 38L34 28L8 38Z", "#d8f3c6", 4)
        + L("M34 28V56M62 38V66", 2.6, "#6bbf3a")
        + P("M50 56C40 42 34 34 34 24A16 16 0 0 1 66 24C66 34 60 42 50 56Z", "#d3261b", 4.2)
        + ci(50, 24, 6, "#fff", 3.2)
    )


@teil("p-4", 100, 80)
def _():
    return TEILE["phase-5"][0]()


def schutz(innen_, farbe="#fff"):
    return P("M50 5C62 13 76 15 84 15V40C84 58 68 70 50 76C32 70 16 58 16 40V15C24 15 38 13 50 5Z", farbe, 4.6) + innen_


@teil("recht-1", 100, 80)
def _():
    return schutz(zahnrad(50, 40, 21, "#ffd21f", 8), "#cfe8f4")


@teil("recht-2", 100, 80)
def _():
    return schutz(ci(50, 39, 19, "#fff", 4) + txt(50, 48, "R", 24), "#fbd0ca")


@teil("recht-3", 100, 80)
def _():
    return schutz(P("M42 18H58C54 30 70 40 62 58H38C30 40 46 30 42 18Z", "#f58a2c", 4), "#ffe2c2")


@teil("recht-4", 100, 80)
def _():
    return schutz(ci(50, 39, 19, "#fff", 4) + txt(50, 48, "C", 24), "#d8f3c6")


@teil("minute", 300, 210)
def _():
    b = edi(70, 200, 0.86, "zeigt", mund="offen") + sprechblase(
        140, 10, 150, 72, klemmast(196, 54, 0.52, 2, dick=6), (6, 26)
    )
    return b + Gr(
        "translate(224 148)",
        r(-9, -58, 18, 12, "#9aa7b0", 2, 4)
        + ci(0, 0, 46, "#fff", 5)
        + P("M0 0V-36A36 36 0 1 1 -31 18Z", "#bfe8a8", 0)
        + L("M0 0V-34M0 0L-26 15", 5)
        + ci(0, 0, 5, "#111", 0),
    )


@teil("schule", 180, 180)
def _():
    return Gr("translate(90 160) scale(.62)", schule_(0, 0, 1))


# ---------- Akte und Urkunde ----------
def akte_(auf):
    b = ""
    if auf:
        b += (
            P("M20 26H70L80 38H146V104H20Z", "#0b6f84", 4.8)
            + Gr(
                "translate(84 60) rotate(-4)",
                r(-52, -36, 104, 74, "#fff", 2, 4)
                + L("M-40 -20H4M-40 -6H12M-40 8H0", 4, "#8b969b")
                + Gr("translate(22 6) scale(.3)", klemmast(0, 0, 1, 2, dick=9)),
            )
            + P("M8 58H150L142 108H22Z", "#1fb5c9", 4.8)
        )
        return b + ci(80, 84, 14, "#fff", 4) + P("M80 90V77M74 83L80 76L86 83", "none", 4)
    b += (
        P("M20 20H70L80 32H146V104H20Z", "#1fb5c9", 4.8)
        + r(46, 48, 74, 34, "#fff", 4, 4)
        + L("M56 60H110M56 71H94", 4, "#8b969b")
    )
    return b + ci(146, 98, 16, "#6bbf3a", 4.4) + L("M146 90V106M138 98H154", 5, "#fff")


@teil("akte-auf", 170, 120)
def _():
    return akte_(True)


@teil("akte-neu", 170, 120)
def _():
    return akte_(False)


@teil("urkunde", 760, 200)
def _():
    b = P("M-6 176Q190 160 380 178T766 172V206H-6Z", "#7fd0e8", 4) + L(
        "M60 190q10 -5 20 0t20 0M600 190q10 -5 20 0t20 0", 3, "#fff"
    )
    b += ast_mit(120, 160, 0.86, 2, arm="huefte") + ast_mit(560, 160, 0.86, 2, arm="hoch", hinten="winkt", mund="offen")
    b += (
        zahnrad(340, 110, 46, "#ffd21f", 11)
        + zahnrad(412, 72, 30, "#f58a2c", 9, 10)
        + zahnrad(410, 138, 24, "#9aa7b0", 8)
    )
    return b + "".join(stern(x, y, q) for x, y, q in ((286, 60, 13), (468, 116, 12), (330, 34, 10)))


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

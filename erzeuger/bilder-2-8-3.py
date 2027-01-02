"""Bilder für Modul 2.8.3 (Sei kein Frosch!): die Kaulquappe Paula Quappe und ihre Filmcrew in den Tümpelstudios, Titelbilder,
Übersicht, Bilder in den Stunden.

Aufruf im Ordner der Webseite: python3 erzeuger/bilder-2-8-3.py                   alles
                               python3 erzeuger/bilder-2-8-3.py i283-3 paula      nur diese Bilder

Ergebnis:
  bilder/informatik/i283.svg, i283-1.svg …   Titelbilder der Kacheln
  bilder/paula/*.svg                         Filmstudio für die Übersicht, Bilder in den Stunden
  bilder/paula/kopf-….svg                    Gesichter für die Spiele und das Filmstudio
  bilder/figuren/paula.svg, axel.svg …       die Figuren einzeln

Die Bausteine kommen aus bilder-2-3-1.py und den Dateien, die dort geladen werden. Kurze Namen:
P Pfad, L Linie, ci Kreis, ell Ellipse, r Rechteck, txt Text, Gr Gruppe, an(x, y, k, …) an eine Stelle setzen.
Alle Figuren stehen mit der Mitte ihrer Füße auf dem Punkt (x, y), k ist der Maßstab. Dieselben fünf Hauptfiguren gibt es auch
in 3D für die Filme: js/film/figuren.js.

Die Namen sind Wortspiele: Paula Quappe (Kaulquappe), Adebar (Klapperstorch, er hält die Klappe), Carmen Ra (Kamera),
Mick Rofon (Mikrofon), Hartmut Schnitt (harter Schnitt), Blenda Weich (weiche Blende), Axel Lotl (Axolotl), Grazia Ös (graziös),
Gerd Äusch (Geräusch), Rob Kopie (Raubkopie), Rike Wisit (Requisite), Terry Min (Termin), Rainer Schein (reiner Schein),
Anke Unke (die Unke).
"""

# ruff: noqa: F821 (viele Namen kommen erst beim Laden der anderen Dateien dazu)
import importlib.util
import math
import random
import sys
from pathlib import Path

_dazu283 = sys.argv[1:]
sys.argv = ["x", "nichts"]
_s = importlib.util.spec_from_file_location("abe231", Path(__file__).with_name("bilder-2-3-1.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("__")})
sys.argv = ["x"] + _dazu283
nur = _dazu283
ORDNER = Path("bilder/paula")
TITEL, TEILE, FIGUREN = {}, {}, {}

titel = lambda name: merke(TITEL, name)
teil = lambda name, b=520, h=420: merke(TEILE, name, b, h)
figur = lambda name, *k: merke(FIGUREN, name, *k)

GRUEN, BLAU, ROT = "#3aa01e", "#1d7ca1", "#a5140d"  # Farben der Schule
GOLD = "#ffd21f"
WASSER, WASSER_D, WASSER_H = "#6fc0e6", "#3f9bc9", "#d6eef9"


def strahl(x1, y1, x2, y2, b1, b2, f="#fff6c8", o=0.55):
    """Lichtkegel eines Scheinwerfers"""
    w = math.atan2(y2 - y1, x2 - x1) + math.pi / 2
    c, s = math.cos(w), math.sin(w)
    return f'<path d="M{x1 - c * b1:.1f} {y1 - s * b1:.1f}L{x2 - c * b2:.1f} {y2 - s * b2:.1f}L{x2 + c * b2:.1f} {y2 + s * b2:.1f}L{x1 + c * b1:.1f} {y1 + s * b1:.1f}Z" fill="{f}" opacity="{o}"/>'


# ================= Paula Quappe, von der Kaulquappe zum Frosch =================
PAULA = {1: "#7d8b45", 2: "#73913f", 3: "#689b3a", 4: "#60a834", 5: "#5ab52f"}
PAULA_D = {1: "#566232", 2: "#4f692d", 3: "#477229", 4: "#3f7d24", 5: "#3a8420"}
CREME = "#f6efc2"


def muetze(x, y, k=1, w=0):
    """Rote Schirmmütze, der Schirm zeigt nach rechts"""
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        P("M14 0C26 -5 40 -3 46 5C38 9 24 8 14 7Z", "#7d0f09", 4)
        + P("M-24 6C-27 -14 -14 -25 1 -25C16 -25 27 -14 24 6C10 10 -10 10 -24 6Z", ROT, 4.4)
        + L("M-1 -25C-8 -16 -9 -4 -8 7M2 -25C10 -16 12 -4 11 7", 2.4, "#7d0f09")
        + ci(1, -26, 3.6, ROT, 3),
    )


def flueste(x, y, w=0, k=1, f="#f4f7f8"):
    """Megafon, der Griff liegt im Ursprung, die Öffnung zeigt nach rechts"""
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        L("M2 2V12", 7)
        + P("M-12 -9L8 -12V4L-12 1Z", ROT, 4)
        + P("M8 -13L42 -28V18L8 5Z", f, 4.4)
        + ell(42, -5, 6, 23, "#c9d6de", 4),
    )


def quappe(stufe=1, augen_="auf", mund="froh", blick=(0, 0), muetze_=True):
    """Kopf und Körper in einem, Mitte bei (0, 0), etwa 84 breit, ohne Schwanz und Beine"""
    f = PAULA[stufe]
    o = P("M-42 -4C-42 -30 -24 -40 0 -40C24 -40 42 -30 42 -4C42 20 24 34 0 34C-24 34 -42 20 -42 -4Z", f, 5)
    o += f'<path d="M-30 8C-26 24 -12 29 0 29C12 29 26 24 30 8C16 16 -16 16 -30 8Z" fill="{CREME}"/>'
    o += ci(-31, 5, 4.6, "#e98f86", 0) + ci(31, 5, 4.6, "#e98f86", 0)
    o += augen(0, -10, 12.5, 14.5, blick, augen_, f, 17, 6.8, wimpern=False) + mund_(0, 11, mund, 0.95)
    return o + (muetze(2, -35, 1) if muetze_ else "")


def quappenschwanz(stufe, x=0, y=0, k=1, w=0):
    """Hängt ins Wasser, oben ist er am Körper fest. Ab Stufe 2 hängen die Hinterbeine daneben"""
    f, d = PAULA[stufe], PAULA_D[stufe]
    o = P("M-15 -4C-16 18 8 22 2 40C-2 52 -18 50 -24 42C-26 54 -10 66 6 60C26 52 30 26 16 -4Z", d, 4.4)
    o += f'<path d="M-9 -4C-8 16 14 22 8 42C6 50 0 55 -8 54C8 58 20 44 18 26C18 14 12 6 10 -4Z" fill="{f}"/>'
    if stufe > 1:
        for s in (-1, 1):
            o += Gr(
                f"translate({s * 19} 0) scale({s} 1)",
                L("M0 0C16 6 20 20 6 30", 13, TINTE)
                + L("M0 0C16 6 20 20 6 30", 6, f)
                + P("M-1 26C6 25 18 28 21 34C14 38 0 38 -5 34Z", f, 3.6),
            )
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", o)


def glas(inhalt, hoch=84, breit=104, schild_="REGIE", stand=0.8):
    """Gurkenglas voller Tümpelwasser. inhalt schwimmt darin, der Boden ist bei (0, 0)"""
    b = breit / 2
    w = -hoch * stand
    form = f"M{-b + 6} {-hoch + 12}V-14C{-b + 6} -4 {-b + 14} 0 {-b + 22} 0H{b - 22}C{b - 14} 0 {b - 6} -4 {b - 6} -14V{-hoch + 12}Z"
    wasser = f"M{-b + 6} {w}Q0 {w - 7} {b - 6} {w}V-14C{b - 6} -4 {b - 14} 0 {b - 22} 0H{-b + 22}C{-b + 14} 0 {-b + 6} -4 {-b + 6} -14Z"
    o = (
        P(form, "#eef8fc", 0)
        + f'<path d="{wasser}" fill="{WASSER}"/>'
        + inhalt
        + f'<path d="{wasser}" fill="{WASSER}" opacity=".24"/>'
    )
    o += (
        P(form, "none", 5)
        + f'<path d="M{-b + 15} {-hoch + 24}V-24" stroke="#fff" stroke-width="5" fill="none" opacity=".85"/>'
    )
    return o + (r(-28, -21, 56, 17, "#fff8d8", 3, 3.4) + txt(0, -8, schild_, 12) if schild_ else "")


def frosch(
    f,
    d,
    augen_="auf",
    mund="froh",
    blick=(0, 0),
    arme=("ab", "ab"),
    haelt=("", ""),
    schwanz=False,
    schal=True,
    bauch=CREME,
):
    """Sitzender Frosch von vorn, Füße bei (0, 0), etwa 150 hoch"""
    o = ""
    if schwanz:
        o += P("M10 -22C40 -14 52 -32 70 -24C64 -6 36 -2 8 -8Z", d, 4.4)
    for s in (-1, 1):  # Hinterbeine
        o += Gr(
            f"scale({s} 1)",
            P("M20 -44C48 -50 58 -26 46 -10C36 0 22 -4 20 -14Z", d, 4.6)
            + P("M22 -4C26 -14 52 -14 62 -5C64 2 58 4 54 1C52 6 46 6 43 2C40 6 33 6 31 2C26 4 20 2 22 -4Z", f, 4.2),
        )
    o += P("M-32 -24C-36 -58 -26 -86 0 -86C26 -86 36 -58 32 -24C28 -4 -28 -4 -32 -24Z", f, 5)
    o += ell(0, -44, 20, 30, bauch, 0)
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 27, -74, f, f, h, 13, 9)
    if schal:
        o += P("M-25 -84C-10 -74 10 -74 25 -84V-75C10 -64 -10 -64 -25 -75Z", ROT, 4) + P(
            "M12 -74L26 -50L14 -48L6 -70Z", ROT, 3.8
        )
    o += "".join(ci(s * 25, -139, 17, f, 4.8) for s in (-1, 1))
    o += P(
        "M-46 -108C-50 -128 -28 -138 0 -138C28 -138 50 -128 46 -108C42 -88 24 -80 0 -80C-24 -80 -42 -88 -46 -108Z", f, 5
    )
    o += f'<path d="M-38 -104C-30 -113 30 -113 38 -104C34 -90 20 -84 0 -84C-20 -84 -34 -90 -38 -104Z" fill="{bauch}"/>'
    o += "".join(ci(s * 25, -131, 14, f, 0) for s in (-1, 1))
    o += augen(0, -140, 11.5, 12.5, blick, augen_, f, 25, 6.4, wimpern=False)
    o += ci(-4, -116, 1.8, TINTE, 0) + ci(4, -116, 1.8, TINTE, 0)
    maul = {
        "froh": L("M-28 -104Q0 -88 28 -104", 4),
        "offen": P("M-26 -106Q0 -99 26 -106Q22 -84 0 -83Q-22 -84 -26 -106Z", "#8c1f14", 4) + P("M-12 -88Q0 -97 12 -88Q6 -83 0 -83Q-6 -83 -12 -88Z", "#f2798a", 0),
        "traurig": L("M-22 -94Q0 -108 22 -94", 4),
        "gerade": L("M-22 -99H22", 4),
        "o": ell(0, -98, 8, 9, "#8c1f14", 3.6),
        "schief": L("M-22 -96Q4 -93 24 -106", 4),
    }  # fmt: skip
    return o + maul[mund]


def paula(
    x,
    y,
    k=1,
    stufe=1,
    augen_="auf",
    mund="froh",
    blick=(0, 0),
    arme=None,
    haelt=("", ""),
    spiegel=False,
    glas_=True,
    muetze_=True,
    vorn="",
    schild_="REGIE",
):
    """stufe 1 bis 3 im Gurkenglas, ab 4 auf eigenen Beinen. 2: Hinterbeine, 3: Arme, 4: kurzer Schwanz, 5: Frosch"""
    f, d = PAULA[stufe], PAULA_D[stufe]
    if stufe < 4:
        q = Gr("translate(0 -106) scale(.9)", quappe(stufe, augen_, mund, blick, muetze_))
        if not glas_:  # schwimmt
            return an(x, y, k, quappenschwanz(stufe, 0, -80, 0.95) + q + vorn, spiegel)
        o = glas(quappenschwanz(stufe, 0, -78, 0.92), schild_=schild_) + q
        o += r(-50, -86, 100, 13, "#e3f2f8", 5, 4.4)
        if stufe == 3:  # Die Arme hängen über dem Rand
            for s, h in zip((-1, 1), haelt):
                o += Gr(
                    f"translate({s * 36} -84) scale({s} 1)",
                    L("M-8 2C2 -12 18 -10 17 6", 15, TINTE)
                    + L("M-8 2C2 -12 18 -10 17 6", 7.5, f)
                    + (Gr(f"translate(17 8) scale({s} 1)", h) if h else "")
                    + ci(17, 8, 7.5, f, 3.8),
                )
        return an(x, y, k, o + vorn, spiegel)
    o = frosch(f, d, augen_, mund, blick, arme or ("huefte", "ab"), haelt, stufe == 4)
    if muetze_:
        o += muetze(1, -149, 0.66, 0)
    k *= 0.8 if stufe == 4 else 1
    return an(x, y, k, o + vorn, spiegel)


# ================= Axel Lotl, Axolotl, Stunt- und Lichtdouble =================
AXEL, AXEL_D, AXEL_H = "#f9a9ba", "#dd4672", "#fdd6de"
KOSTUEM, KOSTUEM_D = "#62b53a", "#3f8a22"


def axel(
    x,
    y,
    k=1,
    arme=("ab", "winkt"),
    haelt=("", ""),
    mund="froh",
    augen_="auf",
    blick=(0, 0),
    kostuem=False,
    schal=True,
    spiegel=False,
    vorn="",
    kopfw=0,
    verband=False,
):
    f = KOSTUEM if kostuem else AXEL
    o = P("M18 -30C48 -32 62 -50 78 -44C84 -22 52 -6 16 -12Z", KOSTUEM_D if kostuem else "#f58ba3", 4.6)
    o += L("M-16 -34V-10M16 -34V-10", 26, TINTE) + L("M-16 -34V-10M16 -34V-10", 17, f)
    o += ell(-19, -6, 18, 9.5, f, 4.4) + ell(19, -6, 18, 9.5, f, 4.4)
    o += P("M-34 -28C-38 -64 -28 -96 0 -98C28 -96 38 -64 34 -28C26 -16 -26 -16 -34 -28Z", f, 5)
    o += ell(0, -55, 20, 33, CREME if kostuem else AXEL_H, 0)
    if kostuem:
        o += L("M0 -84V-26", 2.8, "#a79a4a")
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 29, -84, f, f, h, 15, 10)
    K = ""
    for s in (-1, 1):  # Kiemen
        for x2, y2, x0, y0 in ((74, -178, 40, -140), (84, -148, 46, -128), (77, -120, 44, -116)):
            K += (
                L(f"M{s * x0} {y0}L{s * x2} {y2}", 14, TINTE)
                + L(f"M{s * x0} {y0}L{s * x2} {y2}", 6.4, AXEL_D)
                + ci(s * x2, y2, 6.5, AXEL, 4)
            )
    if kostuem:
        K += "".join(ci(s * 25, -172, 17, f, 5) for s in (-1, 1))
        K += P(
            "M-58 -130C-58 -160 -32 -170 0 -170C32 -170 58 -160 58 -130C58 -104 34 -92 0 -92C-34 -92 -58 -104 -58 -130Z",
            f,
            5,
        )
        K += "".join(
            ci(s * 25, -165, 13, f, 0)
            + ci(s * 25, -173, 11, "#fff", 3.8)
            + ci(s * 25, -171, 5.4, TINTE, 0)
            + ci(s * 25 - 2, -174, 1.8, "#fff", 0)
            for s in (-1, 1)
        )
        K += P(
            "M-46 -126C-46 -146 -26 -152 0 -152C26 -152 46 -146 46 -126C46 -108 28 -98 0 -98C-28 -98 -46 -108 -46 -126Z",
            AXEL,
            4.4,
        )
    else:
        K += P(
            "M-54 -130C-54 -156 -30 -166 0 -166C30 -166 54 -156 54 -130C54 -106 32 -94 0 -94C-32 -94 -54 -106 -54 -130Z",
            AXEL,
            5,
        )
    K += ell(-36, -118, 7, 5, "#ff7f9c", 0) + ell(36, -118, 7, 5, "#ff7f9c", 0)
    for s in (-1, 1):
        cx = s * 27 + blick[0] * 3
        K += {
            "auf": ell(cx, -130 + blick[1] * 3, 6, 7.6, TINTE, 0) + ci(cx - 2, -133 + blick[1] * 3, 2.3, "#fff", 0),
            "zu": L(f"M{cx - 7} -129Q{cx} -137 {cx + 7} -129", 4),
            "gross": ci(cx, -131, 10, "#fff", 4) + ci(cx, -130, 4.6, TINTE, 0),
            "genervt": L(f"M{cx - 8} -133H{cx + 8}", 4) + P(f"M{cx - 6} -132A6 6 0 0 0 {cx + 6} -132Z", TINTE, 0),
        }[augen_]
    K += mund_(0, -117, mund, 0.95)
    if verband:
        K += P("M-44 -150L-6 -166L4 -156L-46 -138Z", "#fff", 3.6) + L(
            "M-30 -152L-26 -144M-18 -157L-14 -149", 2.4, "#b9c3c8"
        )
    o += Gr(f"rotate({kopfw} 0 -96)", K)
    if schal and not kostuem:
        o += P("M-29 -96C-12 -86 12 -86 29 -96V-86C12 -75 -12 -75 -29 -86Z", BLAU, 4.2) + P(
            "M8 -84L22 -58L9 -56L1 -80Z", BLAU, 4
        )
    return an(x, y, k, o + vorn, spiegel)


# ================= Grazia Ös, Schwan, spielt die Prinzessin =================
def krone(x, y, k=1, w=0):
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        P("M-17 0L-21 -22L-9 -11L0 -27L9 -11L21 -22L17 0C8 4 -8 4 -17 0Z", GOLD, 4)
        + ci(0, -5, 3, ROT, 2.4)
        + ci(-10, -4, 2.2, BLAU, 2)
        + ci(10, -4, 2.2, BLAU, 2),
    )


def grazia(x, y, k=1, fluegel="ab", schnabel="zu", augen_="auf", traene=False, spiegel=False, vorn="", haelt=""):
    """Schaut nach rechts. fluegel: ab, hoch, stirn (dramatisch)"""
    o = P("M-58 -66C-84 -78 -92 -98 -88 -106C-74 -98 -62 -96 -48 -88Z", "#fff", 4.6)
    for a in (-12, 16):
        o += L(f"M{a} -36V-8", 11) + P(
            f"M{a - 12} -2C{a - 8} -12 {a + 10} -12 {a + 20} -4L{a + 20} 1H{a - 12}Z", "#3b4850", 4
        )
    o += P(
        "M-66 -58C-66 -86 -36 -96 -6 -92C26 -92 46 -80 42 -56C40 -34 14 -26 -10 -26C-40 -26 -66 -34 -66 -58Z", "#fff", 5
    )
    # Hals in S-Form
    hals = "M24 -62C52 -84 20 -112 24 -140C25 -150 28 -156 34 -160"
    o += L(hals, 31, TINTE) + L(hals, 21.5, "#fff")
    o += P("M10 -76C20 -66 36 -64 46 -72L44 -61C34 -56 18 -58 8 -66Z", BLAU, 4)
    fl = {
        "ab": P("M-58 -62C-54 -82 -22 -88 10 -74C8 -52 -20 -38 -46 -42C-54 -46 -58 -52 -58 -62Z", "#f1f5f8", 4.6)
        + L("M-46 -56C-32 -52 -18 -54 -6 -60M-40 -47C-28 -45 -18 -47 -10 -51", 3, "#b9c6ce"),
        "hoch": P(
            "M-10 -72C-22 -96 -16 -132 4 -152C12 -136 12 -128 10 -122C18 -118 16 -108 12 -104C18 -98 12 -84 6 -74Z",
            "#f1f5f8",
            4.6,
        )
        + L("M0 -136C-6 -118 -6 -98 0 -82", 3, "#b9c6ce"),
        "stirn": P(
            "M-6 -74C-2 -104 18 -128 46 -146C50 -134 46 -126 40 -120C44 -114 38 -106 32 -104C32 -96 20 -82 8 -70Z",
            "#f1f5f8",
            4.6,
        ),
    }
    K = ell(36, -168, 21, 18.5, "#fff", 5)
    if schnabel == "auf":
        K += P("M52 -172L84 -178C84 -170 66 -165 54 -164Z", "#ef7d1a", 4) + P(
            "M53 -163L78 -152C70 -149 58 -153 50 -158Z", "#ef7d1a", 4
        )
    else:
        K += P("M51 -174C64 -178 78 -172 88 -162C74 -158 60 -158 51 -160Z", "#ef7d1a", 4.4) + L(
            "M54 -166C66 -167 76 -164 84 -162", 2.6
        )
    K += P("M52 -177C59 -179 60 -170 56 -165C51 -167 50 -172 52 -177Z", TINTE, 0)
    if augen_ == "zu":
        K += L("M29 -170Q35 -164 41 -170", 4) + L("M29 -168l-5 3M35 -165l-1 5", 2.6)
    elif augen_ == "genervt":
        K += (
            ci(36, -171, 7, "#fff", 3.6)
            + ci(38, -169, 3.4, TINTE, 0)
            + P("M28 -173H44C43 -181 29 -181 28 -173Z", "#dfe8ed", 3.4)
        )
    else:
        K += ci(36, -171, 7, "#fff", 3.6) + ci(38, -171, 3.6, TINTE, 0) + L("M30 -176l-6 -4M34 -179l-3 -6", 2.8)
    if traene:
        K += P("M34 -161C40 -151 41 -146 34 -144C27 -146 28 -151 34 -161Z", "#7cc8ee", 3)
    K += krone(28, -184, 0.86, -12)
    o += K + fl[fluegel] + haelt
    return an(x, y, k, o + vorn, spiegel)


# ================= Adebar, der Klapperstorch, hält die Klappe =================
def klappe(x, y, k=1, auf=18, t1="1", t2="1", w=0, titel_="FROSCHKÖNIG"):
    """Filmklappe, Mitte der Tafel im Ursprung, 92 breit"""
    rand = lambda a: min(a, 46)  # noqa: E731  kein Streifen ragt über die Klappe hinaus
    streif = "".join(
        f'<path d="M{a} -41H{rand(a + 13)}L{rand(a + 5)} -29H{a - 8}Z" fill="#fff"/>' for a in range(-36, 46, 26)
    )
    arm = "".join(
        f'<path d="M{a} -54H{rand(a + 13)}L{rand(a + 21)} -42H{a + 8}Z" fill="#fff"/>' for a in range(-46, 40, 26)
    )
    o = (
        r(-46, -41, 92, 72, "#1c262b", 4, 4.6)
        + streif
        + r(-46, -41, 92, 12, "none", 2, 4)
    )
    o += L("M-40 -8H40M-13 -8V12M14 -8V12M-40 12H40", 2, "#8fa1aa")
    o += (
        txt(0, -14, titel_, 9.5, "#fff")
        + txt(-27, 8, t1, 15, "#fff")
        + txt(0, 8, t2, 15, "#fff")
        + txt(27, 8, "1", 15, "#fff")
        + txt(0, 26, "TÜMPELSTUDIOS", 8, GOLD)
    )
    o += Gr(
        f"rotate({-auf} -44 -42)", r(-46, -54, 92, 12, "#1c262b", 2, 4.4) + arm + r(-46, -54, 92, 12, "none", 2, 4.4)
    )
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", o)


def adebar(x, y, k=1, auf=18, augen_="auf", schnabel="zu", spiegel=False, klappe_=True, vorn="", t2="1"):
    """Groß und dünn, schaut nach rechts. Hält die Klappe vor dem Bauch"""
    rot = "#e2452b"
    o = L("M-10 -84V-10M14 -84V-10", 12, TINTE) + L("M-10 -84V-10M14 -84V-10", 5, rot)
    for a in (-10, 14):
        o += P(f"M{a - 10} 0L{a} -10L{a + 20} -3L{a + 20} 1Z", rot, 3.8)
    o += P("M-40 -94C-62 -84 -74 -70 -76 -58C-60 -60 -46 -66 -36 -74Z", "#232b30", 4.4)
    o += P(
        "M-42 -112C-42 -138 -18 -146 4 -142C28 -140 36 -122 30 -102C24 -84 -2 -76 -20 -80C-34 -84 -42 -96 -42 -112Z",
        "#fff",
        5,
    )
    hals = "M14 -128C36 -146 18 -168 24 -186"
    o += L(hals, 26, TINTE) + L(hals, 17, "#fff") + P("M6 -124C14 -112 22 -108 30 -110L26 -126Z", "#fff", 0)
    o += ell(26, -196, 18, 16, "#fff", 4.8)
    if schnabel == "auf":
        o += P("M40 -202L104 -208L42 -193Z", rot, 4) + P("M40 -191L98 -176L40 -184Z", rot, 4)
    else:
        o += P("M40 -202L108 -189L40 -185Z", rot, 4.4) + L("M44 -193L98 -189", 2.4)
    o += (
        L("M21 -198Q27 -204 33 -198", 4)
        if augen_ == "zu"
        else ci(28, -199, 6.4, "#fff", 3.4) + ci(30, -199, 3.2, TINTE, 0)
    )
    o += L("M10 -206C4 -212 2 -210 -2 -214M14 -210C10 -217 8 -216 6 -220", 3.4)
    if klappe_:
        o += klappe(6, -98, 0.86, auf, "1", t2, -3)
    fl = P("M-46 -116C-44 -128 -34 -128 -28 -116C-22 -104 -20 -92 -26 -84C-36 -84 -48 -98 -46 -116Z", "#fff", 4.4) + L(
        "M-37 -112C-33 -102 -30 -96 -29 -90", 2.8, "#b9c6ce"
    )
    return an(x, y, k, o + fl + vorn, spiegel)


# ================= Gerd Äusch, der Stör mit den Chips =================
STOER, STOER_D, STOER_H = "#7e929f", "#586a76", "#d5dfe5"


def chips(x, y, k=1, w=0):
    """Offene Tüte, das Papier ist das Lauteste am ganzen Set"""
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        "".join(ell(a, b, 9, 6.5, "#f7c65a", 3.2) for a, b in ((-9, -28), (8, -30), (0, -36)))
        + P("M-20 -26L-15 -22L-10 -27L-5 -22L0 -27L5 -22L10 -27L15 -22L20 -26L18 26C6 30 -6 30 -18 26Z", "#e8a317", 4.4)
        + P("M-19 -8H19L18.500 10H-18.500Z", ROT, 3)
        + txt(0, 5, "CHIPS", 10.5, "#fff"),
    )


def gerd(x, y, k=1, augen_="auf", mund="zu", tuete=True, arme="haelt", spiegel=False, vorn=""):
    """Aufrecht, die lange Nase zeigt nach rechts"""
    o = P("M-20 -12C-44 -14 -60 -30 -66 -44C-46 -44 -30 -38 -16 -30Z", STOER_D, 4.6)
    o += P("M-34 2C-36 -10 -16 -14 -4 -8L-2 2ZM4 2C4 -10 26 -14 36 -6L38 2Z", STOER_D, 4.4)
    o += P(
        "M-32 -20C-40 -70 -40 -124 -16 -144C0 -156 24 -152 32 -134C42 -104 40 -50 30 -18C18 -4 -20 -4 -32 -20Z",
        STOER,
        5,
    )
    o += P(
        "M-4 -18C-12 -60 -10 -100 6 -118C24 -122 34 -106 34 -84C36 -56 32 -34 26 -20C18 -10 4 -10 -4 -18Z", STOER_H, 0
    )
    o += "".join(
        P(f"M{a} {b}L{a - 9} {b - 7}L{a - 2} {b - 14}Z", STOER_D, 3)
        for a, b in ((-35, -50), (-37, -72), (-35, -94), (-29, -116))
    )
    # Lange Schnauze mit Barteln
    o += P("M12 -149C36 -150 52 -138 92 -139C78 -126 48 -116 22 -116Z", STOER, 5)
    o += "".join(
        L(f"M{a} {b}C{a - 1} {b + 6} {a + 3} {b + 9} {a + 1} {b + 15}", 3.4)
        for a, b in ((48, -120), (56, -123), (64, -126))
    )
    if mund == "auf":
        o += P("M22 -117C32 -116 40 -116 42 -113C40 -102 28 -100 20 -106Z", "#8c1f14", 3.8)
    else:
        o += L("M20 -112C28 -106 36 -108 42 -113", 3.8)
    o += (
        L("M2 -138Q9 -146 16 -138", 4)
        if augen_ == "zu"
        else ci(10, -139, 10.5, "#fff", 4) + ci(13, -138, 4.8, TINTE, 0) + ci(11, -140, 1.7, "#fff", 0)
    )
    if tuete:
        o += chips(50, -66, 0.96, 6)
    o += L("M-8 -84C-6 -58 8 -44 32 -44", 19, TINTE) + L("M-8 -84C-6 -58 8 -44 32 -44", 10.5, STOER_D)
    return an(x, y, k, o + vorn, spiegel)


# ================= Carmen Ra, der Eisvogel an der Kamera =================
EIS, EIS_D, EIS_H, ORANGE = "#1aa3c9", "#0f6f94", "#8fe0f2", "#f28a2e"


def kamera(x, y, k=1, w=0, licht=True):
    """Filmkamera, Objektiv zeigt nach rechts, Mitte im Ursprung"""
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        ci(-14, -27, 15, "#39474f", 4.4)
        + ci(13, -28, 12, "#39474f", 4.4)
        + "".join(ci(-14 + 7 * math.cos(a), -27 + 7 * math.sin(a), 2.6, "#c9d6de", 0) for a in (0.5, 2.6, 4.7))
        + "".join(ci(13 + 5.5 * math.cos(a), -28 + 5.5 * math.sin(a), 2, "#c9d6de", 0) for a in (0.2, 2.3, 4.4))
        + r(-28, -17, 52, 34, "#4b5b66", 6, 4.6)
        + P("M24 -9L42 -15V13L24 8Z", "#39474f", 4.4)
        + ell(42, -1, 4, 14, "#bfe6f5", 3.6)
        + r(-20, -9, 18, 12, "#8fa3b0", 2, 2.8)
        + (ci(14, -9, 3.6, "#ff3b2e", 2.4) if licht else ""),
    )


def stativ(x, y, h=90, k=1):
    """Dreibein, der Kopf ist bei (x, y - h)"""
    return Gr(
        f"translate({x} {y}) scale({k})",
        L(f"M0 {-h + 8}L-26 0M0 {-h + 8}L26 0M0 {-h + 8}V-2", 9)
        + L(f"M0 {-h + 8}L-26 0M0 {-h + 8}L26 0M0 {-h + 8}V-2", 3.4, "#8fa3b0")
        + r(-10, -h, 20, 12, "#39474f", 3, 4),
    )


def carmen(
    x, y, k=1, arme=("huefte", "ab"), augen_="auf", blick=(1, 0), spiegel=False, haelt=("", ""), vorn="", schnabel="zu"
):
    """Klein, kopflastig, langer Schnabel nach rechts"""
    o = P("M-30 -40C-44 -28 -50 -14 -48 -4C-38 -8 -26 -18 -18 -28Z", EIS_D, 4.4)
    o += "".join(
        L(f"M{a} -16V-4", 7)
        + L(f"M{a} -16V-4", 2.6, "#ff6a3d")
        + P(f"M{a - 8} 0L{a - 1} -6L{a + 13} -2L{a + 13} 1Z", "#ff6a3d", 3.4)
        for a in (-9, 11)
    )
    o += P(
        "M-34 -48C-36 -80 -18 -92 4 -90C28 -88 36 -68 32 -46C28 -24 14 -14 -2 -14C-20 -14 -32 -28 -34 -48Z", ORANGE, 5
    )
    o += P("M-34 -48C-37 -80 -20 -92 -4 -90C-16 -70 -14 -40 -20 -20C-30 -28 -34 -36 -34 -48Z", EIS, 0) + L(
        "M-34 -48C-36 -80 -18 -92 4 -90", 5
    )
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 28, -74, EIS, EIS, h, 14, 8.5)
    # Kopf
    o += P(
        "M-32 -116C-34 -146 -12 -158 8 -154C32 -152 42 -132 38 -112C34 -92 18 -84 0 -84C-20 -84 -31 -96 -32 -116Z",
        EIS,
        5,
    )
    o += "".join(
        ell(a, b, 3, 2, EIS_H, 0)
        for a, b in ((-18, -138), (-8, -146), (4, -148), (16, -146), (-24, -126), (-12, -134), (0, -139), (12, -137))
    )
    o += P("M8 -114C18 -122 34 -118 37 -108C32 -94 20 -90 8 -96Z", ORANGE, 0) + P(
        "M-30 -106C-20 -110 -10 -106 -6 -96C-12 -88 -22 -88 -28 -96Z", "#fff", 0
    )
    o += P("M2 -86C12 -96 26 -94 32 -92C24 -85 12 -84 2 -86Z", "#fff", 0)
    if schnabel == "auf":
        o += P("M34 -122L98 -128L36 -112Z", "#2b3238", 4.4) + P("M35 -110L88 -98L32 -102Z", "#b8452c", 4.2)
    else:
        o += P("M34 -122L100 -108L34 -102Z", "#2b3238", 4.6) + L("M40 -111L86 -108", 2.4, "#76858f")
    o += (
        L("M12 -124Q19 -131 26 -124", 4.4)
        if augen_ == "zu"
        else ci(18, -124, 10, "#fff", 4)
        + ci(18 + 3 * blick[0], -124 + 3 * blick[1], 5, TINTE, 0)
        + ci(17 + 3 * blick[0], -126 + 3 * blick[1], 1.8, "#fff", 0)
    )
    return an(x, y, k, o + vorn, spiegel)


# ================= Mick Rofon, die Wasserfledermaus, hängt an der Tonangel =================
FLED, FLED_D, FLED_H = "#8d6b4e", "#5f4630", "#e9dccb"


def puschel(x, y, k=1, w=0):
    """Mikrofon im Fellüberzug gegen den Wind"""
    zotteln = "".join(
        f"L{(44 + 7 * (i % 2)) * math.cos(t):.1f} {(20 + 7 * (i % 2)) * math.sin(t):.1f}"
        for i in range(30)
        for t in [2 * math.pi * i / 30]
    )
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        P("M" + zotteln[1:] + "Z", "#a9b6bd", 4.2)
        + L("M-26 -6l8 5M-10 -10l7 6M8 -9l7 5M-18 8l8 4M0 6l8 5M18 5l8 4", 3, "#7a8a93"),
    )


def mick(x, y, k=1, augen_="auf", mund="froh", blick=(0, 0), kopfhoerer=True, fluegel="zu", spiegel=False, vorn=""):
    """Hängt kopfüber: (x, y) ist die Stelle, an der sich die Füße festhalten. Etwa 130 lang nach unten"""
    o = ""
    if fluegel == "auf":
        for s in (-1, 1):
            o += Gr(
                f"scale({s} 1)",
                P(
                    "M14 40C40 28 70 26 96 10C92 34 96 56 88 78C80 68 70 70 64 84C54 74 42 76 34 88C30 74 22 66 12 70Z",
                    FLED_D,
                    4.6,
                )
                + L("M20 46C50 42 74 32 92 16M22 52C44 56 58 68 64 82M20 58C30 68 34 78 34 86", 2.6, "#3e2c1c"),
            )
    o += (
        L("M-9 2V20M9 2V20", 8)
        + L("M-9 2V20M9 2V20", 3, FLED_H)
        + "".join(P(f"M{a - 7} 3C{a - 8} -7 {a + 8} -7 {a + 7} 3", "none", 4) for a in (-9, 9))
    )
    o += P("M-24 30C-26 16 26 16 24 30C30 58 24 84 0 86C-24 84 -30 58 -24 30Z", FLED, 5) + ell(0, 52, 14, 24, FLED_H, 0)
    if fluegel == "zu":
        for s in (-1, 1):
            o += Gr(f"scale({s} 1)", P("M20 24C34 36 36 66 24 86C18 76 12 60 14 44C14 34 16 28 20 24Z", FLED_D, 4.4))
    # Kopf steht auf dem Kopf
    K = ""
    for s in (-1, 1):
        K += Gr(
            f"scale({s} 1)",
            P("M12 -30C14 -58 32 -70 44 -66C48 -48 42 -28 30 -16Z", FLED_D, 4.6)
            + P("M20 -32C22 -48 32 -56 38 -56C40 -44 36 -32 28 -24Z", "#d99a8b", 0),
        )
    K += P("M-36 -2C-36 -26 -20 -36 0 -36C20 -36 36 -26 36 -2C36 20 20 30 0 30C-20 30 -36 20 -36 -2Z", FLED, 5)
    K += ell(0, 13, 20, 13, FLED_H, 0) + augen(0, -6, 10.5, 12, blick, augen_, FLED, 15, 5.6, wimpern=False)
    K += P("M-6 5C-5 1 5 1 6 5C5 9 2 11 0 11C-2 11 -5 9 -6 5Z", "#3e2c1c", 0) + Gr(
        "translate(0 15)", mund_(0, 0, mund, 0.75)
    )
    K += P("M-8 17L-5 24L-2 17Z", "#fff", 2) + P("M8 17L5 24L2 17Z", "#fff", 2) if mund == "froh" else ""
    if kopfhoerer:
        K += L("M-37 0C-44 -46 44 -46 37 0", 10) + L("M-37 0C-44 -46 44 -46 37 0", 4, "#4b5b66")
        K += r(-46, -12, 15, 26, ROT, 6, 4.4) + r(31, -12, 15, 26, ROT, 6, 4.4)
    o += Gr("translate(0 114) rotate(180)", K)
    return an(x, y, k, o + vorn, spiegel)


def tonangel(x1, y1, x2, y2, k=1):
    """Lange Stange, am Ende (x2, y2) hängt der Puschel"""
    w = math.degrees(math.atan2(y2 - y1, x2 - x1))
    return (
        L(f"M{x1} {y1}L{x2} {y2}", 9)
        + L(f"M{x1} {y1}L{x2} {y2}", 3.6, "#8fa3b0")
        + puschel(x2, y2 + 14 * k, k, w * 0.3)
    )


# ================= Hartmut Schnitt, der Flusskrebs mit den Scheren =================
KREBS, KREBS_D, KREBS_H = "#c4512f", "#8a3219", "#e98a62"


def schere(auf=24, k=1):
    """Krebsschere, die aussieht wie eine richtige Schere. Das Gelenk ist im Ursprung, sie zeigt nach oben"""
    blatt = "M-5 4C-16 -8 -18 -26 -12 -46C-8 -56 -2 -60 0 -64C2 -46 4 -22 5 2Z"
    return Gr(
        f"scale({k})",
        Gr(
            f"rotate({-auf / 2})",
            P(blatt, KREBS, 4.6) + P("M0 -58C0 -42 2 -22 3 -4L-3 -6C-5 -24 -5 -42 0 -58Z", "#e6eef2", 2.6),
        )
        + Gr(
            f"rotate({auf / 2}) scale(-1 1)",
            P(blatt, KREBS, 4.6) + P("M0 -58C0 -42 2 -22 3 -4L-3 -6C-5 -24 -5 -42 0 -58Z", "#e6eef2", 2.6),
        )
        + ci(0, 2, 7, GOLD, 4),
    )


def filmstreifen(x, y, n=5, k=1, w=0, farbe="#1c262b", felder=None):
    """n Bilder nebeneinander, oben und unten Löcher. Anfang links oben im Ursprung"""
    b = 30
    o = r(0, 0, n * b + 6, 40, farbe, 3, 3.4)
    for i in range(n):
        o += r(6 + i * b, 9, b - 6, 22, (felder or ["#dff3fd"])[i % len(felder or ["x"])], 2, 0)
    o += "".join(
        f'<rect x="{4 + i * 7.5:.1f}" y="{v}" width="4" height="3.6" rx="1" fill="#fff"/>'
        for i in range(int((n * b) / 7.5))
        for v in (3, 33.4)
    )
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", o)


def hartmut(
    x,
    y,
    k=1,
    auf=(26, 26),
    winkel=(-26, 26),
    augen_="auf",
    mund="froh",
    blick=(0, 0),
    spiegel=False,
    vorn="",
    hoch=(0, 0),
):
    """Steht aufrecht auf dem Schwanzfächer, die Scheren in der Luft"""
    o = "".join(
        P(f"M0 -14C{a} -10 {a * 1.5} 0 {a * 1.3} 3C{a * 0.8} 6 {a * 0.3} 4 0 2Z", KREBS_D, 4)
        for a in (-34, -18, 18, 34)
    )
    for s in (-1, 1):  # Laufbeine
        o += L(
            f"M{s * 18} -52C{s * 40} -54 {s * 44} -38 {s * 52} -30M{s * 17} -40C{s * 36} -38 {s * 36} -24 {s * 44} -14",
            7,
        ) + L(
            f"M{s * 18} -52C{s * 40} -54 {s * 44} -38 {s * 52} -30M{s * 17} -40C{s * 36} -38 {s * 36} -24 {s * 44} -14",
            2.4,
            KREBS_H,
        )
    for i, (b, h) in enumerate(((34, -20), (40, -36), (45, -52))):
        o += P(
            f"M{-b / 2} {h - 14}H{b / 2}C{b / 2 + 5} {h - 4} {b / 2 + 2} {h + 6} {b / 2 - 4} {h + 8}H{-b / 2 + 4}C{-b / 2 - 2} {h + 6} {-b / 2 - 5} {h - 4} {-b / 2} {h - 14}Z",
            KREBS,
            4.4,
        ) + L(f"M{-b / 2 + 6} {h - 4}H{b / 2 - 6}", 2.4, KREBS_D)
    for s in (-1, 1):  # Fühler
        o += L(f"M{s * 8} -134C{s * 20} -170 {s * 50} -186 {s * 76} -182", 4.2, KREBS_D)
    for s, a, w, v in zip((-1, 1), auf, winkel, hoch):  # Scherenarme
        o += L(f"M{s * 24} -94C{s * 50} -92 {s * 58} {-102 - v} {s * 56} {-114 - v}", 15, TINTE) + L(
            f"M{s * 24} -94C{s * 50} -92 {s * 58} {-102 - v} {s * 56} {-114 - v}", 7.5, KREBS
        )
        o += Gr(f"translate({s * 56} {-116 - v}) rotate({w})", schere(a, 0.98))
    o += P("M-31 -74C-34 -108 -24 -140 0 -142C24 -140 34 -108 31 -74C26 -58 -26 -58 -31 -74Z", KREBS, 5) + P(
        "M0 -144L-7 -130H7Z", KREBS_D, 3.6
    )
    o += f'<path d="M-20 -74C-18 -66 18 -66 20 -74C18 -86 -18 -86 -20 -74Z" fill="{KREBS_H}"/>'
    for s in (-1, 1):  # Stielaugen
        o += L(f"M{s * 14} -124V-132", 8)
    o += augen(0, -130, 10.5, 12, blick, augen_, KREBS, 15, 5.6, wimpern=False) + mund_(0, -102, mund, 0.95)
    # Filmstreifen um den Hals wie das Maßband beim Schneider
    o += (
        L("M-26 -92C-12 -80 12 -80 26 -92", 14, TINTE)
        + L("M-26 -92C-12 -80 12 -80 26 -92", 7, "#39474f")
        + f'<path d="M-26 -92C-12 -80 12 -80 26 -92" stroke="#fff" stroke-width="3.4" stroke-dasharray="3 5" fill="none"/>'
    )
    o += filmstreifen(-28, -86, 1, 0.5, 86) + filmstreifen(38, -86, 1, 0.5, 92)
    return an(x, y, k, o + vorn, spiegel)


# ================= Blenda Weich, die Posthornschnecke =================
SCHN, SCHN_D, SCHN_H = "#d9b48c", "#a87d52", "#f1dcc0"


def blenda(x, y, k=1, augen_="auf", mund="froh", spiegel=False, vorn="", blick=(0, 0)):
    """Gleitet nach rechts. Ihr Haus ist flach aufgerollt wie eine Filmspule"""
    o = P(
        "M-92 0C-96 -8 -78 -16 -56 -20C-20 -26 20 -24 40 -40C46 -62 44 -84 62 -92C84 -96 94 -78 88 -60C82 -34 74 -12 66 -2C40 4 -50 4 -92 0Z",
        SCHN,
        5,
    )
    o += L("M-70 -6C-40 -10 20 -8 54 -12", 3.4, SCHN_D)
    # Haus: Spirale mit Löchern
    o += ci(-16, -62, 50, "#9c4a2c", 5)
    sp = "".join(
        f"{'L' if i else 'M'}{-16 + (47 - i * 0.44) * math.cos(0.5 + i * 0.2):.1f} {-62 + (47 - i * 0.44) * math.sin(0.5 + i * 0.2):.1f}"
        for i in range(100)
    )
    o += L(sp, 4, "#5e2613")
    o += "".join(
        ci(-16 + 29 * math.cos(a), -62 + 29 * math.sin(a), 8.2, "#f3d9b8", 3.6)
        for a in [0.3 + i * 2 * math.pi / 5 for i in range(5)]
    ) + ci(-16, -62, 7, "#f3d9b8", 3.6)
    # Fühler, die Augen sitzen unten am Fühler
    o += L("M66 -92C66 -112 58 -124 52 -130M80 -92C86 -110 96 -118 104 -120", 9, TINTE) + L(
        "M66 -92C66 -112 58 -124 52 -130M80 -92C86 -110 96 -118 104 -120", 3.6, SCHN
    )
    o += Gr("translate(74 -78)", augen(0, -2, 8.6, 10, blick, augen_, SCHN, 11, 4.6) + mund_(2, 15, mund, 0.72))
    o += ci(57, -62, 4, "#ee9b8a", 0) + ci(89, -62, 4, "#ee9b8a", 0)
    o += P("M50 -46C60 -38 72 -38 82 -46L80 -36C70 -29 58 -30 48 -37Z", "#8a4fc4", 3.8)
    return an(x, y, k, o + vorn, spiegel)


# ================= Rob Kopie, der Hecht =================
HECHT, HECHT_D, HECHT_H = "#7c9a45", "#52692a", "#eef0c8"


def rob(
    x, y, k=1, arme=("ab", "haelt"), haelt=("", ""), augen_="auf", mantel="zu", mund="grinst", spiegel=False, vorn=""
):
    """Raubfisch im Trenchcoat, die lange Schnauze zeigt nach rechts. mantel: auf zeigt, was er „gefunden“ hat"""
    o = P("M-16 -6C-40 -2 -56 -14 -64 -26C-46 -30 -28 -28 -14 -20Z", HECHT_D, 4.4) + P(
        "M-34 2C-34 -10 -12 -12 -4 -6V2ZM6 2C6 -10 28 -12 36 -4V2Z", HECHT_D, 4.2
    )
    o += P("M-40 -10C-46 -60 -38 -106 -8 -112C26 -112 42 -64 40 -10C20 -4 -20 -4 -40 -10Z", "#6b5f50", 5)
    if mantel == "auf":
        o += P("M-14 -106C-26 -70 -30 -40 -28 -10H24C28 -44 24 -76 12 -106Z", HECHT_H, 4)
        o += "".join(
            ci(a, b, 9, "#dfe8ed", 3.4) + ci(a, b, 2.6, "#8fa3b0", 0)
            for a, b in ((-15, -72), (-15, -46), (14, -60), (14, -34))
        )
        o += P(
            "M-40 -10C-46 -60 -38 -106 -14 -108C-30 -70 -34 -40 -30 -8ZM40 -10C42 -64 32 -102 12 -108C26 -74 30 -40 26 -8Z",
            "#6b5f50",
            4.6,
        )
    else:
        o += (
            L("M0 -96V-8", 3.4, "#453b30")
            + "".join(ci(8, b, 3.2, "#453b30", 0) for b in (-76, -52, -28))
            + P("M-42 -58H41V-46H-43Z", "#453b30", 3.8)
            + r(-9, -62, 18, 20, "#c9b48a", 3, 3.4)
        )
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 34, -92, "#6b5f50", HECHT, h, 16, 9.5)
    o += P("M-30 -110L-4 -88L-20 -82L-42 -100ZM26 -110L4 -88L20 -82L38 -100Z", "#857765", 4)
    # Rückenflosse, flacher Entenschnabel mit Unterbiss, Kiemendeckel
    o += P(
        "M-32 -126C-36 -150 -16 -164 8 -160C26 -157 38 -146 54 -142C72 -138 90 -138 100 -132C103 -127 98 -124 92 -124H30C20 -106 -2 -100 -12 -102C-24 -106 -30 -114 -32 -126Z",
        HECHT,
        5,
    )
    o += P("M26 -124H94C102 -124 106 -117 98 -113C78 -106 44 -104 14 -101C18 -108 22 -116 26 -124Z", HECHT_H, 4.6)
    o += L("M-4 -152C-14 -138 -12 -118 2 -106M-13 -150C-22 -138 -20 -120 -8 -108", 3.4, HECHT_D) + "".join(
        L(d, 3.6, "#c6d27c")
        for d in (
            "M-22 -144L-19 -130",
            "M-24 -122L-16 -112",
            "M34 -143L42 -134",
            "M52 -138L58 -131",
            "M68 -135L72 -130",
        )
    )
    if mund == "grinst":
        o += "".join(P(f"M{a} -123L{a + 3} -131L{a + 6} -123Z", "#fff", 2.2) for a in (44, 62, 80))
    o += (
        L("M8 -141Q16 -149 24 -141", 4.4)
        if augen_ == "zu"
        else ci(16, -143, 10.5, "#ffe98a", 4)
        + ell(19, -142, 3.2, 6, TINTE, 0)
        + (P("M4 -149L28 -147C26 -157 6 -159 4 -149Z", HECHT_D, 3.6) if augen_ == "boese" else "")
    )
    # Schlapphut
    o += (
        P("M-40 -152C-20 -168 30 -174 58 -158C30 -158 -6 -152 -38 -142Z", "#39323a", 4.4)
        + P("M-22 -158C-26 -182 -6 -190 8 -184C22 -188 34 -178 32 -164C14 -166 -6 -164 -22 -158Z", "#39323a", 4.6)
        + P("M-23 -160C-6 -168 14 -170 32 -167L32 -174C14 -178 -8 -174 -24 -167Z", ROT, 2.6)
    )
    return an(x, y, k, o + vorn, spiegel)


# ================= Rike Wisit, die Köcherfliegenlarve, baut aus allem etwas =================
def rike(x, y, k=1, augen_="auf", mund="froh", blick=(0, 0), haelt=("", ""), spiegel=False, vorn=""):
    """Steckt in einem Köcher aus Steinchen, Holz, Knopf, Perle und Kronkorken"""
    rng = random.Random(11)
    o = P("M-30 0C-36 -40 -32 -84 -24 -104H24C32 -84 36 -40 30 0C18 5 -18 5 -30 0Z", "#8f7a5c", 5)
    steine = ("#b9b2a3", "#d9cdb4", "#9aa3a8", "#c98a5a", "#e3ddcf", "#7f8b90")
    for i, (a, b) in enumerate((c, d) for d in range(-10, -100, -15) for c in (-20, -7, 7, 20)):
        o += ell(a + rng.uniform(-2, 2), b + rng.uniform(-2, 2), 8.4, 7.6, steine[i % 6], 3)
    o += Gr("translate(-30 -62) rotate(-16)", r(-5, -28, 10, 56, "#a8743f", 4, 3.8) + L("M0 -20V20", 2, "#6e4620"))
    o += ci(10, -34, 11, "#3b82c4", 3.6) + "".join(
        ci(10 + a, -34 + b, 1.9, "#173a5c", 0) for a in (-3, 3) for b in (-3, 3)
    )
    o += Gr(
        "translate(-7 -84) rotate(-12)",
        P(
            "M"
            + "L".join(
                f"{(13 if i % 2 else 10.5) * math.cos(math.pi * i / 10):.1f} {(13 if i % 2 else 10.5) * math.sin(math.pi * i / 10):.1f}"
                for i in range(20)
            )
            + "Z",
            ROT,
            3,
        )
        + ci(0, 0, 6, "#f4d8d3", 0),
    )
    o += ci(18, -72, 7, GOLD, 3.4) + ci(-14, -18, 6, "#d6336c", 3.2)
    for s, h in zip((-1, 1), haelt):
        for dy, (ex, ey) in ((-104, (38, -124)), (-100, (42, -98))):
            o += L(f"M{s * 18} {dy}C{s * 28} {dy - 2} {s * 34} {dy + 2} {s * ex} {ey}", 8) + L(
                f"M{s * 18} {dy}C{s * 28} {dy - 2} {s * 34} {dy + 2} {s * ex} {ey}", 3, "#c99255"
            )
        o += Gr(f"translate({s * 44} -128) scale({s} 1)", Gr(f"scale({s} 1)", h)) if h else ""
    o += P(
        "M-27 -130C-28 -152 -14 -162 0 -162C14 -162 28 -152 27 -130C25 -112 14 -104 0 -104C-14 -104 -25 -112 -27 -130Z",
        "#c99255",
        5,
    )
    o += P("M-22 -148C-16 -164 16 -164 22 -148C12 -154 6 -146 0 -152C-6 -146 -12 -154 -22 -148Z", "#6e4620", 0)
    o += augen(0, -134, 10.5, 12, blick, augen_, "#c99255", 14, 5.6, wimpern=False) + mund_(0, -117, mund, 0.85)
    return an(x, y, k, o + vorn, spiegel)


def klebepistole(x=0, y=0, k=1, w=0):
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        P("M-6 -4H2L6 18H-6Z", "#e2452b", 4)
        + r(-12, -16, 32, 13, "#e2452b", 4, 4)
        + P("M20 -14L30 -10L20 -6Z", "#8fa3b0", 3.4)
        + r(-24, -13, 12, 7, "#fff", 2, 3),
    )


def hammer(x=0, y=0, k=1, w=0):
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        L("M0 14V-26", 9) + L("M0 14V-26", 3.6, "#c98544") + r(-15, -40, 30, 15, "#8fa3b0", 3, 4.2),
    )


# ================= Terry Min, der Wasserläufer, hat an jedem Bein eine Uhr =================
def uhr_(x, y, q=8, w=0):
    return Gr(
        f"translate({x} {y}) rotate({w})",
        r(-q - 3, -4, 2 * q + 6, 8, "#39474f", 2, 2.6)
        + ci(0, 0, q, "#fff", 3.2)
        + L(f"M0 {-q * 0.55:.1f}V0L{q * 0.42:.1f} {q * 0.2:.1f}", 2.4),
    )


def klemmbrett(x=0, y=0, k=1, w=0, zeilen=4):
    o = (
        r(-19, -26, 38, 52, "#b57a3c", 4, 4.2)
        + r(-14, -19, 28, 40, "#fff", 2, 2.6)
        + r(-8, -30, 16, 9, "#8fa3b0", 3, 3.2)
    )
    o += "".join(L(f"M-9 {-11 + i * 9}H{9 - (i % 2) * 5}", 2.4, "#8fa3b0") for i in range(zeilen))
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", o)


def terry(x, y, k=1, augen_="auf", mund="froh", blick=(0, 0), spiegel=False, vorn="", brett=True, ringe=True):
    """Dünne lange Beine, steht auf dem Wasser. (x, y) ist die Wasserlinie"""
    o = ""
    beine = ((-1, 84, -74, 0), (1, 84, -74, 0), (-1, 52, -58, 8), (1, 52, -58, 8))
    if ringe:
        o += "".join(
            f'<ellipse cx="{s * a}" cy="{d}" rx="{q}" ry="{q * 0.3:.1f}" fill="none" stroke="#fff" stroke-width="2.6"/>'
            for s, a, _, d in beine
            for q in (11, 19)
        )
    for s, a, h, d in beine:
        weg = f"M{s * 12} -62C{s * (a * 0.5):.0f} {h - 22} {s * (a * 0.8):.0f} {h - 12} {s * a} {d}"
        o += L(weg, 7.5) + L(weg, 2.6, "#8d99a1")
    o += uhr_(-62, -76, 9, 34) + uhr_(62, -76, 9, -34) + uhr_(-44, -42, 8, 62) + uhr_(44, -42, 8, -62)
    o += P("M-17 -46C-20 -76 -12 -98 0 -98C12 -98 20 -76 17 -46C13 -32 -13 -32 -17 -46Z", "#4b5660", 4.8) + L(
        "M-11 -56H11M-12 -68H12M-10 -80H10", 2.6, "#8d99a1"
    )
    for s in (-1, 1):
        o += L(f"M{s * 14} -84C{s * 30} -84 {s * 32} -74 {s * 22} -66", 7) + L(
            f"M{s * 14} -84C{s * 30} -84 {s * 32} -74 {s * 22} -66", 2.4, "#8d99a1"
        )
    if brett:
        o += klemmbrett(3, -58, 0.72, -6)
    o += L("M-10 -136C-16 -154 -26 -160 -36 -160M10 -136C16 -154 26 -160 36 -160", 4)
    o += P(
        "M-28 -114C-29 -132 -16 -142 0 -142C16 -142 29 -132 28 -114C26 -98 14 -90 0 -90C-14 -90 -26 -98 -28 -114Z",
        "#5b6872",
        4.8,
    )
    o += augen(0, -119, 10.5, 12, blick, augen_, "#5b6872", 14, 5.6, wimpern=False) + mund_(
        0, -101, mund, 0.85, "#8c1f14"
    )
    return an(x, y, k, o + vorn, spiegel)


# ================= Rainer Schein, der Sonnenbarsch am Licht =================
def scheinwerfer(x, y, k=1, w=0, an_=True):
    """Lampe ohne Stativ, leuchtet nach rechts, Mitte im Ursprung"""
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        P("M-26 -14C-26 -20 -18 -22 -12 -22H14V22H-12C-18 22 -26 20 -26 14Z", "#39474f", 4.8)
        + P("M14 -22L30 -34V34L14 22Z", "#4b5b66", 4.4)
        + ell(30, 0, 7, 33, "#fff3b0" if an_ else "#8fa3b0", 4)
        + L("M-14 -12V12M-6 -14V14", 3, "#8fa3b0"),
    )


def rainer(x, y, k=1, arme=("huefte", "winkt"), haelt=("", ""), mund="grinst", spiegel=False, vorn="", brille=True):
    """Runder bunter Fisch mit Sonnenbrille, steht auf der Schwanzflosse"""
    o = P("M0 -26C-14 -20 -30 -8 -34 2C-18 5 -8 0 0 -6C8 0 18 5 34 2C30 -8 14 -20 0 -26Z", "#e8690b", 4.8) + L(
        "M-10 -12L-22 0M10 -12L22 0", 2.8, "#7d3200"
    )
    o += P("M-30 -116C-24 -142 -2 -152 20 -146C34 -140 38 -124 40 -112Z", "#1aa39a", 4.8) + L(
        "M-14 -138L-8 -122M2 -146L4 -126M18 -144L17 -124", 2.8, "#0c5f59"
    )
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 42, -72, "#1aa39a", "#1aa39a", h, 15, 9.5)
    o += P(
        "M-54 -72C-54 -106 -28 -126 0 -126C28 -126 54 -106 54 -72C54 -38 28 -18 0 -18C-28 -18 -54 -38 -54 -72Z",
        "#f6a821",
        5,
    )
    o += P("M-54 -72C-54 -106 -28 -126 0 -126C28 -126 54 -106 54 -72C30 -90 -30 -90 -54 -72Z", "#22b3a6", 0) + L(
        "M-54 -72C-54 -106 -28 -126 0 -126C28 -126 54 -106 54 -72", 5
    )
    o += "".join(
        ell(a, b, 4.6, 3.2, "#e8690b", 0)
        for a, b in ((-36, -44), (-22, -34), (22, -34), (36, -44), (-10, -28), (10, -28))
    )
    o += (
        "".join(L(f"M{s * 50} -58C{s * 40} -56 {s * 36} -60 {s * 32} -66", 3, "#0c5f59") for s in (-1, 1))
        + ell(-49, -74, 4, 7, "#1c262b", 0)
        + ell(49, -74, 4, 7, "#1c262b", 0)
    )
    if brille:
        o += (
            P(
                "M-38 -92H-4C-4 -74 -12 -66 -21 -66C-31 -66 -38 -76 -38 -92ZM4 -92H38C38 -76 31 -66 21 -66C12 -66 4 -74 4 -92Z",
                "#1c262b",
                4,
            )
            + L("M-6 -90H6", 6)
            + L("M-30 -86L-22 -76M12 -86L20 -76", 3, "#8fa3b0")
        )
    else:
        o += augen(0, -80, 12, 13, (0, 0), "auf", "#22b3a6", 18, 6.4, wimpern=False)
    return an(x, y, k, o + mund_(0, -52, mund, 1.05) + vorn, spiegel)


# ================= Anke Unke, Gelbbauchunke, Filmkritikerin =================
UNKE, UNKE_D = "#8a8160", "#5f583c"


def anke(
    x, y, k=1, augen_="auf", mund="traurig", arme=("haelt", "vor"), haelt=None, spiegel=False, vorn="", brille=True
):
    """Graubraun, der Bauch gelb mit schwarzen Flecken, Pupillen wie Herzen. Sie ahnt immer das Schlimmste"""
    haelt = haelt or (klemmbrett(0, -4, 0.66, 8), "")
    o = ""
    for s in (-1, 1):
        o += Gr(
            f"scale({s} 1)",
            P("M22 -42C52 -48 62 -22 50 -8C40 2 24 -2 22 -12Z", UNKE_D, 4.6)
            + P("M24 -3C30 -12 54 -12 64 -4C66 2 58 4 54 1C50 6 44 5 41 1C37 6 32 5 30 1C26 3 22 1 24 -3Z", UNKE, 4),
        )
    o += P("M-38 -24C-44 -62 -30 -90 0 -90C30 -90 44 -62 38 -24C32 -4 -32 -4 -38 -24Z", UNKE, 5)
    o += P("M-25 -24C-30 -54 -20 -80 0 -80C20 -80 30 -54 25 -24C20 -12 -20 -12 -25 -24Z", "#ffc629", 3.6)
    o += "".join(
        P(d, "#2a2a22", 0)
        for d in (
            "M-20 -56C-12 -62 -4 -54 -9 -47C-16 -42 -23 -48 -20 -56Z",
            "M4 -68C12 -72 18 -64 12 -58C6 -54 0 -62 4 -68Z",
            "M8 -44C18 -48 22 -36 15 -31C8 -28 4 -38 8 -44Z",
            "M-16 -32C-8 -36 -2 -28 -7 -22C-14 -18 -20 -26 -16 -32Z",
            "M-3 -14C2 -19 9 -15 7 -11C2 -8 -4 -10 -3 -14Z",
        )
    )
    for s, a, h in zip((-1, 1), arme, haelt):
        o += pfotenarm(s, a, 32, -76, UNKE, UNKE, h, 14, 9)
    o += "".join(ci(s * 24, -140, 16, UNKE, 4.8) for s in (-1, 1))
    o += P(
        "M-48 -110C-50 -130 -28 -140 0 -140C28 -140 50 -130 48 -110C46 -90 24 -82 0 -82C-24 -82 -46 -90 -48 -110Z",
        UNKE,
        5,
    )
    o += "".join(ci(s * 24, -132, 13, UNKE, 0) for s in (-1, 1)) + "".join(
        ci(a, b, 2.8, UNKE_D, 0)
        for a, b in ((-38, -112), (-32, -102), (38, -112), (33, -101), (0, -130), (-8, -124), (9, -123))
    )
    for s in (-1, 1):
        cx = s * 24
        if augen_ == "zu":
            o += L(f"M{cx - 9} -138Q{cx} -146 {cx + 9} -138", 4)
            continue
        o += ci(cx, -141, 12, "#ffd76a", 4) + Gr(
            f"translate({cx} -141) scale(.62)", P("M0 9C-12 -1 -7 -10 0 -4C7 -10 12 -1 0 9Z", TINTE, 0)
        )
        if augen_ == "genervt":
            o += P(f"M{cx - 13.5} -142C{cx - 12} -158 {cx + 12} -158 {cx + 13.5} -142Z", UNKE_D, 3.6)
    if brille:
        o += "".join(ci(s * 24, -140, 16.5, "none", 3.6) for s in (-1, 1)) + L("M-8 -142Q0 -147 8 -142", 3.6)
    o += {
        "traurig": L("M-24 -95Q0 -110 24 -95", 4.2),
        "froh": L("M-24 -104Q0 -90 24 -104", 4.2),
        "gerade": L("M-22 -99H22", 4.2),
        "offen": P("M-22 -98Q0 -112 22 -98Q12 -86 0 -86Q-12 -86 -22 -98Z", "#8c1f14", 4),
        "o": ell(0, -98, 8, 8, "#8c1f14", 3.6),
    }[mund]
    o += P(
        "M-4 -86C-14 -80 -24 -82 -26 -88C-16 -90 -10 -90 -4 -86ZM4 -86C14 -80 24 -82 26 -88C16 -90 10 -90 4 -86Z",
        "#1c262b",
        3,
    ) + ci(0, -86, 4, "#1c262b", 2)
    return an(x, y, k, o + vorn, spiegel)


bleistift = lambda x=0, y=0, k=1, w=0: Gr(
    f"translate({x} {y}) rotate({w}) scale({k})",
    r(-3.5, -24, 7, 28, GOLD, 1, 3.2) + P("M-3.500 -24L0 -33L3.500 -24Z", "#f3d9b8", 2.8),
)


# ================= Figuren einzeln =================
@figur("paula", -72, -176, 144, 184)
def _():
    return paula(0, 0, 1, 1)


for _n in (2, 3):
    figur(f"paula-{_n}", -72, -176, 144, 184)(lambda n=_n: paula(0, 0, 1, n))


@figur("paula-4", -76, -158, 152, 166)
def _():
    return paula(0, 0, 1.06, 4)


@figur("paula-5", -76, -194, 152, 202)
def _():
    return paula(0, 0, 1, 5, mund="offen", arme=("huefte", "winkt"))


@figur("paula-ruft", -76, -176, 184, 184)
def _():
    return paula(0, 0, 1, 3, mund="offen", haelt=("", flueste(2, 2, -20, 0.8)))


@figur("axel", -100, -200, 200, 208)
def _():
    return axel(0, 0, 1)


@figur("axel-frosch", -100, -204, 200, 212)
def _():
    return axel(0, 0, 1, ("winkt", "huefte"), kostuem=True, mund="offen")


@figur("grazia", -98, -222, 196, 230)
def _():
    return grazia(0, 0, 1)


@figur("grazia-drama", -98, -222, 196, 230)
def _():
    return grazia(0, 0, 1, "stirn", "auf", "zu", True)


@figur("adebar", -82, -228, 196, 236)
def _():
    return adebar(0, 0, 1)


@figur("gerd", -72, -164, 170, 172)
def _():
    return gerd(0, 0, 1)


@figur("carmen", -62, -172, 168, 180)
def _():
    return carmen(0, 0, 1, ("huefte", "ab"))


@figur("mick", -86, -18, 172, 208)
def _():
    return L("M-84 0H84", 10) + L("M-84 0H84", 4, "#8fa3b0") + mick(0, 0, 1)


@figur("hartmut", -98, -206, 196, 214)
def _():
    return hartmut(0, 0, 1)


@figur("blenda", -100, -140, 214, 150)
def _():
    return blenda(0, 0, 1)


@figur("rob", -76, -198, 188, 206)
def _():
    return rob(0, 0, 1, mantel="auf")


@figur("rike", -76, -186, 152, 196)
def _():
    return rike(0, 0, 1, haelt=(hammer(0, 0, 0.72, -14), klebepistole(0, 0, 0.8, 8)))


@figur("terry", -110, -168, 220, 186)
def _():
    return f'<path d="M-110 -4Q-82 -10 -55 -4T0 -4T55 -4T110 -4V18H-110Z" fill="{WASSER}"/>' + terry(0, 0, 1)


@figur("rainer", -96, -160, 192, 168)
def _():
    return rainer(0, 0, 1)


@figur("anke", -84, -164, 168, 172)
def _():
    return anke(0, 0, 1, haelt=(klemmbrett(0, -4, 0.66, 8), bleistift(0, -2, 0.8, 30)))


# ================= Kulissen: Ufer am Kleinhesseloher See, Requisiten =================
def rohrkolben(x, y, k=1, n=5, saat=1):
    """Ein Büschel Schilf, unten bei (x, y), etwa 90 hoch"""
    rng = random.Random(saat)
    o = ""
    for i in range(n):
        a = (i - (n - 1) / 2) * 11 + rng.uniform(-3, 3)
        h = rng.uniform(62, 92)
        w = a * 0.25 + rng.uniform(-4, 4)
        if i % 2:
            o += L(f"M{a:.0f} 0Q{a + w / 2:.0f} {-h / 2:.0f} {a + w:.0f} {-h:.0f}", 5.4) + L(
                f"M{a:.0f} 0Q{a + w / 2:.0f} {-h / 2:.0f} {a + w:.0f} {-h:.0f}", 2, "#8cc06a"
            )
            o += L(f"M{a + w:.0f} {-h + 2:.0f}l{w / 12:.1f} {-16}", 10) + L(
                f"M{a + w:.0f} {-h + 2:.0f}l{w / 12:.1f} {-16}", 5, "#8a5a33"
            )
        else:
            o += P(
                f"M{a - 4:.0f} 0Q{a + w / 2 - 5:.0f} {-h * 0.5:.0f} {a + w * 1.6:.0f} {-h * 0.94:.0f}Q{a + w / 2 + 6:.0f} {-h * 0.45:.0f} {a + 4:.0f} 0Z",
                "#5d9c45",
                3,
            )
    return Gr(f"translate({x} {y}) scale({k})", o)


def teichrose(x, y, k=1, f="#f7a8c4", blatt_=True, kern="#ffd21f"):
    """Seerose von der Seite auf ihrem Blatt"""
    o = (
        P("M-34 2C-30 -8 30 -8 34 2C28 11 -28 11 -34 2Z", "#5aa84a", 4) + L("M0 2L30 5", 2.4, "#2f6b28")
        if blatt_
        else ""
    )
    for w in (-64, 64, -34, 34, 0):
        o += Gr(f"rotate({w})", P("M0 2C-10 -6 -9 -22 0 -31C9 -22 10 -6 0 2Z", f, 3.6))
    return Gr(f"translate({x} {y}) scale({k})", o + ell(0, -6, 6, 4.4, kern, 3))


def ufer(himmel_="#cfeefc", y=196, hang="#a5d77c", sonne=True, tempel=True, wolken_=True, baeume=True, weit=390):
    """Wiese vorn, dahinter der See mit Schilf, ganz hinten Bäume und der Monopteros"""
    o = r(0, 0, weit, 251, himmel_, 0, 0)
    if sonne:
        o += ci(38, 34, 15, "#ffe14d", 0)
    if wolken_:
        o += Gr(
            "translate(120 38) scale(.34)",
            P("M-60 20Q-82 18-78-2T-46-18Q-36-44-6-38T34-22Q64-30 70-6T48 20Z", "#fff", 0),
        )
    if baeume:
        rng = random.Random(4)
        for i in range(17):
            x = i * 25 + rng.uniform(-5, 5)
            o += ci(
                round(x),
                round(y - 82 + rng.uniform(-4, 5)),
                round(rng.uniform(15, 21)),
                rng.choice(["#5f9f55", "#6fae60", "#4f8e4a"]),
                3,
            )
    o += r(-4, y - 78, weit + 8, 84, "#8cc873", 0, 3)
    if tempel:
        o += P(f"M228 {y - 72}C262 {y - 112} 334 {y - 112} 366 {y - 72}Z", "#7fbf62", 3.4) + monopteros(
            298, y - 100, 0.3
        )
    o += P(f"M-5 {y - 60}C60 {y - 70} 150 {y - 62} 210 {y - 64}S350 {y - 70} 396 {y - 60}V{y + 10}H-5Z", WASSER, 3.6)
    o += "".join(
        L(f"M{a} {y - b}h{c}", 3, WASSER_H)
        for a, b, c in ((40, 44, 26), (150, 50, 30), (262, 46, 24), (330, 34, 30), (96, 30, 22), (210, 30, 26))
    )
    return o + P(f"M-5 {y}C70 {y - 16} 130 {y + 4} 200 {y - 6}S330 {y - 14} 396 {y - 2}V256H-5Z", hang, 4)


def regiestuhl(x, y, k=1, t="REGIE", vorn=""):
    """Klappstuhl aus Holz und blauem Stoff. Die Sitzfläche ist bei y - 52, vorn steht darauf"""
    holz = "#c98a4b"
    o = "".join(L(d, 9) + L(d, 3.6, holz) for d in ("M-34 0L30 -50M34 0L-30 -50",))
    o += "".join(L(f"M{a} -50V-118", 9) + L(f"M{a} -50V-118", 3.6, holz) for a in (-36, 36))
    o += P("M-42 -116H42V-88C14 -84 -14 -84 -42 -88Z", BLAU, 4.6) + (txt(0, -94, t, 16, "#fff") if t else "")
    o += P("M-38 -56H38V-46C14 -40 -14 -40 -38 -46Z", BLAU, 4.4) + vorn
    o += "".join(L(f"M{a - 10} -76H{a + 10}", 9) + L(f"M{a - 10} -76H{a + 10}", 3.6, holz) for a in (-36, 36))
    return Gr(f"translate({x} {y}) scale({k})", o)


def lampe283(x, y, k=1, h=120, w=20, an_=True):
    """Scheinwerfer auf einem Dreibein"""
    return Gr(f"translate({x} {y}) scale({k})", stativ(0, 0, h) + scheinwerfer(0, -h - 14, 0.95, w, an_))


def kamera_stativ(x, y, k=1, h=92, w=0, spiegel=False):
    return an(x, y, k, stativ(0, 0, h) + kamera(0, -h - 16, 1, w), spiegel)


def brunnen283(x, y, k=1, dach_=True):
    """Der Brunnen aus dem Froschkönig"""
    o = ""
    if dach_:
        o += "".join(L(f"M{a} -40V-128", 10) + L(f"M{a} -40V-128", 4, "#a8743f") for a in (-42, 42))
        o += (
            L("M-44 -98H44", 8)
            + L("M-44 -98H44", 3, "#c98a4b")
            + L("M0 -98V-78", 3)
            + P("M-9 -78H9L7 -62H-7Z", "#a8743f", 3.6)
        )
        o += P("M-62 -124L-44 -156H44L62 -124Z", "#c8553d", 4.8) + L(
            "M-52 -140H52M-24 -156L-30 -124M4 -156V-124M30 -156L36 -124", 2.6, "#7d2c1c"
        )
    o += P("M-52 -46H52L48 0H-48Z", "#b9bfc2", 5)
    o += L(
        "M-50 -30H50M-49 -15H49M-26 -46V-30M0 -46V-30M26 -46V-30M-38 -30V-15M-12 -30V-15M14 -30V-15M38 -30V-15M-24 -15V0M2 -15V0M28 -15V0",
        2.8,
        "#7f888c",
    )
    return Gr(
        f"translate({x} {y}) scale({k})", o + ell(0, -47, 53, 11, "#d5dadc", 4.4) + ell(0, -46, 40, 6.6, WASSER_D, 3.4)
    )


def goldkugel(x, y, k=1):
    return Gr(
        f"translate({x} {y}) scale({k})",
        ci(0, 0, 17, GOLD, 4.4)
        + '<path d="M-9 -6A10 10 0 0 1 0 -11" stroke="#fff" stroke-width="4" fill="none"/>'
        + L("M-4 10C4 12 10 8 13 2", 2.8, "#c98a05"),
    )


def skizze(x, y, b, h, was="totale", w=0, nr=""):
    """Storyboard-Zettel mit Strichmännchen. was: totale, nah, vogel, zwei, kugel, leer, frosch"""
    strich = lambda a, c, q: ci(a, c, q, "#fff", 2.2) + L(
        f"M{a} {c + q}V{c + q * 3.4}M{a - q * 1.3} {c + q * 2}H{a + q * 1.3}M{a} {c + q * 3.4}L{a - q} {c + q * 5}M{a} {c + q * 3.4}L{a + q} {c + q * 5}",
        2.2,
    )
    i = {
        "totale": L(f"M{b * 0.08} {h * 0.72}H{b * 0.92}", 2) + strich(b * 0.36, h * 0.3, h * 0.085) + L(f"M{b * 0.66} {h * 0.72}V{h * 0.34}M{b * 0.84} {h * 0.72}V{h * 0.34}M{b * 0.6} {h * 0.34}L{b * 0.75} {h * 0.16}L{b * 0.9} {h * 0.34}Z", 2.2),
        "nah": ci(b / 2, h * 0.5, h * 0.25, "#fff", 2.4) + ci(b * 0.44, h * 0.46, 1.8, TINTE, 0) + ci(b * 0.56, h * 0.46, 1.8, TINTE, 0) + L(f"M{b * 0.43} {h * 0.6}Q{b / 2} {h * 0.68} {b * 0.57} {h * 0.6}M{b * 0.26} {h * 0.94}Q{b / 2} {h * 0.66} {b * 0.74} {h * 0.94}", 2.2),
        "zwei": "".join(strich(b * a, h * 0.28, h * 0.1) for a in (0.32, 0.68)) + L(f"M{b * 0.08} {h * 0.8}H{b * 0.92}", 2),
        "vogel": ci(b / 2, h * 0.42, h * 0.19, "#fff", 2.4) + L(f"M{b * 0.42} {h * 0.6}L{b * 0.47} {h * 0.84}M{b * 0.58} {h * 0.6}L{b * 0.53} {h * 0.84}M{b * 0.3} {h * 0.5}H{b * 0.36}M{b * 0.64} {h * 0.5}H{b * 0.7}", 2.4),
        "kugel": ci(b / 2, h * 0.5, h * 0.2, GOLD, 2.4) + L(f"M{b * 0.14} {h * 0.76}Q{b * 0.3} {h * 0.66} {b * 0.5} {h * 0.76}T{b * 0.88} {h * 0.76}", 2.2, WASSER_D),
        "frosch": ci(b * 0.42, h * 0.3, h * 0.1, "#fff", 2.4) + ci(b * 0.58, h * 0.3, h * 0.1, "#fff", 2.4) + ell(b / 2, h * 0.52, b * 0.2, h * 0.2, "#cfe8b8", 2.4) + L(f"M{b * 0.38} {h * 0.56}Q{b / 2} {h * 0.7} {b * 0.62} {h * 0.56}", 2.2),
        "leer": txt(b / 2, h * 0.68, "?", h * 0.6, "#c8ced1"),
    }[was]  # fmt: skip
    return Gr(
        f"translate({x} {y}) rotate({w})",
        r(0, 0, b, h, "#fff", 2, 3.2) + i + (txt(6, 12, nr, 10, ROT, anchor=0) if nr else ""),
    )


def phone(x, y, b, h, innen_="", w=0, k=1):
    """Handy im Querformat oder hochkant, innen_ wird auf den Bildschirm gemalt: links oben ist (0, 0)"""
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        r(-7, -7, b + 14, h + 14, "#1c262b", 11, 5) + r(0, 0, b, h, "#2b3a42", 4, 0) + innen_,
    )


def spur(x, y, L_, h=15):
    """Zeitleiste: [(Breite, Farbe), …]"""
    o = ""
    for b, f in L_:
        o += r(x, y, b, h, f, 3, 2.6)
        x += b + 2
    return o


def pokal283(x=0, y=0, k=1):
    """Die Goldene Seerose auf ihrem Sockel, der Griff liegt im Ursprung"""
    o = L("M0 4V-16", 9) + L("M0 4V-16", 3.4, "#c98a05") + r(-15, 2, 30, 12, "#7a4a21", 3, 4)
    return Gr(f"translate({x} {y}) scale({k})", o + teichrose(0, -16, 0.9, GOLD, False, "#fff6c8"))


# ================= Titelbilder =================
@titel("i283")
def _():
    """Paula im Glas auf dem Regiestuhl, Klappe und Scheinwerfer"""
    b = ufer() + rohrkolben(24, 190, 0.84, 5, 2) + rohrkolben(374, 188, 0.8, 5, 5) + strahl(91, 126, 206, 196, 26, 62)
    b += lampe283(68, 246, 0.94, 128, 32)
    b += regiestuhl(206, 246, 1.02, "", paula(0, -52, 0.94, 1, blick=(0.4, 0)))
    return b + klappe(322, 206, 1.02, 24, "1", "1", 6)


@titel("i283-1")
def _():
    """Adebar schlägt die Klappe, Paula ruft Action"""
    b = (
        ufer(tempel=False)
        + rohrkolben(18, 192, 0.84, 5, 2)
        + rohrkolben(376, 190, 0.8, 5, 5)
        + teichrose(176, 168, 0.6)
    )
    b += adebar(96, 248, 0.98, 26, schnabel="auf")
    return (
        b
        + regiestuhl(290, 248, 0.98, "", paula(0, -52, 0.92, 1, mund="offen", blick=(-1, 0)))
        + L("M214 92L198 82M210 110L192 110M216 128L200 138", 4.4, "#fff")
    )


@titel("i283-2")
def _():
    """Carmen filmt von oben, unten steht eine Kamera im Gras, in der Mitte Axel im Froschkostüm"""
    b = ufer(sonne=False, tempel=False) + rohrkolben(372, 190, 0.8, 5, 5)
    b += strahl(296, 84, 206, 160, 10, 62, "#fff", 0.5) + strahl(74, 214, 196, 132, 9, 58, "#fff", 0.5)
    b += axel(206, 246, 0.86, ("huefte", "winkt"), kostuem=True, blick=(0, -0.6))
    b += an(334, 132, 0.72, carmen(0, 0, 1, ("ab", "ab"), blick=(1, 0.8)), True) + Gr(
        "translate(298 84) rotate(142) scale(.78)", kamera(0, 0, 1)
    )
    b += (
        L("M304 136H364", 9)
        + L("M304 136H364", 3.6, "#8fa3b0")
        + L("M354 136V250", 9)
        + L("M354 136V250", 3.6, "#8fa3b0")
    )
    return b + Gr("translate(54 226) rotate(-32) scale(.86)", kamera(0, 0, 1))


@titel("i283-3")
def _():
    """Paula krächzt ins Mikrofon, Mick hört kopfüber zu"""
    b = r(0, 0, 390, 251, "#35525e", 0, 0)
    rng = random.Random(3)
    for i in range(8):
        for j in range(5):
            b += P(
                f"M{i * 52 - 6} {j * 52 - 6}l26 -10l26 10v40l-26 10l-26 -10Z",
                rng.choice(["#3f606d", "#446775", "#3a5a67"]),
                2.4,
            )
    b += r(-4, 206, 398, 50, "#8a5a33", 0, 4) + paula(128, 212, 1.16, 2, mund="offen", augen_="zu", schild_="")
    # Großes Mikrofon mit Ploppschutz
    b += (
        L("M246 210V150", 9)
        + L("M246 210V150", 3.6, "#8fa3b0")
        + ell(246, 212, 30, 9, "#39474f", 4.4)
        + r(228, 88, 36, 66, "#c9d6de", 17, 5)
    )
    b += (
        L("M230 104H262M230 114H262M230 124H262M238 90V136M246 89V138M254 90V136", 2.4, "#76858f")
        + ci(206, 116, 21, "none", 5)
        + f'<circle cx="206" cy="116" r="19" fill="#1c262b" opacity=".4"/>'
        + L("M218 133C226 146 236 158 244 168", 4)
    )
    b += blase_(82, 30, 128, 40, txt(0, 8, "KRÄCHZ!", 21, ROT), (24, 20))
    return b + L("M270 14H394", 10) + L("M270 14H394", 4, "#8fa3b0") + mick(326, 14, 1.02, mund="schief", blick=(-1, 0))


@titel("i283-4")
def _():
    """Gerd knuspert, das Mikrofon hört jedes Krümelchen"""
    b = ufer(sonne=False, tempel=False) + rohrkolben(372, 190, 0.8, 5, 5)
    b += "".join(
        f'<path d="M{150 + i * 15} {92 - i * 10}A{44 + i * 15} {44 + i * 15} 0 0 1 {150 + i * 15} {166 + i * 10}" fill="none" stroke="#fff" stroke-width="5"/>'
        for i in range(3)
    )
    b += gerd(92, 246, 1.14, "zu", "auf") + "".join(
        ell(a, c, 5, 3.4, "#f7c65a", 2.6) for a, c in ((166, 150), (176, 128), (160, 112), (188, 168))
    )
    b += Gr("translate(262 128)", puschel(0, 0, 1.02, -8))
    b += L("M262 148V250", 9) + L("M262 148V250", 3.6, "#8fa3b0")
    return (
        b
        + txt(150, 52, "KNUSPER", 24, ROT, rot=-9)
        + txt(276, 64, "RASCHEL", 18, ROT, rot=6)
        + carmen(340, 248, 0.8, ("denkt", "ab"), "zu", spiegel=True)
    )


@titel("i283-5")
def _():
    """Hartmut schneidet, Filmstücke fliegen, Blenda klebt weich"""
    b = r(0, 0, 390, 251, "#e8dcc3", 0, 0) + "".join(L(f"M{a} 0V190", 3, "#d6c6a5") for a in range(24, 390, 48))
    b += r(-4, 190, 398, 66, "#a8743f", 0, 4) + L("M0 212H390", 3, "#8a5a33")
    b += "".join(
        filmstreifen(x, y, n, 0.9, w, felder=F_)
        for x, y, n, w, F_ in (
            (18, 30, 2, -24, ["#8fd06a", "#cfeefc"]),
            (292, 26, 2, 18, ["#8c6fb0", "#f9a9ba"]),
            (150, 14, 1, 8, ["#ffd21f"]),
            (222, 62, 1, -34, ["#6fc0e6"]),
        )
    )
    b += hartmut(136, 236, 1, (34, 34), (-34, 30), mund="offen", hoch=(8, 8)) + blenda(296, 236, 0.82)
    return (
        b
        + filmstreifen(4, 210, 4, 0.9, 0, felder=["#8fd06a", "#cfeefc", "#f9a9ba", "#ffd21f"])
        + filmstreifen(214, 238, 6, 0.86, -3, felder=["#8c6fb0", "#a58cc4", "#c7b6da", "#ffe9a8", "#ffd97a", "#ffd21f"])
    )


@titel("i283-6")
def _():
    """Hartmut steckt im Handy, unten die Zeitleiste"""
    b = ufer(tempel=False) + rohrkolben(20, 190, 0.84, 5, 2)
    schirm_ = (
        r(0, 0, 236, 150, "#cfeefc", 4, 0)
        + f'<path d="M0 74C60 60 160 66 236 72V104H0Z" fill="#8fd06a"/>'
        + r(0, 100, 236, 50, "#1c262b", 0, 0)
    )
    schirm_ += (
        spur(8, 108, [(46, "#8fd06a"), (34, GOLD), (52, "#f9a9ba"), (40, "#8c6fb0"), (34, "#6fc0e6")], 17)
        + spur(8, 129, [(120, "#3fae8a")], 9)
        + L("M92 100V148", 4, "#fff")
        + ci(92, 102, 5, "#fff", 0)
    )
    schirm_ += P("M206 12h20v20h-20Z", "#1c262b", 0) + L("M216 27V16M211 20L216 15L221 20", 3, "#fff")
    b += phone(108, 50, 236, 150, schirm_, -4) + Gr(
        "rotate(-4 108 50)", hartmut(222, 152, 0.66, (30, 30), (-28, 28), hoch=(6, 6))
    )
    return b + an(52, 250, 0.92, paula(0, 0, 1, 2, mund="offen", blick=(1, -0.3), schild_=""))


@titel("i283-7")
def _():
    """Der Koffer geht nicht zu: Axel springt darauf herum"""
    b = ufer(tempel=False, sonne=False) + rohrkolben(372, 190, 0.8, 5, 5)
    b += filmstreifen(36, 196, 3, 1, 24, felder=["#8fd06a", "#cfeefc", GOLD]) + filmstreifen(
        252, 214, 3, 1, -22, felder=["#f9a9ba", "#8c6fb0", "#6fc0e6"]
    )
    b += (
        r(86, 178, 200, 66, "#b5652b", 9, 5)
        + r(86, 178, 200, 14, "#8a4a1e", 4, 4.4)
        + r(108, 178, 16, 66, "#d98a4a", 0, 3.4)
        + r(248, 178, 16, 66, "#d98a4a", 0, 3.4)
        + r(168, 200, 36, 24, "#ffd21f", 4, 4)
        + txt(186, 218, "MP4", 13)
    )
    b += "".join(
        filmstreifen(x, y, 1, 0.84, w, felder=[f])
        for x, y, w, f in (
            (98, 150, -30, "#8fd06a"),
            (140, 138, -10, "#f9a9ba"),
            (206, 138, 12, GOLD),
            (250, 146, 28, "#6fc0e6"),
        )
    )
    b += Gr(
        "rotate(-7 86 168)",
        P("M84 168H288C292 150 280 138 268 138H104C92 138 80 150 84 168Z", "#c9773a", 5)
        + r(108, 138, 16, 30, "#d98a4a", 0, 3.4)
        + r(248, 138, 16, 30, "#d98a4a", 0, 3.4),
    )
    b += axel(184, 130, 0.62, ("hoch", "hoch"), mund="offen", augen_="zu") + L(
        "M128 44L116 32M122 62L106 58M242 40L254 28M250 58L266 54", 4.4, "#fff"
    )
    return b + txt(328, 70, "9 GB!", 25, ROT, rot=8)


@titel("i283-8")
def _():
    """Rob macht den Mantel auf, Adebar hält dagegen"""
    b = r(0, 0, 390, 251, "#2e4a57", 0, 0) + ci(330, 46, 24, "#fff3c4", 0) + ci(320, 40, 22, "#2e4a57", 0)
    b += "".join(
        ci(a, c, 1.8, "#dff3fd", 0) for a, c in ((40, 30), (90, 54), (150, 22), (210, 44), (262, 18), (372, 90))
    )
    b += (
        P("M-5 150C90 138 190 156 396 142V256H-5Z", "#3c6a79", 3.6)
        + P("M-5 200C80 188 200 204 396 190V256H-5Z", "#56794a", 4)
        + rohrkolben(22, 204, 0.9, 5, 2)
        + rohrkolben(366, 200, 0.84, 5, 5)
    )
    b += rob(
        124,
        246,
        1.02,
        ("haelt", "haelt"),
        (
            ci(4, -12, 15, "#dfe8ed", 3.8) + ci(4, -12, 4, "#8fa3b0", 0),
            ci(-2, -12, 15, "#ffe98a", 3.8) + ci(-2, -12, 4, "#8fa3b0", 0),
        ),
        mantel="auf",
    )
    b += blase_(246, 40, 132, 46, txt(0, -3, "Hab ich im", 14) + txt(0, 14, "Netz gefunden!", 14), (-48, 22))
    b += an(304, 248, 0.86, adebar(0, 0, 1, klappe_=False, schnabel="zu"), True)
    return b + Gr(
        "translate(262 190) rotate(-8)",
        L("M0 6V52", 9)
        + L("M0 6V52", 3.6, "#c98a4b")
        + P("M-12 -28H12L28 -12V12L12 28H-12L-28 12V-12Z", "#d3261b", 4.6)
        + txt(0, 11, "©", 32, "#fff"),
    )


@titel("i283-9")
def _():
    """Paula angelt Glühbirnen aus dem See"""
    b = (
        r(0, 0, 390, 251, "#cfeefc", 0, 0)
        + ci(344, 36, 15, "#ffe14d", 0)
        + P("M-5 92C90 80 250 96 396 84V112H-5Z", "#8cc873", 3)
        + monopteros(74, 84, 0.3)
    )
    b += r(-5, 106, 400, 150, WASSER, 0, 4) + "".join(
        L(f"M{a} {c}h{d}", 3.4, WASSER_H)
        for a, c, d in ((30, 128, 34), (300, 126, 40), (210, 140, 26), (340, 168, 34), (20, 190, 26))
    )
    b += f'<path d="M-5 176H395V256H-5Z" fill="{WASSER_D}" opacity=".55"/>'
    b += "".join(
        Gr(
            f"translate({x} {y}) rotate({w}) scale({k})",
            ci(0, 0, 17, f, 4.4)
            + P("M-16 -4L-32 -14V14L-16 6Z", f, 4)
            + L("M-6 2Q0 -8 6 2M-5 6L-4 12M5 6L4 12", 2.8, "#8a5a00")
            + ci(9, -5, 2.6, TINTE, 0),
        )
        for x, y, k, w, f in ((300, 222, 1, 8, GOLD), (232, 234, 0.72, -10, "#ffe98a"), (346, 196, 0.6, 14, "#ffe98a"))
    )
    b += P("M44 148H196C190 178 176 186 160 186H78C60 186 48 172 44 148Z", "#a8743f", 5) + L(
        "M50 162H190", 3, "#6e4620"
    )
    b += (
        L("M152 108C196 74 232 54 262 46", 7)
        + L("M152 108C196 74 232 54 262 46", 2.6, "#c98a4b")
        + L("M262 46C270 90 270 140 268 166", 2.4)
        + gluehbirne(268, 190, 0.62, True, 8)
    )
    return b + paula(118, 168, 0.96, 3, blick=(1, 0.5), mund="offen", schild_="")


@titel("i283-10")
def _():
    """Wand voller Storyboard-Zettel, Paula zeigt auf die Lücke"""
    b = (
        r(0, 0, 390, 251, "#f0e2c8", 0, 0)
        + r(104, 14, 272, 176, KORK, 4, 6, "#7a4a21")
        + r(-4, 214, 398, 42, "#a8743f", 0, 4)
    )
    Z = ("totale", "kugel", "nah", "zwei", "vogel", "leer")
    for i, w_ in enumerate(Z):
        x, y = 118 + 86 * (i % 3), 26 + 80 * (i // 3)
        b += skizze(x, y, 74, 56, w_, (-3, 2, -2, 3, -2, 1)[i], str(i + 1)) + ci(
            x + 37, y + 3, 4, (ROT, BLAU, GRUEN)[i % 3], 2.8
        )
    b += L("M150 82C160 100 170 92 200 98M322 82C316 96 300 92 286 102", 3, FADEN_ROT)
    b += paula(
        58,
        246,
        1.06,
        4,
        arme=("huefte", "zeigt"),
        haelt=("", L("M0 4L54 -32", 7) + L("M0 4L54 -32", 2.6, "#c98a4b")),
        blick=(1, -0.4),
    )
    return b + rike(338, 250, 0.68, haelt=(hammer(0, 0, 0.72, -14), klebepistole(0, 0, 0.8, 8)), blick=(-1, -0.4))


@titel("i283-11")
def _():
    """Drehtag am Brunnen"""
    b = ufer(tempel=True, sonne=False) + strahl(49, 117, 196, 206, 25, 70) + lampe283(28, 250, 0.9, 150, 36)
    b += (
        brunnen283(196, 220, 0.84)
        + grazia(268, 236, 0.64, "stirn", "auf", "zu", True, True)
        + axel(124, 240, 0.6, ("winkt", "ab"), kostuem=True, mund="offen")
    )
    b += an(358, 250, 0.74, kamera_stativ(0, 0, 1, 92), True)
    return b + L("M390 22L220 44", 9) + L("M390 22L220 44", 3.6, "#8fa3b0") + puschel(212, 58, 0.66, 4)


@titel("i283-12")
def _():
    """Zweiter Drehtag im Schloss, im Filmstreifen fehlt noch ein Bild"""
    b = (
        r(0, 0, 390, 251, "#8c6fb0", 0, 0)
        + r(-4, 186, 398, 70, "#d9b384", 0, 4)
        + L("M60 186L20 251M150 186L130 251M240 186L260 251M330 186L370 251", 3, "#b98b58")
    )
    b += "".join(
        P(f"M{a} 120V70C{a} 50 {a + 44} 50 {a + 44} 70V120Z", "#cfeefc", 4.4)
        + L(f"M{a + 22} 56V120M{a} 88H{a + 44}", 3.4)
        for a in (26, 320)
    )
    b += filmstreifen(
        84, 24, 7, 1.02, 0, felder=["#8fd06a", GOLD, "#cfeefc", "#fff", "#f9a9ba", "#8fd06a", "#8c6fb0"]
    ) + txt(190, 51, "?", 20, ROT)
    b += (
        r(108, 166, 176, 14, "#a8743f", 3, 4.6)
        + L("M122 180V232M270 180V232", 11)
        + L("M122 180V232M270 180V232", 4, "#a8743f")
        + ell(160, 164, 24, 6, GOLD, 4)
        + ell(236, 164, 24, 6, GOLD, 4)
        + P("M196 164V150M186 136H206C206 148 202 152 196 152C190 152 186 148 186 136Z", GOLD, 4)
    )
    b += axel(66, 246, 0.74, ("ab", "zeigt"), kostuem=True, blick=(1, 0)) + grazia(
        330, 246, 0.74, "ab", augen_="genervt", spiegel=True
    )
    return b + klappe(200, 226, 0.66, 18, "2", "7", -4)


@titel("i283-13")
def _():
    """Axel hängt das Kostüm an den Haken, Paula schaut hin"""
    b = (
        r(0, 0, 390, 251, "#f0e2c8", 0, 0)
        + "".join(L(f"M{a} 0V204", 3, "#e0cda8") for a in range(30, 390, 60))
        + r(-4, 204, 398, 52, "#a8743f", 0, 4)
    )
    b += L("M164 32H226", 8) + L("M195 32V46", 6) + L("M170 58C180 44 210 44 220 58", 6)
    k_ = (
        P("M-34 -28C-38 -64 -34 -96 -20 -104H20C34 -96 38 -64 34 -28L28 2H10L0 -18L-10 2H-28Z", KOSTUEM, 5)
        + ell(0, -56, 17, 32, CREME, 0)
        + L("M0 -88V-28", 2.8, "#a79a4a")
    )
    k_ += L("M-32 -90C-50 -74 -50 -54 -44 -42M32 -90C50 -74 50 -54 44 -42", 19) + L(
        "M-32 -90C-50 -74 -50 -54 -44 -42M32 -90C50 -74 50 -54 44 -42", 11, KOSTUEM
    )
    k_ += (
        P("M-40 -116C-44 -150 -24 -164 0 -164C24 -164 44 -150 40 -116C30 -104 -30 -104 -40 -116Z", KOSTUEM, 5)
        + ell(0, -126, 27, 17, "#33591d", 4)
        + "".join(ci(s * 21, -164, 12, "#fff", 4.6) + ci(s * 21, -162, 5, TINTE, 0) for s in (-1, 1))
    )
    b += Gr("translate(195 196) scale(.86)", k_)
    b += (
        r(24, 196, 74, 42, "#b5652b", 6, 4.6)
        + L("M48 196C48 184 74 184 74 196", 5)
        + axel(104, 246, 0.84, ("winkt", "ab"), mund="froh", blick=(1, 0))
    )
    return b + paula(304, 246, 0.98, 5, blick=(-1, -0.2), mund="schief", arme=("denkt", "huefte"))


@titel("i283-14")
def _():
    """Premiere: Paula mit der Goldenen Seerose auf der Bühne"""
    b = r(0, 0, 390, 251, "#3a1620", 0, 0)
    b += "".join(
        P(
            f"M{a} -4C{a + 8} 60 {a - 4} 130 {a + 4} 206H{a + 42}C{a + 34} 130 {a + 46} 60 {a + 38} -4Z",
            "#a5140d" if i % 2 else "#8c1009",
            3.6,
        )
        for i, a in enumerate((-8, 30, 320, 358))
    )
    b += strahl(60, 6, 195, 190, 10, 78, "#fff6c8", 0.42) + strahl(330, 6, 195, 190, 10, 78, "#fff6c8", 0.42)
    b += r(-4, 200, 398, 60, "#7a4a21", 0, 4) + L("M0 218H390", 3, "#5a3414")
    b += paula(184, 214, 1.06, 5, mund="offen", arme=("huefte", "hoch"), haelt=("", pokal283(4, -6, 1)))
    b += "".join(L(d, 4.4, GOLD) for d in ("M222 34L212 24M216 56H202M288 34L298 24M294 56H308",))
    rng = random.Random(6)
    koepfe = (
        (24, 38, "#26313a"),
        (78, 32, "#1c262b"),
        (132, 36, "#26313a"),
        (250, 34, "#1c262b"),
        (306, 37, "#26313a"),
        (360, 33, "#1c262b"),
    )
    b += "".join(
        ci(x, 252, q, f, 3.4)
        + (
            ci(x - 15, 222, 9, f, 3.4) + ci(x + 15, 222, 9, f, 3.4)
            if i % 2 == 0
            else P(f"M{x - 8} 226L{x} 206L{x + 8} 226Z", f, 3.4)
        )
        for i, (x, q, f) in enumerate(koepfe)
    )
    return b + "".join(
        ci(rng.uniform(70, 320), rng.uniform(14, 150), 3.4, rng.choice([GOLD, "#6fc0e6", "#8fd06a", "#f9a9ba"]), 0)
        for _ in range(26)
    )


# ================= Übersicht: der See mit vierzehn Seerosenblättern =================
def see_(b, h, land, leinw, saat=3):
    """land: so hoch beginnt das Wasser. leinw: (x, y, Breite, Höhe) der Kinoleinwand auf dem Floß"""
    rng = random.Random(saat)
    o = r(0, 0, b, h, "#cfeefc", 0, 0) + ci(b * 0.07, land * 0.3, 30, "#ffe14d", 0)
    o += "".join(
        Gr(
            f"translate({x} {y}) scale({k})",
            P("M-60 20Q-82 18-78-2T-46-18Q-36-44-6-38T34-22Q64-30 70-6T48 20Z", "#fff", 0),
        )
        for x, y, k in ((b * 0.2, land * 0.22, 0.6), (b * 0.5, land * 0.15, 0.5))
    )
    for i in range(int(b / 34) + 2):
        o += ci(
            round(i * 34 + rng.uniform(-8, 8)),
            round(land - 44 + rng.uniform(-10, 6)),
            round(rng.uniform(22, 32)),
            rng.choice(["#5f9f55", "#6fae60", "#4f8e4a", "#77b468"]),
            3.4,
        )
    o += P(
        f"M{b * 0.28} {land}C{b * 0.34} {land - 74} {b * 0.5} {land - 74} {b * 0.57} {land}Z", "#7fbf62", 4
    ) + monopteros(b * 0.425, land - 54, 0.5 if b > 600 else 0.42)
    o += r(-6, land - 18, b + 12, 40, "#8cc873", 0, 4)
    o += P(
        f"M-6 {land + 6}C{b * 0.2} {land - 6} {b * 0.4} {land + 12} {b * 0.6} {land + 2}S{b * 0.9} {land - 4} {b + 6} {land + 6}V{h + 8}H-6Z",
        WASSER,
        4.4,
    )
    o += f'<path d="M-6 {land + (h - land) * 0.55}H{b + 6}V{h + 6}H-6Z" fill="{WASSER_D}" opacity=".28"/>'
    for _ in range(int(b * (h - land) / 9000)):
        x, y = rng.uniform(10, b - 60), rng.uniform(land + 24, h - 12)
        o += L(f"M{x:.0f} {y:.0f}h{rng.uniform(18, 44):.0f}", 3.4, WASSER_H)
    # Bootshaus der Tümpelstudios
    x = b * 0.035
    o += Gr(
        f"translate({x:.0f} {land + 22}) scale({0.94 if b > 600 else 0.62})",
        r(0, -92, 170, 78, "#b5763a", 3, 4.6)
        + "".join(L(f"M{a} -90V-16", 2.6, "#8a5424") for a in range(20, 170, 22))
        + P("M-16 -88L22 -140H148L186 -88Z", "#a5140d", 5)
        + r(14, -128, 142, 28, "#fff8d8", 4, 4)
        + txt(85, -107.500, "TÜMPELSTUDIOS", 15.5)
        + r(58, -64, 48, 50, "#3b2415", 3, 4)
        + "".join(L(f"M{a} -14V10", 8) for a in (10, 62, 112, 160))
        + r(-10, -18, 190, 10, "#c98a4b", 2, 4),
    )
    # Leinwand auf dem Floß
    lx, ly, lb, lh = leinw
    o += "".join(
        L(f"M{a} {ly + lh - 6}V{ly + lh + 36}", 15) + L(f"M{a} {ly + lh - 6}V{ly + lh + 36}", 7, "#8a5a33")
        for a in (lx + 26, lx + lb - 26)
    )
    o += r(lx - 18, ly + lh + 30, lb + 36, 20, "#c98a4b", 5, 5) + "".join(
        L(f"M{lx + i * lb / 7:.0f} {ly + lh + 32}v16", 3, "#8a5424") for i in range(8)
    )
    o += (
        r(lx - 12, ly - 12, lb + 24, lh + 24, "#1c262b", 8, 5)
        + "".join(
            ci(lx - 3 + i * (lb + 6) / 14, ly - 3, 3.4, GOLD, 0)
            + ci(lx - 3 + i * (lb + 6) / 14, ly + lh + 3, 3.4, GOLD, 0)
            for i in range(15)
        )
        + r(lx, ly, lb, lh, "#fff", 3, 4)
    )
    for a, y, k, s in (
        (-4, h - 6, 1.5, 3),
        (b - 8, h - 4, 1.5, 8),
        (b * 0.018, land + (h - land) * 0.42, 1.1, 5),
        (b * 0.985, land + (h - land) * 0.5, 1.1, 12),
    ):
        o += rohrkolben(a, y, k, 6, s)
    return o


@teil("see", 1000, 590)
def _():
    return see_(1000, 590, 168, (664, 34, 288, 162))


@teil("see-hoch", 500, 800)
def _():
    return see_(500, 800, 150, (176, 70, 288, 162))


def blatt283(da):
    # Die Kerbe endet über der Mitte, denn dort steht die Nummer der Stunde
    o = P(
        "M107 20C158 21 190 42 190 66C190 94 150 112 100 112C50 112 10 94 10 66C10 42 44 21 91 20L99 42Z",
        "#58a548" if da else "#7fb89a",
        5,
    )
    o += "".join(
        L(f"M100 46L{x} {y}", 2.8, "#2f6b28" if da else "#4f8a6c")
        for x, y in ((30, 48), (24, 78), (62, 100), (104, 104), (146, 98), (176, 78), (170, 48), (134, 30))
    )
    return o + (teichrose(168, 104, 0.9) if da else "")


@teil("blatt", 200, 124)
def _():
    return blatt283(False)


@teil("blatt-da", 200, 124)
def _():
    return blatt283(True)


def sache(n):
    return teil(f"ding-{n}", 120, 120)


@sache(1)
def _():
    return klappe(60, 82, 1, 18, "1", "1", -3)


@sache(2)
def _():
    return stativ(56, 116, 52) + kamera(54, 52, 1)


@sache(3)
def _():
    return L("M60 114V66", 10) + L("M60 114V66", 4, "#8fa3b0") + puschel(60, 48, 1, -10)


@sache(4)
def _():
    return chips(50, 66, 1.3, -6) + "".join(ell(a, b, 7, 5, "#f7c65a", 3) for a, b in ((92, 98), (104, 84), (88, 78)))


@sache(5)
def _():
    return (
        filmstreifen(4, 74, 2, 0.84, -10, felder=["#8fd06a", "#cfeefc"])
        + filmstreifen(66, 64, 2, 0.84, 12, felder=["#f9a9ba", GOLD])
        + Gr("translate(60 84) scale(.98)", schere(36))
    )


@sache(6)
def _():
    i = (
        r(0, 0, 50, 46, "#cfeefc", 3, 0)
        + f'<path d="M0 30Q25 20 50 30V46H0Z" fill="#8fd06a"/>'
        + spur(4, 54, [(18, "#8fd06a"), (22, "#f9a9ba")], 11)
        + spur(4, 70, [(42, "#3fae8a")], 7)
        + L("M24 50V82", 3, "#fff")
    )
    return phone(35, 12, 50, 96, i, 4)


@sache(7)
def _():
    return (
        r(10, 46, 100, 62, "#b5652b", 8, 5)
        + L("M42 46C42 26 78 26 78 46", 7)
        + r(20, 46, 11, 62, "#d98a4a", 0, 3.4)
        + r(89, 46, 11, 62, "#d98a4a", 0, 3.4)
        + r(39, 64, 42, 25, GOLD, 4, 4)
        + txt(60, 82, "MP4", 15)
    )


@sache(8)
def _():
    return (
        L("M60 70V116", 10)
        + L("M60 70V116", 4, "#c98a4b")
        + P("M44 6H76L98 28V60L76 82H44L22 60V28Z", "#d3261b", 5)
        + txt(60, 60, "©", 46, "#fff")
    )


@sache(9)
def _():
    return Gr(
        "translate(68 62) scale(1.5)",
        ci(0, 0, 21, GOLD, 4)
        + P("M-19 -6L-38 -18V18L-19 8Z", GOLD, 3.8)
        + L("M-8 3Q0 -10 8 3M-6 8L-5 16M6 8L5 16", 2.8, "#8a5a00")
        + ci(11, -6, 3, TINTE, 0),
    )


@sache(10)
def _():
    return skizze(14, 16, 78, 60, "totale", -7) + skizze(32, 48, 78, 60, "nah", 6)


@sache(11)
def _():
    return Gr("translate(46 66) rotate(-14) scale(1.5)", flueste(0, 0))


@sache(12)
def _():
    return Gr("translate(60 62)", goldkugel(0, 0, 2.3)) + L(
        "M18 26L10 16M12 58H0M102 26L110 16M108 58H120", 4.6, "#e0a100"
    )


@sache(13)
def _():
    o = (
        P("M-40 -116C-44 -150 -24 -164 0 -164C24 -164 44 -150 40 -116C30 -104 -30 -104 -40 -116Z", KOSTUEM, 5)
        + ell(0, -126, 27, 17, "#33591d", 4)
        + "".join(ci(s * 21, -164, 12, "#fff", 4.6) + ci(s * 21, -162, 5, TINTE, 0) for s in (-1, 1))
    )
    return Gr("translate(60 194) scale(1.02)", o)


@sache(14)
def _():
    return Gr("translate(60 88) scale(1.5)", teichrose(0, 0, 1, GOLD, False, "#fff6c8")) + r(
        36, 90, 48, 20, "#7a4a21", 4, 5
    )


@teil("paula-see-1", 170, 130)
def _():
    return (
        Gr(
            "translate(92 76) scale(.92)",
            P("M-30 12C-58 -6 -62 24 -84 8C-78 34 -52 36 -26 26Z", PAULA_D[1], 4.6) + quappe(1),
        )
        + f'<path d="M20 96Q50 86 92 94T166 92V112Q130 120 92 116T20 114Z" fill="{WASSER}" opacity=".72"/>'
        + L("M14 104Q50 92 92 102T166 98", 3.6, "#fff")
    )


@teil("paula-see-2", 170, 130)
def _():
    return (
        Gr(
            "translate(92 72) scale(.92)",
            P("M-30 12C-54 -2 -58 22 -78 10C-72 32 -50 34 -26 26Z", PAULA_D[2], 4.6)
            + "".join(
                Gr(
                    f"translate({s * 30} 26) scale({s} 1)",
                    L("M0 0C18 2 24 16 12 24", 14, TINTE) + L("M0 0C18 2 24 16 12 24", 6.5, PAULA[2]),
                )
                for s in (-1, 1)
            )
            + quappe(2),
        )
        + f'<path d="M20 98Q50 88 92 96T166 94V114Q130 122 92 118T20 116Z" fill="{WASSER}" opacity=".72"/>'
        + L("M14 106Q50 94 92 104T166 100", 3.6, "#fff")
    )


@teil("paula-see-3", 170, 130)
def _():
    o = (
        P("M-30 14C-50 2 -56 22 -70 12C-66 30 -48 34 -26 26Z", PAULA_D[3], 4.6)
        + "".join(
            Gr(
                f"translate({s * 30} 26) scale({s} 1)",
                L("M0 0C18 2 24 16 12 24", 14, TINTE) + L("M0 0C18 2 24 16 12 24", 6.5, PAULA[3]),
            )
            for s in (-1, 1)
        )
        + quappe(3, mund="offen")
    )
    o += "".join(
        Gr(
            f"translate({s * 36} 8) scale({s} 1)",
            L("M0 0C14 2 26 -10 24 -26", 15, TINTE)
            + L("M0 0C14 2 26 -10 24 -26", 7.5, PAULA[3])
            + ci(24, -28, 7.5, PAULA[3], 3.8),
        )
        for s in (-1, 1)
    )
    return (
        Gr("translate(88 72) scale(.92)", o)
        + f'<path d="M16 98Q50 88 92 96T166 94V114Q130 122 92 118T16 116Z" fill="{WASSER}" opacity=".72"/>'
        + L("M12 106Q50 94 92 104T166 100", 3.6, "#fff")
    )


@teil("paula-see-4", 170, 170)
def _():
    return paula(85, 160, 1.1, 4)


@teil("paula-see-5", 170, 190)
def _():
    return paula(85, 182, 0.96, 5, mund="offen", arme=("huefte", "winkt"))


# ================= Bilder in den Stunden =================
def mappe283(auf):
    o = P("M14 30H60L70 42H142V112H14Z", "#d9a21b", 5)
    if auf:
        o += skizze(34, 20, 56, 42, "totale", -6) + skizze(74, 24, 56, 42, "nah", 7)
        o += P("M4 58H152L140 116H18Z", GOLD, 5)
    else:
        o += P("M14 46H142V112H14Z", GOLD, 5)
    return (
        o
        + Gr("translate(50 78)", filmstreifen(-16, -8, 3, 0.6, 0, felder=["#8fd06a", "#cfeefc", "#f9a9ba"]))
        + ("" if auf else ci(126, 32, 19, "#3aa01e", 4.6) + L("M126 22V42M116 32H136", 6, "#fff"))
    )


@teil("mappe-auf", 160, 126)
def _():
    return mappe283(True)


@teil("mappe-neu", 160, 126)
def _():
    return mappe283(False)


@teil("angeln", 250, 250)
def _():
    o = (
        r(0, 0, 250, 250, "#cfeefc", 0, 0)
        + P("M-5 92C60 82 170 96 256 86V112H-5Z", "#8cc873", 3)
        + monopteros(54, 84, 0.3)
    )
    o += r(-5, 106, 260, 150, WASSER, 0, 4) + "".join(
        L(f"M{a} {c}h{d}", 3.4, WASSER_H) for a, c, d in ((14, 128, 30), (200, 132, 30), (20, 214, 26), (150, 226, 34))
    )
    o += P("M24 168H176C170 198 156 206 140 206H58C40 206 28 192 24 168Z", "#a8743f", 5) + L(
        "M30 182H170", 3, "#6e4620"
    )
    o += (
        L("M132 128C160 96 184 78 204 70", 7)
        + L("M132 128C160 96 184 78 204 70", 2.6, "#c98a4b")
        + L("M204 70C210 106 210 150 208 182", 2.4)
        + gluehbirne(208, 204, 0.56, True, 8)
    )
    return o + paula(98, 188, 0.96, 3, blick=(1, 0.5), mund="offen", schild_="")


def qr283(adresse):
    import cv2

    m = cv2.QRCodeEncoder.create().encode(adresse)
    n = m.shape[0]
    punkte = "".join(f"M{x} {y}h1v1h-1z" for y in range(n) for x in range(n) if m[y][x] < 128)
    return f'<svg x="0" y="0" width="200" height="200" viewBox="-2 -2 {n + 4} {n + 4}" shape-rendering="crispEdges"><path d="M-2 -2h{n + 4}v{n + 4}h-{n + 4}z" fill="#fff"/><path d="{punkte}" fill="#000"/></svg>'


@teil("qr-drehmaterial", 200, 200)
def _():
    return qr283("https://www.herrberglehner.de/drehmaterial.html")


@teil("qr-klappe", 200, 200)
def _():
    return qr283("https://www.herrberglehner.de/filmstudio.html#klappe")


for _i, _w in enumerate(("totale", "nah", "zwei", "vogel", "kugel", "frosch")):
    teil(f"skizze-{_w}", 240, 135)(
        lambda w=_w: r(0, 0, 240, 135, "#fff", 0, 0)
        + skizze(3, 3, 234, 129, w)
        .replace('stroke-width="2.2"', 'stroke-width="3.6"')
        .replace('stroke-width="2.4"', 'stroke-width="3.8"')
        .replace('stroke-width="2"', 'stroke-width="3.4"')
    )


# ---------- Sechs Tipps für die Kamera im Handy, je 200 mal 140 ----------
def tipp(name):
    return teil("tipp-" + name, 200, 140)


def hakenrund(x, y, ja=True):
    return ci(x, y, 14, "#2c8217" if ja else "#c52d18", 3.6) + L(
        f"M{x - 6} {y}l4.500 5l8 -9" if ja else f"M{x - 5} {y - 5}l10 10M{x + 5} {y - 5}l-10 10", 4.4, "#fff"
    )


MOTIV = f'<path d="M0 34Q40 24 84 34V52H0Z" fill="#8fd06a"/>'


@tipp("quer")
def _():
    o = phone(
        62,
        50,
        84,
        52,
        r(0, 0, 84, 52, "#cfeefc", 3, 0) + MOTIV + Gr("translate(44 48) scale(.25)", axel(0, 0, 1, schal=True)),
    )
    o += phone(12, 42, 30, 62, r(0, 0, 30, 62, "#8fa3b0", 3, 0)) + hakenrund(28, 24, False) + hakenrund(104, 24)
    return o + L("M168 36C190 50 190 92 170 108", 5, BLAU) + P("M164 98L166 118L182 106Z", BLAU, 2)


@tipp("putzen")
def _():
    o = (
        phone(44, 34, 104, 62, r(0, 0, 104, 62, "#39474f", 3, 0))
        + ci(70, 64, 17, "#1c262b", 4.4)
        + ci(70, 64, 9, "#6fc0e6", 3)
        + ci(67, 61, 3, "#fff", 0)
    )
    o += P(
        "M92 44C112 30 142 36 150 54C160 70 140 88 124 82C108 90 86 78 88 64C80 56 84 46 92 44Z", "#f7a8c4", 4.6
    ) + L("M104 52C112 50 120 52 126 58M102 66C110 64 120 66 128 72", 3, "#c9577f")
    return o + L("M52 24L46 12M70 20V6M88 24L94 12", 4.4, "#e0a100")


@tipp("stuetzen")
def _():
    o = (
        L("M10 112H190", 7)
        + r(22, 74, 60, 14, ROT, 2, 4)
        + r(18, 88, 68, 12, BLAU, 2, 4)
        + r(24, 100, 56, 12, GRUEN, 2, 4)
    )
    o += phone(30, 30, 46, 30, r(0, 0, 46, 30, "#cfeefc", 2, 0), 0, 0.96) + hakenrund(100, 46)
    o += (
        Gr("translate(150 64) rotate(-14)", phone(-22, -14, 44, 28, r(0, 0, 44, 28, "#cfeefc", 2, 0)))
        + L("M112 48C108 58 112 70 108 80M192 42C188 54 194 64 188 78", 3.6, "#8fa3b0")
        + hakenrund(150, 104, False)
    )
    return o


@tipp("ran")
def _():
    o = phone(118, 46, 66, 42, r(0, 0, 66, 42, "#cfeefc", 2, 0))
    o += Gr("translate(50 122) scale(.52)", axel(0, 0, 1, blick=(1, 0)))
    o += (
        L("M172 112H100", 6, BLAU)
        + P("M104 102L86 112L104 122Z", BLAU, 2)
        + ci(151, 67, 13, "none", 4.4)
        + L("M160 77L170 88M146 67H156M151 62V72", 4.4)
    )
    return o + L("M128 46L176 90", 6, "#c52d18")


@tipp("licht")
def _():
    o = ci(30, 30, 16, "#ffe14d", 4) + L("M30 4V-2M54 30H64M48 12L56 4M12 48L4 56M48 48L58 58", 4.4, "#e0a100")
    o += phone(18, 76, 46, 30, r(0, 0, 46, 30, "#cfeefc", 2, 0)) + strahl(64, 52, 142, 84, 8, 40)
    return o + Gr("translate(146 130) scale(.56)", axel(0, 0, 1, blick=(-1, 0), spiegel=True))


@tipp("drei")
def _():
    o = (
        r(10, 66, 180, 34, "#1c262b", 5, 4.6)
        + r(16, 72, 32, 22, "#8fa3b0", 2, 0)
        + r(50, 72, 100, 22, "#8fd06a", 2, 0)
        + r(152, 72, 32, 22, "#8fa3b0", 2, 0)
    )
    o += txt(32, 89, "3 s", 14, "#1c262b") + txt(168, 89, "3 s", 14, "#1c262b") + txt(100, 89, "Spiel", 15, "#1c262b")
    o += (
        P("M18 52H46L32 62ZM154 52H182L168 62Z", ROT, 2)
        + ci(32, 36, 8, "#ff3b2e", 3.6)
        + r(160, 28, 16, 16, "#39474f", 2, 3.6)
    )
    return o + txt(100, 126, "Vorlauf und Nachlauf", 14)


# ---------- Vom Schall zur Zahl ----------
@teil("mikro-weg", 760, 210)
def _():
    o = Gr("translate(74 226) scale(.96)", paula(0, 0, 1, 2, mund="offen", schild_=""))
    o += "".join(
        f'<path d="M{138 + i * 17} {92 - i * 9}A{34 + i * 14} {34 + i * 14} 0 0 1 {138 + i * 17} {142 + i * 9}" fill="none" stroke="{BLAU}" stroke-width="5"/>'
        for i in range(3)
    )
    # Mikrofon aufgeschnitten: Membran, Spule
    o += (
        r(216, 66, 130, 102, "#e6eef2", 46, 5)
        + L("M244 78C254 100 254 134 244 156", 7, ROT)
        + L("M256 117H282", 5)
        + r(282, 94, 34, 46, "#c9d6de", 5, 4.4)
        + "".join(L(f"M{286 + i * 6} 96V138", 3.4, "#c9772a") for i in range(5))
    )
    o += L("M346 117H400", 9) + L("M346 117H400", 3.6, "#8fa3b0")
    # Kurve
    k_ = "M414 117" + "".join(
        f"L{414 + i * 3} {117 - 40 * math.sin(i * 0.31) * math.exp(-(((i - 26) / 17) ** 2)):.1f}" for i in range(1, 54)
    )
    o += r(404, 62, 176, 110, "#fff", 8, 4.6) + L("M410 117H574", 2.4, "#b9c3c8") + L(k_, 4.4, BLAU)
    o += L("M590 117H620", 6) + P("M616 106L634 117L616 128Z", TINTE, 2) + r(642, 62, 108, 110, "#1c262b", 8, 4.6)
    o += "".join(
        txt(696, 86 + i * 22, z, 16, "#8ff0a8") for i, z in enumerate(("0  12  31", "38  22  4", "-17  -33", "-29  -8"))
    )
    return o + txt(281, 48, "Membran und Spule", 16) + txt(492, 48, "Spannung", 16) + txt(696, 48, "Zahlen", 16)


@teil("welle-lesen", 860, 300)
def _():
    """Wellenform mit vier Stellen, die man erkennen soll"""
    rng = random.Random(5)
    X = lambda t: 20 + t * 820
    o = r(6, 50, 848, 180, "#fff", 9, 5) + L("M12 140H848", 2.4, "#b9c3c8")
    teile_ = (
        (0, 0.16, 2, BLAU),
        (0.16, 0.34, 44, BLAU),
        (0.34, 0.42, 3, BLAU),
        (0.42, 0.56, 16, BLAU),
        (0.56, 0.62, 3, BLAU),
        (0.62, 0.80, 120, ROT),
        (0.80, 0.86, 3, BLAU),
        (0.86, 0.89, 62, "#8a4fc4"),
        (0.89, 1, 2, BLAU),
    )
    for a, b, h, f in teile_:
        n = int((b - a) * 200)
        for i in range(n):
            huelle = math.sin(math.pi * (i + 0.5) / n) ** 0.4 if h > 5 else 1
            z = min(78, h * huelle * rng.uniform(0.45, 1.15) + 1)
            x = X(a + (b - a) * (i + 0.5) / n)
            o += f'<path d="M{x:.1f} {140 - z:.1f}V{140 + z:.1f}" stroke="{f}" stroke-width="2.9"/>'
    for t, name, oben in (
        (0.08, "Stille", 0),
        (0.25, "gut gesprochen", 1),
        (0.49, "zu leise", 0),
        (0.71, "übersteuert", 1),
        (0.875, "Knall", 0),
    ):
        o += (
            (txt(X(t), 32, name, 21) + L(f"M{X(t)} 40V54", 4))
            if oben
            else (txt(X(t), 276, name, 21) + L(f"M{X(t)} 228V250", 4))
        )
    return o


# ---------- Schnitt-App auf dem Handy, eigene schematische Zeichnung ----------
@teil("schnittapp", 420, 700)
def _():
    o = r(6, 6, 408, 688, "#1c262b", 34, 6) + r(20, 24, 380, 652, "#22303a", 18, 0)
    w_ = "#fff"
    o += (
        L("M40 46L56 62M56 46L40 62", 5, w_)
        + r(246, 40, 78, 30, "#3b4c58", 8, 0)
        + txt(285, 61, "1080p", 17, w_)
        + r(338, 38, 48, 34, "#1aa3c9", 9, 0)
        + L("M362 64V46M354 53L362 45L370 53", 5, w_)
    )
    # Vorschau
    o += f'<svg x="20" y="88" width="380" height="214" viewBox="0 0 390 220" preserveAspectRatio="xMidYMid slice">{ufer(y=166)}{brunnen283(262, 196, 0.72)}{axel(130, 212, 0.62, kostuem=True, mund="offen")}</svg>'
    o += (
        txt(52, 334, "0:04", 17, w_)
        + P("M200 318L224 331L200 344Z", w_, 0)
        + L("M322 322L312 331L322 340M313 331H326C340 331 340 346 328 346", 4, w_)
        + L("M366 322L376 331L366 340M375 331H362C348 331 348 346 360 346", 4, "#7b8d99")
    )
    # Zeitleiste
    o += "".join(txt(60 + i * 84, 378, f"{i * 2}s", 13, "#9fb2bd") for i in range(5))
    x = 36
    for b, f in ((92, "#8fd06a"), (70, GOLD), (104, "#f9a9ba")):
        o += r(x, 392, b, 56, f, 6, 3.4)
        x += b + 4
    o += "".join(r(a, 408, 24, 24, "#fff", 5, 3.4) + L(f"M{a + 12} 413V427", 3) for a in (118, 192))
    o += r(330, 396, 50, 48, "#fff", 10, 3.4) + L("M355 408V432M343 420H367", 6)
    o += (
        r(36, 460, 236, 34, "#3fae8a", 6, 3.4)
        + txt(150, 483, "Musik", 16, "#0c2f26")
        + L("M150 372V520", 4, w_)
        + ci(150, 374, 6, w_, 0)
    )
    # Werkzeugleiste unten
    zeichen = {
        "Bearbeiten": ci(-9, 8, 6, "none", 3.6, w_)
        + ci(9, 8, 6, "none", 3.6, w_)
        + L("M-5 4L10 -16M5 4L-10 -16", 3.6, w_),
        "Audio": L("M-6 10V-14L10 -18V6", 4, w_) + ci(-11, 10, 6, w_, 0) + ci(5, 6, 6, w_, 0),
        "Text": L("M-13 -15H13M0 -15V12", 5, w_),
        "Overlay": r(-15, -15, 22, 18, "none", 3, 3.6, w_) + r(-5, -6, 20, 17, "#22303a", 3, 3.6, w_),
        "Format": r(-16, -10, 32, 19, "none", 3, 3.6, w_) + L("M-8 -17H8M-8 16H8", 3.6, w_),
    }
    for i, (n, z) in enumerate(zeichen.items()):
        o += Gr(f"translate({58 + i * 76} 592)", z) + txt(58 + i * 76, 634, n, 14.5, w_)
    return o + L("M20 548H400", 3, "#3b4c58") + r(160, 662, 100, 6, "#7b8d99", 3, 0)


@teil("brotzeitdose", 640, 352)
def _():
    """MP4 ist nur die Dose. Drinnen: Bild, Ton und ein Zettel"""
    o = P("M30 120H610L590 300C588 312 578 318 566 318H74C62 318 52 312 50 300Z", "#8fc3dc", 5.4) + P(
        "M18 96H622V126H18Z", "#6fa9c6", 5.4
    )
    o += P("M330 126V316M470 126V316", "none", 5)
    # Bildspur: Breze aus Filmstreifen
    o += (
        filmstreifen(
            74, 158, 7, 1.08, 0, felder=["#8fd06a", "#a3d884", "#b6e09c", GOLD, "#ffdf66", "#f9a9ba", "#fbc2ce"]
        )
        + txt(190, 236, "Bild", 27)
        + txt(190, 268, "gepackt mit H.264", 18)
    )
    o += (
        "".join(
            L(f"M{352 + i * 12} {178 - h}V{178 + h}", 6, "#0f6f94")
            for i, h in enumerate((5, 14, 24, 12, 20, 28, 10, 18, 7))
        )
        + txt(400, 236, "Ton", 27)
        + txt(400, 268, "mit AAC", 18)
    )
    o += (
        r(
            490,
            146,
            92,
            62,
            "#fff8d8",
            3,
            4,
        )
        + "".join(L(f"M502 {162 + i * 14}H{566 - i * 12}", 3.4, "#8fa3b0") for i in range(3))
        + txt(530, 236, "Zettel", 25)
        + txt(530, 268, "Länge, Datum", 15.5)
    )
    o += Gr(
        "rotate(-9 320 70)",
        P("M18 92H622V58C622 46 612 40 600 40H40C28 40 18 46 18 58Z", "#bfe0ee", 5.4)
        + r(266, 50, 108, 34, GOLD, 5, 4.4)
        + txt(320, 76, ".MP4", 25),
    )
    return Gr("translate(0 26)", o)


# ---------- Gutes und schlechtes Licht ----------
def lichtbild(gut):
    b = r(0, 0, 240, 150, "#f0e2c8", 0, 0) + r(-4, 124, 248, 30, "#b98b58", 0, 3.4)
    fx = r(70, 10, 100, 82, "#fffbe0" if not gut else "#cfeefc", 3, 4.6) + L("M120 10V92M70 50H170", 4)
    if gut:
        return (
            b
            + Gr("translate(112 0) scale(.72)", fx)
            + axel(86, 148, 0.62, blick=(-1, 0))
            + lampe283(214, 148, 0.5, 130, 172)
            + strahl(200, 64, 96, 78, 6, 40)
        )
    return (
        b
        + fx
        + f'<path d="M70 10H170V92H70Z" fill="#fff" opacity=".6"/>'
        + f'<g style="filter:brightness(.22)">{axel(120, 148, 0.62)}</g>'
    )


@teil("licht-gut", 240, 150)
def _():
    return lichtbild(True)


@teil("licht-schlecht", 240, 150)
def _():
    return lichtbild(False)


# ---------- Anschlussfehler: zwei Bilder derselben Szene, sechs Dinge stimmen nicht ----------
def anschluss(neu):
    """Was sich ändert, steht mit seiner Stelle in Maßen dieser Zeichnung (390 mal 251) in modul-2-8-3-projekt.js"""
    b = (
        r(0, 0, 390, 251, "#8c6fb0", 0, 0)
        + r(-4, 176, 398, 80, "#d9b384", 0, 4)
        + L("M60 176L20 251M150 176L130 251M240 176L260 251M330 176L370 251", 3, "#b98b58")
    )
    # Fenster: Sonne oder Mond
    b += (
        P("M28 112V62C28 42 76 42 76 62V112Z", "#cfeefc" if not neu else "#2e4a6b", 4.6)
        + (ci(62, 66, 9, "#ffe14d", 0) if not neu else ci(62, 66, 9, "#fff3c4", 0) + ci(58, 63, 8, "#2e4a6b", 0))
        + L("M52 48V112M28 82H76", 3.4)
    )
    # Bild an der Wand: gerade oder schief
    b += Gr(
        f"translate(128 66) rotate({0 if not neu else 13})",
        r(-24, -20, 48, 40, "#f6efc2", 2, 4.6) + Gr("translate(0 16) scale(.17)", frosch(PAULA[5], PAULA_D[5])),
    )
    # Kerze: lang oder kurz
    h = 34 if not neu else 15
    b += (
        r(108, 156, 190, 13, "#a8743f", 3, 4.6)
        + L("M122 169V226M284 169V226", 11)
        + L("M122 169V226M284 169V226", 4, "#a8743f")
    )
    b += (
        r(190, 148, 24, 9, "#c9d6de", 2, 3.6)
        + r(197, 148 - h, 10, h, "#fff", 2, 3.6)
        + P(
            f"M202 {144 - h}C196 {138 - h} 200 {132 - h} 202 {128 - h}C204 {132 - h} 208 {138 - h} 202 {144 - h}Z",
            "#ff9d2e",
            2.6,
        )
    )
    # Becher voll oder umgekippt
    b += Gr(
        "translate(168 156)" if not neu else "translate(156 147) rotate(90)",
        P("M-9 -24H9C9 -12 5 -8 0 -8C-5 -8 -9 -12 -9 -24ZM0 -8V0M-8 0H8", GOLD, 3.8),
    )
    b += ell(252, 155, 24, 6, GOLD, 3.8) + ("" if neu else goldkugel(252, 142, 0.62))
    b += axel(64, 246, 0.8, ("ab", "zeigt"), kostuem=True, blick=(1, 0)) + grazia(330, 246, 0.8, "ab", spiegel=True)
    return (
        b
        if not neu
        else b
        + P("M44 246V240", "none", 0)
        + Gr(
            "translate(64 246) scale(.8)",
            P("M-29 -98C-12 -88 12 -88 29 -98V-86C12 -75 -12 -75 -29 -86Z", ROT, 4.2)
            + P("M8 -84L22 -58L9 -56L1 -80Z", ROT, 4),
        )
    )


@teil("anschluss-1", 390, 251)
def _():
    return anschluss(False)


@teil("anschluss-2", 390, 251)
def _():
    return anschluss(True)


# ---------- Robs Beute, alle 120 mal 120 ----------
def beute(name):
    return teil("beute-" + name, 120, 120)


def scheibe(t, f="#dfe8ed", farbe=TINTE):
    return (
        ci(60, 60, 50, f, 5)
        + ci(60, 60, 13, "#fff", 4)
        + '<path d="M24 44A40 40 0 0 1 48 22" stroke="#fff" stroke-width="7" fill="none"/>'
        + txt(60, 98, t, 15, farbe)
    )


def notenbild(x, y, k=1, f=TINTE):
    return Gr(
        f"translate({x} {y}) scale({k})",
        L("M-12 16V-20L16 -26V10", 6, f) + ell(-19, 17, 9, 7, f, 0) + ell(9, 11, 9, 7, f, 0),
    )


@beute("hit")
def _():
    return scheibe("HIT", "#f9a9ba") + P("M60 14L65 26L78 27L68 35L71 48L60 41L49 48L52 35L42 27L55 26Z", GOLD, 3)


@beute("seerose")
def _():
    return r(14, 14, 92, 92, "#dff1d4", 12, 5) + notenbild(54, 62, 1.1) + teichrose(86, 98, 0.62)


@beute("selbst")
def _():
    return Gr(
        "translate(46 54) rotate(-20)",
        r(-15, -34, 30, 46, "#c9d6de", 14, 5)
        + L("M-13 -20H13M-13 -10H13", 3)
        + L("M0 12V46", 9)
        + L("M0 12V46", 3.4, "#8fa3b0"),
    ) + Gr("translate(84 110) scale(.44)", quappe(3, mund="offen"))


@beute("mozart")
def _():
    o = r(16, 10, 88, 100, "#fff8d8", 3, 5) + "".join(
        L(f"M26 {34 + i * 7}H94M26 {74 + i * 7}H94", 2, "#8a7a4a") for i in range(4)
    )
    return o + notenbild(54, 44, 0.66) + notenbild(74, 84, 0.66) + txt(60, 26, "Mozart", 13)


@beute("aufnahme")
def _():
    return scheibe("2019", "#ffe98a") + notenbild(62, 34, 0.5)


@beute("serie")
def _():
    return (
        r(8, 20, 104, 70, "#39474f", 8, 5)
        + r(16, 28, 88, 54, "#8c6fb0", 3, 0)
        + P("M50 40L76 55L50 70Z", "#fff", 4)
        + L("M60 90V104M36 106H84", 7)
    )


@beute("ccby")
def _():
    return (
        r(10, 16, 100, 76, "#c98a4b", 3, 5)
        + r(20, 26, 80, 56, "#cfeefc", 2, 3)
        + P("M20 82V66Q44 48 62 62T100 58V82Z", "#8fd06a", 0)
        + ci(82, 40, 7, "#ffe14d", 0)
        + r(20, 26, 80, 56, "none", 2, 3)
        + r(22, 84, 76, 24, "#fff", 5, 4)
        + txt(60, 102, "CC BY", 16)
    )


@beute("ccnc")
def _():
    return (
        r(14, 14, 92, 92, "#f9d3cf", 12, 5)
        + notenbild(56, 50, 0.96)
        + r(18, 82, 84, 24, "#fff", 5, 4)
        + txt(60, 100, "CC BY-ND", 14.5)
    )


@beute("cc0")
def _():
    return (
        r(14, 14, 92, 92, "#cfeefc", 12, 5)
        + Gr(
            "translate(60 48) scale(.9)",
            P("M-34 10C-44 10 -44 -6 -32 -8C-30 -24 -8 -28 0 -16C10 -26 30 -18 28 -4C40 -4 40 10 30 10Z", "#fff", 4.4)
            + L("M-18 18L-22 28M0 18L-4 28M18 18L14 28", 4.4, BLAU),
        )
        + r(30, 82, 60, 24, "#fff", 5, 4)
        + txt(60, 100, "CC0", 16)
    )


@beute("foto")
def _():
    return (
        r(16, 12, 88, 96, "#fff", 4, 5)
        + r(24, 20, 72, 58, "#cfeefc", 2, 3)
        + Gr("translate(60 84) scale(.33)", rike(0, 0, 1))
        + r(24, 78, 72, 2, "#fff", 0, 0)
        + txt(60, 98, "Rike", 15)
    )


@beute("logo")
def _():
    return P("M60 8L104 32V78L60 112L16 78V32Z", "#e2452b", 5) + txt(60, 74, "R", 46, "#fff") + txt(94, 24, "®", 20)


@beute("meme")
def _():
    return (
        r(12, 12, 96, 96, "#fff", 4, 5)
        + Gr("translate(58 100) scale(.44)", gerd(0, 0, 1, "zu", tuete=False))
        + r(18, 18, 84, 20, "#1c262b", 2, 0)
        + txt(60, 33, "STÖR ICH?", 13.5, "#fff")
    )


# ================= Ausgabe =================
KOEPFE = {
    # Zeichnung, linker Rand, oberer Rand, Breite
    "paula": (lambda: paula(0, 0), -56, -174, 112),
    "paula-3": (lambda: paula(0, 0, 1, 3, mund="offen"), -58, -174, 116),
    "paula-5": (lambda: paula(0, 0, 1, 5), -62, -188, 124),
    "adebar": (lambda: adebar(0, 0, klappe_=False), -14, -238, 124),
    "carmen": (lambda: carmen(0, 0), -42, -174, 144),
    "mick": (lambda: mick(0, 0), -60, 64, 120),
    "hartmut": (lambda: hartmut(0, 0), -66, -180, 132),
    "blenda": (lambda: blenda(0, 0), 22, -140, 104),
    "axel": (lambda: axel(0, 0), -92, -216, 184),
    "frosch": (lambda: axel(0, 0, kostuem=True), -92, -220, 184),
    "grazia": (lambda: grazia(0, 0), -14, -226, 112),
    "gerd": (lambda: gerd(0, 0), -40, -176, 136),
    "rob": (lambda: rob(0, 0), -48, -200, 152),
    "rike": (lambda: rike(0, 0), -52, -174, 104),
    "terry": (lambda: terry(0, 0, ringe=False), -50, -168, 100),
    "rainer": (lambda: rainer(0, 0), -62, -158, 124),
    "anke": (lambda: anke(0, 0), -56, -168, 112),
}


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

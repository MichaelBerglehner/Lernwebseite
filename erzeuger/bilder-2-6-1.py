"""Bilder für Modul 2.6.1 (Pythia): die Tiere der Reptilienstation, Titelbilder, Figuren für die Python-Werkstatt.

Aufruf im Ordner der Webseite: python3 erzeuger/bilder-2-6-1.py                alles
                               python3 erzeuger/bilder-2-6-1.py i261-3 hilde   nur diese Bilder

Ergebnis:
  bilder/informatik/i261.svg, i261-1.svg …   Titelbilder der Kacheln
  bilder/python/*.svg                        Pythias Mienen, Hilde und Happs von oben, Käfer, Terrarien, Szenen
  bilder/figuren/pythia.svg, kai.svg …       die Tiere einzeln

Die Bausteine kommen aus bilder-2-4-6.py und den Dateien, die dort geladen werden. Kurze Namen von dort:
P Pfad, L Linie, ci Kreis, ell Ellipse, r Rechteck, txt Text, Gr Gruppe, an(x, y, k, …) an eine Stelle setzen.
"""

# ruff: noqa: F821 (viele Namen kommen erst beim Laden von bilder-2-4-6.py dazu)
import importlib.util
import math
import random
import sys
from pathlib import Path

from fontTools.ttLib import TTFont

_dazu261 = sys.argv[1:]
sys.argv = ["x", "nichts"]
_s = importlib.util.spec_from_file_location("bilder246", Path(__file__).with_name("bilder-2-4-6.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("__")})
sys.argv = ["x"] + _dazu261
nur = _dazu261
ORDNER = Path("bilder/python")
TITEL, TEILE, FIGUREN = {}, {}, {}

titel = lambda name: merke(TITEL, name)
teil = lambda name, b=520, h=420: merke(TEILE, name, b, h)
figur = lambda name, *k: merke(FIGUREN, name, *k)
spiegle = lambda x, b: Gr(f"translate({2 * x} 0) scale(-1 1)", b)

# ================= Pythia, die Dolmetscherin =================
PYB, PYD, PYH = "#3f8fd0", "#23659d", "#8cc6f0"
GELB_P = "#ffd23f"
ZUNGE = "#d9344a"


def flecken(punkte, k=1):
    """Gelbe Flecken mit dunklem Rand: Pythias Muster"""
    b = ""
    for x, y, w in punkte:
        b += Gr(
            f"translate({x} {y}) rotate({w}) scale({k})",
            P("M-10 0C-10 -7 -4 -9 1 -8C8 -8 11 -4 10 1C9 7 3 9 -2 8C-8 8 -10 5 -10 0Z", GELB_P, 3, PYD),
        )
    return b


def headset(mikro=True):
    b = L("M-49 -12C-56 -84 56 -84 49 -12", 13) + L("M-49 -12C-56 -84 56 -84 49 -12", 6.5, "#4d5b64")
    for s in (-1, 1):
        b += ell(s * 53, -6, 10.5, 17, "#39464e", 4.2) + ell(s * 55, -6, 4.5, 9, "#6f808a", 0)
    if mikro:
        b += L("M-53 10C-52 36 -34 44 -20 40", 8) + L("M-53 10C-52 36 -34 44 -20 40", 3.4, "#4d5b64")
        b += ell(-15, 38, 9, 6.5, "#39464e", 4)
    return b


def pythiakopf(miene="ruhig", blick=(0, 0), set_=True, zunge=False):
    """Kopf von vorn, Mitte im Ursprung, etwa 120 breit"""
    form = "M0 -54C34 -54 50 -38 53 -10C57 20 34 42 0 42S-57 20 -53 -10C-50 -38 -34 -54 0 -54Z"
    b = P(form, PYB, 4.8)
    # Stirnfleck und Wangen
    b += P("M0 -48C10 -42 11 -30 0 -20C-11 -30 -10 -42 0 -48Z", GELB_P, 3, PYD)
    b += P("M-50 4C-44 -2 -36 4 -38 14C-40 22 -47 20 -49 14Z", GELB_P, 0)
    b += P("M50 4C44 -2 36 4 38 14C40 22 47 20 49 14Z", GELB_P, 0)
    # helle Schnauze
    b += P("M0 -4C20 -4 36 6 37 17C36 32 18 40 0 40S-36 32 -37 17C-36 6 -20 -4 0 -4Z", PYH, 0)
    b += P(form, "none", 4.8)
    for s in (-1, 1):
        if miene == "freut":
            b += L(f"M{s * 25 - 13} -17Q{s * 25} -33 {s * 25 + 13} -17", 5)
        else:
            q = 16.5 if miene == "stutzt" else 15
            b += ci(s * 25, -20, q, "#fff", 4.2)
            b += ell(s * 25 + blick[0] * 4, -20 + blick[1] * 4, 5.6, 8.6, "#111", 0)
            b += ci(s * 25 + 2.4 + blick[0] * 4, -24 + blick[1] * 4, 2.6, "#fff", 0)
            if miene == "ruhig":
                b += P(
                    f"M{s * 25 - 15} -26C{s * 25 - 11} -39 {s * 25 + 11} -39 {s * 25 + 15} -26C{s * 25 + 6} -31 {s * 25 - 6} -31 {s * 25 - 15} -26Z",
                    PYB,
                    3.4,
                )
    if miene == "stutzt":
        b += L("M-40 -46L-16 -42M40 -48L18 -44", 4.6)
    b += ell(-6, 6, 2.2, 3, "#111", 0) + ell(6, 6, 2.2, 3, "#111", 0)
    if miene == "redet":
        b += P("M-20 15C-10 12 10 12 20 15C20 33 8 37 0 37S-20 33 -20 15Z", "#7d1830", 4)
        b += P("M-9 31C-5 24 5 24 9 31C6 36 -6 36 -9 31Z", ZUNGE, 0)
    elif miene == "stutzt":
        b += L("M-15 26Q-7 19 0 25T15 23", 4.4)
    elif miene == "freut":
        b += P("M-24 13C-10 17 10 17 24 13C22 31 9 37 0 37S-22 31 -24 13Z", "#7d1830", 4)
        b += P("M-10 32C-5 24 5 24 10 32C6 36 -6 36 -10 32Z", ZUNGE, 0)
    else:
        b += L("M-27 14Q-14 28 0 25T27 14", 4.4)
        b += L("M-31 11l6 4M31 11l-6 4", 3.6)
    if zunge:
        b += L("M0 27V50M0 49L-8 60M0 49L8 60", 7) + L("M0 27V50M0 49L-8 60M0 49L8 60", 3.4, ZUNGE)
    return b + (headset() if set_ else "")


def pythia(
    x,
    y,
    k=1,
    miene="ruhig",
    blick=(0, 0),
    hals=92,
    neigung=0,
    schwanz="",
    haelt="",
    spiegel=False,
    zunge=False,
    set_=True,
    kopf=1,
):
    """Pythia liegt zusammengerollt, der Kopf ist oben. (x, y) ist die Mitte ihrer Unterseite.
    schwanz="hoch": Die Schwanzspitze schaut rechts heraus und hält etwas."""
    b = ""
    if schwanz:
        weg = {
            "hoch": "M52 -20C92 -22 104 -52 92 -84",
            "zeigt": "M52 -20C92 -20 110 -44 126 -74",
        }[schwanz]
        ex, ey = (float(t) for t in weg.split()[-2:])
        b += L(weg, 25) + L(weg, 16, PYB) + flecken([(78, -29, -30), (95, -54, -70)], 0.6)
        b += Gr(f"translate({ex} {ey})", haelt)
    ringe = ((0, -20, 80, 21), (3, -44, 65, 18), (-2, -65, 48, 15))
    for i, (cx, cy, a, h) in enumerate(ringe):
        b += ell(cx, cy, a, h, PYB, 4.8)
        b += P(
            f"M{cx - a * 0.86:.1f} {cy + h * 0.42:.1f}C{cx - a * 0.5:.1f} {cy + h * 1.02:.1f} {cx + a * 0.5:.1f} {cy + h * 1.02:.1f} {cx + a * 0.86:.1f} {cy + h * 0.42:.1f}C{cx + a * 0.5:.1f} {cy + h * 0.62:.1f} {cx - a * 0.5:.1f} {cy + h * 0.62:.1f} {cx - a * 0.86:.1f} {cy + h * 0.42:.1f}Z",
            PYH,
            0,
        )
        n = (5, 4, 3)[i]
        b += flecken(
            [
                (
                    cx + a * math.sin((j - (n - 1) / 2) * 0.53),
                    cy - h * 0.12 + h * 0.3 * math.cos((j - (n - 1) / 2) * 0.53),
                    (j - (n - 1) / 2) * 14,
                )
                for j in range(n)
            ],
            0.88 - i * 0.1,
        )
        b += ell(cx, cy, a, h, "none", 4.8)
    # Hals: in einem Bogen nach oben
    w = f"M10 -70C44 -86 -34 -{hals + 6} 0 -{hals + 44}"
    b += L(w, 45) + L(w, 35.5, PYB)
    b += Gr("translate(9 0)", L(w, 9, PYH))
    b += flecken([(-2, -84, 20), (-13, -100, -30)], 0.72)
    b += Gr(f"translate(0 -{hals + 72}) rotate({neigung}) scale({kopf})", pythiakopf(miene, blick, set_, zunge))
    return Gr(f"translate({x} {y}) scale({-k if spiegel else k} {k})", b)


for _n in ("ruhig", "redet", "stutzt", "freut"):

    def _bau(n=_n):
        b = L("M75 150C104 128 46 116 74 88", 45) + L("M75 150C104 128 46 116 74 88", 35.5, PYB)
        b += Gr("translate(9 0)", L("M75 150C104 128 46 116 74 88", 9, PYH)) + flecken([(68, 122, -20)], 0.8)
        neig = {"ruhig": 0, "redet": -4, "stutzt": 9, "freut": -3}[n]
        return b + Gr(f"translate(75 72) rotate({neig})", pythiakopf(n, (0.5, 0) if n != "stutzt" else (0, 0.4)))

    merke(TEILE, f"pythia-{_n}", 150, 142)(_bau)

# ================= Hilde, die Schildkröte =================
PANZ, PANZ_D, PANZ_H = "#b9883f", "#7d5a22", "#e2bb70"
HAUT, HAUT_D = "#9fbf5a", "#6f8f35"


def schild_oben(a=62, h=50):
    """Panzer von oben: ein Ring aus Randschilden, innen Sechsecke"""
    b = ell(0, 0, a, h, PANZ_D, 4.6)
    b += "".join(
        L(f"M{a * 0.8 * math.cos(w):.1f} {h * 0.8 * math.sin(w):.1f}L{a * math.cos(w):.1f} {h * math.sin(w):.1f}", 3)
        for w in (i * math.pi / 9 for i in range(18))
    )
    b += ell(0, 0, a * 0.82, h * 0.8, PANZ, 4)
    sechs = lambda x, y, q: P(
        "M"
        + "L".join(
            f"{x + q * math.cos(i * math.pi / 3):.1f} {y + q * 0.92 * math.sin(i * math.pi / 3):.1f}" for i in range(6)
        )
        + "Z",
        PANZ_H,
        3.4,
    )
    q = a * 0.25
    b += "".join(sechs(x * q * 1.62, 0, q * 0.86) for x in (-1, 0, 1))
    for s in (-1, 1):
        b += "".join(sechs(x * q * 1.62, s * q * 1.62, q * 0.7) for x in (-0.55, 0.55))
    return b


@teil("hilde-oben", 100, 100)
def _():
    """Von oben, sie schaut nach rechts: Im echten Python heißt das Richtung 0"""
    b = ""
    for x, y, w in ((24, -30, -42), (-24, -29, 38), (24, 30, 42), (-24, 29, -38)):
        b += Gr(f"translate({x} {y}) rotate({w + (0 if y < 0 else 0)})", ell(0, 0, 8, 13, HAUT, 3.6))
    b += P("M-36 -5L-48 0L-36 5Z", HAUT, 3.4)
    b += ell(38, 0, 13, 10.5, HAUT, 3.8) + ci(42, -5, 2.6, "#111", 0) + ci(42, 5, 2.6, "#111", 0)
    return Gr("translate(48 50) scale(.9)", b + Gr("scale(.62)", schild_oben(56, 48)))


def hilde(x, y, k=1, blick=(1, 0), mund="froh", spiegel=False, haelt="", farbe="", kopf=0, zu=False):
    """Von der Seite, schaut nach rechts. farbe: Farbklecks am Vorderfuß"""
    b = P("M-66 -26L-92 -16L-68 -12Z", HAUT, 4)
    for q in (-44, 34):
        b += P(
            f"M{q - 15} -26C{q - 20} -8 {q - 18} 0 {q - 12} 0H{q + 16}C{q + 21} -2 {q + 19} -12 {q + 14} -26Z",
            HAUT_D if q < 0 else HAUT,
            4.4,
        )
        b += L(f"M{q - 4} -1v-5M{q + 5} -1v-5", 2.6)
    if farbe:
        b += P("M20 -8C24 -14 44 -14 50 -7C53 0 50 3 44 2C36 4 28 3 22 2C17 1 17 -4 20 -8Z", farbe, 3.6)
    hals = "M52 -34C76 -36 74 -62 88 -76"
    b += L(hals, 27) + L(hals, 18, HAUT)
    b += L("M66 -40l8 5M71 -52l9 4", 2.6, HAUT_D)
    b += P("M-74 -26C-78 -78 -34 -104 0 -104S74 -78 70 -26C40 -16 -44 -16 -74 -26Z", PANZ, 4.8)
    b += P("M-22 -92L20 -92L36 -64L18 -40H-22L-38 -64Z", PANZ_H, 3.8)
    b += L("M-22 -92L-30 -100M20 -92L28 -99M36 -64L66 -62M-38 -64L-69 -62M18 -40L26 -22M-22 -40L-30 -22", 3.8)
    b += P(
        "M-74 -26C-44 -16 40 -16 70 -26C76 -20 74 -12 66 -12C30 -4 -36 -4 -70 -12C-78 -14 -78 -22 -74 -26Z", PANZ_D, 4.4
    )
    k_ = P("M-20 4C-24 -18 -8 -30 10 -28C30 -26 40 -14 38 0C36 12 20 17 4 16C-10 15 -18 12 -20 4Z", HAUT, 4.6)
    if zu:
        k_ += L("M4 -9Q12 -3 20 -10", 4)
    else:
        k_ += (
            ci(13, -9, 9, "#fff", 3.8)
            + ci(15 + blick[0] * 2.4, -9 + blick[1] * 2.4, 4.6, "#111", 0)
            + ci(13.5 + blick[0] * 2.4, -11 + blick[1] * 2.4, 1.6, "#fff", 0)
        )
    k_ += ell(33, -6, 1.7, 2.3, "#111", 0)
    k_ += L("M16 8Q27 11 36 2" if mund == "froh" else "M18 7H35", 4)
    k_ += haelt
    b += Gr(f"translate(88 -82) rotate({kopf})", k_)
    return Gr(f"translate({x} {y}) scale({-k if spiegel else k} {k})", b)


# ================= Leon, das Chamäleon =================
def leon(
    x,
    y,
    k=1,
    farbe="#7fc241",
    dunkel="#4f8f22",
    streif="#d9f07a",
    blick=(1, 0),
    spiegel=False,
    zunge="",
    muster="streifen",
    mund="froh",
):
    """Sitzt auf einem Ast und schaut nach rechts, (x, y) ist die Mitte zwischen den Füßen"""
    # Ringelschwanz
    b = L("M-56 -30C-100 -28 -110 14 -82 26C-60 34 -48 12 -62 4C-72 0 -78 10 -72 15", 17) + L(
        "M-56 -30C-100 -28 -110 14 -82 26C-60 34 -48 12 -62 4C-72 0 -78 10 -72 15", 9, farbe
    )
    for q, c in ((-32, dunkel), (30, dunkel)):
        b += L(f"M{q} -28L{q + 10} -4", 15) + L(f"M{q} -28L{q + 10} -4", 7.5, c)
    b += P("M-66 -30C-62 -70 -20 -88 14 -78C36 -72 52 -56 52 -40C40 -22 -46 -14 -66 -30Z", farbe, 4.8)
    if muster == "streifen":
        b += "".join(
            L(f"M{q} -{t}C{q + 5} -56 {q + 3} -44 {q - 3} -{u}", 8, streif)
            for q, t, u in ((-38, 60, 30), (-16, 70, 28), (6, 70, 28), (27, 62, 30))
        )
    elif muster == "punkte":
        b += "".join(
            ci(a, c, q, streif, 0)
            for a, c, q in (
                (-42, -42, 6),
                (-24, -58, 7),
                (-6, -40, 6),
                (10, -62, 7),
                (26, -44, 6),
                (-20, -32, 4.5),
                (38, -56, 4.5),
            )
        )
    elif muster == "zahl":
        b += "".join(
            txt(a, c, z, 21, dunkel) for a, c, z in ((-42, -34, "7"), (-20, -46, "3"), (4, -36, "1"), (24, -48, "4"))
        )
    b += P("M-66 -30C-62 -70 -20 -88 14 -78C36 -72 52 -56 52 -40C40 -22 -46 -14 -66 -30Z", "none", 4.8)
    b += L("M-58 -52l-7 -8M-46 -64l-5 -9M-31 -74l-4 -9M-14 -80l-2 -9M4 -82l1 -9", 4.4, dunkel)
    for q in (-46, 14):
        b += L(f"M{q} -30C{q - 14} -20 {q - 6} -8 {q + 6} -3", 17) + L(
            f"M{q} -30C{q - 14} -20 {q - 6} -8 {q + 6} -3", 9, farbe
        )
        b += ell(q + 9, -2, 11, 6.5, farbe, 4)
    # Kopf mit Helm
    b += zunge
    b += P(
        "M38 -50C30 -76 36 -108 62 -118C74 -104 92 -88 112 -76C122 -70 120 -58 108 -54C88 -46 54 -36 38 -50Z",
        farbe,
        4.8,
    )
    b += P("M42 -66C46 -88 54 -102 62 -108C66 -100 72 -92 78 -88C66 -84 50 -76 42 -66Z", dunkel, 0)
    if mund == "froh":
        b += L("M112 -65C94 -57 76 -56 62 -62", 4.4)
    else:
        b += L("M112 -65C96 -66 80 -62 64 -56", 4.4)
    # Kegelauge
    b += ci(74, -80, 17, streif, 4.6) + ci(74, -80, 10.5, farbe, 3)
    b += ci(74 + blick[0] * 5, -80 + blick[1] * 5, 5.6, "#111", 0) + ci(
        72.5 + blick[0] * 5, -82 + blick[1] * 5, 1.9, "#fff", 0
    )
    return Gr(f"translate({x} {y}) scale({-k if spiegel else k} {k})", b)


# ================= Bärbel, die Bartagame =================
def baerbel(x, y, k=1, wie="wohl", spiegel=False, blick=(0, 0)):
    """Sitzt aufrecht und schaut her. wie: kalt, wohl, heiss"""
    f, d, h = {
        "wohl": ("#e6a54b", "#b87421", "#ffdf9e"),
        "kalt": ("#a9b9c9", "#6d8296", "#dbe5ee"),
        "heiss": ("#ec7a4a", "#b8431c", "#ffc3a0"),
    }[wie]
    # Schwanz
    b = (
        L("M36 -16C78 -14 104 -2 126 -20", 23)
        + L("M36 -16C78 -14 104 -2 126 -20", 14, f)
        + L("M66 -21l4 9M84 -17l3 9M101 -16l1 9", 3.4, d)
    )
    # Hinterbeine
    for s in (-1, 1):
        b += P(f"M{s * 24} -30C{s * 60} -40 {s * 66} -8 {s * 50} 0H{s * 24}Z", f, 4.6) + L(
            f"M{s * 46} -1v-6M{s * 38} -1v-6", 2.8
        )
    # Rumpf mit hellem Bauch und Stacheln an der Seite
    b += P("M-40 -20C-50 -60 -34 -92 0 -92S50 -60 40 -20C28 -2 -28 -2 -40 -20Z", f, 4.8)
    b += P("M-24 -18C-30 -50 -20 -78 0 -78S30 -50 24 -18C14 -8 -14 -8 -24 -18Z", h, 0)
    for s in (-1, 1):
        b += "".join(P(f"M{s * a} {c}l{s * 11} {-3}l{-s * 7} 9Z", d, 2.6) for a, c in ((42, -62), (46, -48), (46, -34)))
    # Arme
    for s in (-1, 1):
        if wie == "kalt":
            w = f"M{s * 36} -72C{s * 44} -52 {s * 24} -44 {-s * 2} -46"
        elif wie == "heiss":
            w = f"M{s * 36} -72C{s * 60} -56 {s * 62} -40 {s * 56} -26"
        else:
            w = f"M{s * 36} -72C{s * 54} -58 {s * 46} -36 {s * 28} -36"
        b += L(w, 19) + L(w, 10.5, f)
    # Bart: ein Kranz aus Stacheln
    for i in range(9):
        a = math.radians(18 + i * 18)
        b += Gr(
            f"translate({62 * math.cos(a):.1f} {-112 + 30 * math.sin(a):.1f}) rotate({math.degrees(a) - 90:.0f})",
            P("M-8 -6L0 17L8 -6Z", d if wie != "wohl" or i % 2 else "#d08a30", 3.2),
        )
    # Kopf: breit und flach
    b += P("M0 -158C32 -158 62 -138 66 -116C66 -96 34 -84 0 -84S-66 -96 -66 -116C-62 -138 -32 -158 0 -158Z", f, 4.8)
    b += P("M0 -118C24 -118 48 -112 52 -104C44 -92 22 -88 0 -88S-44 -92 -52 -104C-48 -112 -24 -118 0 -118Z", h, 0)
    b += "".join(
        P(f"M{a} {c}l5 -9l5 9Z", d, 2.4) for a, c in ((-34, -147), (-18, -153), (-5, -155), (9, -153), (25, -147))
    )
    for s in (-1, 1):
        if wie == "wohl":
            b += L(f"M{s * 32 - 12} -124Q{s * 32} -112 {s * 32 + 12} -124", 4.8)
        else:
            b += (
                ci(s * 33, -126, 13, "#fff", 4)
                + ci(s * 33 + blick[0] * 3, -125 + blick[1] * 3, 5.6, "#111", 0)
                + ci(s * 33 + 2, -128, 2, "#fff", 0)
            )
    b += ell(-6, -110, 2, 2.8, "#111", 0) + ell(6, -110, 2, 2.8, "#111", 0)
    if wie == "wohl":
        b += L("M-34 -103Q0 -86 34 -103", 4.6)
    elif wie == "kalt":
        b += L("M-22 -97l7 -5l7 5l7 -5l7 5l7 -5l7 5", 4)
        # Schal
        b += (
            L("M-40 -84C-20 -72 20 -72 40 -84", 21)
            + L("M-40 -84C-20 -72 20 -72 40 -84", 13, "#c8323a")
            + L("M-24 -80l3 9M-8 -77v9M8 -77v9M24 -80l-3 9", 3.4, "#fff")
        )
        b += P("M22 -78L36 -42L18 -36L8 -72Z", "#c8323a", 4) + L("M22 -48l12 -5", 3.4, "#fff")
        b += L("M-84 -128q-8 8 0 16M-94 -108q-8 8 0 16M84 -128q8 8 0 16M94 -108q8 8 0 16", 4, "#5d93c4")
    else:
        b += P("M-20 -103C-8 -99 8 -99 20 -103C18 -88 8 -84 0 -84S-18 -88 -20 -103Z", "#7d1830", 4) + P(
            "M-7 -92V-72C-6 -66 6 -66 7 -72V-92Z", ZUNGE, 3
        )
        b += "".join(
            P(f"M{a} {c}C{a - 7} {c + 10} {a - 5} {c + 16} {a} {c + 16}S{a + 7} {c + 10} {a} {c}Z", "#7fd0f5", 3)
            for a, c in ((-62, -160), (58, -164), (78, -134), (-82, -130))
        )
    return Gr(f"translate({x} {y}) scale({-k if spiegel else k} {k})", b)


for _n in ("kalt", "wohl", "heiss"):
    merke(TEILE, f"baerbel-{_n}", 250, 190)(lambda n=_n: baerbel(112, 184, 1, n))

# ================= Kai, der Kaiman =================
KAIF, KAID, KAIH = "#6f9a3f", "#466a22", "#dbe6a0"


def kai(x, y, k=1, mund="zu", blick=(1, 0), spiegel=False, haelt="", bauch=0, zu=False):
    """Steht auf zwei Beinen, von der Seite, schaut nach rechts. mund: zu, auf, kaut. bauch: 0 schlank bis 1 kugelrund"""
    b = P("M-22 -46C-66 -40 -92 -8 -128 -4C-96 -26 -70 -56 -38 -76Z", KAIF, 4.6)
    b += L("M-52 -48l-8 -10M-68 -36l-9 -9M-84 -25l-8 -8", 5, KAID)
    for q in (-14, 16):
        b += P(
            f"M{q - 11} -26C{q - 13} -10 {q - 12} 0 {q - 6} 0H{q + 24}C{q + 26} -8 {q + 14} -12 {q + 12} -26Z",
            KAID if q < 0 else KAIF,
            4.4,
        )
    w = 44 + bauch * 22
    b += P(
        f"M-34 -100C-48 -70 -44 -26 -16 -20C10 -16 {w:.0f} -22 {w:.0f} -58C{w - 2:.0f} -84 26 -112 8 -118Z", KAIF, 4.8
    )
    b += P(
        f"M12 -108C26 -96 {w - 6:.0f} -84 {w - 6:.0f} -58C{w - 6:.0f} -32 18 -24 0 -26C14 -50 14 -82 6 -104Z", KAIH, 0
    )
    b += L(f"M12 -84H{w - 12:.0f}M15 -68H{w - 7:.0f}M15 -52H{w - 7:.0f}M11 -37H{w - 13:.0f}", 2.8, "#a9b864")
    b += P(
        f"M-34 -100C-48 -70 -44 -26 -16 -20C10 -16 {w:.0f} -22 {w:.0f} -58C{w - 2:.0f} -84 26 -112 8 -118Z", "none", 4.8
    )
    b += L("M-40 -88l-10 -5M-43 -70l-11 -3M-42 -52l-11 0", 5, KAID)
    # Kopf
    auf = {"zu": 0, "kaut": 5, "auf": 21}[mund]
    ko = ""
    if auf:
        ko += Gr(
            f"rotate({auf} 0 0)",
            P("M-12 0C20 -4 66 -2 92 4C102 8 100 18 90 19C54 24 10 24 -14 16Z", KAIF, 4.6)
            + "".join(P(f"M{q} -1l5 -10l5 10Z", "#fff", 2.6) for q in (28, 45, 62, 79)),
        )
        if mund == "auf":
            ko += P("M-8 -2L88 -14L82 30L-8 12Z", "#a3263b", 0) + P(
                "M4 8C24 0 52 10 74 22L70 27C44 24 20 22 4 14Z", ZUNGE, 0
            )
            ko += Gr(
                f"rotate({auf} 0 0)",
                P("M-12 2C20 0 66 0 92 5C102 9 100 18 90 19C54 24 10 24 -14 16Z", KAIF, 4.6)
                + "".join(P(f"M{q} 1l5 -10l5 10Z", "#fff", 2.6) for q in (28, 45, 62, 79)),
            )
    else:
        ko += P("M-14 -6C20 -4 66 -4 90 0C99 4 97 13 88 14C54 19 8 20 -14 12Z", KAID, 4.6)
    ko += P(
        "M-26 10C-32 -20 -20 -44 6 -44C24 -44 30 -34 40 -30C58 -28 76 -28 90 -24C104 -20 104 -4 92 -2C56 0 20 0 0 0C-6 8 -16 14 -26 10Z",
        KAIF,
        4.8,
    )
    if not auf:
        ko += "".join(P(f"M{q} -2l5 9l5 -9Z", "#fff", 2.6) for q in (34, 52, 70))
    else:
        ko += "".join(P(f"M{q} -2l5 10l5 -10Z", "#fff", 2.6) for q in (22, 38, 54, 70))
    ko += ell(92, -19, 2.6, 2, "#111", 0) + L("M84 -27q6 -5 12 -1", 3.4)
    ko += "".join(ci(q, c, 2.2, KAID, 0) for q, c in ((48, -20), (60, -19), (38, -14), (72, -18)))
    if zu:
        ko += L("M-2 -28Q8 -20 18 -29", 4.4)
    else:
        ko += (
            ci(8, -34, 12, "#fff", 4)
            + ci(10 + blick[0] * 3, -34 + blick[1] * 3, 5.6, "#111", 0)
            + ci(8.5 + blick[0] * 3, -37 + blick[1] * 3, 2, "#fff", 0)
        )
        ko += P("M-5 -38C-4 -50 18 -52 21 -40C12 -44 4 -44 -5 -38Z", KAID, 3.4)
    b += Gr("translate(-6 -116)", ko)
    # Arm
    a = "M4 -88C16 -70 34 -70 48 -80" if haelt else f"M2 -88C16 -70 {w - 10:.0f} -64 {w:.0f} -56"
    ex, ey = (float(t) for t in a.replace("C", " ").split()[-2:])
    b += (
        Gr(f"translate({ex} {ey})", haelt)
        + L(a, 17)
        + "".join(L(f"M{ex} {ey}l{c} {d}", 10) for c, d in ((9, -5), (11, 1), (7, 7)))
        + L(a, 9, KAIF)
        + "".join(L(f"M{ex} {ey}l{c} {d}", 4.4, KAIF) for c, d in ((9, -5), (11, 1), (7, 7)))
    )
    return Gr(f"translate({x} {y}) scale({-k if spiegel else k} {k})", b)


# ================= Otto, die Kreuzotter =================
def otto(x, y, k=1, blick=(1, 0), spiegel=False, haelt="", zunge=True):
    """Hoch aufgerichtet, wacht vor einer Tür"""
    f, d = "#b9bfc4", "#2f373c"
    w = "M-74 -12C-30 2 40 0 52 -20C60 -40 -46 -34 -40 -58C-34 -78 26 -70 14 -104C8 -120 6 -128 8 -138"
    b = L(w, 34) + L(w, 25, f)
    # Zickzackband auf dem Rücken
    zz = "M-66 -12L-54 -7L-42 -13L-28 -5L-14 -12L2 -5L18 -12L32 -8L46 -18L38 -30L20 -30L6 -38L-10 -36L-22 -44L-38 -50L-32 -62L-18 -66L-6 -74L8 -76L10 -88L20 -96L10 -106L16 -116L6 -124L10 -134"
    b += L(zz, 9, d)
    b += Gr("translate(0 0)", haelt)
    ko = P("M-24 6C-28 -20 -10 -34 10 -32C32 -30 48 -14 46 0C42 14 14 18 -6 16C-18 15 -23 12 -24 6Z", f, 4.8)
    ko += P("M-16 -22L4 -8L-14 6L-2 -8Z", d, 2)
    ko += ci(18, -12, 10, "#fff", 4) + ell(20 + blick[0] * 2.4, -12 + blick[1] * 2.4, 3.6, 6.4, "#111", 0)
    ko += L("M6 -25L30 -19", 4.8) + L("M20 7Q34 9 45 -2", 4) + ell(40, -8, 1.7, 2.2, "#111", 0)
    if zunge:
        ko += L("M45 1L62 6M61 6L72 1M61 6L70 13", 6) + L("M45 1L62 6M61 6L72 1M61 6L70 13", 2.8, ZUNGE)
    b += Gr("translate(6 -152)", ko)
    # Wächtermütze
    b += Gr(
        "translate(2 -181) rotate(-6)",
        P("M-27 0C-26 -22 24 -24 27 -2Z", "#27465f", 4.4)
        + P("M-30 -1C-12 -7 14 -7 42 0C40 8 14 4 -28 6Z", "#16303f", 4)
        + ci(0, -12, 5, GELB_P, 3),
    )
    return Gr(f"translate({x} {y}) scale({-k if spiegel else k} {k})", b)


# ================= Ecki, der Gecko =================
ECK, ECK_D, ECK_H = "#f0a030", "#b86a10", "#ffe0a3"


def zehen(w=0):
    return Gr(
        f"rotate({w})",
        "".join(Gr(f"rotate({a})", L("M0 0H12", 8.5) + ci(13.5, 0, 6, ECK, 3.6)) for a in (-62, -21, 21, 62))
        + ci(0, 0, 7, ECK, 0),
    )


def ecki(x, y, k=1, w=0, blick=(0, -1), mund="froh", zunge="", spiegel=False):
    """Klebt an der Scheibe, von oben gesehen. Ohne Drehung schaut er nach oben"""
    b = L("M0 40C2 74 30 78 26 108C22 126 4 122 6 108", 19) + L("M0 40C2 74 30 78 26 108C22 126 4 122 6 108", 11, ECK)
    for s in (-1, 1):
        for a, c, ex, ey, g in ((18, -20, 50, -38, -30), (16, 28, 48, 44, 25)):
            arm = f"M{s * a} {c}Q{s * (ex - 8)} {c - 6 if c < 0 else c + 2} {s * ex} {ey}"
            b += L(arm, 17)
            b += Gr(f"translate({s * ex} {ey}) scale({s} 1)", zehen(g))
            b += L(arm, 9, ECK)
    b += P("M0 -40C24 -38 28 -10 26 10C24 38 12 50 0 50S-24 38 -26 10C-28 -10 -24 -38 0 -40Z", ECK, 4.6)
    b += "".join(
        ci(a, c, q, "#d2452b", 0)
        for a, c, q in ((-10, -14, 5), (9, -6, 5.6), (-7, 8, 5.6), (10, 16, 5), (-3, 28, 5), (0, -26, 4.4))
    )
    b += zunge
    ko = P("M0 -46C28 -46 42 -26 40 -8C38 12 20 20 0 20S-38 12 -40 -8C-42 -26 -28 -46 0 -46Z", ECK, 4.8)
    ko += "".join(
        ci(a, c, q, "#d2452b", 0) for a, c, q in ((-12, -34, 3.6), (0, -39, 3.2), (13, -33, 3.6), (0, -27, 3))
    )
    for s in (-1, 1):
        ko += (
            ci(s * 27, -22, 15.5, "#fff", 4.4)
            + ell(s * 27 + blick[0] * 5, -22 + blick[1] * 5, 5.6, 8, "#111", 0)
            + ci(s * 27 + 2 + blick[0] * 5, -26 + blick[1] * 5, 2.2, "#fff", 0)
        )
    ko += (
        L("M-22 4Q0 19 22 4" if mund == "froh" else "M-14 9Q0 3 14 9", 4.4)
        + ell(-5, -6, 1.7, 2.2, "#111", 0)
        + ell(5, -6, 1.7, 2.2, "#111", 0)
    )
    b += Gr("translate(0 -52)", ko)
    return Gr(f"translate({x} {y}) rotate({w}) scale({-k if spiegel else k} {k})", b)


# ================= Happs, der Futterroboter =================
HAP, HAP_D = "#f4f7f8", "#c4d0d6"


@teil("happs-oben", 100, 100)
def _():
    """Von oben, fährt nach rechts"""
    b = "".join(r(q, c, 26, 13, "#39464e", 5, 3.6) for q in (14, 56) for c in (10, 77))
    b += r(12, 18, 72, 64, HAP, 16, 4.6) + r(19, 25, 40, 50, HAP_D, 10, 0)
    # Futterschüssel
    b += ci(39, 50, 19, "#e8483b", 4) + ci(39, 50, 13, "#8a5a2b", 3)
    b += "".join(ci(a, c, 3, "#d9a066", 0) for a, c in ((34, 46), (42, 44), (45, 53), (36, 55), (40, 50)))
    # Gesicht vorn
    b += r(62, 26, 20, 48, "#1d3a4a", 8, 3.6) + ci(73, 39, 5, "#7fe7ff", 0) + ci(73, 61, 5, "#7fe7ff", 0)
    b += P("M88 42L97 50L88 58Z", GELB_P, 3.4)
    return b


def happs(x, y, k=1, auge="froh", spiegel=False, schuessel=True, haelt="", licht=True):
    """Von der Seite, schaut nach rechts"""
    b = ""
    for q in (-36, 0, 36):
        b += ci(q, -13, 14, "#39464e", 4.4) + ci(q, -13, 5, "#9fb0b9", 0)
    b += (
        L("M-36 -1H36M-36 -27H36", 5)
        + r(-56, -58, 112, 34, HAP, 12, 4.8)
        + r(-48, -50, 34, 18, GELB_P, 5, 3.4)
        + txt(-31, -36, "H", 15)
    )
    b += r(8, -112, 58, 50, HAP, 14, 4.8) + r(17, -103, 41, 28, "#1d3a4a", 8, 3.6)
    if auge == "froh":
        b += L("M24 -86q5 -8 10 0M41 -86q5 -8 10 0", 4, "#7fe7ff")
    elif auge == "schreck":
        b += ci(29, -89, 5.5, "#7fe7ff", 0) + ci(46, -89, 5.5, "#7fe7ff", 0)
    else:
        b += L("M24 -89h10M41 -89h10", 4.4, "#7fe7ff")
    b += L("M37 -112V-126", 4) + ci(37, -130, 6, "#e8483b" if licht else "#9fb0b9", 3.6)
    b += L("M37 -62V-56", 12)
    if schuessel:
        b += P("M-52 -84H-2C-4 -66 -14 -60 -27 -60S-50 -66 -52 -84Z", "#e8483b", 4.4)
        b += P("M-49 -84C-46 -98 -34 -102 -27 -96C-18 -104 -6 -96 -5 -84Z", "#a56a32", 4) + "".join(
            ci(a, c, 2.4, "#e0b27a", 0) for a, c in ((-38, -90), (-27, -89), (-16, -91))
        )
    b += haelt
    return Gr(f"translate({x} {y}) scale({-k if spiegel else k} {k})", b)


# ================= Rasterwelt: Felder für Happs, je 60 × 60 =================
def stein_(b=60, s=1):
    f, d = ("#9fb0b9", "#7c8f99") if s == 1 else ("#b7a48a", "#8f7c62")
    return (
        P("M6 48C2 34 10 16 24 12C38 6 54 18 55 34C57 46 50 54 38 54H16C10 54 7 52 6 48Z", f, 3.4)
        + P("M12 46C22 50 40 50 52 42C52 50 46 53 38 53H16C12 53 11 50 12 46Z", d, 0)
        + L("M20 24q6 -6 13 -5M38 27l5 6", 2.8, "#fff")
    )


@teil("stein", 60, 60)
def _():
    return stein_()


@teil("stein2", 60, 60)
def _():
    return Gr("translate(60 0) scale(-1 1)", stein_(s=2)) + P("M8 54q4 -10 10 -2q6 -8 9 2Z", "#5fa043", 2.6)


@teil("farn", 60, 60)
def _():
    b = P("M12 52H48L44 58H16Z", "#8a5a2b", 3)
    for w, k in ((-58, 0.72), (58, 0.72), (-31, 0.94), (31, 0.94), (0, 1.06)):
        b += Gr(
            f"translate(30 53) rotate({w}) scale({k})",
            P("M0 0C-11 -12 -10 -34 0 -46C10 -34 11 -12 0 0Z", "#4f9a38", 3.2)
            + L("M0 -4V-38M0 -14l-5 -5M0 -14l5 -5M0 -24l-5 -5M0 -24l5 -5", 2, "#2f6b1e"),
        )
    return b


@teil("ladestation", 60, 60)
def _():
    b = r(4, 4, 52, 52, "#2f7fc1", 12, 3.4) + r(10, 10, 40, 40, "#bfe3fa", 8, 0)
    return b + P("M34 9L17 33H28L24 52L43 26H32Z", GELB_P, 3.4)


@teil("hunger", 60, 60)
def _():
    """Gedankenblase mit leerem Napf"""
    b = ci(13, 50, 4, "#fff", 2.8) + P(
        "M30 6C48 4 58 16 54 28C52 40 40 44 30 42C18 44 6 36 6 24C6 12 18 6 30 6Z", "#fff", 3.4
    )
    return b + P("M16 22H44C43 33 37 36 30 36S17 33 16 22Z", "#e8483b", 3.2) + ell(30, 22, 14, 4, "#fff", 3)


@teil("satt", 60, 60)
def _():
    return ci(30, 28, 22, "#8fd06a", 3.6) + L("M19 28l8 9L42 19", 6.4)


GAST = {}


def gastgesicht(x, y, schlaeft, q=6.6):
    b = ""
    for s in (-1, 1):
        if schlaeft:
            b += L(f"M{x + s * 9 - 4.5} {y}q4.500 4 9 0", 2.8)
        else:
            b += ci(x + s * 9, y, q, "#fff", 2.6) + ci(x + s * 9 + 0.6, y + 1, 2.7, "#111", 0)
    return b


def schlafz(b, ja):
    if not ja:
        return b
    z = "M42 14h8l-8 9h8M52 3h6l-6 7h6"
    return Gr("translate(1 9) scale(.86)", b) + L(z, 6.4, "#fff") + L(z, 3)


def gast_gecko(s):
    b = L("M30 40C34 52 46 48 44 56", 9) + L("M30 40C34 52 46 48 44 56", 4.6, ECK)
    for a, c, w in ((-1, 27, -30), (1, 27, 30), (-1, 41, -150), (1, 41, 150)):
        b += Gr(
            f"translate({30 + a * 9} {c}) rotate({w})",
            L("M0 0V-9", 8) + L("M0 0V-9", 3.8, ECK) + ci(0, -11, 4, ECK, 2.4),
        )
    b += (
        ell(30, 36, 9.5, 12, ECK, 3)
        + ell(30, 20, 15, 12, ECK, 3.2)
        + "".join(ci(a, c, 1.9, "#d2452b", 0) for a, c in ((27, 33), (33, 37), (28, 42), (30, 11), (25, 13), (35, 13)))
    )
    return b + gastgesicht(30, 18, s, 5.6) + L("M24 26q6 4 12 0", 2.6)


def gast_schlange(s):
    f = "#c9565b"
    b = (
        ell(30, 45, 23, 9, f, 3.2)
        + ell(31, 36, 16, 7, f, 3.2)
        + L("M22 46h5M34 47h5M44 43l3 -2M27 37h4M38 36h3", 3.4, GELB_P)
    )
    b += L("M32 34C40 28 28 26 30 20", 13) + L("M32 34C40 28 28 26 30 20", 7.6, f)
    return b + ell(30, 17, 14.5, 11, f, 3.2) + gastgesicht(30, 15, s, 5.4) + L("M24 23q6 3 12 0", 2.6)


def gast_frosch(s):
    f = "#69b544"
    b = (
        P("M12 53C6 44 12 34 20 38L40 38C48 34 54 44 48 53Z", f, 3.2)
        + ell(30, 40, 13, 13, f, 3.2)
        + ell(30, 44, 8, 8, "#d9efb8", 0)
    )
    b += L("M20 53h-7M40 53h7", 5)
    for q in (-1, 1):
        b += ci(30 + q * 11, 15, 8, f, 3.2)
    b += ell(30, 23, 18, 11, f, 3.2) + ell(30, 21, 15, 6, f, 0)
    b += "".join(
        (
            L(f"M{30 + q * 11 - 4.5} 15q4.500 4 9 0", 2.8)
            if s
            else ci(30 + q * 11, 14, 5, "#fff", 2.2) + ci(30 + q * 11, 15, 2.4, "#111", 0)
        )
        for q in (-1, 1)
    )
    return b + L("M18 25q12 7 24 0", 2.8)


def gast_kroete(s):
    f, d = "#8fb04d", "#5d7a24"
    b = "".join(ell(30 + q * 17, 47 + (0 if q < 0 else 0), 6, 7, f, 3) for q in (-1, 1))
    b += P("M8 44C8 22 20 15 30 15S52 22 52 44C40 50 20 50 8 44Z", PANZ, 3.4) + P(
        "M22 21H38L43 32L37 42H23L17 32Z", PANZ_H, 2.6
    )
    b += L("M22 21l-4 -4M38 21l4 -4M43 32h8M17 32H9M37 42l3 5M23 42l-3 5", 2.6)
    b += ell(30, 50, 13, 9, f, 3.2)
    return b + gastgesicht(30, 47, s, 4.8) + L("M25 54q5 3 10 0", 2.4)


for _n, _f in (("gecko", gast_gecko), ("schlange", gast_schlange), ("frosch", gast_frosch), ("kroete", gast_kroete)):
    merke(TEILE, f"gast-{_n}", 60, 60)(lambda f=_f: f(False))
    merke(TEILE, f"gast-{_n}-schlaeft", 60, 60)(lambda f=_f: schlafz(f(True), True))


# ================= Terrarium: Lampe =================
def lampe(an_=True):
    b = L("M60 0V22", 7) + L("M60 0V22", 3, "#6f808a")
    if an_:
        b += P("M28 62L4 120H116L92 62Z", "#fff0a8", 0)
    b += P("M60 18C80 18 92 38 96 62H24C28 38 40 18 60 18Z", "#d5472f" if an_ else "#8f9ba2", 4.4) + ell(
        60, 62, 36, 8, "#fff3b8" if an_ else "#dfe6ea", 4
    )
    return b + (ci(60, 66, 12, "#ffd21f", 4) if an_ else ci(60, 66, 12, "#c3cdd3", 4))


merke(TEILE, "lampe-an", 120, 122)(lambda: lampe(True))
merke(TEILE, "lampe-aus", 120, 122)(lambda: lampe(False))


# ================= Käfer für Eckis Sammlung =================
def kaefer(farbe, dunkel, muster="", kopf="", fluegel=True, lang_=1.0, beine=6, extra=""):
    """Von oben, schaut nach oben, 100 × 100"""
    b = ""
    for i in range(beine // 2):
        c = 40 + i * 16
        for s in (-1, 1):
            b += L(f"M{50 + s * 16} {c}l{s * 17} {-9 + i * 9}l{s * 6} {-7 + i * 9}", 5.4)
    b += ell(50, 56, 24, 30 * lang_, farbe, 4.6)
    if fluegel:
        b += L(f"M50 {56 - 29 * lang_:.0f}V{56 + 29 * lang_:.0f}", 3.6)
    b += muster + ell(50, 26, 15, 12, dunkel, 4.4)
    b += "".join(
        L(f"M{50 + s * 7} 16q{s * 3} -11 {s * 13} -11", 3.6)
        + ci(50 + s * 8, 24, 4.6, "#fff", 2.4)
        + ci(50 + s * 8, 23, 1.9, "#111", 0)
        for s in (-1, 1)
    )
    return b + kopf + extra


zeichen = lambda s, g=26, y=62, f="#111": txt(50, y, s, g, f)
KAEFER = {
    "klammerlaus": lambda: kaefer(
        "#f2b84b",
        "#a86a12",
        L("M43 46C35 54 35 62 43 71", 5.4) + L("M57 46C65 54 65 62 57 71", 3.6, "#c98f2a"),
        fluegel=False,
    ),
    "doppelpunktfloh": lambda: kaefer(
        "#7a4a9c", "#4a2766", ci(50, 47, 6.4, "#fff", 3) + ci(50, 66, 6.4, "#fff", 3), fluegel=False, lang_=0.86
    ),
    "gaensemotte": lambda: "".join(
        P(
            f"M50 40C{50 + s * 24} 22 {50 + s * 46} 34 {50 + s * 42} 56C{50 + s * 38} 76 {50 + s * 12} 80 50 66Z",
            "#d9c7a0",
            4.4,
        )
        + L(f"M{50 + s * 20} 44l{s * 4} 11M{50 + s * 30} 44l{s * 4} 11", 5)
        for s in (-1, 1)
    )
    + kaefer("#b59a66", "#7c6538", lang_=0.8, beine=0, fluegel=False),
    "einrueckassel": lambda: kaefer(
        "#8fa3ad", "#566872", L("M30 46H70M27 56H73M30 67H70M36 77H64", 3.6), fluegel=False, lang_=1.05, beine=6
    ),
    "gleichling": lambda: kaefer("#57b894", "#1f7355", L("M38 51H62M38 64H62", 6), fluegel=False),
    "syntaxschabe": lambda: kaefer(
        "#9a5a3a", "#5f3118", L("M40 44l8 8l-8 8M53 66h10", 4.6, "#ffd9b8"), fluegel=False, lang_=1.1
    ),
    "namenswanze": lambda: P("M50 26L78 50L50 88L22 50Z", "#77b23c", 4.6)
    + kaefer("#8fcf52", "#3f7318", zeichen("ab", 20, 60), fluegel=False, lang_=0.74),
    "typenfalter": lambda: "".join(
        P(
            f"M50 48C{50 + s * 20} 18 {50 + s * 48} 22 {50 + s * 45} 44C{50 + s * 43} 60 {50 + s * 20} 60 50 54C{50 + s * 26} 60 {50 + s * 34} 82 {50 + s * 18} 84C{50 + s * 6} 82 50 66 50 58Z",
            ("#ef7d9d", "#5fa8e8")[s > 0],
            4.4,
        )
        for s in (-1, 1)
    )
    + txt(25, 50, "a", 21)
    + txt(75, 49, "5", 20)
    + kaefer("#5b4a6e", "#362849", lang_=0.72, beine=0, fluegel=False),
    "wertwurm": lambda: L("M24 78C40 96 52 60 66 72S86 60 78 46C70 32 54 40 50 26", 27)
    + L("M24 78C40 96 52 60 66 72S86 60 78 46C70 32 54 40 50 26", 18, "#f08a8a")
    + L("M36 74l-4 9M52 66l-3 9M70 66v9M74 48l9 -2M62 36l-3 -9", 3.4)
    + Gr(
        "translate(0 -2)",
        ell(47, 22, 16, 14, "#f6a5a5", 4.4)
        + ci(41, 19, 4.6, "#fff", 2.4)
        + ci(53, 19, 4.6, "#fff", 2.4)
        + ci(41, 20, 2, "#111", 0)
        + ci(53, 20, 2, "#111", 0)
        + L("M42 29q5 -3 10 0", 3),
    ),
    "nullfliege": lambda: "".join(
        Gr(f"translate(50 44) rotate({s * 38})", ell(0, 26 * 0.9, 12, 26, "#dff3ff", 3.8, e='opacity=".92"'))
        for s in (-1, 1)
    )
    + kaefer("#39464e", "#d2322b", ell(50, 58, 8, 12, "none", 5, "#fff"), fluegel=False, lang_=0.82),
    "indexhuepfer": lambda: "".join(
        L(f"M{50 + s * 16} 60l{s * 24} -22l{s * 8} 44", 7.4)
        + L(f"M{50 + s * 16} 60l{s * 24} -22l{s * 8} 44", 3, "#4f8f22")
        for s in (-1, 1)
    )
    + kaefer(
        "#8fd04a",
        "#3f7318",
        L("M30 48H70M28 60H72M32 72H68", 3.4) + txt(50, 58, "0", 11) + txt(50, 70, "1", 11),
        fluegel=False,
        lang_=1.02,
        beine=4,
    ),
    "punktmuecke": lambda: "".join(
        Gr(f"translate(50 42) rotate({s * 62})", ell(0, 27, 9, 25, "#e8f3f8", 3.6)) for s in (-1, 1)
    )
    + L("M50 14V-2", 4)
    + kaefer("#c0a487", "#6e5238", ci(50, 60, 6, "#111", 0), fluegel=False, lang_=0.94),
    "modulgrille": lambda: kaefer(
        "#4d7f5a",
        "#264d31",
        r(37, 42, 11, 11, GELB_P, 2, 3)
        + r(52, 42, 11, 11, "#e8483b", 2, 3)
        + r(37, 58, 11, 11, "#5fa8e8", 2, 3)
        + r(52, 58, 11, 11, "#fff", 2, 3),
        fluegel=False,
        lang_=1.08,
    ),
    "parameterameise": lambda: "".join(
        L(f"M50 {c}l{s * 24} {d}l{s * 6} 12", 5) for c, d in ((46, -8), (52, 4), (58, 16)) for s in (-1, 1)
    )
    + ell(50, 74, 18, 17, "#b8402a", 4.6)
    + txt(50, 81, "()", 17, "#fff")
    + ell(50, 50, 10, 11, "#b8402a", 4.4)
    + kaefer("#b8402a", "#7d2413", lang_=0.01, beine=0, fluegel=False),
    "endlosraupe": lambda: "".join(
        ci(50 + 27 * math.cos(w), 54 + 27 * math.sin(w), 12, "#8fd06a" if i % 2 else "#cdee8a", 4)
        for i, w in enumerate(-1.2 + j * 0.68 for j in range(8))
    )
    + ci(46, 26, 15, "#5fa043", 4.4)
    + ci(41, 23, 4.4, "#fff", 2.4)
    + ci(52, 23, 4.4, "#fff", 2.4)
    + ci(42, 24, 1.9, "#111", 0)
    + ci(53, 24, 1.9, "#111", 0)
    + L("M40 32q6 4 12 0M39 13l-5 -9M52 12l4 -10", 3.2),
    "denkzecke": lambda: kaefer("#5a6fb0", "#2f3f75", txt(50, 71, "?", 36, "#fff"), fluegel=False, lang_=0.92),
}
for _n, _f in KAEFER.items():
    if _n in ("punktmuecke", "indexhuepfer"):  # die ragen sonst über den Rand
        _f = lambda f=_f: Gr("translate(4 6) scale(.92)", f())
    merke(TEILE, f"kaefer-{_n}", 100, 100)(_f)


# ================= Terrarien für die Übersicht: 200 × 150, hell. Dunkel macht sie css/pythia.css =================
def blatt_(x, y, w=0, k=1, f="#4f9a38"):
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        P("M0 0C-12 -14 -10 -40 0 -54C10 -40 12 -14 0 0Z", f, 3.4) + L("M0 -4V-42", 2.2, "#2f6b1e"),
    )


def terrarium(
    innen,
    wand="#a9dcea",
    boden="#dcb875",
    pflanzen=((16, 128, -18, 1), (30, 128, 12, 0.8), (184, 128, 16, 0.95)),
    schild="",
):
    b = r(0, 0, 200, 150, wand, 0, 0) + P("M0 112C40 104 80 118 120 110S180 108 200 114V150H0Z", boden, 3.6)
    b += "".join(blatt_(x, y, w, k) for x, y, w, k in pflanzen) + innen
    # Glas und Rahmen
    b += L("M24 22L46 14M20 38L64 20", 4, "#ffffffaa")
    return b + P("M0 0H200V150H0Z M9 9V134H191V9Z", "#7a4f28", 4.2, e='fill-rule="evenodd"') + schild


tier_ = lambda f, *a, **o: f(*a, **o)
SCHILD = lambda t, x=100: r(x - len(t) * 5.4 - 9, 134, len(t) * 10.8 + 18, 15, "#fff3c4", 4, 2.6) + txt(x, 146, t, 12)
TERRARIEN = {
    1: lambda: terrarium(pythia(100, 132, 0.52, "freut"), "#bfe3f2"),
    2: lambda: terrarium(
        pythia(78, 132, 0.5, "redet", (0.6, 0))
        + r(112, 28, 66, 40, "#fff", 10, 3.4)
        + P("M118 64L106 76L128 67Z", "#fff", 3.2)
        + P("M119 62L112 70L127 64Z", "#fff", 0)
        + txt(145, 54, "Hallo!", 16),
        "#cfe9c4",
    ),
    3: lambda: terrarium(
        Gr(
            "translate(0 6)",
            L("M-4 118C60 104 130 118 204 100", 14) + L("M-4 118C60 104 130 118 204 100", 7, "#9a6a3a"),
        )
        + leon(104, 112, 0.72, "#5fa8e8", "#2f6fa8", "#cfe6fa", muster="zahl"),
        "#d9efc6",
        pflanzen=((22, 132, -10, 0.9),),
    ),
    4: lambda: terrarium(
        Gr(
            "translate(0 6)",
            L("M-4 118C60 104 130 118 204 100", 14) + L("M-4 118C60 104 130 118 204 100", 7, "#9a6a3a"),
        )
        + leon(94, 112, 0.72, blick=(0.6, -0.8))
        + txt(176, 44, "?", 34, "#1d7ca1"),
        "#f6e3b8",
        pflanzen=((186, 134, 12, 0.8),),
    ),
    5: lambda: terrarium(
        Gr("translate(112 2) scale(.52)", lampe()) + baerbel(94, 132, 0.52, "wohl"),
        "#ffe2a0",
        "#ecc77d",
        pflanzen=((20, 128, -10, 0.7),),
    ),
    6: lambda: terrarium(
        Gr(
            "translate(0 8)",
            L("M-4 122C60 108 130 122 204 104", 14) + L("M-4 122C60 108 130 122 204 104", 7, "#9a6a3a"),
        )
        + leon(60, 118, 0.42, "#e8707a", "#a83440", "#ffd9a0", muster="punkte")
        + leon(140, 113, 0.42),
        "#cbe6f7",
        pflanzen=(),
    ),
    7: lambda: terrarium(
        P("M38 58L52 22L66 58L32 35H72Z", "none", 4, "#e8483b") + hilde(88, 130, 0.62, farbe="#e8483b"),
        "#fbf3d5",
        "#d6c08a",
        pflanzen=((184, 130, 12, 0.8),),
    ),
    8: lambda: terrarium(
        P("M0 118C50 108 150 108 200 118V150H0Z", "#5fb4d9", 3.6) + kai(96, 136, 0.6, "auf"),
        "#d3ecc2",
        pflanzen=((20, 126, -14, 0.9), (186, 126, 14, 0.8)),
    ),
    9: lambda: terrarium(
        ci(160, 36, 17, "#fff2b0", 3) + happs(92, 128, 0.78), "#2f4c74", "#8f8a6e", pflanzen=((22, 130, -12, 0.8),)
    ),
    10: lambda: terrarium(
        ecki(84, 74, 0.62, 28) + Gr("translate(132 70) scale(.44) rotate(30 50 50)", KAEFER["denkzecke"]()),
        "#d9efe6",
        pflanzen=((184, 132, 10, 0.9),),
    ),
    11: lambda: terrarium(
        r(62, 62, 78, 50, "#4d7f9c", 10, 4)
        + P("M72 40H112L102 62H82Z", "#b8cbd5", 4)
        + r(140, 82, 22, 16, "#b8cbd5", 3, 3.6)
        + txt(101, 97, "f(x)", 22, "#fff")
        + ci(92, 30, 9, GELB_P, 3)
        + r(166, 98, 18, 18, "#e8483b", 3, 3),
        "#e6dcf3",
        pflanzen=((22, 130, -10, 1),),
    ),
    12: lambda: terrarium(
        otto(92, 130, 0.56)
        + r(134, 62, 44, 56, "#fff", 4, 3.4)
        + "".join(L(f"M146 {c}h24", 3) + txt(141, c + 4, str(i), 10) for i, c in enumerate((76, 88, 100, 112))),
        "#d5dfe6",
        pflanzen=((18, 128, -14, 0.8),),
    ),
    13: lambda: terrarium(
        r(76, 26, 98, 78, "#fff", 4, 3.6)
        + P("M76 44H174V66H76Z", "#fff1a8", 3)
        + L("M76 44L125 66L174 44M125 66V104M76 84H125", 3)
        + hilde(62, 130, 0.52, blick=(0.6, -0.8)),
        "#dfeccc",
        pflanzen=(),
    ),
    14: lambda: terrarium(
        L("M12 22Q100 56 188 22", 3)
        + "".join(
            P(f"M{q} {c}l12 {d}l-7 14Z", f, 2.8)
            for q, c, d, f in (
                (34, 29, 3, "#e8483b"),
                (62, 36, 2, GELB_P),
                (92, 39, 0, "#5fa8e8"),
                (122, 38, -2, "#8fd06a"),
                (150, 33, -3, "#e8483b"),
            )
        )
        + pythia(74, 132, 0.44, "freut")
        + kai(142, 132, 0.42, "auf"),
        "#ffe9c9",
        pflanzen=(),
    ),
}
for _n, _f in TERRARIEN.items():
    merke(TEILE, f"terrarium-{_n}", 200, 150)(_f)


# ================= „Wörtlich!“ in Stunde 1: Dinge, die Pythia benutzt =================
# Die Szene dazu baut js/werkzeuge/werkzeuge-2-6-1.js (LAGEN) aus diesen Teilen zusammen
@teil("wort-tuer", 92, 134)
def _():
    b = r(4, 4, 84, 128, "#b9874f", 6, 4.8) + r(18, 20, 56, 38, "#cfeefc", 6, 4) + L("M46 20V58M18 39H74", 3.4)
    return b + r(18, 72, 56, 46, "#a37440", 5, 3.4) + ci(76, 66, 5, GELB_P, 3.4)


def fisch(x, y, k=1, f="#ff9d5c"):
    return Gr(
        f"translate({x} {y}) scale({k})",
        P("M22 0L38 -13V13Z", f, 4)
        + ell(4, 0, 22, 12, f, 4.2)
        + ci(-8, -3, 2.6, "#111", 0)
        + L("M4 -9C10 -3 10 3 4 9", 3),
    )


def eimer_(offen):
    b = ""
    if offen:
        b += Gr("translate(40 38) rotate(-64)", fisch(0, 0, 0.72)) + Gr(
            "translate(66 36) rotate(-112)", fisch(0, 0, 0.72, "#ff9d5c")
        )
    b += P("M16 42H88L80 112Q78 118 72 118H32Q26 118 24 112Z", "#e8483b", 4.8) + P("M22 78H82L79 98H25Z", "#fff", 3.6)
    b += txt(52, 94, "Fische", 14)
    if offen:
        return b + L("M16 43H88", 5) + Gr("translate(107 84) rotate(70)", ell(0, 0, 33, 7, "#b9281c", 4.4))
    return b + ell(52, 40, 42, 9, "#b9281c", 4.6) + r(43, 24, 18, 9, "#b9281c", 4, 4)


merke(TEILE, "wort-eimer-zu", 132, 122)(lambda: eimer_(False))
merke(TEILE, "wort-eimer-auf", 132, 122)(lambda: eimer_(True))


@teil("wort-fisch", 74, 40)
def _():
    return fisch(27, 20, 1)


def wortlampe(wie):
    """Bärbels Lampe beim Wechseln: flackert, heiss, kalt, leer, neu, an"""
    if wie == "an":
        return lampe(True)
    b = L("M60 0V22", 7) + L("M60 0V22", 3, "#6f808a")
    if wie == "flackert":
        b += P("M34 62L16 112H104L86 62Z", "#fff3c0", 0, e='opacity=".75"')
    b += P("M60 18C80 18 92 38 96 62H24C28 38 40 18 60 18Z", "#d5472f", 4.4)
    b += ell(60, 62, 36, 8, "#fff3b8" if wie == "flackert" else "#dfe6ea", 4)
    if wie == "leer":
        return b + r(53, 60, 14, 12, "#8f9ba2", 3, 3.6)
    farbe = {"flackert": "#f2b63c", "neu": "#eef7fb"}.get(wie, "#8b7a63")
    b += ci(60, 68, 13, farbe, 4)
    if wie == "flackert":
        b += L("M84 74l9 5l-6 5l9 6M36 74l-9 5l6 5l-9 6", 4, "#d98a00")
    if wie == "heiss":
        b += "".join(L(f"M{x} 98q-5 -6 0 -12", 4, "#d3261b") for x in (46, 60, 74))
    if wie == "neu":
        b += L("M54 63q2 -4 6 -5", 3, "#fff")
    return b


for _n in ("flackert", "heiss", "kalt", "leer", "neu", "an"):
    merke(TEILE, f"wort-lampe-{_n}", 120, 122)(lambda n=_n: wortlampe(n))

for _n, _f, _y in (("an", "#6bbf3a", 22), ("aus", "#e8483b", 52)):
    merke(TEILE, f"wort-schalter-{_n}", 64, 100)(
        lambda n=_n, f=_f, y=_y: txt(32, 14, "Strom", 14)
        + r(8, 20, 48, 74, "#f4f7f8", 8, 4.6)
        + r(17, y + 6, 30, 32, f, 6, 4)
        + txt(32, y + 28, n, 13, "#fff")
    )


def karton(voll):
    b = P("M10 34L24 14H86L100 34Z", "#a5753d", 4.4)
    if voll:
        b += Gr(
            "translate(55 24)",
            r(-7, 6, 14, 12, "#8f9ba2", 3, 3.4) + ci(0, -4, 13, "#eef7fb", 4) + L("M-6 -9q2 -4 6 -5", 3, "#fff"),
        )
    return b + r(10, 34, 90, 46, "#d6a15f", 4, 4.6) + txt(55, 63, "neu" if voll else "leer", 17)


merke(TEILE, "wort-karton-voll", 110, 84)(lambda: karton(True))
merke(TEILE, "wort-karton-leer", 110, 84)(lambda: karton(False))


@teil("wort-birne", 50, 60)
def _():
    return (
        r(17, 36, 16, 18, "#8f9ba2", 3, 3.6)
        + L("M17 43H33M17 49H33", 2.6)
        + ci(25, 23, 17, "#8b7a63", 4.2)
        + L("M18 26l5 -6l5 6l5 -6", 3)
    )


def haustuer(offen):
    b = r(4, 4, 112, 150, "#8a6236", 6, 4.8)
    if not offen:
        b += r(16, 16, 88, 138, "#3aa01e", 4, 4.6) + r(30, 32, 60, 40, "#cfeefc", 5, 4) + ci(92, 92, 5.4, GELB_P, 3.6)
        return b + txt(60, 128, "zu", 20, "#fff")
    b += r(16, 16, 88, 138, "#1d2c44", 4, 4.6)
    return (
        b
        + P("M16 16L44 30V146L16 154Z", "#2f8a17", 4.6)
        + ci(38, 92, 4, GELB_P, 3.4)
        + txt(74, 92, "offen", 17, "#fff")
    )


merke(TEILE, "wort-haustuer-zu", 120, 158)(lambda: haustuer(False))
merke(TEILE, "wort-haustuer-auf", 120, 158)(lambda: haustuer(True))

for _n, _f, _w in (
    ("zu", "#e8483b", "M16 34V22a14 14 0 0 1 28 0V34"),
    ("auf", "#6bbf3a", "M16 34V20a14 14 0 0 1 27 -5"),
):
    merke(TEILE, f"wort-schloss-{_n}", 60, 76)(
        lambda f=_f, w=_w: L(w, 10)
        + L(w, 4, "#c3cdd3")
        + r(7, 32, 46, 38, f, 7, 4.6)
        + ci(30, 48, 5, "#111", 0)
        + L("M30 50V59", 5)
    )


@teil("wort-mond", 130, 70)
def _():
    b = P("M92 8A26 26 0 1 0 116 46A22 22 0 1 1 92 8Z", "#fff2b0", 4)
    return b + "".join(
        P(f"M{x} {y}l3 7l7 3l-7 3l-3 7l-3 -7l-7 -3l7 -3Z", "#fff2b0", 0) for x, y in ((22, 6), (48, 34), (14, 46))
    )


# ================= Titelbilder =================
_schrift = TTFont("/usr/share/fonts/truetype/google-fonts/ofl/comicrelief/ComicRelief-Bold.ttf")


def laenge(s, g):
    """Breite eines Textes in der Schrift von txt"""
    return sum(_schrift["hmtx"][_schrift.getBestCmap()[ord(c)]][0] for c in s) * g / _schrift["head"].unitsPerEm


def schirm(x, y, b, h, zeilen, g=15, farbe="#13232c"):
    """Bildschirm mit Programmtext. zeilen: Listen aus (Text, Farbe)"""
    t = (
        r(x, y, b, h, farbe, 9, 4.6)
        + r(x, y, b, 17, "#d9ebf7", 7, 4)
        + "".join(ci(x + 12 + i * 12, y + 8.5, 3.6, c, 2) for i, c in enumerate(("#e8483b", GELB_P, "#8fd06a")))
    )
    for i, z in enumerate(zeilen):
        q = x + 13
        for s, c in z:
            q += (len(s) - len(s.lstrip())) * g * 0.62
            s = s.strip()
            t += txt(q, y + 38 + i * g * 1.5, s, g, c, anchor=0)
            q += laenge(s, g) + (0 if s == "print" else g * 0.34)
    return t


CW, CT, CF, CN, CZ = "#ff9d5c", "#9fe08a", "#d9a6f2", "#f3f7f8", "#8fd3f5"
ZWEIG = lambda y=212: L(f"M-8 {y}C110 {y - 22} 250 {y + 12} 400 {y - 18}", 24) + L(
    f"M-8 {y}C110 {y - 22} 250 {y + 12} 400 {y - 18}", 15, "#9a6a3a"
)
BODEN = lambda f="#dcb875", y=206: P(
    f"M-6 {y}C80 {y - 14} 150 {y + 8} 230 {y - 4}S350 {y - 10} 398 {y + 2}V262H-6Z", f, 4.4
)
gruen = lambda *K: "".join(blatt_(x, y, w, k) for x, y, w, k in K)


@titel("i261")
def _():
    """Auf der Klassenseite steht die Überschrift in zwei langen oder drei kurzen Zeilen, links unten ein Schild. Frei ist
    nur, was rechts unter y = 118 oder links zwischen y = 160 und 202 liegt"""
    b = W("#bfe3f2") + BODEN(y=196) + gruen((378, 200, 18, 1.5), (360, 204, -12, 1.1))
    b += r(16, 163, 190, 38, "#13232c", 9, 4.6) + txt(30, 187, "while", 16, CW, anchor=0)
    b += txt(36 + laenge("while", 16), 187, "hunger > 0:", 16, CN, anchor=0)
    return b + pythia(306, 248, 0.655, "redet", (0.8, 0.5), hals=62, schwanz="zeigt", spiegel=True)


@titel("i261-1")
def _():
    """Gieß die Blume. Wie lange, hat niemand gesagt"""
    b = (
        W("#e4f1d8")
        + BODEN()
        + P("M-6 150C60 140 120 160 190 150S330 142 398 152V262H-6Z", "#7fc4e8", 4.4, e='opacity=".9"')
    )
    blume = (
        L("M0 0C6 -30 -6 -50 2 -76", 8)
        + L("M0 0C6 -30 -6 -50 2 -76", 4, "#4f9a38")
        + "".join(Gr(f"translate(2 -84) rotate({w})", ell(0, -17, 10, 15, "#ff8fb0", 3.8)) for w in range(0, 360, 60))
        + ci(2, -84, 12, GELB_P, 3.8)
    )
    b += Gr(
        "translate(310 180) scale(.94)",
        blume + ci(-2, -87, 2.2, "#111", 0) + ci(6, -87, 2.2, "#111", 0) + L("M-2 -78q4 -4 8 0", 2.6),
    )
    b += pythia(
        98,
        242,
        0.76,
        "freut",
        schwanz="hoch",
        haelt=Gr(
            "translate(6 -26) rotate(18)",
            P("M-28 -20H24V26H-28Z", "#e8483b", 4.4)
            + L("M-28 -10C-48 -14 -48 18 -28 16", 7)
            + L("M24 6L56 -18", 11)
            + L("M24 6L56 -18", 4, "#e8483b")
            + ell(59, -20, 6, 10, "#e8483b", 4),
        ),
    )
    b += "".join(L(f"M{236 + i * 10} {104 + i * 3}l{5 + i} {20 + i * 4}", 4, "#3f9fd0") for i in range(3))
    return (
        b
        + P("M-6 176C60 166 120 186 190 176S330 168 398 178V262H-6Z", "#5fb0dd", 0, e='opacity=".55"')
        + L("M20 190q14 -8 28 0M330 200q14 -8 28 0M196 214q14 -8 28 0", 4, "#fff")
    )


@titel("i261-2")
def _():
    b = W("#d3ecc2") + BODEN() + gruen((372, 214, 14, 1.3), (350, 218, -14, 1))
    b += (
        P("M216 96L186 122L216 118Z", "#fff", 4.8)
        + r(212, 70, 150, 70, "#fff", 22, 4.8)
        + L("M212.500 101V114", 6, "#fff")
        + txt(287, 115, "Hallo!", 30)
    )
    b += (
        r(206, 162, 164, 44, "#13232c", 9, 4.6)
        + txt(219, 191, "print", 18, CF, anchor=0)
        + txt(221 + laenge("print", 18), 191, '("Hallo!")', 18, CT, anchor=0)
    )
    return b + pythia(104, 238, 0.77, "redet", (1, -0.2))


@titel("i261-3")
def _():
    b = W("#ead9f5") + r(-6, 216, 402, 44, "#b9874f", 0, 4.4)
    faecher = (
        ("tier", '"Leon"', "#8fd06a"),
        ("alter", "4", "#5fa8e8"),
        ("temp", "28.5", "#ff9d5c"),
        ("satt", "True", GELB_P),
    )
    b += r(196, 64, 178, 156, "#a56a32", 8, 4.8)
    for i, (n, w, f) in enumerate(faecher):
        x, y = 206 + (i % 2) * 82, 71 + (i // 2) * 73
        auf = i == 1
        b += r(x, y, 76, 68, "#6b3f1c", 5, 4)
        dy = 7 if auf else 0
        b += (
            r(x + 3, y + 23 + dy, 70, 42, f, 5, 4)
            + r(x + 14, y + 28 + dy, 48, 17, "#fff", 4, 3)
            + txt(x + 38, y + 41 + dy, n, 12.5)
            + ell(x + 38, y + 55 + dy, 8, 4.4, "#fff3c4", 3.2)
        )
        b += txt(x + 38, y + 17 + (3 if auf else 0), w, 15 if len(w) < 6 else 12.5, "#fff")
    return b + leon(98, 212, 0.86, "#5fa8e8", "#2f6fa8", "#cfe6fa", muster="zahl", blick=(1, 0.3))


@titel("i261-4")
def _():
    b = W("#fbe9c4") + ZWEIG() + gruen((14, 206, -30, 1.2))
    b += (
        r(20, 68, 86, 52, "#fff", 14, 4.6)
        + txt(63, 106, '"12"', 27, "#13702b")
        + L("M118 94H146M136 84L148 94L136 104", 5)
    )
    b += leon(200, 206, 0.8, "#7fc241", muster="streifen", blick=(0.4, -0.9))
    return (
        b
        + r(302, 68, 70, 52, "#fff", 14, 4.6)
        + txt(337, 106, "12", 29, "#0b5c8a")
        + L("M262 94H290M280 84L292 94L280 104", 5)
    )


@titel("i261-5")
def _():
    b = W("#ffe2a0") + BODEN("#ecc77d") + L("M108 -4V66", 5) + Gr("translate(66 48) scale(.84)", lampe())
    b += baerbel(118, 240, 0.7)
    b += P("M288 68L360 112L288 156L216 112Z", "#fff1a8", 4.8) + txt(288, 109, "zu", 18) + txt(288, 129, "kalt?", 18)
    b += L("M216 112H202V174M360 112H374V174", 5) + L("M194 164L202 176L210 164M366 164L374 176L382 164", 5)
    b += (
        r(174, 180, 66, 34, "#8fd06a", 8, 4.4)
        + txt(207, 203, "an", 18)
        + r(320, 180, 62, 34, "#c3cdd3", 8, 4.4)
        + txt(351, 203, "aus", 18)
    )
    return b + txt(204, 104, "ja", 14) + txt(368, 102, "nein", 14)


@titel("i261-6")
def _():
    b = W("#cbe6f7") + ZWEIG(136) + Gr("translate(0 94)", ZWEIG(136))
    b += leon(98, 127, 0.55, "#e8707a", "#a83440", "#ffd9a0", muster="punkte") + leon(
        262, 132, 0.55, "#ffcf3f", "#c98f12", "#fff3b8"
    )
    b += leon(92, 221, 0.55) + leon(258, 226, 0.55, "#8a7ad8", "#4f3fa0", "#d9d2f7", muster="punkte")
    return b + "".join(
        r(x, y, w, 26, "#fff", 8, 3.8) + txt(x + w / 2, y + 19, t, 15)
        for x, y, w, t in ((166, 72, 44, "if"), (328, 68, 52, "elif"), (160, 166, 52, "elif"), (324, 164, 56, "else"))
    )


@titel("i261-7")
def _():
    b = W("#fbf6e4") + L(
        "".join(f"M{x} 0V251" for x in range(30, 390, 40)) + "".join(f"M0 {y}H390" for y in range(18, 251, 40)),
        1.6,
        "#d9e3cf",
    )
    P_ = [
        (270 + 82 * math.cos(math.radians(-90 + i * 144)), 116 + 82 * math.sin(math.radians(-90 + i * 144)))
        for i in range(6)
    ]
    b += P("M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in P_[:5]) + "Z", "#ffe98a", 0, e='fill-rule="nonzero"')
    b += L("M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in P_), 8, "#e8483b")
    return (
        b
        + hilde(106, 222, 0.98, farbe="#e8483b", blick=(1, -0.3))
        + ci(36, 226, 0, "#e8483b", 0)
        + P("M10 232C20 224 40 226 48 232C40 240 18 240 10 232Z", "#e8483b", 3.6)
    )


@titel("i261-8")
def _():
    b = (
        W("#d9efc6")
        + P("M-6 190C60 178 130 196 200 188S330 180 398 190V262H-6Z", "#5fb4d9", 4.4)
        + gruen((372, 196, 12, 1.4))
    )
    b += kai(122, 234, 1.04, "auf")
    b += fisch(262, 100, 1) + fisch(318, 76, 0.86, GELB_P) + fisch(360, 112, 0.8, "#ff8fb0")
    return b + r(236, 142, 132, 34, "#13232c", 9, 4.4) + txt(302, 165, "while hunger:", 15.5, CW)


@titel("i261-9")
def _():
    b = (
        W("#26405f")
        + ci(328, 52, 28, "#fff2b0", 4.4)
        + "".join(
            ci(x, y, 2.4, "#fff", 0) for x, y in ((40, 30), (96, 58), (160, 26), (226, 60), (262, 24), (372, 110))
        )
    )
    b += P("M-6 176H398V262H-6Z", "#6b6f5c", 4.4) + "".join(
        L(f"M{x} 176L{x - 26} 252", 3, "#54584a") for x in range(20, 420, 62)
    )
    b += (
        Gr("translate(232 104) scale(1.36)", schlafz(gast_kroete(True), True))
        + Gr("translate(314 112) scale(1.18)", gast_gecko(False))
        + Gr("translate(338 92) scale(.66)", TEILE["hunger"][0]())
    )
    b += P("M160 128L262 96V214L160 176Z", "#fff2b0", 0, e='opacity=".35"')
    return b + happs(104, 228, 1.2)


@titel("i261-10")
def _():
    b = W("#d9efe6") + schirm(
        146,
        68,
        222,
        156,
        [
            [("def", CW), ("futter(tier)", CN)],
            [("    if", CW), ('tier = "Kai":', CN)],
            [("        return", CW), ("12", CZ)],
            [("    retrun", CN), ("3", CZ)],
            [("print", CF), ("(futer(5)", CN)],
        ],
        14,
    )
    b += (
        Gr("translate(318 82) scale(.4) rotate(28 50 50)", KAEFER["doppelpunktfloh"]())
        + Gr("translate(268 122) scale(.4) rotate(-20 50 50)", KAEFER["gleichling"]())
        + Gr("translate(302 172) scale(.42) rotate(38 50 50)", KAEFER["klammerlaus"]())
    )
    return b + ecki(72, 172, 0.92, 34, blick=(0.5, -0.6))


@titel("i261-11")
def _():
    b = W("#e6dcf3") + BODEN("#c9b8de")
    b += ci(210, 82, 17, GELB_P, 4.6) + txt(210, 89, "5", 21) + P("M172 98H248L228 126H192Z", "#b8cbd5", 4.8)
    b += (
        r(146, 126, 128, 84, "#4d7f9c", 14, 4.8)
        + r(274, 150, 38, 34, "#b8cbd5", 5, 4.6)
        + r(160, 210, 26, 14, "#39464e", 4, 4)
        + r(234, 210, 26, 14, "#39464e", 4, 4)
    )
    b += (
        txt(210, 163, "quadrat", 20, "#fff")
        + ci(172, 188, 7, "#8fd06a", 3.4)
        + ci(194, 188, 7, GELB_P, 3.4)
        + ci(216, 188, 7, "#e8483b", 3.4)
        + L("M232 188H258", 4, "#cfe6f2")
    )
    b += r(324, 147, 52, 40, "#8fd06a", 9, 4.6) + txt(350, 175, "25", 23)
    return b + pythia(74, 238, 0.7, "freut", (1, 0))


@titel("i261-12")
def _():
    b = W("#d5dfe6") + r(-6, 206, 402, 54, "#8f9ba2", 0, 4.4)
    G_ = (gast_gecko, gast_schlange, gast_frosch, gast_kroete)
    for i, g in enumerate(G_):
        x = 128 + i * 64
        b += (
            r(x, 104, 60, 68, ("#d9efc6", "#fbe9c4", "#cbe6f7", "#ead9f5")[i], 6, 4.4)
            + Gr(f"translate({x + 1} 109)", g(False))
            + r(x + 17, 176, 26, 24, "#fff", 5, 3.8)
            + txt(x + 30, 194, str(i), 17)
        )
    b += txt(256, 90, "tiere = [ … ]", 21)
    return b + otto(66, 240, 0.88)


@titel("i261-13")
def _():
    b = r(176, 20, 194, 206, "#fff", 6, 4.8)
    b += (
        P("M190 34H356V62H190Z", "#dff3cf", 3.8)
        + txt(273, 54, "Eingabe: tier", 15)
        + P("M190 62H356V106H190Z", "#fff1a8", 3.8)
        + L("M190 62L273 106L356 62", 3.8)
        + txt(273, 82, "hungrig?", 14)
    )
    b += (
        r(190, 106, 83, 44, "#fff", 0, 3.8)
        + r(273, 106, 83, 44, "#fff", 0, 3.8)
        + txt(231, 133, "füttern", 14)
        + P("M190 150H356V178H212V212H190Z", "#cfe8f8", 3.8)
        + txt(273, 169, "Wiederhole", 14)
        + r(212, 178, 144, 34, "#fff", 0, 3.8)
    )
    b = W("#dfeccc") + Gr("translate(52 52) scale(.86)", b)
    b += pythia(92, 240, 0.76, "ruhig", (1, -0.2), schwanz="zeigt", haelt=Gr("rotate(38)", bleistift(-8, -16, 0, 0.7)))
    return b


@titel("i261-14")
def _():
    b = W("#ffe9c9") + BODEN()
    b += L("M-4 64Q195 120 394 64", 3.6) + "".join(
        P(f"M{q} {64 + 28 * (1 - ((q - 195) / 199) ** 2):.0f}l24 0l-12 20Z", f, 3.8)
        for q, f in zip(range(18, 380, 40), ("#e8483b", GELB_P, "#5fa8e8", "#8fd06a", "#e8707a") * 2)
    )
    b += kai(306, 232, 0.72, "auf", spiegel=True) + hilde(70, 236, 0.56, farbe="#5fa8e8") + leon(346, 246, 0.0001)
    b += pythia(190, 238, 0.74, "freut", neigung=-4)
    b += Gr("translate(58 134)", ecki(0, 0, 0.46, -24, blick=(0.6, 0)))
    return b + "".join(
        P(f"M{x} {y}l4 9l10 1l-7.500 6.500l2.500 10l-9 -5.500l-9 5.500l2.500 -10l-7.500 -6.500l10 -1Z", GELB_P, 2.8)
        for x, y in ((268, 104), (112, 112), (352, 100))
    )


# ================= Leon in den Farben der Datentypen =================
LEONS = {
    "neutral": ("#c9d3d8", "#8b9aa3", "#eef3f5", "streifen"),
    "int": ("#5fa8e8", "#2f6fa8", "#cfe6fa", "zahl"),
    "float": ("#ff9d5c", "#c4622a", "#ffe0c7", "punkte"),
    "str": ("#7fc241", "#4f8f22", "#d9f07a", "streifen"),
    "bool": ("#ffd23f", "#c98f12", "#fff3b8", "punkte"),
}
for _n, (_a, _b, _c, _mu) in LEONS.items():
    merke(TEILE, f"leon-{_n}", 250, 170)(
        lambda a=_a, b=_b, c=_c, m=_mu: L("M-4 142C60 128 180 146 254 134", 18)
        + L("M-4 142C60 128 180 146 254 134", 10, "#9a6a3a")
        + leon(120, 132, 1, a, b, c, muster=m)
    )


# ================= Szenen zu den Lesetexten, 520 × 420 =================
def nacht(b=520, h=420):
    return r(0, 0, b, h, "#1d2f3a", 0, 0) + P(f"M0 {h - 70}H{b}V{h}H0Z", "#33474f", 4)


def augenpaar(x, y, k=1):
    return Gr(
        f"translate({x} {y}) scale({k})",
        "".join(ci(s * 12, 0, 8.5, "#ffe98a", 0) + ell(s * 12, 0, 2.6, 6, "#111", 0) for s in (-1, 1)),
    )


@teil("szene-stromausfall")
def _():
    b = nacht()
    for i in range(3):
        for j in range(2):
            x, y = 26 + i * 164, 24 + j * 132
            b += r(x, y, 146, 112, "#24404d", 6, 4.4) + r(x + 8, y + 8, 130, 92, "#14222b", 3, 3)
            b += augenpaar(
                x + (50, 88, 64, 96, 52, 80)[i + j * 3],
                y + (54, 66, 44, 60, 62, 50)[i + j * 3],
                (1, 0.8, 1.15, 0.7, 1.2, 0.9)[i + j * 3],
            )
    b += P("M214 300L520 150V420H330Z", "#fff2b0", 0, e='opacity=".28"')
    b += pythia(
        150,
        412,
        1.16,
        "stutzt",
        (1, 0.2),
        schwanz="zeigt",
        haelt=Gr(
            "rotate(-24)",
            r(-12, -9, 46, 18, "#e8483b", 5, 4.2)
            + P("M34 -9L52 -18V18L34 9Z", "#6f808a", 4.2)
            + P("M52 -18L60 -20V20L52 18Z", "#fff2b0", 3.4),
        ),
    )
    return b


@teil("szene-dolmetscherin")
def _():
    """Links ein Befehl, rechts tut die Station etwas. In der Mitte Pythia"""
    b = r(0, 0, 520, 420, "#dff0f8", 0, 0) + P("M0 346H520V420H0Z", "#c3dbe6", 4)
    b += (
        r(18, 60, 158, 70, "#fff", 14, 4.6)
        + P("M150 128L188 152L174 122Z", "#fff", 4.6)
        + P("M150 124L180 144L172 118Z", "#fff", 0)
    )
    b += txt(97, 104, "lampe_an()", 23, "#7a1fa2")
    b += pythia(262, 398, 1.2, "redet", (0, 0))
    b += Gr("translate(362 20) scale(1.16)", lampe()) + baerbel(436, 400, 0.92, "wohl")
    return b


@teil("szene-schublade")
def _():
    b = r(0, 0, 520, 420, "#f1e6fa", 0, 0) + P("M0 356H520V420H0Z", "#d9c7e8", 4)
    b += r(206, 34, 290, 330, "#a56a32", 10, 5)
    for i, (n, w, a) in enumerate(
        (("tier", '"Leon"', "Text"), ("alter", "4", "Ganzzahl"), ("satt", "True", "Wahrheitswert"))
    ):
        y = 50 + i * 104
        b += (
            r(222, y, 258, 90, "#6b3f1c", 6, 4)
            + r(228, y + 6, 104, 78, "#ffd84a", 6, 4.4)
            + txt(280, y + 44, n, 25)
            + ell(280, y + 64, 13, 6, "#fff3c4", 3.6)
        )
        b += r(340, y + 6, 134, 78, "#fff", 6, 4) + txt(407, y + 46, w, 26) + txt(407, y + 70, a, 14, "#55707d")
    return b + pythia(104, 402, 1.06, "ruhig", (1, -0.3), schwanz="zeigt")


@teil("szene-eva")
def _():
    b = r(0, 0, 520, 420, "#e6f4dc", 0, 0) + P("M0 340H520V420H0Z", "#c8dfb4", 4)
    b += (
        r(14, 92, 132, 118, "#fff", 12, 4.8)
        + txt(80, 72, "Eingabe", 26)
        + "".join(r(26 + i * 28, 108 + j * 28, 23, 22, "#eaf1f5", 5, 3) for i in range(4) for j in range(3))
        + r(42, 192 - 1, 76, 12, "#eaf1f5", 5, 3)
    )
    b += txt(260, 72, "Verarbeitung", 26) + pythia(260, 372, 1.14, "ruhig")
    b += (
        r(374, 92, 132, 104, "#13232c", 10, 4.8)
        + txt(440, 72, "Ausgabe", 26)
        + txt(388, 132, "240 g", 24, "#9fe08a", anchor=0)
        + txt(388, 166, "Fisch", 24, "#9fe08a", anchor=0)
        + P("M420 196H460L468 222H412Z", "#9fb0b9", 4.4)
    )
    return b + L("M156 150H184M174 138L186 150L174 162M336 150H362M352 138L364 150L352 162", 6)


@teil("szene-motte")
def _():
    """Nachempfundenes Logbuch mit einer Motte"""
    b = (
        r(0, 0, 520, 420, "#e9dcc3", 0, 0)
        + P("M34 40H486V384H34Z", "#fdf7e6", 5)
        + L("".join(f"M60 {y}H460" for y in range(96, 370, 34)), 1.8, "#a9c3d2")
        + L("M112 40V384", 2.4, "#e59a8f")
    )
    b += txt(62, 84, "9.9.", 21, "#2f4f7c", anchor=0) + txt(126, 84, "1947", 21, "#2f4f7c", anchor=0)
    b += (
        Gr("translate(178 128) scale(1.5)", KAEFER["gaensemotte"]()) + r(196, 158, 114, 27, "#fff8c9", 2, 2.4)
        if False
        else ""
    )
    b += Gr("translate(182 108) scale(1.66)", KAEFER["gaensemotte"]())
    b += Gr("translate(262 196) rotate(-9)", P("M-104 -11H104V11H-104Z", "#fff6b8", 2.6, e='opacity=".85"'))
    return b + txt(262, 322, "Echter Käfer gefunden!", 23, "#2f4f7c") + ecki(440, 300, 0.74, -28, blick=(-1, 0))


@teil("szene-automat")
def _():
    b = r(0, 0, 520, 420, "#ece4f7", 0, 0) + P("M0 344H520V420H0Z", "#cfc0e4", 4)
    b += (
        r(150, 138, 210, 160, "#4d7f9c", 18, 5)
        + P("M186 74H324L292 138H218Z", "#b8cbd5", 5)
        + r(360, 194, 62, 52, "#b8cbd5", 6, 5)
        + r(174, 298, 38, 26, "#39464e", 5, 4)
        + r(300, 298, 38, 26, "#39464e", 5, 4)
    )
    b += (
        txt(255, 204, "flaeche", 32, "#fff")
        + ci(192, 254, 10, "#8fd06a", 4)
        + ci(222, 254, 10, GELB_P, 4)
        + ci(252, 254, 10, "#e8483b", 4)
        + L("M284 254H330", 5, "#cfe6f2")
    )
    b += ci(228, 42, 25, GELB_P, 5) + txt(228, 52, "3", 29) + ci(284, 40, 25, "#ff9d5c", 5) + txt(284, 50, "4", 29)
    b += (
        r(436, 188, 70, 62, "#8fd06a", 12, 5)
        + txt(471, 230, "12", 32)
        + txt(74, 50, "Parameter", 21)
        + L("M130 44H190M180 35L192 44L180 53", 4.4)
        + txt(452, 160, "Rückgabe", 21)
    )
    return b + pythia(76, 400, 0.78, "freut", (1, 0))


@teil("szene-liste")
def _():
    b = r(0, 0, 520, 420, "#dfe8ed", 0, 0) + P("M0 330H520V420H0Z", "#a9b7be", 4) + txt(260, 64, "tiere", 34)
    b += L("M46 90H30V258H46M474 90H490V258H474", 7)
    for i, g in enumerate((gast_gecko, gast_schlange, gast_frosch, gast_kroete)):
        x = 52 + i * 106
        b += (
            r(x, 96, 98, 110, ("#d9efc6", "#fbe9c4", "#cbe6f7", "#ead9f5")[i], 8, 5)
            + Gr(f"translate({x + 4} 110) scale(1.5)", g(False))
            + r(x + 28, 214, 42, 40, "#fff", 8, 4.6)
            + txt(x + 49, 243, str(i), 26)
        )
        b += L(f"M{x + 102} 240q-3 12 -8 16", 5) if i < 3 else ""
    return b + otto(84, 412, 0.62) + txt(330, 306, "Gezählt wird ab 0", 26)


@teil("szene-schleife")
def _():
    """Hilde läuft ein Quadrat: viermal dasselbe"""
    b = r(0, 0, 520, 420, "#fbf6e4", 0, 0) + L(
        "".join(f"M{x} 0V420" for x in range(20, 520, 40)) + "".join(f"M0 {y}H520" for y in range(20, 420, 40)),
        1.8,
        "#dde7d2",
    )
    b += P("M140 60H380V300H140Z", "none", 11, "#3aa01e") + "".join(
        ci(x, y, 21, GELB_P, 5) + txt(x, y + 9, str(i), 25)
        for i, (x, y) in enumerate(((380, 300), (380, 60), (140, 60), (140, 300)))
    )
    b += Gr("translate(214 246) scale(1.02)", TEILE["hilde-oben"][0]())
    return (
        b
        + txt(260, 156, "vor und drehen", 27)
        + txt(260, 192, "4-mal", 27)
        + r(96, 352, 328, 46, "#13232c", 10, 4.6)
        + txt(260, 383, "for i in range(4):", 24, CW)
    )


# ================= Figuren einzeln =================
figur("pythia", -92, -242, 184, 250)(lambda: pythia(0, 0, 1))
figur("pythia-redet", -92, -242, 184, 250)(lambda: pythia(0, 0, 1, "redet"))
figur("pythia-freut", -90, -242, 208, 250)(lambda: pythia(0, 0, 1, "freut", neigung=-5, schwanz="hoch"))
figur("pythia-stutzt", -92, -242, 184, 250)(lambda: pythia(0, 0, 1, "stutzt", (0, 0.4), neigung=8))
figur("hilde", -98, -120, 236, 126)(lambda: hilde(0, 0, 1))
figur("leon", -112, -126, 236, 168)(lambda: leon(0, 0, 1))
figur("baerbel", -82, -172, 226, 178)(lambda: baerbel(0, 0, 1))
figur("baerbel-kalt", -106, -172, 250, 178)(lambda: baerbel(0, 0, 1, "kalt"))
figur("kai", -134, -172, 240, 178)(lambda: kai(0, 0, 1))
figur("kai-hunger", -134, -172, 240, 178)(lambda: kai(0, 0, 1, "auf"))
figur("kai-satt", -134, -172, 240, 178)(lambda: kai(0, 0, 1, bauch=1, zu=True))
figur("otto", -98, -208, 186, 228)(lambda: otto(0, 0, 1))
figur("ecki", -78, -106, 156, 242)(lambda: ecki(0, 0, 1))
figur("happs", -64, -142, 140, 146)(lambda: happs(0, 0, 1))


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

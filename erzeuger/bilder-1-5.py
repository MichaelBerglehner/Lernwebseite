"""Bilder für Modul 1.5 (Die Pixakothek): Gemälde zum Bearbeiten, Beweisstücke, Aufkleber, Titelbilder.

Aufruf im Ordner der Webseite: python3 erzeuger/bilder-1-5.py               alles
                               python3 erzeuger/bilder-1-5.py i15-4 abend   nur diese Bilder

Ergebnis:
  bilder/informatik/i15.svg, i15-1.svg …   Titelbilder der Kacheln
  bilder/pixakothek/*.jpg, *.png           Bilder für die Pixelwerkstatt und für die Spiele
  bilder/pixakothek/*.svg                  Beweisstücke und Zeichnungen

Alle Bausteine kommen aus bilder-1-3.py und muenchen.py, die Tiere aus bilder/bloecke. Kurze Namen von dort:
P Pfad, L Linie, ci Kreis, r Rechteck, txt Text, Gr Gruppe, an(x, y, k, …) an eine Stelle setzen.
Die Stellen, die in inhalte/informatik/modul-1-5.js geprüft werden, stehen dort in Pixeln. Verschiebt man hier etwas,
muss man die Zahlen dort anpassen.
"""

# ruff: noqa: F821 (viele Namen kommen erst beim Laden von bilder-1-3.py dazu)
import importlib.util
import math
import random
import re
import sys
from pathlib import Path

_wunsch = sys.argv[1:]
sys.argv = ["x", "nichts"]
_s = importlib.util.spec_from_file_location("bilder13", Path(__file__).with_name("bilder-1-3.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("__")})
sys.argv = ["x"] + _wunsch
nur = _wunsch
ORDNER = Path("bilder/pixakothek")
TITEL, SZENEN, TEILE = {}, {}, {}


def merke(liste, name, *mass):
    def tu(f):
        liste[name] = (f, *mass)
        return f

    return tu


titel = lambda name: merke(TITEL, name)
szene = lambda name, b=900, h=600, art="jpg", faktor=1: merke(SZENEN, name, b, h, art, faktor)
teil = lambda name, b, h: merke(TEILE, name, b, h)


# ================= Bausteine =================
# Links, oben, rechts, unten in Prozent: So viel vom Feld füllt die Zeichnung aus
MASS = {
    "seite-wastl": (3, 32, 97, 70),
    "seite-fiona": (4, 23, 96, 75),
    "seite-fuchs": (6, 18, 96, 81),
    "rosi": (2, 11, 96, 95),
    "rosi-spielt": (10, 11, 90, 96),
    "robbe2": (6, 13, 94, 96),
    "seite-schnecke": (6, 24, 93, 78),
    "heinz": (1, 6, 99, 100),
    "gisela": (15, 8, 85, 97),
    "willi": (10, 11, 96, 89),
    "elefant": (1, 18, 99, 94),
    "giraffe": (20, 5, 84, 96),
    "loewe": (7, 6, 93, 92),
    "katze": (4, 20, 98, 82),
    "kuh": (9, 8, 96, 85),
    "igel": (5, 20, 93, 78),
    "ball": (17, 17, 83, 83),
    "seite-rad": (9, 7, 92, 94),
}


def tier(name, x, y, k=1, spiegel=False, w=0, tausch=()):
    """Tier aus der Blockwerkstatt, (x, y) ist die Mitte am Boden. tausch: [(alt, neu)] für kleine Änderungen"""
    t = (Path(SEITE) / f"bilder/bloecke/{name}.svg").read_text("utf-8")
    for alt, neu in tausch:
        assert alt in t, f"{name}: {alt} nicht gefunden"
        t = t.replace(alt, neu)
    innen = t[t.index(">", t.index("<svg")) + 1 : t.rindex("</svg>")]
    li, _, re_, un = (v * 1.08 - 54 for v in MASS[name])
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({-k if spiegel else k} {k}) translate({-(li + re_) / 2:.1f} {-un:.1f})",
        innen,
    )


# Wastl mit geschlossenen Augen
AUGE_ZU = (
    (
        '<ellipse cx="86" cy="-63" rx="3.2" ry="3.6" fill="#11181b" stroke="none"/>',
        '<path d="M81-63Q85.500-59 90-63" fill="none" stroke="#11181b" stroke-width="3"/>',
    ),
    ('<ellipse cx="87" cy="-64.5" rx="1.1" ry="1.1" fill="#fff" stroke="none"/>', ""),
)


def verlauf(name, *F, art="linear", mitte=(0.5, 0.5)):
    lage = 'x1="0" y1="0" x2="0" y2="1"' if art == "linear" else f'cx="{mitte[0]}" cy="{mitte[1]}" r="0.75"'
    return (
        f'<{art}Gradient id="{name}" {lage}>'
        + "".join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in F)
        + f"</{art}Gradient>"
    )


def voll(b, h, name):
    return f'<rect width="{b}" height="{h}" fill="url(#{name})"/>'


def sterne(P_):
    return "".join(ci(x, y, q, "#fff6d0", 0) for x, y, q in P_)


def spirale(x, y, q=3, c="#6a3d9a", w=2.2):
    """Die Unterschrift des Fälschers. q ist die Breite eines Kästchens"""
    d = f"M{x - 4 * q} {y - 5 * q}H{x + 5 * q}V{y + 4 * q}H{x - 4 * q}V{y - 2 * q}H{x + 2 * q}V{y + q}H{x - q}"
    return L(d, w, c)


def dachs(x, y, k=1, arm="", spiegel=False):
    """Frau Dr. Dachs, die Direktorin. arm: "zeigt", "hoch" oder leer"""
    F, D, H = "#2b2f33", "#8d9499", "#f6f3ec"
    b = P("M-30-4Q-46 2-34 6H-8L-6-6ZM30-4Q46 2 34 6H8L6-6Z", F, 4)
    b += P("M-38-10C-50-56-38-98 0-100C38-98 50-56 38-10Q0 2-38-10Z", "#2f7f86", 4.5)
    b += P("M-14-99L0-62 14-99Z", "#fff", 3.4) + "".join(
        ci(a, c, 3.4, "#fff", 2) for a, c in ((-11, -90), (-6, -84), (0, -82), (6, -84), (11, -90))
    )
    b += L("M0-60V-8", 3) + ci(0, -44, 2.6, GOLD, 1.8) + ci(0, -26, 2.6, GOLD, 1.8)
    links = "M-34-82C-54-70-56-48-46-34"
    rechts = {"zeigt": "M34-82C54-84 70-96 84-112", "hoch": "M32-84C48-96 52-122 50-142"}.get(
        arm, "M34-82C54-70 56-48 46-34"
    )
    hand = {"zeigt": (87, -115), "hoch": (50, -147)}.get(arm, (45, -31))
    for d, (hx, hy) in ((links, (-45, -31)), (rechts, hand)):
        b += L(d, 21) + L(d, 13, "#2f7f86") + ci(hx, hy, 9, D, 3.8)
    b += "".join(ci(s * 33, -166, 11, F, 4) + ci(s * 34, -170, 5, H, 0) for s in (-1, 1))
    b += P("M-42-136C-44-170-22-186 0-186S44-170 42-136C40-112 22-94 0-94S-40-112-42-136Z", H, 4.5)
    for s in (-1, 1):
        b += P(
            f"M{s * 11}-184C{s * 26}-183 {s * 40}-168 {s * 41}-140C{s * 36}-124 {s * 24}-112 {s * 13}-106C{s * 5}-132 {s * 6}-160 {s * 11}-184Z",
            F,
            0,
        )
        b += ci(s * 19, -142, 12.5, "#fff", 0) + ci(s * 17, -141, 5.6, "#111", 0) + ci(s * 15.4, -143, 1.8, "#fff", 0)
        b += ci(s * 19, -142, 13.5, "none", 4, "#e8483b")
    b += L("M-6-144Q0-149 6-144", 4, "#e8483b") + P("M-10-108Q0-116 10-108Q8-98 0-97Q-8-98-10-108Z", "#111", 2)
    b += L("M0-97V-93Q-6-86-14-90M0-93Q6-86 14-90", 3)
    return an(x, y, k, b, spiegel)


def goldrahmen(x, y, b, h, innen="", d=16, schild=""):
    """Bild im goldenen Rahmen, (x, y) ist die linke obere Ecke des Bildes. innen wird von dort aus gezeichnet."""
    n = f"r{abs(hash((x, y, b, h))) % 99999}"
    o = r(x - d, y - d, b + 2 * d, h + 2 * d, "#e0a63a", 4, 4) + r(
        x - d * 0.45, y - d * 0.45, b + d * 0.9, h + d * 0.9, "#f7cf6b", 2, 2.4
    )
    o += f'<clipPath id="{n}"><rect x="{x}" y="{y}" width="{b}" height="{h}"/></clipPath>' + r(
        x, y, b, h, "#fffaf0", 0, 0
    )
    o += f'<g clip-path="url(#{n})">{Gr(f"translate({x} {y})", innen)}</g>' + r(x, y, b, h, "none", 0, 3.6)
    if schild:
        o += r(x + b / 2 - 26, y + h + d + 6, 52, 17, GOLD, 3, 3) + txt(x + b / 2, y + h + d + 19, schild, 12)
    return o


def turm(a):
    """Ein Turm der Frauenkirche im Maß von frauenkirche()"""
    b = P(f"M{a - 18} 0V-150H{a + 18}V0Z", "#d98560", 4)
    b += "".join(
        P(f"M{a - 6} {-28 - q}V{-46 - q}Q{a}-{56 + q} {a + 6} {-46 - q}V{-28 - q}Z", "#5b3a2c", 2.4) for q in (0, 40)
    )
    b += (
        ci(a, -124, 9, "#fff", 3)
        + L(f"M{a}-124V-130M{a}-124L{a + 4}-121", 2.2)
        + P(f"M{a - 15}-150V-164H{a + 15}V-150Z", "#d98560", 3.5)
    )
    b += P(f"M{a - 15}-164C{a - 26}-186 {a - 10}-198 {a}-202C{a + 10}-198 {a + 26}-186 {a + 15}-164Z", "#6fb7a0", 4)
    return b + L(f"M{a}-202V-214", 4) + ci(a, -216, 4, GOLD, 2.4)


def ente(x, y, k=1, c=GOLD, spiegel=False):
    """Ente, (x, y) ist die Mitte am Wasser"""
    b = P(
        "M-44-8C-54-26-46-34-34-28C-22-24-8-28 0-36C-10-52 2-72 20-70C38-68 44-50 34-38C46-26 44-4 28 0H-28Q-40 0-44-8Z",
        c,
        4,
    )
    b += P("M37-58L58-53Q54-44 38-46Z", "#f58a2c", 3.6) + ci(24, -56, 4, "#111", 0) + L("M-18-20C-8-8 10-10 16-22", 3.6)
    return an(x, y, k, b, spiegel)


def hut(x, y, k=1, w=0):
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        P("M-26 0Q0 8 26 0L22-5H-22Z", "#2b2f33", 3.4)
        + P("M-16-4L-18-36H18L16-4Z", "#2b2f33", 3.4)
        + P("M-16.500-8L-17-16H17L16.500-8Z", ROT, 2.4),
    )


def haeuser(y, F, saat=3, licht=0.55, b=900):
    """Häuserzeile im Hintergrund mit erleuchteten Fenstern"""
    z = random.Random(saat)
    o, x = "", -20
    while x < b:
        w, h = z.randint(74, 120), z.randint(90, 160)
        c = z.choice(F)
        o += P(f"M{x} {y}V{y - h}L{x + w / 2:.0f} {y - h - 30}L{x + w} {y - h}V{y}Z", c, 4)
        for i in range(int(w // 34)):
            for j in range(int(h // 44)):
                o += r(
                    x + 12 + i * 32, y - h + 14 + j * 40, 16, 22, "#ffe08a" if z.random() < licht else "#5d6a86", 2, 2.6
                )
        x += w
    return o


def pflaster(y, c="#b9a58b", d="#a08c72", b=900, h=600, saat=1):
    z = random.Random(saat)
    o = P(f"M-6 {y}H{b + 6}V{h + 6}H-6Z", c, 4.5)
    for j in range(int((h - y) // 26) + 1):
        for i in range(int(b // 70) + 1):
            x = i * 70 + (35 if j % 2 else 0) + z.randint(-5, 5)
            o += L(f"M{x} {y + 20 + j * 26}h{z.randint(18, 34)}", 3.4, d)
    return o


def laterne(x, y, k=1, an_=True):
    b = L("M0 0V-150", 9) + L("M0 0V-150", 4, "#5a666c") + P("M-14 0H14L10-10H-10Z", "#5a666c", 3.4)
    if an_:
        b = f'<circle cx="0" cy="-172" r="46" fill="#fff3a8" opacity=".35"/>' + b
    b += (
        P("M-14-150H14L20-188H-20Z", "#fff3a8" if an_ else "#dfe7ea", 4)
        + P("M-23-188H23L10-204H-10Z", "#3f4a50", 4)
        + ci(0, -209, 4.5, "#3f4a50", 3)
    )
    return an(x, y, k, b)


# ================= Gemälde =================
def abend(neu=False):
    b = verlauf("himmel", (0, "#25315e"), (0.4, "#6d5488"), (0.66, "#e98a6b"), (0.82, "#ffd08a")) + voll(
        900, 600, "himmel"
    )
    b += sterne(
        [
            (60, 60, 3),
            (140, 120, 2.4),
            (330, 46, 3),
            (420, 96, 2.2),
            (560, 60, 2.6),
            (610, 150, 2.2),
            (820, 52, 3),
            (862, 170, 2.4),
            (30, 190, 2.2),
            (376, 170, 2),
        ]
    )
    b += (
        breze(735, 128, 1.55)
        if neu
        else ci(735, 112, 46, "#fff3c4", 4.5)
        + "".join(
            ci(735 + a, 112 + c, q, "#eed98f", 0) for a, c, q in ((-16, -12, 9), (14, 8, 7), (-6, 20, 5), (20, -18, 4))
        )
    )
    b += haeuser(470, ("#7a6a94", "#8c7199", "#6d6488", "#94789a"), 5)
    b += olympiaturm(832, 474, 1.1)
    b += frauenkirche(200, 474, 1.62) + (an(200, 474, 1.62, turm(24)) if neu else "")
    b += rathaus(520, 476, 1.42) + (ente(521, 142, 0.62) if neu else "")
    b += pflaster(472, "#c2a88d", "#a58c74")
    b += laterne(384, 520, 0.9)
    b += tram(655, 562, 1.12, "71" if neu else "17")
    b += tier("seite-wastl", 205, 566, 1.5) + (hut(262, 505, 0.9, 6) if neu else "")
    return b + (spirale(868, 572, 3.2, "#f6f3ec", 2.6) if neu else "")


@szene("abend")
def _():
    return abend()


@szene("abend-neu")
def _():
    return abend(True)


def monopteros(x, y, k=1, saeulen=5):
    b = P("M-74 0H74L66-12H-66Z", "#d8cdb8", 4) + P("M-62-12H62L56-22H-56Z", "#e9dfcb", 4)
    b += P("M-46-22V-92H46V-22Z", "#b9d9e8", 0)
    for i in range(saeulen):
        a = -46 + 92 * i / (saeulen - 1)
        b += r(a - 6, -92, 12, 70, "#f6f0e2", 2, 3.4)
    b += r(-60, -106, 120, 15, "#e9dfcb", 3, 4) + P(
        "M-54-106C-50-146-22-164 0-166C22-164 50-146 54-106Z", "#6fb7a0", 4.5
    )
    return an(x, y, k, b + L("M0-166V-178", 4) + ci(0, -181, 4.5, GOLD, 3))


def garten(neu=False):
    b = verlauf("himmel", (0, "#7cc7f2"), (0.6, "#dff4fd")) + voll(900, 600, "himmel")
    b += ci(110, 96, 44, GOLD, 4.5) + wolke(330, 100, 1.5) + wolke(760, 86, 1.9) + (wolke(560, 60, 1.2) if neu else "")
    b += P("M-6 330Q120 270 260 300T520 290 760 300 906 270V606H-6Z", "#8cc46a", 4.5)
    b += "".join(
        baum(x, y, k, c, d)
        for x, y, k, c, d in (
            (70, 332, 1.3, "#4f8a3a", "#66a34c"),
            (190, 322, 1.05, "#5f9e45", "#76b456"),
            (850, 318, 1.5, "#4f8a3a", "#66a34c"),
            (320, 318, 0.9, "#4f8a3a", "#66a34c"),
        )
    )
    b += P("M400 420Q470 270 620 262T850 420Z", "#a2d47c", 4.5) + monopteros(622, 282, 1.12, 4 if neu else 5)
    b += P("M-6 392Q200 350 420 392T906 380V606H-6Z", "#a9d977", 4.5)
    b += baum(330, 440, 2.05)
    if neu:
        b += "".join(
            ci(330 + a, 440 + c, 8, "#f58a2c", 3)
            for a, c in ((-52, -120), (-10, -160), (38, -128), (14, -98), (-28, -92))
        )
    # Bach
    b += P("M-6 470Q150 440 330 486T660 520 906 500V606H-6Z", "#6fc3e8", 4.5)
    b += "".join(
        L(f"M{x} {y}q14-9 28 0t28 0", 4, "#d3f0fb")
        for x, y in ((40, 510), (330, 536), (470, 560), (650, 556), (790, 530), (200, 576))
    )
    b += P("M70 540Q150 520 232 552Q150 566 70 540Z", "#3aa01e" if neu else ROT, 4.5) + tier("rosi", 150, 548, 1.35)
    b += ente(520, 562, 0.72, "#f7a8b8" if neu else GOLD) + ente(604, 540, 0.5, "#fff", True)
    # Decke mit Karl und Frieda
    b += P("M560 440L800 430 846 480 590 494Z", "#fff", 4.5) + P(
        "M617 438l24 52M677 435l28 50M737 433l34 50M572 456l246-10M584 476l252-10", "none", 7, "#e8483b"
    )
    b += karl_steht(640, 478, 0.72) + sitzt(766, 474, 0.52, True, () if neu else ("tuch",))
    b += r(690, 440, 40, 26, "#c98a4b", 4, 4) + L("M696 440q14-24 28 0", 4)
    return b + (spirale(870, 574, 3.2, "#fff", 2.6) if neu else "")


@szene("garten")
def _():
    return garten()


@szene("garten-neu")
def _():
    return garten(True)


def loewenkopf(x, y, k=1):
    F, M, M2, D = "#f7b84a", "#c46a1b", "#dd8428", "#8f4a10"
    b = "".join(
        P(
            f"M0-96C-26-120-22-164 0-184C22-164 26-120 0-96Z",
            M2 if i % 2 else M,
            4.5,
            "#111",
            f'transform="rotate({i * 360 / 18:.0f})"',
        )
        for i in range(18)
    )
    b += ci(0, 0, 122, M, 0) + "".join(ci(s * 72, -78, 27, F, 4.5) + ci(s * 72, -78, 13, "#e0934a", 0) for s in (-1, 1))
    b += P("M-88-24C-88-78-46-104 0-104S88-78 88-24C88 40 52 96 0 96S-88 40-88-24Z", F, 4.5)
    b += P("M-14-100C-20-66-10-30-12 4H12C10-30 20-66 14-100Z", "#fbd07e", 0)
    for s in (-1, 1):
        b += (
            P(f"M{s * 20}-40Q{s * 40}-60 {s * 62}-42", "none", 7, D)
            + ci(s * 40, -18, 14, "#fff", 4)
            + ci(s * 38, -16, 7.5, "#111", 0)
            + ci(s * 35, -20, 2.6, "#fff", 0)
        )
    b += P("M-44 44C-46 22-24 14 0 18C24 14 46 22 44 44C42 64 22 70 0 60C-22 70-42 64-44 44Z", "#fff3dc", 4)
    b += P("M-20 6Q0-4 20 6Q16 24 0 30Q-16 24-20 6Z", "#6b3a1c", 4) + L(
        "M0 30V46M0 46Q-14 60-28 50M0 46Q14 60 28 50", 4
    )
    b += "".join(ci(s * a, c, 2.6, D, 0) for s in (-1, 1) for a, c in ((22, 38), (31, 44), (24, 51)))
    return an(x, y, k, b)


def krone_(x, y, k=1):
    b = P("M-58 0L-66-58-32-28 0-74 32-28 66-58 58 0Z", GOLD, 5) + P("M-58 0H58V16Q0 26-58 16Z", "#f5b51e", 5)
    b += (
        "".join(ci(a, c, 7, "#fff", 3.6) for a, c in ((-66, -62), (0, -79), (66, -62)))
        + ci(0, 9, 7, ROT, 3)
        + ci(-32, 8, 6, BLAU, 3)
        + ci(32, 8, 6, BLAU, 3)
    )
    return an(x, y, k, b)


def loewe_(bart=False, grund=True):
    b = ""
    if grund:
        b += verlauf(
            "grund", (0, "#d9583f"), (0.55, "#9c2c26"), (1, "#4a1216"), art="radial", mitte=(0.42, 0.38)
        ) + voll(900, 600, "grund")
        b += P("M906-6H700C730 120 690 260 742 420C770 510 760 560 764 606H906Z", "#275c8c", 5) + L(
            "M760-6C790 130 756 270 806 430C826 510 822 560 826 606M836-6C858 140 830 280 868 440C880 520 878 560 880 606",
            5,
            "#174267",
        )
        b += (
            L("M716 210C750 226 830 226 906 200", 13)
            + L("M716 210C750 226 830 226 906 200", 6, GOLD)
            + ci(742, 224, 13, GOLD, 4)
        )
    # Mantel mit Hermelin
    b += P("M120 612C130 470 240 404 450 404S770 470 780 612Z", "#3b2f86", 5) + P(
        "M196 612C210 520 300 442 450 440S690 520 704 612H596C588 552 540 512 450 510S312 552 304 612Z", "#fffaf0", 5
    )
    b += "".join(
        L(f"M{x} {y}q3 12 0 20", 7, "#222")
        for x, y in (
            (248, 548),
            (282, 500),
            (330, 474),
            (390, 456),
            (510, 456),
            (570, 474),
            (618, 500),
            (652, 548),
            (450, 452),
        )
    )
    b += loewenkopf(450, 268, 1.2) + krone_(450, 116, 1.12)
    b += (
        L("M330 500Q450 590 570 500", 12)
        + L("M330 500Q450 590 570 500", 6, GOLD)
        + ci(450, 548, 21, GOLD, 4.5)
        + P(sternp(450, 548, 12, 5.4), "#fff", 2.4)
    )
    if bart:
        S = "#1b1b1f"
        b += P(
            "M450 322C420 306 392 312 372 336C352 352 330 344 326 326C312 348 338 374 372 366C404 366 430 352 450 338C470 352 496 366 528 366C562 374 588 348 574 326C570 344 548 352 528 336C508 312 480 306 450 322Z",
            S,
            0,
        )
        b += spirale(846, 566, 3.4, "#fff", 2.8)
    return b


@szene("loewe")
def _():
    return loewe_()


@szene("eisstand", 1200, 450)
def _():
    b = (
        verlauf("himmel", (0, "#8fd0f4"), (0.75, "#e6f7fe"))
        + voll(1200, 450, "himmel")
        + wolke(170, 70, 1.5)
        + wolke(980, 76, 1.8)
        + ci(560, 60, 34, GOLD, 4.5)
    )
    b += P("M-6 300Q300 262 620 292T1206 280V456H-6Z", "#a9d977", 4.5) + "".join(
        baum(x, 306, k) for x, k in ((60, 1.3), (356, 1.0), (880, 1.1), (1140, 1.45))
    )
    b += pflaster(352, "#e6d3ae", "#cdb68c", 1200, 450, 4)
    # Eisstand
    b += (
        r(520, 210, 190, 160, "#fff", 4, 5)
        + r(520, 290, 190, 80, "#f7a8b8", 0, 5)
        + "".join(
            P(
                f"M{506 + i * 36.3:.1f} 178H{542 + i * 36.3:.1f}V214Q{524 + i * 36.3:.1f} 232 {506 + i * 36.3:.1f} 214Z",
                ("#e8483b", "#fff")[i % 2],
                4,
            )
            for i in range(6)
        )
    )
    b += txt(566, 340, "EIS", 32) + tier("giraffe", 640, 292, 0.95)
    kugel = lambda x, y, c, k=1: an(x, y, k, P("M-11 0L0 34L11 0Z", "#e0a63a", 3.4) + ci(0, -8, 14, c, 3.6))
    # links: Streit
    b += tier("seite-fuchs", 122, 420, 1.35) + tier("seite-wastl", 300, 420, 1.5, True)
    b += (
        L("M149 327l17 9M236 361l-15 6", 5)
        + sprechblase(48, 204, 112, 54, "", (82, 34))
        + txt(104, 239, "MEINS!", 21)
        + sprechblase(206, 236, 150, 54, "", (52, 60))
        + txt(281, 270, "NEIN, MEINS!", 17)
    )
    b += "".join(P(sternp(x, y, q, q * 0.45, 7), c, 3.4) for x, y, q, c in ((196, 330, 13, ROT), (204, 300, 9, GOLD)))
    # Mitte: alle lachen
    b += (
        sitzt(446, 424, 0.6, False, ("tuch",))
        + kugel(498, 352, "#f7a8b8")
        + karl_steht(790, 424, 0.86, "zeigt", True)
        + kugel(716, 338, "#7a4a21")
    )
    b += tier("rosi", 612, 430, 1.25) + kugel(686, 330, "#fff3a8", 0.9)
    # rechts: allein, das Eis liegt am Boden
    b += tier("heinz", 1040, 424, 1.15) + r(1018, 362, 44, 18, "#f0607e", 8, 0) + L("M1026 378Q1040 364 1054 378", 4)
    b += Gr("translate(924 424) rotate(180)", P("M-11 0L0-34L11 0Z", "#e0a63a", 3.4)) + P(
        "M892 424Q896 404 918 408Q936 398 948 414Q962 418 956 424Z", "#a7e0c4", 3.6
    )
    return b + L("M1009 376q-4 12 0 18M1071 376q-4 12 0 18", 6, "#5db7ea")


# ================= Bilder zum Bearbeiten =================
FENSTER = dict(sonne=(650, 150), himmel=((120, 90), (330, 90), (520, 60), (800, 70), (560, 250), (810, 260)))


@szene("fenster", art="png")
def _():
    """Glasfenster zum Ausmalen. Ohne weiche Kanten, damit beim Füllen kein heller Rand bleibt."""
    S = 11
    b = r(0, 0, 900, 600, "#fff", 0, 0)
    # Himmel, durch Bleistege in Felder geteilt
    b += P("M230 0V210M430 0V240M650 0V80M650 220L560 330M720 150H900M700 200L900 330M580 150H430", "none", S)
    b += ci(650, 150, 70, "#fff", S)
    b += P("M0 380L210 190L390 400Z", "#fff", S) + P("M150 244L210 190L262 250L232 238L206 262L180 236Z", "#fff", S)
    b += P("M260 400L470 220L700 400Z", "#fff", S)
    b += P("M0 380H900V600H0Z", "#fff", S) + P("M470 380C520 440 620 470 900 480", "none", S)
    b += (
        P("M170 500H410L376 552H204Z", "#fff", S)
        + P("M286 500V300L400 476H286", "#fff", S)
        + P("M270 480V330L190 480Z", "#fff", S)
    )
    b += P("M690 470V400H790V476", "#fff", S) + P("M672 404L740 346L808 404Z", "#fff", S)
    return f'<g shape-rendering="crispEdges">{b}{r(6, 6, 888, 588, "none", 0, 13)}</g>'


def pult(x, y, k=1):
    b = r(-80, -58, 160, 58, "#3f4a50", 6, 5) + r(-92, -74, 184, 20, "#5a666c", 6, 5)
    for a in (-46, 46):
        b += Gr(f"translate({a} -76) scale(1 .34)", ci(0, 0, 32, "#222", 6) + ci(0, 0, 10, ROT, 4))
    return an(x, y, k, b + txt(0, -20, "DJ HEINZ", 22, "#ffd21f"))


@szene("konzert")
def _():
    b = (
        verlauf("himmel", (0, "#2a4a8a"), (1, "#8fb7e8"))
        + voll(900, 600, "himmel")
        + sterne([(80, 70, 3), (190, 130, 2.6), (310, 60, 3), (700, 80, 3), (820, 150, 2.6), (610, 46, 2.4)])
    )
    b += haeuser(430, ("#c98f6a", "#d9b27a", "#b9785a", "#d3a083"), 9, 0.8) + rathaus(450, 432, 1.75)
    b += pflaster(428, "#d3bd9c", "#b39c7a")
    b += "".join(
        P(f"M{x} 150L{x + d} 440H{x + d + 90}Z", c, 0, "none", 'opacity=".38"')
        for x, d, c in ((210, 40, "#ffe14d"), (690, -130, "#ff8ad0"), (450, -45, "#8ef0ff"))
    )
    b += (
        r(170, 440, 560, 84, "#8a5a33", 4, 5)
        + r(170, 440, 560, 20, "#c98a4b", 4, 5)
        + lautsprecher_(236, 440, 1.25)
        + lautsprecher_(664, 440, 1.25)
    )
    b += (
        tier("heinz", 450, 396, 1.5)
        + pult(450, 440, 1.15)
        + "".join(
            note(x, y, k, c)
            for x, y, k, c in ((330, 300, 1.3, "#fff"), (566, 270, 1.5, "#fff"), (610, 340, 1.1, "#ffe14d"))
        )
    )
    b += (
        L("M196 440V146H704V440", 13)
        + L("M196 440V146H704V440", 6, "#9aa7b0")
        + "".join(ci(x, 158, 12, c, 4) for x, c in ((260, "#ffe14d"), (450, "#8ef0ff"), (640, "#ff8ad0")))
    )
    b += (
        tier("seite-fuchs", 110, 592, 1.35)
        + karl_steht(262, 598, 0.8, "zeigt")
        + tier("rosi-spielt", 610, 596, 1.2)
        + sitzt(790, 596, 0.62, True, ("tuch",))
    )
    return b


@szene("teich")
def _():
    b = r(0, 0, 900, 600, "#bfe7f9", 0, 0) + wolke(170, 90, 1.7) + wolke(700, 76, 1.5)
    b += P("M-6 250Q200 200 430 226T906 206V330H-6Z", "#8cc46a", 4.5) + "".join(
        baum(x, y, k) for x, y, k in ((90, 240, 1.4), (240, 232, 1.0), (640, 230, 1.2), (820, 222, 1.7))
    )
    b += P("M-6 300Q240 268 460 286T906 276V606H-6Z", "#6fc3e8", 5)
    b += "".join(
        L(f"M{x} {y}q16-10 32 0t32 0", 4, "#d3f0fb")
        for x, y in ((60, 350), (430, 330), (700, 350), (90, 560), (330, 540), (820, 420), (780, 566))
    )
    b += ente(250, 440, 1.55)
    b += "".join(
        L(f"M{x} 610Q{x + a} 520 {x + 2 * a} {y}", 6, "#4f8a3a") + r(x + 2 * a - 7, y - 40, 14, 46, "#8a5a33", 7, 3.4)
        for x, a, y in ((850, -6, 470), (880, 4, 440), (826, -16, 500))
    )
    return b


@szene("klonspuren")
def _():
    """Vier Dinge kommen doppelt vor: Wolke, Baum, Ente und Sonnenschirm"""
    b = verlauf("himmel", (0, "#8fd0f4"), (0.6, "#e6f7fe")) + voll(900, 600, "himmel")
    b += wolke(190, 90, 1.7) + wolke(560, 120, 1.7) + wolke(800, 70, 1.0) + ci(400, 60, 30, GOLD, 4.5)
    b += P("M-6 300Q220 262 460 284T906 270V420H-6Z", "#8cc46a", 4.5)
    b += (
        baum(110, 312, 1.6)
        + baum(650, 300, 1.6)
        + tanne(300, 292, 1.5)
        + baum(830, 296, 1.05, "#d98b2b", "#e8a54a")
        + tanne(470, 290, 1.15)
    )
    b += P("M-6 372Q240 340 480 366T906 350V606H-6Z", "#f3e2b8", 4.5)
    schirm = lambda x, y, c: an(
        x,
        y,
        1,
        L("M0 0V-104", 8)
        + L("M0 0V-104", 3.4, "#fff")
        + P("M-66-90C-60-136-30-150 0-152C30-150 60-136 66-90Q44-104 22-90Q0-104-22-90Q-44-104-66-90Z", c, 4.5)
        + L("M-22-90C-20-120-10-142 0-152M22-90C20-120 10-142 0-152", 3),
    )
    b += schirm(250, 452, ROT) + schirm(720, 446, ROT) + schirm(480, 440, "#1a6fb8")
    b += P("M-6 486Q230 460 470 484T906 470V606H-6Z", "#6fc3e8", 5) + "".join(
        L(f"M{x} {y}q14-9 28 0t28 0", 4, "#d3f0fb") for x, y in ((40, 530), (320, 520), (560, 560), (800, 540))
    )
    return (
        b
        + ente(200, 560, 0.95)
        + ente(470, 552, 0.95)
        + ente(690, 566, 0.7, "#fff", True)
        + karl_steht(372, 470, 0.62)
        + tier("igel", 580, 466, 0.8)
    )


@szene("rosi-studio")
def _():
    return r(0, 0, 900, 600, "#3aa0dc", 0, 0) + tier("rosi", 450, 570, 4.6) + ball(690, 88, 62)


@szene("marienplatz")
def _():
    b = (
        verlauf("himmel", (0, "#7cc7f2"), (0.8, "#e6f7fe"))
        + voll(900, 600, "himmel")
        + ci(96, 88, 40, GOLD, 4.5)
        + wolke(250, 90, 1.5)
        + wolke(770, 80, 1.8)
    )
    b += haeuser(400, ("#e3b98a", "#f0d9a8", "#d99a74", "#eac7a0"), 12, 0.0) + rathaus(450, 402, 1.72)
    b += pflaster(398, "#dcc9a6", "#bda983")
    b += brunnen(200, 470, 0.95) + laterne(740, 470, 0.95, False)
    schatten = lambda x, y, b_: f'<ellipse cx="{x}" cy="{y}" rx="{b_}" ry="9" fill="#111" opacity=".22"/>'
    return b + schatten(772, 472, 44)


@szene("elefant")
def _():
    """Rund um Ella ist alles einfarbig, damit man die Reste mit dem Zauberstab erwischt. Bunt ist es nur weiter außen."""
    b = r(0, 0, 900, 600, "#bfe7f9", 0, 0) + wolke(110, 76, 1.2) + wolke(770, 92, 1.5) + wolke(450, 66, 1.0)
    b += "".join(
        baum(x, y, k, c, d)
        for x, y, k, c, d in (
            (38, 344, 1.7, "#4f8a3a", "#66a34c"),
            (800, 344, 1.5, "#4f8a3a", "#66a34c"),
            (872, 350, 2.0, "#5f9e45", "#76b456"),
        )
    )
    b += P("M-6 352Q240 338 480 348T906 344V606H-6Z", "#a9d977", 5)
    z = random.Random(4)
    for _i in range(26):
        x, y = z.choice((z.randint(8, 48), z.randint(770, 890))), z.randint(390, 590)
        b += (
            L(f"M{x} {y}l4-13M{x + 8} {y}l-1-12", 3.4, "#4f8a3a")
            if z.random() < 0.5
            else ci(x, y, 7, z.choice(["#fff", ROT, GOLD, "#f7a8b8"]), 3)
        )
    return b + elefant(450, 556, 3.0)


@szene("montagefehler")
def _():
    """Vier Fehler: weißer Rand, falscher Schatten, falsche Größe, schwebt ohne Schatten. Die Sonne steht links."""
    b = (
        verlauf("himmel", (0, "#7cc7f2"), (0.8, "#e6f7fe"))
        + voll(900, 600, "himmel")
        + ci(70, 74, 38, GOLD, 4.5)
        + wolke(700, 76, 1.6)
    )
    b += haeuser(330, ("#e3b98a", "#f0d9a8", "#d99a74", "#eac7a0"), 21, 0.0) + pflaster(328, "#dcc9a6", "#bda983")
    sch = lambda x, y, w, d=1: P(
        f"M{x - w * 0.3} {y}Q{x + d * w * 0.5} {y - 13} {x + d * w * 1.5} {y - 5}Q{x + d * w * 0.9} {y + 11} {x - w * 0.3} {y}Z",
        "#111",
        0,
        "none",
        'opacity=".25"',
    )
    b += sch(160, 420, 60) + laterne(150, 420, 1.0, False) + sch(420, 396, 52) + karl_steht(410, 400, 0.72)
    # weißer Kasten um den Igel
    b += r(224, 470, 176, 112, "#fff", 0, 0) + tier("igel", 312, 576, 1.6)
    # Schatten auf der falschen Seite
    b += sch(560, 560, 72, -1) + tier("seite-fuchs", 585, 562, 1.7)
    # viel zu groß
    b += sch(780, 372, 60) + sitzt(790, 372, 1.24, True)
    # schwebt
    return b + tier("rosi-spielt", 520, 250, 1.25)


# ================= Beweisstücke =================
@szene("boden")
def _():
    """Der Saal bei Nacht, eine glänzende Spur führt von der Klappe zum Bild. Danach wird das Foto abgedunkelt."""
    b = r(0, 0, 900, 600, "#7f9bb0", 0, 0) + r(0, 330, 900, 26, "#5c4a3a", 0, 4)
    b += (
        P("M-6 356H906V606H-6Z", "#a98a68", 0)
        + "".join(L(f"M{x} 356L{x * 1.9 - 405:.0f} 606", 3.4, "#8d7153") for x in range(60, 900, 78))
        + L("M-6 356H906", 5)
    )
    b += goldrahmen(560, 90, 230, 150, Gr("scale(.256)", abend()), 14) + goldrahmen(
        300, 110, 130, 110, r(0, 0, 130, 110, "#bfe4f8", 0, 0) + ente(66, 88, 1.0), 12
    )
    b += (
        r(60, 80, 150, 276, "#8a5a33", 4, 5)
        + ci(184, 220, 8, GOLD, 3.4)
        + r(96, 270, 78, 86, "#5b3a22", 4, 5)
        + r(106, 280, 58, 70, "#7a4a2a", 3, 3.4)
    )
    d = "M136 360C140 420 210 440 300 432C420 420 380 552 520 572C660 590 740 520 716 452C700 410 672 392 676 350L676 262"
    b += f'<path d="{d}" fill="none" stroke="#eaf9ff" stroke-width="15" opacity=".85"/>' + L(d, 4, "#ffffff")
    return (
        b
        + P("M430 520H650L630 480H450Z", "#8a5a33", 5)
        + r(452, 516, 16, 50, "#6b4426", 2, 4)
        + r(612, 516, 16, 50, "#6b4426", 2, 4)
    )


@teil("klappe", 460, 420)
def _():
    b = r(0, 0, 460, 420, "#e3ecf0", 0, 0) + r(0, 372, 460, 48, "#b98f63", 0, 0) + L("M0 372H460", 5)
    b += r(130, 32, 190, 340, "#b9773f", 5, 6) + r(148, 50, 154, 130, "#a5672f", 4, 4) + ci(300, 214, 9, GOLD, 4)
    b += r(188, 296, 74, 76, "#5b3a22", 4, 5) + r(196, 304, 58, 68, "#d99a5b", 3, 4)
    b += pfeil(188, 398, 262, 398, "#e8483b", 5) + pfeil(262, 398, 188, 398, "#e8483b", 5) + txt(225, 416, "?", 1)
    return b + tier("seite-wastl", 392, 372, 1.05, True) + txt(225, 28, "HINTEREINGANG", 20)


def kreislupe(x, y, q, innen, n):
    b = (
        f'<clipPath id="k{n}"><circle cx="{x}" cy="{y}" r="{q}"/></clipPath>'
        + ci(x, y, q, "#fff", 0)
        + f'<g clip-path="url(#k{n})">{innen}</g>'
    )
    return (
        b
        + ci(x, y, q, "none", 7)
        + ci(x - q * 0.75, y - q * 0.75, 19, GELB, 4)
        + txt(x - q * 0.75, y - q * 0.75 + 8, n, 22)
    )


@teil("glatt", 640, 300)
def _():
    """Drei Ausschnitte bei 20-facher Vergrößerung: zwei mit Treppen, einer glatt"""
    G = 23

    def treppen(x, y, f, dunkel, hell):
        o = ""
        for j in range(-5, 6):
            for i in range(-5, 6):
                v = f(i, j)
                o += r(
                    x + i * G - G / 2,
                    y + j * G - G / 2,
                    G,
                    G,
                    dunkel if v > 1.1 else hell if v < -1.1 else "#111" if abs(v) < 0.6 else "#5b4a3a",
                    0,
                    0.6,
                    "#00000022",
                )
        return o

    b = kreislupe(
        110, 150, 96, treppen(110, 150, lambda i, j: math.hypot(i + 5, j + 3) - 5.2, "#6d5488", "#d98560"), "A"
    )
    b += kreislupe(
        320,
        150,
        96,
        r(220, 50, 200, 200, "#4a4570", 0, 0)
        + P("M208 232C250 208 262 120 330 112C392 106 414 160 408 262H208Z", "#b9773f", 15)
        + ci(330, 176, 11, "#fff", 0)
        + ci(286, 214, 11, "#fff", 0)
        + ci(376, 214, 11, "#fff", 0),
        "B",
    )
    b += kreislupe(530, 150, 96, treppen(530, 150, lambda i, j: j - i * 0.7 + 0.6, "#c2a88d", "#1a6fb8"), "C")
    return b + txt(320, 290, "20-fach vergrößert", 19)


@teil("klecks", 460, 340)
def _():
    b = r(0, 0, 460, 340, "#8fb3a9", 0, 0) + goldrahmen(70, 60, 320, 210, Gr("scale(.356)", loewe_(True)), 26)
    b += (
        P(
            "M330 262C336 240 362 236 376 248C396 240 414 256 408 274C424 286 410 308 390 302C380 318 352 314 350 300C330 302 318 280 330 262Z",
            "#ff8c00",
            4.5,
        )
        + ci(430, 250, 7, "#ff8c00", 3.4)
        + ci(312, 318, 6, "#ff8c00", 3.4)
    )
    return b


@teil("schatten", 460, 340)
def _():
    b = (
        r(0, 0, 460, 340, "#e9d9b4", 0, 0)
        + r(0, 286, 460, 54, "#8a6a4a", 0, 0)
        + L("M0 286H460", 5)
        + goldrahmen(26, 40, 96, 70, r(0, 0, 96, 70, "#bfe4f8", 0, 0) + ente(48, 58, 0.7), 9)
    )
    b += '<g fill="#5b5068"><path d="M176 286V214C176 172 206 150 240 150S304 172 304 214V286Z"/><path d="M194 180L178 92Q184 78 197 88L228 158ZM286 180L302 92Q296 78 283 88L252 158Z"/></g>'
    return b + r(120, 238, 240, 56, "#c98a4b", 4, 5) + L("M134 256H346", 4, "#8a5a33")


@teil("bewegung", 460, 320)
def _():
    """Weg des Täters: in 60 Minuten 4 Meter"""
    X, Y = lambda m: 60 + m * 6.2, lambda s: 270 - s * 52
    b = (
        r(0, 0, 460, 320, "#fff", 0, 0)
        + "".join(L(f"M60 {Y(i)}H440", 2, "#c7d3da") + txt(44, Y(i) + 6, str(i), 17) for i in range(5))
        + "".join(L(f"M{X(m)} 270V{Y(4.2)}", 2, "#e3eaee") + txt(X(m), 293, str(m), 17) for m in (0, 15, 30, 45, 60))
    )
    b += (
        L("M60 40V270H446", 5)
        + L(f"M{X(0)} {Y(0)}L{X(15)} {Y(1)}L{X(30)} {Y(2)}L{X(45)} {Y(3)}L{X(60)} {Y(4)}", 7, "#6a3d9a")
        + "".join(ci(X(m), Y(m / 15), 7, "#fff", 4, "#6a3d9a") for m in (0, 15, 30, 45, 60))
    )
    return b + txt(118, 30, "Weg in Metern", 17) + txt(372, 316, "Zeit in Minuten", 17)


@teil("fall", 520, 420)
def _():
    b = r(0, 0, 520, 420, "#cfe0dc", 0, 0) + r(0, 336, 520, 84, "#b98f63", 0, 0) + L("M0 336H520", 5)
    b += goldrahmen(46, 66, 288, 192, Gr("scale(.32)", abend(True)), 18, "1") + dachs(420, 388, 1.42, "zeigt", True)
    return b + tier("seite-wastl", 150, 392, 1.5, tausch=AUGE_ZU) + txt(96, 330, "Z z z", 22)


@szene("alibi")
def _():
    b = (
        verlauf("himmel", (0, "#141c3c"), (0.7, "#3d4a7c"), (1, "#6d6a96"))
        + voll(900, 600, "himmel")
        + sterne(
            [(60, 210, 3), (150, 60, 2.4), (330, 40, 3), (560, 90, 2.6), (700, 50, 3), (840, 160, 2.6), (620, 200, 2.2)]
        )
    )
    b += ci(770, 120, 52, "#fff3c4", 4.5) + ci(752, 108, 9, "#eed98f", 0) + ci(786, 130, 7, "#eed98f", 0)
    b += haeuser(470, ("#565a86", "#646892", "#4c5180"), 5, 0.3) + frauenkirche(560, 474, 1.95)
    b += "".join(uhr(560 + a * 1.95, 474 - 124 * 1.95, 24, 2, 14, False) for a in (-62, -20))
    b += pflaster(470, "#6f6f92", "#5d5d80") + laterne(810, 520, 1.0)
    b += (
        P("M560 556Q640 530 760 552Q790 572 700 582Q590 586 560 556Z", "#3d4a7c", 4)
        + f'<ellipse cx="676" cy="562" rx="20" ry="8" fill="#fff3c4" opacity=".8"/>'
    )
    b += '<ellipse cx="232" cy="566" rx="120" ry="12" fill="#111" opacity=".28"/>' + tier("seite-fiona", 232, 470, 3.3)
    return b + r(20, 20, 214, 36, "#111", 8, 0) + txt(127, 45, "12. APRIL, 02:14", 18, "#ffe14d")


def susis_bild(b_, h):
    """Das Bild, das Susi gemalt hat"""
    z = random.Random(8)
    o = r(0, 0, b_, h, "#fff6cc", 0, 0)
    F = ("#e8483b", "#f58a2c", "#ffd21f", "#4f9e45", "#1a6fb8", "#6a3d9a")
    for i in range(18):
        w0 = i * 0.62
        o += ci(
            b_ / 2 + math.cos(w0) * (8 + i * h / 42),
            h / 2 + math.sin(w0) * (8 + i * h / 42),
            7 + i * h / 420 * 2.2,
            F[i % 6],
            3,
        )
    return o + "".join(
        ci(z.uniform(4, b_ - 4), z.uniform(4, h - 4), z.uniform(1.6, 4), z.choice(F), 0) for _i in range(16)
    )


@szene("finale")
def _():
    b = (
        r(0, 0, 900, 600, "#9cc6bd", 0, 0)
        + r(0, 420, 900, 24, "#f6efe0", 0, 4.5)
        + r(-6, 444, 912, 170, "#b98f63", 0, 5)
    )
    b += "".join(L(f"M{x} 446L{x * 1.8 - 360:.0f} 606", 3.2, "#9c7650") for x in range(40, 900, 82))
    b += (
        goldrahmen(306, 92, 288, 194, susis_bild(288, 194), 20, "SUSI")
        + goldrahmen(60, 120, 150, 100, Gr("scale(.1667)", garten()), 13)
        + goldrahmen(690, 120, 150, 100, Gr("scale(.1667)", abend()), 13)
    )
    b += "".join(
        P(f"M{x} -4L{x - 46} 60H{x + 46}Z", "#fff3a8", 0, "none", 'opacity=".5"') for x in (135, 450, 765)
    ) + wimpelkette(-10, -6, 910, -6, 16, 16, 28)
    b += (
        r(360, 470, 180, 60, "#fff", 6, 5)
        + r(344, 526, 212, 26, "#e9dfcb", 5, 5)
        + tier("seite-schnecke", 450, 472, 1.7)
    )
    b += (
        dachs(690, 566, 1.35, "hoch", True)
        + tier("seite-wastl", 246, 580, 1.5)
        + tier("seite-fiona", 214, 420, 1.35)
        + tier("seite-fuchs", 98, 584, 1.35)
        + sitzt(822, 588, 0.62, True, ("tuch",))
    )
    return b + konfetti(46, 20, 40, 880, 400, 5, g=9)


# ================= Aufkleber für die Sammlung =================
AUFKLEBER = {
    "loewe": "loewe",
    "giraffe": "giraffe",
    "kuh": "kuh",
    "heinz": "heinz",
    "fiona": "seite-fiona",
    "wastl": "seite-wastl",
    "fuchs": "seite-fuchs",
    "rad": "seite-rad",
    "rosi": "rosi",
}
for _n, _q in AUFKLEBER.items():
    SZENEN["s-" + _n] = (lambda q=_q: tier(q, 260, 494, 4.3), 520, 520, "png", 1)


@szene("s-ufo", 520, 360, "png")
def _():
    b = (
        P("M150 150C150 60 200 24 260 24S370 60 370 150Z", "#bfe9fb", 8)
        + ci(260, 112, 40, "#7cc04b", 7)
        + ci(246, 106, 9, "#fff", 4)
        + ci(276, 106, 9, "#fff", 4)
        + ci(248, 107, 4, "#111", 0)
        + ci(278, 107, 4, "#111", 0)
        + L("M248 128q12 8 24 0M238 76L226 50M282 76L294 50", 5)
        + ci(224, 46, 6, "#7cc04b", 4)
        + ci(296, 46, 6, "#7cc04b", 4)
    )
    b += P(
        "M20 190C40 146 130 138 260 138S480 146 500 190C480 236 380 252 260 252S40 236 20 190Z", "#c3ccd1", 8
    ) + "".join(
        ci(x, y, 15, c, 6)
        for x, y, c in ((90, 196, ROT), (174, 212, GOLD), (260, 218, "#7cc04b"), (346, 212, GOLD), (430, 196, ROT))
    )
    return b + P("M180 252L140 350H380L340 252Z", "#fff3a8", 0, "none", 'opacity=".55"')


@szene("s-monster", 460, 520, "png")
def _():
    b = P(
        "M70 500C40 380 40 200 120 110C170 50 290 50 340 110C420 200 420 380 390 500L350 470 310 506 270 470 230 506 190 470 150 506 110 470Z",
        "#6fbf4b",
        9,
    )
    b += (
        P("M130 104L110 30 176 70ZM330 104L350 30 284 70Z", "#f7e08a", 8)
        + ci(230, 200, 66, "#fff", 8)
        + ci(240, 208, 28, "#111", 0)
        + ci(230, 196, 9, "#fff", 0)
    )
    b += P("M130 310Q230 390 330 310Q320 400 230 402Q140 400 130 310Z", "#7a1f2b", 8) + "".join(
        P(f"M{x} {y}l16 26 16-24Z", "#fff", 5) for x, y in ((152, 326), (196, 344), (244, 344), (284, 330))
    )
    b += P("M66 300C10 300 0 230 30 210M394 300C450 300 460 230 430 210", "none", 30) + P(
        "M66 300C10 300 0 230 30 210M394 300C450 300 460 230 430 210", "none", 16, "#6fbf4b"
    )
    return b + "".join(
        ci(x, y, q, "#4f9e37", 0)
        for x, y, q in ((100, 250, 14), (120, 420, 18), (350, 240, 12), (346, 430, 16), (140, 150, 9))
    )


@szene("s-dino", 520, 460, "png")
def _():
    b = P(
        "M20 420C80 430 110 380 130 320C140 250 200 210 270 210C310 210 330 190 330 130C330 70 370 40 430 44C490 48 510 90 500 124C494 146 460 152 430 152C420 230 420 300 370 340V420H320V360H240V420H190V350C160 400 90 446 20 420Z",
        "#4fae8a",
        9,
    )
    b += P("M150 300C190 260 230 240 280 244M200 214l10-34 26 24 16-34 24 28 22-30 10 34", "none", 0) + P(
        "M178 226L176 186 210 206ZM222 208L228 168 258 198ZM268 206L282 168 304 196Z", "#f58a2c", 7
    )
    b += (
        ci(446, 84, 13, "#fff", 6)
        + ci(449, 86, 6, "#111", 0)
        + L("M500 122C476 128 456 128 440 122M424 240l22 14M416 262l24 8", 7)
        + P("M230 340C250 300 330 290 372 330L360 344H244Z", "#c9ead8", 0)
    )
    return b


@szene("s-palme", 420, 520, "png")
def _():
    b = P("M190 500C200 380 196 280 176 190L216 184C240 290 246 390 244 500Z", "#a9733f", 9) + L(
        "M198 440h46M200 380h45M198 320h42M192 262h40", 6, "#7a4a21"
    )
    for d in (
        "M196 190C120 120 60 130 16 190C70 176 130 190 196 200Z",
        "M196 190C130 170 70 220 60 300C100 250 150 216 200 204Z",
        "M198 188C270 110 340 116 398 176C340 168 270 184 204 202Z",
        "M200 188C280 170 340 226 346 300C306 246 256 214 202 204Z",
        "M196 190C170 110 190 50 250 20C246 80 236 140 208 194Z",
    ):
        b += P(d, "#4f9e45", 8)
    return b + ci(180, 214, 17, "#7a4a21", 6) + ci(216, 220, 17, "#7a4a21", 6)


@szene("s-hai", 520, 260, "png")
def _():
    return (
        P("M170 214C180 110 240 40 330 20C318 90 330 160 372 214Z", "#8b9fb0", 9)
        + P("M250 214C256 140 280 90 316 60C312 110 322 170 348 214Z", "#a9bbc9", 0)
        + P(
            "M10 226Q50 196 90 216T180 214 270 214 360 214 450 214 512 226Q470 250 420 236T300 238 180 238 80 240 10 226Z",
            "#bfe7f9",
            7,
        )
    )


@szene("s-ente", 520, 460, "png")
def _():
    return ente(248, 440, 4.4)


@szene("s-breze", 520, 420, "png")
def _():
    return breze(260, 214, 5.2)


# ================= Weitere Hintergründe =================
@szene("olympia")
def _():
    b = (
        verlauf("himmel", (0, "#6fc0ee"), (0.7, "#e6f7fe"))
        + voll(900, 600, "himmel")
        + wolke(150, 90, 1.8)
        + wolke(560, 70, 1.5)
        + ci(420, 86, 38, GOLD, 4.5)
    )
    b += P("M-6 330L90 236 180 300 300 206 420 306 560 230 700 312 820 236 906 300V400H-6Z", "#b7d3e0", 4)
    b += (
        P("M-6 360Q220 300 470 336T906 320V606H-6Z", "#8cc46a", 4.5)
        + olympiaturm(720, 372, 1.5)
        + zeltdach(290, 384, 2.0)
        + "".join(baum(x, y, k) for x, y, k in ((60, 392, 1.1), (560, 372, 1.0), (850, 372, 1.3)))
    )
    b += P("M-6 440Q260 396 520 430T906 420V606H-6Z", "#6fc3e8", 5) + "".join(
        L(f"M{x} {y}q14-9 28 0t28 0", 4, "#d3f0fb")
        for x, y in ((60, 490), (260, 540), (440, 480), (600, 560), (780, 500))
    )
    return b


@szene("tierpark")
def _():
    b = (
        verlauf("himmel", (0, "#9ad8f6"), (0.6, "#eaf8fe"))
        + voll(900, 600, "himmel")
        + wolke(200, 80, 1.6)
        + wolke(720, 96, 1.4)
    )
    b += "".join(
        baum(x, y, k, c, d)
        for x, y, k, c, d in (
            (40, 330, 2.0, "#4f8a3a", "#66a34c"),
            (230, 316, 1.4, "#5f9e45", "#76b456"),
            (650, 316, 1.5, "#4f8a3a", "#66a34c"),
            (860, 330, 2.1, "#5f9e45", "#76b456"),
        )
    )
    b += (
        r(330, 190, 240, 150, "#c98a4b", 6, 5)
        + P("M310 196L450 116 590 196Z", ROT, 5)
        + r(420, 250, 60, 90, "#5b3a2c", 4, 4.5)
        + schild(450, 222, "TIERPARK", "#fff", 20)
    )
    b += (
        "".join(r(x, 296, 13, 76, "#b9773f", 3, 4) for x in range(-4, 900, 46))
        + r(-10, 312, 920, 13, "#c98a4b", 3, 4)
        + r(-10, 346, 920, 13, "#c98a4b", 3, 4)
    )
    b += P("M-6 368Q240 346 480 360T906 354V606H-6Z", "#a9d977", 5) + P(
        "M420 606C410 520 440 440 450 366H500C510 440 560 520 590 606Z", "#ecd9ad", 4.5
    )
    return b


@szene("schulhof")
def _():
    b = (
        verlauf("himmel", (0, "#7cc7f2"), (0.7, "#e6f7fe"))
        + voll(900, 600, "himmel")
        + wolke(160, 90, 1.5)
        + wolke(700, 80, 1.8)
        + ci(820, 190, 0, GOLD, 0)
    )
    b += "".join(baum(x, 404, k) for x, k in ((40, 1.6), (866, 1.9))) + schule_(450, 420, 2.5)
    return b + pflaster(416, "#d8d2c4", "#bdb6a6")


# ================= Logo =================
def logo_(x, y, k=1):
    """Ein P: links Pixel, rechts eine runde Form"""
    b = ci(0, 0, 100, "#1d3f73", 0) + r(-62, -62, 124, 124, GOLD, 0, 0) + r(-51, -51, 102, 102, "#fff", 0, 0)
    b += (
        ci(9, -13, 28, "#e8483b", 0)
        + ci(9, -13, 11, "#fff", 0)
        + "".join(
            r(-34, y0, 20, 20, c, 0, 0)
            for y0, c in ((-42, "#e8483b"), (-21, "#f58a2c"), (0, "#4f9e45"), (21, "#1a8fd8"))
        )
    )
    return an(x, y, k, b)


@teil("logo", 200, 200)
def _():
    return logo_(100, 100)


@szene("logo-klein", 40, 40, "png")
def _():
    return logo_(20, 20, 0.2)


# ================= Diagramme mit Tricks =================
def achsen(b, h, L_, ohne=False):
    o = r(0, 0, b, h, "#fff", 0, 0)
    for y, t_ in L_:
        o += L(f"M52 {y}H{b - 12}", 2, "#c7d3da") + ("" if ohne else txt(30, y + 5, t_, 14))
    return o


@teil("trick-1", 300, 220)
def _():
    b = achsen(300, 220, ((180, "940"), (130, "960"), (80, "980"), (30, "1000")))
    b += "".join(
        r(x, y, 46, 180 - y, c, 0, 4) + txt(x + 23, 202, t_, 15)
        for x, y, c, t_ in ((76, 160, "#8ed6f8", "2024"), (150, 105, "#8ed6f8", "2025"), (224, 40, "#e8483b", "2026"))
    )
    return b + L("M52 20V180H292", 5)


@teil("trick-2", 300, 220)
def _():
    b = achsen(300, 220, ((180, "0"), (130, "10"), (80, "20"), (30, "30")))
    P_ = ((76, 160, "1990"), (138, 140, "2020"), (200, 110, "2025"), (262, 50, "2026"))
    b += L("M" + "L".join(f"{x} {y}" for x, y, _t in P_), 6, "#e8483b") + "".join(
        ci(x, y, 7, "#fff", 4) + txt(x, 202, t_, 14) for x, y, t_ in P_
    )
    return b + L("M52 20V180H292", 5)


@teil("trick-3", 300, 220)
def _():
    b = r(0, 0, 300, 220, "#fff", 0, 0) + tier("elefant", 74, 180, 0.66) + tier("elefant", 200, 180, 1.32)
    return b + L("M16 180H288", 5) + txt(74, 204, "2025: 10", 15) + txt(200, 204, "2026: 20", 15)


@teil("trick-4", 300, 220)
def _():
    b = achsen(300, 220, ((180, ""), (130, ""), (80, ""), (30, "")), True)
    b += "".join(
        r(x, y, 46, 180 - y, c, 0, 4) + txt(x + 23, 202, t_, 15)
        for x, y, c, t_ in ((76, 120, "#8ed6f8", "2024"), (150, 90, "#8ed6f8", "2025"), (224, 40, "#e8483b", "2026"))
    )
    return b + L("M52 20V180H292", 5)


# ================= Bilder zum Üben =================
@szene("loewe-kritzel")
def _():
    """Drei Stellen zum Retuschieren: Klecks an der Wand, Marmelade auf der Backe, Fliege auf dem Mantel"""
    b = loewe_() + P(
        "M112 282C104 262 128 256 138 270C156 262 164 282 152 294C160 312 140 326 128 316C112 326 96 312 104 300C94 292 100 280 112 282Z",
        "#3aa01e",
        4,
    )
    b += P("M364 294C366 286 380 288 382 295C388 302 380 312 372 308C364 312 358 302 364 294Z", "#c9184a", 0) + ci(
        370, 299, 2.4, "#ff8fab", 0
    )
    f = (
        ci(-7, -7, 8, "#e6f3f8", 2, "#5b6b73")
        + ci(7, -7, 8, "#e6f3f8", 2, "#5b6b73")
        + P("M-5-2Q0-9 5-2V8Q0 14-5 8Z", "#111", 0)
        + ci(0, -8, 4.4, "#111", 0)
    )
    return b + Gr("translate(166 556) rotate(28)", f)


SCHIEF = 5  # so viele Grad hängt das Gemälde auf dem Foto schief


@szene("garten-schief", 900, 1200)
def _():
    """Handyfoto: liegt auf der Seite und ist schief. Aufrecht wäre es 1200 breit und 900 hoch."""
    b = r(-300, -300, 1800, 1500, "#d8a48f", 0, 0) + r(-300, 846, 1800, 60, "#f6efe0", 0, 4)
    b += goldrahmen(150, 150, 900, 600, garten(), 26)
    return Gr("translate(900 0) rotate(90)", Gr(f"rotate({-SCHIEF} 600 450)", b))


def falter(s):
    """Eine Hälfte des Schmetterlings, s = -1 links, s = 1 rechts. Der Körper liegt auf x = 450."""
    X = lambda x: f"{450 + s * x:.1f}"
    L_, B_, G_ = "#6a3d9a", "#1a8fd8", "#f58a2c"
    o = P(
        f"M{X(10)} 262C{X(40)} 150 {X(170)} 96 {X(262)} 112C{X(318)} 124 {X(312)} 210 {X(262)} 262C{X(210)} 316 {X(90)} 330 {X(10)} 300Z",
        L_,
        7,
    )
    o += P(
        f"M{X(34)} 262C{X(64)} 176 {X(170)} 128 {X(240)} 140C{X(280)} 150 {X(272)} 206 {X(234)} 246C{X(190)} 290 {X(96)} 304 {X(34)} 288Z",
        G_,
        4.5,
    )
    o += P(
        f"M{X(10)} 300C{X(100)} 316 {X(216)} 326 {X(236)} 384C{X(246)} 440 {X(190)} 486 {X(132)} 470C{X(66)} 452 {X(24)} 392 {X(10)} 340Z",
        L_,
        7,
    )
    o += P(
        f"M{X(36)} 326C{X(104)} 334 {X(194)} 346 {X(206)} 388C{X(210)} 426 {X(176)} 452 {X(138)} 442C{X(86)} 426 {X(50)} 380 {X(36)} 344Z",
        B_,
        4.5,
    )
    for x, y, q, c in (
        (222, 172, 17, "#fff"),
        (176, 176, 13, GOLD),
        (138, 200, 10, "#fff"),
        (222, 218, 11, GOLD),
        (150, 398, 20, GOLD),
        (150, 398, 9, L_),
        (98, 366, 10, "#fff"),
    ):
        o += ci(450 + s * x, y, q, c, 3.6)
    o += L(f"M{X(5)} 236C{X(16)} 190 {X(40)} 160 {X(72)} 150", 6) + ci(450 + s * 75, 149, 7, GOLD, 4)
    n = "kl" if s < 0 else "kr"
    k = P(
        "M450 214C468 214 472 236 466 252C478 290 474 392 450 440C426 392 422 290 434 252C428 236 432 214 450 214Z",
        "#3a2a1c",
        6,
    )
    k += "".join(L(f"M430 {y}Q450 {y + 10} 470 {y}", 4, "#8a6440") for y in (286, 318, 350, 380))
    a = 450 if s > 0 else 400
    return (
        o
        + f'<clipPath id="{n}"><rect x="{a}" y="190" width="50" height="270"/></clipPath><g clip-path="url(#{n})">{k}</g>'
    )


@szene("falter")
def _():
    return r(0, 0, 900, 600, "#cfeefc", 0, 0) + falter(-1) + falter(1)


# Linke Hälfte zum Verdoppeln: beginnt im ganzen Bild bei (130|90)
@szene("falter-halb", 320, 420, "png")
def _():
    return Gr("translate(-130 -90)", falter(-1))


@szene("s-ella", 560, 312, "png")
def _():
    return elefant(318, 304, 2.5)


def kaputte_uhr(x, y, q):
    """Uhr, wie sie eine KI zeichnet: drei Zeiger und falsche Zahlen"""
    b = r(x - 7, y + q, 14, 470 - y - q, "#5a666c", 2, 4.5) + ci(x, y, q + 9, "#3f4a50", 5) + ci(x, y, q, "#fff", 4)
    for i, z in enumerate(("12", "1", "3", "3", "5", "5", "7", "6", "9", "9", "01", "12")):
        w = math.radians(i * 30 - 90)
        b += txt(round(x + math.cos(w) * q * 0.78, 1), round(y + math.sin(w) * q * 0.78 + 5, 1), z, 15)
    for w, l_, d in ((-60, 0.5, 6), (40, 0.62, 5), (165, 0.56, 6)):
        a = math.radians(w)
        b += L(f"M{x} {y}L{x + math.cos(a) * q * l_:.1f} {y + math.sin(a) * q * l_:.1f}", d)
    return b + ci(x, y, 5, "#111", 0)


@szene("ki-bild")
def _():
    """Nachgebautes KI-Bild mit fünf Fehlern: Schild, Uhr, Beine, Spiegelbild, schwebende Tasse"""
    b = verlauf("himmel", (0, "#7cc7f2"), (0.8, "#e6f7fe")) + voll(900, 600, "himmel") + wolke(300, 60, 1.1)
    b += haeuser(400, ("#e4b98a", "#f0dcae", "#d8a27a", "#ecc9a2"), 9, 0.1) + pflaster(400, "#dccaa6", "#c6b28d")
    # Café mit Markise
    b += (
        r(262, 96, 420, 306, "#f3e3c3", 3, 5)
        + r(286, 196, 120, 150, "#5b3a22", 3, 5)
        + r(300, 212, 92, 84, "#bfe3f5", 2, 4)
        + r(430, 212, 228, 130, "#bfe3f5", 3, 5)
        + L("M544 212V342", 4.5)
    )
    b += r(304, 70, 336, 62, "#1d3f73", 8, 5) + txt(472, 113, "CEAFÉ MÜCNHEN", 34, "#ffd21f")
    for i in range(10):
        x = 250 + i * 44.4
        b += P(f"M{x + 5:.1f} 150H{x + 49.4:.1f}V186Q{x + 27:.1f} 206 {x + 5:.1f} 186Z", "#fff" if i % 2 else ROT, 4)
    b += kaputte_uhr(134, 176, 62)
    # Tisch, die Tasse schwebt
    b += (
        r(538, 446, 14, 104, "#5a666c", 2, 4.5)
        + P("M500 556H590L576 542H514Z", "#5a666c", 4)
        + P("M440 436H650L640 456H450Z", "#fff", 5)
    )
    b += "".join(P(f"M{x} 436h20l-1 10h-20Z", ROT, 0) for x in range(446, 640, 40)) + P(
        "M440 436H650L640 456H450Z", "none", 5
    )
    b += tasse(556, 392, 1.25, BLAU, True)
    # Karl vor dem Spiegel, nur das Spiegelbild trägt einen Hut
    b += r(716, 176, 150, 268, "#e0a63a", 6, 5) + r(728, 188, 126, 244, "#d6eef8", 3, 4)
    b += f'<clipPath id="sp"><rect x="730" y="190" width="122" height="240"/></clipPath><g clip-path="url(#sp)">{L("M738 420L846 214M756 430L852 246", 9, "#eef9fd")}{karl_steht(792, 440, 1.02, "", True)}{hut(792, 310, 1.5)}</g>'
    b += '<ellipse cx="736" cy="560" rx="58" ry="10" opacity=".22"/>' + karl_steht(716, 560, 1.12)
    # Wastl mit sechs Beinen
    koerper = '<path d="M-62-30Q-62-48-44-48H48'
    bein = (
        lambda x: f'<path d="M{x}-22V-3Q{x} 0 {x + 4} 0H{x + 15}Q{x + 18}-3 {x + 13}-6V-22Z" fill="#a85e2c" stroke="#11181b" stroke-width="3.6"/>'
    )
    b += '<ellipse cx="290" cy="560" rx="130" ry="10" opacity=".22"/>' + tier(
        "seite-wastl", 270, 558, 2.7, tausch=((koerper, bein(-16) + bein(14) + koerper),)
    )
    return b


def gitterpapier(b, h, w, x0=0, y0=0):
    """Gitter mit Zahlen wie im Bauplan-Spiel"""
    o = "".join(
        L(f"M{x} 0V{h}", 1.2, "#b9d3df") + (txt(x, 13, str(x), 11, "#56707c") if 0 < x < b else "")
        for x in range(0, b + 1, w)
    )
    return o + "".join(
        L(f"M0 {y}H{b}", 1.2, "#b9d3df") + (txt(11, y + 4, str(y), 11, "#56707c") if 0 < y < h else "")
        for y in range(0, h + 1, w)
    )


@teil("dachs", 190, 168)
def _():
    """Direktorin für die Übersicht, unten abgeschnitten: Sie schaut über den Rand"""
    return dachs(88, 262, 1.3, "hoch")


@teil("wastl-schlaeft", 190, 142)
def _():
    return tier("seite-wastl", 92, 138, 1.55, tausch=AUGE_ZU) + txt(146, 46, "Z z z", 20)


@teil("schneemann", 300, 300)
def _():
    """Dieselben Zahlen wie in der Aufgabe „Welche Zeile malt was?“"""
    b = r(0, 0, 300, 300, "#dff3fd", 0, 0) + gitterpapier(300, 300, 50) + r(0, 268, 300, 32, "#fff", 0, 0)
    b += (
        ci(150, 200, 70, "#fff", 4.5)
        + ci(150, 95, 40, "#fff", 4.5)
        + r(120, 20, 60, 40, "#222", 0, 4)
        + P("M145 106H205L175 90Z", "#f58a2c", 4)
        + r(110, 128, 80, 16, ROT, 0, 4)
    )
    return b + "".join(ci(x, 84, 4.5, "#111", 0) for x in (136, 160))


@teil("kirche15", 800, 600)
def _():
    """Das Ziel aus vorlagen-1-5.js: zwei Türme mit Hauben und das Kirchenschiff"""
    e = lambda x, y, b, h: f'<rect x="{x - b / 2}" y="{y - h / 2}" width="{b}" height="{h}" fill="#c86e4b"/>'
    return (
        r(0, 0, 800, 600, "#eef7fb", 0, 0)
        + "".join(f'<circle cx="{x}" cy="215" r="55" fill="#6eb4a0"/>' + e(x, 380, 100, 300) for x in (230, 350))
        + e(530, 440, 260, 180)
    )


@teil("raster", 470, 250)
def _():
    """Ein Herz aus Pixeln und dieselben Pixel als Liste"""
    Z = ("wrrwwrrw", "rrrrrrrr", "rrrrrrrr", "rrrrrrrr", "wrrrrrrw", "wwrrrrww", "wwwrrwww")
    q = 27
    b = "".join(
        r(10 + i * q, 30 + j * q, q, q, "#fff" if c == "w" else ROT, 0, 1.6)
        for j, z in enumerate(Z)
        for i, c in enumerate(z)
    ) + r(10, 30, 8 * q, 7 * q, "none", 0, 4.5)
    b += pfeil(238, 124, 272, 124, "#111", 5)
    return b + "".join(
        f'<text x="{292 + i * 21}" y="{51 + j * q}" font-family="monospace" font-size="21" font-weight="700" text-anchor="middle" fill="{"#8a969c" if c == "w" else "#c2261a"}">{c}</text>'
        for j, z in enumerate(Z)
        for i, c in enumerate(z)
    )


@teil("ausschnitt", 560, 250)
def _():
    """Derselbe Karl: links klein in der Mitte, rechts groß auf der Drittellinie"""
    wiese = lambda: r(0, 0, 250, 188, "#bfe7f9", 0, 0) + P("M-6 132Q120 116 256 134V194H-6Z", "#a9d977", 4)
    b = ausschnitt(
        10,
        14,
        250,
        188,
        Gr(
            "translate(10 14)",
            wiese()
            + wolke(66, 34, 0.7)
            + wolke(200, 26, 0.6)
            + karl_steht(125, 150, 0.36)
            + r(214, 126, 20, 26, "#6b7379", 3, 3),
        ),
        "a1",
    ) + r(10, 14, 250, 188, "none", 0, 5)
    g = (
        r(0, 0, 250, 188, "#bfe7f9", 0, 0)
        + P("M-6 150Q120 128 256 152V194H-6Z", "#a9d977", 4)
        + baum(38, 158, 1.1)
        + karl_steht(167, 206, 1.12, "", True)
    )
    g += "".join(
        f'<path d="{d}" stroke="#fff" stroke-width="2.6" stroke-dasharray="7 6" fill="none"/>'
        for d in ("M83 0V188", "M167 0V188", "M0 63H250", "M0 125H250")
    )
    b += ausschnitt(300, 14, 250, 188, Gr("translate(300 14)", g), "a2") + r(300, 14, 250, 188, "none", 0, 5)
    b += (
        ci(135, 224, 17, "#e8483b", 4)
        + L("M128 217l14 14M142 217l-14 14", 5, "#fff")
        + ci(425, 224, 17, "#3aa01e", 4)
        + L("M417 225l6 6 11-13", 5, "#fff")
    )
    return b


@teil("stempel", 470, 250)
def _():
    """So arbeitet der Kopierstempel: Quelle, Ziel, Ergebnis"""
    fleck = P(
        "M122 84C110 66 140 54 154 72C176 60 188 88 172 104C184 128 156 146 140 130C118 146 98 122 110 106C96 98 104 78 122 84Z",
        "#3aa01e",
        4,
    )
    w = lambda x, i: Gr(
        f"translate({x} 0)",
        r(0, 20, 212, 176, "#b23a2f", 3, 5)
        + "".join(L(f"M{a} 24V192", 3, "#9c2f27") for a in (36, 72, 108, 144, 180))
        + i,
    )
    b = w(
        10,
        fleck
        + ci(54, 156, 26, "none", 4, "#fff")
        + L("M54 144V168M42 156H66", 4, "#fff")
        + ci(140, 100, 26, "none", 4, "#fff")
        + pfeil(78, 144, 112, 118, "#ffd21f", 5),
    )
    b += w(
        248, Gr("translate(160 100) scale(.7)", funkel(0, 0, 20)) + Gr("translate(188 64) scale(.7)", funkel(0, 0, 11))
    )
    return b + txt(64, 226, "Quelle", 19) + txt(152, 226, "Ziel", 19) + txt(354, 226, "Fleck weg", 19)


@teil("karo", 470, 220)
def _():
    """Vor und nach dem Freistellen"""
    k = "".join(
        r(268 + i * 16, 10 + j * 16, 16, 16, "#cfd6da" if (i + j) % 2 else "#fff", 0, 0)
        for i in range(12)
        for j in range(12)
    )
    b = r(10, 10, 192, 192, "#3aa0dc", 0, 5) + tier("rosi", 106, 192, 1.55) + pfeil(212, 106, 256, 106, "#111", 5)
    return (
        b + ausschnitt(268, 10, 192, 192, k, "ka") + r(268, 10, 192, 192, "none", 0, 5) + tier("rosi", 364, 192, 1.55)
    )


PINGUIN = (
    "......kkkk......",
    ".....kkkkkk.....",
    "....kkkkkkkk....",
    "....kwwkkwwk....",
    "....kwkwwkwk....",
    "....kwwoowwk....",
    "....kkwoowkk....",
    "...kkwwwwwwkk...",
    "..kkkwwwwwwkkk..",
    "..kkwwwwwwwwkk..",
    "..kkwwwwwwwwkk..",
    "..kkwwwwwwwwkk..",
    "...kwwwwwwwwk...",
    "...kkwwwwwwkk...",
    "....kkkkkkkk....",
    "...oooo..oooo...",
)


# ================= Titelbilder =================
# Der grüne Titel verdeckt oben links rund 62 Punkte, das Schild „Gerettet“ liegt unten rechts.
def pixel_aus(name, x, y, b, h, nx, teil_=(0, 0, 1, 1), rand=4, linie=0.7):
    """Ausschnitt eines Gemäldes aus großen Pixeln"""
    from PIL import Image

    bild = Image.open(Path(SEITE) / f"bilder/pixakothek/{name}").convert("RGB")
    B, H = bild.size
    bild = bild.crop((int(teil_[0] * B), int(teil_[1] * H), int(teil_[2] * B), int(teil_[3] * H)))
    ny = max(1, round(nx * h / b))
    bild = bild.resize((nx, ny), Image.BOX)
    q, s = b / nx, h / ny
    o = "".join(
        f'<rect x="{x + i * q:.1f}" y="{y + j * s:.1f}" width="{q + 0.4:.1f}" height="{s + 0.4:.1f}" fill="#{"%02x%02x%02x" % bild.getpixel((i, j))}" stroke="#111" stroke-width="{linie}" stroke-opacity=".35"/>'
        for j in range(ny)
        for i in range(nx)
    )
    return o + (r(x, y, b, h, "none", 0, rand) if rand else "")


def wand(farbe="#cfe0dc", leiste=204, boden_="#b98f63"):
    return (
        r(-6, -6, 402, 266, farbe, 0, 0)
        + r(-6, leiste, 402, 10, "#f6efe0", 0, 3.4)
        + r(-6, leiste + 10, 402, 60, boden_, 0, 4)
    )


def ausschnitt(x, y, b, h, innen, n):
    return f'<clipPath id="{n}"><rect x="{x}" y="{y}" width="{b}" height="{h}"/></clipPath><g clip-path="url(#{n})">{innen}</g>'


def lupe_(x, y, q, innen="", w=45, n="l", glas="#eaf7fd"):
    o = Gr(f"rotate({w} {x} {y})", r(x + q + 2, y - 7, q * 0.9, 14, "#5a666c", 6, 4))
    return (
        o
        + f'<clipPath id="{n}"><circle cx="{x}" cy="{y}" r="{q}"/></clipPath>'
        + ci(x, y, q, glas, 0)
        + f'<g clip-path="url(#{n})">{innen}</g>'
        + ci(x, y, q, "none", 9)
        + ci(x, y, q, "none", 3.4, "#c3ccd1")
    )


@titel("i15")
def _():
    b = himmel("#bfe4f8") + wolke(330, 40, 0.6) + boden_wiese(212)
    b += (
        P("M40 210V120H350V210Z", "#f2e6cb", 4.5)
        + P("M28 120L195 66 362 120Z", "#e0a63a", 4.5)
        + r(28, 118, 334, 14, "#f7cf6b", 3, 4)
    )
    b += "".join(r(x, 132, 20, 76, "#fffaf0", 3, 4) for x in (52, 92, 278, 318)) + r(20, 206, 350, 12, "#e9dcc0", 3, 4)
    b += goldrahmen(
        136,
        136,
        112,
        66,
        ausschnitt(0, 0, 56, 66, Gr("scale(.1244)", abend()), "ia")
        + pixel_aus("abend.jpg", 56, 0, 56, 66, 8, (0.5, 0, 1, 0.88), 0)
        + L("M56 0V66", 3),
        8,
    )
    return (
        b + txt(195, 112, "PIXAKOTHEK", 21) + dachs(300, 240, 0.72, "zeigt", True) + tier("seite-wastl", 178, 240, 0.8)
    )


@titel("i15-1")
def _():
    b = wand("#d9cde8", 208) + goldrahmen(
        62,
        76,
        222,
        118,
        ausschnitt(0, 0, 111, 118, Gr("translate(0 -14) scale(.2467)", abend()), "aa")
        + ausschnitt(111, 0, 111, 118, Gr("translate(0 -14) scale(.2467)", abend(True)), "ab")
        + L("M111 0V118", 6, "#fff")
        + ci(111, 60, 11, "#fff", 4)
        + L("M107 60h8", 4),
        11,
    )
    return b + lupe_(316, 126, 38, txt(316, 145, "?", 54, "#e8483b"), 52, "lu")


@titel("i15-2")
def _():
    F = {".": "#bfe7f9", "k": "#1d2b4f", "w": "#fff", "o": "#f58a2c"}
    q = 9.6
    b = himmel("#fdeec2") + tischplatte(218) + blatt(92, 66, 172, 172, "", -2)
    raster = "".join(
        r(101 + i * q, 75 + j * q, q, q, F[c], 0, 1.2) for j, zz in enumerate(PINGUIN) for i, c in enumerate(zz)
    )
    b += Gr("rotate(-2 178 152)", raster + r(101, 75, 16 * q, 16 * q, "none", 0, 4))
    farben = ((304, 92, "#1d2b4f"), (330, 80, "#1a8fd8"), (344, 114, "#f58a2c"), (316, 128, "#fff"))
    return b + stift(280, 160, 24, 1.1, "#e8483b") + "".join(r(x, y, 20, 20, c, 0, 3.4) for x, y, c in farben)


@titel("i15-3")
def _():
    b = (
        himmel("#e7f0fa")
        + "".join(L(f"M{x} 0V251", 1.4, "#bcd0e6") for x in range(15, 390, 24))
        + "".join(L(f"M0 {y}H390", 1.4, "#bcd0e6") for y in range(11, 251, 24))
    )
    b += r(208, 118, 104, 112, "#c96f4a", 0, 4.5) + P("M208 118L230 88H296L312 118Z", "#b4502a", 4.5)
    for x in (120, 168):
        b += (
            r(x, 118, 42, 112, "#d98560", 0, 4.5)
            + ci(x + 21, 104, 23, "#6fb7a0", 4.5)
            + r(x, 112, 42, 10, "#d98560", 0, 4)
            + ci(x + 21, 142, 10, "#fff", 3.6)
        )
    for x, y in ((118, 116), (164, 116), (118, 232), (164, 232)):
        b += r(x - 5, y - 5, 10, 10, "#fff", 0, 3.4)
    b += L("M62 118V230M52 118h20M52 230h20", 4, "#1a6fb8") + txt(56, 180, "112", 17, "#1a6fb8", rot=-90)
    return b + dachs(340, 240, 0.7, "zeigt", True) + zeiger(236, 178, 0.9)


@titel("i15-4")
def _():
    b = himmel() + boden_wiese(214) + L("M150 78V214M352 78V214", 10) + L("M150 78V214M352 78V214", 4, "#8b969b")
    b += (
        r(140, 74, 224, 118, "#fff", 4, 5)
        + logo_(206, 133, 0.5)
        + txt(302, 128, "PIXA-", 21)
        + txt(302, 153, "KOTHEK", 21)
    )
    b += blatt(28, 128, 88, 70, "", -7) + Gr(
        "rotate(-7 72 163)", pixel_aus("logo-klein.png", 40, 131, 62, 62, 8, rand=0) + r(28, 128, 88, 70, "none", 3, 4)
    )
    return b + pfeil(116, 214, 150, 232, ROT, 7, 0) + tier("heinz", 74, 246, 0.42)


@titel("i15-5")
def _():
    b = wand("#ffe9c9", 210)
    T = (0.22, 0.02, 0.78, 0.68)
    for i, (x, n) in enumerate(((22, 6), (142, 14), (262, 40))):
        b += goldrahmen(x + 6, 84, 94, 94, pixel_aus("loewe.jpg", 0, 0, 94, 94, n, T, 0, (0.8, 0.5, 0)[i]), 9) + txt(
            x + 53, 236, ("6 × 6", "14 × 14", "40 × 40")[i], 17
        )
    return b


@titel("i15-6")
def _():
    b = r(-6, -6, 402, 266, "#1d2430", 0, 0)
    b += (
        '<g style="mix-blend-mode:normal">'
        + "".join(
            f'<circle cx="{x}" cy="{y}" r="50" fill="{c}"/>'
            for x, y, c in ((116, 128, "#ff0000"), (170, 128, "#00e000"), (143, 172, "#0040ff"))
        )
        + "</g>"
    )
    b += (
        P("M143 86A50 50 0 0 1 143 170A50 50 0 0 1 143 86Z", "#ffff00", 0)
        + P("M93.500 165A50 50 0 0 1 143 122A50 50 0 0 1 143 170A50 50 0 0 1 93.500 165Z", "#ff30ff", 0)
        + P("M192.500 165A50 50 0 0 0 143 122A50 50 0 0 0 143 170A50 50 0 0 0 192.500 165Z", "#30ffff", 0)
        + P(
            "M143 122A50 50 0 0 1 164.800 127A50 50 0 0 1 143 170A50 50 0 0 1 121.200 127A50 50 0 0 1 143 122Z",
            "#fff",
            0,
        )
    )
    for x, c, n in ((248, "#00aeef", "C"), (288, "#ec008c", "M"), (328, "#fff200", "Y")):
        b += (
            r(x, 92, 34, 74, "#5a666c", 5, 4)
            + r(x + 4, 108, 26, 40, c, 2, 3)
            + P(f"M{x + 10} 166H{x + 24}V176H{x + 10}Z", "#8b969b", 3)
            + P(f"M{x + 17} 184Q{x + 6} 202 {x + 17} 208Q{x + 28} 202 {x + 17} 184Z", c, 3.4)
        )
    return b + ente(52, 240, 0.78)


@titel("i15-7")
def _():
    b = wand("#cfe6f5", 218)
    F = (
        ("#fff", "#111", "#111", "#fff"),
        ("#ffd21f", "#e8483b", "#7a1f2b", "#fff6cc"),
        ("#8ed6f8", "#1a6fb8", "#123a63", "#fff"),
        ("#c9f08a", "#4f9e45", "#1f5a2a", "#fffbe0"),
    )
    for i, (g, m, d, h) in enumerate(F):
        x, y = 104 + (i % 2) * 96, 70 + (i // 2) * 72
        s = (
            r(0, 0, 94, 70, g, 0, 0)
            + ci(47, 38, 29, m, 0)
            + "".join(
                P(
                    f"M47 38L{47 + 38 * math.cos(w0 - 0.2):.1f} {38 + 38 * math.sin(w0 - 0.2):.1f}L{47 + 38 * math.cos(w0 + 0.2):.1f} {38 + 38 * math.sin(w0 + 0.2):.1f}Z",
                    m,
                    0,
                )
                for w0 in [j * math.pi / 7 for j in range(14)]
            )
        )
        s += (
            ci(47, 38, 21, h, 0)
            + ci(39, 33, 3.4, d, 0)
            + ci(55, 33, 3.4, d, 0)
            + P("M41 42H53L47 49Z", d, 0)
            + L("M47 49V53M38 53Q47 60 56 53", 3, d)
            + P("M31 14L28 0 38 7 47-2 56 7 66 0 63 14Z", d if i else "#111", 0)
        )
        b += Gr(f"translate({x} {y})", ausschnitt(0, 0, 94, 70, s, f"p{i}")) + r(x, y, 94, 70, "none", 0, 4)
    return b + "".join(
        r(318, 92 + j * 26, 26, 22, c, 3, 3.4) for j, c in enumerate(("#111", "#e8483b", "#1a6fb8", "#4f9e45"))
    )


@titel("i15-8")
def _():
    b = r(-6, -6, 196, 266, "#8ed6f8", 0, 0) + r(190, -6, 206, 266, "#ffe08a", 0, 0) + L("M190-6V260", 5)
    b += "".join(r(x, 60, 26, 200, "#6fc3ee", 0, 0) for x in (10, 62, 114, 166)) + "".join(
        r(x, 60, 26, 200, "#f9cf5c", 0, 0) for x in (214, 266, 318, 370)
    )
    b += r(32, 84, 124, 118, "#fff", 0, 0) + tier("rosi", 94, 196, 1.02) + tier("rosi", 288, 196, 1.02)
    return b + schild(94, 224, "JPG", "#fff", 21) + schild(262, 224, "PNG", "#fff", 21)


@titel("i15-9")
def _():
    b = wand("#e6d9f0", 212) + Gr(
        "rotate(-11 190 140)", goldrahmen(96, 84, 186, 108, Gr("translate(0 -10) scale(.2067)", garten()), 11)
    )
    b += L("M118 92V186H286M100 108H268V200", 9) + L("M118 92V186H286M100 108H268V200", 4, "#fff")
    return (
        b
        + L("M318 176A64 64 0 0 0 312 96", 15)
        + L("M318 176A64 64 0 0 0 312 96", 7, "#e8483b")
        + P("M296 100L322 74 332 110Z", "#e8483b", 4.5)
        + tier("igel", 48, 240, 0.5)
    )


@titel("i15-10")
def _():
    b = wand("#cfe6da", 214) + goldrahmen(40, 78, 196, 118, Gr("translate(-10 -16) scale(.24)", loewe_(True)), 11)
    b += an(
        286,
        190,
        1.12,
        P("M-46 0H46V16H-46Z", "#8a5a33", 4.5)
        + r(-40, 14, 80, 9, "#1b1b1f", 2, 3.4)
        + P("M-15 0C-9-26-26-34-26-56A26 26 0 0 1 26-56C26-34 9-26 15 0Z", "#c98a4b", 4.5)
        + L("M-10-70Q0-78 10-70", 4, "#f0c08a"),
    )
    return b + L("M232 226h52", 5, "#5b4a3a") + funkel(352, 96, 14) + funkel(334, 70, 8)


@titel("i15-11")
def _():
    b = "".join(
        r(x * 22 - 8, y * 22 - 8, 22, 22, ("#fff", "#dfe5e8")[(x + y) % 2], 0, 0) for x in range(19) for y in range(13)
    )
    b += (
        Gr("translate(0 0)", elefant(196, 222, 0.98))
        + f'<path d="M66 214C52 186 70 150 92 140C82 110 120 78 168 88C240 80 322 96 326 170C330 190 336 206 324 224C280 240 110 242 66 214Z" fill="none" stroke="#e8483b" stroke-width="5" stroke-dasharray="12 9"/>'
    )
    return b + schere(348, 104, 0.86, 200)


@titel("i15-12")
def _():
    b = (
        himmel("#fdeec2")
        + r(52, 70, 262, 150, "#fff", 5, 4.5)
        + "".join(L(f"M78 {y}H300", 2, "#c7d3da") for y in (96, 126, 156))
    )
    b += (
        r(100, 160, 42, 40, "#8ed6f8", 0, 4.5)
        + r(162, 138, 42, 62, "#8ed6f8", 0, 4.5)
        + r(224, 88, 48, 112, ROT, 0, 4.5)
        + L("M78 82V200H304", 5)
    )
    b += (
        ci(240, 116, 8, "#fff", 3.4)
        + ci(258, 116, 8, "#fff", 3.4)
        + ci(242, 117, 3, "#111", 0)
        + ci(260, 117, 3, "#111", 0)
        + P("M250 128L346 134Q352 142 344 146L250 142Z", "#f7a08c", 4)
        + L("M240 158q9 6 18 0", 4)
    )
    return b + dachs(342, 244, 0.5, "hoch", True) + lupe_(74, 206, 26, "", 128, "ld")


@titel("i15-13")
def _():
    b = (
        r(-6, -6, 402, 266, "#7cc7f2", 0, 0)
        + wolke(330, 34, 0.7)
        + rathaus(196, 216, 0.72)
        + pflaster(212, "#dcc9a6", "#bda983", 390, 251)
    )
    from_ = lambda n: re.sub(r"^", "", SZENEN[n][0]())
    b += an(76, 92, 0.24, Gr("translate(-260 -190)", from_("s-ufo"))) + an(
        318, 232, 0.3, Gr("translate(-230 -506)", from_("s-monster"))
    )
    return b + an(60, 240, 0.2, Gr("translate(-210 -500)", from_("s-palme"))) + tier("rosi", 132, 244, 0.6)


@titel("i15-14")
def _():
    b = (
        r(-6, -6, 402, 266, "#2f3a55", 0, 0)
        + P("M196-6L64 214H328Z", "#ffe98a", 0, "none", 'opacity=".85"')
        + r(-6, 206, 402, 60, "#5b4a3a", 0, 4)
    )
    b += f'<ellipse cx="196" cy="214" rx="138" ry="19" fill="#ffe98a"/>'
    S = "#1b2030"
    schwarz = lambda t_: re.sub(r'(fill|stroke)="#[0-9a-fA-F]+"', lambda m: f'{m[1]}="{S}"', t_)
    b += (
        schwarz(tier("seite-fuchs", 104, 214, 0.86))
        + schwarz(tier("heinz", 176, 214, 0.86))
        + schwarz(tier("rosi", 254, 214, 0.78))
        + schwarz(tier("seite-fiona", 318, 134, 0.62))
        + schwarz(tier("seite-schnecke", 304, 214, 0.42))
    )
    return (
        b
        + "".join(txt(x, y, "?", g, "#fff") for x, y, g in ((104, 118, 30), (176, 104, 34), (254, 110, 30)))
        + r(-6, 40, 0, 0, "#fff", 0, 0)
    )


# ================= Beispiele für den Saal =================
def klein(name):
    return merke(SZENEN, name, 264, 176, "jpg", 1)


@klein("r-1")
def _():
    return Gr("scale(.2934)", abend() + '<rect width="900" height="600" fill="#123a6b" opacity=".42"/>')


@klein("r-2")
def _():
    F = {"k": "#1d2b4f", "w": "#fff", "o": "#f58a2c"}
    b = r(0, 0, 264, 176, "#bfe7f9", 0, 0)
    return (
        b
        + '<g shape-rendering="crispEdges">'
        + "".join(
            r(44 + i * 11, j * 11, 11, 11, F[c], 0, 0)
            for j, zz in enumerate(PINGUIN)
            for i, c in enumerate(zz)
            if c in F
        )
        + "</g>"
    )


@klein("r-3")
def _():
    return r(0, 0, 264, 176, "#dff1fb", 0, 0) + r(0, 150, 264, 30, "#a9d977", 0, 0) + frauenkirche(126, 152, 0.66)


@klein("r-4")
def _():
    return r(0, 0, 264, 176, "#fff6cc", 0, 0) + logo_(132, 74, 0.62) + txt(132, 164, "PIXAKOTHEK", 21)


@klein("r-5")
def _():
    return Gr("scale(.2934)", loewe_())


@klein("r-6")
def _():
    b = (
        r(0, 0, 900, 600, "#8ed6f8", 0, 0)
        + ci(650, 150, 70, "#ffd21f", 0)
        + P("M0 380L210 190L390 400ZM260 400L470 220L700 400Z", "#9aa7b0", 0)
        + P("M150 244L210 190L262 250L232 238L206 262L180 236Z", "#fff", 0)
    )
    b += (
        P("M0 380H900V600H0Z", "#1a6fb8", 0)
        + P("M470 380C520 440 620 470 900 480V380Z", "#4f9e45", 0)
        + P("M170 500H410L376 552H204Z", "#8a5a33", 0)
        + P("M286 500V300L400 476H286M270 480V330L190 480Z", "#e8483b", 0)
        + P("M690 470V400H790V476Z", "#fff", 0)
        + P("M672 404L740 346L808 404Z", "#c0392b", 0)
    )
    linien = SZENEN["fenster"][0]().replace('fill="#fff"', 'fill="none"')
    return Gr("scale(.2934)", b + linien)


@klein("r-7")
def _():
    return "".join(
        Gr(f"translate({(i % 2) * 132} {(i // 2) * 88}) scale(.1467)", loewe_())
        + f'<rect x="{(i % 2) * 132}" y="{(i // 2) * 88}" width="132" height="88" fill="{c}" style="mix-blend-mode:{m}"/>'
        for i, (c, m) in enumerate((("#00c2ff", "hue"), ("#ffd400", "color"), ("#ff3d9a", "color"), ("#46d160", "hue")))
    )


@klein("r-8")
def _():
    return Gr("scale(.2934)", garten()) + tier("rosi", 196, 172, 0.95)


@klein("r-9")
def _():
    return Gr("scale(.2934)", garten())


@klein("r-10")
def _():
    return Gr("scale(.2934)", SZENEN["konzert"][0]())


@klein("r-11")
def _():
    return (
        Gr("scale(.2934)", SZENEN["marienplatz"][0]())
        + '<ellipse cx="96" cy="164" rx="62" ry="6" opacity=".25"/>'
        + elefant(96, 166, 0.78)
    )


@klein("r-12")
def _():
    b = r(0, 0, 264, 176, "#fff", 0, 0) + "".join(L(f"M40 {y}H252", 2, "#c7d3da") for y in (30, 66, 102))
    return (
        b
        + "".join(
            r(x, y, 40, 140 - y, c, 0, 4)
            for x, y, c in ((62, 40, "#1d7ca1"), (126, 38, "#3aa01e"), (190, 35, "#a5140d"))
        )
        + L("M40 18V140H254", 5)
        + "".join(txt(x, 163, t_, 15) for x, t_ in ((82, "2024"), (146, "2025"), (210, "2026")))
    )


@klein("r-13")
def _():
    s = lambda n, x, y, k: an(x, y, k, SZENEN[n][0]())
    return (
        Gr("scale(.2934)", SZENEN["olympia"][0]())
        + s("s-ufo", 10, 14, 0.2)
        + s("s-dino", 128, 76, 0.2)
        + s("s-hai", 24, 126, 0.17)
    )


@klein("r-14")
def _():
    return Gr("scale(.2934)", SZENEN["finale"][0]())


@teil("urkunde", 420, 190)
def _():
    b = (
        konfetti(22, 6, 6, 414, 80, 12)
        + goldrahmen(150, 40, 120, 82, susis_bild(120, 82), 11)
        + dachs(344, 184, 0.82, "hoch", True)
    )
    return b + tier("seite-schnecke", 208, 184, 0.78) + tier("seite-wastl", 78, 184, 1.0)


def main():
    import os

    from PIL import Image
    from playwright.sync_api import sync_playwright

    os.chdir(SEITE)
    ORDNER.mkdir(exist_ok=True)
    gross = (
        lambda b, h, s: f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {b} {h}" width="{b}" height="{h}"><g stroke-linecap="round" stroke-linejoin="round">{s}</g></svg>'
    )
    da = lambda n: not nur or n in nur
    for n, (f,) in TITEL.items():
        if da(n):
            save(n, rund(f()))
    for n, (f, b, h) in TEILE.items():
        if da(n):
            t = re.sub(r' width="\d+" height="\d+"><g', "><g", gross(b, h, f()), count=1)
            (ORDNER / f"{n}.svg").write_text(rund(t) + "\n", "utf-8")
    with sync_playwright() as p:
        br = p.chromium.launch(
            executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--allow-file-access-from-files"]
        )
        for n, (f, b, h, art, k) in SZENEN.items():
            if not da(n):
                continue
            s = br.new_page(viewport={"width": b, "height": h}, device_scale_factor=k)
            html = Path("/tmp/bild-1-5.html")
            html.write_text(
                f"<!doctype html><meta charset=utf-8><style>@font-face{{font-family:Poppins;font-weight:700;src:url(file://{SEITE}schriften/poppins-fett.woff)}}*{{margin:0}}svg{{display:block}}</style>{gross(b, h, f())}",
                "utf-8",
            )
            s.goto(f"file://{html}")
            s.wait_for_timeout(150)
            s.screenshot(path="/tmp/bild-1-5.png", omit_background=art == "png")
            s.close()
            bild = Image.open("/tmp/bild-1-5.png")
            if art == "png":
                bild.save(ORDNER / f"{n}.png", optimize=True)
            else:
                bild.convert("RGB").save(
                    ORDNER / f"{n}.jpg", quality=90, subsampling=0, optimize=True, progressive=True
                )
            if n in ("konzert", "boden"):  # dieselbe Aufnahme, nur viel zu dunkel
                dunkel = Image.open(ORDNER / f"{n}.jpg").convert("RGB")
                dunkel = (
                    dunkel.point(lambda v: v * 0.35 + 8) if n == "konzert" else dunkel.point(lambda v: v * 0.075 + 1)
                )
                dunkel.save(ORDNER / f"{n}-dunkel.jpg", quality=95, subsampling=0, optimize=True, progressive=True)
                if n == "boden":  # davon gibt es auf der Webseite nur die dunkle Aufnahme
                    (ORDNER / f"{n}.jpg").unlink()
                    continue
            print(n, bild.size, (ORDNER / f"{n}.{art}").stat().st_size // 1024, "kB")
        br.close()


if __name__ == "__main__":
    main()

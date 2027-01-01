"""Bilder für Modul 2.5.1 (Meer Netz!): Annette Werk und ihre Leute, Titelbilder, Übersicht, Bilder in den Stunden.

Aufruf im Ordner der Webseite: python3 erzeuger/bilder-2-5-1.py                   alles
                               python3 erzeuger/bilder-2-5-1.py i251-3 annette    nur diese Bilder

Ergebnis:
  bilder/informatik/i251.svg, i251-1.svg …   Titelbilder der Kacheln
  bilder/netz/*.svg                          Meeresgrund für die Übersicht, Bilder in den Stunden
  bilder/netz/kopf-….svg                     Gesichter für die Bildschirme im Netzlabor
  bilder/figuren/annette.svg, ada.svg …      die Figuren einzeln

Die Bausteine kommen aus bilder-2-2-1.py und den Dateien, die dort geladen werden. Kurze Namen:
P Pfad, L Linie, ci Kreis, ell Ellipse, r Rechteck, txt Text, Gr Gruppe, an(x, y, k, …) an eine Stelle setzen.
Alle Figuren stehen mit der Mitte ihrer Füße auf dem Punkt (x, y), k ist der Maßstab.

Annettes acht Armbänder haben die Farben der acht Adern in einem Netzwerkkabel, in der Reihenfolge der Norm T568B:
von links nach rechts weiß-orange, orange, weiß-grün, blau, weiß-blau, grün, weiß-braun, braun.
"""

# ruff: noqa: F821 (viele Namen kommen erst beim Laden der anderen Dateien dazu)
import importlib.util
import math
import random
import sys
from pathlib import Path

_dazu251 = sys.argv[1:]
sys.argv = ["x", "nichts"]
_s = importlib.util.spec_from_file_location("wiebke221", Path(__file__).with_name("bilder-2-2-1.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("__")})
sys.argv = ["x"] + _dazu251
nur = _dazu251
ORDNER = Path("bilder/netz")
TITEL, TEILE, FIGUREN = {}, {}, {}

titel = lambda name: merke(TITEL, name)
teil = lambda name, b=520, h=420: merke(TEILE, name, b, h)
figur = lambda name, *k: merke(FIGUREN, name, *k)

WASSER, TIEF, SAND, SAND_D = "#cfeefa", "#7cc6e0", "#f6e3b4", "#e0c98c"
HELM = "#ffd21f"
ADERN = [  # Farbe 1, Farbe 2: weiß-orange, orange, weiß-grün, blau, weiß-blau, grün, weiß-braun, braun
    ("#fff", "#f08a1d"),
    ("#f08a1d", "#f08a1d"),
    ("#fff", "#35a853"),
    ("#2f6fd0", "#2f6fd0"),
    ("#fff", "#2f6fd0"),
    ("#35a853", "#35a853"),
    ("#fff", "#8a5a2b"),
    ("#8a5a2b", "#8a5a2b"),
]


# ================= Hilfen =================
def bez(p, t):
    """Punkt und Richtung (in Grad) auf einer Bezierkurve mit vier Punkten"""
    u = 1 - t
    x, y = (u**3 * p[0][i] + 3 * u * u * t * p[1][i] + 3 * u * t * t * p[2][i] + t**3 * p[3][i] for i in (0, 1))
    dx, dy = (
        3 * u * u * (p[1][i] - p[0][i]) + 6 * u * t * (p[2][i] - p[1][i]) + 3 * t * t * (p[3][i] - p[2][i])
        for i in (0, 1)
    )
    return x, y, math.degrees(math.atan2(dy, dx))


def pfad(*stuecke):
    d = f"M{stuecke[0][0][0]} {stuecke[0][0][1]}"
    return d + "".join(f"C{b[0]} {b[1]} {c[0]} {c[1]} {e[0]} {e[1]}" for _, b, c, e in stuecke)


def kabel(d, farbe="#5b7f92", w=6):
    return L(d, w + 5, TINTE) + L(d, w, farbe)


def stecker(x, y, w=0, k=1, farbe="#dfe9ed"):
    """Netzwerkstecker, das Kabel endet bei (x, y), die Nase zeigt nach oben"""
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        P("M-9 0V-12H-12V-38H12V-12H9V0Z", farbe, 3.4)
        + "".join(L(f"M{-8.4 + i * 2.4:.1f} -37V-28", 1.5, "#c99a1a") for i in range(8))
        + P("M-4 -4V-22H4V-4Z", "#b9c7ce", 2.6),
    )


def lampe(x, y, q=5, f="#3ddc4b"):
    return ci(x, y, q, f, 2.8)


def blasen(punkte, f="#fff"):
    return "".join(
        f'<circle cx="{x}" cy="{y}" r="{q}" fill="{f}" fill-opacity=".55" stroke="{f}" stroke-width="2"/>'
        for x, y, q in punkte
    )


def tang(x, y, h=70, f="#4d9a4a", k=1):
    """Seegras"""
    o = ""
    for i, (dx, hh, b) in enumerate(((-12, 0.7, -14), (0, 1, 10), (12, 0.8, 18))):
        o += P(
            f"M{dx - 5} 0C{dx - 16 + b} {-h * hh * 0.4:.0f} {dx + 14 - b} {-h * hh * 0.7:.0f} {dx + b * 0.6:.0f} {-h * hh:.0f}C{dx + 20 - b} {-h * hh * 0.6:.0f} {dx - 4 + b} {-h * hh * 0.3:.0f} {dx + 5} 0Z",
            f,
            3.2,
        )
    return Gr(f"translate({x} {y}) scale({k})", o)


def koralle(x, y, k=1, f="#f2788f"):
    d = "M0 0V-30M0 -14C-16 -18 -20 -30 -20 -42M0 -22C14 -24 20 -34 20 -50M-20 -32C-30 -34 -32 -42 -32 -48M0 -30C-2 -40 -6 -46 -6 -56"
    return Gr(f"translate({x} {y}) scale({k})", L(d, 15, TINTE) + L(d, 9, f))


def stein(x, y, k=1, f="#8fa3ad"):
    return Gr(
        f"translate({x} {y}) scale({k})",
        P("M-44 0C-50 -22 -30 -40 -8 -38C14 -46 42 -30 44 0Z", f, 4) + L("M-20 -22C-12 -28 -2 -28 6 -24", 3, "#c9d6dc"),
    )


def unterwasser(b_=390, h_=251, boden=212, hell="#dff5fd", tief="#7ccbe6", sand=SAND, strahlen=True):
    """Hintergrund: Licht von oben, Sand am Boden"""
    o = (
        f'<defs><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{hell}"/><stop offset="1" stop-color="{tief}"/></linearGradient></defs>'
        f'<rect width="{b_}" height="{h_}" fill="url(#w)"/>'
    )
    if strahlen:
        o += "".join(
            f'<path d="M{x * b_:.0f} 0H{(x + w) * b_:.0f}L{(x + w - 0.16) * b_:.0f} {h_}H{(x - 0.24) * b_:.0f}Z" fill="#fff" fill-opacity=".2"/>'
            for x, w in ((0.22, 0.08), (0.5, 0.13), (0.86, 0.07))
        )
    return o + P(
        f"M-5 {h_ + 5}V{boden}Q{b_ * 0.2:.0f} {boden - 12} {b_ * 0.42:.0f} {boden - 2}T{b_ * 0.78:.0f} {boden - 3}T{b_ + 5} {boden - 6}V{h_ + 5}Z",
        sand,
        3.6,
        SAND_D,
    )


def schild(x, y, t, g=15, b_=None, h_=27, f="#fff", w=0, farbe=TINTE):
    b_ = b_ or len(t) * g * 0.62 + 18
    return Gr(f"translate({x} {y}) rotate({w})", r(-b_ / 2, -h_ / 2, b_, h_, f, 7, 3.4) + txt(0, g * 0.36, t, g, farbe))


def brief(x, y, k=1, f="#ffd21f", w=0):
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})", r(-24, -16, 48, 32, f, 4, 3.6) + L("M-23 -14L0 4L23 -14", 3.4)
    )


def wellen(x, y, k=1, farbe=TINTE, n=3, w=0):
    """Funkwellen nach oben"""
    o = "".join(
        L(f"M{-9 * i - 4} {-10 * i}A{9 * i + 6} {9 * i + 6} 0 0 1 {9 * i + 4} {-10 * i}", 4, farbe)
        for i in range(1, n + 1)
    )
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", o)


def helm(y, k=1, f=HELM, lampe_=True, w=0):
    """Schutzhelm mit Stirnlampe, die Krempe liegt auf der Höhe y"""
    return Gr(
        f"translate(0 {y}) rotate({w}) scale({k})",
        P("M-46 0C-48 -50 48 -50 46 0Z", f, 4.4)
        + L("M-14 -36C-16 -24 -16 -12 -15 -2M14 -36C16 -24 16 -12 15 -2", 3.2, "#c99a1a")
        + P("M-58 0C-58 -9 58 -9 58 0C58 8 -58 8 -58 0Z", f, 4.4)
        + (r(-12, -22, 24, 18, "#33444e", 5, 3.4) + ci(0, -13, 6.5, "#fffbe0", 2.6) if lampe_ else ""),
    )


# ================= Annette Werk, die Krake =================
KRAKE, KRAKE_H, KRAKE_D = "#e4574d", "#f7a08f", "#b93a33"
# Vier Arme links, von hinten nach vorn. Rechts sind sie gespiegelt. Jeder Arm hat ein oder zwei Bogenstücke
LINKS = {
    "ruhig": [
        [[(-40, -84), (-82, -88), (-116, -106), (-112, -140)], [(-112, -140), (-110, -158), (-92, -156), (-94, -142)]],
        [[(-44, -74), (-92, -66), (-130, -78), (-140, -52)], [(-140, -52), (-144, -34), (-126, -30), (-122, -44)]],
        [[(-36, -66), (-74, -44), (-104, -40), (-112, -12)], [(-112, -12), (-114, 4), (-96, 6), (-95, -8)]],
        [[(-20, -62), (-32, -36), (-54, -28), (-60, -8)], [(-60, -8), (-62, 6), (-44, 8), (-43, -6)]],
    ],
    "hoch": [  # der hinterste Arm winkt oder hält etwas
        [[(-40, -84), (-96, -84), (-116, -130), (-104, -176)]],
        [[(-44, -74), (-92, -66), (-130, -78), (-140, -52)], [(-140, -52), (-144, -34), (-126, -30), (-122, -44)]],
        [[(-36, -66), (-74, -44), (-104, -40), (-112, -12)], [(-112, -12), (-114, 4), (-96, 6), (-95, -8)]],
        [[(-20, -62), (-32, -36), (-54, -28), (-60, -8)], [(-60, -8), (-62, 6), (-44, 8), (-43, -6)]],
    ],
}


def krakenarm(stuecke, band, spiegel=False, dick=19, t=0.55):
    d = pfad(*stuecke)
    o = L(d, dick + 8, TINTE) + L(d, dick, KRAKE)
    # Saugnäpfe unten am Arm
    for s in stuecke[:1]:
        for u in (0.3, 0.44, 0.72, 0.86):
            x, y, w = bez(s, u)
            a = math.radians(w + 90)
            o += f'<circle cx="{x - math.cos(a) * 4:.1f}" cy="{y - math.sin(a) * 4:.1f}" r="3.300" fill="{KRAKE_H}"/>'
    x, y, w = bez(stuecke[0], t)
    a, b = ADERN[band]
    q = dick / 2 + 4
    o += Gr(
        f"translate({x:.1f} {y:.1f}) rotate({w:.0f})",
        r(-8, -q, 16, 2 * q, a, 3, 3)
        + (f'<path d="M-6 {-q + 5}H6M-6 {q - 5}H6M-6 0H6" stroke="{b}" stroke-width="4.500"/>' if a == "#fff" else ""),
    )
    return Gr("scale(-1 1)", o) if spiegel else o


def annette(
    x,
    y,
    k=1,
    links="ruhig",
    rechts="ruhig",
    blick=(0, 0),
    mund="froh",
    augen_="auf",
    helm_=True,
    vorn="",
    hinten="",
    haelt=("", ""),
    lid=KRAKE_D,
):
    L_, R_ = LINKS[links], LINKS[rechts]
    o = hinten
    for i in range(4):
        o += krakenarm(L_[i], i) + krakenarm(R_[i], 7 - i, True)
        for s, arme, h in ((1, L_, haelt[0]), (-1, R_, haelt[1])):
            if i == 0 and h:
                ex, ey = arme[0][-1][3]
                o += Gr(f"translate({s * ex} {ey})", h)
    o += P(
        "M-58 -96C-70 -168 -44 -218 0 -218C44 -218 70 -168 58 -96C54 -66 32 -52 0 -52C-32 -52 -54 -66 -58 -96Z",
        KRAKE,
        5,
    )
    o += f'<ellipse cx="-34" cy="-178" rx="8" ry="12" fill="{KRAKE_H}" transform="rotate(24 -34 -178)"/>'
    o += "".join(ci(a, b, q, KRAKE_D, 0) for a, b, q in ((44, -150, 4), (50, -134, 3), (-50, -138, 3)))
    o += augen(0, -122, 16, 18, blick, augen_, lid, 21, 7.6)
    o += "".join(ell(s * 43, -98, 8, 5, "#f58a80", 0) for s in (-1, 1))
    o += mund_(0, -88, mund)
    if helm_:
        o += Gr("translate(0 -176) scale(.98)", helm(0))
    return an(x, y, k, o + vorn)


# ================= Ada Pter, das Seepferdchen =================
PFERD, PFERD_H, PFERD_D = "#ffc23d", "#ffe39a", "#e08a12"


def ada(x, y, k=1, blick=(0, 0), mund="froh", augen_="auf", vorn="", spiegel=False, haelt=""):
    schwanz = "M0 -62C10 -44 32 -34 26 -16C20 2 -14 2 -16 -16C-17 -30 4 -32 6 -19"
    o = L(schwanz, 21, TINTE) + L(schwanz, 13, PFERD)
    o += L("M8 -52L20 -52M19 -38L31 -39M20 -26L33 -23", 3, PFERD_D)
    # Rückenflosse
    o += P("M-30 -96C-58 -104 -62 -76 -30 -68Z", PFERD_H, 4) + L(
        "M-34 -90L-50 -94M-34 -82L-53 -82M-33 -74L-46 -70", 2.6, PFERD_D
    )
    o += P("M-26 -136C-40 -108 -36 -66 -6 -52C22 -42 34 -72 26 -104C22 -122 14 -132 10 -140Z", PFERD, 4.6)
    o += P("M-4 -128C-12 -104 -8 -72 8 -62C24 -60 28 -80 22 -104C18 -116 12 -124 6 -130Z", PFERD_H, 3.4)
    o += L("M-7 -112Q8 -106 20 -110M-8 -96Q8 -90 24 -95M-6 -80Q8 -74 24 -80", 3, PFERD_D)
    # Schnauze wie eine Buchse: Ada ist ein Adapter
    o += (
        P("M26 -164L62 -160C68 -158 68 -144 62 -142L26 -140Z", PFERD, 4.4)
        + r(54, -164, 13, 25, PFERD_H, 4, 3.6)
        + L("M57 -157H64M57 -151H64M57 -145H64", 2)
    )
    o += P("M-34 -152C-38 -192 -10 -206 10 -200C34 -194 40 -168 32 -146C24 -128 -28 -126 -34 -152Z", PFERD, 4.8)
    # Krone wie ein Stecker
    o += P("M-22 -192L-26 -216L-10 -206L-2 -226L8 -208L24 -218L20 -192Z", PFERD_D, 4.2)
    o += augen(2, -168, 12.5, 15, blick, augen_, PFERD_D, 15, 6)
    o += Gr("translate(40 -138)", mund_(0, 0, mund, 0.7)) if mund != "froh" else L("M34 -139Q44 -132 53 -138", 3.6)
    o += L("M22 -96C36 -92 46 -96 52 -106", 11, TINTE) + L("M22 -96C36 -92 46 -96 52 -106", 5.5, PFERD)
    if haelt:
        o += Gr("translate(52 -108)", haelt)
    return an(x, y, k, o + vorn, spiegel)


# ================= Sven Witsch, der Sonnenstern =================
STERN, STERN_H, STERN_S = "#2f8fc0", "#8fd4f0", "#ffcf3a"


def sven(x, y, k=1, blick=(0, 0), mund="froh", augen_="auf", kabel_=(), vorn="", headset=True):
    """Zwölf Arme. kabel_: an diesen Armen (0 bis 11, oben beginnend, im Uhrzeigersinn) steckt ein Kabel"""
    cy = -92
    o = ""
    spitzen = []
    for i in range(12):
        a = math.radians(i * 30 - 90)
        lang = 88 if i not in (5, 6, 7) else 84
        spitzen.append((math.cos(a) * lang, cy + math.sin(a) * lang))
    for i in kabel_:
        a = math.radians(i * 30 - 90)
        x1, y1 = spitzen[i]
        o += kabel(f"M{x1:.0f} {y1:.0f}L{x1 + math.cos(a) * 42:.0f} {y1 + math.sin(a) * 42:.0f}", "#ffcf3a", 5)
    sterne_d = "".join(f"M0 {cy}L{a:.1f} {b:.1f}" for a, b in spitzen)
    o += L(sterne_d, 33, TINTE) + L(sterne_d, 24, STERN)
    o += "".join(ci(round(a * 0.97, 1), round(cy + (b - cy) * 0.97, 1), 7, STERN_S, 0) for a, b in spitzen)
    o += ci(0, cy, 50, STERN, 4.6) + ci(0, cy, 41, STERN_H, 0)
    o += augen(0, cy - 8, 13.5, 16, blick, augen_, STERN, 18, 6.6, wimpern=False)
    o += mund_(0, cy + 19, mund)
    if headset:
        o += L(f"M-49 {cy - 4}C-52 {cy - 66} 52 {cy - 66} 49 {cy - 4}", 9) + L(
            f"M-49 {cy - 4}C-52 {cy - 66} 52 {cy - 66} 49 {cy - 4}", 4, "#9aa7b0"
        )
        o += "".join(r(s * 50 - 9, cy - 16, 18, 30, "#33444e", 7, 4) for s in (-1, 1))
        o += L(f"M-50 {cy + 12}C-50 {cy + 32} -36 {cy + 35} -24 {cy + 32}", 4.4) + ell(
            -20, cy + 31, 7, 5.5, "#33444e", 3
        )
    return an(x, y, k, o + vorn)


# ================= Ruth Ter, die Seehündin =================
HUND, HUND_H, HUND_D = "#93a9b5", "#e4edf1", "#5d7684"


def ruth(x, y, k=1, arme=("zeigt", "zeigt"), blick=(0, 0), mund="froh", augen_="auf", muetze=True, vorn=""):
    o = P("M-20 -22C-70 -16 -96 -34 -112 -22C-104 -10 -118 -2 -106 4C-80 8 -50 0 -14 -2Z", HUND, 4.6)
    o += P("M-56 -40C-64 -104 -40 -156 0 -158C40 -156 64 -104 56 -40C54 -6 32 2 0 2C-32 2 -54 -6 -56 -40Z", HUND, 5)
    o += P(
        "M-32 -36C-38 -84 -22 -112 0 -112C22 -112 38 -84 32 -36C30 -12 18 -6 0 -6C-18 -6 -30 -12 -32 -36Z", HUND_H, 0
    )
    o += "".join(ell(a, b, 5, 7, HUND_D, 0) for a, b in ((-44, -74), (46, -60), (-46, -42), (44, -88)))
    flosse = {
        "zeigt": "M0 0C26 -12 52 -20 74 -14C82 -6 70 4 58 6C40 12 20 18 2 16Z",
        "ab": "M0 0C18 8 30 30 26 52C20 62 8 54 4 42C0 30 -4 20 -6 12Z",
        "hoch": "M0 4C22 -6 38 -30 46 -58C58 -64 64 -50 60 -38C54 -16 34 12 6 18Z",
    }
    for s, a in zip((-1, 1), arme):
        o += Gr(f"translate({s * 46} -92) scale({s} 1)", P(flosse[a], HUND, 4.6))
    o += P(
        "M-46 -158C-50 -204 -24 -222 0 -222C24 -222 50 -204 46 -158C42 -130 20 -122 0 -122C-20 -122 -42 -130 -46 -158Z",
        HUND,
        5,
    )
    o += augen(0, -172, 13, 15.5, blick, augen_, HUND_D, 20, 6.8)
    o += ell(-9, -146, 13, 10, HUND_H, 3.4) + ell(9, -146, 13, 10, HUND_H, 3.4) + P("M-8 -158H8L0 -149Z", "#22323a", 3)
    o += L("M-26 -148L-52 -154M-26 -143L-52 -142M26 -148L52 -154M26 -143L52 -142", 2.6)
    o += Gr("translate(0 -134)", mund_(0, 0, mund, 0.75))
    if muetze:
        o += (
            P("M-40 -206C-44 -236 44 -236 40 -206C28 -214 -28 -214 -40 -206Z", "#fff", 4.4)
            + P("M-41 -208C-28 -218 28 -218 41 -208L40 -196C28 -206 -28 -206 -40 -196Z", "#1d3b57", 4)
            + P("M-26 -200C-14 -190 14 -190 26 -200C18 -206 -18 -206 -26 -200Z", "#1d3b57", 3.6)
        )
        o += ci(0, -212, 6, HELM, 2.6)
    # Kompass
    o += (
        L("M-26 -124C-18 -100 18 -100 26 -124", 3.4, "#a5140d")
        + ci(0, -98, 13, "#fff", 3.8)
        + P("M-3 -96L5 -106L3 -94L-5 -88Z", "#a5140d", 1.6)
    )
    return an(x, y, k, o + vorn)


# ================= Klaas Faser, der Glasaal =================
def klaas(x, y, k=1, blick=(0, 0), mund="froh", augen_="auf", vorn="", puls=True, muetze=True, spiegel=False):
    d = "M0 -150C-34 -120 -34 -92 2 -78C42 -62 46 -30 8 -18C-16 -10 -48 -10 -66 -24"
    o = L(d, 42, TINTE) + L(d, 33, "#d5f1f6")
    o += L(d, 13, "#a9e0ea") + L(d, 5, "#ffcf3a")
    if puls:
        o += "".join(ci(a, b, 5.5, "#fff6b0", 2.4) for a, b in ((-24, -108), (20, -70), (30, -34), (-26, -13)))
    o += P("M-62 -40C-84 -44 -98 -34 -100 -22C-90 -10 -74 -6 -60 -10C-52 -18 -52 -32 -62 -40Z", "#d5f1f6", 4)
    o += P(
        "M-40 -160C-44 -196 -22 -210 0 -210C22 -210 44 -196 40 -160C36 -134 18 -128 0 -128C-18 -128 -36 -134 -40 -160Z",
        "#e6f8fb",
        4.8,
    )
    o += f'<path d="M-24 -192C-14 -202 6 -202 14 -198" fill="none" stroke="#fff" stroke-width="6"/>'
    o += augen(0, -168, 14, 16.5, blick, augen_, "#8ccfdc", 18, 6.8, wimpern=False)
    o += mund_(0, -142, mund, 0.95)
    if muetze:
        # Elbsegler: flache dunkelblaue Mütze mit Schirm
        o += (
            P("M-38 -194C-46 -222 46 -222 38 -194C26 -200 -26 -200 -38 -194Z", "#1d3b57", 4.2)
            + P("M-38 -196C-24 -204 24 -204 38 -196L37 -187C24 -195 -24 -195 -37 -187Z", "#10252e", 3.6)
            + P("M-24 -190C-12 -181 12 -181 24 -190C14 -195 -14 -195 -24 -190Z", "#10252e", 3.4)
        )
    return an(x, y, k, o + vorn, spiegel)


# ================= Waldemar Lan, die Möwe =================
def waldemar(
    x,
    y,
    k=1,
    fluegel=("ab", "ab"),
    blick=(0, 0),
    mund="zu",
    augen_="auf",
    vorn="",
    fliegt=False,
    spiegel=False,
    antenne=True,
    haelt="",
):
    F = {
        "ab": "M0 0C26 10 34 44 22 78C14 84 2 72 -4 54C-10 34 -10 14 0 0Z",
        "auf": "M0 4C30 -14 62 -40 104 -44C98 -30 104 -28 92 -18C96 -8 82 -6 76 0C72 10 56 8 46 14C32 24 14 28 0 26Z",
        "hoch": "M0 6C18 -16 30 -48 54 -74C58 -60 66 -62 60 -46C68 -40 58 -30 54 -24C54 -12 42 -4 36 4C26 18 12 28 0 28Z",
    }
    spitze = {
        "ab": "M22 78C14 84 2 72 -2 58C8 62 18 60 26 56Z",
        "auf": "M104 -44C98 -30 104 -28 92 -18C96 -8 82 -6 76 0C78 -16 84 -34 104 -44Z",
        "hoch": "M54 -74C58 -60 66 -62 60 -46C68 -40 58 -30 54 -24C44 -38 44 -58 54 -74Z",
    }
    o = (
        ""
        if fliegt
        else L("M-13 -24V-3M13 -24V-3", 7, TINTE)
        + L("M-13 -24V-3M13 -24V-3", 3.4, "#f5a623")
        + P("M-26 0L-13 -8L0 0Z", "#f5a623", 3.4)
        + P("M0 0L13 -8L26 0Z", "#f5a623", 3.4)
    )
    if fliegt:
        o += P("M-16 -26L-26 -8L-6 -14Z", "#f5a623", 3.2) + P("M16 -26L26 -8L6 -14Z", "#f5a623", 3.2)
    o += P(
        "M0 -142C38 -140 52 -96 46 -58C42 -30 22 -18 0 -18C-22 -18 -42 -30 -46 -58C-52 -96 -38 -140 0 -142Z", "#fff", 5
    )
    for s, a in zip((-1, 1), fluegel):
        o += Gr(
            f"translate({s * 40} {-104 if a == 'ab' else -96}) scale({s} 1)",
            P(F[a], "#a9bac3", 4.6) + P(spitze[a], "#33444e", 3.6),
        )
    o += P(
        "M-38 -148C-42 -186 -20 -198 0 -198C20 -198 42 -186 38 -148C34 -126 18 -118 0 -118C-18 -118 -34 -126 -38 -148Z",
        "#fff",
        5,
    )
    o += augen(0, -160, 13, 15, blick, augen_, "#a9bac3", 17, 6.4, wimpern=False)
    if mund == "auf":
        o += P("M-20 -144C-6 -152 6 -152 20 -144L0 -128Z", "#ffc23d", 4) + P(
            "M-15 -139L0 -128L15 -139L0 -112Z", "#c0392b", 3.4
        )
    else:
        o += (
            P("M-20 -144C-6 -152 6 -152 20 -144C14 -132 6 -124 0 -118C-6 -124 -14 -132 -20 -144Z", "#ffc23d", 4)
            + L("M-15 -139Q0 -130 15 -139", 3)
            + ci(4, -128, 3.2, "#e0442e", 0)
        )
    if antenne:
        o += L("M0 -196V-214", 4.4) + ci(0, -218, 5.5, "#3aa01e", 3.2) + wellen(0, -214, 0.62, TINTE, 2)
    if haelt:
        o += Gr("translate(0 -62)", haelt)
    return an(x, y, k, o + vorn, spiegel)


# ================= Dr. h. c. Pichler, der Einsiedlerkrebs =================
KREBS, KREBS_H = "#f0803c", "#ffb27a"


def pichler(x, y, k=1, blick=(0, 0), mund="froh", augen_="auf", nummer="", vorn="", haelt="", spiegel=False):
    haus = (
        P("M-2 -18C-40 -4 -104 -14 -106 -66C-108 -116 -64 -146 -22 -132C16 -120 22 -72 -2 -18Z", "#f4d9a6", 5)
        + P(
            "M-14 -34C-46 -26 -86 -36 -86 -68C-86 -100 -52 -118 -26 -104C-4 -92 -6 -62 -28 -56C-46 -52 -58 -66 -50 -78C-46 -86 -36 -86 -32 -80",
            "none",
            4.4,
        )
        + L("M-102 -84L-88 -80M-84 -124L-74 -112M-44 -138L-42 -124", 3.2, "#c99a5a")
    )
    o = "".join(
        L(f"M{a} -18L{b} -2", 9, TINTE) + L(f"M{a} -18L{b} -2", 4.5, KREBS)
        for a, b in ((-14, -30), (6, -6), (28, 22), (44, 52))
    )
    o += haus
    if nummer:
        o += Gr(
            "translate(-62 -128) rotate(-14)", r(-27, -13, 54, 25, "#1d3b57", 4, 3.2) + txt(0, 6, nummer, 15, "#fff")
        )
    o += P("M-4 -28C-10 -66 6 -88 32 -88C60 -88 72 -64 66 -34C62 -14 42 -10 28 -10C12 -10 0 -14 -4 -28Z", KREBS, 4.8)
    # Scheren
    o += L("M60 -40C76 -40 84 -48 90 -58", 12, TINTE) + L("M60 -40C76 -40 84 -48 90 -58", 6.5, KREBS)
    o += P(
        "M84 -58C72 -74 80 -96 98 -100C92 -88 98 -80 102 -80C104 -88 110 -92 116 -90C122 -72 112 -54 98 -50C92 -50 88 -54 84 -58Z",
        KREBS,
        4.4,
    )
    o += L("M4 -24C-2 -14 6 -6 14 -8", 11, TINTE) + L("M4 -24C-2 -14 6 -6 14 -8", 5.5, KREBS)
    # Stielaugen mit Brille
    for s in (-1, 1):
        o += L(f"M{32 + s * 15} -84V-104", 9, TINTE) + L(f"M{32 + s * 15} -84V-104", 4.5, KREBS_H)
    o += augen(32, -116, 13, 15, blick, augen_, KREBS, 17, 6.4, wimpern=False)
    o += "".join(
        f'<circle cx="{32 + s * 17}" cy="-116" r="18" fill="none" stroke="#1d3b57" stroke-width="4"/>' for s in (-1, 1)
    ) + L("M29 -116H35", 4, "#1d3b57")
    o += mund_(32, -58, mund, 0.85)
    # Fliege
    o += P("M32 -34L16 -42V-26ZM32 -34L48 -42V-26Z", "#a5140d", 3.4) + ci(32, -34, 4, "#a5140d", 3)
    if haelt:
        o += Gr("translate(100 -98)", haelt)
    return an(x, y, k, o + vorn, spiegel)


# ================= Dennis, der Delfin =================
DELF, DELF_H, DELF_D = "#5b8fb9", "#e3f1f8", "#34658c"


def dennis(x, y, k=1, arme=("ab", "ab"), blick=(0, 0), mund="offen", augen_="auf", vorn="", haelt="", brille=False):
    F = {
        "ab": "M0 0C20 8 32 30 28 54C18 58 6 44 0 30Z",
        "hoch": "M0 8C18 -4 32 -24 38 -50C50 -46 50 -26 42 -10C34 8 18 22 2 24Z",
        "zeigt": "M0 2C22 -6 46 -12 70 -8C72 4 52 12 34 16C20 20 8 22 0 20Z",
    }
    o = P("M-8 -16C-30 -24 -58 -14 -66 2C-44 2 -24 6 0 -4C24 6 44 2 66 2C58 -14 30 -24 8 -16Z", DELF, 4.6)
    o += P("M-36 -110C-72 -112 -76 -84 -74 -70C-60 -76 -48 -78 -38 -76Z", DELF_D, 4.4)
    o += P(
        "M0 -164C38 -158 50 -112 42 -66C36 -34 20 -14 0 -12C-20 -14 -36 -34 -42 -66C-50 -112 -38 -158 0 -164Z", DELF, 5
    )
    o += P(
        "M0 -116C22 -112 28 -82 24 -58C20 -38 12 -24 0 -22C-12 -24 -20 -38 -24 -58C-28 -82 -22 -112 0 -116Z", DELF_H, 0
    )
    for s, a in zip((-1, 1), arme):
        o += Gr(f"translate({s * 36} -96) scale({s} 1)", P(F[a], DELF, 4.6))
    o += P(
        "M-46 -156C-50 -206 -26 -222 0 -222C26 -222 50 -206 46 -156C42 -136 20 -130 0 -130C-20 -130 -42 -136 -46 -156Z",
        DELF,
        5,
    )
    o += f'<path d="M-24 -206C-14 -214 2 -215 12 -212" fill="none" stroke="#a9cfe6" stroke-width="6"/>'
    # Schnabel
    o += P("M-30 -152C-30 -166 30 -166 30 -152C30 -132 14 -122 0 -122C-14 -122 -30 -132 -30 -152Z", DELF_H, 4.4)
    o += (
        (
            P("M-24 -150C-10 -142 10 -142 24 -150C20 -134 10 -128 0 -128C-10 -128 -20 -134 -24 -150Z", "#8c1f14", 3.4)
            + P("M-12 -134C-6 -140 6 -140 12 -134C6 -129 -6 -129 -12 -134Z", "#f2798a", 0)
        )
        if mund == "offen"
        else L("M-24 -150C-10 -138 10 -138 24 -150", 3.8)
    )
    o += augen(0, -182, 13, 15.5, blick, augen_, DELF_D, 19, 6.6, wimpern=False)
    if haelt:
        o += Gr("translate(0 -62)", haelt)
    return an(x, y, k, o + vorn)


# ================= Pauline Ing., der Schweinswal =================
WAL, WAL_H = "#47545e", "#f2f6f8"


def pauline(x, y, k=1, arme=("ab", "ab"), blick=(0, 0), mund="froh", augen_="auf", vorn="", schall=False):
    F = {
        "ab": "M0 0C18 6 28 24 24 44C14 48 4 36 -2 24Z",
        "zeigt": "M0 2C22 -6 42 -12 62 -8C64 4 46 10 30 14C18 18 6 20 0 18Z",
        "hoch": "M0 8C14 -4 26 -22 32 -44C44 -40 44 -22 36 -8C28 8 16 20 2 22Z",
    }
    o = P("M-8 -14C-28 -22 -52 -12 -60 2C-40 2 -22 6 0 -4C22 6 40 2 60 2C52 -12 28 -22 8 -14Z", WAL, 4.6)
    o += P(
        "M0 -184C50 -184 66 -130 58 -76C52 -36 28 -12 0 -12C-28 -12 -52 -36 -58 -76C-66 -130 -50 -184 0 -184Z", WAL, 5
    )
    o += P(
        "M0 -118C34 -118 42 -92 38 -64C34 -36 18 -20 0 -20C-18 -20 -34 -36 -38 -64C-42 -92 -34 -118 0 -118Z", WAL_H, 0
    )
    for s, a in zip((-1, 1), arme):
        o += Gr(f"translate({s * 52} -88) scale({s} 1)", P(F[a], WAL, 4.6))
    o += P("M-30 -182C-30 -198 -12 -204 4 -200C-4 -192 -8 -186 -8 -180Z", WAL, 4)
    o += augen(0, -142, 14, 16.5, blick, augen_, "#2c363d", 22, 7)
    o += "".join(ell(s * 42, -118, 7, 4.5, "#e88b8b", 0) for s in (-1, 1)) + mund_(0, -108, mund)
    # Kopfhörer mit Echolot
    o += L("M-58 -140C-62 -210 62 -210 58 -140", 9) + L("M-58 -140C-62 -210 62 -210 58 -140", 4, "#ffcf3a")
    o += "".join(r(s * 59 - 10, -156, 20, 34, "#ffcf3a", 8, 4) for s in (-1, 1))
    o += r(-25, -62, 50, 21, "#fff", 4, 3) + txt(0, -46.5, "P. Ing.", 13.5)
    if schall:
        o += "".join(
            L(
                f"M{92 + i * 17} {-142 - i * 15}A{20 + i * 16} {20 + i * 16} 0 0 1 {92 + i * 17} {-98 + i * 15}",
                4.6,
                "#1d7ca1",
            )
            for i in range(3)
        )
    return an(x, y, k, o + vorn)


# ================= Kurt Schluss, der Katzenhai =================
HAI, HAI_H, HAI_D = "#cda87a", "#f7ead2", "#8a6237"


def kurt(x, y, k=1, arme=("ab", "ab"), blick=(0, 0), mund="grinst", augen_="auf", vorn="", haelt="", kabel_=False):
    F = {
        "ab": "M0 0C22 6 34 28 30 52C20 54 6 42 -2 28Z",
        "hoch": "M0 8C16 -4 30 -24 36 -50C50 -44 48 -24 40 -8C32 10 16 22 2 24Z",
        "zeigt": "M0 2C22 -6 46 -12 70 -8C72 4 52 12 34 16C20 20 8 22 0 20Z",
        "huefte": "M0 0C24 2 40 18 38 34C30 46 12 42 4 30Z",
    }
    o = P("M-6 -18C-34 -34 -52 -24 -74 -34C-66 -10 -48 2 -20 2H20C48 2 66 -4 78 -14C56 -14 34 -26 6 -18Z", HAI, 4.6)
    o += P("M30 -124C58 -146 74 -140 84 -148C84 -122 70 -100 42 -94Z", HAI_D, 4.4)
    o += P(
        "M0 -186C46 -184 60 -130 52 -78C46 -38 26 -12 0 -12C-26 -12 -46 -38 -52 -78C-60 -130 -46 -184 0 -186Z", HAI, 5
    )
    o += P(
        "M0 -112C26 -110 34 -84 30 -58C26 -36 14 -20 0 -20C-14 -20 -26 -36 -30 -58C-34 -84 -26 -110 0 -112Z", HAI_H, 0
    )
    o += "".join(
        ci(a, b, q, HAI_D, 0)
        for a, b, q in (
            (-40, -104, 4),
            (-46, -86, 3),
            (42, -72, 4),
            (-36, -168, 3.5),
            (30, -172, 4),
            (-22, -178, 3),
            (44, -120, 3.5),
            (12, -180, 3),
        )
    )
    o += L("M-48 -74L-40 -70M-48 -64L-39 -60M48 -74L40 -70M48 -64L39 -60", 3.2)
    for s, a in zip((-1, 1), arme):
        o += Gr(f"translate({s * 46} -100) scale({s} 1)", P(F[a], HAI, 4.6))
    o += augen(0, -146, 14, 16, blick, augen_, HAI_D, 20, 6.8, wimpern=False)
    if mund == "grinst":
        o += P("M-32 -122C-16 -112 16 -112 32 -122C30 -98 14 -90 0 -90C-14 -90 -30 -98 -32 -122Z", "#8c1f14", 4)
        o += P(
            "M-30 -120C-14 -111 14 -111 30 -120L24 -110L18 -115L12 -106L6 -113L0 -105L-6 -113L-12 -106L-18 -115L-24 -110Z",
            "#fff",
            2.6,
        )
        o += P(
            "M-22 -97L-16 -104L-10 -95L-4 -102L2 -93L8 -102L13 -94L19 -102L23 -98C16 -92 8 -90 0 -90C-8 -90 -16 -92 -22 -97Z",
            "#fff",
            2.4,
        )
    else:
        o += mund_(0, -108, mund, 1.2)
    if kabel_:
        o += kabel("M-96 -92C-70 -112 -40 -110 -20 -108M20 -108C44 -108 70 -116 98 -98", "#5b7f92", 7) + L(
            "M-20 -114L-12 -108L-20 -102M20 -114L12 -108L20 -102", 3.4
        )
    # Halstuch
    o += P("M-40 -88C-20 -76 20 -76 40 -88L36 -78C18 -66 -18 -66 -36 -78Z", "#1d7ca1", 3.8) + P(
        "M-4 -72L-14 -52L0 -58L12 -52L6 -72Z", "#1d7ca1", 3.4
    )
    if haelt:
        o += Gr("translate(0 -62)", haelt)
    return an(x, y, k, o + vorn)


# ================= Nebenfiguren =================
def nele(x, y, k=1, blick=(0, 0), mund="froh", augen_="auf", vorn="", haelt="", spiegel=False):
    """Nele, die Garnele: rosa, mit langen Fühlern"""
    f, h = "#f59ab0", "#ffd0db"
    o = L("M8 -148C30 -190 70 -196 92 -176M-4 -150C-8 -196 -44 -212 -72 -200", 3.4, "#b94f6b")
    o += P("M14 -20C44 -14 64 -24 76 -12C64 2 40 8 10 0Z", f, 4.4)
    o += "".join(
        L(f"M{-22 + i * 9} {-34 + i * 5}l-12 18", 7, TINTE) + L(f"M{-22 + i * 9} {-34 + i * 5}l-12 18", 3.2, h)
        for i in range(4)
    )
    o += P("M4 -150C44 -144 58 -96 46 -50C38 -18 18 -2 -6 -8C-26 -14 -34 -34 -26 -58C-38 -88 -34 -146 4 -150Z", f, 4.8)
    o += L("M50 -84C34 -76 10 -74 -28 -72M49 -58C34 -48 6 -46 -28 -48M34 -24C20 -26 4 -26 -18 -22", 3.4, "#d4708a")
    o += augen(2, -120, 12.5, 15, blick, augen_, "#d4708a", 16, 6.2) + mund_(0, -96, mund, 0.85)
    o += L("M-26 -70C-40 -66 -48 -72 -54 -82M44 -70C56 -66 64 -72 70 -82", 9, TINTE) + L(
        "M-26 -70C-40 -66 -48 -72 -54 -82M44 -70C56 -66 64 -72 70 -82", 4, f
    )
    if haelt:
        o += Gr("translate(-54 -84)", haelt)
    return an(x, y, k, o + vorn, spiegel)


def muschel(x, y, k=1, f="#8f7fd6", blick=(0, 0), mund="froh", vorn="", augen_="auf"):
    """Eine Miesmuschel, halb offen"""
    o = P("M-52 -46C-50 -96 50 -96 52 -46C40 -30 -40 -30 -52 -46Z", "#4c4a86", 4.6) + "".join(
        L(f"M0 -84Q{a} -70 {a * 1.9:.0f} -44", 2.6, "#7c79bd") for a in (-20, -10, 0, 10, 20)
    )
    o += P("M-50 -48C-36 -56 36 -56 50 -48C44 -28 -44 -28 -50 -48Z", "#ffd9c2", 4)
    o += P("M-52 -44C-50 0 50 0 52 -44C36 -30 -36 -30 -52 -44Z", f, 4.6) + "".join(
        L(f"M0 -8Q{a} -18 {a * 1.9:.0f} -34", 2.6, "#b9aef0") for a in (-20, -10, 0, 10, 20)
    )
    o += augen(0, -62, 11, 13, blick, augen_, "#4c4a86", 15, 5.6, wimpern=False) + mund_(0, -42, mund, 0.75)
    return an(x, y, k, o + vorn)


# ================= Dinge =================
def laptop(x, y, k=1, innen="", f="#d8f3ff"):
    return Gr(
        f"translate({x} {y}) scale({k})",
        r(-46, -66, 92, 60, "#33444e", 7, 4)
        + r(-38, -58, 76, 45, f, 4, 2.6)
        + innen
        + P("M-52 -6H52L62 8H-62Z", "#b9c7ce", 4),
    )


def schalter_(x, y, k=1, an_=(1, 1, 0, 0, 1, 0)):
    """Switch von vorn"""
    return Gr(
        f"translate({x} {y}) scale({k})",
        P("M-58 -20L-44 -38H44L58 -20Z", "#7fd0ee", 4)
        + L("M-28 -24L-37 -29L-28 -34M-36 -29H-14M28 -24L37 -29L28 -34M36 -29H14", 3)
        + r(-58, -20, 116, 30, "#1d7ca1", 5, 4)
        + "".join(
            r(-48 + i * 17, -6, 11, 11, "#0d2b38", 1, 2)
            + ci(-42.5 + i * 17, -12.5, 2.6, "#3ddc4b" if a else "#33566a", 1.4)
            for i, a in enumerate(an_)
        ),
    )


def puck(x, y, k=1):
    """Router wie auf Netzplänen"""
    return Gr(
        f"translate({x} {y}) scale({k})",
        P("M-46 -18V2C-46 14 -22 24 0 24C22 24 46 14 46 2V-18Z", "#a5140d", 4)
        + ell(0, -18, 46, 21, "#f08a80", 4)
        + L(
            "M-30 -18H-11M-16 -23L-10 -18L-16 -13M30 -18H11M16 -23L10 -18L16 -13M0 -24V-35M-5 -30L0 -35L5 -30M0 -12V-1M-5 -6L0 -1L5 -6",
            3,
        ),
    )


def flasche(x, y, k=1, w=0, inhalt="@"):
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        P("M-22 -6V-64C-22 -76 -10 -80 -9 -92V-108H9V-92C10 -80 22 -76 22 -64V-6C22 2 -22 2 -22 -6Z", "#c9efdc", 4.4)
        + r(-11, -120, 22, 16, "#c08a52", 4, 3.6)
        + r(-14, -58, 28, 44, "#fff6dc", 4, 3.2)
        + txt(0, -27, inhalt, 27, "#a5140d")
        + L("M-15 -64C-15 -70 -12 -74 -9 -78", 4, "#fff"),
    )


def maske_(x, y, k=1, f="#a5140d", w=0):
    """Venezianische Maske, die Augen liegen auf y"""
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        '<path fill-rule="evenodd" d="M0 -10C14 -26 46 -24 52 -12C50 10 34 22 18 18C8 16 4 10 0 8C-4 10 -8 16 -18 18C-34 22 -50 10 -52 -12C-46 -24 -14 -26 0 -10ZM-31 0a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM5 0a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z" fill="'
        + f
        + '" stroke="#11181b" stroke-width="4"/>'
        + "".join(ci(a, b, 2.6, "#ffd21f", 1.6) for a, b in ((-42, -12), (42, -12), (0, -2))),
    )


def kirche(x, y, k=1, f="#c2694c"):
    """Zwei Türme mit runden Hauben, wie man sie in München oft sieht"""
    turm = (
        r(-15, -96, 30, 96, f, 1, 4)
        + P("M-16 -96C-18 -112 -8 -120 0 -128C8 -120 18 -112 16 -96Z", "#5aa08a", 4)
        + L("M0 -128V-140", 3.4)
        + r(-5, -84, 10, 18, "#fff6dc", 5, 2.6)
        + r(-5, -52, 10, 18, "#fff6dc", 5, 2.6)
    )
    return Gr(
        f"translate({x} {y}) scale({k})",
        P("M-34 0V-52L0 -72L34 -52V0Z", "#d98a6b", 4)
        + Gr("translate(-32 0)", turm)
        + Gr("translate(32 0)", turm)
        + r(-9, -28, 18, 28, "#7a3e2a", 8, 3.4),
    )


def schule(x, y, k=1):
    return Gr(
        f"translate({x} {y}) scale({k})",
        r(-70, -62, 140, 62, "#fff", 2, 4)
        + "".join(
            r(-60 + i * 25, -52 + j * 25, 17, 15, "#9fd6ee", 2, 2.6)
            for i in range(5)
            for j in range(2)
            if not (i == 2 and j)
        )
        + r(-11, -24, 22, 24, "#3aa01e", 2, 3)
        + r(-44, -84, 88, 24, "#3aa01e", 4, 3.6)
        + txt(0, -65, "GBR", 19, "#fff"),
    )


def welle(y, b_=390, f="#fff"):
    return "".join(
        f'<path d="M{x} {y}q10 -9 20 0t20 0" fill="none" stroke="{f}" stroke-width="3.500" stroke-opacity=".8"/>'
        for x in range(-6, b_, 74)
    )


# ================= Gesichter: ein Ausschnitt aus der ganzen Figur =================
KOEPFE = {  # x, y und Seitenlänge des Ausschnitts
    "annette": (lambda: annette(0, 0), -82, -232, 164),
    "ada": (lambda: ada(0, 0), -46, -232, 126),
    "sven": (lambda: sven(0, 0), -64, -158, 128),
    "ruth": (lambda: ruth(0, 0), -62, -238, 124),
    "klaas": (lambda: klaas(0, 0, puls=False), -56, -228, 112),
    "waldemar": (lambda: waldemar(0, 0), -56, -222, 112),
    "pichler": (lambda: pichler(0, 0), -32, -144, 130),
    "dennis": (lambda: dennis(0, 0), -58, -232, 116),
    "pauline": (lambda: pauline(0, 0), -74, -212, 148),
    "kurt": (lambda: kurt(0, 0), -64, -198, 128),
    "nele": (lambda: nele(0, 0), -48, -166, 104),
    "muschel": (lambda: muschel(0, 0), -60, -100, 120),
}


def kopf(wer, x, y, b):
    """Gesicht mit der Mitte bei (x, y), b breit"""
    f, a, c, q = KOEPFE[wer]
    return f'<svg x="{x - b / 2}" y="{y - b / 2}" width="{b}" height="{b}" viewBox="{a} {c} {q} {q}">{f()}</svg>'


# ================= Titelbilder =================
@titel("i251")
def _():
    b = (
        unterwasser()
        + tang(20, 226, 84)
        + koralle(368, 224, 0.9)
        + blasen([(40, 60, 6), (54, 40, 4), (350, 76, 6), (338, 52, 4)])
    )
    b += kabel("M128 150C96 176 70 160 62 186", "#ffcf3a", 4) + kabel("M262 150C296 176 318 160 328 186", "#5b7f92", 4)
    return (
        b
        + laptop(62, 220, 0.62, kopf("klaas", 0, -35, 42))
        + laptop(328, 220, 0.62, kopf("kurt", 0, -35, 42))
        + annette(195, 232, 0.72, mund="offen")
    )


@titel("i251-1")
def _():
    """Der erste Stecker"""
    b = unterwasser() + tang(372, 224, 70, k=0.9) + blasen([(300, 70, 6), (312, 48, 4), (24, 96, 5)])
    b += kabel("M252 128C300 96 348 120 338 176", "#ffcf3a", 5) + laptop(322, 222, 0.66, kopf("ada", 0, -35, 42))
    return (
        b
        + schalter_(58, 222, 0.66)
        + kabel("M62 196C66 176 84 168 96 160", "#5b7f92", 4)
        + annette(176, 232, 0.72, rechts="hoch", mund="offen", haelt=("", stecker(0, 6, -14, 1.5)))
    )


@titel("i251-2")
def _():
    """Kupfer, Glas und Luft"""
    b = unterwasser(boden=226) + P("M-5 -5H395V66Q346 76 292 66T188 66T84 66T-5 68Z", "#fdf3d2", 0) + welle(68)
    zopf = "".join(
        L(f"M{-16 + i * 7} 0C{-30 + i * 12} -22 {20 - i * 9} -36 {-14 + i * 7} -62", 6.5, TINTE)
        + L(f"M{-16 + i * 7} 0C{-30 + i * 12} -22 {20 - i * 9} -36 {-14 + i * 7} -62", 3.6, c)
        for i, c in enumerate(("#f08a1d", "#35a853", "#2f6fd0", "#8a5a2b", "#fff"))
    )
    b += Gr("translate(66 176)", zopf + P("M-26 0H26V74H-26Z", "#5b7f92", 4.4) + L("M-14 10V70", 4, "#8fb0c0"))
    return (
        b
        + klaas(196, 236, 0.66, mund="offen")
        + waldemar(322, 176, 0.62, ("auf", "auf"), fliegt=True, mund="auf")
        + tang(262, 236, 46)
    )


@titel("i251-3")
def _():
    """Der Film im Wrack-Kino ruckelt"""
    b = (
        unterwasser(hell="#7fb9d6", tief="#2f6b8c", sand="#d9c48f")
        + P(
            "M-5 232C40 190 60 120 50 70L90 62C120 120 250 128 330 104L352 150C340 200 300 226 250 236Z", "#8a6237", 4.6
        )
        + L("M62 110L338 134M58 146L332 168M44 184L312 200", 3, "#5d3f20")
    )
    b += r(112, 92, 166, 92, "#fff", 6, 5) + r(120, 100, 150, 76, "#1d3b57", 3, 0)
    b += (
        f'<circle cx="195" cy="132" r="17" fill="none" stroke="#5b87a5" stroke-width="7"/><path d="M195 115a17 17 0 0 1 17 17" fill="none" stroke="#ffd21f" stroke-width="7"/>'
        + txt(195, 170, "Lädt ... 3 %", 13, "#fff")
    )
    eimer = (
        P("M-15 -26H15L11 6H-11Z", "#fff", 3.4)
        + L("M-6 -25L-4 5M6 -25L4 5", 4, "#a5140d")
        + "".join(ci(a, c, 6, "#fff3c4", 2.4) for a, c in ((-9, -29), (0, -33), (9, -29)))
    )
    return (
        b
        + nele(330, 240, 0.66, blick=(-1, -0.4), mund="schief", augen_="genervt", haelt=eimer)
        + sven(58, 246, 0.5, blick=(1, -0.5), mund="gerade", headset=False, augen_="genervt")
    )


@titel("i251-4")
def _():
    """Kurt hat zugebissen"""
    b = unterwasser() + tang(24, 228, 76) + stein(354, 232, 0.8) + blasen([(300, 74, 6), (318, 56, 4), (60, 70, 5)])
    b += kabel("M-10 150C40 132 90 150 138 146", "#5b7f92", 9) + kabel("M252 146C300 142 340 128 400 142", "#5b7f92", 9)
    b += "".join(
        L(f"M{a} {c}l{d} {e}", 4, "#e0a800")
        for a, c, d, e in (
            (128, 128, -8, -12),
            (116, 138, -14, -5),
            (126, 164, -9, 11),
            (262, 128, 8, -12),
            (275, 138, 14, -5),
            (264, 164, 9, 11),
        )
    )
    return b + kurt(195, 238, 0.86, ("hoch", "hoch"))


@titel("i251-5")
def _():
    """Pauline schickt einen Ping durchs Riff"""
    b = unterwasser() + tang(14, 226, 60) + blasen([(24, 70, 5), (360, 64, 6)])
    for x, y, n, w in ((248, 236, "192.168.1.10", -2), (338, 236, "192.168.1.11", 2), (294, 196, "192.168.1.12", -3)):
        b += Gr(
            f"translate({x} {y}) rotate({w})",
            r(-46, -36, 92, 38, "#d9a566", 5, 4)
            + L("M0 -36V-26M-46 -20H46", 3, "#a8763a")
            + r(-42, -25, 84, 18, "#fff", 3, 2.4)
            + txt(0, -11.5, n, 11.5),
        )
    return b + pauline(110, 234, 0.8, ("ab", "zeigt"), blick=(1, 0), mund="offen", schall=True)


@titel("i251-6")
def _():
    """Maskenball im Riff"""
    b = (
        unterwasser(hell="#e8d9f7", tief="#9f8ad0")
        + "".join(P(f"M{x} -4q{34} 44 68 0", "none", 3) for x in range(-20, 400, 68))
        + "".join(
            P(f"M{x} 26l8 12 8 -12Z", c, 2.6)
            for x, c in zip(range(6, 390, 68), ("#a5140d", "#ffd21f", "#3aa01e", "#1d7ca1", "#f08a1d", "#e4574d"))
        )
    )
    b += sven(292, 238, 0.66, headset=False, vorn=maske_(0, -100, 0.86, "#a5140d")) + ada(
        112, 236, 0.72, vorn=maske_(2, -168, 0.74, "#3aa01e", -4)
    )
    return b + schild(204, 238, "255.255.255.0", 15, 126, 25)


@titel("i251-7")
def _():
    """Sven hat für jeden Arm ein Päckchen"""
    b = unterwasser() + koralle(24, 228) + tang(366, 228, 64)
    f = ["#ffd21f", "#7ed957", "#4fc3f7", "#ff8a80"]
    b += sven(195, 236, 0.92, kabel_=(2, 3, 4, 8, 9, 10), mund="offen")
    return b + "".join(
        brief(x, y, 0.78, f[i % 4], w)
        for i, (x, y, w) in enumerate(
            ((64, 138, -12), (48, 186, 8), (330, 132, 10), (346, 188, -8), (100, 218, 6), (296, 224, -5))
        )
    )


@titel("i251-8")
def _():
    """Ruth ist im Wasser und an Land zu Hause"""
    b = (
        unterwasser(boden=240)
        + P("M196 256C204 190 250 168 396 164V256Z", SAND, 4, SAND_D)
        + P("M-5 -5H395V96Q346 106 292 96T188 96T84 96T-5 98Z", "#eaf7fd", 0)
        + welle(98)
    )
    b += P("M196 256C204 190 250 168 396 164V94H210C200 120 196 160 196 256Z", SAND, 0) + L(
        "M196 256C198 150 206 110 232 96", 3.6, SAND_D
    )
    b += brief(44, 190, 0.8, "#7ed957", -10) + brief(354, 190, 0.8, "#ffd21f", 8)
    return (
        b
        + ruth(196, 238, 0.84, mund="offen")
        + schild(66, 150, "192.168.1.0", 14, 104, 27, w=-4)
        + schild(328, 148, "10.0.0.0", 14, 84, 27, w=4)
    )


@titel("i251-9")
def _():
    """Vor dem Amt für Adressen"""
    b = unterwasser() + tang(370, 226, 60)
    haus = lambda x, y, q, n: Gr(
        f"translate({x} {y}) scale({q})",
        P("M-30 0C-40 -30 -14 -52 8 -44C36 -34 40 -6 30 0Z", "#f4d9a6", 4.4)
        + P("M-8 -2C-14 -20 2 -32 14 -24C22 -16 14 -6 6 -12", "none", 3.6)
        + r(-17, -58, 38, 18, "#1d3b57", 3, 2.6)
        + txt(2, -44.5, n, 12.5, "#fff"),
    )
    b += haus(54, 222, 0.95, ".101") + haus(118, 228, 0.95, ".102")
    return (
        b
        + pichler(
            232, 232, 0.92, nummer="DHCP", mund="offen", haelt=Gr("translate(14 -14) scale(.52)", haus(0, 0, 1, ".103"))
        )
        + klaas(362, 244, 0.48, blick=(-1, 0), puls=False)
    )


@titel("i251-10")
def _():
    """Dennis blättert im Namensverzeichnis"""
    b = unterwasser() + tang(20, 226, 66) + blasen([(40, 96, 6), (28, 70, 4)])
    buch = (
        P("M0 -4C-16 -16 -42 -14 -52 -8V34C-42 28 -16 26 0 38C16 26 42 28 52 34V-8C42 -14 16 -16 0 -4Z", "#fff", 4)
        + L("M0 -4V38", 3.4)
        + L("M-42 2H-10M-42 11H-12M-42 20H-14M42 2H10M42 11H12M42 20H14", 2.8, "#8fa3ad")
    )
    b += P(
        "M236 92H372C380 92 384 96 384 104V150C384 158 380 162 372 162H262L238 180L244 160C234 158 230 156 230 150V104C230 96 232 92 236 92Z",
        "#fff",
        4,
    )
    b += txt(307, 122, "www.watt.riff?", 16.5, "#1d7ca1") + txt(307, 148, "10.0.0.2!", 18, "#3aa01e")
    return b + dennis(142, 236, 0.86, ("zeigt", "zeigt"), blick=(0.6, 0), haelt=Gr("translate(0 6) scale(.86)", buch))


@titel("i251-11")
def _():
    """Die Muschelbank ist online"""
    b = unterwasser() + koralle(366, 226, 0.9)
    b += (
        r(96, 84, 200, 100, "#fff", 8, 4.4)
        + P("M96 92C96 86 100 84 104 84H288C292 84 296 86 296 92V106H96Z", "#33444e", 4)
        + "".join(ci(108 + i * 12, 95, 3.6, c, 0) for i, c in enumerate(("#ff8a80", "#ffd21f", "#7ed957")))
    )
    b += (
        r(148, 88.5, 140, 13, "#fff", 6, 0)
        + txt(218, 99, "www.muschelbank.riff", 10.5)
        + txt(196, 138, "Moin!", 27, "#1d7ca1")
        + txt(196, 162, "Jetzt auch bei Flut geöffnet", 11.5)
    )
    return (
        b
        + muschel(92, 238, 0.78, mund="offen")
        + muschel(196, 246, 0.84, "#5aa08a")
        + muschel(300, 238, 0.78, "#e88b5a", mund="offen")
    )


@titel("i251-12")
def _():
    """Umschlag im Umschlag"""
    b = unterwasser() + tang(18, 226, 60)

    def huelle(x, y, w_, h_, f):
        return P(f"M{x - w_} {y}V{y - h_}L{x} {y - h_ * 1.5:.0f}L{x + w_} {y - h_}V{y}Z", f, 4.2)

    def vorn_(x, y, w_, h_, f, t):
        return P(f"M{x - w_} {y}V{y - h_}L{x} {y - h_ * 0.5:.0f}L{x + w_} {y - h_}V{y}Z", f, 4.2) + txt(x, y - 7, t, 13)

    x, y = 250, 240
    o = (
        huelle(x, y, 98, 62, "#a9c7d6")
        + huelle(x, y - 34, 80, 54, "#b5e39f")
        + huelle(x, y - 66, 63, 46, "#ffe17a")
        + r(x - 42, y - 150, 84, 60, "#fff", 4, 4)
        + txt(x, y - 124, "GET /", 19, "#a5140d")
    )
    o += (
        vorn_(x, y - 66, 63, 46, "#fff0b8", "TCP")
        + vorn_(x, y - 34, 80, 54, "#d9f2cf", "IP")
        + vorn_(x, y, 98, 62, "#cfe3ee", "Ethernet")
    )
    return b + ada(96, 236, 0.86, mund="offen", blick=(0.8, 0.3)) + o


@titel("i251-13")
def _():
    """Flaschenpost 2.0"""
    b = (
        P("M0 0H390V251H0Z", "#eaf7fd", 0)
        + P("M-5 150Q46 138 96 150T200 150T302 150T395 148V256H-5Z", "#7ccbe6", 4)
        + P("M-5 186Q46 176 96 186T200 186T302 186T395 184V256H-5Z", "#4ea6c6", 0)
    )
    b += flasche(112, 212, 1.02, 14) + P("M-5 204Q46 192 96 204T200 204T302 204T395 202V256H-5Z", "#3b8fb0", 4)
    return (
        b
        + waldemar(278, 214, 0.78, ("auf", "hoch"), fliegt=True, mund="auf", haelt=brief(0, 4, 0.9, "#c39bf0"))
        + welle(232)
    )


@titel("i251-14")
def _():
    """Vom Meer bis nach München"""
    b = (
        unterwasser(boden=244)
        + P("M176 256C186 170 226 138 396 132V-5H150C160 90 168 160 176 256Z", "#eaf7fd", 0)
        + P("M262 140L318 78L346 108L366 86L400 138Z", "#b9c9d6", 4)
        + P("M306 92L318 78L330 91L322 96L316 90Z", "#fff", 3)
    )
    b += P("M176 256C186 170 226 138 396 132V256Z", "#8fc46f", 4)
    b += kirche(244, 168, 0.5) + schule(328, 190, 0.72)
    b += kabel("M84 190C120 240 170 250 214 226C248 208 262 212 282 196", "#ffb31a", 5)
    return (
        b
        + annette(84, 232, 0.6, rechts="hoch", mund="offen")
        + "".join(ci(x, y, 5, "#fff6b0", 2.6) for x, y in ((136, 234), (188, 238), (240, 212)))
    )


# ================= Bilder in den Stunden =================
for _wer in KOEPFE:
    TEILE["kopf-" + _wer] = (lambda w=_wer: kopf(w, 50, 50, 100), 100, 100)


@teil("krake", 200, 190)
def _():
    return annette(100, 184, 0.62, rechts="hoch", mund="offen")


@teil("moewe", 200, 190)
def _():
    return waldemar(100, 184, 0.7, ("auf", "hoch"), mund="auf")


@teil("muschelbank", 260, 120)
def _():
    return (
        muschel(60, 112, 0.92, mund="offen")
        + muschel(198, 112, 0.92, "#e88b5a", mund="offen")
        + muschel(130, 116, 1, "#5aa08a")
    )


@teil("medien", 900, 330)
def _():
    """Ein Blick in die drei Übertragungswege"""
    o = ""
    felder = ((0, "#eef4f7"), (304, "#e6f6fb"), (608, "#fdf6dd"))
    for x, f in felder:
        o += r(x + 4, 4, 284, 322, f, 18, 4)
    # Kupfer: vier Paare, jedes verdrillt
    o += P("M22 96H116V176H22Z", "#5b7f92", 4.4) + L("M22 112H114", 5, "#8fb0c0")
    for i, (a, c) in enumerate(
        (("#f08a1d", "#ffe0bd"), ("#35a853", "#cdeed5"), ("#2f6fd0", "#cfe0fa"), ("#8a5a2b", "#ead6c2"))
    ):
        y = 92 + i * 29
        w1 = f"M116 {122 + i * 9}C140 {y} 150 {y - 8} 166 {y}" + "".join(
            f"Q{176 + n * 21} {y + (9 if n % 2 else -9)} {187 + n * 21} {y}" for n in range(4)
        )
        w2 = f"M116 {126 + i * 9}C140 {y + 4} 150 {y + 10} 166 {y}" + "".join(
            f"Q{176 + n * 21} {y + (-9 if n % 2 else 9)} {187 + n * 21} {y}" for n in range(4)
        )
        o += L(w1, 8, TINTE) + L(w1, 4.6, a) + L(w2, 8, TINTE) + L(w2, 4.6, c)
    o += (
        txt(146, 52, "Kupferkabel", 25)
        + txt(146, 250, "8 Adern, je zwei verdrillt", 17)
        + txt(146, 280, "elektrische Signale", 17)
        + txt(146, 310, "bis 100 m", 20, "#a5140d")
    )
    # Glas: Licht wird im Inneren immer wieder gespiegelt
    o += (
        r(326, 110, 244, 62, "#ffb31a", 10, 4.4)
        + r(326, 122, 244, 38, "#fff", 4, 3)
        + r(326, 131, 244, 20, "#cdf1fa", 3, 2.6)
    )
    o += L(
        "M332 141L352 132.500L392 149.500L432 132.500L472 149.500L512 132.500L552 149.500L564 144", 4.4, "#e0442e"
    ) + "".join(
        ci(x, y, 4.5, "#fff6b0", 2.2)
        for x, y in ((352, 133), (432, 133), (512, 133), (392, 149), (472, 149), (552, 149))
    )
    o += (
        txt(450, 52, "Glasfaser", 25)
        + txt(450, 210, "Kern dünner als ein Haar", 17)
        + txt(450, 250, "Lichtblitze", 17)
        + txt(450, 280, "stören sich nicht an Strom", 17)
        + txt(450, 310, "viele Kilometer", 20, "#a5140d")
    )
    # Funk
    o += Gr(
        "translate(700 186)",
        P("M-34 20c0-22 14-32 34-32s34 10 34 32z", "#3aa01e", 4.4)
        + P("M-40 20h80v9h-80z", "#cfe8c4", 4.4)
        + lampe(0, 8),
    ) + wellen(700, 168, 1.35, TINTE, 3)
    o += Gr(
        "translate(824 176)",
        r(-24, -40, 48, 82, "#33444e", 9, 4.4) + r(-18, -31, 36, 60, "#d8f3ff", 3, 2.6) + wellen(0, 6, 0.6, TINTE, 2),
    )
    return (
        o
        + txt(754, 52, "Funk (WLAN)", 25)
        + txt(754, 250, "Funkwellen in der Luft", 17)
        + txt(754, 280, "Wände und Wasser bremsen", 17)
        + txt(754, 310, "im Haus etwa 30 m", 20, "#a5140d")
    )


@teil("topologien", 960, 560)
def _():
    """Sechs Baupläne für ein Netz"""

    def rechner(x, y):
        return Gr(
            f"translate({x} {y}) scale(.46)",
            r(-40, -38, 80, 54, "#33444e", 7, 7)
            + r(-32, -31, 64, 40, "#d8f3ff", 3, 0)
            + P("M-13 16H13L18 32H-18Z", "#b9c7ce", 7),
        )

    def verteiler(x, y):
        return Gr(
            f"translate({x} {y}) scale(.5)",
            r(-44, -16, 88, 32, "#1d7ca1", 6, 7)
            + "".join(r(-34 + i * 18, -4, 11, 11, "#cfeefa", 1, 0) for i in range(4)),
        )

    plaene = {
        "Punkt zu Punkt": ([(70, 95), (220, 95)], [(0, 1)], []),
        "Stern": (
            [(60, 50), (230, 50), (50, 140), (240, 140), (145, 168)],
            [(0, 5), (1, 5), (2, 5), (3, 5), (4, 5)],
            [(145, 98)],
        ),
        "Bus": ([(60, 55), (145, 55), (230, 55), (100, 145), (190, 145)], "bus", []),
        "Ring": ([(145, 44), (232, 92), (200, 160), (90, 160), (58, 92)], [(0, 1), (1, 2), (2, 3), (3, 4), (4, 0)], []),
        "Baum": (
            [(40, 158), (105, 158), (185, 158), (250, 158)],
            [(0, 4), (1, 4), (2, 5), (3, 5), (4, 6), (5, 6)],
            [(72, 106), (218, 106), (145, 54)],
        ),
        "vermascht": (
            [(70, 50), (220, 50), (250, 145), (145, 166), (40, 145)],
            [(a, c) for a in range(5) for c in range(a)],
            [],
        ),
    }
    o = ""
    for i, (n, (G_, K, V)) in enumerate(plaene.items()):
        x, y = 12 + i % 3 * 316, 8 + i // 3 * 276
        o += r(x, y, 304, 264, "#fff", 18, 4)
        b = ""
        if K == "bus":
            b += (
                L("M24 100H266", 9, TINTE)
                + L("M24 100H266", 4.6, "#ffb31a")
                + "".join(L(f"M{a} {c}V100", 7, TINTE) + L(f"M{a} {c}V100", 3.4, "#ffb31a") for a, c in G_)
                + r(17, 92, 9, 16, "#a5140d", 2, 3)
                + r(264, 92, 9, 16, "#a5140d", 2, 3)
            )
        else:
            alle = G_ + V
            b += "".join(
                L(f"M{alle[a][0]} {alle[a][1]}L{alle[c][0]} {alle[c][1]}", 7, TINTE)
                + L(f"M{alle[a][0]} {alle[a][1]}L{alle[c][0]} {alle[c][1]}", 3.4, "#ffb31a")
                for a, c in K
            )
        b += "".join(rechner(*q) for q in G_) + "".join(verteiler(*q) for q in V)
        o += Gr(f"translate({x + 7} {y + 52})", b) + txt(x + 152, y + 38, n, 25)
    return o


@teil("dnsbaum", 900, 400)
def _():
    """Wer fragt wen? Der Namensraum als Baum"""
    o = ""

    def kn(x, y, t, f, b_=120, g=21):
        return r(x - b_ / 2, y - 20, b_, 40, f, 12, 4) + txt(x, y + 7.500, t, g)

    ebenen = (
        (60, "Wurzel", "weiß, wer für jede Endung zuständig ist"),
        (150, "Endung (TLD)", "weiß, wer für die Domain zuständig ist"),
        (240, "Domain", "weiß, welche Adresse der Server hat"),
        (330, "Server", ""),
    )
    for y, a, c in ebenen:
        o += txt(8, y + 2, a, 21, "#1d7ca1", "", 0, 0) + (txt(8, y + 26, c, 14, TINTE, "", 0, 0) if c else "")
    L_ = (
        (560, 60, 430, 150),
        (560, 60, 560, 150),
        (560, 60, 690, 150),
        (560, 60, 815, 150),
        (430, 150, 430, 240),
        (560, 150, 560, 240),
        (430, 240, 430, 330),
    )
    o += "".join(L(f"M{a} {c}L{d} {e}", 4) for a, c, d, e in L_)
    o += (
        kn(560, 60, ".", "#fff", 60, 30)
        + kn(430, 150, "de", "#ffd21f", 84)
        + kn(560, 150, "com", "#fff", 84)
        + kn(690, 150, "org", "#fff", 84)
        + kn(815, 150, "bayern", "#fff", 110)
    )
    return (
        o
        + kn(430, 240, "herrberglehner", "#ffd21f", 190, 18)
        + kn(612, 240, "beispiel", "#fff", 120, 18)
        + kn(430, 330, "www", "#ffd21f", 90)
    )


@teil("mailweg", 900, 250)
def _():
    """Eine Mail nimmt vier Stationen"""
    server = lambda x, f, t: Gr(
        f"translate({x} 138)",
        r(-30, -58, 60, 84, "#4b6b7a", 7, 4.4)
        + "".join(
            r(-21, -48 + i * 24, 42, 17, "#dfe9ed", 3, 3) + ci(13, -39.5 + i * 24, 3, "#3ddc4b", 1.6) for i in range(3)
        ),
    ) + txt(x, 196, t, 18)
    pfeil = (
        lambda a, c, t, f: L(f"M{a} 120H{c - 10}", 5)
        + P(f"M{c - 14} 110L{c} 120L{c - 14} 130Z", TINTE, 2)
        + r((a + c) / 2 - 40, 68, 80, 29, f, 8, 3.4)
        + txt((a + c) / 2, 89, t, 18)
        + brief((a + c) / 2, 120, 0.62, "#c39bf0")
    )
    o = laptop(80, 166, 1, kopf("ada", 0, -35, 42)) + laptop(820, 166, 1, kopf("kurt", 0, -35, 42))
    o += (
        server(330, "", "Mailserver von Ada")
        + server(570, "", "Mailserver von Kurt")
        + txt(80, 196, "Ada", 20)
        + txt(820, 196, "Kurt", 20)
    )
    return (
        o
        + pfeil(146, 296, "SMTP", "#ffe17a")
        + pfeil(364, 536, "SMTP", "#ffe17a")
        + pfeil(604, 754, "IMAP", "#b5e39f")
        + txt(679, 228, "oder POP3", 16)
    )


@teil("schichten", 900, 330)
def _():
    """Vier Schichten bei Sender und Empfänger"""
    S_ = (
        ("Anwendung", "HTTP, DNS, SMTP", "#ffdcd6"),
        ("Transport", "TCP, UDP", "#fff0b8"),
        ("Internet", "IP", "#d9f2cf"),
        ("Netzzugang", "Ethernet, WLAN", "#cfe3ee"),
    )
    o = ""
    for i, (n, p_, f) in enumerate(S_):
        y = 46 + i * 62
        for x in (20, 560):
            o += r(x, y, 320, 54, f, 9, 4) + txt(x + 160, y + 25, n, 21) + txt(x + 160, y + 45, p_, 15)
    o += txt(180, 32, "Sender", 23, "#1d7ca1") + txt(720, 32, "Empfänger", 23, "#1d7ca1")
    o += (
        L("M360 60V262", 5)
        + P("M350 258L360 276L370 258Z", TINTE, 2)
        + L("M540 276V74", 5)
        + P("M530 78L540 60L550 78Z", TINTE, 2)
    )
    o += txt(383, 160, "einpacken", 18, TINTE, "", 90) + txt(513, 160, "auspacken", 18, TINTE, "", -90)
    return o + kabel("M180 288V312H720V288", "#ffb31a", 6) + brief(450, 312, 0.8, "#ffd21f")


# ================= Übersicht: der Meeresgrund mit vierzehn Plätzen =================
def landschaft(b_, h_, himmel, land, hoch=False):
    """himmel: Höhe der Wasseroberfläche, land: Breite der Küste rechts oben"""
    o = f'<defs><linearGradient id="t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4f1fb"/><stop offset=".55" stop-color="#6fc0dd"/><stop offset="1" stop-color="#2f7fa3"/></linearGradient></defs><rect width="{b_}" height="{h_}" fill="#eef9fe"/>'
    o += P(
        f"M-5 {h_ + 5}V{himmel}"
        + "".join(f"q{b_ / 20:.0f} {-9 if i % 2 else 9} {b_ / 10:.0f} 0" for i in range(11))
        + f"V{h_ + 5}Z",
        "url(#t)",
        4,
    )
    o += "".join(
        f'<path d="M{x * b_:.0f} {himmel + 6}h{w * b_:.0f}L{(x + w - 0.13) * b_:.0f} {h_}H{(x - 0.18) * b_:.0f}Z" fill="#fff" fill-opacity=".14"/>'
        for x, w in ((0.25, 0.07), (0.48, 0.1), (0.72, 0.05))
    )
    # Küste mit Bergen, Kirche und Schule
    k = land
    x0 = b_ - k
    o += P(
        f"M{x0 + k * 0.06:.0f} {himmel - 14}L{x0 + k * 0.42:.0f} {himmel - 104}L{x0 + k * 0.55:.0f} {himmel - 70}L{x0 + k * 0.7:.0f} {himmel - 118}L{b_ + 5} {himmel - 50}V{himmel}Z",
        "#b9c9d6",
        4,
    )
    o += P(
        f"M{x0 - 46} {h_ * 0.62:.0f}C{x0 - 46} {h_ * 0.46:.0f} {x0 - 24} {himmel + 24} {x0 + 30} {himmel - 8}C{x0 + k * 0.4:.0f} {himmel - 46} {x0 + k * 0.7:.0f} {himmel - 44} {b_ + 5} {himmel - 40}V{h_ + 5}H{x0 - 46}Z",
        "#d9b98a",
        4.4,
    )
    o += P(
        f"M{x0 + 16} {himmel}C{x0 + k * 0.4:.0f} {himmel - 46} {x0 + k * 0.7:.0f} {himmel - 44} {b_ + 5} {himmel - 40}V{himmel - 18}C{x0 + k * 0.6:.0f} {himmel - 22} {x0 + k * 0.4:.0f} {himmel - 16} {x0 + 16} {himmel}Z",
        "#8fc46f",
        3.6,
    )
    o += kirche(x0 + k * 0.24, himmel - 26, 0.42)
    # Grund
    o += P(
        f"M-5 {h_ + 5}V{h_ - 74}Q{b_ * 0.16:.0f} {h_ - 104} {b_ * 0.34:.0f} {h_ - 66}T{b_ * 0.66:.0f} {h_ - 62}T{b_ + 5} {h_ - 74}V{h_ + 5}Z",
        SAND,
        4.4,
        SAND_D,
    )
    for x, h__, f in ((0.03, 88, "#4d9a4a"), (0.45, 66, "#3f8a5a"), (0.69, 74, "#4d9a4a"), (0.97, 92, "#3f8a5a")):
        o += tang(x * b_, h_ - 42, h__, f)
    o += (
        koralle(0.33 * b_, h_ - 36, 0.8)
        + koralle(0.86 * b_, h_ - 44, 0.9, "#f08a1d")
        + stein(0.57 * b_, h_ - 14, 0.7)
        + stein(0.2 * b_, h_ - 8, 0.5)
    )
    o += blasen(
        [
            (0.07 * b_, h_ * 0.44, 6),
            (0.085 * b_, h_ * 0.39, 4),
            (0.56 * b_, h_ * 0.5, 6),
            (0.575 * b_, h_ * 0.45, 4),
            (0.36 * b_, h_ * 0.36, 5),
        ]
    )
    # Kutter
    return o + Gr(
        f"translate({b_ * (0.3 if not hoch else 0.28):.0f} {himmel + 8})",
        P("M-50 -22H52L40 6H-38Z", "#a5140d", 4)
        + r(-24, -46, 34, 24, "#fff", 3, 3.6)
        + r(-17, -40, 9, 9, "#9fd6ee", 2, 2.4)
        + L("M24 -22V-62M24 -60L44 -26", 3.6)
        + P("M24 -62H8V-50H24Z", "#3aa01e", 2.8),
    )


@teil("meer", 1000, 590)
def _():
    return landschaft(1000, 590, 132, 260)


@teil("meer-hoch", 500, 760)
def _():
    return landschaft(500, 760, 128, 130, True)


@teil("paket", 100, 100)
def _():
    """Umschlag im Umschlag, als kleines Zeichen"""
    return (
        P("M8 92V48L50 20L92 48V92Z", "#a9c7d6", 4)
        + P("M20 70V34H80V70Z", "#d9f2cf", 4)
        + P("M31 62V16H69V62Z", "#fff", 4)
        + txt(50, 40, "GET", 17, "#a5140d")
        + P("M8 92V50L50 72L92 50V92Z", "#cfe3ee", 4)
    )


@teil("schule", 180, 110)
def _():
    return schule(90, 102, 1.1)


# ================= Einzelne Figuren =================
@figur("annette", -156, -236, 312, 258)
def _():
    return annette(0, 0, 1)


@figur("ada", -84, -236, 168, 246)
def _():
    return ada(0, 0, 1)


@figur("sven", -122, -208, 244, 216)
def _():
    return sven(0, 0, 1)


@figur("ruth", -130, -240, 260, 250)
def _():
    return ruth(0, 0, 1)


@figur("klaas", -112, -222, 190, 232)
def _():
    return klaas(0, 0, 1)


@figur("waldemar", -72, -250, 144, 256)
def _():
    return waldemar(0, 0, 1)


@figur("pichler", -116, -154, 244, 162)
def _():
    return pichler(0, 0, 1, nummer="Nr. 10")


@figur("dennis", -84, -230, 168, 240)
def _():
    return dennis(0, 0, 1)


@figur("pauline", -86, -208, 244, 218)
def _():
    return pauline(0, 0, 1, schall=True)


@figur("kurt", -104, -196, 208, 206)
def _():
    return kurt(0, 0, 1, kabel_=True, mund="grinst")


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

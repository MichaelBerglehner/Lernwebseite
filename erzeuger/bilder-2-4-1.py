"""Bilder für Modul 2.4.1 (Die Murmelbahn): Burgi, Mauritz, Konrad, Titelbilder und Szenen im Baubüro.

Aufruf im Ordner der Webseite: python3 erzeuger/bilder-2-4-1.py               alles
                               python3 erzeuger/bilder-2-4-1.py i241-3 buero  nur diese Bilder

Ergebnis:
  bilder/informatik/i241.svg, i241-1.svg …   Titelbilder der Kacheln
  bilder/murmelbahn/*.svg                    Szenen und Gegenstände
Die technischen Zeichnungen im selben Ordner macht zeichnungen-2-4-1.js.

Die Bausteine kommen aus bilder-1-9.py und den Dateien, die dort geladen werden. Kurze Namen von dort:
P Pfad, L Linie, ci Kreis, ell Ellipse, r Rechteck, txt Text, Gr Gruppe, an(x, y, k, …) an eine Stelle setzen.
Jedes Tier steht mit der Mitte seiner Füße auf dem Punkt (x, y), k ist der Maßstab.
holz(…) zeichnet Bauteile aus Holz. Es rechnet mit demselben Programm wie die Webseite (js/zeichnen).
"""

# ruff: noqa: F821 (viele Namen kommen erst beim Laden von bilder-1-9.py dazu)
import importlib.util
import json
import math
import subprocess
import sys
from pathlib import Path

_dazu241 = sys.argv[1:]
sys.argv = ["x", "nichts"]
_s = importlib.util.spec_from_file_location("bilder19", Path(__file__).with_name("bilder-1-9.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("__")})
sys.argv = ["x"] + _dazu241
nur = _dazu241
ORDNER = Path("bilder/murmelbahn")
TITEL, TEILE = {}, {}

titel = lambda name: merke(TITEL, name)
teil = lambda name, b=520, h=420: merke(TEILE, name, b, h)

GRUEN_, BLAU_, ROT_ = SCHULGRUEN, SCHULBLAU, SCHULROT  # die Farben aus dem Schullogo
HOLZ_H, HOLZ_M, HOLZ_D = "#ffe2a8", "#f0c98b", "#b9742c"


# ================= Burgi, die Baumeisterin =================
BIBER, BIBER_D, BIBER_H, LEDER = "#94502e", "#6a341b", "#d3996d", "#5b4a42"


def biberschwanz(w=0, k=1):
    """Flacher Schwanz mit Schuppenmuster, der Ansatz liegt im Ursprung"""
    b = P("M0 8C-12 -8 -27 -30 -24 -60C-20 -90 20 -90 24 -60C27 -30 12 -8 0 8Z", LEDER, 4.4)
    b += L("M-14 -26L17 -58M-20 -44L10 -76M-4 -12L21 -38M14 -26L-17 -58M20 -44L-10 -76M4 -12L-21 -38", 2, "#8d776b")
    return Gr(f"rotate({w}) scale({k})", b)


# Arme: Weg von der Schulter zur Pfote für die rechte Seite im Bild. Links wird gespiegelt.
ARME = {
    "ab": ((38, -88), (62, -72), (62, -50), (55, -36)),
    "huefte": ((36, -90), (68, -82), (70, -58), (45, -50)),
    "vor": ((36, -88), (56, -72), (44, -58), (22, -62)),
    "hoch": ((36, -90), (64, -92), (70, -116), (66, -138)),
    "zeigt": ((36, -90), (56, -84), (72, -96), (82, -114)),
    "haelt": ((36, -90), (54, -76), (62, -72), (68, -78)),
    "auf": ((36, -88), (56, -78), (66, -78), (78, -84)),
}


def biberarm(s, pose, haelt=""):
    (a, b), (c, d), (e, f), (g, h) = ARME[pose]
    arm = glied(f"M{s * a} {b}C{s * c} {d} {s * e} {f} {s * g} {h}", 14, BIBER, 7)
    return arm + Gr(f"translate({s * g} {h})", haelt + ci(0, 0, 9, BIBER_D, 3.6))


def helm_burgi(b="B"):
    t = P("M-45 -147C-46 -184 -28 -201 0 -201S46 -184 45 -147Q0 -160 -45 -147Z", "#fff", 4.4)
    t += P("M-45 -157Q0 -172 45 -157L45 -147Q0 -161 -45 -147Z", GRUEN_, 3)
    t += P("M-10 -200Q0 -206 10 -200L9 -190Q0 -195 -9 -190Z", "#e3e9ec", 3)
    t += P("M-55 -145Q0 -162 55 -145Q59 -136 50 -137Q0 -152 -50 -137Q-59 -136 -55 -145Z", "#fff", 4)
    return t + (txt(0, -169.500, b, 21) if b else "")


def burgi(
    x,
    y,
    k=1,
    arme=("huefte", "huefte"),
    haelt=("", ""),
    vorn="",
    blick=(0, 0),
    mund="froh",
    spiegel=False,
    kopf=0,
    hinten="",
    schwanz=64,
    buchstabe=None,
    stift=True,
):
    """Biberin Burgi. arme: links und rechts im Bild, siehe ARME. haelt: Zeichnung in der Pfote, Mitte im Ursprung"""
    b = hinten + Gr("translate(34 -16)", biberschwanz(schwanz, 1.02))
    b += P(
        "M-44 -6C-59 -40 -54 -86 -33 -104C-20 -114 20 -114 33 -104C54 -86 59 -40 44 -6C34 3 -34 3 -44 -6Z", BIBER, 4.4
    )
    # Latzhose
    b += P(
        "M-51 -56C-56 -34 -53 -16 -44 -6C-34 4 -8 4 0 -5C8 4 34 4 44 -6C53 -16 56 -34 51 -56Q0 -44 -51 -56Z", BLAU_, 4
    )
    b += "".join(L(f"M{s * 22} -88L{s * 30} -106", 11) + L(f"M{s * 22} -88L{s * 30} -106", 5, BLAU_) for s in (-1, 1))
    b += P("M-27 -92H27Q29 -70 33 -50Q0 -42 -33 -50Q-29 -70 -27 -92Z", BLAU_, 4)
    if stift:
        b += Gr(
            "translate(6 -72) rotate(9)", r(-3, -7, 6, 12, "#ffb02e", 1, 2.4) + P("M-3 -7L0 -13L3 -7Z", "#f7dcb4", 2)
        )
    b += P("M-14 -74H14V-60Q14 -54 8 -54H-8Q-14 -54 -14 -60Z", "#3d9ac0", 3)
    b += "".join(ci(s * 21, -87, 3.8, GOLD, 2.4) for s in (-1, 1)) + L("M0 -7V-26", 3)
    # Füße mit Schwimmhäuten
    for s in (-1, 1):
        b += P(
            f"M{s * 8} 3C{s * 6} -13 {s * 24} -17 {s * 40} -12C{s * 54} -8 {s * 60} 1 {s * 55} 5Q{s * 48} 2 {s * 42} 7Q{s * 34} 3 {s * 28} 8Q{s * 18} 4 {s * 8} 3Z",
            LEDER,
            3.8,
        )
        b += L(f"M{s * 26} -3L{s * 29} 4M{s * 38} -4L{s * 43} 3", 2.4)
    # Kopf
    t = "".join(ci(s * 46, -137, 10, BIBER, 4) + ci(s * 46, -137, 4.6, BIBER_D, 0) for s in (-1, 1))
    t += P("M-45 -120C-50 -152 -30 -172 0 -172S50 -152 45 -120C43 -95 24 -86 0 -86S-43 -95 -45 -120Z", BIBER, 4.4)
    t += P(
        "M0 -121C-20 -126 -38 -116 -36 -103C-34 -91 -14 -88 0 -88S34 -91 36 -103C38 -116 20 -126 0 -121Z", BIBER_H, 0
    )
    if mund == "offen":
        t += P("M-15 -108Q0 -104 15 -108Q16 -90 0 -88Q-16 -90 -15 -108Z", "#8c1f14", 3)
        t += P("M-8.500 -107V-96H0V-106ZM0 -106V-96H8.500V-107Z", "#ff9a2e", 2.6)
    else:
        t += P("M-9 -105V-90Q-9 -86 -5 -86H0V-105ZM0 -105V-86H5Q9 -86 9 -90V-105Z", "#ff9a2e", 2.8)
        t += L("M0 -113V-107M-17 -109Q-7 -101 0 -106Q7 -101 17 -109", 2.8)
    t += P("M-14 -125C-14 -134 14 -134 14 -125C13 -115 6 -111 0 -111S-13 -115 -14 -125Z", "#160b05", 0)
    t += P("M-7 -128Q-2 -131 3 -129", "none", 2.4, "#6d5a50")
    t += L("M-29 -110L-48 -114M-29 -104L-48 -102M29 -110L48 -114M29 -104L48 -102", 1.5)
    for s in (-1, 1):
        t += ci(s * 21, -133, 6.4, "#160b05", 0) + ci(s * 21 - 2 + blick[0], -135.500 + blick[1], 2.1, "#fff", 0)
    t += helm_burgi("B" if buchstabe is None else buchstabe)
    b += Gr(f"rotate({kopf} 0 -96)", t)
    b += "".join(biberarm(s, a, h) for s, a, h in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])))
    return an(x, y, k, b + vorn, spiegel)


# ================= Mauritz, der Maulwurf =================
SAMT, SAMT_H, ROSA_ = "#4d4c5c", "#6c6a80", "#f3a9a2"


def maulwurfhand(x, y, s=1, w=0, k=1):
    """Grabhand mit fünf Krallen, die Finger zeigen nach außen"""
    b = "".join(Gr(f"rotate({-46 + i * 23})", P("M-3.500 -19L0 -30L3.500 -19Z", "#fff7ea", 2.6)) for i in range(5))
    b += P("M-16 4C-20 -10 -12 -22 0 -22S20 -10 16 4C10 11 -10 11 -16 4Z", ROSA_, 3.6)
    b += L("M-7 -9V-18M0 -10V-20M7 -9V-18", 2.2, "#c46f69")
    return Gr(f"translate({x} {y}) rotate({w}) scale({s * k} {k})", b)


def maulwurf(x, y, k=1, haende=True, huegel=True, lampe=True, mund="froh", spiegel=False, vorn="", weste=True):
    """Mauritz schaut aus seinem Hügel. Er ist etwa 140 hoch"""
    b = ""
    b += P("M-40 -20C-50 -76 -38 -124 0 -126C38 -124 50 -76 40 -20Z", SAMT, 4.4)
    if weste:
        b += P("M-44 -20C-49 -42 -48 -56 -45 -68Q0 -52 45 -68C48 -56 49 -42 44 -20Z", "#ff9a2e", 3.8)
        b += P("M-47.500 -58Q0 -43 47.500 -58L48 -48Q0 -33 -48 -48Z", "#fff6a8", 2.6) + L("M0 -58V-20", 3)
    # Gesicht
    b += P("M0 -96C-16 -98 -27 -88 -25 -78C-23 -68 -10 -65 0 -65S23 -68 25 -78C27 -88 16 -98 0 -96Z", "#7f7c93", 0)
    b += L("M-24 -99Q-18 -94 -11 -98M11 -98Q18 -94 24 -99", 3.4)
    b += ell(0, -88, 12, 9, ROSA_, 3.4) + ell(-4, -87, 1.8, 2.6, "#8c3f3a", 0) + ell(4, -87, 1.8, 2.6, "#8c3f3a", 0)
    b += (
        P("M-11 -75Q0 -70 11 -75Q9 -64 0 -64T-11 -75Z", "#8c1f14", 2.8)
        if mund == "offen"
        else L("M-12 -76Q0 -67 12 -76", 3)
    )
    b += L("M-20 -82L-42 -87M-20 -77L-42 -76M20 -82L42 -87M20 -77L42 -76", 1.5)
    # gelber Helm mit Lampe
    b += P("M-37 -108C-37 -134 -20 -145 0 -145S37 -134 37 -108Q0 -120 -37 -108Z", GOLD, 4)
    b += P("M-45 -106Q0 -122 45 -106Q48 -99 40 -99Q0 -112 -40 -99Q-48 -99 -45 -106Z", GOLD, 3.6)
    if lampe:
        b += ci(0, -124, 10, "#3a454c", 3.4) + ci(0, -124, 5.6, "#fffbd1", 2.2)
    if huegel:
        b += P("M-92 2C-86 -20 -62 -22 -52 -34C-40 -46 -20 -38 0 -38S40 -46 52 -34C62 -22 86 -20 92 2Z", "#8a5a35", 4.4)
        b += "".join(
            ell(a, c, q, q * 0.7, "#6f4527", 0)
            for a, c, q in ((-58, -12, 5), (-24, -22, 4), (30, -14, 5), (62, -8, 4), (4, -8, 4))
        )
    if haende:
        b += maulwurfhand(-46, -40, 1, -24) + maulwurfhand(46, -40, -1, 24)
    return an(x, y, k, b + vorn, spiegel)


# ================= Konrad, der Kranich =================
def kranich(x, y, k=1, vorn="", bein=True, spiegel=False, schnabel=0, helm_=True):
    """Konrad schaut nach links und steht auf einem Bein. Er ist etwa 175 hoch, die Schnabelspitze liegt bei (-84, -146)"""
    G1, G2 = "#b7c2c9", "#8796a0"
    bn = "#4a555c"
    b = L("M12 -58L18 -30L10 0", 9) + L("M12 -58L18 -30L10 0", 4.2, bn)
    b += L("M10 0H-8M10 0L-4 -5M10 0H24", 6.5) + L("M10 0H-8M10 0L-4 -5M10 0H24", 2.6, bn)
    if bein:
        b += (
            L("M30 -58L44 -38L22 -30", 9) + L("M30 -58L44 -38L22 -30", 4.2, bn) + L("M22 -30L12 -26M22 -30L14 -36", 5.5)
        )
    # Schmuckfedern
    for i, (a, c, w) in enumerate(((78, -34, 26), (84, -48, 12), (80, -62, -4), (70, -26, 42))):
        b += Gr(
            f"translate({a - 22} {c - 22}) rotate({w})",
            P("M0 0C12 -8 34 -4 42 14C28 18 10 14 0 0Z", (G2, "#6c7b85", G2, "#6c7b85")[i], 3.4),
        )
    b += P(
        "M-28 -74C-34 -100 -8 -114 22 -108C54 -102 72 -82 76 -58C56 -48 38 -56 26 -50C2 -42 -22 -50 -28 -74Z", G1, 4.4
    )
    b += P("M6 -92C30 -98 56 -86 68 -62C46 -58 20 -62 6 -92Z", G2, 3.4) + L(
        "M24 -84Q42 -78 54 -66M16 -76Q32 -68 46 -64", 2.4
    )
    hals = "M-18 -90C-44 -104 -14 -128 -32 -146"
    b += L(hals, 21) + L(hals, 13, "#2f383e") + L("M-13 -94C-34 -106 -6 -126 -24 -144", 4.6, "#fff")
    kopf_ = ci(-32, -152, 15, "#2f383e", 4.2) + P("M-22 -156Q-17 -150 -19 -142Q-25 -139 -29 -147Z", "#fff", 0)
    kopf_ += P("M-45 -158L-86 -146L-44 -144Q-41 -150 -45 -158Z", "#e6cf9a", 3.6) + L("M-46 -151L-74 -147", 2)
    kopf_ += ci(-36, -154, 4.4, "#ffb02e", 0) + ci(-37, -154, 2.6, "#160b05", 0) + ci(-38, -155, 0.9, "#fff", 0)
    kopf_ += P("M-28 -166Q-17 -164 -17 -153Q-24 -152 -30 -158Z", "#d8342a", 2.6)
    if helm_:
        kopf_ += P("M-49 -163C-50 -182 -38 -188 -30 -188S-12 -180 -14 -160Q-30 -170 -49 -163Z", GOLD, 3.8)
        kopf_ += P("M-58 -161Q-34 -172 -12 -159Q-10 -154 -15 -155Q-34 -166 -56 -156Q-61 -156 -58 -161Z", GOLD, 3.4)
    b += Gr(f"rotate({schnabel} -30 -146)", kopf_ + vorn)
    return an(x, y, k, b, spiegel)


# ================= Gegenstände =================
def quader(B, H, T, *weg):
    """Klotz wie in inhalte/informatik/modul-2-4-1.js: Breite, Höhe, Tiefe, dann was herausgesägt wird"""
    return {"da": [["q", 0, B, 0, T, 0, H]], "weg": list(weg)}


stufe_r = lambda B, H, T, b, t: ["q", B - b, B, 0, T, H - t, H]
stufe_l = lambda B, H, T, b, t: ["q", 0, b, 0, T, H - t, H]
nut = lambda B, H, T, ab, b, t: ["q", ab, ab + b, 0, T, H - t, H]
nut_u = lambda B, H, T, ab, b, t: ["q", ab, ab + b, 0, T, 0, t]
loch = lambda B, H, T, ab, u, b, h: ["q", ab, ab + b, 0, T, u, u + h]
schraege_l = lambda B, H, T, b, t: ["v", [[0, H], [0, H - t], [b, H]], 0, T]
schraege_r = lambda B, H, T, b, t: ["v", [[B, H], [B, H - t], [B - b, H]], 0, T]
DACHKLOTZ = {"da": [["v", [[0, 0], [50, 0], [25, 40]], 0, 60]]}
_HOLZ = {}


def holz(koerper, x, y, k=1, blick="iso", dick=4, **o):
    """Bauteil aus Holz. (x, y) ist die vordere untere Ecke (bei iso und dim) oder die Ecke links unten, k Pixel je mm,
    dick die Strichbreite in Pixeln. Weitere Angaben wie bei BLATT.male, zum Beispiel farbe="ohne", verdeckt=True"""
    auftrag = json.dumps([koerper, {"blick": blick, "dick": round(dick / k, 3), **o}])
    if auftrag not in _HOLZ:
        js = (
            "const B=require(process.argv[1]+'js/zeichnen/blatt.js');const [k,o]=JSON.parse(process.argv[2]);"
            "const Z=B.zeichnung();B.male(Z,k,o);process.stdout.write(Z.inhalt())"
        )
        _HOLZ[auftrag] = subprocess.run(
            ["node", "-e", js, SEITE, auftrag], capture_output=True, text=True, check=True
        ).stdout
    return Gr(f"translate({x} {y}) scale({k})", _HOLZ[auftrag])


def murmel(x, y, q=12, farbe="#e8483b"):
    """Glasmurmel mit Schweif und Glanz"""
    b = (
        ci(0, 0, 12, farbe, 3.6)
        + P("M-9 5Q-2 -8 9 -5Q5 6 -9 5Z", "#ffd21f", 0)
        + P("M-6 -7Q-2 -10 3 -9", "none", 3, "#fff")
    )
    return Gr(f"translate({x} {y}) scale({q / 12:.3f})", b)


def riesenstift():
    """Bleistift, Mitte im Ursprung, Spitze rechts"""
    b = P("M-26 -4.500H16L30 0L16 4.500H-26Z", "#ffb02e", 2) + L("M-26 0H16", 1.2, "#d98a10")
    b += P("M16 -4.500L30 0L16 4.500Z", "#f7dcb4", 2) + P("M25 -1.700L30 0L25 1.700Z", "#111", 0.6)
    return b + r(-38, -4.5, 7, 9, "#f28ba8", 2, 2) + r(-32, -4.5, 6, 9, "#c3ccd1", 0, 2)


def saege():
    """Handsäge, die Pfote greift im Ursprung an, das Blatt zeigt nach rechts"""
    b = P("M8 -12L92 -5V7L8 16Z", "#dfe5e8", 3.4)
    b += P(
        "M8 16"
        + "".join(
            f"L{8 + i * 7 + 3.5:.1f} {22 - i * 0.75:.1f}L{8 + i * 7 + 7} {16 - (i + 1) * 0.75:.1f}" for i in range(12)
        )
        + "L92 7Z",
        "#dfe5e8",
        2.6,
    )
    b += P("M-20 -16C-8 -20 6 -18 12 -14V18C4 22 -10 22 -20 16C-26 6 -26 -8 -20 -16Z", ROT_, 3.8)
    return b + P("M-13 -7C-8 -10 0 -10 3 -8V9C-2 12 -9 11 -13 8C-16 4 -16 -3 -13 -7Z", "#fff", 3)


def schluessel(x, y, k=1, w=0):
    """Goldener Schlüssel, der Ring liegt im Ursprung, der Bart rechts"""
    b = P("M12 -5.500H78V18H69V9H62V15H53V5.500H12Z", GOLD, 3.8)
    b += P("M-22 -10L-10 -22H10L22 -10V10L10 22H-10L-22 10Z", GOLD, 4) + P("M-11 -9H11V9H-11Z", "#fff", 3.4)
    b += L("M-15 -9L-8 -16M20 -1H48", 3, "#fff3b0")
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b)


def truhe(x, y, k=1, offen=True):
    """Alte Truhe, voller Pläne"""
    b = ""
    if offen:
        b += P("M-66 -62L-58 -112Q0 -128 58 -112L66 -62Z", "#7a4a21", 4.4) + P(
            "M-56 -66L-50 -104Q0 -116 50 -104L56 -66Z", "#5b3517", 3
        )
        for a, w, c in ((-34, -16, "#f3dfae"), (-10, -5, "#fbeec8"), (14, 8, "#f3dfae"), (37, 18, "#fbeec8")):
            b += Gr(
                f"translate({a} -56) rotate({w})",
                r(-9, -46, 18, 56, c, 3, 3) + ell(0, -46, 9, 4.5, "#fff8e2", 2.8) + L("M-9 -24H9", 4, ROT_),
            )
    b += P("M-68 -62H68V-4Q68 2 62 2H-62Q-68 2 -68 -4Z", "#a8642c", 4.6) + L("M-68 -40H68M-68 -18H68", 2.6, "#7a4a21")
    b += "".join(r(a - 7, -62, 14, 64, GOLD, 0, 3.4) for a in (-46, 46)) + r(-13, -62, 26, 28, GOLD, 3, 3.4)
    return an(x, y, k, b + ci(0, -50, 4, "#111", 0) + P("M-2.500 -49L-4 -39H4L2.500 -49Z", "#111", 0))


def pfotenpaar(weit, y):
    """Burgis Pfoten, wenn sie etwas vor dem Bauch hält"""
    return "".join(ci(s * weit, y, 9, BIBER_D, 3.6) for s in (-1, 1))


# ================= Titelbilder =================
WIESE_, HIMMEL_ = "#a9d977", "#cfeefc"


def schiene(d, dick=15, farbe=HOLZ_M):
    """Rinne, in der die Murmel rollt"""
    return L(d, dick) + L(d, dick - 7, farbe)


def pfosten(*P_, y=236):
    """Holzpfosten: (x, oben) oder (x, oben, unten)"""
    return "".join(r(a - 5, o, 10, (u[0] if u else y) - o, "#c98a4b", 1, 3.4) for a, o, *u in P_)


def karopapier(b=390, h=251, w=20, farbe="#fffdf4", linie="#cfe3ea", x0=0, y0=0):
    o = r(-10, -10, b + 20, h + 20, farbe, 0, 0)
    d = "".join(f"M{x} -5V{h + 5}" for x in range(x0, b + 1, w)) + "".join(
        f"M-5 {y}H{b + 5}" for y in range(y0, h + 1, w)
    )
    return o + L(d, 1.6, linie)


def dreieckspapier(b=390, h=251, a=26, farbe="#f3fafc", linie="#bcdbe6", mx=195, my=236):
    """Papier mit isometrischem Raster. (mx, my) ist ein Gitterpunkt"""
    o = r(-10, -10, b + 20, h + 20, farbe, 0, 0)
    dx = a * math.cos(math.pi / 6)
    d = "".join(f"M{mx + i * dx:.1f} -5V{h + 5}" for i in range(-12, 13))
    n = int(b / dx) + 2
    for i in range(-30, 31):
        y = my + i * a
        d += f"M{mx - n * dx:.1f} {y + n * a / 2:.1f}L{mx + n * dx:.1f} {y - n * a / 2:.1f}"
        d += f"M{mx - n * dx:.1f} {y - n * a / 2:.1f}L{mx + n * dx:.1f} {y + n * a / 2:.1f}"
    return o + L(d, 1.6, linie)


@titel("i241")
def _():
    # Oben steht der Titel, unten links der Name der Geschichte. Deshalb schaut Burgi nur halb ins Bild.
    b = himmel(HIMMEL_, WIESE_, 206)
    b += pfosten((22, 128), (192, 154), (40, 206), (206, 186), y=262)
    b += schiene("M18 130L186 154") + schiene("M212 184L36 208")
    b += murmel(110, 129, 13) + murmel(150, 178, 13, BLAU_) + L("M72 118q9 -6 17 1M186 167q-6 -7 -15 -3", 3)
    return b + burgi(
        312,
        324,
        1.05,
        ("hoch", "huefte"),
        (Gr("translate(2 2) rotate(-74) scale(1.5)", riesenstift()), ""),
        mund="offen",
    )


def plan_vorn(b=100, h=58, inhalt=""):
    """Burgis Plan vor dem Bauch"""
    p = P(
        f"M{-b / 2} -28Q{-b / 4} -34 0 -28T{b / 2} -28V{h - 28}Q{b / 4} {h - 22} 0 {h - 28}T{-b / 2} {h - 28}Z",
        "#dff0f7",
        3.8,
    )
    p += inhalt or holz(quader(60, 40, 40, stufe_l(60, 40, 40, 20, 20)), 2, 26, 0.6, farbe="ohne", dick=2.4)
    return Gr("translate(0 -42)", p) + pfotenpaar(b / 2, -46)


@titel("i241-1")
def _():
    b = himmel("#fbe8c6", WIESE_, 196)
    # Karl erklärt mit vielen Worten. Oben links ist Platz für den Titel der Kachel.
    b += sprechblase(104, 76, 84, 58, "", (4, 20))
    b += L("M116 94q5 -7 10 0t10 0 10 0M116 110q5 -7 10 0t10 0 10 0 10 0", 3.4) + murmel(170, 92, 9)
    b += karl_steht(54, 240, 0.7, "zeigt")
    # Der Kleiderschrank
    s = r(-46, -148, 92, 142, HOLZ_M, 4, 4.6) + r(-53, -158, 106, 14, "#c98a4b", 3, 4.2) + L("M0 -144V-6", 3.6)
    s += "".join(r(a, -134, 32, 52, "#e2b06c", 2, 3) + r(a, -72, 32, 56, "#e2b06c", 2, 3) for a in (-39, 7))
    s += (
        ci(-6, -76, 3.6, GOLD, 2.4)
        + ci(6, -76, 3.6, GOLD, 2.4)
        + r(-40, -6, 12, 8, "#7a4a21", 1, 3)
        + r(28, -6, 12, 8, "#7a4a21", 1, 3)
    )
    b += Gr("translate(236 236) scale(.86)", s) + murmel(224, 90, 10, "#1d7ca1") + txt(250, 92, "?", 23)
    return b + burgi(332, 240, 0.92, ("zeigt", "huefte"), mund="offen")


@titel("i241-2")
def _():
    b = buehne18("#e3f1f6", "#d9a66c", 206)
    # Zeichenbrett, von vorne gesehen. Rechts oben hat jemand abgebissen.
    o = P(
        "M18 26H226Q230 34 238 32Q238 42 248 42Q246 52 256 54V214Q256 220 250 220H18Q12 220 12 214V32Q12 26 18 26Z",
        "#d59a5c",
        5,
    )
    o += (
        r(38, 42, 176, 158, "#fff", 2, 3.6)
        + r(34, 32, 184, 18, "#c3ccd1", 4, 3.8)
        + ci(52, 41, 3.4, "#5a666c", 0)
        + ci(200, 41, 3.4, "#5a666c", 0)
    )
    o += L("M60 166V80H128V110H160V166", 3.4, BLAU_) + L("M60 166H160", 3.4, BLAU_)
    o += r(6, 166, 256, 19, "#e9eef0", 4, 4.2) + "".join(
        L(f"M{x} 166v{8 if i % 5 else 12}", 2) for i, x in enumerate(range(22, 250, 9))
    )
    o += P("M160 166V92L234 166Z", "#a9d9ea", 4, e='fill-opacity=".72"') + P(
        "M172 154V121L205 154Z", "#fff", 3, e='fill-opacity=".7"'
    )
    o += "".join(P(d, "#d59a5c", 2.6) for d in ("M262 60l7 5 -8 3Z", "M270 40l8 1 -5 6Z", "M252 24l8 -2 -2 7Z"))
    b += Gr("translate(2 48) scale(.86)", o)
    return b + burgi(
        322, 238, 1.0, ("auf", "huefte"), (Gr("translate(-6 4) rotate(-128) scale(1.45)", riesenstift()), "")
    )


@titel("i241-3")
def _():
    b = himmel(HIMMEL_, WIESE_, 206) + wolke(330, 34, 0.4)
    # Der Wegweiser hat genau die Form aus der Stunde: Der Pfosten steckt im Durchbruch
    b += r(48, 60, 15, 166, "#b9773f", 2, 4.4) + P("M34 228Q56 214 80 228Z", "#8a5a35", 3.6)
    b += (
        P("M30 78H184L232 122L184 166H30Z", HOLZ_M, 5)
        + r(45, 95, 21, 54, HIMMEL_, 1, 3.8)
        + r(48, 95, 15, 54, "#b9773f", 0, 3)
    )
    b += txt(133, 115, "MURMEL-", 22) + txt(133, 142, "BAHN", 22)
    b += L("M30 174V190M232 174V190M30 182H232", 2.8, BLAU_) + P("M30 182l11 -5v10ZM232 182l-11 -5v10Z", BLAU_, 0)
    b += r(118, 171, 36, 22, HIMMEL_, 2, 0) + txt(136, 189, "90", 20, BLAU_)
    # Verirrte Ameisen und eine Murmel
    for i, x in enumerate((96, 126, 166)):
        a = ell(0, 0, 7, 5, "#3a2a22", 0) + ell(-10, -2, 5, 4.5, "#3a2a22", 0) + ell(11, 0, 8, 6, "#3a2a22", 0)
        a += L("M-3 4l-4 8M2 4v8M6 4l5 8M-13 -6l-5 -7M-10 -6l-1 -8", 2.4, "#3a2a22")
        b += Gr(f"translate({x + 8} {232 - i * 3}) scale({-1 if i == 1 else 1} 1)", a)
    b += murmel(228, 230, 11) + txt(249, 220, "?", 22)
    return b + karl_steht(326, 241, 0.94, "karte")


@titel("i241-4")
def _():
    b = r(-10, -10, 410, 270, "#e8f3e0", 0, 0) + r(-10, 234, 410, 30, "#c98a4b", 0, 4)
    K = (60, 40, 40)
    n = [
        (40, quader(*K, stufe_l(*K, 28, 20))),
        (135, quader(*K, nut(*K, 20, 20, 15))),
        (230, quader(*K, loch(*K, 16, 7, 28, 26))),
        (325, quader(*K, schraege_l(*K, 42, 18))),
    ]
    for x, k in n:
        b += holz(k, x, 234, 0.98, dick=4)
    b += murmel(145, 177, 10)
    b += karl_steht(35, 206, 0.36, "zeigt")
    b += Gr("translate(255 204)", specht_kopf(0.52))
    return b + susi(330, 189, 0.4, -42)


def specht_kopf(k=1):
    """Tonis Kopf, wie er aus einem Loch schaut. Die Mitte liegt im Ursprung, der Schnabel zeigt nach rechts"""
    F = "#f4efe2"
    b = P("M-24 20C-34 -4 -24 -26 0 -26C24 -26 32 -8 26 12C22 26 -18 32 -24 20Z", F, 6)
    b += P("M-24 6C-28 -12 -16 -25 0 -25C14 -25 22 -18 25 -8C8 -16 -12 -12 -24 6Z", "#e2362c", 0) + P(
        "M-20 22Q4 14 24 16Q14 30 -6 28Z", "#11181b", 0
    )
    b += P("M22 -8L66 -2L24 10Z", "#aab4ba", 5) + L("M26 2L56 -1", 3)
    return Gr(f"scale({k})", b + ci(6, -4, 10, "#fff", 4.6) + ci(9, -4, 5, "#160b05", 0) + ci(10.5, -6, 1.8, "#fff", 0))


def susi(x, y, k=1, w=0, spiegel=False):
    return tier("seite-schnecke", x, y, k * 1.7, spiegel=spiegel, w=w)


@titel("i241-5")
def _():
    b = (
        r(-10, -10, 410, 160, HIMMEL_, 0, 0)
        + r(-10, 140, 410, 130, "#8a5a35", 0, 0)
        + P("M-6 138H396V152Q360 158 320 151T240 153 160 151 80 154 -6 150Z", WIESE_, 4.4)
    )
    b += "".join(
        ell(x, y, q, q * 0.7, "#6f4527", 0)
        for x, y, q in ((30, 184, 8), (62, 226, 6), (16, 238, 5), (374, 176, 6), (366, 232, 7), (100, 176, 5))
    )
    b += wolke(344, 92, 0.42)
    # Mauritz in seiner Höhle
    b += P("M118 262C112 210 130 168 190 164H290C348 168 362 210 356 262Z", "#5b3a22", 5)
    b += maulwurf(206, 286, 0.86, haende=False, huegel=False)
    b += P("M262 196H338V240H262Z", "#fff", 3.8) + L("M272 230V206H286V216H300V206H328V230Z", 3.6, BLAU_)
    b += maulwurfhand(256, 234, 1, 74, 0.7)
    # Dosentelefon mit Schnur
    dose = lambda x, y, w: Gr(
        f"translate({x} {y}) rotate({w})",
        r(-12, -10, 24, 21, "#c3ccd1", 3, 3.6) + L("M-12 -4H12M-12 5H12", 2.2, "#7c8a92"),
    )
    b += L("M88 108Q124 122 112 150T158 208", 3, "#fff")
    b += karl_steht(52, 146, 0.48, "zeigt") + Gr("translate(82 100) scale(.9)", dose(0, 0, 60))
    b += dose(162, 212, 20) + maulwurfhand(163, 226, -1, -70, 0.58)
    return b + sprechblase(
        108, 76, 104, 42, L("M122 92q5 -7 10 0t10 0 10 0 10 0 10 0M122 107q5 -7 10 0t10 0 10 0", 3.2), (2, 10)
    )


@titel("i241-6")
def _():
    b = himmel(HIMMEL_, "#e0c48f", 204) + wolke(60, 40, 0.44) + wolke(300, 30, 0.3)
    # Der Murmelturm bekommt sein Dach
    b += holz(quader(44, 40, 44), 212, 234, 1, dick=4.2)
    b += holz({"da": [["v", [[-4, 0], [48, 0], [22, 34]], -4, 48]]}, 212, 172, 1, dick=4.2)
    b += L("M212 74L234 124M212 74L188 102", 3)
    b += holz({"da": [["s", [[0, 0], [54, 0], [54, 54], [0, 54]], 0, [27, 27, 66]]]}, 72, 236, 1.05, dick=4.2)
    b += murmel(142, 234, 10)
    return b + kranich(309, 240, 1.14, vorn=ci(-85, -146, 5, "#c3ccd1", 3))


@titel("i241-7")
def _():
    b = dreieckspapier(mx=150, my=222)
    k = quader(60, 30, 40)
    b += L("M20 222H282", 3, "#7b8a92")
    b += holz(k, 150, 222, 1.8, farbe="seiten", dick=5)
    b += murmel(166, 90, 13) + L("M122 102q8 -9 20 -9", 3)
    b += L("M209 222A59 59 0 0 0 201.100 192.500M91 222A59 59 0 0 1 98.900 192.500", 4, "#1d62c9")
    b += txt(242, 212, "30°", 24, "#1d62c9") + txt(58, 212, "30°", 24, "#1d62c9")
    return b + burgi(334, 240, 0.86, ("zeigt", "huefte"), mund="offen")


@titel("i241-8")
def _():
    b = (
        r(-10, -10, 410, 270, "#dff0f7", 0, 0)
        + boden(206, "#d9a66c")
        + L("M-5 224H395M-5 242H395M60 206v18M200 224v18M300 206v18M120 242v14", 2.6, "#b9834b")
    )
    K = (70, 40, 50)
    b += holz(quader(*K, stufe_r(*K, 20, 20), nut(*K, 15, 20, 10)), 92, 232, 1.62, dick=4.8)
    b += murmel(104, 124, 13) + L("M66 102q6 9 16 12M60 118q8 4 13 4", 3)
    b += Gr(
        "translate(212 88) scale(.92)",
        r(-4, 0, 8, 62, "#b9773f", 1, 3.4) + P("M-30 -14H22L36 2L22 18H-30Z", "#ffe14d", 4) + txt(-2, 9, "?", 24),
    )
    return b + burgi(300, 240, 0.98, ("huefte", "hoch"), ("", Gr("translate(0 0) rotate(-92)", saege())), mund="offen")


@titel("i241-9")
def _():
    b = r(-10, -10, 410, 270, "#f3dcc2", 0, 0) + boden(216, "#c98a4b")
    # Plakat zur Eröffnung
    p = r(0, 0, 242, 178, "#fff", 3, 4.6) + r(10, 10, 222, 126, HIMMEL_, 0, 3) + P("M10 96H232V136H10Z", "#6fb8ec", 3)
    p += L("M20 116q7 -6 14 0t14 0M186 122q7 -6 14 0t14 0M136 126q6 -5 12 0t12 0", 3, "#fff")
    K = (80, 40, 50)
    p += holz(quader(*K, nut_u(*K, 22, 36, 26)), 82, 124, 1.16, blick="dim", dick=4.4)
    p += murmel(128, 53, 10) + L("M104 60q6 -4 10 -3", 2.6) + txt(121, 164, "ERÖFFNUNG!", 25, ROT_)
    b += Gr("translate(136 62) rotate(1.500 121 88)", p) + ci(150, 70, 5, ROT_, 3) + ci(368, 76, 5, ROT_, 3)
    return b + karl_steht(62, 241, 0.7, "zeigt")


def blase_ansicht(x, y, was, spitze):
    """Gedankenblase mit einer Ansicht des Klotzes. spitze: kleine Kreise zum Kopf"""
    K = (60, 40, 40)
    m = {"va": (0, 0, 34), "sa": (40, 0, 26), "ds": (0, 0, 34)}[was]
    b = ell(x, y, 42, 32, "#fff", 4)
    b += holz(
        quader(*K, stufe_l(*K, 20, 20)),
        x - (23 if was != "sa" else -15.5),
        y + 15.5,
        0.76,
        blick=was,
        farbe="seiten",
        dick=3.2,
    )
    return b + "".join(ci(a, c, q, "#fff", 3) for a, c, q in spitze)


@titel("i241-10")
def _():
    b = himmel("#fdf0cf", WIESE_, 186)
    K = (60, 40, 40)
    b += holz(quader(*K, stufe_l(*K, 20, 20)), 194, 232, 1.06, farbe="seiten", dick=4.6)
    b += susi(72, 238, 0.66) + karl_steht(346, 241, 0.62)
    b += taube(204, 142, 0.38, ("hoch", "hoch"), blick=(0, 3), tasche_=False)
    b += blase_ansicht(58, 150, "sa", ((94, 176, 4.5), (102, 188, 3.2)))
    b += blase_ansicht(348, 104, "va", ((346, 138, 4),))
    return b + blase_ansicht(264, 118, "ds", ())


@titel("i241-11")
def _():
    b = r(-10, -10, 410, 270, "#dff0f7", 0, 0)
    K = (60, 45, 40)
    k = quader(*K, stufe_l(*K, 40, 15), stufe_l(*K, 20, 30))
    # Blatt mit Dreitafelbild. Unten rechts fehlt ein Bissen.
    b += P("M14 72H250V204Q241 204 239 213Q229 211 227 220Q216 219 214 229Q205 230 205 241H14Z", "#fff", 4.6)
    m, n, f = 134, 154, 1.32
    b += L(f"M28 {n}H236M{m} 82V232M{m} {n}L{m + 72} {n + 72}", 2.6, "#5a666c")
    b += holz(k, m - 11 - 60 * f, n - 10, f, blick="va", farbe="seiten", dick=4.4)
    b += holz(k, m + 11 + 40 * f, n - 10, f, blick="sa", farbe="seiten", dick=4.4)
    b += holz(k, m - 11 - 60 * f, n + 10 + 40 * f, f, blick="ds", farbe="seiten", dick=4.4)
    b += "".join(P(d, "#fff", 2.6) for d in ("M248 220l9 -2 -3 9Z", "M226 234l8 3 -7 6Z", "M260 206l7 4 -8 4Z"))
    zettel = Gr(
        "translate(0 -92) rotate(8)",
        P("M-14 -9H16L12 -2L17 4L11 12H-12L-15 4Z", "#fff", 3) + L("M-7 -2H7M-7 5H4", 2.2, "#8b969b"),
    )
    return b + burgi(324, 240, 1.0, ("huefte", "huefte"), vorn=zettel)


@titel("i241-12")
def _():
    b = r(-10, -10, 410, 270, "#3a4a63", 0, 0) + "".join(
        ci(x, y, q, "#fff6d0", 0)
        for x, y, q in (
            (30, 30, 2.4),
            (90, 60, 1.8),
            (150, 24, 2.2),
            (240, 40, 2),
            (300, 22, 2.6),
            (364, 64, 2.2),
            (344, 120, 1.8),
        )
    )
    b += boden(196, "#6b8f4a")
    # Lichtkegel der Stirnlampe
    b += P("M92 132L212 120V208L96 148Z", "#fff6a8", 0, e='opacity=".42"')
    K = (60, 40, 40)
    k = quader(*K, nut(*K, 20, 20, 15), ["q", 0, 60, 12, 28, 6, 20])
    b += holz(k, 256, 234, 1.76, verdeckt=True, dick=4.8)
    b += murmel(290, 113, 13)
    return b + maulwurf(92, 240, 0.86)


@titel("i241-13")
def _():
    b = r(-10, -10, 410, 270, "#e9d3b0", 0, 0) + L(
        "M-5 60H395M-5 120H395M70 -5V60M210 -5V60M330 -5V60M20 60V120M150 60V120M290 60V120M80 120V180M230 120V180M350 120V180",
        2.6,
        "#cdb084",
    )
    b += boden(180, "#a8642c") + L("M-5 204H395M-5 228H395", 2.6, "#7a4a21")
    b += goldrahmen(166, 86, 62, 62, r(0, 0, 62, 62, "#cfe0dc", 0, 0) + walburga(31, 96, 0.41), 9, "")
    b += truhe(76, 241, 0.98)
    plan = P("M-58 -30L50 -34L58 38L-50 42Z", "#f3dfae", 4) + P("M50 -34l3 12l-14 -11Z", "#dcc07e", 3)
    K = (60, 40, 40)
    t = quader(*K, stufe_l(*K, 20, 20))
    plan += (
        L("M-44 3H44M0 -26V34", 1.8, "#8a7a5c")
        + holz(t, -38, -3, 0.5, blick="va", farbe="ohne", dick=2.8)
        + holz(t, 26, -3, 0.5, blick="sa", farbe="ohne", dick=2.8)
        + holz(t, -38, 30, 0.5, blick="ds", farbe="ohne", dick=2.8)
    )
    return b + burgi(
        312, 241, 0.88, ("vor", "vor"), vorn=Gr("translate(0 -46)", plan) + pfotenpaar(56, -44), mund="offen"
    )


def walburga(x, y, k=1):
    """Uroma Walburga auf dem alten Bild: Burgi mit Haube und Brille"""
    b = burgi(0, 0, 1, stift=False).replace(BIBER_D, "#5f5650").replace(BIBER, "#93857b").replace(BIBER_H, "#d3c8bd")
    b += "".join(ci(s * 21, -133, 13, "none", 3.6) for s in (-1, 1)) + L("M-8 -134Q0 -139 8 -134", 3.6)
    b += P(
        "M-52 -138C-60 -190 -30 -214 0 -214S60 -190 52 -138Q44 -152 34 -146Q24 -158 12 -150Q0 -162 -12 -150Q-24 -158 -34 -146Q-44 -152 -52 -138Z",
        "#fff",
        4.4,
    )
    b += P("M-50 -160Q0 -186 50 -160", "none", 5, "#a5140d")
    return an(x, y, k, b)


@titel("i241-14")
def _():
    b = himmel(HIMMEL_, WIESE_, 206) + wolke(366, 30, 0.36)
    # Zieltor mit Glocke
    g = pfosten((30, 54), (150, 54), y=232) + P("M14 58L90 14L166 58L160 68L90 30L20 68Z", ROT_, 5)
    g += L("M90 34V56", 5) + P("M70 82Q73 54 90 54T110 82L118 92H62Z", GOLD, 5) + ci(90, 99, 6.5, "#7a4a21", 4)
    b += Gr("translate(2 88) scale(.63)", g) + murmel(58, 226, 10)
    b += konfetti(18, 126, 78, 250, 130, 7)
    # Schlüssel mit Anhänger
    ring = 'cx="150" cy="138" rx="14" ry="19" transform="rotate(38 150 138)"'
    b += Gr("translate(166 118) rotate(24)", schluessel(0, 0, 0.94))
    b += f'<ellipse {ring} fill="none" stroke="#111" stroke-width="9"/><ellipse {ring} fill="none" stroke="#c3ccd1" stroke-width="4"/>'
    b += Gr(
        "translate(140 152) rotate(10)",
        P("M-34 6L0 -12L34 6V62H14V46H-14V62H-34Z", HOLZ_M, 4.6) + r(-6, 0, 12, 12, HIMMEL_, 1, 3.4),
    )
    b += Gr("rotate(38 150 138)", L("M150 119Q164 122 164 138", 9) + L("M150 119Q164 122 164 138", 4, "#c3ccd1"))
    return b + burgi(322, 241, 0.88, ("zeigt", "huefte"), mund="offen")


# ================= Szenen und Gegenstände in den Stunden =================
@teil("buero")
def _():
    b = r(-10, -10, 540, 332, "#fbe8c6", 0, 0) + boden(318, "#d9a66c", 520, 420)
    b += L("M-5 346H525M-5 380H525M110 318v28M330 318v28M220 346v34M440 346v34M70 380v44M380 380v44", 3, "#b9834b")
    # Fenster: die Museumsinsel an der Isar
    f = r(0, 0, 190, 142, HIMMEL_, 0, 0) + wolke(52, 34, 0.42) + deutsches_museum(104, 104, 0.74)
    f += (
        P("M-5 104H195V150H-5Z", "#7cc04b", 3.4)
        + P("M-5 118Q48 108 96 118T195 116V150H-5Z", "#4fa8ef", 3.4)
        + L("M24 132q8 -6 16 0t16 0M112 130q8 -6 16 0t16 0", 3, "#fff")
    )
    b += r(28, 30, 206, 158, "#fff", 4, 5) + Gr(
        "translate(36 38)",
        '<clipPath id="bf"><rect width="190" height="142"/></clipPath><g clip-path="url(#bf)">'
        + f
        + "</g>"
        + r(0, 0, 190, 142, "none", 0, 3.6),
    )
    b += L("M131 38V180", 9) + L("M131 38V180", 3.4, "#fff") + r(20, 186, 222, 13, "#c98a4b", 3, 4.4)
    # Schild und Regal mit Plänen
    b += L("M296 14V30M444 14V30", 4) + r(272, 28, 196, 44, HOLZ_M, 6, 4.6) + txt(370, 59, "BAUBÜRO", 27)
    b += r(262, 148, 232, 13, "#c98a4b", 2, 4.2) + L("M282 161v16M474 161v16", 5)
    for i, (x, c) in enumerate(((286, ROT_), (318, BLAU_), (350, GRUEN_))):
        b += (
            r(x - 13, 98 + i % 2 * 6, 26, 50 - i % 2 * 6, "#fff", 3, 3.6)
            + ell(x, 98 + i % 2 * 6, 13, 6, "#fff", 3.4)
            + r(x - 13, 118, 26, 9, c, 0, 2.8)
        )
    b += holz(quader(44, 26, 26, stufe_l(44, 26, 26, 16, 12)), 404, 148, 1, dick=3.6) + murmel(462, 137, 11)
    # Karl redet mit Händen und Füßen
    b += karl_steht(122, 406, 1.12, "zeigt")
    b += sprechblase(
        210, 206, 106, 54, L("M222 226q5 -7 10 0t10 0 10 0M222 243q5 -7 10 0t10 0", 3.4) + murmel(292, 233, 11), (4, 14)
    )
    return b + burgi(384, 408, 1.12, ("vor", "vor"), vorn=plan_vorn(108, 62))


def faust(b, x, y, w=0, k=1, s=1):
    """Burgis Pfote, die etwas hält. b liegt zwischen Daumen und Fingern"""
    h = P("M-26 -12C-18 -30 16 -32 30 -14C40 2 34 26 14 30C-8 34 -30 22 -30 4Z", BIBER_D, 4.6)
    f = "".join(
        P(
            f"M{-22 + i * 15} -16C{-26 + i * 15} -32 {-8 + i * 15} -36 {-6 + i * 15} -18C{-5 + i * 15} -4 {-18 + i * 15} -2 {-22 + i * 15} -16Z",
            "#7a4226",
            3.8,
        )
        for i in range(3)
    )
    return Gr(f"translate({x} {y}) rotate({w}) scale({k * s} {k})", h + b + f)


@teil("stift")
def _():
    feld = lambda n, y, c, innen: (
        f'<clipPath id="st{n}"><rect x="6" y="{y}" width="508" height="196" rx="14"/></clipPath><g clip-path="url(#st{n})">'
        + r(6, y, 508, 196, c, 14, 0)
        + innen
        + "</g>"
        + r(6, y, 508, 196, "none", 14, 4)
    )
    # Oben: weit hinten angefasst, lange dünne Linie
    b = L("M36 160H300", 2.6, "#3a454c")
    b += glied("M500 236C486 178 462 128 434 104", 34, BIBER)
    b += Gr("translate(300 160) rotate(-24)", Gr("translate(74 0) rotate(180) scale(2.45)", riesenstift()))
    b += faust("", 432, 100, -24, 0.94)
    b += txt(150, 58, "LANG UND DÜNN", 24, BLAU_) + pfeil(150, 92, 56, 92, BLAU_, 5) + pfeil(150, 92, 244, 92, BLAU_, 5)
    # Unten: weit vorne angefasst, kurze kräftige Striche
    u = L("M52 376L92 336M98 376L138 336M144 376L184 336M190 376L230 336", 9)
    u += glied("M470 422C450 382 410 346 360 330", 34, BIBER)
    u += Gr("translate(262 376) rotate(-52)", Gr("translate(74 0) rotate(180) scale(2.45)", riesenstift()))
    u += faust("", 312, 320, -40, 0.94) + txt(162, 274, "KURZ UND KRÄFTIG", 24, ROT_)
    return feld(1, 6, "#e3f1f6", b) + feld(2, 218, "#fdf0cf", u)


@teil("brett", 640, 400)
def _():
    b = r(-10, -10, 660, 420, "#eef4f6", 0, 0) + r(18, 12, 444, 378, "#d59a5c", 12, 5) + L("M30 384H450", 3, "#b9773f")
    b += r(74, 44, 332, 262, "#fff", 0, 3.4)
    b += (
        r(60, 26, 360, 34, "#c3ccd1", 7, 4.6)
        + L("M76 43H404", 3, "#8b969b")
        + "".join(ci(x, 43, 6, "#5a666c", 3) for x in (92, 240, 388))
    )
    # Zeichnung
    b += L("M104 262V150H206V262", 5) + L("M206 112V262M92 150H226", 2, "#7b8a92")
    b += r(26, 262, 428, 36, "#f4f7f8", 5, 4.6) + "".join(
        L(f"M{x} 262v{9 if i % 5 else 15}", 2) for i, x in enumerate(range(46, 440, 10))
    )
    b += r(20, 254, 26, 52, BLAU_, 5, 4.2) + r(434, 254, 26, 52, BLAU_, 5, 4.2)
    # Geodreieck, steht mit einer kurzen Seite auf der Schiene
    g = P("M0 0V-132L132 0Z", "#a9d9ea", 4.4, e='fill-opacity=".78"')
    for i in range(1, 14):
        q = i * 132 / 14
        l = 11 if i == 7 else 6
        g += L(f"M{q:.1f} {q - 132:.1f}l{-l} {l}", 2)
    m = 66
    g += "".join(
        L(
            f"M{m + 46 * math.cos(math.radians(w)):.1f} {-m + 46 * math.sin(math.radians(w)):.1f}L{m + 53 * math.cos(math.radians(w)):.1f} {-m + 53 * math.sin(math.radians(w)):.1f}",
            1.8,
        )
        for w in range(55, 220, 10)
    )
    g += L(f"M{m} {-m}L14 -14", 2) + r(24, -52, 24, 24, "#fff", 4, 3).replace(
        "/>", ' fill-opacity=".6" transform="rotate(45 36 -40)"/>'
    )
    b += Gr("translate(208 260)", g)
    # Die beiden Stifte
    for x, c, n, q in ((515, BLAU_, "0,3", 2.4), (587, ROT_, "0,7", 6)):
        s = (
            r(x - 15, 66, 30, 218, c, 6, 4.4)
            + r(x - 15, 84, 30, 20, "#c3ccd1", 0, 3.4)
            + r(x - 7, 58, 14, 12, "#c3ccd1", 3, 3.4)
        )
        s += r(x - 15, 208, 30, 62, "#2c363c", 4, 3.6) + L(
            f"M{x - 9} 220h18M{x - 9} 231h18M{x - 9} 242h18M{x - 9} 253h18", 2.4, "#8b969b"
        )
        s += P(f"M{x - 14} 284H{x + 14}L{x + 4} 318H{x - 4}Z", "#c3ccd1", 4) + L(f"M{x} 320v12", q + 2)
        b += s + Gr(f"translate({x} 156) rotate(-90)", txt(0, 9, n, 24, "#fff")) + L(f"M{x - 22} 362H{x + 22}", q)
    return b


@teil("drei-freunde", 640, 330)
def _():
    b = r(-10, -10, 660, 350, HIMMEL_, 0, 0) + boden(236, WIESE_, 640, 330) + wolke(80, 44, 0.5) + wolke(560, 40, 0.42)
    K = (60, 40, 40)
    b += holz(quader(*K, stufe_l(*K, 20, 20)), 312, 308, 1.75, farbe="seiten", dick=5.4)
    b += pfeil(196, 298, 236, 276, BLAU_, 9) + pfeil(462, 290, 414, 264, GRUEN_, 9) + pfeil(332, 90, 332, 124, ROT_, 9)
    b += susi(108, 312, 1.02) + karl_steht(536, 316, 1.02)
    b += taube(332, 84, 0.46, ("hoch", "hoch"), blick=(0, 3), tasche_=False)
    # Was jeder sieht
    b += blase_ansicht(66, 176, "sa", ((110, 212, 6), (124, 230, 4)))
    b += blase_ansicht(570, 92, "va", ((560, 132, 6), (552, 146, 4)))
    b += blase_ansicht(206, 50, "ds", ((256, 52, 6), (272, 54, 4)))
    return b


@teil("anhaenger")
def _():
    b = r(-10, -10, 540, 440, "#fdf0cf", 0, 0) + "".join(
        Gr(f"rotate({w} 250 200)", P("M250 200L230 -160H270Z", "#ffe59a", 0)) for w in range(0, 360, 30)
    )
    ring = 'cx="214" cy="172" rx="40" ry="46"'
    b += Gr("translate(236 112) rotate(-24)", schluessel(0, 0, 2.5))
    b += f'<ellipse {ring} fill="none" stroke="#111" stroke-width="17"/><ellipse {ring} fill="none" stroke="#c3ccd1" stroke-width="8"/>'
    t = (
        P("M-86 0H86V118H-86Z", HOLZ_M, 6, e='stroke-dasharray="0"')
        + r(-70, 14, 24, 24, "#fdf0cf", 2, 5)
        + txt(8, 86, "?", 72)
    )
    b += Gr("translate(262 206) rotate(9)", t)
    b += Gr("rotate(0)", L("M178 196Q196 222 224 214", 17) + L("M178 196Q196 222 224 214", 8, "#c3ccd1"))
    # Maße wie auf dem Blatt
    b += Gr(
        "translate(262 206) rotate(9)",
        L("M-86 128V156M86 128V156M-86 146H86", 3, BLAU_)
        + P("M-86 146l13 -6v12ZM86 146l-13 -6v12Z", BLAU_, 0)
        + r(-32, 132, 64, 28, "#fdf0cf", 0, 0)
        + txt(0, 156, "60", 27, BLAU_),
    )
    b += Gr(
        "translate(262 206) rotate(9)",
        L("M96 0H124M96 118H124M114 0V118", 3, BLAU_)
        + P("M114 0l-6 13h12ZM114 118l-6 -13h12Z", BLAU_, 0)
        + r(98, 44, 34, 30, "#fdf0cf", 0, 0)
        + txt(115, 69, "40", 27, BLAU_),
    )
    return b + funkel(70, 66, 13) + funkel(456, 96, 11) + funkel(110, 330, 10)


ding = lambda name: merke(TEILE, "ding-" + name, 150, 130)


@ding("karton")
def _():
    b = (
        P("M18 44L76 58V120L18 100Z", "#d9a66c", 4.4)
        + P("M76 58L134 44V100L76 120Z", "#c98a4b", 4.4)
        + P("M18 44L76 30L134 44L76 58Z", "#ecc793", 4.4)
    )
    return b + P("M46 37L104 51V72L92 75V54L34 40Z", "#f5e3c2", 3) + L("M100 100l18 -6M100 108l18 -6", 3.4)


@ding("murmel")
def _():
    b = (
        ell(78, 118, 40, 6, "#d5dde1", 0)
        + ci(75, 68, 47, "#e8483b", 4.4)
        + P("M39 88Q68 34 111 46Q95 98 39 88Z", GOLD, 0)
    )
    return b + L("M44 50Q56 30 80 30", 8, "#fff") + ci(75, 68, 47, "none", 4.4)


@ding("zelt")
def _():
    b = P("M44 26L98 14L144 96L80 116Z", "#1d7ca1", 4.4)
    return b + P("M8 116L44 26L80 116Z", "#4fa8ef", 4.4) + P("M30 116L44 56L58 116Z", "#22303b", 3.6)


@ding("dose")
def _():
    b = P("M36 30V104Q75 124 114 104V30Z", "#c3ccd1", 4.4) + P("M36 44Q75 62 114 44V92Q75 112 36 92Z", ROT_, 3.8)
    return (
        b
        + ell(75, 30, 39, 13, "#e9eef0", 4.4)
        + ell(75, 30, 28, 8, "none", 2.6)
        + P("M62 62h26v22h-26Z", "#fff", 3)
        + ci(75, 73, 6, "#7ab648", 2.4)
    )


@ding("turmdach")
def _():
    b = P("M18 96L74 14L86 118Z", "#d86a45", 4.4) + P("M74 14L134 94L86 118Z", "#b4502a", 4.4)
    return (
        b
        + L("M34 84l48 14M48 62l31 9M62 40l15 5M84 98l34 -14M80 72l30 -14M77 46l18 -9", 2.6, "#8a3a1c")
        + L("M74 14V2", 4)
        + ci(74, 3, 4, GOLD, 2.6)
    )


@ding("eistuete")
def _():
    b = P("M44 56L75 124L106 56Z", "#e0a55a", 4.4) + L(
        "M54 78L84 58M63 98L100 68M96 78L66 58M87 98L50 68", 2.6, "#a86a2c"
    )
    return (
        b
        + ci(56, 46, 19, "#f7a8b8", 4.4)
        + ci(94, 46, 19, "#c9e8a8", 4.4)
        + ci(75, 28, 20, "#fff3c4", 4.4)
        + ci(82, 10, 6, ROT_, 3)
    )


# ================= Übersicht: Landschaft hinter der Murmelbahn =================
@teil("landschaft", 1180, 500)
def _():
    b = r(-10, -10, 1200, 520, HIMMEL_, 0, 0)
    b += wolke(250, 44, 0.62) + wolke(560, 30, 0.44) + wolke(880, 52, 0.66) + wolke(1060, 24, 0.4)
    # Hügel und Bäume ohne Rand, damit die Bahn davor gut zu sehen ist
    b += P("M-10 330Q120 250 300 296T640 280T960 290T1200 262V440H-10Z", "#c2e3c4", 0)
    b += "".join(
        ell(x, y, q, q * 1.12, c, 0) + r(x - 4, y + q, 8, 34, "#9fb58a", 0, 0)
        for x, y, q, c in (
            (96, 282, 30, "#a8d5a4"),
            (148, 300, 22, "#b3dcae"),
            (520, 268, 26, "#a8d5a4"),
            (566, 288, 20, "#b3dcae"),
            (930, 270, 30, "#a8d5a4"),
            (880, 294, 20, "#b3dcae"),
        )
    )
    # Deutsches Museum, blass im Hintergrund
    m = deutsches_museum(0, 0, 1).replace('stroke="#111"', 'stroke="#8fa8b3"').replace("#11181b", "#8fa8b3")
    b += Gr("translate(716 318) scale(.92)", f'<g opacity=".62">{m}</g>')
    # Gerüst: Burgi hat es schon aufgestellt
    for x, o in ((22, 118), (338, 126), (652, 134), (966, 142)):
        b += r(x, o, 9, 312, "#d8b98f", 1, 2.6)
    # Wiese, Bach unter der Brücke, Isar
    b += P("M-10 414Q160 404 330 412T700 408T1190 412V510H-10Z", WIESE_, 4)
    b += P("M214 372Q226 392 220 410Q214 432 196 452H292Q276 430 280 408Q282 388 274 372Z", "#6fb8ec", 3.8) + P(
        "M206 366H284V378H206Z", "#c2e3c4", 0
    )
    b += L("M232 398q7 -5 14 0t14 0M226 424q8 -6 16 0t16 0", 3, "#fff")
    b += P("M-10 452Q150 440 330 450T720 446T1190 450V520H-10Z", "#4fa8ef", 4.4)
    b += "".join(
        L(f"M{x} {y}q9 -7 18 0t18 0", 3.4, "#fff")
        for x, y in (
            (40, 476),
            (150, 488),
            (330, 474),
            (470, 488),
            (610, 472),
            (742, 486),
            (880, 474),
            (1010, 488),
            (1120, 474),
        )
    )
    b += "".join(
        ell(x, y, a, c, "#c3ccd1", 3.2) for x, y, a, c in ((392, 452, 17, 9), (420, 456, 11, 6), (806, 452, 15, 8))
    )
    b += Gr(
        "translate(523 446)", L("M0 0V-26", 6) + r(-27, -46, 54, 24, "#fff", 4, 3.4) + txt(0, -28, "ISAR", 17, BLAU_)
    )
    # Maibaum: Daran prallt die Murmel ab
    b += P("M1130 424V84H1146V424Z", "#fff", 4)
    b += "".join(P(f"M1130 {y}L1146 {y - 16}V{y + 4}L1130 {y + 20}Z", "#4fa8ef", 0) for y in range(108, 424, 40)) + P(
        "M1130 424V84H1146V424Z", "none", 4
    )
    b += L("M1096 128H1178", 4.6, "#b9773f") + "".join(
        r(x - 10, 106, 20, 18, c, 2, 3) for x, c in ((1106, GOLD), (1168, ROT_))
    )
    b += f'<ellipse cx="1138" cy="92" rx="25" ry="8" fill="none" stroke="#111" stroke-width="11"/><ellipse cx="1138" cy="92" rx="25" ry="8" fill="none" stroke="{GRUEN}" stroke-width="5.500"/>'
    b += P("M1125 84L1138 50L1151 84Z", "#3f7a4a", 3.6)
    return b + P("M1116 426Q1138 414 1162 426Z", "#8a5a35", 3.4)


@teil("toni-kopf", 100, 60)
def _():
    return Gr("translate(32 31)", specht_kopf(0.94))


@teil("urkunde", 760, 200)
def _():
    b = boden(168, WIESE_, 760, 200)
    b += pfosten((196, 40), (420, 70), (260, 118), (470, 134), y=172)
    b += schiene("M190 46L414 74") + schiene("M436 104L232 128Q216 132 218 144T236 152L480 160")
    b += (
        L("M192 46V18", 5)
        + P("M194 18L226 27L194 38Z", ROT_, 3.2)
        + murmel(300, 48, 11)
        + murmel(340, 102, 11, BLAU_)
        + murmel(500, 158, 11, GRUEN_)
    )
    b += karl_steht(96, 186, 0.96, "zeigt")
    b += burgi(600, 188, 0.86, ("zeigt", "vor"), mund="offen")
    return b + maulwurf(700, 188, 0.56, haende=True) + konfetti(40, 20, 6, 740, 60, 5)


# ================= Schreiben =================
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


if __name__ == "__main__":
    main()

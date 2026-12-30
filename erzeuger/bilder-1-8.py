"""Bilder für Modul 1.8 (Café Kabelsalat): Bauteile, Geräte, Werkstatt, Titelbilder.

Aufruf im Ordner der Webseite: python3 erzeuger/bilder-1-8.py             alles
                               python3 erzeuger/bilder-1-8.py i18-3 cafe  nur diese Bilder
                               python3 erzeuger/bilder-1-8.py bauteile    nur js/rechner/bauteile.js

Ergebnis:
  bilder/informatik/i18.svg, i18-1.svg …   Titelbilder der Kacheln
  bilder/kabelsalat/*.svg                  Geräte, Szenen und Beweisstücke
  js/rechner/bauteile.js                   Bauteile des Computers für die Werkbank und zum Zusammenbauen

Alle Bausteine kommen aus bilder-1-5.py, bilder-1-3.py und muenchen.py, die Tiere aus bilder/bloecke. Kurze Namen von dort:
P Pfad, L Linie, ci Kreis, r Rechteck, txt Text, Gr Gruppe, an(x, y, k, …) an eine Stelle setzen.
"""

# ruff: noqa: F821 (viele Namen kommen erst beim Laden von bilder-1-5.py dazu)
import importlib.util
import json
import re
import sys
from pathlib import Path

_namen = sys.argv[1:]
sys.argv = ["x", "nichts"]
_s = importlib.util.spec_from_file_location("bilder15", Path(__file__).with_name("bilder-1-5.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("__")})
sys.argv = ["x"] + _namen
nur = _namen
ORDNER = Path("bilder/kabelsalat")
TITEL, TEILE, BAUTEILE = {}, {}, {}

titel = lambda name: merke(TITEL, name)
teil = lambda name, b=100, h=100: merke(TEILE, name, b, h)
bauteil = lambda name, b, h: merke(BAUTEILE, name, b, h)

SCHWARZ, STAHL, HELLGRAU, DUNKEL, SEHR_DUNKEL = "#11181b", "#9aa7b0", "#dfe5e8", "#4a555c", "#2c363c"
PLATINE, PLATINE_HELL = "#2f8a5b", "#4fae7b"
G, B_, R_ = SCHULGRUEN, SCHULBLAU, SCHULROT  # die Farben aus dem Schullogo
TUERKIS, LILA, CREME = "#bfe6e0", "#8a63c7", "#fff6df"


def ell(x, y, a, b, f="#fff", w=4, s="#111"):
    return f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="{f}" stroke="{s}" stroke-width="{w}"/>'


def klasse(name, innen):
    """Gruppe, die im Browser gefunden wird, zum Beispiel ein Lüfter, der sich dreht"""
    return f'<g class="{name}">{innen}</g>'


# ================= Bauteile. Der Ursprung ist links oben =================
def schrauben(*O, q=3.4):
    return "".join(ci(x, y, q, HELLGRAU, 2) for x, y in O)


def fluegel(x, y, q, n=7, farbe=DUNKEL, dreht=True):
    """Lüfterrad. Es bekommt die Klasse rad, damit es sich drehen kann"""
    b = "".join(
        Gr(
            f"rotate({360 / n * i:.1f})",
            P(
                f"M0 0Q{q * 0.1:.1f} {-q * 0.6:.1f} {q * 0.62:.1f} {-q * 0.72:.1f}Q{q * 0.55:.1f} {-q * 0.2:.1f} 0 0Z",
                farbe,
                0,
            ),
        )
        for i in range(n)
    )
    b += ci(0, 0, q * 0.24, HELLGRAU, 2.6)
    return ci(x, y, q, SEHR_DUNKEL, 3.4) + Gr(
        f"translate({x} {y})", klasse("rad", ci(0, 0, q * 0.98, "none", 0) + b) if dreht else b
    )


@bauteil("gehaeuse", 380, 420)
def _():
    """{F} ist die Farbe, {D} dieselbe Farbe in dunkel. Beide setzt das Programm ein."""
    b = r(24, 408, 60, 16, SCHWARZ, 4, 3) + r(290, 408, 60, 16, SCHWARZ, 4, 3)
    b += r(3, 3, 374, 408, "{F}", 16, 6)
    b += r(18, 18, 320, 378, SEHR_DUNKEL, 8, 5) + r(26, 26, 304, 362, "#45525a", 6, 0)
    b += r(18, 58, 14, 118, STAHL, 2, 3.4)  # Öffnung für die Anschlüsse
    b += "".join(r(18, 196 + i * 15, 13, 9, STAHL, 1, 2.6) for i in range(5))
    b += L("M26 300H330", 4, SEHR_DUNKEL)
    b += r(246, 306, 84, 82, "#5d6b73", 4, 3.4) + L("M246 346H330", 3)
    b += "".join(L(f"M{60 + i * 18} 26v0", 6, SEHR_DUNKEL) for i in range(11))
    # Vorderseite mit Startknopf und Anschlüssen
    b += P("M344 6H362Q374 6 374 20V394Q374 408 362 408H344Z", "{D}", 0) + L("M344 6V408", 4)
    b += klasse("licht", r(355, 96, 8, 200, "#f7f3e6", 4, 2.6))
    b += klasse("knopf", ci(359, 44, 9, "#fff", 3.4) + L("M359 38v6", 2.6))
    return b + r(3, 3, 374, 408, "none", 16, 6)


@bauteil("seitenwand", 380, 420)
def _():
    """Fenster in der Seitenwand: Man sieht weiter hinein"""
    b = P(
        "M19 3H361Q377 3 377 19V395Q377 411 361 411H19Q3 411 3 395V19Q3 3 19 3ZM34 46V340Q34 356 50 356H310Q326 356 326 340V46Q326 30 310 30H50Q34 30 34 46Z",
        "{F}",
        6,
        e='fill-rule="evenodd"',
    )
    b += P(
        "M50 30H310Q326 30 326 46V340Q326 356 310 356H50Q34 356 34 340V46Q34 30 50 30Z", "#dff3fd", 0, e='opacity=".16"'
    )
    b += P("M60 340L150 46H196L106 340Z", "#fff", 0, e='opacity=".16"') + P(
        "M130 340L220 46H236L146 340Z", "#fff", 0, e='opacity=".16"'
    )
    b += schrauben((16, 16), (364, 16), (16, 398), (364, 398), q=4)
    b += P("M344 6H362Q374 6 374 20V394Q374 408 362 408H344Z", "{D}", 0) + L("M344 6V408", 4)
    b += klasse("licht", r(355, 96, 8, 200, "#f7f3e6", 4, 2.6))
    b += klasse("knopf", ci(359, 44, 9, "#fff", 3.4) + L("M359 38v6", 2.6))
    return b


@bauteil("mainboard", 204, 236)
def _():
    b = r(2, 2, 200, 232, PLATINE, 6, 4)
    b += L("M40 20H70V34M48 210H120V196M20 150H60V172M186 176V214H150M110 14V28M150 168V152H170", 2.2, PLATINE_HELL)
    b += L("M34 226H94M176 20V24", 2.2, PLATINE_HELL)
    b += r(-6, 16, 28, 112, STAHL, 2, 3.4) + "".join(
        r(-3, y, 20, h, SCHWARZ, 1.5, 0) for y, h in ((22, 14), (42, 22), (70, 14), (90, 14), (110, 12))
    )
    # Sockel für den Prozessor, Steckplätze für Speicher und Karten
    b += r(74, 40, 66, 66, HELLGRAU, 4, 3.6) + r(84, 50, 46, 46, "#c9b26b", 2, 2.6)
    b += "".join(ci(91 + i * 8, 57 + j * 8, 1.3, "#8a6f2a", 0) for i in range(5) for j in range(5))
    b += P("M84 50h9l-9 9Z", "#e8483b", 0)
    b += "".join(
        r(x, 26, 11, 124, SEHR_DUNKEL, 2, 2.8)
        + r(x + 2, 22, 7, 8, HELLGRAU, 1, 2)
        + r(x + 2, 146, 7, 8, HELLGRAU, 1, 2)
        for x in (154, 174)
    )
    b += r(34, 172, 134, 13, SEHR_DUNKEL, 2, 3) + r(34, 206, 62, 9, SEHR_DUNKEL, 2, 2.6)
    b += r(138, 196, 38, 30, STAHL, 4, 3) + L("M146 204h22M146 211h22M146 218h22", 2, DUNKEL)
    b += ci(52, 148, 11, HELLGRAU, 3) + L("M47 148h10", 2.4)
    b += "".join(
        ci(x, y, 5, "#1d2b4f", 2.2) + L(f"M{x - 2} {y - 2}h4", 1.6, "#8ed6f8")
        for x, y in ((40, 62), (40, 78), (40, 94), (118, 118), (100, 118))
    )
    b += r(186, 84, 12, 56, HELLGRAU, 2, 2.6) + "".join(L(f"M190 {90 + i * 8}h4", 2) for i in range(6))
    return b + schrauben((12, 10), (192, 10), (12, 224), (192, 224))


@bauteil("cpu", 60, 60)
def _():
    b = r(3, 3, 54, 54, "#3aa05a", 4, 3.6) + r(12, 12, 36, 36, HELLGRAU, 4, 3)
    return b + L("M19 24h22M19 31h15", 2.4, "#7c8a92") + P("M5 5h10l-10 10Z", GOLD, 0) + r(3, 3, 54, 54, "none", 4, 3.6)


@bauteil("kuehler", 96, 96)
def _():
    b = r(3, 3, 90, 90, STAHL, 11, 4) + "".join(L(f"M{12 + i * 12} 8V88", 2, "#7c8a92") for i in range(7))
    return b + fluegel(48, 48, 38) + schrauben((13, 13), (83, 13), (13, 83), (83, 83), q=3.8)


@bauteil("ram", 16, 130)
def _():
    return r(2, 2, 12, 126, R_, 2, 3) + L("M8 10V54M8 70V118", 3, "#f0908a")


@bauteil("ramflach", 150, 46)
def _():
    b = r(3, 3, 144, 32, PLATINE, 3, 3.6) + "".join(r(12 + i * 17, 9, 12, 16, SCHWARZ, 1.5, 0) for i in range(8))
    b += P("M9 35H70V44H9ZM80 35H141V44H80Z", GOLD, 3) + "".join(
        L(f"M{16 + i * 8} 38v4", 1.8, "#8a6f2a") for i in range(16) if i not in (7,)
    )
    return b


@bauteil("grafikkarte", 232, 72)
def _():
    b = (
        r(2, -6, 10, 76, STAHL, 1, 3.2)
        + r(10, 6, 216, 56, DUNKEL, 7, 4)
        + P("M10 14Q120 2 226 20V13Q226 6 219 6H17Q10 6 10 13Z", G, 0)
    )
    b += r(10, 6, 216, 56, "none", 7, 4) + r(40, 62, 108, 8, GOLD, 1, 2.8)
    return (
        b
        + fluegel(70, 36, 22)
        + fluegel(134, 36, 22)
        + r(170, 26, 44, 20, SCHWARZ, 3, 0)
        + txt(192, 42, "GPU", 15, "#fff")
    )


@bauteil("netzteil", 156, 90)
def _():
    b = r(3, 3, 150, 84, DUNKEL, 6, 4) + fluegel(48, 45, 32)
    b += r(92, 16, 50, 36, "#fff", 3, 3) + P("M121 18l-13 18h9l-5 14 15-19h-10Z", GOLD, 2.2)
    return b + r(92, 60, 50, 14, G, 3, 2.6) + txt(117, 71.500, "SPAR", 10.5, "#fff")


@bauteil("ssd", 84, 56)
def _():
    b = r(3, 3, 78, 50, SCHWARZ, 6, 3.6) + r(10, 11, 40, 34, B_, 3, 0) + txt(30, 34, "SSD", 16, "#fff")
    return b + L("M57 18h16M57 27h16M57 36h10", 3, STAHL)


@bauteil("kabel", 380, 420)
def _():
    """Stromkabel im Gehäuse, vom Netzteil zu den anderen Teilen"""
    b = ""
    for d, c in (
        ("M150 312C186 296 250 290 262 236C268 200 262 176 244 158", GOLD),
        ("M172 330C214 316 236 300 270 316", R_),
        ("M186 346C226 352 236 352 256 344", B_),
        ("M120 308C120 292 206 296 286 262", "#111"),
    ):
        b += L(d, 11) + L(d, 5.4, c if c != "#111" else "#5d6b73")
    return b


@bauteil("bildschirm", 200, 170)
def _():
    """Das Feld für den Inhalt ist 176 mal 110 groß und beginnt bei (12, 12)"""
    b = r(88, 124, 24, 32, DUNKEL, 1, 4) + r(52, 150, 96, 16, DUNKEL, 6, 4.4)
    return b + r(3, 3, 194, 128, SEHR_DUNKEL, 10, 5) + r(12, 12, 176, 110, "#1b2328", 3, 0)


@bauteil("eingabe", 210, 44)
def _():
    """Tastatur und Maus"""
    b = r(3, 6, 150, 34, HELLGRAU, 7, 4.4)
    b += "".join(
        r(12 + i * 11.300, 12 + j * 9, 8.600, 6.400, "#fff" if (i * 2 + j) % 7 else GOLD, 1.5, 1.8)
        for j in range(2)
        for i in range(12)
    )
    b += r(12, 30, 20, 6, "#fff", 1.5, 1.8) + r(36, 30, 74, 6, "#fff", 1.5, 1.8) + r(114, 30, 29, 6, "#fff", 1.5, 1.8)
    return b + P("M172 24Q172 4 187 4T202 24Q202 40 187 40T172 24Z", "#fff", 4.4) + L("M173 20H201M187 4V20", 2.8)


@bauteil("platte", 70, 40)
def _():
    b = L("M66 20Q84 20 84 4T100-10", 6) + L("M66 20Q84 20 84 4T100-10", 2.4, STAHL)
    return b + r(3, 3, 62, 34, DUNKEL, 6, 4) + txt(30, 26, "BACKUP", 11.5, "#fff") + ci(57, 20, 3, "#46c25a", 0)


# So sieht es im Gehäuse aus: Teil, x, y. Dieselben Stellen stehen in js/rechner/werkstatt.js und werkzeuge-1-8.js
PLATZ = {
    "mainboard": (40, 44),
    "cpu": (117, 87),
    "kuehler": (97, 69),
    "ram1": (192, 67),
    "ram2": (212, 67),
    "grafikkarte": (30, 200),
    "netzteil": (32, 305),
    "ssd": (246, 312),
}


def bau(name, farbe=G, dunkel_="#2a7714"):
    return BAUTEILE[name][0]().replace("{F}", farbe).replace("{D}", dunkel_)


def innenleben(ohne=(), farbe=G, dunkel_="#2a7714", kabel=True):
    """Offener Computer mit allen Teilen"""
    b = bau("gehaeuse", farbe, dunkel_)
    for n, (x, y) in PLATZ.items():
        if n not in ohne:
            b += Gr(f"translate({x} {y})", bau("ram" if n.startswith("ram") else n))
    return b + (bau("kabel") if kabel else "")


def tower(x, y, k=1, farbe=G, dunkel_="#2a7714", offen=True, ohne=()):
    """Computer, (x, y) ist die Mitte unten"""
    b = (
        innenleben(ohne, farbe, dunkel_)
        if offen
        else bau("gehaeuse", farbe, dunkel_) + bau("seitenwand", farbe, dunkel_)
    )
    return an(x, y, k, Gr("translate(-190 -424)", b))


# ================= Geräte: 100 mal 100, dicke Linien =================
def monitor(x, y, k=1, innen="", schirm="#8ed6f8"):
    """(x, y) ist die Mitte unten. innen wird in ein Feld von 0 bis 84 mal 0 bis 50 gezeichnet"""
    b = r(-6, -20, 12, 16, DUNKEL, 1, 3.6) + r(-24, -8, 48, 8, DUNKEL, 4, 3.6)
    b += r(-48, -78, 96, 62, SEHR_DUNKEL, 7, 4.4) + r(-42, -72, 84, 50, schirm, 3, 2.6)
    return an(x, y, k, b + Gr("translate(-42 -72)", innen))


def tastatur(x, y, k=1):
    """(x, y) ist die Mitte"""
    b = r(-46, -18, 92, 36, HELLGRAU, 7, 4.4)
    b += "".join(
        r(-39 + i * 11.400, -12 + j * 9, 8.600, 6.400, "#fff" if (i + j) % 5 else GOLD, 2, 2)
        for j in range(2)
        for i in range(7)
    )
    return an(
        x,
        y,
        k,
        b + r(-39, 6, 14, 6.400, "#fff", 2, 2) + r(-21, 6, 42, 6.400, "#fff", 2, 2) + r(25, 6, 14, 6.400, "#fff", 2, 2),
    )


def maus_(x, y, k=1, kabel=True, farbe="#fff"):
    b = L("M0-30C0-46 16-40 14-54", 7) + L("M0-30C0-46 16-40 14-54", 2.6, HELLGRAU) if kabel else ""
    b += (
        P("M-20-8Q-20-32 0-32T20-8V10Q20 32 0 32T-20 10Z", farbe, 4.4)
        + L("M-20-6H20M0-32V-6", 3.4)
        + r(-3.500, -23, 7, 12, STAHL, 3.500, 2.6)
    )
    return an(x, y, k, b)


@teil("maus")
def _():
    return maus_(50, 60, 1.12)


@teil("tastatur")
def _():
    return tastatur(50, 54, 1.02) + L("M50 34C50 18 66 26 66 8", 7) + L("M50 34C50 18 66 26 66 8", 2.6, HELLGRAU)


@teil("monitor")
def _():
    return monitor(50, 94, 0.98, P("M0 50V38L22 18 40 34 56 22 84 44V50Z", "#4f9e45", 0) + ci(66, 13, 7, GOLD, 0))


@teil("drucker")
def _():
    b = P("M26 34V8H66L74 16V34Z", "#fff", 4.4) + L("M34 16h22M34 24h30", 3.4, STAHL)
    b += r(8, 34, 84, 36, DUNKEL, 8, 4.4) + ci(80, 46, 3.6, G, 0) + ci(69, 46, 3.6, GOLD, 0)
    return b + P("M24 58H76L82 92H18Z", "#fff", 4.4) + L("M32 68h36M31 76h26", 3.4, B_)


@teil("scanner")
def _():
    b = (
        P("M10 46L30 12H92L86 46Z", HELLGRAU, 4.4)
        + r(6, 50, 88, 34, DUNKEL, 8, 4.4)
        + r(16, 58, 58, 12, "#d8fbe0", 3, 3)
    )
    return b + L("M24 64h42", 4, "#46c25a") + ci(84, 64, 3.6, GOLD, 0) + L("M34 22h40M30 30h40", 3.4, STAHL)


@teil("mikrofon")
def _():
    b = L("M50 74V90M32 91H68", 5) + L("M28 44v8Q28 74 50 74T72 52v-8", 5)
    return b + r(35, 8, 30, 54, STAHL, 15, 4.4) + L("M37 24h26M36 34h28M36 44h28", 3)


@teil("lautsprecher")
def _():
    b = r(22, 6, 56, 88, DUNKEL, 8, 4.4) + ci(50, 28, 11, HELLGRAU, 4) + ci(50, 28, 3.6, SCHWARZ, 0)
    return b + ci(50, 64, 20, HELLGRAU, 4) + ci(50, 64, 11, STAHL, 3) + ci(50, 64, 4, SCHWARZ, 0)


@teil("webcam")
def _():
    b = r(34, 78, 32, 12, DUNKEL, 4, 4) + L("M50 66V80", 7)
    return (
        b
        + ci(50, 38, 30, DUNKEL, 4.4)
        + ci(50, 38, 18, "#8ed6f8", 4)
        + ci(50, 38, 8, SCHWARZ, 0)
        + ci(45, 32, 3.6, "#fff", 0)
        + ci(72, 20, 3.6, "#46c25a", 0)
    )


@teil("headset")
def _():
    b = L("M18 56V46Q18 12 50 12T82 46V56", 9) + L("M18 56V46Q18 12 50 12T82 46V56", 3.4, DUNKEL)
    b += r(9, 48, 20, 34, R_, 8, 4.4) + r(71, 48, 20, 34, R_, 8, 4.4)
    return b + L("M20 82Q22 92 42 90", 4.4) + ell(48, 89, 8, 5.5, SCHWARZ, 0)


@teil("tablet")
def _():
    b = r(20, 6, 60, 88, SEHR_DUNKEL, 9, 4.4) + r(27, 15, 46, 66, "#8ed6f8", 3, 2.6) + ci(50, 87.500, 3, HELLGRAU, 0)
    return b + P("M44 40v26l6-6 5 11 7-3-5-11h9Z", "#fff", 3.4)


@teil("usb-stick")
def _():
    b = Gr(
        "rotate(-32 50 50)",
        r(6, 34, 52, 32, B_, 7, 4.4)
        + r(58, 39, 26, 22, HELLGRAU, 2, 4)
        + "".join(r(66, y, 7, 5, SCHWARZ, 1, 0) for y in (43.500, 52))
        + ci(17, 50, 4, "#fff", 2.6),
    )
    return b


@teil("externe-platte")
def _():
    b = L("M50 74V84Q50 94 62 92H80", 7) + L("M50 74V84Q50 94 62 92H80", 2.6, STAHL)
    return (
        b
        + r(16, 12, 68, 62, DUNKEL, 9, 4.4)
        + r(26, 22, 48, 26, HELLGRAU, 4, 3)
        + txt(50, 41, "2 TB", 17)
        + ci(74, 62, 3.6, "#46c25a", 0)
    )


@teil("beamer")
def _():
    b = (
        P("M34 44L4 14V78Z", GOLD, 0, e='opacity=".7"')
        + r(30, 30, 62, 40, "#fff", 9, 4.4)
        + ci(46, 50, 13, SEHR_DUNKEL, 4)
        + ci(46, 50, 6, "#8ed6f8", 0)
    )
    return b + L("M70 42h12M70 50h12M70 58h12", 3.4) + r(40, 70, 10, 9, SCHWARZ, 1, 0) + r(72, 70, 10, 9, SCHWARZ, 1, 0)


@teil("gamepad")
def _():
    b = P("M28 28H72Q90 28 94 60T80 82Q72 82 66 66H34Q28 82 20 82T6 60Q10 28 28 28Z", DUNKEL, 4.4)
    return (
        b
        + L("M30 38v18M21 47h18", 6, "#fff")
        + ci(70, 40, 4.6, R_, 0)
        + ci(79, 49, 4.6, G, 0)
        + ci(61, 49, 4.6, B_, 0)
        + ci(70, 58, 4.6, GOLD, 0)
    )


@teil("grafiktablett")
def _():
    b = r(6, 28, 74, 56, SEHR_DUNKEL, 7, 4.4) + r(20, 36, 52, 40, "#fff", 3, 2.6) + L("M28 66Q34 44 44 58T64 48", 4, B_)
    return b + Gr("rotate(38 78 34)", r(73, 4, 10, 46, GOLD, 3, 3.6) + P("M73 50h10l-5 11Z", SCHWARZ, 0))


@teil("router")
def _():
    b = (
        L("M26 56V22M74 56V22", 6)
        + r(10, 54, 80, 30, HELLGRAU, 7, 4.4)
        + "".join(ci(24 + i * 11, 69, 3.4, c, 0) for i, c in enumerate(("#46c25a", "#46c25a", GOLD)))
    )
    return b + L("M40 34Q50 25 60 34M34 26Q50 11 66 26", 4, B_) + ci(50, 42, 3.4, B_, 0) + L("M66 69h14", 3.6)


@teil("smartphone")
def _():
    b = r(28, 4, 44, 92, SEHR_DUNKEL, 9, 4.4) + r(34, 13, 32, 70, "#fff", 3, 2.6) + ci(50, 89.500, 2.6, HELLGRAU, 0)
    F = (R_, G, B_, GOLD, LILA, "#ff9a2e")
    return (
        b
        + "".join(r(38 + (i % 2) * 13, 19 + (i // 2) * 15, 10, 10, c, 2.6, 0) for i, c in enumerate(F))
        + L("M40 72h20", 4, STAHL)
    )


@teil("laptop")
def _():
    b = (
        r(18, 14, 64, 48, SEHR_DUNKEL, 6, 4.4)
        + r(24, 20, 52, 36, "#8ed6f8", 2, 2.6)
        + P("M18 62H82L96 82Q96 86 92 86H8Q4 86 4 82Z", HELLGRAU, 4.4)
    )
    return b + L("M24 69h52M21 75h58", 3, STAHL) + L("M42 81h16", 3)


@teil("dvd")
def _():
    b = (
        ci(50, 50, 42, HELLGRAU, 4.4)
        + P("M50 50L84 26A42 42 0 0 1 91 58Z", "#c9b6f2", 0)
        + P("M50 50L16 74A42 42 0 0 1 9 42Z", "#8ed6f8", 0)
    )
    return b + ci(50, 50, 42, "none", 4.4) + ci(50, 50, 13, "#fff", 3.4) + ci(50, 50, 5, SCHWARZ, 0)


@teil("cloud")
def _():
    b = P("M26 76Q6 76 7 58T25 41Q28 18 51 18T77 40Q94 41 94 58T76 76Z", "#dff1fb", 4.4)
    return b + L("M50 68V44M40 53L50 43 60 53", 5.4, B_)


@teil("waschmaschine")
def _():
    b = (
        r(12, 6, 76, 88, "#fff", 7, 4.4)
        + L("M12 26H88", 3.6)
        + ci(25, 16, 4, B_, 0)
        + r(38, 11, 26, 10, "#b7f0c0", 2, 2.6)
    )
    return (
        b
        + ci(50, 60, 25, STAHL, 4.4)
        + ci(50, 60, 17, "#8ed6f8", 3.4)
        + P("M35 64q8-8 15 0t15 0Q60 77 50 77T35 64Z", B_, 0)
    )


# ---------- Bauteile als Bild ----------
for _n, _b, _h, _k, _d in (
    ("t-cpu", 60, 60, 1.45, 0),
    ("t-kuehler", 96, 96, 0.96, 0),
    ("t-ram", 150, 46, 0.62, -18),
    ("t-mainboard", 204, 236, 0.4, 0),
    ("t-grafikkarte", 232, 72, 0.41, -10),
    ("t-netzteil", 156, 90, 0.58, 0),
    ("t-ssd", 84, 56, 1.08, 0),
):

    def _f(n=_n, b_=_b, h=_h, k=_k, d=_d):
        return Gr(
            f"translate(50 50) rotate({d}) scale({k}) translate({-b_ / 2} {-h / 2})",
            bau("ramflach" if n == "t-ram" else n[2:]),
        )

    TEILE[_n] = (_f, 100, 100)


@teil("t-hdd")
def _():
    b = r(12, 8, 76, 84, STAHL, 7, 4.4) + ci(46, 44, 29, HELLGRAU, 4) + ci(46, 44, 7, DUNKEL, 3)
    return (
        b
        + L("M76 80L52 40", 8)
        + L("M76 80L52 40", 3, "#fff")
        + ci(76, 80, 6, DUNKEL, 3)
        + r(20, 80, 30, 7, "#fff", 1, 0)
    )


@teil("t-gehaeuse")
def _():
    return tower(50, 97, 0.215, offen=False)


# ---------- Software: Fenster mit einem Zeichen ----------
def programm(farbe, zeichen):
    """Programmfenster mit einem eigenen Zeichen, keine Logos echter Programme"""
    return (
        r(6, 12, 88, 76, "#fff", 8, 4.4)
        + P("M6 32V20Q6 12 14 12H86Q94 12 94 20V32Z", farbe, 4.4)
        + "".join(ci(x, 22, 3, "#fff", 0) for x in (74, 84))
        + zeichen
    )


@teil("s-text")
def _():
    return programm(B_, txt(28, 62, "A", 30, B_) + L("M46 46h36M46 56h30M18 72h64M18 80h42", 4, STAHL))


@teil("s-tabelle")
def _():
    return programm(
        G,
        r(16, 40, 68, 40, "#e6f5df", 1, 3)
        + L("M16 53H84M16 66H84M38 40V80M61 40V80", 3)
        + r(39.500, 54.500, 20, 10, GOLD, 0, 0),
    )


@teil("s-folien")
def _():
    return programm(
        "#d9632a",
        r(18, 40, 64, 40, "#ffe8d6", 3, 3.4) + P("M34 72V60H42V72ZM46 72V52H54V72ZM58 72V46H66V72Z", "#d9632a", 0),
    )


@teil("s-browser")
def _():
    return programm(LILA, ci(50, 60, 21, "#dff1fb", 3.6) + L("M29 60H71M50 39Q36 60 50 81M50 39Q64 60 50 81", 3))


@teil("s-mail")
def _():
    return programm(GOLD, r(20, 42, 60, 36, CREME, 3, 3.6) + L("M20 44L50 64 80 44", 3.6))


@teil("s-bild")
def _():
    return programm(
        "#e05a9c",
        r(18, 40, 64, 40, "#cfeefc", 2, 3) + P("M18 80L38 56 52 70 62 60 82 80Z", G, 2.6) + ci(68, 51, 5, GOLD, 2),
    )


@teil("s-musik")
def _():
    return programm(
        "#2f9c95", L("M40 74V46L66 40V68", 5) + ell(33.500, 74, 8, 6, SCHWARZ, 0) + ell(59.500, 68, 8, 6, SCHWARZ, 0)
    )


@teil("s-spiel")
def _():
    F = {"r": R_, "g": G, "b": B_, "y": GOLD}
    b = "".join(
        r(26 + x * 12, 38 + y * 10.5, 12, 10.5, F[c], 0, 2.4)
        for y, z in enumerate(("  y ", " yyy", "rr b", "rrbb"))
        for x, c in enumerate(z)
        if c != " "
    )
    return programm(R_, b)


@teil("s-schutz")
def _():
    return programm(
        "#2a7714", P("M50 38L70 45V60Q70 75 50 83 30 75 30 60V45Z", "#c9f0b8", 4) + L("M41 60l7 8 12-14", 5, "#2a7714")
    )


@teil("s-system")
def _():
    z = "".join(Gr(f"rotate({45 * i} 50 60)", r(45.500, 36.500, 9, 11, STAHL, 2, 3)) for i in range(8))
    return programm(DUNKEL, z + ci(50, 60, 16, STAHL, 3.6) + ci(50, 60, 6.500, "#fff", 3.4))


@teil("s-treiber")
def _():
    return programm(
        "#ff9a2e",
        r(20, 46, 26, 28, HELLGRAU, 3, 3.4)
        + L("M26 54h14M26 61h14", 3)
        + L("M46 60H60", 4)
        + P("M60 48H78V72H60Z", GOLD, 3.4)
        + L("M78 54h6M78 66h6", 4),
    )


@teil("s-video")
def _():
    return programm(SEHR_DUNKEL, r(18, 40, 64, 40, SCHWARZ, 3, 0) + P("M42 49L62 60 42 71Z", "#fff", 0))


@teil("s-chat")
def _():
    return programm(
        "#46a5c9",
        P("M18 40H60V60H34L26 68V60H18Z", "#c9f0b8", 3)
        + P("M46 56H84V76H78V84L70 76H46Z", "#fff", 3)
        + L("M54 66h20", 3, STAHL),
    )


# ================= Rückseite des Computers =================
# Stelle der Buchsen: Mitte x, y. Dieselben Zahlen stehen in js/werkzeuge/werkzeuge-1-8.js bei BUCHSEN
RUECK = {
    "strom": (92, 386),
    "usb1": (92, 62),
    "usb2": (92, 88),
    "usb3": (150, 62),
    "usb4": (150, 88),
    "usbc": (92, 118),
    "lan": (150, 124),
    "hdmi1": (92, 156),
    "dp1": (150, 160),
    "gruen": (74, 194),
    "rosa": (112, 194),
    "blau": (150, 194),
    "hdmi2": (210, 252),
    "dp2": (120, 252),
}


def buchse(art, x, y):
    if art.startswith("usbc"):
        return r(x - 15, y - 6, 30, 12, SCHWARZ, 6, 2.6, HELLGRAU) + L(f"M{x - 7} {y}h14", 2.6, HELLGRAU)
    if art.startswith("usb"):
        c = B_ if art in ("usb3", "usb4") else SCHWARZ
        return (
            r(x - 20, y - 9, 40, 18, HELLGRAU, 2, 2.6)
            + r(x - 16, y - 6, 32, 12, SCHWARZ, 1, 0)
            + r(x - 14, y - 4.500, 28, 5, c if c != SCHWARZ else "#fff", 0, 0)
        )
    if art.startswith("hdmi"):
        return P(
            f"M{x - 21} {y - 9}H{x + 21}V{y + 1}L{x + 14} {y + 9}H{x - 14}L{x - 21} {y + 1}Z", SCHWARZ, 2.6, HELLGRAU
        ) + L(f"M{x - 12} {y - 2}h24", 3, HELLGRAU)
    if art.startswith("dp"):
        return P(f"M{x - 21} {y - 9}H{x + 21}V{y + 9}H{x - 12}L{x - 21} {y}Z", SCHWARZ, 2.6, HELLGRAU) + L(
            f"M{x - 12} {y - 2}h26", 3, HELLGRAU
        )
    if art == "lan":
        return P(
            f"M{x - 17} {y - 15}H{x + 17}V{y + 9}H{x + 9}V{y + 15}H{x - 9}V{y + 9}H{x - 17}Z", SCHWARZ, 2.6, HELLGRAU
        ) + "".join(L(f"M{x - 10.5 + i * 7} {y - 13}v7", 2.6, GOLD) for i in range(4))
    if art == "strom":
        return P(
            f"M{x - 32} {y - 13}L{x - 24} {y - 22}H{x + 24}L{x + 32} {y - 13}V{y + 22}H{x - 32}Z", SCHWARZ, 3, HELLGRAU
        ) + "".join(L(f"M{a} {b}v11", 5, STAHL) for a, b in ((x - 17, y - 2), (x + 17, y - 2), (x, y - 12)))
    c = {"gruen": "#6fd06a", "rosa": "#ff8fc0", "blau": "#6ab8f2"}[art]
    return ci(x, y, 13, c, 3) + ci(x, y, 6, SCHWARZ, 0)


@teil("rueckseite", 300, 440)
def _():
    b = r(26, 426, 50, 12, SCHWARZ, 3, 0) + r(222, 426, 50, 12, SCHWARZ, 3, 0)
    b += r(4, 4, 292, 424, "#5d6b73", 14, 6) + r(16, 16, 268, 400, "#74838b", 6, 3)
    b += r(46, 34, 132, 180, STAHL, 4, 3.6) + fluegel(230, 90, 42, dreht=False)
    b += "".join(ci(230 + 47 * a, 90 + 47 * c, 3.4, HELLGRAU, 2) for a in (-1, 1) for c in (-1, 1))
    b += r(46, 232, 236, 40, STAHL, 4, 3.6) + "".join(r(46, 284 + i * 18, 200, 11, "#5d6b73", 3, 2.6) for i in range(3))
    b += (
        r(36, 344, 246, 74, DUNKEL, 5, 3.6)
        + fluegel(220, 381, 30, dreht=False)
        + r(142, 366, 22, 30, SCHWARZ, 3, 2.6)
        + txt(153, 379, "I", 11, "#fff")
        + txt(153, 393, "0", 11, "#fff")
    )
    return b + "".join(buchse(n, x, y) for n, (x, y) in RUECK.items())


# Stecker, von der Seite gesehen, die Spitze zeigt nach links
def stecker(art, x, y, k=1):
    kopf = {
        "usb": r(-34, -8, 22, 16, HELLGRAU, 1, 3)
        + r(-29, -4, 6, 4, SCHWARZ, 0, 0)
        + r(-12, -11, 26, 22, DUNKEL, 3, 3.4),
        "usbc": r(-30, -5, 18, 10, HELLGRAU, 5, 3) + r(-12, -9, 24, 18, DUNKEL, 4, 3.4),
        "hdmi": P("M-36-9H-12V9H-30L-36 3Z", GOLD, 3) + r(-12, -13, 28, 26, SEHR_DUNKEL, 3, 3.4),
        "dp": P("M-36-9H-12V9H-36Z", HELLGRAU, 3)
        + L("M-30-3h12", 2.4)
        + r(-12, -13, 28, 26, SEHR_DUNKEL, 3, 3.4)
        + r(-6, -18, 14, 6, STAHL, 1, 2.4),
        "lan": r(-34, -10, 32, 20, "#dff1fb", 2, 3)
        + "".join(L(f"M-32 {-6 + i * 4}h9", 2, "#c99a1c") for i in range(4))
        + P("M-24-10L-6-17", "none", 3)
        + r(-2, -7, 16, 14, B_, 3, 3),
        "strom": P("M-38-15H-6V15H-38L-44 8V-8Z", SCHWARZ, 3)
        + r(-6, -10, 20, 20, SEHR_DUNKEL, 4, 3)
        + "".join(L(f"M-42 {y_}h8", 3, STAHL) for y_ in (-8, 0, 8)),
        "gruen": L("M-36 0H-14", 8) + L("M-35 0H-14", 4, GOLD) + r(-14, -9, 28, 18, "#6fd06a", 4, 3.4),
        "rosa": L("M-36 0H-14", 8) + L("M-35 0H-14", 4, GOLD) + r(-14, -9, 28, 18, "#ff8fc0", 4, 3.4),
        "blau": L("M-36 0H-14", 8) + L("M-35 0H-14", 4, GOLD) + r(-14, -9, 28, 18, "#6ab8f2", 4, 3.4),
    }[art]
    return an(x, y, k, kopf)


# Dieselben Stecker von vorne, so wie sie in die Buchse kommen
def stecker_vorn(art):
    return {
        "usb": r(-26, -15, 52, 30, DUNKEL, 5, 3.4)
        + r(-19, -9, 38, 18, HELLGRAU, 2, 2.8)
        + r(-15, -5.5, 30, 11, SCHWARZ, 0, 0)
        + r(-15, -5.5, 30, 5, "#fff", 0, 0),
        "usbc": r(-23, -13, 46, 26, DUNKEL, 10, 3.4) + r(-14, -6, 28, 12, HELLGRAU, 6, 2.6) + L("M-7 0H7", 4.4),
        "hdmi": P("M-29-17H29V3L19 16H-19L-29 3Z", SEHR_DUNKEL, 3.4)
        + P("M-20-9H20V1L13.500 8.500H-13.500L-20 1Z", GOLD, 2.8)
        + L("M-11-2H11", 4),
        "dp": P("M-29-17H29V16H-17L-29 4Z", SEHR_DUNKEL, 3.4)
        + P("M-20-9H20V8.500H-11.500L-20 .5Z", HELLGRAU, 2.8)
        + L("M-11-2H13", 4),
        "lan": r(-24, -22, 48, 44, B_, 5, 3.4)
        + P("M-16-14H16V9H8.500V14H-8.500V9H-16Z", "#dff1fb", 2.8)
        + "".join(L(f"M{-10.5 + i * 7}-12v8", 3, "#c99a1c") for i in range(4)),
        "strom": P("M-39-15L-29-28H29L39-15V28H-39Z", SEHR_DUNKEL, 3.4)
        + P("M-30-12L-22.500-20.500H22.500L30-12V20.500H-30Z", SCHWARZ, 2.8, STAHL)
        + "".join(L(f"M{x_} {y_}v11", 5, HELLGRAU) for x_, y_ in ((-16, -1), (16, -1), (0, -12))),
        "gruen": ci(0, 0, 18, "#6fd06a", 3.4) + ci(0, 0, 7.5, GOLD, 2.8) + ci(0, 0, 2, SCHWARZ, 0),
        "rosa": ci(0, 0, 18, "#ff8fc0", 3.4) + ci(0, 0, 7.5, GOLD, 2.8) + ci(0, 0, 2, SCHWARZ, 0),
    }[art]


for _n in ("usb", "usbc", "hdmi", "dp", "lan", "strom", "gruen", "rosa"):

    def _f(n=_n):
        return (
            L("M52 34Q76 34 78 52", 10)
            + L("M52 34Q76 34 78 52", 4.6, STAHL)
            + an(35, 30, 0.84 if n == "strom" else 1.1, stecker_vorn(n))
        )

    TEILE["k-" + _n] = (_f, 84, 64)
    BAUTEILE["st-" + _n] = (lambda n=_n: stecker_vorn(n), 0, 0)  # für das Spiel „stecker“, Mitte bei 0, 0


# ================= Meister Heinz und sein Werkzeug =================
PINK, PINK_D = "#f0607e", "#c33a5a"


def arm(d):
    return L(d, 13, SCHWARZ) + L(d, 7.5, PINK)


def schraubenzieher(x, y, w=0, k=1, farbe=R_):
    """Die Hand ist bei (x, y), die Spitze zeigt nach oben"""
    b = (
        r(-2.6, -44, 5.2, 30, HELLGRAU, 0, 2.6)
        + P("M-4-50H4L2.6-42H-2.6Z", HELLGRAU, 2.4)
        + r(-6.5, -16, 13, 27, farbe, 5, 3)
    )
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b + L("M-2-10v14M2.500-10v14", 1.8, "#fff"))


def zange(x, y, w=0, k=1, farbe=B_):
    b = L("M-4 0Q-13 16-8 30M4 0Q13 16 8 30", 9.5) + L("M-4 0Q-13 16-8 30M4 0Q13 16 8 30", 4.6, farbe)
    b += (
        P("M-8 2Q-12-14-3-28L-1-12 0-2Z", HELLGRAU, 3)
        + P("M8 2Q12-14 3-28L1-12 0-2Z", HELLGRAU, 3)
        + ci(0, 0, 4.6, STAHL, 2.6)
    )
    return Gr(f"translate({x} {y}) rotate({w}) scale({k}) translate(0 -14)", b)


def loetkolben(x, y, w=0, k=1):
    b = r(-5.5, -14, 11, 28, GOLD, 4, 3) + r(-3, -30, 6, 17, STAHL, 1, 2.6) + P("M-2-30H2L0-42Z", "#c9632a", 2.2)
    b += L("M0-48q5-5 0-10t0-10", 2.8, "#9fb0b8") + L("M0 14Q2 26 12 26", 4.6)
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b)


def lupe_klein(x, y, w=0, k=1):
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        L("M0 8V-14", 8) + L("M0 8V-14", 3.6, GOLD) + ci(0, -28, 14, "#dff3fd", 3.6) + L("M-7-31q2-6 8-6", 2.6, "#fff"),
    )


def lampe_kopf(x, y, k=1):
    """Stirnlampe auf dem Kopf von Heinz"""
    b = (
        L("M-27-22Q0-32 27-22", 9)
        + L("M-27-22Q0-32 27-22", 4.4, "#3a444b")
        + r(-9, -38, 18, 16, STAHL, 4, 3)
        + ci(0, -30, 5.500, "#fff3b0", 2.4)
    )
    return an(x, y, k, b)


def meister(x, y, k=1, links=None, rechts=None, blick=0, lampe=True, mund="froh", spiegel=False):
    """Meister Heinz mit Werkzeug, (x, y) ist die Mitte am Boden. links, rechts: Zeichnungen für die oberen Hände"""
    b = (
        arm("M-10 14Q-18 28-16 36T-27 42")
        + arm("M10 14Q18 28 16 36T27 42")
        + arm("M-3 14Q-6 32-3 42")
        + arm("M4 14Q8 32 5 42")
    )
    b += (
        arm("M-20 6Q-40 8-44-8T-52-26")
        + arm("M20 6Q40 8 44-8T52-26")
        + arm("M-18 12Q-34 22-44 16T-58 14")
        + arm("M18 12Q34 22 44 16T58 14")
    )
    kopf = P("M-28 6Q-34-44 0-45T28 6Q28 22 0 22T-28 6Z", PINK, 3.8)
    kopf += ell(-19, -14, 3.4, 2.800, PINK_D, 0) + ell(20, -2, 3, 2.600, PINK_D, 0) + ell(-20, 8, 2.8, 2.400, PINK_D, 0)
    kopf += "".join(
        ell(s * 10, -10, 8, 9.5, "#fff", 2.6)
        + ell(s * 9 + blick, -9, 4, 5, SCHWARZ, 0)
        + ci(s * 9 + blick + 1.2, -11, 1.5, "#fff", 0)
        for s in (-1, 1)
    )
    kopf += {
        "froh": P("M-9 5Q0 15 9 5Q0 9-9 5Z", "#7a1f35", 2.4),
        "o": ell(0, 9, 4.500, 5, "#7a1f35", 2.4),
        "schief": L("M-8 9Q0 4 9 8", 3),
    }[mund]
    hand = Gr("translate(-52 -28)", links or schraubenzieher(0, 0, -14)) + Gr(
        "translate(52 -28)", rechts or zange(0, 0, 12)
    )
    hand += "".join(ci(a, c, 5.4, PINK, 2.8) for a, c in ((-52, -26), (52, -26)))
    return Gr(
        f"translate({x} {y}) scale({-k if spiegel else k} {k}) translate(0 -47)",
        b + kopf + (lampe_kopf(0, -6) if lampe else "") + hand,
    )


def kabelwirrwarr(P_, w=11, d=5.4):
    """P_: [(Pfad, Farbe)]"""
    return "".join(L(p, w) + L(p, d, c) for p, c in P_)


def salatschuessel(x, y, k=1, gabel=True):
    """Das Zeichen des Cafés: eine Schüssel voller Kabel. (x, y) ist die Mitte unten"""
    b = ""
    if gabel:
        b += Gr(
            "translate(52 -76) rotate(28)",
            L("M0-46V30", 8.5)
            + L("M0-46V30", 3.4, HELLGRAU)
            + P("M-9-74V-56Q-9-46 0-46T9-56V-74", "none", 8.5)
            + P("M-9-74V-56Q-9-46 0-46T9-56V-74", "none", 3.4, HELLGRAU)
            + L("M0-74V-50", 8.500)
            + L("M0-74V-50", 3.4, HELLGRAU),
        )
    b += kabelwirrwarr(
        (
            ("M-58-54C-70-92-24-104-10-74S34-52 40-84", B_),
            ("M-30-50C-52-80 8-112 26-84S64-60 58-52", G),
            ("M-48-52C-30-110 32-78 6-58S-6-100 30-96", R_),
            ("M-14-52C-30-70 26-94 48-70", GOLD),
        )
    )
    b += Gr("translate(-66 -60) rotate(-24)", stecker("usb", 0, 0, 0.78)) + Gr(
        "translate(42 -98) rotate(38)", stecker("lan", 0, 0, 0.72)
    )
    b += (
        P("M-74-54H74Q72-14 36 0H-36Q-72-14-74-54Z", "#fff", 5)
        + P("M-69-38Q-66-26-58-18H58Q66-26 69-38Z", TUERKIS, 0)
        + P("M-74-54H74Q72-14 36 0H-36Q-72-14-74-54Z", "none", 5)
    )
    return an(x, y, k, b + r(-30, -2, 60, 8, "#fff", 3, 4.4))


def werkbank_(x, y, b_, h=26, farbe="#c98a4b"):
    """Tischplatte, (x, y) ist links oben"""
    return r(x, y, b_, h, farbe, 4, 5) + L(
        f"M{x + 16} {y + h * 0.55}H{x + b_ * 0.4}M{x + b_ * 0.55} {y + h * 0.45}H{x + b_ - 20}", 2.6, "#a06a33"
    )


def lochwand(x, y, b_, h, farbe="#e8d9b8"):
    """Wand mit Löchern für das Werkzeug"""
    o = r(x, y, b_, h, farbe, 6, 4.4)
    return o + "".join(
        ci(x + 14 + i * 16, y + 14 + j * 16, 1.7, "#b59f74", 0)
        for i in range(int((b_ - 14) / 16))
        for j in range(int((h - 14) / 16))
    )


def ladenschild(x, y, k=1):
    """Schild des Cafés, (x, y) ist die Mitte"""
    b = L("M-92-30V-52M92-30V-52", 4) + r(-128, -32, 256, 64, B_, 14, 5) + r(-121, -25, 242, 50, "none", 9, 2.4, "#fff")
    return an(x, y, k, b + txt(0, -3, "CAFÉ", 19, "#fff") + txt(0, 18, "KABELSALAT", 24, GOLD))


# ================= Szenen =================
@teil("heinz", 164, 166)
def _():
    return meister(82, 162, 1.2)


@teil("cafe", 520, 420)
def _():
    b = r(-5, -5, 530, 330, "#fbe8c6", 0, 0) + ladenschild(330, 58, 1.02)
    b += lochwand(384, 112, 124, 150)
    b += (
        schraubenzieher(410, 184, 0, 1.15, G)
        + schraubenzieher(438, 184, 0, 1.15, B_)
        + zange(476, 172, 0, 1.3, R_)
        + loetkolben(422, 246, 0, 0.85)
        + lupe_klein(472, 250, 0, 1.1)
    )
    b += (
        r(22, 208, 176, 12, HOLZ, 2, 4.4)
        + r(22, 122, 176, 12, HOLZ, 2, 4.4)
        + L("M40 134v12M180 134v12M40 220v12M180 220v12", 4.4)
    )
    b += (
        monitor(64, 208, 0.74, schirm="#5d6b73")
        + Gr("translate(104 150) scale(.58)", TEILE["laptop"][0]())
        + tasse(180, 208, 0.62, GOLD, False)
    )
    b += Gr("translate(34 64) scale(.58)", TEILE["lautsprecher"][0]()) + Gr(
        "translate(82 62) scale(.6)", TEILE["drucker"][0]()
    )
    b += (
        r(-5, 322, 530, 104, "#c98a4b", 0, 0)
        + L("M-5 322H525", 5)
        + L("M30 352H190M260 344H420M120 392H330M400 384H500", 3, "#a06a33")
    )
    b += tower(86, 384, 0.4, G) + salatschuessel(430, 384, 0.72)
    return b + meister(262, 380, 1.75, links=schraubenzieher(0, 0, -14), rechts=tasse(2, 12, 0.6, "#fff", True))


def pfeil_dick(x1, y1, x2, y2, farbe=SCHWARZ):
    return pfeil(x1, y1, x2, y2, farbe, 6)


def buchstabe(x, y, z, farbe, q=19):
    return ci(x, y, q, farbe, 4) + txt(x, y + q * 0.42, z, q * 1.25, "#fff")


@teil("eva", 540, 380)
def _():
    b = ""
    for i, (x, z, c, n) in enumerate(
        ((84, "E", G, "Eingabe"), (270, "V", B_, "Verarbeitung"), (456, "A", R_, "Ausgabe"))
    ):
        b += (
            r(x - 78, 6, 156, 368, ("#e6f5df", "#dcedf5", "#f9e0de")[i], 14, 4.4)
            + buchstabe(x, 34, z, c, 21)
            + txt(x, 78, n, 19)
        )
    b += pfeil_dick(168, 34, 186, 34) + pfeil_dick(354, 34, 372, 34)
    # Mensch: Ohr, Gehirn, Mund
    b += P(
        "M100 112Q76 98 62 118T62 160Q64 188 84 190Q98 190 98 174Q98 166 108 158Q122 140 114 122Q110 114 100 112Z",
        "#f3c9a0",
        4.4,
    ) + L("M98 126Q82 116 76 132Q74 142 84 146Q92 150 86 160", 3.6)
    hirn = "M270 108Q254 94 238 106Q220 108 224 126Q210 138 224 152Q222 172 242 172Q256 184 270 174Q284 184 298 172Q318 172 316 152Q330 138 316 126Q320 108 302 106Q286 94 270 108Z"
    b += P(hirn, "#f7b6c2", 4.4) + L(
        "M270 108V174M240 122q10 4 6 14M234 150q12-2 14 8M300 122q-10 4-6 14M306 150q-12-2-14 8", 3.4
    )
    b += (
        P("M412 138Q434 118 456 128Q478 118 500 138Q480 176 456 176T412 138Z", "#d8342a", 4.4)
        + P("M424 140Q456 130 488 140Q474 162 456 162T424 140Z", "#fff", 3)
        + L("M424 142Q456 150 488 142", 3)
    )
    b += (
        txt(84, 218, "Ohr", 17)
        + txt(270, 218, "Gehirn", 17)
        + txt(456, 218, "Mund", 17)
        + L("M20 238H156M206 238H342M392 238H528", 2.6, STAHL)
    )
    # Computer
    b += (
        tastatur(84, 300, 1.16)
        + tower(270, 344, 0.235, B_, "#125a77", offen=True)
        + monitor(456, 344, 1.0, txt(42, 33, "Hallo!", 20))
    )
    return b + txt(84, 364, "Tastatur", 17) + txt(270, 364, "Rechner", 17) + txt(456, 364, "Bildschirm", 17)


def haselnuss(x, y, w=0, k=1):
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", nuss_)


NUESSE = (
    (150, 60, 20, 0.5),
    (300, 120, -30, 0.55),
    (288, 236, 70, 0.55),
    (60, 285, 10, 0.5),
    (212, 290, -20, 0.55),
    (300, 366, 160, 0.52),
    (222, 372, 40, 0.55),
    (52, 210, -60, 0.45),
    (318, 44, 90, 0.5),
)


@teil("nuesse", 380, 428)
def _():
    b = innenleben()
    staub = lambda x, y, q: "".join(
        ci(x + q * a, y + q * c, q * s, "#c9c3b6", 0)
        for a, c, s in ((-0.9, 0.1, 0.55), (0, -0.2, 0.7), (0.9, 0.15, 0.5))
    )
    b += staub(250, 376, 13) + staub(290, 288, 9) + staub(90, 46, 8) + staub(150, 292, 8)
    return b + "".join(haselnuss(*n) for n in NUESSE)


@teil("innen", 380, 428)
def _():
    return innenleben()


def kissen(x, y, k=1, farbe=R_):
    b = P(
        "M-70-40Q-78-58-60-52Q0-62 60-52Q78-58 70-40Q76-20 70-4Q78 12 60 6Q0 14-60 6Q-78 12-70-4Q-76-20-70-40Z",
        farbe,
        5,
    )
    return an(
        x,
        y,
        k,
        b
        + L("M-50-38Q0-46 50-38M-50-6Q0 0 50-6", 3, "#e2574c")
        + "".join(ci(a, -23, 4, "#fff", 0) for a in (-26, 0, 26)),
    )


@teil("kein-system", 520, 400)
def _():
    b = r(-5, -5, 530, 300, "#dcedf5", 0, 0) + r(-5, 290, 530, 115, "#c98a4b", 0, 0) + L("M-5 290H525", 5)
    b += monitor(170, 318, 2.7) + r(62, 130, 216, 124, "#1d2b4f", 5, 0)
    b += (
        txt(170, 176, "Kein Betriebssystem", 20, "#fff")
        + txt(170, 202, "gefunden", 20, "#fff")
        + r(98, 224, 13, 20, "#fff", 0, 0)
    )
    return b + kissen(404, 380, 1.2) + tier("seite-wastl", 404, 344, 1.75, True)


@teil("ram-ssd", 540, 300)
def _():
    b = r(4, 4, 260, 292, "#fff1c9", 14, 4.4) + r(276, 4, 260, 292, "#dcedf5", 14, 4.4)
    b += txt(134, 38, "Arbeitsspeicher", 21) + txt(406, 38, "SSD", 21)
    # Schreibtisch mit wenigen offenen Blättern
    b += r(24, 176, 220, 16, HOLZ, 3, 4.4) + L("M44 192V244M224 192V244", 9) + L("M44 192V244M224 192V244", 3.6, HOLZ)
    b += (
        blatt(46, 118, 48, 58, text(8, 12, 32, 4, 10, STAHL, 4), -6)
        + blatt(106, 112, 48, 64, text(8, 12, 32, 4, 11, STAHL, 4), 3)
        + rotstift(190, 168, 0.55, 60)
    )
    b += (
        L("M198 176V150M198 150L176 118", 7)
        + L("M198 176V150M198 150L176 118", 3, STAHL)
        + P("M160 104L186 92 196 116 168 128Z", GOLD, 4)
    )
    b += txt(134, 270, "wenig Platz, sehr schnell", 15.5)
    # Schrank mit vielen Ordnern
    b += r(306, 58, 200, 186, HOLZ, 5, 5) + "".join(r(316, y, 180, 50, "#8a5a33", 1, 3.4) for y in (68, 126, 184))
    F = (R_, G, B_, GOLD, LILA, "#fff", R_, B_, G)
    b += "".join(
        r(320 + i * 19.4, y + 7, 16, 43, F[(i + j * 2) % 9], 1.5, 3)
        + L(f"M{328 + i * 19.4} {y + 16}v12", 2.6, "#fff" if F[(i + j * 2) % 9] != "#fff" else STAHL)
        for j, y in enumerate((68, 126, 184))
        for i in range(9)
    )
    return b + txt(406, 270, "viel Platz, bleibt für immer", 15.5)


# Ordnerbaum von Fiona für Stunde 10: Tiefe, Art, Name
BAUM = (
    (0, "laufwerk", "C:"),
    (1, "ordner", "Fiona"),
    (2, "ordner", "Freizeit"),
    (3, "ordner", "Fotos"),
    (4, "jpg", "mond.jpg"),
    (4, "jpg", "motte.jpg"),
    (3, "ordner", "Musik"),
    (4, "mp3", "flattern.mp3"),
    (2, "ordner", "Schule"),
    (3, "ordner", "Deutsch"),
    (4, "docx", "gedicht.docx"),
    (3, "ordner", "Mathe"),
    (4, "docx", "zahlen.docx"),
)


@teil("baum", 420, 456)
def _():
    b = r(4, 4, 412, 448, "#fbfaf6", 14, 4.4)
    x, y = (lambda i: 34 + BAUM[i][0] * 46), (lambda i: 34 + i * 32)
    # Äste: von jedem Eintrag senkrecht hoch bis zum Eintrag darüber
    for i, (tiefe, _, _) in enumerate(BAUM):
        if tiefe:
            v = max(j for j in range(i) if BAUM[j][0] == tiefe - 1)
            b += L(f"M{x(v)} {y(v) + 12}V{y(i)}H{x(i) - 14}", 3.4, STAHL)
    FARBE = {"jpg": LILA, "mp3": "#c9557f", "docx": B_}
    for i, (_, art, name) in enumerate(BAUM):
        if art == "ordner":
            b += P(f"M{x(i) - 14} {y(i) - 9}q0-3 3-3h7l4 4h10q3 0 3 3v14q0 3-3 3h-21q-3 0-3-3Z", GOLD, 3)
        elif art == "laufwerk":
            b += (
                r(x(i) - 15, y(i) - 9, 30, 18, HELLGRAU, 4, 3)
                + ci(x(i) + 8, y(i) + 3, 2.4, G, 0)
                + L(f"M{x(i) - 9} {y(i) + 3}h9", 2.4)
            )
        else:
            b += P(f"M{x(i) - 9} {y(i) - 13}h12l7 7v20h-19Z", "#fff", 2.8) + r(
                x(i) - 9, y(i) - 1, 19, 8, FARBE[art], 0, 0
            )
        b += wort(x(i) + 24, y(i) + 6, name, 18, "sans")
    return b


# Von-Neumann-Rechner, angeordnet wie der Modellrechner in js/rechner/modell.js
@teil("modell", 600, 384)
def _():
    b = r(4, 4, 262, 376, "#fff1c9", 14, 4.4) + txt(135, 36, "Speicherwerk", 21)
    for i, t_ in enumerate(("LIES 9", "LADE 9", "ADDIERE 10", "STOPP", "", "", "", "")):
        b += (
            r(18, 50 + i * 40, 128, 34, "#fff", 5, 3)
            + txt(32, 73 + i * 40, str(i + 1), 15, STAHL)
            + (txt(94, 73 + i * 40, t_, 15.5, B_) if t_ else "")
        )
    for i, t_ in enumerate(("12", "30", "", "", "", "", "", "")):
        b += (
            r(156, 50 + i * 40, 98, 34, "#fff", 5, 3)
            + txt(174, 73 + i * 40, str(i + 9), 15, STAHL)
            + (txt(218, 73 + i * 40, t_, 16.5) if t_ else "")
        )
    # Bus in der Mitte mit Abzweigungen
    b += r(288, 14, 28, 356, STAHL, 6, 4.4) + "".join(L(f"M{296 + i * 6} 22V362", 1.6, "#5d6b73") for i in range(3))
    b += "".join(
        L(f"M{x} {y}h22", 9) + L(f"M{x} {y}h22", 4, STAHL) for x, y in ((266, 190), (316, 52), (316, 190), (316, 332))
    )
    b += Gr("translate(302 262) rotate(-90)", r(-30, -14, 60, 28, "#fff", 12, 3) + txt(0, 6, "Bus", 17))
    b += (
        r(338, 4, 258, 92, "#d9f0cf", 14, 4.4)
        + txt(420, 58, "Eingabewerk", 19)
        + an(
            512,
            26,
            1,
            r(-10, 6, 76, 38, "#dfe5e8", 5, 3.4)
            + "".join(r(-4 + i * 13, 12 + j * 10, 9, 6.5, "#fff", 1, 1.6) for i in range(5) for j in range(3)),
        )
    )
    b += r(338, 108, 258, 168, "#cfe7f3", 14, 4.4) + txt(467, 264, "Prozessor (CPU)", 18)
    b += (
        r(350, 120, 114, 120, "#fff", 9, 3.4)
        + txt(407, 144, "Steuerwerk", 16.5)
        + r(394, 156, 26, 70, DUNKEL, 7, 3.4)
        + "".join(ci(407, 169 + i * 22, 7.5, c, 2.4) for i, c in enumerate((R_, GOLD, "#46c25a")))
    )
    b += (
        r(471, 120, 114, 120, "#fff", 9, 3.4)
        + txt(528, 144, "Rechenwerk", 16.5)
        + "".join(
            r(492 + (i % 2) * 38, 156 + (i // 2) * 37, 32, 31, c, 5, 3)
            + txt(508 + (i % 2) * 38, 178 + (i // 2) * 37, z, 20)
            for i, (z, c) in enumerate((("+", "#ffe14d"), ("−", "#ffe14d"), ("·", "#ffe14d"), ("=", "#ffb35c")))
        )
    )
    b += (
        r(338, 288, 258, 92, "#f8d3cf", 14, 4.4)
        + txt(420, 342, "Ausgabewerk", 19)
        + r(502, 302, 76, 50, SCHWARZ, 5, 3.4)
        + r(508, 308, 64, 38, "#8ed6f8", 2, 0)
        + txt(540, 335, "42", 22)
        + r(530, 352, 20, 10, DUNKEL, 0, 2.6)
        + r(518, 361, 44, 7, DUNKEL, 3, 2.6)
    )
    return b


# ---------- Zeitstrahl ----------
@teil("z-z3")
def _():
    b = r(6, 12, 26, 76, DUNKEL, 3, 4) + r(37, 12, 26, 76, DUNKEL, 3, 4) + r(68, 40, 26, 48, HOLZ, 3, 4)
    b += "".join(
        r(x + i * 7.4, 18 + j * 9, 5, 6, GOLD if (i * 3 + j * 5 + x) % 7 == 0 else HELLGRAU, 0, 1.4)
        for x in (9, 40)
        for i in range(3)
        for j in range(7)
    )
    return (
        b
        + "".join(ci(75 + i * 6, 49, 2.200, R_ if i % 2 else "#fff", 1.4) for i in range(3))
        + r(73, 60, 16, 12, "#fff", 1, 2.2)
    )


@teil("z-roehren")
def _():
    b = r(6, 60, 88, 30, DUNKEL, 4, 4.4) + "".join(
        P(f"M{x - 9} 60V30Q{x - 9} 16 {x} 14Q{x + 9} 16 {x + 9} 30V60Z", "#dff3fd", 3.6)
        + L(f"M{x - 4} 52V36H{x + 4}V52", 2.6, "#ff9a2e")
        for x in (22, 50, 78)
    )
    return b + "".join(ci(18 + i * 16, 75, 4, c, 2.4) for i, c in enumerate((G, GOLD, R_, "#fff", B_)))


@teil("z-chip")
def _():
    b = "".join(r(14 + i * 13, y, 7, 20, GOLD, 1, 2.6) for i in range(6) for y in (18, 62)) + r(
        6, 32, 88, 36, SCHWARZ, 3, 4
    )
    return b + ci(14, 50, 4, STAHL, 0) + txt(54, 56, "4004", 18, "#fff")


@teil("z-heim")
def _():
    b = (
        r(20, 6, 60, 46, "#d8c9a8", 6, 4.4)
        + r(28, 13, 40, 32, "#2f3aa8", 5, 3)
        + txt(46, 34, "READY", 9.5, "#b9c4ff")
        + ci(74, 22, 2.600, SCHWARZ, 0)
        + ci(74, 32, 2.600, SCHWARZ, 0)
    )
    b += P("M12 60H88L96 88Q96 92 92 92H8Q4 92 4 88Z", "#d8c9a8", 4.4)
    return (
        b
        + "".join(r(17 + i * 9.6 - j * 1.5, 66 + j * 8, 7, 5.4, DUNKEL, 1, 0) for j in range(2) for i in range(7))
        + r(30, 83, 40, 4.500, DUNKEL, 1, 0)
    )


@teil("z-www")
def _():
    b = ci(50, 50, 42, "#8ed6f8", 4.4) + P(
        "M22 24Q34 14 46 20Q48 32 36 36Q34 48 22 44Q14 34 22 24ZM56 44Q72 36 84 44Q86 62 72 74Q60 72 60 58Q52 52 56 44Z",
        G,
        0,
    )
    return (
        b
        + L("M8 50H92M50 8Q22 50 50 92M50 8Q78 50 50 92", 3)
        + ci(50, 50, 42, "none", 4.4)
        + r(14, 40, 72, 22, "#fff", 6, 3.6)
        + txt(50, 57, "www", 18, B_)
    )


@teil("z-super")
def _():
    b = "".join(
        r(6 + i * 23, 14, 19, 74, SEHR_DUNKEL, 2, 3.6)
        + "".join(
            L(f"M{10 + i * 23} {24 + j * 9}h11", 3, ("#46c25a", B_, "#46c25a", GOLD)[(i + j) % 4]) for j in range(7)
        )
        for i in range(4)
    )
    return b + L("M2 90H98", 5)


@teil("z-uhr")
def _():
    b = (
        r(34, 2, 32, 24, SEHR_DUNKEL, 4, 4)
        + r(34, 74, 32, 24, SEHR_DUNKEL, 4, 4)
        + r(20, 18, 60, 64, STAHL, 15, 4.4)
        + r(28, 26, 44, 48, SCHWARZ, 9, 0)
    )
    return b + L("M36 52h8l5-12 7 22 4-10h8", 3.6, "#46c25a") + r(80, 42, 6, 14, STAHL, 2, 3)


@teil("lebensweg", 560, 330)
def _():
    S = (
        (92, 104, "#f3e3c3", "1 Rohstoffe"),
        (280, 104, "#dcedf5", "2 Herstellung"),
        (468, 104, "#e6f5df", "3 Benutzen"),
        (280, 268, "#f9e0de", "4 Ende"),
    )
    b = ""
    for x, y, c, t_ in S:
        b += ci(x, y - 26, 62, c, 4.4) + txt(x, y + 60, t_, 18)
    b += (
        pfeil_dick(160, 78, 212, 78)
        + pfeil_dick(348, 78, 400, 78)
        + pfeil(470, 176, 358, 262, SCHWARZ, 6, 26)
        + pfeil(202, 262, 92, 176, SCHWARZ, 6, 26)
    )
    b += (
        P("M44 104L70 62 84 78 104 48 140 104Z", "#a98a5e", 4.4)
        + Gr(
            "translate(110 90) rotate(-30)",
            L("M0 0V-44", 7) + L("M0 0V-44", 3, HOLZ) + P("M-22-40Q0-56 22-40Q0-46-22-40Z", STAHL, 3),
        )
        + "".join(ci(a, c, 3.6, GOLD, 2) for a, c in ((70, 94), (86, 98), (60, 100)))
    )
    b += (
        r(238, 66, 84, 42, STAHL, 1, 4)
        + P("M238 66V46L258 58V46L278 58V46L298 58V66Z", DUNKEL, 4)
        + r(304, 26, 12, 40, R_, 1, 3.6)
        + ci(312, 16, 7, "#b9c6cd", 0)
        + ci(322, 6, 9, "#cfd8dd", 0)
        + "".join(r(248 + i * 24, 78, 14, 14, GOLD, 1, 3) for i in range(3))
    )
    b += monitor(468, 116, 0.94, P("M0 50V38L22 18 40 34 56 22 84 44V50Z", G, 0))
    b += (
        P("M254 224H306L300 282H260Z", G, 4.4)
        + r(248, 214, 64, 12, G, 3, 4)
        + "".join(
            Gr(
                f"translate(280 254) rotate({w})",
                L("M-7 9L-12 0M-12 0L-5-9", 4, "#fff") + P("M-9-13L1-12-5-3Z", "#fff", 0),
            )
            for w in (0, 120, 240)
        )
    )
    return b


@teil("lizenz", 560, 340)
def _():
    b = r(6, 6, 548, 328, CREME, 10, 5) + r(18, 18, 524, 304, "none", 6, 2.6, B_)
    b += wort(280, 62, "Lizenz", 34, "serif", B_, 0.5) + wort(
        280, 92, "für das Spiel „Wurst-Jagd 3“", 19, "sans", "#111", 0.5
    )
    Z = (
        ("Hersteller", "Dackel Games"),
        ("Verkauft an", "Fritz Fuchs, 3. September 2026"),
        ("Geräte", "höchstens 2, beide von derselben Person"),
        ("Gültig", "12 Monate"),
        ("Verboten", "kopieren, verleihen, verkaufen"),
        ("Schlüssel", "WURST-7K2M-9Q4T"),
    )
    for i, (a, c) in enumerate(Z):
        b += (
            wort(48, 134 + i * 34, a, 17, "sans", "#4a555c")
            + wort(170, 134 + i * 34, c, 17, "sans")
            + L(f"M48 {142 + i * 34}H{(512 if i < 3 else 404)}", 1.6, "#c9b98f")
        )
    z = P("M452 268l-14 44 18-8 12 16 8-46M484 268l14 44-18-8-12 16", R_, 3.4)
    return (
        b
        + z
        + "".join(Gr(f"translate(468 246) rotate({w})", ci(0, -30, 9, GOLD, 3)) for w in range(0, 360, 36))
        + ci(468, 246, 30, GOLD, 3.6)
        + wort(468, 254, "GÜLTIG", 14.5, "sans", "#111", 0.5)
    )


# ---------- Schädlinge ----------
def gesicht(x, y, k=1, mund="M-9 10Q0 4 9 10", brauen=True):
    b = "".join(ci(s * 9, -4, 7, "#fff", 2.8) + ci(s * 9 + 1, -3, 3, SCHWARZ, 0) for s in (-1, 1)) + L(mund, 3.2)
    return an(x, y, k, b + (L("M-18-16L-5-11M18-16L5-11", 3.6) if brauen else ""))


@teil("m-virus")
def _():
    b = "".join(
        Gr(f"rotate({w} 50 50)", L("M50 24V9", 6.5) + L("M50 24V9", 2.4, "#6fb544") + ci(50, 9, 6, "#c0392b", 3))
        for w in range(0, 360, 45)
    )
    return (
        b + ci(50, 50, 28, "#8fd05a", 4.4) + ci(36, 62, 4, "#6fb544", 0) + ci(64, 34, 5, "#6fb544", 0) + gesicht(50, 50)
    )


@teil("m-wurm")
def _():
    d = "M12 84Q30 96 40 78T62 62Q82 60 78 36"
    b = L(d, 27) + L(d, 18.5, "#f29aa8") + L("M22 80l5 13M38 70l12 7M54 56l8 12M68 53l12 8", 3, "#c96a7c")
    b += ci(74, 30, 20, "#f29aa8", 4.4) + gesicht(74, 32, 0.86) + stecker("lan", 16, 74, 0.6)
    return Gr("translate(8 2) scale(.92)", b)


@teil("m-trojaner")
def _():
    b = (
        P("M20 62H70V80H20Z", HOLZ, 4.4)
        + L("M28 78V92M62 78V92", 10)
        + L("M28 78V92M62 78V92", 4, "#8a5a33")
        + ci(26, 92, 6, DUNKEL, 3)
        + ci(64, 92, 6, DUNKEL, 3)
    )
    b += (
        P("M52 64L60 22 74 10 80 18 92 30 88 42 76 38 72 64Z", HOLZ, 4.4)
        + P("M60 22L52 26 52 34 46 38 50 46 44 52 52 64", "#8a5a33", 4)
        + P("M66 14L64 4 74 10Z", HOLZ, 3.6)
    )
    b += (
        r(28, 66, 20, 11, SCHWARZ, 2, 3)
        + ci(34, 71.500, 2.4, "#ffe14d", 0)
        + ci(42, 71.500, 2.4, "#ffe14d", 0)
        + ci(78, 24, 2.800, SCHWARZ, 0)
        + L("M20 62Q8 60 10 76", 5)
    )
    return b + P("M60 52H74L76 60H58Z", R_, 3)


@teil("m-erpresser")
def _():
    b = (
        L("M32 44V30Q32 10 50 10T68 30V44", 13)
        + L("M32 44V30Q32 10 50 10T68 30V44", 5.4, STAHL)
        + r(16, 42, 68, 50, GOLD, 9, 4.6)
    )
    b += r(16, 52, 68, 17, SCHWARZ, 0, 0) + "".join(
        ci(x, 60.500, 5.4, "#fff", 0) + ci(x + 1, 61, 2.400, SCHWARZ, 0) for x in (38, 62)
    )
    return (
        b
        + P("M38 80Q50 74 62 80", "none", 3.6)
        + r(16, 42, 68, 50, "none", 9, 4.6)
        + ci(84, 84, 12, "#fff", 3.6)
        + txt(84, 90, "€", 17)
    )


@teil("m-spion")
def _():
    b = (
        P("M22 92Q22 64 50 64T78 92Z", "#8a6f4d", 4.4)
        + ci(50, 48, 21, "#f3c9a0", 4.4)
        + ell(50, 34, 34, 6.500, DUNKEL, 4)
        + P("M30 33Q30 10 50 14Q70 10 70 33Z", DUNKEL, 4.4)
        + L("M31 28H69", 4.4, R_)
    )
    return (
        b
        + r(29, 42, 18, 12, SCHWARZ, 5, 0)
        + r(53, 42, 18, 12, SCHWARZ, 5, 0)
        + L("M44 46h12", 4)
        + L("M42 60Q50 57 58 60", 3)
        + lupe_klein(78, 84, 16, 0.8)
    )


# ---------- Unglücke und Orte für die Sicherungskopie ----------
@teil("u-defekt")
def _():
    return TEILE["t-hdd"][0]() + P("M58 4L42 34 58 40 38 68 56 72 44 96 70 64 54 58 74 32 60 26 76 4Z", "#fff", 4)


@teil("u-wasser")
def _():
    b = (
        r(24, 8, 52, 12, STAHL, 4, 4.4)
        + r(42, 18, 16, 16, STAHL, 1, 4.4)
        + P("M50 36Q68 58 68 68A18 18 0 0 1 32 68Q32 58 50 36Z", "#6ab8f2", 4.4)
    )
    return (
        b
        + L("M41 68q1 9 10 10", 3.4, "#fff")
        + P("M4 92Q18 82 32 92T60 92 96 90V100H4Z", "#6ab8f2", 0)
        + L("M4 92Q18 84 32 92T60 92 96 90", 4)
    )


@teil("u-weg")
def _():
    return (
        Gr("translate(0 16) scale(.8)", TEILE["usb-stick"][0]())
        + ci(76, 26, 21, R_, 4.4)
        + txt(76, 37, "?", 32, "#fff")
    )


@teil("o-pc")
def _():
    return tower(50, 97, 0.215, offen=True)


@teil("o-oma")
def _():
    b = (
        r(18, 44, 64, 48, CREME, 2, 4.4)
        + P("M8 48L50 10 92 48Z", R_, 4.6)
        + r(42, 62, 18, 30, HOLZ, 1, 3.6)
        + r(24, 56, 13, 13, "#8ed6f8", 1, 3)
        + r(65, 56, 13, 13, "#8ed6f8", 1, 3)
        + r(68, 12, 10, 20, DUNKEL, 0, 3.4)
    )
    return b + P("M50 40C38 30 40 22 45 22Q49 22 50 27Q51 22 55 22C60 22 62 30 50 40Z", "#fff", 2.8)


@teil("o-ranzen")
def _():
    b = (
        L("M36 22V16Q36 8 50 8T64 16V22", 6)
        + r(16, 20, 68, 70, B_, 14, 4.6)
        + r(24, 54, 52, 28, "#4f9ec0", 5, 3.6)
        + P("M18 28Q50 58 82 28V24Q82 20 74 20H26Q18 20 18 24Z", G, 4)
    )
    return b + r(44, 38, 12, 14, GOLD, 2, 3) + L("M32 66h36", 3.4)


# ---------- Urkunde ----------
@teil("gesellenbrief", 460, 170)
def _():
    b = (
        konfetti(24, 6, 4, 454, 80, 5)
        + tower(112, 162, 0.3, G)
        + monitor(200, 162, 1.15, txt(42, 33, "Hallo!", 20))
        + meister(330, 164, 1.2, mund="froh")
    )
    return b + salatschuessel(424, 164, 0.42, False) + tastatur(266, 158, 0.42)


# ================= Werkbank für die Übersicht =================
# Der Computer der Schüler steht bei (300, 356), Bildschirm und Tastatur daneben. Das zeichnet js/rechner/werkstatt.js.
@teil("werkbank", 1000, 400)
def _():
    b = r(-5, -5, 1010, 350, "#fbe8c6", 0, 0) + ladenschild(560, 46, 0.86)
    b += (
        lochwand(18, 40, 128, 186)
        + schraubenzieher(42, 118, 0, 1.2, G)
        + schraubenzieher(70, 118, 0, 1.2, R_)
        + zange(104, 102, 0, 1.25, B_)
        + lupe_klein(50, 200, 0, 1.3)
        + loetkolben(104, 196, 0, 1.2)
    )
    b += r(664, 116, 318, 12, HOLZ, 2, 4.4) + L("M690 128v13M956 128v13", 4.4)
    b += (
        Gr("translate(676 58) scale(.58)", TEILE["laptop"][0]())
        + Gr("translate(746 58) scale(.58)", TEILE["lautsprecher"][0]())
        + Gr("translate(794 55) scale(.61)", TEILE["drucker"][0]())
        + salatschuessel(902, 114, 0.4, False)
    )
    b += tasse(964, 114, 0.6, R_, False)
    return (
        b
        + r(-5, 342, 1010, 64, "#c98a4b", 0, 0)
        + L("M-5 342H1005", 5)
        + L("M30 366H200M260 358H420M480 378H700M760 364H960", 3, "#a06a33")
    )


# ================= Titelbilder: 390 mal 251, der Boden liegt bei 206 =================
def buehne18(wand="#fbe8c6", boden_="#c98a4b", y=204):
    return r(-10, -10, 410, y + 12, wand, 0, 0) + r(-10, y, 410, 60, boden_, 0, 0) + L(f"M-10 {y}H400", 5)


@titel("i18")
def _():
    b = (
        buehne18()
        + lochwand(18, 74, 92, 92)
        + schraubenzieher(38, 130, 0, 0.9, G)
        + zange(64, 118, 0, 0.92, B_)
        + lupe_klein(92, 134, 0, 0.9)
    )
    return b + tower(158, 226, 0.4, G) + meister(300, 226, 1.12)


def automat(x, y, k=1, an_="Wähle!"):
    """Getränkeautomat, (x, y) ist die Mitte unten"""
    b = r(-48, -150, 96, 150, B_, 8, 5) + r(-40, -140, 54, 92, "#dff3fd", 4, 3.6)
    F = (R_, G, GOLD, "#ff9a2e")
    b += "".join(
        r(-35 + i * 12.500, -134 + j * 29, 9, 19, F[(i + j) % 4], 2, 2.4) for i in range(4) for j in range(3)
    ) + L("M-40-112H14M-40-83H14", 3)
    b += (
        r(20, -140, 22, 16, SCHWARZ, 2, 2.6)
        + "".join(ci(31, -112 + i * 13, 4.6, c, 2.4) for i, c in enumerate((R_, G, GOLD)))
        + r(27, -72, 8, 14, SCHWARZ, 2, 0)
    )
    return an(x, y, k, b + r(-36, -36, 50, 22, SCHWARZ, 4, 3))


@titel("i18-1")
def _():
    b = automat(196, 222, 1.06)
    b += (
        ci(62, 172, 17, GOLD, 4.4)
        + txt(62, 180, "1 €", 17)
        + r(306, 146, 32, 54, R_, 5, 4.4)
        + ell(322, 146, 16, 5, HELLGRAU, 3.6)
        + L("M310 164h24M310 172h24", 3, "#fff")
    )
    b += pfeil(92, 172, 132, 172, SCHWARZ, 6) + pfeil(256, 172, 296, 172, SCHWARZ, 6)
    b += "".join(buchstabe(x, 104, z, c, 18) for x, z, c in ((62, "E", G), (322, "A", R_)))
    b += buchstabe(196, 38, "V", B_, 18)
    return buehne18("#cfeefc", "#a9d977") + Gr("translate(-32 0)", b) + karl_steht(336, 238, 0.7)


@titel("i18-2")
def _():
    b = buehne18("#dcedf5") + salatschuessel(140, 222, 1.08)
    return b + tier("rosi", 304, 222, 1.32, True)


@titel("i18-3")
def _():
    b = buehne18("#e6f5df") + tower(142, 228, 0.47, B_, "#125a77")
    b += haselnuss(98, 214, 20, 0.46) + haselnuss(170, 218, 100, 0.46) + haselnuss(196, 176, -30, 0.42)
    b += haselnuss(238, 222, 90, 0.56) + haselnuss(262, 226, 60, 0.56)
    return b + frieda_sitzt(318, 224, 0.94)


@titel("i18-4")
def _():
    b = (
        buehne18("#dcedf5")
        + monitor(118, 224, 1.72)
        + r(50, 104, 136, 78, "#1d2b4f", 3, 0)
        + txt(118, 134, "Kein", 15, "#fff")
        + txt(118, 153, "Betriebssystem", 15, "#fff")
        + r(76, 162, 8, 13, "#fff", 0, 0)
    )
    return b + kissen(290, 220, 0.82) + tier("seite-wastl", 290, 196, 1.2, True)


def fensterchen(x, y, name, k=0.5, w=0):
    return Gr(f"translate({x} {y}) rotate({w}) scale({k}) translate(-50 -50)", TEILE[name][0]())


@titel("i18-5")
def _():
    b = buehne18("#efe6fb", "#b9a3d9")
    for x, y, n, k, w in (
        (58, 78, "s-spiel", 0.62, -8),
        (52, 152, "s-musik", 0.6, 6),
        (122, 48, "s-browser", 0.58, 4),
        (330, 76, "s-chat", 0.62, 8),
        (340, 152, "s-video", 0.6, -6),
        (268, 46, "s-bild", 0.58, -5),
    ):
        b += fensterchen(x, y, n, k, w)
    return b + tier("willi", 196, 222, 1.62)


@titel("i18-6")
def _():
    b = r(-10, -10, 410, 271, PLATINE, 0, 0) + L(
        "M-10 40H70V84M-10 200H60V170M400 60H330V96M400 214H318V178M120-10V50M270 261V206M196 261V216", 5, PLATINE_HELL
    )
    b += "".join(r(92 + i * 26, y, 12, 26, GOLD, 1, 3) for i in range(8) for y in (38, 190)) + r(
        76, 58, 238, 138, SEHR_DUNKEL, 9, 5
    )
    b += (
        r(92, 74, 96, 46, GOLD, 6, 3.6)
        + txt(140, 104, "Steuern", 17)
        + r(202, 74, 96, 46, "#ff9a2e", 6, 3.6)
        + txt(250, 104, "Rechnen", 17)
    )
    b += L("M140 120V146M250 120V146M196 146V160M106 146H286", 7) + L(
        "M140 120V146M250 120V146M196 146V160M106 146H286", 3, "#fff"
    )
    return (
        b
        + "".join(
            r(98 + i * 34, 154, 28, 28, "#dff3fd", 3, 3.4) + txt(112 + i * 34, 175, t_, 17)
            for i, t_ in enumerate(("7", "5", "12", "?", "0", "3"))
        )
        + tier("elefant", 333, 262, 1.04)
    )


@titel("i18-7")
def _():
    b = buehne18("#fff1c9") + klemmbrett(46, 40, 150, 170)
    for i, (n, t_) in enumerate((("1", "LIES"), ("2", "LADE"), ("3", "ADDIERE"), ("4", "ZEIGE"))):
        b += (
            ci(72, 84 + i * 31, 11, (G, B_, R_, "#d9632a")[i], 3)
            + txt(72, 89.500 + i * 31, n, 15, "#fff")
            + txt(92, 90 + i * 31, t_, 17, anchor=0)
        )
    return b + tier("seite-schnecke", 292, 222, 1.36)


@titel("i18-8")
def _():
    b = (
        buehne18("#e6f5df", "#a9d977")
        + Gr("translate(10 62) scale(1.56)", TEILE["z-z3"][0]())
        + pfeil(182, 104, 244, 104, SCHWARZ, 7)
    )
    b += Gr("translate(258 84) scale(1.22)", TEILE["smartphone"][0]())
    return (
        b
        + P("M356 108Q330 104 332 78Q360 76 356 108Z", G, 4)
        + L("M356 108Q350 92 340 84", 3)
        + L("M354 108Q356 120 350 132", 4)
        + dachs(212, 232, 0.56, "zeigt")
    )


@titel("i18-9")
def _():
    b = (
        buehne18("#ffe8d6")
        + r(30, 170, 210, 14, HOLZ, 2, 4.4)
        + "".join(
            Gr(f"translate({40 + i * 48} 118) scale(.52)", Gr("rotate(-58 50 50)", TEILE["usb-stick"][0]()))
            for i in range(4)
        )
    )
    b += (
        r(34, 184, 202, 44, "#e2b27a", 0, 4.4)
        + txt(135, 213, "Nur 5 €!", 24)
        + tier("seite-fuchs", 316, 222, 1.4, True)
    )
    kopie = blatt(-20, -24, 28, 36, dreh=-6) + blatt(-6, -14, 28, 36, text(6, 10, 16, 3, 8, STAHL, 3), 6)
    return b + Gr(
        "translate(286 60)",
        ci(0, 0, 36, "#fff", 0)
        + kopie
        + L("M-25-25L25 25", 11)
        + ci(0, 0, 36, "none", 11)
        + L("M-25-25L25 25", 5.6, R_)
        + ci(0, 0, 36, "none", 5.6, R_),
    )


def ordner_(x, y, k=1, farbe=GOLD, t_=""):
    """Ordner wie auf dem Bildschirm, (x, y) ist links oben, 60 mal 46"""
    b = P("M2 8Q2 3 7 3H22L28 10H53Q58 10 58 15V41Q58 45 53 45H7Q2 45 2 41Z", farbe, 4) + L("M4 18H56", 2.6, "#c99a1c")
    return an(x, y, k, b + (txt(30, 37, t_, 13) if t_ else ""))


@teil("ordner")
def _():
    return ordner_(5, 14, 1.5)


@teil("startknopf")
def _():
    return (
        ci(50, 50, 40, DUNKEL, 4.6)
        + ci(50, 50, 30, "#46c25a", 4)
        + L("M50 32v18", 6.5, "#fff")
        + L("M39 39a15 15 0 1 0 22 0", 6, "#fff")
    )


def datei_(x, y, k=1, t_="", farbe=B_, dreh=0):
    """Blatt mit Endung, (x, y) ist die Mitte"""
    b = (
        P("M-22-30H10L22-18V30H-22Z", "#fff", 4)
        + P("M10-30V-18H22", HELLGRAU, 3)
        + r(-26, 4, 52, 19, farbe, 3, 3.4)
        + txt(0, 18.500, t_, 15, "#fff")
    )
    return Gr(f"translate({x} {y}) rotate({dreh}) scale({k})", b)


@titel("i18-10")
def _():
    b = r(-10, -10, 410, 271, "#dcedf5", 0, 0) + r(-10, -10, 410, 34, HOLZ, 0, 0) + L("M-10 24H400", 5)
    b += (
        L("M196 86V108M92 128V108H300V128M92 176V198M92 188H130M300 176V198", 5)
        + ordner_(154, 36, 1.32, GOLD, "Schule")
        + ordner_(56, 126, 1.12, GOLD, "IT")
        + ordner_(266, 126, 1.12, GOLD, "Mathe")
    )
    b += (
        datei_(156, 206, 0.78, "docx", B_)
        + datei_(300, 218, 0.78, "xlsx", G)
        + datei_(92, 222, 0.7, "pptx", "#d9632a", -6)
    )
    return b + Gr("translate(340 24) scale(1 -1)", tier("seite-fiona", 0, 0, 0.72))


@titel("i18-11")
def _():
    b = (
        buehne18("#efe6fb", "#b9a3d9")
        + datei_(70, 116, 1.2, "docx", B_, -8)
        + datei_(146, 176, 1.2, "png", "#e05a9c", 6)
        + datei_(172, 86, 1.1, "mp3", "#2f9c95", 8)
        + datei_(68, 196, 0.98, "exe", R_, 5)
    )
    return b + tier("giraffe", 290, 262, 2.05) + Gr("translate(362 92) rotate(10)", txt(0, 0, "?", 52, LILA))


def wurst(x, y, k=1, w=0):
    b = P("M-34-6Q-40 8-28 12Q0 28 28 12Q40 8 34-6Q28-12 22-4Q0 10-22-4Q-28-12-34-6Z", "#b4502a", 4) + L(
        "M-18 6q6 5 12 6M4 13q8 0 13-3", 3, "#e08a5a"
    )
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b)


@titel("i18-12")
def _():
    b = (
        buehne18("#cfe0ea", "#8fb3c9")
        + L("M118-10V92Q118 122 92 122T66 98", 9)
        + L("M118-10V92Q118 122 92 122T66 98", 3.8, HELLGRAU)
        + P("M66 98L56 112 76 110Z", HELLGRAU, 3.4)
    )
    b += (
        wurst(92, 126, 1.25, 4)
        + r(134, 34, 104, 62, "#fff", 5, 4.6)
        + L("M134 38L186 72 238 38", 4)
        + Gr("translate(238 34)", ci(0, 0, 15, R_, 4) + txt(0, 7, "!", 20, "#fff"))
    )
    return b + tier("seite-wastl", 262, 224, 1.85, True)


def schutzschild(x, y, k=1, farbe=G):
    return an(
        x,
        y,
        k,
        P("M0-50L42-36V0Q42 34 0 50Q-42 34-42 0V-36Z", farbe, 5)
        + P("M0-38L31-28V0Q31 25 0 38Z", "#fff", 0, e='opacity=".25"')
        + L("M-18-2L-4 13 20-16", 9, "#fff"),
    )


@titel("i18-13")
def _():
    b = buehne18("#fff1c9", "#a9d977") + schutzschild(98, 128, 1.32)
    for i, x in enumerate((176, 222, 268)):
        b += ell(x, 220, 21, 8, "#8a5a33", 3.6) + haselnuss(x, 196, (-12, 6, 14)[i], 0.72)
    return b + frieda_sitzt(336, 214, 0.86)


@titel("i18-14")
def _():
    b = buehne18("#fbe8c6") + konfetti(34, 8, 6, 384, 150, 9)
    b += Gr(
        "translate(60 34) rotate(-4)",
        r(0, 0, 124, 88, CREME, 4, 4.6)
        + r(7, 7, 110, 74, "none", 2, 2.4, B_)
        + txt(62, 32, "Gesellen-", 17)
        + txt(62, 50, "brief", 17)
        + L("M22 64h54", 3, STAHL)
        + ci(98, 64, 11, R_, 3),
    )
    return (
        b
        + tower(104, 228, 0.24, G)
        + meister(268, 226, 1.62, mund="froh", links=doktorhut(-2, 4, 0.62, -12), rechts=stern_(0, -14, 20, GOLD, 4))
    )


def frieda_sitzt(x, y, k=1):
    """Frieda aus dem Tippberg, (x, y) ist die Mitte am Boden"""
    t = (Path(SEITE) / "bilder/tippen/frieda-sitzt.svg").read_text("utf-8")
    vb = [float(v) for v in re.search(r'viewBox="([^"]+)"', t)[1].split()]
    innen = t[t.index(">", t.index("<svg")) + 1 : t.rindex("</svg>")]
    kopf = re.search(r"<svg([^>]*)>", t)[1]
    strich = re.search(r'stroke="([^"]+)"', kopf)
    s = 116 / vb[3]
    return Gr(
        f"translate({x} {y}) scale({k * s:.4f}) translate({-(vb[0] + vb[2] / 2):.1f} {-(vb[1] + vb[3]):.1f})",
        f'<g stroke="{strich[1] if strich else "#111"}">{innen}</g>',
    )


# ================= Ausgabe =================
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
    if da("bauteile"):
        T = {n: [b, h, rund(f())] for n, (f, b, h) in BAUTEILE.items()}
        Path("js/rechner").mkdir(exist_ok=True)
        Path("js/rechner/bauteile.js").write_text(
            "/* Bauteile des Computers als Zeichnungen: [Breite, Höhe, SVG]. Erzeugt von erzeuger/bilder-1-8.py, bitte nicht von Hand ändern.\n"
            "   {F} ist die Farbe des Gehäuses, {D} dieselbe Farbe in dunkel. Lüfterräder haben die Klasse rad. */\n"
            "const BAUTEILE = " + json.dumps(T, ensure_ascii=False, indent=1) + ";\n",
            "utf-8",
        )


if __name__ == "__main__":
    main()

"""Bilder für Mathematik, Klasse 5: Seekarte, Schiff, Dinge zum Packen und Titelbilder der Kacheln.

Aufruf im Ordner der Webseite: python3 erzeuger/mathe-bilder-5.py               alle
                               python3 erzeuger/mathe-bilder-5.py karte nat-2   nur diese Bilder

Ergebnis: bilder/mathe/*.svg
Die Crew und die kurzen Namen (P, L, ci …) kommen aus mathe-figuren.py.
Die Überschrift einer Kachel verdeckt den oberen Teil des Bildes. Wichtiges steht deshalb unten.
"""

# ruff: noqa: F821 (viele Namen kommen erst beim Laden von mathe-figuren.py dazu)
import importlib.util
import math
import random
import sys
from pathlib import Path

_s = importlib.util.spec_from_file_location("figuren", Path(__file__).with_name("mathe-figuren.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("__")})

ORDNER = Path("bilder/mathe")
BILDER = {}

MEER, MEER_D, MEER_H = "#8fd3ef", "#63b9de", "#c4eafa"
SAND, SAND_D = "#f6dfa4", "#e3c27a"
GRUEN, GRUEN_D = "#8ccf6a", "#4f9a3a"
ROT, GOLD, HOLZ, HOLZ_D = "#e8483b", "#ffd21f", "#c98a4b", "#9a6330"
STEIN, STEIN_D = "#b9c4ca", "#8b999f"


def bild(name, b, h):
    def tu(f):
        BILDER[name] = (f, b, h)
        return f

    return tu


def txt(x, y, t, g=24, farbe=INK, anker="middle", extra=""):
    return f'<text x="{x}" y="{y}" font-family="Poppins,Verdana,sans-serif" font-weight="700" font-size="{g}" text-anchor="{anker}" fill="{farbe}"{extra}>{t}</text>'


def flaeche(d, farbe):
    return f'<path d="{d}" fill="{farbe}"/>'


def wellen(x0, x1, y, farbe=MEER_H, schritt=34, sw=4):
    d = f"M{x0} {y}"
    for _ in range(int((x1 - x0) / schritt)):
        d += f"q{schritt / 4} -7 {schritt / 2} 0t{schritt / 2} 0"
    return L(d, sw, farbe)


def palme(x, y, k=1.0, kokos=True):
    s = rohr("M0 0Q6 -34 -4 -70", HOLZ, 15)
    for d in (
        "M-4 -70Q-34 -92 -58 -66Q-36 -70 -4 -66Z",
        "M-4 -70Q24 -96 50 -70Q28 -72 -4 -66Z",
        "M-4 -70Q-30 -62 -42 -34Q-22 -52 -2 -64Z",
        "M-4 -70Q22 -64 34 -36Q14 -54 -4 -64Z",
        "M-4 -72Q-8 -100 14 -110Q6 -92 0 -68Z",
    ):
        s += P(d, GRUEN_D, 4)
    if kokos:
        s += ci(-9, -62, 6, HOLZ_D, 3) + ci(3, -60, 6, HOLZ_D, 3)
    return an(x, y, k, s)


def kranich(x, y, k=1.0, spiegeln=False):
    """Ein Kranich steht im Wasser, schaut nach links. Der Punkt ist zwischen den Füßen"""
    s = L("M-5 0V-36M7 0V-36", 3.6)
    s += P("M-22 -48C-14 -66 18 -68 34 -50C44 -44 46 -32 40 -28C30 -36 4 -32 -10 -38C-18 -40 -24 -42 -22 -48Z", STEIN, 4)
    s += L("M26 -44Q38 -38 42 -24M18 -42Q30 -34 32 -22", 4, "#4a555c")
    s += rohr("M-16 -50C-32 -62 -12 -82 -26 -98", "#dfe6ea", 11)
    s += ell(-28, -102, 9, 7, "#4a555c", 3.4) + P("M-36 -103L-58 -98L-36 -97Z", "#f2c14e", 3) + ci(-29, -103, 1.8, "#fff", 0)
    s += L("M-33 -109Q-27 -112 -21 -108", 5, ROT)
    return Gr(f"translate({x} {y}) scale({-k if spiegeln else k} {k})", s)


def flug(x, y, k=1.0):
    """Ein fliegender Kranich aus der Ferne"""
    return an(x, y, k, L("M-16 -7Q-8 -12 0 0Q8 -12 16 -7", 4.4, "#31424c"))


# ================= Das Schiff =================
def schiff(crew=True):
    s = P("M-118 -44H122L98 2Q92 12 78 12H-82Q-98 12 -104 -4Z", ROT, 5)
    s += L("M-110 -24H112", 5, "#fff") + flaeche("M-100 -4L-96 4Q-92 10 -82 10H78Q90 10 95 2L98 -4Z", "#a5140d")
    s += r(-44, -96, 76, 54, "#fff", 5, 6) + r(-34, -84, 24, 20, MEER_H, 4, 4) + r(-2, -84, 24, 20, MEER_H, 4, 4)
    s += P("M-52 -96H40L34 -108H-46Z", BLAU_D, 4.6)
    s += r(-18, -146, 30, 40, GOLD, 5, 4) + L("M-10 -134H5M-2.5 -141.5V-126.5M-10 -118H5", 4)
    s += L("M78 -44V-168", 6) + L("M78 -44V-168", 2, HOLZ)
    s += P("M78 -166L128 -152L78 -136Z", "#fff", 4) + txt(95, -146, "∞", 20)
    s += L("M78 -160L-4 -108", 2.4)
    if crew:
        s = (
            an(-78, -42, 0.3, deka("jubelt"))
            + an(54, -42, 0.3, ham("jubelt"))
            + s
            + an(-3, -145, 0.24, alba("zeigt"))
        )
    return s


@bild("schiff", 270, 214)
def _():
    return an(126, 196, 1, schiff())


# ================= Muschel, Beutel, Kiste =================
@bild("muschel", 40, 36)
def _():
    s = P("M20 33C6 30 2 18 6 9C12 3 28 3 34 9C38 18 34 30 20 33Z", "#ffd9c4", 3)
    return s + L("M20 31V7M20 31L10 9M20 31L30 9", 2, "#d98a6a")


@bild("keks", 40, 40)
def _():
    s = ci(20, 20, 17, "#dca466", 3)
    for x, y, g in ((14, 13, 3), (26, 12, 2.4), (28, 23, 3), (18, 25, 2.6), (10, 22, 2), (22, 31, 2.2)):
        s += ci(x, y, g, "#6b3b16", 0)
    return s


@bild("beutel", 56, 62)
def _():
    s = P("M14 22C2 34 2 58 28 58C54 58 54 34 42 22Z", "#e9c48c", 3.6) + P("M14 22Q10 8 18 6Q28 12 38 6Q46 8 42 22Z", "#e9c48c", 3.6)
    return s + L("M12 22H44", 5, "#a5140d") + txt(28, 48, "10", 18)


@bild("kiste", 84, 70)
def _():
    s = r(5, 12, 74, 52, HOLZ, 4, 4) + L("M5 30H79M5 47H79", 3) + r(5, 8, 74, 12, "#dca466", 4, 3)
    return s + r(24, 27, 36, 24, "#fffdf5", 3, 4) + txt(42, 45, "100", 17)


# ================= Seekarte =================
def insel(x, y, b, h, farbe=SAND, rand=True):
    s = f'<ellipse cx="{x}" cy="{y + 6}" rx="{b + 16}" ry="{h + 12}" fill="{MEER_H}"/>' if rand else ""
    return s + P(
        f"M{x - b} {y}C{x - b} {y - h * 0.9} {x - b * 0.4} {y - h} {x} {y - h * 0.94}C{x + b * 0.5} {y - h * 1.06} {x + b} {y - h * 0.6} {x + b} {y}"
        f"C{x + b} {y + h * 0.8} {x + b * 0.4} {y + h} {x} {y + h * 0.92}C{x - b * 0.5} {y + h * 1.04} {x - b} {y + h * 0.7} {x - b} {y}Z",
        farbe,
        4,
    )


def karte_inseln():
    s = ""
    # 1 Strahlsund: Backsteingiebel, Steg mit Strichen, Kraniche
    s += insel(140, 318, 88, 42) + P("M82 306Q112 286 150 290Q196 294 214 312Q190 330 140 330Q96 328 82 306Z", GRUEN, 0)
    s += P("M100 306V250L113 236L126 250L139 226L152 250L165 236L178 250V306Z", "#c9573e", 4)
    s += r(128, 276, 22, 30, "#7a2d1f", 3.4, 10) + "".join(ci(x, 262, 5, "#ffe9c9", 3) for x in (113, 139, 165))
    s += L("M196 334H272", 14) + L("M196 334H272", 7, HOLZ)
    s += L("M206 324V344M222 327V341M238 324V344M254 327V341M270 324V344", 3.4)
    s += kranich(236, 372, 0.44) + kranich(266, 382, 0.36, True)
    # 2 Röm: Leuchtturm und Torbogen
    s += insel(300, 150, 78, 34)
    s += flaeche("M262 62L180 30V74Z", "#fff6c2") + flaeche("M284 62L366 34V76Z", "#fff6c2")
    s += P("M254 146L260 72H286L292 146Z", "#fff", 4) + flaeche("M257.5 124L259 104H287.5L289 124ZM260.5 88L261.5 76H285L286 88Z", ROT)
    s += P("M254 146L260 72H286L292 146Z", "none", 4) + r(258, 52, 30, 20, GOLD, 4, 3) + P("M254 52H292L273 34Z", ROT, 4)
    s += P("M312 150V104H366V150H352V132Q339 116 326 132V150Z", STEIN, 4) + r(306, 92, 66, 16, "#dfe6ea", 4, 2) + txt(339, 105, "XIV", 13)
    # 3 Summatra: Vulkan und Palmen
    s += insel(478, 322, 92, 42, GRUEN)
    s += P("M430 310L470 232Q480 226 492 232L534 310Q480 326 430 310Z", STEIN_D, 4) + P("M461 250L470 232Q480 226 492 232L501 249Q490 258 481 249Q470 258 461 250Z", ROT, 3.6)
    s += L("M482 214V186M468 200H496", 8) + L("M482 214V186M468 200H496", 3.4, GOLD)
    s += palme(412, 330, 0.62) + palme(552, 334, 0.56)
    # 4 Malediven: eine Insel als Malpunkt, zwei als Geteiltpunkte
    for x, y, k in ((612, 142, 26), (694, 112, 21), (694, 170, 21)):
        s += f'<ellipse cx="{x}" cy="{y + 4}" rx="{k + 17}" ry="{k * 0.72 + 13}" fill="#b6f0e6"/>' + ell(x, y, k, k * 0.72, SAND, 4)
    s += palme(612, 144, 0.46) + palme(694, 112, 0.34, False) + palme(694, 170, 0.34, False)
    # 5 Kap Hoch: steile Felsen mit Fahne
    s += insel(800, 334, 84, 34, GRUEN_D)
    s += P("M746 326L764 250L782 262L800 190L822 216L836 262L856 326Q800 344 746 326Z", STEIN, 4)
    s += L("M800 190L792 236L806 262M782 262L788 296M836 262L824 290", 3, STEIN_D)
    s += L("M800 192V138", 5) + P("M800 138H748L758 152L748 166H800Z", "#fff", 4) + txt(779, 159, "2⁴", 18)
    # 6 Kombinesien: drei Inseln, die Wege verzweigen sich
    s += L("M896 142L956 100M896 142L956 152M896 142L942 200", 4, "#fff", ' stroke-dasharray="2 9"')
    s += insel(890, 142, 32, 22) + insel(968, 98, 27, 17) + insel(972, 152, 27, 17) + insel(950, 204, 27, 17)
    s += palme(890, 146, 0.52)
    for x, y, f in ((968, 96, ROT), (972, 150, GOLD), (950, 202, "#2b6ca3")):
        s += L(f"M{x} {y}V{y - 34}", 4) + P(f"M{x} {y - 34}L{x + 22} {y - 26}L{x} {y - 18}Z", f, 3.4)
    # 7 Teilland: in gleiche Stücke geschnitten
    s += f'<ellipse cx="1032" cy="330" rx="88" ry="52" fill="{MEER_H}"/>'
    for a, b, f in ((0, 120, GRUEN), (120, 240, SAND), (240, 360, "#f9c2a0")):
        p = lambda w, R=1: (1032 + 9 * math.cos(math.radians((a + b) / 2)) + R * 66 * math.cos(math.radians(w)), 322 + 6 * math.sin(math.radians((a + b) / 2)) + R * 36 * math.sin(math.radians(w)))
        (mx, my), (x1, y1), (x2, y2) = p(0, 0), p(a), p(b)
        s += P(f"M{mx:.1f} {my:.1f}L{x1:.1f} {y1:.1f}A66 36 0 0 1 {x2:.1f} {y2:.1f}Z", f, 4)
    s += palme(1006, 322, 0.5) + palme(1066, 332, 0.42, False)
    return s


@bild("karte", 1160, 430)
def _():
    random.seed(5)
    s = f'<rect width="1160" height="430" fill="{MEER}"/>'
    for _i in range(34):
        x, y = random.randint(10, 1120), random.randint(16, 420)
        s += L(f"M{x} {y}q7 -6 14 0t14 0", 3, MEER_D)
    weg = "M40 404C60 372 84 372 140 372C250 372 190 196 300 196C400 196 380 380 478 380C580 380 560 210 652 210C742 210 700 384 800 384C890 384 850 232 926 232C1000 232 960 384 1032 384C1110 384 1120 300 1122 212"
    s += L(weg, 5, "#fff", ' stroke-dasharray="3 15"')
    s += karte_inseln()
    # Wegweiser ins Unendliche und Kompass
    s += L("M1122 200V128", 9) + L("M1122 200V128", 4, HOLZ) + P("M1092 120H1136L1152 134L1136 148H1092Z", "#fff", 4) + txt(1116, 143, "∞", 26)
    s += ci(62, 74, 36, "#fff", 4) + P("M62 44L70 74L62 104L54 74Z", ROT, 3) + P("M62 74L54 74L62 104L70 74Z", "#fff", 3) + txt(62, 34, "N", 16)
    return s


# ================= Titelbilder =================
def himmel(b, h, horizont, oben="#d8f1fb"):
    return f'<rect width="{b}" height="{h}" fill="{oben}"/><rect y="{horizont}" width="{b}" height="{h - horizont}" fill="{MEER}"/>' + L(f"M0 {horizont}H{b}", 4)


def boje(x, y, k, t):
    """Boje mit einer Zahl, der Punkt ist die Wasserlinie"""
    s = f'<ellipse cx="0" cy="2" rx="62" ry="12" fill="{MEER_H}"/>'
    s += P("M-44 0L-34 -92Q0 -104 34 -92L44 0Q0 14 -44 0Z", "#fff", 6)
    s += flaeche("M-43 -2L-40 -26Q0 -14 40 -26L43 -2Q0 12 -43 -2Z", ROT) + flaeche("M-36.5 -72L-34 -91Q0 -103 34 -91L36.5 -72Q0 -62 -36.5 -72Z", ROT)
    s += P("M-44 0L-34 -92Q0 -104 34 -92L44 0Q0 14 -44 0Z", "none", 6)
    s += txt(0, -30, t, 44 if len(t) < 2 else 36)
    return an(round(x), round(y), round(k, 3), s)


@bild("nat-1", 780, 526)
def _():
    s = himmel(780, 526, 214) + f'<circle cx="690" cy="214" r="58" fill="{GOLD}" stroke="{INK}" stroke-width="5"/>'
    s += f'<rect y="214" width="780" height="312" fill="{MEER}"/>' + L("M0 214H780", 4)
    s += wellen(30, 330, 262, MEER_D) + wellen(420, 640, 286) + wellen(40, 300, 486) + wellen(470, 760, 448, MEER_D) + wellen(330, 560, 500, MEER_D)
    # Die Bojen werden zum Horizont hin immer kleiner und hören nicht auf
    B = []
    for i in range(1, 30):
        k = 1.32 / (0.45 + 0.55 * i)
        B.append((690 - 560 * k / 1.32, 222 + 218 * k / 1.32, k, str(i)))
    for x, y, k, z in reversed(B):
        s += boje(x, y, k, z) if k > 0.16 else f'<circle cx="{x:.1f}" cy="{y - 30 * k:.1f}" r="{max(1.6, 40 * k):.1f}" fill="{ROT}" stroke="{INK}" stroke-width="{max(1, 7 * k):.1f}"/>'
    # Ham Ster steht auf einem Steg
    s += r(530, 470, 15, 60, HOLZ_D, 4, 2) + r(706, 470, 15, 60, HOLZ_D, 4, 2) + P("M500 454H800V478H500Z", HOLZ, 5) + L("M574 454V478M648 454V478M722 454V478", 3.4, HOLZ_D)
    return s + an(656, 458, 0.84, ham("denkt"))


@bild("nat-2", 780, 526)
def _():
    s = himmel(780, 526, 262)
    for x, y, k in ((560, 148, 1), (604, 130, 0.9), (640, 150, 1), (690, 128, 0.8), (600, 176, 0.8), (720, 168, 0.9)):
        s += flug(x, y, k)
    s += wellen(20, 300, 300) + wellen(430, 760, 318) + wellen(100, 420, 492, MEER_D)
    # Steg als Zahlenstrahl
    for x in (70, 250, 430, 610):
        s += r(x - 8, 396, 16, 70, HOLZ_D, 4, 2)
    s += P("M0 372H712V404H0Z", HOLZ, 5) + P("M706 352L768 388L706 424Z", HOLZ, 5)
    for i in range(0, 15):
        x = 70 + i * 45
        s += L(f"M{x} 372V{396 if i % 4 == 0 else 386}", 4.4 if i % 4 == 0 else 3)
    for i, t in ((0, "0"), (4, "10"), (8, "20"), (12, "30")):
        s += txt(70 + i * 45, 440, t, 34, "#fff", extra=f' stroke="{INK}" stroke-width="7" paint-order="stroke"')
    s += kranich(162, 372, 1.05) + kranich(340, 372, 1.15, True) + kranich(610, 372, 1.1)
    s += an(470, 372, 0.72, deka("zeigt"))
    return s


def strand(horizont=178):
    """Sandstrand mit einem Streifen Meer"""
    s = f'<rect width="780" height="526" fill="#d8f1fb"/><rect y="{horizont}" width="780" height="100" fill="{MEER}"/>' + L(f"M0 {horizont}H780", 4)
    s += wellen(10, 760, horizont + 30) + P(f"M-10 {horizont + 72}Q200 {horizont + 46} 420 {horizont + 64}Q620 {horizont + 80} 790 {horizont + 54}V540H-10Z", SAND, 5)
    random.seed(9)
    for _i in range(34):
        x, y = random.randint(8, 772), random.randint(horizont + 100, 515)
        s += f'<circle cx="{x}" cy="{y}" r="2.6" fill="{SAND_D}"/>'
    return s


@bild("nat-3", 780, 526)
def _():
    s = strand()
    # Winkel aus Muscheln: 1, 3, 5 und die Frage, wie es weitergeht
    m = BILDER["muschel"][0]()
    for x, n in ((46, 1), (152, 2), (312, 3)):
        for i, j in {(0, j) for j in range(n)} | {(i, 0) for i in range(n)}:
            s += an(x + i * 52, 404 - j * 50, 1.22, m)
    for x, t in ((70, "1"), (202, "3"), (388, "5"), (504, "?")):
        s += r(x - 26, 462, 52, 50, "#fffdf5", 4.6, 8) + txt(x, 502, t, 38)
    return s + an(660, 470, 0.9, deka("denkt"))


@bild("nat-4", 780, 526)
def _():
    s = himmel(780, 526, 196) + wellen(20, 740, 232) + wellen(60, 300, 500, MEER_D) + wellen(470, 760, 486, MEER_D)
    # Floß: Zwischen den geschweiften Klammern ist Platz für die ungeraden Zahlen
    s += P("M84 424H512L494 458H102Z", HOLZ, 5) + L("M170 426V456M256 426V456M342 426V456M428 426V456", 3.6, HOLZ_D)
    klammer = "M58 0C20 0 30 34 30 62C30 88 22 98 0 104C22 110 30 120 30 146C30 174 20 208 58 208"
    for tr in ("translate(56 220)", "translate(540 220) scale(-1 1)"):
        s += Gr(tr, L(klammer, 26) + L(klammer, 15, "#fff"))

    def ring(x, y, t, k=1.0, f=ROT):
        g = ci(0, 0, 43, "#fff", 5) + "".join(
            P(f"M{43 * math.cos(w):.1f} {43 * math.sin(w):.1f}A43 43 0 0 1 {43 * math.cos(w + 0.75):.1f} {43 * math.sin(w + 0.75):.1f}L{27 * math.cos(w + 0.75):.1f} {27 * math.sin(w + 0.75):.1f}A27 27 0 0 0 {27 * math.cos(w):.1f} {27 * math.sin(w):.1f}Z", f, 3.4)
            for w in (0.4, 1.97, 3.54, 5.11)
        )
        return an(x, y, k, g + ci(0, 0, 27, "#fffdf5", 4) + txt(0, 11, t, 31))

    s += ring(186, 378, "7") + ring(298, 378, "21") + ring(410, 378, "33")
    s += ring(712, 432, "8", 0.9, BLAU) + ring(606, 468, "20", 0.9, BLAU)
    s += r(604, 352, 13, 50, HOLZ_D, 4, 2) + P("M576 340H800V360H576Z", HOLZ, 5)
    return s + an(672, 342, 0.66, deka("zeigt"))


@bild("nat-5", 780, 526)
def _():
    s = f'<rect width="780" height="526" fill="#d8f1fb"/><rect y="200" width="780" height="120" fill="{MEER}"/>' + L("M0 200H780", 4)
    s += wellen(10, 760, 236) + wellen(60, 700, 274, MEER_D)
    s += P("M-10 316Q200 286 420 308Q620 326 790 296V540H-10Z", SAND, 5)
    random.seed(3)
    for _i in range(26):
        x, y = random.randint(8, 772), random.randint(340, 515)
        s += f'<circle cx="{x}" cy="{y}" r="2.6" fill="{SAND_D}"/>'
    kiste = lambda x, y, k=1.0: an(x, y, k, BILDER["kiste"][0]())
    beutel = lambda x, y, k=1.0: an(x, y, k, BILDER["beutel"][0]())
    muschel = lambda x, y, k=1.0, w=0: an(x, y, k, BILDER["muschel"][0](), w)
    s += kiste(30, 306, 1.7) + kiste(56, 196 + 8, 1.7)
    s += beutel(248, 318, 1.6) + beutel(330, 326, 1.6) + beutel(290, 246, 1.6)
    for x, y, w in ((476, 366, 8), (530, 350, -12), (584, 372, 20), (536, 396, -4)):
        s += muschel(x, y, 1.35, w)
    for x, t in ((110, "2"), (328, "3"), (548, "4")):
        s += r(x - 34, 440, 68, 70, "#fffdf5", 5, 8) + txt(x, 494, t, 54)
    s += an(700, 452, 1.02, ham("jubelt"))
    return s


@bild("nat-6", 780, 526)
def _():
    s = himmel(780, 526, 300)
    random.seed(11)
    for _i in range(46):
        x = random.gauss(170, 78)
        y = random.gauss(206, 34)
        s += flug(round(max(24, x)), round(y), round(random.uniform(0.55, 0.9), 2))
    s += wellen(20, 340, 336) + wellen(80, 420, 372, MEER_D) + wellen(20, 300, 410)
    s += P("M330 440H800V540H330Z", STEIN, 5) + L("M330 474H800M420 440V474M540 440V474M660 440V474M370 474V526M480 474V526M600 474V526M720 474V526", 3.4, STEIN_D)
    s += r(418, 340, 15, 104, HOLZ_D, 4, 2) + r(634, 340, 15, 104, HOLZ_D, 4, 2)
    s += r(386, 226, 296, 150, "#21483a", 7, 12) + r(386, 226, 296, 150, "none", 7, 12)
    s += txt(534, 276, "rund", 36, "#fff") + txt(534, 348, "4000", 76, GOLD)
    s += an(730, 440, 0.9, Gr("scale(-1 1)", alba("zeigt")))
    return s


@bild("nat-7", 780, 526)
def _():
    s = himmel(780, 526, 404)
    random.seed(21)
    G = (30, 140, 520, 246)  # Zählgitter: links, oben, breit, hoch
    s += f'<rect x="{G[0] + G[2] / 4}" y="{G[1] + G[3] / 3:.1f}" width="{G[2] / 4}" height="{G[3] / 3:.1f}" fill="#ffe14d"/>'
    n = 0
    while n < 92:
        x, y = random.gauss(290, 128), random.gauss(264, 56)
        if G[0] + 16 < x < G[0] + G[2] - 16 and G[1] + 14 < y < G[1] + G[3] - 8:
            s += flug(round(x), round(y), round(random.uniform(0.5, 0.72), 2))
            n += 1
    for i in range(5):
        s += L(f"M{G[0] + i * G[2] / 4} {G[1]}V{G[1] + G[3]}", 5, BLAU)
    for i in range(4):
        s += L(f"M{G[0]} {G[1] + i * G[3] / 3:.1f}H{G[0] + G[2]}", 5, BLAU)
    s += wellen(20, 520, 440) + wellen(80, 420, 486, MEER_D)
    s += P("M584 430H800V540H584Z", STEIN, 5) + L("M584 466H800M640 430V466M720 430V466M612 466V526M690 466V526M766 466V526", 3.4, STEIN_D)
    return s + an(690, 430, 1.0, Gr("scale(-1 1)", alba("denkt")))


@bild("nat-8", 780, 526)
def _():
    s = f'<rect width="780" height="526" fill="#ffd9a0"/><circle cx="140" cy="236" r="62" fill="#ffb347"/><rect y="236" width="780" height="290" fill="{MEER}"/>' + L("M0 236H780", 4)
    s += P("M560 238Q600 176 668 170Q742 168 800 214V238Z", GRUEN, 5) + palme(650, 176, 0.62) + palme(716, 184, 0.5, False)
    s += wellen(20, 260, 276, "#ffe9c4") + wellen(470, 760, 292) + wellen(30, 250, 430, MEER_D) + wellen(520, 760, 470, MEER_D)
    s += an(350, 392, 1.36, schiff())
    s += wellen(150, 560, 410, MEER_H, 34, 6)
    # Anker an der Kette
    s += L("M196 360C150 392 132 412 128 424", 9, INK, ' stroke-dasharray="1 15"')
    anker = L("M0 -48V44M-30 -26H30M-46 8Q-42 46 0 46Q42 46 46 8M-56 22L-46 6L-32 18M56 22L46 6L32 18", 21) + ci(0, -62, 13, "none", 21)
    anker += L("M0 -48V44M-30 -26H30M-46 8Q-42 46 0 46Q42 46 46 8M-56 22L-46 6L-32 18M56 22L46 6L32 18", 11, GOLD) + f'<circle cx="0" cy="-62" r="13" fill="none" stroke="{GOLD}" stroke-width="11"/>'
    return s + an(104, 458, 0.82, anker)


def lampe(x, y, k, an_):
    """Lampe am Leuchtturm, der Punkt ist die Mitte des Glases"""
    s = ""
    if an_:
        s += f'<circle r="44" fill="#ffe14d" opacity=".35"/>' + "".join(Gr(f"rotate({w})", L("M0 -33V-43", 6, GOLD)) for w in range(0, 360, 45))
    s += ci(0, 0, 25, "#ffe14d" if an_ else "#7d8f99", 6) + L("M-13 -4Q-11 -14 -2 -16", 5, "#fff" if an_ else "#b9c4ca")
    return an(x, y, k, s)


@bild("nat-9", 780, 526)
def _():
    # Nebel: Himmel und Meer sind blass, nur die Lampen leuchten
    s = '<rect width="780" height="526" fill="#cfdde4"/><rect y="340" width="780" height="186" fill="#9fc4d4"/>' + L("M0 340H780", 4, "#6f8792")
    s += '<rect x="40" y="168" width="270" height="26" rx="13" fill="#fff" opacity=".55"/><rect x="-30" y="216" width="230" height="22" rx="11" fill="#fff" opacity=".5"/>'
    s += P("M-10 452Q150 430 330 404Q440 330 570 332Q700 334 800 380V540H-10Z", "#b4c4a2", 5)
    # Der Turm, oben die Laterne, vorn die Galerie mit den fünf Lampen
    s += r(530, 58, 64, 54, "#ffe9a8", 6, 6) + P("M516 62L562 22L608 62Z", ROT, 6)
    s += P("M490 476L510 108H614L634 476Z", "#fff", 6)
    for y0, y1 in ((146, 196), (338, 384), (430, 476)):
        k0, k1 = (y0 - 108) * 20 / 368, (y1 - 108) * 20 / 368
        s += P(f"M{510 - k0:.1f} {y0}H{614 + k0:.1f}L{614 + k1:.1f} {y1}H{510 - k1:.1f}Z", ROT, 5)
    s += r(374, 218, 376, 104, "#16324a", 7, 18)
    for i, c in enumerate("10110"):
        s += lampe(414 + i * 74, 270, 1, c == "1")
    s += r(542, 400, 40, 76, HOLZ, 5, 16)
    s += an(146, 478, 0.88, deka("zeigt")) + an(300, 482, 0.74, ham("denkt"))
    # Nebelschwaden
    for x, y, b, o in ((380, 486, 460, 0.75), (-60, 496, 380, 0.7), (640, 448, 220, 0.6)):
        s += f'<rect x="{x}" y="{y}" width="{b}" height="24" rx="12" fill="#fff" opacity="{o}"/>'
    return s


@bild("nat-10", 780, 526)
def _():
    s = himmel(780, 526, 330)
    s += wellen(10, 90, 366) + wellen(700, 780, 372)
    s += f'<rect y="452" width="780" height="80" fill="{SAND}"/>' + L("M0 452H780", 4)
    # Tor mit Durchblick aufs Meer
    s += P("M90 470V176H690V470H522V372Q522 276 390 276T258 372V470Z", "#d5dade", 7)
    s += L("M94 300H254M94 376H256M526 300H686M526 440H686M172 300V376M130 376V460M214 376V460", 4, STEIN_D)
    s += r(68, 144, 644, 42, STEIN, 7, 4)
    s += f'<text x="392" y="250" font-family="Georgia,Times New Roman,serif" font-weight="700" font-size="64" letter-spacing="9" text-anchor="middle" fill="#31424c">MDCCLXIV</text>'
    # Uhr auf dem rechten Pfeiler
    s += ci(608, 358, 66, BLAU, 7) + ci(608, 358, 52, "#fffdf3", 5)
    for t, x, y in (("XII", 0, -28), ("III", 33, 7), ("VI", 0, 44), ("IX", -33, 7)):
        s += f'<text x="{608 + x}" y="{358 + y}" font-family="Georgia,Times New Roman,serif" font-weight="700" font-size="21" text-anchor="middle" fill="{INK}">{t}</text>'
    s += L("M608 358L591 346", 7) + L("M608 358L630 344", 5)
    return s + an(390, 474, 0.94, ham("denkt")) + an(170, 478, 0.76, alba("zeigt"))


@bild("nat-11", 780, 526)
def _():
    s = f'<rect width="780" height="526" fill="#ffe9c4"/><rect y="262" width="780" height="120" fill="{MEER}"/>' + L("M0 262H780", 4)
    s += f'<rect y="404" width="780" height="130" fill="{SAND}"/>' + L("M0 404H780", 4)
    # Drei Marktstände, auf jedem Schild steht dieselbe Zahl
    wer = (an(0, 0, 0.94, ham("zeigt")), an(0, -6, 0.84, deka("zeigt")), an(-6, 0, 0.9, alba("zeigt")))
    for i, (x, farbe, t, g, serif) in enumerate(((22, ROT, "XLII", 60, True), (276, BLAU, "101010", 47, False), (530, GRUEN, "42", 66, False))):
        s += r(x + 14, 176, 12, 250, HOLZ_D, 4, 2) + r(x + 202, 176, 12, 250, HOLZ_D, 4, 2)
        s += an(x + 114, 402, 1, wer[i])
        s += r(x, 384, 228, 106, HOLZ, 6, 6) + r(x + 24, 398, 180, 78, "#21483a", 5, 10)
        schrift = "Georgia,Times New Roman,serif" if serif else "Poppins,Verdana,sans-serif"
        s += f'<text x="{x + 114}" y="{437 + g * 0.36:.0f}" font-family="{schrift}" font-weight="700" font-size="{g}" text-anchor="middle" fill="#fff">{t}</text>'
        # Markise in Streifen
        for j in range(6):
            s += P(f"M{x + j * 38} 128H{x + j * 38 + 38}V184Q{x + j * 38 + 19} 206 {x + j * 38} 184Z", farbe if j % 2 == 0 else "#fff", 5)
    return s


# ================= Summatra =================
def summatra(himmel_="#d8f1fb", boden=430):
    """Insel mit Vulkan und Urwald, vorn Sand"""
    s = f'<rect width="780" height="526" fill="{himmel_}"/>'
    s += "".join(f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="#fff" opacity=".85"/>' for x, y, a, b in ((560, 84, 46, 20), (604, 66, 40, 20), (640, 88, 40, 17)))
    s += P("M400 330L540 138Q562 124 586 138L760 330Z", "#a98a72", 5) + P("M517 170L540 138Q562 124 586 138L612 168Q592 186 578 168Q564 190 548 168Q534 184 517 170Z", ROT, 4)
    s += P("M-10 330Q90 236 220 282Q330 232 440 290Q580 246 680 292Q740 272 790 290V540H-10Z", GRUEN, 5)
    s += palme(70, 322, 0.8) + palme(716, 318, 0.9, False)
    return s + P(f"M-10 {boden}Q200 {boden - 26} 420 {boden - 8}Q620 {boden + 8} 790 {boden - 18}V540H-10Z", SAND, 5)


def zahlkiste(x, y, t, farbe="#dca466", b=116, h=92):
    """Kiste mit einer Zahl, der Punkt ist unten in der Mitte"""
    s = r(x - b / 2, y - h, b, h, farbe, 6, 8) + L(f"M{x - b / 2} {y - h + 20}H{x + b / 2}M{x - b / 2} {y - 20}H{x + b / 2}", 4)
    return s + r(x - b / 2 + 15, y - h + 14, b - 30, h - 28, "#fffdf5", 4, 7) + txt(x, y - h / 2 + 17, t, 48)


def mitte(inhalt, links, rechts, boden=512):
    """Kacheln mit nur einer Stunde zeigen vom Bild nur die Mitte (x von 100 bis 680): passend verkleinern"""
    k = min(1, 572 / (rechts - links))
    return Gr(f"translate({390 - k * (links + rechts) / 2:.1f} {boden * (1 - k):.1f}) scale({k:.3f})", inhalt)


@bild("nat-12", 780, 526)
def _():
    s = ""
    for reihe, (y, x0, zahlen) in enumerate(((430, 96, ("8", "14", "9")), (346, 166, ("22", "23")), (262, 236, ("45",)))):
        for i, t in enumerate(zahlen):
            s += r(x0 + i * 140, y, 134, 78, "#f3c98b" if reihe % 2 == 0 else "#eebd79", 7, 12) + txt(x0 + i * 140 + 67, y + 58, t, 52)
    return summatra() + mitte(s + an(618, 500, 1.06, ham("denkt")), 96, 702)


@bild("nat-13", 780, 526)
def _():
    s = summatra()
    # Tafel mit Kästchen: 62 − 48 mit Entbündeln
    s += r(112, 470, 18, 60, HOLZ_D, 4, 2) + r(374, 470, 18, 60, HOLZ_D, 4, 2)
    s += r(62, 178, 380, 318, "#fff", 8, 12)
    s += L("M157 182V492M252 182V492M347 182V492M66 242H438M66 326H438M66 410H438", 3, "#bcd6e0")
    s += txt(300, 228, "5", 40, BLAU) + txt(394, 228, "12", 40, BLAU)
    for x, y, t in ((300, 308, "6"), (394, 308, "2"), (110, 392, "−"), (300, 392, "4"), (394, 392, "8")):
        s += txt(x, y, t, 68)
    s += L("M284 306L318 262M376 306L412 262", 8, ROT) + L("M66 410H438", 8)
    s += txt(300, 480, "1", 68, "#2f7d1c") + txt(394, 480, "4", 68, "#2f7d1c")
    return s + an(612, 486, 1.08, deka("zeigt"))


@bild("nat-14", 780, 526)
def _():
    # Zwei gebogene Palmen sind die Klammern
    def klammerpalme(x, k):
        t = rohr("M0 0Q-58 -112 0 -214", HOLZ, 22)
        for d in ("M0 -214Q-34 -240 -66 -208Q-38 -214 -4 -206Z", "M0 -214Q34 -244 68 -212Q38 -216 2 -206Z", "M0 -214Q-34 -204 -46 -168Q-22 -192 2 -204Z", "M0 -214Q34 -204 46 -168Q22 -192 0 -204Z", "M0 -216Q-8 -254 18 -268Q14 -240 6 -210Z"):
            t += P(d, GRUEN_D, 4.5)
        return Gr(f"translate({x} 502) scale({k} 1)", t)

    s = klammerpalme(252, 1) + klammerpalme(600, -1)
    s += zahlkiste(84, 500, "50") + zahlkiste(326, 500, "20") + zahlkiste(520, 500, "8")
    s += L("M162 452H196M408 452H440", 13)
    return summatra(boden=440) + mitte(s + an(708, 502, 0.98, ham("ups")), 24, 786)


@bild("nat-15", 780, 526)
def _():
    s = ""
    # Je zwei Kisten, die zusammen 100 ergeben, hängen an einem Seil
    for x0, x1, hoch, farbe in ((84, 356, 216, BLAU), (220, 492, 276, "#2f7d1c")):
        s += L(f"M{x0} 408Q{(x0 + x1) / 2} {hoch} {x1} 408", 15) + L(f"M{x0} 408Q{(x0 + x1) / 2} {hoch} {x1} 408", 8, farbe)
    for x, t, farbe in ((84, "47", "#8ed6f8"), (220, "86", "#b7e39b"), (356, "53", "#8ed6f8"), (492, "14", "#b7e39b")):
        s += zahlkiste(x, 500, t, farbe)
    for x, y, farbe in ((220, 312, BLAU), (356, 342, "#2f7d1c")):
        s += r(x - 47, y - 30, 94, 52, farbe, 5, 26) + txt(x, y + 11, "100", 36, "#fff")
    return summatra(boden=440) + mitte(s + an(654, 500, 1.04, Gr("scale(-1 1)", alba("zeigt"))), 24, 726)


@bild("nat-16", 780, 526)
def _():
    s = summatra()
    # Einkaufszettel, Schild mit dem Überschlag, Kasse
    zettel = r(-108, -262, 216, 268, "#fff6c9", 6, 4) + "".join(L(f"M-92 {y}H92", 3, "#d6c684") for y in (-196, -134, -72))
    for y, t in ((-212, "38 €"), (-150, "127 €"), (-88, "89 €"), (-26, "72 €")):
        zettel += txt(88, y, t, 43, anker="end")
    s += an(158, 498, 1, zettel, -4)
    s += r(390, 350, 16, 150, HOLZ_D, 4, 2) + r(296, 250, 210, 118, "#21483a", 7, 12) + txt(401, 331, "≈ 330 €", 47, GOLD)
    s += r(330, 430, 150, 74, "#8ba3b0", 6, 8) + r(322, 414, 166, 26, "#a9bdc8", 6, 7) + r(385, 424, 40, 32, GOLD, 5, 5)
    return s + an(630, 490, 1.06, ham("denkt"))


@bild("nat-17", 780, 526)
def _():
    s = f'<rect width="780" height="526" fill="#ffd3b0"/><circle cx="196" cy="222" r="52" fill="#ff9d5c"/><rect y="236" width="780" height="300" fill="{MEER}"/>' + L("M0 236H780", 4)
    s += P("M450 238L554 104Q570 94 588 104L714 238Z", "#a98a72", 5) + P("M533 130L554 104Q570 94 588 104L610 128Q592 142 580 128Q570 146 558 130Q546 142 533 130Z", ROT, 4)
    s += P("M400 240Q470 188 560 210Q660 180 790 222V240Z", GRUEN, 5) + palme(458, 220, 0.55) + palme(676, 214, 0.6, False)
    s += wellen(20, 400, 268, "#ffe9c4") + wellen(470, 760, 290) + wellen(330, 760, 490, MEER_D)
    s += an(544, 428, 1.12, schiff()) + wellen(386, 700, 444, MEER_H, 34, 6)
    # Steintafel mit dem magischen Quadrat am Strand
    s += P("M-10 420Q150 388 300 416Q390 436 410 540H-10Z", SAND, 5)
    s += r(112, 276, 226, 226, STEIN, 7, 16) + r(130, 294, 190, 190, "#fffdf5", 5, 6)
    s += L("M193.3 294V484M256.6 294V484M130 357.3H320M130 420.6H320", 4)
    for i, t in enumerate("49235 8 6"):  # Zwei Zahlen fehlen, sie sind in der Kachel gesucht
        s += txt(round(130 + 31.7 + (i % 3) * 63.3), round(294 + 48 + (i // 3) * 63.3), t, 44)
    return s


LAGUNE, LAGUNE_H, LAGUNE_D = "#8fe3dc", "#c8f4ee", "#3fb7b5"


def huette(x, y, k=1.0):
    """Hütte auf Stelzen im Wasser, der Punkt ist die Wasserlinie in der Mitte"""
    s = "".join(L(f"M{i} 4V-24", 5) for i in (-38, -14, 14, 38)) + P("M-50 -30H62V-22H-50Z", HOLZ, 3.6)
    s += r(-36, -64, 72, 36, "#f3c98b", 4, 3) + r(-10, -56, 20, 27, HOLZ_D, 3.4, 2)
    return an(x, y, k, s + P("M-50 -60Q-22 -74 0 -108Q22 -74 50 -60Q0 -50 -50 -60Z", "#d9a75c", 4.4))


def malediven(boden=430, himmel_="#d8f1fb", oben=238):
    """Flache Lagune mit Sandbänken und Hütten auf Stelzen, vorn Strand"""
    s = f'<rect width="780" height="526" fill="{himmel_}"/><rect y="{oben}" width="780" height="300" fill="{LAGUNE}"/>'
    s += f'<rect y="{oben}" width="780" height="22" fill="{LAGUNE_D}"/>' + L(f"M0 {oben}H780", 4)
    s += P(f"M20 {oben + 14}Q110 {oben - 14} 214 {oben + 14}Q110 {oben + 24} 20 {oben + 14}Z", SAND, 4)
    s += P(f"M560 {oben + 8}Q652 {oben - 16} 760 {oben + 8}Q652 {oben + 20} 560 {oben + 8}Z", SAND, 4)
    s += palme(92, oben + 6, 0.8) + palme(140, oben + 6, 0.6, False) + palme(664, oben + 2, 0.72)
    s += "".join(huette(x, oben + 30, 0.62) for x in (316, 392, 468))
    s += wellen(36, 250, oben + 66, LAGUNE_H) + wellen(430, 740, oben + 54, LAGUNE_H) + wellen(210, 480, oben + 100, LAGUNE_D)
    return s + P(f"M-10 {boden}Q200 {boden - 26} 420 {boden - 8}Q620 {boden + 8} 790 {boden - 18}V540H-10Z", SAND, 5)


def kokosnuss(x, y, k=1.0):
    return an(x, y, k, ci(0, 0, 20, "#8a5a33", 4.4) + "".join(f'<circle cx="{a}" cy="{b}" r="2.7" fill="{INK}"/>' for a, b in ((-5, -6), (5, -6), (0, 2))))


@bild("nat-18", 780, 526)
def _():
    # 24 Kokosnüsse in vier Reihen
    s = P("M88 268H412L424 502H76Z", "#fff2cf", 5)
    s += "".join(kokosnuss(128 + j * 49, 306 + i * 52, 1.1) for i in range(4) for j in range(6))
    return malediven() + mitte(s + an(570, 500, 1.12, ham("zeigt")), 76, 680)


@bild("nat-19", 780, 526)
def _():
    # Der Taschenrechner kann 12 : 0 nicht ausrechnen
    s = r(0, 0, 262, 336, "#46606c", 6, 22) + r(22, 24, 218, 96, "#d9ecd0", 5, 10)
    s += txt(226, 58, "12 : 0", 27, "#55704b", "end") + txt(226, 108, "E", 54, INK, "end")
    for i, t in enumerate("789:456·123−0,=+"):
        x, y = 22 + (i % 4) * 56, 140 + (i // 4) * 46
        s += r(x, y, 50, 38, {"=": GOLD}.get(t, "#fff" if t.isdigit() or t == "," else "#8ed6f8"), 4, 8) + txt(x + 25, y + 28, t, 27)
    return malediven() + mitte(an(150, 166, 1, s, -4) + an(566, 500, 1.12, ham("ups")), 138, 680)


@bild("nat-20", 780, 526)
def _():
    s = malediven(boden=446)
    # Palmenfeld 24 · 13, in vier Teile geschnitten
    for x, y, a, b, t, farbe in ((84, 236, 20, 10, "200", "#b7e39b"), (416, 236, 4, 10, "40", "#8ed6f8"), (84, 410, 20, 3, "60", "#ffd98a"), (416, 410, 4, 3, "12", "#ffb5ab")):
        w, h = a * 16 + 4, b * 16 + 4
        s += r(x, y, w, h, farbe, 5, 6)
        s += "".join(f'<circle cx="{x + 10 + i * 16}" cy="{y + 10 + j * 16}" r="4" fill="{GRUEN_D}"/>' for i in range(a) for j in range(b))
        g = 34 if b == 3 else 54 if a == 20 else 40
        c = len(t) * g * 0.62 + 16
        s += r(x + w / 2 - c / 2, y + h / 2 - g * 0.56, c, g * 1.12, "#fff", 4, 8) + txt(x + w / 2, y + h / 2 + g * 0.36, t, g)
    return s + an(632, 496, 1.06, Gr("scale(-1 1)", alba("zeigt")))


def boot(x, y, k=1.0, nuesse=0, farbe=ROT):
    """Kleines Holzboot, der Punkt ist die Wasserlinie in der Mitte"""
    s = f'<ellipse cx="0" cy="3" rx="74" ry="9" fill="{LAGUNE_H}"/>'
    for i in range(nuesse):
        u = i % 4 if i < 4 else (i - 4) % 3 + 0.5
        s += kokosnuss(-32 + u * 21, -36 - (16 if i >= 4 else 0), 0.58)
    s += P("M-72 -44Q-58 -28 -40 -30H42Q60 -30 74 -50Q70 -4 46 2H-44Q-66 -4 -72 -44Z", farbe, 5) + L("M-62 -16H64", 4, "#fff")
    return an(x, y, k, s)


@bild("nat-21", 780, 526)
def _():
    s = malediven(boden=440)
    # Boote warten in der Lagune, am Strand liegt der Rest
    for x, y, n, farbe in ((612, 306, 7, ROT), (488, 320, 7, BLAU), (718, 346, 0, GOLD), (548, 388, 4, "#2f9d4a")):
        s += boot(x, y, 0.86, n, farbe)
    s += r(104, 470, 18, 60, HOLZ_D, 4, 2) + r(348, 470, 18, 60, HOLZ_D, 4, 2) + r(40, 208, 372, 286, "#fff", 8, 12)
    s += "".join(L(f"M{40 + i * 41.3:.1f} 212V490", 2.6, "#cfe2e9") for i in range(1, 9)) + "".join(L(f"M44 {208 + j * 47.6:.1f}H408", 2.6, "#cfe2e9") for j in range(1, 6))
    zelle = lambda i, j, t, farbe=INK: txt(round(60.6 + i * 41.3, 1), round(245 + j * 47.6, 1), t, 38, farbe)
    for i, t in enumerate("3720:12="):
        s += zelle(i + 1, 0, t)
    for j, i, t, farbe in ((1, 0, "−36", INK), (2, 2, "1", INK), (2, 3, "2", "#a8540f"), (3, 1, "−12", INK), (4, 3, "0", INK), (4, 4, "0", "#a8540f")):
        s += "".join(zelle(i + k, j, c, farbe) for k, c in enumerate(t))
    s += L("M44 303.2H164M81 398.4H205", 5)
    s += r(258, 330, 134, 116, "#21483a", 6, 10) + txt(325, 369, "je Boot", 25, "#fff") + txt(325, 427, "310", 54, GOLD)
    for x, y in ((458, 498), (504, 502), (480, 468), (544, 496)):
        s += kokosnuss(x, y, 1.05)
    return s + an(664, 514, 0.86, ham("jubelt"))


def muenze(x, y, k=1.0):
    return an(x, y, k, ci(0, 0, 42, "#d5dce0", 5) + ci(0, 0, 28, GOLD, 4) + txt(0, 11, "2 €", 28))


@bild("nat-22", 780, 526)
def _():
    # Ein Schein und drei Münzen, davor die Rechnung auf einer Tafel
    s = an(214, 340, 1, r(-104, -50, 208, 100, "#dfe6ea", 6, 8) + r(-92, -38, 184, 76, "#c3d0d7", 3.4, 5) + txt(0, 17, "5 €", 50), -5)
    s += muenze(138, 444, 1.06) + muenze(236, 458, 1.06) + muenze(334, 444, 1.06)
    s += r(366, 262, 18, 120, HOLZ_D, 4, 2) + r(302, 190, 244, 104, "#21483a", 7, 12) + txt(424, 260, "5 + 3 · 2", 52, GOLD)
    return malediven() + mitte(s + an(566, 502, 1.1, ham("jubelt")), 92, 676)


@bild("nat-23", 780, 526)
def _():
    s = malediven(boden=520)
    # Zwei Bojen hängen zusammen: 4 · 25 = 100
    t = L("M168 356Q330 210 492 356", 15) + L("M168 356Q330 210 492 356", 8, "#2f7d1c") + r(268, 246, 124, 66, "#2f7d1c", 6, 32) + txt(330, 295, "100", 46, "#fff")
    t += boje(168, 458, 1.34, "4") + boje(330, 490, 1.34, "17") + boje(492, 458, 1.34, "25")
    t += P("M572 520Q668 470 778 520Z", SAND, 5) + an(668, 502, 0.98, Gr("scale(-1 1)", alba("zeigt")))
    return s + mitte(t, 104, 756)


@bild("nat-24", 780, 526)
def _():
    s = malediven()
    # Sechs Reihen Kacheln, sieben rot und drei weiß
    x0, y0, a = 104, 268, 38
    for i in range(6):
        for j in range(10):
            s += r(x0 + j * a, y0 + i * a, a, a, "#ee7468" if j < 7 else "#fffdf5", 3.4, 2)
    s += r(x0, y0, 10 * a, 6 * a, "none", 7, 4) + L(f"M{x0 + 7 * a} {y0}V{y0 + 6 * a}", 7)
    for x, t, w in ((x0 + 3.5 * a, "7", 1), (x0 + 8.5 * a, "3", 1)):
        s += ci(x, y0 - 30, 25, "#fff", 5) + txt(x, y0 - 15, t, 40)
    s += ci(x0 - 42, y0 + 3 * a, 25, "#fff", 5) + txt(x0 - 42, y0 + 3 * a + 15, "6", 40)
    return s + an(638, 494, 1.1, deka("jubelt"))


@bild("nat-25", 780, 526)
def _():
    # Die Geschichte ist in vier Streifen zerrissen
    def streifen(x, y, grad, zeilen, t):
        q = P("M-122 -38L122 -38L116 -24L124 -10L115 4L123 18L116 38L-122 38L-114 24L-123 10L-115 -4L-124 -18L-116 -28Z", "#fffdf5", 5)
        q += "".join(L(f"M-94 {-16 + i * 21}H{b}", 5, "#9db4bf") for i, b in enumerate(zeilen))
        return Gr(f"translate({x} {y}) rotate({grad})", q + txt(78, 18, t, 48, "#a5140d" if t == "?" else BLAU_D))

    s = L("M64 266Q160 226 250 256", 6, "#fff") + L("M330 404Q430 372 500 398", 6, "#fff")
    s += streifen(212, 306, -8, (30, 8), "6") + streifen(462, 274, 7, (36, 20), "4") + streifen(204, 412, 5, (14, 24), "20") + streifen(448, 458, -5, (30, 12), "?")
    return malediven() + mitte(s + an(636, 500, 1.06, ham("ups")), 78, 734)


@bild("nat-26", 780, 526)
def _():
    s = f'<rect width="780" height="526" fill="#ffc9b8"/><circle cx="600" cy="236" r="56" fill="#ff8f6b"/><rect y="236" width="780" height="300" fill="{LAGUNE}"/><rect y="236" width="780" height="20" fill="{LAGUNE_D}"/>' + L("M0 236H780", 4)
    s += P("M330 250Q420 220 520 250Q420 262 330 250Z", SAND, 4) + palme(398, 242, 0.72) + palme(440, 244, 0.56, False)
    s += "".join(huette(x, 268, 0.66) for x in (610, 688)) + wellen(440, 760, 306, "#ffe3d3") + wellen(330, 420, 330, LAGUNE_H) + wellen(430, 760, 496, LAGUNE_D)
    s += an(540, 432, 1.04, schiff()) + wellen(394, 690, 448, LAGUNE_H, 34, 6)
    # Ankerstein mit dem Mal-Quadrat am Strand
    s += P("M-10 420Q150 388 300 416Q390 436 410 540H-10Z", SAND, 5)
    s += r(112, 276, 226, 226, STEIN, 7, 16) + r(130, 294, 190, 190, "#fffdf5", 5, 6)
    s += L("M193.3 294V484M256.6 294V484M130 357.3H320M130 420.6H320", 4)
    for i, t in enumerate(("2", "9", "", "", "6", "1", "3", "", "")):  # Diese Zahlen stehen in der Kachel da
        s += txt(round(130 + 31.7 + (i % 3) * 63.3), round(294 + 48 + (i // 3) * 63.3), t, 44) if t else ""
    return s


FELS, FELS_D, FELS_H = "#aeb9bf", "#7f8d94", "#cdd6da"


def kaphoch(boden=430, himmel_="#d8f1fb", meer=MEER, see=238, fels=FELS, sonst=""):
    """Steile Klippen am Meer, oben weht eine Fahne. Vorn ein Felsboden mit etwas Gras"""
    s = f'<rect width="780" height="526" fill="{himmel_}"/>{sonst}<rect y="{see}" width="780" height="300" fill="{meer}"/>' + L(f"M0 {see}H780", 4)
    s += P(f"M430 {see + 26}L462 {see - 46}L492 {see - 34}L524 {see - 108}L552 {see - 92}L584 {see - 166}L622 {see - 138}L648 {see - 60}L690 {see - 76}L734 {see + 26}Q580 {see + 50} 430 {see + 26}Z", fels, 5)
    s += L(f"M524 {see - 108}L514 {see - 40}L540 {see + 4}M584 {see - 166}L572 {see - 84}L602 {see - 28}M648 {see - 60}L640 {see - 4}M690 {see - 76}L682 {see - 20}", 4, FELS_D)
    s += L(f"M586 {see - 164}V{see - 216}", 6) + P(f"M586 {see - 216}L634 {see - 200}L586 {see - 184}Z", ROT, 4.4)
    return s + P(f"M-10 {boden}L70 {boden - 20}L210 {boden - 6}L330 {boden - 24}L470 {boden - 8}L610 {boden - 22}L700 {boden - 8}L790 {boden - 20}V540H-10Z", FELS_H if fels == FELS else fels, 5)


def grasbueschel(x, y, k=1.0):
    return an(x, y, k, P("M-20 0Q-20 -16 -28 -24Q-12 -18 -8 -4Q-8 -24 0 -34Q8 -22 8 -4Q14 -18 28 -22Q20 -14 20 0Z", GRUEN_D, 4))


def hochzahl(x, y, a, n, g=52, farbe=INK):
    """a hoch n, in der Mitte bei x"""
    return txt(x, y, f'{a}<tspan dy="{-0.4 * g:.0f}" font-size="{0.62 * g:.0f}">{n}</tspan>', g, farbe)


def tafel(x, y, b, h, inhalt):
    """Schiefertafel an einem Pfosten, x und y sind die linke obere Ecke"""
    return r(x + b / 2 - 9, y + h - 8, 18, 120, HOLZ_D, 4, 2) + r(x, y, b, h, "#21483a", 7, 12) + inhalt


@bild("nat-27", 780, 526)
def _():
    # Ein Blatt mit Faltlinien, daneben dasselbe Blatt zusammengefaltet, und der Turm aus 16 Lagen
    blatt = r(-112, -80, 224, 160, "#fffdf5", 6, 3)
    blatt += L("M-56 -76V76M0 -76V76M56 -76V76M-108 -40H108M-108 0H108M-108 40H108", 3.4, "#9db4bf", ' stroke-dasharray="9 8"')
    s = an(208, 384, 1.06, blatt, -5) + P("M316 300Q352 262 392 292", "none", 7) + L("M371 292L393 293L388 271", 7)
    s += "".join(r(376, 468 - i * 9, 84, 9, "#fffdf5" if i % 2 else "#f3e2b0", 2.6, 2) for i in range(16))
    s += an(572, 500, 1.1, ham("zeigt"))
    return kaphoch() + grasbueschel(60, 432) + grasbueschel(730, 430, 0.9) + mitte(s, 86, 676)


@bild("nat-28", 780, 526)
def _():
    # Quadrat aus 5 mal 5 Steinen, der letzte Winkel ist rot
    s = "".join(r(108 + j * 47, 262 + i * 47, 42, 42, "#ee7468" if 4 in (i, j) else FELS_H, 5, 9) for i in range(5) for j in range(5))
    s += tafel(366, 262, 118, 92, hochzahl(425, 330, "5", "2", 60, GOLD)) + an(614, 496, 1.06, deka("zeigt"))
    return kaphoch(boden=440) + grasbueschel(52, 440, 0.9) + mitte(s, 102, 716)


@bild("nat-29", 780, 526)
def _():
    random.seed(29)
    nacht = "".join(f'<circle cx="{random.randint(8, 772)}" cy="{random.randint(70, 228)}" r="{random.choice((1.6, 2, 2.6, 3.4))}" fill="#fff6c9"/>' for _i in range(95))
    nacht = '<path d="M-10 214Q180 176 330 120T790 20V96Q560 128 420 176T-10 258Z" fill="#4a5f9a" opacity=".55"/>' + nacht + f'<circle cx="116" cy="184" r="34" fill="#fff6c9" stroke="{INK}" stroke-width="5"/>'
    s = kaphoch(himmel_="#22315c", meer="#1b2748", fels="#5b6a86", sonst=nacht)
    # Fernrohr auf einem Dreibein
    t = L("M226 400L180 504M226 400L272 504M226 400V508", 13) + L("M226 400L180 504M226 400L272 504M226 400V508", 6, HOLZ)
    t += an(226, 384, 1, r(-84, -24, 150, 48, BLAU, 6, 6) + r(56, -32, 30, 64, GOLD, 6, 5) + r(-112, -16, 32, 32, "#8ed6f8", 6, 5), -28)
    t += r(330, 296, 156, 104, "#fffdf5", 6, 8) + hochzahl(408, 370, "10", "11", 58, BLAU_D) + L("M352 404V500M464 404V500", 9) + L("M352 404V500M464 404V500", 4, HOLZ)
    return s + mitte(t + an(594, 500, 1.06, ham("denkt")), 98, 680)


@bild("nat-30", 780, 526)
def _():
    # Jede Säule ist dreimal so hoch wie die davor
    s = ""
    for i, (h, t) in enumerate(((8, "3"), (24, "9"), (72, "27"), (216, "81"))):
        x = 104 + i * 88
        s += r(x, 500 - h, 74, h, ROT, 5, 5) + txt(x + 37, 486 - h, t, 42, "#fff", extra=f' stroke="{INK}" stroke-width="8" paint-order="stroke"')
    # Ham Sters Handy mit einem Brief
    s += an(494, 326, 1, r(-36, -60, 72, 120, "#2f3c43", 6, 12) + r(-27, -46, 54, 84, "#8ed6f8", 3.4, 4) + r(-20, -22, 40, 30, "#fff", 4, 3) + L("M-19 -20L0 -4L19 -20", 4), 12)
    s += L("M452 272L440 256M476 256L472 236M500 252L506 232", 6, ROT)
    return kaphoch(boden=446) + grasbueschel(44, 446, 0.9) + mitte(s + an(596, 502, 1.08, ham("ups")), 96, 690)


@bild("nat-31", 780, 526)
def _():
    sonne = '<circle cx="330" cy="238" r="58" fill="#ffb35c"/>'
    s = f'<rect width="780" height="526" fill="#ffd3c4"/>{sonne}<rect y="238" width="780" height="300" fill="{MEER}"/>' + L("M0 238H780", 4)
    s += P("M470 268L502 176L530 190L562 92L596 116L628 62L664 104L688 190L730 172L800 268Q640 292 470 268Z", FELS, 5)
    s += L("M562 92L552 176L580 236M628 62L618 150L646 216M688 190L682 244M730 172L724 232", 4, FELS_D)
    s += wellen(420, 470, 300, MEER_H) + wellen(660, 770, 318) + wellen(430, 760, 498, MEER_D)
    s += an(556, 434, 1.04, schiff()) + wellen(408, 706, 450, MEER_H, 34, 6)
    # Am Strand liegen 4 einzelne Steine und zwei Quadrate, davor steht die Rechnung
    s += P("M-10 400Q150 372 300 398Q400 420 420 540H-10Z", SAND, 5)
    st = lambda x, y: r(x, y, 24, 24, FELS_H, 4, 6)
    s += "".join(st(x, y) for x, y in ((106, 426), (106, 452), (106, 478), (132, 478)))
    s += "".join(st(x0 + j * 26, 426 + i * 26) for x0 in (174, 264) for i in range(3) for j in range(3))
    t = txt(0, 0, f'4 + 3<tspan dy="-20" font-size="32">2</tspan><tspan dy="20" font-size="52"> · 2</tspan>', 52, GOLD)
    return s + r(214, 372, 18, 48, HOLZ_D, 4, 2) + r(104, 286, 238, 92, "#21483a", 7, 12) + Gr("translate(223 351)", t)


def kombinesien(boden=440, himmel_="#d8f1fb", meer=MEER, see=236):
    """Drei kleine Inseln, auf jeder eine andere Flagge. Vorn Strand"""
    s = f'<rect width="780" height="526" fill="{himmel_}"/><rect y="{see}" width="780" height="300" fill="{meer}"/>' + L(f"M0 {see}H780", 4)
    for x, b, f in ((420, 62, ROT), (566, 50, GOLD), (694, 62, "#2b6ca3")):
        s += f'<ellipse cx="{x}" cy="{see + 26}" rx="{b + 12}" ry="17" fill="{MEER_H}"/>' + ell(x, see + 22, b, 14, SAND, 4)
        s += L(f"M{x} {see + 20}V{see - 58}", 6) + P(f"M{x} {see - 58}L{x + 46} {see - 42}L{x} {see - 26}Z", f, 4.4)
    s += palme(394, see + 20, 0.5) + palme(724, see + 20, 0.56, False)
    return s + P(f"M-10 {boden}Q200 {boden - 26} 420 {boden - 8}Q620 {boden + 8} 790 {boden - 18}V540H-10Z", SAND, 5)


def signalflagge(x, y, f, k=1.0):
    """Die drei Flaggen aus der Werkstatt, der Punkt ist die linke obere Ecke"""
    s = r(0, 0, 86, 56, {"r": ROT, "g": GOLD, "b": "#2b6ca3"}[f], 5, 4)
    s += {"r": ci(43, 28, 13, "#fff", 0), "g": f'<path d="M3 28H83" stroke="{INK}" stroke-width="11"/>', "b": r(30, 17, 26, 22, "#fff", 0, 1)}[f]
    return an(x, y, k, s)


@bild("nat-32", 780, 526)
def _():
    # Mast mit drei Flaggen, daneben der Anfang des Baumdiagramms
    s = r(112, 236, 15, 270, HOLZ_D, 4, 3) + ci(119, 232, 12, GOLD, 5)
    s += "".join(signalflagge(128, 250 + i * 64, f) for i, f in enumerate("gbr"))
    s += r(252, 300, 246, 190, "#fffdf5", 6, 10)
    s += L("M375 318L300 352M375 318V352M375 318L450 352M300 384L280 428M300 384L320 428M375 384L355 428M375 384L395 428M450 384L430 428M450 384L470 428", 4, FELS_D) + ci(375, 318, 7, INK, 0)
    s += "".join(signalflagge(x - 24, 352, f, 0.56) for x, f in ((300, "r"), (375, "g"), (450, "b")))
    s += "".join(signalflagge(x - 15, 428, f, 0.35) for x, f in ((280, "g"), (320, "b"), (355, "r"), (395, "b"), (430, "r"), (470, "g")))
    return kombinesien() + mitte(s + an(600, 502, 1.06, ham("zeigt")), 100, 700)


@bild("nat-33", 780, 526)
def _():
    # Keksdose mit Zahlenschloss
    s = P("M108 322H392V486Q392 502 376 502H124Q108 502 108 486Z", "#8ed6f8", 6) + r(96, 286, 308, 44, "#63b9de", 6, 12)
    s += txt(250, 320, "KEKSE", 30, "#fff", extra=f' stroke="{INK}" stroke-width="6" paint-order="stroke"')
    s += L("M206 384V366Q206 346 250 346Q294 346 294 366V384", 20) + L("M206 384V366Q206 346 250 346Q294 346 294 366V384", 11, STEIN)
    s += r(160, 380, 180, 92, GOLD, 6, 14)
    for i, t in enumerate("7?3"):
        s += r(176 + i * 51, 394, 46, 64, "#fffdf5", 4.6, 8) + txt(199 + i * 51, 442, t, 42, "#a5140d" if t == "?" else INK)
    keks = lambda x, y, k: an(x, y, k, ci(0, 0, 30, "#d79a55", 5) + "".join(ci(a, b, 4.6, "#6b3f1d", 0) for a, b in ((-10, -9), (9, -12), (3, 6), (-13, 10), (14, 9))))
    return kombinesien() + mitte(s + keks(440, 482, 1) + keks(480, 496, 0.9) + an(590, 502, 1.06, ham("ups")), 96, 690)


@bild("nat-34", 780, 526)
def _():
    random.seed(34)
    s = kombinesien(boden=452, himmel_="#3b3f78", meer="#2a3160", see=232)
    s += "".join(f'<circle cx="{random.randint(8, 772)}" cy="{random.randint(8, 168)}" r="{random.choice((1.6, 2, 2.6))}" fill="#fff6c9"/>' for _i in range(40))
    # Lichterkette
    s += L("M-10 262Q130 330 270 268Q400 330 530 268Q660 330 790 262", 4, "#fff6c9")
    for x, y, f in ((60, 292, ROT), (130, 299, GOLD), (200, 290, "#8ccf6a"), (335, 292, "#8ed6f8"), (400, 299, ROT), (465, 290, GOLD), (595, 292, "#8ccf6a"), (660, 299, "#8ed6f8"), (725, 290, ROT)):
        s += P(f"M{x - 13} {y}H{x + 13}L{x} {y + 25}Z", f, 4)
    # Rechts unten steht auf der Kachel „Selbsttest“
    return s + an(164, 500, 0.72, alba("jubelt")) + an(312, 498, 0.72, deka("jubelt")) + an(446, 502, 0.8, ham("jubelt"))



def teilland(boden=440, himmel_="#d8f1fb", meer=MEER, see=236, sonst=""):
    """Hinten die Insel aus drei Stücken, die genau zusammenpassen, vorn Strand"""
    s = f'<rect width="780" height="526" fill="{himmel_}"/>{sonst}<rect y="{see}" width="780" height="300" fill="{meer}"/>' + L(f"M0 {see}H780", 4)
    x, y, a, b = 586, see + 26, 138, 38
    s += f'<ellipse cx="{x}" cy="{y + 4}" rx="{a + 18}" ry="{b + 10}" fill="{MEER_H}"/>'
    ort = lambda w: (x + a * math.cos(math.radians(w)), y + b * math.sin(math.radians(w)))
    for von, bis_, farbe, dx, dy in ((125, 235, SAND, -9, 0), (238, 355, "#f9c2a0", 6, -5), (358, 482, GRUEN, 5, 5)):
        (x1, y1), (x2, y2) = ort(von), ort(bis_)
        s += Gr(f"translate({dx} {dy})", P(f"M{x} {y}L{x1:.1f} {y1:.1f}A{a} {b} 0 0 1 {x2:.1f} {y2:.1f}Z", farbe, 4))
    s += palme(x - 78, y + 4, 0.56) + palme(x + 74, y - 16, 0.5, False)
    return s + P(f"M-10 {boden}Q200 {boden - 26} 420 {boden - 8}Q620 {boden + 8} 790 {boden - 18}V540H-10Z", SAND, 5)


def mango(x, y, k=1.0):
    s = P("M-17 3C-19 -12 -4 -17 8 -13C20 -9 21 7 10 13C-2 19 -15 15 -17 3Z", "#ffab2e", 3.6)
    return an(x, y, k, s + P("M7 -13Q12 -24 23 -22Q20 -12 8 -12Z", GRUEN, 3))


@bild("nat-35", 780, 526)
def _():
    # 24 Mangos in vier Kisten
    s = ""
    for i, (x, y) in enumerate(((112, 300), (262, 300), (112, 400), (262, 400))):
        s += r(x, y, 138, 90, "#e8c692", 6, 10)
        s += "".join(mango(x + 27 + 42 * j, y + 27 + 38 * n, 0.86) for n in range(2) for j in range(3))
    return teilland() + mitte(s + an(540, 502, 1.1, ham("denkt")), 100, 650)


def hafentor(x, y, n, k=1.0):
    s = P("M0 0V-118Q0 -196 84 -196Q168 -196 168 -118V0Z", STEIN, 6)
    s += P("M26 0V-112Q26 -168 84 -168Q142 -168 142 -112V0Z", "#a8763f", 5) + L("M84 -166V0M55 -158V0M113 -158V0", 4, "#7c5226")
    return an(x, y, k, s + ci(84, -98, 35, "#fffdf5", 5) + txt(84, -80, n, 50))


@bild("nat-36", 780, 526)
def _():
    # Vor dem Tor mit der 5 stehen Zahlen an, die 12 muss draußen bleiben
    karte = lambda x, t, f, d=0: Gr(f"translate({x} 0) rotate({d} 0 490)", L("M-16 480V500M16 480V500", 6) + r(-42, 404, 84, 78, f, 5, 12) + txt(0, 460, t, 42))
    s = hafentor(104, 500, "5") + an(346, 502, 0.98, alba("zeigt")) + karte(474, "35", "#c9ecb0") + karte(570, "40", "#c9ecb0")
    s += karte(666, "12", "#fde6e3", 4) + L("M632 410L702 478M702 410L632 478", 8, ROT)
    return teilland() + mitte(s, 100, 714)


@bild("nat-37", 780, 526)
def _():
    # Drei Ziffernkarten vor dem Tor mit der 3
    karte = lambda x, y, d, t: Gr(f"translate({x} {y}) rotate({d})", r(-42, -58, 84, 116, "#fff", 6, 12) + txt(0, 24, t, 68))
    s = hafentor(104, 500, "3") + karte(334, 424, -12, "4") + karte(424, 410, 0, "7") + karte(514, 424, 12, "1")
    return teilland() + mitte(s + an(630, 502, 0.98, ham("jubelt")), 100, 700)


@bild("nat-38", 780, 526)
def _():
    # Im Kescher bleiben die Primzahlen, die anderen fallen durch
    kugel = lambda x, y, t, f=GOLD, k=1.0: an(x, y, k, ci(0, 0, 26, f, 5) + txt(0, 12, t, 32))
    s = L("M262 316L408 398", 16) + L("M262 316L408 398", 8, HOLZ)
    netz = "M110 312Q116 438 190 444Q264 438 270 312Z"
    s += f'<path d="{netz}" fill="#fffdf5" fill-opacity=".82"/>'
    s += L("M128 372L176 312M140 414L232 312M172 440L266 334M252 372L204 312M240 414L148 312M208 440L114 334", 3, STEIN_D) + L(netz, 4.5)
    s += kugel(152, 348, "2") + kugel(206, 340, "3") + kugel(176, 398, "5") + kugel(228, 388, "7")
    s += ell(190, 312, 82, 15, "none", 8)
    s += kugel(290, 432, "4", STEIN, 0.8) + kugel(344, 476, "6", STEIN, 0.8) + kugel(262, 488, "9", STEIN, 0.8)
    return teilland() + mitte(s + an(506, 500, 1.1, Gr("scale(-1 1)", deka("zeigt"))), 100, 660)


@bild("nat-39", 780, 526)
def _():
    random.seed(39)
    sterne = "".join(f'<circle cx="{random.randint(8, 772)}" cy="{random.randint(8, 210)}" r="{random.choice((1.6, 2, 2.6))}" fill="#fff6c9"/>' for _i in range(46))
    s = teilland(himmel_="#25315c", meer="#1d2748", sonst=sterne)

    def turm(x, f, k=1.0):
        t = flaeche("M0 -180L-124 -212V-146ZM0 -180L124 -212V-146Z", "#ffe98a")
        t += P("M-32 -152H32L44 0H-44Z", "#fff", 5.5) + P("M-36.300 -102H36.300L40.700 -46H-40.700Z", f, 5)
        return an(x, 490, k, t + r(-25, -206, 50, 54, GOLD, 5, 4) + P("M-36 -204L0 -242L36 -204Z", f, 5))

    return s + mitte(turm(214, ROT) + turm(470, "#3f8fd0", 0.94) + an(618, 502, 0.86, alba("denkt")), 100, 680)


@bild("nat-40", 780, 526)
def _():
    # Zwei Türme aus Primzahlen: 36 und 60
    FARBE = {2: "#8ed6f8", 3: GOLD, 5: "#f7a08f"}

    def steinturm(x, zahlen, t):
        s = "".join(r(x, 448 - i * 50, 116, 50, FARBE[z], 5.5, 9) + txt(x + 58, 486 - i * 50, z, 38) for i, z in enumerate(zahlen))
        return s + r(x + 14, 238, 88, 50, "#fffdf5", 5, 10) + txt(x + 58, 276, t, 36)

    s = steinturm(116, (2, 2, 3, 3), "36") + steinturm(262, (2, 2, 3, 5), "60")
    return teilland() + mitte(s + an(518, 500, 1.12, deka("schreibt")), 104, 660)


@bild("nat-41", 780, 526)
def _():
    # Schatztruhe und Karte. Rechts unten steht auf der Kachel „Selbsttest“
    s = Gr("rotate(-7 210 420)", r(112, 318, 188, 166, "#f0d49a", 6, 6) + L("M143 318V484M174 318V484M206 318V484M237 318V484M268 318V484M112 351H300M112 384H300M112 418H300M112 451H300", 2.6, "#c9a25c") + L("M210 372L250 412M250 372L210 412", 11, ROT))
    s += L("M330 372Q332 312 420 312Q508 312 510 372", 6) + P("M330 374Q332 314 420 314Q508 314 510 374Z", HOLZ, 6) + P("M344 374Q350 332 420 332Q490 332 496 374Z", "#5b3a1c", 4)
    s += "".join(ci(x, y, 17, GOLD, 4.4) for x, y in ((362, 380), (394, 370), (428, 366), (462, 372), (486, 384), (378, 392), (412, 388), (448, 390)))
    s += r(326, 392, 188, 104, HOLZ, 6, 8) + r(326, 420, 188, 16, HOLZ_D, 4, 0) + r(398, 404, 44, 50, GOLD, 5, 7) + ci(420, 424, 6, INK, 0) + L("M420 424V440", 6)
    return teilland(himmel_="#ffd9c4") + s


def svg_datei(inhalt, b, h):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {b} {h}"><g stroke-linecap="round" stroke-linejoin="round">{inhalt}</g></svg>\n'


if __name__ == "__main__":
    nur = sys.argv[1:]
    ORDNER.mkdir(parents=True, exist_ok=True)
    for name, (f, b, h) in BILDER.items():
        if not nur or name in nur:
            (ORDNER / f"{name}.svg").write_text(svg_datei(f(), b, h), encoding="utf-8")
            print(name)

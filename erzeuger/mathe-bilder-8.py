"""Bilder für Mathematik, Klasse 8 II/III, Dreiecke und Vierecke: eine Bühne für das Schulfest.

Aufruf im Ordner der Webseite: python3 erzeuger/mathe-bilder-8.py                 alle
                               python3 erzeuger/mathe-bilder-8.py funk dv-1       nur diese Bilder

Ergebnis: bilder/mathe/buehne/*.svg
Kleine Bilder neben den Sprechblasen: funk, licht, plan, richtig, konfetti. Titelbilder der Kacheln: dv-1 bis dv-14.
Die kurzen Namen (P, L, ci …) kommen aus mathe-figuren.py. Die Überschrift einer Kachel verdeckt den oberen Teil des Bildes,
Wichtiges steht deshalb unten.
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

ORDNER = Path("bilder/mathe/buehne")
BILDER = {}

NACHT, NACHT_H, GELB, ORANGE = "#1d2c44", "#31476b", "#ffd95e", "#ff9a2e"
ROT, GRUEN, BLAU, LILA = "#e8483b", "#58b04a", "#3f9fd6", "#9a6bd1"
STAHL, STAHL_D, HOLZ, HOLZ_D = "#d5dde1", "#8b979d", "#d9a066", "#a5713c"


def bild(name, b, h):
    def tu(f):
        BILDER[name] = (f, b, h)
        return f

    return tu


def txt(x, y, t, g=24, farbe=INK, anker="middle", extra=""):
    return f'<text x="{x}" y="{y}" font-family="Poppins,Verdana,sans-serif" font-weight="700" font-size="{g}" text-anchor="{anker}" fill="{farbe}"{extra}>{t}</text>'


def fl(d, farbe, extra=""):
    return f'<path d="{d}" fill="{farbe}"{extra}/>'


# ================= Kleine Bilder neben den Sprechblasen =================
def funkgeraet():
    s = L("M52 42V8", 9) + L("M52 40V10", 4, STAHL_D)
    s += r(16, 34, 52, 82, BLAU, 4.4, 10)
    s += r(24, 42, 36, 20, "#d9f3c8", 3.4, 4) + txt(42, 57, "1", 15)
    for y in (74, 82, 90):
        s += L(f"M29 {y}H55", 3.6)
    s += ci(32, 104, 4.6, ROT, 2.8) + ci(52, 104, 4.6, GELB, 2.8)
    for k in (1, 2, 3):
        s += L(f"M{74 + k * 9} {48 - k * 9}Q{84 + k * 13} 50 {74 + k * 9} {52 + k * 9}", 4.4)
    return s


@bild("funk", 130, 124)
def _():
    return funkgeraet()


def strahler(farbe):
    s = fl("M44 52L6 122H118L78 46Z", farbe, ' opacity=".8"')
    s += L("M60 4V18", 7) + L("M30 5H92", 8) + L("M30 5H92", 3, STAHL)
    s += Gr("rotate(8 60 34)", P("M40 20H82L90 50H32Z", "#3b4754") + L("M46 28H77M43 38H80", 3, "#6d7b88") + ell(61, 51, 29, 7, GELB))
    return s


@bild("licht", 126, 124)
def _():
    return strahler("#ffe98a")


@bild("richtig", 126, 124)
def _():
    return strahler("#c9efb4") + ci(62, 92, 23, "#fff", 4) + L("M51 92L59 101L75 82", 7, GRUEN)


@bild("plan", 112, 124)
def _():
    s = r(14, 16, 84, 102, HOLZ, 4.4, 8) + r(23, 28, 66, 82, "#fff", 3.4, 3)
    s += r(38, 8, 36, 18, STAHL, 4, 5)
    s += P("M34 84L78 84L62 44Z", "#fff0b3", 3.6) + L("M44 84A10 10 0 0 0 40 76", 3, ROT)
    s += L("M34 96H78", 3, STAHL_D)
    return s


@bild("konfetti", 170, 170)
def _():
    z = random.Random(8)
    s = P("M22 156L52 96L94 132Z", ROT, 5) + L("M34 134L46 145M43 115L70 141", 4, "#fff")
    s += Gr("rotate(40 73 114)", ell(73, 114, 29, 10, "#a5140d"))
    for _n in range(30):
        w = math.radians(z.uniform(8, 84))
        d = z.uniform(44, 98)
        x, y = 72 + d * math.cos(w), 112 - d * math.sin(w)
        f = z.choice([GELB, BLAU, GRUEN, LILA, ORANGE, ROT])
        if z.random() < 0.4:
            s += ci(round(x), round(y), 4.6, f, 2.4)
        else:
            s += Gr(f"translate({x:.0f} {y:.0f}) rotate({z.randint(0, 90)})", r(-5, -4, 10, 8, f, 2.4, 1))
    s += L("M84 84Q92 58 116 62T140 34M96 108Q122 104 126 120T156 112", 4.4, BLAU)
    return s


def speichere(namen):
    ORDNER.mkdir(parents=True, exist_ok=True)
    for name in namen:
        f, b, h = BILDER[name]
        inhalt = f'<g stroke-linecap="round" stroke-linejoin="round">{f()}</g>'
        rand = ' preserveAspectRatio="xMidYMax slice"' if name.startswith("dv-") else ""
        (ORDNER / f"{name}.svg").write_text(
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {b} {h}"{rand}>{inhalt}</svg>\n', encoding="utf-8"
        )
    print(len(namen), "Bilder in", ORDNER)


if __name__ == "__main__":
    speichere(sys.argv[1:] or list(BILDER))

# Kleine Bausteine fuer Titelbilder: Handy, Herz, Sprechblase, Umschlag, Wolke, Schloss, Lama. Gebraucht von bilder-1-9.py und zeichnen_grafik.py
from ort import *
import os, math

os.chdir(SEITE)
_z = open(HIER + "bilder-informatik-module.py").read().split("\n")
exec("\n".join(_z[:10]) + "\n" + "\n".join(l for l in _z if l.startswith("kopf=")))
lang = lambda x, y, c="#7a3f1d": P(
    f"M{x-28} {y+6}Q{x-34} {y-32} {x} {y-32}Q{x+34} {y-32} {x+28} {y+6}Q{x+24} {y-16} {x+4} {y-16}Q{x-18} {y-14} {x-28} {y+6}Z",
    c,
)
kurz = lambda x, y, c="#2f2620": P(
    f"M{x-26} {y-8}Q{x-28} {y-36} {x+2} {y-34}Q{x+30} {y-34} {x+26} {y-6}Q{x+12} {y-18} {x-2} {y-16}Q{x-16} {y-18} {x-26} {y-8}Z",
    c,
)


def strahl(c1, c2, x=195, y=165):
    return W(c1) + "".join(
        P(
            f"M{x} {y}L{x+500*math.cos(math.radians(a)):.0f} {y+500*math.sin(math.radians(a)):.0f}L{x+500*math.cos(math.radians(a+11)):.0f} {y+500*math.sin(math.radians(a+11)):.0f}Z",
            c2,
            0,
        )
        for a in range(0, 360, 22)
    )


handy = (
    lambda x, y, w, h, innen="#fff", rx=13: r(x, y, w, h, "#2b3340", rx, 4.5)
    + r(x + 7, y + 13, w - 14, h - 32, innen, 3, 2.5)
    + ci(x + w / 2, y + h - 9.5, 4, "#9aa7b0", 0)
)
herz = lambda x, y, s=1, c="#e8483b", w=3.5: Gr(
    f"translate({x} {y}) scale({s})", P("M0 16C-26 0-18-20-6-16-2-15 0-10 0-10S2-15 6-16C18-20 26 0 0 16Z", c, w)
)


def blase(x, y, w, h, c="#fff", d=-1, sw=4):
    s = x + 24 if d < 0 else x + w - 24
    return P(
        f"M{x+12} {y}H{x+w-12}Q{x+w} {y} {x+w} {y+12}V{y+h-12}Q{x+w} {y+h} {x+w-12} {y+h}H{s+8}L{s+8*d-2} {y+h+17}L{s-8} {y+h}H{x+12}Q{x} {y+h} {x} {y+h-12}V{y+12}Q{x} {y} {x+12} {y}Z",
        c,
        sw,
    )


umschlag = lambda x, y, w, h, c="#fff": r(x, y, w, h, c, 5, 4.5) + L(
    f"M{x+3} {y+4}L{x+w/2} {y+h*.58}L{x+w-3} {y+4}", 4.5
)
wolke = lambda x, y, s=1, c="#fff": Gr(
    f"translate({x} {y}) scale({s})",
    P("M-46 26Q-66 24-64 6-62-10-44-10-42-38-12-38 12-38 20-18 48-22 52 2 56 24 34 26Z", c, 4.5),
)
schloss = lambda x, y, s=1, c="#ffc021": Gr(
    f"translate({x} {y}) scale({s})",
    L("M-15-6V-20A15 15 0 0 1 15-20V-6", 6) + r(-24, -8, 48, 38, c, 5, 4.5) + ci(0, 8, 5, "#111", 0) + L("M0 8V18", 4),
)


def lama(x, y, s=1):
    return Gr(
        f"translate({x} {y}) scale({s})",
        P(
            "M-34 96V40Q-36 20-14 18L-12-34Q-12-54 8-54 34-54 40-36 42-22 26-18L18-16 20 22Q58 18 62 34V96H46V66H-16V96Z",
            "#fff8ea",
            5,
        )
        + P("M-8-50l-4-24 14 16ZM12-54l4-24 10 24Z", "#fff8ea", 4.5)
        + ci(12, -38, 4, "#111", 0)
        + L("M28-28q6 2 10-2", 3.5)
        + P("M-13-4H20V8H-13Z", "#e0527a", 4)
        + L("M-30 56l8 8M0 48l8 8M34 52l8 8", 3.5, "#d9c49a"),
    )

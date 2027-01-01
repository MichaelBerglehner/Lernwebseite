"""Bilder für Modul 2.2.1 (Wiebke ist unschuldig): die Leute vom Gericht, Beweisstücke, Titelbilder, Übersicht.

Aufruf im Ordner der Webseite: python3 erzeuger/bilder-2-2-1.py                  alles
                               python3 erzeuger/bilder-2-2-1.py i221-3 wiebke    nur diese Bilder

Ergebnis:
  bilder/informatik/i221.svg, i221-1.svg …   Titelbilder der Kacheln
  bilder/wiebke/*.svg                        Gerichtssaal, Beweisstücke, Bilder in den Stunden
  bilder/figuren/wiebke.svg, zwick.svg …     die Figuren einzeln

Die Bausteine kommen aus bilder-2-1-1.py und den Dateien, die dort geladen werden. Kurze Namen:
P Pfad, L Linie, ci Kreis, ell Ellipse, r Rechteck, txt Text, Gr Gruppe, an(x, y, k, …) an eine Stelle setzen.
Alle Figuren stehen mit der Mitte ihrer Füße auf dem Punkt (x, y), k ist der Maßstab.
"""

# ruff: noqa: F821 (viele Namen kommen erst beim Laden der anderen Dateien dazu)
import importlib.util
import math
import random
import re
import sys
from pathlib import Path

_dazu221 = sys.argv[1:]
sys.argv = ["x", "nichts"]
_s = importlib.util.spec_from_file_location("pola211", Path(__file__).with_name("bilder-2-1-1.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("__")})
sys.argv = ["x"] + _dazu221
nur = _dazu221
ORDNER = Path("bilder/wiebke")
TITEL, TEILE, FIGUREN = {}, {}, {}

titel = lambda name: merke(TITEL, name)
teil = lambda name, b=520, h=420: merke(TEILE, name, b, h)
figur = lambda name, *k: merke(FIGUREN, name, *k)

TINTE = "#11181b"
WGELB, WSCHWARZ, WORANGE = "#ffd21f", "#2a2523", "#ff9a1f"
FLUEGEL = "#f6ead0"
HAUT_L, HAUT_LD = "#36a9a4", "#1f7d86"
ROBE, ROBE_H = "#22262e", "#3a414d"


def fig(name, x, y, h, spiegel=False, w=0):
    """Eine fertige Figur aus bilder/figuren einsetzen: Mitte unten auf (x, y), Höhe h"""
    t = (Path(SEITE) / f"bilder/figuren/{name}.svg").read_text("utf-8")
    vx, vy, vb, vh = map(float, re.search(r'viewBox="([^"]+)"', t)[1].split())
    innen = re.sub(r"^<svg[^>]*>|</svg>\s*$", "", t.strip())
    k = h / vh
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({-k if spiegel else k} {k}) translate({-vx - vb / 2} {-vy - vh})", innen
    )


def glied(d, farbe, w=8.5, kern=4.2):
    return L(d, w) + L(d, kern, farbe)


# ================= Arme für alle Insekten: Haltung → Weg von der Schulter und die Hand =================
ARME = {
    "ab": ("M0 0C14 14 20 30 16 52", (16, 54)),
    "huefte": ("M0 0L30 20L8 42", (8, 42)),
    "winkt": ("M0 0C22 2 34 -20 36 -52", (36, -54)),
    "hoch": ("M0 0C22 -6 44 -26 42 -62", (42, -64)),
    "zeigt": ("M0 0C20 6 40 0 66 -12", (68, -13)),
    "denkt": ("M0 0C22 14 26 -6 6 -30", (4, -32)),
    "vor": ("M0 0C20 16 12 32 -14 30", (-16, 30)),
    "haelt": ("M0 0C18 18 30 18 44 6", (46, 4)),
    "weg": ("", (0, 0)),
}


def arm(s, pose, sx, sy, farbe, hand=None, haelt="", rund=6.5):
    """s: -1 links, 1 rechts im Bild"""
    d, (hx, hy) = ARME[pose]
    if not d:
        return ""
    vorher = haelt if pose != "vor" else ""
    return Gr(
        f"translate({s * sx} {sy}) scale({s} 1)",
        (Gr(f"translate({hx} {hy}) scale({s} 1)", vorher) if vorher else "")
        + glied(d, farbe)
        + ci(hx, hy, rund, hand or farbe, 3.6)
        + (Gr(f"translate({hx} {hy}) scale({s} 1)", haelt) if haelt and not vorher else ""),
    )


def augen(x, y, a=13, b=15, blick=(0, 0), art="auf", lid=None, abstand=17, pupille=6.6, wimpern=True, weiss="#fff"):
    o = ""
    for s in (-1, 1):
        cx = x + s * abstand
        if art == "zu":
            o += L(f"M{cx - a * 0.8} {y + 2}Q{cx} {y - b * 0.65} {cx + a * 0.8} {y + 2}", 4)
            continue
        o += (
            ell(cx, y, a, b, weiss, 3.8)
            + ci(cx + blick[0] * 4.5, y + 1 + blick[1] * 5, pupille, "#160b05", 0)
            + ci(cx + blick[0] * 4.5 - 2, y - 2 + blick[1] * 5, 2.3, "#fff", 0)
        )
        if art == "genervt":
            o += P(
                f"M{cx - a - 1.5} {y - 1}C{cx - a} {y - b - 3} {cx + a} {y - b - 3} {cx + a + 1.500} {y - 1}Z",
                lid or "#888",
                3.4,
            )
        elif art == "traurig":
            o += P(
                f"M{cx - a - 2} {y - s * 5 - 4}C{cx - a} {y - b - 4} {cx + a} {y - b - 4} {cx + a + 2} {y + s * 5 - 4}Z",
                lid or "#888",
                3.2,
            )
        elif art == "boese":
            o += P(
                f"M{cx - a - 2} {y + s * -6 - 3}C{cx - a} {y - b - 5} {cx + a} {y - b - 5} {cx + a + 2} {y + s * 6 - 3}Z".replace(
                    "+ -", "- "
                ),
                lid or "#888",
                3.2,
            )
        elif wimpern:
            o += L(f"M{cx + s * a * 0.7} {y - b * 0.8}l{s * 7} -6M{cx + s * a} {y - b * 0.4}l{s * 8} -3", 2.8)
    return o


def mund_(x, y, art="froh", g=1, farbe="#8c1f14"):
    return Gr(
        f"translate({x} {y}) scale({g})",
        {
            "froh": L("M-11 0Q0 11 11 0", 3.8),
            "offen": P("M-13 -2Q0 2 13 -2Q12 15 0 16Q-12 15 -13 -2Z", farbe, 3.4)
            + P("M-7 11Q0 5 7 11Q3 15 0 15Q-4 15 -7 11Z", "#f2798a", 0),
            "traurig": L("M-10 6Q0 -4 10 6", 3.8),
            "o": ell(0, 4, 5.5, 7, farbe, 3.2),
            "schief": L("M-10 4Q2 7 11 -3", 3.8),
            "gerade": L("M-9 3H9", 3.8),
            "grinst": P("M-15 -3Q0 7 15 -3Q12 11 0 11Q-12 11 -15 -3Z", "#fff", 3.4)
            + L("M-6 0V10M0 1.500V11M6 0V10", 1.8),
        }[art],
    )


# ================= Wiebke, die Haus-Feldwespe =================
def wiebke(
    x,
    y,
    k=1,
    arme=("ab", "winkt"),
    haelt=("", ""),
    blick=(0, 0),
    mund="froh",
    augen_="auf",
    fliegt=False,
    spiegel=False,
    vorn="",
    kopf=0,
    fluegel=True,
):
    """Schlank, orange Fühler, lange Beine. fliegt: Die Beine hängen in der Luft"""
    b = ""
    if fluegel:
        for s in (-1, 1):
            w = -24 if fliegt else 0
            b += Gr(
                f"translate({s * 12} -112) scale({s} 1) rotate({w})",
                P("M0 0C26 -30 70 -36 84 -16C88 0 58 16 6 10Z", FLUEGEL, 4, TINTE, ' fill-opacity=".92"')
                + L("M10 2C34 -10 58 -16 76 -12M14 6C36 4 52 0 66 -2", 2, "#c9a868")
                + P("M2 6C26 12 52 28 50 42C44 54 20 36 2 14Z", FLUEGEL, 3.6, TINTE, ' fill-opacity=".92"'),
            )
    # Hinterleib: vorn ganz schmal, in der Mitte dick, hinten spitz
    form = "M-4 -84C-6 -76 -26 -66 -26 -46C-26 -28 -12 -14 0 -2C12 -14 26 -28 26 -46C26 -66 6 -76 4 -84Z"
    ringe = "".join(
        P(f"M-40 {yy}Q0 {yy + 13} 40 {yy}V{yy + 8}Q0 {yy + 21} -40 {yy + 8}Z", WSCHWARZ, 0)
        for yy in (-70, -52, -34, -19)
    )
    b += (
        L("M0 -4V5", 5)
        + f'<clipPath id="wl"><path d="{form}"/></clipPath>'
        + P(form, WGELB, 0)
        + f'<g clip-path="url(#wl)">{ringe}</g>'
        + P(form, "none", 4.6)
    )
    # Beine, lang und orange
    for s in (-1, 1):
        d1 = f"M{s * 14} -96C{s * 44} -92 {s * 46} -64 {s * 38} -44C{s * 34} -28 {s * 38} -14 {s * 34} -3H{s * 48}"
        d2 = f"M{s * 12} -90C{s * 62} -92 {s * 66} -56 {s * 58} -36C{s * 54} -22 {s * 60} -12 {s * 58} -3H{s * 72}"
        if fliegt:
            d1 = f"M{s * 12} -94C{s * 34} -84 {s * 32} -56 {s * 26} -34C{s * 24} -18 {s * 28} -4 {s * 30} 14"
            d2 = f"M{s * 12} -90C{s * 50} -84 {s * 48} -52 {s * 42} -28C{s * 40} -12 {s * 46} 2 {s * 50} 18"
        b += glied(d2, WORANGE, 8, 3.8) + glied(d1, WORANGE, 8, 3.8)
    arm_v = ""
    for s, a, h in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
        t = arm(s, a, 19, -112, WORANGE, WORANGE, h)
        if a in ("vor", "denkt"):
            arm_v += t
        else:
            b += t
    # Brust
    b += (
        ell(0, -104, 25, 25, WSCHWARZ, 4.6)
        + P("M-15 -116Q-10 -122 -4 -121L-6 -112Z", WGELB, 0)
        + P("M15 -116Q10 -122 4 -121L6 -112Z", WGELB, 0)
        + ell(-9, -92, 5, 4, WGELB, 0)
        + ell(9, -92, 5, 4, WGELB, 0)
    )
    # Kopf
    K = glied("M-10 -180C-18 -206 -40 -214 -56 -200", WORANGE, 8.5, 4.4) + glied(
        "M10 -180C18 -206 40 -214 56 -200", WORANGE, 8.5, 4.4
    )
    K += P(
        "M0 -188C26 -188 40 -174 39 -156C38 -136 22 -122 0 -122S-38 -136 -39 -156C-40 -174 -26 -188 0 -188Z", WGELB, 5
    )
    K += P(
        "M-36 -166C-34 -182 -20 -187 0 -187S34 -182 36 -166C26 -176 12 -172 0 -164C-12 -172 -26 -176 -36 -166Z",
        WSCHWARZ,
        0,
    )
    K += augen(0, -156, 13, 15, blick, augen_, WGELB if augen_ != "traurig" else "#eebb10")
    K += mund_(0, -135, mund, 0.95)
    b += Gr(f"rotate({kopf} 0 -124)", K) if kopf else K
    b += arm_v
    return an(x, y, k, b + vorn, spiegel)


# ================= Anwältin Libby Bell, eine Libelle =================
def robe(breite=46, hoehe=96, oben=26, farbe=ROBE, hell=ROBE_H, jabot="#fff"):
    """Schwarze Robe mit weißem Tuch, der Saum liegt auf y = -14"""
    u = -14
    o = u - hoehe
    return (
        P(
            f"M-{oben} {o}C-{oben + 12} {o + 30} -{breite - 4} {u - 30} -{breite} {u}Q0 {u + 12} {breite} {u}C{breite - 4} {u - 30} {oben + 12} {o + 30} {oben} {o}Q0 {o - 10} -{oben} {o}Z",
            farbe,
            5,
        )
        + P(f"M-{oben - 4} {o + 2}C-{oben - 2} {o + 30} -14 {u - 20} -12 {u + 5}H-2L-4 {o + 8}Z", hell, 0)
        + P(f"M{oben - 4} {o + 2}C{oben - 2} {o + 30} 14 {u - 20} 12 {u + 5}H2L4 {o + 8}Z", hell, 0)
        + L(f"M0 {o + 30}V{u + 6}", 3)
        + P(f"M-9 {o - 2}L-13 {o + 32}L0 {o + 25}L13 {o + 32}L9 {o - 2}Z", jabot, 3.6)
        + L(f"M0 {o + 4}V{o + 23}M-6 {o + 8}L-7 {o + 24}M6 {o + 8}L7 {o + 24}", 2, "#b9c3c9")
    )


def libby(
    x,
    y,
    k=1,
    arme=("huefte", "zeigt"),
    haelt=("", ""),
    blick=(0, 0),
    mund="froh",
    spiegel=False,
    vorn="",
    kopf=0,
    zu=False,
):
    b = ""
    # Vier lange Flügel
    for s in (-1, 1):
        for w, l in ((-16, 104), (14, 92)):
            b += Gr(
                f"translate({s * 10} -112) scale({s} 1) rotate({w})",
                P(
                    f"M0 -6C30 -24 {l - 20} -26 {l} -8C{l + 4} 4 {l - 20} 12 0 8Z",
                    "#dff5fb",
                    4,
                    TINTE,
                    ' fill-opacity=".9"',
                )
                + L(f"M8 0H{l - 10}M24 -14L34 8M46 -18L56 9M68 -18L76 8", 1.9, "#8fc6d6")
                + P(f"M{l - 16} -20L{l - 4} -15L{l - 8} -10L{l - 18} -14Z", HAUT_LD, 0),
            )
    # Der lange Hinterleib schaut hinter der Robe hervor
    b += (
        L("M14 -30C48 -18 84 -26 112 -58", 19)
        + L("M14 -30C48 -18 84 -26 112 -58", 11, HAUT_L)
        + L("M50 -23l2 -9M70 -27l-3 -9M88 -37l-7 -7M102 -49l-8 -5", 3.4, HAUT_LD)
    )
    for s in (-1, 1):
        b += glied(f"M{s * 14} -18V-3H{s * 27}", HAUT_LD, 9, 4.6)
    av = ""
    for s, a, h in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
        t = arm(s, a, 24, -98, ROBE_H, HAUT_L, h)
        av += t if a in ("vor", "denkt") else ""
        b += "" if a in ("vor", "denkt") else t
    b += robe(44, 96, 24)
    K = P(
        "M0 -182C24 -182 36 -166 34 -148C32 -130 16 -118 0 -118S-32 -130 -34 -148C-36 -166 -24 -182 0 -182Z", HAUT_L, 5
    )
    K += P("M-20 -128Q0 -142 20 -128Q12 -119 0 -119Q-12 -119 -20 -128Z", "#8fdcd3", 0)
    # Riesige Augen wie eine Brille
    for s in (-1, 1):
        K += ell(s * 22, -158, 22, 25, "#1c6f8c", 5) + ell(s * 21, -156, 15, 17, "#fff", 3)
        if zu:
            K += P(f"M{s * 21 - 16} -156C{s * 21 - 15} -178 {s * 21 + 15} -178 {s * 21 + 16} -156Z", "#1c6f8c", 3)
        K += ci(s * 20 + blick[0] * 5, -154 + blick[1] * 6, 7.4, "#160b05", 0) + ci(
            s * 20 + blick[0] * 5 - 2.400, -157 + blick[1] * 6, 2.6, "#fff", 0
        )
        K += L(f"M{s * 36} -174l{s * 7} -6", 3)
        K += L(f"M{s * 6} -182q{s * 3} -10 {s * 10} -14", 3.4)
    K += mund_(0, -129, mund, 0.95)
    b += Gr(f"rotate({kopf} 0 -120)", K) if kopf else K
    return an(x, y, k, b + av + vorn, spiegel)


# ================= Staatsanwältin Dr. Brummer, eine Schmeißfliege =================
FLIEGE, FLIEGE_D, FLIEGE_H = "#3f8f7d", "#255f63", "#7cc7a4"


def brummer(
    x,
    y,
    k=1,
    arme=("reibt", "reibt"),
    haelt=("", ""),
    blick=(0, 0),
    mund="grinst",
    spiegel=False,
    vorn="",
    kopf=0,
    entsetzt=False,
):
    b = ""
    for s in (-1, 1):
        b += Gr(
            f"translate({s * 16} -104) scale({s} 1) rotate(20)",
            P("M0 -8C28 -34 72 -26 82 4C78 24 34 24 0 10Z", "#e4edf1", 4, TINTE, ' fill-opacity=".92"')
            + L("M8 0C34 -12 56 -8 72 2M12 6C34 8 52 10 64 10", 2, "#9fb4be"),
        )
    for s in (-1, 1):
        b += glied(f"M{s * 20} -18V-3H{s * 34}", FLIEGE_D, 10, 5)
    # Runder Bauch unter der Robe
    b += P("M-28 -118C-52 -96 -66 -62 -60 -14Q0 2 60 -14C66 -62 52 -96 28 -118Q0 -128 -28 -118Z", "#4a1a22", 5)
    b += P("M-22 -114C-20 -80 -16 -40 -14 -8H-3L-5 -104ZM22 -114C20 -80 16 -40 14 -8H3L5 -104Z", "#6b2731", 0) + L(
        "M0 -84V-6", 3
    )
    b += P("M-10 -120L-15 -84L0 -92L15 -84L10 -120Z", "#fff", 3.6) + L(
        "M0 -114V-94M-7 -112L-8 -94M7 -112L8 -94", 2, "#b9c3c9"
    )
    reibt = arme[0] == "reibt"
    av = ""
    if reibt:
        av = (
            glied("M-34 -98C-56 -76 -36 -54 -6 -62", FLIEGE_D, 10, 5)
            + glied("M34 -98C56 -76 36 -54 6 -56", FLIEGE_D, 10, 5)
            + ci(-4, -63, 8, FLIEGE, 3.8)
            + ci(5, -56, 8, FLIEGE, 3.8)
            + L("M-22 -78l-7 -5M22 -76l7 -6M0 -80v-8", 2.8, "#6f7b82")
        )
    else:
        for s, a, h in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
            t = arm(s, a, 34, -100, FLIEGE_D, FLIEGE, h, 7.5)
            av += t if a in ("vor", "denkt") else ""
            b += "" if a in ("vor", "denkt") else t
    K = P(
        "M0 -188C32 -188 46 -172 44 -150C42 -128 22 -116 0 -116S-42 -128 -44 -150C-46 -172 -32 -188 0 -188Z", FLIEGE, 5
    ) + P("M-16 -184Q0 -190 16 -184Q10 -172 0 -172Q-10 -172 -16 -184Z", FLIEGE_H, 0)
    # Große rote Augen mit Gitter, schwere Lider
    for s in (-1, 1):
        cx = s * 29
        K += ell(cx, -160, 23, 27, "#c8322b", 5) + L(
            f"M{cx - 14} -172l12 24M{cx - 2} -182l14 30M{cx + 13} -172l-14 26M{cx + 2} -183l-16 28", 1.7, "#8e1a18"
        )
        K += (
            ell(cx - s * 3, -157, 11, 13, "#fff", 3.4)
            + ci(cx - s * 3 + blick[0] * 4, -155 + blick[1] * 5, 5.8, "#160b05", 0)
            + ci(cx - s * 3 + blick[0] * 4 - 2, -158 + blick[1] * 5, 2, "#fff", 0)
        )
        if not entsetzt:
            K += P(
                f"M{cx - 24.500} {-160 - s * -5}C{cx - 24} -192 {cx + 24} -192 {cx + 24.500} {-160 + s * -5}Z",
                FLIEGE_D,
                4,
            )
        K += L(f"M{s * 8} -186q{s * 2} -10 {s * 12} -13", 3.6) + L(
            f"M{s * 14} -198l{s * 3} -7M{s * 18} -198l{s * 7} -4", 2.2
        )
    K += mund_(0, -131, mund, 1)
    # Lesebrille auf der Stirn? Nein: eine strenge Perlenkette
    b += Gr(f"rotate({kopf} 0 -118)", K) if kopf else K
    return an(x, y, k, b + av + vorn, spiegel)


# ================= Richter Zwick, ein Hirschkäfer =================
KAEFER, KAEFER_D, KAEFER_H = "#8a4b24", "#5f3116", "#b8713c"


def zange(s, auf=0):
    """Eine Hälfte des Geweihs, s = -1 links, 1 rechts"""
    return Gr(
        f"translate({s * 17} -190) scale({s} 1) rotate({-auf})",
        P(
            "M-8 6C-4 -14 14 -26 30 -34C42 -42 44 -58 32 -72C42 -70 54 -60 54 -42C54 -32 50 -24 44 -18L54 -10L36 -12C26 -6 16 2 12 12Z",
            KAEFER_H,
            4.6,
        )
        + P("M30 -72L24 -60L36 -62Z", KAEFER_H, 3.6),
    )


def zwick(
    x,
    y,
    k=1,
    arme=("huefte", "ab"),
    haelt=("", ""),
    blick=(0, 0),
    mund="gerade",
    spiegel=False,
    vorn="",
    kopf=0,
    auf=0,
    brille=True,
):
    b = ""
    for s in (-1, 1):
        b += glied(f"M{s * 20} -18V-3H{s * 35}", KAEFER_D, 10.5, 5.5)
    av = ""
    for s, a, h in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
        t = arm(s, a, 34, -104, KAEFER_D, KAEFER, h, 7.5)
        av += t if a in ("vor", "denkt") else ""
        b += "" if a in ("vor", "denkt") else t
    # Rote Robe über dem breiten Panzer
    b += P("M-34 -122C-58 -100 -64 -60 -60 -14Q0 2 60 -14C64 -60 58 -100 34 -122Q0 -132 -34 -122Z", "#9d1f26", 5)
    b += P("M-28 -120C-24 -84 -18 -40 -16 -6H-3L-6 -108ZM28 -120C24 -84 18 -40 16 -6H3L6 -108Z", "#22262e", 0) + L(
        "M0 -84V-4", 3
    )
    b += P("M-10 -124L-15 -88L0 -96L15 -88L10 -124Z", "#fff", 3.6) + L(
        "M0 -118V-98M-7 -116L-8 -98M7 -116L8 -98", 2, "#b9c3c9"
    )
    K = zange(-1, auf) + zange(1, auf)
    K += P(
        "M0 -196C30 -196 46 -182 46 -160C46 -136 26 -120 0 -120S-46 -136 -46 -160C-46 -182 -30 -196 0 -196Z", KAEFER, 5
    ) + P("M-30 -184Q0 -198 30 -184Q20 -174 0 -174Q-20 -174 -30 -184Z", KAEFER_H, 0)
    K += augen(0, -158, 13, 14, blick, "auf", None, 19, 6.2, False)
    if brille:
        K += "".join(ci(s * 19, -157, 18, "none", 3.6, "#d9a514") for s in (-1, 1)) + L(
            "M-2 -158Q0 -162 2 -158", 3.4, "#d9a514"
        )
    # Buschige Augenbrauen
    K += L("M-34 -178Q-22 -188 -8 -179M34 -178Q22 -188 8 -179", 7.5) + L(
        "M-33 -178Q-22 -186 -9 -179M33 -178Q22 -186 9 -179", 3.6, "#e9e2d6"
    )
    K += mund_(0, -136, mund, 1)
    b += Gr(f"rotate({kopf} 0 -122)", K) if kopf else K
    return an(x, y, k, b + av + vorn, spiegel)


# ================= Amei (Ameise) und Kuno (Ohrwurm) =================
AMEISE, AMEISE_D = "#c4532f", "#8c3319"


def akten(n=3, k=1, w=0):
    farben = ("#8ccf6a", "#ffd76a", "#f2978f", "#9fd3ec", "#cdb7ec")
    b = ""
    for i in range(n):
        dx = (-4, 5, -2, 4, 0)[i % 5]
        b += Gr(
            f"translate({dx} {-15 * i})",
            r(-34, -14, 68, 14, farben[i % 5], 3, 3.8) + r(-26, -11, 26, 7, "#fff", 2, 2.2),
        )
    return Gr(f"rotate({w}) scale({k})", b)


def amei(
    x,
    y,
    k=1,
    arme=("haelt", "haelt"),
    haelt=("", ""),
    blick=(0, 0),
    mund="froh",
    spiegel=False,
    vorn="",
    stapel=3,
    augen_="auf",
):
    b = ell(0, -38, 27, 30, AMEISE, 4.8) + P("M-18 -52Q0 -42 18 -52M-25 -36Q0 -25 25 -36", "none", 3)
    for s in (-1, 1):
        b += glied(f"M{s * 12} -74C{s * 38} -66 {s * 36} -30 {s * 34} -3H{s * 46}", AMEISE_D, 8, 4)
    b += ell(0, -82, 15, 15, AMEISE, 4.6)
    av = ""
    for s, a, h in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
        t = "" if stapel else arm(s, a, 12, -86, AMEISE_D, AMEISE, h, 6)
        av += t if a in ("vor", "denkt") else ""
        b += "" if a in ("vor", "denkt") else t
    K = glied("M-9 -146C-14 -170 -32 -172 -44 -160", AMEISE_D, 7.5, 3.6) + glied(
        "M9 -146C14 -170 32 -172 44 -160", AMEISE_D, 7.5, 3.6
    )
    K += P(
        "M0 -154C26 -154 36 -140 34 -122C32 -104 16 -94 0 -94S-32 -104 -34 -122C-36 -140 -26 -154 0 -154Z", AMEISE, 5
    )
    K += augen(0, -124, 12, 13.5, blick, augen_, AMEISE_D, 15, 6) + mund_(0, -105, mund, 0.8)
    # Bleistift hinter dem Fühler
    K += Gr(
        "translate(33 -146) rotate(38)",
        r(-20, -4, 34, 8, "#ffd21f", 1, 3) + P("M14 -4L24 0L14 4Z", "#f3d6a4", 3) + r(-26, -4, 7, 8, "#f2978f", 1, 3),
    )
    b += K
    if stapel:
        av += (
            Gr("translate(0 -44)", akten(stapel))
            + glied("M-14 -88C-46 -84 -50 -50 -30 -42", AMEISE_D, 8, 4)
            + glied("M14 -88C46 -84 50 -50 30 -42", AMEISE_D, 8, 4)
            + ci(-29, -41, 6, AMEISE, 3.4)
            + ci(29, -41, 6, AMEISE, 3.4)
        )
    return an(x, y, k, b + av + vorn, spiegel)


OHRW, OHRW_D, OHRW_H = "#a9702f", "#6f4317", "#d6a25c"


def mikro(w=0, k=1):
    return Gr(
        f"rotate({w}) scale({k})",
        r(-4.500, -6, 9, 30, "#4b5862", 3, 3.4)
        + ci(0, -14, 11, "#9aa7b0", 3.8)
        + L("M-7 -18L7 -10M-7 -10L7 -18", 1.8, "#5b676d")
        + r(-12, -3, 24, 9, SCHULBLAU, 2, 3.2),
    )


def kuno(x, y, k=1, arme=("haelt", "huefte"), haelt=None, blick=(0, 0), mund="offen", spiegel=False, vorn=""):
    haelt = haelt or (mikro(-30), "")
    # Die Zange am Hinterleib schaut seitlich hervor
    b = P("M20 -26C44 -30 62 -20 70 -2C60 -2 54 -8 46 -10C52 -2 50 8 42 12C40 0 30 -8 16 -10Z", OHRW_H, 4)
    b += P("M-19 -100C-28 -70 -28 -36 -18 -14Q0 -4 18 -14C28 -36 28 -70 19 -100Z", OHRW, 4.8) + L(
        "M-24 -72Q0 -62 24 -72M-25 -52Q0 -42 25 -52M-23 -32Q0 -22 23 -32", 3
    )
    for s in (-1, 1):
        b += glied(f"M{s * 10} -16V-3H{s * 24}", OHRW_D, 8.5, 4.2)
    for s, a, h in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
        b += arm(s, a, 18, -92, OHRW_D, OHRW, h, 6.5)
    K = glied("M-12 -166C-22 -186 -40 -190 -56 -182", OHRW_D, 7, 3.4) + glied(
        "M12 -166C22 -186 40 -190 56 -182", OHRW_D, 7, 3.4
    )
    K += P(
        "M0 -170C24 -170 33 -156 32 -138C30 -116 16 -104 0 -104S-30 -116 -32 -138C-33 -156 -24 -170 0 -170Z", OHRW, 5
    )
    K += "".join(ell(s * 36, -134, 11, 15, OHRW_H, 4) + ell(s * 36, -133, 5, 8, OHRW_D, 0) for s in (-1, 1))
    K += augen(0, -140, 12, 14, blick, "auf", None, 14, 6.2, False) + mund_(0, -120, mund, 0.85)
    # Hut mit Presseausweis
    K += (
        P("M-40 -160Q0 -172 40 -160Q42 -152 36 -152Q0 -164 -36 -152Q-42 -152 -40 -160Z", "#5b676d", 4.2)
        + P("M-25 -163C-26 -192 -12 -196 0 -190C12 -196 26 -192 25 -163Q0 -171 -25 -163Z", "#6f7b82", 4.4)
        + P("M-25 -170Q0 -178 25 -170V-163Q0 -171 -25 -163Z", TINTE, 0)
    )
    K += Gr("translate(20 -182) rotate(14)", r(-14, -8, 30, 17, "#fff", 2, 3) + txt(1, 4, "PRESSE", 6.6))
    return an(x, y, k, b + K + vorn, spiegel)


# ================= Zenzi (Krähe) und Wastl mit Semmel =================
KRAEHE, KRAEHE_H = "#2f3640", "#56616f"


def zenzi(x, y, k=1, blick=(0, 0), spiegel=False):
    b = L("M-10 -18V-4M12 -18V-4M-18 -2H-2M4 -2H20", 5.5, SCHNABEL_O) + L("M-10 -18V-4M12 -18V-4", 2)
    b += P("M-44 -40L-84 -10L-36 -18Z", KRAEHE, 4.6) + P(
        "M-46 -60C-46 -98 -14 -112 8 -112C40 -112 48 -84 44 -58C40 -28 20 -14 -4 -14C-30 -14 -46 -32 -46 -60Z",
        KRAEHE,
        5,
    )
    b += P("M-32 -66C-20 -84 8 -80 14 -58C10 -38 -18 -30 -44 -36C-38 -46 -36 -56 -32 -66Z", KRAEHE_H, 4)
    b += (
        P("M4 -88C2 -116 20 -132 40 -130C60 -128 68 -112 64 -96C60 -82 46 -76 32 -76Z", KRAEHE, 4.8)
        + P("M60 -116L98 -102L62 -92Z", "#4b5862", 4.4)
        + L("M64 -104L90 -102", 2.6)
    )
    b += (
        ell(44, -108, 9.5, 11, "#fff", 3.4)
        + ci(46 + blick[0] * 3, -107 + blick[1] * 3, 4.8, "#160b05", 0)
        + ci(44.500, -109.500, 1.7, "#fff", 0)
        + L("M22 -130l-6 -9M30 -132l-2 -10", 3.4)
    )
    return an(x, y, k, b, spiegel)


def semmel(x, y, k=1, w=0, biss=False, schinken=True):
    b = P("M-46 2C-46 16 -30 20 0 20S46 16 46 2Z", "#e0a24e", 4.6)
    if schinken:
        b += P(
            "M-50 -2C-40 -10 40 -10 50 -2C46 8 36 2 28 7C20 12 10 3 0 8C-10 12 -20 3 -28 8C-38 12 -46 8 -50 -2Z",
            "#f39aa4",
            4,
        ) + P("M-46 -6Q0 -14 46 -6L40 -12H-40Z", "#9bd66b", 0)
    b += P("M-46 -8C-48 -36 -24 -44 0 -44S48 -36 46 -8Q0 -16 -46 -8Z", "#f0b763", 4.8) + L(
        "M-24 -32Q-16 -38 -6 -38M4 -24Q14 -30 24 -26M-30 -18Q-22 -22 -14 -20", 3, "#c9812f"
    )
    if biss:
        kante = "C12 -38 26 -34 20 -24C34 -22 32 -10 22 -8C34 -2 30 10 18 12L14 24"
        b = (
            f'<clipPath id="bi"><path d="M-60 -52H8V-40{kante}V40H-60Z"/></clipPath><g clip-path="url(#bi)">{b}</g>'
            + L("M9 -42" + kante.replace("L14 24", "L16 18"), 4)
        )
    return an(x, y, k, Gr(f"rotate({w})", b))


# ================= Kleine Dinge =================
def glas(x, y, k=1, innen_="", deckel=True):
    """Einmachglas mit Löchern im Deckel: So sitzt man bei Insekten in Haft"""
    b = innen_ + P(
        "M-66 -4Q-72 -10 -72 -24V-196Q-72 -214 -52 -214H52Q72 -214 72 -196V-24Q72 -10 66 -4Q0 6 -66 -4Z",
        "#d9f1f7",
        5,
        TINTE,
        ' fill-opacity=".22"',
    )
    b += L("M-56 -190V-90M-56 -74V-58", 5, "#fff") + L("M58 -60V-30", 4, "#fff")
    if deckel:
        b += r(-62, -236, 124, 24, SCHULROT, 6, 5) + "".join(ell(i, -224, 5, 3, TINTE, 0) for i in (-36, -12, 12, 36))
    return an(x, y, k, b)


def hammer(w=0, k=1):
    """Richterhammer, Griffende im Nullpunkt"""
    return Gr(
        f"rotate({w}) scale({k})",
        r(-5, -66, 10, 70, "#c98a4b", 4, 4)
        + Gr(
            "translate(0 -72)",
            r(-27, -15, 54, 30, "#8a4b24", 6, 4.6)
            + r(-34, -18, 11, 36, "#b8713c", 4, 4)
            + r(23, -18, 11, 36, "#b8713c", 4, 4),
        ),
    )


def schinken(x, y, k=1):
    return an(
        x,
        y,
        k,
        P("M-52 0C-40 -18 -20 -8 0 -14C20 -20 44 -14 54 0C44 12 24 4 6 10C-14 16 -40 12 -52 0Z", "#f39aa4", 4)
        + L("M-34 -2C-20 -8 -8 -2 4 -6M14 -4C24 -8 34 -6 40 -2", 3, "#fbd0d5"),
    )


def nest(x, y, k=1):
    """Feldwespennest: offene Waben ohne Hülle, hängt an einem Stiel"""
    b = (
        L("M0 -64V-40", 6)
        + L("M0 -64V-40", 2.6, "#9a8f80")
        + P("M-62 -36Q0 -56 62 -36L54 -8Q0 8 -54 -8Z", "#cfc4b2", 4.6)
    )
    for i in range(7):
        xx = -48 + i * 16
        b += P(f"M{xx - 8} -24L{xx} -30L{xx + 8} -24V-12L{xx} -6L{xx - 8} -12Z", "#8f8472" if i % 2 else "#a89c88", 2.8)
    return an(x, y, k, b)


def zettel(t, g=15, b_=90, h_=60, f="#fffdf4", w=0, farbe=TINTE, nagel=True):
    zeilen = t.split("|")
    o = r(-b_ / 2, -h_ / 2, b_, h_, f, 3, 3.8)
    for i, z in enumerate(zeilen):
        o += txt(0, (i - (len(zeilen) - 1) / 2) * g * 1.25 + g * 0.36, z, g, farbe)
    return Gr(f"rotate({w})", o + (ci(0, -h_ / 2 + 2, 4.5, SCHULROT, 3) if nagel else ""))


def tabelle_(x, y, S, Z, br, ho, voll=None, k=1, w=0, kopf_=WGELB):
    """Gitter wie in Excel. voll: {(Spalte, Zeile): Farbe}, gezählt ab 0"""
    voll = voll or {}
    b = r(0, 0, S * br, Z * ho, "#fff", 3, 4)
    b += "".join(r(s * br, z * ho, br, ho, f, 0, 0) for (s, z), f in voll.items())
    b += r(0, 0, S * br, ho, kopf_, 0, 0) if kopf_ else ""
    b += L(
        "".join(f"M{i * br} 0V{Z * ho}" for i in range(1, S)) + "".join(f"M0 {i * ho}H{S * br}" for i in range(1, Z)),
        1.8,
        "#9aa7b0",
    )
    return an(x, y, k, Gr(f"rotate({w})", b + r(0, 0, S * br, Z * ho, "none", 3, 4)))


def pfote(x, y, k=1, w=0, f="#6b3514"):
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        P("M0 -4C8 -4 11 4 8 10C4 13 -4 13 -8 10C-11 4 -8 -4 0 -4Z", f, 0)
        + "".join(ell(a, c, 3.4, 4.6, f, 0) for a, c in ((-10, -6), (-4, -12), (4, -12), (10, -6))),
    )


def kruemel(punkte, f="#e0a24e"):
    return "".join(
        P(
            f"M{x} {y - q}L{x + q} {y - q * 0.2}L{x + q * 0.5} {y + q}L{x - q * 0.8} {y + q * 0.6}L{x - q} {y - q * 0.4}Z",
            f,
            2.4,
        )
        for x, y, q in punkte
    )


def wiese(y=206, farbe="#a9d977", b_=390, h_=251):
    return P(f"M-5 {y}Q{b_ * 0.3} {y - 9} {b_ * 0.6} {y}T{b_ + 5} {y - 3}V{h_ + 5}H-5Z", farbe, 4) + L(
        f"M{b_ * 0.12} {y + 18}l3 -8l4 8M{b_ * 0.47} {y + 26}l3 -8l4 8M{b_ * 0.82} {y + 16}l3 -8l4 8", 2.4, "#5f9e45"
    )


def tisch_(y=206, f="#c98a4b", b_=390, h_=251):
    return P(f"M-5 {y}H{b_ + 5}V{h_ + 5}H-5Z", f, 4.6) + L(
        f"M0 {y + 16}H{b_}M{b_ * 0.1} {y + 31}H{b_ * 0.9}", 2, "#a96d33"
    )


himmel_ = lambda f="#cfeefc", b_=390, h_=251: P(f"M-5 -5H{b_ + 5}V{h_ + 5}H-5Z", f, 0)


def kopfgeld(b_=390, h_=251, f="#ffe98a", d="#ffdf66", x=195, y=250):
    return strahlen_(f, d, x, y)


# ================= Titelbilder =================
@titel("i221")
def _():
    """Wiebke vor der Waage, dahinter ein Gitter aus Tabellenzellen"""
    b = himmel_("#ffe98a")
    b += L(
        "".join(f"M{i} 0V251" for i in range(20, 390, 56)) + "".join(f"M0 {i}H390" for i in range(14, 251, 30)),
        3,
        "#ffd34d",
    )
    w = (
        L("M0 -120V-96M0 -96L-92 -76M0 -96L92 -116", 9)
        + L("M0 -96L-92 -76M0 -96L92 -116", 4, "#d9a514")
        + r(-7, -98, 14, 90, "#d9a514", 3, 4.4)
        + P("M-40 0Q-36 -14 0 -14T40 0Z", "#d9a514", 4.4)
        + ci(0, -98, 9, "#d9a514", 4)
    )
    for x, y in ((-92, -76), (92, -116)):
        w += L(f"M{x} {y}l-26 52M{x} {y}l26 52", 3) + P(
            f"M{x - 34} {y + 52}H{x + 34}Q{x + 26} {y + 74} {x} {y + 74}T{x - 34} {y + 52}Z", "#f2c230", 4.4
        )
    w += Gr("translate(92 -66)", semmel(0, -16, 0.56)) + Gr(
        "translate(-92 -33)", zettel("?", 24, 38, 32, "#fff", -5, nagel=False)
    )
    b += Gr("translate(130 238) scale(0.98)", w)
    return b + wiebke(312, 250, 0.84, ("huefte", "winkt"), blick=(-0.5, 0), mund="offen")


@titel("i221-1")
def _():
    """Wiebke im Glas, daneben der Kreideumriss einer Semmel"""
    b = himmel_("#dfe9ee") + P("M-5 168H395V256H-5Z", "#8a9aa3", 4)
    b += L("M0 196H390M0 228H390M60 168V196M180 168V196M310 168V196M120 196V228M250 196V228", 2.4, "#71828b")
    b += P(
        "M34 212C34 178 64 168 98 168S160 178 162 212C166 218 158 222 154 222C154 236 130 242 98 242S42 236 42 222C38 222 30 218 34 212Z",
        "none",
        4,
        "#fff",
        ' stroke-dasharray="11 8"',
    )
    b += Gr("translate(178 196)", P("M0 0L-12 30H12Z", "#ffd21f", 3.8) + txt(0, 24, "1", 15)) + Gr(
        "translate(24 226)", P("M0 0L-12 26H12Z", "#ffd21f", 3.8) + txt(0, 21, "2", 14)
    )
    b += kruemel([(146, 236, 4), (70, 198, 3.5), (118, 204, 4)])
    b += (
        L("M-5 92L395 128", 15)
        + L("M-5 92L395 128", 10, "#ffd21f")
        + "".join(L(f"M{x} {94 + x * 0.09}l13 -8", 5) for x in range(8, 395, 34))
    )
    return b + glas(
        286,
        246,
        0.92,
        wiebke(0, -12, 0.84, ("ab", "ab"), blick=(-0.5, 0.5), mund="traurig", augen_="traurig", fluegel=False),
    )


@titel("i221-2")
def _():
    """Wiebke fliegt Schleife um Schleife"""
    b = himmel_() + "".join(wolke(x, y, k) for x, y, k in ((60, 120, 0.5), (330, 96, 0.42)))
    b += wiese(214)
    b += L(
        "M76 214C40 150 100 120 132 156S120 214 168 196S176 116 226 132S236 206 282 186S286 120 318 128",
        4,
        "#7b5b2c",
        ' stroke-dasharray="2 11"',
    )
    b += nest(352, 132, 0.66) + L("M390 80C360 84 340 84 312 92", 9) + L("M390 80C360 84 340 84 312 92", 4, "#7a4a21")
    b += semmel(74, 222, 0.98, -3) + zettel("35 g", 17, 62, 30, "#fff", 0).join(
        ['<g transform="translate(74 166)">', "</g>"]
    )
    b += wiebke(232, 220, 0.66, ("ab", "haelt"), ("", schinken(10, 8, 0.34)), fliegt=True, blick=(0.8, 0))
    return b


@titel("i221-3")
def _():
    """Amei wiegt Krümel"""
    b = himmel_("#e8e1f5") + tisch_(196, "#b9aed0")
    b += Gr(
        "translate(128 196)",
        r(-62, -30, 124, 32, "#5b676d", 7, 4.6)
        + r(-40, -23, 80, 17, "#22303b", 3, 3)
        + txt(0, -9.5, "412,4 mg", 13, "#8ff08a")
        + r(-8, -44, 16, 15, "#9aa7b0", 2, 4)
        + P("M-74 -56H74L64 -44H-64Z", "#dfe5e8", 4.4),
    ) + kruemel([(96, 132, 9), (120, 129, 11), (147, 131, 10), (110, 119, 8), (134, 117, 9), (163, 134, 6)])
    b += "".join(
        Gr(
            f"translate({x} {y}) rotate({w})",
            P("M-22 -30H22V26Q0 32 -22 26Z", "#e9f6fb", 3.8, TINTE, ' fill-opacity=".75"')
            + r(-22, -36, 44, 9, SCHULBLAU, 2, 3.4)
            + txt(0, -8, str(n), 14)
            + kruemel([(-7, 14, 5), (6, 17, 6), (4, 6, 4)]),
        )
        for x, y, w, n in ((34, 222, -7, 7), (228, 226, 6, 8))
    )
    lupe = Gr(
        "rotate(-28)",
        r(-5, 4, 10, 46, "#8a4b24", 4, 4) + ci(0, -18, 25, "#dff3fb", 5) + L("M-12 -28Q-6 -34 2 -33", 3.6, "#fff"),
    )
    return b + amei(312, 250, 0.98, ("haelt", "huefte"), (lupe, ""), blick=(-1, 0.2), stapel=0)


@titel("i221-4")
def _():
    """Kuno und die Zeugen"""
    b = himmel_("#d8f0c8") + wiese(220, "#8fcf6a")
    b += fig("karl", 200, 246, 118) + fig("pola", 268, 248, 122) + fig("heinz", 344, 250, 112)
    for x, y, t, d in ((196, 112, "Hund!", 1), (272, 96, "Hund!", 1), (346, 114, "nichts", -1)):
        bb = 34 if len(t) < 6 else 36
        b += P(
            f"M{x - bb} {y - 16}H{x + bb}Q{x + bb + 7} {y - 16} {x + bb + 7} {y - 7}V{y + 5}Q{x + bb + 7} {y + 14} {x + bb} {y + 14}H{x + 6}L{x} {y + 26}L{x - 5} {y + 14}H{x - bb}Q{x - bb - 7} {y + 14} {x - bb - 7} {y + 5}V{y - 7}Q{x - bb - 7} {y - 16} {x - bb} {y - 16}Z",
            "#fff",
            3.6,
        ) + txt(x, y + 5, t, 16)
    return b + kuno(82, 250, 0.84, ("huefte", "haelt"), ("", mikro(28)), blick=(0.9, 0), mund="offen")


@titel("i221-5")
def _():
    """Richter Zwick zwischen Ja und Nein"""
    b = strahlen_("#ffd9a1", "#ffcd85", 195, 262)
    for s, t, f in ((-1, "ja", "#a8dc8c"), (1, "nein", "#f9b4ab")):
        b += Gr(
            f"translate({195 + s * 128} 176) rotate({s * 4})",
            P("M-52 -26H38L60 0L38 26H-52Z" if s > 0 else "M52 -26H-38L-60 0L-38 26H52Z", f, 4.6)
            + txt(-3 * -s, 10, t, 29),
        ) + r(195 + s * 128 - 5, 200, 10, 60, "#c98a4b", 2, 4)
    stempel_ = lambda f: r(-15, 6, 30, 13, f, 3, 4) + r(-6, -12, 12, 19, "#c98a4b", 3, 4) + ci(0, -17, 10, "#c98a4b", 4)
    return b + zwick(
        195, 262, 0.74, ("zeigt", "zeigt"), (stempel_("#3aa01e"), stempel_("#a5140d")), blick=(0, 0.2), mund="gerade"
    )


@titel("i221-6")
def _():
    """Das Beutebuch, und Dr. Brummer erschrickt"""
    b = himmel_("#f9dfe0") + tisch_(214, "#c98a4b")
    seite_ = (
        r(-46, -52, 92, 104, "#fffdf4", 4, 4.4)
        + txt(0, -33, "Beute", 15, SCHULROT)
        + "".join(strich_(-34, -20 + i * 13, w_, "#9aa7b0", 4) for i, w_ in enumerate((40, 34, 42, 30, 38)))
        + "".join(txt(30, -15 + i * 13, str(n), 11) for i, n in enumerate((37, 45, 27, 40, 55)))
    )
    b += Gr("translate(196 166) rotate(-5)", r(-52, -56, 104, 112, SCHULGRUEN, 5, 4.6) + seite_)
    b += "".join(
        Gr(
            f"translate({x} {y}) rotate({w})",
            ell(0, 0, 8, 6, "#37434a", 2.6) + ell(-5, -7, 7, 4, "#dfe9ee", 2.2) + ell(6, -7, 7, 4, "#dfe9ee", 2.2),
        )
        for x, y, w in ((252, 116, 20), (140, 112, -14), (262, 224, 8))
    )
    return (
        b
        + wiebke(76, 250, 0.78, ("huefte", "zeigt"), blick=(1, 0), mund="offen")
        + brummer(324, 252, 0.78, ("hoch", "hoch"), mund="o", entsetzt=True, blick=(-0.8, 0))
    )


@titel("i221-7")
def _():
    """16:47 Uhr: Wiebke schläft im Nest"""
    b = (
        himmel_("#bfe3f5")
        + P("M-5 84C80 70 220 74 395 58V-5H-5Z", "#7a4a21", 5)
        + "".join(
            ci(x, y, q, c, 0)
            for x, y, q, c in (
                (20, 92, 26, "#76b456"),
                (64, 84, 24, "#5f9e45"),
                (376, 70, 26, "#76b456"),
                (340, 66, 20, "#5f9e45"),
            )
        )
    )
    b += Gr(
        "translate(112 164)",
        ci(0, 0, 66, "#fff", 6)
        + "".join(
            L(f"M0 -56V{-46 if i % 3 else -42}", 5).join([f'<g transform="rotate({i * 30})">', "</g>"])
            for i in range(12)
        )
        + L("M0 0L-28 24", 9)
        + L("M0 0L-52 11", 6, SCHULROT)
        + ci(0, 0, 6, TINTE, 0),
    )
    # Kurzer Zeiger kurz vor fünf, langer auf 47 Minuten
    b += Gr("translate(112 248)", r(-44, -17, 88, 25, "#22303b", 5, 4) + txt(0, 2, "16:47", 19, "#ffe066"))
    b += L("M292 60V150", 9) + L("M292 60V150", 4, "#9a8f80")
    k = wiebke(0, 0, 0.66, ("ab", "ab"), augen_="zu", fluegel=False)
    b += f'<clipPath id="na"><path d="M180 60H390V186H180Z"/></clipPath><g clip-path="url(#na)">{Gr("translate(276 226) rotate(8)", k)}</g>'
    b += P("M200 160Q292 130 384 160L372 200Q292 226 212 200Z", "#cfc4b2", 5) + "".join(
        P(f"M{x - 12} 176L{x} 167L{x + 12} 176V194L{x} 203L{x - 12} 194Z", "#8f8472" if i % 2 else "#a89c88", 3)
        for i, x in enumerate(range(220, 372, 24))
    )
    return b + txt(356, 126, "Z", 22) + txt(372, 106, "Z", 16) + txt(342, 142, "Z", 14)


@titel("i221-8")
def _():
    """Amei sortiert Karteikarten"""
    b = himmel_("#d9ecd0") + tisch_(222, "#c98a4b")
    b += r(14, 96, 102, 128, "#b8713c", 5, 5)
    for i in range(3):
        b += (
            r(23, 105 + i * 39, 84, 32, "#d9965a", 3, 4)
            + r(50, 113 + i * 39, 30, 10, "#fff", 2, 2.6)
            + ci(65, 130 + i * 39, 3.4, TINTE, 0)
        )
    for i, (t, h) in enumerate((("7000", 92), ("700", 72), ("300", 54), ("30", 38))):
        b += Gr(
            f"translate({144 + i * 38} 222)",
            r(-17, -h, 34, h, ("#ffd76a", "#f2978f", "#9fd3ec", "#a8dc8c")[i], 3, 4)
            + r(-13, -h + 5, 26, 13, "#fff", 2, 2.4)
            + txt(0, -h + 15.5, t, 10.5),
        )
    b += L("M150 110C186 116 226 132 256 156", 5, SCHULROT) + P("M264 164L246 161L259 147Z", SCHULROT, 0)
    return b + amei(330, 250, 0.94, stapel=2, blick=(-0.9, 0.1))


@titel("i221-9")
def _():
    """Libby über dem Hofplan, die Spur leuchtet"""
    b = himmel_("#a9d977")
    spur = [(0, 0), (1, 0), (1, 1), (2, 1), (3, 1), (3, 2), (4, 2), (4, 3), (5, 3), (6, 3)]
    voll = {
        p: f
        for p, f in zip(
            spur,
            [
                "#f8696b",
                "#f98b8d",
                "#fba3a4",
                "#fa9596",
                "#fbabac",
                "#fa9899",
                "#fba6a7",
                "#f98688",
                "#f87779",
                "#f8696b",
            ],
        )
    }
    b += tabelle_(28, 92, 7, 4, 35, 36, voll, kopf_=None)
    b += "".join(
        txt(28 + 35 * s + 17, 92 + 36 * z + 24, str(n), 15, "#5f1f20" if (s, z) in voll else "#8a969c")
        for (s, z), n in {
            **{p: n for p, n in zip(spur, (38, 26, 21, 24, 19, 18, 21, 16, 27, 41))},
            (0, 1): 1,
            (0, 2): 0,
            (0, 3): 2,
            (1, 2): 3,
            (1, 3): 0,
            (2, 0): 1,
            (2, 2): 0,
            (2, 3): 1,
            (3, 0): 0,
            (3, 3): 2,
            (4, 0): 3,
            (4, 1): 1,
            (5, 0): 0,
            (5, 1): 2,
            (5, 2): 0,
            (6, 0): 1,
            (6, 1): 0,
            (6, 2): 3,
        }.items()
    )
    return (
        b
        + "".join(
            pfote(x, y, 0.72, w)
            for x, y, w in ((62, 120, 100), (100, 148, 118), (168, 152, 96), (206, 196, 122), (246, 222, 100))
        )
        + libby(322, 250, 0.82, ("zeigt", "huefte"), blick=(-0.9, 0.4), mund="offen", spiegel=False)
    )


@titel("i221-10")
def _():
    """Zahlen ohne Einheit, und der Richter runzelt die Stirn"""
    b = himmel_("#d3ecf0") + tisch_(212, "#9fb3ba")
    for x, t, f, h in ((38, "mg", "#f2978f", 84), (90, "°C", "#8ccf6a", 70), (142, "Uhr", "#9fd3ec", 92)):
        b += Gr(
            f"translate({x} 212)",
            P(f"M-17 {-h}V-12Q-17 0 0 0T17 -12V{-h}", "#fff", 4.4, TINTE, ' fill-opacity=".8"')
            + P(f"M-15 {-h * 0.55}V-12Q-15 -2 0 -2T15 -12V{-h * 0.55}Z", f, 0)
            + r(-21, -h - 7, 42, 8, "#dfe5e8", 3, 3.6)
            + txt(0, -14, t, 14),
        )
    b += Gr("translate(208 176) rotate(-6)", r(-40, -24, 80, 46, "#fffdf4", 3, 4) + txt(0, 8, "95000", 22)) + "".join(
        txt(x, y, "?", g, SCHULROT) for x, y, g in ((240, 124, 34), (376, 92, 26), (262, 150, 20))
    )
    return b + zwick(312, 254, 0.72, ("denkt", "huefte"), blick=(-0.9, 0.5), mund="schief")


@titel("i221-11")
def _():
    """Ordner, mit Schnüren verknüpft"""
    b = himmel_("#e3dcf3") + tisch_(218, "#c98a4b")
    for i, (x, f, t) in enumerate(((34, "#ffd76a", "Flüge"), (76, "#9fd3ec", "Zeugen"), (118, "#a8dc8c", "Krümel"))):
        b += Gr(
            f"translate({x} 218)",
            r(-19, -104, 38, 104, f, 3, 4.6)
            + r(-12, -97, 24, 62, "#fff", 2, 3)
            + Gr(
                "translate(4 -41) rotate(-90)",
                f'<text font-size="12.5" font-weight="700" fill="{TINTE}" font-family="Poppins,Arial,sans-serif">{t}</text>',
            )
            + ci(0, -24, 8, "#fff", 3.4),
        )
    b += Gr(
        "translate(226 166)",
        r(-46, -50, 92, 102, "#fff", 4, 4.6)
        + r(-46, -50, 92, 22, WGELB, 3, 4)
        + txt(0, -34, "Deckblatt", 14)
        + "".join(strich_(-36, -14 + i * 17, 34) + r(10, -19 + i * 17, 28, 12, "#c9ecb6", 2, 2.4) for i in range(4)),
    )
    b += L("M34 196C60 236 196 244 234 152M76 196C110 224 190 224 234 170M118 196C150 210 200 206 234 188", 4, SCHULROT)
    return b + amei(334, 250, 0.92, blick=(-0.9, 0.1), stapel=3)


@titel("i221-12")
def _():
    """Libby zeigt ein Diagramm auf der Staffelei"""
    b = himmel_("#fbe3bd") + P("M-5 214H395V256H-5Z", "#c98a4b", 4.6)
    b += L("M70 250L96 92M206 250L180 92M138 92V244", 8) + L("M70 250L96 92M206 250L180 92M138 92V244", 3.6, "#b8713c")
    b += r(52, 92, 172, 118, "#fff", 4, 5) + L("M74 102V192H212", 4.4)
    for i, (h, f) in enumerate(((84, "#8a4b24"), (50, WGELB), (42, "#c3ccd1"), (25, "#4b5862"))):
        b += r(84 + i * 31, 190 - h, 22, h, f, 2, 4)
    b += r(46, 204, 184, 10, "#b8713c", 3, 4.4)
    zeiger = L("M8 5L-62 -40", 7) + L("M8 5L-62 -40", 3, "#e0a24e")
    return b + libby(316, 250, 0.86, ("zeigt", "huefte"), (zeiger, ""), blick=(-0.8, 0), mund="offen")


@titel("i221-13")
def _():
    """Gegenüberstellung: Schatten vor der Messlatte"""
    b = (
        himmel_("#e9eef0")
        + "".join(
            L(f"M0 {y}H390", 3, "#c3ccd1") + txt(18, y - 4, t, 12, "#6f7b82")
            for y, t in ((222, "20"), (188, "40"), (154, "60"), (120, "80"))
        )
        + P("M-5 236H395V256H-5Z", "#8a9aa3", 4)
    )
    b += P("M120 -5L30 236H210ZM280 -5L190 236H370Z", "#fff8d0", 0).replace("/>", ' fill-opacity=".75"/>')
    namen = (("frieda", 62, 92), ("zenzi", 138, 70), ("wastl", 222, 72), ("pit", 302, 96), ("susi", 360, 44))
    for i, (n, x, h) in enumerate(namen):
        s = fig(n, x, 238, h, spiegel=n == "zenzi")
        s = re.sub(r'fill="(?!none)#[0-9a-fA-F]+"', 'fill="#3a444c"', s)
        s = re.sub(r'stroke="(?!none)#[0-9a-fA-F]+"', 'stroke="#3a444c"', s)
        b += s + Gr(f"translate({x} 132)", "") + r(x - 13, 239, 26, 15, "#fff", 2, 3) + txt(x, 251, str(i + 1), 12)
    return b + txt(222, 158, "?", 44, SCHULROT) + txt(62, 138, "?", 30, "#37434a") + txt(302, 134, "?", 30, "#37434a")


@titel("i221-14")
def _():
    """Der Hammer fällt, Wiebke ist frei"""
    b = strahlen_("#d6f0c4", "#c6e9ae", 120, 250) + konfetti(44, 4, 62, 386, 200, 7)
    b += (
        P("M36 216Q120 200 204 216V256H36Z", "#8a5a30", 5)
        + ell(120, 214, 84, 13, "#c98a4b", 4.6)
        + ell(120, 214, 52, 7, "none", 2.4, "#a96d33")
    )
    b += zwick(108, 214, 0.58, ("huefte", "haelt"), ("", hammer(28, 0.74)), mund="froh", auf=12)
    return b + wiebke(298, 246, 0.86, ("hoch", "hoch"), mund="offen", augen_="zu", fliegt=True)


# ================= Bilder in den Stunden =================
@teil("hof", 560, 470)
def _():
    """Der Pausenhof als Karte, mit denselben Spalten und Zeilen wie im Hofplan (B bis M, 4 bis 15)"""
    X0, Y0, Q = 54, 38, 41
    Qy = 35
    b = r(0, 0, 560, 470, "#fff", 0, 0) + r(X0, Y0, Q * 12, Qy * 12, "#d8d3c8", 4, 5)
    wo = lambda a: (X0 + (ord(a[0]) - 66) * Q, Y0 + (int(a[1:]) - 4) * Qy)
    # Wiese unten rechts, Hecke, Apfelbaum
    x, y = wo("J12")
    b += P(
        f"M{x} {Y0 + 12 * Qy - 2}V{y + 20}Q{x + 40} {y - 14} {X0 + 12 * Q - 2} {y - 4}V{Y0 + 12 * Qy - 2}Z",
        "#a9d977",
        0,
    )
    b += L(
        "".join(f"M{X0 + i * Q} {Y0}V{Y0 + 12 * Qy}" for i in range(1, 12))
        + "".join(f"M{X0} {Y0 + i * Qy}H{X0 + 12 * Q}" for i in range(1, 12)),
        1.4,
        "#a8a294",
    )
    b += "".join(txt(X0 + i * Q + Q / 2, Y0 - 12, "BCDEFGHIJKLM"[i], 17) for i in range(12)) + "".join(
        txt(X0 - 20, Y0 + i * Qy + 24, str(4 + i), 17) for i in range(12)
    )
    x, y = wo("C5")
    b += (
        r(x - 34, y - 4, 104, 42, "#e0a24e", 4, 4.6)
        + L(f"M{x - 34} {y + 10}h104M{x - 34} {y + 24}h104", 2, "#b97a2c")
        + txt(x + 19, y + 24, "Biertisch 7", 15)
    )
    x, y = wo("B11")
    b += r(x + 4, y, 106, 62, "#9fd3ec", 4, 4.6) + txt(x + 57, y + 37, "Eisstand", 16)
    x, y = wo("H4")
    b += r(x + 10, y + 4, 180, 58, "#cdb7ec", 4, 4.6) + txt(x + 100, y + 39, "Bühne", 17)
    x, y = wo("E13")
    b += r(x, y + 8, 96, 46, "#f2978f", 4, 4.6) + txt(x + 48, y + 37, "Torwand", 15)
    b += "".join(
        ci(a, c, q, f, 3.4)
        for a, c, q, f in (
            (wo("J12")[0] + 18, wo("J12")[1] + 52, 15, "#5f9e45"),
            (wo("J13")[0] + 28, wo("J13")[1] + 44, 16, "#76b456"),
            (wo("J14")[0] + 30, wo("J14")[1] + 46, 15, "#5f9e45"),
            (wo("K12")[0] + 12, wo("K12")[1] + 20, 14, "#76b456"),
        )
    )
    b += txt(wo("H14")[0] + 24, wo("H14")[1] + 24, "Hecke", 15, "#2f6b1a")
    x, y = wo("L14")
    karo = "".join(
        r(x - 4 + i * 12, y - 2 + j * 12, 12, 12, "#d8342a" if (i + j) % 2 else "#fbe3e0", 0, 0)
        for i in range(5)
        for j in range(4)
    )
    b += (
        karo
        + r(x - 4, y - 2, 60, 48, "none", 4, 4.6)
        + Gr(
            f"translate({x + 26} {y + 24}) rotate(-24)",
            P("M-13 -5Q-20 -10 -20 -2T-13 4H13Q20 10 20 2T13 -5Z", "#fff", 3.4),
        )
    )
    return b


@teil("plakat", 520, 440)
def _():
    """Dr. Brummers Plakat: Alles daran ist geschummelt"""
    b = r(3, 3, 514, 434, "#fff4c2", 10, 6) + txt(260, 52, "Wespen sind überall!", 36, SCHULROT)
    yy = lambda v: 372 - (v - 2) * 52
    b += L("M78 80V372H500", 5)
    for v in range(2, 8):
        b += L(f"M70 {yy(v)}H78", 4) + txt(50, yy(v) + 8, str(v), 23)
    b += (
        r(200, yy(6), 128, 372 - yy(6), "#e8483b", 0, 5)
        + r(360, yy(5), 52, 372 - yy(5), "#b9c3c8", 0, 5)
        + r(438, yy(3), 52, 372 - yy(3), "#b9c3c8", 0, 5)
    )
    b += P(f"M104 372V92L117 104L130 92L143 104L156 92V372Z", "#b9c3c8", 5)
    b += "".join(txt(x, 404, t, 20) for x, t in ((130, "Hund"), (264, "Wespe"), (386, "nichts"), (464, "Krähe")))
    b += "".join(L(f"M{x} {yy(6) - 12}l{dx} -20", 6, "#e8483b") for x, dx in ((216, -8), (264, 0), (312, 8)))
    return b


# ================= Gerichtssaal und Beweisstücke =================
@teil("gericht", 1000, 460)
def _():
    """Amtsgericht Apfelbaum: links der Ast für die Waage, rechts das Regal für 14 Beweisstücke"""
    b = P("M-5 -5H1005V465H-5Z", "#cfeefc", 0) + wolke(300, 210, 0.66) + wolke(560, 70, 0.5)
    # Schulhaus im Hintergrund
    b += (
        r(70, 236, 360, 110, "#f6e3b8", 0, 4)
        + P("M58 236H442L424 204H76Z", "#c8644c", 4)
        + "".join(
            r(92 + i * 48, 256, 28, 30, "#9fd3ec", 2, 3.4) + r(92 + i * 48, 300, 28, 30, "#9fd3ec", 2, 3.4)
            for i in range(7)
        )
    )
    b += P("M-5 346Q250 322 500 344T1005 338V465H-5Z", "#a9d977", 4.6)
    b += "".join(
        L(f"M{x} {y}l4 -10l5 10", 2.6, "#5f9e45")
        for x, y in ((60, 430), (180, 446), (420, 424), (540, 446), (700, 440), (930, 436))
    )
    # Apfelbaum mit langem Ast
    b += P(
        "M-5 465V60C20 52 30 40 34 8H92C90 40 110 50 150 48C270 40 380 44 470 30L474 46C380 66 270 66 176 74C128 80 112 100 108 150C104 240 112 360 138 420H-5Z",
        "#8a5a30",
        5,
    ) + L("M30 150C36 240 34 330 22 400M70 120C78 220 74 300 84 380", 3.4, "#6e4522")
    laub = [
        (-6, 10, 54),
        (52, -14, 56),
        (122, -12, 52),
        (196, -16, 50),
        (268, -14, 50),
        (340, -18, 48),
        (408, -14, 46),
        (466, -10, 42),
        (20, 52, 30),
        (152, 24, 30),
        (240, 20, 28),
        (322, 18, 26),
        (440, 20, 30),
    ]
    b += "".join(ci(x, y, q, "#5f9e45", 8) for x, y, q in laub) + "".join(
        ci(x, y, q - 1, "#5f9e45" if i % 2 else "#76b456", 0) for i, (x, y, q) in enumerate(laub)
    )
    apfel_ = lambda x, y, k=1: an(
        x,
        y,
        k,
        P("M0 -10C-16 -18 -20 2 -12 12C-6 18 -3 14 0 14S6 18 12 12C20 2 16 -18 0 -10Z", "#e0392b", 3.6)
        + L("M0 -10Q2 -17 7 -18", 3.4)
        + ell(-7, -2, 2.6, 4, "#f59a90", 0),
    )
    b += apfel_(118, 30) + apfel_(206, 24, 0.9) + apfel_(372, 22, 0.95) + apfel_(20, 62, 0.9) + apfel_(446, 34, 0.8)
    # Regal: drei Bretter mit 5, 5 und 4 Plätzen
    b += r(512, 48, 476, 326, "#b8713c", 8, 6) + r(526, 84, 448, 278, "#8a5a30", 4, 4)
    for y in (168, 262, 356):
        b += r(520, y, 460, 13, "#d9965a", 3, 4.4)
    b += r(600, 34, 300, 42, "#fff6d6", 7, 5) + txt(750, 62, "Beweisstücke", 23)
    return b


def beweis(nr, name):
    """Beweisstück als Bild, 100 × 100"""
    return teil(f"beweis-{nr}", 100, 100)


@beweis(1, "Buffetliste")
def _():
    return Gr(
        "translate(50 50) rotate(-5)",
        r(-32, -42, 64, 84, "#fff", 4, 4.4)
        + r(-32, -42, 64, 17, WGELB, 3, 4)
        + "".join(
            strich_(-24, -16 + i * 13, 26) + txt(20, -11 + i * 13, t, 11, f)
            for i, (t, f) in enumerate((("71", TINTE), ("48", TINTE), ("143", TINTE)))
        ),
    ) + semmel(62, 82, 0.5)


@beweis(2, "Flugrechner")
def _():
    return (
        L("M12 84C4 54 40 44 46 64S26 86 50 78S46 34 70 42S66 68 84 56", 4, "#7b5b2c", ' stroke-dasharray="2 9"')
        + Gr("translate(54 26) rotate(4)", r(-34, -19, 68, 36, "#22303b", 5, 4.4) + txt(0, 9, "473", 26, "#8ff08a"))
        + schinken(26, 88, 0.42)
    )


@beweis(3, "Krümel")
def _():
    return Gr(
        "translate(50 54)",
        P("M-32 -34H32V36Q0 44 -32 36Z", "#e9f6fb", 4.6)
        + r(-32, -43, 64, 13, SCHULBLAU, 3, 4.4)
        + r(-22, -22, 44, 18, "#fff", 2, 3)
        + txt(0, -8, "2,3 g", 14)
        + kruemel([(-16, 22, 7), (0, 26, 8), (16, 20, 7), (-6, 12, 6), (9, 9, 5)]),
    )


@beweis(4, "Zeugenliste")
def _():
    return (
        P("M12 16H72Q82 16 82 26V52Q82 62 72 62H44L30 78V62H12Q4 62 4 52V26Q4 16 12 16Z", "#fff", 4.6)
        + fig("wastl", 41, 56, 40)
        + P("M62 50H90Q96 50 96 57V74Q96 80 90 80H84V91L72 80H62Q56 80 56 74V57Q56 50 62 50Z", "#ffe98a", 4.2)
        + txt(76, 71, "10", 18)
    )


@beweis(5, "Steckbrief")
def _():
    return Gr(
        "translate(50 50) rotate(4)", r(-34, -43, 68, 86, "#fffdf4", 4, 4.6) + txt(0, -27, "Feldwespe", 11.5, SCHULROT)
    ) + wiebke(53, 90, 0.3, ("huefte", "huefte"))


@beweis(6, "Beutebuch")
def _():
    return Gr(
        "translate(50 50) rotate(-6)",
        r(-34, -42, 68, 84, SCHULGRUEN, 5, 4.8)
        + r(-26, -42, 7, 84, "#2a7a15", 0, 0)
        + r(-10, -28, 38, 24, "#fff", 3, 3.4)
        + txt(9, -11, "511", 17)
        + Gr(
            "translate(9 18)",
            ell(0, 2, 11, 9, "#37434a", 3) + ell(-9, -8, 10, 6, "#dfe9ee", 2.6) + ell(9, -8, 10, 6, "#dfe9ee", 2.6),
        ),
    )


@beweis(7, "Flugbuch")
def _():
    return (
        ci(50, 46, 37, "#fff", 5)
        + "".join(f'<g transform="translate(50 46) rotate({i * 30})">{L("M0 -31V-25", 4)}</g>' for i in range(12))
        + L("M50 46L34 59", 6.5)
        + L("M50 46L20 52", 4.6, SCHULROT)
        + ci(50, 46, 4, TINTE, 0)
        + r(22, 78, 56, 20, "#22303b", 4, 4)
        + txt(50, 93.5, "16:47", 15, "#ffe066")
    )


@beweis(8, "Kartei")
def _():
    return "".join(
        Gr(f"translate({x} {y}) rotate({w})", r(-34, -24, 68, 48, f, 3, 4.2))
        for x, y, w, f in ((44, 36, -8, "#9fd3ec"), (50, 46, -2, "#a8dc8c"))
    ) + Gr(
        "translate(54 60) rotate(5)",
        r(-36, -25, 72, 50, "#fffdf4", 3, 4.4)
        + L("M-36 -12H36", 3, SCHULROT)
        + strich_(-28, -5, 34)
        + strich_(-28, 4, 44)
        + strich_(-28, 13, 28),
    )


@beweis(9, "Hofplan")
def _():
    f = {
        (0, 1): "#f8696b",
        (1, 1): "#fb9fa0",
        (1, 2): "#fa9091",
        (2, 2): "#fbacad",
        (3, 2): "#fa9596",
        (3, 3): "#f8696b",
    }
    return tabelle_(10, 14, 4, 4, 20, 18, f, 1, 0, None) + pfote(78, 78, 1.1, 20)


@beweis(10, "Labor")
def _():
    return Gr(
        "translate(36 52) rotate(-12)",
        P("M-13 -42V28Q-13 42 0 42T13 28V-42", "#fff", 4.4)
        + P("M-11 -6V28Q-11 40 0 40T11 28V-6Z", "#f2978f", 0)
        + r(-17, -49, 34, 9, "#dfe5e8", 3, 4),
    ) + Gr("translate(68 62) rotate(7)", r(-26, -18, 52, 36, "#fffdf4", 3, 4.2) + txt(0, 7, "mg", 22))


@beweis(11, "Akte")
def _():
    return Gr(
        "translate(50 52) rotate(3)",
        P("M-38 -32H-10L-3 -23H38V36H-38Z", "#ffd76a", 4.8)
        + r(-26, -40, 50, 50, "#fff", 2, 3.8)
        + strich_(-18, -32, 32)
        + strich_(-18, -24, 26)
        + P("M-38 -14H38L34 36H-38Z", "#ffc93c", 4.8)
        + txt(-1, 18, "Wiebke", 17),
    )


@beweis(12, "Schaubild")
def _():
    return (
        r(8, 12, 84, 72, "#fff", 4, 4.8)
        + L("M20 22V74H84", 4)
        + "".join(
            r(27 + i * 14, 72 - h, 10, h, f, 1, 3.4)
            for i, (h, f) in enumerate(((46, "#8a4b24"), (28, WGELB), (23, "#c3ccd1"), (14, "#4b5862")))
        )
        + L("M50 84V94M34 97H66", 5)
    )


@beweis(13, "Verdächtiger")
def _():
    return Gr(
        "translate(50 50) rotate(-4)",
        r(-36, -42, 72, 84, "#fffdf4", 3, 4.6)
        + r(-28, -34, 56, 50, "#cfe0e8", 2, 3.6)
        + txt(0, 34, "4 Punkte", 13, SCHULROT),
    ) + fig("wastl", 49, 64, 38)


@beweis(14, "Urteil")
def _():
    return (
        Gr("translate(46 84)", r(-36, -4, 74, 15, "#8a5a30", 5, 4.6))
        + Gr("translate(70 70)", hammer(-46, 0.82))
        + L("M14 62l-9 -6M22 54l-5 -10M34 52l0 -10", 4, SCHULROT)
    )


@teil("beweis-0", 100, 100)
def _():
    return P("M16 18H84V84Q50 94 16 84Z", "#fff", 3.6, "#d9c7ae", ' fill-opacity=".14" stroke-dasharray="9 8"')


@teil("glas", 160, 252)
def _():
    return glas(80, 244, 1)


@teil("zwick-hammer", 200, 286)
def _():
    """Richter Zwick, der Arm mit dem Hammer wird in wiebke.js bewegt"""
    return zwick(84, 276, 1, ("huefte", "weg"), mund="gerade")


@teil("hammerarm", 150, 150)
def _():
    """Schulter bei (20, 100), Hammer in der Hand"""
    return (
        glied("M20 100C40 108 60 108 74 94", KAEFER_D, 10, 5)
        + Gr("translate(78 90)", hammer(28, 0.8))
        + ci(77, 91, 8, KAEFER, 3.8)
    )


@teil("pult", 190, 96)
def _():
    """Baumstumpf als Richtertisch"""
    return (
        P("M14 26Q95 8 176 26V84Q184 90 188 94H2Q6 90 14 84Z", "#8a5a30", 5)
        + ell(95, 25, 81, 14, "#c98a4b", 5)
        + ell(95, 25, 52, 8, "none", 2.4, "#a96d33")
        + ell(95, 25, 24, 3.6, "none", 2.2, "#a96d33")
        + L("M40 50V82M78 54V88M124 52V86M154 48V80", 3, "#6e4522")
        + r(122, 15, 36, 9, "#5f3116", 4, 3.6)
    )


@figur("wiebke", -102, -216, 204, 226)
def _():
    return wiebke(0, 0, 1)


@figur("wiebke-denkt", -102, -216, 204, 226)
def _():
    return wiebke(0, 0, 1, ("huefte", "denkt"), blick=(0.6, -0.9), mund="schief")


@figur("wiebke-traurig", -102, -216, 204, 226)
def _():
    return wiebke(0, 0, 1, ("ab", "ab"), blick=(0, 0.8), mund="traurig", augen_="traurig")


@figur("wiebke-jubelt", -102, -216, 204, 226)
def _():
    return wiebke(0, 0, 1, ("hoch", "hoch"), mund="offen", augen_="zu")


@figur("wiebke-zeigt", -102, -216, 206, 226)
def _():
    return wiebke(0, 0, 1, ("huefte", "zeigt"), blick=(1, 0), mund="offen")


@figur("wiebke-fliegt", -104, -216, 208, 242)
def _():
    return wiebke(0, 0, 1, ("ab", "winkt"), fliegt=True, blick=(0.5, 0.3))


@figur("libby", -116, -206, 236, 216)
def _():
    return libby(0, 0, 1, ("huefte", "zeigt"), blick=(0.4, 0))


@figur("libby-akte", -116, -206, 236, 216)
def _():
    return libby(
        0,
        0,
        1,
        ("huefte", "haelt"),
        (
            "",
            Gr(
                "translate(4 -18) rotate(8)",
                r(-24, -32, 48, 62, "#ffd76a", 3, 4)
                + r(-16, -24, 32, 12, "#fff", 2, 2.6)
                + L("M-14 -2H14M-14 8H8M-14 18H12", 2.6),
            ),
        ),
        blick=(0.8, 0.4),
    )


@figur("libby-denkt", -116, -206, 236, 216)
def _():
    return libby(0, 0, 1, ("huefte", "denkt"), blick=(0, -1), mund="schief")


@figur("libby-jubelt", -116, -206, 236, 216)
def _():
    return libby(0, 0, 1, ("hoch", "hoch"), mund="offen")


@figur("brummer", -102, -214, 204, 224)
def _():
    return brummer(0, 0, 1)


@figur("brummer-sauer", -102, -214, 220, 224)
def _():
    return brummer(0, 0, 1, ("huefte", "zeigt"), mund="traurig", blick=(0.6, 0))


@figur("brummer-entsetzt", -102, -214, 204, 224)
def _():
    return brummer(0, 0, 1, ("hoch", "hoch"), mund="o", entsetzt=True)


@figur("zwick", -84, -274, 168, 284)
def _():
    return zwick(0, 0, 1)


@figur("zwick-froh", -84, -274, 168, 284)
def _():
    return zwick(0, 0, 1, ("huefte", "winkt"), mund="froh", auf=10)


@figur("zwick-denkt", -84, -274, 168, 284)
def _():
    return zwick(0, 0, 1, ("huefte", "denkt"), blick=(0.7, -0.8), mund="schief")


@figur("amei", -60, -186, 120, 196)
def _():
    return amei(0, 0, 1)


@figur("amei-schreibt", -92, -186, 176, 196)
def _():
    brett = Gr(
        "translate(-4 -20) rotate(-8)",
        r(-27, -36, 54, 70, "#c98a4b", 4, 4)
        + r(-21, -28, 42, 56, "#fff", 2, 2.6)
        + r(-10, -41, 20, 11, "#9aa7b0", 3, 3)
        + L("M-14 -16H14M-14 -6H10M-14 4H14M-14 14H4", 2.6, "#5b676d"),
    )
    stift = Gr("rotate(-52)", r(-18, -3.5, 30, 7, SCHULBLAU, 1, 3) + P("M-18 -3.5L-26 0L-18 3.5Z", "#f3d6a4", 2.6))
    return amei(0, 0, 1, ("haelt", "haelt"), (brett, stift), blick=(-0.9, 0.5), stapel=0)


@figur("kuno", -94, -208, 176, 224)
def _():
    return kuno(0, 0, 1)


@figur("zenzi", -90, -146, 194, 150)
def _():
    return zenzi(0, 0, 1)


@figur("wastl-semmel", 0, 0, 190, 170)
def _():
    return (
        fig("wastl", 86, 166, 156)
        + semmel(158, 156, 0.62, -6, True)
        + "".join(
            ci(x, y, q, "#e0a24e", 2) for x, y, q in ((116, 164, 2.6), (182, 164, 3), (106, 158, 2), (174, 166, 2))
        )
    )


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
